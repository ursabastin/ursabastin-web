import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import WebDesigningMasterVault from "@/components/academics/WebDesigningMasterVault";

export const metadata: Metadata = {
  title:
    "Basics of Web Designing (Units 1–4, Assignment 4 & Viva) — SEC-101-CA — URSABASTIN",
  description:
    "Interactive Web Designing vault for MES Garware College SEC-101-CA: HTML5 Tables & Frames, Assignment 4 HTML5 Forms & GET vs POST inspector, CSS3 Box Model, Bootstrap 12-Col Grid, JS/jQuery, and the 3-Sentence Viva Formula.",
};

export default function WebDesigningPage() {
  return (
    <DossierShell>
      <WebDesigningMasterVault />
    </DossierShell>
  );
}
