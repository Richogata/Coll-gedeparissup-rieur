import SectionTitle from "@/components/ui/SectionTitle";

const values = [
  { title: "Excellence", text: "Standards académiques exigeants et pédagogie active." },
  { title: "International", text: "Vision globale et ouverture multiculturelle." },
  { title: "Employabilité", text: "Compétences opérationnelles et insertion accélérée." },
  { title: "Innovation", text: "Culture technologique et expérimentation continue." }
];

export const metadata = {
  title: "A propos",
  description: "Découvrez la mission et les valeurs de CDPS Togo."
};

export default function AProposPage() {
  return (
    <main className="section-space">
      <div className="section-container">
        <SectionTitle
          eyebrow="À propos"
          title="Former les leaders digitaux africains"
          subtitle="CDPS Togo développe des talents capables d’innover, d’entreprendre et d’exceller sur des marchés internationaux."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {values.map((value) => (
            <article key={value.title} className="glass rounded-2xl p-7">
              <h3 className="text-2xl font-semibold text-brand-electric">{value.title}</h3>
              <p className="mt-3 text-brand-soft">{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
