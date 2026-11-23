"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import MobileQrModal from "@/components/academics/MobileQrModal";

type MathTab = "unit-1" | "unit-2" | "unit-3" | "unit-4";

const SPECIAL_GRAPHS = [
  {
    symbol: "Kₙ (Complete Graph)",
    visual: "Every dot connects directly to every other dot with a single line.",
    examDef:
      "A simple graph G on n vertices is complete (Kₙ) if every pair of distinct vertices is connected by an edge. Every vertex has degree n − 1 (so Kₙ is (n−1)-regular), and total edges |E| = n(n − 1) / 2.",
    formula: "For K₅: |V| = 5, Degree = 4, |E| = 5(4)/2 = 10 edges.",
  },
  {
    symbol: "Cₙ (Cycle Graph, n ≥ 3)",
    visual: "n dots arranged in one closed circular ring.",
    examDef:
      "A cycle graph Cₙ (n ≥ 3) consists of n vertices v₁, v₂, …, vₙ and edges {v₁,v₂}, {v₂,v₃}, …, {vₙ,v₁}. Every vertex has degree 2 (2-regular), and |V| = |E| = n.",
    formula: "For C₆: |V| = 6, |E| = 6, every vertex degree = 2.",
  },
  {
    symbol: "Wₙ (Wheel Graph, n ≥ 3)",
    visual: "Take a cycle ring Cₙ, place 1 hub dot in the center, and connect spokes to every rim dot.",
    examDef:
      "A wheel graph Wₙ is obtained by adding a single hub vertex to a cycle Cₙ and connecting the hub to all n rim vertices. Total vertices = n + 1, total edges = 2n.",
    formula: "Hub degree = n; every rim vertex degree = 3.",
  },
  {
    symbol: "Kₘ,ₙ (Complete Bipartite)",
    visual: "Two separate teams of dots (Team M and Team N). Every dot in M wires to every dot in N; zero wires inside the same team!",
    examDef:
      "A graph G=(V,E) is bipartite if V can be partitioned into two disjoint sets V₁ and V₂ such that every edge connects a vertex in V₁ to one in V₂. In Kₘ,ₙ, |V| = m + n and |E| = m × n.",
    formula: "For K₃,₄: |V| = 7 vertices, |E| = 3 × 4 = 12 edges.",
  },
  {
    symbol: "Qₙ (n-Cube / Hypercube)",
    visual: "All 2ⁿ binary bit-strings of length n as dots; connect two dots if they differ by exactly 1 bit (like Gray code!).",
    examDef:
      "The n-cube Qₙ has 2ⁿ vertices representing bit strings of length n. Two vertices are adjacent iff their bit strings differ in exactly one bit position.",
    formula: "|V| = 2ⁿ, |E| = n · 2ⁿ⁻¹, n-regular, always bipartite.",
  },
];

