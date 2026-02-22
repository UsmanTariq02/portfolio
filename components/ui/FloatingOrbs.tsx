"use client";

import { m, useReducedMotion } from "framer-motion";

export function FloatingOrbs() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <m.div
        className="absolute -left-24 top-32 h-72 w-72 rounded-full bg-accent/14 blur-3xl"
        animate={{ x: [0, 35, 0], y: [0, -28, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        className="absolute right-0 top-[30%] h-80 w-80 rounded-full bg-cyan-400/12 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, 26, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
      />
      <m.div
        className="absolute bottom-0 left-[35%] h-64 w-64 rounded-full bg-sky-400/10 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -24, 0] }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

