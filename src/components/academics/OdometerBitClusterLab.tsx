"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";

const SYSTEM_CARDS = [
  {
    radix: 10,
    name: "Decimal",
    digits: "0 – 9",
    weights: "1, 10, 100, 1000… (powers of 10)",
    exampleVal: "25",
    note: "Everyday human counting system based on ten fingers. Natural for people, impractical directly inside transistor hardware.",
  },
  {
    radix: 2,
    name: "Binary",
    digits: "0, 1",
    weights: "1, 2, 4, 8, 16, 32… (powers of 2)",
    exampleVal: "11001",
    note: "Native computer language matching physical transistor switches (0 = OFF, 1 = ON). Exact for machines, long for humans.",
  },
  {
    radix: 8,
    name: "Octal",
    digits: "0 – 7 (8 & 9 do not exist)",
    weights: "1, 8, 64, 512… (powers of 8)",
    exampleVal: "31",
    note: "Compact shorthand for binary because 2³ = 8: every 3 bits pack cleanly into 1 octal digit.",
  },
  {
    radix: 16,
    name: "Hexadecimal",
    digits: "0 – 9, A (10) – F (15)",
    weights: "1, 16, 256, 4096… (powers of 16)",
    exampleVal: "19",
    note: "Compact programmer shorthand because 2⁴ = 16: every 4-bit nibble equals 1 Hex digit, so 1 byte = 2 Hex digits.",
  },
];

const MILESTONES = [
  { val: 7, label: "7 (Pre-Octal Roll)" },
  { val: 8, label: "8 → (10)₈" },
  { val: 10, label: "10 → (A)₁₆" },
  { val: 15, label: "15 → (F)₁₆" },
  { val: 16, label: "16 → (10)₁₆" },
  { val: 31, label: "31 (Max 5-bit)" },
];

