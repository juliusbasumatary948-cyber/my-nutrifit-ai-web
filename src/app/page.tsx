import type { Metadata } from "next";
import React from "react";
import InteractiveCanvas from "../components/InteractiveCanvas";
import Header from "../components/Header";
import Hero from "../components/Hero";
import BentoGrid from "../components/BentoGrid";
import AppDownloadBanner from "../components/AppDownloadBanner";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "MyNutriFitAI | Meal Planner & Calorie Tracker",
  description:
    "Plan meals, track calories and macros, and log workouts in one app. MyNutriFitAI helps you build a routine around your goals.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "MyNutriFitAI | Meal Planner & Calorie Tracker",
    description:
      "Plan meals, track calories and macros, and log workouts in one app. MyNutriFitAI helps you build a routine around your goals.",
    url: "https://mynutrifitai.com",
    siteName: "My NutriFit Ai",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/app-icon.jpg",
        width: 512,
        height: 512,
        alt: "My NutriFit Ai",
      },
    ],
  },
};

export default function Home() {
  return (
    <main className="relative min-h-screen flex flex-col bg-[#FBF9F5] selection:bg-sage selection:text-forest-900">
      {/* Interactive Mouse-Reactive Minimalist Botanical Canvas */}
      <InteractiveCanvas />

      <div className="relative z-10 flex flex-col flex-1">
        {/* 1. Sticky Navigation Header */}
        <Header />

        {/* 2. Hero Section with Compact Interactive Phone Mockup */}
        <Hero />

        {/* 3. Minimal Bento Feature Grid */}
        <BentoGrid />

        {/* 4. Final App Download Call to Action Banner */}
        <AppDownloadBanner />

        {/* 5. Editorial Footer with Medical Disclaimer & Legal Navigation */}
        <Footer />
      </div>
    </main>
  );
}
