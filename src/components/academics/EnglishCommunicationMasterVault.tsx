"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import MobileQrModal from "@/components/academics/MobileQrModal";

type EngTab = "unit-1" | "unit-2" | "unit-3" | "unit-4";

export default function EnglishCommunicationMasterVault() {
  const [activeTab, setActiveTab] = useState<EngTab>("unit-1");
  const [voiceIdx, setVoiceIdx] = useState<number>(0);

  const VOICE_EXAMPLES = [
    {
      active: "The compiler translates C source code into machine binary.",
      passive: "C source code is translated into machine binary by the compiler.",
      tense: "Simple Present (am/is/are + V3)",
    },
    {
      active: "Fifty men chopped the giant banyan tree for seven days.",
      passive: "The giant banyan tree was chopped by fifty men for seven days.",
      tense: "Simple Past (was/were + V3)",
    },
    {
      active: "Della had sold her beautiful hair for twenty dollars.",
      passive: "Her beautiful hair had been sold by Della for twenty dollars.",
      tense: "Past Perfect (had been + V3)",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="border-2 border-noir-bone bg-noir-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/academics#aec-101-eng"
            className="min-h-[44px] inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-bold text-noir-ash hover:text-noir-bone transition-colors"
          >
            <ArrowLeft size={12} />
            <span>BACK TO SEM 1 SUBJECT MATRIX</span>
          </Link>
          <MobileQrModal />
        </div>

        <div className="space-y-1">
          <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
            AEC-101-ENG • PROF. SUDHAKAR AHIRE • LITERARY GLEAM • 2 CREDITS
          </div>
          <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone">
            Introduction to Language &amp; Literature I — Complete 4-Unit Vault
          </h1>
          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            Covers all 4 prescribed texts from <em>Literary Gleam</em> (Narayan, O. Henry, Robert Burns, Dilip Chitre) with Prof. Ahire&apos;s VSA/LA exam annotations, the 8 Structural Grammar Engines, and Spoken Viva Elevator Pitches.
          </p>
        </div>

        {/* 4-Unit Switcher */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
          {[
            {
              id: "unit-1" as const,
              code: "UNIT 01 (PROSE)",
              title: "Engine Trouble & The Gift of the Magi",
              badge: "2 STORIES",
            },
            {
              id: "unit-2" as const,
              code: "UNIT 02 (POETRY)",
              title: "A Red, Red Rose & Felling of Banyan Tree",
              badge: "2 POEMS",
            },
            {
              id: "unit-3" as const,
              code: "UNIT 03 (GRAMMAR)",
              title: "Verbs, Concord, Tenses, Voice & Punctuation",
              badge: "8 MODULES",
            },
            {
              id: "unit-4" as const,
              code: "UNIT 04 (SPOKEN)",
              title: "60-Sec Elevator Pitch & Oral Defense",
              badge: "VIVA PREP",
            },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[56px] text-left p-3 border-2 transition-colors flex flex-col justify-between ${
                  active
                    ? "bg-noir-bone text-noir-bg border-noir-bone"
                    : "bg-noir-bg text-noir-bone border-noir-border hover:border-noir-bone"
                }`}
              >
                <div className="flex items-center justify-between gap-1 w-full">
                  <span className="text-[10px] font-mono font-bold uppercase">
                    {tab.code}
                  </span>
                  <span
                    className={`text-[8px] font-mono px-1.5 py-0.5 uppercase font-bold ${
                      active
                        ? "bg-noir-bg text-noir-bone"
                        : "bg-noir-ochre-muted text-noir-ochre"
                    }`}
                  >
                    {tab.badge}
                  </span>
                </div>
                <div className="text-xs font-bold leading-snug mt-1">
                  {tab.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* UNIT 1: PROSE (Engine Trouble & The Gift of the Magi) */}
      {activeTab === "unit-1" && (
        <div className="space-y-6">
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              PROSE CHAPTER 1 // ENGINE TROUBLE — R. K. NARAYAN (MALGUDI)
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              How Winning a Road-Engine on Ticket #1005 Became a Double-Edged Sword
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1E5680]">
                  KEY PLOT ANCHORS FOR VSA / SHORT ANSWERS:
                </div>
                <ul className="space-y-1 text-noir-ash leading-relaxed">
                  <li>• <strong className="text-noir-bone">Narrator:</strong> The Talkative Man in Malgudi.</li>
                  <li>• <strong className="text-noir-bone">Fair &amp; Ticket:</strong> Gaiety Land at Gymkhana Grounds; 8-anna ticket <strong>#1005</strong> wins a road-engine.</li>
                  <li>• <strong className="text-noir-bone">Rent Irony:</strong> Paid Rs. 10/month Gymkhana rent for 3 months while his own house rent was only Rs. 4/month (pledged his wife&apos;s jewels!).</li>
                  <li>• <strong className="text-noir-bone">Moving Disaster:</strong> Hired temple elephant (Rs. 7/day + feed), 50 coolies (8 annas each), and dismissed bus-driver Joseph → crashed into the opposite compound wall and landed in lock-up!</li>
                </ul>
              </div>
              <div className="p-4 bg-noir-bg border-2 border-[#1B6B46] space-y-2">
                <div className="font-mono font-bold text-[#1B6B46]">
                  CLIMAX &amp; EARTHQUAKE RESOLUTION (EXAM LONG ANSWER):
                </div>
                <p className="text-noir-ash leading-relaxed">
                  1. A Swamiji eating glass and acids wanted the road-engine driven over his chest, but the Magistrate issued a prohibition order stopping the show.
                  <br />
                  2. That night, an <strong>earthquake</strong> shook the town and threw the road-engine straight into a disused, dirty well where it fitted <strong>&ldquo;like a cork.&rdquo;</strong>
                  <br />
                  3. The well&apos;s owner (who also owned the broken wall!) was overjoyed because the municipality had ordered the filthy well closed. He dropped all police charges, rebuilt the wall himself, and paid all the narrator&apos;s debts!
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              PROSE CHAPTER 2 // THE GIFT OF THE MAGI — O. HENRY
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Situational Irony &amp; Selfless Sacrifice on Christmas Eve
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1E5680]">
                  THE TWO TREASURES OF THE DILLINGHAM YOUNG FLAT ($8/WK):
                </div>
                <p className="text-noir-ash leading-relaxed">
                  1. <strong>Della&apos;s knee-length brown hair</strong> (cascading like a brown waterspout). Della had only <strong>$1.87</strong> saved. She sold her hair to <em>Madame Sofronie</em> for <strong>$20</strong> and bought a <strong>$21 platinum fob chain</strong> for Jim&apos;s watch.
                  <br />
                  2. <strong>Jim&apos;s heirloom gold watch</strong>. Jim sold his watch to buy Della the expensive <strong>jeweled tortoise-shell combs</strong> she had admired on Broadway!
                </p>
              </div>
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1B6B46]">
                  WHY O. HENRY CALLS THEM &ldquo;THE MAGI&rdquo;:
                </div>
                <p className="text-noir-ash leading-relaxed">
                  Though their material gifts became temporarily useless (<strong>Cosmic Situational Irony</strong>), each sacrificed their most priceless possession out of pure love. Thus, of all who give and receive gifts, Della and Jim are the <strong>wisest</strong>—they are the true Magi.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 2: POETRY (A Red, Red Rose & The Felling of the Banyan Tree) */}
      {activeTab === "unit-2" && (
        <div className="space-y-6">
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-3">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              POETRY CHAPTER 1 // A RED, RED ROSE — ROBERT BURNS (1794)
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Similes vs Hyperboles of Eternal Romantic Devotion
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-mono font-bold text-[#1E5680]">1. TWO SIMILES (STANZA 1)</div>
                <p className="text-noir-ash">
                  Compares his love to (a) a <strong>freshly bloomed red rose in June</strong> (youthful beauty) and (b) a <strong>melody sweetly played in tune</strong> (harmony).
                </p>
              </div>
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-mono font-bold text-[#1B6B46]">2. THREE HYPERBOLES (STANZAS 2–4)</div>
                <p className="text-noir-ash">
                  He vows to love her until (a) <strong>all the seas go dry</strong>, (b) <strong>the rocks melt with the sun</strong>, and (c) the <strong>sands of life run out</strong>, promising to return even if he must travel <strong>10,000 miles</strong>.
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-3">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              POETRY CHAPTER 2 // THE FELLING OF THE BANYAN TREE — DILIP CHITRE
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Ecological Destruction &amp; Cultural Uprooting (Baroda → Bombay)
            </h2>
            <p className="text-xs text-noir-ash leading-relaxed">
              The poet&apos;s father orders all tenants and houses on their Baroda hill demolished. Despite the grandmother&apos;s plea (<em>&ldquo;Trees are sacred, felling them is a crime&rdquo;</em>), the father orders the massacre of the 200-year-old banyan tree:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs text-center">
              <div className="p-2.5 bg-noir-bg border border-noir-border">
                <div className="text-noir-ochre font-bold">50 FEET</div>
                <div className="text-[10px] text-noir-ash">Trunk Circumference</div>
              </div>
              <div className="p-2.5 bg-noir-bg border border-noir-border">
                <div className="text-noir-ochre font-bold">30 FEET</div>
                <div className="text-[10px] text-noir-ash">Scraggy Aerial Roots</div>
              </div>
              <div className="p-2.5 bg-noir-bg border border-noir-border">
                <div className="text-noir-ochre font-bold">50 MEN × 7 DAYS</div>
                <div className="text-[10px] text-noir-ash">To Chop the Giant</div>
              </div>
              <div className="p-2.5 bg-noir-bg border border-noir-border">
                <div className="text-noir-ochre font-bold">200 YEARS</div>
                <div className="text-[10px] text-noir-ash">Tree Rings Revealed</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 3: GRAMMAR & SYNTAX ENGINE */}
      {activeTab === "unit-3" && (
        <div className="space-y-6">
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3 // INTERACTIVE ACTIVE ↔ PASSIVE VOICE &amp; CONCORD ENGINE
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Active to Passive Voice Transformer &amp; High-Frequency Concord Rules
            </h2>

            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {VOICE_EXAMPLES.map((ex, idx) => (
                <button
                  key={ex.tense}
                  type="button"
                  onClick={() => setVoiceIdx(idx)}
                  className={`px-3 py-1.5 border font-bold ${
                    voiceIdx === idx
                      ? "bg-noir-bone text-noir-bg border-noir-bone"
                      : "bg-noir-bg text-noir-bone border-noir-border"
                  }`}
                >
                  {ex.tense}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 bg-noir-bg border border-noir-border space-y-1">
                <div className="font-mono font-bold text-[#1E5680]">ACTIVE VOICE (S + V + O)</div>
                <p className="text-noir-bone font-semibold">{VOICE_EXAMPLES[voiceIdx].active}</p>
              </div>
              <div className="p-3.5 bg-noir-bg border-2 border-[#1B6B46] space-y-1">
                <div className="font-mono font-bold text-[#1B6B46]">PASSIVE VOICE (O + be + V3 + by S)</div>
                <p className="text-noir-bone font-semibold">{VOICE_EXAMPLES[voiceIdx].passive}</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse">
                <thead>
                  <tr className="bg-noir-bg border-b border-noir-border text-left">
                    <th className="p-2 border border-noir-border">Grammar Rule</th>
                    <th className="p-2 border border-noir-border">Exam Formula</th>
                    <th className="p-2 border border-noir-border">Solved Exam Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">Either/Or &amp; Neither/Nor</td>
                    <td className="p-2 border border-noir-border">Verb agrees with NEARER subject</td>
                    <td className="p-2 border border-noir-border font-sans">Neither the teacher nor the <strong>students were</strong> late.</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">As well as / Along with</td>
                    <td className="p-2 border border-noir-border">Verb agrees with FIRST subject</td>
                    <td className="p-2 border border-noir-border font-sans">The <strong>captain</strong>, along with his players, <strong>is</strong> ready.</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">Each / Everyone / Neither</td>
                    <td className="p-2 border border-noir-border">Always takes SINGULAR verb</td>
                    <td className="p-2 border border-noir-border font-sans"><strong>Each</strong> of the programs <strong>has</strong> compiled cleanly.</td>
                  </tr>
                  <tr>
                    <td className="p-2 border border-noir-border font-bold">3rd Conditional (Impossible Past)</td>
                    <td className="p-2 border border-noir-border">If + had + V3 → would have + V3</td>
                    <td className="p-2 border border-noir-border font-sans">If he <strong>had checked</strong> the code, it <strong>would have run</strong>.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 4: SPOKEN COMMUNICATION & 60-SECOND ELEVATOR PITCH */}
      {activeTab === "unit-4" && (
        <div className="space-y-6">
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 4 // YOUR READY-TO-SPEAK 60-SECOND ORAL VIVA ELEVATOR PITCH
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Word-for-Word Spoken Introduction for Internal &amp; External Viva
            </h2>
            <div className="p-4 bg-noir-bg border-l-4 border-l-[#1B6B46] text-xs sm:text-sm text-noir-bone leading-relaxed space-y-2">
              <p>
                &ldquo;Good morning Sir / Ma&apos;am. My name is <strong>Richard Santosh Sabastin</strong>, Roll Number <strong>14080</strong>, from First Year BCA (Science), Batch B2 at MES Abasaheb Garware College.
              </p>
              <p>
                My academic focus is on understanding computer science from first principles—connecting digital electronics hardware and binary arithmetic to structured C programming, graph theory algorithms, and modern responsive web design.
              </p>
              <p>
                Today, I am ready to demonstrate my practical implementation and explain the logic behind my code. Thank you!&rdquo;
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
