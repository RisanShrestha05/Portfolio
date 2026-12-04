"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ProjectHeading } from "@/components/ui/project-heading";

const PAPER = "#e6e6e6";

/* Edit the designs here. Images live in public/side-quests/ and are used as "/side-quests/...".
   glow = the colour the faint bands above and below the ring take when this card is in front. */
const QUESTS = [
  {
    value: "sora-mood",
    title: "In the Mood for Matcha",
    note: "Social post for Sora Cafe",
    image: "/side-quests/sora-mood.png",
    glow: "#7fa06a",
  },
  {
    value: "sora-break",
    title: "Take a Break",
    note: "Social post for Sora Cafe",
    image: "/side-quests/sora-break.png",
    glow: "#3d5a38",
  },
  {
    value: "sora-grab",
    title: "Wanna Go Grab Matcha?",
    note: "Social post for Sora Cafe",
    image: "/side-quests/sora-grab.png",
    glow: "#8aa83a",
  },
  {
    value: "ivory-elm-post",
    title: "Green, like a deep breath",
    note: "Social post for Ivory & Elm",
    image: "/side-quests/ivory-elm-post.png",
    glow: "#5a7a2e",
  },
  {
    value: "past-lives",
    title: "Past Lives",
    note: "Movie poster concept",
    image: "/side-quests/past-lives.png",
    glow: "#a8452f",
  },
];

/* Ring path: where a card stands at distance a from the front (0 front, 1 first neighbour,
   2.5 the back), in steps of half a card. Sideways offset and depth are in card widths.
   A Catmull-Rom curve through these points keeps the motion free of kinks. */
const PATH = {
  x: [0, 0.56, 1.02, 1.36, 1.62, 1.78],
  z: [0, -0.28, -0.62, -1.0, -1.35, -1.6],
  turn: [0, 34, 56, 72, 82, 88],
  fade: [1, 1, 1, 0.97, 0.85, 0],
  stretch: [1, 1, 1, 1.06, 1.18, 1.3],
};

