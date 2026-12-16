"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Dumbbell, Apple, Droplets, ArrowRight } from "lucide-react";

export default function PhysicalProtocolSection() {
  const [activePlan, setActivePlan] = useState<"resilience" | "strength" | "gut">("resilience");

  const protocols = {
    resilience: {
      tag: "Daily Protocol • Plan A",
      name: "Daily Energy & Macro Balance",
      calories: "2,150 kcal",
      protein: "145g Protein",
      hydration: "3.2L Mineralized Water",
      exercise: "Core Ab Wheel + Tempo Jump Rope",
      focus: "Sustaining even daily energy with balanced whole foods, protein, and hydration.",
      sheetItems: [
        { time: "07:30", label: "Hydration & Mineral Salt", detail: "500ml room temp water + trace electrolytes" },
        { time: "08:15", label: "Whole-Food Breakfast", detail: "Avocado, soft poached egg on sprouted bread" },
        { time: "13:30", label: "Balanced Midday Lunch", detail: "Wild Alaskan salmon, quinoa & steamed greens" },
        { time: "17:00", label: "Core & Movement Studio", detail: "Ab roller rollouts (3x10) + 12m jump rope intervals" },
        { time: "20:30", label: "Evening Recovery Check-In", detail: "Chamomile & magnesium relaxation" },
      ],
    },
    strength: {
      tag: "Daily Protocol • Plan B",
      name: "Strength & Hypertrophy Routine",
      calories: "2,580 kcal",
      protein: "185g Protein",
      hydration: "3.8L Hydration Target",
      exercise: "Eccentric Load + Progressive Resistance",
      focus: "Maximizing muscular protein synthesis, strength recovery, and lean mass.",
      sheetItems: [
        { time: "07:30", label: "Whey / Plant Isolate & Berries", detail: "40g rapid bioavailable protein" },
        { time: "12:30", label: "High-Leucine Whole Food", detail: "Grass-fed flank steak, sweet potato & greens" },
        { time: "16:45", label: "Targeted Strength Studio", detail: "Romanian deadlifts (4x8) + Ab roller core stability" },
        { time: "18:15", label: "Post-Workout Recovery Meal", detail: "50g complex carbohydrates + 35g protein" },
        { time: "21:30", label: "Slow-Release Casein / Collagen", detail: "Overnight tissue repair & glycine" },
      ],
    },
    gut: {
      tag: "Daily Protocol • Plan C",
      name: "Low-FODMAP Microbiome Recovery",
      calories: "1,980 kcal",
      protein: "130g Protein",
      hydration: "3.0L Digestive Soothing Infusion",
      exercise: "Low-Intensity Steady Movement & Motility",
      focus: "Resting the small intestine from fermentable oligosaccharides and gas triggers.",
      sheetItems: [
        { time: "08:00", label: "Gentle Morning Warmth", detail: "Ginger & peppermint infusion + 2 pasture eggs" },
        { time: "12:45", label: "Monash-Certified Soothing Bowl", detail: "Sous-vide chicken breast, zucchini & jasmine rice" },
        { time: "16:00", label: "Green Granny Smith Apple (1/2)", detail: "Low-fructose pectin fiber for bifidobacteria" },
        { time: "17:30", label: "Parasympathetic Vagal Walk", detail: "25-minute brisk walk + light diaphragmatic breathing" },
        { time: "20:30", label: "Digestive Rest Window", detail: "12-hour overnight gut lining repair fast begins" },
      ],
    },
  };

  const current = protocols[activePlan];

  return (
    <section id="protocol" className="py-24 md:py-32 bg-white/45 backdrop-blur-[1px] border-b border-[#E6EAE2]/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Minimal Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526B4E]">
            Daily Ritual
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#192019] tracking-[-0.02em] leading-[1.15]">
            From Digital Planning to Your Kitchen Table.
          </h2>

          <p className="text-base text-[#4A564A] leading-relaxed font-normal">
            Good nutrition shouldn't live inside a spreadsheet. My NutriFit Ai organizes your daily goals, whole foods, hydration, and guided strength routines into a clear physical routine.
          </p>

          {/* Interactive Protocol Toggle Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              type="button"
              onClick={() => setActivePlan("resilience")}
              className={`text-xs px-4 py-2 rounded-full font-medium transition-all ${
                activePlan === "resilience"
                  ? "bg-forest-800 text-white shadow-sm"
                  : "bg-[#F7F5F0] text-[#4A564A] hover:bg-[#E8EFE6]"
              }`}
            >
              Metabolic Resilience
            </button>
            <button
              type="button"
              onClick={() => setActivePlan("strength")}
              className={`text-xs px-4 py-2 rounded-full font-medium transition-all ${
                activePlan === "strength"
                  ? "bg-forest-800 text-white shadow-sm"
                  : "bg-[#F7F5F0] text-[#4A564A] hover:bg-[#E8EFE6]"
              }`}
            >
              Strength &amp; Hypertrophy
            </button>
            <button
              type="button"
              onClick={() => setActivePlan("gut")}
              className={`text-xs px-4 py-2 rounded-full font-medium transition-all ${
                activePlan === "gut"
                  ? "bg-forest-800 text-white shadow-sm"
                  : "bg-[#F7F5F0] text-[#4A564A] hover:bg-[#E8EFE6]"
              }`}
            >
              Low-FODMAP Gut Calm
            </button>
          </div>
        </div>

        {/* 2-Column Split: Editorial Flat-Lay Photo with Overlaid Protocol + Descriptive Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: The Photo with Precision Positioned Daily Protocol Sheet */}
          <div className="lg:col-span-6 relative flex justify-center">
            
            {/* The Outer Frame / Card */}
            <div className="relative w-full max-w-[460px] rounded-3xl overflow-hidden border border-[#E6EAE2] shadow-xl bg-[#FBF9F5] group">
              
              {/* The Actual User Uploaded Photograph */}
              <div className="relative aspect-[2/3] w-full">
                <Image
                  src="/daily-protocol.jpg"
                  alt="My NutriFit Ai physical daily protocol clipboard, green apple, ab roller wheel, jump rope, and glass hydration vessel"
                  fill
                  sizes="(max-width: 768px) 100vw, 460px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                  priority
                />

                {/* Overlaid Typeset Prescription Sheet right over the white clipboard paper */}
                <div className="absolute top-[35.5%] left-[36%] w-[36%] h-[32%] overflow-hidden flex flex-col justify-between p-2.5 sm:p-3 pointer-events-none select-none text-[#192019]">
                  
                  {/* Sheet Header */}
                  <div className="border-b border-[#192019]/20 pb-1">
                    <div className="text-[7px] sm:text-[8px] font-semibold uppercase tracking-wider text-forest-800">
                      MY NUTRIFIT AI PROTOCOL
                    </div>
                    <div className="text-[10px] sm:text-[11px] font-semibold tracking-tight text-[#192019] truncate leading-tight">
                      {current.name}
                    </div>
                  </div>

                  {/* Micro Daily Action Items */}
                  <div className="space-y-1 my-auto">
                    {current.sheetItems.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="flex items-start gap-1 leading-none">
                        <span className="tabular-nums text-[6px] sm:text-[7px] text-[#526B4E] font-semibold flex-shrink-0">
                          {item.time}
                        </span>
                        <div className="truncate">
                          <span className="text-[6.5px] sm:text-[7.5px] font-medium text-[#192019] block truncate">
                            {item.label}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Sheet Footer Badge */}
                  <div className="pt-1 border-t border-[#192019]/20 flex items-center justify-between text-[6px] sm:text-[7px] tabular-nums text-[#526B4E]">
                    <span>{current.calories}</span>
                    <span className="font-bold text-forest-800">VERIFIED</span>
                  </div>

                </div>

                {/* Ambient Subtle Vignette on edges of photo */}
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-3xl pointer-events-none" />
              </div>

              {/* Photo Caption Pill Bar */}
              <div className="p-4 bg-[#F7F5F0] border-t border-[#E6EAE2] flex items-center justify-between text-xs">
                <span className="text-[#3E4A3E] font-medium flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
                  Tactile Physical Ritual
                </span>
                <span className="text-forest-800 text-[11px] font-semibold">
                  Kitchen &amp; Gym Aligned
                </span>
              </div>

            </div>

          </div>

          {/* Right Column: Editorial Breakdown of the 3 Physical Artifacts */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-forest-800 bg-[#E8EFE6] px-3 py-1 rounded-full">
                {current.tag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#192019] tracking-tight leading-tight">
                {current.name}
              </h3>
              <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed font-normal">
                {current.focus}
              </p>
            </div>

            {/* 3 Physical Touchpoints represented in the photo */}
            <div className="space-y-3.5 pt-2">
              
              {/* Item 1: The Green Apple (Microbiome & Whole Food) */}
              <div className="p-4 rounded-2xl bg-white/85 backdrop-blur-sm border border-[#E6EAE2] hover:border-[#C3D9C0] transition-colors flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E8EFE6] text-forest-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Apple className="w-5 h-5 text-forest-800" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-semibold text-[#192019]">
                    1. Low-FODMAP Whole Foods &amp; Prebiotic Fiber
                  </h4>
                  <p className="text-xs text-[#4A564A] leading-relaxed">
                    Rather than synthetic powders, My NutriFit Ai prioritizes polyphenols and bioavailable fiber matrices that feed your microbiome without causing intestinal distension.
                  </p>
                </div>
              </div>

              {/* Item 2: The Ab Wheel & Jump Rope (Movement Kinetics) */}
              <div className="p-4 rounded-2xl bg-white/85 backdrop-blur-sm border border-[#E6EAE2] hover:border-[#C3D9C0] transition-colors flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E8EFE6] text-forest-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Dumbbell className="w-5 h-5 text-forest-800" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-semibold text-[#192019]">
                    2. Targeted Movement &amp; Strength Conditioning
                  </h4>
                  <p className="text-xs text-[#4A564A] leading-relaxed">
                    Guided by structured form biomechanics. Brief, focused resistance sessions (core rollouts, squats, rows) build lean strength and elevate daily energy expenditure.
                  </p>
                </div>
              </div>

              {/* Item 3: The Hydration Vessel (Circadian Fluid Dynamics) */}
              <div className="p-4 rounded-2xl bg-white/85 backdrop-blur-sm border border-[#E6EAE2] hover:border-[#C3D9C0] transition-colors flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E8EFE6] text-forest-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Droplets className="w-5 h-5 text-forest-800" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-semibold text-[#192019]">
                    3. Cellular Electrolyte &amp; Fluid Cadence
                  </h4>
                  <p className="text-xs text-[#4A564A] leading-relaxed">
                    Fluid intake structured around metabolic excretion windows. Preserves glomerular filtration rates and maintains cellular sodium-potassium ATPase pump activity.
                  </p>
                </div>
              </div>

            </div>

            {/* Printable Protocol CTA */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#download"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 transition-colors shadow-sm"
              >
                <span>Get Today's Mobile Protocol</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <span className="text-xs text-[#707E70] font-medium">
                Available in iOS &amp; Android daily planner
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
