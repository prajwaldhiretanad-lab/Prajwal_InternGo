import { motion } from "framer-motion";
import { MapPin, Zap, Brain, GraduationCap } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Nearby Opportunities",
    desc: "Find internships in your city with smart location filtering and commute insights.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Zap,
    title: "Direct Apply",
    desc: "One-click apply to top companies. No middlemen, no hidden fees, no waiting.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Brain,
    title: "AI Matching",
    desc: "Our AI scans your skills and recommends roles where you'll actually get hired.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: GraduationCap,
    title: "Student Friendly",
    desc: "Built by students, for students. Free forever with mentor support included.",
    color: "from-emerald-500 to-teal-500",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Why students <span className="gradient-text">choose us</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to launch your career, in one beautifully simple platform.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass rounded-3xl p-6 shadow-card hover:shadow-elegant transition-all group"
            >
              <div
                className={`size-14 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-glow group-hover:scale-110 transition-transform`}
              >
                <f.icon className="size-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
