"use client";

import React, { useState } from "react";
import { Zap } from "lucide-react";

export default function NmosSwitchLab() {
  const [gateHigh, setGateHigh] = useState<boolean>(false);

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            LAB 1.1B // THE NMOS SILICON SWITCH
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Why Hardware Physically Counts in 0s and 1s
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setGateHigh(false)}
            className={`px-3 py-1.5 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
              !gateHigh
                ? "bg-noir-bone text-noir-bg border-noir-bone"
                : "bg-noir-bg border-noir-border text-noir-ash hover:border-noir-bone"
            }`}
          >
            Gate = 0V (OFF)
          </button>
          <button
            type="button"
            onClick={() => setGateHigh(true)}
            className={`px-3 py-1.5 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors inline-flex items-center justify-center space-x-1 ${
              gateHigh
                ? "bg-[#1B6B46] text-[#F4F1E8] border-[#1B6B46]"
                : "bg-noir-bg border-noir-border text-noir-ash hover:border-noir-bone"
            }`}
          >
            <Zap size={11} />
            <span>Gate = +5V (ON)</span>
          </button>
        </div>
      </div>

      {/* Interactive Enhancement-Mode NMOS Cross-Section + Load Circuit */}
      <div className="border border-noir-border bg-noir-bg p-2.5 sm:p-4">
        <svg
          viewBox="0 0 560 270"
          className="w-full h-auto block"
          role="img"
          aria-label="Interactive Enhancement-Mode NMOS Silicon Switch Schematic"
        >
          {/* Background frame */}
          <rect
            x="4"
            y="4"
            width="552"
            height="262"
            fill="#F4F1E8"
            stroke="#CFCAC0"
            strokeWidth="1"
          />

          {/* Top Power Rail +5V VDD */}
          <text
            x="408"
            y="24"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
            fill="#181816"
          >
            VDD (+5.0V)
          </text>
          <line
            x1="440"
            y1="29"
            x2="440"
            y2="48"
            stroke={gateHigh ? "#1B6B46" : "#4E4C46"}
            strokeWidth="2.5"
          />

          {/* Pull-up Load Resistor Box */}
          <rect
            x="426"
            y="48"
            width="28"
            height="34"
            fill="#ECE9DF"
            stroke="#181816"
            strokeWidth="1.5"
          />
          <text
            x="462"
            y="69"
            fontSize="10"
            fontFamily="monospace"
            fill="#4E4C46"
          >
            R_L (Load)
          </text>

          {/* Load Lamp Indicator */}
          <line
            x1="440"
            y1="82"
            x2="440"
            y2="98"
            stroke={gateHigh ? "#1B6B46" : "#4E4C46"}
            strokeWidth="2.5"
          />
          <circle
            cx="440"
            cy="112"
            r="13"
            fill={gateHigh ? "rgba(27, 107, 70, 0.22)" : "#E3DFD3"}
            stroke={gateHigh ? "#1B6B46" : "#7A776E"}
            strokeWidth="2"
          />
          <text
            x="462"
            y="115"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill={gateHigh ? "#1B6B46" : "#7A776E"}
          >
            {gateHigh ? "LOAD: ACTIVE (1)" : "LOAD: OFF (0)"}
          </text>

          {/* Wire from Load down to Drain Terminal */}
          <line
            x1="440"
            y1="125"
            x2="440"
            y2="148"
            stroke={gateHigh ? "#1B6B46" : "#4E4C46"}
            strokeWidth="2.5"
          />
          <line
            x1="440"
            y1="148"
            x2="372"
            y2="148"
            stroke={gateHigh ? "#1B6B46" : "#4E4C46"}
            strokeWidth="2.5"
          />

          {/* P-Type Silicon Substrate */}
          <rect
            x="140"
            y="162"
            width="280"
            height="82"
            fill="#E3DFD3"
            stroke="#181816"
            strokeWidth="1.5"
          />
          <text
            x="280"
            y="228"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
            fill="#4E4C46"
          >
            P-TYPE SILICON SUBSTRATE (Holes)
          </text>

          {/* N+ Source Well */}
          <rect
            x="160"
            y="162"
            width="64"
            height="36"
            fill="rgba(30, 86, 128, 0.16)"
            stroke="#1E5680"
            strokeWidth="1.5"
          />
          <text
            x="192"
            y="184"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill="#1E5680"
          >
            N+ SOURCE
          </text>

          {/* N+ Drain Well */}
          <rect
            x="336"
            y="162"
            width="64"
            height="36"
            fill="rgba(30, 86, 128, 0.16)"
            stroke="#1E5680"
            strokeWidth="1.5"
          />
          <text
            x="368"
            y="184"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill="#1E5680"
          >
            N+ DRAIN
          </text>

          {/* SiO2 Insulator Layer */}
          <rect
            x="224"
            y="150"
            width="112"
            height="12"
            fill="#ECE9DF"
            stroke="#9A6B10"
            strokeWidth="1.2"
          />
          <text
            x="280"
            y="159"
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fontFamily="monospace"
            fill="#9A6B10"
          >
            SiO₂ INSULATOR
          </text>

          {/* Polysilicon / Metal Gate Plate */}
          <rect
            x="230"
            y="136"
            width="100"
            height="14"
            fill={gateHigh ? "#1B6B46" : "#4E4C46"}
            stroke="#181816"
            strokeWidth="1.2"
          />
          <text
            x="280"
            y="146"
            textAnchor="middle"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            fill="#F4F1E8"
          >
            GATE ({gateHigh ? "+5V" : "0V"})
          </text>

          {/* Gate Input Terminal Lead */}
          <line
            x1="280"
            y1="136"
            x2="280"
            y2="92"
            stroke={gateHigh ? "#1B6B46" : "#4E4C46"}
            strokeWidth="2.5"
          />
          <line
            x1="120"
            y1="92"
            x2="280"
            y2="92"
            stroke={gateHigh ? "#1B6B46" : "#4E4C46"}
            strokeWidth="2.5"
          />
          <rect
            x="24"
            y="78"
            width="96"
            height="28"
            fill={gateHigh ? "rgba(27, 107, 70, 0.14)" : "#ECE9DF"}
            stroke={gateHigh ? "#1B6B46" : "#181816"}
            strokeWidth="1.5"
          />
          <text
            x="72"
            y="96"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill={gateHigh ? "#1B6B46" : "#181816"}
          >
            V_GS = {gateHigh ? "+5V" : "0V"}
          </text>

          {/* Source to Ground Wire */}
          <line
            x1="192"
            y1="162"
            x2="192"
            y2="148"
            stroke="#181816"
            strokeWidth="2.5"
          />
          <line
            x1="72"
            y1="148"
            x2="192"
            y2="148"
            stroke="#181816"
            strokeWidth="2.5"
          />
          <line
            x1="72"
            y1="148"
            x2="72"
            y2="216"
            stroke="#181816"
            strokeWidth="2.5"
          />
          {/* Ground Symbol */}
          <line x1="56" y1="216" x2="88" y2="216" stroke="#181816" strokeWidth="2.5" />
          <line x1="62" y1="222" x2="82" y2="222" stroke="#181816" strokeWidth="2" />
          <line x1="68" y1="228" x2="76" y2="228" stroke="#181816" strokeWidth="2" />
          <text
            x="72"
            y="244"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill="#4E4C46"
          >
            GND (0V)
          </text>

          {/* Channel / Inversion Layer between Source and Drain */}
          {gateHigh ? (
            <>
              <rect
                x="224"
                y="163"
                width="112"
                height="16"
                fill="rgba(27, 107, 70, 0.25)"
                stroke="#1B6B46"
                strokeWidth="1.5"
              />
              <text
                x="280"
                y="174"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="monospace"
                fill="#1B6B46"
              >
                N-CHANNEL (e⁻ FLOW)
              </text>
              {/* Electron current flow indicators */}
              <line
                x1="360"
                y1="171"
                x2="202"
                y2="171"
                stroke="#1B6B46"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <text
                x="280"
                y="198"
                textAnchor="middle"
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
                fill="#1B6B46"
              >
                ELECTRIC FIELD PULLS e⁻ TO SURFACE
              </text>
            </>
          ) : (
            <>
              <rect
                x="225"
                y="164"
                width="110"
                height="20"
                fill="rgba(168, 40, 53, 0.10)"
                stroke="#A82835"
                strokeDasharray="3 3"
                strokeWidth="1.2"
              />
              <text
                x="280"
                y="177"
                textAnchor="middle"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="monospace"
                fill="#A82835"
              >
                NO CHANNEL (CUTOFF)
              </text>
              <text
                x="280"
                y="198"
                textAnchor="middle"
                fontSize="9"
                fontFamily="monospace"
                fill="#A82835"
              >
                DEPLETION BARRIER BLOCKS CURRENT
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Hardware Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 bg-noir-bg border border-noir-border">
          <div className="text-[9px] text-noir-dim tracking-wider uppercase">
            GATE VOLTAGE
          </div>
          <div className="text-xs font-mono font-bold text-noir-bone mt-0.5">
            {gateHigh ? "+5.0V (> V_th)" : "0.0V (< V_th)"}
          </div>
        </div>
        <div className="p-2.5 bg-noir-bg border border-noir-border">
          <div className="text-[9px] text-noir-dim tracking-wider uppercase">
            SILICON CHANNEL
          </div>
          <div
            className="text-xs font-mono font-bold mt-0.5"
            style={{ color: gateHigh ? "#1B6B46" : "#A82835" }}
          >
            {gateHigh ? "INVERTED (OPEN)" : "ABSENT (CUTOFF)"}
          </div>
        </div>
        <div className="p-2.5 bg-noir-bg border border-noir-border">
          <div className="text-[9px] text-noir-dim tracking-wider uppercase">
            DRAIN CURRENT (I_D)
          </div>
          <div className="text-xs font-mono font-bold text-noir-bone mt-0.5">
            {gateHigh ? "~5.0 mA" : "0.00 mA"}
          </div>
        </div>
        <div className="p-2.5 bg-noir-bg border border-noir-border">
          <div className="text-[9px] text-noir-dim tracking-wider uppercase">
            BINARY STATE
          </div>
          <div
            className="text-xs font-mono font-bold mt-0.5"
            style={{ color: gateHigh ? "#1B6B46" : "#1E5680" }}
          >
            {gateHigh ? "LOGIC 1 (ON)" : "LOGIC 0 (OFF)"}
          </div>
        </div>
      </div>

      <p className="text-xs text-noir-ash leading-relaxed border-l-2 border-noir-ochre pl-3 bg-noir-bg/70 py-1.5">
        An enhancement-mode NMOS transistor is driven strictly into two stable extremes: complete{" "}
        <strong className="text-noir-bone">cutoff (0)</strong> or saturated{" "}
        <strong className="text-noir-bone">conduction (1)</strong>. Trying to hold billions of microscopic switches at 10 intermediate voltage levels collapses under thermal and electrical noise—so hardware settles reliably on base-2.
      </p>
    </div>
  );
}
