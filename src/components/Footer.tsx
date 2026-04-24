import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-cream relative grain overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10 pt-24 pb-10">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <h3 className="font-display text-5xl md:text-6xl leading-[0.95]">
              Let's design <br />
              something <em className="text-gold not-italic">timeless</em>.
            </h3>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-3 eyebrow text-cream gold-underline"
            >
              Begin your project →
            </Link>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow text-gold mb-5">Studio</p>
            <ul className="space-y-3 text-cream/80">
              <li>14 Marais Street</li>
              <li>Paris, 75004</li>
              <li>+33 1 42 00 00 00</li>
              <li>hello@idesign.studio</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-gold mb-5">Navigate</p>
            <ul className="space-y-3">
              <li><Link to="/about" className="gold-underline">About</Link></li>
              <li><Link to="/services" className="gold-underline">Services</Link></li>
              <li><Link to="/projects" className="gold-underline">Projects</Link></li>
              <li><Link to="/contact" className="gold-underline">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-cream/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-xs text-cream/60">
            © {new Date().getFullYear()} I Design Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {[Instagram, Linkedin, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="text-cream/60 hover:text-gold transition-all duration-500 hover:drop-shadow-[0_0_12px_var(--gold)]"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
