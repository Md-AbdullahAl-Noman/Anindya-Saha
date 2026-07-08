import { ArrowUpRight, Code2 } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { projects } from "@/data/profile";

export default function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected work"
      description="Placeholder projects — swap in real case studies, ventures, or initiatives with links."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal
            key={project.title}
            delay={i * 0.08}
            className="glow-border glass group flex h-full flex-col rounded-3xl p-7"
          >
            <h3 className="font-display text-xl font-semibold">
              {project.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
              {project.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/50"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-6 flex items-center gap-4 text-sm font-medium text-white/70">
              <a
                href={project.link}
                className="inline-flex items-center gap-1 transition-colors group-hover:text-accent-cyan"
              >
                Live <ArrowUpRight size={14} />
              </a>
              <a
                href={project.repo}
                className="inline-flex items-center gap-1 transition-colors group-hover:text-accent-cyan"
              >
                <Code2 size={14} /> Code
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
