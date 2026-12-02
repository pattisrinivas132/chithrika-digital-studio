"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

export function ImageReveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();

  if (reduce) return <div ref={ref} className={className}>{children}</div>;

  return (
    <div ref={ref} className={className}>
      <motion.div
        className="h-full w-full"
        initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.65 }}
        animate={isInView ? { clipPath: "inset(0 0 0% 0)", opacity: 1 } : undefined}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
