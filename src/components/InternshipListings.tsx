import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Wallet, ArrowRight, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";
import type { Internship } from "@/data/internships";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

interface InternshipListingsProps {
  internships: Internship[];
}

export function InternshipListings({ internships }: InternshipListingsProps) {
  const { user } = useAuth();
  const [selectedInternship, setSelectedInternship] = useState<Internship | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast.error("Please sign in to apply for internships!");
      return;
    }
    if (!selectedInternship) return;

    setIsApplying(true);
    // Simulate API delay
    setTimeout(() => {
      // Save application to localStorage
      const existing = localStorage.getItem("interngo_applications");
      const apps = existing ? JSON.parse(existing) : [];
      apps.push({
        ...selectedInternship,
        appliedAt: new Date().toISOString(),
      });
      localStorage.setItem("interngo_applications", JSON.stringify(apps));

      setIsApplying(false);
      setIsDialogOpen(false);
      toast.success(`Successfully applied to ${selectedInternship.company}!`);
    }, 1500);
  };

  const handleViewAll = () => {
    toast.info("Loading more internships...");
  };

  return (
    <section id="internships" className="py-32 sm:py-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-end justify-between gap-6 mb-16"
        >
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-2">
              Featured <span className="gradient-text">openings</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Hand-picked internships from top startups & enterprises.
            </p>
          </div>
          <Button variant="glass" size="lg" onClick={handleViewAll}>
            View all <ArrowRight className="size-4" />
          </Button>
        </motion.div>

        {internships.length === 0 ? (
          <div className="text-center py-12 glass rounded-3xl">
            <h3 className="text-xl font-medium mb-2">No internships found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters to find more opportunities.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {internships.map((i, idx) => (
            <motion.div
              key={i.company + i.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group glass rounded-3xl p-8 shadow-card hover:shadow-elegant transition-all duration-500 ease-out border border-white/5 hover:border-white/20"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div
                    className={`size-12 rounded-2xl bg-gradient-to-br ${i.color} flex items-center justify-center text-white font-bold text-lg shadow-glow group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 ease-out`}
                  >
                    {i.logo}
                  </div>
                  <div>
                    <div className="font-semibold">{i.company}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="size-3" /> {i.location}
                    </div>
                  </div>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                  {i.type}
                </span>
              </div>

              <h3 className="text-xl font-semibold mb-5 group-hover:text-primary transition-colors">
                {i.title}
              </h3>

              <div className="flex items-center justify-between text-sm mb-5">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Wallet className="size-4" />
                  <span className="font-semibold text-foreground">{i.stipend}</span>/mo
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="size-4" />
                  {i.duration}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {i.skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <Button 
                variant="hero" 
                className="w-full h-12 rounded-xl font-medium" 
                onClick={() => {
                  if (!user) {
                    toast.error("Please sign in to apply for internships!");
                    return;
                  }
                  setSelectedInternship(i);
                  setIsDialogOpen(true);
                }}
              >
                Apply Now <ArrowRight className="size-4" />
              </Button>
            </motion.div>
          ))}
        </div>
        )}

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[425px] glass">
            <DialogHeader>
              <DialogTitle>Apply for {selectedInternship?.title}</DialogTitle>
              <DialogDescription>
                {selectedInternship?.company} is looking forward to your application.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleApply} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="resume">Upload Resume</Label>
                <div className="flex items-center gap-4">
                  <Input id="resume" type="file" accept=".pdf,.doc,.docx" className="cursor-pointer file:text-primary file:font-medium" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="cover">Cover Letter (Optional)</Label>
                <textarea 
                  id="cover" 
                  className="w-full min-h-[100px] p-3 rounded-xl border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50" 
                  placeholder="Tell them why you're a great fit..."
                ></textarea>
              </div>
              <DialogFooter>
                <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="hero" disabled={isApplying}>
                  {isApplying ? "Submitting..." : "Submit Application"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
