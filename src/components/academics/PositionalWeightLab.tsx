"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, Calculator } from "lucide-react";

type Radix = 2 | 8 | 16;

interface WeightTerm {
  char: string;
  digitVal: number;
  power: number;
  weight: number;
  product: number;
  isFraction: boolean;
}

const PRESETS: Record<Radix, string[]> = {
  2: ["1101.101", "101101", "11010.01"],
  8: ["23.4", "55", "157.2"],
  16: ["1A.8", "2D", "3F.C"],
};

type ParsedResult =
  | { valid: false; error: string }
  | {
      valid: true;
      cleaned: string;
      terms: WeightTerm[];
      totalDecimal: number;
      decFormatted: string;
    };

export default function PositionalWeightLab() {
  const [base, setBase] = useState<Radix>(2);
  const [rawInput, setRawInput] = useState<string>("1101.101");

  const parsed = useMemo<ParsedResult>(() => {
    const cleaned = rawInput.trim().toUpperCase();
    if (!cleaned) {
      return { valid: false, error: "Enter at least one digit to compute weights." };
    }

    const parts = cleaned.split(".");
    if (parts.length > 2) {
      return { valid: false, error: "Only one radix point (.) is permitted." };
    }

    const intPart = parts[0] || "0";
    const fracPart = parts[1] ?? "";

    if (parts.length === 2 && !parts[0] && !parts[1]) {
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
        : /^[0-9A-F]+$/;

    if ((intPart && !validRegex.test(intPart)) || (fracPart && !validRegex.test(fracPart))) {
      const allowed =
        base === 2 ? "0–1" : base === 8 ? "0–7" : "0–9 and A–F";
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
    const decFormatted = Number.isInteger(totalDecimal)
      ? String(totalDecimal)
      : Number(totalDecimal.toFixed(6)).toString();

    return {
      valid: true,
      cleaned,
      terms,
      totalDecimal,
      decFormatted,
    };
  }, [rawInput, base]);

  const handleBaseChange = (nextBase: Radix) => {
    setBase(nextBase);
    setRawInput(PRESETS[nextBase][0]);
  };

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            CHALKBOARD LADDER &amp; SOLVER {"//"} ANY BASE → DECIMAL
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Positional Power Strip &amp; Garware Exam Format
          </h3>
        </div>

        <div className="grid grid-cols-3 sm:flex gap-1.5 shrink-0">
          {([
            { r: 2 as Radix, label: "Binary (2)" },
            { r: 8 as Radix, label: "Octal (8)" },
            { r: 16 as Radix, label: "Hex (16)" },
          ]).map((opt) => (
            <button
              key={opt.r}
              type="button"
              onClick={() => handleBaseChange(opt.r)}
              className={`min-h-[44px] px-3.5 py-2 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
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

      {/* The Positional Power Strip (Chalkboard Diagram) */}
      <div className="p-3 sm:p-4 bg-noir-bg border border-noir-border space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
          <span className="font-bold text-noir-ochre uppercase tracking-wider">
            CHALKBOARD POWER STRIP (BASE r = {base})
          </span>
          <span className="text-noir-dim">
            ← INTEGER (r⁰, r¹, r²…) • ANCHOR DOT (.) • FRACTIONS (1/r, 1/r²…) →
          </span>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="min-w-[540px] flex items-stretch gap-1.5 font-mono text-center">
            {[3, 2, 1, 0].map((p) => (
              <div
                key={`int-${p}`}
                className={`flex-1 p-2 border ${
                  p === 0
                    ? "bg-[#1B6B46]/10 border-[#1B6B46]"
                    : "bg-noir-surface border-noir-border"
                }`}
              >
                <div className="text-[9px] text-noir-dim uppercase">
                  {p === 0 ? "ONES SLOT" : `POS +${p}`}
                </div>
                <div className="text-xs font-bold text-noir-bone mt-0.5">
                  r<sup>{p}</sup> = {base}
                  <sup>{p}</sup>
                </div>
                <div
                  className={`text-[11px] font-bold mt-0.5 ${
                    p === 0 ? "text-[#1B6B46]" : "text-[#1E5680]"
                  }`}
                >
                  × {Math.pow(base, p)}
                </div>
              </div>
            ))}

            {/* Center Anchor Dot */}
            <div className="px-3 py-2 bg-noir-ochre-muted border-2 border-noir-ochre flex flex-col items-center justify-center shrink-0">
              <span className="text-[8px] font-extrabold text-noir-ochre uppercase tracking-wider">
                ANCHOR DOT
              </span>
              <span className="text-2xl font-extrabold text-noir-ochre leading-none">
                .
              </span>
            </div>

            {[-1, -2, -3].map((p) => (
              <div
                key={`frac-${p}`}
                className="flex-1 p-2 bg-noir-surface border border-[#1E5680]/60"
              >
                <div className="text-[9px] text-noir-dim uppercase">
                  FRAC {p}
                </div>
                <div className="text-xs font-bold text-noir-bone mt-0.5">
                  r<sup>{p}</sup> = {base}
                  <sup>{p}</sup>
                </div>
                <div className="text-[11px] font-bold text-noir-ochre mt-0.5">
                  1/{Math.pow(base, Math.abs(p))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-2.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs text-noir-bone leading-relaxed">
          <strong>Teacher Tip:</strong> &ldquo;The digit right next to the dot is ALWAYS multiplied by{" "}
          <strong>1</strong>, no matter what base you are in (
          <code className="font-mono">2⁰ = 1, 8⁰ = 1, 16⁰ = 1</code>)!&rdquo;
        </div>
      </div>

      {/* Input Row & Presets */}
      <div className="p-3 sm:p-4 bg-noir-bg border border-noir-border space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label
            htmlFor="rule1a-input"
            className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-noir-dim tracking-wider uppercase shrink-0"
          >
            <Calculator size={12} className="text-noir-ochre" />
            <span>NUMBER IN BASE-{base}:</span>
          </label>
          <input
            id="rule1a-input"
            type="text"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder={PRESETS[base][0]}
            className="flex-1 min-h-[40px] px-3 py-1.5 bg-noir-surface border border-noir-border focus:border-noir-bone outline-none font-mono text-sm font-bold text-noir-bone uppercase"
          />
          <div className="flex flex-wrap gap-1.5">
            {PRESETS[base].map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setRawInput(p)}
                className="min-h-[36px] px-2.5 py-1 bg-noir-surface border border-noir-border hover:border-noir-bone text-[10px] font-mono font-bold text-noir-ash hover:text-noir-bone transition-colors"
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
          {/* Horizontal Column Grid */}
          <div className="flex flex-wrap items-stretch gap-1.5 sm:gap-2">
            {parsed.terms.map((t, idx) => {
              const isFirstInt = idx === 0;
              const isLastTerm = idx === parsed.terms.length - 1;
              const showRadixPointBefore =
                t.isFraction && idx > 0 && !parsed.terms[idx - 1].isFraction;

              return (
                <React.Fragment key={`${idx}-${t.power}`}>
                  {showRadixPointBefore && (
                    <div className="flex flex-col items-center justify-center px-2.5 py-2 bg-noir-ochre-muted border-2 border-noir-ochre font-mono">
                      <span className="text-[8px] text-noir-ochre font-extrabold tracking-wider uppercase">
                        ANCHOR DOT
                      </span>
                      <span className="text-2xl font-extrabold text-noir-ochre leading-none">
                        .
                      </span>
                    </div>
                  )}
                  <div
                    className={`min-w-[74px] flex-1 sm:flex-initial p-2 bg-noir-bg border text-center space-y-1 font-mono flex flex-col justify-between ${
                      t.isFraction
                        ? "border-[#1E5680]/60 border-b-2 border-b-[#1E5680]"
                        : "border-noir-border border-b-2 border-b-noir-bone"
                    }`}
                  >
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
                      {t.isFraction && (
                        <div className="text-[9px] text-noir-ochre font-bold leading-tight mt-0.5">
                          1/{Math.pow(base, Math.abs(t.power))} ={" "}
                          {Number(t.weight.toFixed(4))}
                        </div>
                      )}
                    </div>
                    <div className="text-[10px] pt-1 border-t border-noir-border font-bold text-[#1B6B46]">
                      = {Number(t.product.toFixed(6))}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Line-by-Line Weights Table */}
          <div className="border border-noir-border bg-noir-bg overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px] border-collapse">
              <thead>
                <tr className="border-b border-noir-border bg-noir-card/60 text-[9px] text-noir-dim uppercase tracking-wider">
                  <th className="py-2 px-3">Index (i)</th>
                  <th className="py-2 px-3">
                    Face Digit (d<sub>i</sub>)
                  </th>
                  <th className="py-2 px-3">
                    Base Power (r<sup>i</sup>)
                  </th>
                  <th className="py-2 px-3">
                    Calculation (d<sub>i</sub> × r<sup>i</sup>)
                  </th>
                  <th className="py-2 px-3 text-right">Weight</th>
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
            </table>
          </div>

          {/* Exact 3-Line Garware Exam Paper Format */}
          <div className="p-3.5 sm:p-4 bg-noir-bg border-2 border-noir-bone space-y-2 font-mono text-xs overflow-x-auto">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              EXACT 3-LINE GARWARE EXAM PAPER FORMAT
            </div>

            <div className="space-y-1.5 whitespace-nowrap">
              <div className="text-noir-bone">
                <span className="text-noir-dim mr-2">Line 1 (Expand):</span>(
                {parsed.cleaned})<sub>{base}</sub> ={" "}
                {parsed.terms.map((t, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && " + "}
                    <span>
                      ({t.digitVal} × {base}
                      <sup>{t.power}</sup>)
                    </span>
                  </React.Fragment>
                ))}
              </div>

              <div className="text-noir-ash">
                <span className="text-noir-dim mr-2">Line 2 (Evaluate):</span>={" "}
                {parsed.terms
                  .map((t) => String(Number(t.product.toFixed(6))))
                  .join(" + ")}
              </div>

              <div className="text-sm font-bold text-[#1B6B46] pt-1 border-t border-noir-border">
                <span className="text-[11px] text-noir-dim mr-2 font-normal">
                  Line 3 (Answer):
                </span>
                = ({parsed.decFormatted})<sub>10</sub>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Rule 1A Conversational Mentor Note */}
      <div className="p-3.5 bg-noir-bg border border-noir-border border-l-4 border-l-noir-ochre text-xs text-noir-ash leading-relaxed space-y-1">
        <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-wider">
          TEACHER NOTE {"//"} POSITIONAL WEIGHTS (RULE 1A)
        </div>
        <p>
          Every digit only means something because of its <strong className="text-noir-bone">Positional Weight (r<sup>i</sup>)</strong> around the dot. Moving left multiplies weights by <strong className="text-noir-bone">r</strong> each column (<strong className="text-noir-bone">r<sup>0</sup> = 1, r<sup>1</sup>, r<sup>2</sup>…</strong>); moving right slices into fractions (<strong className="text-noir-bone">1/r, 1/r<sup>2</sup>…</strong>). Sum every column and you land straight in Decimal.
        </p>
      </div>
    </div>
  );
}
