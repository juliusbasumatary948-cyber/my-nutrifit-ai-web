import { pageMetadata } from "../page-metadata";
import LegalDocument from "../../components/LegalDocument";

export const metadata = pageMetadata(
  "/terms",
  "Terms of Service | MyNutriFitAI",
  "Read the terms for using MyNutriFitAI, including member responsibilities, subscription terms and health disclaimers.",
);

export default function TermsPage() {
  return <LegalDocument initialTab="terms" />;
}
