"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

// A stylized "vector embedding space" — nodes drifting and connecting,
// standing in for a profile photo. Ties directly to Harsh's RAG/embeddings work.

type Node = {
  id: number;
  x: number;
  y: number;
  r: number;
  label?: string;
  delay: number;
};

const LABELS = ["query", "context", "vector", "chunk", "recall", "embed"];

export function ConstellationAvatar() {
  const nodes: Node[] = useMemo(() => {
    const seeded = [
      [50, 50, 5],
      [22, 30, 3],
      [78, 26, 3.5],
      [16, 68, 2.8],
      [82, 70, 3],
      [40, 16, 2.2],
      [62, 14, 2.4],
      [30, 84, 2.6],
      [68, 86, 2.8],
      [88, 48, 2.2],
      [12, 48, 2.4],
    ];
    return seeded.map(([x, y, r], i) => ({
      id: i,
      x,
      y,
      r,
      label: i > 0 && i <= LABELS.length ? LABELS[i - 1] : undefined,
      delay: i * 0.15,
    }));
  }, []);

  const center = nodes[0];
  const links = nodes.slice(1).map((n) => [center, n] as const);
  const crossLinks: [Node, Node][] = [
    [nodes[1], nodes[5]],
    [nodes[2], nodes[6]],
    [nodes[3], nodes[7]],
    [nodes[4], nodes[9]],
    [nodes[1], nodes[3]],
  ];

  return (
    <div className="relative aspect-square w-full max-w-md mx-auto">
      <div className="absolute inset-0 rounded-full bg-seafoam/5 blur-3xl" />
      <svg
        viewBox="0 0 100 100"
        className="relative h-full w-full"
        role="img"
        aria-label="Animated visualization of a vector embedding space, representing Harsh's work in retrieval-augmented generation"
      >
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7DD3C0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#7DD3C0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {[...links, ...crossLinks].map(([a, b], i) => (
          <motion.line
            key={i}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke={i < links.length ? "#7DD3C0" : "#C9A9E9"}
            strokeWidth={0.25}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}

        <circle cx={center.x} cy={center.y} r={10} fill="url(#coreGlow)" />

        {nodes.map((n) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, n.id % 2 === 0 ? 1.5 : -1.5, 0],
              y: [0, n.id % 2 === 0 ? -1.5 : 1.5, 0],
            }}
            transition={{
              opacity: { duration: 0.6, delay: n.delay },
              scale: { duration: 0.6, delay: n.delay },
              x: { duration: 6 + n.id, repeat: Infinity, ease: "easeInOut" },
              y: { duration: 7 + n.id, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <circle
              cx={n.x}
              cy={n.y}
              r={n.r}
              fill={n.id === 0 ? "#E8EAED" : "#0B0E11"}
              stroke={n.id === 0 ? "#7DD3C0" : "#7DD3C0"}
              strokeWidth={0.4}
            />
          </motion.g>
        ))}
      </svg>

      {/* Floating labels */}
      {nodes
        .filter((n) => n.label)
        .map((n) => (
          <motion.span
            key={n.id}
            className="absolute font-mono text-[10px] text-ink2-faint select-none hidden sm:block"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: n.delay * 2,
              ease: "easeInOut",
            }}
          >
            {n.label}
          </motion.span>
        ))}
    </div>
  );
}
