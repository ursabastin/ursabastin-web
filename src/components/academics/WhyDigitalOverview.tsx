"use client";

import React from "react";

export default function WhyDigitalOverview() {
  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="space-y-1 border-b border-noir-border pb-3">
        <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
          CONCEPT 1.1 // WHY DIGITAL ELECTRONICS EXIST
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
          From Continuous Nature to Discrete Two-State Logic
        </h3>
        <p className="text-xs text-noir-ash leading-relaxed">
          Physical quantities in the real world (sound, heat, light) vary smoothly across infinite values. Digital electronics exists because snapping signals into just two distinct levels—<strong>0 (OFF / LOW)</strong> and <strong>1 (ON / HIGH)</strong>—makes circuits immune to everyday noise, cheap to shrink into billions of switches, and capable of lossless storage.
        </p>
      </div>

      {/* Human-Friendly Notebook Analogy Diagram */}
      <div className="border border-noir-border bg-noir-bg p-2.5 sm:p-4">
        <svg
          viewBox="0 0 600 210"
          className="w-full h-auto block"
          role="img"
          aria-label="Human analogy comparing an Analog dimmer dial with a Digital wall light switch"
        >
          {/* Paper Sheet */}
          <rect
            x="4"
            y="4"
            width="592"
            height="202"
            fill="#F4F1E8"
            stroke="#CFCAC0"
            strokeWidth="1"
          />

          {/* Center Divider */}
          <line
            x1="300"
            y1="14"
            x2="300"
            y2="196"
            stroke="#CFCAC0"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />

          {/* ================= LEFT: ANALOG ANALOGY ================= */}
          <text
            x="20"
            y="26"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill="#A82835"
          >
            ANALOG • LIKE A DIMMER DIAL
          </text>

          {/* Subtle Dimmer Dial Graphic */}
          <circle
            cx="42"
            cy="58"
            r="15"
            fill="#ECE9DF"
            stroke="#181816"
            strokeWidth="1.5"
          />
          <line
            x1="42"
            y1="58"
            x2="51"
            y2="49"
            stroke="#A82835"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text
            x="42"
            y="84"
            textAnchor="middle"
            fontSize="8.5"
            fontFamily="monospace"
            fill="#4E4C46"
          >
            0%..100%
          </text>

          {/* Smooth Analog Curve with small wobble/noise */}
          <line x1="76" y1="112" x2="280" y2="112" stroke="#CFCAC0" strokeWidth="1" />
          <path
            d="M 78 112 Q 112 42, 146 112 T 214 112 Q 232 146, 248 112 T 278 88"
            fill="none"
            stroke="#1E5680"
            strokeDasharray="3 3"
            strokeWidth="1.3"
          />
          {/* Noisy received curve */}
          <path
            d="M 78 112 Q 94 74, 106 78 Q 116 64, 126 84 Q 136 96, 146 112 Q 158 134, 170 144 Q 182 152, 194 134 Q 204 126, 214 112 Q 228 136, 240 120 Q 256 76, 278 88"
            fill="none"
            stroke="#A82835"
            strokeWidth="2"
          />

          {/* Curved hand-style leader arrow pointing to wobble */}
          <path
            d="M 164 46 Q 134 46, 124 64"
            fill="none"
            stroke="#A82835"
            strokeWidth="1.3"
          />
          <polygon points="122,68 128,62 121,60" fill="#A82835" />
          <text
            x="168"
            y="44"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="monospace"
            fill="#A82835"
          >
            Tiny wobble changes
          </text>
          <text
            x="168"
            y="55"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="monospace"
            fill="#A82835"
          >
            the reading forever
          </text>

          <text
            x="20"
            y="184"
            fontSize="9.5"
            fontFamily="monospace"
            fill="#4E4C46"
          >
            Infinite values (e.g., 2.41 V, 2.47 V...)
          </text>

          {/* ================= RIGHT: DIGITAL ANALOGY ================= */}
          <text
            x="318"
            y="26"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill="#1B6B46"
          >
            DIGITAL • LIKE A LIGHT SWITCH
          </text>

          {/* Simple Wall Switch Rocker Icon */}
          <rect
            x="324"
            y="42"
            width="28"
            height="36"
            rx="2"
            fill="#ECE9DF"
            stroke="#181816"
            strokeWidth="1.5"
          />
          <rect
            x="329"
            y="47"
            width="18"
            height="13"
            fill="#1B6B46"
          />
          <text
            x="338"
            y="56"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fontFamily="monospace"
            fill="#F4F1E8"
          >
            1
          </text>
          <rect
            x="329"
            y="60"
            width="18"
            height="13"
            fill="#E3DFD3"
            stroke="#B5AFA2"
            strokeWidth="0.8"
          />
          <text
            x="338"
            y="70"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fontFamily="monospace"
            fill="#4E4C46"
          >
            0
          </text>

          {/* Clean Logic Band Shading */}
          <rect x="370" y="64" width="212" height="28" fill="rgba(27, 107, 70, 0.10)" />
          <rect x="370" y="122" width="212" height="28" fill="rgba(30, 86, 128, 0.10)" />

          <text x="374" y="75" fontSize="8" fontWeight="700" fontFamily="monospace" fill="#1B6B46">
            1 (HIGH / ON)
          </text>
          <text x="374" y="146" fontSize="8" fontWeight="700" fontFamily="monospace" fill="#1E5680">
            0 (LOW / OFF)
          </text>

          {/* Digital Pulse with minor noise bumps still inside safe bands */}
          <path
            d="M 374 136 L 408 136 L 412 132 L 416 136 L 424 136 L 424 78 L 456 78 L 460 83 L 464 78 L 484 78 L 484 136 L 526 136 L 526 78 L 578 78"
            fill="none"
            stroke="#181816"
            strokeWidth="2"
          />

          {/* Curved hand-style leader arrow */}
          <path
            d="M 488 46 Q 466 48, 461 70"
            fill="none"
            stroke="#1B6B46"
            strokeWidth="1.3"
          />
          <polygon points="460,75 465,68 458,67" fill="#1B6B46" />
          <text
            x="492"
            y="44"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="monospace"
            fill="#1B6B46"
          >
            Small bumps ignored—
          </text>
          <text
            x="492"
            y="55"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="monospace"
            fill="#1B6B46"
          >
            still clearly 1 or 0
          </text>

          <text
            x="318"
            y="184"
            fontSize="9.5"
            fontFamily="monospace"
            fill="#4E4C46"
          >
            Only 2 clean states: 0 (OFF) or 1 (ON)
          </text>
        </svg>
      </div>

      {/* 3 Core Reasons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
            01 // NOISE IMMUNITY
          </div>
          <p className="text-[11px] text-noir-ash leading-relaxed">
            Receivers only ask if voltage is HIGH or LOW—rejecting minor interference and allowing exact, lossless copying.
          </p>
        </div>

        <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
            02 // HARDWARE SWITCHES
          </div>
          <p className="text-[11px] text-noir-ash leading-relaxed">
            Silicon transistors operate most reliably at their two extremes (OFF and ON), letting billions fit on one chip.
          </p>
        </div>

        <div className="p-3 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
            03 // UNIVERSAL ENCODING
          </div>
          <p className="text-[11px] text-noir-ash leading-relaxed">
            Numbers, text, audio, and images all reduce to sequences of 0s and 1s for exact memory storage and logic rules.
          </p>
        </div>
      </div>
    </div>
  );
}
