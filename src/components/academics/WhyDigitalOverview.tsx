"use client";

import React from "react";

export default function WhyDigitalOverview() {
  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="space-y-2 border-b border-noir-border pb-3.5">
        <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
          CONCEPT 1.1 // WHY DIGITAL ELECTRONICS EXIST
        </div>
        <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
          From Continuous Analog Waves to Two-State Digital Logic
        </h3>
        <div className="space-y-2 text-xs text-noir-ash leading-relaxed">
          <p>
            In nature, physical quantities like sound, temperature, and light are{" "}
            <strong className="text-noir-bone">analog (continuous signals)</strong>—they can take{" "}
            <em>infinite intermediate values</em> smoothly, much like turning a fan regulator or dimmer knob. The trouble is that every real wire picks up{" "}
            <strong className="text-noir-bone">electrical noise</strong> (interference from nearby wires, heat, and power supplies). Once noise mixes into an analog voltage, the receiver cannot tell which part was the original signal and which part was interference—and every copy or amplifier makes that distortion worse.
          </p>
          <p>
            <strong className="text-noir-bone">Digital electronics</strong> solves this by forcing signals into only{" "}
            <strong className="text-noir-bone">two discrete logic levels</strong>: a low voltage for{" "}
            <strong className="text-noir-bone">Logic 0 (LOW / OFF)</strong> and a high voltage for{" "}
            <strong className="text-noir-bone">Logic 1 (HIGH / ON)</strong>—each single digit is called a{" "}
            <strong className="text-noir-bone">bit</strong> (binary digit). Because there is a wide buffer zone called the{" "}
            <strong className="text-noir-bone">noise margin</strong> between 0 and 1, logic gates perform{" "}
            <strong className="text-noir-bone">signal regeneration</strong>: small electrical bumps are completely wiped out, leaving an exact, crystal-clear 0 or 1.
          </p>
        </div>
      </div>

      {/* Two Separate Mobile-Large Analogy Diagrams (Full width on phone, side-by-side on desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Card 1: Analog Signal (Continuous • Dimmer Dial Analogy) */}
        <div className="border border-noir-border bg-noir-bg p-3 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold text-[#A82835] uppercase">
              ANALOG • CONTINUOUS SIGNAL
            </span>
            <span className="text-noir-dim">DIMMER DIAL</span>
          </div>

          <svg
            viewBox="0 0 320 225"
            className="w-full h-auto block"
            role="img"
            aria-label="Analog continuous signal analogy using a dimmer dial showing noise distortion"
          >
            <rect
              x="3"
              y="3"
              width="314"
              height="219"
              fill="#F4F1E8"
              stroke="#CFCAC0"
              strokeWidth="1"
            />

            {/* Dimmer Dial Icon (Top Left) */}
            <circle
              cx="38"
              cy="46"
              r="18"
              fill="#ECE9DF"
              stroke="#181816"
              strokeWidth="1.6"
            />
            <line
              x1="38"
              y1="46"
              x2="49"
              y2="34"
              stroke="#A82835"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="38" cy="46" r="3" fill="#181816" />
            <text
              x="38"
              y="76"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#4E4C46"
            >
              0%..100%
            </text>

            {/* Annotation Text Top Right */}
            <text
              x="148"
              y="28"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill="#A82835"
            >
              Tiny noise alters the
            </text>
            <text
              x="148"
              y="42"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill="#A82835"
            >
              voltage permanently
            </text>

            {/* Curved Leader Arrow pointing to wobble */}
            <path
              d="M 144 38 Q 118 46, 114 78"
              fill="none"
              stroke="#A82835"
              strokeWidth="1.5"
            />
            <polygon points="113,84 119,76 110,75" fill="#A82835" />

            {/* Baseline Axis */}
            <line
              x1="68"
              y1="126"
              x2="302"
              y2="126"
              stroke="#CFCAC0"
              strokeWidth="1.2"
            />

            {/* Clean Original Sine Curve (Dashed Reference) */}
            <path
              d="M 70 126 Q 114 54, 158 126 T 246 126 Q 274 166, 300 108"
              fill="none"
              stroke="#1E5680"
              strokeDasharray="4 4"
              strokeWidth="1.6"
            />

            {/* Noisy Received Wave */}
            <path
              d="M 70 126 Q 88 86, 102 92 Q 112 78, 124 98 Q 140 112, 158 126 Q 176 154, 194 164 Q 210 170, 224 148 Q 236 138, 246 126 Q 264 152, 278 134 Q 290 104, 300 108"
              fill="none"
              stroke="#A82835"
              strokeWidth="2.3"
            />

            {/* Legend & Takeaway */}
            <text
              x="16"
              y="194"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="monospace"
              fill="#1E5680"
            >
              --- Clean Signal
            </text>
            <text
              x="148"
              y="194"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="monospace"
              fill="#A82835"
            >
              — Noisy Signal
            </text>
            <text
              x="16"
              y="211"
              fontSize="10.5"
              fontFamily="monospace"
              fill="#4E4C46"
            >
              Infinite values: 2.40 V, 2.58 V...
            </text>
          </svg>
        </div>

        {/* Card 2: Digital Signal (Discrete • Wall Light Switch Analogy) */}
        <div className="border border-noir-border bg-noir-bg p-3 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold text-[#1B6B46] uppercase">
              DIGITAL • DISCRETE SIGNAL
            </span>
            <span className="text-noir-dim">LIGHT SWITCH</span>
          </div>

          <svg
            viewBox="0 0 320 225"
            className="w-full h-auto block"
            role="img"
            aria-label="Digital discrete signal analogy using a wall switch showing noise immunity"
          >
            <rect
              x="3"
              y="3"
              width="314"
              height="219"
              fill="#F4F1E8"
              stroke="#CFCAC0"
              strokeWidth="1"
            />

            {/* Wall Switch Icon (Top Left) */}
            <rect
              x="20"
              y="22"
              width="34"
              height="44"
              rx="3"
              fill="#ECE9DF"
              stroke="#181816"
              strokeWidth="1.6"
            />
            <rect x="25" y="27" width="24" height="17" fill="#1B6B46" />
            <text
              x="37"
              y="39"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#F4F1E8"
            >
              1
            </text>
            <rect
              x="25"
              y="44"
              width="24"
              height="17"
              fill="#E3DFD3"
              stroke="#B5AFA2"
              strokeWidth="0.9"
            />
            <text
              x="37"
              y="56"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#4E4C46"
            >
              0
            </text>
            <text
              x="37"
              y="79"
              textAnchor="middle"
              fontSize="10"
              fontWeight="700"
              fontFamily="monospace"
              fill="#4E4C46"
            >
              ON / OFF
            </text>

            {/* Annotation Top Right */}
            <text
              x="146"
              y="28"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill="#1B6B46"
            >
              Small bumps ignored—
            </text>
            <text
              x="146"
              y="42"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill="#1B6B46"
            >
              still cleanly 1 or 0
            </text>

            {/* Curved Leader Arrow pointing to pulse bump */}
            <path
              d="M 142 38 Q 126 48, 128 84"
              fill="none"
              stroke="#1B6B46"
              strokeWidth="1.5"
            />
            <polygon points="128,90 132,81 123,82" fill="#1B6B46" />

            {/* HIGH Safe Zone Band */}
            <rect
              x="68"
              y="72"
              width="236"
              height="38"
              fill="rgba(27, 107, 70, 0.12)"
            />
            <text
              x="74"
              y="86"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#1B6B46"
            >
              LOGIC 1 (HIGH)
            </text>

            {/* Buffer / Forbidden Middle */}
            <text
              x="186"
              y="128"
              textAnchor="middle"
              fontSize="9.5"
              fontFamily="monospace"
              fill="#9A6B10"
            >
              NOISE MARGIN BUFFER
            </text>

            {/* LOW Safe Zone Band */}
            <rect
              x="68"
              y="138"
              width="236"
              height="38"
              fill="rgba(30, 86, 128, 0.12)"
            />
            <text
              x="74"
              y="170"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#1E5680"
            >
              LOGIC 0 (LOW)
            </text>

            {/* Digital Waveform with small noise bumps inside safe regions */}
            <path
              d="M 72 154 L 96 154 L 100 148 L 104 154 L 112 154 L 112 94 L 126 94 L 130 100 L 134 94 L 176 94 L 176 154 L 230 154 L 230 94 L 298 94"
              fill="none"
              stroke="#181816"
              strokeWidth="2.3"
            />

            {/* Bottom Summary */}
            <text
              x="16"
              y="207"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="monospace"
              fill="#4E4C46"
            >
              Strictly 2 states: 0 (LOW) or 1 (HIGH)
            </text>
          </svg>
        </div>
      </div>

      {/* 4 Clear Pillars in Plain English Using Textbook Terms */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
            01 // NOISE IMMUNITY &amp; REGENERATION
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Receivers only check whether voltage sits in the <strong>LOW (0)</strong> or{" "}
            <strong>HIGH (1)</strong> zone. Small electrical hum is discarded, so digital data can be copied millions of times without losing quality.
          </p>
        </div>

        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
            02 // RELIABLE SILICON SWITCHES
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Microscopic transistors (MOSFETs) work best when driven all the way <strong>OFF (cutoff)</strong> or all the way <strong>ON (saturation)</strong>, allowing billions of fast switches on one processor chip.
          </p>
        </div>

        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
            03 // EXACT MEMORY &amp; STORAGE
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Storing two voltage states per cell as <strong>bits</strong> (grouped into{" "}
            <strong>nibbles</strong> of 4 bits and <strong>bytes</strong> of 8 bits) keeps memory exact over years, unlike fading analog tapes or vinyl.
          </p>
        </div>

        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
            04 // UNIVERSAL DIGITAL PROCESSING
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Once numbers, text, audio, and images are encoded into 0s and 1s, the same simple{" "}
            <strong>logic gates</strong> and <strong>binary arithmetic</strong> circuits can process all of them under software instructions.
          </p>
        </div>
      </div>
    </div>
  );
}
