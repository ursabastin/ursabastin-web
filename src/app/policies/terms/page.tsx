import type { Metadata } from "next";
import PoliciesView from "@/components/PoliciesView";

export const metadata: Metadata = {
  title: "Master Terms of Service & Tipping Defense // URSABASTIN",
  description:
    "Terms of service, voluntary tipping/coffee gratuity policy, 'as-is' digital code disclaimer, and limitation of liability.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TermsPolicyPage() {
  return <PoliciesView initialTab="terms" />;
}
