import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import Unit1ElectronicsLab from "@/components/academics/Unit1ElectronicsLab";

export const metadata: Metadata = {
  title:
    "Unit 1: Data Representation & Computer Arithmetic — ELC-113-TH — URSABASTIN",
  description:
    "Interactive Digital Electronics Unit 1 laboratory: TTL noise margins, NMOS silicon switching, positional radix weight calculator, BCD/Gray/ASCII codes, and 2's complement subtraction.",
};

export default function Unit1ElectronicsPage() {
  return (
    <DossierShell>
      <Unit1ElectronicsLab />
    </DossierShell>
  );
}
