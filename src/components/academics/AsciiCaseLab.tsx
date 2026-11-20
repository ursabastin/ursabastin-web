"use client";

import React, { useState } from "react";
import { Binary, Type } from "lucide-react";

const EXAM_ANCHORS = [
  {
    char: "'0'",
    label: "Digit Zero",
    dec: 48,
    hex: "30",
    bin7: "011 0000",
    accent: "#1E5680",
  },
  {
    char: "'A'",
    label: "Capital A",
    dec: 65,
    hex: "41",
    bin7: "100 0001",
    accent: "#1B6B46",
  },
  {
    char: "'a'",
    label: "Small a",
    dec: 97,
    hex: "61",
    bin7: "110 0001",
    accent: "#9A6B10",
  },
];

const TEXT_PRESETS = ["Sabastin", "GARWARE", "A0a!", "BCA"];

export default function AsciiCaseLab() {
  const [text, setText] = useState<string>("Sabastin");
  const [showLower, setShowLower] = useState<boolean>(true);

  const upperBits = ["0", "1", "0", "0", "0", "0", "0", "1"];
  const lowerBits = ["0", "1", "1", "0", "0", "0", "0", "1"];
  const activeBits = showLower ? lowerBits : upperBits;

  const chars = Array.from(text).slice(0, 24);

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-5">
      {/* Header */}
      <div className="space-y-1 border-b border-noir-border pb-3">
        <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
          STATION 3 {"//"} ASCII CODE &amp; THE &ldquo;BIT 5&rdquo; CASE-BIT SECRET
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
          ASCII 7-Bit Standard &amp; Lowercase/Uppercase Bit Switching
        </h3>
      </div>

      {/* 1. The 3 Mandatory Exam Anchors */}
      <div className="space-y-2">
        <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-wider">
          THE 3 MANDATORY UNIVERSITY EXAM ANCHORS (ASCII 7-BIT)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {EXAM_ANCHORS.map((item) => (
            <div
              key={item.char}
              className="p-3.5 bg-noir-bg border-2 border-noir-bone space-y-1.5 font-mono"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="text-xl font-extrabold"
                  style={{ color: item.accent }}
                >
                  {item.char}
                </span>
                <span className="text-[10px] px-2 py-0.5 bg-noir-surface border border-noir-border text-noir-dim font-bold uppercase">
                  {item.label}
                </span>
              </div>
              <div className="text-xs text-noir-bone">
                Decimal: <strong>{item.dec}</strong> • Hex:{" "}
                <strong>0x{item.hex}</strong>
              </div>
              <div className="text-xs font-bold text-[#1E5680] bg-noir-surface border border-noir-border px-2 py-1 text-center tracking-widest">
                {item.bin7}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. The "Bit 5" Case-Switch Secret */}
      <div className="p-3.5 sm:p-4 bg-noir-bg border border-noir-border space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-wider">
              THE &ldquo;BIT 5&rdquo; CASE-SWITCH SECRET (97 − 65 = 32 = 2⁵)
            </div>
            <div className="text-xs text-noir-ash mt-0.5">
              Compare <strong className="text-noir-bone">&apos;A&apos;</strong> and{" "}
              <strong className="text-noir-bone">&apos;a&apos;</strong> — only one bit changes!
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowLower((s) => !s)}
            className="min-h-[44px] px-4 py-2 bg-noir-bone text-noir-bg hover:bg-noir-ochre text-[11px] font-mono font-bold transition-colors shrink-0"
          >
            Flip Bit 5 ({showLower ? "'a' → 'A'" : "'A' → 'a'"})
          </button>
        </div>

        {/* Aligned 8-bit Strip (b7..b0) */}
        <div className="overflow-x-auto">
          <div className="min-w-[440px] space-y-2 font-mono text-xs p-3 bg-noir-surface border border-noir-border">
            <div className="grid grid-cols-10 gap-1 text-[9px] text-noir-dim text-center">
              <span className="col-span-2 text-left font-bold">CHAR</span>
              {[7, 6, 5, 4, 3, 2, 1, 0].map((b) => (
                <span
                  key={b}
                  className={
                    b === 5 ? "font-extrabold text-noir-ochre" : ""
                  }
                >
                  b<sub>{b}</sub>
                </span>
              ))}
            </div>

            <div className="grid grid-cols-10 gap-1 items-center text-center">
              <span className="col-span-2 text-left font-bold text-[#1B6B46]">
                &apos;A&apos; (65)
              </span>
              {upperBits.map((bit, i) => (
                <span
                  key={i}
                  className={`py-1 border font-bold ${
                    i === 2
                      ? "bg-noir-ochre-muted border-noir-ochre text-noir-ochre"
                      : "bg-noir-bg border-noir-border text-noir-bone"
                  }`}
                >
                  {bit}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-10 gap-1 items-center text-center">
              <span className="col-span-2 text-left font-bold text-noir-ochre">
                &apos;a&apos; (97)
              </span>
              {lowerBits.map((bit, i) => (
                <span
                  key={i}
                  className={`py-1 border font-bold ${
                    i === 2
                      ? "bg-noir-ochre text-[#F4F1E8] border-noir-ochre"
                      : "bg-noir-bg border-noir-border text-noir-bone"
                  }`}
                >
                  {bit}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-10 gap-1 items-center text-center pt-1 border-t border-noir-border">
              <span className="col-span-2 text-left font-bold text-noir-bone">
                ACTIVE ({showLower ? "'a'" : "'A'"})
              </span>
              {activeBits.map((bit, i) => (
                <span
                  key={i}
                  className={`py-1 border font-extrabold ${
                    i === 2
                      ? "bg-[#1E5680] text-[#F4F1E8] border-[#1E5680]"
                      : "bg-noir-bg border-noir-border text-noir-dim"
                  }`}
                >
                  {bit}
                </span>
              ))}
            </div>

            <div className="text-[10px] text-noir-ochre font-bold text-center pt-0.5">
              ▲ Bit 5 (value = 32) is the Case Switch! Bit 5 = 0 for Uppercase, 1 for Lowercase.
            </div>
          </div>
        </div>

        <div className="p-2.5 bg-noir-surface border-l-4 border-l-noir-ochre border border-noir-border text-xs text-noir-bone leading-relaxed">
          <strong>Teacher Tip:</strong> &ldquo;In low-level C programming, converting lowercase to uppercase is literally just flipping <strong>Bit 5</strong> with an <code className="font-mono">AND</code>/<code className="font-mono">OR</code> mask (<code className="font-mono">&amp; 0xDF</code> or <code className="font-mono">| 0x20</code>)!&rdquo;
        </div>
      </div>

      {/* 3. Interactive Live ASCII Inspector */}
      <div className="p-3.5 sm:p-4 bg-noir-bg border-2 border-noir-bone space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center space-x-1.5 text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-wider">
            <Binary size={13} />
            <span>INTERACTIVE LIVE ASCII INSPECTOR</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {TEXT_PRESETS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setText(p)}
                className={`min-h-[40px] px-3 py-1.5 border text-[10px] font-mono font-bold transition-colors ${
                  text === p
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-surface border-noir-border text-noir-ash hover:border-noir-bone"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <label
            htmlFor="ascii-input"
            className="inline-flex items-center space-x-1.5 text-[10px] font-bold text-noir-dim uppercase tracking-wider shrink-0"
          >
            <Type size={12} className="text-noir-ochre" />
            <span>TYPE ANY WORD:</span>
          </label>
          <input
            id="ascii-input"
            type="text"
            maxLength={24}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Sabastin"
            className="flex-1 min-h-[44px] px-3 py-2 bg-noir-surface border border-noir-border focus:border-noir-bone outline-none font-mono text-sm font-bold text-noir-bone"
          />
        </div>

        {chars.length === 0 ? (
          <div className="p-4 bg-noir-surface border border-noir-border text-xs font-mono text-noir-dim text-center">
            Type any characters above to see their 7-bit ASCII binary breakdown.
          </div>
        ) : (
          <div className="border border-noir-border bg-noir-surface overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-noir-border bg-noir-card/60 text-[9px] text-noir-dim uppercase tracking-wider">
                  <th className="py-2 px-3">Char</th>
                  <th className="py-2 px-3">Decimal</th>
                  <th className="py-2 px-3">Hex</th>
                  <th className="py-2 px-3">ASCII 7-Bit (Bit 5 marked)</th>
                  <th className="py-2 px-3">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-noir-border">
                {chars.map((ch, idx) => {
                  const code = ch.charCodeAt(0);
                  const isAscii = code <= 127;
                  const bin7 = isAscii
                    ? code.toString(2).padStart(7, "0")
                    : "NON-ASCII";
                  const kind =
                    code >= 65 && code <= 90
                      ? "Uppercase"
                      : code >= 97 && code <= 122
                      ? "Lowercase"
                      : code >= 48 && code <= 57
                      ? "Digit"
                      : code === 32
                      ? "Space"
                      : isAscii
                      ? "Symbol"
                      : "Unicode";

                  return (
                    <tr key={idx} className="hover:bg-noir-bg/70">
                      <td className="py-2 px-3 font-extrabold text-noir-bone">
                        {ch === " " ? "[SPACE]" : `'${ch}'`}
                      </td>
                      <td className="py-2 px-3 font-bold text-[#1B6B46]">
                        {code}
                      </td>
                      <td className="py-2 px-3 text-noir-ochre font-bold">
                        0x{code.toString(16).toUpperCase().padStart(2, "0")}
                      </td>
                      <td className="py-2 px-3 tracking-wider whitespace-nowrap">
                        {isAscii ? (
                          <span className="text-[#1E5680] font-semibold">
                            {bin7[0]}
                            <span
                              className={`px-0.5 mx-0.5 font-extrabold ${
                                bin7[1] === "1"
                                  ? "bg-noir-ochre text-[#F4F1E8]"
                                  : "bg-[#1B6B46]/20 text-[#1B6B46]"
                              }`}
                              title="Bit 5"
                            >
                              {bin7[1]}
                            </span>
                            {bin7[2]} {bin7.slice(3)}
                          </span>
                        ) : (
                          <span className="text-[#A82835]">{bin7}</span>
                        )}
                      </td>
                      <td className="py-2 px-3 text-[11px] text-noir-ash">
                        {kind}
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
