"use client";

import React, { useState } from "react";
import { Zap } from "lucide-react";

export default function NmosSwitchLab() {
  const [gateHigh, setGateHigh] = useState<boolean>(false);

  const activeColor = gateHigh ? "#1B6B46" : "#4E4C46";
  const currentColor = "#1B6B46";

  return (
    <div className="border border-noir-border bg-noir-surface p-4 sm:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-noir-border pb-3">
        <div className="space-y-0.5">
          <div className="text-[10px] font-bold text-noir-ochre tracking-widest uppercase">
            LAB 1.1B // TEXTBOOK SWITCH SYMBOL &amp; HUMAN ANALOGY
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
            Gate = 0 V (OFF)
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
            <span>Gate = +5 V (ON)</span>
          </button>
        </div>
      </div>

      {/* 2-Panel Blackboard Visual: Mechanical Switch Analogy vs. Standard Textbook MOSFET Symbol */}
      <div className="border border-noir-border bg-noir-bg p-2.5 sm:p-4">
        <svg
          viewBox="0 0 600 285"
          className="w-full h-auto block"
          role="img"
          aria-label="Two-panel schematic comparing a mechanical switch and bulb with a textbook N-Channel Enhancement MOSFET switch"
        >
          {/* Sheet Frame */}
          <rect
            x="4"
            y="4"
            width="592"
            height="277"
            fill="#F4F1E8"
            stroke="#CFCAC0"
            strokeWidth="1"
          />

          {/* Center Panel Divider */}
          <line
            x1="285"
            y1="14"
            x2="285"
            y2="271"
            stroke="#CFCAC0"
            strokeDasharray="4 4"
            strokeWidth="1.2"
          />

          {/* ================================================================ */}
          {/* LEFT PANEL: HUMAN ANALOGY — MECHANICAL SPST SWITCH + BULB (⊗)   */}
          {/* ================================================================ */}
          <text
            x="144"
            y="24"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill="#9A6B10"
          >
            HUMAN ANALOGY • MECHANICAL SWITCH
          </text>

          {/* +5 V Supply Terminal */}
          <circle cx="150" cy="44" r="3.5" fill="#F4F1E8" stroke="#181816" strokeWidth="1.8" />
          <text x="160" y="47" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#181816">
            +5 V
          </text>
          <line x1="150" y1="48" x2="150" y2="62" stroke={activeColor} strokeWidth="2" />

          {/* Standard IEEE Zig-Zag Resistor R_L */}
          <path
            d="M 150 62 L 143 66 L 157 71 L 143 76 L 157 81 L 143 86 L 157 91 L 150 95"
            fill="none"
            stroke="#181816"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <text x="165" y="82" fontSize="10" fontFamily="monospace" fill="#4E4C46">
            R<tspan baselineShift="sub" fontSize="8">L</tspan>
          </text>
          <line x1="150" y1="95" x2="150" y2="108" stroke={activeColor} strokeWidth="2" />

          {/* Standard Textbook Lamp / Bulb Symbol (Circle with Diagonal Cross ⊗) */}
          {gateHigh && (
            <g stroke="#9A6B10" strokeWidth="1.4" strokeLinecap="round">
              <line x1="127" y1="122" x2="119" y2="122" />
              <line x1="132" y1="108" x2="126" y2="103" />
              <line x1="132" y1="136" x2="126" y2="141" />
              <line x1="173" y1="122" x2="181" y2="122" />
              <line x1="168" y1="108" x2="174" y2="103" />
              <line x1="168" y1="136" x2="174" y2="141" />
            </g>
          )}
          <circle
            cx="150"
            cy="122"
            r="14"
            fill={gateHigh ? "rgba(154, 107, 16, 0.22)" : "#ECE9DF"}
            stroke={gateHigh ? "#9A6B10" : "#4E4C46"}
            strokeWidth="1.8"
          />
          <line x1="140" y1="112" x2="160" y2="132" stroke={gateHigh ? "#9A6B10" : "#4E4C46"} strokeWidth="1.6" />
          <line x1="160" y1="112" x2="140" y2="132" stroke={gateHigh ? "#9A6B10" : "#4E4C46"} strokeWidth="1.6" />
          <text
            x="185"
            y="125"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            fill={gateHigh ? "#1B6B46" : "#7A776E"}
          >
            {gateHigh ? "BULB ON" : "BULB OFF"}
          </text>

          {/* Wire from Bulb to Top Switch Pivot */}
          <line x1="150" y1="136" x2="150" y2="164" stroke={activeColor} strokeWidth="2" />

          {/* SPST Mechanical Switch Contacts */}
          <circle cx="150" cy="166" r="3" fill="#F4F1E8" stroke="#181816" strokeWidth="1.8" />
          <circle cx="150" cy="206" r="3" fill="#F4F1E8" stroke="#181816" strokeWidth="1.8" />

          {gateHigh ? (
            /* Switch CLOSED (Vertical) */
            <line
              x1="150"
              y1="166"
              x2="150"
              y2="206"
              stroke={currentColor}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          ) : (
            /* Switch OPEN (Angled) */
            <line
              x1="150"
              y1="166"
              x2="131"
              y2="198"
              stroke="#A82835"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          )}

          {/* Switch Wire down to Standard 3-Bar Ground */}
          <line x1="150" y1="209" x2="150" y2="232" stroke="#181816" strokeWidth="2" />
          <line x1="136" y1="232" x2="164" y2="232" stroke="#181816" strokeWidth="2" />
          <line x1="141" y1="237" x2="159" y2="237" stroke="#181816" strokeWidth="1.8" />
          <line x1="146" y1="242" x2="154" y2="242" stroke="#181816" strokeWidth="1.6" />
          <text x="150" y="256" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="monospace" fill="#4E4C46">
            GND (0 V)
          </text>

          {/* Human Curved Leader Annotation for Switch */}
          <path
            d="M 102 186 Q 118 186, 132 182"
            fill="none"
            stroke={gateHigh ? "#1B6B46" : "#A82835"}
            strokeWidth="1.2"
          />
          <text
            x="20"
            y="182"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
            fill={gateHigh ? "#1B6B46" : "#A82835"}
          >
            {gateHigh ? "Switch closed" : "Path broken"}
          </text>
          <text
            x="20"
            y="194"
            fontSize="8.5"
            fontFamily="monospace"
            fill={gateHigh ? "#1B6B46" : "#A82835"}
          >
            {gateHigh ? "→ Logic 1 (ON)" : "→ Logic 0 (OFF)"}
          </text>

          {/* ================================================================ */}
          {/* RIGHT PANEL: TEXTBOOK ENHANCEMENT-MODE N-CHANNEL MOSFET SYMBOL   */}
          {/* ================================================================ */}
          <text
            x="442"
            y="24"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
            fill="#1E5680"
          >
            TEXTBOOK CIRCUIT • N-CHANNEL MOSFET
          </text>

          {/* VDD (+5 V) Supply Terminal */}
          <circle cx="468" cy="44" r="3.5" fill="#F4F1E8" stroke="#181816" strokeWidth="1.8" />
          <text x="478" y="47" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#181816">
            V<tspan baselineShift="sub" fontSize="8">DD</tspan> (+5 V)
          </text>
          <line x1="468" y1="48" x2="468" y2="62" stroke={activeColor} strokeWidth="2" />

          {/* Standard IEEE Zig-Zag Resistor R_L */}
          <path
            d="M 468 62 L 461 66 L 475 71 L 461 76 L 475 81 L 461 86 L 475 91 L 468 95"
            fill="none"
            stroke="#181816"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <text x="483" y="82" fontSize="10" fontFamily="monospace" fill="#4E4C46">
            R<tspan baselineShift="sub" fontSize="8">L</tspan>
          </text>
          <line x1="468" y1="95" x2="468" y2="108" stroke={activeColor} strokeWidth="2" />

          {/* Standard Textbook Lamp / Bulb Symbol (⊗) */}
          {gateHigh && (
            <g stroke="#9A6B10" strokeWidth="1.4" strokeLinecap="round">
              <line x1="445" y1="122" x2="437" y2="122" />
              <line x1="450" y1="108" x2="444" y2="103" />
              <line x1="450" y1="136" x2="444" y2="141" />
              <line x1="491" y1="122" x2="499" y2="122" />
              <line x1="486" y1="108" x2="492" y2="103" />
              <line x1="486" y1="136" x2="492" y2="141" />
            </g>
          )}
          <circle
            cx="468"
            cy="122"
            r="14"
            fill={gateHigh ? "rgba(154, 107, 16, 0.22)" : "#ECE9DF"}
            stroke={gateHigh ? "#9A6B10" : "#4E4C46"}
            strokeWidth="1.8"
          />
          <line x1="458" y1="112" x2="478" y2="132" stroke={gateHigh ? "#9A6B10" : "#4E4C46"} strokeWidth="1.6" />
          <line x1="478" y1="112" x2="458" y2="132" stroke={gateHigh ? "#9A6B10" : "#4E4C46"} strokeWidth="1.6" />

          {/* Current I_D downward arrow when conducting */}
          {gateHigh && (
            <g>
              <line x1="432" y1="70" x2="432" y2="96" stroke={currentColor} strokeWidth="1.6" />
              <polygon points="432,101 428,94 436,94" fill={currentColor} />
              <text x="414" y="88" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill={currentColor}>
                I<tspan baselineShift="sub" fontSize="7.5">D</tspan>
              </text>
            </g>
          )}

          {/* Drain Wire down into MOSFET Circle */}
          <line x1="468" y1="136" x2="468" y2="155" stroke={activeColor} strokeWidth="2" />
          <text x="476" y="148" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#1E5680">
            D (Drain)
          </text>

          {/* Textbook Circular MOSFET Symbol */}
          <circle
            cx="458"
            cy="178"
            r="28"
            fill={gateHigh ? "rgba(27, 107, 70, 0.08)" : "#ECE9DF"}
            stroke="#181816"
            strokeWidth="1.7"
          />

          {/* Gate Terminal Input Box & Lead */}
          <rect
            x="302"
            y="164"
            width="84"
            height="26"
            fill={gateHigh ? "rgba(27, 107, 70, 0.14)" : "#ECE9DF"}
            stroke={gateHigh ? "#1B6B46" : "#181816"}
            strokeWidth="1.5"
          />
          <text
            x="344"
            y="181"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
            fill={gateHigh ? "#1B6B46" : "#181816"}
          >
            V<tspan baselineShift="sub" fontSize="7.5">GS</tspan> = {gateHigh ? "+5 V" : "0 V"}
          </text>
          <line
            x1="386"
            y1="177"
            x2="444"
            y2="177"
            stroke={gateHigh ? "#1B6B46" : "#4E4C46"}
            strokeWidth="2"
          />
          <text x="415" y="170" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#1E5680">
            G
          </text>

          {/* Vertical Gate Plate (Insulated from channel by oxide gap) */}
          <line
            x1="444"
            y1="160"
            x2="444"
            y2="195"
            stroke={gateHigh ? "#1B6B46" : "#181816"}
            strokeWidth="2.4"
          />

          {/* Three Broken Channel Segments (Enhancement-Mode Standard Symbol) */}
          <line x1="452" y1="160" x2="452" y2="169" stroke="#181816" strokeWidth="2.2" />
          <line x1="452" y1="173" x2="452" y2="182" stroke="#181816" strokeWidth="2.2" />
          <line x1="452" y1="186" x2="452" y2="195" stroke="#181816" strokeWidth="2.2" />

          {/* Drain Connection inside circle (top segment -> D) */}
          <line x1="452" y1="163" x2="468" y2="163" stroke={activeColor} strokeWidth="1.9" />
          <line x1="468" y1="155" x2="468" y2="163" stroke={activeColor} strokeWidth="1.9" />

          {/* Source Connection inside circle (bottom segment -> S) */}
          <line x1="452" y1="192" x2="468" y2="192" stroke="#181816" strokeWidth="1.9" />
          <line x1="468" y1="192" x2="468" y2="232" stroke="#181816" strokeWidth="2" />
          <text x="476" y="212" fontSize="9.5" fontWeight="700" fontFamily="monospace" fill="#1E5680">
            S (Source)
          </text>

          {/* Substrate / Body Arrow pointing INWARD toward middle segment (N-Channel) */}
          <line x1="459" y1="177.5" x2="468" y2="177.5" stroke="#181816" strokeWidth="1.8" />
          <line x1="468" y1="177.5" x2="468" y2="192" stroke="#181816" strokeWidth="1.8" />
          <polygon points="453,177.5 460,174 460,181" fill="#181816" />

          {/* Standard 3-Bar Ground Symbol under Source */}
          <line x1="454" y1="232" x2="482" y2="232" stroke="#181816" strokeWidth="2" />
          <line x1="459" y1="237" x2="477" y2="237" stroke="#181816" strokeWidth="1.8" />
          <line x1="464" y1="242" x2="472" y2="242" stroke="#181816" strokeWidth="1.6" />
          <text x="468" y="256" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="monospace" fill="#4E4C46">
            GND (0 V)
          </text>

          {/* Status Caption inside Right Panel */}
          <text
            x="302"
            y="224"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
            fill={gateHigh ? "#1B6B46" : "#A82835"}
          >
            {gateHigh ? "Gate +5 V → Channel forms" : "Gate 0 V → Channel open"}
          </text>
          <text
            x="302"
            y="236"
            fontSize="8.5"
            fontFamily="monospace"
            fill={gateHigh ? "#1B6B46" : "#A82835"}
          >
            {gateHigh ? "I" : "I"}
            <tspan baselineShift="sub" fontSize="7">D</tspan>
            {gateHigh ? " flows (ON / 1)" : " = 0 mA (OFF / 0)"}
          </text>
        </svg>
      </div>

      {/* Textbook Hardware Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="p-2.5 bg-noir-bg border border-noir-border">
          <div className="text-[9px] text-noir-dim tracking-wider uppercase">
            GATE VOLTAGE (V<sub>GS</sub>)
          </div>
          <div className="text-xs font-mono font-bold text-noir-bone mt-0.5">
            {gateHigh ? (
              <>+5.0 V (&gt; V<sub>th</sub>)</>
            ) : (
              <>0.0 V (&lt; V<sub>th</sub>)</>
            )}
          </div>
        </div>
        <div className="p-2.5 bg-noir-bg border border-noir-border">
          <div className="text-[9px] text-noir-dim tracking-wider uppercase">
            CHANNEL STATE
          </div>
          <div
            className="text-xs font-mono font-bold mt-0.5"
            style={{ color: gateHigh ? "#1B6B46" : "#A82835" }}
          >
            {gateHigh ? "CLOSED (CONDUCTING)" : "OPEN (CUTOFF)"}
          </div>
        </div>
        <div className="p-2.5 bg-noir-bg border border-noir-border">
          <div className="text-[9px] text-noir-dim tracking-wider uppercase">
            DRAIN CURRENT (I<sub>D</sub>)
          </div>
          <div className="text-xs font-mono font-bold text-noir-bone mt-0.5">
            {gateHigh ? "~5.0 mA" : "0.00 mA"}
          </div>
        </div>
        <div className="p-2.5 bg-noir-bg border border-noir-border">
          <div className="text-[9px] text-noir-dim tracking-wider uppercase">
            HARDWARE LOGIC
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
        An enhancement-mode N-channel MOSFET acts just like an electronically controlled light switch between Drain (<strong>D</strong>) and Source (<strong>S</strong>). Because silicon switches cleanly snap between <strong>cutoff (0)</strong> and <strong>saturation (1)</strong>, modern processors pack billions of them reliably on a single die.
      </p>
    </div>
  );
}
