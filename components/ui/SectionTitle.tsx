import { ReactNode } from "react";

export default function SectionTitle({
  eyebrow,
  title,
  subtitle
}: {
  eyebrow: string;
  title: string;
  subtitle?: ReactNode;
}) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs uppercase tracking-[0.3em] text-holo">{eyebrow}</p>
      <h2 className="text-3xl font-semibold leading-tight md:text-5xl">{title}</h2>
      {subtitle ? <div className="mt-4 text-brand-soft">{subtitle}</div> : null}
    </div>
  );
}
