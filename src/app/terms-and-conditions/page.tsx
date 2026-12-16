import type { Metadata } from "next";
import TermsAndConditionsPage from "../../components/TermsAndConditionsPage";

export const metadata: Metadata = {
  title: "Terms and Conditions | MyNutriFitAI",
  description:
    "Read the MyNutriFitAI Terms and Conditions, including user responsibilities, AI and health disclaimers, subscriptions, payments, intellectual property and service usage policies.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: "Terms and Conditions | MyNutriFitAI",
    description:
      "Read the MyNutriFitAI Terms and Conditions, including user responsibilities, AI and health disclaimers, subscriptions, payments, intellectual property and service usage policies.",
    url: "https://mynutrifitai.com/terms-and-conditions",
    type: "website",
  },
};

export default function TermsAndConditionsRoute() {
  return <TermsAndConditionsPage />;
}
