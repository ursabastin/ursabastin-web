"use client";

import { useState } from "react";
import { Mail, Key, Send, Check, Copy, ArrowUp, ShieldCheck } from "lucide-react";

export default function Transmission() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPGP, setCopiedPGP] = useState(false);

  const email = "contact@ursabastin.me";
  const pgpKey = "9F4C 73B2 E18A 66D0 5B21  A91E 84C3 2D07 F04A 5519";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPGP = () => {
    navigator.clipboard.writeText(pgpKey);
    setCopiedPGP(true);
    setTimeout(() => setCopiedPGP(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="transmission" className="relative pt-24 pb-16 px-6 max-w-7xl mx-auto z-10 scroll-mt-20 border-t border-white/[0.08]">
      {/* Top Transmission Callout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        {/* Left Column: Mission & Monolith Identity */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center space-x-2 text-xs font-mono tracking-[0.25em] text-emerald-400 uppercase">
            <Send size={14} />
            <span>{"04 // SECURE TRANSMISSION"}</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-wider text-white uppercase text-glow">
            Direct Ingress
          </h2>

          <p className="text-sm sm:text-base text-zinc-300 font-sans font-light leading-relaxed max-w-lg">
            Open to sovereign advisory, architectural consulting for AI agent swarms, and high-stakes computational ventures under the House of Sabastin.
          </p>

          {/* Verification Badge */}
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-zinc-400 bg-white/[0.02] border border-white/[0.08] px-3.5 py-1.5 rounded">
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>DOMAIN VERIFIED: URSABASTIN.ME (TLS 1.3)</span>
          </div>
        </div>

        {/* Right Column: Direct Contact & PGP Box */}
        <div className="lg:col-span-6 space-y-4">
          {/* Email Relay Card */}
          <div className="glass-monolith p-5 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                <Mail size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">SECURE RELAY</span>
                <span className="text-sm font-mono text-white font-medium">{email}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <a
                href={`mailto:${email}`}
                className="px-3 py-1.5 rounded bg-white/[0.05] border border-white/10 hover:border-white/30 text-xs font-mono text-zinc-200 hover:text-white transition-all"
              >
                DISPATCH
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 rounded bg-white/[0.03] border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all"
                title="Copy Email Address"
              >
                {copiedEmail ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              </button>
            </div>
          </div>

          {/* PGP Fingerprint Card */}
          <div className="glass-monolith p-5 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Key size={18} />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">PGP FINGERPRINT</span>
                <span className="text-xs font-mono text-zinc-300 tracking-wider break-all">{pgpKey}</span>
              </div>
            </div>

            <button
              onClick={handleCopyPGP}
              className="p-1.5 rounded bg-white/[0.03] border border-white/10 hover:border-white/30 text-zinc-400 hover:text-white transition-all self-end sm:self-center"
              title="Copy PGP Fingerprint"
            >
              {copiedPGP ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            </button>
          </div>

          {/* Social Links Matrix */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <a
              href="https://github.com/ursabastin"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-monolith p-3 rounded flex items-center space-x-2 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-all"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span>GITHUB</span>
            </a>
            <a
              href="https://x.com/ursabastin"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-monolith p-3 rounded flex items-center space-x-2 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-all"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>{"X // TWITTER"}</span>
            </a>
            <a
              href="https://matrix.org"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-monolith p-3 rounded flex items-center space-x-2 text-xs font-mono text-zinc-300 hover:text-white hover:border-white/30 transition-all col-span-2 sm:col-span-1"
            >
              <span className="font-bold text-[10px] text-emerald-400">[m]</span>
              <span>MATRIX</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Monolith Sub-footer */}
      <div className="pt-10 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-4">
        <div className="flex items-center space-x-3">
          <span className="font-serif tracking-widest text-white text-sm">URSABASTIN</span>
          <span>{"//"}</span>
          <span>{"ALL SYSTEMS COHERENT © 2026"}</span>
        </div>

        <div className="flex items-center space-x-6">
          <span className="text-[11px] text-zinc-400">{"LATENCY: ZERO // STATIC MONOLITH"}</span>
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 hover:text-white transition-colors group"
          >
            <span>APEX</span>
            <ArrowUp size={12} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
