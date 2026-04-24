import { motion } from "framer-motion";

const words = [
  "Residential",
  "Hospitality",
  "Architecture",
  "Lighting",
  "Curation",
  "Materiality",
  "Bespoke Joinery",
];

export function Marquee() {
  return (
    <section className="bg-navy text-cream py-5 overflow-hidden border-y border-cream/10">
      <motion.div
        className="flex w-max min-w-max items-center gap-10 whitespace-nowrap will-change-transform"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 48, ease: "linear", repeat: Infinity, repeatType: "loop" }}
      >
        {[...words, ...words].map((w, i) => (
          <span key={`${w}-${i}`} className="font-display flex items-center gap-10 text-2xl md:text-4xl">
            {w}
            <span className="text-gold text-lg md:text-xl">✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
