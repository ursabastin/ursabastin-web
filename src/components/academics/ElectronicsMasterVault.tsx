"use client";

import React, { useState } from "react";
import { ArrowLeft, Cpu } from "lucide-react";
import Link from "next/link";
import Unit1ElectronicsLab from "@/components/academics/Unit1ElectronicsLab";
import MobileQrModal from "@/components/academics/MobileQrModal";

type ActiveTab = "unit-1" | "unit-2" | "unit-3" | "practical";

const GATES_DATA = [
  {
    name: "AND Gate",
    ic: "IC 7408",
    expr: "Y = A · B",
    rule: "Output is HIGH (1) ONLY if ALL inputs are HIGH (1).",
    analogy: "Two switches wired in SERIES with a bulb. Both must be closed for the bulb to glow.",
    tt: [
      { a: 0, b: 0, y: 0 },
      { a: 0, b: 1, y: 0 },
      { a: 1, b: 0, y: 0 },
      { a: 1, b: 1, y: 1 },
    ],
  },
  {
    name: "OR Gate",
    ic: "IC 7432",
    expr: "Y = A + B",
    rule: "Output is HIGH (1) if AT LEAST ONE input is HIGH (1).",
    analogy: "Two switches wired in PARALLEL. Closing either switch turns the bulb ON.",
    tt: [
      { a: 0, b: 0, y: 0 },
      { a: 0, b: 1, y: 1 },
      { a: 1, b: 0, y: 1 },
      { a: 1, b: 1, y: 1 },
    ],
  },
  {
    name: "NOT Gate (Inverter)",
    ic: "IC 7404",
    expr: "Y = Ā",
    rule: "Flips the input: 0 becomes 1, and 1 becomes 0.",
    analogy: "A relay that opens when energized—pressing the switch turns the light OFF.",
    tt: [
      { a: 0, b: "-", y: 1 },
      { a: 1, b: "-", y: 0 },
    ],
  },
  {
    name: "NAND Gate (Universal)",
    ic: "IC 7400",
    expr: "Y = (A · B)'",
    rule: "Inverted AND: Output is LOW (0) ONLY when all inputs are HIGH (1).",
    analogy: "Universal building block—you can build NOT, AND, OR, and XOR using only IC 7400 chips!",
    tt: [
      { a: 0, b: 0, y: 1 },
      { a: 0, b: 1, y: 1 },
      { a: 1, b: 0, y: 1 },
      { a: 1, b: 1, y: 0 },
    ],
  },
  {
    name: "NOR Gate (Universal)",
    ic: "IC 7402",
    expr: "Y = (A + B)'",
    rule: "Inverted OR: Output is HIGH (1) ONLY when all inputs are LOW (0).",
    analogy: "Watch out in the lab: IC 7402 has REVERSED pinouts (Output is on Pin 1, Inputs on Pins 2 & 3)!",
    tt: [
      { a: 0, b: 0, y: 1 },
      { a: 0, b: 1, y: 0 },
      { a: 1, b: 0, y: 0 },
      { a: 1, b: 1, y: 0 },
    ],
  },
  {
    name: "EX-OR Gate (Inequality Detector)",
    ic: "IC 7486",
    expr: "Y = A ⊕ B = A'B + AB'",
    rule: "Output is HIGH (1) when inputs are DIFFERENT (odd number of 1s).",
    analogy: "Two-way staircase switch! Also the heart of Half Adders, Gray Code converters, and Parity checkers.",
    tt: [
      { a: 0, b: 0, y: 0 },
      { a: 0, b: 1, y: 1 },
      { a: 1, b: 0, y: 1 },
      { a: 1, b: 1, y: 0 },
    ],
  },
  {
    name: "EX-NOR Gate (Equality Detector)",
    ic: "IC 74266",
    expr: "Y = (A ⊕ B)' = AB + A'B'",
    rule: "Output is HIGH (1) when both inputs are IDENTICAL (both 0 or both 1).",
    analogy: "Digital Bit Comparator—lights up when wire A equals wire B.",
    tt: [
      { a: 0, b: 0, y: 1 },
      { a: 0, b: 1, y: 0 },
      { a: 1, b: 0, y: 0 },
      { a: 1, b: 1, y: 1 },
    ],
  },
];

