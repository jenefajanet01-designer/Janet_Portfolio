"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, ArrowUpRight, Download, Mail, Phone } from "lucide-react";

function ContactDetails({ id, onClose }: { id: string; onClose: () => void }) {
  return (
    <motion.div
      id={id}
      role="region"
      aria-label="Contact details"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute right-0 top-full z-50 mt-3 w-full rounded-2xl border border-white/10 bg-[#0b090a]/95 p-5 shadow-2xl backdrop-blur-xl sm:w-72"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Contact Details</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact details"
          className="rounded-full p-1 text-zinc-400 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-col gap-4 text-sm text-zinc-300">
        <a href="tel:7708442924" className="flex items-center gap-3 hover:text-rose-300">
          <Phone className="h-4 w-4 text-rose-400" />
          <span>7708442924</span>
        </a>
        <a href="mailto:jenefajanet01@gmail.com" className="flex items-center gap-3 hover:text-rose-300">
          <Mail className="h-4 w-4 text-rose-400" />
          <span>jenefajanet01@gmail.com</span>
        </a>
      </div>
    </motion.div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Work", href: "#projects" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 px-4 sm:px-8 py-4 sm:py-6 flex justify-center pointer-events-none">
      <nav
        className={`w-full max-w-5xl rounded-full transition-all duration-300 px-5 sm:px-8 py-3.5 flex items-center justify-between pointer-events-auto ${
          scrolled
            ? "glass-panel shadow-2xl border border-white/10 bg-[#0b090a]/80"
            : "bg-transparent border border-transparent"
        }`}
      >
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-rose-500 to-rose-700 flex items-center justify-center text-white font-bold text-xs tracking-tight shadow-md group-hover:scale-105 transition-transform">
            JT
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight text-white group-hover:text-rose-200 transition-colors">
              Janet T
            </span>
            <span className="text-[10px] font-mono text-zinc-400 tracking-wider uppercase">
              UI/UX Designer
            </span>
          </div>
        </a>

        {/* Desktop Nav Links: Home, About, Work, Resume */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest font-mono font-bold text-zinc-300 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}

          {/* Resume Download Navigation Item */}
          <a
            href="/resume.pdf"
            download="Janet_T_Resume.pdf"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-mono font-bold text-zinc-300 hover:text-white hover:text-rose-300 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/5 hover:border-rose-500/30 transition-all duration-300 group"
            title="Download Resume (PDF)"
          >
            <span>Resume</span>
            <Download className="w-3.5 h-3.5 text-rose-400 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Action Button & Status Pill */}
        <div className="hidden sm:flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/5 text-[11px] font-mono text-zinc-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open to Work</span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setContactOpen(!contactOpen)}
              aria-expanded={contactOpen}
              aria-controls="desktop-contact-details"
              className="px-4 py-2 rounded-full text-xs font-semibold tracking-wide bg-white text-black hover:bg-rose-400 hover:text-white transition-all duration-300 flex items-center gap-1.5 shadow-lg"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            {contactOpen && (
              <ContactDetails id="desktop-contact-details" onClose={() => setContactOpen(false)} />
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-lg text-zinc-400 hover:text-white transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-20 left-4 right-4 p-6 rounded-2xl glass-panel border border-white/10 shadow-2xl pointer-events-auto flex flex-col gap-4 bg-[#0b090a]/95"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm uppercase tracking-widest font-mono font-bold text-zinc-200 hover:text-rose-400 py-2 border-b border-white/5"
            >
              {link.name}
            </a>
          ))}

          {/* Resume Download in Mobile Menu */}
          <a
            href="\My_Portfolio\my-resume\public\resume.pdf"
            download="Janet_T_Resume.pdf"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm uppercase tracking-widest font-mono font-bold text-zinc-200 hover:text-rose-400 py-2 border-b border-white/5 flex items-center justify-between"
          >
            <span>Resume</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <span>PDF</span>
              <Download className="w-3 h-3" />
            </span>
          </a>

          <div className="relative mt-2">
            <button
              type="button"
              onClick={() => setContactOpen(!contactOpen)}
              aria-expanded={contactOpen}
              aria-controls="mobile-contact-details"
              className="w-full text-center py-3 rounded-xl bg-rose-500 text-white font-medium text-xs tracking-wider uppercase flex items-center justify-center gap-2"
            >
              <span>Connect With Janet</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            {contactOpen && (
              <ContactDetails id="mobile-contact-details" onClose={() => setContactOpen(false)} />
            )}
          </div>
        </motion.div>
      )}
    </header>
  );
}
