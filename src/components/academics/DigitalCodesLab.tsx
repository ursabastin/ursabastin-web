"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Minus, Plus, RotateCcw } from "lucide-react";

type CodeTab = "bcd" | "gray" | "ascii";

function toBits(val: number, width: number): number[] {
  return Array.from({ length: width }, (_, i) => (val >> (width - 1 - i)) & 1);
}

function binaryToGray(val: number): number {
  return val ^ (val >> 1);
}

function hammingDistance(a: number, b: number, width: number): number {
  let diff = (a ^ b) & ((1 << width) - 1);
  let count = 0;
  while (diff) {
    count += diff & 1;
    diff >>= 1;
  }
  return count;
}

export default function DigitalCodesLab() {
  const [activeTab, setActiveTab] = useState<CodeTab>("bcd");

  // Tab 1: BCD State
  const [selectedNibble, setSelectedNibble] = useState<number>(10);
  const [bcdA, setBcdA] = useState<number>(7);
  const [bcdB, setBcdB] = useState<number>(8);

  // Tab 2: Gray Code State (4-bit: 0..15)
  const [grayVal, setGrayVal] = useState<number>(7);

  // Tab 3: ASCII & Parity State
  const [asciiChar, setAsciiChar] = useState<string>("A");
  const [parityMode, setParityMode] = useState<"even" | "odd">("even");
  const [flippedMask, setFlippedMask] = useState<number>(0);

  // BCD computations
  const rawBcdSum = bcdA + bcdB;
  const needsBcdFix = rawBcdSum > 9;
  const correctedSum = needsBcdFix ? rawBcdSum + 6 : rawBcdSum;
  const bcdTens = Math.floor(rawBcdSum / 10);
  const bcdOnes = rawBcdSum % 10;

  // Gray computations
  const binBits = toBits(grayVal, 4);
  const grayNum = binaryToGray(grayVal);
  const grayBits = toBits(grayNum, 4);
  const prevVal = (grayVal + 15) % 16;
  const nextVal = (grayVal + 1) % 16;

  // ASCII computations
  const safeChar = asciiChar.length > 0 ? asciiChar[0] : "A";
  const charCode = safeChar.charCodeAt(0) & 0x7f;
  const ascii7Bits = toBits(charCode, 7);
  const onesIn7 = ascii7Bits.reduce((s, b) => s + b, 0);
  const txParityBit =
    parityMode === "even" ? (onesIn7 % 2 === 0 ? 0 : 1) : onesIn7 % 2 === 0 ? 1 : 0;
  const txFrame8 = [txParityBit, ...ascii7Bits];
  const rxFrame8 = txFrame8.map((b, idx) => (flippedMask & (1 << (7 - idx)) ? b ^ 1 : b));
  const rxOnes = rxFrame8.reduce((s, b) => s + b, 0);
  const rxValid = parityMode === "even" ? rxOnes % 2 === 0 : rxOnes % 2 === 1;

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            LAB 1.2 // DIGITAL CODES
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            BCD (8421), Gray Code &amp; ASCII Parity
          </h3>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-3 sm:flex gap-1.5 shrink-0">
          {([
            { id: "bcd" as CodeTab, label: "BCD (8421)" },
            { id: "gray" as CodeTab, label: "GRAY CODE" },
            { id: "ascii" as CodeTab, label: "ASCII & PARITY" },
          ]).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-2.5 py-1.5 border text-[10px] font-mono font-bold transition-colors ${
                activeTab === tab.id
                  ? "bg-noir-bone text-noir-bg border-noir-bone"
                  : "bg-noir-bg border-noir-border text-noir-ash hover:border-noir-bone"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: BCD (8421) */}
      {activeTab === "bcd" && (
        <div className="space-y-4">
          {/* 16-State Nibble Matrix */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
              <span className="font-bold text-noir-dim uppercase tracking-wider">
                4-BIT NIBBLE VALIDITY MATRIX (CLICK ANY STATE)
              </span>
              <div className="flex items-center gap-3">
                <span className="text-[#1B6B46] font-bold">■ VALID (0000–1001)</span>
                <span className="text-[#A82835] font-bold">■ INVALID (1010–1111)</span>
              </div>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
              {Array.from({ length: 16 }, (_, n) => {
                const bits = toBits(n, 4).join("");
                const valid = n <= 9;
                const selected = selectedNibble === n;
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setSelectedNibble(n)}
                    className={`p-2 border text-center font-mono transition-colors ${
                      selected
                        ? "border-2 border-noir-bone bg-noir-ochre-muted"
                        : valid
                        ? "border-[#1B6B46]/40 bg-[#1B6B46]/10 hover:border-[#1B6B46]"
                        : "border-[#A82835]/40 bg-[#A82835]/10 hover:border-[#A82835]"
                    }`}
                  >
                    <div className="text-xs font-bold text-noir-bone">{bits}</div>
                    <div
                      className="text-[9px] font-bold mt-0.5"
                      style={{ color: valid ? "#1B6B46" : "#A82835" }}
                    >
                      {valid ? `DEC ${n}` : `INV (${n})`}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected nibble weight breakdown */}
            <div className="p-2.5 bg-noir-bg border border-noir-border flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
              <div>
                <span className="text-noir-dim">8-4-2-1 WEIGHTS FOR </span>
                <span className="font-bold text-noir-bone">
                  {toBits(selectedNibble, 4).join("")}
                </span>
                <span className="text-noir-ash ml-2">
                  = {toBits(selectedNibble, 4)
                    .map((b, i) => `${b}×${[8, 4, 2, 1][i]}`)
                    .join(" + ")}{" "}
                  = <strong>{selectedNibble}</strong>
                </span>
              </div>
              <span
                className="font-bold text-[10px] px-2 py-0.5 border border-noir-border bg-noir-surface"
                style={{ color: selectedNibble <= 9 ? "#1B6B46" : "#A82835" }}
              >
                {selectedNibble <= 9 ? "VALID BCD DIGIT" : "FORBIDDEN BCD STATE"}
              </span>
            </div>
          </div>

          {/* BCD Adder with +6 (0110) Correction */}
          <div className="p-3.5 sm:p-4 bg-noir-bg border border-noir-border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
                BCD ADDER &amp; +6 (0110) CORRECTION VISUALIZER
              </span>
              <div className="flex gap-1.5">
                {[
                  { a: 3, b: 4 },
                  { a: 7, b: 8 },
                  { a: 9, b: 9 },
                ].map((p) => (
                  <button
                    key={`${p.a}+${p.b}`}
                    type="button"
                    onClick={() => {
                      setBcdA(p.a);
                      setBcdB(p.b);
                    }}
                    className={`px-2 py-0.5 border text-[10px] font-mono font-bold ${
                      bcdA === p.a && bcdB === p.b
                        ? "bg-noir-bone text-noir-bg border-noir-bone"
                        : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                    }`}
                  >
                    {p.a} + {p.b}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="block space-y-1">
                <span className="text-[9px] font-bold text-noir-dim uppercase">
                  BCD DIGIT A (0–9)
                </span>
                <input
                  type="number"
                  min={0}
                  max={9}
                  value={bcdA}
                  onChange={(e) =>
                    setBcdA(Math.max(0, Math.min(9, Number(e.target.value) || 0)))
                  }
                  className="w-full px-2.5 py-1.5 bg-noir-surface border border-noir-border font-mono text-xs font-bold text-noir-bone"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[9px] font-bold text-noir-dim uppercase">
                  BCD DIGIT B (0–9)
                </span>
                <input
                  type="number"
                  min={0}
                  max={9}
                  value={bcdB}
                  onChange={(e) =>
                    setBcdB(Math.max(0, Math.min(9, Number(e.target.value) || 0)))
                  }
                  className="w-full px-2.5 py-1.5 bg-noir-surface border border-noir-border font-mono text-xs font-bold text-noir-bone"
                />
              </label>
            </div>

            <div className="p-3 bg-noir-surface border border-noir-border font-mono text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-noir-ash">Digit A ({bcdA}):</span>
                <span className="font-bold text-noir-bone">{toBits(bcdA, 4).join("")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-noir-ash">+ Digit B ({bcdB}):</span>
                <span className="font-bold text-noir-bone">{toBits(bcdB, 4).join("")}</span>
              </div>
              <div className="flex justify-between border-t border-noir-border pt-1.5">
                <span className="text-noir-ash">Raw Binary Sum ({rawBcdSum}):</span>
                <span
                  className="font-bold"
                  style={{ color: needsBcdFix ? "#A82835" : "#1B6B46" }}
                >
                  {toBits(rawBcdSum, 5).join("")}{" "}
                  {needsBcdFix ? "(> 9 • INVALID BCD)" : "(≤ 9 • VALID BCD)"}
                </span>
              </div>

              {needsBcdFix && (
                <>
                  <div className="flex justify-between text-noir-ochre font-bold">
                    <span>+ 6 Correction (Skip 6 forbidden states):</span>
                    <span>+ 00110</span>
                  </div>
                  <div className="flex justify-between border-t border-noir-border pt-1.5">
                    <span className="text-noir-ash">Corrected 5-Bit Binary:</span>
                    <span className="font-bold text-[#1B6B46]">
                      {toBits(correctedSum, 5).join("")}
                    </span>
                  </div>
                </>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-noir-bone pt-2">
                <span className="text-[10px] font-bold text-noir-dim uppercase">
                  FINAL PACKED BCD OUTPUT ({bcdTens}
                  {bcdOnes}):
                </span>
                <span className="font-bold text-sm text-[#1B6B46] tracking-wider">
                  {toBits(bcdTens, 4).join("")} {toBits(bcdOnes, 4).join("")}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: GRAY CODE */}
      {activeTab === "gray" && (
        <div className="space-y-4">
          {/* Interactive Bit Toggles + Stepper */}
          <div className="p-3 bg-noir-bg border border-noir-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-noir-dim uppercase mr-1">
                BINARY BITS (CLICK):
              </span>
              {binBits.map((bit, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setGrayVal((v) => v ^ (1 << (3 - i)))}
                  className={`w-8 h-8 border font-mono text-sm font-bold transition-colors ${
                    bit === 1
                      ? "bg-noir-bone text-noir-bg border-noir-bone"
                      : "bg-noir-surface border-noir-border text-noir-bone hover:border-noir-bone"
                  }`}
                >
                  {bit}
                </button>
              ))}
              <span className="text-xs font-mono text-noir-ash ml-2">
                = ({grayVal})₁₀
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setGrayVal((v) => (v + 15) % 16)}
                className="inline-flex items-center space-x-1 px-2.5 py-1 bg-noir-surface border border-noir-border text-[10px] font-mono font-bold hover:border-noir-bone"
              >
                <Minus size={11} />
                <span>STEP -1</span>
              </button>
              <button
                type="button"
                onClick={() => setGrayVal((v) => (v + 1) % 16)}
                className="inline-flex items-center space-x-1 px-2.5 py-1 bg-noir-bone text-noir-bg text-[10px] font-mono font-bold hover:bg-noir-ochre"
              >
                <Plus size={11} />
                <span>STEP +1</span>
              </button>
            </div>
          </div>

          {/* Visual SVG XOR Ladder */}
          <div className="border border-noir-border bg-noir-bg p-3 space-y-2">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              XOR LADDER CONVERTER: G₃ = B₃ • Gᵢ = Bᵢ₊₁ ⊕ Bᵢ
            </div>
            <svg
              viewBox="0 0 540 165"
              className="w-full h-auto block"
              role="img"
              aria-label="Binary to Gray Code XOR Ladder Schematic"
            >
              <rect x="2" y="2" width="536" height="161" fill="#F4F1E8" stroke="#CFCAC0" />
              {[0, 1, 2, 3].map((idx) => {
                const bx = 95 + idx * 115;
                const bitLabel = `B${3 - idx}`;
                const grayLabel = `G${3 - idx}`;
                const bVal = binBits[idx];
                const gVal = grayBits[idx];

                return (
                  <g key={idx}>
                    {/* Binary input box */}
                    <rect
                      x={bx - 24}
                      y="14"
                      width="48"
                      height="26"
                      fill="#ECE9DF"
                      stroke="#181816"
                      strokeWidth="1.4"
                    />
                    <text
                      x={bx}
                      y="31"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#181816"
                    >
                      {bitLabel}={bVal}
                    </text>

                    {/* Vertical wire down to Gate or Direct MSB */}
                    <line
                      x1={bx}
                      y1="40"
                      x2={bx}
                      y2={idx === 0 ? 116 : 68}
                      stroke="#1E5680"
                      strokeWidth="1.8"
                    />

                    {/* Horizontal tap from previous bit B_{i+1} to XOR gate */}
                    {idx > 0 && (
                      <>
                        <line
                          x1={bx - 115}
                          y1="52"
                          x2={bx - 16}
                          y2="52"
                          stroke="#9A6B10"
                          strokeWidth="1.6"
                        />
                        <line
                          x1={bx - 16}
                          y1="52"
                          x2={bx - 16}
                          y2="82"
                          stroke="#9A6B10"
                          strokeWidth="1.6"
                        />
                        <line
                          x1={bx - 16}
                          y1="82"
                          x2={bx - 14}
                          y2="82"
                          stroke="#9A6B10"
                          strokeWidth="1.6"
                        />
                        {/* XOR Gate Circle */}
                        <circle
                          cx={bx}
                          cy="82"
                          r="14"
                          fill="#E6DEC8"
                          stroke="#181816"
                          strokeWidth="1.6"
                        />
                        <text
                          x={bx}
                          y="87"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="700"
                          fontFamily="monospace"
                          fill="#181816"
                        >
                          ⊕
                        </text>
                        <line
                          x1={bx}
                          y1="96"
                          x2={bx}
                          y2="116"
                          stroke="#1B6B46"
                          strokeWidth="1.8"
                        />
                      </>
                    )}

                    {/* Direct wire label for MSB */}
                    {idx === 0 && (
                      <text
                        x={bx + 8}
                        y="86"
                        fontSize="9"
                        fontWeight="700"
                        fontFamily="monospace"
                        fill="#1E5680"
                      >
                        MSB DIRECT
                      </text>
                    )}

                    {/* Output Gray Bit Box */}
                    <rect
                      x={bx - 24}
                      y="116"
                      width="48"
                      height="28"
                      fill="rgba(27, 107, 70, 0.14)"
                      stroke="#1B6B46"
                      strokeWidth="1.5"
                    />
                    <text
                      x={bx}
                      y="134"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#1B6B46"
                    >
                      {grayLabel}={gVal}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Single-Bit Transition Table */}
          <div className="border border-noir-border bg-noir-bg overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px] border-collapse">
              <thead>
                <tr className="border-b border-noir-border bg-noir-card/60 text-[9px] text-noir-dim uppercase">
                  <th className="py-2 px-3">Step</th>
                  <th className="py-2 px-3">Decimal</th>
                  <th className="py-2 px-3">Binary</th>
                  <th className="py-2 px-3">Binary Δ Bits</th>
                  <th className="py-2 px-3">Gray Code</th>
                  <th className="py-2 px-3">Gray Δ Bits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-noir-border">
                {[
                  { label: "n - 1", val: prevVal, refVal: null as number | null },
                  { label: "n (CURR)", val: grayVal, refVal: prevVal },
                  { label: "n + 1", val: nextVal, refVal: grayVal },
                ].map((row) => {
                  const g = binaryToGray(row.val);
                  const binDelta =
                    row.refVal === null ? "—" : `${hammingDistance(row.val, row.refVal, 4)} bit(s)`;
                  const grayDelta =
                    row.refVal === null
                      ? "—"
                      : `${hammingDistance(g, binaryToGray(row.refVal), 4)} bit`;
                  const isCurr = row.label.includes("CURR");
                  return (
                    <tr
                      key={row.label}
                      className={isCurr ? "bg-noir-ochre-muted/60 font-bold" : ""}
                    >
                      <td className="py-1.5 px-3 text-noir-ash">{row.label}</td>
                      <td className="py-1.5 px-3 text-noir-bone">{row.val}</td>
                      <td className="py-1.5 px-3 text-[#1E5680]">
                        {toBits(row.val, 4).join("")}
                      </td>
                      <td className="py-1.5 px-3 text-[#A82835]">{binDelta}</td>
                      <td className="py-1.5 px-3 text-[#1B6B46] font-bold">
                        {toBits(g, 4).join("")}
                      </td>
                      <td className="py-1.5 px-3 text-[#1B6B46] font-bold">{grayDelta}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ASCII & PARITY */}
      {activeTab === "ascii" && (
        <div className="space-y-4">
          <div className="p-3 bg-noir-bg border border-noir-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <label
                htmlFor="ascii-input"
                className="text-[10px] font-bold text-noir-dim uppercase"
              >
                CHAR:
              </label>
              <input
                id="ascii-input"
                type="text"
                maxLength={1}
                value={asciiChar}
                onChange={(e) => {
                  setAsciiChar(e.target.value);
                  setFlippedMask(0);
                }}
                className="w-12 px-2 py-1 bg-noir-surface border border-noir-border text-center font-mono text-sm font-bold text-noir-bone"
              />
              <div className="flex gap-1">
                {["A", "a", "7", "@", "U"].map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      setAsciiChar(ch);
                      setFlippedMask(0);
                    }}
                    className={`px-2 py-1 border text-[10px] font-mono font-bold ${
                      safeChar === ch
                        ? "bg-noir-bone text-noir-bg border-noir-bone"
                        : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {(["even", "odd"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setParityMode(mode)}
                  className={`px-2.5 py-1 border text-[10px] font-mono font-bold uppercase ${
                    parityMode === mode
                      ? "bg-noir-bone text-noir-bg border-noir-bone"
                      : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                  }`}
                >
                  {mode} PARITY
                </button>
              ))}
            </div>
          </div>

          {/* 7-bit ASCII Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="p-2.5 bg-noir-bg border border-noir-border font-mono">
              <div className="text-[9px] text-noir-dim uppercase">DECIMAL</div>
              <div className="text-xs font-bold text-noir-bone mt-0.5">{charCode}</div>
            </div>
            <div className="p-2.5 bg-noir-bg border border-noir-border font-mono">
              <div className="text-[9px] text-noir-dim uppercase">HEXADECIMAL</div>
              <div className="text-xs font-bold text-noir-bone mt-0.5">
                0x{charCode.toString(16).toUpperCase().padStart(2, "0")}
              </div>
            </div>
            <div className="p-2.5 bg-noir-bg border border-noir-border font-mono">
              <div className="text-[9px] text-noir-dim uppercase">7-BIT ASCII</div>
              <div className="text-xs font-bold text-[#1E5680] mt-0.5">
                {ascii7Bits.join("")}
              </div>
            </div>
            <div className="p-2.5 bg-noir-bg border border-noir-border font-mono">
              <div className="text-[9px] text-noir-dim uppercase">
                PARITY BIT (P)
              </div>
              <div className="text-xs font-bold text-noir-ochre mt-0.5">
                {txParityBit} ({onesIn7} ones → {onesIn7 + txParityBit} total)
              </div>
            </div>
          </div>

          {/* Clickable 8-Bit Frame Channel Error Simulator */}
          <div className="p-3.5 bg-noir-bg border border-noir-border space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-bold text-noir-dim uppercase tracking-wider">
                8-BIT TRANSMITTED FRAME [P | b₆..b₀] — CLICK ANY BIT TO SIMULATE CHANNEL NOISE
              </span>
              {flippedMask !== 0 && (
                <button
                  type="button"
                  onClick={() => setFlippedMask(0)}
                  className="inline-flex items-center space-x-1 text-[10px] font-mono font-bold text-noir-ochre hover:underline"
                >
                  <RotateCcw size={10} />
                  <span>CLEAR NOISE</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-8 gap-1.5">
              {rxFrame8.map((bit, idx) => {
                const isParityPos = idx === 0;
                const isFlipped = (flippedMask & (1 << (7 - idx))) !== 0;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFlippedMask((m) => m ^ (1 << (7 - idx)))}
                    className={`p-2 border text-center font-mono transition-colors ${
                      isFlipped
                        ? "border-[#A82835] bg-[#A82835]/15 text-[#A82835]"
                        : isParityPos
                        ? "border-noir-ochre bg-noir-ochre-muted text-noir-bone"
                        : "border-noir-border bg-noir-surface text-noir-bone hover:border-noir-bone"
                    }`}
                  >
                    <div className="text-[8px] text-noir-dim">
                      {isParityPos ? "P" : `b${7 - idx}`}
                    </div>
                    <div className="text-sm font-bold mt-0.5">{bit}</div>
                  </button>
                );
              })}
            </div>

            {/* Receiver Parity Verification */}
            <div
              className={`p-2.5 border flex flex-wrap items-center justify-between gap-2 text-xs font-mono ${
                rxValid
                  ? "border-[#1B6B46]/50 bg-[#1B6B46]/10 text-[#1B6B46]"
                  : "border-[#A82835]/50 bg-[#A82835]/10 text-[#A82835]"
              }`}
            >
              <div className="inline-flex items-center space-x-1.5 font-bold">
                {rxValid ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                <span>
                  {rxValid
                    ? `PARITY VALID (${rxOnes} ones — matches ${parityMode.toUpperCase()})`
                    : `PARITY ERROR DETECTED (${rxOnes} ones — expected ${parityMode.toUpperCase()})`}
                </span>
              </div>
              <span className="text-[10px]">
                {flippedMask === 0 ? "CLEAN CHANNEL" : "BIT CORRUPTION INJECTED"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
