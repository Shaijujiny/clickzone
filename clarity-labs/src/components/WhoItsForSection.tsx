import { AnimatedSection, SlideInLeft, SlideInRight } from "./AnimatedSection";
import { Check, X } from "lucide-react";

const forList = [
  "You have an idea but no in-house technical team",
  "You want one accountable partner instead of multiple vendors",
  "You care about long-term growth, not shortcuts",
];

const notForList = [
  "You are only looking for the cheapest quote",
  "You want someone to 'just code' without planning",
  "You don't value structure and accountability",
];

export const WhoItsForSection = () => {
  return (
    <section className="py-24 lg:py-32">
      <div className="section-container">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Who Clickzon Is <span className="gradient-text">For</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* For */}
          <SlideInLeft>
            <div className="glass-card p-8 h-full border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground">
                  Perfect Fit
                </h3>
              </div>
              <ul className="space-y-4">
                {forList.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SlideInLeft>

          {/* Not For */}
          <SlideInRight>
            <div className="glass-card p-8 h-full border-destructive/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-destructive/20 flex items-center justify-center">
                  <X className="w-5 h-5 text-destructive" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-foreground">
                  Not a Match
                </h3>
              </div>
              <ul className="space-y-4">
                {notForList.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-destructive/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <X className="w-3 h-3 text-destructive" />
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SlideInRight>
        </div>
      </div>
    </section>
  );
};