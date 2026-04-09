"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headingRef.current) return;
  }, []);

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-holo opacity-20 blur-2xl [background-size:200%_200%] animate-holo-shift" />
        <div className="grid-bg absolute inset-0 opacity-25 [mask-image:radial-gradient(circle_at_45%_35%,black,transparent_65%)] animate-grid-pan" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.22),transparent_45%)]" />
      </div>
      <div className="section-container grid min-h-[88vh] items-center gap-12 py-16 md:grid-cols-2">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white/80 backdrop-blur-xl"
          >
            <span className="text-holo">École française au Togo</span>
            <span className="text-white/50">•</span>
            <span>Université technologique</span>
          </motion.p>
          <h1 ref={headingRef} className="text-4xl font-semibold leading-tight md:text-7xl">
            Votre avenir commence ici
          </h1>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/admission" className="btn-holo rounded-full px-6 py-3 font-semibold text-white transition hover:scale-[1.02]">
              Inscription au campus
            </Link>
            <Link href="/contact" className="glass rounded-full px-6 py-3 font-semibold transition hover:border-white/25">
              Parler à un conseiller
            </Link>
          </div>
        </div>

        <div className="glass grid-bg relative overflow-hidden rounded-3xl p-8 shadow-holo">
          <p className="text-xs uppercase tracking-[0.2em] text-holo">Rentrée 2026</p>
          <h3 className="mt-4 text-2xl font-semibold">Bachelor (Bac +3) & Master / MBA (Bac +5)</h3>
          <p className="mt-4 text-sm text-brand-soft">
            Informatique, Digital, Marketing, Management et Ressources Humaines — excellence, employabilité, projets concrets.
          </p>
          <div className="mt-6 grid gap-3 text-sm">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">Accueil & orientation au campus (Lomé)</div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">Dépôt de dossier, validation et accompagnement</div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">Inscription administrative sur place</div>
          </div>
        </div>
      </div>
    </section>
  );
}
