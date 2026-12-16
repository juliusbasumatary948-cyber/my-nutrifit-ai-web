import { pageMetadata } from "../page-metadata";
import LegalDocument from "../../components/LegalDocument";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy Policy | MyNutriFitAI",
  "Read how MyNutriFitAI handles personal information and health data, and learn about your account and privacy options.",
);

export default function PrivacyPage() {
  return <LegalDocument initialTab="privacy" />;
}
