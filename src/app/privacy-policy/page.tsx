import type { Metadata } from "next";
import PrivacyPolicyPage from "../../components/PrivacyPolicyPage";

export const metadata: Metadata = {
  title: "Privacy Policy | MyNutriFitAI",
  description:
    "Learn how MyNutriFitAI collects, uses and protects your personal, nutrition, fitness and health information, and understand your privacy rights and data choices.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | MyNutriFitAI",
    description:
      "Learn how MyNutriFitAI collects, uses and protects your personal, nutrition, fitness and health information, and understand your privacy rights and data choices.",
    url: "https://mynutrifitai.com/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyRoute() {
  return <PrivacyPolicyPage />;
}
