"use client";

import React from "react";

const COUNTING_SYSTEMS = [
  {
    radix: 10,
    name: "Decimal",
    badge: "BASE 10",
    accentColor: "#181816",
    borderColor: "border-noir-bone",
    digits: "0 to 9",
    shorthand: "Everyday counting",
    summary: (
      <>
        Uses <strong>0 to 9</strong>. Humans use it because we have{" "}
        <strong>10 fingers</strong>.
      </>
    ),
  },
  {
    radix: 2,
    name: "Binary",
    badge: "BASE 2",
    accentColor: "#1E5680",
    borderColor: "border-[#1E5680]/60",
    digits: "0 and 1",
    shorthand: "Native silicon switches",
    summary: (
      <>
        Uses <strong>0 and 1</strong>. Hardware uses it because switches are{" "}
        <strong>OFF (0 V)</strong> or <strong>ON (+5 V)</strong>.
      </>
    ),
  },
  {
    radix: 8,
    name: "Octal",
    badge: "BASE 8",
    accentColor: "#1B6B46",
    borderColor: "border-[#1B6B46]/60",
    digits: "0 to 7",
    shorthand: "Replaces 3 binary bits (2³ = 8)",
    summary: (
      <>
        Uses <strong>0 to 7</strong>.{" "}
        <em className="text-noir-bone font-medium">
          &ldquo;Notice: 8 and 9 do not exist here!&rdquo;
        </em>{" "}
        Replaces <strong>3 binary bits</strong> (<strong>3-bit grouping</strong>).
      </>
    ),
  },
  {
    radix: 16,
    name: "Hexadecimal",
    badge: "BASE 16",
    accentColor: "#9A6B10",
    borderColor: "border-noir-ochre",
    digits: "0–9 and A–F",
    shorthand: "Replaces 4 binary bits (2⁴ = 16)",
    summary: (
      <>
        Uses <strong>0 to 9</strong> and <strong>A to F</strong> (A=10, B=11 …
        F=15). Replaces <strong>4 binary bits</strong> (<strong>4-bit grouping</strong>
        ; 1 byte = 2 hex digits).
      </>
    ),
  },
];

export default function FourSystemsGlance() {
  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="space-y-1 border-b border-noir-border pb-3">
        <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
          VISUAL CARD 1B {"//"} THE 4 COUNTING SYSTEMS AT A GLANCE
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
          Four Ways to Write the Exact Same Count
        </h3>
      </div>

      {/* 4-Card Horizontal / Responsive Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {COUNTING_SYSTEMS.map((sys, idx) => (
          <div
            key={sys.radix}
            className={`p-3.5 bg-noir-bg border ${sys.borderColor} flex flex-col justify-between space-y-2.5`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-noir-dim font-bold">
                  0{idx + 1}
                </span>
                <span
                  className="px-2 py-0.5 border border-noir-border bg-noir-surface text-[9px] font-mono font-bold uppercase"
                  style={{ color: sys.accentColor }}
                >
                  {sys.badge}
                </span>
              </div>

              <div>
                <h4 className="font-display text-sm sm:text-base font-bold text-noir-bone">
                  {sys.name}
                </h4>
                <div className="text-[11px] font-mono font-semibold text-[#1E5680] mt-0.5">
                  Digits: {sys.digits}
                </div>
              </div>

              <p className="text-xs text-noir-ash leading-relaxed">
                {sys.summary}
              </p>
            </div>

            <div className="pt-2 border-t border-noir-border text-[10px] font-mono font-bold text-noir-ochre">
              r = {sys.radix} • {sys.shorthand}
            </div>
          </div>
        ))}
      </div>

      {/* Exam Keyword Pill */}
      <div className="p-3 sm:p-3.5 bg-noir-bg border border-noir-border border-l-4 border-l-noir-ochre flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-xs">
        <span className="inline-block px-2 py-0.5 bg-noir-ochre text-[#F4F1E8] text-[10px] font-mono font-bold uppercase tracking-wider shrink-0 w-fit">
          EXAM KEYWORD — RADIX (r)
        </span>
        <span className="text-noir-bone leading-relaxed">
          The total count of unique symbols available before you have to roll over to a new column.
        </span>
      </div>
    </div>
  );
}
