"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cpu, Lock } from "lucide-react";
import WhyDigitalOverview from "@/components/academics/WhyDigitalOverview";
import NoiseImmunityLab from "@/components/academics/NoiseImmunityLab";
import NmosSwitchLab from "@/components/academics/NmosSwitchLab";
import FourSystemsGlance from "@/components/academics/FourSystemsGlance";
import OdometerBitClusterLab from "@/components/academics/OdometerBitClusterLab";
import PositionalWeightLab from "@/components/academics/PositionalWeightLab";
import DecimalConversionLab from "@/components/academics/DecimalConversionLab";
import ConversionCompassLab from "@/components/academics/ConversionCompassLab";
import MobileQrModal from "@/components/academics/MobileQrModal";

const UPCOMING_TOPICS = [
  {
    code: "UPCOMING TOPIC // 1.2",
    title: "Digital Codes (BCD, Gray, ASCII & Parity)",
  },
  {
    code: "UPCOMING TOPIC // 1.3",
    title: "Binary Arithmetic & Complements",
  },
];

const SECTION_LINKS = [
  { href: "#mod-1", code: "MODULE 01", label: "Why 0s and 1s + 4 Systems" },
  { href: "#mod-2", code: "MODULE 02", label: "Odometer & Bit Grouping" },
  { href: "#mod-3", code: "MODULE 03", label: "Engine 1: Any Base → Decimal" },
  { href: "#mod-4", code: "MODULE 04", label: "Engine 2: Division Ladder" },
  { href: "#mod-5", code: "MODULE 05", label: "2-Question Compass (12 Paths)" },
];

