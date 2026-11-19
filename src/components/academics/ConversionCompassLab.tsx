"use client";

import React, { useState } from "react";
import { ArrowRight, Compass } from "lucide-react";

type Base = 2 | 8 | 10 | 16;

interface ConversionPath {
  num: number;
  from: Base;
  to: Base;
  fromLabel: string;
  toLabel: string;
  ruleName: string;
  category: "decimal" | "highway";
  method: string;
  renderExample: () => React.ReactNode;
  renderCompactExample: () => React.ReactNode;
}

const PATHS: ConversionPath[] = [
  {
    num: 1,
    from: 2,
    to: 10,
    fromLabel: "Binary (2)",
    toLabel: "Decimal (10)",
    ruleName: "Rule 1A: Positional Weights (r = 2)",
    category: "decimal",
    method:
      "Multiply each binary digit by powers of 2 from the radix point (2⁰, 2¹, 2²… left; 2⁻¹, 2⁻²… right) and sum every term.",
    renderCompactExample: () => (
      <>
        (1101.101)<sub>2</sub> → (13.625)<sub>10</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>
          (1101.101)<sub>2</sub> = (1×2<sup>3</sup>) + (1×2<sup>2</sup>) + (0×2
          <sup>1</sup>) + (1×2<sup>0</sup>) + (1×2<sup>−1</sup>) + (0×2
          <sup>−2</sup>) + (1×2<sup>−3</sup>)
        </div>
        <div>= 8 + 4 + 0 + 1 + 0.5 + 0 + 0.125</div>
        <div className="font-bold text-[#1B6B46]">
          = (13.625)<sub>10</sub>
        </div>
      </div>
    ),
  },
  {
    num: 2,
    from: 8,
    to: 10,
    fromLabel: "Octal (8)",
    toLabel: "Decimal (10)",
    ruleName: "Rule 1A: Positional Weights (r = 8)",
    category: "decimal",
    method:
      "Multiply each octal digit by powers of 8 relative to the radix point (8⁰ = 1, 8¹ = 8… left; 8⁻¹ = 0.125… right) and add.",
    renderCompactExample: () => (
      <>
        (23.4)<sub>8</sub> → (19.5)<sub>10</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>
          (23.4)<sub>8</sub> = (2×8<sup>1</sup>) + (3×8<sup>0</sup>) + (4×8
          <sup>−1</sup>)
        </div>
        <div>= 16 + 3 + (4 × 0.125) = 19 + 0.5</div>
        <div className="font-bold text-[#1B6B46]">
          = (19.5)<sub>10</sub>
        </div>
      </div>
    ),
  },
  {
    num: 3,
    from: 16,
    to: 10,
    fromLabel: "Hex (16)",
    toLabel: "Decimal (10)",
    ruleName: "Rule 1A: Positional Weights (r = 16)",
    category: "decimal",
    method:
      "Convert letters A–F into 10–15 first, multiply each digit by powers of 16 (16¹, 16⁰, 16⁻¹…), and sum.",
    renderCompactExample: () => (
      <>
        (1A.8)<sub>16</sub> → (26.5)<sub>10</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>
          (1A.8)<sub>16</sub> = (1×16<sup>1</sup>) + (10×16<sup>0</sup>) + (8×16
          <sup>−1</sup>)
        </div>
        <div>= 16 + 10 + (8 / 16) = 26 + 0.5</div>
        <div className="font-bold text-[#1B6B46]">
          = (26.5)<sub>10</sub>
        </div>
      </div>
    ),
  },
  {
    num: 4,
    from: 10,
    to: 2,
    fromLabel: "Decimal (10)",
    toLabel: "Binary (2)",
    ruleName: "Rule 1B: ÷2 (Int ↑) & ×2 (Frac ↓)",
    category: "decimal",
    method:
      "Divide the integer part repeatedly by 2 reading remainders ↑ bottom-to-top; multiply the fraction repeatedly by 2 reading carries ↓ top-to-bottom.",
    renderCompactExample: () => (
      <>
        (25.625)<sub>10</sub> → (11001.101)<sub>2</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>
          Integer (25 ÷ 2): rem 1, 0, 0, 1, 1 → read ↑ = (11001)<sub>2</sub>
        </div>
        <div>
          Fraction (0.625 × 2): 1.25 (1), 0.50 (0), 1.00 (1) → read ↓ = (.101)
          <sub>2</sub>
        </div>
        <div className="font-bold text-[#1B6B46]">
          = (11001.101)<sub>2</sub>
        </div>
      </div>
    ),
  },
  {
    num: 5,
    from: 10,
    to: 8,
    fromLabel: "Decimal (10)",
    toLabel: "Octal (8)",
    ruleName: "Rule 1B: ÷8 (Int ↑) & ×8 (Frac ↓)",
    category: "decimal",
    method:
      "Divide integer part repeatedly by 8 reading remainders ↑ bottom-to-top; multiply fractional part by 8 reading carries ↓ top-to-bottom.",
    renderCompactExample: () => (
      <>
        (175.5)<sub>10</sub> → (257.4)<sub>8</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>
          Integer: 175÷8 = 21 rem 7 | 21÷8 = 2 rem 5 | 2÷8 = 0 rem 2 → ↑ (257)
          <sub>8</sub>
        </div>
        <div>
          Fraction: 0.5 × 8 = 4.0 (carry 4) → ↓ (.4)<sub>8</sub>
        </div>
        <div className="font-bold text-[#1B6B46]">
          = (257.4)<sub>8</sub>
        </div>
      </div>
    ),
  },
  {
    num: 6,
    from: 10,
    to: 16,
    fromLabel: "Decimal (10)",
    toLabel: "Hex (16)",
    ruleName: "Rule 1B: ÷16 (Int ↑) & ×16 (Frac ↓)",
    category: "decimal",
    method:
      "Divide integer by 16 (convert remainders 10–15 to A–F, read ↑); multiply fraction by 16 (read carries ↓).",
    renderCompactExample: () => (
      <>
        (300.25)<sub>10</sub> → (12C.4)<sub>16</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>
          Integer: 300÷16 = 18 rem 12 (C) | 18÷16 = 1 rem 2 | 1÷16 = 0 rem 1 → ↑
          (12C)<sub>16</sub>
        </div>
        <div>
          Fraction: 0.25 × 16 = 4.0 (carry 4) → ↓ (.4)<sub>16</sub>
        </div>
        <div className="font-bold text-[#1B6B46]">
          = (12C.4)<sub>16</sub>
        </div>
      </div>
    ),
  },
  {
    num: 7,
    from: 2,
    to: 8,
    fromLabel: "Binary (2)",
    toLabel: "Octal (8)",
    ruleName: "Binary Highway: Group in 3 Bits",
    category: "highway",
    method:
      "From the radix point, group integer bits in 3s going left (pad leading 0s) and fractional bits in 3s going right (pad trailing 0s). Convert each 3-bit group to 0–7.",
    renderCompactExample: () => (
      <>
        (101110.11)<sub>2</sub> → (56.6)<sub>8</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>Pad &amp; group by 3 from dot: [101] [110] . [110]</div>
        <div>Map each 3-bit trio: 101 → 5 | 110 → 6 | 110 → 6</div>
        <div className="font-bold text-[#1B6B46]">
          = (56.6)<sub>8</sub>
        </div>
      </div>
    ),
  },
  {
    num: 8,
    from: 8,
    to: 2,
    fromLabel: "Octal (8)",
    toLabel: "Binary (2)",
    ruleName: "Binary Highway: Expand 1 Digit → 3 Bits",
    category: "highway",
    method:
      "Replace every single Octal digit independently with its exact 3-bit binary equivalent (using 4-2-1 weights).",
    renderCompactExample: () => (
      <>
        (57.2)<sub>8</sub> → (101111.010)<sub>2</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>Expand each Octal digit to 3 bits: 5 → 101 | 7 → 111 | 2 → 010</div>
        <div>Concatenate across the radix point</div>
        <div className="font-bold text-[#1B6B46]">
          = (101111.010)<sub>2</sub>
        </div>
      </div>
    ),
  },
  {
    num: 9,
    from: 2,
    to: 16,
    fromLabel: "Binary (2)",
    toLabel: "Hex (16)",
    ruleName: "Binary Highway: Group in 4-Bit Nibbles",
    category: "highway",
    method:
      "From the radix point, group integer bits in 4s going left (pad leading 0s) and fractional bits in 4s going right (pad trailing 0s). Map each nibble to 0–F.",
    renderCompactExample: () => (
      <>
        (11011010.101)<sub>2</sub> → (DA.A)<sub>16</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>Pad &amp; group by 4 from dot: [1101] [1010] . [1010]</div>
        <div>Map each nibble: 1101 (13) → D | 1010 (10) → A | 1010 (10) → A</div>
        <div className="font-bold text-[#1B6B46]">
          = (DA.A)<sub>16</sub>
        </div>
      </div>
    ),
  },
  {
    num: 10,
    from: 16,
    to: 2,
    fromLabel: "Hex (16)",
    toLabel: "Binary (2)",
    ruleName: "Binary Highway: Expand 1 Hex → 4 Bits",
    category: "highway",
    method:
      "Replace every single Hexadecimal digit independently with its exact 4-bit binary nibble (using 8-4-2-1 weights).",
    renderCompactExample: () => (
      <>
        (3F.C)<sub>16</sub> → (00111111.1100)<sub>2</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>Expand each Hex digit to 4 bits: 3 → 0011 | F → 1111 | C → 1100</div>
        <div>Join all nibbles across the radix point</div>
        <div className="font-bold text-[#1B6B46]">
          = (00111111.1100)<sub>2</sub>
        </div>
      </div>
    ),
  },
  {
    num: 11,
    from: 8,
    to: 16,
    fromLabel: "Octal (8)",
    toLabel: "Hex (16)",
    ruleName: "2-Step Binary Bridge: 3-Bit → 4-Bit",
    category: "highway",
    method:
      "Never go through Decimal! Expand each Octal digit into 3 bits first, then re-group those bits into 4-bit nibbles from right to left to read Hex.",
    renderCompactExample: () => (
      <>
        (157)<sub>8</sub> → (6F)<sub>16</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>
          Step 1 (Octal → 3-bit Binary): 1 (001) | 5 (101) | 7 (111) = (001101111)
          <sub>2</sub>
        </div>
        <div>
          Step 2 (Regroup into 4-bit Nibbles): [0110] [1111] → 6 | F
        </div>
        <div className="font-bold text-[#1B6B46]">
          = (6F)<sub>16</sub>
        </div>
      </div>
    ),
  },
  {
    num: 12,
    from: 16,
    to: 8,
    fromLabel: "Hex (16)",
    toLabel: "Octal (8)",
    ruleName: "2-Step Binary Bridge: 4-Bit → 3-Bit",
    category: "highway",
    method:
      "Expand each Hex digit into 4 bits first, then re-group those bits into 3-bit clusters from right to left to read Octal.",
    renderCompactExample: () => (
      <>
        (2B)<sub>16</sub> → (53)<sub>8</sub>
      </>
    ),
    renderExample: () => (
      <div className="space-y-1">
        <div>
          Step 1 (Hex → 4-bit Binary): 2 (0010) | B (1011) = (00101011)
          <sub>2</sub>
        </div>
        <div>
          Step 2 (Regroup into 3-bit Trios): [000] [101] [011] → 0 | 5 | 3
        </div>
        <div className="font-bold text-[#1B6B46]">
          = (53)<sub>8</sub>
        </div>
      </div>
    ),
  },
];

