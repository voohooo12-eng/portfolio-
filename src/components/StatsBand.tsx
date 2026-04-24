import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { Reveal } from "./Reveal";

interface Stat {
  value: number;
  suffix?: string;
  label: string;
}

const stats: Stat[] = [
  { value: 12, suffix: "+", label: "Years of practice" },
  { value: 86, label: "Completed projects" },
  { value: 14, label: "Countries served" },
  { value: 32, label: "Awards & features" },
];

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toString() + suffix);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, to, { duration: 2.2, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [inView, count, to]);

  useEffect(() => {
    return rounded.on("change", (v) => {
      if (ref.current) ref.current.textContent = v;
    });
  }, [rounded]);

  return <span ref={ref}>0{suffix}</span>;
}

export function StatsBand() {
  return (
    <section className="py-8 md:py-10 bg-card">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid gap-12 md:grid-cols-4 md:gap-8">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="border-l border-border pl-6 md:pl-8">
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span className="pointer-events-none absolute -left-6 top-0 h-full w-px bg-gradient-to-b from-gold/0 via-gold/70 to-gold/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="font-display text-6xl md:text-7xl text-gold leading-none">
                <Counter to={s.value} suffix={s.suffix} />
              </p>
              <p className="eyebrow text-foreground/60 mt-4">{s.label}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
