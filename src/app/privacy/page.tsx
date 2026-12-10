import type { Metadata } from "next";
import LegalDocument from "../../components/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy & Health Data Governance — My NutriFit Ai",
  description:
    "Official legally binding Privacy Policy for My NutriFit Ai. Disclosures on Apple HealthKit, Google Health Connect, MuscleWiki, and permanent 1-click account deletion.",
};

export default function PrivacyPage() {
  return <LegalDocument initialTab="privacy" />;
}
