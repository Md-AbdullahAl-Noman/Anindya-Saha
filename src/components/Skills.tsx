import Section from "./Section";
import Reveal from "./Reveal";
import { skillGroups } from "@/data/profile";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="Toolkit & strengths"
      description="Grouped skills — edit the categories and tags in the data file to match your real toolkit."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal
            key={group.category}
            delay={i * 0.08}
            className="glass rounded-3xl p-7"
          >
            <h3 className="font-display text-lg font-semibold text-accent-cyan">
              {group.category}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="glow-border glass rounded-full px-3.5 py-1.5 text-sm text-white/75"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
