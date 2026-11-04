import type { Metadata } from "next";
import PoliciesView from "@/components/PoliciesView";

export const metadata: Metadata = {
  title: "Statutory Policies & Defense Protocols // URSABASTIN",
  description:
    "Comprehensive legal policies, terms of service, voluntary tipping/coffee protections, and privacy charter for URSABASTIN.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PoliciesPage() {
  return <PoliciesView initialTab="all" />;
}
