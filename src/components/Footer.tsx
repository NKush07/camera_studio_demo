import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";

const Footer = () => (
  <footer className="py-24 px-6 md:px-12 border-t border-border bg-background">
    <div className="max-w-screen-2xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-16">
        <div>
          <h2 className="font-serif text-5xl md:text-7xl uppercase font-light tracking-widest text-muted-foreground">
            Vanguard
          </h2>
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mt-4">
            Capturing moments that last forever
          </p>
        </div>
        <div className="flex gap-16">
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Navigate</span>
            {["Portfolio", "Services", "About", "Contact"].map((item) => (
              <Link key={item} to={`/${item.toLowerCase()}`} className="text-sm text-foreground hover:text-muted-foreground transition-colors">
                {item}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Connect</span>
            <div className="flex gap-4 mt-1">
              <a href="#" className="text-foreground hover:text-muted-foreground transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-foreground hover:text-muted-foreground transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-foreground hover:text-muted-foreground transition-colors"><Twitter size={18} /></a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          © 2024 Studio Vanguard. All rights reserved.
        </p>
        <p className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
          Based in India
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
