"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, Palette, Wrench, Code2, Sparkles } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: string[];
  description: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: "UX Design",
    icon: Layers,
    description: "Structuring user-centric journeys from fundamental problem discovery to validation.",
    skills: [
      "User Research",
      "User Flows",
      "Information Architecture",
      "Wireframing",
      "Prototyping",
      "Usability Testing",
    ],
  },
  {
    title: "UI Design",
    icon: Palette,
    description: "Designing modern, high-contrast, accessible interfaces for complex data and web systems.",
    skills: [
      "Responsive Design",
      "Dashboard Design",
      "Web Applications",
      "Mobile UI",
      "Design Systems",
      "Visual Design",
    ],
  },
  {
    title: "Design Tools",
    icon: Wrench,
    description: "Industry-standard prototyping, vector illustration, and collaborative design tooling.",
    skills: [
      "Figma",
      "Adobe XD",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Sketch",
      "FigJam",
    ],
  },
  {
    title: "Technical",
    icon: Code2,
    description: "Front-end markup and styling foundation ensuring flawless developer handoff.",
    skills: ["HTML", "CSS"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-xs font-mono text-rose-400 mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Toolkit & Capabilities</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
          Core Skills & Expertise
        </h2>
        <p className="mt-3 text-base sm:text-lg text-zinc-400 max-w-xl">
          A balanced synthesis of user research rigor, interface aesthetics, and design system governance.
        </p>
      </div>

      {/* Grid of Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl glass-card p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-10 w-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-rose-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {cat.title}
                  </h3>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {cat.description}
                </p>
              </div>

              {/* Skill Badges */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.03] border border-white/10 text-zinc-300 hover:text-white hover:border-rose-400/40 hover:bg-rose-500/10 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
