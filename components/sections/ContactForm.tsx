"use client";

import { FormEvent, useMemo, useState } from "react";
import { contactSchema } from "@/lib/validation";
import { buildWhatsAppLink, getWhatsAppNumber } from "@/lib/whatsapp";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  message: string;
};

const initial: FormState = {
  fullName: "",
  email: "",
  phone: "",
  message: ""
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validation = useMemo(() => contactSchema.safeParse(form), [form]);
  const errors = validation.success ? {} : validation.error.flatten().fieldErrors;
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validation.success) return;
    setStatus("loading");

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        if (!response.ok) {
          setStatus("error");
          return;
        }
      } else {
        const message =
          `Bonjour, je vous contacte via le site CDPS Togo.\n\n` +
          `Nom: ${form.fullName}\n` +
          `Email: ${form.email}\n` +
          `Telephone: ${form.phone}\n\n` +
          `Message:\n${form.message}`;

        const link = buildWhatsAppLink(message, getWhatsAppNumber());
        window.open(link, "_blank", "noopener,noreferrer");
      }

      setStatus("success");
      setForm(initial);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="glass rounded-2xl p-6">
      <h3 className="text-xl font-semibold">Formulaire de contact</h3>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Field label="Nom complet" value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} error={errors.fullName?.[0]} />
        <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} error={errors.email?.[0]} />
      </div>
      <div className="mt-4">
        <Field label="Telephone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} error={errors.phone?.[0]} />
      </div>
      <div className="mt-4">
        <label className="mb-2 block text-sm">Message</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="h-32 w-full rounded-xl border border-white/20 bg-transparent px-4 py-3 outline-none focus:border-white/30"
        />
        {errors.message?.[0] && <p className="mt-1 text-xs text-red-400">{errors.message[0]}</p>}
      </div>
      <button
        type="submit"
        disabled={status === "loading" || !validation.success}
        className="btn-holo mt-5 rounded-full px-6 py-3 font-semibold text-white disabled:opacity-50"
      >
        {status === "loading" ? "Envoi..." : "Envoyer"}
      </button>
      {status === "success" && <p className="mt-3 text-emerald-400">Message envoye.</p>}
      {status === "error" && <p className="mt-3 text-red-400">Erreur serveur.</p>}
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text"
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/20 bg-transparent px-4 py-3 outline-none focus:border-white/30"
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
