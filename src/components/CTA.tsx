import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] bg-gradient-hero p-10 sm:p-16 text-center shadow-elegant"
        >
          <div className="absolute -top-20 -left-20 size-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 size-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <h2 className="text-4xl sm:text-6xl font-bold text-primary-foreground mb-4 leading-tight">
              Start Your Career <br className="hidden sm:block" />Journey Today
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              Join 10,000+ students who found their perfect internship through InternGo.
            </p>
            <Button
              size="xl"
              className="bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all shadow-glow"
              onClick={() => document.getElementById("search")?.scrollIntoView({ behavior: "smooth" })}
            >
              Find Internships <ArrowRight className="size-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
