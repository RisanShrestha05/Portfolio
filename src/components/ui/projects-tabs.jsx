"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * tabs: [{ value, label, content: { role, title, description, image? } }]
 * image is optional: without it, a placeholder panel is shown on the right.
 */
export function ProjectsTabs({ subheading, tabs }) {
  const [active, setActive] = useState(tabs[0].value);
  const tabRefs = useRef({});
  const current = tabs.find((t) => t.value === active) ?? tabs[0];

  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.value === active);
    let next = null;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    if (next === null) return;
    e.preventDefault();
    setActive(tabs[next].value);
    tabRefs.current[tabs[next].value]?.focus();
  };

  return (
    <div className="mt-8 md:mt-10">
      <p className="text-center text-xl font-semibold tracking-tight md:text-2xl">
        <span aria-hidden="true" className="mr-2 font-mono">
          {"</>"}
        </span>
        {subheading}
      </p>

      <div
        role="tablist"
        aria-label={subheading}
        onKeyDown={onKeyDown}
        className="mt-6 flex flex-wrap justify-center gap-2 md:gap-3"
      >
        {tabs.map((tab) => {
          const selected = tab.value === active;
          return (
            <button
              key={tab.value}
              ref={(el) => (tabRefs.current[tab.value] = el)}
              role="tab"
              id={`tab-${tab.value}`}
              aria-selected={selected}
              aria-controls="projects-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(tab.value)}
              className={`rounded-full border px-5 py-2.5 text-[14px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6e6e6] ${
                selected
                  ? "border-[#e6e6e6] bg-[#e6e6e6] text-[#1f1f1f]"
                  : "border-white/25 text-[#e6e6e6]/70 hover:border-white/60 hover:text-[#e6e6e6]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-sm md:p-10 lg:p-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.value}
            role="tabpanel"
            id="projects-panel"
            aria-labelledby={`tab-${current.value}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14"
          >
            {/* left: brief description */}
            <div className="flex flex-col items-start gap-5">
              <p className="text-[14px] font-medium text-[#e6e6e6]/70">{current.content.role}</p>
              <h3 className="text-4xl font-extrabold leading-none tracking-[-0.04em] md:text-6xl">
                {current.content.title}
              </h3>
              <p className="max-w-[48ch] text-lg leading-relaxed md:text-xl">
                {current.content.description}
              </p>
            </div>

            {/* right: the project */}
            {current.content.image ? (
              <img
                src={current.content.image}
                alt={`${current.content.title} preview`}
                className="w-full rounded-2xl object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/40 p-6 text-center text-[#e6e6e6]">
                <span className="text-2xl font-extrabold tracking-tight md:text-4xl">
                  {current.content.title}
                </span>
                <span className="text-[14px] text-[#e6e6e6]/60">Project preview goes here</span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}