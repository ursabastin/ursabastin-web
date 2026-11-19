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
  { href: "#sec-1", code: "STATION 01", label: "The Silicon Origin" },
  { href: "#sec-2", code: "STATION 02", label: "4 Languages & Bit Compression" },
  { href: "#sec-3", code: "STATION 03", label: "Rule 1A: Weight Ladder" },
  { href: "#sec-4", code: "STATION 04", label: "Rule 1B: Division Slicer" },
  { href: "#sec-5", code: "STATION 05", label: "12-Path Conversion Compass" },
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
          ACADEMICS / FY / SEM 1 / SYSTEMS LAB / ELC-113 UNIT 1.1
        </div>

        <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
          <Cpu size={12} className="shrink-0" />
          <span>ELC-113-TH • UNIT 1.1 • 5 VISUAL STATIONS</span>
        </div>

        <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
          Unit 1.1: Number Systems &amp; Silicon Switching Lab
        </h1>

        <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
          Show first, explain second: interactive TTL noise margins &amp; animated MOSFET switching physics, a live 0–31 odometer with 3/4-bit compression diagrams, Rule 1A positional ladders, Rule 1B division slicing, and the 12-path exam conversion compass.
        </p>

        {/* 5-Station Jump Navigation */}
        <nav
          aria-label="Unit 1.1 Visual Stations"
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

      {/* STATION 01: The Silicon Origin (Simulators First, Theory Second) */}
      <section id="sec-1" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} STATION 01 — THE SILICON ORIGIN (SWITCHING &amp; NOISE)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            SIMULATORS FIRST • 1.1A &amp; 1.1B
          </span>
        </div>

        <NoiseImmunityLab />
        <NmosSwitchLab />
        <WhyDigitalOverview />
      </section>

      {/* STATION 02: The 4 Number Languages & Bit Compression */}
      <section id="sec-2" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} STATION 02 — 4 NUMBER LANGUAGES &amp; BIT COMPRESSION (r ∈ &#123;2, 8, 10, 16&#125;)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            LIVE 0–31 ODOMETER • FOLDING SVGs
          </span>
        </div>

        <OdometerBitClusterLab />
      </section>

      {/* STATION 03: Positional Weight Ladder (Rule 1A: Base r -> Decimal) */}
      <section id="sec-3" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} STATION 03 — POSITIONAL WEIGHT LADDER (RULE 1A: BASE r → DECIMAL)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            1/r FRACTIONAL PEDESTALS • EXAM SOLVER
          </span>
        </div>

        <PositionalWeightLab />
      </section>

      {/* STATION 04: The Division Slicer (Rule 1B: Decimal -> Any Base) */}
      <section id="sec-4" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} STATION 04 — THE DIVISION &amp; FRACTION SLICER (RULE 1B: DECIMAL → ANY BASE)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            INTEGER ↑ &amp; FRACTION ↓
          </span>
        </div>

        <DecimalConversionLab />
      </section>

      {/* STATION 05: Universal Conversion Compass (12-Variation Matrix) */}
      <section id="sec-5" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} STATION 05 — UNIVERSAL CONVERSION COMPASS (ALL 12 PATHS)
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            FLOWCHART • VISUAL ROUTES • FILTERABLE MATRIX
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
