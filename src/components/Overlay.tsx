"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
}

export default function Overlay({ scrollYProgress }: OverlayProps) {
  // Section 1: 0% scroll (0% to approximately 30%)
  // "Janet T"
  // "UI/UX Designer"
  const s1Opacity = useTransform(scrollYProgress, [0, 0.14, 0.24], [1, 0.9, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.24], [0, -60]);
  const s1Scale = useTransform(scrollYProgress, [0, 0.24], [1, 0.96]);

  // Section 2: around 30% to 60% scroll
  // "I design digital experiences."
  const s2Opacity = useTransform(scrollYProgress, [0.22, 0.32, 0.44, 0.54], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.22, 0.34, 0.54], [50, 0, -50]);
  const s2Scale = useTransform(scrollYProgress, [0.22, 0.34, 0.54], [0.94, 1, 1.03]);

  // Section 3: around 60% onward
  // "Bridging design and technology."
  const s3Opacity = useTransform(scrollYProgress, [0.52, 0.62, 0.74, 0.84], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollYProgress, [0.52, 0.64, 0.84], [50, 0, -50]);
  const s3Scale = useTransform(scrollYProgress, [0.52, 0.64, 0.84], [0.94, 1, 1.03]);

  // Section 4 / Outro teaser: 86% - 98% scroll
  const s4Opacity = useTransform(scrollYProgress, [0.86, 0.92, 0.99], [0, 1, 0.85]);
  const s4Y = useTransform(scrollYProgress, [0.86, 0.94], [30, 0]);

  // Scroll prompt at bottom of initial screen
  const promptOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
      {/* ============================================================== */}
      {/* SECTION 1 (0% to ~30%): Left-Aligned away from center visual   */}
      {/* Position: left 8–10vw, vertically centered / slightly below    */}
      {/* ============================================================== */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}
        className="absolute inset-y-0 left-0 w-full flex items-center justify-start pointer-events-none pl-6 sm:pl-10 md:pl-[8vw] lg:pl-[10vw] pr-6"
      >
        <div className="max-w-md sm:max-w-lg lg:max-w-xl text-left flex flex-col items-start pointer-events-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-5 rounded-full glass-panel border border-white/10 text-xs sm:text-sm font-medium tracking-wide text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-[#f43f5e] animate-ping" />
            <span className="h-2 w-2 rounded-full bg-[#f43f5e] -ml-3" />
            <span>Portfolio &bull; 2 Years Experience</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white drop-shadow-2xl text-left">
            Janet T
          </h1>

          <p className="mt-3 text-lg sm:text-xl md:text-2xl lg:text-3xl font-light tracking-wide text-zinc-200 text-left">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-200 to-rose-400 font-medium">
              UI/UX Designer
            </span>
          </p>

          <p className="mt-4 max-w-sm sm:max-w-md text-xs sm:text-sm md:text-base text-zinc-400 font-normal leading-relaxed text-left">
            Crafting intuitive, user-centered web applications, ERP dashboards, and scalable design systems.
          </p>
        </div>
      </motion.div>

      {/* ============================================================== */}
      {/* SECTION 2 (around 30% to 60%): Right-Aligned away from center  */}
      {/* Position: right 8–10vw, text-align right                      */}
      {/* ============================================================== */}
      <motion.div
        style={{ opacity: s2Opacity, y: s2Y, scale: s2Scale }}
        className="absolute inset-y-0 right-0 w-full flex items-center justify-end pointer-events-none pr-6 sm:pr-10 md:pr-[8vw] lg:pr-[10vw] pl-6"
      >
        <div className="max-w-md sm:max-w-lg lg:max-w-xl text-right flex flex-col items-end pointer-events-auto">
          <div className="inline-flex items-center gap-2 mb-4 text-xs uppercase tracking-widest text-[#fb7185] font-semibold">
            <Sparkles className="w-4 h-4 text-[#fb7185]" />
            <span>Design Philosophy</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-white leading-[1.15] drop-shadow-2xl text-right">
            &ldquo;I design digital <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-rose-200 to-white">
              experiences.
            </span>
            &rdquo;
          </h2>

          <p className="mt-4 max-w-sm sm:max-w-md text-xs sm:text-sm md:text-base text-zinc-300 font-light leading-relaxed text-right">
            Transforming complex workflows and data-heavy systems into clean, responsive, and delightful user journeys.
          </p>
        </div>
      </motion.div>

      {/* ============================================================== */}
      {/* SECTION 3 (around 60% onward): Left-Aligned away from center    */}
      {/* Position: left 8–10vw, text-align left                         */}
      {/* ============================================================== */}
      <motion.div
        style={{ opacity: s3Opacity, y: s3Y, scale: s3Scale }}
        className="absolute inset-y-0 left-0 w-full flex items-center justify-start pointer-events-none pl-6 sm:pl-10 md:pl-[8vw] lg:pl-[10vw] pr-6"
      >
        <div className="max-w-md sm:max-w-lg lg:max-w-xl text-left flex flex-col items-start pointer-events-auto">
          <div className="inline-flex items-center gap-2 mb-4 text-xs uppercase tracking-widest text-[#fb7185] font-semibold">
            <Sparkles className="w-4 h-4 text-[#fb7185]" />
            <span>Core Mission</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-white leading-[1.15] drop-shadow-2xl text-left">
            Bridging design <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-white to-zinc-300">
              and technology.
            </span>
          </h2>

          <p className="mt-4 max-w-sm sm:max-w-md text-xs sm:text-sm md:text-base text-zinc-300 font-light leading-relaxed text-left">
            Synthesizing in-depth UX research, wireframes, and interactive Figma prototypes with seamless developer handoff.
          </p>
        </div>
      </motion.div>

      {/* ============================================================== */}
      {/* SECTION 4: Scroll Transition Cue (bottom area, non-intrusive)  */}
      {/* ============================================================== */}
      <motion.div
        style={{ opacity: s4Opacity, y: s4Y }}
        className="absolute inset-x-0 bottom-16 sm:bottom-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      >
        <div className="glass-panel px-6 py-3.5 rounded-2xl border border-white/10 shadow-2xl flex flex-col items-center gap-2 pointer-events-auto">
          <span className="text-[11px] font-mono uppercase tracking-widest text-[#fb7185]">
            Featured Work Ahead
          </span>
          <p className="text-xl sm:text-2xl font-semibold text-white">
            Explore Selected Projects
          </p>
          <ChevronDown className="w-4 h-4 text-zinc-400 animate-bounce mt-0.5" />
        </div>
      </motion.div>

      {/* Persistent Initial Scroll Indicator (docked at bottom-left) */}
      <motion.div
        style={{ opacity: promptOpacity }}
        className="absolute bottom-8 left-6 sm:left-10 md:left-[8vw] lg:left-[10vw] flex items-center gap-3 text-zinc-400 pointer-events-none"
      >
        <div className="w-4 h-7 rounded-full border-2 border-zinc-600 flex justify-center pt-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-1 h-1 rounded-full bg-[#f43f5e]"
          />
        </div>
        <span className="text-[11px] tracking-widest uppercase font-mono text-zinc-400">
          Scroll to Scrub
        </span>
      </motion.div>
    </div>
  );
}
