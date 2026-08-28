"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll, { staggerContainerVariants, staggerItemVariants } from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import { skillCategories } from "@/lib/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="scroll-offset relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="A toolkit built across AI, robotics, and the full stack."
          description="Grouped by the layer of the system they live in — from model training to the infrastructure that ships it."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <RevealOnScroll key={category.name} delay={i * 0.08}>
              <GlassCard className="p-6 sm:p-7 h-full" tiltEnabled={false}>
                <h3 className="text-base font-semibold text-foreground mb-4">{category.name}</h3>
                <motion.div
                  variants={staggerContainerVariants(0.03)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className="flex flex-wrap gap-2"
                >
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={staggerItemVariants}
                      whileHover={{ scale: 1.06, y: -2 }}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.05] border border-white/[0.08] text-muted hover:text-foreground hover:border-accent-400/40 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </GlassCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
