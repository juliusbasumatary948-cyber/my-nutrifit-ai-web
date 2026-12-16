import { pageMetadata } from "../page-metadata";
import ShopPage from "../../components/ShopPage";

export const metadata = pageMetadata(
  "/shop",
  "Shop | MyNutriFitAI",
  "Preview the upcoming MyNutriFitAI collection of kitchen and workout essentials.",
);

export default function ShopRoute() {
  return <ShopPage />;
}
