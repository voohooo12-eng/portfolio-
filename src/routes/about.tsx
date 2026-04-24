import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/AboutSection";
import { Testimonials } from "@/components/Testimonials";
import { WhyUs } from "@/components/WhyUs";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — I Design Studio" },
      { name: "description", content: "A European interior design studio founded on stillness, balance and warmth. Meet I Design." },
      { property: "og:title", content: "About — I Design Studio" },
      { property: "og:description", content: "A European interior design studio founded on stillness, balance and warmth." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="pt-44 pb-20 md:pt-56 md:pb-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="eyebrow text-gold mb-8">— About</p>
            <h1 className="font-display text-6xl md:text-8xl leading-[0.95] max-w-5xl">
              A studio of <em className="not-italic text-gold">quiet</em> conviction.
            </h1>
          </Reveal>
        </div>
      </section>
      <AboutSection />
      <WhyUs />
      <Testimonials />
    </>
  );
}
