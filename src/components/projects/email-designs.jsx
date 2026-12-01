"use client";

import { motion } from "framer-motion";
import { ProjectHeading } from "@/components/ui/project-heading";

/**
 * designs: [{ value, title, image? }]
 * The emails sit side by side (5 across on large screens), each shown at its full natural
 * length. Emails keep their own height: nothing is cropped or stretched to match.
 * image is optional: without it, a placeholder tile is shown.
 */
export function EmailDesigns({ subheading, designs }) {
  return (
    <div className="mt-24 md:mt-32">
      <ProjectHeading>{subheading}</ProjectHeading>

      <div className="mt-10 grid grid-cols-2 items-start gap-2 sm:grid-cols-3 md:mt-14 md:gap-3 lg:grid-cols-5">
        {designs.map((design, i) => (
          <motion.div
            key={design.value}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: (i % 5) * 0.08 }}
            className="overflow-hidden bg-[#1E1E1E]"
          >
            {design.image ? (
              <img
                src={design.image}
                alt={design.title}
                draggable={false}
                className="block h-auto w-full select-none"
              />
            ) : (
              <div className="flex aspect-[2/3] w-full flex-col items-center justify-center gap-1 p-4 text-center text-[#e6e6e6]">
                <span className="text-base font-semibold tracking-tight md:text-lg">{design.title}</span>
                <span className="text-[14px] text-[#e6e6e6]/60">Design goes here</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}