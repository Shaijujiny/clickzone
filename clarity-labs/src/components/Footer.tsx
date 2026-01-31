import { motion } from "framer-motion";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <a href="#"   className="flex items-center group"
             style={{ lineHeight: "1" }}>
              <div >
               <img
            src="/logo.png"
            alt="Clickzon Logo"
            style={{
              height: "75px",   // bigger logo
              width: "auto",
              objectFit: "contain",
              display: "block",
              marginRight: "-20px" // very small gap
            }}
          />
              </div>
              <span
            className="font-heading font-bold text-2xl text-foreground group-hover:text-primary transition-colors"
            style={{ lineHeight: "1" }}
          >
            Clickzon
          </span>
            </a>
            <p className="text-muted-foreground text-sm">
              Crafting Your Digital Journey
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6 text-sm">
            <a href="#what-we-do" className="text-muted-foreground hover:text-foreground transition-colors">
              What We Do
            </a>
            <a href="#how-we-work" className="text-muted-foreground hover:text-foreground transition-colors">
              How We Work
            </a>
            <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
              About
            </a>
            <a href="#start-project" className="text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </a>
          </div>

          {/* Copyright */}
          <p className="text-muted-foreground text-sm">
            © {currentYear} Clickzon. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};