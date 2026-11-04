import type { Metadata } from "next";
import PoliciesView from "@/components/PoliciesView";

export const metadata: Metadata = {
  title: "Statutory Privacy Policy & Data Charter // URSABASTIN",
  description:
    "Privacy policy, DPDPA 2023 compliance, GDPR standards, zero monetization pledge, and data principal rights.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PrivacyPolicyPage() {
  return <PoliciesView initialTab="privacy" />;
}
