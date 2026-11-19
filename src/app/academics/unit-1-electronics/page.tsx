import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import Unit1ElectronicsLab from "@/components/academics/Unit1ElectronicsLab";

export const metadata: Metadata = {
  title:
    "Unit 1: Why Digital Electronics Exist & Number Systems — ELC-113-TH — URSABASTIN",
  description:
    "Interactive Digital Electronics Unit 1 notebook: why digital electronics exist (analog vs. digital, TTL noise margins, textbook MOSFET switch) and Decimal, Binary, Octal, and Hexadecimal number systems.",
};

export default function Unit1ElectronicsPage() {
  return (
    <DossierShell>
      <Unit1ElectronicsLab />
    </DossierShell>
  );
}
