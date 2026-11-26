"use client";

import { motion } from "framer-motion";
import { User, Check } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative py-[16px] px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl glass-card p-6 sm:p-8 md:p-10 border border-white/10 relative overflow-hidden"
      >
        {/* Ambient Glow */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[16px] items-center">
          {/* Left Column: Profile Headline */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-xs font-mono text-rose-400 mb-[10px]">
              <User className="w-3.5 h-3.5" />
              <span>Professional Profile</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Designing with purpose &bull; Delivering with precision.
            </h2>

            <div className="mt-[16px] flex flex-wrap gap-4 text-xs font-mono text-zinc-400">
              <div className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/5">
                Role: <span className="text-white font-medium">UI/UX Designer</span>
              </div>
              <div className="px-3 py-2 rounded-lg bg-white/[0.04] border border-white/5">
                Experience: <span className="text-white font-medium">2 Years</span>
              </div>
            </div>
          </div>

          {/* Right Column: Exact Profile Statement & Value Pillars */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              <p className="text-xl sm:text-2xl text-white font-medium mb-[10px]">
                &ldquo;UI/UX Designer with 2 years of experience designing responsive web applications, ERP systems, and dashboards.&rdquo;
              </p>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Skilled in UX research, wireframing, prototyping, design systems, UI testing, and developer handoff using Figma. Passionate about creating intuitive, user-centered experiences that balance user satisfaction with business goals.
              </p>
            </div>

            <div className="mt-[16px] pt-[10px] border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm text-zinc-300">
                  Figma Design System Specialist
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm text-zinc-300">
                  Seamless Developer Handoff
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm text-zinc-300">
                  Usability Testing & UI Validation
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                  <Check className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm text-zinc-300">
                  Enterprise ERP & Web Apps
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
