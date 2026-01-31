import { AnimatedSection } from "./AnimatedSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { useState } from "react";

export const StartProjectSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    projectDescription: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <section id="start-project" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      
      <div className="section-container relative z-10">
        <div className="max-w-2xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
              Start a <span className="gradient-text">Project</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-2">
              Have an idea or a business problem you want to solve digitally?
            </p>
            <p className="text-muted-foreground">
              We'll help you understand the right next step.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <form onSubmit={handleSubmit} className="glass-card p-8 lg:p-10 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-foreground">Name *</Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-muted/50 border-border/50 focus:border-primary/50 transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-foreground">Business / Company *</Label>
                <Input
                  id="company"
                  type="text"
                  required
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="bg-muted/50 border-border/50 focus:border-primary/50 transition-colors"
                  placeholder="Your business name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectDescription" className="text-foreground">
                  What are you trying to build? *
                </Label>
                <Textarea
                  id="projectDescription"
                  required
                  value={formData.projectDescription}
                  onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
                  className="bg-muted/50 border-border/50 focus:border-primary/50 transition-colors min-h-[150px] resize-none"
                  placeholder="Describe your idea or the problem you're trying to solve..."
                />
              </div>

              <Button type="submit" variant="hero" size="lg" className="w-full group">
                Discuss Your Project
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                We'll review your requirement and suggest a clear direction. No obligation.
              </p>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};