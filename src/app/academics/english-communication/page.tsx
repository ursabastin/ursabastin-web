import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import EnglishCommunicationMasterVault from "@/components/academics/EnglishCommunicationMasterVault";

export const metadata: Metadata = {
  title:
    "English Language & Literature (Units 1–4 & Viva) — AEC-101-ENG — URSABASTIN",
  description:
    "Interactive English Language & Literature I vault for MES Garware College AEC-101-ENG: Engine Trouble, The Gift of the Magi, A Red Red Rose, The Felling of the Banyan Tree, 8 Grammar Modules, and Spoken Viva Defense.",
};

export default function EnglishCommunicationPage() {
  return (
    <DossierShell>
      <EnglishCommunicationMasterVault />
    </DossierShell>
  );
}
