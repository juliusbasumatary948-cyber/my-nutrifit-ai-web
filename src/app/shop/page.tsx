import type { Metadata } from "next";
import ShopPage from "../../components/ShopPage";

export const metadata: Metadata = {
  title: "Shop — My NutriFit Ai Essentials",
  description:
    "Minimalist training gear, kitchen prep scales, glass meal prep containers, and clean nutrition staples curated for your My NutriFit Ai routine.",
  alternates: {
    canonical: "/shop",
  },
};

export default function ShopRoute() {
  return <ShopPage />;
}
