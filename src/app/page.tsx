import React from "react";
import InteractiveCanvas from "../components/InteractiveCanvas";
import Header from "../components/Header";
import Hero from "../components/Hero";
import BentoGrid from "../components/BentoGrid";
import ShopSection from "../components/ShopSection";
import AppDownloadBanner from "../components/AppDownloadBanner";
import Footer from "../components/Footer";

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

        {/* 4. Curated Essentials Shop Showcase */}
        <ShopSection />

        {/* 5. Final App Download Call to Action Banner */}
        <AppDownloadBanner />

        {/* 6. Editorial Footer with Medical Disclaimer & Legal Navigation */}
        <Footer />
      </div>
    </main>
  );
}
