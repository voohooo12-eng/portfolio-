import { motion } from "framer-motion";
import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";
import { Home, Building2, Palette, Compass, Lightbulb, Sofa } from "lucide-react";

const services = [
  { icon: Home, title: "Residential Design", desc: "Private homes, apartments and country retreats — designed around how you live." },
  { icon: Building2, title: "Hospitality", desc: "Boutique hotels and restaurants with a sense of place and quiet luxury." },
  { icon: Compass, title: "Interior Architecture", desc: "Spatial planning, joinery and architectural detailing from concept to handover." },
  { icon: Sofa, title: "Furniture Curation", desc: "Bespoke pieces and curated collections from European and independent makers." },
  { icon: Palette, title: "Material & Colour", desc: "Considered palettes built around natural light, texture and timeless materials." },
  { icon: Lightbulb, title: "Lighting Design", desc: "Layered lighting schemes that sculpt mood, depth and atmosphere." },
];

export function ServicesSection() {
  return (
    <section className="bg-card pt-4 pb-10 md:pt-6 md:pb-14 relative">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-12 items-end mb-12">
          <Reveal className="md:col-span-7">
            <p className="eyebrow text-gold mb-6">— What we do</p>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
              A complete approach <br />
              to <em className="not-italic text-gold">considered</em> living.
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="md:col-span-4 md:col-start-9">
            <p className="text-foreground/70 leading-relaxed">
              Six disciplines, one philosophy. Each service is offered standalone or as part of a
              fully integrated turnkey project.
            </p>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-px bg-border md:grid-cols-3">
          {services.map((s) => (
            <StaggerItem key={s.title} className="bg-card">
              <motion.div
                whileHover={{ y: -10, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group ambient-panel hover-rise relative border border-transparent p-10 md:p-12 h-full lift cursor-default overflow-hidden"
              >
                <motion.div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold/0 via-gold/0 to-gold/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  whileHover={{ opacity: 1 }}
                />
                <motion.div
                  whileHover={{ rotate: -4, scale: 1.08, y: -2 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <s.icon className="text-gold mb-8" size={28} strokeWidth={1.2} />
                </motion.div>
                <h3 className="font-display text-3xl mb-4">
                  <span className="gold-underline">{s.title}</span>
                </h3>
                <p className="text-foreground/65 leading-relaxed">{s.desc}</p>
                <motion.span
                  className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-gold/0 via-gold/80 to-gold/0"
                  initial={{ scaleX: 0.2, opacity: 0.3 }}
                  whileHover={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
