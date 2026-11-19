"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cpu } from "lucide-react";
import NoiseImmunityLab from "@/components/academics/NoiseImmunityLab";
import NmosSwitchLab from "@/components/academics/NmosSwitchLab";
import PositionalWeightEngine from "@/components/academics/PositionalWeightEngine";
import DigitalCodesLab from "@/components/academics/DigitalCodesLab";
import TwosComplementEngine from "@/components/academics/TwosComplementEngine";
import MobileQrModal from "@/components/academics/MobileQrModal";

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
          Interactive single-page laboratory covering physical TTL noise margins, enhancement-mode NMOS switching, positional radix weights, BCD/Gray/ASCII codes, and 2&apos;s complement arithmetic.
        </p>

        {/* Jump Navigation Bar */}
        <nav
          aria-label="Unit 1 Curriculum Blocks"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1"
        >
          <a
            href="#block-1-1"
            className="p-2.5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-colors text-[10px] sm:text-[11px] font-mono"
          >
            <span className="text-noir-ochre font-bold block">BLOCK 1.1</span>
            <span className="text-noir-bone font-semibold">
              Physical Reality &amp; Number Systems
            </span>
          </a>
          <a
            href="#block-1-2"
            className="p-2.5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-colors text-[10px] sm:text-[11px] font-mono"
          >
            <span className="text-noir-ochre font-bold block">BLOCK 1.2</span>
            <span className="text-noir-bone font-semibold">
              Digital Codes (BCD, Gray, ASCII)
            </span>
          </a>
          <a
            href="#block-1-3"
            className="p-2.5 bg-noir-surface border border-noir-border hover:border-noir-bone transition-colors text-[10px] sm:text-[11px] font-mono"
          >
            <span className="text-noir-ochre font-bold block">BLOCK 1.3</span>
            <span className="text-noir-bone font-semibold">
              Binary Arithmetic &amp; Complements
            </span>
          </a>
        </nav>
      </section>

      {/* BLOCK 1.1: Physical Reality & Number Systems */}
      <section id="block-1-1" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} BLOCK 1.1 — PHYSICAL REALITY &amp; NUMBER SYSTEMS
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            3 INTERACTIVE LABS
          </span>
        </div>

        <NoiseImmunityLab />
        <NmosSwitchLab />
        <PositionalWeightEngine />
      </section>

      {/* BLOCK 1.2: Digital Codes */}
      <section id="block-1-2" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} BLOCK 1.2 — DIGITAL CODES
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            BCD • GRAY • ASCII PARITY
          </span>
        </div>

        <DigitalCodesLab />
      </section>

      {/* BLOCK 1.3: Binary Arithmetic & Complements */}
      <section id="block-1-3" className="space-y-5 scroll-mt-16">
        <div className="border-b border-noir-border pb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
            {"//"} BLOCK 1.3 — BINARY ARITHMETIC &amp; COMPLEMENTS
          </span>
          <span className="text-[10px] font-mono text-noir-dim">
            2&apos;S COMPLEMENT ENGINE
          </span>
        </div>

        <TwosComplementEngine />
      </section>
    </div>
  );
}
