"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ProjectHeading } from "@/components/ui/project-heading";

function ProjectPreview({ project, onOpenCaseStudy }) {
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  if (!project.image) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-[#2a2a2a] p-6 text-center text-[#e6e6e6]">
        <span className="text-xl font-semibold tracking-tight md:text-2xl">
          {project.title}
        </span>
        <span className="text-[14px] text-[#e6e6e6]/60">
          Project preview goes here
        </span>
      </div>
    );
  }

  if (!project.caseStudy) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        className="w-full object-cover"
      />
    );
  }

  const updatePos = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <button
      type="button"
      onClick={() => onOpenCaseStudy?.(project.caseStudy)}
      onMouseEnter={(e) => {
        updatePos(e);
        setHovered(true);
      }}
      onMouseMove={updatePos}
      onMouseLeave={() => setHovered(false)}
      aria-label={`View ${project.title} case study`}
      className="group relative block w-full cursor-none overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6e6e6]"
    >
      <img
        src={project.image}
        alt={`${project.title} preview`}
        draggable={false}
        className="block w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] select-none"
      />

      {/* Mouse-following hover tool on desktop */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 z-20 hidden items-center gap-1.5 whitespace-nowrap rounded-full bg-[#e6e6e6] px-4 py-2 text-xs font-semibold tracking-wide text-[#1f1f1f] shadow-xl transition-opacity duration-150 md:inline-flex ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        View Case Study
        <span aria-hidden="true">&rarr;</span>
      </span>

      {/* Touch / mobile fallback indicator */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#1f1f1f]/85 px-3 py-1.5 text-xs font-semibold text-[#e6e6e6] backdrop-blur-sm md:hidden"
      >
        View Case Study &rarr;
      </span>
    </button>
  );
}

/**
 * projects: [{ value, role, title, description, tags?, caseStudy?, image? }]
 * All projects live inside one large box, stacked one under the other:
 * info on the left, image on the right.
 * image is optional: without it, a placeholder panel is shown.
 */
export function UxProjects({ subheading, projects, onOpenCaseStudy }) {
  return (
    <div className="mt-24 md:mt-32">
      <ProjectHeading>{subheading}</ProjectHeading>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mt-10 flex flex-col divide-y divide-white/10 rounded-3xl bg-[#1E1E1E] p-6 md:mt-14 md:p-10 lg:p-14"
      >
        {projects.map((project) => (
          <motion.article
            key={project.value}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid items-center gap-10 py-10 first:pt-0 last:pb-0 md:py-14 md:first:pt-0 md:last:pb-0 lg:grid-cols-2 lg:gap-14"
          >
            {/* left: info */}
            <div className="flex flex-col items-start gap-4">
              <p className="text-[14px] font-medium text-[#e6e6e6]/70">
                {project.role}
              </p>
              <h4 className="text-2xl font-semibold tracking-tight md:text-4xl">
                {project.title}
              </h4>
              <p className="max-w-[48ch] text-lg leading-relaxed md:text-xl">
                {project.description}
              </p>
              {project.tags && project.tags.length > 0 && (
                <ul className="mt-1 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#e6e6e6]/75"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* right: the project */}
            <ProjectPreview
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
            />
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}
