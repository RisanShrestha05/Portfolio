"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const FAR = 1e6;

function DockIcon({ item, mx, my }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  // distance from the pointer to the centre of this tile
  const distance = useTransform([mx, my], ([x, y]) => {
    const b = ref.current?.getBoundingClientRect();
    if (!b) return FAR;
    return Math.hypot(x - (b.left + b.width / 2), y - (b.top + b.height / 2));
  });
  const scaleSync = useTransform(distance, [0, 150], [1.55, 1]);
  const scale = useSpring(scaleSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <li
      ref={ref}
      className={`relative h-14 w-14 sm:h-16 sm:w-16 ${hovered ? "z-20" : "z-0"}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setPressed(false);
      }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      aria-label={item.name}
    >
      <motion.div style={{ scale }} className="h-full w-full cursor-pointer">
        <motion.div
          className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl bg-[#e6e6e6] p-2.5 shadow-lg"
          animate={{ y: pressed ? 2 : hovered ? -8 : 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          {item.icon}
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-white/50 to-transparent"
            animate={{ opacity: hovered ? 0.5 : 0.2 }}
            transition={{ duration: 0.2 }}
          />
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.8 }}
        animate={{
          opacity: hovered ? 1 : 0,
          y: hovered ? -34 : 10,
          scale: hovered ? 1 : 0.8,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 text-xs text-white backdrop-blur-sm"
      >
        {item.name}
      </motion.div>
    </li>
  );
}

/**
 * groups: [{ label: "Tools", items: [{ id, name, icon: <ReactNode> }] }]
 */
export function DockTabs({ groups }) {
  const mx = useMotionValue(FAR);
  const my = useMotionValue(FAR);

  return (
    <div
      onMouseMove={(e) => {
        mx.set(e.clientX);
        my.set(e.clientY);
      }}
      onMouseLeave={() => {
        mx.set(FAR);
        my.set(FAR);
      }}
      className="space-y-10"
    >
      {groups.map((group) => (
        <div key={group.label}>
          <h3 className="mb-6 text-center text-[14px] font-semibold leading-[20px] opacity-70">
            {group.label}
          </h3>
          <ul className="flex flex-wrap items-end justify-center gap-x-5 gap-y-8">
            {group.items.map((item) => (
              <DockIcon key={item.id} item={item} mx={mx} my={my} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}