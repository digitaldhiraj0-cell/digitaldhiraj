"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export function AnimatedCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { damping: 25, stiffness: 250 });
  const smoothY = useSpring(y, { damping: 25, stiffness: 250 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      x.set(event.clientX - 12);
      y.set(event.clientY - 12);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-[80] hidden h-6 w-6 rounded-full border border-blue-500/50 mix-blend-multiply md:block dark:mix-blend-screen"
      style={{ x: smoothX, y: smoothY }}
    />
  );
}
