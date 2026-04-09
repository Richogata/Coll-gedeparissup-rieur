import Link from "next/link";

export default function CTASection() {
  return (
    <section className="section-space">
      <div className="section-container">
        <div className="glass rounded-3xl p-8 text-center shadow-holo md:p-12">
          <p className="text-xs uppercase tracking-[0.25em] text-holo">Admission 2026</p>
          <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Inscription au campus</h2>
          <p className="mx-auto mt-4 max-w-2xl text-brand-soft">
            L’inscription administrative se fait au campus collège de paris supérieur. Contactez-nous pour fixer un rendez-vous et finaliser votre dossier sur place.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/admission" className="btn-holo rounded-full px-6 py-3 font-semibold text-white transition hover:scale-[1.02]">
              Voir la procédure
            </Link>
            <Link href="/contact" className="glass rounded-full px-6 py-3 font-semibold transition hover:border-white/25">
              Parler à un conseiller
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
