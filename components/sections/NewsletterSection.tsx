"use client";

import { FormEvent, useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";
import { buildWhatsAppLink, getWhatsAppNumber } from "@/lib/whatsapp";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("loading");
    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email })
        });
        setState(response.ok ? "success" : "error");
        if (response.ok) setEmail("");
        return;
      }

      // Static export fallback: open WhatsApp with the subscription request.
      const message = `Bonjour, je souhaite m'abonner a la newsletter CDPS Togo. Email: ${email}`;
      const link = buildWhatsAppLink(message, getWhatsAppNumber());
      window.open(link, "_blank", "noopener,noreferrer");
      setState("success");
      setEmail("");
    } catch {
      setState("error");
    }
  };

  return (
    <section className="section-space">
      <div className="section-container">
        <div className="glass rounded-3xl p-8 md:p-12">
          <SectionTitle eyebrow="Newsletter" title="Recevez nos actualités admissions et masterclass" />
          <form onSubmit={onSubmit} className="mx-auto mt-6 flex max-w-2xl flex-col gap-3 md:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-full border border-white/15 bg-transparent px-5 py-3 outline-none transition focus:border-white/30"
              placeholder="Votre email"
            />
            <button
              type="submit"
              className="btn-holo rounded-full px-6 py-3 font-semibold text-white disabled:opacity-60"
              disabled={state === "loading"}
            >
              {state === "loading" ? "Envoi..." : "S’abonner"}
            </button>
          </form>
          {state === "success" && <p className="mt-4 text-center text-emerald-400">Inscription validée.</p>}
          {state === "error" && <p className="mt-4 text-center text-red-400">Erreur d’envoi. Réessayez.</p>}
        </div>
      </div>
    </section>
  );
}