const BASES: { b: Base; label: string }[] = [
  { b: 2, label: "Base 2 (Bin)" },
  { b: 8, label: "Base 8 (Oct)" },
  { b: 10, label: "Base 10 (Dec)" },
  { b: 16, label: "Base 16 (Hex)" },
];

export default function ConversionCompassLab() {
  const [fromBase, setFromBase] = useState<Base>(8);
  const [toBase, setToBase] = useState<Base>(16);

  const handleFromSelect = (nextFrom: Base) => {
    if (nextFrom === toBase) {
      setToBase(fromBase);
    }
    setFromBase(nextFrom);
  };

  const handleToSelect = (nextTo: Base) => {
    if (nextTo === fromBase) {
      setFromBase(toBase);
    }
    setToBase(nextTo);
  };

  const activePath =
    PATHS.find((p) => p.from === fromBase && p.to === toBase) ?? PATHS[10];

  return (
    <div className="space-y-5">
      {/* Part A: 2-Question Decision Flowchart */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
        <div className="space-y-1 border-b border-noir-border pb-3">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            CONCEPT 5A // THE 2-QUESTION DECISION FLOWCHART
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            How to Choose the Right Rule in 5 Seconds on Any Exam
          </h3>
          <p className="text-xs text-noir-ash leading-relaxed">
            Instead of memorizing 12 separate formulas, ask two simple questions whenever you see a number conversion question:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Question 1 */}
          <div className="p-3.5 bg-noir-bg border-2 border-noir-bone space-y-2.5">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-wider">
              QUESTION 1 // DOES IT INVOLVE DECIMAL (BASE 10)?
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-noir-surface border border-noir-border">
                <div className="font-bold text-noir-bone">
                  Going TO Decimal (Base r → 10)
                </div>
                <p className="text-noir-ash mt-0.5 leading-relaxed">
                  Use <strong>Rule 1A</strong>: Multiply each digit by{" "}
                  <strong>r<sup>i</sup></strong> and sum all weights.
                </p>
              </div>
              <div className="p-2.5 bg-noir-surface border border-noir-border">
                <div className="font-bold text-noir-bone">
                  Coming FROM Decimal (10 → Base r)
                </div>
                <p className="text-noir-ash mt-0.5 leading-relaxed">
                  Use <strong>Rule 1B</strong>: Divide integer by <strong>r (↑)</strong>; multiply fraction by <strong>r (↓)</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Question 2 */}
          <div className="p-3.5 bg-noir-bg border-2 border-[#1E5680] space-y-2.5">
            <div className="text-[10px] font-mono font-bold text-[#1E5680] uppercase tracking-wider">
              QUESTION 2 // ONLY BASES 2, 8 &amp; 16 (NO DECIMAL)?
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 bg-noir-surface border border-noir-border">
                <div className="font-bold text-[#1E5680]">
                  Use the Binary Highway (Zero Decimal Math!)
                </div>
                <p className="text-noir-ash mt-0.5 leading-relaxed">
                  Because <strong>2<sup>3</sup> = 8</strong> and <strong>2<sup>4</sup> = 16</strong>, group/expand <strong>3 bits</strong> per Octal digit and <strong>4 bits</strong> per Hex nibble directly from the radix point.
                </p>
              </div>
              <div className="p-2.5 bg-noir-surface border border-noir-border">
                <div className="font-bold text-[#1B6B46]">
                  Octal ↔ Hexadecimal? Bridge via Binary!
                </div>
                <p className="text-noir-ash mt-0.5 leading-relaxed">
                  Expand source digits into binary bits, then immediately re-group into target bit clusters (<strong>3-bit ↔ 4-bit</strong>).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Interactive Widget 6 — Source -> Target Compass */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
        <div className="space-y-0.5 border-b border-noir-border pb-3">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            WIDGET 6 // UNIVERSAL CONVERSION COMPASS (SOURCE → TARGET)
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Select Any Source &amp; Target Base to Reveal Method + Solved Exam Problem
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {/* Source Selector */}
          <div className="p-3 bg-noir-bg border border-noir-border space-y-2">
            <div className="text-[10px] font-bold text-noir-dim uppercase tracking-wider">
              FROM SOURCE BASE
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {BASES.map((item) => (
                <button
                  key={item.b}
                  type="button"
                  onClick={() => handleFromSelect(item.b)}
                  className={`min-h-[44px] px-2.5 py-2 border text-[11px] font-mono font-bold transition-colors ${
                    fromBase === item.b
                      ? "bg-noir-bone text-noir-bg border-noir-bone"
                      : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Target Selector */}
          <div className="p-3 bg-noir-bg border border-noir-border space-y-2">
            <div className="text-[10px] font-bold text-noir-dim uppercase tracking-wider">
              TO TARGET BASE
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {BASES.map((item) => (
                <button
                  key={item.b}
                  type="button"
                  onClick={() => handleToSelect(item.b)}
                  className={`min-h-[44px] px-2.5 py-2 border text-[11px] font-mono font-bold transition-colors ${
                    toBase === item.b
                      ? "bg-[#1B6B46] text-[#F4F1E8] border-[#1B6B46]"
                      : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Selected Path Card */}
        <div className="border-2 border-noir-bone bg-noir-bg p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-noir-border pb-2.5">
            <div className="inline-flex items-center space-x-2">
              <Compass size={15} className="text-noir-ochre shrink-0" />
              <span className="font-mono text-xs font-bold text-noir-bone uppercase">
                PATH {activePath.num}/12 // {activePath.fromLabel}{" "}
                <ArrowRight size={12} className="inline mx-0.5 text-noir-ochre" />{" "}
                {activePath.toLabel}
              </span>
            </div>
            <span
              className="px-2 py-0.5 border border-noir-border bg-noir-surface text-[10px] font-mono font-bold uppercase"
              style={{
                color:
                  activePath.category === "decimal" ? "#9A6B10" : "#1E5680",
              }}
            >
              {activePath.ruleName}
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-[10px] font-bold text-noir-dim uppercase tracking-wider">
              ACADEMIC PROCEDURE
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              {activePath.method}
            </p>
          </div>

          <div className="p-3 bg-noir-surface border border-noir-border font-mono text-xs space-y-1.5 overflow-x-auto">
            <div className="text-[9px] font-bold text-noir-ochre uppercase tracking-wider">
              WORKED UNIVERSITY EXAM SOLUTION
            </div>
            <div className="text-noir-bone leading-relaxed">
              {activePath.renderExample()}
            </div>
          </div>
        </div>
      </div>

      {/* Part C: Complete 12-Variation Master Cheat Sheet Table */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            MASTER CHEAT SHEET // ALL 12 INTER-CONVERSION PATHS
          </div>
          <h3 className="font-display text-sm sm:text-base font-bold text-noir-bone">
            Click Any Row to Load Its Step-by-Step Solution Above
          </h3>
        </div>

        <div className="border border-noir-border bg-noir-bg overflow-x-auto">
          <table className="w-full text-left font-mono text-[11px] border-collapse">
            <thead>
              <tr className="border-b border-noir-border bg-noir-card/60 text-[9px] text-noir-dim uppercase tracking-wider">
                <th className="py-2 px-2.5">#</th>
                <th className="py-2 px-2.5">Conversion Path</th>
                <th className="py-2 px-2.5">Rule / Method</th>
                <th className="py-2 px-2.5">Verified Example</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-noir-border">
              {PATHS.map((p) => {
                const isSelected = p.from === fromBase && p.to === toBase;
                return (
                  <tr
                    key={p.num}
                    onClick={() => {
                      setFromBase(p.from);
                      setToBase(p.to);
                    }}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-noir-ochre-muted font-bold"
                        : "hover:bg-noir-surface/70"
                    }`}
                  >
                    <td className="py-2 px-2.5 text-noir-dim">
                      {String(p.num).padStart(2, "0")}
                    </td>
                    <td className="py-2 px-2.5 font-bold text-noir-bone whitespace-nowrap">
                      {p.fromLabel} → {p.toLabel}
                    </td>
                    <td
                      className="py-2 px-2.5"
                      style={{
                        color: p.category === "decimal" ? "#9A6B10" : "#1E5680",
                      }}
                    >
                      {p.ruleName}
                    </td>
                    <td className="py-2 px-2.5 text-[#1B6B46] font-semibold whitespace-nowrap">
                      {p.renderCompactExample()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