export default function GraphTheoryMasterVault() {
  const [activeTab, setActiveTab] = useState<MathTab>("unit-1");

  // Unit 1 Interactive Handshaking & Complete Graph Calculator
  const [knVertices, setKnVertices] = useState<number>(5);
  const [degList, setDegList] = useState<number[]>([3, 2, 2, 1]);

  // Unit 2 Tree Edge Calculator
  const [treeNodes, setTreeNodes] = useState<number>(8);

  // Unit 3 Algorithm Stepper
  const [algoStep, setAlgoStep] = useState<number>(0);

  const totalDegreeSum = degList.reduce((acc, d) => acc + d, 0);
  const oddCount = degList.filter((d) => d % 2 !== 0).length;
  const isValidHandshake = totalDegreeSum % 2 === 0;

  return (
    <div className="space-y-8">
      {/* Top Subject Header */}
      <div className="border-2 border-noir-bone bg-noir-surface p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/academics#mtc-111-th"
            className="min-h-[44px] inline-flex items-center space-x-1.5 text-[10px] sm:text-[11px] font-bold text-noir-ash hover:text-noir-bone transition-colors"
          >
            <ArrowLeft size={12} />
            <span>BACK TO SEM 1 SUBJECT MATRIX</span>
          </Link>
          <MobileQrModal />
        </div>

        <div className="space-y-1">
          <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
            MTC-111-TH &amp; MTC-112-PR • PROF. AKSHAY SHELKE (CLASS TEACHER) • 4 CREDITS
          </div>
          <h1 className="font-display text-xl sm:text-3xl font-bold text-noir-bone">
            Graph Theory &amp; Neo4j — Visual-to-Exam-Theory Dual Translator Vault
          </h1>
          <p className="text-xs sm:text-sm text-noir-ash leading-relaxed">
            Designed specifically for your visual brain: every single concept pairs{" "}
            <strong className="text-noir-bone">1. How Your Visual Mind Sees It</strong> right next to{" "}
            <strong className="text-[#1B6B46]">2. Exact 2-Line Exam Theory &amp; Proof</strong> so you never freeze on a written theory paper.
          </p>
        </div>

        {/* 4-Unit Switcher */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
          {[
            {
              id: "unit-1" as const,
              code: "UNIT 01 (8H)",
              title: "Graphs, Handshaking, Matrices & Isomorphism",
              badge: "FOUNDATION",
            },
            {
              id: "unit-2" as const,
              code: "UNIT 02 (6H)",
              title: "Walks, Bridges, Cut-Vertices & Trees",
              badge: "TREES LAB",
            },
            {
              id: "unit-3" as const,
              code: "UNIT 03 (12H)",
              title: "BFS, DFS, Kruskal, Prim & Dijkstra",
              badge: "CORE WEIGHT",
            },
            {
              id: "unit-4" as const,
              code: "UNIT 04 (4H)",
              title: "Graph Databases & Neo4j Cypher",
              badge: "NEO4J LAB",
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

      {/* UNIT 1: INTRODUCTION TO GRAPHS, HANDSHAKING LEMMA, SPECIAL GRAPHS & MATRICES */}
      {activeTab === "unit-1" && (
        <div className="space-y-8">
          {/* 1.1 Dual-Lens Translator: Basic Definitions & Handshaking Proof */}
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 1.1 // DUAL-LENS TRANSLATOR: THE HANDSHAKING THEOREM &amp; PROOF
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              How to Translate Your Visual Picture into Formal Exam Proof
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1E5680] uppercase">
                  👁️ 1. HOW YOUR VISUAL MIND SEES IT:
                </div>
                <p className="text-noir-bone leading-relaxed">
                  Every physical wire (edge) has <strong>2 ends</strong>. Even a self-loop has 2 ends stuck on the same dot! So if you add up the wire-ends touching every dot (sum of degrees), you just counted every wire <strong>twice</strong>!
                </p>
                <p className="text-noir-ash leading-relaxed">
                  And since <code className="text-noir-bone">2 × Edges</code> is always an EVEN number, any dots with an ODD degree must come in pairs (an even count of odd-degree vertices)!
                </p>
              </div>

              <div className="p-4 bg-noir-bg border-2 border-[#1B6B46] space-y-2">
                <div className="font-mono font-bold text-[#1B6B46] uppercase">
                  ✍️ 2. WHAT TO WRITE IN THE EXAM (FULL 5 MARKS):
                </div>
                <p className="text-noir-bone leading-relaxed font-mono text-[11px]">
                  <strong>Theorem:</strong> For any undirected graph G = (V, E) with |E| edges:
                  <br />
                  Σ deg(v) = 2|E|
                </p>
                <p className="text-noir-ash leading-relaxed">
                  <strong>Formal Proof (3 Sentences):</strong>
                  <br />
                  1. Each edge e ∈ E connects two endpoints (or contributes 2 to a single vertex if e is a loop).
                  <br />
                  2. Therefore, every single edge contributes <strong>+2</strong> to the total sum of degrees Σ deg(v).
                  <br />
                  3. Summing over all |E| edges gives Σ deg(v) = 2|E|. Hence proved. ∎
                </p>
              </div>
            </div>

            {/* Interactive Handshaking Degree Sequence Tester */}
            <div className="p-4 bg-noir-bg border border-noir-border space-y-3 font-mono text-xs">
              <div className="font-bold text-noir-ochre uppercase">
                INTERACTIVE HANDSHAKING TESTER: CAN THIS GRAPH EXIST?
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Valid: (3, 2, 2, 1)", seq: [3, 2, 2, 1] },
                  { label: "Valid K₄: (3, 3, 3, 3)", seq: [3, 3, 3, 3] },
                  { label: "Impossible: (3, 3, 2, 1)", seq: [3, 3, 2, 1] },
                  { label: "Impossible: (4, 3, 3, 1)", seq: [4, 3, 3, 1] },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setDegList(preset.seq)}
                    className="px-3 py-1.5 bg-noir-surface border border-noir-border hover:border-noir-bone font-bold"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <div className="p-2.5 bg-noir-surface border border-noir-border">
                  Sum Σ deg(v) = <strong>{totalDegreeSum}</strong>
                </div>
                <div className="p-2.5 bg-noir-surface border border-noir-border">
                  Odd-Degree Vertices = <strong>{oddCount}</strong> ({oddCount % 2 === 0 ? "Even ✅" : "Odd ❌"})
                </div>
                <div
                  className={`p-2.5 border font-bold ${
                    isValidHandshake
                      ? "bg-[#1B6B46]/15 border-[#1B6B46] text-[#1B6B46]"
                      : "bg-[#A82835]/15 border-[#A82835] text-[#A82835]"
                  }`}
                >
                  {isValidHandshake
                    ? `VALID! Edges |E| = ${totalDegreeSum} / 2 = ${totalDegreeSum / 2}`
                    : "IMPOSSIBLE GRAPH! (Odd sum violates Handshaking Lemma)"}
                </div>
              </div>
            </div>
          </div>

          {/* 1.2 Special Graphs Gallery & Complete Graph Edge Calculator */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 1.2 // THE 5 SPECIAL GRAPH FAMILIES (ROSEN 8.2)
            </div>
            <div className="p-3 bg-noir-bg border border-noir-border font-mono text-xs flex flex-wrap items-center justify-between gap-2">
              <div>
                <label className="font-bold text-noir-bone mr-2">
                  Complete Graph Kₙ Calculator (n = {knVertices} vertices):
                </label>
                <input
                  type="range"
                  min={2}
                  max={12}
                  value={knVertices}
                  onChange={(e) => setKnVertices(Number(e.target.value))}
                  className="align-middle"
                />
              </div>
              <div className="text-[#1B6B46] font-bold">
                Degree of each vertex = {knVertices - 1} • Total Edges |E| ={" "}
                {knVertices}×{knVertices - 1}/2 = {(knVertices * (knVertices - 1)) / 2}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {SPECIAL_GRAPHS.map((g) => (
                <div
                  key={g.symbol}
                  className="p-4 bg-noir-bg border border-noir-border space-y-1.5"
                >
                  <div className="font-mono font-bold text-sm text-noir-bone">
                    {g.symbol}
                  </div>
                  <p className="text-[#1E5680] font-semibold">
                    👁️ Visual: {g.visual}
                  </p>
                  <p className="text-noir-ash leading-relaxed">
                    ✍️ <strong>Exam Definition:</strong> {g.examDef}
                  </p>
                  <div className="text-[11px] font-mono text-[#1B6B46] pt-1">
                    {g.formula}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 1.4 Adjacency Matrix vs Incidence Matrix & Isomorphism */}
          <div className="p-4 sm:p-6 bg-noir-surface border border-noir-border space-y-3">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 1.4 // MATRIX REPRESENTATION &amp; 4 ISOMORPHISM INVARIANTS
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-1.5">
                <div className="font-mono font-bold text-noir-bone">
                  1. ADJACENCY MATRIX A = [aᵢⱼ] (n × n) vs INCIDENCE MATRIX M = [mᵢⱼ] (n × m)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  • <strong>Adjacency Matrix (Vertex × Vertex):</strong> Square <code className="text-noir-bone">n × n</code> table. Put <code className="text-noir-bone">1</code> if vertex i connects to vertex j, else <code className="text-noir-bone">0</code>. Symmetric for undirected graphs!
                  <br />
                  • <strong>Incidence Matrix (Vertex × Edge):</strong> Rectangular <code className="text-noir-bone">n × m</code> table. Each column is an edge <code className="text-noir-bone">eⱼ</code> and has exactly two <code className="text-noir-bone">1</code>s marking its two endpoints.
                </p>
              </div>
              <div className="p-4 bg-noir-bg border border-noir-border space-y-1.5">
                <div className="font-mono font-bold text-[#1B6B46]">
                  2. THE 4 GRAPH ISOMORPHISM CHECKS (G₁ ≅ G₂)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  To prove two graphs are isomorphic (or NOT isomorphic), check in this exact order:
                  <br />
                  1. Same number of vertices <code className="text-noir-bone">|V₁| = |V₂|</code>
                  <br />
                  2. Same number of edges <code className="text-noir-bone">|E₁| = |E₂|</code>
                  <br />
                  3. Identical <strong>Degree Sequence</strong> (e.g., both are 3,3,2,2)
                  <br />
                  4. Same cycle lengths (e.g., if G₁ has a triangle C₃ and G₂ has no C₃, they are NOT isomorphic!).
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 2: CONNECTED GRAPHS, BRIDGES, CUT-VERTICES & TREES (YOUR FAVORITE!) */}
      {activeTab === "unit-2" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-[#1B6B46] uppercase tracking-widest">
              UNIT 2.1 – 2.4 // WALKS, PATHS, CUT-VERTICES &amp; TREE THEOREMS
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              The Tree Graph Unit You Understood Visually in Class — Now in Exam Words
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#1E5680] uppercase">
                  1. WALK vs TRAIL vs PATH vs CYCLE
                </div>
                <ul className="space-y-1.5 text-noir-ash leading-relaxed">
                  <li>
                    • <strong className="text-noir-bone">Walk:</strong> Any journey along edges (can repeat edges and vertices freely).
                  </li>
                  <li>
                    • <strong className="text-noir-bone">Trail:</strong> A walk with <strong>NO repeated edges</strong>.
                  </li>
                  <li>
                    • <strong className="text-noir-bone">Path:</strong> A trail with <strong>NO repeated vertices</strong> (and no repeated edges).
                  </li>
                  <li>
                    • <strong className="text-noir-bone">Cycle (Circuit):</strong> A closed path starting and ending at the same vertex (<code className="text-noir-bone">v₀ = vₖ</code>, length ≥ 3).
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-mono font-bold text-[#A82835] uppercase">
                  2. CUT-VERTEX (ARTICULATION POINT) vs BRIDGE (CUT-EDGE)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  👁️ <strong>Visual:</strong> A fragile single point of failure! If removing one dot splits the network into 2 disconnected islands, that dot is a <strong>Cut-Vertex</strong>. If cutting one wire splits the network, that wire is a <strong>Bridge</strong>.
                </p>
                <p className="text-noir-bone font-mono text-[11px]">
                  ✍️ <strong>Exam Definition:</strong> A vertex v ∈ V is a cut-vertex if deleting v (and all edges incident with v) increases the number of connected components: c(G − v) &gt; c(G).
                </p>
              </div>
            </div>

            {/* Interactive Tree Property Calculator & Proof */}
            <div className="p-4 bg-noir-bg border-2 border-[#1B6B46] space-y-3">
              <div className="text-xs font-mono font-bold text-[#1B6B46] uppercase">
                THE #1 TREE EXAM THEOREM: A TREE WITH n VERTICES HAS EXACTLY n − 1 EDGES
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div>
                  <label className="font-bold text-noir-bone mr-2">
                    Number of Tree Vertices (n = {treeNodes}):
                  </label>
                  <input
                    type="range"
                    min={2}
                    max={25}
                    value={treeNodes}
                    onChange={(e) => setTreeNodes(Number(e.target.value))}
                    className="align-middle"
                  />
                </div>
                <div className="text-sm font-bold text-[#1B6B46]">
                  Edges |E| = n − 1 = {treeNodes - 1} • Every edge is a Bridge! • Total Degree Sum = {2 * (treeNodes - 1)}
                </div>
              </div>
              <div className="p-3 bg-noir-surface border border-noir-border text-xs space-y-1">
                <div className="font-mono font-bold text-noir-bone">
                  ✍️ Exam Definition &amp; Proof to Write on Paper:
                </div>
                <p className="text-noir-ash leading-relaxed">
                  • <strong>Definition:</strong> A <strong>Tree</strong> is a connected undirected graph with <strong>no simple circuits (acyclic)</strong>.
                  <br />
                  • <strong>Proof that |E| = n − 1 (by Induction):</strong>
                  <br />
                  1. <em>Base Case (n = 1):</em> A tree with 1 vertex has 0 edges, and n − 1 = 1 − 1 = 0. Holds true.
                  <br />
                  2. <em>Induction Step:</em> Every tree with n ≥ 2 vertices has at least two pendant (leaf) vertices of degree 1. Removing one leaf vertex and its single incident edge leaves a connected acyclic tree on n − 1 vertices, which has (n − 1) − 1 = n − 2 edges. Adding back the removed leaf and its 1 edge gives (n − 2) + 1 = <strong>n − 1 edges</strong>. ∎
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 3: GRAPH ALGORITHMS (BFS, DFS, KRUSKAL, PRIM, DIJKSTRA) */}
      {activeTab === "unit-3" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 3 // 12 LECTURES (HIGHEST EXAM WEIGHT): THE 5 CORE GRAPH ALGORITHMS
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Side-by-Side Visual Recipes for BFS, DFS, Kruskal, Prim &amp; Dijkstra
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-1.5">
                <div className="font-mono font-bold text-[#1E5680]">
                  1. BFS (Breadth-First Search) — LEVEL BY LEVEL (FIFO QUEUE)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  <strong>Visual Rule:</strong> Like dropping a stone in a pond—visit all immediate neighbors at distance 1 first, then distance 2. Uses a <strong>Queue (First-In, First-Out)</strong>.
                </p>
              </div>

              <div className="p-4 bg-noir-bg border border-noir-border space-y-1.5">
                <div className="font-mono font-bold text-[#9A6B10]">
                  2. DFS (Depth-First Search) — PLUNGE &amp; BACKTRACK (LIFO STACK)
                </div>
                <p className="text-noir-ash leading-relaxed">
                  <strong>Visual Rule:</strong> Walk as deep down a single hallway as possible until you hit a dead end, then <strong>backtrack</strong> to the last junction. Uses a <strong>Stack (Last-In, First-Out)</strong>.
                </p>
              </div>

              <div className="p-4 bg-noir-bg border-2 border-[#1B6B46] space-y-1.5">
                <div className="font-mono font-bold text-[#1B6B46]">
                  3. KRUSKAL&apos;S MST ALGORITHM — GLOBAL CHEAPEST EDGES
                </div>
                <p className="text-noir-ash leading-relaxed">
                  <strong>3-Step Exam Recipe:</strong>
                  <br />
                  1. Sort ALL edges in the graph from smallest weight to largest weight.
                  <br />
                  2. Pick the cheapest edge. If adding it creates a <strong>cycle</strong>, REJECT it!
                  <br />
                  3. Stop as soon as you have picked <strong>n − 1 edges</strong>.
                </p>
              </div>

              <div className="p-4 bg-noir-bg border-2 border-[#1E5680] space-y-1.5">
                <div className="font-mono font-bold text-[#1E5680]">
                  4. PRIM&apos;S MST ALGORITHM — GROW ONE CONNECTED TREE
                </div>
                <p className="text-noir-ash leading-relaxed">
                  <strong>3-Step Exam Recipe:</strong>
                  <br />
                  1. Start at a single root vertex.
                  <br />
                  2. At each step, pick the cheapest edge that connects a vertex <strong>INSIDE your tree</strong> to a vertex <strong>OUTSIDE your tree</strong>.
                  <br />
                  3. Stop after <strong>n − 1 edges</strong>.
                </p>
              </div>
            </div>

            {/* Interactive Step-by-Step Kruskal MST Walkthrough */}
            <div className="p-4 bg-noir-bg border border-noir-border space-y-3 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-noir-ochre uppercase">
                  INTERACTIVE KRUSKAL MST TRACE (4 VERTICES A, B, C, D → NEED 4−1 = 3 EDGES)
                </span>
                <div className="flex gap-2">
                  {[0, 1, 2, 3].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setAlgoStep(st)}
                      className={`px-2.5 py-1 border font-bold ${
                        algoStep === st
                          ? "bg-noir-bone text-noir-bg border-noir-bone"
                          : "bg-noir-surface text-noir-bone border-noir-border"
                      }`}
                    >
                      Step {st + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-noir-surface border border-noir-border">
                {algoStep === 0 && (
                  <span>
                    <strong>Step 1:</strong> Pick cheapest edge <strong>(A, B) with weight 2</strong>. Does it form a cycle? No → <strong>ACCEPT ✅</strong> (Edges = 1/3)
                  </span>
                )}
                {algoStep === 1 && (
                  <span>
                    <strong>Step 2:</strong> Next cheapest edge is <strong>(B, C) with weight 3</strong>. Does it form a cycle? No → <strong>ACCEPT ✅</strong> (Edges = 2/3)
                  </span>
                )}
                {algoStep === 2 && (
                  <span className="text-[#A82835]">
                    <strong>Step 3:</strong> Next cheapest edge is <strong>(A, C) with weight 4</strong>. Wait! A–B–C are already connected, so adding (A, C) closes triangle cycle A–B–C–A → <strong>REJECT ❌</strong>
                  </span>
                )}
                {algoStep === 3 && (
                  <span className="text-[#1B6B46]">
                    <strong>Step 4:</strong> Next cheapest edge is <strong>(C, D) with weight 5</strong>. Connects D without cycle → <strong>ACCEPT ✅</strong> (3 edges picked! Total Minimum Weight = 2 + 3 + 5 = <strong>10</strong>)
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UNIT 4: GRAPH DATABASES & NEO4J CYPHER QUERIES */}
      {activeTab === "unit-4" && (
        <div className="space-y-8">
          <div className="p-4 sm:p-6 bg-noir-surface border-2 border-noir-bone space-y-4">
            <div className="text-[10px] font-mono font-bold text-noir-ochre uppercase tracking-widest">
              UNIT 4 // GRAPH DATABASES &amp; NEO4J (MTC-111 &amp; MTC-112 WEDNESDAY LAB)
            </div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-noir-bone">
              Property Graph Model &amp; Cypher ASCII-Art Query Language
            </h2>
            <p className="text-xs text-noir-ash leading-relaxed">
              Why use a Graph Database like <strong>Neo4j</strong> instead of SQL tables? Because when finding &ldquo;friends of friends of friends&rdquo; (deep social hops), SQL grinds to a halt doing massive table JOINs, whereas Neo4j stores pointers directly between nodes (<strong>Index-Free Adjacency</strong>)!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-4 bg-noir-bg border border-noir-border space-y-2">
                <div className="font-bold text-[#1E5680] uppercase">
                  1. THE 4 PARTS OF A NEO4J PROPERTY GRAPH
                </div>
                <ul className="space-y-1 font-sans text-noir-ash">
                  <li>
                    • <strong className="text-noir-bone">Nodes (Vertices):</strong> Drawn inside parentheses <code className="font-mono text-noir-bone">(s:Student)</code>
                  </li>
                  <li>
                    • <strong className="text-noir-bone">Labels:</strong> Category tag prefixed by a colon <code className="font-mono text-noir-bone">:Student</code>, <code className="font-mono text-noir-bone">:College</code>
                  </li>
                  <li>
                    • <strong className="text-noir-bone">Relationships (Directed Edges):</strong> Drawn as arrows with brackets <code className="font-mono text-noir-bone">-[:STUDIES_AT]-&gt;</code>
                  </li>
                  <li>
                    • <strong className="text-noir-bone">Properties:</strong> Key-value JSON attributes inside curly braces <code className="font-mono text-noir-bone">&#123;name: &quot;Richard&quot;, roll: 14080&#125;</code>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-noir-bg border-2 border-[#1B6B46] space-y-2">
                <div className="font-bold text-[#1B6B46] uppercase">
                  2. READY-TO-WRITE NEO4J CYPHER QUERIES FOR EXAMS
                </div>
                <pre className="p-2.5 bg-noir-surface border border-noir-border text-[11px] text-noir-bone overflow-x-auto">
{`// 1. Create Nodes & Relationship
CREATE (r:Student {name: "Richard", roll: 14080})
CREATE (c:College {name: "Garware College", city: "Pune"})
CREATE (r)-[:ENROLLED_IN {year: 2026}]->(c)

// 2. Match & Return Query
MATCH (s:Student)-[:ENROLLED_IN]->(c:College)
WHERE c.city = "Pune"
RETURN s.name, s.roll`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
