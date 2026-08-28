"use client";

import { motion, useReducedMotion } from "framer-motion";

const blobs = [
  { className: "bg-accent-500/30 w-[38rem] h-[38rem] -top-40 -left-40", duration: 26 },
  { className: "bg-accent-400/20 w-[34rem] h-[34rem] top-1/3 -right-32", duration: 32 },
  { className: "bg-accent-600/25 w-[30rem] h-[30rem] bottom-0 left-1/4", duration: 22 },
];

export default function AnimatedGradientBg({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl ${blob.className}`}
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  x: [0, 40, -30, 0],
                  y: [0, -30, 20, 0],
                }
          }
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
