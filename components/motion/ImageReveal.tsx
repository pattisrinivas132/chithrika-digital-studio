"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export function ImageReveal({ children, className, delay = 0, quick = false }: { children: React.ReactNode; className?: string; delay?: number; quick?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: quick ? "150px 0px" : "-60px" });
  const reduce = useReducedMotion();

  if (reduce) return <div ref={ref} className={className}>{children}</div>;

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full"
        initial={{ clipPath: quick ? "inset(0 0 8% 0)" : "inset(0 0 100% 0)", opacity: quick ? 0.92 : 0.65 }}
        animate={isInView ? { clipPath: "inset(0 0 0% 0)", opacity: 1 } : undefined}
        transition={{ duration: quick ? 0.35 : 1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
