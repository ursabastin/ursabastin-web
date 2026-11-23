import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import ElectronicsMasterVault from "@/components/academics/ElectronicsMasterVault";

export const metadata: Metadata = {
  title:
    "Principles of Digital Electronics (Units 1–3 & Lab) — ELC-113-TH — URSABASTIN",
  description:
    "Complete interactive Digital Electronics vault for MES Garware College ELC-113 & ELC-114: Number Systems, BCD/Gray/ASCII/Parity, 2's Complement, Logic Gates (IC 7400-7486), K-Maps, Adders, MUX/DEMUX, and Breadboard Lab.",
};

export default function Unit1ElectronicsPage() {
  return (
    <DossierShell>
      <ElectronicsMasterVault />
    </DossierShell>
  );
}
