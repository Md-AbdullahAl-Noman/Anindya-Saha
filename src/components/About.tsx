import Section from "./Section";
import Reveal from "./Reveal";
import { profile, stats } from "@/data/profile";

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="A quick introduction"
      description="Placeholder subtext — swap for a one-line summary of your focus, e.g. product-minded builder and community leader."
    >
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="glass rounded-3xl p-8 sm:p-10">
          <p className="text-lg leading-relaxed text-white/75">
            Placeholder bio paragraph. Replace this with a few sentences about{" "}
            {profile.name} — background, what drives you, and what you are
            looking for next (roles, collaborations, or opportunities).
            Mention your fields of interest and the kind of impact you want
            to make.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-white/75">
            Add a second paragraph here about your journey — education,
            key turning points, or values that guide how you lead teams
            and build products.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/50">
            <span className="glass rounded-full px-4 py-1.5">
              {profile.location}
            </span>
            <span className="glass rounded-full px-4 py-1.5">
              {profile.email}
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={0.1 + i * 0.05}
              className="glow-border glass flex flex-col justify-center rounded-3xl p-6 text-center"
            >
              <span className="font-display text-3xl font-semibold text-accent-cyan">
                {stat.value}
              </span>
              <span className="mt-2 text-xs uppercase tracking-wider text-white/50">
                {stat.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
