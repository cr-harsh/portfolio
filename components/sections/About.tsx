"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Mail, Sparkles } from "lucide-react";
import { profile, education } from "@/lib/data";
import { Card } from "@/components/ui/card";

const facts = [
  { icon: MapPin, label: "Location", value: profile.location },
  { icon: Mail, label: "Email", value: profile.email },
  {
    icon: GraduationCap,
    label: "Education",
    value: `${education.degree}, ${education.duration}`,
  },
  { icon: Sparkles, label: "Focus", value: "MERN + Generative AI" },
];

export function About() {
  return (
    <section id="about" className="section-shell py-24 sm:py-32">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow"
      >
        01 · About
      </motion.p>

      <div className="mt-6 grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-3xl text-ink2-text sm:text-4xl">
            Full-stack fundamentals.
            <br />
            <span className="text-seafoam">AI-native by design.</span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-ink2-muted sm:text-lg">
            {profile.summary}
          </p>

          <p className="mt-4 text-base leading-relaxed text-ink2-muted sm:text-lg">
            I don&apos;t treat AI as a plugin bolted onto a CRUD app. My
            projects are built around retrieval pipelines, vector search, and
            agent behavior from the schema up — MongoDB for state, FastAPI or
            Express for inference and application logic, and LangChain +
            Groq doing the reasoning in between.
          </p>

          <p className="mt-4 text-base leading-relaxed text-ink2-muted sm:text-lg">
            Currently pursuing a B.Tech in Artificial Intelligence & Data
            Science while shipping full products outside the classroom —
            resume tooling, interview prep, and document intelligence, all
            live and all solo-built.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <Card className="p-6">
            <p className="mb-5 font-mono text-xs tracking-wide text-ink2-faint">
              // quick facts
            </p>
            <ul className="space-y-5">
              {facts.map((fact) => (
                <li key={fact.label} className="flex items-start gap-3">
                  <fact.icon size={16} className="mt-0.5 shrink-0 text-seafoam" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wide text-ink2-faint">
                      {fact.label}
                    </p>
                    <p className="text-sm text-ink2-text break-words">{fact.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
