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
            VISUAL CARD 1A {"//"} THE SWITCH REALITY
          </div>
          <h3 className="font-display text-base sm:text-lg font-bold text-noir-bone">
            Switch OPEN (0 V = Logic 0) vs. Switch CLOSED (+5 V = Logic 1)
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setGateHigh(false)}
            className={`min-h-[44px] px-3 py-2 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors ${
              !gateHigh
                ? "bg-noir-bone text-noir-bg border-noir-bone"
                : "bg-noir-bg border-noir-border text-noir-ash hover:border-noir-bone"
            }`}
          >
            Switch OPEN • 0 V (Logic 0)
          </button>
          <button
            type="button"
            onClick={() => setGateHigh(true)}
            className={`min-h-[44px] px-3 py-2 border text-[10px] sm:text-[11px] font-mono font-bold transition-colors inline-flex items-center justify-center space-x-1 ${
              gateHigh
                ? "bg-[#1B6B46] text-[#F4F1E8] border-[#1B6B46]"
                : "bg-noir-bg border-noir-border text-noir-ash hover:border-noir-bone"
            }`}
          >
            <Zap size={11} />
            <span>Switch CLOSED • +5 V (Logic 1)</span>
          </button>
        </div>
      </div>

      {/* Two Large Dedicated Schematics (Stacked full-width on phone, side-by-side on desktop) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {/* Card 1: Everyday Human Analogy — Mechanical Switch + Bulb */}
        <div className="border border-noir-border bg-noir-bg p-3 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold text-[#9A6B10] uppercase">
              HUMAN ANALOGY • MECHANICAL SWITCH
            </span>
            <span className="text-noir-dim">SPST + BULB</span>
          </div>

          <svg
            viewBox="0 0 320 295"
            className="w-full h-auto block"
            role="img"
            aria-label="Everyday human analogy showing a hinged SPST mechanical switch controlling a bulb"
          >
            <rect
              x="3"
              y="3"
              width="314"
              height="289"
              fill="#F4F1E8"
              stroke="#CFCAC0"
              strokeWidth="1"
            />

            {/* +5 V Supply Terminal */}
            <circle cx="176" cy="26" r="4" fill="#F4F1E8" stroke="#181816" strokeWidth="2" />
            <text
              x="188"
              y="30"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#181816"
            >
              +5 V Supply
            </text>
            <line x1="176" y1="30" x2="176" y2="48" stroke={activeColor} strokeWidth="2.2" />

            {/* Standard IEEE Zig-Zag Resistor R_L */}
            <path
              d="M 176 48 L 167 53 L 185 59 L 167 65 L 185 71 L 167 77 L 185 83 L 176 88"
              fill="none"
              stroke="#181816"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <text x="195" y="72" fontSize="11.5" fontWeight="600" fontFamily="monospace" fill="#4E4C46">
              R<tspan baselineShift="sub" fontSize="9">L</tspan>
            </text>
            <line x1="176" y1="88" x2="176" y2="106" stroke={activeColor} strokeWidth="2.2" />

            {/* Standard Textbook Lamp / Bulb Symbol (Circle with Diagonal Cross ⊗) */}
            {gateHigh && (
              <g stroke="#9A6B10" strokeWidth="1.6" strokeLinecap="round">
                <line x1="147" y1="123" x2="138" y2="123" />
                <line x1="153" y1="106" x2="146" y2="100" />
                <line x1="153" y1="140" x2="146" y2="146" />
                <line x1="205" y1="123" x2="214" y2="123" />
                <line x1="199" y1="106" x2="206" y2="100" />
                <line x1="199" y1="140" x2="206" y2="146" />
              </g>
            )}
            <circle
              cx="176"
              cy="123"
              r="17"
              fill={gateHigh ? "rgba(154, 107, 16, 0.22)" : "#ECE9DF"}
              stroke={gateHigh ? "#9A6B10" : "#4E4C46"}
              strokeWidth="2"
            />
            <line
              x1="164"
              y1="111"
              x2="188"
              y2="135"
              stroke={gateHigh ? "#9A6B10" : "#4E4C46"}
              strokeWidth="1.8"
            />
            <line
              x1="188"
              y1="111"
              x2="164"
              y2="135"
              stroke={gateHigh ? "#9A6B10" : "#4E4C46"}
              strokeWidth="1.8"
            />
            <text
              x="218"
              y="127"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill={gateHigh ? "#1B6B46" : "#7A776E"}
            >
              {gateHigh ? "BULB ON" : "BULB OFF"}
            </text>

            {/* Current Arrow when ON */}
            {gateHigh && (
              <g>
                <line x1="136" y1="54" x2="136" y2="86" stroke={currentColor} strokeWidth="1.8" />
                <polygon points="136,92 131,84 141,84" fill={currentColor} />
                <text x="115" y="75" fontSize="11" fontWeight="700" fontFamily="monospace" fill={currentColor}>
                  I
                </text>
              </g>
            )}

            {/* Wire from Bulb to Top Switch Pivot */}
            <line x1="176" y1="140" x2="176" y2="170" stroke={activeColor} strokeWidth="2.2" />

            {/* Hinged SPST Mechanical Switch Contacts */}
            <circle cx="176" cy="173" r="3.5" fill="#F4F1E8" stroke="#181816" strokeWidth="2" />
            <circle cx="176" cy="218" r="3.5" fill="#F4F1E8" stroke="#181816" strokeWidth="2" />

            {gateHigh ? (
              <line
                x1="176"
                y1="173"
                x2="176"
                y2="218"
                stroke={currentColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
            ) : (
              <line
                x1="176"
                y1="173"
                x2="152"
                y2="210"
                stroke="#A82835"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )}

            {/* Curved Human Annotation Arrow */}
            <path
              d="M 118 194 Q 138 194, 152 190"
              fill="none"
              stroke={gateHigh ? "#1B6B46" : "#A82835"}
              strokeWidth="1.4"
            />
            <text
              x="16"
              y="184"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill={gateHigh ? "#1B6B46" : "#A82835"}
            >
              {gateHigh ? "Closed Switch" : "Open Switch"}
            </text>
            <text
              x="16"
              y="198"
              fontSize="10.5"
              fontFamily="monospace"
              fill={gateHigh ? "#1B6B46" : "#A82835"}
            >
              {gateHigh ? "Current Flows →" : "Broken Path →"}
            </text>
            <text
              x="16"
              y="212"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill={gateHigh ? "#1B6B46" : "#A82835"}
            >
              {gateHigh ? "Logic 1" : "Logic 0"}
            </text>

            {/* Standard 3-Bar Ground Symbol */}
            <line x1="176" y1="222" x2="176" y2="246" stroke="#181816" strokeWidth="2.2" />
            <line x1="160" y1="246" x2="192" y2="246" stroke="#181816" strokeWidth="2.2" />
            <line x1="166" y1="252" x2="186" y2="252" stroke="#181816" strokeWidth="2" />
            <line x1="171" y1="258" x2="181" y2="258" stroke="#181816" strokeWidth="1.8" />
            <text
              x="176"
              y="275"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#4E4C46"
            >
              GND (0 V)
            </text>

            {/* Animated Current Flow Pulses when Switch is Closed */}
            {gateHigh && (
              <g>
                <path
                  d="M 176 30 L 176 48 M 176 88 L 176 106 M 176 140 L 176 246"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="3.2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="12"
                    to="0"
                    dur="0.7s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>
            )}
          </svg>
        </div>

        {/* Card 2: Standard Textbook Circuit — Enhancement-Mode N-Channel MOSFET */}
        <div className="border border-noir-border bg-noir-bg p-3 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
            <span className="font-bold text-[#1E5680] uppercase">
              TEXTBOOK CIRCUIT • N-CHANNEL MOSFET
            </span>
            <span className="text-noir-dim">SILICON SWITCH</span>
          </div>

          <svg
            viewBox="0 0 320 295"
            className="w-full h-auto block"
            role="img"
            aria-label="Standard textbook circuit symbol of an enhancement-mode N-channel MOSFET controlling a load bulb"
          >
            <rect
              x="3"
              y="3"
              width="314"
              height="289"
              fill="#F4F1E8"
              stroke="#CFCAC0"
              strokeWidth="1"
            />

            {/* VDD (+5 V) Supply Terminal */}
            <circle cx="196" cy="26" r="4" fill="#F4F1E8" stroke="#181816" strokeWidth="2" />
            <text
              x="208"
              y="30"
              fontSize="11.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#181816"
            >
              V<tspan baselineShift="sub" fontSize="9">DD</tspan> (+5 V)
            </text>
            <line x1="196" y1="30" x2="196" y2="48" stroke={activeColor} strokeWidth="2.2" />

            {/* Standard IEEE Zig-Zag Resistor R_L */}
            <path
              d="M 196 48 L 187 53 L 205 59 L 187 65 L 205 71 L 187 77 L 205 83 L 196 88"
              fill="none"
              stroke="#181816"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <text x="215" y="72" fontSize="11.5" fontWeight="600" fontFamily="monospace" fill="#4E4C46">
              R<tspan baselineShift="sub" fontSize="9">L</tspan>
            </text>
            <line x1="196" y1="88" x2="196" y2="106" stroke={activeColor} strokeWidth="2.2" />

            {/* Standard Textbook Lamp / Bulb Symbol (⊗) */}
            {gateHigh && (
              <g stroke="#9A6B10" strokeWidth="1.6" strokeLinecap="round">
                <line x1="167" y1="123" x2="158" y2="123" />
                <line x1="173" y1="106" x2="166" y2="100" />
                <line x1="173" y1="140" x2="166" y2="146" />
                <line x1="225" y1="123" x2="234" y2="123" />
                <line x1="219" y1="106" x2="226" y2="100" />
                <line x1="219" y1="140" x2="226" y2="146" />
              </g>
            )}
            <circle
              cx="196"
              cy="123"
              r="17"
              fill={gateHigh ? "rgba(154, 107, 16, 0.22)" : "#ECE9DF"}
              stroke={gateHigh ? "#9A6B10" : "#4E4C46"}
              strokeWidth="2"
            />
            <line
              x1="184"
              y1="111"
              x2="208"
              y2="135"
              stroke={gateHigh ? "#9A6B10" : "#4E4C46"}
              strokeWidth="1.8"
            />
            <line
              x1="208"
              y1="111"
              x2="184"
              y2="135"
              stroke={gateHigh ? "#9A6B10" : "#4E4C46"}
              strokeWidth="1.8"
            />

            {/* Drain Current I_D Arrow when Conducting */}
            {gateHigh && (
              <g>
                <line x1="154" y1="54" x2="154" y2="86" stroke={currentColor} strokeWidth="1.8" />
                <polygon points="154,92 149,84 159,84" fill={currentColor} />
                <text x="130" y="75" fontSize="11" fontWeight="700" fontFamily="monospace" fill={currentColor}>
                  I<tspan baselineShift="sub" fontSize="8.5">D</tspan>
                </text>
              </g>
            )}

            {/* Drain Wire down into MOSFET Circle */}
            <line x1="196" y1="140" x2="196" y2="164" stroke={activeColor} strokeWidth="2.2" />
            <text x="206" y="156" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#1E5680">
              D (Drain)
            </text>

            {/* Circular Enhancement-Mode N-Channel MOSFET Symbol */}
            <circle
              cx="185"
              cy="192"
              r="33"
              fill={gateHigh ? "rgba(27, 107, 70, 0.08)" : "#ECE9DF"}
              stroke="#181816"
              strokeWidth="1.9"
            />

            {/* Gate Input Voltage Box V_GS */}
            <rect
              x="14"
              y="176"
              width="98"
              height="30"
              fill={gateHigh ? "rgba(27, 107, 70, 0.14)" : "#ECE9DF"}
              stroke={gateHigh ? "#1B6B46" : "#181816"}
              strokeWidth="1.6"
            />
            <text
              x="63"
              y="195"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fontFamily="monospace"
              fill={gateHigh ? "#1B6B46" : "#181816"}
            >
              V<tspan baselineShift="sub" fontSize="8.5">GS</tspan> = {gateHigh ? "+5 V" : "0 V"}
            </text>

            {/* Gate Terminal Lead (G) */}
            <line
              x1="112"
              y1="191"
              x2="169"
              y2="191"
              stroke={gateHigh ? "#1B6B46" : "#4E4C46"}
              strokeWidth="2.2"
            />
            <text x="132" y="183" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#1E5680">
              G
            </text>

            {/* Vertical Insulated Gate Plate */}
            <line
              x1="169"
              y1="170"
              x2="169"
              y2="213"
              stroke={gateHigh ? "#1B6B46" : "#181816"}
              strokeWidth="2.6"
            />

            {/* Three Broken Vertical Channel Bars (Enhancement-Mode) */}
            <line x1="178" y1="170" x2="178" y2="181" stroke="#181816" strokeWidth="2.4" />
            <line x1="178" y1="186" x2="178" y2="197" stroke="#181816" strokeWidth="2.4" />
            <line x1="178" y1="202" x2="178" y2="213" stroke="#181816" strokeWidth="2.4" />

            {/* Drain internal tie (top segment -> D) */}
            <line x1="178" y1="174" x2="196" y2="174" stroke={activeColor} strokeWidth="2" />
            <line x1="196" y1="164" x2="196" y2="174" stroke={activeColor} strokeWidth="2" />

            {/* Source internal tie (bottom segment -> S) */}
            <line x1="178" y1="209" x2="196" y2="209" stroke="#181816" strokeWidth="2" />
            <line x1="196" y1="209" x2="196" y2="246" stroke="#181816" strokeWidth="2.2" />
            <text x="206" y="232" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#1E5680">
              S (Source)
            </text>

            {/* Inward-Pointing N-Channel Substrate Arrow */}
            <line x1="186" y1="191.5" x2="196" y2="191.5" stroke="#181816" strokeWidth="2" />
            <line x1="196" y1="191.5" x2="196" y2="209" stroke="#181816" strokeWidth="2" />
            <polygon points="179,191.5 188,187.5 188,195.5" fill="#181816" />

            {/* Standard 3-Bar Ground Symbol */}
            <line x1="180" y1="246" x2="212" y2="246" stroke="#181816" strokeWidth="2.2" />
            <line x1="186" y1="252" x2="206" y2="252" stroke="#181816" strokeWidth="2" />
            <line x1="191" y1="258" x2="201" y2="258" stroke="#181816" strokeWidth="1.8" />
            <text
              x="196"
              y="275"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
              fill="#4E4C46"
            >
              GND (0 V)
            </text>

            {/* Status Readout inside Card */}
            <text
              x="14"
              y="240"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="monospace"
              fill={gateHigh ? "#1B6B46" : "#A82835"}
            >
              {gateHigh ? "Channel ON → I" : "Cutoff → I"}
              <tspan baselineShift="sub" fontSize="8">D</tspan>
              {gateHigh ? " flows" : " = 0"}
            </text>
            <text
              x="14"
              y="255"
              fontSize="10.5"
              fontFamily="monospace"
              fill={gateHigh ? "#1B6B46" : "#A82835"}
            >
              {gateHigh ? "(Saturation • 1)" : "(Open Circuit • 0)"}
            </text>

            {/* Animated Current Flow through Induced N-Channel when Gate = +5 V */}
            {gateHigh && (
              <g>
                <path
                  d="M 196 30 L 196 48 M 196 88 L 196 106 M 196 140 L 196 174 L 178 174 L 178 209 L 196 209 L 196 246"
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="3.2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="12"
                    to="0"
                    dur="0.7s"
                    repeatCount="indefinite"
                  />
                </path>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Casual Teacher Note */}
      <div className="p-3 sm:p-3.5 bg-noir-bg border border-noir-border border-l-4 border-l-noir-ochre text-xs text-noir-bone font-medium leading-relaxed">
        <strong>Teacher Note:</strong> &ldquo;That&apos;s the whole secret. There is no &lsquo;2&rsquo; or &lsquo;9&rsquo; in silicon. A wire is either carrying voltage or it isn&apos;t. That&apos;s why everything inside a CPU is binary.&rdquo;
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

      {/* Detailed Plain-English Breakdown Using Digital Electronics Terms */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-noir-ochre tracking-wider uppercase">
            THE 3 TERMINALS: GATE (G), DRAIN (D) &amp; SOURCE (S)
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            <strong>Gate (G)</strong> is the control pin (like your finger on a wall switch) separated by a thin oxide insulator.{" "}
            <strong>Drain (D)</strong> brings current in from the +5 V rail (<strong>V<sub>DD</sub></strong>) through load resistor{" "}
            <strong>R<sub>L</sub></strong>, and <strong>Source (S)</strong> returns that current to <strong>GND (0 V)</strong>.
          </p>
        </div>

        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-[#A82835] tracking-wider uppercase">
            OFF STATE: CUTOFF REGION (V<sub>GS</sub> &lt; V<sub>th</sub>)
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            When the Gate sits at <strong>0 V</strong> (below the transistor&apos;s{" "}
            <strong>threshold voltage V<sub>th</sub></strong>), no conducting path connects Drain to Source. The switch stays physically open,{" "}
            <strong>I<sub>D</sub> = 0 mA</strong>, and the load represents <strong>Logic 0 (OFF)</strong>.
          </p>
        </div>

        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-[#1B6B46] tracking-wider uppercase">
            ON STATE: CONDUCTION / SATURATION (V<sub>GS</sub> &gt; V<sub>th</sub>)
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Applying <strong>+5 V</strong> to the Gate creates an electric field across the oxide gap, attracting electrons to form a conducting{" "}
            <strong>N-channel</strong> between Drain and Source. Current <strong>I<sub>D</sub></strong> flows freely to ground—representing{" "}
            <strong>Logic 1 (ON)</strong>.
          </p>
        </div>

        <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
          <div className="text-[10px] font-bold text-[#1E5680] tracking-wider uppercase">
            WHY BINARY (0 &amp; 1) INSTEAD OF DECIMAL (0–9)?
          </div>
          <p className="text-xs text-noir-ash leading-relaxed">
            Trying to hold a silicon transistor at 10 middle voltages (0.5 V, 1.0 V, 1.5 V...) forces it to act like a hot, temperature-sensitive resistor. Driving every transistor cleanly into full <strong>cutoff (0)</strong> or full <strong>conduction (1)</strong> keeps chips fast, cool, and predictable.
          </p>
        </div>
      </div>
    </div>
  );
}
