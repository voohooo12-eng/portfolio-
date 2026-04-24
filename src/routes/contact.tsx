import { createFileRoute } from "@tanstack/react-router";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — I Design Studio" },
      { name: "description", content: "Begin your project. Tell us about your space and intentions — we respond within two working days." },
      { property: "og:title", content: "Contact — I Design Studio" },
      { property: "og:description", content: "Begin your project with I Design Studio." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <section className="pt-44 pb-12 md:pt-56 md:pb-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="eyebrow text-gold mb-8">— Contact</p>
            <h1 className="font-display text-6xl md:text-8xl leading-[0.95] max-w-5xl">
              Let's <em className="not-italic text-gold">begin</em>.
            </h1>
          </Reveal>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
