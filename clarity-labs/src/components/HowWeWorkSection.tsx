import { motion } from "framer-motion";
import { AnimatedSection } from "./AnimatedSection";
import { Lightbulb, Map, Code2, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: Lightbulb,
    title: "Understand the Business",
    description: "We start by understanding your business, goals, and constraints — not just features.",
  },
  {
    step: 2,
    icon: Map,
    title: "Define Scope & Roadmap",
    description: "We break the idea into clear phases so you can launch faster and scale safely.",
  },
  {
    step: 3,
    icon: Code2,
    title: "Execute with Our Technical Team",
    description: "Development is handled by Clickzon's in-house and long-term technical collaborators.",
  },
  {
    step: 4,
    icon: Rocket,
    title: "Review, Test & Launch",
    description: "We review progress, test thoroughly, and prepare for a smooth launch.",
  },
  {
    step: 5,
    icon: TrendingUp,
    title: "Optimize & Scale",
    description: "Post-launch, we refine, improve, and scale based on real usage and feedback.",
  },
];

export const HowWeWorkSection = () => {
  return (
    <section id="how-we-work" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-transparent to-muted/30" />
      
      <div className="section-container relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            How We <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We believe good digital products are built through clarity, structure, and ownership.
          </p>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-primary/30 hidden sm:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col sm:flex-row items-start gap-6 ${
                  index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                }`}
              >
                {/* Step Number Circle */}
                <div className="hidden sm:flex absolute left-8 md:left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-background border-2 border-primary items-center justify-center z-10">
                  <span className="text-primary font-heading font-bold text-xl">{step.step}</span>
                </div>

                {/* Content Card */}
                <div className={`sm:w-1/2 ${index % 2 === 0 ? "sm:pr-16 md:pr-20" : "sm:pl-16 md:pl-20"}`}>
                  <div className="glass-card-hover p-6 sm:p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="sm:hidden w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-primary font-bold">{step.step}</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                        <step.icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="font-heading font-semibold text-lg text-foreground">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed pl-0 sm:pl-0">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="hidden sm:block sm:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Key Statement */}
        <AnimatedSection delay={0.5} className="mt-16">
          <div className="glass-card p-8 text-center max-w-3xl mx-auto border-primary/30">
            <p className="text-lg md:text-xl text-foreground font-medium">
              Clickzon remains the <span className="gradient-text">single point of ownership</span> and accountability throughout the project.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};