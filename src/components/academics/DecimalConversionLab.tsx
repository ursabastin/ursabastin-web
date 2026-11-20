"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, ArrowDown, ArrowUp, Divide } from "lucide-react";

type TargetBase = 2 | 8 | 16;

interface DivisionStep {
  dividend: number;
  quotient: number;
  remainder: number;
  remainderChar: string;
}

interface FractionStep {
  fractionIn: number;
  product: number;
  carry: number;
  carryChar: string;
  remainderFrac: number;
}

const PRESETS = ["25.625", "95", "108", "175.5", "300.25"];

type ParsedDecimal =
  | { valid: false; error: string }
  | {
      valid: true;
      cleaned: string;
      intPart: number;
      fracPart: number;
      divSteps: DivisionStep[];
      fracSteps: FractionStep[];
      intResult: string;
      fracResult: string;
      fracExact: boolean;
    };

export default function DecimalConversionLab() {
  const [rawInput, setRawInput] = useState<string>("25.625");
  const [targetBase, setTargetBase] = useState<TargetBase>(2);

  const parsed = useMemo<ParsedDecimal>(() => {
    const cleaned = rawInput.trim();
    if (!cleaned) {
      return { valid: false, error: "Enter a decimal number (e.g., 25.625)." };
    }
    if (!/^\d*(\.\d*)?$/.test(cleaned) || cleaned === ".") {
      return {
        valid: false,
        error: "Decimal numbers allow digits 0–9 and at most one decimal point (.).",
      };
    }

    const parts = cleaned.split(".");
    const intStr = parts[0] || "0";
    const fracStr = parts[1] ?? "";

    if (intStr.length > 6 || fracStr.length > 6) {
      return {
        valid: false,
        error: "Limit: up to 6 integer digits and 6 decimal fractional digits.",
      };
    }

    const intPart = parseInt(intStr, 10);
    const fracPart = fracStr ? parseFloat(`0.${fracStr}`) : 0;

    // 1. Successive Division Ladder for Integer Part
    const divSteps: DivisionStep[] = [];
    if (intPart === 0) {
      divSteps.push({
        dividend: 0,
        quotient: 0,
        remainder: 0,
        remainderChar: "0",
      });
    } else {
      let cur = intPart;
      while (cur > 0) {
        const q = Math.floor(cur / targetBase);
        const r = cur % targetBase;
        divSteps.push({
          dividend: cur,
          quotient: q,
          remainder: r,
          remainderChar: r.toString(targetBase).toUpperCase(),
        });
        cur = q;
      }
    }

    const intResult = divSteps
      .map((s) => s.remainderChar)
      .reverse()
      .join("");

    // 2. Repeated Multiplication Table for Fractional Part
    const fracSteps: FractionStep[] = [];
    let curFrac = fracPart;
    let fracExact = true;

    if (curFrac > 1e-9) {
      for (let step = 0; step < 6 && curFrac > 1e-9; step++) {
        const prod = Number((curFrac * targetBase).toFixed(10));
        const carry = Math.floor(prod + 1e-9);
        const remainderFrac = Number((prod - carry).toFixed(10));
        fracSteps.push({
          fractionIn: curFrac,
          product: prod,
          carry,
          carryChar: carry.toString(targetBase).toUpperCase(),
          remainderFrac: Math.max(0, remainderFrac),
        });
        curFrac = Math.max(0, remainderFrac);
      }
      if (curFrac > 1e-9) {
        fracExact = false;
      }
    }

    const fracResult = fracSteps.map((s) => s.carryChar).join("");

    return {
      valid: true,
      cleaned,
      intPart,
      fracPart,
      divSteps,
      fracSteps,
      intResult,
      fracResult,
      fracExact,
    };
  }, [rawInput, targetBase]);

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            CHALKBOARD DIVISION LADDER {"//"} RULE 1B: DECIMAL → ANY BASE
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Successive Division (Int ↑) &amp; Fraction Multiplier (↓)
          </h3>
        </div>

        <div className="grid grid-cols-3 sm:flex gap-1.5 shrink-0">
          {([
            { b: 2 as TargetBase, label: "Binary (2)" },
            { b: 8 as TargetBase, label: "Octal (8)" },
            { b: 16 as TargetBase, label: "Hex (16)" },
          ]).map((opt) => (
            <button
              key={opt.b}
              type="button"
              onClick={() => setTargetBase(opt.b)}
              className={`min-h-[44px] px-4 py-2.5 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
                targetBase === opt.b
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
            htmlFor="rule1b-input"
            className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-noir-dim tracking-wider uppercase shrink-0"
          >
            <Divide size={12} className="text-noir-ochre" />
            <span>DECIMAL INPUT:</span>
          </label>
          <input
            id="rule1b-input"
            type="text"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder="25.625"
            className="flex-1 min-h-[44px] px-3 py-2 bg-noir-surface border border-noir-border focus:border-noir-bone outline-none font-mono text-sm font-bold text-noir-bone"
          />
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setRawInput(p)}
                className={`min-h-[40px] px-3.5 py-2 border text-[10px] font-mono font-bold transition-colors ${
                  rawInput.trim() === p
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                }`}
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
          {/* Two-Panel Calculation Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* Left Card: Integer Division */}
            <div className="border border-noir-border bg-noir-bg p-3.5 flex flex-col justify-between space-y-3">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-[#1B6B46] uppercase tracking-wider">
                    INTEGER DIVISION: ({parsed.intPart})<sub>10</sub> ÷ {targetBase}
                  </span>
                  <span className="text-[9px] font-mono font-bold text-[#1B6B46] uppercase">
                    SUCCESSIVE DIVISION
                  </span>
                </div>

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
                      {parsed.divSteps.map((step, i) => {
                        const isTopLsb = i === 0;
                        const isBottomMsb = i === parsed.divSteps.length - 1;
                        return (
                          <tr key={i}>
                            <td className="py-1.5 px-2.5 text-noir-ash">
                              {step.dividend} ÷ {targetBase}
                            </td>
                            <td className="py-1.5 px-2.5 text-noir-bone">
                              {step.quotient}
                            </td>
                            <td className="py-1.5 px-2.5 text-right font-bold text-[#1B6B46] whitespace-nowrap">
                              <span>
                                {step.remainderChar}
                                {step.remainder >= 10 ? ` (${step.remainder})` : ""}
                              </span>
                              {parsed.divSteps.length === 1 ? (
                                <span className="ml-1.5 px-1.5 py-0.5 bg-[#1B6B46] text-[#F4F1E8] text-[9px]">
                                  MSB/LSB
                                </span>
                              ) : isTopLsb ? (
                                <span className="ml-1.5 px-1.5 py-0.5 bg-noir-bg border border-noir-border text-noir-ash text-[9px]">
                                  LSB
                                </span>
                              ) : isBottomMsb ? (
                                <span className="ml-1.5 px-1.5 py-0.5 bg-[#1B6B46] text-[#F4F1E8] text-[9px]">
                                  MSB
                                </span>
                              ) : null}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-[10px] font-mono text-noir-ash flex flex-wrap items-center justify-between gap-1 px-1">
                  <span>
                    <strong className="text-[#1B6B46]">Bottom = MSB</strong> (Most Significant Bit)
                  </span>
                  <span>
                    <strong className="text-noir-bone">Top = LSB</strong> (Least Significant Bit)
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono bg-[#1B6B46]/15 border-2 border-[#1B6B46] px-2.5 py-2 text-[#1B6B46]">
                  <span className="inline-flex items-center space-x-1 font-extrabold tracking-wide">
                    <ArrowUp size={14} className="shrink-0" />
                    <span>READ BOTTOM TO TOP:</span>
                  </span>
                  <strong className="text-xs sm:text-sm">
                    ({parsed.intResult})<sub>{targetBase}</sub>
                  </strong>
                </div>
              </div>
            </div>

            {/* Right Card: Fraction Multiplication */}
            <div className="border border-noir-border bg-noir-bg p-3.5 flex flex-col justify-between space-y-3">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold text-[#1E5680] uppercase tracking-wider">
                    FRACTION MULTIPLICATION: ({parsed.fracPart})<sub>10</sub> × {targetBase}
                  </span>
                  <span className="text-[9px] font-mono font-bold text-[#1E5680] uppercase">
                    READ ↓ TOP TO BOTTOM
                  </span>
                </div>

                {parsed.fracSteps.length === 0 ? (
                  <div className="p-4 bg-noir-surface border border-noir-border text-xs font-mono text-noir-dim text-center">
                    No fractional part — integer conversion only.
                  </div>
                ) : (
                  <div className="border border-noir-border bg-noir-surface overflow-x-auto">
                    <table className="w-full text-left font-mono text-[11px] border-collapse">
                      <thead>
                        <tr className="border-b border-noir-border text-[9px] text-noir-dim uppercase">
                          <th className="py-1.5 px-2">Multiply</th>
                          <th className="py-1.5 px-2">Product</th>
                          <th className="py-1.5 px-2">Carry</th>
                          <th className="py-1.5 px-2 text-right">Frac</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-noir-border">
                        {parsed.fracSteps.map((step, i) => (
                          <tr key={i}>
                            <td className="py-1.5 px-2 text-noir-ash">
                              {step.fractionIn} × {targetBase}
                            </td>
                            <td className="py-1.5 px-2 text-noir-bone">
                              {step.product}
                            </td>
                            <td className="py-1.5 px-2 font-bold text-[#1E5680]">
                              {step.carryChar}
                              {step.carry >= 10 ? ` (${step.carry})` : ""}
                            </td>
                            <td className="py-1.5 px-2 text-right text-noir-dim">
                              {step.remainderFrac}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                {parsed.fracSteps.length > 0 && (
                  <div className="text-[10px] font-mono text-noir-dim">
                    {parsed.fracExact
                      ? "Exact termination reached (remaining fraction = 0)."
                      : "Truncated at 6 fractional places (repeating fraction)."}
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono bg-[#1E5680]/15 border-2 border-[#1E5680] px-2.5 py-2 text-[#1E5680]">
                  <span className="inline-flex items-center space-x-1 font-extrabold tracking-wide">
                    <ArrowDown size={14} className="shrink-0" />
                    <span>READ TOP TO BOTTOM:</span>
                  </span>
                  <strong className="text-xs sm:text-sm">
                    (.{parsed.fracResult || "0"})<sub>{targetBase}</sub>
                  </strong>
                </div>
              </div>
            </div>
          </div>

          {/* Final Combined Output Pill */}
          <div className="p-3.5 bg-noir-bg border-2 border-noir-bone flex flex-wrap items-center justify-between gap-2 font-mono">
            <span className="text-[10px] font-bold text-noir-dim uppercase tracking-wider">
              COMBINED BASE-{targetBase} ANSWER
            </span>
            <div className="text-sm sm:text-base font-bold text-noir-bone">
              ({parsed.cleaned})<sub>10</sub> ={" "}
              <span className="text-noir-ochre">
                ({parsed.intResult}
                {parsed.fracResult ? `.${parsed.fracResult}` : ""})<sub>{targetBase}</sub>
              </span>
            </div>
          </div>
        </>
      )}

      {/* Teacher Note (Conversational Mentor Prose) */}
      <div className="p-3.5 bg-noir-bg border border-noir-border border-l-4 border-l-[#1B6B46] text-xs text-noir-ash leading-relaxed space-y-1">
        <div className="text-[10px] font-mono font-bold text-[#1B6B46] uppercase tracking-wider">
          TEACHER NOTE {"//"} SUCCESSIVE DIVISION, MSB &amp; LSB
        </div>
        <p>
          <strong>Successive Division</strong> peels off the smallest crumb first — that first remainder at the top is your{" "}
          <strong className="text-noir-bone">LSB (Least Significant Bit)</strong>, and the final remainder at the bottom is your{" "}
          <strong className="text-noir-bone">MSB (Most Significant Bit)</strong>. Read remainders{" "}
          <strong className="text-[#1B6B46]">↑ bottom to top</strong> for the integer, and read carries{" "}
          <strong className="text-[#1E5680]">↓ top to bottom</strong> for the fraction.
        </p>
      </div>
    </div>
  );
}
