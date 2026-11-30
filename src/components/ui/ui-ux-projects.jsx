"use client";

import { motion } from "framer-motion";
import { ProjectHeading } from "@/components/ui/project-heading";

/**
 * projects: [{ value, role, title, description, image? }]
 * All projects live inside one large box, stacked one under the other:
 * info on the left, image on the right.
 * image is optional: without it, a placeholder panel is shown.
 */
export function UxProjects({ subheading, projects }) {
  return (
    <div className="mt-24 md:mt-36">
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
              <p className="text-[14px] font-medium text-[#e6e6e6]/70">{project.role}</p>
              <h4 className="text-2xl font-semibold tracking-tight md:text-4xl">
                {project.title}
              </h4>
              <p className="max-w-[48ch] text-lg leading-relaxed md:text-xl">
                {project.description}
              </p>
            </div>

            {/* right: the project */}
            {project.image ? (
              <img
                src={project.image}
                alt={`${project.title} preview`}
                className="w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-2xl bg-[#2a2a2a] p-6 text-center text-[#e6e6e6]">
                <span className="text-xl font-semibold tracking-tight md:text-2xl">
                  {project.title}
                </span>
                <span className="text-[14px] text-[#e6e6e6]/60">Project preview goes here</span>
              </div>
            )}
          </motion.article>
        ))}
      </motion.div>
    </div>
  );
}