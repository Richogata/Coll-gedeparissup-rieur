import SectionTitle from "@/components/ui/SectionTitle";
import ContactForm from "@/components/sections/ContactForm";
import { campusInfo } from "@/lib/data";

export const metadata = {
  title: "Contact",
  description: "Contactez Collège de Paris Supérieur — Togo à Lomé."
};

export default function ContactPage() {
  return (
    <main className="section-space">
      <div className="section-container">
        <SectionTitle eyebrow="Contact" title="Parlons de votre inscription" />

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 shadow-holo">
              <h3 className="text-xl font-semibold">Campus Lomé</h3>
              <p className="mt-3 text-brand-soft">Adresse : {campusInfo.address}</p>
              <p className="text-brand-soft">Téléphone : {campusInfo.phoneDisplay}</p>
              <p className="text-brand-soft">Horaires : {campusInfo.hoursStatus}</p>

              <div className="mt-5 flex flex-wrap gap-3">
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

              <a
                href={`https://wa.me/${campusInfo.phoneE164.replace("+", "")}`}
                target="_blank"
                rel="noreferrer"
                className="btn-holo mt-4 inline-block rounded-full px-4 py-2 text-sm font-semibold text-white"
              >
                Contacter sur WhatsApp
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="Carte Lomé"
                src={campusInfo.links.mapsEmbed}
                className="h-[320px] w-full"
                loading="lazy"
              />
            </div>

          </div>

          <ContactForm />
        </div>
      </div>
    </main>
  );
}
