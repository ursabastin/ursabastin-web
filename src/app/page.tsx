"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Gamepad2,
  GraduationCap,
} from "lucide-react";
import DossierShell from "@/components/DossierShell";
import CipherTitle from "@/components/CipherTitle";
import CommercialProofSection from "@/components/CommercialProofSection";
import ViewportLoopVideo from "@/components/ViewportLoopVideo";
import { SHIPPED_SYSTEMS, FUTURE_PROJECT } from "@/data/projects";
import { ACADEMIC_META } from "@/data/academics";

export default function HomePage() {
  const [expandedId, setExpandedId] = useState<string | null>("brain-os");

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <DossierShell>
      <div className="space-y-10 sm:space-y-12">
        {/* Core Disclosure & Positioning */}
        <section className="space-y-3.5 sm:space-y-4">
          <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase leading-snug">
            <Sparkles size={11} className="shrink-0" />
            <span>HUMAN PRODUCT DIRECTION • AI EXECUTION • OFFLINE STUDY</span>
          </div>

          <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
            Designing systems and directing AI across platforms to build them—while studying foundational engineering offline.
          </h1>

          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            Every project showcased here is built by defining product scope, architecture, and constraints, then orchestrating AI systems across platforms to generate the implementation.
          </p>

          <p className="text-xs text-noir-bone/90 leading-relaxed border-l-2 border-noir-ochre pl-3.5 py-1.5 bg-noir-surface/60">
            In parallel, I dedicate time to offline study of computer science and systems foundations without AI assistance. Both tracks run alongside each other.
          </p>
        </section>

        {/* The Three-Part Framework */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
          <div className="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              01 // PRODUCT DIRECTION
            </div>
            <div className="text-xs sm:text-sm font-bold text-noir-bone">
              Scope &amp; Architecture
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              Defining what to build, functional workflows, and system constraints.
            </p>
          </div>

          <div className="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              02 // AI ORCHESTRATION
            </div>
            <div className="text-xs sm:text-sm font-bold text-noir-bone">
              Multi-Platform Execution
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              Directing multiple AI models across platforms to implement the full codebase and assets.
            </p>
          </div>

          <div className="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              03 // OFFLINE STUDY
            </div>
            <div className="text-xs sm:text-sm font-bold text-noir-bone">
              First Principles
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              Studying low-level engineering, runtime internals, and system fundamentals offline.
            </p>
          </div>
        </section>

        {/* Current AI-Built Products Showcase */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] font-semibold text-noir-ash tracking-wider sm:tracking-widest uppercase">
              {"//"} CURRENT AI-BUILT PRODUCTS ({SHIPPED_SYSTEMS.length})
            </span>
            <Link
              href="/systems"
              className="inline-flex items-center space-x-1 text-[10px] sm:text-[11px] font-semibold text-noir-ochre hover:underline shrink-0"
            >
              <span>VIEW FULL DETAILS</span>
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="border border-noir-border divide-y divide-noir-border bg-noir-surface">
            {SHIPPED_SYSTEMS.map((sys) => {
              const isExpanded = expandedId === sys.id;
              const isCipher = sys.name.includes("*");
              return (
                <div key={sys.id} className="transition-colors">
                  <button
                    type="button"
                    onClick={() => toggleProject(sys.id)}
                    className="w-full text-left p-3.5 sm:p-5 hover:bg-noir-card/60 transition-colors flex items-start justify-between gap-3 sm:gap-4"
                  >
                    <div className="flex items-start space-x-2.5 sm:space-x-3.5 min-w-0 flex-1">
                      <span className="text-xs text-noir-ochre font-bold pt-0.5 shrink-0">
                        {sys.index}
                      </span>
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-col items-start sm:flex-row sm:flex-wrap sm:items-center gap-1.5 sm:gap-2.5">
                          <h2 className="font-display text-sm sm:text-lg font-bold text-noir-bone leading-snug">
                            {isCipher ? (
                              <CipherTitle pattern={sys.name} />
                            ) : (
                              sys.name
                            )}
                          </h2>
                          <span className="w-fit text-[9px] sm:text-[10px] px-2 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-semibold tracking-wider sm:tracking-widest whitespace-nowrap">
                            {sys.status}
                          </span>
                        </div>
                        <p className="text-xs text-noir-ash leading-snug">
                          {sys.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5 shrink-0 pt-0.5 text-noir-dim">
                      <span className="hidden sm:inline text-[10px] tracking-widest">
                        {isExpanded ? "HIDE" : "OPEN"}
                      </span>
                      {isExpanded ? (
                        <ChevronUp size={15} className="text-noir-bone" />
                      ) : (
                        <ChevronDown size={15} />
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-3.5 sm:px-5 pb-4 sm:pb-5 pt-3 bg-noir-bg/50 border-t border-noir-border space-y-3.5 sm:space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                        <div className="p-3 bg-noir-surface border border-noir-border space-y-1">
                          <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
                            HUMAN DIRECTION
                          </div>
                          <p className="text-xs text-noir-bone leading-relaxed">
                            {sys.humanDirection}
                          </p>
                        </div>

                        <div className="p-3 bg-noir-surface border border-noir-border space-y-1">
                          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                            AI IMPLEMENTATION
                          </div>
                          <p className="text-xs text-noir-bone leading-relaxed">
                            {sys.aiExecution}
                          </p>
                        </div>
                      </div>

                      {/* Responsive Metrics: 1-col horizontal bars on mobile, 3-col cards on desktop */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {sys.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="px-3 py-2 sm:p-2.5 bg-noir-surface border border-noir-border flex items-center justify-between sm:block gap-2"
                          >
                            <div className="text-[9px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
                              {m.label}
                            </div>
                            <div className="text-xs font-bold text-noir-bone sm:mt-0.5">
                              {m.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3 text-[11px]">
                        {sys.liveUrl && (
                          <a
                            href={sys.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 sm:py-1.5 bg-noir-bone text-noir-bg font-bold tracking-wider hover:bg-noir-ochre transition-colors"
                          >
                            <span>VISIT LIVE PRODUCT</span>
                            <ArrowUpRight size={12} />
                          </a>
                        )}
                        <Link
                          href={`/systems#${sys.id}`}
                          className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 sm:py-1.5 bg-noir-surface border border-noir-border text-noir-bone font-semibold hover:border-noir-bone transition-colors"
                        >
                          <span>FULL BREAKDOWN</span>
                          <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Academic Vault Entry Point */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
              {"//"} {ACADEMIC_META.tag}
            </span>
            <Link
              href="/academics"
              className="inline-flex items-center space-x-1 text-[10px] sm:text-[11px] font-semibold text-noir-ochre hover:underline shrink-0"
            >
              <span>OPEN PORTAL</span>
              <ArrowUpRight size={12} />
            </Link>
          </div>

          <div className="border-2 border-noir-bone bg-noir-surface p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
                <GraduationCap size={12} className="shrink-0" />
                <span>SYSTEMS LAB • NEP 2024 • BCA SCIENCE</span>
              </div>
              <span className="text-[9px] sm:text-[10px] px-2 py-0.5 bg-noir-bone text-noir-bg font-bold tracking-wider uppercase">
                SEMESTER 1 • ACTIVE
              </span>
            </div>

            <div className="space-y-1.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-noir-bone tracking-tight leading-snug">
                MES Abasaheb Garware College — Computer Hardware &amp; Discrete Logic
              </h2>
              <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
                Interactive circuit simulations, transistor physics, and binary conversion engines built from first principles.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-[10px] font-mono">
              <span className="px-2 py-1 bg-noir-bg border border-noir-border text-noir-ochre font-semibold">
                ELC-113: UNIT 1.1 &amp; 1.2 ACTIVE
              </span>
              <span className="px-2 py-1 bg-noir-bg border border-noir-border text-noir-bone font-semibold">
                9 INTERACTIVE LABS
              </span>
              <span className="px-2 py-1 bg-noir-bg border border-noir-border text-noir-ash">
                MOBILE-READY LAB
              </span>
            </div>

            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-3 text-[11px]">
              <Link
                href="/academics/unit-1-electronics"
                className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 sm:py-1.5 bg-noir-surface border border-noir-border text-noir-bone font-semibold hover:border-noir-bone transition-colors"
              >
                <span>UNIT 1 LAB</span>
                <ArrowUpRight size={12} />
              </Link>
              <Link
                href="/academics"
                className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 sm:py-1.5 bg-noir-bone text-noir-bg font-bold tracking-wider hover:bg-noir-ochre transition-colors"
              >
                <span>ENTER INTERACTIVE LAB</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </section>

        {/* Verified Past Execution & Proof of Deeds */}
        <CommercialProofSection />

        {/* Active Showcase: logs */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
              {"//"} ACTIVE SHOWCASE
            </span>
            <span className="inline-flex items-center space-x-1 text-[9px] sm:text-[10px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
              <Sparkles size={11} className="text-noir-ochre shrink-0" />
              <span>{FUTURE_PROJECT.status}</span>
            </span>
          </div>

          <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-3">
            <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <div className="space-y-1 min-w-0">
                <div className="text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                  {FUTURE_PROJECT.code}
                </div>
                <div className="flex flex-wrap items-baseline gap-2">
                  <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
                    {FUTURE_PROJECT.name}
                  </h2>
                  <span className="font-mono text-xs sm:text-sm text-noir-dim">
                    - active project
                  </span>
                </div>
                <p className="text-xs text-noir-ash leading-snug">
                  {FUTURE_PROJECT.subtitle}
                </p>
              </div>

              <span className="w-fit shrink-0 inline-flex items-center space-x-1.5 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-noir-ochre text-[9px] sm:text-[10px] font-bold tracking-wider sm:tracking-widest uppercase">
                <span>{FUTURE_PROJECT.status}</span>
              </span>
            </div>
          </div>
        </section>

        {/* Daily Reality // Personal Game Rotation: Wuthering Waves + Loop Video */}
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
