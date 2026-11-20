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
import BcdAdderLab from "@/components/academics/BcdAdderLab";
import GrayCodeLab from "@/components/academics/GrayCodeLab";
import AsciiCaseLab from "@/components/academics/AsciiCaseLab";
import ParityNoiseLab from "@/components/academics/ParityNoiseLab";
import MobileQrModal from "@/components/academics/MobileQrModal";

const UPCOMING_TOPICS = [
  {
    code: "UPCOMING TOPIC // 1.3",
    title: "Signed Numbers, Binary Arithmetic & Complements",
  },
];

const BLOCK1_1_LINKS = [
  { href: "#mod-1", code: "MODULE 01", label: "Why 0s and 1s + 4 Systems" },
  { href: "#mod-2", code: "MODULE 02", label: "Odometer & Bit Grouping" },
  { href: "#mod-3", code: "MODULE 03", label: "Engine 1: Any Base → Decimal" },
  { href: "#mod-4", code: "MODULE 04", label: "Engine 2: Division Ladder" },
  { href: "#mod-5", code: "MODULE 05", label: "2-Question Compass (12 Paths)" },
];

const BLOCK1_2_LINKS = [
  { href: "#code-1", code: "STATION 01", label: "BCD (8421) & +6 Adder" },
  { href: "#code-2", code: "STATION 02", label: "Gray Code & IC 7486" },
  { href: "#code-3", code: "STATION 03", label: "ASCII 7-Bit & Bit 5" },
  { href: "#code-4", code: "STATION 04", label: "Parity & Wire Noise" },
];

