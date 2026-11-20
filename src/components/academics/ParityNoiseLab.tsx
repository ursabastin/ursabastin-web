"use client";

import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  RotateCcw,
  ShieldAlert,
  Zap,
} from "lucide-react";

type ParityMode = "even" | "odd";

const DATA_PRESETS = ["1010001", "1100110", "1000001", "0110000"];

function calculateParity(bits7: string, mode: ParityMode) {
  const count1s = (bits7.match(/1/g) || []).length;
  const p =
    mode === "even" ? (count1s % 2 === 0 ? 0 : 1) : count1s % 2 === 0 ? 1 : 0;
  return { p, frame: `${p}${bits7}`, count1s };
}

export default function ParityNoiseLab() {
  const [dataInput, setDataInput] = useState<string>("1010001");
  const [mode, setMode] = useState<ParityMode>("even");
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  const handleDataChange = (val: string) => {
    setDataInput(val);
    setFlippedIndices([]);
  };

  const handleModeChange = (nextMode: ParityMode) => {
    setMode(nextMode);
    setFlippedIndices([]);
  };

  const parsed = useMemo(() => {
    const cleaned = dataInput.trim();
    if (!/^[01]{7}$/.test(cleaned)) {
      return {
        valid: false as const,
        error: "Enter exactly 7 data bits using only 0 and 1 (e.g., 1010001).",
      };
    }

    const tx = calculateParity(cleaned, mode);
    const txArr = tx.frame.split("");
    const rxArr = txArr.map((bit, idx) =>
      flippedIndices.includes(idx) ? (bit === "1" ? "0" : "1") : bit
    );
    const rxOnes = rxArr.filter((b) => b === "1").length;
    const parityValid =
      mode === "even" ? rxOnes % 2 === 0 : rxOnes % 2 === 1;
    const faultCount = flippedIndices.length;

    return {
      valid: true as const,
      cleaned,
      tx,
      txArr,
      rxArr,
      rxOnes,
      parityValid,
      faultCount,
    };
  }, [dataInput, mode, flippedIndices]);

  const injectSingleFault = () => {
    const candidates = [0, 1, 2, 3, 4, 5, 6, 7];
    const currentSingle =
      flippedIndices.length === 1 ? flippedIndices[0] : -1;
    const pool = candidates.filter((i) => i !== currentSingle);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setFlippedIndices([pick]);
  };

  const injectDoubleFault = () => {
    const pool = [0, 1, 2, 3, 4, 5, 6, 7];
    const idx1 = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
    const idx2 = pool[Math.floor(Math.random() * pool.length)];
    setFlippedIndices([idx1, idx2]);
  };

  const toggleManualBit = (idx: number) => {
    setFlippedIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="space-y-1 border-b border-noir-border pb-3">
        <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
          STATION 4 {"//"} EVEN / ODD PARITY &amp; TRANSMISSION NOISE LAB
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
          Single-Bit Error Detection &amp; Why Double Faults Slip Through
        </h3>
      </div>

      {/* 1. Even vs Odd Parity Rule Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 bg-noir-bg border border-[#1B6B46]/60 space-y-1">
          <div className="text-[10px] font-mono font-bold text-[#1B6B46] uppercase tracking-wider">
            RULE 1 // EVEN PARITY
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Choose Parity bit <strong className="text-noir-bone">P</strong> so the{" "}
            <strong className="text-noir-bone">total count of 1s</strong> in the 8-bit frame is{" "}
            <strong className="text-[#1B6B46]">EVEN</strong> (2, 4, 6, 8…).
          </p>
        </div>

        <div className="p-3.5 bg-noir-bg border border-[#1E5680]/60 space-y-1">
          <div className="text-[10px] font-mono font-bold text-[#1E5680] uppercase tracking-wider">
            RULE 2 // ODD PARITY
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Choose Parity bit <strong className="text-noir-bone">P</strong> so the{" "}
            <strong className="text-noir-bone">total count of 1s</strong> in the 8-bit frame is{" "}
            <strong className="text-[#1E5680]">ODD</strong> (1, 3, 5, 7…).
          </p>
        </div>
      </div>

      {/* 2. Interactive Noise & Error Detection Playground */}
      <div className="p-3.5 sm:p-4 bg-noir-bg border-2 border-noir-bone space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              LIVE WIRE NOISE &amp; ERROR DETECTION PLAYGROUND
            </div>
            <div className="text-xs font-mono text-noir-ash">
              Tap noise buttons—or click any received bit directly to flip it.
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleModeChange("even")}
              className={`min-h-[44px] px-4 py-2 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
                mode === "even"
                  ? "bg-[#1B6B46] text-[#F4F1E8] border-[#1B6B46]"
                  : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
              }`}
            >
              Even Parity
            </button>
            <button
              type="button"
              onClick={() => handleModeChange("odd")}
              className={`min-h-[44px] px-4 py-2 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
                mode === "odd"
                  ? "bg-[#1E5680] text-[#F4F1E8] border-[#1E5680]"
                  : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
              }`}
            >
              Odd Parity
            </button>
          </div>
        </div>

        {/* 7-bit Data Input & Presets */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label
            htmlFor="parity-data-input"
            className="text-[10px] font-bold text-noir-dim uppercase tracking-wider shrink-0"
          >
            7 DATA BITS:
          </label>
          <input
            id="parity-data-input"
            type="text"
            maxLength={7}
            value={dataInput}
            onChange={(e) => handleDataChange(e.target.value)}
            placeholder="1010001"
            className="flex-1 min-h-[44px] px-3 py-2 bg-noir-surface border border-noir-border focus:border-noir-bone outline-none font-mono text-sm font-bold text-noir-bone tracking-widest"
          />
          <div className="flex flex-wrap gap-1.5">
            {DATA_PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleDataChange(p)}
                className={`min-h-[40px] px-2.5 py-1.5 border text-[10px] font-mono font-bold transition-colors ${
                  dataInput.trim() === p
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

        {parsed.valid && (
          <div className="space-y-4">
            {/* Transmitted 8-bit Frame */}
            <div className="p-3 bg-noir-surface border border-noir-border space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                <span className="font-bold text-noir-ochre uppercase">
                  TRANSMITTER OUTPUT: [ P ] + [ 7 DATA BITS ]
                </span>
                <span className="text-noir-ash">
                  Data 1s: <strong>{parsed.tx.count1s}</strong> → Set{" "}
                  <strong>P = {parsed.tx.p}</strong> (Total 1s ={" "}
                  <strong>{parsed.tx.count1s + parsed.tx.p}</strong>)
                </span>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[300px] grid grid-cols-8 gap-1.5 font-mono text-center">
                  {parsed.txArr.map((bit, i) => (
                    <div
                      key={i}
                      className={`p-2 border ${
                        i === 0
                          ? "bg-noir-ochre-muted border-noir-ochre text-noir-ochre font-extrabold"
                          : "bg-noir-bg border-noir-border text-noir-bone font-bold"
                      }`}
                    >
                      <div className="text-[8px] text-noir-dim uppercase">
                        {i === 0 ? "P BIT" : `D${7 - i}`}
                      </div>
                      <div className="text-sm sm:text-base mt-0.5">{bit}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Wire Noise Injection Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={injectSingleFault}
                className="min-h-[44px] px-4 py-2.5 bg-[#A82835] text-[#F4F1E8] hover:opacity-90 text-[11px] font-mono font-bold inline-flex items-center justify-center space-x-1.5 transition-opacity"
              >
                <Zap size={13} className="shrink-0" />
                <span>Inject Electrical Noise (Flip 1 Bit)</span>
              </button>

              <button
                type="button"
                onClick={injectDoubleFault}
                className="min-h-[44px] px-4 py-2.5 bg-noir-ochre text-[#F4F1E8] hover:opacity-90 text-[11px] font-mono font-bold inline-flex items-center justify-center space-x-1.5 transition-opacity"
              >
                <Zap size={13} className="shrink-0" />
                <span>Double Fault (Flip 2 Bits)</span>
              </button>

              <button
                type="button"
                onClick={() => setFlippedIndices([])}
                className="min-h-[44px] px-4 py-2.5 bg-noir-surface border border-noir-border hover:border-noir-bone text-noir-bone text-[11px] font-mono font-bold inline-flex items-center justify-center space-x-1.5 transition-colors"
              >
                <RotateCcw size={13} className="shrink-0" />
                <span>Reset Clean Wire</span>
              </button>
            </div>

            {/* Received 8-bit Frame (Interactive Bits) */}
            <div className="p-3 bg-noir-surface border border-noir-border space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono">
                <span className="font-bold text-[#1E5680] uppercase">
                  RECEIVER WIRE CHECK (TAP ANY BIT TO CORRUPT/RESTORE)
                </span>
                <span className="text-noir-ash">
                  Received 1s: <strong>{parsed.rxOnes}</strong> • Bits flipped:{" "}
                  <strong>{parsed.faultCount}</strong>
                </span>
              </div>

              <div className="overflow-x-auto">
                <div className="min-w-[300px] grid grid-cols-8 gap-1.5 font-mono text-center">
                  {parsed.rxArr.map((bit, i) => {
                    const isCorrupted = flippedIndices.includes(i);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => toggleManualBit(i)}
                        className={`min-h-[52px] p-2 border transition-colors ${
                          isCorrupted
                            ? "bg-[#A82835]/15 border-2 border-[#A82835] text-[#A82835] font-extrabold"
                            : "bg-noir-bg border-noir-border hover:border-noir-bone text-noir-bone font-bold"
                        }`}
                      >
                        <div className="text-[8px] uppercase">
                          {isCorrupted ? "FLIP!" : i === 0 ? "P BIT" : `D${7 - i}`}
                        </div>
                        <div className="text-sm sm:text-base mt-0.5">{bit}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Receiver Parity Verdict */}
            {parsed.faultCount === 0 && (
              <div className="p-3 bg-[#1B6B46]/15 border-2 border-[#1B6B46] text-[#1B6B46] flex items-center space-x-2 text-xs font-mono font-bold">
                <CheckCircle2 size={16} className="shrink-0" />
                <span>
                  CLEAN WIRE: Received {parsed.rxOnes} ones ({mode.toUpperCase()}) — No corruption detected.
                </span>
              </div>
            )}

            {!parsed.parityValid && (
              <div className="p-3 bg-[#A82835]/15 border-2 border-[#A82835] text-[#A82835] flex items-center space-x-2 text-xs font-mono font-bold">
                <ShieldAlert size={16} className="shrink-0" />
                <span>
                  PARITY MISMATCH: Single-Bit Corruption Detected! (Received{" "}
                  {parsed.rxOnes} ones in {mode.toUpperCase()} mode.)
                </span>
              </div>
            )}

            {parsed.faultCount > 0 && parsed.parityValid && (
              <div className="p-3 bg-[#9A6B10]/15 border-2 border-[#9A6B10] text-[#9A6B10] flex items-center space-x-2 text-xs font-mono font-bold">
                <AlertTriangle size={16} className="shrink-0" />
                <span>
                  SILENT FAILURE: {parsed.faultCount} bits flipped, parity still matches! (Demonstrates the single-bit limitation of simple <strong>Even/Odd Parity</strong>.)
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lab Connection Pill */}
      <div className="p-3 bg-noir-bg border border-noir-border flex items-center space-x-2 text-[11px] font-mono">
        <Cpu size={14} className="text-noir-ochre shrink-0" />
        <span className="font-bold text-noir-ochre uppercase">LAB CONNECTION:</span>
        <span className="text-noir-bone">
          Practical 5: 4-bit Even/Odd Parity Generator &amp; Checker using XOR gates.
        </span>
      </div>
    </div>
  );
}
