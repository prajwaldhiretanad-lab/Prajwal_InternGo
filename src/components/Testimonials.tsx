import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Priya Sharma",
    role: "Frontend Intern @ Razorpay",
    avatar: "from-pink-400 to-purple-500",
    initial: "P",
    text: "InternGo's AI matched me with Razorpay in 2 days. The resume analyzer pinpointed exactly what to improve. Best platform for freshers, hands down.",
  },
  {
    name: "Arjun Mehta",
    role: "Data Analyst Intern @ Zoho",
    avatar: "from-blue-400 to-cyan-500",
    initial: "A",
    text: "Found a remote internship near my hometown. The location filter is a game changer. I got 3 offers in a week and it's all free!",
  },
  {
    name: "Sneha Reddy",
    role: "UX Intern @ Swiggy",
    avatar: "from-amber-400 to-orange-500",
    initial: "S",
    text: "The interface is so clean and the match scores are scary accurate. I applied to 5 internships and got interviews from all of them.",
  },
  {
    name: "Rahul Verma",
    role: "Software Intern @ Microsoft",
    avatar: "from-emerald-400 to-teal-500",
    initial: "R",
    text: "The website design is incredibly smooth and easy to navigate. It feels so premium compared to other clunky job boards out there.",
  },
  {
    name: "Ayesha Khan",
    role: "Marketing Intern @ Meta",
    avatar: "from-indigo-400 to-blue-500",
    initial: "A",
    text: "I love the new dark mode and the application tracking kanban board. InternGo literally made finding an internship fun instead of stressful.",
  },
  {
    name: "Karan Patel",
    role: "Cloud Intern @ Amazon",
    avatar: "from-rose-400 to-red-500",
    initial: "K",
    text: "Super fast load times and no annoying popups. The platform just works. Found my AWS internship within 48 hours of making my profile.",
  },
];

export function Testimonials() {
  return (
    <section className="py-32 sm:py-40 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-soft" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Loved by <span className="gradient-text">students</span> nationwide
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real stories from real interns who landed their dream roles using our platform.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass rounded-3xl p-8 shadow-card hover:shadow-elegant transition-all duration-500 ease-out"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="size-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-8 text-foreground/90">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <div
                  className={`size-12 rounded-full bg-gradient-to-br ${r.avatar} flex items-center justify-center text-white font-semibold shadow-glow`}
                >
                  {r.initial}
                </div>
                <div>
                  <div className="font-semibold text-sm">{r.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{r.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
