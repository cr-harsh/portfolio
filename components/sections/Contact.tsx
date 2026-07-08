"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Copy, Check } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable — no-op
    }
  };

  return (
    <section id="contact" className="section-shell py-24 sm:py-32">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="eyebrow text-center"
      >
        05 · Contact
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="mx-auto mt-6 max-w-2xl text-center font-display text-3xl text-ink2-text sm:text-5xl"
      >
        Open to full-stack & AI engineering roles.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mx-auto mt-5 max-w-md text-center text-ink2-muted"
      >
        Have a role, a product, or just an interesting RAG problem? My inbox
        is open.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <Button variant="primary" size="lg" onClick={copyEmail}>
          {copied ? <Check size={16} /> : <Copy size={16} />}
          {copied ? "Copied!" : profile.email}
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-10 flex items-center justify-center gap-6"
      >
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-ink2-muted transition-colors hover:text-seafoam"
        >
          <Github size={17} /> GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-ink2-muted transition-colors hover:text-seafoam"
        >
          <Linkedin size={17} /> LinkedIn
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="flex items-center gap-2 text-sm text-ink2-muted transition-colors hover:text-seafoam"
        >
          <Mail size={17} /> Email
        </a>
      </motion.div>
    </section>
  );
}
