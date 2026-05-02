import { motion } from "framer-motion";
import { ArrowRight, Upload, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-illustration.png";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth";

export function Hero() {
  const { user } = useAuth();
  
  const handleGetStarted = () => {
    toast.success("Welcome aboard! Redirecting to setup...");
  };

  const handleUploadResume = () => {
    toast.info("Opening file browser...");
  };

  return (
    <section className="relative pt-40 pb-32 sm:pt-48 sm:pb-40 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 -z-10 bg-gradient-soft" />
      <div className="absolute -z-10 top-20 -left-20 size-96 rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div className="absolute -z-10 top-40 right-0 size-96 rounded-full bg-accent/30 blur-3xl animate-blob [animation-delay:-6s]" />
      <div className="absolute inset-0 -z-10 bg-gradient-glow" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6 text-sm font-medium"
          >
            <Sparkles className="size-3.5 text-primary" />
            <span>AI-powered internship matching</span>
          </motion.div>

          {user && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 text-lg font-medium text-muted-foreground"
            >
              Hi <span className="text-primary font-bold">{user.name}</span>, welcome back! Ready to land your dream internship? 🎯
            </motion.div>
          )}

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8">
            Find the Best{" "}
            <span className="gradient-text">Internships</span>{" "}
            Near You 🚀
          </h1>

          <p className="text-lg text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Upload your resume, discover local internships, and get matched based on
            your skills. Built for students and freshers chasing their first big break.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button variant="hero" size="xl" onClick={handleGetStarted}>
              Get Started
              <ArrowRight className="size-4" />
            </Button>
            <Button variant="glass" size="xl" onClick={handleUploadResume}>
              <Upload className="size-4" />
              Upload Resume
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[
                  "from-pink-400 to-purple-500",
                  "from-blue-400 to-cyan-500",
                  "from-amber-400 to-orange-500",
                ].map((g) => (
                  <div
                    key={g}
                    className={`size-7 rounded-full bg-gradient-to-br ${g} border-2 border-background`}
                  />
                ))}
              </div>
              <span>10K+ students hired</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="size-2 rounded-full bg-success animate-pulse" />
              <span>2K+ internships live now</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
          <motion.img
            src={heroImg}
            alt="Students discovering internships"
            width={1280}
            height={1024}
            className="relative w-full h-auto"
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Floating cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="absolute top-6 -left-2 sm:left-4 glass rounded-2xl p-3 shadow-card"
          >
            <div className="flex items-center gap-2">
              <div className="size-9 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Sparkles className="size-4 text-white" />
              </div>
              <div className="text-xs">
                <div className="font-semibold">94% Match</div>
                <div className="text-muted-foreground">Frontend Intern</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="absolute bottom-10 -right-2 sm:right-0 glass rounded-2xl p-3 shadow-card"
          >
            <div className="text-xs">
              <div className="text-muted-foreground">Stipend</div>
              <div className="font-semibold text-base">₹25,000/mo</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
