"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, FileDown } from "lucide-react";
import AnimatedGradientBg from "@/components/ui/AnimatedGradientBg";
import MagneticButton from "@/components/ui/MagneticButton";
import { SITE_TAGLINE } from "@/lib/constants";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const y = useTransform(scrollYProgress, [0, 1], [0, shouldReduceMotion ? 0 : 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="hero"
      ref={ref}
      className="scroll-offset relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      <AnimatedGradientBg />

      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto max-w-5xl px-6 sm:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block text-sm font-medium tracking-[0.2em] uppercase text-accent-400 mb-6"
        >
          {SITE_TAGLINE}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl lg:text-8xl font-semibold tracking-tight text-foreground leading-[1.05]"
        >
          Engineering AI solutions
          <br />
          <span className="text-gradient">that actually ship.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed"
        >
          I build production-grade AI software — RAG pipelines, multi-agent LLM systems, and
          intelligent platforms — backed by full-stack engineering and a robotics foundation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton onClick={() => scrollTo("projects")}>View my work</MagneticButton>
          <MagneticButton variant="secondary" onClick={() => scrollTo("contact")}>
            Get in touch
          </MagneticButton>
          <a href="/resume.pdf" download data-cursor-hover>
            <MagneticButton variant="secondary" className="gap-2">
              <FileDown size={16} /> Resume
            </MagneticButton>
          </a>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => scrollTo("about")}
        data-cursor-hover
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-muted hover:text-foreground transition-colors cursor-pointer"
      >
        <ArrowDown size={22} />
      </motion.button>
    </section>
  );
}
