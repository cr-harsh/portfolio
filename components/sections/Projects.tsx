"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function Projects() {
  return (
    <section id="projects" className="section-shell py-24 sm:py-32">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        03 · Projects
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-6 max-w-2xl font-display text-3xl text-ink2-text sm:text-4xl"
      >
        Three products. Same thesis: LLMs are only useful with real
        engineering underneath them.
      </motion.h2>

      <div className="mt-16 space-y-24">
        {projects.map((project, i) => (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className={`grid items-center gap-8 md:grid-cols-2 md:gap-12 ${
              i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
            }`}
          >
            <div className="group relative overflow-hidden rounded-xl border border-ink-border">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink-200">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>

              {/* status ticker */}
              <div className="absolute top-3 left-3 overflow-hidden rounded-full border border-ink-border bg-ink/80 px-3 py-1 backdrop-blur-sm">
                <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-seafoam uppercase">
                  <span className="h-1.5 w-1.5 animate-pulseGlow rounded-full bg-seafoam" />
                  {project.status}
                </span>
              </div>
            </div>

            <div>
              <p className="font-mono text-xs text-ink2-faint">
                0{i + 1} / {String(projects.length).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-display text-2xl text-ink2-text sm:text-3xl">
                {project.name}
              </h3>
              <p className="mt-4 text-ink2-muted leading-relaxed">
                {project.description}
              </p>

              <ul className="mt-5 space-y-2">
                {project.points.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2.5 text-sm leading-relaxed text-ink2-muted"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-seafoam" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm">
                    <Github size={15} />
                    Code
                  </Button>
                </a>
                {project.live && (
                  <a href={project.live} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" size="sm">
                      Live Demo
                      <ArrowUpRight size={15} />
                    </Button>
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
