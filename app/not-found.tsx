import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section-container section-space text-center">
      <p className="text-holo">404</p>
      <h1 className="mt-3 text-4xl font-semibold">Page introuvable</h1>
      <Link href="/" className="btn-holo mt-6 inline-block rounded-full px-5 py-3 text-white">
        Retour accueil
      </Link>
    </main>
  );
}
