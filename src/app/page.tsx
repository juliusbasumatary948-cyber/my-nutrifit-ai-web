import { pageMetadata } from "./page-metadata";
import Hero from "../components/Hero";
import BentoGrid from "../components/BentoGrid";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata = pageMetadata(
  "/",
  "MyNutriFitAI — Meal planning and movement",
  "Explore meal planning, food logging and everyday movement with MyNutriFitAI.",
);

export default function Home() {
  return (
    <main>
      <Hero />
      <BentoGrid />
      <section id="download" className="launch-section">
        <div className="wrap launch-inner">
          <div><h2>When can I get the app?</h2><p>MyNutriFitAI is in development. You can try the sample tools above while we prepare for launch.</p></div>
          <Link className="text-link" href="/support#contact">Ask about the launch <ArrowUpRight size={17} /></Link>
        </div>
      </section>
    </main>
  );
}
