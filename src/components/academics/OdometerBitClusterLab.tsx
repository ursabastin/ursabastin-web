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
      {/* Part A: Core Vocabulary & 4 Number Systems Cards */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
        <div className="space-y-1.5 border-b border-noir-border pb-3">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            CONCEPT 2A // RADIX, BIT CLUSTERS &amp; THE 4 NUMBER SYSTEMS
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Decimal, Binary, Octal &amp; Hexadecimal (r ∈ &#123;2, 8, 10, 16&#125;)
          </h3>
          <p className="text-xs text-noir-ash leading-relaxed">
            In a <strong>positional number system</strong>, every column carries a power of its{" "}
            <strong>radix (base r)</strong>. Computers only speak <strong>Binary (r = 2)</strong> in silicon, while{" "}
            <strong>Octal (r = 8)</strong> and <strong>Hexadecimal (r = 16)</strong> exist purely as human shorthands that pack 3 or 4 binary bits into a single clean digit.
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

      {/* Part B: Interactive Widget 3 — Side-by-Side Odometer (0–31) & Bit Clustering */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              WIDGET 3 // SIDE-BY-SIDE ODOMETER (0 – 31) &amp; BIT CLUSTERING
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
              COUNTER VALUE (0 – 31)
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

        {/* 4 Simultaneous Odometer Displays */}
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

          <div className="p-3 bg-noir-bg border border-[#1B6B46]/50 font-mono space-y-1">
            <div className="text-[9px] text-[#1B6B46] font-bold tracking-wider uppercase">
              OCTAL (r = 8)
            </div>
            <div className="text-lg sm:text-xl font-bold text-[#1B6B46]">
              ({octStr})<sub>8</sub>
            </div>
          </div>

          <div className="p-3 bg-noir-bg border border-noir-ochre font-mono space-y-1">
            <div className="text-[9px] text-noir-ochre font-bold tracking-wider uppercase">
              HEXADECIMAL (r = 16)
            </div>
            <div className="text-lg sm:text-xl font-bold text-noir-ochre">
              ({hexStr})<sub>16</sub>
            </div>
          </div>
        </div>

        {/* Dynamic Plain-English Callout Strip */}
        <div
          className="p-3 bg-noir-bg border-l-2 space-y-1 text-xs"
          style={{ borderColor: callout.color }}
        >
          <div
            className="text-[10px] font-mono font-bold uppercase tracking-wider"
            style={{ color: callout.color }}
          >
            {callout.tag}
          </div>
          <p className="text-noir-bone leading-relaxed">{callout.body}</p>
        </div>

        {/* Bottom Visual Bit-Clustering Boxes (3-Bit Octal & 4-Bit Hex Nibbles) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* 3-Bit Octal Clustering */}
          <div className="p-3.5 bg-noir-bg border border-noir-border space-y-2.5">
            <div className="text-[10px] font-bold text-[#1B6B46] uppercase tracking-wider">
              3-BIT CLUSTERING → OCTAL (2<sup>3</sup> = 8)
            </div>
            <p className="text-[11px] text-noir-ash leading-relaxed">
              Group bits in threes from the right (padded to 6 bits): each trio converts directly to one Octal digit (0–7).
            </p>
            <div className="grid grid-cols-2 gap-2 font-mono">
              {octalClusters.map((grp, idx) => (
                <div
                  key={idx}
                  className="p-2 bg-noir-surface border border-noir-border text-center"
                >
                  <div className="text-[9px] text-noir-dim">3-BIT GROUP {idx === 0 ? "HIGH" : "LOW"}</div>
                  <div className="text-sm font-bold text-[#1E5680] tracking-widest mt-0.5">
                    {grp.bits}
                  </div>
                  <div className="text-xs font-bold text-[#1B6B46] border-t border-noir-border mt-1 pt-1">
                    → {grp.digit}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Bit Hex Nibbles */}
          <div className="p-3.5 bg-noir-bg border border-noir-border space-y-2.5">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              4-BIT NIBBLES → HEXADECIMAL (2<sup>4</sup> = 16)
            </div>
            <p className="text-[11px] text-noir-ash leading-relaxed">
              Group bits in fours from the right (padded to 8 bits / 1 byte): each 4-bit nibble maps cleanly to 0–F.
            </p>
            <div className="grid grid-cols-2 gap-2 font-mono">
              {hexNibbles.map((nib, idx) => (
                <div
                  key={idx}
                  className="p-2 bg-noir-surface border border-noir-border text-center"
                >
                  <div className="text-[9px] text-noir-dim">NIBBLE {idx === 0 ? "UPPER" : "LOWER"}</div>
                  <div className="text-sm font-bold text-[#1E5680] tracking-widest mt-0.5">
                    {nib.bits}
                  </div>
                  <div className="text-xs font-bold text-noir-ochre border-t border-noir-border mt-1 pt-1">
                    → {nib.digit}
                  </div>
                </div>
              ))}
            </div>
          </div>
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
