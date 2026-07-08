"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-ink-border bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="section-shell flex h-16 items-center justify-between">
        <a href="#top" className="font-mono text-sm text-ink2-text">
          <span className="text-seafoam">~/</span>
          {profile.name.split(" ")[0].toLowerCase()}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-xs tracking-wide text-ink2-muted transition-colors hover:text-seafoam"
            >
              <span className="text-seafoam/60">0{i + 1}.</span> {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(profile.resumeUrl, "_blank")}
          >
            Resume
          </Button>
        </div>

        <button
          className="text-ink2-text md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-b border-ink-border bg-ink md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {nav.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-2 font-mono text-sm text-ink2-muted hover:text-seafoam"
                >
                  <span className="text-seafoam/60">0{i + 1}.</span> {item.label}
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 py-2 font-mono text-sm text-seafoam"
              >
                → Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
