"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, ArrowUp, Calculator, ChevronDown, ChevronUp } from "lucide-react";

type Radix = 10 | 2 | 8 | 16;
type DivisionTarget = 2 | 8 | 16;

interface WeightTerm {
  char: string;
  digitVal: number;
  power: number;
  weight: number;
  product: number;
  isFraction: boolean;
}

const SYSTEM_CARDS = [
  {
    radix: 10 as Radix,
    name: "Decimal",
    digits: "0 – 9",
    weights: "1, 10, 100, 1000… (powers of 10)",
    exampleVal: "45",
    note: "Everyday human counting system based on ten fingers. Easy for people, impractical directly inside transistor hardware.",
  },
  {
    radix: 2 as Radix,
    name: "Binary",
    digits: "0, 1",
    weights: "1, 2, 4, 8, 16, 32… (powers of 2)",
    exampleVal: "101101",
    note: "Native computer language matching physical transistor switches (0 = OFF, 1 = ON). Clear to machines, long for humans.",
  },
  {
    radix: 8 as Radix,
    name: "Octal",
    digits: "0 – 7 (8 & 9 invalid)",
    weights: "1, 8, 64, 512… (powers of 8)",
    exampleVal: "55",
    note: "Compact shorthand for binary because 2³ = 8: every 3 bits pack cleanly into 1 octal digit (used in Unix file permissions).",
  },
  {
    radix: 16 as Radix,
    name: "Hexadecimal",
    digits: "0 – 9, A (10) – F (15)",
    weights: "1, 16, 256, 4096… (powers of 16)",
    exampleVal: "2D",
    note: "Most common programmer shorthand because 2⁴ = 16: every 4-bit nibble equals 1 Hex digit, so 1 byte = 2 Hex digits.",
  },
];

const PRESETS: Record<Radix, string[]> = {
  10: ["45", "192", "45.5"],
  2: ["101101", "11010110", "1011.101"],
  8: ["55", "752", "55.4"],
  16: ["2D", "CAFE", "2D.8"],
};

function formatRadixFromDecimal(val: number, radix: number): string {
  if (!Number.isFinite(val) || val < 0) return "—";
  const intPart = Math.floor(val);
  const fracPart = val - intPart;
  const intStr = intPart.toString(radix).toUpperCase();
  if (fracPart < 1e-9) return intStr;

  let f = fracPart;
  let fracStr = "";
  for (let i = 0; i < 6 && f > 1e-9; i++) {
    f *= radix;
    const d = Math.floor(f + 1e-9);
    fracStr += d.toString(radix).toUpperCase();
    f -= d;
  }
  return fracStr ? `${intStr}.${fracStr}` : intStr;
}

function groupBinaryBits(binInt: string, groupSize: 3 | 4): { bits: string; digit: string }[] {
  const clean = binInt || "0";
  const padLen = (groupSize - (clean.length % groupSize)) % groupSize;
  const padded = "0".repeat(padLen) + clean;
  const groups: { bits: string; digit: string }[] = [];
  for (let i = 0; i < padded.length; i += groupSize) {
    const slice = padded.slice(i, i + groupSize);
    const digit = parseInt(slice, 2).toString(groupSize === 3 ? 8 : 16).toUpperCase();
    groups.push({ bits: slice, digit });
  }
  return groups;
}

function computeRepeatedDivision(n: number, targetRadix: DivisionTarget) {
  const integerVal = Math.floor(n);
  if (integerVal === 0) {
    return [{ dividend: 0, quotient: 0, remainder: 0, remainderChar: "0" }];
  }
  const steps: {
    dividend: number;
    quotient: number;
    remainder: number;
    remainderChar: string;
  }[] = [];
  let cur = integerVal;
  while (cur > 0) {
    const q = Math.floor(cur / targetRadix);
    const r = cur % targetRadix;
    steps.push({
      dividend: cur,
      quotient: q,
      remainder: r,
      remainderChar: r.toString(targetRadix).toUpperCase(),
    });
    cur = q;
  }
  return steps;
}

type ParsedResult =
  | { valid: false; error: string }
  | {
      valid: true;
      cleaned: string;
      intPart: string;
      fracPart: string;
      hasPoint: boolean;
      terms: WeightTerm[];
      totalDecimal: number;
      intDecimal: number;
      bin: string;
      binInt: string;
      oct: string;
      dec: string;
      hex: string;
    };

