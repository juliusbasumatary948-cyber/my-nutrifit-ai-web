"use client";

import React, { useState } from "react";
import { Info } from "lucide-react";

interface MealScenario {
  id: string;
  title: string;
  category: string;
  calories: number;
  protein: number;
  fats: number;
  carbs: number;
  fiber: number;
  nutrientScore: "High" | "Low";
  micronutrientDensity: number;
  satietyRating: string;
  satietyScore: number;
  energyProfile: "Steady" | "Quick Crash";
  description: string;
  clinicalNote: string;
}

const scenarios: MealScenario[] = [
  {
    id: "nutrifit-sourdough",
    title: "Poached Eggs, Sourdough & Hass Avocado",
    category: "My NutriFit Ai Whole-Food Breakfast",
    calories: 665,
    protein: 35,
    fats: 38,
    carbs: 42,
    fiber: 12,
    nutrientScore: "High",
    micronutrientDensity: 94,
    satietyRating: "4+ Hours Sustained",
    satietyScore: 9.6,
    energyProfile: "Steady",
    description: "Sprouted long-fermentation heritage sourdough with mono-unsaturated fats and complete bioavailable amino acids.",
    clinicalNote: "Adequate protein (35g) paired with 12g of whole-food fiber slows digestion naturally, keeping energy steady until lunch.",
  },
  {
    id: "standard-cereal",
    title: "Processed Granola, Oat Milk & Honey Latte",
    category: "Conventional 'Healthy' Breakfast",
    calories: 640,
    protein: 9,
    fats: 14,
    carbs: 118,
    fiber: 3,
    nutrientScore: "Low",
    micronutrientDensity: 28,
    satietyRating: "1.5 Hours Until Hunger",
    satietyScore: 4.1,
    energyProfile: "Quick Crash",
    description: "Refined grains, added liquid sugars, and minimal protein that digest rapidly despite looking calorie-equivalent.",
    clinicalNote: "With only 9g of protein and 118g of rapidly absorbed carbohydrates, energy drops sharply by mid-morning and triggers early cravings.",
  },
  {
    id: "nutrifit-salmon",
    title: "Pan-Seared Salmon, Herbed Quinoa & Broccolini",
    category: "My NutriFit Ai Anti-Inflammatory Dinner",
    calories: 590,
    protein: 42,
    fats: 24,
    carbs: 48,
    fiber: 9,
    nutrientScore: "High",
    micronutrientDensity: 96,
    satietyRating: "5+ Hours Sustained",
    satietyScore: 9.8,
    energyProfile: "Steady",
    description: "Omega-3 rich wild salmon with antioxidant-rich steamed greens and clean complex carbohydrates.",
    clinicalNote: "High bioavailable protein (42g) supports overnight muscle repair while delivering essential EPA/DHA fatty acids and potassium.",
  },
];

