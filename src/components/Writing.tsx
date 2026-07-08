import { ArrowUpRight } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { posts } from "@/data/profile";

export default function Writing() {
  return (
    <Section
      id="writing"
      eyebrow="Writing"
      title="Notes & articles"
      description="Placeholder posts — link these to real articles, LinkedIn posts, or a blog."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.08}>
            <a
              href={post.href}
              className="glow-border glass group flex h-full flex-col rounded-3xl p-7 transition-transform hover:-translate-y-1"
            >
              <span className="text-xs uppercase tracking-wider text-white/40">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold">
                {post.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
                {post.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-white/70 transition-colors group-hover:text-accent-cyan">
                Read more <ArrowUpRight size={14} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
