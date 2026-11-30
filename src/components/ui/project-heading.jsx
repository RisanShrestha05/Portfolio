"use client";

/**
 * Big, bold, centered section heading (tall condensed capitals, like the email marketing reference).
 * mark: optional symbol shown before the text, e.g. "</>"
 */
export function ProjectHeading({ children, mark }) {
  return (
    <h2
      className="mx-auto max-w-5xl text-balance text-center text-6xl uppercase leading-[0.95] tracking-[-0.005em] md:text-8xl lg:text-9xl"
      style={{ fontFamily: "'Anton', 'Bebas Neue', Impact, sans-serif", fontWeight: 400 }}
    >
      {mark ? (
        <span aria-hidden="true" className="mr-3 md:mr-5">
          {mark}
        </span>
      ) : null}
      {children}
    </h2>
  );
}