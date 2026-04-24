import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import s1 from "@/assets/showcase-1.jpg";
import s2 from "@/assets/showcase-2.jpg";
import { Reveal } from "./Reveal";

interface Row {
  img: string;
  eyebrow: string;
  title: string;
  body: string;
  reverse?: boolean;
}

const rows: Row[] = [
  {
    img: s1,
    eyebrow: "— Project 01",
    title: "Quiet light, generous proportions.",
    body: "An apartment shaped by the rhythm of natural light. Curved volumes, soft plaster, and the warmth of European oak invite a slower way of living.",
  },
  {
    img: s2,
    eyebrow: "— Project 02",
    title: "A library, a sanctuary.",
    body: "Walnut joinery wraps a Georgian study from floor to ceiling, anchored by a deep navy backdrop and the soft glow of brass — a place to think.",
    reverse: true,
  },
];

function ShowcaseRow({ row }: { row: Row }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div ref={ref} className="grid gap-12 md:gap-20 md:grid-cols-12 items-center">
      <div className={`md:col-span-7 ${row.reverse ? "md:order-2" : ""}`}>
        <div className="relative overflow-hidden aspect-[16/10]">
          <motion.img
            style={{ y, scale: 1.2 }}
            src={row.img}
            alt={row.title}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
            width={1600}
            height={1200}
          />
        </div>
      </div>
      <Reveal className={`md:col-span-4 ${row.reverse ? "md:order-1 md:col-start-2" : "md:col-start-9"}`}>
        <p className="eyebrow text-gold mb-6">{row.eyebrow}</p>
        <h3 className="font-display text-4xl md:text-5xl leading-[1.05] mb-6">{row.title}</h3>
        <p className="text-foreground/70 leading-relaxed">{row.body}</p>
      </Reveal>
    </div>
  );
}

export function Showcase() {
  return (
    <section className="bg-card py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 md:px-10 space-y-32 md:space-y-44">
        {rows.map((r) => (
          <ShowcaseRow key={r.title} row={r} />
        ))}
      </div>
    </section>
  );
}
