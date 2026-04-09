"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { programs } from "@/lib/data";
import { admissionSchema } from "@/lib/validation";
import { buildWhatsAppLink, getWhatsAppNumber } from "@/lib/whatsapp";
import { useSearchParams } from "next/navigation";

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  program: string;
  level: "Bachelor (Bac +3)" | "Master / MBA (Bac +5)";
  message: string;
};

const initial: FormState = {
  fullName: "",
  email: "",
  phone: "",
  program: programs[0].title,
  level: "Bachelor (Bac +3)",
  message: ""
};

export default function AdmissionForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validation = useMemo(() => admissionSchema.safeParse(form), [form]);
  const errors = validation.success ? {} : validation.error.flatten().fieldErrors;
  const endpoint = process.env.NEXT_PUBLIC_ADMISSION_ENDPOINT;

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
          `Bonjour, je souhaite prendre rendez-vous pour une inscription au campus (CDPS Togo).\n\n` +
          `Nom: ${form.fullName}\n` +
          `Email: ${form.email}\n` +
          `Téléphone: ${form.phone}\n` +
          `Formation: ${form.program}\n` +
          `Niveau: ${form.level}\n\n` +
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

  // If the user comes from a program card, preselect the program in the form.
  const selectedProgram = searchParams?.get("program") || "";
  useEffect(() => {
    if (!selectedProgram) return;
    const exists = programs.some((p) => p.title === selectedProgram);
    if (!exists) return;
    setForm((prev) => (prev.program === selectedProgram ? prev : { ...prev, program: selectedProgram }));
  }, [selectedProgram]);

  return (
    <form onSubmit={onSubmit} className="glass rounded-3xl p-6 md:p-8">
      <p className="mb-4 rounded-xl border border-brand-electric/30 bg-brand-electric/10 p-3 text-sm text-brand-soft">
        L’inscription administrative se fait au campus. Utilisez ce formulaire pour demander des informations et fixer un rendez-vous.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Nom complet" value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} error={errors.fullName?.[0]} />
        <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} error={errors.email?.[0]} />
        <Field label="Telephone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} error={errors.phone?.[0]} />
        <div>
          <label className="mb-2 block text-sm">Formation</label>
          <select
            value={form.program}
            onChange={(e) => setForm({ ...form, program: e.target.value })}
            className="w-full rounded-xl border border-white/20 bg-transparent px-4 py-3 outline-none focus:border-white/30"
          >
            {programs.map((program) => (
              <option key={program.id} value={program.title} className="bg-brand-night">
                {program.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-2 block text-sm">Niveau</label>
          <select
            value={form.level}
            onChange={(e) => setForm({ ...form, level: e.target.value as FormState["level"] })}
            className="w-full rounded-xl border border-white/20 bg-transparent px-4 py-3 outline-none focus:border-white/30"
          >
            <option value="Bachelor (Bac +3)" className="bg-brand-night">Bachelor (Bac +3)</option>
            <option value="Master / MBA (Bac +5)" className="bg-brand-night">Master / MBA (Bac +5)</option>
          </select>
        </div>
      </div>
      <div className="mt-4">
        <label className="mb-2 block text-sm">Message</label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="h-32 w-full rounded-xl border border-white/20 bg-transparent px-4 py-3 outline-none focus:border-white/30"
          placeholder="Décrivez votre projet académique"
        />
        {errors.message?.[0] && <p className="mt-1 text-xs text-red-400">{errors.message[0]}</p>}
      </div>
      <button
        type="submit"
        disabled={status === "loading" || !validation.success}
        className="btn-holo mt-5 rounded-full px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "loading" ? "Envoi en cours..." : "Envoyer ma demande"}
      </button>
      {status === "success" && <p className="mt-3 text-emerald-400">Demande envoyée avec succès.</p>}
      {status === "error" && <p className="mt-3 text-red-400">Erreur serveur. Réessayez.</p>}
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
        className="w-full rounded-xl border border-white/20 bg-transparent px-4 py-3 outline-none transition focus:border-white/30"
      />
      {error && <p className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
}
