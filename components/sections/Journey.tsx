"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Trophy } from "lucide-react";
import { education, certifications, achievements } from "@/lib/data";
import { Card } from "@/components/ui/card";

export function Journey() {
  return (
    <section id="journey" className="section-shell py-24 sm:py-32">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        04 · Journey
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mt-6 max-w-2xl font-display text-3xl text-ink2-text sm:text-4xl"
      >
        Still early career — building in public instead of waiting for
        permission.
      </motion.h2>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="h-full p-6">
            <div className="flex items-center gap-2.5">
              <GraduationCap size={18} className="text-seafoam" />
              <p className="font-mono text-xs uppercase tracking-widest text-ink2-faint">
                Education
              </p>
            </div>
            <p className="mt-5 font-display text-lg text-ink2-text">
              {education.degree}
            </p>
            <p className="mt-1.5 text-sm text-ink2-muted">
              {education.institution}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-ink-border pt-4">
              <span className="font-mono text-xs text-ink2-faint">
                {education.duration}
              </span>
              <span className="font-mono text-xs text-seafoam">
                CGPA {education.cgpa}
              </span>
            </div>
          </Card>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="h-full p-6">
            <div className="flex items-center gap-2.5">
              <Award size={18} className="text-seafoam" />
              <p className="font-mono text-xs uppercase tracking-widest text-ink2-faint">
                Certifications
              </p>
            </div>
            <ul className="mt-5 space-y-4">
              {certifications.map((cert) => (
                <li key={cert.name} className="border-t border-ink-border pt-4 first:border-0 first:pt-0">
                  <p className="font-display text-base text-ink2-text">
                    {cert.name}
                  </p>
                  <p className="mt-1 text-sm text-ink2-muted">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="h-full p-6">
            <div className="flex items-center gap-2.5">
              <Trophy size={18} className="text-seafoam" />
              <p className="font-mono text-xs uppercase tracking-widest text-ink2-faint">
                Achievements
              </p>
            </div>
            <ul className="mt-5 space-y-4">
              {achievements.map((a) => (
                <li key={a.title} className="border-t border-ink-border pt-4 first:border-0 first:pt-0">
                  <p className="font-display text-base text-ink2-text">
                    {a.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink2-muted">
                    {a.detail}
                  </p>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