function along(points, a) {
  const u = Math.max(0, Math.min(points.length - 1, a * 2));
  const i = Math.min(points.length - 2, Math.floor(u));
  const t = u - i;
  const p0 = points[Math.max(0, i - 1)];
  const p1 = points[i];
  const p2 = points[i + 1];
  const p3 = points[Math.min(points.length - 1, i + 2)];
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

const wrap = (v, n) => ((v % n) + n) % n;
// fast push, long settle
const SPIN = [0.08, 0.82, 0.17, 1];

export function SideQuests({ subheading = "Side Quests", quests = QUESTS }) {
  const reduce = !!useReducedMotion();
  const n = quests.length;
  const stageRef = useRef(null);
  const inView = useInView(stageRef, { amount: 0.4 });
  const ring = useMotionValue(0);
  const speed = useVelocity(ring);
  const [front, setFront] = useState(0);
  const [cardW, setCardW] = useState(260);
  const [held, setHeld] = useState(false);
  const [open, setOpen] = useState(false);
  const run = useRef(null);
  const drag = useRef({ on: false, x: 0, start: 0, moved: false });

  useMotionValueEvent(ring, "change", (v) => {
    const i = wrap(Math.round(v), n);
    setFront((f) => (f === i ? f : i));
  });

  // card size follows the stage, so phones get the same ring, smaller
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () =>
      setCardW(Math.round(Math.max(176, Math.min(380, el.clientWidth * 0.3))));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = (to) => {
    run.current?.stop();
    if (reduce) {
      ring.set(to);
      return;
    }
    run.current = animate(ring, to, { duration: 1.5, ease: SPIN });
  };
  const step = (d) => go(Math.round(ring.get()) + d);

  // autoplay only while seen, not held and not opened
  useEffect(() => {
    if (reduce || !inView || held || open) return;
    const id = window.setInterval(() => go(Math.round(ring.get()) + 1), 3800);
    return () => window.clearInterval(id);
    // go only reads refs and the motion value
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce, inView, held, open]);

  // Escape closes the full size view
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => run.current?.stop(), []);

  const onDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    run.current?.stop();
    drag.current = { on: true, x: e.clientX, start: ring.get(), moved: false };
    setHeld(true);
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d.on) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* dragging works without capture */
      }
    }
    if (d.moved) ring.set(d.start - dx / (cardW * 1.1));
  };
  const onUp = () => {
    const d = drag.current;
    if (!d.on) return;
    d.on = false;
    setHeld(false);
    if (!d.moved) return;
    // a flick carries on a little, never more than two cards
    const throwTo = ring.get() + Math.max(-2, Math.min(2, ring.getVelocity() * 0.18));
    run.current?.stop();
    const target = Math.round(throwTo);
    if (reduce) {
      ring.set(target);
    } else {
      run.current = animate(ring, target, { duration: 0.9, ease: [0.2, 0.8, 0.2, 1] });
    }
  };

  // side card: bring it to the front. front card: open it full size
  const pick = (i) => {
    if (drag.current.moved) return;
    const now = ring.get();
    let d = wrap(i - Math.round(now), n);
    if (d > n / 2) d -= n;
    if (d !== 0) go(Math.round(now) + d);
    else setOpen(true);
  };

  const current = quests[front];
  const cardH = Math.round(cardW * 1.25); // 1080 x 1350

  return (
    <div className="mt-24 overflow-x-clip pb-8 md:mt-32">
      <style>{`
        .sq-stage:focus-visible { outline: 2px solid ${PAPER}; outline-offset: 6px; border-radius: 16px; }
      `}</style>

      <ProjectHeading>{subheading}</ProjectHeading>

      <div
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Side quest designs"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            step(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            step(-1);
          } else if (e.key === "Enter") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && !drag.current.on) setHeld(false);
        }}
        className="sq-stage relative mx-auto mt-10 max-w-[1280px] cursor-grab select-none active:cursor-grabbing md:mt-14"
        style={{ height: cardH + 140, touchAction: "pan-y", perspective: cardW * 3.4 }}
      >
        {/* two faint bands that take the colour of the card in front */}
        {[0, 1].map((k) => (
          <div
            key={k}
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 h-24 w-[min(80%,820px)] -translate-x-1/2 transition-colors duration-1000"
            style={{
              top: k === 0 ? -8 : undefined,
              bottom: k === 1 ? -8 : undefined,
              color: current.glow,
              background:
                "radial-gradient(closest-side, color-mix(in srgb, currentColor 60%, transparent), transparent)",
              opacity: 0.28,
            }}
          />
        ))}

        <div
          className="absolute left-1/2 top-1/2"
          style={{ transformStyle: "preserve-3d", width: 0, height: 0 }}
        >
          {quests.map((q, i) => (
            <RingCard
              key={q.value}
              quest={q}
              index={i}
              count={n}
              ring={ring}
              speed={speed}
              width={cardW}
              height={cardH}
              onPick={() => pick(i)}
              isFront={i === front}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl md:mt-10">
        <p className="text-[14px]" aria-live="polite">
          <span className="tabular-nums text-[#e6e6e6]/60">
            {String(front + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <span className="ml-4 font-semibold">{current.title}</span>
          <span className="ml-3 hidden text-[#e6e6e6]/60 sm:inline">{current.note}</span>
        </p>
      </div>

      {/* full size view, click anywhere or press Escape to close */}
      {open &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[9999] flex cursor-zoom-out items-center justify-center bg-black/90 p-4"
          >
            <img
              src={current.image}
              alt={`${current.title}, ${current.note}`}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
          </div>,
          document.body,
        )}
    </div>
  );
}

function RingCard({ quest, index, count, ring, speed, width, height, onPick, isFront }) {
  // signed distance from the front, wrapped so every card takes the short way
  const offset = useTransform(ring, (r) => wrap(index - r + count / 2, count) - count / 2);
  const transform = useTransform(offset, (q) => {
    const a = Math.abs(q);
    const s = q < 0 ? -1 : 1;
    const x = s * along(PATH.x, a) * width;
    const z = along(PATH.z, a) * width;
    const turn = -s * along(PATH.turn, a);
    const stretch = along(PATH.stretch, a);
    return `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, 0, ${z.toFixed(2)}px) rotateY(${turn.toFixed(2)}deg) scaleX(${stretch.toFixed(4)})`;
  });
  const opacity = useTransform(offset, (q) =>
    Math.max(0, Math.min(1, along(PATH.fade, Math.abs(q)))),
  );
  // sideways smear while the ring is fast, stronger towards the edges
  const filter = useTransform([offset, speed], ([q, v]) => {
    const amount = Math.min(5, Math.abs(v) * (0.35 + Math.abs(q)) * 1.1);
    return amount < 0.35 ? "none" : `blur(${amount.toFixed(2)}px)`;
  });

  return (
    <motion.article
      onClick={onPick}
      aria-hidden={!isFront}
      className="absolute left-0 top-0 overflow-hidden rounded-[14px] bg-[#1E1E1E] shadow-2xl"
      style={{
        width,
        height,
        transform,
        opacity,
        filter,
        backfaceVisibility: "hidden",
        willChange: "transform",
      }}
    >
      <img
        src={quest.image}
        alt={`${quest.title}, ${quest.note}`}
        draggable={false}
        className="block h-full w-full select-none object-cover"
      />
    </motion.article>
  );
}

export default SideQuests;