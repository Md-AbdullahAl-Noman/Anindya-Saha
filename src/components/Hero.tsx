"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { profile, roles } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-6 pt-24 text-center sm:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-white/70"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan shadow-[0_0_12px_var(--accent-cyan)]" />
        {profile.tagline}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-8 font-display text-5xl font-semibold tracking-tight text-balance sm:text-7xl"
      >
        <span className="gradient-text">{profile.name}</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-6 max-w-2xl font-display text-xl text-white/80 sm:text-2xl"
      >
        {profile.headline}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="mt-4 max-w-xl text-base leading-relaxed text-white/55"
      >
        {profile.subheadline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.4 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        {roles.slice(0, 4).map((role) => (
          <span
            key={role.org}
            className="glass rounded-full px-4 py-1.5 text-xs font-medium text-white/70"
          >
            {role.title} @{role.org}
          </span>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#projects"
          className="glow-border glass-strong inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-105"
        >
          View Projects
          <ArrowUpRight size={16} />
        </a>
        <a
          href="#contact"
          className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white/80 transition-colors hover:text-white"
        >
          <Mail size={16} />
          Contact Me
        </a>
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { duration: 1.8, repeat: Infinity } }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-white/40"
        aria-label="Scroll to About section"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} />
      </motion.a>
    </section>
  );
}
