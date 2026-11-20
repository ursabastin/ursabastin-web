"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Cpu, Minus, Plus } from "lucide-react";

const PRESETS: { d1: number; d2: number; label: string }[] = [
  { d1: 5, d2: 7, label: "5 + 7" },
  { d1: 8, d2: 7, label: "8 + 7" },
  { d1: 9, d2: 9, label: "9 + 9" },
  { d1: 4, d2: 5, label: "4 + 5" },
];

const ALL_4BIT_STATES = Array.from({ length: 16 }, (_, n) => ({
  dec: n,
  bin: n.toString(2).padStart(4, "0"),
  isValid: n <= 9,
}));

export default function BcdAdderLab() {
  const [d1, setD1] = useState<number>(5);
  const [d2, setD2] = useState<number>(7);

  const bcd1 = d1.toString(2).padStart(4, "0");
  const bcd2 = d2.toString(2).padStart(4, "0");

  const sumDec = d1 + d2;
  const rawCarry = sumDec >= 16 ? 1 : 0;
  const raw4Val = sumDec & 15;
  const raw4Bit = raw4Val.toString(2).padStart(4, "0");
  const rawBinDisplay = rawCarry ? `1 ${raw4Bit}` : raw4Bit;

  // Illegal State occurs whenever sum > 9 (includes 1010..1111 AND Carry=1 cases 16..18)
  const needsCorrection = sumDec > 9;
  const tensBcd = Math.floor(sumDec / 10).toString(2).padStart(4, "0");
  const onesBcd = (sumDec % 10).toString(2).padStart(4, "0");
  const finalBcd = needsCorrection ? `${tensBcd} ${onesBcd}` : `0000 ${raw4Bit}`;

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="space-y-1 border-b border-noir-border pb-3">
        <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
          STATION 1 {"//"} BCD (8421 CODE) &amp; THE &ldquo;+6&rdquo; DISPLAY ENGINE
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
          Feeding Human Decimal Digits to 7-Segment LED Displays
        </h3>
      </div>

      {/* 1. Mental Model: Pure Binary vs BCD */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold text-[#A82835] uppercase">
              PURE BINARY • (35)₁₀
            </span>
            <span className="text-noir-dim">RAW CPU FORMAT</span>
          </div>
          <div className="p-2.5 bg-noir-surface border border-noir-border font-mono text-sm sm:text-base font-bold text-noir-bone tracking-widest text-center">
            (100011)<sub>2</sub>
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Great for arithmetic inside the CPU, annoying for LED displays—you cannot slice{" "}
            <code className="font-mono text-noir-bone">100011</code> in half to pull out{" "}
            <strong>3</strong> and <strong>5</strong>.
          </p>
        </div>

        <div className="p-3.5 bg-noir-bg border-2 border-[#1B6B46] space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold text-[#1B6B46] uppercase">
              8421 BCD CODE • (35)₁₀
            </span>
            <span className="text-noir-dim">4-BIT PER DIGIT</span>
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-center">
            <div className="p-2 bg-noir-surface border border-[#1B6B46]/50">
              <div className="text-sm sm:text-base font-bold text-[#1E5680] tracking-widest">
                0011
              </div>
              <div className="text-[11px] font-bold text-[#1B6B46] border-t border-noir-border mt-1 pt-0.5">
                Tens Digit → 3
              </div>
            </div>
            <div className="p-2 bg-noir-surface border border-[#1B6B46]/50">
              <div className="text-sm sm:text-base font-bold text-[#1E5680] tracking-widest">
                0101
              </div>
              <div className="text-[11px] font-bold text-[#1B6B46] border-t border-noir-border mt-1 pt-0.5">
                Ones Digit → 5
              </div>
            </div>
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Each decimal digit gets its own independent 4-bit (<strong>8-4-2-1</strong>) nibble, wiring cleanly to separate 7-segment display digits.
          </p>
        </div>
      </div>

      {/* 2. Valid vs Illegal States Spectrum (0000 to 1111) */}
      <div className="p-3.5 bg-noir-bg border border-noir-border space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-wider">
            4-BIT STATE SPECTRUM (0000 – 1111)
          </span>
          <div className="flex flex-wrap gap-3 text-[10px] font-mono font-bold">
            <span className="text-[#1B6B46]">● 0000–1001: VALID BCD (10 STATES)</span>
            <span className="text-[#9A6B10]">▲ 1010–1111: ILLEGAL STATES (6 STATES)</span>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 font-mono text-[10px]">
          {ALL_4BIT_STATES.map((st) => {
            const isRawMatch = !rawCarry && st.dec === raw4Val;
            return (
              <div
                key={st.dec}
                className={`p-1.5 border text-center transition-all ${
                  isRawMatch
                    ? "ring-2 ring-noir-bone border-noir-bone font-bold"
                    : "border-noir-border"
                } ${
                  st.isValid
                    ? "bg-[#1B6B46]/10 text-[#1B6B46]"
                    : "bg-[#9A6B10]/15 text-[#9A6B10]"
                }`}
              >
                <div className="font-bold tracking-wider">{st.bin}</div>
                <div className="text-[9px] opacity-85">
                  {st.isValid ? st.dec : `${st.dec} ✕`}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-noir-ash leading-relaxed">
          <strong>Exam Keyword Note:</strong> Four bits can represent 16 patterns, but decimal only uses 0–9. If a 4-bit calculation lands in the 6{" "}
          <strong className="text-noir-bone">Illegal States</strong> (
          <code className="font-mono">1010</code> to{" "}
          <code className="font-mono">1111</code>) or overflows with Carry = 1, the hardware treats it as wrong until we add{" "}
          <strong className="text-noir-bone">+6 Correction</strong>.
        </p>
      </div>

      {/* 3. Interactive BCD Adder & +6 Correction Engine */}
      <div className="p-3.5 sm:p-4 bg-noir-bg border-2 border-noir-bone space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              INTERACTIVE BCD ADDER &amp; &ldquo;+6 CORRECTION&rdquo; SIMULATOR
            </div>
            <div className="text-xs font-mono text-noir-ash">
              Add any two single-digit BCD numbers (0–9) to watch the hardware detector work.
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setD1(p.d1);
                  setD2(p.d2);
                }}
                className={`min-h-[40px] px-3 py-1.5 border text-[10px] font-mono font-bold transition-colors ${
                  d1 === p.d1 && d2 === p.d2
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Digit Steppers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 bg-noir-surface border border-noir-border flex items-center justify-between gap-2">
            <div>
              <div className="text-[9px] font-mono text-noir-dim uppercase">DIGIT A (0–9)</div>
              <div className="font-mono text-lg font-bold text-noir-bone">
                {d1} <span className="text-xs text-[#1E5680]">({bcd1})</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setD1((v) => Math.max(0, v - 1))}
                aria-label="Decrease Digit A"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-noir-bg border border-noir-border hover:border-noir-bone font-mono font-bold text-noir-bone"
              >
                <Minus size={14} />
              </button>
              <button
                type="button"
                onClick={() => setD1((v) => Math.min(9, v + 1))}
                aria-label="Increase Digit A"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-noir-bone text-noir-bg hover:bg-noir-ochre font-mono font-bold"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div className="p-3 bg-noir-surface border border-noir-border flex items-center justify-between gap-2">
            <div>
              <div className="text-[9px] font-mono text-noir-dim uppercase">DIGIT B (0–9)</div>
              <div className="font-mono text-lg font-bold text-noir-bone">
                {d2} <span className="text-xs text-[#1E5680]">({bcd2})</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setD2((v) => Math.max(0, v - 1))}
                aria-label="Decrease Digit B"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-noir-bg border border-noir-border hover:border-noir-bone font-mono font-bold text-noir-bone"
              >
                <Minus size={14} />
              </button>
              <button
                type="button"
                onClick={() => setD2((v) => Math.min(9, v + 1))}
                aria-label="Increase Digit B"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center bg-noir-bone text-noir-bg hover:bg-noir-ochre font-mono font-bold"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Step-by-Step Hardware Adder Ladder */}
        <div className="p-3.5 bg-noir-surface border border-noir-border font-mono text-xs space-y-2.5 overflow-x-auto">
          <div className="flex items-center justify-between gap-2 min-w-[280px]">
            <span className="text-noir-dim">Step 1 (Add A + B):</span>
            <span className="font-bold text-noir-bone">
              {bcd1} + {bcd2}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 min-w-[280px]">
            <span className="text-noir-dim">Raw Binary Sum:</span>
            <span
              className="font-bold"
              style={{ color: needsCorrection ? "#A82835" : "#1B6B46" }}
            >
              {rawBinDisplay} (= {sumDec})
            </span>
          </div>

          {/* Step 2: Sum Detector Check */}
          <div
            className={`p-2.5 border flex items-center space-x-2 text-[11px] font-bold min-w-[280px] ${
              needsCorrection
                ? "bg-[#9A6B10]/15 border-[#9A6B10] text-[#A82835]"
                : "bg-[#1B6B46]/15 border-[#1B6B46] text-[#1B6B46]"
            }`}
          >
            {needsCorrection ? (
              <>
                <AlertTriangle size={14} className="shrink-0" />
                <span>
                  SUM &gt; 9{rawCarry ? " (CARRY = 1)" : ""}: ILLEGAL STATE DETECTED!
                </span>
              </>
            ) : (
              <>
                <CheckCircle2 size={14} className="shrink-0" />
                <span>SUM ≤ 9: VALID BCD — NO CORRECTION NEEDED</span>
              </>
            )}
          </div>

          {/* Step 3: +6 Correction Row */}
          {needsCorrection && (
            <div className="flex items-center justify-between gap-2 p-2 bg-noir-ochre-muted border border-noir-ochre text-noir-ochre font-bold min-w-[280px]">
              <span>Step 3 (+6 Correction):</span>
              <span>
                {rawBinDisplay} + 0110 (6)
              </span>
            </div>
          )}

          {/* Step 4: Final Two-Digit BCD Output */}
          <div className="pt-2 border-t-2 border-noir-bone flex flex-wrap items-center justify-between gap-2 min-w-[280px]">
            <span className="text-[10px] font-bold text-noir-dim uppercase">
              FINAL 2-DIGIT BCD OUTPUT:
            </span>
            <span className="text-sm sm:text-base font-extrabold text-[#1B6B46]">
              {finalBcd}{" "}
              <span className="text-xs text-noir-bone font-bold">
                = ({sumDec})₁₀
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Lab Connection Pill */}
      <div className="p-3 bg-noir-bg border border-noir-border flex items-center space-x-2 text-[11px] font-mono">
        <Cpu size={14} className="text-noir-ochre shrink-0" />
        <span className="font-bold text-noir-ochre uppercase">LAB CONNECTION:</span>
        <span className="text-noir-bone">
          Practical 7: IC 7447 BCD to 7-Segment Display Driver.
        </span>
      </div>
    </div>
  );
}
