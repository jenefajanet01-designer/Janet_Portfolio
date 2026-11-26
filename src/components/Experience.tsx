"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2, CheckCircle2 } from "lucide-react";

const experiencePoints = [
  "Designed responsive web and mobile interfaces for Education ERP modules, including Hostel, Task Management, Attendance Management, Exams, Gate Pass, Student Portal, and Admissions.",
  "Created user flows, wireframes, high-fidelity UI designs, interactive prototypes, and responsive layouts using Figma.",
  "Designed intuitive dashboards, forms, reports, and workflow screens to improve usability, accessibility, and navigation.",
  "Collaborated with product managers, business analysts, and developers to translate business requirements into user-centred design solutions and ensure seamless design handoff.",
  "Conducted UI reviews, usability testing, and design validation to identify improvements before development.",
  "Built and maintained reusable design system components to ensure consistency and scalability across web and mobile applications.",
  "Prepared design specifications, SVG assets, and developer documentation to support efficient implementation.",
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-[10px] px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-[10px]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-xs font-mono text-rose-400 mb-4">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Work History</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
          Professional Experience
        </h2>
        <p className="mt-3 text-base sm:text-lg text-zinc-400 max-w-xl">
          Track record of delivering production-grade enterprise interfaces and design systems.
        </p>
      </div>

      {/* Experience Timeline Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl glass-card p-6 sm:p-10 border border-white/10"
      >
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between pb-[10px] border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider mb-1">
              <Building2 className="w-4 h-4" />
              <span>Software & ERP Solutions</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              JD Software Pvt. Ltd.
            </h3>
            <div className="text-base text-zinc-300 font-medium mt-1">
              UI/UX Designer
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/5 text-xs font-mono text-zinc-300 self-start md:self-auto">
            <Calendar className="w-3.5 h-3.5 text-rose-400" />
            <span>2025 – Present</span>
          </div>
        </div>

        {/* Deliverables List */}
        <div className="mt-[10px]">
          <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-[10px]">
            Key Responsibilities & Contributions
          </h4>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {experiencePoints.map((point, index) => (
              <li
                key={index}
                className="flex items-start gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-zinc-300 leading-relaxed font-normal">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
