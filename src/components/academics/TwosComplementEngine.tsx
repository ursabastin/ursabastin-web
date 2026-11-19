"use client";

import React, { useMemo, useState } from "react";

function toBitArray(val: number, width: number): number[] {
  return Array.from({ length: width }, (_, i) => (val >> (width - 1 - i)) & 1);
}

export default function TwosComplementEngine() {
  const [bits, setBits] = useState<4 | 8>(8);
  const [valA, setValA] = useState<number>(25);
  const [valB, setValB] = useState<number>(42);

  const maxUnsigned = bits === 4 ? 7 : 127;

  const clampedA = Math.max(0, Math.min(maxUnsigned, valA));
  const clampedB = Math.max(0, Math.min(maxUnsigned, valB));

  const trace = useMemo(() => {
    const mask = (1 << bits) - 1;
    const binA = toBitArray(clampedA, bits);
    const binB = toBitArray(clampedB, bits);

    const onesCompBVal = (~clampedB) & mask;
    const binOnesCompB = toBitArray(onesCompBVal, bits);

    const twosCompBFull = onesCompBVal + 1;
    const twosCompBVal = twosCompBFull & mask;
    const binTwosCompB = toBitArray(twosCompBVal, bits);

    // Column-by-column addition of A + twosCompBVal
    const carries: number[] = Array(bits + 1).fill(0);
    const sumBits: number[] = Array(bits).fill(0);
    for (let i = bits - 1; i >= 0; i--) {
      const bitA = binA[i];
      const bitC = binTwosCompB[i];
      const carryIn = carries[i + 1];
      const colSum = bitA + bitC + carryIn;
      sumBits[i] = colSum & 1;
      carries[i] = colSum >> 1;
    }

    const endCarry = carries[0];
    const sumVal = parseInt(sumBits.join(""), 2);

    const isZeroSubtrahend = clampedB === 0;
    const isPositiveOrZero = isZeroSubtrahend || endCarry === 1;

    // Recovery for negative result (when End Carry = 0 and B > 0)
    const sumOnesCompVal = (~sumVal) & mask;
    const binSumOnesComp = toBitArray(sumOnesCompVal, bits);
    const magnitude = (sumOnesCompVal + 1) & mask;
    const binMagnitude = toBitArray(magnitude, bits);

    const diff = clampedA - clampedB;

    return {
      binA,
      binB,
      binOnesCompB,
      binTwosCompB,
      carries,
      sumBits,
      endCarry,
      sumVal,
      isZeroSubtrahend,
      isPositiveOrZero,
      binSumOnesComp,
      magnitude,
      binMagnitude,
      diff,
    };
  }, [bits, clampedA, clampedB]);

  const handleWidthChange = (nextWidth: 4 | 8) => {
    setBits(nextWidth);
    const nextMax = nextWidth === 4 ? 7 : 127;
    if (valA > nextMax || valB > nextMax) {
      setValA(nextWidth === 4 ? 5 : 25);
      setValB(nextWidth === 4 ? 7 : 42);
    }
  };

  const presets =
    bits === 8
      ? [
          { a: 45, b: 19, label: "45 − 19 (+26)" },
          { a: 25, b: 42, label: "25 − 42 (−17)" },
          { a: 12, b: 12, label: "12 − 12 (0)" },
          { a: 100, b: 37, label: "100 − 37 (+63)" },
        ]
      : [
          { a: 6, b: 2, label: "6 − 2 (+4)" },
          { a: 3, b: 6, label: "3 − 6 (−3)" },
          { a: 5, b: 5, label: "5 − 5 (0)" },
          { a: 7, b: 0, label: "7 − 0 (+7)" },
        ];

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            LAB 1.3 // 2&apos;S COMPLEMENT SUBTRACTION ENGINE
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Signed Subtraction via Addition: A − B = A + (2&apos;s Comp of B)
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:flex gap-1.5 shrink-0">
          {([4, 8] as const).map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => handleWidthChange(w)}
              className={`px-2.5 py-1 border text-[10px] font-mono font-bold transition-colors ${
                bits === w
                  ? "bg-noir-bone text-noir-bg border-noir-bone"
                  : "bg-noir-bg border-noir-border text-noir-ash hover:border-noir-bone"
              }`}
            >
              {w}-BIT (0..{w === 4 ? 7 : 127})
            </button>
          ))}
        </div>
      </div>

      {/* Inputs & Presets */}
      <div className="p-3 sm:p-4 bg-noir-bg border border-noir-border space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <label className="block space-y-1">
            <span className="text-[9px] font-bold text-noir-dim uppercase tracking-wider">
              MINUEND A (0..{maxUnsigned})
            </span>
            <input
              type="number"
              min={0}
              max={maxUnsigned}
              value={clampedA}
              onChange={(e) =>
                setValA(Math.max(0, Math.min(maxUnsigned, Number(e.target.value) || 0)))
              }
              className="w-full px-3 py-1.5 bg-noir-surface border border-noir-border focus:border-noir-bone outline-none font-mono text-sm font-bold text-noir-bone"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-[9px] font-bold text-noir-dim uppercase tracking-wider">
              SUBTRAHEND B (0..{maxUnsigned})
            </span>
            <input
              type="number"
              min={0}
              max={maxUnsigned}
              value={clampedB}
              onChange={(e) =>
                setValB(Math.max(0, Math.min(maxUnsigned, Number(e.target.value) || 0)))
              }
              className="w-full px-3 py-1.5 bg-noir-surface border border-noir-border focus:border-noir-bone outline-none font-mono text-sm font-bold text-noir-bone"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[9px] font-bold text-noir-dim uppercase mr-1">
            PRESETS:
          </span>
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setValA(p.a);
                setValB(p.b);
              }}
              className={`px-2 py-0.5 border text-[10px] font-mono font-bold transition-colors ${
                clampedA === p.a && clampedB === p.b
                  ? "bg-noir-bone text-noir-bg border-noir-bone"
                  : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Step-by-Step Arithmetic Trace */}
      <div className="space-y-2.5 font-mono text-xs">
        {/* Step 1: Binary Representation */}
        <div className="p-3 bg-noir-bg border border-noir-border space-y-1.5">
          <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
            STEP 1 // {bits}-BIT BINARY REPRESENTATION
          </div>
          <div className="flex justify-between">
            <span className="text-noir-ash">A = ({clampedA})₁₀</span>
            <span className="font-bold text-noir-bone tracking-widest">
              {trace.binA.join("")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-noir-ash">B = ({clampedB})₁₀</span>
            <span className="font-bold text-noir-bone tracking-widest">
              {trace.binB.join("")}
            </span>
          </div>
        </div>

        {/* Step 2 & 3: 1's Complement and 2's Complement of B */}
        <div className="p-3 bg-noir-bg border border-noir-border space-y-1.5">
          <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
            STEP 2 &amp; 3 // FORM 2&apos;S COMPLEMENT OF B (−B = B̅ + 1)
          </div>
          <div className="flex justify-between">
            <span className="text-noir-ash">1&apos;s Complement (Invert all bits B̅):</span>
            <span className="font-bold text-[#1E5680] tracking-widest">
              {trace.binOnesCompB.join("")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-noir-ash">
              2&apos;s Complement (B̅ + 1{trace.isZeroSubtrahend ? " wraps carry to 0" : ""}):
            </span>
            <span className="font-bold text-[#1B6B46] tracking-widest">
              {trace.binTwosCompB.join("")}
            </span>
          </div>
        </div>

        {/* Step 4: Column-Aligned Binary Addition */}
        <div className="p-3 bg-noir-bg border border-noir-border space-y-2 overflow-x-auto">
          <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
            STEP 4 // ADDITION: A + 2&apos;S COMP(B)
          </div>

          <div className="min-w-[260px] p-2.5 bg-noir-surface border border-noir-border space-y-1">
            {/* Carry Row */}
            <div className="flex items-center justify-between text-[10px] text-noir-ochre">
              <span>Carries:</span>
              <div className="flex items-center gap-1.5 tracking-widest">
                <span className="px-1 bg-noir-ochre-muted border border-noir-border font-bold">
                  C={trace.endCarry}
                </span>
                <span>{trace.carries.slice(1).join("")}</span>
              </div>
            </div>

            {/* Operand A */}
            <div className="flex items-center justify-between">
              <span className="text-noir-ash">A ({clampedA}):</span>
              <span className="font-bold text-noir-bone tracking-widest">
                {trace.binA.join("")}
              </span>
            </div>

            {/* Operand -B */}
            <div className="flex items-center justify-between">
              <span className="text-noir-ash">+ 2&apos;s Comp(B):</span>
              <span className="font-bold text-[#1B6B46] tracking-widest">
                {trace.binTwosCompB.join("")}
              </span>
            </div>

            {/* Sum Row */}
            <div className="flex items-center justify-between border-t-2 border-noir-bone pt-1.5">
              <span className="font-bold text-noir-bone">Result Bits:</span>
              <div className="flex items-center gap-1.5 tracking-widest">
                <span
                  className="px-1.5 py-0.5 border text-[10px] font-bold"
                  style={{
                    color: trace.endCarry === 1 ? "#1B6B46" : "#9A6B10",
                    borderColor: trace.endCarry === 1 ? "#1B6B46" : "#9A6B10",
                    backgroundColor:
                      trace.endCarry === 1
                        ? "rgba(27, 107, 70, 0.12)"
                        : "rgba(154, 107, 16, 0.14)",
                  }}
                >
                  C_out={trace.endCarry}
                </span>
                <span className="font-bold text-sm text-noir-bone">
                  {trace.sumBits.join("")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Step 5: Carry Evaluation & Final Signed Result */}
        <div
          className={`p-3.5 border-2 space-y-2 ${
            trace.isPositiveOrZero
              ? "border-[#1B6B46] bg-[#1B6B46]/10"
              : "border-[#9A6B10] bg-noir-ochre-muted/60"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="text-[10px] font-bold uppercase tracking-wider"
              style={{ color: trace.isPositiveOrZero ? "#1B6B46" : "#9A6B10" }}
            >
              STEP 5 // CARRY CHECK &amp; SIGNED INTERPRETATION
            </span>
            <span className="text-sm sm:text-base font-bold text-noir-bone">
              {clampedA} − {clampedB} ={" "}
              <span
                style={{
                  color: trace.diff < 0 ? "#A82835" : "#1B6B46",
                }}
              >
                {trace.diff > 0 ? `+${trace.diff}` : trace.diff}
              </span>
            </span>
          </div>

          {trace.isZeroSubtrahend ? (
            <p className="text-[11px] text-noir-bone leading-relaxed">
              Subtrahend <strong>B = 0</strong>: 2&apos;s complement of 0 wraps to{" "}
              <strong>{trace.binTwosCompB.join("")}</strong>, leaving A unchanged as{" "}
              <strong>
                {trace.sumBits.join("")} (+{clampedA})
              </strong>
              .
            </p>
          ) : trace.endCarry === 1 ? (
            <p className="text-[11px] text-noir-bone leading-relaxed">
              <strong>End Carry = 1 (A ≥ B):</strong> Discard the end carry bit. The remaining{" "}
              {bits}-bit sum{" "}
              <strong className="text-[#1B6B46]">{trace.sumBits.join("")}</strong> is a
              positive magnitude equal to <strong>+{trace.diff}</strong>.
            </p>
          ) : (
            <div className="text-[11px] text-noir-bone leading-relaxed space-y-1">
              <p>
                <strong>End Carry = 0 (A &lt; B):</strong> No end carry indicates a{" "}
                <strong className="text-[#A82835]">negative</strong> result stored in 2&apos;s
                complement form ({trace.sumBits.join("")}).
              </p>
              <p>
                To read magnitude: invert ({trace.binSumOnesComp.join("")}) + 1 ={" "}
                <strong>
                  {trace.binMagnitude.join("")} ({trace.magnitude})
                </strong>{" "}
                → Final signed result: <strong className="text-[#A82835]">−{trace.magnitude}</strong>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
