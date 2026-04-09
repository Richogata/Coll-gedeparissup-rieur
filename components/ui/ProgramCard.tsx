"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Program } from "@/lib/data";
import { useState } from "react";

export default function ProgramCard({ program }: { program: Program }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  return (
    <motion.article
      className="glass group rounded-3xl p-6"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const y = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
        const x = -((e.clientY - rect.top) / rect.height - 0.5) * 16;
        setTilt({ x, y });
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 220, damping: 16 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <p className="text-xs uppercase tracking-[0.2em] text-holo">{program.level}</p>
      <h3 className="mt-3 text-xl font-semibold">{program.title}</h3>
      <p className="mt-3 text-sm text-brand-soft">{program.description}</p>
      <div className="mt-4 flex items-center justify-between text-xs text-brand-soft">
        <span>{program.domain}</span>
        <span>{program.duration}</span>
      </div>
      <ul className="mt-4 space-y-1 text-sm text-slate-200">
        {program.outcomes.map((outcome) => (
          <li key={outcome}>- {outcome}</li>
        ))}
      </ul>
      <Link
        href={`/admission?program=${encodeURIComponent(program.title)}`}
        className="btn-holo mt-5 inline-block rounded-full px-4 py-2 text-sm font-medium text-white transition group-hover:translate-x-1"
      >
        Voir inscription
      </Link>
    </motion.article>
  );
}
