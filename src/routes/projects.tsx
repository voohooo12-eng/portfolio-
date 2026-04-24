import { createFileRoute } from "@tanstack/react-router";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Showcase } from "@/components/Showcase";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — I Design Studio" },
      { name: "description", content: "Selected residential and hospitality projects across Paris, Lisbon, Milan and the Côte d'Azur." },
      { property: "og:title", content: "Projects — I Design Studio" },
      { property: "og:description", content: "Selected residential and hospitality projects across Europe." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <>
      <section className="pt-44 pb-12 md:pt-56 md:pb-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <p className="eyebrow text-gold mb-8">— Projects</p>
            <h1 className="font-display text-6xl md:text-8xl leading-[0.95] max-w-5xl">
              A decade of <em className="not-italic text-gold">interiors</em>.
            </h1>
          </Reveal>
        </div>
      </section>
      <FeaturedProjects />
      <Showcase />
    </>
  );
}
