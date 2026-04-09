"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";
import { campusInfo } from "@/lib/data";

export default function VisitSection() {
  return (
    <section className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="Infos pratiques"
          title="Campus Lomé"
          subtitle="École française au Togo • Technologie, marketing et employabilité."
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass grid gap-8 rounded-3xl p-8 shadow-holo lg:grid-cols-2"
        >
          <div>
            <div className="space-y-2 text-sm text-brand-soft">
              <p>
                <span className="text-white/80">Adresse :</span> {campusInfo.address}
              </p>
              <p>
                <span className="text-white/80">Téléphone :</span> {campusInfo.phoneDisplay}
              </p>
              <p>
                <span className="text-white/80">Horaires :</span> {campusInfo.hoursStatus}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                className="btn-holo rounded-full px-4 py-2 text-sm font-semibold text-white"
                href={campusInfo.links.mapsSearch}
                target="_blank"
                rel="noreferrer"
              >
                Itinéraire
              </a>
              <a
                className="glass rounded-full px-4 py-2 text-sm font-semibold transition hover:border-white/25"
                href={`tel:${campusInfo.phoneE164}`}
              >
                Appeler
              </a>
              <a
                className="glass rounded-full px-4 py-2 text-sm font-semibold transition hover:border-white/25"
                href={campusInfo.links.mapsSearch}
                target="_blank"
                rel="noreferrer"
              >
                Avis Google
              </a>
            </div>

          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
            <iframe
              title="Carte Lomé"
              src={campusInfo.links.mapsEmbed}
              className="h-[320px] w-full"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
