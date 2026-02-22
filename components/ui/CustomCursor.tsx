"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 340, damping: 28, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 340, damping: 28, mass: 0.35 });
  const dotX = useSpring(x, { stiffness: 720, damping: 40, mass: 0.12 });
  const dotY = useSpring(y, { stiffness: 720, damping: 40, mass: 0.12 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;
    setEnabled(true);

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [prefersReducedMotion, x, y]);

  if (!enabled) return null;

  return (
    <>
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent mix-blend-screen"
        style={{ x: dotX, y: dotY }}
      />
      <m.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[119] h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/60 bg-accent/10 backdrop-blur-sm"
        style={{ x: ringX, y: ringY, scale: pressed ? 0.74 : 1 }}
      />
    </>
  );
}

