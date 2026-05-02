import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Building2, Calendar, MapPin, Wallet, Bell, Eye, Sparkles, CheckCircle2 } from "lucide-react";
import type { Internship } from "@/data/internships";

export const Route = createFileRoute("/profile")({
  component: ProfilePage,
});

interface Application extends Internship {
  appliedAt: string;
}

const mockNotifications = [
  {
    id: 1,
    type: "view",
    title: "Microsoft viewed your profile",
    message: "A recruiter from Microsoft recently viewed your resume and skills.",
    time: "2 hours ago",
    icon: Eye,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    id: 2,
    type: "match",
    title: "3 new internships match your skills",
    message: "We found new React and TypeScript roles that perfectly match your profile.",
    time: "5 hours ago",
    icon: Sparkles,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  {
    id: 3,
    type: "update",
    title: "Application Reviewed",
    message: "Your application for Frontend Intern at Google was moved to 'Under Review'.",
    time: "1 day ago",
    icon: CheckCircle2,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
];

function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    // If not logged in, wait a bit for rehydration, then redirect if still no user
    if (user === null) {
      const timer = setTimeout(() => {
        if (!localStorage.getItem("interngo_user")) {
          navigate({ to: "/login" });
        }
      }, 100);
      return () => clearTimeout(timer);
    }

    const storedApps = localStorage.getItem("interngo_applications");
    if (storedApps) {
      try {
        setApplications(JSON.parse(storedApps));
      } catch (e) {
        console.error("Failed to parse applications", e);
      }
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <div className="glass rounded-3xl p-8 mb-12 flex flex-col md:flex-row items-center gap-8 shadow-card relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <Sparkles className="w-64 h-64" />
            </div>
            <div className="size-24 rounded-full bg-gradient-primary flex items-center justify-center text-4xl text-white font-bold shadow-glow z-10">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="text-center md:text-left z-10">
              <h1 className="text-3xl font-bold mb-2">{user.name}</h1>
              <p className="text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Calendar className="size-5 text-primary" />
                My Applications
              </h2>
              
              {applications.length === 0 ? (
                <div className="glass rounded-3xl p-12 text-center border-dashed border-2 border-border/50">
                  <h3 className="text-xl font-medium mb-2">No applications yet</h3>
                  <p className="text-muted-foreground">You haven't applied to any internships. Head back home to find your perfect match!</p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {applications.map((app, i) => (
                    <div key={i} className="glass rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between hover:shadow-card transition-all duration-300">
                      <div className="flex items-center gap-4">
                        <div className={`size-12 rounded-xl bg-gradient-to-br ${app.color} flex items-center justify-center text-white font-bold shadow-glow shrink-0`}>
                          {app.logo}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{app.title}</h3>
                          <div className="text-sm text-muted-foreground flex flex-wrap items-center gap-3 mt-1">
                            <span className="flex items-center gap-1"><Building2 className="size-3" /> {app.company}</span>
                            <span className="flex items-center gap-1"><MapPin className="size-3" /> {app.location}</span>
                            <span className="flex items-center gap-1"><Wallet className="size-3" /> {app.stipend}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col items-end gap-2 w-full sm:w-auto shrink-0">
                        <span className="px-3 py-1 bg-success/20 text-success text-xs font-medium rounded-full border border-success/30">
                          Applied
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="size-3" />
                          {new Date(app.appliedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-1">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Bell className="size-5 text-primary" />
                  Alerts
                </h2>
                <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-1 rounded-full">
                  {mockNotifications.length} New
                </span>
              </div>
              
              <div className="glass rounded-3xl p-6 shadow-card flex flex-col gap-5 relative overflow-hidden">
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
                
                {mockNotifications.map((notif) => {
                  const Icon = notif.icon;
                  return (
                    <div key={notif.id} className="group flex gap-4 items-start p-3 -mx-3 rounded-2xl hover:bg-background/50 transition-colors cursor-pointer">
                      <div className={`mt-1 size-10 rounded-full ${notif.bg} ${notif.color} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{notif.title}</h4>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{notif.message}</p>
                        <span className="text-[10px] text-muted-foreground/70 mt-2 block font-medium uppercase tracking-wider">{notif.time}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
