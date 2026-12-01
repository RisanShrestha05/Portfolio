"use client";

import * as React from "react";
import { CtaButton } from "@/components/ui/cta-button";

const EASE = "cubic-bezier(0.2, 0.8, 0.2, 1)";
const EASE_IN = "cubic-bezier(0.55, 0, 0.8, 0.4)";

export const WORDMARK_TIMING = {
  lead: 300,
  stagger: 70,
  letter: 620,
  reflection: 400,
  drop: 400,
  statusAfter: 500,
  clocksAfter: 200,
};

const BASE_FONT = "clamp(72px, 15vw, 220px)";

function useReducedMotion() {
  const [reduced, setReduced] = React.useState(true);
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function formatOfficeTime(date, timeZone) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
      timeZone,
    }).format(date);
  } catch {
    return "--:--";
  }
}

function canAnimate(node) {
  return !!node && typeof node.animate === "function";
}

export function WordmarkRevealFooter({
  wordmark,
  brand,
  cta,
  navLinks = [],
  reachOut,
  offices = [],
  legal = [],
  reflection = true,
  reveal = "inView",
  revealed,
  defaultRevealed = false,
  onRevealEnd,
  className = "",
  ref,
  ...rest
}) {
  const reduced = useReducedMotion();
  const [localRevealed, setLocalRevealed] = React.useState(defaultRevealed);
  const isRevealed = revealed ?? localRevealed;
  const controlled = revealed !== undefined;
  const [lit, setLit] = React.useState(false);
  const [hover, setHover] = React.useState(-1);
  const [metrics, setMetrics] = React.useState({ descent: 0, fit: 0 });
  const [now, setNow] = React.useState(() => Date.now());
  const rootRef = React.useRef(null);
  const wordmarkRef = React.useRef(null);
  const rowRef = React.useRef(null);
  const probeRef = React.useRef(null);
  const reflectionRef = React.useRef(null);
  const letterRefs = React.useRef([]);
  const officeRefs = React.useRef([]);
  const animations = React.useRef([]);
  const timers = React.useRef([]);
  const wasRevealed = React.useRef(null);
  const onRevealEndRef = React.useRef(onRevealEnd);
  onRevealEndRef.current = onRevealEnd;

  const letters = React.useMemo(() => [...wordmark], [wordmark]);
  const lettersEnd =
    WORDMARK_TIMING.lead +
    Math.max(0, letters.length - 1) * WORDMARK_TIMING.stagger +
    WORDMARK_TIMING.letter;

  React.useEffect(() => {
    if (controlled || reveal === "manual") return;
    if (reveal === "mount") {
      setLocalRevealed(true);
      return;
    }
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") {
      setLocalRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const viewport = entry.rootBounds?.height ?? window.innerHeight;
          if (
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.25 ||
              entry.intersectionRect.height >= viewport * 0.25)
          ) {
            setLocalRevealed(true);
            observer.disconnect();
          }
        }
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [controlled, reveal]);

  // Typography metrics: shrink long wordmarks to fit, and align baseline with the floor line and reflection.
  React.useLayoutEffect(() => {
    const wrapper = wordmarkRef.current;
    const row = rowRef.current;
    const probe = probeRef.current;
    if (!wrapper || !row || !probe) return;
    const measure = () => {
      wrapper.style.fontSize = BASE_FONT;
      const available = wrapper.clientWidth;
      const needed = row.scrollWidth;
      const basePx = Number.parseFloat(getComputedStyle(wrapper).fontSize) || 72;
      const fit =
        available > 0 && needed > available
          ? Math.max(24, Math.floor(basePx * (available / needed) * 10) / 10)
          : 0;
      if (fit) wrapper.style.fontSize = `${fit}px`;
      const rowBox = row.getBoundingClientRect();
      const probeBox = probe.getBoundingClientRect();
      const descent = Math.max(
        0,
        Math.round((rowBox.bottom - probeBox.top) * 10) / 10,
      );
      setMetrics((previous) =>
        previous.descent === descent && previous.fit === fit
          ? previous
          : { descent, fit },
      );
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(wrapper, { box: "border-box" });
    return () => observer.disconnect();
  }, [wordmark]);

  // Reveal sequence: letters rise through the floor line, reflection fades in, then the time row slides in.
  React.useLayoutEffect(() => {
    const previous = wasRevealed.current;
    wasRevealed.current = isRevealed;
    if (previous === isRevealed) return;
    for (const animation of animations.current) animation.cancel();
    animations.current = [];
    for (const timer of timers.current) window.clearTimeout(timer);
    timers.current = [];
    const nodes = letterRefs.current.slice(0, letters.length);
    const mirror = reflectionRef.current;
    const motion = !reduced && nodes.every((node) => canAnimate(node));
    if (isRevealed) {
      if (!motion) {
        setLit(true);
        timers.current.push(
          window.setTimeout(() => onRevealEndRef.current?.(), 0),
        );
        return;
      }
      const risers = nodes.map((node, i) =>
        node.animate(
          [{ transform: "translateY(110%)" }, { transform: "translateY(0%)" }],
          {
            duration: WORDMARK_TIMING.letter,
            delay: WORDMARK_TIMING.lead + i * WORDMARK_TIMING.stagger,
            easing: EASE,
            fill: "backwards",
          },
        ),
      );
      animations.current.push(...risers);
      if (canAnimate(mirror)) {
        const target = getComputedStyle(mirror).opacity;
        animations.current.push(
          mirror.animate([{ opacity: 0 }, { opacity: target }], {
            duration: WORDMARK_TIMING.reflection,
            delay: lettersEnd + 100,
            easing: "ease-out",
            fill: "backwards",
          }),
        );
      }
      Promise.all(risers.map((animation) => animation.finished)).then(
        () => onRevealEndRef.current?.(),
        () => undefined,
      );
      timers.current.push(
        window.setTimeout(
          () => setLit(true),
          lettersEnd + WORDMARK_TIMING.statusAfter,
        ),
      );
      return;
    }
    if (previous === null || !motion) return;
    const last = nodes.length - 1;
    nodes.forEach((node, i) => {
      animations.current.push(
        node.animate(
          [{ transform: "translateY(0%)" }, { transform: "translateY(110%)" }],
          {
            duration: WORDMARK_TIMING.drop,
            delay: (last - i) * 20,
            easing: EASE_IN,
            fill: "backwards",
          },
        ),
      );
    });
    if (canAnimate(mirror)) {
      const from = mirror.getAnimations().length
        ? "0"
        : getComputedStyle(mirror).opacity;
      animations.current.push(
        mirror.animate(
          [{ opacity: from === "0" ? 0 : from }, { opacity: 0 }],
          { duration: 200, easing: "ease-out", fill: "backwards" },
        ),
      );
    }
  }, [isRevealed, reduced, letters.length, lettersEnd]);

  React.useLayoutEffect(() => {
    if (!lit || reduced) return;
    const clocks = officeRefs.current.filter(Boolean);
    if (clocks.length === 0) return;
    const local = [];
    clocks.forEach((clock, i) => {
      if (!canAnimate(clock)) return;
      local.push(
        clock.animate(
          [{ transform: "translateY(100%)" }, { transform: "translateY(0%)" }],
          {
            duration: 380,
            delay: WORDMARK_TIMING.clocksAfter + i * 120,
            easing: EASE,
            fill: "backwards",
          },
        ),
      );
    });
    return () => {
      for (const animation of local) animation.cancel();
    };
  }, [lit, reduced]);

  const officeKey = offices.map((office) => office.timeZone).join("|");
  React.useEffect(() => {
    if (!officeKey) return;
    let timer = 0;
    const tick = () => {
      setNow(Date.now());
      timer = window.setTimeout(tick, 60_000 - (Date.now() % 60_000) + 20);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [officeKey]);

  React.useEffect(
    () => () => {
      for (const animation of animations.current) animation.cancel();
      for (const timer of timers.current) window.clearTimeout(timer);
    },
    [],
  );

  const glint = (index) => {
    setHover(index);
    const glyph = letterRefs.current[index]?.firstElementChild ?? null;
    if (reduced || !canAnimate(glyph) || glyph.getAnimations().length) return;
    glyph.animate(
      [{ backgroundPosition: "0% 0%" }, { backgroundPosition: "100% 0%" }],
      { duration: 640, easing: "cubic-bezier(0.4, 0, 0.2, 1)" },
    );
  };

  const descent = metrics.descent;
  const fontSize = metrics.fit ? `${metrics.fit}px` : BASE_FONT;
  const date = new Date(now);

  return (
    <footer
      {...rest}
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-slot="wordmark-reveal-footer"
      data-revealed={isRevealed ? "true" : "false"}
      data-lit={lit ? "true" : "false"}
      data-reveal={reveal}
      className={`@container relative z-10 flex w-full flex-col border-t border-white/15 bg-[#121212] text-[#e6e6e6] ${className}`}
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pt-14 md:px-10 md:pt-16">
        <div className="grid gap-12 @2xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] @2xl:gap-12">
          {/* Left: Name, prompt text, and CTA button */}
          {brand && (
            <div data-brand className="flex max-w-[360px] flex-col items-start">
              <span className="text-xl font-bold tracking-tight text-[#e6e6e6] md:text-2xl">
                {brand.name}
              </span>
              {brand.blurb && (
                <p className="mt-3 text-base leading-relaxed text-[#e6e6e6]/70">
                  {brand.blurb}
                </p>
              )}
              {cta && (
                <div className="mt-6">
                  <CtaButton label={cta.label} onClick={cta.onClick} />
                </div>
              )}
            </div>
          )}

          {/* Right: Nav section links + Reach out email & socials */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 @2xl:justify-items-end">
            {navLinks.length > 0 && (
              <nav aria-label="Footer navigation" data-column>
                <p className="text-xs font-medium uppercase tracking-wide text-[#e6e6e6]/50">
                  Sections
                </p>
                <ul className="mt-3 space-y-2.5">
                  {navLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-block rounded-sm text-sm text-[#e6e6e6]/75 outline-none transition-colors motion-reduce:transition-none hover:text-[#e6e6e6] focus-visible:ring-2 focus-visible:ring-[#e6e6e6]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {reachOut && (
              <div data-reach-out className="flex flex-col items-start">
                <p className="text-xs font-medium uppercase tracking-wide text-[#e6e6e6]/50">
                  {reachOut.label ?? "Reach out"}
                </p>
                <a
                  href={`mailto:${reachOut.email}`}
                  className="mt-3 inline-block rounded-sm text-sm font-medium text-[#e6e6e6] outline-none transition-colors motion-reduce:transition-none hover:underline focus-visible:ring-2 focus-visible:ring-[#e6e6e6]"
                >
                  {reachOut.email}
                </a>
                {reachOut.socials && reachOut.socials.length > 0 && (
                  <ul
                    aria-label="Social links"
                    className="mt-4 flex items-center gap-2"
                  >
                    {reachOut.socials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={social.label}
                          className="inline-flex size-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#e6e6e6]/80 outline-none transition-colors motion-reduce:transition-none hover:border-white/35 hover:bg-white/10 hover:text-[#e6e6e6] focus-visible:ring-2 focus-visible:ring-[#e6e6e6] [&_svg]:size-4"
                        >
                          {social.icon}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Kathmandu local time */}
        {offices.length > 0 && (
          <div
            data-band
            className="mt-10 flex flex-wrap items-center justify-end gap-x-6 gap-y-2 border-t border-white/10 py-3 text-xs"
          >
            <ul
              data-offices
              aria-label="Local time"
              className="flex flex-wrap items-center gap-x-4 gap-y-1 tabular-nums text-[#e6e6e6]/60"
            >
              {offices.map((office, i) => (
                <li
                  key={office.timeZone + office.city}
                  data-office={office.timeZone}
                  className="overflow-hidden leading-5"
                >
                  <span
                    ref={(node) => {
                      officeRefs.current[i] = node;
                    }}
                    className="inline-flex items-baseline gap-2 will-change-transform"
                    style={{
                      transform: lit ? "translateY(0%)" : "translateY(100%)",
                    }}
                  >
                    <span>{office.city}</span>
                    <span
                      data-office-time
                      className="font-medium text-[#e6e6e6]"
                    >
                      {formatOfficeTime(date, office.timeZone)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Wordmark reveal */}
        <div
          ref={wordmarkRef}
          data-wordmark
          role="img"
          aria-label={wordmark}
          onPointerLeave={() => setHover(-1)}
          className="relative mt-auto select-none pt-8 font-extrabold leading-none tracking-[-0.04em] [--glint:#ffffff] [--wm:rgba(230,230,230,0.92)] @3xl:pt-12"
          style={{ fontSize }}
        >
          <div
            ref={rowRef}
            data-row
            className="relative whitespace-nowrap"
            style={{
              clipPath: `inset(-100% 0 ${descent}px 0)`,
              marginBottom: `${-descent}px`,
            }}
          >
            {letters.map((letter, i) => (
              <span
                key={`${i}-${letter}`}
                ref={(node) => {
                  letterRefs.current[i] = node;
                }}
                data-letter={i}
                aria-hidden="true"
                onPointerEnter={() => glint(i)}
                className="inline-block will-change-transform"
                style={{
                  transform: isRevealed ? "translateY(0%)" : "translateY(110%)",
                }}
              >
                <span
                  data-glyph
                  className="inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
                  style={{
                    transform: hover === i ? "translateY(-6px)" : "translateY(0px)",
                    color: "var(--wm)",
                    backgroundImage:
                      "linear-gradient(105deg, var(--wm) 0%, var(--wm) 46%, var(--glint) 50%, var(--wm) 54%, var(--wm) 100%)",
                    backgroundSize: "250% 100%",
                    backgroundPosition: "0% 0%",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </span>
              </span>
            ))}
            <span
              ref={probeRef}
              aria-hidden="true"
              data-baseline
              className="inline-block h-0 w-0 align-baseline"
            />
          </div>
          <div
            data-floor
            aria-hidden="true"
            className="relative h-px w-full bg-white/15"
          />
          {reflection && (
            <div
              ref={reflectionRef}
              data-reflection
              aria-hidden="true"
              className="relative overflow-hidden opacity-[0.14]"
              style={{
                height: "0.42em",
                maskImage: "linear-gradient(to bottom, black 0%, transparent 92%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 0%, transparent 92%)",
                opacity: isRevealed ? undefined : 0,
              }}
            >
              <div
                data-mirror-row
                className="whitespace-nowrap"
                style={{
                  transform: "scaleY(-1)",
                  marginTop: `${-descent - 1}px`,
                }}
              >
                {letters.map((letter, i) => (
                  <span
                    key={`${i}-${letter}`}
                    data-mirror={i}
                    className="inline-block transition-transform duration-150 ease-out will-change-transform motion-reduce:transition-none"
                    style={{
                      transform:
                        hover === i ? "translateY(-6px)" : "translateY(0px)",
                      color: "var(--wm)",
                      filter: "blur(1px)",
                    }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom copyright row */}
        <div
          data-legal
          className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-5 text-xs text-[#e6e6e6]/55"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {brand && (
              <span>
                © {new Date().getFullYear()} {brand.name}
              </span>
            )}
            {legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="rounded-sm outline-none transition-colors motion-reduce:transition-none hover:text-[#e6e6e6] focus-visible:ring-2 focus-visible:ring-[#e6e6e6]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default WordmarkRevealFooter;