export default function Unit1ElectronicsLab() {
  return (
    <div className="space-y-8">
      {/* Unit 1 Header */}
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
          Academics / FY / Sem 1 / Digital Electronics / Unit 1.1 &amp; 1.2
        </div>

        <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-border text-[9px] sm:text-[10px] font-bold text-noir-ochre tracking-wider sm:tracking-widest uppercase">
          <Cpu size={12} className="shrink-0" />
          <span>ELC-113-TH • UNIT 1.1 &amp; 1.2 • DIGITAL SYSTEMS VAULT</span>
        </div>

        <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone tracking-tight leading-snug">
          Unit 1.1 &amp; 1.2: Number Systems &amp; Digital Codes
        </h1>

        <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
          Complete visual bench-mentor study lab for MES Garware College ELC-113: Block 1.1 covers binary switching, 0–31 rollovers, positional weights, successive division, and the 12 conversion routes; Block 1.2 covers 8421 BCD +6 correction, Gray code XOR ladders, ASCII 7-bit secrets, and parity error detection.
        </p>
      </section>

      {/* Sticky Sub-Navbar (Block 1.1 | Block 1.2 | Block 1.3 Locked) */}
      <nav
        aria-label="Unit 1 Block Tabs"
        className="sticky top-12 sm:top-14 z-30 bg-noir-bg/95 backdrop-blur border-y border-noir-border py-2 -mx-1 px-1 overflow-x-auto"
      >
        <div className="flex items-center gap-2 min-w-max text-[10px] sm:text-[11px] font-mono">
          <a
            href="#block1-1"
            className="min-h-[40px] inline-flex items-center px-3 py-1.5 bg-noir-bone text-noir-bg font-bold hover:bg-noir-ochre transition-colors"
          >
            1.1: Number Systems &amp; Conversions (100% Complete)
          </a>
          <a
            href="#block1-2"
            className="min-h-[40px] inline-flex items-center px-3 py-1.5 bg-noir-ochre-muted border border-noir-ochre text-noir-ochre font-bold hover:bg-noir-ochre hover:text-[#F4F1E8] transition-colors"
          >
            1.2: Digital Codes (NEW)
          </a>
          <span
            title="Unlocks next in lectures"
            className="min-h-[40px] inline-flex items-center space-x-1.5 px-3 py-1.5 bg-noir-surface border border-noir-border text-noir-dim cursor-not-allowed"
          >
            <Lock size={11} className="shrink-0" />
            <span>1.3: Signed Numbers &amp; Complements (Next)</span>
          </span>
        </div>
      </nav>

      {/* BLOCK 1.1 CONTAINER */}
      <div id="block1-1" className="space-y-10 scroll-mt-28">
        {/* Block 1.1 5-Module Jump Navigation */}
        <nav
          aria-label="Block 1.1 Learning Modules"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2"
        >
          {BLOCK1_1_LINKS.map((sec) => (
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
      </div>

      {/* BLOCK 1.2: DIGITAL CODES & HARDWARE LABELS */}
      <div
        id="block1-2"
        className="space-y-10 scroll-mt-28 pt-8 border-t-2 border-noir-bone"
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] font-bold text-noir-ochre tracking-widest uppercase">
              {"//"} BLOCK 1.2 — DIGITAL CODES &amp; HARDWARE LABELS
            </span>
            <span className="px-2 py-0.5 bg-noir-ochre-muted border border-noir-ochre text-[9px] font-mono font-bold text-noir-ochre uppercase">
              4 INTERACTIVE STATIONS • NEW
            </span>
          </div>

          <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone tracking-tight">
            BCD (8421), Gray Code (IC 7486), ASCII 7-Bit &amp; Parity Detection
          </h2>

          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            How computers talk to 7-segment LED screens, spinning optical sensors, keyboards, and noisy communication wires using official exam concepts:{" "}
            <strong className="text-noir-bone">Illegal States</strong>,{" "}
            <strong className="text-noir-bone">+6 Correction</strong>,{" "}
            <strong className="text-noir-bone">Unit-Distance</strong>,{" "}
            <strong className="text-noir-bone">XOR Ladder</strong>,{" "}
            <strong className="text-noir-bone">ASCII 7-bit</strong>, and{" "}
            <strong className="text-noir-bone">Even/Odd Parity</strong>.
          </p>

          {/* Block 1.2 4-Station Quick-Jump Nav */}
          <nav
            aria-label="Block 1.2 Stations"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1"
          >
            {BLOCK1_2_LINKS.map((sec) => (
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
        </div>

        {/* BLOCK 1.2 STATION 1: BCD (8421 Code) & "+6" Display Engine */}
        <section id="code-1" className="space-y-4 scroll-mt-28">
          <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
            &ldquo;A computer thinks in pure binary, but humans want to see decimal digits on their microwave and calculator screens. BCD is how we feed numbers to a 7-segment display without confusing the hardware.&rdquo;
          </div>
          <BcdAdderLab />
        </section>

        {/* BLOCK 1.2 STATION 2: Gray Code & Glitch-Free Sensor (IC 7486) */}
        <section id="code-2" className="space-y-4 scroll-mt-28">
          <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
            &ldquo;Imagine a robot arm spinning at 3,000 RPM. If three optical sensors change at once, electrical lag will flash garbage numbers and jerk the motor. Gray code guarantees only ONE bit ever changes at a time.&rdquo;
          </div>
          <GrayCodeLab />
        </section>

        {/* BLOCK 1.2 STATION 3: ASCII Code & Case-Bit Secret */}
        <section id="code-3" className="space-y-4 scroll-mt-28">
          <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
            &ldquo;Computers don&apos;t know what letters are. Every key on your keyboard is just a 7-bit number. And there&apos;s a neat binary secret hidden inside the alphabet.&rdquo;
          </div>
          <AsciiCaseLab />
        </section>

        {/* BLOCK 1.2 STATION 4: Parity Bit & Live Transmission Noise Simulator */}
        <section id="code-4" className="space-y-4 scroll-mt-28">
          <div className="p-3 sm:p-3.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs sm:text-sm text-noir-bone italic leading-relaxed">
            &ldquo;When data flies through a Wi-Fi router or across a copper wire, electrical spikes can flip a bit. Parity is the simplest defense system in computer engineering.&rdquo;
          </div>
          <ParityNoiseLab />
        </section>
      </div>

      {/* Compact Locked Footer Preview for Block 1.3 */}
      <section className="space-y-2.5 pt-2">
        <div className="text-[10px] font-bold text-noir-dim tracking-widest uppercase">
          UPCOMING UNIT 1 LECTURE MODULE
        </div>
        <div className="grid grid-cols-1 gap-2.5">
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
