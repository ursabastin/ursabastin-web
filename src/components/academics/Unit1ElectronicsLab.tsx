"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cpu, Lock } from "lucide-react";
import WhyDigitalOverview from "@/components/academics/WhyDigitalOverview";
import NoiseImmunityLab from "@/components/academics/NoiseImmunityLab";
import NmosSwitchLab from "@/components/academics/NmosSwitchLab";
import NumberSystemsLab from "@/components/academics/NumberSystemsLab";
import MobileQrModal from "@/components/academics/MobileQrModal";

const UPCOMING_TOPICS = [
  {
    code: "UPCOMING TOPIC // 1.3",
    title: "Digital Codes (BCD, Gray, ASCII & Parity)",
    status: "LOCKED • NEXT LECTURE",
  },
  {
    code: "UPCOMING TOPIC // 1.4",
    title: "Binary Arithmetic & Complements",
    status: "LOCKED • NEXT LECTURE",
  },
];

export default function Unit1ElectronicsLab() {
  return (
    <div className="space-y-10">
      {/* Unit 1 Header */}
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

        <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
          <Cpu size={12} className="shrink-0" />
          <span>ELC-113-TH • UNIT 1 • 2 CREDITS • FY SEM 1</span>
        </div>

        <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
          Data Representation and Computer Arithmetic
        </h1>

        <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
          Interactive study notebook covering why digital electronics exist (analog vs. digital, TTL noise margins, textbook MOSFET switching) and the four core number systems: Decimal, Binary, Octal, and Hexadecimal.
        </p>

        {/* Jump Navigation Bar (2 Scoped Sections) */}
        <nav
          aria-label="Unit 1 Active Topics"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1"
        >
          <a
            href="#section-1-1"
            className="p-2.5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-colors text-[10px] sm:text-[11px] font-mono"
          >
            <span className="text-noir-ochre font-bold block">SECTION 1.1</span>
            <span className="text-noir-bone font-semibold">
              Why Digital Electronics Exist
            </span>
          </a>
          <a
            href="#section-1-2"
            className="p-2.5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-colors text-[10px] sm:text-[11px] font-mono"
          >
            <span className="text-noir-ochre font-bold block">SECTION 1.2</span>
            <span className="text-noir-bone font-semibold">
              Number Systems (Decimal, Binary, Octal, Hex)
            </span>
          </a>
        </nav>
      </section>

      {/* SECTION 1.1: Why Digital Electronics Exist */}
      <section id="section-1-1" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} 1.1 — WHY DIGITAL ELECTRONICS EXIST
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            ANALOGY • NOISE IMMUNITY • SWITCH SYMBOL
          </span>
        </div>

        <WhyDigitalOverview />
        <NoiseImmunityLab />
        <NmosSwitchLab />
      </section>

      {/* SECTION 1.2: Number Systems (Decimal, Binary, Octal, Hexadecimal) */}
      <section id="section-1-2" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} 1.2 — NUMBER SYSTEMS: DECIMAL, BINARY, OCTAL &amp; HEXADECIMAL
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            RADIX WEIGHTS • CONVERSIONS • 0–15 TABLE
          </span>
        </div>

        <NumberSystemsLab />
      </section>

      {/* Compact Locked Footer Preview for Upcoming Lecture Topics */}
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
