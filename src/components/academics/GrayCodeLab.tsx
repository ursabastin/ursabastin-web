"use client";

import React, { useMemo, useState } from "react";
import { AlertCircle, ArrowRightLeft, Cpu } from "lucide-react";

type GrayMode = "b2g" | "g2b";

const PRESETS = ["1011", "11011", "1001", "1110"];

function binaryToGray(binStr: string): string {
  let gray = binStr[0];
  for (let i = 0; i < binStr.length - 1; i++) {
    gray += String(Number(binStr[i]) ^ Number(binStr[i + 1]));
  }
  return gray;
}

function grayToBinary(grayStr: string): string {
  let bin = grayStr[0];
  for (let i = 1; i < grayStr.length; i++) {
    bin += String(Number(bin[i - 1]) ^ Number(grayStr[i]));
  }
  return bin;
}

export default function GrayCodeLab() {
  const [mode, setMode] = useState<GrayMode>("b2g");
  const [rawBits, setRawBits] = useState<string>("1011");

  const parsed = useMemo(() => {
    const cleaned = rawBits.trim();
    if (!cleaned || !/^[01]+$/.test(cleaned)) {
      return {
        valid: false as const,
        error: "Enter only 0s and 1s (3 to 6 bits wide).",
      };
    }
    if (cleaned.length < 3 || cleaned.length > 6) {
      return {
        valid: false as const,
        error: "Keep width between 3 and 6 bits so the XOR Ladder stays clear.",
      };
    }

    const out =
      mode === "b2g" ? binaryToGray(cleaned) : grayToBinary(cleaned);

    const n = cleaned.length;
    const steps = Array.from({ length: n }, (_, idx) => {
      const bitIndex = n - 1 - idx;
      if (mode === "b2g") {
        if (idx === 0) {
          return {
            idx,
            bitIndex,
            isMsb: true,
            inBit: cleaned[idx],
            outBit: out[idx],
            leftOperand: cleaned[idx],
            rightOperand: "",
          };
        }
        return {
          idx,
          bitIndex,
          isMsb: false,
          inBit: cleaned[idx],
          outBit: out[idx],
          leftOperand: cleaned[idx - 1],
          rightOperand: cleaned[idx],
        };
      }
      // g2b
      if (idx === 0) {
        return {
          idx,
          bitIndex,
          isMsb: true,
          inBit: cleaned[idx],
          outBit: out[idx],
          leftOperand: cleaned[idx],
          rightOperand: "",
        };
      }
      return {
        idx,
        bitIndex,
        isMsb: false,
        inBit: cleaned[idx],
        outBit: out[idx],
        leftOperand: out[idx - 1],
        rightOperand: cleaned[idx],
      };
    });

    return {
      valid: true as const,
      cleaned,
      out,
      n,
      steps,
    };
  }, [rawBits, mode]);

  const svgWidth = parsed.valid ? Math.max(320, parsed.n * 72 + 24) : 320;
  const colSpacing = parsed.valid ? (svgWidth - 40) / parsed.n : 70;
  const colCenter = (i: number) => 20 + colSpacing * (i + 0.5);

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="space-y-1 border-b border-noir-border pb-3">
        <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
          STATION 2 {"//"} GRAY CODE &amp; THE GLITCH-FREE SENSOR (IC 7486)
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
          Unit-Distance Transitions &amp; Live XOR Ladder
        </h3>
      </div>

      {/* 1. Unit-Distance Blackboard Diagram (3 -> 4) */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Binary 3 -> 4 Glitch */}
          <div className="p-3.5 bg-noir-bg border border-[#A82835]/60 space-y-2">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
              <span className="font-bold text-[#A82835] uppercase">
                BINARY TRANSITION (3 → 4)
              </span>
              <span className="px-1.5 py-0.5 bg-[#A82835]/15 text-[#A82835] font-bold">
                3 BITS FLIP!
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 p-2.5 bg-noir-surface border border-noir-border font-mono text-base font-bold">
              <div className="flex gap-1">
                {["0", "1", "1"].map((b, i) => (
                  <span
                    key={i}
                    className="w-7 h-8 flex items-center justify-center bg-[#A82835]/10 border border-[#A82835]/50 text-[#A82835]"
                  >
                    {b}
                  </span>
                ))}
              </div>
              <span className="text-noir-dim">→</span>
              <div className="flex gap-1">
                {["1", "0", "0"].map((b, i) => (
                  <span
                    key={i}
                    className="w-7 h-8 flex items-center justify-center bg-[#A82835]/15 border border-[#A82835] text-[#A82835]"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              All 3 bits try to flip at the exact same instant. Microsecond timing skew briefly outputs <code className="font-mono text-[#A82835]">111</code> or <code className="font-mono text-[#A82835]">000</code> and jerks the motor.
            </p>
          </div>

          {/* Gray Code 3 -> 4 Glitch-Free */}
          <div className="p-3.5 bg-noir-bg border-2 border-[#1B6B46] space-y-2">
            <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
              <span className="font-bold text-[#1B6B46] uppercase">
                GRAY CODE TRANSITION (3 → 4)
              </span>
              <span className="px-1.5 py-0.5 bg-[#1B6B46] text-[#F4F1E8] font-bold">
                ONLY 1 BIT FLIPS!
              </span>
            </div>
            <div className="flex items-center justify-center gap-3 p-2.5 bg-noir-surface border border-noir-border font-mono text-base font-bold">
              <div className="flex gap-1">
                {["0", "1", "0"].map((b, i) => (
                  <span
                    key={i}
                    className={`w-7 h-8 flex items-center justify-center border ${
                      i === 0
                        ? "bg-[#1B6B46]/15 border-[#1B6B46] text-[#1B6B46]"
                        : "bg-noir-bg border-noir-border text-noir-bone"
                    }`}
                  >
                    {b}
                  </span>
                ))}
              </div>
              <span className="text-noir-dim">→</span>
              <div className="flex gap-1">
                {["1", "1", "0"].map((b, i) => (
                  <span
                    key={i}
                    className={`w-7 h-8 flex items-center justify-center border ${
                      i === 0
                        ? "bg-[#1B6B46]/20 border-2 border-[#1B6B46] text-[#1B6B46]"
                        : "bg-noir-bg border-noir-border text-noir-bone"
                    }`}
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-xs text-noir-ash leading-relaxed">
              Only the leftmost bit flips (<code className="font-mono text-[#1B6B46]">0→1</code>) while the others stay dead still — zero intermediate glitch states.
            </p>
          </div>
        </div>

        {/* Exam Keyword Pill */}
        <div className="p-2.5 bg-noir-bg border border-noir-border border-l-4 border-l-[#1B6B46] text-xs font-mono flex flex-wrap items-center gap-2">
          <span className="px-2 py-0.5 bg-[#1B6B46] text-[#F4F1E8] text-[10px] font-bold uppercase">
            EXAM KEYWORD
          </span>
          <span className="text-noir-bone">
            <strong>Unit-Distance Code (Reflected Binary Code)</strong> — consecutive values differ by strictly 1 bit.
          </span>
        </div>
      </div>

      {/* 2. Interactive XOR Ladder Converter (IC 7486 Simulator) */}
      <div className="p-3.5 sm:p-4 bg-noir-bg border-2 border-noir-bone space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
          <div className="space-y-0.5">
            <div className="text-[10px] font-bold text-noir-ochre uppercase tracking-wider">
              INTERACTIVE XOR LADDER CONVERTER {"//"} IC 7486 SIMULATOR
            </div>
            <div className="text-xs font-mono text-noir-ash">
              MSB drops straight down; every next bit uses an XOR (⊕) step.
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setMode("b2g")}
              className={`min-h-[44px] px-3.5 py-2 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
                mode === "b2g"
                  ? "bg-noir-bone text-noir-bg border-noir-bone"
                  : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
              }`}
            >
              Binary → Gray
            </button>
            <button
              type="button"
              onClick={() => setMode("g2b")}
              className={`min-h-[44px] px-3.5 py-2 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
                mode === "g2b"
                  ? "bg-[#1E5680] text-[#F4F1E8] border-[#1E5680]"
                  : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
              }`}
            >
              Gray → Binary
            </button>
          </div>
        </div>

        {/* Bit Input & Presets */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label
            htmlFor="gray-input"
            className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-noir-dim uppercase tracking-wider shrink-0"
          >
            <ArrowRightLeft size={12} className="text-noir-ochre" />
            <span>{mode === "b2g" ? "BINARY INPUT:" : "GRAY INPUT:"}</span>
          </label>
          <input
            id="gray-input"
            type="text"
            value={rawBits}
            onChange={(e) => setRawBits(e.target.value)}
            placeholder="1011"
            className="flex-1 min-h-[44px] px-3 py-2 bg-noir-surface border border-noir-border focus:border-noir-bone outline-none font-mono text-sm font-bold text-noir-bone tracking-widest"
          />
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setRawBits(p)}
                className={`min-h-[40px] px-3 py-1.5 border text-[10px] font-mono font-bold transition-colors ${
                  rawBits.trim() === p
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
          <div className="space-y-3">
            {/* Live Chalkboard SVG XOR Ladder */}
            <div className="p-2.5 bg-noir-surface border border-noir-border overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgWidth} 195`}
                className="min-w-[300px] w-full h-auto block"
                role="img"
                aria-label={
                  mode === "b2g"
                    ? "Horizontal Binary to Gray XOR Ladder diagram"
                    : "Diagonal Gray to Binary XOR Ladder diagram"
                }
              >
                <rect
                  x="3"
                  y="3"
                  width={svgWidth - 6}
                  height="189"
                  fill="#F4F1E8"
                  stroke="#CFCAC0"
                  strokeWidth="1"
                />

                <text
                  x={svgWidth / 2}
                  y="17"
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="monospace"
                  fill="#4E4C46"
                >
                  {mode === "b2g"
                    ? "HORIZONTAL XOR LADDER (B → G)"
                    : "DIAGONAL XOR LADDER (G → B)"}
                </text>

                {parsed.steps.map((st, idx) => {
                  const x = colCenter(idx);
                  const prevX = idx > 0 ? colCenter(idx - 1) : x;
                  const inLabel = mode === "b2g" ? "B" : "G";
                  const outLabel = mode === "b2g" ? "G" : "B";
                  const gateColor = mode === "b2g" ? "#9A6B10" : "#1E5680";

                  return (
                    <g key={idx}>
                      {/* Top Input Box */}
                      <text
                        x={x}
                        y="32"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="monospace"
                        fill="#4E4C46"
                      >
                        {inLabel}
                        <tspan baselineShift="sub" fontSize="7.5">
                          {st.bitIndex}
                        </tspan>
                      </text>
                      <rect
                        x={x - 16}
                        y="37"
                        width="32"
                        height="26"
                        fill="#ECE9DF"
                        stroke="#181816"
                        strokeWidth="1.5"
                      />
                      <text
                        x={x}
                        y="55"
                        textAnchor="middle"
                        fontSize="13.5"
                        fontWeight="800"
                        fontFamily="monospace"
                        fill="#181816"
                      >
                        {st.inBit}
                      </text>

                      {/* MSB Direct Drop vs XOR Wiring */}
                      {idx === 0 ? (
                        <>
                          <line
                            x1={x}
                            y1="63"
                            x2={x}
                            y2="132"
                            stroke="#1B6B46"
                            strokeWidth="2.2"
                          />
                          <polygon
                            points={`${x},138 ${x - 4.5},130 ${x + 4.5},130`}
                            fill="#1B6B46"
                          />
                          <text
                            x={x + 6}
                            y="102"
                            fontSize="8.5"
                            fontWeight="700"
                            fontFamily="monospace"
                            fill="#1B6B46"
                          >
                            MSB
                          </text>
                        </>
                      ) : (
                        <>
                          {/* Vertical feed from Top Input */}
                          <line
                            x1={x}
                            y1="63"
                            x2={x}
                            y2="82"
                            stroke={gateColor}
                            strokeWidth="1.6"
                          />

                          {/* Second feed into XOR node */}
                          {mode === "b2g" ? (
                            /* Horizontal XOR Ladder: branch from previous Top Bit */
                            <path
                              d={`M ${prevX} 63 L ${prevX} 95 L ${x - 11} 95`}
                              fill="none"
                              stroke={gateColor}
                              strokeWidth="1.6"
                            />
                          ) : (
                            /* Diagonal XOR Ladder: diagonal carry from previous Bottom Bit */
                            <line
                              x1={prevX + 10}
                              y1="140"
                              x2={x - 9}
                              y2="98"
                              stroke="#1E5680"
                              strokeWidth="1.8"
                            />
                          )}

                          {/* XOR Gate Circle ⊕ */}
                          <circle
                            cx={x}
                            cy="95"
                            r="11"
                            fill="#ECE9DF"
                            stroke={gateColor}
                            strokeWidth="1.8"
                          />
                          <text
                            x={x}
                            y="99.5"
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fontFamily="monospace"
                            fill={gateColor}
                          >
                            ⊕
                          </text>

                          {/* Output wire down to Result Box */}
                          <line
                            x1={x}
                            y1="106"
                            x2={x}
                            y2="132"
                            stroke="#1B6B46"
                            strokeWidth="1.8"
                          />
                          <polygon
                            points={`${x},138 ${x - 4},130 ${x + 4},130`}
                            fill="#1B6B46"
                          />
                        </>
                      )}

                      {/* Bottom Output Box */}
                      <rect
                        x={x - 16}
                        y="140"
                        width="32"
                        height="26"
                        fill="rgba(27, 107, 70, 0.14)"
                        stroke="#1B6B46"
                        strokeWidth="1.7"
                      />
                      <text
                        x={x}
                        y="158"
                        textAnchor="middle"
                        fontSize="13.5"
                        fontWeight="800"
                        fontFamily="monospace"
                        fill="#1B6B46"
                      >
                        {st.outBit}
                      </text>
                      <text
                        x={x}
                        y="181"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="monospace"
                        fill="#1B6B46"
                      >
                        {outLabel}
                        <tspan baselineShift="sub" fontSize="7.5">
                          {st.bitIndex}
                        </tspan>
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Step-by-step Exam Equations & Answer */}
            <div className="p-3 bg-noir-surface border border-noir-border font-mono text-xs space-y-2">
              <div className="flex flex-wrap gap-2">
                {parsed.steps.map((st) => {
                  const outSym = mode === "b2g" ? "G" : "B";
                  const inSym = mode === "b2g" ? "B" : "G";
                  return (
                    <div
                      key={st.idx}
                      className="px-2.5 py-1 bg-noir-bg border border-noir-border text-[11px]"
                    >
                      <strong>
                        {outSym}
                        <sub>{st.bitIndex}</sub>
                      </strong>{" "}
                      ={" "}
                      {st.isMsb ? (
                        <>
                          {inSym}
                          <sub>{st.bitIndex}</sub> ={" "}
                          <strong className="text-[#1B6B46]">{st.outBit}</strong>
                        </>
                      ) : mode === "b2g" ? (
                        <>
                          B<sub>{st.bitIndex + 1}</sub> ⊕ B<sub>{st.bitIndex}</sub> ={" "}
                          {st.leftOperand} ⊕ {st.rightOperand} ={" "}
                          <strong className="text-[#1B6B46]">{st.outBit}</strong>
                        </>
                      ) : (
                        <>
                          B<sub>{st.bitIndex + 1}</sub> ⊕ G<sub>{st.bitIndex}</sub> ={" "}
                          {st.leftOperand} ⊕ {st.rightOperand} ={" "}
                          <strong className="text-[#1B6B46]">{st.outBit}</strong>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-noir-border flex flex-wrap items-center justify-between gap-2">
                <span className="text-[10px] text-noir-dim font-bold uppercase">
                  {mode === "b2g" ? "FINAL GRAY CODE:" : "FINAL BINARY:"}
                </span>
                <span className="text-sm sm:text-base font-extrabold text-[#1B6B46]">
                  ({parsed.cleaned}){mode === "b2g" ? "₂" : " Gray"} → ({parsed.out})
                  {mode === "b2g" ? " Gray" : "₂"}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lab Connection Pill */}
      <div className="p-3 bg-noir-bg border border-noir-border flex items-center space-x-2 text-[11px] font-mono">
        <Cpu size={14} className="text-noir-ochre shrink-0" />
        <span className="font-bold text-noir-ochre uppercase">LAB CONNECTION:</span>
        <span className="text-noir-bone">
          Practical 2: Binary to Gray &amp; Gray to Binary Converter using IC 7486 Quad XOR.
        </span>
      </div>
    </div>
  );
}
