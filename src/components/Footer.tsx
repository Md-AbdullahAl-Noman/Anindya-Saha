import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-6xl px-6 pb-10 pt-6 sm:px-10">
      <div className="glass flex flex-col items-center justify-between gap-4 rounded-3xl px-6 py-6 text-sm text-white/50 sm:flex-row">
        <span>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </span>
        <a href="#top" className="transition-colors hover:text-white">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
