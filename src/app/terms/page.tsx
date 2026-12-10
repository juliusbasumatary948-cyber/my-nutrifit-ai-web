import type { Metadata } from "next";
import LegalDocument from "../../components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Service & Clinical Boundaries — My NutriFit Ai",
  description:
    "Terms of Service for My NutriFit Ai. Member agreements, clinical medical disclaimer, MuscleWiki licensing, and subscription terms.",
};

export default function TermsPage() {
  return <LegalDocument initialTab="terms" />;
}
