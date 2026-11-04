"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Lock,
  Gamepad2,
} from "lucide-react";
import DossierShell from "@/components/DossierShell";
import CipherTitle from "@/components/CipherTitle";
import CommercialProofSection from "@/components/CommercialProofSection";
import ViewportLoopVideo from "@/components/ViewportLoopVideo";
import { SHIPPED_SYSTEMS, FUTURE_PROJECT } from "@/data/projects";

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
            I know what I want to build. Right now I use AI across platforms to create it—while learning how it all works completely offline.
          </h1>

          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            I do not claim titles or pretend I wrote code I didn&apos;t write. Everything showcased here was built by directing AI models across multiple platforms to turn a product idea into reality.
          </p>

          <p className="text-xs text-noir-bone/90 leading-relaxed border-l-2 border-noir-ochre pl-3.5 py-1.5 bg-noir-surface/60">
            At the same time, I am committed to learning everything I currently do with AI through complete offline, no-AI study. It is going to take time—an ape in a modern world figuring out the machinery from the ground up—but both tracks run together.
          </p>
        </section>

        {/* The Three-Part Reality */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
          <div className="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              01 // THE VISION
            </div>
            <div className="text-xs sm:text-sm font-bold text-noir-bone">
              Knowing What to Build
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              Defining the product, what problem it solves, how it should behave, and rejecting what doesn&apos;t fit.
            </p>
          </div>

          <div className="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              02 // RIGHT NOW (WITH AI)
            </div>
            <div className="text-xs sm:text-sm font-bold text-noir-bone">
              Multi-Platform AI Creation
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              Combining multiple AI systems to generate 100% of the code, architecture, and product files today.
            </p>
          </div>

          <div className="p-3.5 sm:p-4 bg-noir-surface border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              03 // THE LONG GAME (NO AI)
            </div>
            <div className="text-xs sm:text-sm font-bold text-noir-bone">
              Offline Mastery
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              Slowly learning every mechanism underneath completely offline, without AI, until I can build it with my own hands.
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
                            WHAT I ASKED FOR
                          </div>
                          <p className="text-xs text-noir-bone leading-relaxed">
                            {sys.humanDirection}
                          </p>
                        </div>

                        <div className="p-3 bg-noir-surface border border-noir-border space-y-1">
                          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
                            WHAT AI CREATED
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

        {/* Verified Past Execution & Proof of Deeds */}
        <CommercialProofSection />

        {/* Future Horizon Flagship: Interactive Ciphered Title (L***S O* G***) */}
        <section className="space-y-3">
          <div className="flex flex-col items-start sm:flex-row sm:items-center justify-between gap-1.5">
            <span className="text-[10px] sm:text-[11px] font-semibold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
              {"//"} FUTURE FLAGSHIP PROJECT (UNANNOUNCED)
            </span>
            <span className="inline-flex items-center space-x-1 text-[9px] sm:text-[10px] text-noir-dim tracking-wider sm:tracking-widest uppercase">
              <Lock size={11} className="text-noir-ochre shrink-0" />
              <span>NAME &amp; LORE REDACTED</span>
            </span>
          </div>

          <div className="border-2 border-noir-bone bg-noir-surface p-4 sm:p-7 space-y-5 sm:space-y-6">
            <div className="flex flex-col items-start sm:flex-row sm:items-start justify-between gap-2.5 sm:gap-3 border-b border-noir-border pb-4">
              <div className="space-y-1.5 min-w-0">
                <div className="text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
                  {FUTURE_PROJECT.code}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <h2 className="text-lg sm:text-2xl">
                    <CipherTitle pattern={FUTURE_PROJECT.name} />
                  </h2>
                  <span className="hidden sm:inline-block text-[10px] px-2 py-0.5 bg-noir-bg border border-noir-border text-noir-dim tracking-widest">
                    LIVE CIPHER MASK
                  </span>
                </div>
                <p className="text-xs text-noir-ash leading-snug">
                  {FUTURE_PROJECT.subtitle}
                </p>
              </div>

              <span className="w-fit shrink-0 inline-flex items-center space-x-1.5 px-2.5 py-1 bg-noir-bone text-noir-bg text-[9px] sm:text-[10px] font-bold tracking-wider sm:tracking-widest uppercase">
                <Lock size={10} className="shrink-0" />
                <span>{FUTURE_PROJECT.status}</span>
              </span>
            </div>

            {/* Guiding North Star Quote */}
            <blockquote className="p-3 sm:p-3.5 bg-noir-bg border-l-2 border-noir-ochre text-xs sm:text-sm font-semibold text-noir-bone italic">
              &ldquo;{FUTURE_PROJECT.quote}&rdquo;
            </blockquote>

            <div className="space-y-2.5 text-xs text-noir-ash leading-relaxed">
              <p className="text-noir-bone/90">{FUTURE_PROJECT.overview}</p>
              <p>{FUTURE_PROJECT.humanAndAiTrack}</p>
            </div>

            {/* 3 Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
              {FUTURE_PROJECT.pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-3 sm:p-3.5 bg-noir-bg border border-noir-border space-y-1"
                >
                  <div className="text-xs font-bold text-noir-bone">
                    {pillar.title}
                  </div>
                  <p className="text-[11px] text-noir-ash leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Sealed Vault Status */}
            <div className="space-y-2">
              <div className="text-[9px] sm:text-[10px] font-bold text-noir-dim tracking-wider sm:tracking-widest uppercase">
                INTERNAL CODEX MODULES (PUBLIC ACCESS RESTRICTED)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FUTURE_PROJECT.redactedModules.map((mod) => (
                  <div
                    key={mod.code}
                    className="p-2.5 bg-noir-bg border border-noir-border flex items-center justify-between gap-2 text-[11px]"
                  >
                    <div className="min-w-0 flex-1 truncate">
                      <span className="text-noir-ochre font-bold mr-1.5">
                        {mod.code}
                      </span>
                      <span className="text-noir-bone">{mod.label}</span>
                    </div>
                    <span className="shrink-0 text-[8px] sm:text-[9px] px-1.5 py-0.5 bg-noir-ochre-muted border border-noir-border text-noir-ochre font-bold tracking-wider whitespace-nowrap">
                      {mod.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-1 flex items-center justify-end">
              <Link
                href={`/systems#${FUTURE_PROJECT.id}`}
                className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-3 py-2 sm:py-1.5 bg-noir-bone text-noir-bg text-[11px] font-bold tracking-wider hover:bg-noir-ochre transition-colors"
              >
                <span>READ FULL FUTURE PROJECT DOSSIER</span>
                <ArrowRight size={12} />
              </Link>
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
