"use client";

import React from "react";
import PhoneMockup from "./PhoneMockup";
import NutriBot from "./NutriBot";

export default function Hero() {
  return (
    <section className="relative pt-6 pb-16 md:pt-10 md:pb-20 overflow-hidden bg-transparent border-b border-[#E6EAE2]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Minimalist Editorial Copy */}
          <div className="lg:col-span-7 space-y-5 md:space-y-6 text-left">
            
            {/* Animated Sage Companion + Eyebrow */}
            <div className="flex flex-col items-start gap-3">
              <div className="-ml-3 sm:-ml-4">
                <NutriBot />
              </div>
              <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526B4E]">
                Nutrition &amp; Training Companion
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold text-[#192019] tracking-[-0.03em] leading-[1.08]">
              Meet your personal{" "}
              <span className="text-forest-700 block sm:inline">
                nutritionist &amp; exercise coach.
              </span>
            </h1>

            {/* Subhead */}
            <p className="text-base sm:text-lg text-[#3E4A3E] leading-relaxed max-w-xl font-normal">
              Personalized meal planning, daily macro tracking, and guided workouts built around your routine.
            </p>

          </div>

          {/* Right Column: Compact App Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>

        </div>
      </div>
    </section>
  );
}
