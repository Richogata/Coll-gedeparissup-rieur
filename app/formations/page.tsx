"use client";

import { useMemo, useState } from "react";
import ProgramCard from "@/components/ui/ProgramCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { programs } from "@/lib/data";

const filters = [
  "Tous",
  "Informatique & Technologies",
  "Marketing & Digital",
  "Banque & Finance",
  "Gestion & Management",
  "Commerce & Logistique"
] as const;

export default function FormationsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tous");

  const filteredPrograms = useMemo(
    () => (filter === "Tous" ? programs : programs.filter((program) => program.domain === filter)),
    [filter]
  );

  return (
    <main className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="Catalogue"
          title="Facultés & Filières"
          subtitle="Bachelor (Bac +3) et Master / MBA (Bac +5), avec approche projet et forte orientation métier."
        />

        <div className="mb-8 grid gap-3 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-brand-soft md:grid-cols-2">
          <p>
            <span className="font-semibold text-white">Inscription:</span> l’inscription administrative se fait au campus collège de paris supérieur.
          </p>
          <p>
            <span className="font-semibold text-white">Conseil:</span> choisissez une filière et contactez-nous pour un rendez-vous.
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              className={`rounded-full px-4 py-2 text-sm transition ${
                item === filter ? "btn-holo text-white" : "glass text-white/80 hover:border-white/25"
              }`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </main>
  );
}
