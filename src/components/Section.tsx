import { ReactNode } from "react";

export default function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl px-6 py-24 sm:px-10">
      <div className="mb-14 max-w-2xl">
        <span className="font-display text-sm font-medium uppercase tracking-[0.3em] text-accent-cyan">
          {eyebrow}
        </span>
        <h2 className="mt-4 font-display text-3xl font-semibold text-balance sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-white/60">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
