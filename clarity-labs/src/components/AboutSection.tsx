import { AnimatedSection } from "./AnimatedSection";
import { MapPin } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 lg:py-32">
      <div className="section-container">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              About <span className="gradient-text">Clickzon</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="glass-card p-8 lg:p-12 space-y-6">
              <p className="text-muted-foreground text-lg leading-relaxed">
                Clickzon was created to solve a common problem — businesses struggling with ideas, multiple vendors, and no real ownership.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                We act as the <span className="text-foreground font-medium">control layer between vision and execution</span>. Instead of pushing technology jargon, we focus on clarity, accountability, and delivery.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Clickzon is a founder-led digital solutions company working with startups and growing businesses that want their digital journey handled properly.
              </p>
              
              <div className="pt-6 border-t border-border/30 flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Based in Bengaluru, India</span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};