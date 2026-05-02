import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  Code2, 
  Database, 
  Layout, 
  Smartphone, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  Lightbulb,
  Building2,
  Users,
  Brain
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/roadmaps")({
  component: RoadmapsPage,
});

const careerPaths = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    icon: BarChart3,
    color: "from-blue-500 to-cyan-500",
    description: "Turn raw data into meaningful insights that drive business decisions.",
    steps: [
      { title: "Excel & Statistics", desc: "Master pivot tables, formulas, and statistical concepts like mean, median, and hypothesis testing." },
      { title: "SQL Mastery", desc: "Learn to query databases, join tables, and extract specific datasets efficiently." },
      { title: "Python/R Programming", desc: "Use libraries like Pandas, NumPy, or tidyverse for data cleaning and analysis." },
      { title: "Data Visualization", desc: "Create stunning dashboards using Tableau, PowerBI, or Matplotlib/Seaborn." }
    ],
    expectations: [
      "Strong logical reasoning and analytical skills.",
      "Ability to translate complex data into business stories.",
      "Attention to detail and accuracy in reporting."
    ]
  },
  {
    id: "frontend-dev",
    title: "Frontend Developer",
    icon: Layout,
    color: "from-purple-500 to-pink-500",
    description: "Build beautiful, interactive, and responsive user interfaces.",
    steps: [
      { title: "HTML & CSS", desc: "Semantic HTML5, CSS3 Flexbox/Grid, and responsive design principles." },
      { title: "Modern JavaScript", desc: "Master ES6+ features, DOM manipulation, and asynchronous programming." },
      { title: "Frameworks (React/Next.js)", desc: "Learn component-based architecture, state management, and routing." },
      { title: "Tools & Testing", desc: "Git version control, npm/yarn, and basic unit testing (Jest/Cypress)." }
    ],
    expectations: [
      "An eye for design and user experience (UX).",
      "Knowledge of web performance and SEO basics.",
      "Collaborative mindset for working with designers."
    ]
  },
  {
    id: "backend-dev",
    title: "Backend Developer",
    icon: Code2,
    color: "from-emerald-500 to-teal-500",
    description: "Design the logic, databases, and APIs that power the web.",
    steps: [
      { title: "Language Proficiency", desc: "Master a language like Node.js, Python (Django), or Java (Spring Boot)." },
      { title: "Database Systems", desc: "Understand Relational (PostgreSQL) and NoSQL (MongoDB) databases." },
      { title: "API Development", desc: "Design RESTful APIs, handle authentication (JWT), and middleware." },
      { title: "System Design", desc: "Learn about caching, load balancing, and server-side security." }
    ],
    expectations: [
      "Deep understanding of data structures and algorithms.",
      "Experience with version control and team collaboration.",
      "Security-first approach to data handling."
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Analyst",
    icon: ShieldCheck,
    color: "from-orange-500 to-red-500",
    description: "Protect systems, networks, and data from digital attacks.",
    steps: [
      { title: "Networking Basics", desc: "Learn TCP/IP, DNS, Firewalls, and VPNs inside out." },
      { title: "OS Fundamentals", desc: "Master Linux/Unix commands and Windows server security." },
      { title: "Security Protocols", desc: "Understand encryption (SSL/TLS), hashing, and identity management." },
      { title: "Ethical Hacking", desc: "Learn penetration testing tools like Kali Linux, Metasploit, and Nmap." }
    ],
    expectations: [
      "Fast-paced problem solving under pressure.",
      "Ethical mindset and extreme attention to detail.",
      "Willingness to keep up with evolving threats."
    ]
  }
];

function RoadmapsPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl sm:text-6xl font-bold mb-6">
              Career <span className="gradient-text">Roadmaps</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Not sure where to start? We've mapped out the essential steps for the most in-demand 
              IT roles. Follow these guides to become job-ready for top MNCs.
            </p>
          </motion.div>

          {/* Roadmaps Grid */}
          <div className="space-y-32">
            {careerPaths.map((path, idx) => (
              <motion.section 
                key={path.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="grid lg:grid-cols-5 gap-12 items-start">
                  {/* Left: Role Info */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className={`size-16 rounded-2xl bg-gradient-to-br ${path.color} flex items-center justify-center text-white shadow-glow`}>
                      <path.icon className="size-8" />
                    </div>
                    <h2 className="text-4xl font-bold">{path.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {path.description}
                    </p>
                    
                    <div className="glass rounded-3xl p-8 space-y-4">
                      <h3 className="text-xl font-bold flex items-center gap-2">
                        <Building2 className="size-5 text-primary" />
                        What MNCs Look For
                      </h3>
                      <ul className="space-y-3">
                        {path.expectations.map((exp, i) => (
                          <li key={i} className="flex gap-3 text-sm text-muted-foreground italic">
                            <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                              <CheckCircle2 className="size-3 text-primary" />
                            </div>
                            {exp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right: Steps */}
                  <div className="lg:col-span-3 space-y-8 relative pt-4">
                    <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-border lg:block hidden" />
                    
                    {path.steps.map((step, sIdx) => (
                      <motion.div 
                        key={sIdx}
                        whileHover={{ x: 10 }}
                        className="relative pl-0 lg:pl-16 group"
                      >
                        <div className="absolute left-4 lg:left-4 top-1 size-4 rounded-full bg-primary border-4 border-background z-10 lg:block hidden" />
                        <div className="glass rounded-2xl p-6 hover:shadow-elegant transition-all border border-transparent hover:border-primary/20">
                          <div className="flex items-center gap-4 mb-2">
                            <span className="text-primary font-display font-bold text-lg">0{sIdx + 1}</span>
                            <h4 className="font-bold text-xl">{step.title}</h4>
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed">
                            {step.desc}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.section>
            ))}
          </div>

          {/* Tips Section */}
          <motion.section 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-40 glass rounded-[3rem] p-12 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-primary opacity-5 -z-10" />
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Lightbulb className="size-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Pro-Tips for Interns</h2>
              <div className="grid sm:grid-cols-3 gap-8">
                <div className="space-y-3">
                  <Users className="size-6 text-primary mx-auto" />
                  <h4 className="font-semibold">Network Early</h4>
                  <p className="text-xs text-muted-foreground">Connect with recruiters on LinkedIn before applying.</p>
                </div>
                <div className="space-y-3">
                  <Brain className="size-6 text-primary mx-auto" />
                  <h4 className="font-semibold">Projects Over Theory</h4>
                  <p className="text-xs text-muted-foreground">Build real apps. Theory is good, code is better.</p>
                </div>
                <div className="space-y-3">
                  <ArrowRight className="size-6 text-primary mx-auto" />
                  <h4 className="font-semibold">Be Curious</h4>
                  <p className="text-xs text-muted-foreground">Companies love interns who ask "Why?" and "How?".</p>
                </div>
              </div>
              <Button variant="hero" size="xl" className="mt-8" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                Start Your Journey Now
              </Button>
            </div>
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
