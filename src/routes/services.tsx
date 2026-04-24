import { createFileRoute } from "@tanstack/react-router";
import { ServicesSection } from "@/components/ServicesSection";
import { ProcessSection } from "@/components/ProcessSection";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — I Design Studio" },
      { name: "description", content: "Residential design, hospitality, interior architecture, furniture curation, material & colour, lighting design." },
      { property: "og:title", content: "Services — I Design Studio" },
      { property: "og:description", content: "A complete approach to considered living. Six disciplines, one philosophy." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="pt-44 pb-20 md:pt-56 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="eyebrow text-gold mb-8">— Services</p>
            <h1 className="font-display text-6xl md:text-8xl leading-[0.95] max-w-5xl">
              Discipline at every <em className="not-italic text-gold">scale</em>.
            </h1>
          </Reveal>
        </div>
      </section>
      <ServicesSection />
      <ProcessSection />
    </>
  );
}
