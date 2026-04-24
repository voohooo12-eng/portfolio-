import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 py-4"
          : "bg-transparent py-7"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
        <Link to="/" className="flex items-baseline gap-2 group">
          <span className={`font-display text-2xl tracking-tight ${scrolled ? "text-foreground" : "text-gold"}`}>I</span>
          <span className="h-1 w-1 rounded-full bg-gold transition-transform duration-500 group-hover:scale-150" />
          <span className={`font-display text-2xl tracking-tight ${scrolled ? "text-foreground" : "text-cream"}`}>Design</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`eyebrow transition-colors gold-underline ${
                scrolled
                  ? "text-foreground/80 hover:text-foreground"
                  : "text-cream/90 hover:text-gold"
              }`}
              activeProps={{ className: scrolled ? "text-foreground" : "text-gold" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/contact"
          className={`hidden md:inline-flex eyebrow border px-5 py-3 transition-colors ${
            scrolled
              ? "border-foreground/30 text-foreground hover:border-gold hover:text-gold"
              : "border-cream/60 text-cream hover:border-gold hover:text-gold"
          }`}
        >
          Start a project
        </Link>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`md:hidden ${scrolled ? "text-foreground" : "text-cream"}`}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className={`md:hidden border-t mt-4 py-6 px-6 animate-fade-in ${
          scrolled
            ? "bg-background border-border"
            : "bg-navy/95 backdrop-blur border-cream/20"
        }`}
        >
          <nav className="flex flex-col gap-5">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={`eyebrow ${scrolled ? "text-foreground" : "text-cream hover:text-gold"}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
