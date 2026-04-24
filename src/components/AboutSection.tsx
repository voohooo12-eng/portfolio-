import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import portrait from "@/assets/about-portrait.jpg";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";
import { Link } from "@tanstack/react-router";

export function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);

  return (
    <section ref={ref} className="relative py-20 md:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-10 grid gap-16 md:grid-cols-12 items-center">
        <div className="md:col-span-5 relative">
          <div className="relative overflow-hidden aspect-[2/3] md:aspect-[3/4]">
            <motion.img
              style={{ y: imgY }}
              src={portrait}
              alt="Founder of I Design"
              className="absolute inset-0 h-full w-full object-cover object-top md:object-center"
              loading="lazy"
              width={1080}
              height={1600}
            />
          </div>
          <Reveal delay={0.3} className="absolute -bottom-8 -right-4 md:-right-8 bg-navy text-cream px-8 py-6 max-w-[240px]">
            <p className="font-display text-5xl text-gold leading-none">12<span className="text-2xl">+</span></p>
            <p className="eyebrow text-cream/70 mt-2">years crafting interiors</p>
          </Reveal>
        </div>

        <StaggerGroup className="md:col-span-6 md:col-start-7">
          <StaggerItem>
            <p className="eyebrow text-gold mb-6">— About the studio</p>
          </StaggerItem>
          <StaggerItem>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
              Architecture of <em className="not-italic text-gold">stillness</em>, balance, and warmth.
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-8 text-lg text-foreground/75 leading-relaxed max-w-xl">
              Founded on the belief that great interiors are felt before they are seen, I Design
              shapes residential and hospitality spaces with a quiet sense of luxury — where light,
              material, and proportion become the protagonists.
            </p>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-5 text-lg text-foreground/75 leading-relaxed max-w-xl">
              Our work spans private homes in Paris, boutique hotels in Lisbon, and curated
              hospitality across Europe. Every project begins with listening.
            </p>
          </StaggerItem>
          <StaggerItem>
            <Link
              to="/about"
              className="mt-10 inline-flex eyebrow text-foreground gold-underline"
            >
              Read our story →
            </Link>
          </StaggerItem>
        </StaggerGroup>
      </div>
    </section>
  );
}