export default function ElectronicsMasterVault({
  initialTab = "unit-1",
}: {
  initialTab?: ActiveTab;
}) {
  const [activeTab, setActiveTab] = useState<ActiveTab>(initialTab);

  // Unit 1.3 Complement Calculator State
  const [compA, setCompA] = useState<number>(12);
  const [compB, setCompB] = useState<number>(5);

  // Unit 2 Interactive Gate Simulator State
  const [selectedGateIdx, setSelectedGateIdx] = useState<number>(0);
  const [inA, setInA] = useState<number>(1);
  const [inB, setInB] = useState<number>(0);

  // Unit 2 K-Map 3-Variable Interactive State (m0..m7)
  const [kmapBits, setKmapBits] = useState<number[]>([0, 1, 0, 1, 0, 1, 1, 1]);

  // Unit 3 Full Adder Interactive State
  const [faA, setFaA] = useState<number>(1);
  const [faB, setFaB] = useState<number>(1);
  const [faCin, setFaCin] = useState<number>(0);

  // Unit 3 4:1 MUX Interactive State
  const [muxInputs, setMuxInputs] = useState<number[]>([1, 0, 1, 1]);
  const [muxS1, setMuxS1] = useState<number>(1);
  const [muxS0, setMuxS0] = useState<number>(0);

  const activeGate = GATES_DATA[selectedGateIdx];
  const computeGateOut = (idx: number, a: number, b: number) => {
    switch (idx) {
      case 0:
        return a & b;
      case 1:
        return a | b;
      case 2:
        return a === 0 ? 1 : 0;
      case 3:
        return (a & b) === 0 ? 1 : 0;
      case 4:
        return (a | b) === 0 ? 1 : 0;
      case 5:
        return a ^ b;
      case 6:
        return (a ^ b) === 0 ? 1 : 0;
      default:
        return 0;
    }
  };
  const gateY = computeGateOut(selectedGateIdx, inA, inB);

  // Complement Calculations (4-bit / 8-bit)
  const binA = (compA & 0xff).toString(2).padStart(8, "0");
  const binB = (compB & 0xff).toString(2).padStart(8, "0");
  const onesCompB = binB
    .split("")
    .map((b) => (b === "0" ? "1" : "0"))
    .join("");
  const twosCompBVal = ((~compB + 1) & 0xff);
  const twosCompB = twosCompBVal.toString(2).padStart(8, "0");
  const diffDec = compA - compB;

  // Full Adder outputs
  const faSum = faA ^ faB ^ faCin;
  const faCout = (faA & faB) | (faCin & (faA ^ faB));

  // MUX selection
  const muxSelectedChannel = (muxS1 << 1) | muxS0;
  const muxY = muxInputs[muxSelectedChannel];

  return (
    <div className="space-y-8">
      {/* Top Subject Switcher Bar */}
      <div className="border-2 border-noir-bone bg-noir-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/academics#elc-113-th"
            className="min-h-[44px] inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-bold text-noir-ash hover:text-noir-bone transition-colors"
          >
            <ArrowLeft size={12} />
            <span>BACK TO SEM 1 SUBJECT MATRIX</span>
          </Link>
          <MobileQrModal />
        </div>

        <div className="space-y-1">
          <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
            ELC-113-TH &amp; ELC-114-PR • PROF. VIKRAM GAVHANE • 4 CREDITS TOTAL
          </div>
          <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone">
            Principles of Digital Electronics — Complete 4-Module Interactive Vault
          </h1>
          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            Switch between all 3 Theory Units and the Physical Breadboard Practical Lab below. Optimized for mobile touch, tablet split-views, and desktop schematics.
          </p>
        </div>

        {/* Unit Navigation Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
          {[
            {
              id: "unit-1" as const,
              code: "UNIT 01",
              title: "Number Systems, Codes & 2's Complement",
              badge: "10 LECTURES",
            },
            {
              id: "unit-2" as const,
              code: "UNIT 02",
              title: "Logic Gates, Boolean Algebra & K-Maps",
              badge: "10 LECTURES",
            },
            {
              id: "unit-3" as const,
              code: "UNIT 03",
              title: "Adders, MUX, DEMUX & Decoders",
              badge: "10 LECTURES",
            },
            {
              id: "practical" as const,
              code: "ELC-114-PR",
              title: "Breadboard Wiring & 14-Pin IC Lab",
              badge: "8 PRACTICALS",
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[56px] text-left p-3 border-2 transition-colors flex flex-col justify-between ${
                  active
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-bg text-noir-bone border-noir-border hover:border-noir-bone"
                }`}
              >
                <div className="flex items-center justify-between gap-1 w-full">
                  <span className="text-[10px] font-mono font-bold tracking-wider uppercase">
                    {tab.code}
                  </span>
                  <span
                    className={`text-[8px] font-mono px-1.5 py-0.5 uppercase font-bold ${
                      active
                        ? "bg-noir-bg text-noir-bone"
                        : "bg-noir-ochre-muted text-noir-ochre"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </div>
                <div className="text-xs font-bold leading-snug mt-1">
                  {tab.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: UNIT 1 (Blocks 1.1, 1.2 + Block 1.3 Signed Complements) */}
      {activeTab === "unit-1" && (
        <div className="space-y-10">
          <Unit1ElectronicsLab />

          {/* BLOCK 1.3 & 1.4: SIGNED NUMBERS, 1'S & 2'S COMPLEMENT SUBTRACTION */}
          <div
            id="block1-3"
            className="space-y-6 pt-8 border-t-2 border-noir-bone"
          >
            <div className="space-y-2">
              <div className="inline-flex items-center space-x-2 px-2.5 py-1 bg-noir-ochre-muted border border-noir-ochre text-[10px] font-mono font-bold text-noir-ochre uppercase">
                <Cpu size={12} />
                <span>BLOCK 1.3 &amp; 1.4 // SIGNED NUMBERS, 1&apos;S &amp; 2&apos;S COMPLEMENT ARITHMETIC</span>
              </div>
              <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
                Why CPUs Don&apos;t Have a &ldquo;Subtract&rdquo; Circuit: The 2&apos;s Complement Trick
              </h2>
              <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
                Building a separate hardware subtractor chip wastes millions of transistors. Instead, CPUs turn subtraction <code className="text-noir-bone">A − B</code> into addition <code className="text-noir-bone">A + (−B)</code> by flipping bits!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 bg-noir-surface border border-noir-border space-y-2">
                <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase">
                  1. SIGN-MAGNITUDE
                </div>
                <div className="text-xs text-noir-bone font-bold">
                  MSB = Sign Bit (0 = +, 1 = −)
                </div>
                <p className="text-xs text-noir-ash leading-relaxed">
                  In 8-bit: <code className="text-noir-bone">+5 = 0000 0101</code>, <code className="text-noir-bone">−5 = 1000 0101</code>. Problem: It creates two zeros (<code className="text-noir-bone">+0</code> and <code className="text-noir-bone">−0</code>), which confuses comparator circuits.
                </p>
              </div>

              <div className="p-4 bg-noir-surface border border-noir-border space-y-2">
                <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase">
                  2. 1&apos;S COMPLEMENT
                </div>
                <div className="text-xs text-noir-bone font-bold">
                  Flip Every 0 to 1, and 1 to 0
                </div>
                <p className="text-xs text-noir-ash leading-relaxed">
                  Passing a byte through NOT gates (IC 7404) gives 1&apos;s complement. In 1&apos;s complement subtraction, if an End-Around Carry (EAC) appears, you add it back to the LSB.
                </p>
              </div>

              <div className="p-4 bg-noir-surface border-2 border-[#1B6B46] space-y-2">
                <div className="text-[10px] font-mono font-bold text-[#1B6B46] uppercase">
                  3. 2&apos;S COMPLEMENT (CPU STANDARD)
                </div>
                <div className="text-xs text-noir-bone font-bold">
                  2&apos;s Comp = (1&apos;s Comp) + 1
                </div>
                <p className="text-xs text-noir-ash leading-relaxed">
                  Zero ambiguity! Only ONE zero exists. For <code className="text-noir-bone">A − B</code>: take 2&apos;s complement of B, add to A, and <strong>discard any final carry</strong>.
                </p>
              </div>
            </div>

            {/* Interactive 2's Complement Subtraction Simulator */}
            <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
              <div className="text-xs font-mono font-bold text-noir-ochre uppercase">
                INTERACTIVE 8-BIT 2&apos;S COMPLEMENT SUBTRACTOR (A − B = A + 2&apos;s COMP OF B)
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3 bg-noir-bg border border-noir-border space-y-2">
                  <label className="text-[11px] font-mono font-bold text-noir-bone block">
                    NUMBER A (Minuend: 0 to 127): {compA}
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={63}
                    value={compA}
                    onChange={(e) => setCompA(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs font-mono text-[#1E5680] font-bold">
                    Binary A: {binA}
                  </div>
                </div>

                <div className="p-3 bg-noir-bg border border-noir-border space-y-2">
                  <label className="text-[11px] font-mono font-bold text-noir-bone block">
                    NUMBER B (Subtrahend: 0 to 127): {compB}
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={63}
                    value={compB}
                    onChange={(e) => setCompB(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-xs font-mono text-[#9A6B10] font-bold">
                    Binary B: {binB}
                  </div>
                </div>
              </div>

              <div className="p-4 bg-noir-bg border-2 border-noir-bone font-mono text-xs space-y-2 overflow-x-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <span className="text-noir-dim">Step 1 (1&apos;s Comp of B — flip bits):</span>{" "}
                    <strong className="text-noir-bone">{onesCompB}</strong>
                  </div>
                  <div>
                    <span className="text-noir-dim">Step 2 (2&apos;s Comp of B — add +1):</span>{" "}
                    <strong className="text-[#1B6B46]">{twosCompB}</strong>
                  </div>
                </div>
                <div className="border-t border-noir-border pt-2 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    Step 3 (Add A + 2&apos;s Comp of B):{" "}
                    <strong>
                      {compA} − {compB} = {diffDec}
                    </strong>
                  </span>
                  <span
                    className={`px-2 py-0.5 font-bold ${
                      diffDec >= 0
                        ? "bg-[#1B6B46]/15 text-[#1B6B46]"
                        : "bg-[#A82835]/15 text-[#A82835]"
                    }`}
                  >
                    {diffDec >= 0
                      ? "CARRY = 1 → POSITIVE RESULT (DISCARD CARRY)"
                      : "CARRY = 0 → NEGATIVE RESULT (IN 2'S COMPLEMENT FORM)"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: UNIT 2 (Boolean Algebra, 7 Logic Gates & K-Maps) */}
      {activeTab === "unit-2" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="space-y-1">
              <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
                UNIT 2.1 &amp; 2.3 // INTERACTIVE 7-GATE HARDWARE BENCH (IC 7400 SERIES)
              </div>
              <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
                Basic, Universal (NAND/NOR) &amp; Special (XOR/XNOR) Logic Gates
              </h2>
              <p className="text-xs text-noir-ash leading-relaxed">
                Select any of the 7 logic gates below, toggle input pins A and B between 0V (LOW) and +5V (HIGH), and watch the live truth table row light up.
              </p>
            </div>

            {/* Gate Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {GATES_DATA.map((g, idx) => (
                <button
                  key={g.name}
                  type="button"
                  onClick={() => setSelectedGateIdx(idx)}
                  className={`min-h-[40px] px-3 py-1.5 text-xs font-mono font-bold border transition-colors ${
                    selectedGateIdx === idx
                      ? "bg-noir-bone text-noir-bg border-noir-bone"
                      : "bg-noir-bg text-noir-bone border-noir-border hover:border-noir-bone"
                  }`}
                >
                  {g.name} ({g.ic})
                </button>
              ))}
            </div>

            {/* Interactive Gate Workbench */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-noir-bone">
                    {activeGate.name} • <span className="text-noir-ochre">{activeGate.ic}</span>
                  </span>
                  <span className="px-2 py-0.5 bg-noir-surface border border-noir-border font-mono text-xs font-bold text-[#1E5680]">
                    {activeGate.expr}
                  </span>
                </div>

                <p className="text-xs text-noir-bone font-semibold">
                  {activeGate.rule}
                </p>
                <p className="text-xs text-noir-ash italic">
                  Physical Analogy: {activeGate.analogy}
                </p>

                {/* Input Switches & Output LED */}
                <div className="grid grid-cols-3 gap-3 pt-2 items-center text-center font-mono">
                  <button
                    type="button"
                    onClick={() => setInA(inA === 0 ? 1 : 0)}
                    className={`min-h-[52px] p-2 border-2 font-bold transition-colors ${
                      inA === 1
                        ? "bg-[#1B6B46] text-white border-[#1B6B46]"
                        : "bg-noir-surface text-noir-bone border-noir-border"
                    }`}
                  >
                    <div className="text-[10px]">INPUT A</div>
                    <div className="text-base">{inA} ({inA ? "+5V" : "0V"})</div>
                  </button>

                  {selectedGateIdx !== 2 ? (
                    <button
                      type="button"
                      onClick={() => setInB(inB === 0 ? 1 : 0)}
                      className={`min-h-[52px] p-2 border-2 font-bold transition-colors ${
                        inB === 1
                          ? "bg-[#1B6B46] text-white border-[#1B6B46]"
                          : "bg-noir-surface text-noir-bone border-noir-border"
                      }`}
                    >
                      <div className="text-[10px]">INPUT B</div>
                      <div className="text-base">{inB} ({inB ? "+5V" : "0V"})</div>
                    </button>
                  ) : (
                    <div className="p-2 border border-noir-border text-noir-dim text-[10px]">
                      SINGLE INPUT GATE
                    </div>
                  )}

                  <div
                    className={`min-h-[52px] p-2 border-2 font-bold flex flex-col justify-center ${
                      gateY === 1
                        ? "bg-[#9A6B10] text-white border-[#9A6B10]"
                        : "bg-noir-surface text-noir-dim border-noir-border"
                    }`}
                  >
                    <div className="text-[10px]">OUTPUT Y (LED)</div>
                    <div className="text-base">{gateY} ({gateY ? "ON" : "OFF"})</div>
                  </div>
                </div>
              </div>

              {/* Live Highlighted Truth Table */}
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase">
                  LIVE TRUTH TABLE ({activeGate.ic})
                </div>
                <table className="w-full text-xs font-mono text-center border-collapse">
                  <thead>
                    <tr className="bg-noir-surface border-b border-noir-border">
                      <th className="p-2 border border-noir-border">Input A</th>
                      <th className="p-2 border border-noir-border">Input B</th>
                      <th className="p-2 border border-noir-border">Output Y</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeGate.tt.map((row, rIdx) => {
                      const isCurrent =
                        row.a === inA && (row.b === "-" || row.b === inB);
                      return (
                        <tr
                          key={rIdx}
                          className={
                            isCurrent
                              ? "bg-noir-bone text-noir-bg font-bold"
                              : "border-b border-noir-border"
                          }
                        >
                          <td className="p-2 border border-noir-border">{row.a}</td>
                          <td className="p-2 border border-noir-border">{row.b}</td>
                          <td className="p-2 border border-noir-border">{row.y}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Unit 2.2: Boolean Algebra & De Morgan's Theorems */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 2.2 // BOOLEAN LAWS &amp; DE MORGAN&apos;S THEOREMS (100% EXAM GUARANTEE)
            </div>
            <h3 className="font-display text-base sm:text-xl font-bold text-noir-bone">
              &ldquo;Break the Line, Change the Sign&rdquo; — De Morgan&apos;s Dual Laws
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-2">
                <div className="text-xs font-mono font-bold text-[#1E5680]">
                  DE MORGAN&apos;S FIRST THEOREM (NAND ≡ Bubbled OR)
                </div>
                <div className="text-base font-mono font-bold text-noir-bone">
                  (A · B)&apos; = A&apos; + B&apos;
                </div>
                <p className="text-xs text-noir-ash leading-relaxed">
                  The complement of a product of variables equals the sum of their individual complements.
                </p>
              </div>

              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-2">
                <div className="text-xs font-mono font-bold text-[#1B6B46]">
                  DE MORGAN&apos;S SECOND THEOREM (NOR ≡ Bubbled AND)
                </div>
                <div className="text-base font-mono font-bold text-noir-bone">
                  (A + B)&apos; = A&apos; · B&apos;
                </div>
                <p className="text-xs text-noir-ash leading-relaxed">
                  The complement of a sum of variables equals the product of their individual complements.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-noir-bg border-b border-noir-border text-left">
                    <th className="p-2 border border-noir-border">Law Name</th>
                    <th className="p-2 border border-noir-border">AND Form</th>
                    <th className="p-2 border border-noir-border">OR Form</th>
                    <th className="p-2 border border-noir-border">Plain-English Meaning</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">Annulment</td>
                    <td className="p-2 border border-noir-border">A · 0 = 0</td>
                    <td className="p-2 border border-noir-border">A + 1 = 1</td>
                    <td className="p-2 border border-noir-border">0 kills AND; 1 locks OR to HIGH</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">Identity</td>
                    <td className="p-2 border border-noir-border">A · 1 = A</td>
                    <td className="p-2 border border-noir-border">A + 0 = A</td>
                    <td className="p-2 border border-noir-border">Signal passes through unchanged</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">Idempotent</td>
                    <td className="p-2 border border-noir-border">A · A = A</td>
                    <td className="p-2 border border-noir-border">A + A = A</td>
                    <td className="p-2 border border-noir-border">Tying both pins of a gate together</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">Complement</td>
                    <td className="p-2 border border-noir-border">A · A&apos; = 0</td>
                    <td className="p-2 border border-noir-border">A + A&apos; = 1</td>
                    <td className="p-2 border border-noir-border">A wire and its inverse always oppose</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">Absorption</td>
                    <td className="p-2 border border-noir-border">A · (A + B) = A</td>
                    <td className="p-2 border border-noir-border">A + A·B = A</td>
                    <td className="p-2 border border-noir-border">Eliminates redundant gate terms</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Unit 2.4: Interactive 3-Variable Karnaugh Map (K-Map) Visualizer */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 2.4 // KARNAUGH MAP (K-MAP) GRAY-CODE ADJACENCY ENGINE
            </div>
            <h3 className="font-display text-base sm:text-xl font-bold text-noir-bone">
              Why K-Map Columns Go <code className="text-noir-ochre">00 → 01 → 11 → 10</code> (Not 10 → 11!)
            </h3>
            <p className="text-xs text-noir-ash leading-relaxed">
              K-Maps use <strong>Gray Code ordering</strong> so that any two adjacent cells differ by <strong>only 1 variable</strong>. When you group a Pair (2 cells), 1 variable drops out; a Quad (4 cells) drops 2 variables; an Octet (8 cells) drops 3 variables! Tap any cell below to toggle 1s and 0s:
            </p>

            <div className="overflow-x-auto">
              <div className="min-w-[420px] p-3 bg-noir-bg border border-noir-border font-mono text-xs">
                <div className="grid grid-cols-5 gap-2 text-center items-center">
                  <div className="p-2 font-bold text-noir-ochre">A \ BC</div>
                  {["00", "01", "11 (Gray!)", "10 (Gray!)"].map((col) => (
                    <div key={col} className="p-2 bg-noir-surface border border-noir-border font-bold">
                      BC = {col}
                    </div>
                  ))}

                  {/* Row A = 0: m0, m1, m3, m2 */}
                  <div className="p-2 bg-noir-surface border border-noir-border font-bold">
                    A = 0
                  </div>
                  {[0, 1, 3, 2].map((mIdx) => (
                    <button
                      key={mIdx}
                      type="button"
                      onClick={() =>
                        setKmapBits((prev) =>
                          prev.map((v, i) => (i === mIdx ? (v === 1 ? 0 : 1) : v))
                        )
                      }
                      className={`min-h-[54px] p-2 border-2 font-bold transition-colors ${
                        kmapBits[mIdx] === 1
                          ? "bg-[#1B6B46] text-white border-[#1B6B46]"
                          : "bg-noir-surface text-noir-bone border-noir-border"
                      }`}
                    >
                      <div className="text-[9px] opacity-80">m{mIdx}</div>
                      <div className="text-base">{kmapBits[mIdx]}</div>
                    </button>
                  ))}

                  {/* Row A = 1: m4, m5, m7, m6 */}
                  <div className="p-2 bg-noir-surface border border-noir-border font-bold">
                    A = 1
                  </div>
                  {[4, 5, 7, 6].map((mIdx) => (
                    <button
                      key={mIdx}
                      type="button"
                      onClick={() =>
                        setKmapBits((prev) =>
                          prev.map((v, i) => (i === mIdx ? (v === 1 ? 0 : 1) : v))
                        )
                      }
                      className={`min-h-[54px] p-2 border-2 font-bold transition-colors ${
                        kmapBits[mIdx] === 1
                          ? "bg-[#1B6B46] text-white border-[#1B6B46]"
                          : "bg-noir-surface text-noir-bone border-noir-border"
                      }`}
                    >
                      <div className="text-[9px] opacity-80">m{mIdx}</div>
                      <div className="text-base">{kmapBits[mIdx]}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3 bg-noir-bg border border-noir-border font-mono text-xs flex flex-wrap items-center justify-between gap-2">
              <span>
                Active SOP Minterms:{" "}
                <strong className="text-[#1E5680]">
                  F(A,B,C) = Σm(
                  {kmapBits
                    .map((v, i) => (v === 1 ? i : -1))
                    .filter((i) => i !== -1)
                    .join(", ")}
                  )
                </strong>
              </span>
              <span className="text-noir-dim">
                Active POS Maxterms: ΠM(
                {kmapBits
                  .map((v, i) => (v === 0 ? i : -1))
                  .filter((i) => i !== -1)
                  .join(", ")}
                )
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: UNIT 3 (Combinational Circuits: Adders, MUX, DEMUX, Decoders) */}
      {activeTab === "unit-3" && (
        <div className="space-y-8">
          {/* 3.1 Full Adder Interactive Simulator */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3.1 // ARITHMETIC CIRCUITS: HALF ADDER, FULL ADDER &amp; IC 7483
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Interactive Full Adder &amp; 4-Bit Parallel Adder/Subtractor (IC 7483)
            </h2>
            <p className="text-xs text-noir-ash leading-relaxed">
              A <strong>Half Adder</strong> adds 2 bits (<code className="text-noir-bone">Sum = A ⊕ B</code>, <code className="text-noir-bone">Carry = A · B</code>) but has no Carry-In pin! A <strong>Full Adder</strong> chains two Half Adders and an OR gate to add 3 bits (<code className="text-noir-bone">A</code>, <code className="text-noir-bone">B</code>, and <code className="text-noir-bone">Cin</code>).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-3 font-mono">
                <div className="text-xs font-bold text-noir-ochre">
                  TOGGLE 3 FULL-ADDER INPUT BITS:
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Bit A", val: faA, set: setFaA },
                    { label: "Bit B", val: faB, set: setFaB },
                    { label: "Carry-In", val: faCin, set: setFaCin },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => item.set(item.val === 0 ? 1 : 0)}
                      className={`min-h-[48px] p-2 border-2 font-bold ${
                        item.val === 1
                          ? "bg-[#1E5680] text-white border-[#1E5680]"
                          : "bg-noir-surface text-noir-bone border-noir-border"
                      }`}
                    >
                      <div className="text-[10px]">{item.label}</div>
                      <div className="text-base">{item.val}</div>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <div className="p-3 bg-noir-surface border border-noir-border text-center">
                    <div className="text-[10px] text-noir-dim">SUM = A ⊕ B ⊕ Cin</div>
                    <div className="text-xl font-bold text-[#1B6B46]">{faSum}</div>
                  </div>
                  <div className="p-3 bg-noir-surface border border-noir-border text-center">
                    <div className="text-[10px] text-noir-dim">Cout = AB + Cin(A⊕B)</div>
                    <div className="text-xl font-bold text-[#9A6B10]">{faCout}</div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="text-xs font-mono font-bold text-noir-ochre">
                  IC 7483: 4-BIT ADDER / SUBTRACTOR MODE PIN (M)
                </div>
                <p className="text-xs text-noir-ash leading-relaxed">
                  How does a single IC 7483 chip do both Addition and Subtraction? By wiring <strong>4 EX-OR gates (IC 7486)</strong> to the B inputs with a Mode control line <code className="text-noir-bone">M</code>:
                </p>
                <ul className="text-xs text-noir-bone space-y-1.5 font-mono pl-4 list-disc">
                  <li>
                    <strong>M = 0 (Addition Mode):</strong> <code className="text-[#1B6B46]">B ⊕ 0 = B</code> and <code className="text-[#1B6B46]">Cin = 0</code> → Computes <strong>A + B</strong>.
                  </li>
                  <li>
                    <strong>M = 1 (Subtraction Mode):</strong> <code className="text-[#9A6B10]">B ⊕ 1 = B&apos;</code> (1&apos;s comp) and <code className="text-[#9A6B10]">Cin = 1</code> (+1) → Computes <strong>A + 2&apos;s Comp(B) = A − B</strong>!
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 3.2 Interactive 4:1 Multiplexer (MUX) & 1:4 Demultiplexer (DEMUX) */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3.2 // DATA ROUTING: 4:1 MULTIPLEXER (DATA SELECTOR) &amp; 1:4 DEMUX
            </div>
            <h3 className="font-display text-base sm:text-xl font-bold text-noir-bone">
              The Railway Track Switch: 4 Inputs → 2 Select Lines (<code className="text-noir-ochre">S₁, S₀</code>) → 1 Output
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
              <div className="p-4 bg-noir-bg border-2 border-noir-bone space-y-3">
                <div className="text-xs font-bold text-noir-ochre">
                  SELECT LINES (S₁ S₀) PICK WHICH CHANNEL CONNECTS TO Y:
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMuxS1(muxS1 === 0 ? 1 : 0)}
                    className="min-h-[44px] p-2 bg-noir-bone text-noir-bg font-bold text-xs"
                  >
                    Select S₁ = {muxS1}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuxS0(muxS0 === 0 ? 1 : 0)}
                    className="min-h-[44px] p-2 bg-noir-bone text-noir-bg font-bold text-xs"
                  >
                    Select S₀ = {muxS0}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {muxInputs.map((val, idx) => {
                    const isPicked = idx === muxSelectedChannel;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setMuxInputs((prev) =>
                            prev.map((v, i) => (i === idx ? (v === 1 ? 0 : 1) : v))
                          )
                        }
                        className={`min-h-[54px] p-2 border-2 text-center ${
                          isPicked
                            ? "bg-[#1B6B46] text-white border-[#1B6B46] font-bold"
                            : "bg-noir-surface text-noir-bone border-noir-border"
                        }`}
                      >
                        <div className="text-[10px]">D{idx}</div>
                        <div className="text-base">{val}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-4 bg-noir-bg border border-noir-border flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#1E5680]">
                    ACTIVE ROUTE: S₁S₀ = {muxS1}
                    {muxS0} → CHANNEL D{muxSelectedChannel}
                  </div>
                  <p className="text-xs text-noir-ash font-sans leading-relaxed">
                    Boolean Equation:{" "}
                    <code className="font-mono text-noir-bone">
                      Y = S₁&apos;S₀&apos;D₀ + S₁&apos;S₀D₁ + S₁S₀&apos;D₂ + S₁S₀D₃
                    </code>
                  </p>
                </div>
                <div className="p-3 bg-noir-surface border-2 border-noir-bone text-center">
                  <div className="text-[10px] text-noir-dim">
                    MULTIPLEXER OUTPUT (Y = D{muxSelectedChannel})
                  </div>
                  <div className="text-2xl font-bold text-[#1B6B46]">{muxY}</div>
                </div>
              </div>
            </div>
          </div>

          {/* 3.3 Encoders, Decoders (IC 7447 7-Segment & IC 74138) & Comparators */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-3">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3.3 // ENCODERS, DECODERS (IC 7447 / IC 74138) &amp; COMPARATORS
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1.5">
                <div className="font-mono font-bold text-noir-bone">
                  1. Decimal-to-BCD Encoder (IC 74147)
                </div>
                <p className="text-noir-ash leading-relaxed">
                   sits beneath calculator keypads: when you press key <strong>7</strong>, it encodes that physical button press into the 4-bit BCD code <code className="text-noir-bone">0111</code>.
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1.5">
                <div className="font-mono font-bold text-noir-bone">
                  2. BCD-to-7-Segment Decoder (IC 7447)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  Takes 4-bit BCD input (<code className="text-noir-bone">A,B,C,D</code>) and drives 7 active-low LED segments (<code className="text-noir-bone">a,b,c,d,e,f,g</code>) on a Common-Anode 7-segment display.
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1.5">
                <div className="font-mono font-bold text-noir-bone">
                  3. Magnitude Comparator (IC 7485)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  Compares two binary words A and B and outputs three hardware flags: <code className="text-noir-bone">A &gt; B</code>, <code className="text-noir-bone">A = B</code> (via XNOR gates), and <code className="text-noir-bone">A &lt; B</code>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ELC-114-PR BREADBOARD PRACTICAL LAB */}
      {activeTab === "practical" && (
        <div className="space-y-6">
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
                ELC-114-PR // SATURDAY 12:30–3:30 PM • BATCH B2 • NEW ED. BUILDING
              </span>
              <span className="px-2 py-0.5 bg-[#1B6B46]/15 text-[#1B6B46] text-[10px] font-mono font-bold">
                14-PIN DIP IC GOLDEN RULES
              </span>
            </div>

            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Breadboard Survival Rules &amp; 8 Official Lab Experiments
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-mono font-bold text-[#A82835]">
                  RULE 1: PIN 7 = GND, PIN 14 = +5V VCC
                </div>
                <p className="text-noir-ash">
                  Count counter-clockwise (U-shape) from the U-notch on the left. Never swap Pin 7 and Pin 14 or the silicon chip will burn instantly!
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-mono font-bold text-[#1E5680]">
                  RULE 2: IC 7402 (NOR) PINOUT TRAP
                </div>
                <p className="text-noir-ash">
                  Standard gates (7400, 7408, 7432, 7486) use <strong>Pins 1 &amp; 2 = Inputs, Pin 3 = Output</strong>. Only <strong>IC 7402 (NOR)</strong> is reversed: <strong>Pins 2 &amp; 3 = Inputs, Pin 1 = Output</strong>!
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-mono font-bold text-[#1B6B46]">
                  RULE 3: NEVER LEAVE TTL INPUTS FLOATING
                </div>
                <p className="text-noir-ash">
                  An unconnected TTL input pin acts as an antenna and floats to Logic HIGH (1). Always tie unused test pins cleanly to 0V (GND) or +5V.
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-noir-bg border-b border-noir-border text-left">
                    <th className="p-2.5 border border-noir-border">Exp #</th>
                    <th className="p-2.5 border border-noir-border">Practical Experiment Title</th>
                    <th className="p-2.5 border border-noir-border">ICs Required</th>
                    <th className="p-2.5 border border-noir-border">Viva Defense Key</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      no: "01",
                      title: "Verification of Truth Tables of Basic & Universal Logic Gates",
                      ics: "7400, 7402, 7404, 7408, 7432, 7486",
                      viva: "NAND & NOR are universal because any Boolean function can be built using only one type.",
                    },
                    {
                      no: "02",
                      title: "Binary to Gray & Gray to Binary Code Converter",
                      ics: "IC 7486 (Quad 2-Input XOR)",
                      viva: "G3 = B3, G2 = B3⊕B2, G1 = B2⊕B1, G0 = B1⊕B0. Eliminates multi-bit sensor glitches.",
                    },
                    {
                      no: "03",
                      title: "Half Adder and Full Adder Using Basic & Universal Gates",
                      ics: "IC 7486, IC 7408, IC 7432 / IC 7400",
                      viva: "Half Adder requires 5 NAND gates; Full Adder requires 9 NAND gates.",
                    },
                    {
                      no: "04",
                      title: "4-Bit Binary Parallel Adder & Subtractor",
                      ics: "IC 7483 (4-Bit Adder) + IC 7486 (XOR)",
                      viva: "Mode M=0 adds (A+B); Mode M=1 complements B and sets Cin=1 for 2's complement subtraction.",
                    },
                    {
                      no: "05",
                      title: "4-Bit Even/Odd Parity Generator and Checker",
                      ics: "IC 7486 / IC 74180",
                      viva: "XOR tree counts whether total number of 1s is odd or even to catch single-bit wire flips.",
                    },
                    {
                      no: "06",
                      title: "Verification of 4:1 Multiplexer & 1:4 Demultiplexer",
                      ics: "IC 74153 (MUX) / IC 74139 (DEMUX)",
                      viva: "MUX is Many-to-One (parallel-to-serial); DEMUX is One-to-Many distributor.",
                    },
                    {
                      no: "07",
                      title: "BCD to 7-Segment LED Display Decoder",
                      ics: "IC 7447 + Common Anode 7-Seg Display",
                      viva: "IC 7447 has active-low outputs (a..g) that sink current to light up Common-Anode LEDs.",
                    },
                    {
                      no: "08",
                      title: "Decimal-to-BCD Priority Encoder Verification",
                      ics: "IC 74147",
                      viva: "If two keys are pressed at once, Priority Encoder outputs the binary code of the highest number.",
                    },
                  ].map((exp) => (
                    <tr key={exp.no} className="border-b border-noir-border">
                      <td className="p-2.5 border border-noir-border font-bold text-noir-ochre">
                        EXP {exp.no}
                      </td>
                      <td className="p-2.5 border border-noir-border font-bold text-noir-bone">
                        {exp.title}
                      </td>
                      <td className="p-2.5 border border-noir-border text-[#1E5680]">
                        {exp.ics}
                      </td>
                      <td className="p-2.5 border border-noir-border font-sans text-noir-ash">
                        {exp.viva}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
