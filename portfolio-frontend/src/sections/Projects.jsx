import { useState } from "react";
import { projects } from "../data/projects";
import Container from "../components/ui/Container";
import SectionHeader from "../components/ui/SectionHeader";
import Reveal from "../components/common/Reveal";

export default function Projects() {
  const ITEMS_PER_LOAD = 3;
  const [visibleCount, setVisibleCount] = useState(6);

  const loadMore = () => {
    setVisibleCount((prev) => prev + ITEMS_PER_LOAD);
  };

  return (
    <section
      id="projects"
      className="py-10 bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      <Container>
        <SectionHeader
          title="Featured"
          highlight="Projects"
          subtitle="Selected projects showcasing clean architecture, performance, and real-world impact"
        />

        {/* GRID */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, visibleCount).map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08}>
              {/* GRADIENT BORDER WRAPPER */}
              <div className="
  group relative rounded-2xl p-[1px]
  bg-transparent
  transition
  hover:bg-gradient-to-br
  hover:from-indigo-400
  hover:via-blue-400
  hover:to-indigo-500
">
  <article
    className="
      relative flex flex-col overflow-hidden
      h-auto              /* mobile: fit content, no clipping */
      sm:h-[420px]        /* small tablets */
      md:h-[440px]        /* tablets */
      lg:h-[400px]        /* desktop */

      rounded-2xl
      bg-white
      border border-slate-200
      shadow-sm
      transition-all duration-300
      hover:shadow-xl
    "
  >

{/* IMAGE */}
<div className="relative h-40 shrink-0 bg-slate-50 rounded-t-2xl p-2 flex items-center justify-center">
  <img
    src={project.image}
    alt={project.title}
    className="
      w-full h-full
      object-contain
      bg-white
      rounded-lg
      border border-slate-200
      transition-transform duration-300
      group-hover:scale-[1.02]
    "
  />

  {/* TYPE BADGE */}
  <span
    className="
      absolute top-3 left-3
      rounded-full
      bg-white/90
      px-3 py-1
      text-xs font-semibold
      text-indigo-600
      shadow-sm
    "
  >
    {project.type}
  </span>
</div>


                  {/* CONTENT */}
                  <div className="flex flex-1 flex-col p-6">
                    {/* TOP CONTENT */}
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>

                      {/* TECH */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="
                              rounded-full
                              bg-indigo-50
                              px-2.5 py-1
                              text-xs font-medium
                              text-indigo-700
                            "
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA (BOTTOM FIXED) */}
<div className="mt-4 sm:mt-auto sm:pt-4 border-slate-100">
  <a
    href={project.live}
    target="_blank"
    rel="noopener noreferrer"
    className="
      group inline-flex items-center gap-2
      text-sm font-semibold
      text-indigo-600
      transition-all duration-300
      hover:text-indigo-800
    "
  >
    View Project
    <span
      className="
        inline-flex items-center justify-center
        w-6 h-6 rounded-full
        bg-indigo-50
        text-indigo-600
        transition-all duration-300
        group-hover:bg-indigo-600
        group-hover:text-white
        group-hover:translate-x-1
      "
    >
      →
    </span>
  </a>
</div>

                  </div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>

        {/* LOAD MORE */}
        {visibleCount < projects.length && (
          <div className="mt-16 flex justify-center">
            <button
              onClick={loadMore}
              className="
                rounded-full
                bg-indigo-600
                px-8 py-3
                text-sm font-semibold
                text-white
                shadow-md
                transition-all
                hover:bg-indigo-700
                hover:shadow-lg
              "
            >
              Load More Projects
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}
