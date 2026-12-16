import type { Metadata } from "next";
import SupportPage from "../../components/SupportPage";

export const metadata: Metadata = {
  title: "Help & Support — My NutriFit Ai",
  description:
    "Official help center and concierge support for the My NutriFit Ai mobile app. Guides for Apple HealthKit, Health Connect, low-FODMAP protocols, and direct inquiry submission.",
  alternates: {
    canonical: "/support",
  },
};

export default function SupportRoute() {
  return <SupportPage />;
}
