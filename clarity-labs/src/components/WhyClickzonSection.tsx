import { motion } from "framer-motion";
import { AnimatedSection } from "./AnimatedSection";
import { Shield, Route, Puzzle, Handshake } from "lucide-react";

const points = [
  { icon: Shield, text: "Single point of ownership" },
  { icon: Route, text: "Clear scope and phase-wise execution" },
  { icon: Puzzle, text: "No technical confusion or vendor chaos" },
  { icon: Handshake, text: "Built for long-term partnerships" },
];

export const WhyClickzonSection = () => {
  return (
    <section className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
      
      <div className="section-container relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Why <span className="gradient-text">Clickzon</span>
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {points.map((point, index) => (
            <motion.div
              key={point.text}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="glass-card-hover p-6 text-center h-full">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <point.icon className="w-7 h-7 text-primary" />
                </div>
                <p className="text-foreground font-medium">{point.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};