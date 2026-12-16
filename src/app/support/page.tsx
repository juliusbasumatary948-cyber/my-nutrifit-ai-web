import { pageMetadata } from "../page-metadata";
import SupportPage from "../../components/SupportPage";

export const metadata = pageMetadata(
  "/support",
  "Help & Support | MyNutriFitAI",
  "Find answers about health data syncing, nutrition targets and workouts, or contact MyNutriFitAI support.",
);

export default function SupportRoute() {
  return <SupportPage />;
}
