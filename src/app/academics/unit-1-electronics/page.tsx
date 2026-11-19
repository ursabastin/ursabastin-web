import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import Unit1ElectronicsLab from "@/components/academics/Unit1ElectronicsLab";

export const metadata: Metadata = {
  title:
    "Unit 1.1: Number Systems & Inter-conversions — ELC-113-TH — URSABASTIN",
  description:
    "Complete interactive Unit 1.1 Digital Electronics vault: physical origin of digital hardware, 4 number systems odometer (0–31), Rule 1A positional weights, Rule 1B division ladder & fractional multiplier, and the 12-variation conversion compass.",
};

export default function Unit1ElectronicsPage() {
  return (
    <DossierShell>
      <Unit1ElectronicsLab />
    </DossierShell>
  );
}
