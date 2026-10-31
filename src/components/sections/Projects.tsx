"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import GlassCard from "@/components/ui/GlassCard";
import ProjectModal from "./ProjectModal";
import { projects } from "@/lib/data/projects";
import { Project } from "@/types";

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="scroll-offset relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work across AI, robotics, and full-stack engineering."
          description="From a published patent to production RAG pipelines — sorted by how closely they reflect where my work is headed."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <RevealOnScroll key={project.id} delay={(i % 3) * 0.08}>
              <motion.div layoutId={`project-card-${project.id}`}>
                <GlassCard
                  className="p-6 sm:p-7 h-full flex flex-col cursor-pointer group"
                  onClick={() => setSelected(project)}
                >
                  {project.image && (
                    <div className="relative -mx-6 -mt-6 sm:-mx-7 sm:-mt-7 mb-5 aspect-[3/2] overflow-hidden rounded-t-[inherit]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex items-start justify-between gap-3">
                    {project.featured && (
                      <span className="text-[11px] font-medium tracking-[0.15em] uppercase text-accent-400">
                        Featured
                      </span>
                    )}
                    <ArrowUpRight
                      size={18}
                      className="ml-auto text-muted group-hover:text-accent-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    />
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-foreground leading-snug">{project.title}</h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed flex-1">{project.shortDescription}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/[0.05] border border-white/[0.08] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-medium text-muted">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
