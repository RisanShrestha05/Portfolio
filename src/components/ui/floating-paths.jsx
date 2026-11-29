"use client";

import { useMemo, useRef } from "react";
import { motion, useInView } from "framer-motion";

export function FloatingPathsBackground({
  position,
  children,
  className = "relative w-full",
  opacity = 1,
  colorClassName = "text-slate-950",
  flip = false,
}) {
  const ref = useRef(null);
  // only animate while on (or near) the screen, so offscreen sections cost nothing
  const inView = useInView(ref, { margin: "200px" });

  // built once per position, so the animation never restarts on re-render
  const paths = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        id: i,
        d: `M-${380 - i * 5 * position} -${189 + i * 6}C-${
          380 - i * 5 * position
        } -${189 + i * 6} -${312 - i * 5 * position} ${216 - i * 6} ${
          152 - i * 5 * position
        } ${343 - i * 6}C${616 - i * 5 * position} ${470 - i * 6} ${
          684 - i * 5 * position
        } ${875 - i * 6} ${684 - i * 5 * position} ${875 - i * 6}`,
        width: 0.5 + i * 0.03,
        duration: 20 + Math.random() * 10,
      })),
    [position],
  );

  return (
    <div ref={ref} className={className}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ opacity, transform: flip ? "scaleX(-1)" : undefined }}
        aria-hidden="true"
      >
        <svg
          className={`h-full w-full ${colorClassName}`}
          viewBox="0 0 696 316"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          {inView &&
            paths.map((path) => (
              <motion.path
                key={path.id}
                d={path.d}
                stroke="currentColor"
                strokeWidth={path.width}
                strokeOpacity={0.1 + path.id * 0.03}
                initial={{ pathLength: 0.3, opacity: 0.6 }}
                animate={{
                  pathLength: 1,
                  opacity: [0.3, 0.6, 0.3],
                  pathOffset: [0, 1, 0],
                }}
                transition={{
                  duration: path.duration,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
            ))}
        </svg>
      </div>
      {children}
    </div>
  );
}