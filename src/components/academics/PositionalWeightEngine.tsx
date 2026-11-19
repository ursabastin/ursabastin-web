"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, Calculator } from "lucide-react";

type Radix = 2 | 8 | 16;

interface WeightTerm {
  char: string;
  digitVal: number;
  power: number;
  weight: number;
  weightLabel: string;
  product: number;
}

const PRESETS: Record<Radix, string[]> = {
  2: ["101101", "11010110", "1011.101"],
  8: ["752", "3410", "52.4"],
  16: ["2F9", "CAFE", "1A.8"],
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

type ParsedResult =
  | { valid: false; error: string }
  | {
      valid: true;
      cleaned: string;
      terms: WeightTerm[];
      totalDecimal: number;
      bin: string;
      oct: string;
      dec: string;
      hex: string;
    };

export default function PositionalWeightEngine() {
  const [base, setBase] = useState<Radix>(2);
  const [rawInput, setRawInput] = useState<string>("101101");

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
        error: `Invalid character for Base-${base}. Allowed digits: ${allowed}.`,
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
        weightLabel: `${base}^${power}`,
        product: digitVal * weight,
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
        weightLabel: `${base}^(${power})`,
        product: digitVal * weight,
      });
    }

    const totalDecimal = terms.reduce((sum, t) => sum + t.product, 0);

    return {
      valid: true as const,
      cleaned,
      terms,
      totalDecimal,
      bin: formatRadixFromDecimal(totalDecimal, 2),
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

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            LAB 1.1C // POSITIONAL WEIGHT ENGINE
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Dynamic Place-Value Decomposition (Σ dᵢ × rⁱ)
          </h3>
        </div>

        <div className="grid grid-cols-3 sm:flex gap-1.5 shrink-0">
          {([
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
          {/* Visual Digit Tiles */}
          <div className="flex flex-wrap gap-2">
            {parsed.terms.map((t, idx) => (
              <div
                key={`${idx}-${t.power}`}
                className="min-w-[74px] flex-1 sm:flex-initial p-2 bg-noir-bg border border-noir-border text-center space-y-1 font-mono"
              >
                <div className="text-[9px] text-noir-dim">
                  i = {t.power}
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
                  × {t.weightLabel}
                </div>
                <div className="text-[10px] pt-1 border-t border-noir-border font-bold text-[#1B6B46]">
                  = {Number(t.product.toFixed(6))}
                </div>
              </div>
            ))}
          </div>

          {/* Line-by-Line Mathematical Weights Table */}
          <div className="border border-noir-border bg-noir-bg overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px] border-collapse">
              <thead>
                <tr className="border-b border-noir-border bg-noir-card/60 text-[9px] text-noir-dim uppercase tracking-wider">
                  <th className="py-2 px-3">Index (i)</th>
                  <th className="py-2 px-3">Digit (dᵢ)</th>
                  <th className="py-2 px-3">Place Weight (rⁱ)</th>
                  <th className="py-2 px-3">Expansion (dᵢ × rⁱ)</th>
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
                      {t.weightLabel} = {Number(t.weight.toFixed(6))}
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
                  <td colSpan={4} className="py-2 px-3 text-noir-bone uppercase text-[10px] tracking-wider">
                    Σ Positional Sum ({parsed.cleaned})₍{base}₎
                  </td>
                  <td className="py-2 px-3 text-right text-noir-ochre text-xs sm:text-sm">
                    ({parsed.dec})₁₀
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Cross-Radix Readout Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: "BINARY (2)", val: parsed.bin },
              { label: "OCTAL (8)", val: parsed.oct },
              { label: "DECIMAL (10)", val: parsed.dec },
              { label: "HEX (16)", val: parsed.hex },
            ].map((item) => (
              <div
                key={item.label}
                className="p-2.5 bg-noir-bg border border-noir-border min-w-0"
              >
                <div className="text-[9px] text-noir-dim tracking-wider uppercase">
                  {item.label}
                </div>
                <div className="text-xs font-mono font-bold text-noir-bone mt-0.5 truncate">
                  {item.val}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
