import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";
import { WhoItsForSection } from "@/components/WhoItsForSection";
import { WhyClickzonSection } from "@/components/WhyClickzonSection";
import { HowWeWorkSection } from "@/components/HowWeWorkSection";
import { AboutSection } from "@/components/AboutSection";
import { StartProjectSection } from "@/components/StartProjectSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <WhatWeDoSection />
        <WhoItsForSection />
        <WhyClickzonSection />
        <HowWeWorkSection />
        <AboutSection />
        <StartProjectSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;