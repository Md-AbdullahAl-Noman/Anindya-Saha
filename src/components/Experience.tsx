import Section from "./Section";
import Reveal from "./Reveal";
import { roles } from "@/data/profile";

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Roles & leadership"
      description="A timeline of organizations and ventures — replace dates and descriptions with real details."
    >
      <div className="relative border-l border-white/10 pl-8 sm:pl-10">
        {roles.map((role, i) => (
          <Reveal key={role.org} delay={i * 0.08} className="relative pb-12 last:pb-0">
            <span
              className={`absolute -left-[2.6rem] top-1 flex h-5 w-5 items-center justify-center rounded-full sm:-left-[3.15rem] ${
                role.current
                  ? "glass-strong shadow-[0_0_16px_var(--accent-cyan)]"
                  : "glass"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  role.current ? "bg-accent-cyan" : "bg-white/40"
                }`}
              />
            </span>

            <div className="glow-border glass rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold">
                  {role.title}{" "}
                  <span className="text-accent-cyan">@{role.org}</span>
                </h3>
                <span className="glass rounded-full px-3 py-1 text-xs text-white/60">
                  {role.period}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                {role.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
