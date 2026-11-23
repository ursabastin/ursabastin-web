import React from "react";
import type { Metadata } from "next";
import DossierShell from "@/components/DossierShell";
import CProgrammingMasterVault from "@/components/academics/CProgrammingMasterVault";

export const metadata: Metadata = {
  title:
    "Problem Solving & C Programming (Units 1–4 & Lab) — CA-111-TH — URSABASTIN",
  description:
    "Interactive C Programming vault for MES Garware College CA-111 & CA-112: GCC pipeline, %02d padding, 365.2422 Leap Year logic, Fibonacci Golden Spiral trace, Recursion stacks, Row-Major arrays, and 11 verified lab solutions.",
};

export default function CProgrammingPage() {
  return (
    <DossierShell>
      <CProgrammingMasterVault />
    </DossierShell>
  );
}