export default function MetabolicSimulator() {
  const [selectedId, setSelectedId] = useState("nutrifit-sourdough");
  const current = scenarios.find((s) => s.id === selectedId)!;

  return (
    <section id="meal-comparison" className="py-24 md:py-32 bg-transparent border-b border-[#E6EAE2]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Minimal Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526B4E]">
            Nutrition Comparison
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#192019] tracking-[-0.02em] leading-[1.15]">
            Same Calories. Completely Different Nutrition.
          </h2>

          <p className="text-base text-[#4A564A] leading-relaxed font-normal">
            Two meals with identical calorie counts can deliver vastly different protein, fiber, and satiety. Compare plates to see how My NutriFit Ai prioritizes whole-food nutrient density.
          </p>
        </div>

        {/* Meal Selector Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {scenarios.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`p-5 rounded-2xl text-left border transition-all text-xs focus:outline-none focus:ring-2 focus:ring-forest-800 ${
                  isSelected
                    ? "bg-white border-forest-800 shadow-md ring-1 ring-forest-800"
                    : "bg-[#F7F5F0] border-[#E6EAE2] hover:bg-white text-[#4A564A]"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    isSelected ? "bg-[#E8EFE6] text-forest-800" : "bg-[#E6EAE2] text-[#4A564A]"
                  }`}>
                    {item.nutrientScore} Nutrient Density
                  </span>
                  <span className="tabular-nums text-xs font-semibold text-[#192019]">
                    {item.calories} kcal
                  </span>
                </div>
                <div className="text-base font-semibold text-[#192019] leading-snug tracking-tight">
                  {item.title}
                </div>
                <div className="text-[11px] text-[#707E70] mt-1">
                  {item.protein}g Protein • {item.fiber}g Fiber
                </div>
              </button>
            );
          })}
        </div>

        {/* Live Nutrition Comparison Display */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Macronutrient & Satiety Breakdown */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-medium tracking-wider text-[#707E70] block">Nutritional Quality Profile</span>
                  <div className="text-lg sm:text-xl font-semibold text-[#192019] tracking-tight">
                    Macro &amp; Satiety Balance ({current.calories} kcal)
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium text-[#707E70] block">Sustained Satiety</span>
                  <span className={`text-base font-semibold tabular-nums ${
                    current.energyProfile === "Quick Crash" ? "text-amber-700" : "text-forest-800"
                  }`}>
                    {current.satietyRating}
                  </span>
                </div>
              </div>

              {/* Clean Progress Composition Bars */}
              <div className="bg-[#FBF9F5] rounded-2xl p-5 border border-[#E6EAE2] space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-[#192019]">Protein Goal Fulfillment (Target: 35g+)</span>
                    <span className="font-semibold text-forest-800 tabular-nums">{current.protein}g</span>
                  </div>
                  <div className="h-2.5 w-full bg-[#E6EAE2] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        current.protein >= 30 ? "bg-forest-800" : "bg-amber-600"
                      }`}
                      style={{ width: `${Math.min(100, (current.protein / 45) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-[#192019]">Whole-Food Fiber Matrix (Target: 10g+)</span>
                    <span className="font-semibold text-forest-700 tabular-nums">{current.fiber}g</span>
                  </div>
                  <div className="h-2.5 w-full bg-[#E6EAE2] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        current.fiber >= 8 ? "bg-[#236836]" : "bg-amber-600"
                      }`}
                      style={{ width: `${Math.min(100, (current.fiber / 14) * 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-1.5">
                    <span className="text-[#192019]">USDA Micronutrient Completeness</span>
                    <span className="font-semibold text-[#526B4E] tabular-nums">{current.micronutrientDensity}%</span>
                  </div>
                  <div className="h-2.5 w-full bg-[#E6EAE2] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        current.micronutrientDensity >= 70 ? "bg-[#526B4E]" : "bg-amber-600"
                      }`}
                      style={{ width: `${current.micronutrientDensity}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Biomarker Summary Metrics */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-[#FBF9F5] p-3 rounded-xl border border-[#E6EAE2]">
                  <span className="text-[10px] uppercase text-[#707E70] block">Protein Density</span>
                  <span className="text-sm font-bold text-forest-800 tabular-nums">{current.protein}g</span>
                </div>
                <div className="bg-[#FBF9F5] p-3 rounded-xl border border-[#E6EAE2]">
                  <span className="text-[10px] uppercase text-[#707E70] block">Dietary Fiber</span>
                  <span className="text-sm font-bold text-forest-700 tabular-nums">{current.fiber}g</span>
                </div>
                <div className="bg-[#FBF9F5] p-3 rounded-xl border border-[#E6EAE2]">
                  <span className="text-[10px] uppercase text-[#707E70] block">Satiety Score</span>
                  <span className={`text-sm font-bold tabular-nums ${
                    current.satietyScore > 8 ? "text-forest-800" : "text-amber-700"
                  }`}>
                    {current.satietyScore} / 10
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Nutritional Assessment */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-[#FBF9F5] p-6 rounded-2xl border border-[#E6EAE2] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-forest-800 uppercase tracking-wider bg-[#E8EFE6] px-2.5 py-1 rounded-full">
                    Nutritional Analysis
                  </span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    current.energyProfile === "Steady" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                  }`}>
                    Energy: {current.energyProfile}
                  </span>
                </div>

                <h4 className="font-semibold text-base sm:text-lg text-[#192019]">
                  {current.title}
                </h4>

                <p className="text-xs text-[#4A564A] leading-relaxed">
                  {current.description}
                </p>

                <div className="p-3 bg-white rounded-xl border border-[#E6EAE2] space-y-1">
                  <span className="text-[10px] font-bold uppercase text-forest-800 tracking-wider flex items-center gap-1">
                    <Info className="w-3 h-3" /> Nutrition Note
                  </span>
                  <p className="text-xs text-[#4A564A] leading-relaxed">
                    {current.clinicalNote}
                  </p>
                </div>
              </div>

              <div className="text-xs text-[#707E70] flex items-center justify-between px-2">
                <span>Cross-checked against verified whole-food tables</span>
                <span className="font-semibold text-forest-800">USDA FoodData Aligned</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
