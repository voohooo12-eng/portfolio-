import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";

const steps = [
  { n: "01", title: "Discovery", body: "We listen, we visit, we understand the light, the routines, the aspirations." },
  { n: "02", title: "Concept", body: "Mood, materiality, and spatial intent take shape across drawings and references." },
  { n: "03", title: "Design", body: "Detailed plans, joinery, lighting, finishes — every dimension considered." },
  { n: "04", title: "Delivery", body: "We orchestrate makers and trades through to the final styled handover." },
];

export function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 30%"] });
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} className="bg-navy text-cream py-32 md:py-44 relative overflow-hidden grain">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow text-gold mb-6">— How we work</p>
          <h2 className="font-display text-5xl md:text-6xl leading-[1.05] max-w-3xl mb-20">
            A four-stage <em className="not-italic text-gold">process</em>, refined over a decade.
          </h2>
        </Reveal>

        <div className="relative">
          <div className="absolute top-10 left-0 right-0 h-px bg-cream/15 hidden md:block" />
          <motion.div
            style={{ width: lineWidth }}
            className="absolute top-10 left-0 h-px bg-gold hidden md:block origin-left"
          />

          <div className="grid gap-12 md:grid-cols-4 md:gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="hidden md:block absolute top-[34px] left-0 w-2 h-2 rounded-full bg-gold" />
                <p className="font-display text-6xl text-gold/80 mb-6 md:mt-16">{s.n}</p>
                <h3 className="font-display text-2xl mb-3">{s.title}</h3>
                <p className="text-cream/65 leading-relaxed text-sm">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
