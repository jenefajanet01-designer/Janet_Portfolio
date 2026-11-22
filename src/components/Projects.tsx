"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Home,
  Coffee,
  X,
  CheckCircle2,
  ArrowUpRight,
  ExternalLink,
  Sparkles,
} from "lucide-react";

// ============================================================================
// BEHANCE PROJECT LINKS CONFIGURATION
// Replace the placeholder URLs below with your actual Behance project links:
// ============================================================================
export const BEHANCE_LINKS = {
  project1: "https://www.behance.net/gallery/YOUR_BEHANCE_LINK_1", // School & College ERP
  project2: "https://www.behance.net/gallery/YOUR_BEHANCE_LINK_2", // NestSeek
  project3: "https://www.behance.net/gallery/YOUR_BEHANCE_LINK_3", // Coffee Shop Interactive Landing Page
};

interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  behanceUrl: string;
  details: {
    overview: string;
    keyFeatures: string[];
    role: string;
    tools: string[];
  };
  tags: string[];
  accentColor: string;
  icon: React.ElementType;
}

const projects: ProjectItem[] = [
  {
    id: "erp-system",
    number: "01",
    title: "School & College ERP",
    subtitle: "Enterprise Education Management Platform",
    category: "ERP & Dashboard Design",
    description:
      "Designed web and mobile applications for school and college ERP software, creating intuitive interfaces for education management workflows, dashboards, modules, and responsive user experiences.",
    behanceUrl: BEHANCE_LINKS.project1,
    details: {
      overview:
        "Comprehensive overhaul and end-to-end UX/UI architecture for education ERP modules used across desktop and mobile devices. Streamlined multi-step administrative workflows, reduced cognitive overload, and built a cohesive scalable design system.",
      keyFeatures: [
        "Hostel, Gate Pass & Task Management workflow interfaces",
        "Student & Faculty Attendance tracking dashboards",
        "Examination results entry, analytics & report cards",
        "Streamlined Student Portal & Admissions application funnel",
        "Comprehensive reusable Figma design system components",
      ],
      role: "Lead UI/UX Designer (Wireframing, Prototyping, Systems & Handoff)",
      tools: ["Figma", "Design Systems", "Dashboards", "User Research"],
    },
    tags: ["Figma", "Design Systems", "Dashboards", "Responsive Web & Mobile"],
    accentColor: "from-rose-500/20 via-pink-500/10 to-transparent",
    icon: LayoutDashboard,
  },
  {
    id: "nestseek-app",
    number: "02",
    title: "NestSeek",
    subtitle: "Rental Discovery Application Case Study",
    category: "Mobile UX Case Study",
    description:
      "Completed the entire UX case study and designed the NestSeek application, enabling users to discover rental homes based on their location and requirements.",
    behanceUrl: BEHANCE_LINKS.project2,
    details: {
      overview:
        "End-to-end UX case study examining tenant pain points in rental housing discovery. Structured user journeys, information architecture, wireframing, and high-fidelity prototypes centered around location filtering, price transparency, and seamless inquiry booking.",
      keyFeatures: [
        "Interactive location-based map search and radius filtering",
        "Property comparison matrices and verified landlord profiles",
        "Intuitive tenant onboarding questionnaire and preference matching",
        "Direct visit scheduling and status tracking workflows",
        "Tested with target renters to eliminate drop-off rates",
      ],
      role: "End-to-End UX Researcher & Product Designer",
      tools: ["UX Research", "User Flows", "Information Architecture", "Figma"],
    },
    tags: ["UX Research", "User Flows", "Figma Prototype", "Mobile UI"],
    accentColor: "from-amber-500/20 via-rose-500/10 to-transparent",
    icon: Home,
  },
  {
    id: "coffee-shop",
    number: "03",
    title: "Coffee Shop Interactive Page",
    subtitle: "Modern Brand Experience & Landing Page",
    category: "Visual & Interaction Design",
    description:
      "Designed a modern single-page interactive website for a coffee shop, focusing on visual design, responsive layouts, engaging interactions, and a smooth user experience.",
    behanceUrl: BEHANCE_LINKS.project3,
    details: {
      overview:
        "Artistic, visually immersive digital storefront crafted to elevate the artisan cafe brand. Designed with dynamic menu highlights, sensory visual typography, responsive grid hierarchy, and fluid micro-interactions.",
      keyFeatures: [
        "Visual storytelling reflecting artisanal roast craftsmanship",
        "Interactive beverage selector and flavor profile discovery",
        "Seamless mobile-first responsive layout with buttery touch targets",
        "Optimized micro-interactions for table reservations and ordering",
        "Polished typography and dark aesthetic visual harmony",
      ],
      role: "Visual Designer & UI Interaction Designer",
      tools: ["Visual Design", "Responsive Layout", "Figma", "HTML/CSS"],
    },
    tags: ["Visual Design", "Interactive Landing", "Responsive Layout", "Micro-interactions"],
    accentColor: "from-orange-500/20 via-rose-500/10 to-transparent",
    icon: Coffee,
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative py-28 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col items-start mb-16 sm:mb-20">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-white/10 text-xs font-mono text-rose-400 mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Curated Portfolio</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-6">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight">
              Selected Case Studies
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-400 max-w-xl">
              High-impact digital products, enterprise ERP ecosystems, and interactive UX designs by Janet T.
            </p>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            3 Projects &bull; 2024–Present
          </span>
        </div>
      </div>

      {/* Grid of 3 Glassmorphism Project Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => {
          const Icon = project.icon;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onClick={() => setSelectedProject(project)}
              className="group relative cursor-pointer rounded-2xl glass-card p-6 sm:p-8 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle dynamic background gradient glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.accentColor} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
              />

              {/* Top Meta */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 group-hover:text-rose-400 transition-colors">
                    {project.number}
                  </span>
                </div>

                {/* Project Title & Subtitle */}
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-rose-200 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-zinc-400 font-medium">
                  {project.subtitle}
                </p>

                {/* Project Brief */}
                <p className="mt-4 text-sm text-zinc-300 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Bottom Tags & Dual Action Buttons */}
              <div className="mt-8 pt-6 border-t border-white/5 flex flex-col gap-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/[0.04] border border-white/5 text-zinc-400 group-hover:border-rose-500/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Dual Buttons: [ View Project ]  [ View on Behance ↗ ] */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2">
                  {/* View Project modal trigger */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] text-xs font-semibold text-white border border-white/10 hover:border-white/20 transition-all duration-300 shadow-sm"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" />
                  </button>

                  {/* Behance Link */}
                  <a
                    href={project.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0057ff]/10 hover:bg-[#0057ff]/20 text-xs font-semibold text-blue-300 hover:text-blue-100 border border-[#0057ff]/30 hover:border-[#0057ff]/60 transition-all duration-300 shadow-sm group/behance"
                    title="Open Case Study on Behance"
                  >
                    <span>View on Behance</span>
                    <ExternalLink className="w-3.5 h-3.5 text-blue-400 group-hover/behance:translate-x-0.5 group-hover/behance:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Case Study Modal Dialog */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl rounded-2xl glass-card border border-white/10 p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-6 right-6 p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-mono text-rose-400 uppercase tracking-wider mb-2">
                <span>{selectedProject.number}</span>
                <span>&bull;</span>
                <span>{selectedProject.category}</span>
              </div>

              <h3 className="text-3xl font-extrabold text-white tracking-tight">
                {selectedProject.title}
              </h3>
              <p className="text-sm font-medium text-zinc-400 mt-1">
                {selectedProject.subtitle}
              </p>

              {/* Overview */}
              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-2">
                  Project Overview
                </h4>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {selectedProject.details.overview}
                </p>
              </div>

              {/* Key Highlights */}
              <div className="mt-6">
                <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3">
                  Key Scope & Deliverables
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.details.keyFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Role & Tools */}
              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-mono text-zinc-400 uppercase">Role</div>
                  <div className="text-sm font-medium text-white mt-1">
                    {selectedProject.details.role}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-400 uppercase">Skills & Tools</div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {selectedProject.details.tools.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-xs bg-white/[0.05] border border-white/5 text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Actions: Behance + Close */}
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/10">
                <a
                  href={selectedProject.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0057ff]/15 hover:bg-[#0057ff]/30 text-sm font-semibold text-blue-300 hover:text-blue-100 border border-[#0057ff]/40 transition-all duration-300 shadow-md group/modalbehance"
                >
                  <span>View on Behance</span>
                  <ExternalLink className="w-4 h-4 text-blue-400 group-hover/modalbehance:translate-x-0.5 group-hover/modalbehance:-translate-y-0.5 transition-transform" />
                </a>

                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.14] text-sm font-medium text-white transition-colors"
                >
                  Done Reading
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
