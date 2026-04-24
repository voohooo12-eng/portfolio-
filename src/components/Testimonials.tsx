import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";

const items = [
  {
    quote:
      "I Design transformed our family home into something that feels both grand and intimately ours. Every detail was considered with extraordinary care.",
    name: "Amélie Laurent",
    role: "Private client, Paris 7e",
  },
  {
    quote:
      "Their ability to read a space — and the people who will live in it — is unmatched. We collaborate on every new property in our portfolio.",
    name: "Hugo Vasconcelos",
    role: "Founder, Travertine Hotels",
  },
  {
    quote:
      "Calm, rigorous, and quietly brilliant. The studio brought a coherence to our restaurant that guests notice without being able to name.",
    name: "Sofia Bertoni",
    role: "Owner, Marquise · Milan",
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 6500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="py-32 md:py-44">
      <div className="mx-auto max-w-5xl px-6 md:px-10 text-center">
        <Reveal>
          <p className="eyebrow text-gold mb-10">— In their words</p>
        </Reveal>

        <div className="ambient-panel relative min-h-[280px] border border-border/40 px-6 py-10 md:min-h-[240px] md:px-10">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl md:text-5xl leading-[1.2] text-foreground"
            >
              <span className="text-gold">"</span>
              {items[i].quote}
              <span className="text-gold">"</span>
              <footer className="mt-10 not-italic">
                <p className="font-sans text-base text-foreground">{items[i].name}</p>
                <p className="eyebrow text-foreground/55 mt-1">{items[i].role}</p>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-center gap-3">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Show testimonial ${idx + 1}`}
              className={`h-[2px] transition-all duration-700 ${
                idx === i ? "w-14 bg-gold shadow-[0_0_14px_-4px_var(--color-gold)]" : "w-6 bg-foreground/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
