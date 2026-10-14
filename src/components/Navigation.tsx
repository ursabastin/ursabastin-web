"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "01. Conglomerate", href: "#conglomerate" },
    { label: "02. The Codex", href: "#codex" },
    { label: "03. Arsenal", href: "#arsenal" },
    { label: "04. Transmission", href: "#transmission" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-obsidian/75 border-b border-white/[0.07] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Monolith */}
        <Link 
          href="/" 
          className="group flex items-center space-x-3 text-white focus:outline-none"
        >
          <div className="w-8 h-8 rounded border border-white/20 bg-white/[0.03] flex items-center justify-center font-serif text-sm font-semibold tracking-widest text-white group-hover:border-emerald-500/50 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.3)] transition-all duration-300">
            Ω
          </div>
          <div className="flex flex-col">
            <span className="font-serif tracking-[0.25em] text-sm uppercase text-white font-bold group-hover:text-glow transition-all">
              URSABASTIN
            </span>
            <span className="text-[10px] tracking-widest text-zinc-400 font-mono">
              DOMAIN // URSABASTIN.ME
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center space-x-8 text-xs font-mono tracking-wider text-zinc-400">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-white transition-colors duration-200 relative py-1 hover:border-b border-indigo-400/60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* System Status Indicator */}
        <div className="hidden lg:flex items-center space-x-4 pl-6 border-l border-white/[0.08]">
          <div className="flex items-center space-x-2 text-xs font-mono px-3 py-1.5 rounded-full bg-emerald-500/[0.07] border border-emerald-500/20 text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="tracking-widest text-[11px] font-medium">SYS: OPERATIONAL</span>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-400 hover:text-white focus:outline-none border border-white/10 rounded bg-white/[0.02]"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/[0.08] bg-obsidian-900/95 backdrop-blur-xl px-6 py-5 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-mono px-3 py-1.5 rounded bg-emerald-500/[0.08] border border-emerald-500/20 text-emerald-400 w-fit">
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            <span>SYS: OPERATIONAL // SOVEREIGN</span>
          </div>
          <nav className="flex flex-col space-y-3 font-mono text-xs tracking-wider text-zinc-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded hover:bg-white/[0.04] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
