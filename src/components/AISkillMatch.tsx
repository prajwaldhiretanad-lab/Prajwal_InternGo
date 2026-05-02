import { motion } from "framer-motion";
import { Brain, Sparkles, TrendingUp } from "lucide-react";

const matches = [
  { role: "Frontend Developer Intern", percent: 94, color: "bg-gradient-primary" },
  { role: "UI/UX Designer Intern", percent: 87, color: "bg-gradient-to-r from-pink-500 to-purple-500" },
  { role: "Product Manager Intern", percent: 76, color: "bg-gradient-to-r from-amber-500 to-orange-500" },
  { role: "Data Analyst Intern", percent: 68, color: "bg-gradient-to-r from-cyan-500 to-blue-500" },
];

export function AISkillMatch() {
  return (
    <section id="ai-match" className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-soft" />
      <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-primary/15 blur-3xl rounded-full" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-5 text-sm font-medium">
            <Brain className="size-3.5 text-primary" />
            Powered by AI
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
            Smart Skill Match <span className="gradient-text">AI</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Upload your resume and let our AI analyze your skills, education, and
            interests to recommend the internships where you'll truly thrive.
          </p>

          <div className="space-y-4">
            {[
              { icon: Sparkles, text: "Resume parsed in seconds" },
              { icon: TrendingUp, text: "Personalized match scores" },
              { icon: Brain, text: "Learns from your applications" },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-gradient-primary/10 flex items-center justify-center">
                  <f.icon className="size-4 text-primary" />
                </div>
                <span className="font-medium">{f.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 shadow-elegant"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-sm text-muted-foreground">Your matches</div>
              <div className="font-semibold text-lg">Top recommendations</div>
            </div>
            <div className="size-12 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow animate-float">
              <Brain className="size-6 text-primary-foreground" />
            </div>
          </div>

          <div className="space-y-5">
            {matches.map((m, i) => (
              <motion.div
                key={m.role}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{m.role}</span>
                  <span className="text-sm font-bold gradient-text">{m.percent}%</span>
                </div>
                <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${m.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                    className={`h-full rounded-full ${m.color}`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
