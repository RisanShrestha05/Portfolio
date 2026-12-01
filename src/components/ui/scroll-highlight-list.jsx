"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const LINE = 1.2; // line height of each item, in em
const BRIGHT = 1; // the item in the middle: full white
const DIM = 0.3; // every other item: a lighter, fainter shade of the same white

function Item({ text, index, count, progress }) {
  const step = 1 / (count - 1);
  const center = index * step;
  // full white when this item is in the middle, fading to a lighter shade as it moves away
  const opacity = useTransform(progress, [center - step, center, center + step], [DIM, BRIGHT, DIM]);

  return (
    <motion.li
      style={{ opacity, height: `${LINE}em`, lineHeight: `${LINE}em` }}
      className="whitespace-nowrap"
    >
      {text}.
    </motion.li>
  );
}

/**
 * items: ["UI/UX design", "Web design", ...]
 * A pinned frame: "lead" stays still while the list scrolls past it, one item at a time.
 * The item in the middle is white, the others fade to a lighter shade.
 */
export function ScrollHighlightList({
  lead = "I may be new to this, but I'm confident in working on",
  items,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const count = items.length;
  const y = useTransform(scrollYProgress, [0, 1], ["0em", `${-(count - 1) * LINE}em`]);
  const sentence = `${lead} ${items.join(", ")}.`;
  const textStyle =
    "text-2xl font-semibold tracking-[-0.02em] sm:text-3xl md:text-3xl lg:text-4xl xl:text-5xl";

  // reduced motion: a plain, static list
  if (reduceMotion) {
    return (
      <section
        aria-label={lead}
        className="px-6 py-24 md:px-10 md:py-32"
        style={{ color: "#e6e6e6" }}
      >
        <div className={`mx-auto max-w-5xl leading-tight ${textStyle}`}>
          <p>{lead}</p>
          <ul className="mt-4">
            {items.map((text) => (
              <li key={text}>{text}.</li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      aria-label={lead}
      className="pointer-events-none relative -mt-[18vh] h-[400vh] md:-mt-[26vh]"
      style={{ color: "#e6e6e6" }}
    >
      <p className="sr-only">{sentence}</p>

      <div
        aria-hidden="true"
        className="sticky top-0 flex h-screen items-center justify-center px-6 md:px-10"
      >
        <div
          className={`flex w-full max-w-6xl flex-col items-center justify-center gap-3 md:flex-row md:items-end md:gap-4 ${textStyle}`}
        >
          <span
            className="block text-balance text-center md:max-w-[30ch] md:text-right"
            style={{ lineHeight: `${LINE}` }}
          >
            {lead}
          </span>

          {/* the window: one line tall on md+ (3 lines clipped on mobile so scrolling items stay clear of the lead text) */}
          <div className="relative h-[3.6em] shrink-0 overflow-hidden pt-[1.2em] text-center md:h-[1.2em] md:overflow-visible md:pt-0 md:text-left">
            <motion.ul style={{ y }}>
              {items.map((text, i) => (
                <Item key={text} text={text} index={i} count={count} progress={scrollYProgress} />
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}