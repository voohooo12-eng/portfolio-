import { Reveal, StaggerGroup, StaggerItem } from "./Reveal";
import { Link } from "@tanstack/react-router";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

const projects = [
  { img: p1, title: "Maison Saint-Germain", category: "Residence · Paris", year: "2024" },
  { img: p2, title: "Villa Aurora", category: "Residence · Côte d'Azur", year: "2024" },
  { img: p3, title: "Atelier Marquise", category: "Hospitality · Lisbon", year: "2023" },
  { img: p4, title: "Hôtel Travertine", category: "Hospitality · Milan", year: "2023" },
];

export function FeaturedProjects() {
  return (
    <section className="py-32 md:py-44">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <Reveal>
            <p className="eyebrow text-gold mb-6">— Selected work</p>
            <h2 className="font-display text-5xl md:text-6xl leading-[1.05]">
              Recent <em className="not-italic text-gold">projects</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <Link to="/projects" className="eyebrow text-foreground gold-underline">
              View all projects →
            </Link>
          </Reveal>
        </div>

        <StaggerGroup className="grid gap-x-8 gap-y-16 md:grid-cols-2" stagger={0.18}>
          {projects.map((p, i) => (
            <StaggerItem key={p.title} className={i % 2 === 1 ? "md:translate-y-20" : ""}>
              <a href="#" className="group block">
                <div className="ambient-panel hover-rise relative overflow-hidden border border-transparent img-zoom aspect-[4/5] bg-muted">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                    width={1080}
                    height={1600}
                  />
                  <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/20 transition-colors duration-700" />
                  <div className="absolute top-6 right-6 text-cream eyebrow opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-2 group-hover:translate-y-0">
                    {p.year}
                  </div>
                </div>
                <div className="mt-6 flex items-baseline justify-between gap-6">
                  <div>
                    <h3 className="font-display text-3xl">
                      <span className="gold-underline">{p.title}</span>
                    </h3>
                    <p className="eyebrow text-foreground/55 mt-2">{p.category}</p>
                  </div>
                  <span className="text-gold opacity-0 group-hover:opacity-100 transition-all duration-700 -translate-x-2 group-hover:translate-x-0">
                    →
                  </span>
                </div>
              </a>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
