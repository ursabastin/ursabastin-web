"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cpu, Lock } from "lucide-react";
import WhyDigitalOverview from "@/components/academics/WhyDigitalOverview";
import NoiseImmunityLab from "@/components/academics/NoiseImmunityLab";
import NmosSwitchLab from "@/components/academics/NmosSwitchLab";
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
  { href: "#sec-1", code: "01", label: "Physical Origin" },
  { href: "#sec-2", code: "02", label: "4 Systems & Odometer" },
  { href: "#sec-3", code: "03", label: "Rule 1A: Positional Weights" },
  { href: "#sec-4", code: "04", label: "Rule 1B: Division & Multiply" },
  { href: "#sec-5", code: "05", label: "12-Path Conversion Compass" },
];

export default function Unit1ElectronicsLab() {
  return (
    <div className="space-y-10">
      {/* Unit 1.1 Header */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/academics#elc-113-th"
            className="inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-bold text-noir-ash hover:text-noir-bone transition-colors"
          >
            <ArrowLeft size={12} />
            <span>BACK TO ELC-113-TH UNITS</span>
          </Link>

          <MobileQrModal />
        </div>

        <div className="px-3 py-1.5 bg-noir-surface border border-noir-border text-[10px] font-mono text-noir-ash tracking-wider uppercase">
          ACADEMICS / FY / SEM 1 / DIGITAL ELECTRONICS / UNIT 1.1
        </div>

        <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
          <Cpu size={12} className="shrink-0" />
          <span>ELC-113-TH • UNIT 1.1 • 100% COMPLETE • FY SEM 1</span>
        </div>

        <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
          Unit 1.1: Number Systems &amp; Inter-conversions
        </h1>

        <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
          Complete single-page interactive study vault covering why digital hardware uses binary, the four positional number systems with a live 0–31 odometer, Rule 1A (Positional Weights), Rule 1B (Successive Division &amp; Fractional Multiplication), and the 12-Variation Conversion Compass.
        </p>

        {/* 5-Section Jump Navigation */}
        <nav
          aria-label="Unit 1.1 Study Sections"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-1"
        >
          {SECTION_LINKS.map((sec) => (
            <a
              key={sec.href}
              href={sec.href}
              className="p-2.5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-colors text-[10px] sm:text-[11px] font-mono"
            >
              <span className="text-noir-ochre font-bold mr-1.5">
                {sec.code} {"//"}
              </span>
              <span className="text-noir-bone font-semibold">{sec.label}</span>
            </a>
          ))}
        </nav>
      </section>

      {/* SECTION 1: The Physical Origin of Digital Hardware */}
      <section id="sec-1" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} SECTION 01 — THE PHYSICAL ORIGIN OF DIGITAL HARDWARE
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            WIDGETS 1 &amp; 2
          </span>
        </div>

        <WhyDigitalOverview />
        <NoiseImmunityLab />
        <NmosSwitchLab />
      </section>

      {/* SECTION 2: The 4 Number Systems & Odometer (0-31) */}
      <section id="sec-2" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} SECTION 02 — THE 4 NUMBER SYSTEMS (r ∈ &#123;2, 8, 10, 16&#125;)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            WIDGET 3 • ODOMETER &amp; BIT CLUSTERING
          </span>
        </div>

        <OdometerBitClusterLab />
      </section>

      {/* SECTION 3: Positional Weight Engine (Rule 1A: Base r -> Decimal) */}
      <section id="sec-3" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} SECTION 03 — POSITIONAL WEIGHT ENGINE (RULE 1A: BASE r → DECIMAL)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            WIDGET 4 • EXAM GENERATOR
          </span>
        </div>

        <PositionalWeightLab />
      </section>

      {/* SECTION 4: Successive Division Ladder & Fractional Multiplier (Rule 1B: Decimal -> Any Base) */}
      <section id="sec-4" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} SECTION 04 — DIVISION LADDER &amp; MULTIPLIER (RULE 1B: DECIMAL → ANY BASE)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            WIDGET 5 • INTEGER ↑ &amp; FRACTION ↓
          </span>
        </div>

        <DecimalConversionLab />
      </section>

      {/* SECTION 5: Universal Conversion Compass (12-Variation Matrix) */}
      <section id="sec-5" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} SECTION 05 — UNIVERSAL CONVERSION COMPASS (12-VARIATION MATRIX)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            WIDGET 6 • ALL 12 PATHS
          </span>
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
