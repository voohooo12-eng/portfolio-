import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { Marquee } from "@/components/Marquee";
import { StatsBand } from "@/components/StatsBand";
import { ServicesSection } from "@/components/ServicesSection";
import { InteriorDesignerVideo } from "@/components/InteriorDesignerVideo";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ParallaxQuote } from "@/components/ParallaxQuote";
import { Showcase } from "@/components/Showcase";
import { ProcessSection } from "@/components/ProcessSection";
import { Testimonials } from "@/components/Testimonials";
import { WhyUs } from "@/components/WhyUs";
import { ContactSection } from "@/components/ContactSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "I Design — Interior Architecture & Design Studio" },
      { name: "description", content: "Designing spaces that reflect you. A European interior design studio crafting residential and hospitality interiors with calm, considered detail." },
      { property: "og:title", content: "I Design — Interior Architecture & Design Studio" },
      { property: "og:description", content: "Designing spaces that reflect you. Residential and hospitality interiors crafted with calm, considered detail." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Marquee />
      <AboutSection />
      <StatsBand />
      <ServicesSection />
      <InteriorDesignerVideo />
      <FeaturedProjects />
      <ParallaxQuote />
      <Showcase />
      <ProcessSection />
      <Testimonials />
      <WhyUs />
      <ContactSection />
    </>
  );
}