export default function NumberSystemsLab() {
  const [base, setBase] = useState<Radix>(2);
  const [rawInput, setRawInput] = useState<string>("101101");
  const [divTarget, setDivTarget] = useState<DivisionTarget>(2);
  const [showRefTable, setShowRefTable] = useState<boolean>(true);

  const parsed = useMemo<ParsedResult>(() => {
    const cleaned = rawInput.trim().toUpperCase();
    if (!cleaned) {
      return { valid: false, error: "Enter at least one digit to compute place values." };
    }

    const parts = cleaned.split(".");
    if (parts.length > 2) {
      return { valid: false, error: "Only one radix point (.) is permitted." };
    }

    const intPart = parts[0] || "0";
    const fracPart = parts[1] ?? "";
    const hasPoint = parts.length === 2;

    if (hasPoint && !parts[0] && !parts[1]) {
      return { valid: false, error: "Enter digits around the radix point." };
    }

    if (intPart.length > 16 || fracPart.length > 6) {
      return {
        valid: false,
        error: "Limit: up to 16 integer digits and 6 fractional digits.",
      };
    }

    const validRegex =
      base === 2
        ? /^[01]+$/
        : base === 8
        ? /^[0-7]+$/
        : base === 10
        ? /^[0-9]+$/
        : /^[0-9A-F]+$/;

    if ((intPart && !validRegex.test(intPart)) || (fracPart && !validRegex.test(fracPart))) {
      const allowed =
        base === 2
          ? "0–1"
          : base === 8
          ? "0–7"
          : base === 10
          ? "0–9"
          : "0–9 and A–F";
      return {
        valid: false,
        error: `Invalid digit for Base-${base}. Allowed digits: ${allowed}.`,
      };
    }

    const terms: WeightTerm[] = [];
    for (let idx = 0; idx < intPart.length; idx++) {
      const ch = intPart[idx];
      const power = intPart.length - 1 - idx;
      const digitVal = parseInt(ch, base);
      const weight = Math.pow(base, power);
      terms.push({
        char: ch,
        digitVal,
        power,
        weight,
        product: digitVal * weight,
        isFraction: false,
      });
    }

    for (let idx = 0; idx < fracPart.length; idx++) {
      const ch = fracPart[idx];
      const power = -(idx + 1);
      const digitVal = parseInt(ch, base);
      const weight = Math.pow(base, power);
      terms.push({
        char: ch,
        digitVal,
        power,
        weight,
        product: digitVal * weight,
        isFraction: true,
      });
    }

    const totalDecimal = terms.reduce((sum, t) => sum + t.product, 0);
    const intDecimal = Math.floor(totalDecimal + 1e-9);
    const binInt = intDecimal.toString(2);

    return {
      valid: true,
      cleaned,
      intPart,
      fracPart,
      hasPoint,
      terms,
      totalDecimal,
      intDecimal,
      bin: formatRadixFromDecimal(totalDecimal, 2),
      binInt,
      oct: formatRadixFromDecimal(totalDecimal, 8),
      dec: Number.isInteger(totalDecimal)
        ? String(totalDecimal)
        : Number(totalDecimal.toFixed(6)).toString(),
      hex: formatRadixFromDecimal(totalDecimal, 16),
    };
  }, [rawInput, base]);

  const handleBaseChange = (nextBase: Radix) => {
    setBase(nextBase);
    setRawInput(PRESETS[nextBase][0]);
  };

  const divisionSteps = useMemo(() => {
    if (!parsed.valid) return [];
    return computeRepeatedDivision(parsed.intDecimal, divTarget);
  }, [parsed, divTarget]);

  const octalGroups = useMemo(() => {
    if (!parsed.valid) return [];
    return groupBinaryBits(parsed.binInt, 3);
  }, [parsed]);

  const hexGroups = useMemo(() => {
    if (!parsed.valid) return [];
    return groupBinaryBits(parsed.binInt, 4);
  }, [parsed]);

  return (
    <div className="space-y-6">
      {/* PART A: The Four Core Number Systems Overview */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
        <div className="space-y-1.5 border-b border-noir-border pb-3">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            CONCEPT 1.2A // THE FOUR POSITIONAL NUMBER SYSTEMS
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Decimal, Binary, Octal &amp; Hexadecimal
          </h3>
          <p className="text-xs text-noir-ash leading-relaxed">
            In a <strong>positional number system</strong>, a digit&apos;s value depends on both the symbol itself and which column it sits in. Moving one step left multiplies the column weight by the base <strong>r</strong>, while moving right past the decimal/radix point divides by <strong>r</strong>. Click any card below to inspect it live in the converter.
          </p>
        </div>

        {/* Plain-English Core Vocabulary Box */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              RADIX / BASE (r) &amp; POSITIONAL WEIGHT (r<sup>i</sup>)
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              The <strong>radix (r)</strong> counts how many unique digits exist (0 to r − 1). Integer columns to the left of the <strong>radix point (.)</strong> have weights{" "}
              <strong>r<sup>0</sup>, r<sup>1</sup>, r<sup>2</sup>…</strong>; fractional columns to the right have negative powers{" "}
              <strong>r<sup>−1</sup>, r<sup>−2</sup>…</strong>.
            </p>
          </div>

          <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              MSB, LSB &amp; BIT / NIBBLE / BYTE
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              The leftmost digit carries the largest weight (<strong>MSB</strong> — Most Significant Bit/Digit) and the rightmost carries the smallest (<strong>LSB</strong>). One binary digit is a{" "}
              <strong>bit</strong>; 4 bits form a <strong>nibble</strong> (1 Hex digit); 8 bits form a <strong>byte</strong> (2 Hex digits).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SYSTEM_CARDS.map((card) => {
            const selected = base === card.radix;
            return (
              <button
                key={card.radix}
                type="button"
                onClick={() => handleBaseChange(card.radix)}
                className={`text-left p-3.5 border transition-colors space-y-2 ${
                  selected
                    ? "border-2 border-noir-bone bg-noir-ochre-muted/50"
                    : "border-noir-border bg-noir-bg hover:border-noir-bone"
                }`}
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
                    <span className="text-noir-dim">Allowed Digits: </span>
                    <strong>{card.digits}</strong>
                  </div>
                  <div className="text-noir-ash">
                    <span className="text-noir-dim">Column Weights: </span>
                    {card.weights}
                  </div>
                </div>

                <p className="text-xs text-noir-ash leading-relaxed">
                  {card.note}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* PART B: Interactive 4-Base Positional Weight & Conversion Engine */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              LAB 1.2B // POSITIONAL WEIGHT &amp; CONVERSION ENGINE
            </div>
            <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
              Place-Value Expansion (Σ d<sub>i</sub> × r<sup>i</sup>) &amp; Base Conversion
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
            {([
              { r: 10 as Radix, label: "DEC (10)" },
              { r: 2 as Radix, label: "BIN (2)" },
              { r: 8 as Radix, label: "OCT (8)" },
              { r: 16 as Radix, label: "HEX (16)" },
            ]).map((opt) => (
              <button
                key={opt.r}
                type="button"
                onClick={() => handleBaseChange(opt.r)}
                className={`px-2.5 py-1 border text-[10px] font-mono font-bold transition-colors ${
                  base === opt.r
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-bg border-noir-border text-noir-ash hover:border-noir-bone"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Row & Presets */}
        <div className="p-3 sm:p-4 bg-noir-bg border border-noir-border space-y-2.5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label
              htmlFor="radix-input"
              className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-noir-dim tracking-wider uppercase shrink-0"
            >
              <Calculator size={12} className="text-noir-ochre" />
              <span>INPUT BASE-{base}:</span>
            </label>
            <input
              id="radix-input"
              type="text"
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder={PRESETS[base][0]}
              className="flex-1 px-3 py-1.5 bg-noir-surface border border-noir-border focus:border-noir-bone outline-none font-mono text-sm font-bold text-noir-bone uppercase"
            />
            <div className="flex flex-wrap gap-1.5">
              {PRESETS[base].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setRawInput(p)}
                  className="px-2 py-1 bg-noir-surface border border-noir-border hover:border-noir-bone text-[10px] font-mono text-noir-ash hover:text-noir-bone transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {!parsed.valid && (
            <div className="flex items-center space-x-2 text-xs font-mono text-[#A82835] bg-[#A82835]/10 border border-[#A82835]/30 px-2.5 py-1.5">
              <AlertCircle size={13} className="shrink-0" />
              <span>{parsed.error}</span>
            </div>
          )}
        </div>

        {parsed.valid && (
          <>
            {/* Visual Place-Value Tiles with MSB / Radix Point / LSB Indicators */}
            <div className="flex flex-wrap items-stretch gap-1.5 sm:gap-2">
              {parsed.terms.map((t, idx) => {
                const isFirstInt = idx === 0;
                const isLastTerm = idx === parsed.terms.length - 1;
                const showRadixPointBefore =
                  t.isFraction && idx > 0 && !parsed.terms[idx - 1].isFraction;

                return (
                  <React.Fragment key={`${idx}-${t.power}`}>
                    {showRadixPointBefore && (
                      <div className="flex flex-col items-center justify-center px-1.5 bg-noir-ochre-muted border border-noir-border font-mono">
                        <span className="text-[8px] text-noir-ochre font-bold uppercase">
                          RADIX
                        </span>
                        <span className="text-xl font-bold text-noir-bone leading-none">
                          .
                        </span>
                      </div>
                    )}
                    <div className="min-w-[68px] flex-1 sm:flex-initial p-2 bg-noir-bg border border-noir-border text-center space-y-1 font-mono flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-1 text-[8px] text-noir-dim">
                        <span>i={t.power}</span>
                        {isFirstInt && (
                          <span className="px-1 bg-noir-ochre-muted text-noir-ochre font-bold">
                            MSB
                          </span>
                        )}
                        {isLastTerm && !isFirstInt && (
                          <span className="px-1 bg-noir-surface border border-noir-border text-noir-bone font-bold">
                            LSB
                          </span>
                        )}
                      </div>
                      <div className="text-base font-bold text-noir-bone">
                        {t.char}
                        {t.char !== String(t.digitVal) && (
                          <span className="text-[10px] text-noir-ochre ml-1">
                            ({t.digitVal})
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-[#1E5680] font-semibold">
                        × {base}
                        <sup>{t.power}</sup>
                      </div>
                      <div className="text-[10px] pt-1 border-t border-noir-border font-bold text-[#1B6B46]">
                        = {Number(t.product.toFixed(6))}
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

            {/* Horizontal Textbook Polynomial Equation */}
            <div className="p-3 bg-noir-bg border-l-2 border-noir-ochre font-mono text-xs overflow-x-auto">
              <div className="text-[9px] text-noir-dim uppercase mb-1">
                TEXTBOOK EXPANSION EQUATION
              </div>
              <div className="text-noir-bone whitespace-nowrap">
                ({parsed.cleaned})<sub>{base}</sub> ={" "}
                {parsed.terms.map((t, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && " + "}
                    <span>
                      ({t.digitVal} × {base}
                      <sup>{t.power}</sup>)
                    </span>
                  </React.Fragment>
                ))}{" "}
                ={" "}
                <strong className="text-noir-ochre">
                  ({parsed.dec})<sub>10</sub>
                </strong>
              </div>
            </div>

            {/* Line-by-Line Mathematical Weights Table */}
            <div className="border border-noir-border bg-noir-bg overflow-x-auto">
              <table className="w-full text-left font-mono text-[11px] border-collapse">
                <thead>
                  <tr className="border-b border-noir-border bg-noir-card/60 text-[9px] text-noir-dim uppercase tracking-wider">
                    <th className="py-2 px-3">Position (i)</th>
                    <th className="py-2 px-3">
                      Digit (d<sub>i</sub>)
                    </th>
                    <th className="py-2 px-3">
                      Place Weight (r<sup>i</sup>)
                    </th>
                    <th className="py-2 px-3">
                      Expansion (d<sub>i</sub> × r<sup>i</sup>)
                    </th>
                    <th className="py-2 px-3 text-right">Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-noir-border">
                  {parsed.terms.map((t, idx) => (
                    <tr key={idx} className="hover:bg-noir-surface/60">
                      <td className="py-1.5 px-3 text-noir-dim">{t.power}</td>
                      <td className="py-1.5 px-3 font-bold text-noir-bone">
                        {t.char}
                        {t.char !== String(t.digitVal) ? ` (${t.digitVal})` : ""}
                      </td>
                      <td className="py-1.5 px-3 text-[#1E5680]">
                        {base}
                        <sup>{t.power}</sup> = {Number(t.weight.toFixed(6))}
                      </td>
                      <td className="py-1.5 px-3 text-noir-ash">
                        {t.digitVal} × {Number(t.weight.toFixed(6))}
                      </td>
                      <td className="py-1.5 px-3 text-right font-bold text-noir-bone">
                        {Number(t.product.toFixed(6))}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-noir-bone bg-noir-ochre-muted/70 font-bold">
                    <td
                      colSpan={4}
                      className="py-2 px-3 text-noir-bone uppercase text-[10px] tracking-wider"
                    >
                      Σ Positional Sum ({parsed.cleaned})<sub>{base}</sub>
                    </td>
                    <td className="py-2 px-3 text-right text-noir-ochre text-xs sm:text-sm">
                      ({parsed.dec})<sub>10</sub>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Simultaneous Cross-Base Equivalence Readout */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { label: "DECIMAL", sub: 10, val: parsed.dec },
                { label: "BINARY", sub: 2, val: parsed.bin },
                { label: "OCTAL", sub: 8, val: parsed.oct },
                { label: "HEXADECIMAL", sub: 16, val: parsed.hex },
              ].map((item) => (
                <div
                  key={item.sub}
                  className={`p-2.5 border min-w-0 font-mono ${
                    base === item.sub
                      ? "bg-noir-ochre-muted/40 border-noir-bone"
                      : "bg-noir-bg border-noir-border"
                  }`}
                >
                  <div className="text-[9px] text-noir-dim tracking-wider uppercase">
                    {item.label} (r = {item.sub})
                  </div>
                  <div className="text-xs font-bold text-noir-bone mt-0.5 truncate">
                    ({item.val})<sub>{item.sub}</sub>
                  </div>
                </div>
              ))}
            </div>

            {/* Textbook Conversion Methods: Repeated Division + 3-bit / 4-bit Grouping */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              {/* Repeated Division Ladder (Decimal Integer -> Target Radix) */}
              <div className="border border-noir-border bg-noir-bg p-3.5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
                      REPEATED DIVISION LADDER ({parsed.intDecimal})<sub>10</sub> → BASE-{divTarget}
                    </span>
                  <div className="flex gap-1">
                    {([
                      { t: 2 as DivisionTarget, label: "÷2 (BIN)" },
                      { t: 8 as DivisionTarget, label: "÷8 (OCT)" },
                      { t: 16 as DivisionTarget, label: "÷16 (HEX)" },
                    ]).map((opt) => (
                      <button
                        key={opt.t}
                        type="button"
                        onClick={() => setDivTarget(opt.t)}
                        className={`px-2 py-0.5 border text-[9px] font-mono font-bold ${
                          divTarget === opt.t
                            ? "bg-noir-bone text-noir-bg border-noir-bone"
                            : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-noir-ash leading-relaxed">
                  Divide the integer repeatedly by target base <strong>{divTarget}</strong> until the quotient becomes <strong>0</strong>, recording each remainder. Then read the remainders from bottom to top (MSB first).
                </p>

                <div className="border border-noir-border bg-noir-surface overflow-x-auto">
                  <table className="w-full text-left font-mono text-[11px] border-collapse">
                    <thead>
                      <tr className="border-b border-noir-border text-[9px] text-noir-dim uppercase">
                        <th className="py-1.5 px-2.5">Division</th>
                        <th className="py-1.5 px-2.5">Quotient</th>
                        <th className="py-1.5 px-2.5 text-right">Remainder</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-noir-border">
                      {divisionSteps.map((step, i) => (
                        <tr key={i}>
                          <td className="py-1 px-2.5 text-noir-ash">
                            {step.dividend} ÷ {divTarget}
                          </td>
                          <td className="py-1 px-2.5 text-noir-bone">{step.quotient}</td>
                          <td className="py-1 px-2.5 text-right font-bold text-[#1B6B46]">
                            {step.remainderChar}
                            {step.remainder >= 10 ? ` (${step.remainder})` : ""}
                            {i === 0 ? " (LSB)" : i === divisionSteps.length - 1 ? " (MSB)" : ""}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-noir-bone bg-noir-ochre-muted/60 border border-noir-border px-2.5 py-1.5">
                  <span className="inline-flex items-center space-x-1 font-semibold">
                    <ArrowUp size={12} className="text-noir-ochre shrink-0" />
                    <span>Read remainders bottom-to-top (MSB → LSB):</span>
                  </span>
                  <strong className="text-[#1B6B46]">
                    ({divisionSteps.map((s) => s.remainderChar).reverse().join("")})
                    <sub>{divTarget}</sub>
                  </strong>
                </div>
              </div>

              {/* 3-Bit (Octal) & 4-Bit (Hex) Binary Grouping */}
              <div className="border border-noir-border bg-noir-bg p-3.5 space-y-3">
                <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
                  BINARY GROUPING SHORTCUT (INTEGER PART)
                </div>

                <p className="text-[11px] text-noir-ash leading-relaxed">
                  To skip decimal math when converting Binary to Octal or Hex, split bits from right to left (LSB → MSB) into <strong>3-bit</strong> or <strong>4-bit</strong> groups, padding extra leading <strong>0</strong>s on the left if needed.
                </p>

                {/* Binary -> Octal (3-bit groups) */}
                <div className="p-2.5 bg-noir-surface border border-noir-border space-y-1.5">
                  <div className="text-[10px] font-mono text-noir-ash">
                    <strong>3-Bit Groups → Octal</strong> (since 2<sup>3</sup> = 8):
                  </div>
                  <div className="flex flex-wrap gap-1.5 font-mono">
                    {octalGroups.map((g, idx) => (
                      <div
                        key={idx}
                        className="px-2 py-1 bg-noir-bg border border-noir-border text-center"
                      >
                        <div className="text-[10px] text-[#1E5680] font-bold">
                          {g.bits}
                        </div>
                        <div className="text-xs font-bold text-noir-bone border-t border-noir-border mt-0.5 pt-0.5">
                          {g.digit}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Binary -> Hex (4-bit groups) */}
                <div className="p-2.5 bg-noir-surface border border-noir-border space-y-1.5">
                  <div className="text-[10px] font-mono text-noir-ash">
                    <strong>4-Bit Groups → Hexadecimal</strong> (since 2<sup>4</sup> = 16):
                  </div>
                  <div className="flex flex-wrap gap-1.5 font-mono">
                    {hexGroups.map((g, idx) => (
                      <div
                        key={idx}
                        className="px-2 py-1 bg-noir-bg border border-noir-border text-center"
                      >
                        <div className="text-[10px] text-[#1E5680] font-bold">
                          {g.bits}
                        </div>
                        <div className="text-xs font-bold text-noir-ochre border-t border-noir-border mt-0.5 pt-0.5">
                          {g.digit}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* PART C: Standard Textbook 0-15 Equivalence Reference Table */}
      <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
              REFERENCE TABLE 1.2C // STANDARD 0–15 EQUIVALENCE
            </div>
            <h3 className="font-display text-sm sm:text-base font-bold text-noir-bone">
              Decimal, 4-Bit Binary, Octal &amp; Hexadecimal (0 to 15)
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setShowRefTable((s) => !s)}
            className="inline-flex items-center space-x-1 px-2.5 py-1 bg-noir-bg border border-noir-border text-[10px] font-mono font-bold text-noir-bone hover:border-noir-bone"
          >
            <span>{showRefTable ? "HIDE TABLE" : "SHOW TABLE"}</span>
            {showRefTable ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
          </button>
        </div>

        <p className="text-xs text-noir-ash leading-relaxed">
          <strong>Exam Tip:</strong> Memorizing the first 16 values (<strong>0000 to 1111</strong>, and <strong>A = 10</strong> through <strong>F = 15</strong>) lets you convert directly between Binary, Octal (first 8 rows), and Hexadecimal on sight without ever dividing in decimal.
        </p>

        {showRefTable && (
          <div className="border border-noir-border bg-noir-bg overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px] border-collapse">
              <thead>
                <tr className="border-b border-noir-border bg-noir-card/60 text-[9px] text-noir-dim uppercase tracking-wider">
                  <th className="py-2 px-3">
                    Decimal (r = 10)
                  </th>
                  <th className="py-2 px-3">
                    4-Bit Binary (r = 2)
                  </th>
                  <th className="py-2 px-3">
                    Octal (r = 8)
                  </th>
                  <th className="py-2 px-3">
                    Hexadecimal (r = 16)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-noir-border">
                {Array.from({ length: 16 }, (_, n) => {
                  const isHexLetter = n >= 10;
                  return (
                    <tr
                      key={n}
                      className={
                        isHexLetter
                          ? "bg-noir-ochre-muted/40 hover:bg-noir-ochre-muted/70"
                          : "hover:bg-noir-surface/60"
                      }
                    >
                      <td className="py-1.5 px-3 font-bold text-noir-bone">
                        ({n})<sub>10</sub>
                      </td>
                      <td className="py-1.5 px-3 text-[#1E5680] font-semibold">
                        ({n.toString(2).padStart(4, "0")})<sub>2</sub>
                      </td>
                      <td className="py-1.5 px-3 text-noir-ash">
                        ({n.toString(8)})<sub>8</sub>
                      </td>
                      <td
                        className={`py-1.5 px-3 font-bold ${
                          isHexLetter ? "text-noir-ochre" : "text-noir-bone"
                        }`}
                      >
                        ({n.toString(16).toUpperCase()})<sub>16</sub>
                        {isHexLetter ? `  [${n}]` : ""}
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
