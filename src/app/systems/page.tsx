import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Sparkles, Lock, Gamepad2 } from "lucide-react";
import DossierShell from "@/components/DossierShell";
import CipherTitle from "@/components/CipherTitle";
import CommercialProofSection from "@/components/CommercialProofSection";
import ViewportLoopVideo from "@/components/ViewportLoopVideo";
import { SHIPPED_SYSTEMS, FUTURE_PROJECT } from "@/data/projects";

export const metadata: Metadata = {
  title: "01 // Products, Proof of Deeds & Future Horizon — URSABASTIN",
  description:
    "AI-built products, verified 30-day D2C commerce execution proof (₹21.9L GMV / ₹5L realized / ₹2L profit), and the unannounced future flagship IP (L***S O* G***) by Ursabastin.",
};

export default function SystemsPage() {
  return (
    <DossierShell>
      <div className="space-y-10 sm:space-y-12">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
              {"//"} 01 — PRODUCTS, EXECUTION PROOF &amp; FUTURE HORIZON
            </span>
            <Link
              href="/"
              className="inline-flex items-center space-x-1 text-[10px] sm:text-[11px] text-noir-ash hover:text-noir-bone transition-colors shrink-0"
            >
              <ArrowLeft size={12} />
              <span>BACK TO OVERVIEW</span>
            </Link>
          </div>

          <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
            Product Vision by Me. Built 100% by AI. Backed by Real Execution.
          </h1>
          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            Every current software project below was created by combining multiple AI platforms—telling them what the product needed to be, how it should work, and iterating until the finished system existed, alongside verified proof of my past 30-day viral commerce execution.
          </p>
        </div>

        {/* Current Products List */}
        <div className="space-y-6 sm:space-y-8">
          {SHIPPED_SYSTEMS.map((sys) => {
            const isCipher = sys.name.includes("*");
            return (
              <article
                key={sys.id}
                id={sys.id}
                className="border border-noir-border bg-noir-surface p-4 sm:p-7 space-y-5 sm:space-y-6 scroll-mt-16"
              >
                <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-4">
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <span className="text-xs text-noir-ochre font-bold shrink-0">
                      {sys.index}
                    </span>
                    <h2 className="font-display text-base sm:text-xl font-bold text-noir-bone leading-snug">
                      {isCipher ? <CipherTitle pattern={sys.name} /> : sys.name}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center space-x-1 text-[9px] sm:text-[10px] px-2 sm:px-2.5 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-semibold tracking-wider sm:tracking-widest whitespace-nowrap">
                      <Sparkles size={10} className="shrink-0" />
                      <span>{sys.status}</span>
                    </span>
                    {sys.liveUrl && (
                      <a
                        href={sys.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 px-2.5 py-0.5 bg-noir-bone text-noir-bg text-[9px] sm:text-[10px] font-bold tracking-wider hover:bg-noir-ochre transition-colors whitespace-nowrap"
                      >
                        <span>LIVE SITE</span>
                        <ArrowUpRight size={11} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="text-xs sm:text-sm font-semibold text-noir-ash leading-snug">
                  {sys.subtitle}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                  <div className="p-3.5 sm:p-4 bg-noir-bg border border-noir-border space-y-1.5">
                    <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
                      HUMAN DIRECTION (WHAT I ASKED FOR)
                    </div>
                    <p className="text-xs text-noir-bone leading-relaxed">
                      {sys.humanDirection}
                    </p>
                  </div>

                  <div className="p-3.5 sm:p-4 bg-noir-bg border border-noir-border space-y-1.5">
                    <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                      AI EXECUTION (100% AI-BUILT)
                    </div>
                    <p className="text-xs text-noir-bone leading-relaxed">
                      {sys.aiExecution}
                    </p>
                  </div>
                </div>

                {/* Responsive Metrics: 1-col horizontal bars on mobile, 3-col cards on desktop */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
                  {sys.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="px-3 py-2 sm:p-3 bg-noir-bg border border-noir-border flex items-center justify-between sm:block gap-2"
                    >
                      <div className="text-[9px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
                        {m.label}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-noir-bone sm:mt-0.5">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
                    WHAT THE PRODUCT DOES
                  </div>
                  <ul className="space-y-2 text-xs text-noir-ash leading-relaxed">
                    {sys.whatItDoes.map((point, idx) => (
                      <li key={idx} className="flex items-start space-x-2.5">
                        <span className="text-noir-ochre pt-0.5">▪</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>

        {/* Verified Past Commercial Execution */}
        <CommercialProofSection />

        {/* Future Horizon Detailed Section: Interactive Ciphered Title */}
        <article
          id={FUTURE_PROJECT.id}
          className="border-2 border-noir-bone bg-noir-surface p-4 sm:p-8 space-y-5 sm:space-y-6 scroll-mt-16"
        >
          <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-4">
            <div className="min-w-0">
              <div className="text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                {FUTURE_PROJECT.code}
              </div>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mt-1">
                <h2 className="text-lg sm:text-2xl">
                  <CipherTitle pattern={FUTURE_PROJECT.name} />
                </h2>
                <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 bg-noir-bg border border-noir-border text-noir-dim tracking-widest">
                  LIVE CIPHER MASK
                </span>
              </div>
            </div>

            <span className="w-fit shrink-0 inline-flex items-center space-x-1.5 px-2.5 py-1 bg-noir-bone text-noir-bg text-[9px] sm:text-[10px] font-bold tracking-wider sm:tracking-widest uppercase">
              <Lock size={10} className="shrink-0" />
              <span>{FUTURE_PROJECT.status}</span>
            </span>
          </div>

          <div className="text-xs sm:text-sm font-semibold text-noir-ash leading-snug">
            {FUTURE_PROJECT.subtitle}
          </div>

          <blockquote className="p-3.5 sm:p-4 bg-noir-bg border-l-2 border-noir-ochre text-xs sm:text-sm font-semibold text-noir-bone italic">
            &ldquo;{FUTURE_PROJECT.quote}&rdquo;
          </blockquote>

          <div className="space-y-3 text-xs sm:text-sm text-noir-ash leading-relaxed">
            <p className="text-noir-bone">{FUTURE_PROJECT.overview}</p>
            <p>{FUTURE_PROJECT.humanAndAiTrack}</p>
          </div>

          {/* Metrics: 1-col horizontal rows on mobile, 3-col cards on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-2.5">
            {FUTURE_PROJECT.metrics.map((m) => (
              <div
                key={m.label}
                className="px-3 py-2 sm:p-3 bg-noir-bg border border-noir-border flex items-center justify-between sm:block gap-2"
              >
                <div className="text-[9px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
                  {m.label}
                </div>
                <div className="text-xs sm:text-sm font-bold text-noir-bone sm:mt-0.5">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Core Pillars */}
          <div className="space-y-2.5">
            <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
              FOUNDATIONAL DESIGN PILLARS
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {FUTURE_PROJECT.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-3.5 sm:p-4 bg-noir-bg border border-noir-border space-y-1.5"
                >
                  <div className="text-xs font-bold text-noir-bone">
                    {pillar.title}
                  </div>
                  <p className="text-xs text-noir-ash leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Anti-Generic Manifesto */}
          <div className="space-y-2">
            <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
              THE ANTI-GENERIC MANIFESTO
            </div>
            <ul className="space-y-2 text-xs text-noir-ash leading-relaxed">
              {FUTURE_PROJECT.antiGenericRules.map((rule, idx) => (
                <li key={idx} className="flex items-start space-x-2.5">
                  <span className="text-noir-ochre pt-0.5">▪</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sealed Vault Modules */}
          <div className="space-y-2">
            <div className="text-[9px] sm:text-[10px] font-bold text-noir-dim tracking-wider sm:tracking-widest uppercase">
              SEALED MASTER CODEX (STORY &amp; ANOMALIES UNREVEALED)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
              {FUTURE_PROJECT.redactedModules.map((mod) => (
                <div
                  key={mod.code}
                  className="p-2.5 sm:p-3 bg-noir-bg border border-noir-border flex items-center justify-between gap-2 text-xs"
                >
                  <div className="min-w-0 flex-1 truncate">
                    <span className="text-noir-ochre font-bold mr-1.5">
                      {mod.code}
                    </span>
                    <span className="text-noir-bone">{mod.label}</span>
                  </div>
                  <span className="shrink-0 text-[8px] sm:text-[9px] px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold tracking-wider whitespace-nowrap">
                    {mod.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Daily Reality // Wuthering Waves + Loop Video */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
              {"//"} DAILY REALITY • WHAT I PLAY
            </span>
            <span className="inline-flex items-center space-x-1 text-[9px] sm:text-[10px] text-noir-dim tracking-wider sm:tracking-widest uppercase shrink-0">
              <Gamepad2 size={12} className="text-noir-ochre shrink-0" />
              <span>PERSONAL ROTATION</span>
            </span>
          </div>

          <div className="p-4 sm:p-5 bg-noir-surface border border-noir-border space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2">
                <h2 className="font-display text-base sm:text-lg font-bold text-noir-bone">
                  Wuthering Waves
                </h2>
                <span className="text-[10px] text-noir-dim tracking-wider uppercase">
                  Kuro Games • Solaris-3
                </span>
              </div>
              <span className="text-[9px] px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold tracking-wider sm:tracking-widest uppercase">
                DAILY REALITY
              </span>
            </div>

            <p className="text-xs text-noir-ash leading-relaxed">
              Outside of directing AI builds and studying offline,{" "}
              <strong className="text-noir-bone">Wuthering Waves</strong> is
              part of my daily reality. Set on the post-apocalyptic world of{" "}
              <span className="text-noir-bone">Solaris-3</span> after{" "}
              <em>The Lament</em>, it centers around fast, precision-heavy
              action combat—frame-tight parries, extreme dodge-counters,
              absorbing Tacet Discord <span className="text-noir-bone">Echoes</span>,
              and Intro/Outro Concerto swaps. Playing it every day keeps me
              connected to the exact kind of responsive combat feel and ruined-world
              atmosphere I care about.
            </p>

            {/* Right after Wuthering Waves: Framed auto-loop video ("Enjoy this.") */}
            <ViewportLoopVideo />
          </div>
        </section>
      </div>
    </DossierShell>
  );
}
