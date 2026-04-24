import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const quotes = [
  {
    id: 0,
    lines: [
      "We don't decorate rooms.",
      "We compose atmospheres - where light, material and proportion become the work.",
    ],
    highlight: "atmospheres",
  },
  {
    id: 1,
    lines: [
      "A home should feel inevitable.",
      "Every surface, shadow and silence should belong exactly where it is.",
    ],
    highlight: "inevitable",
  },
  {
    id: 2,
    lines: [
      "Luxury is quiet precision.",
      "Craft, restraint and detail speaking softly in every corner.",
    ],
    highlight: "quiet precision",
  },
];

export function ParallaxQuote() {
  const ref = useRef<HTMLDivElement>(null);
  const [activeQuote, setActiveQuote] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0, 1, 1, 0]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % quotes.length);
    }, 4200);

    return () => window.clearInterval(intervalId);
  }, []);

  const current = quotes[activeQuote];
  const secondLine = current.lines[1];
  const [beforeHighlight, afterHighlight] = secondLine.split(current.highlight);

  return (
    <section ref={ref} className="relative py-32 md:py-48 overflow-hidden bg-background">
      <motion.div
        style={{ y: y1 }}
        className="absolute -left-10 top-10 font-display text-[18rem] md:text-[28rem] leading-none text-gold/8 select-none pointer-events-none"
      >
        "
      </motion.div>
      <motion.div
        style={{ y: y2 }}
        className="absolute -right-10 bottom-10 font-display text-[18rem] md:text-[28rem] leading-none text-gold/8 select-none pointer-events-none"
      >
        "
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative mx-auto max-w-4xl px-6 md:px-10 text-center"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow text-gold mb-8">— Philosophy</p>
            <p className="font-display text-3xl md:text-5xl leading-[1.2]">
              {current.lines[0]} <br />
              {beforeHighlight}
              <em className="not-italic text-gold">{current.highlight}</em>
              {afterHighlight}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-center gap-2">
          {quotes.map((quote, index) => (
            <span
              key={quote.id}
              className={`h-1 rounded-full transition-all duration-500 ${
                index === activeQuote ? "w-8 bg-gold/80" : "w-3 bg-gold/25"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