export default function Unit1ElectronicsLab() {
  return (
    <div className="space-y-10">
      {/* Unit 1.1 Header */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/academics#elc-113-th"
            className="min-h-[44px] inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-bold text-noir-ash hover:text-noir-bone transition-colors"
          >
            <ArrowLeft size={12} />
            <span>Return to Academics</span>
          </Link>

          <MobileQrModal />
        </div>

        <div className="px-3 py-1.5 bg-noir-surface border border-noir-border text-[10px] font-mono text-noir-ash tracking-wider uppercase">
          Academics / FY / Sem 1 / Digital Electronics / Unit 1.1
        </div>

        <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
          <Cpu size={12} className="shrink-0" />
          <span>ELC-113-TH • UNIT 1.1 DIGITAL SYSTEMS VAULT • CASUAL MENTOR EDITION</span>
        </div>

        <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
          Unit 1.1: Number Systems &amp; Inter-conversions
        </h1>

        <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
          Plain-English visual walkthrough built for MES Garware College exams: electrical switches and the 4 counting bases, a live 0–31 odometer with 3-bit and 4-bit grouping diagrams, positional weight ladders, successive division, and the 2-question compass for all 12 exam conversions.
        </p>

        {/* 5-Module Jump Navigation */}
        <nav
          aria-label="Unit 1.1 Learning Modules"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1"
        >
          {SECTION_LINKS.map((sec) => (
            <a
              key={sec.href}
              href={sec.href}
              className="min-h-[44px] flex items-center p-2.5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-colors text-[10px] sm:text-[11px] font-mono"
            >
              <span className="text-noir-ochre font-bold mr-1.5 shrink-0">
                {sec.code} {"//"}
              </span>
              <span className="text-noir-bone font-semibold">{sec.label}</span>
            </a>
          ))}
        </nav>
      </section>

      {/* MODULE 1: The Basics — Why We Even Care About 0s and 1s */}
      <section id="mod-1" className="space-y-4 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} MODULE 01 — THE BASICS: WHY WE EVEN CARE ABOUT 0s AND 1s
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            SWITCH REALITY • 4 SYSTEMS • NOISE LAB
          </span>
        </div>

        <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
          &ldquo;Why can&apos;t computers just use normal numbers like 1, 2, 3? Because a computer isn&apos;t a human brain—it&apos;s a box of tiny electrical switches.&rdquo;
        </div>

        <NmosSwitchLab />
        <FourSystemsGlance />
        <NoiseImmunityLab />
        <WhyDigitalOverview />
      </section>

      {/* MODULE 2: The Odometer & Bit-Grouping Playground */}
      <section id="mod-2" className="space-y-4 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} MODULE 02 — THE ODOMETER &amp; BIT-GROUPING PLAYGROUND
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            0–31 ROLLOVERS • 3-BIT &amp; 4-BIT GROUPING
          </span>
        </div>

        <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
          &ldquo;Ever watched a car odometer roll over from 99 to 100? Number systems do the exact same thing, just faster.&rdquo;
        </div>

        <OdometerBitClusterLab />
      </section>

      {/* MODULE 3: Engine 1 — Converting ANY Base to Decimal (The Positional Ladder) */}
      <section id="mod-3" className="space-y-4 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} MODULE 03 — ENGINE 1: CONVERTING ANY BASE TO DECIMAL (THE POSITIONAL LADDER)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            ANCHOR DOT • GARWARE 3-LINE EXAM FORMAT
          </span>
        </div>

        <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
          &ldquo;How does a number get its value? Position. Just like 352 in decimal is 300 + 50 + 2, binary numbers work on a ladder of powers.&rdquo;
        </div>

        <PositionalWeightLab />
      </section>

      {/* MODULE 4: Engine 2 — Converting Decimal to Other Bases (The Division Ladder) */}
      <section id="mod-4" className="space-y-4 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} MODULE 04 — ENGINE 2: CONVERTING DECIMAL TO OTHER BASES (THE DIVISION LADDER)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            MSB ↑ BOTTOM-TO-TOP • FRACTION ↓ TOP-TO-BOTTOM
          </span>
        </div>

        <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
          &ldquo;Going from decimal to another base is just slicing the number with division. You keep dividing, collect the leftover crumbs (remainders), and read them from the bottom up.&rdquo;
        </div>

        <DecimalConversionLab />
      </section>

      {/* MODULE 5: The 2-Question Conversion Compass (All 12 Variations) */}
      <section id="mod-5" className="space-y-4 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} MODULE 05 — THE 2-QUESTION CONVERSION COMPASS (ALL 12 VARIATIONS)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            FLOWCHART • BINARY HIGHWAY • 12-PATH MATRIX
          </span>
        </div>

        <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
          &ldquo;In the exam hall, they can ask 12 different conversions. Don&apos;t memorize 12 separate formulas. You only need to ask yourself TWO questions.&rdquo;
        </div>

        <ConversionCompassLab />
      </section>

      {/* Compact Locked Footer Preview for Upcoming Unit 1 Lecture Topics */}
      <section className="space-y-2.5 pt-2">
        <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
          UPCOMING UNIT 1 LECTURE MODULES
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {UPCOMING_TOPICS.map((item) => (
            <div
              key={item.code}
              title="Covered next in lectures"
              className="relative group opacity-50 cursor-not-allowed"
            >
              <div className="pointer-events-none select-none p-3.5 bg-noir-surface border border-noir-border flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="text-[9px] font-mono font-bold text-noir-dim uppercase">
                    {item.code}
                  </div>
                  <div className="text-xs font-semibold text-noir-bone truncate mt-0.5">
                    {item.title}
                  </div>
                </div>
                <span className="inline-flex items-center space-x-1 px-2 py-0.5 backdrop-blur-sm bg-noir-bg/80 border border-noir-border text-[9px] font-mono font-bold text-noir-dim shrink-0">
                  <Lock size={10} />
                  <span>NEXT LECTURE</span>
                </span>
              </div>
              <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute -top-6 right-2 px-2 py-0.5 bg-noir-bone text-noir-bg text-[9px] font-mono whitespace-nowrap z-20">
                Covered next in lectures
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
