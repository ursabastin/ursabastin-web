import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import GraphTheoryMasterVault from "@/components/academics/GraphTheoryMasterVault";

export const metadata: Metadata = {
  title:
    "Graph Theory & Neo4j (Units 1–4 & Dual-Lens Translator) — MTC-111-TH — URSABASTIN",
  description:
    "Interactive Graph Theory vault for MES Garware College MTC-111 & MTC-112: Visual-to-Exam-Theory Dual Translator, Handshaking Lemma, Special Graphs, Trees, BFS/DFS/Kruskal/Prim/Dijkstra, and Neo4j Cypher.",
};

export default function GraphTheoryPage() {
  return (
    <DossierShell>
      <GraphTheoryMasterVault />
    </DossierShell>
  );
}
