import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ApproachSection from "@/components/home/ApproachSection";
import CreativitySection from "@/components/home/CreativitySection";
import SectionIntro from "@/components/work/SectionIntro";
import ProjectCard from "@/components/work/ProjectCard";
import PillLink from "@/components/ui/PillLink";
import Reveal from "@/components/ui/Reveal";
import { selectedWork } from "@/lib/projects";

export const metadata: Metadata = {
  title: "An Ny Lam — Product Designer",
};

// Desktop renders a staggered 2-column masonry (column 2 offset below column
// 1, per Figma) — true masonry needs independent column flows, which CSS
// Grid can't give two columns sharing the same rows, so desktop splits into
// alternating columns here while mobile (below) keeps `selectedWork`'s own
// order as a single flat list.
const selectedWorkColumns: (typeof selectedWork)[] = [[], []];
selectedWork.forEach((project, index) => {
  selectedWorkColumns[index % 2].push(project);
});

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="container-content py-16 md:py-20">
        <SectionIntro
          eyebrow="Selected Work"
          description="A collection of enterprise products, research-driven concepts and interaction design explorations."
        />

        {/* Mobile: clean single-column sequence in selectedWork's own order */}
        <div className="grid grid-cols-1 gap-6 md:hidden">
          {selectedWork.map((project, index) => (
            <Reveal key={project.title} variant="card" index={index}>
              <div className="h-full overflow-hidden rounded-xl2 border border-border bg-bg">
                <ProjectCard project={project} size="large" />
              </div>
            </Reveal>
          ))}
        </div>

        {/* Desktop: staggered 2-column masonry, second column offset down */}
        <div className="hidden gap-6 md:grid md:grid-cols-2">
          {selectedWorkColumns.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className={`flex flex-col gap-6 ${columnIndex === 1 ? "md:mt-14" : ""}`}
            >
              {column.map((project, rowIndex) => (
                <Reveal
                  key={project.title}
                  variant="card"
                  index={rowIndex * 2 + columnIndex}
                >
                  <div className="h-full overflow-hidden rounded-xl2 border border-border bg-bg">
                    <ProjectCard project={project} size="large" />
                  </div>
                </Reveal>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <PillLink href="/work" variant="teal">
            View all work
          </PillLink>
        </div>
      </section>

      <ApproachSection />

      <CreativitySection />
    </>
  );
}
