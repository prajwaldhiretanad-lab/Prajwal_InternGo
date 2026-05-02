import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, ArrowLeft, Github, User } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/signup")({
  component: SignUp,
});

const signUpSchema = z.object({
  fullName: z.string().min(2, { message: "Full name is required." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(6, { message: "Password must be at least 6 characters." }),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

function SignUp() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  function onSubmit(data: SignUpFormValues) {
    login(data.email, data.fullName);
    toast.success("Account created successfully!");
    navigate({ to: "/" });
  }

  return (
    <div className="min-h-screen w-full flex bg-background">
      {/* Left Panel - Image/Brand */}
      <div className="hidden lg:flex flex-col w-1/2 relative bg-zinc-900 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 opacity-50 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        
        <div className="relative z-10 p-12 flex flex-col h-full justify-between">
          <Link to="/" className="flex items-center gap-2 w-fit group">
            <div className="size-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-transform">
              <ArrowLeft className="size-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-2xl ml-2 text-white">
              Intern<span className="gradient-text">Go</span>
            </span>
          </Link>

          <div className="max-w-md">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-display font-bold text-white mb-6 leading-tight"
            >
              Start building your resume with top companies.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-zinc-300 text-lg"
            >
              Get personalized internship recommendations based on your skills and location.
            </motion.p>
            
            {/* User Review Mock */}
            <div className="mt-12 space-y-4 max-w-sm">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-full relative"
              >
                <div className="absolute top-4 right-4 text-4xl text-white/10 font-serif leading-none">"</div>
                <div className="flex items-center gap-3 mb-2">
                  <img src="https://i.pravatar.cc/100?img=4" className="size-10 rounded-full border-2 border-zinc-800" alt="Michael T." />
                  <div>
                    <div className="text-white text-sm font-medium">Michael T.</div>
                    <div className="flex text-yellow-500 text-[10px] mt-0.5">★ ★ ★ ★ ★</div>
                  </div>
                </div>
                <p className="text-zinc-300 text-sm italic relative z-10">"As a freshman, I struggled to find roles. InternGo connected me with a fantastic startup near my campus."</p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl w-full relative"
              >
                <div className="absolute top-4 right-4 text-4xl text-white/10 font-serif leading-none">"</div>
                <div className="flex items-center gap-3 mb-2">
                  <img src="https://i.pravatar.cc/100?img=5" className="size-10 rounded-full border-2 border-zinc-800" alt="Emma R." />
                  <div>
                    <div className="text-white text-sm font-medium">Emma R.</div>
                    <div className="flex text-yellow-500 text-[10px] mt-0.5">★ ★ ★ ★ ★</div>
                  </div>
                </div>
                <p className="text-zinc-300 text-sm italic relative z-10">"I joined to find summer internships, but ended up getting a part-time offer during the semester! Highly recommend."</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Signup Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative overflow-hidden">
        {/* Mobile background gradients */}
        <div className="absolute top-0 -right-1/4 w-[150%] h-full bg-grid-white/[0.02] bg-[length:50px_50px] -z-10 lg:hidden" />
        <div className="absolute top-1/4 -right-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10 mix-blend-screen lg:hidden" />
        
        <Link to="/" className="absolute top-8 left-8 lg:hidden flex items-center gap-2">
           <ArrowLeft className="size-5" />
           <span className="text-sm font-medium">Back</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <h1 className="text-3xl font-display font-bold mb-3">Create an Account</h1>
            <p className="text-muted-foreground">Join InternGo to find your next opportunity</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <Button variant="outline" className="h-12 w-full rounded-xl gap-2 font-medium border-border/50 hover:bg-secondary/50 transition-all">
              <svg className="size-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Google
            </Button>
            <Button variant="outline" className="h-12 w-full rounded-xl gap-2 font-medium border-border/50 hover:bg-secondary/50 transition-all">
              <Github className="size-5" />
              GitHub
            </Button>
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-4 text-muted-foreground font-medium">Or continue with</span>
            </div>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2 relative group">
              <Label htmlFor="fullName" className="text-sm font-medium ml-1">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  id="fullName"
                  type="text"
                  placeholder="John Doe"
                  className="pl-11 h-12 rounded-xl bg-secondary/30 border-border/50 focus-visible:ring-primary/50 transition-all"
                  {...form.register("fullName")}
                />
              </div>
              {form.formState.errors.fullName && (
                <p className="text-xs text-destructive ml-1 mt-1">{form.formState.errors.fullName.message}</p>
              )}
            </div>

            <div className="space-y-2 relative group">
              <Label htmlFor="email" className="text-sm font-medium ml-1">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  className="pl-11 h-12 rounded-xl bg-secondary/30 border-border/50 focus-visible:ring-primary/50 transition-all"
                  {...form.register("email")}
                />
              </div>
              {form.formState.errors.email && (
                <p className="text-xs text-destructive ml-1 mt-1">{form.formState.errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2 relative group">
              <Label htmlFor="password" className="text-sm font-medium ml-1">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-11 h-12 rounded-xl bg-secondary/30 border-border/50 focus-visible:ring-primary/50 transition-all"
                  {...form.register("password")}
                />
              </div>
              {form.formState.errors.password && (
                <p className="text-xs text-destructive ml-1 mt-1">{form.formState.errors.password.message}</p>
              )}
            </div>

            <Button type="submit" variant="hero" className="w-full h-12 rounded-xl mt-6 font-semibold text-base shadow-lg shadow-primary/25">
              Create Account
            </Button>
          </form>

          <div className="mt-8 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link to="/login" className="text-primary font-semibold hover:underline">Sign in</Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
