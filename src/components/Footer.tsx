"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#080607] py-[5px] px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Branding & Role */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <div className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
            <span>Janet T</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              UI/UX Designer
            </span>
          </div>
          <p className="mt-2 text-xs sm:text-sm text-zinc-500 max-w-sm">
            Bridging design and technology with thoughtful, user-centered experiences.
          </p>
        </div>

        {/* Center: Quick navigation links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono uppercase tracking-widest text-zinc-400">
          <a href="#projects" className="hover:text-white transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-white transition-colors">
            Experience
          </a>
          <a href="#skills" className="hover:text-white transition-colors">
            Skills
          </a>
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
        </div>

        {/* Right: Back to top */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/10 text-xs font-mono text-zinc-300 hover:text-white hover:border-rose-400 transition-all duration-300 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-600 font-mono gap-4 text-center sm:text-left">
        <div>&copy; {new Date().getFullYear()} Janet T &bull; All Rights Reserved.</div>
        <div className="flex items-center gap-1 text-zinc-500">
          <span>Crafted with Next.js, Canvas & Framer Motion</span>
        </div>
      </div>
    </footer>
  );
}
