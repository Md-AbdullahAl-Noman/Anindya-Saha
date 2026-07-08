"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/profile";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 sm:px-10">
        <a
          href="#top"
          className="glass flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-semibold text-accent-cyan"
        >
          {profile.initials}
        </a>

        <nav className="glass hidden items-center gap-1 rounded-full px-2 py-2 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.resumeUrl}
          className="glow-border glass hidden rounded-full px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-105 md:inline-flex"
          target="_blank"
          rel="noopener noreferrer"
        >
          Resume
        </a>

        <button
          onClick={() => setOpen(true)}
          className="glass flex h-10 w-10 items-center justify-center rounded-full md:hidden"
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl md:hidden"
          >
            <div className="flex justify-end px-6 pt-5">
              <button
                onClick={() => setOpen(false)}
                className="glass flex h-10 w-10 items-center justify-center rounded-full"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="mt-10 flex flex-col items-center gap-6">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl font-medium text-white/80 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={profile.resumeUrl}
                onClick={() => setOpen(false)}
                className="glass mt-4 rounded-full px-6 py-3 text-sm font-medium text-white"
              >
                Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
