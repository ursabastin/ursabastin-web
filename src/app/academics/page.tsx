import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import AcademicsPortal from "@/components/AcademicsPortal";

export const metadata: Metadata = {
  title: "02 // Academics — MES Abasaheb Garware College BCA (Science) — URSABASTIN",
  description:
    "Academic vault for MES Abasaheb Garware College BCA (Science) under NEP 2024: FY/SY/TY hierarchy, Semester 1 subjects, and interactive Digital Electronics laboratory models.",
};

export default function AcademicsPage() {
  return (
    <DossierShell>
      <AcademicsPortal />
    </DossierShell>
  );
}
