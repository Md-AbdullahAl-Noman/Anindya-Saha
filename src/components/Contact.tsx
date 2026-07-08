import { Mail, ArrowUpRight } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's connect"
      description="Open to opportunities, collaborations, and conversations — reach out below."
    >
      <Reveal className="glow-border glass-strong flex flex-col items-center gap-8 rounded-3xl p-10 text-center sm:p-14">
        <p className="max-w-xl text-lg leading-relaxed text-white/70">
          Whether it&apos;s a role, a partnership, or just a conversation
          about ideas worth building — I&apos;d love to hear from you.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
        >
          <Mail size={16} />
          {profile.email}
        </a>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {profile.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              {social.label}
              <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
