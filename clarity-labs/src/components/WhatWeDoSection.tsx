import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { Monitor, Smartphone, Cog, Headphones } from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "Digital Product Execution",
    description: "Websites, mobile apps, and custom platforms built with a clear roadmap and accountable delivery.",
  },
  {
    icon: Smartphone,
    title: "Business Websites & Platforms",
    description: "Professional, scalable websites designed to support real business goals — not just look good.",
  },
  {
    icon: Cog,
    title: "Growth Systems & Automation",
    description: "Online ordering, booking systems, payment flows, and internal tools that simplify operations.",
  },
  {
    icon: Headphones,
    title: "Ongoing Support & Scaling",
    description: "We don't disappear after launch. We support, improve, and scale what we build.",
  },
];

export const WhatWeDoSection = () => {
  return (
    <section id="what-we-do" className="py-24 lg:py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent" />
      
      <div className="section-container relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            What We <span className="gradient-text">Do</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We help businesses turn ideas into working digital systems.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <StaggerItem key={service.title}>
              <div className="glass-card-hover p-8 h-full group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-3 text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <AnimatedSection delay={0.3} className="mt-12 text-center">
          <p className="text-muted-foreground italic">
            "We don't just build software. We manage clarity, timelines, and outcomes."
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};