export default function OdometerBitClusterLab() {
  const [value, setValue] = useState<number>(7);
  const [showRefTable, setShowRefTable] = useState<boolean>(false);

  const clamped = Math.max(0, Math.min(31, value));
  const bin5 = clamped.toString(2).padStart(5, "0");
  const bin6 = clamped.toString(2).padStart(6, "0");
  const bin8 = clamped.toString(2).padStart(8, "0");
  const octStr = clamped.toString(8);
  const hexStr = clamped.toString(16).toUpperCase();

  const octalClusters = useMemo(() => {
    return [bin6.slice(0, 3), bin6.slice(3, 6)].map((bits) => ({
      bits,
      digit: parseInt(bits, 2).toString(8),
    }));
  }, [bin6]);

  const hexNibbles = useMemo(() => {
    return [bin8.slice(0, 4), bin8.slice(4, 8)].map((bits) => ({
      bits,
      digit: parseInt(bits, 2).toString(16).toUpperCase(),
    }));
  }, [bin8]);

  const callout = useMemo(() => {
    if (clamped === 7) {
      return {
        tag: "OCTAL THRESHOLD (7)",
        color: "#9A6B10",
        body: (
          <>
            You are at the highest single digit in Octal: <strong>(7)₈</strong>. Click{" "}
            <strong>+1</strong> to see why Octal jumps straight from <strong>7 → 10</strong> (digits 8 and 9 do not exist in Base 8).
          </>
        ),
      };
    }
    if (clamped === 8) {
      return {
        tag: "OCTAL ROLLOVER: 7 → 10",
        color: "#1B6B46",
        body: (
          <>
            <strong>(8)₁₀ = (10)₈</strong>! Because Octal only has digits 0–7, adding 1 to{" "}
            <strong>7</strong> resets the ones column to 0 and carries 1 into the 8s place (1×8¹ + 0×8⁰ = 8).
          </>
        ),
      };
    }
    if (clamped >= 10 && clamped <= 15) {
      return {
        tag: `HEXADECIMAL LETTER: ${clamped} = ${hexStr}`,
        color: "#1E5680",
        body: (
          <>
            Decimal <strong>{clamped}</strong> fits inside a single Hexadecimal column using letter{" "}
            <strong>{hexStr}</strong> (since Hex defines A=10, B=11, C=12, D=13, E=14, F=15 to avoid two-digit ambiguity).
          </>
        ),
      };
    }
    if (clamped === 16) {
      return {
        tag: "HEX ROLLOVER: F → 10",
        color: "#1B6B46",
        body: (
          <>
            <strong>(16)₁₀ = (10)₁₆</strong>! After reaching the maximum single Hex symbol{" "}
            <strong>F (15)</strong>, adding 1 rolls over to the 16s column (1×16¹ + 0×16⁰ = 16).
          </>
        ),
      };
    }
    return {
      tag: `EQUIVALENT VALUE: (${clamped})₁₀`,
      color: "#4E4C46",
      body: (
        <>
          All four odometers show the <strong>exact same physical count</strong> ({clamped} items) written in four different radices. Notice how Binary takes 5 bits while Hexadecimal compresses it into just{" "}
          {hexStr.length} character{hexStr.length > 1 ? "s" : ""}.
        </>
      ),
    };
  }, [clamped, hexStr]);

  return (
    <div className="space-y-5">
      {/* Part A (SHOW FIRST): Interactive Live Odometer (0–31) & SVG Bit Compression */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              LAB 2A // LIVE 4-BASE ODOMETER (0 – 31) &amp; BIT COMPRESSION
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
              Watch Binary, Octal &amp; Hexadecimal Count Together
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setValue((v) => Math.max(0, v - 1))}
              className="min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 bg-noir-bg border border-noir-border hover:border-noir-bone text-xs font-mono font-bold text-noir-bone inline-flex items-center justify-center space-x-1 transition-colors"
            >
              <Minus size={13} />
              <span>STEP −1</span>
            </button>
            <button
              type="button"
              onClick={() => setValue((v) => Math.min(31, v + 1))}
              className="min-h-[44px] sm:min-h-0 px-3 py-2 sm:py-1.5 bg-noir-bone text-noir-bg hover:bg-noir-ochre text-xs font-mono font-bold inline-flex items-center justify-center space-x-1 transition-colors"
            >
              <Plus size={13} />
              <span>STEP +1</span>
            </button>
          </div>
        </div>

        {/* Slider & Milestone Chips */}
        <div className="p-3 sm:p-4 bg-noir-bg border border-noir-border space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <label htmlFor="odometer-slider" className="font-bold text-noir-bone uppercase">
              PHYSICAL ITEM COUNT (0 – 31)
            </label>
            <span className="font-bold text-noir-ochre">{clamped}</span>
          </div>

          <input
            id="odometer-slider"
            type="range"
            min={0}
            max={31}
            value={clamped}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full accent-[#9A6B10] cursor-pointer"
          />

          <div className="flex flex-wrap gap-1.5">
            {MILESTONES.map((m) => (
              <button
                key={m.val}
                type="button"
                onClick={() => setValue(m.val)}
                className={`min-h-[36px] px-2.5 py-1 border text-[10px] font-mono font-bold transition-colors ${
                  clamped === m.val
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Simultaneous Odometer Displays with Rollover / Hex Emphasis */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="p-3 bg-noir-bg border border-noir-border font-mono space-y-1">
            <div className="text-[9px] text-noir-dim tracking-wider uppercase">
              DECIMAL (r = 10)
            </div>
            <div className="text-lg sm:text-xl font-bold text-noir-bone">
              ({clamped})<sub>10</sub>
            </div>
          </div>

          <div className="p-3 bg-noir-bg border border-[#1E5680]/50 font-mono space-y-1">
            <div className="text-[9px] text-[#1E5680] font-bold tracking-wider uppercase">
              BINARY (r = 2)
            </div>
            <div className="text-lg sm:text-xl font-bold text-[#1E5680] tracking-wider">
              ({bin5})<sub>2</sub>
            </div>
          </div>

          <div
            className={`p-3 bg-noir-bg border font-mono space-y-1 transition-all ${
              clamped === 8
                ? "border-[#1B6B46] ring-2 ring-[#1B6B46]/35 bg-[#1B6B46]/5"
                : "border-[#1B6B46]/50"
            }`}
          >
            <div className="flex items-center justify-between gap-1 text-[9px] text-[#1B6B46] font-bold tracking-wider uppercase">
              <span>OCTAL (r = 8)</span>
              {clamped === 8 && (
                <span className="px-1 py-0.5 bg-[#1B6B46] text-[#F4F1E8] text-[8px] animate-pulse">
                  7 → (10)₈!
                </span>
              )}
            </div>
            <div className="text-lg sm:text-xl font-bold text-[#1B6B46]">
              ({octStr})<sub>8</sub>
            </div>
          </div>

          <div
            className={`p-3 bg-noir-bg border font-mono space-y-1 transition-all ${
              clamped >= 10 && clamped <= 16
                ? "border-noir-ochre ring-2 ring-[#9A6B10]/35 bg-noir-ochre-muted/50"
                : "border-noir-ochre"
            }`}
          >
            <div className="flex items-center justify-between gap-1 text-[9px] text-noir-ochre font-bold tracking-wider uppercase">
              <span>HEX (r = 16)</span>
              {clamped >= 10 && clamped <= 15 && (
                <span className="px-1 py-0.5 bg-noir-ochre text-[#F4F1E8] text-[8px] animate-pulse">
                  HEX {hexStr} = {clamped}
                </span>
              )}
              {clamped === 16 && (
                <span className="px-1 py-0.5 bg-[#1B6B46] text-[#F4F1E8] text-[8px] animate-pulse">
                  F → (10)₁₆!
                </span>
              )}
            </div>
            <div className="text-lg sm:text-xl font-bold text-noir-ochre">
              ({hexStr})<sub>16</sub>
            </div>
          </div>
        </div>

        {/* Dynamic Plain-English Rollover Callout */}
        <div
          className="p-3 bg-noir-bg border-l-4 border border-noir-border space-y-1 text-xs"
          style={{ borderLeftColor: callout.color }}
        >
          <div
            className="text-[10px] font-mono font-bold uppercase tracking-wider"
            style={{ color: callout.color }}
          >
            {callout.tag}
          </div>
          <p className="text-noir-bone leading-relaxed">{callout.body}</p>
        </div>

        {/* Live SVG Bit Compression Folding Diagrams (Mobile-Large Dual Panel) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {/* Diagram 1: 3 Bits Fold -> 1 Octal Digit */}
          <div className="p-3 bg-noir-bg border border-noir-border space-y-2">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
              <span className="font-bold text-[#1B6B46] uppercase">
                BIT COMPRESSION • 3 BITS → 1 OCTAL
              </span>
              <span className="text-noir-dim">2³ = 8</span>
            </div>

            <svg
              viewBox="0 0 320 155"
              className="w-full h-auto block"
              role="img"
              aria-label="Live bit compression diagram folding two groups of 3 binary bits into octal digits"
            >
              <rect
                x="3"
                y="3"
                width="314"
                height="149"
                fill="#F4F1E8"
                stroke="#CFCAC0"
                strokeWidth="1"
              />
              <text
                x="160"
                y="19"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="monospace"
                fill="#4E4C46"
              >
                GROUP 3 BITS FROM RIGHT (4 • 2 • 1 WEIGHTS)
              </text>

              {/* High 3 bits: x = 20, 56, 92 */}
              {octalClusters[0].bits.split("").map((b, i) => {
                const bx = 20 + i * 36;
                return (
                  <g key={`oct-h-${i}`}>
                    <rect
                      x={bx}
                      y="27"
                      width="32"
                      height="28"
                      fill={b === "1" ? "rgba(30, 86, 128, 0.14)" : "#ECE9DF"}
                      stroke="#1E5680"
                      strokeWidth="1.4"
                    />
                    <text
                      x={bx + 16}
                      y="46"
                      textAnchor="middle"
                      fontSize="13.5"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#1E5680"
                    >
                      {b}
                    </text>
                  </g>
                );
              })}

              {/* Low 3 bits: x = 196, 232, 268 */}
              {octalClusters[1].bits.split("").map((b, i) => {
                const bx = 196 + i * 36;
                return (
                  <g key={`oct-l-${i}`}>
                    <rect
                      x={bx}
                      y="27"
                      width="32"
                      height="28"
                      fill={b === "1" ? "rgba(30, 86, 128, 0.14)" : "#ECE9DF"}
                      stroke="#1E5680"
                      strokeWidth="1.4"
                    />
                    <text
                      x={bx + 16}
                      y="46"
                      textAnchor="middle"
                      fontSize="13.5"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#1E5680"
                    >
                      {b}
                    </text>
                  </g>
                );
              })}

              {/* Folding Funnel Brackets */}
              <path d="M 22 59 L 22 68 L 122 68 L 122 59" fill="none" stroke="#1B6B46" strokeWidth="1.6" />
              <line x1="72" y1="68" x2="72" y2="85" stroke="#1B6B46" strokeWidth="1.8" />
              <polygon points="72,91 67,83 77,83" fill="#1B6B46" />

              <path d="M 198 59 L 198 68 L 298 68 L 298 59" fill="none" stroke="#1B6B46" strokeWidth="1.6" />
              <line x1="248" y1="68" x2="248" y2="85" stroke="#1B6B46" strokeWidth="1.8" />
              <polygon points="248,91 243,83 253,83" fill="#1B6B46" />

              <text x="160" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#1B6B46">
                FOLD ×3
              </text>

              {/* Output Octal Digit Pills */}
              <rect
                x="42"
                y="93"
                width="60"
                height="34"
                fill="rgba(27, 107, 70, 0.12)"
                stroke="#1B6B46"
                strokeWidth="1.8"
              />
              <text x="72" y="116" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="monospace" fill="#1B6B46">
                {octalClusters[0].digit}
              </text>

              <rect
                x="218"
                y="93"
                width="60"
                height="34"
                fill="rgba(27, 107, 70, 0.12)"
                stroke="#1B6B46"
                strokeWidth="1.8"
              />
              <text x="248" y="116" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="monospace" fill="#1B6B46">
                {octalClusters[1].digit}
              </text>

              <text x="160" y="145" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#181816">
                ({bin6})
                <tspan baselineShift="sub" fontSize="8">2</tspan>
                {" = "}({octStr})
                <tspan baselineShift="sub" fontSize="8">8</tspan>
              </text>
            </svg>
          </div>

          {/* Diagram 2: 4 Bits Fold -> 1 Hex Nibble */}
          <div className="p-3 bg-noir-bg border border-noir-border space-y-2">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
              <span className="font-bold text-noir-ochre uppercase">
                BIT COMPRESSION • 4 BITS → 1 HEX NIBBLE
              </span>
              <span className="text-noir-dim">2⁴ = 16</span>
            </div>

            <svg
              viewBox="0 0 320 155"
              className="w-full h-auto block"
              role="img"
              aria-label="Live bit compression diagram folding two 4-bit nibbles into hexadecimal digits"
            >
              <rect
                x="3"
                y="3"
                width="314"
                height="149"
                fill="#F4F1E8"
                stroke="#CFCAC0"
                strokeWidth="1"
              />
              <text
                x="160"
                y="19"
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="monospace"
                fill="#4E4C46"
              >
                8 BITS (1 BYTE) = TWO 4-BIT NIBBLES (8 • 4 • 2 • 1)
              </text>

              {/* Upper Nibble: x = 14, 46, 78, 110 */}
              {hexNibbles[0].bits.split("").map((b, i) => {
                const bx = 14 + i * 32;
                return (
                  <g key={`hex-u-${i}`}>
                    <rect
                      x={bx}
                      y="27"
                      width="28"
                      height="28"
                      fill={b === "1" ? "rgba(30, 86, 128, 0.14)" : "#ECE9DF"}
                      stroke="#1E5680"
                      strokeWidth="1.4"
                    />
                    <text
                      x={bx + 14}
                      y="46"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#1E5680"
                    >
                      {b}
                    </text>
                  </g>
                );
              })}

              {/* Lower Nibble: x = 182, 214, 246, 278 */}
              {hexNibbles[1].bits.split("").map((b, i) => {
                const bx = 182 + i * 32;
                return (
                  <g key={`hex-l-${i}`}>
                    <rect
                      x={bx}
                      y="27"
                      width="28"
                      height="28"
                      fill={b === "1" ? "rgba(30, 86, 128, 0.14)" : "#ECE9DF"}
                      stroke="#1E5680"
                      strokeWidth="1.4"
                    />
                    <text
                      x={bx + 14}
                      y="46"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fontFamily="monospace"
                      fill="#1E5680"
                    >
                      {b}
                    </text>
                  </g>
                );
              })}

              {/* Folding Funnel Brackets */}
              <path d="M 16 59 L 16 68 L 136 68 L 136 59" fill="none" stroke="#9A6B10" strokeWidth="1.6" />
              <line x1="76" y1="68" x2="76" y2="85" stroke="#9A6B10" strokeWidth="1.8" />
              <polygon points="76,91 71,83 81,83" fill="#9A6B10" />

              <path d="M 184 59 L 184 68 L 304 68 L 304 59" fill="none" stroke="#9A6B10" strokeWidth="1.6" />
              <line x1="244" y1="68" x2="244" y2="85" stroke="#9A6B10" strokeWidth="1.8" />
              <polygon points="244,91 239,83 249,83" fill="#9A6B10" />

              <text x="160" y="79" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#9A6B10">
                FOLD ×4
              </text>

              {/* Output Hex Digit Pills */}
              <rect
                x="46"
                y="93"
                width="60"
                height="34"
                fill="rgba(154, 107, 16, 0.14)"
                stroke="#9A6B10"
                strokeWidth="1.8"
              />
              <text x="76" y="116" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="monospace" fill="#9A6B10">
                {hexNibbles[0].digit}
              </text>

              <rect
                x="214"
                y="93"
                width="60"
                height="34"
                fill="rgba(154, 107, 16, 0.14)"
                stroke="#9A6B10"
                strokeWidth="1.8"
              />
              <text x="244" y="116" textAnchor="middle" fontSize="16" fontWeight="800" fontFamily="monospace" fill="#9A6B10">
                {hexNibbles[1].digit}
              </text>

              <text x="160" y="145" textAnchor="middle" fontSize="10.5" fontWeight="700" fontFamily="monospace" fill="#181816">
                ({bin8})
                <tspan baselineShift="sub" fontSize="8">2</tspan>
                {" = "}({hexNibbles[0].digit}{hexNibbles[1].digit})
                <tspan baselineShift="sub" fontSize="8">16</tspan>
              </text>
            </svg>
          </div>
        </div>

        {/* Compression Takeaway Banner */}
        <div className="p-3 bg-noir-bg border border-noir-border border-l-4 border-l-noir-ochre text-xs text-noir-bone leading-relaxed">
          <strong>Why Octal &amp; Hex Exist:</strong> Octal and Hex are just zip-files for binary so human programmers don&apos;t go blind reading long strings of 0s and 1s.
        </div>
      </div>

      {/* Part B: Core Vocabulary & 4 Number Systems Cards (Below Odometer) */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
        <div className="space-y-1.5 border-b border-noir-border pb-3">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            CONCEPT 2B // CORE VOCABULARY &amp; THE 4 RADICES
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Decimal, Binary, Octal &amp; Hexadecimal (r ∈ &#123;2, 8, 10, 16&#125;)
          </h3>
          <p className="text-xs text-noir-ash leading-relaxed">
            In a <strong>positional number system</strong>, every column carries a power of its{" "}
            <strong>radix (base r)</strong>. Every physical count above stays identical — only the grouping radix changes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              RADIX (r) &amp; POSITIONAL WEIGHT (r<sup>i</sup>)
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              The <strong>radix r</strong> is the count of valid symbols (0 to r − 1). Left of the{" "}
              <strong>radix point (.)</strong> weights grow as <strong>r<sup>0</sup>, r<sup>1</sup>, r<sup>2</sup>…</strong>; right of the point they shrink as{" "}
              <strong>r<sup>−1</sup>, r<sup>−2</sup>…</strong>.
            </p>
          </div>

          <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              MSB, LSB &amp; BIT / NIBBLE / BYTE
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              The leftmost digit is the <strong>MSB</strong> (Most Significant Bit/Digit) and the rightmost is the{" "}
              <strong>LSB</strong> (Least Significant). <strong>1 nibble = 4 bits</strong> (one Hex digit);{" "}
              <strong>1 byte = 8 bits</strong> (two Hex digits).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SYSTEM_CARDS.map((card) => (
            <div
              key={card.radix}
              className="p-3.5 border border-noir-border bg-noir-bg space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm sm:text-base font-bold text-noir-bone">
                    {card.name}
                  </span>
                  <span className="text-[11px] font-mono text-[#1E5680] font-bold">
                    ({card.exampleVal})<sub>{card.radix}</sub>
                  </span>
                </div>
                <span className="text-[9px] font-mono font-bold px-2 py-0.5 bg-noir-surface border border-noir-border text-noir-ochre shrink-0">
                  Base r = {card.radix}
                </span>
              </div>

              <div className="space-y-0.5 text-[11px] font-mono">
                <div className="text-noir-bone">
                  <span className="text-noir-dim">Digits: </span>
                  <strong>{card.digits}</strong>
                </div>
                <div className="text-noir-ash">
                  <span className="text-noir-dim">Weights: </span>
                  {card.weights}
                </div>
              </div>

              <p className="text-xs text-noir-ash leading-relaxed">{card.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Part C: Collapsible 0–15 Equivalence Reference Table */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              REFERENCE TABLE 2C // STANDARD 0–15 EQUIVALENCE
            </div>
            <h3 className="font-display text-sm sm:text-base font-bold text-noir-bone">
              Decimal, 4-Bit Binary, Octal &amp; Hexadecimal (0 to 15)
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setShowRefTable((s) => !s)}
            className="min-h-[40px] inline-flex items-center space-x-1 px-3 py-1.5 bg-noir-bg border border-noir-border text-[10px] font-mono font-bold text-noir-bone hover:border-noir-bone"
          >
            <span>{showRefTable ? "HIDE TABLE" : "SHOW 0–15 TABLE"}</span>
            {showRefTable ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>

        <p className="text-xs text-noir-ash leading-relaxed">
          <strong>Exam Tip:</strong> Memorizing <strong>0000 to 1111</strong> (and <strong>A=10</strong> to <strong>F=15</strong>) lets you jump instantly between Binary, Octal, and Hex without decimal division. Click any row when open to load it onto the odometer above.
        </p>

        {showRefTable && (
          <div className="border border-noir-border bg-noir-bg overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px] border-collapse">
              <thead>
                <tr className="border-b border-noir-border bg-noir-card/60 text-[9px] text-noir-dim uppercase tracking-wider">
                  <th className="py-2 px-3">Decimal (r = 10)</th>
                  <th className="py-2 px-3">4-Bit Binary (r = 2)</th>
                  <th className="py-2 px-3">Octal (r = 8)</th>
                  <th className="py-2 px-3">Hexadecimal (r = 16)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-noir-border">
                {Array.from({ length: 16 }, (_, n) => {
                  const isHexLetter = n >= 10;
                  return (
                    <tr
                      key={n}
                      onClick={() => setValue(n)}
                      className={`cursor-pointer transition-colors ${
                        clamped === n
                          ? "bg-noir-ochre-muted font-bold"
                          : isHexLetter
                          ? "bg-noir-ochre-muted/35 hover:bg-noir-ochre-muted/60"
                          : "hover:bg-noir-surface/60"
                      }`}
                    >
                      <td className="py-1.5 px-3 font-bold text-noir-bone">
                        ({n})<sub>10</sub>
                      </td>
                      <td className="py-1.5 px-3 text-[#1E5680] font-semibold">
                        ({n.toString(2).padStart(4, "0")})<sub>2</sub>
                      </td>
                      <td className="py-1.5 px-3 text-[#1B6B46]">
                        ({n.toString(8)})<sub>8</sub>
                      </td>
                      <td
                        className={`py-1.5 px-3 font-bold ${
                          isHexLetter ? "text-noir-ochre" : "text-noir-bone"
                        }`}
                      >
                        ({n.toString(16).toUpperCase()})<sub>16</sub>
                        {isHexLetter ? ` [${n}]` : ""}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
