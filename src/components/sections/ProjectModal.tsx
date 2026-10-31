"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { Project } from "@/types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            layoutId={`project-card-${project.id}`}
            className="glass relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-3xl p-8 sm:p-10"
          >
            <button
              onClick={onClose}
              data-cursor-hover
              aria-label="Close"
              className="absolute top-6 right-6 h-9 w-9 inline-flex items-center justify-center rounded-full bg-white/[0.06] hover:bg-white/[0.12] transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>

            {project.image && (
              <div className="relative mb-6 aspect-[3/2] overflow-hidden rounded-2xl">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(min-width: 672px) 672px, 100vw"
                  className="object-cover"
                />
              </div>
            )}

            {project.featured && (
              <span className="inline-block mb-4 text-xs font-medium tracking-[0.15em] uppercase text-accent-400">
                Featured project
              </span>
            )}

            <h3 className="text-2xl sm:text-3xl font-semibold text-foreground pr-10">{project.title}</h3>
            <p className="mt-2 text-accent-400 text-sm font-medium">{project.tagline}</p>

            <p className="mt-6 text-muted leading-relaxed whitespace-pre-line">{project.fullDescription}</p>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.05] border border-white/[0.08] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent-400 transition-colors"
                >
                  <GithubIcon width={16} height={16} /> Source
                </a>
              )}
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent-400 transition-colors"
                >
                  <ExternalLink size={16} /> Live demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
