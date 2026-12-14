"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronRight,
  Home,
  Calendar,
  BarChart2,
  User,
  Plus,
  Pencil,
  Camera,
  ScanBarcode,
  ScanText,
  Check,
} from "lucide-react";

type ScanModeKey = "food" | "barcode" | "nutrition";

// Auto-swipe rotation order inside mobile preview: Scan Barcode -> Scan Food -> Scan Nutrition -> repeat
const scanRotationOrder: ScanModeKey[] = ["barcode", "food", "nutrition"];
// Trailing clone slide enables continuous forward-only infinite swiping without backward rewind
const scanTrackSlides: ScanModeKey[] = ["barcode", "food", "nutrition", "barcode"];

const scanModes: {
  key: ScanModeKey;
  title: string;
  shortLabel: string;
  detectedLabel: string;
  itemName: string;
  kcal: string;
  protein: string;
  carbs: string;
  fat: string;
  fiber: string;
  tags: string[];
}[] = [
  {
    key: "food",
    title: "Scan Food",
    shortLabel: "Food",
    detectedLabel: "Plate Identified",
    itemName: "Avocado, Eggs & Artisan Sourdough",
    kcal: "665 kcal",
    protein: "35g",
    carbs: "42g",
    fat: "38g",
    fiber: "12g",
    tags: ["Avocado", "Boiled Eggs", "Sourdough"],
  },
  {
    key: "barcode",
    title: "Scan Barcode",
    shortLabel: "Barcode",
    detectedLabel: "Barcode Matched",
    itemName: "Organic Greek Yogurt (170g)",
    kcal: "130 kcal",
    protein: "18g",
    carbs: "6g",
    fat: "3.5g",
    fiber: "0g",
    tags: ["UPC 049000028911", "170g Serving"],
  },
  {
    key: "nutrition",
    title: "Scan Nutrition",
    shortLabel: "Nutrition",
    detectedLabel: "Label Extracted",
    itemName: "Sprouted Oat & Seed Mix (40g)",
    kcal: "160 kcal",
    protein: "12g",
    carbs: "18g",
    fat: "4g",
    fiber: "5g",
    tags: ["Per 40g Serving", "Verified Panel"],
  },
];

type GoalKey =
  | "weight-loss"
  | "muscle-gain"
  | "weight-gain"
  | "healthy-eating"
  | "maintain-weight"
  | "gut-friendly";

type PlannerTabKey = "plan" | "for-you" | "previous";

interface PlannerMeal {
  slot: "Breakfast" | "Lunch" | "Dinner";
  kcal: string;
  dish: string;
  macros: string;
  image: string;
}

const plannerWeekDays = [
  { label: "MON", date: "7", title: "Monday's Meals" },
  { label: "TUE", date: "8", title: "Tuesday's Meals" },
  { label: "WED", date: "9", title: "Wednesday's Meals" },
  { label: "THU", date: "10", title: "Thursday's Meals" },
  { label: "FRI", date: "11", title: "Friday's Meals" },
  { label: "SAT", date: "12", title: "Saturday's Meals" },
  { label: "SUN", date: "13", title: "Sunday's Meals" },
];

const goalPlans: {
  key: GoalKey;
  label: string;
  kcalTarget: string;
  proteinTarget: string;
  carbsTarget: string;
  fatTarget: string;
  fiberTarget: string;
  meals: PlannerMeal[];
}[] = [
  {
    key: "weight-loss",
    label: "Weight Loss",
    kcalTarget: "2,705",
    proteinTarget: "146g",
    carbsTarget: "361g",
    fatTarget: "75g",
    fiberTarget: "38g",
    meals: [
      {
        slot: "Breakfast",
        kcal: "676 kcal",
        dish: "Steamed Idli with Vegetable Sambar",
        macros: "37g P · 90g C · 19g F",
        image: "/meal-breakfast.jpg",
      },
      {
        slot: "Lunch",
        kcal: "947 kcal",
        dish: "Chana Dal with Jeera Brown Rice & Bhindi",
        macros: "51g P · 126g C · 26g F",
        image: "/meal-lunch.jpg",
      },
      {
        slot: "Dinner",
        kcal: "811 kcal",
        dish: "Vegetable Dal Khichdi with Roasted Papad",
        macros: "43g P · 109g C · 22g F",
        image: "/meal-dinner.jpg",
      },
    ],
  },
  {
    key: "muscle-gain",
    label: "Muscle Gain",
    kcalTarget: "2,580",
    proteinTarget: "185g",
    carbsTarget: "284g",
    fatTarget: "75g",
    fiberTarget: "36g",
    meals: [
      {
        slot: "Breakfast",
        kcal: "740 kcal",
        dish: "High-Protein Paneer Chilla & Mint Chutney",
        macros: "44g P · 78g C · 24g F",
        image: "/meal-breakfast.jpg",
      },
      {
        slot: "Lunch",
        kcal: "980 kcal",
        dish: "Grilled Chicken Breast, Brown Rice & Stir-Fry Greens",
        macros: "62g P · 112g C · 26g F",
        image: "/meal-lunch.jpg",
      },
      {
        slot: "Dinner",
        kcal: "860 kcal",
        dish: "Wild Salmon Bowl with Roasted Sweet Potato",
        macros: "52g P · 94g C · 25g F",
        image: "/meal-dinner.jpg",
      },
    ],
  },
  {
    key: "weight-gain",
    label: "Weight Gain",
    kcalTarget: "2,780",
    proteinTarget: "152g",
    carbsTarget: "338g",
    fatTarget: "98g",
    fiberTarget: "40g",
    meals: [
      {
        slot: "Breakfast",
        kcal: "820 kcal",
        dish: "Oatmeal Berry Platter with Chia & Almond Butter",
        macros: "34g P · 108g C · 28g F",
        image: "/meal-breakfast.jpg",
      },
      {
        slot: "Lunch",
        kcal: "1,040 kcal",
        dish: "Rajma Masala with Jeera Rice & Avocado Salad",
        macros: "46g P · 138g C · 32g F",
        image: "/meal-lunch.jpg",
      },
      {
        slot: "Dinner",
        kcal: "920 kcal",
        dish: "Avocado, Soft Eggs & Whole-Grain Sourdough",
        macros: "42g P · 92g C · 38g F",
        image: "/meal-dinner.jpg",
      },
    ],
  },
  {
    key: "healthy-eating",
    label: "Healthy Eating",
    kcalTarget: "2,050",
    proteinTarget: "120g",
    carbsTarget: "240g",
    fatTarget: "66g",
    fiberTarget: "35g",
    meals: [
      {
        slot: "Breakfast",
        kcal: "580 kcal",
        dish: "Fresh Dragon Fruit, Blueberries & Citrus Bowl",
        macros: "24g P · 82g C · 14g F",
        image: "/meal-breakfast.jpg",
      },
      {
        slot: "Lunch",
        kcal: "780 kcal",
        dish: "Seasonal Melon, Green Grapes & Walnut Platter",
        macros: "36g P · 94g C · 24g F",
        image: "/meal-lunch.jpg",
      },
      {
        slot: "Dinner",
        kcal: "690 kcal",
        dish: "Poached Eggs, Sliced Avocado & Artisan Toast",
        macros: "38g P · 64g C · 28g F",
        image: "/meal-dinner.jpg",
      },
    ],
  },
  {
    key: "maintain-weight",
    label: "Maintain Weight",
    kcalTarget: "2,240",
    proteinTarget: "136g",
    carbsTarget: "262g",
    fatTarget: "68g",
    fiberTarget: "36g",
    meals: [
      {
        slot: "Breakfast",
        kcal: "640 kcal",
        dish: "Sprouted Moong Cheela & Tropical Fruit Side",
        macros: "35g P · 84g C · 18g F",
        image: "/meal-breakfast.jpg",
      },
      {
        slot: "Lunch",
        kcal: "860 kcal",
        dish: "Herb Chicken, Quinoa & Crisp Fruit Medley",
        macros: "48g P · 106g C · 22g F",
        image: "/meal-lunch.jpg",
      },
      {
        slot: "Dinner",
        kcal: "740 kcal",
        dish: "Soft-Boiled Eggs, Avocado & Cherry Tomato Plate",
        macros: "40g P · 72g C · 26g F",
        image: "/meal-dinner.jpg",
      },
    ],
  },
  {
    key: "gut-friendly",
    label: "Gut-Friendly Eating",
    kcalTarget: "2,000",
    proteinTarget: "118g",
    carbsTarget: "242g",
    fatTarget: "58g",
    fiberTarget: "32g",
    meals: [
      {
        slot: "Breakfast",
        kcal: "560 kcal",
        dish: "Steamed Rice Cakes with Gentle Ginger Broth",
        macros: "30g P · 82g C · 12g F",
        image: "/meal-breakfast.jpg",
      },
      {
        slot: "Lunch",
        kcal: "760 kcal",
        dish: "Soothing Sous-Vide Poultry, Grapes & Melon Bowl",
        macros: "44g P · 92g C · 18g F",
        image: "/meal-lunch.jpg",
      },
      {
        slot: "Dinner",
        kcal: "680 kcal",
        dish: "Slow-Fermented Sourdough, Eggs & Ripe Avocado",
        macros: "36g P · 68g C · 24g F",
        image: "/meal-dinner.jpg",
      },
    ],
  },
];

export default function BentoGrid() {
  // Card 1: Active nutrition goal, weekday, and Planner tab selector
  const [selectedGoal, setSelectedGoal] = useState<GoalKey>("weight-loss");
  const [plannerTab, setPlannerTab] = useState<PlannerTabKey>("for-you");
  const [selectedDay, setSelectedDay] = useState<string>("9");

  // Card 3: Continuous auto-swiping Food / Barcode / Nutrition Label scanner
  const [slideIndex, setSlideIndex] = useState<number>(0);
  const [animateSlide, setAnimateSlide] = useState<boolean>(true);
  const [manualResetTick, setManualResetTick] = useState<number>(0);
  const touchStartX = useRef<number | null>(null);
  const [scanLogged, setScanLogged] = useState<Record<ScanModeKey, boolean>>({
    food: false,
    barcode: false,
    nutrition: false,
  });

  const activeScanMode = scanRotationOrder[slideIndex % scanRotationOrder.length];

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimateSlide(true);
      setSlideIndex((prev) => (prev >= scanRotationOrder.length ? 1 : prev + 1));
    }, 2800);

    return () => clearInterval(timer);
  }, [manualResetTick]);

  useEffect(() => {
    if (slideIndex !== scanRotationOrder.length) return;
    const snap = setTimeout(() => {
      setAnimateSlide(false);
      setSlideIndex(0);
    }, 520);

    return () => clearTimeout(snap);
  }, [slideIndex]);

  const selectScanMode = (mode: ScanModeKey) => {
    setAnimateSlide(true);
    setSlideIndex(scanRotationOrder.indexOf(mode));
    setManualResetTick((t) => t + 1);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const diffX = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diffX) > 36) {
      const currentIdx = scanRotationOrder.indexOf(activeScanMode);
      const nextIdx =
        diffX > 0
          ? (currentIdx + 1) % scanRotationOrder.length
          : (currentIdx - 1 + scanRotationOrder.length) %
            scanRotationOrder.length;
      selectScanMode(scanRotationOrder[nextIdx]);
    }
    touchStartX.current = null;
  };

  const currentGoal = goalPlans.find((g) => g.key === selectedGoal)!;
  const activeDayObj = plannerWeekDays.find((d) => d.date === selectedDay)!;

  const plannerHeading =
    plannerTab === "plan"
      ? `${activeDayObj.title.replace("'s Meals", "'s Plan")}`
      : plannerTab === "previous"
      ? "Previous Logged Meals"
      : activeDayObj.title;

  return (
    <section id="features" className="py-24 md:py-32 bg-[#F7F5F0]/45 backdrop-blur-[1px] border-b border-[#E6EAE2]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Minimal Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3 mb-16">
          <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#526B4E]">
            Core Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#192019] tracking-[-0.02em] leading-[1.15]">
            Designed for Real Bodies.
          </h2>
          <p className="text-base text-[#4A564A] leading-relaxed font-normal">
            My NutriFit Ai translates daily nutrition needs, caloric goals, and skeletal muscle physiology into meals and workouts you actually enjoy.
          </p>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">

          {/* CARD 1: Your Nutrition & Daily Planner (Span 12 cols) */}
          <div className="md:col-span-12 bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#E6EAE2] shadow-sm hover:border-[#C3D9C0] transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#192019] tracking-tight leading-tight mb-3">
                  Your Nutrition. Your Goals. Your Plan.
                </h3>
                <p className="text-sm sm:text-base text-[#4A564A] leading-relaxed mb-5">
                  Get personalized daily meal plans designed around your calorie requirements, nutritional needs, fitness goals, activity levels and food preferences.
                </p>

                {/* 6 Interactive Goal Selectors */}
                <p className="text-xs sm:text-sm font-semibold text-[#192019] leading-relaxed">
                  {goalPlans.map((goal, idx) => (
                    <React.Fragment key={goal.key}>
                      <button
                        type="button"
                        onClick={() => setSelectedGoal(goal.key)}
                        className={`text-left transition-colors focus:outline-none ${
                          selectedGoal === goal.key
                            ? "text-forest-800 underline decoration-forest-700 underline-offset-4 font-bold"
                            : "text-[#192019] hover:text-forest-700 font-semibold"
                        }`}
                      >
                        {goal.label}
                      </button>
                      {idx < goalPlans.length - 1 && (
                        <span className="text-[#8EA98A] mx-1.5 font-normal">&middot;</span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              </div>

              {/* Right Side Box: Realistic Mobile Phone Frame with Planner UI */}
              <div className="lg:col-span-7 flex justify-center lg:justify-end">
                <div className="relative mx-auto lg:ml-auto lg:mr-0 w-full max-w-[272px] sm:max-w-[292px] select-none">
                  {/* Soft botanical blur behind phone */}
                  <div className="absolute -inset-3 bg-gradient-to-tr from-sage/30 via-forest-800/10 to-transparent rounded-[40px] blur-2xl -z-10 pointer-events-none" />

                  {/* Outer Dark Phone Bezel */}
                  <div className="relative rounded-[36px] p-2 bg-[#1E221E] shadow-2xl border border-[#C8D1C4]/70">
                    {/* Inner Screen Surface */}
                    <div className="relative rounded-[28px] bg-[#F5F4EF] overflow-hidden text-[#192019] flex flex-col">
                      {/* Slim Status Bar */}
                      <div className="pt-2 pb-1 px-4 flex items-center justify-between text-[9px] font-medium text-[#192019]">
                        <span className="tabular-nums">9:41</span>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#192019]" />
                        <div className="flex items-center gap-1 text-[8.5px] text-[#4A564A]">
                          <span>5G</span>
                          <span className="tabular-nums font-semibold">64%</span>
                        </div>
                      </div>

                      {/* Screen Body */}
                      <div className="px-3 pb-16 space-y-2.5">
                        {/* Planner Header */}
                        <div className="px-0.5 pt-0.5 text-[17px] font-bold tracking-tight text-[#192019] leading-none">
                          Planner
                        </div>

                        {/* Segmented Tab Control */}
                        <div className="grid grid-cols-3 bg-[#EAE9E2] p-0.5 rounded-full border border-[#DFDFD6]">
                          {(
                            [
                              { key: "plan", label: "Plan" },
                              { key: "for-you", label: "For you" },
                              { key: "previous", label: "Previous" },
                            ] as { key: PlannerTabKey; label: string }[]
                          ).map((tab) => {
                            const active = plannerTab === tab.key;
                            return (
                              <button
                                key={tab.key}
                                type="button"
                                onClick={() => setPlannerTab(tab.key)}
                                className={`py-1 rounded-full text-[10px] transition-all focus:outline-none ${
                                  active
                                    ? "bg-[#FBF9F5] text-[#192019] font-semibold border border-[#C3D9C0] shadow-sm"
                                    : "text-[#5C665C] hover:text-[#192019] font-medium"
                                }`}
                              >
                                {tab.label}
                              </button>
                            );
                          })}
                        </div>

                        {/* 7-Day Calendar Strip */}
                        <div className="grid grid-cols-7 gap-1">
                          {plannerWeekDays.map((day) => {
                            const isActive = selectedDay === day.date;
                            return (
                              <button
                                key={day.date}
                                type="button"
                                onClick={() => setSelectedDay(day.date)}
                                className={`rounded-xl py-1.5 flex flex-col items-center justify-center border transition-all ${
                                  isActive
                                    ? "bg-[#1B5E32] border-[#1B5E32] text-white shadow-sm"
                                    : "bg-white border-[#E7E6DF] text-[#192019] hover:border-[#C3D9C0]"
                                }`}
                              >
                                <span
                                  className={`text-[6.5px] font-semibold uppercase tracking-wide ${
                                    isActive ? "text-white/85" : "text-[#7A817A]"
                                  }`}
                                >
                                  {day.label}
                                </span>
                                <span className="text-[10px] font-bold tabular-nums leading-tight mt-0.5">
                                  {day.date}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Daily Calorie & Macro Target Card */}
                        <div className="bg-white rounded-2xl p-2.5 border border-[#ECEAE3] shadow-[0_2px_8px_rgba(0,0,0,0.03)] space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-baseline gap-1 tabular-nums">
                              <span className="text-[17px] font-bold tracking-tight text-[#192019]">
                                {currentGoal.kcalTarget}
                              </span>
                              <span className="text-[10px] font-semibold text-[#1B5E32]">
                                kcal
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 text-[9px] font-medium text-[#6E766E]">
                              <span>Edit Target</span>
                              <Pencil className="w-2.5 h-2.5" />
                            </span>
                          </div>

                          <div className="grid grid-cols-4 gap-1">
                            {/* Protein */}
                            <div className="bg-[#F4F7FC] border border-[#E3EAF6] rounded-xl px-1.5 py-1.5 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#4B7BEC]" />
                                <span className="text-[7.5px] font-medium text-[#3B4454]">Protein</span>
                              </div>
                              <div className="text-[10px] font-bold text-[#192019] tabular-nums mt-0.5">
                                {currentGoal.proteinTarget}
                              </div>
                            </div>

                            {/* Carbs */}
                            <div className="bg-[#FCF7F0] border border-[#F5E8D6] rounded-xl px-1.5 py-1.5 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D9822B]" />
                                <span className="text-[7.5px] font-medium text-[#4D3F30]">Carbs</span>
                              </div>
                              <div className="text-[10px] font-bold text-[#192019] tabular-nums mt-0.5">
                                {currentGoal.carbsTarget}
                              </div>
                            </div>

                            {/* Fat */}
                            <div className="bg-[#FCF4F4] border border-[#F5DFDF] rounded-xl px-1.5 py-1.5 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D94E4E]" />
                                <span className="text-[7.5px] font-medium text-[#523737]">Fat</span>
                              </div>
                              <div className="text-[10px] font-bold text-[#192019] tabular-nums mt-0.5">
                                {currentGoal.fatTarget}
                              </div>
                            </div>

                            {/* Fiber */}
                            <div className="bg-[#F2F7F2] border border-[#E2ECE2] rounded-xl px-1.5 py-1.5 text-center">
                              <div className="flex items-center justify-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#236836]" />
                                <span className="text-[7.5px] font-medium text-[#2E4231]">Fiber</span>
                              </div>
                              <div className="text-[10px] font-bold text-[#192019] tabular-nums mt-0.5">
                                {currentGoal.fiberTarget}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Section Subheading */}
                        <div className="text-[12.5px] font-bold text-[#192019] tracking-tight pt-0.5">
                          {plannerHeading}
                        </div>

                        {/* 3 Meal Cards: Breakfast, Lunch, Dinner (No Snacks) */}
                        <div className="space-y-1.5">
                          {currentGoal.meals.map((meal) => (
                            <div
                              key={meal.slot}
                              className="bg-white rounded-xl p-2 border border-[#ECEAE3] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex items-center gap-2.5 hover:border-[#C3D9C0] transition-colors"
                            >
                              {/* Real Meal Photo Thumbnail replacing icon */}
                              <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#E6EAE2] shrink-0 bg-[#FBF9F5]">
                                <Image
                                  src={meal.image}
                                  alt={`${meal.slot}: ${meal.dish}`}
                                  fill
                                  sizes="40px"
                                  className="object-cover object-center"
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="text-[10.5px] font-bold text-[#192019] leading-tight">
                                  {meal.slot}
                                  <span className="text-[#8E958E] mx-1 font-normal">&middot;</span>
                                  <span className="font-semibold text-[#1B5E32] tabular-nums">
                                    {meal.kcal}
                                  </span>
                                </div>
                                <div className="text-[9.5px] text-[#3E4A3E] font-medium leading-snug line-clamp-2 mt-0.5">
                                  {meal.dish}
                                </div>
                                <div className="text-[8.5px] text-[#7A817A] tabular-nums mt-0.5">
                                  {meal.macros}
                                </div>
                              </div>

                              <ChevronRight className="w-3.5 h-3.5 text-[#9AA29A] shrink-0" />
                            </div>
                          ))}
                        </div>

                        {/* Footer Alignment Caption */}
                        <p className="text-center italic text-[9px] text-[#7A817A] pt-1">
                          Balanced meal ideas aligned with your daily targets
                        </p>
                      </div>

                      {/* Floating Green Quick-Add Button */}
                      <div
                        aria-hidden="true"
                        className="absolute bottom-14 right-3 w-9 h-9 rounded-full bg-[#1B5E32] text-white shadow-lg flex items-center justify-center z-20"
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                      </div>

                      {/* Floating Pill Bottom Navigation Bar */}
                      <div className="absolute inset-x-2 bottom-2 z-10">
                        <div className="bg-white/95 backdrop-blur-md rounded-full px-1 py-1 border border-[#E6E5DE] shadow-[0_4px_14px_rgba(0,0,0,0.08)] grid grid-cols-5 items-center text-center">
                          <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                            <Home className="w-3.5 h-3.5" />
                            <span className="text-[7px] font-medium mt-0.5">Home</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-1 rounded-full bg-[#E8F3EB] text-[#1B5E32]">
                            <Calendar className="w-3.5 h-3.5" />
                            <span className="text-[7px] font-semibold mt-0.5">Planner</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="14" cy="4" r="1.75" />
                              <path d="M10 21l2-5 3 2v4" />
                              <path d="M6 15l3-3 3 1 3-3 3 1" />
                              <path d="M9 12l2-3 4 1" />
                            </svg>
                            <span className="text-[7px] font-medium mt-0.5">Activity</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                            <BarChart2 className="w-3.5 h-3.5" />
                            <span className="text-[7px] font-medium mt-0.5">Progress</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                            <User className="w-3.5 h-3.5" />
                            <span className="text-[7px] font-medium mt-0.5">Profile</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2: AI Fitness & Workout Guidance */}
          <div className="md:col-span-12 bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#E6EAE2] shadow-sm hover:border-[#C3D9C0] transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h3 className="text-2xl sm:text-3xl font-semibold text-[#192019] tracking-tight leading-tight">
                  AI Fitness &amp; Workout Guidance
                </h3>
                <p className="text-sm sm:text-base text-[#4A564A] leading-relaxed max-w-xl">
                  Explore guided workouts and exercise demonstrations for every major muscle group. Learn proper exercise techniques, understand targeted muscles, and build structured workouts around your fitness goals.
                </p>
              </div>

              {/* Workout Guidance Photograph */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[320px] aspect-[4/5] rounded-2xl overflow-hidden border border-[#E6EAE2] shadow-sm bg-[#192019]">
                  <Image
                    src="/workout-guidance.jpg"
                    alt="Athlete performing incline dumbbell chest press workout"
                    fill
                    sizes="(max-width: 768px) 100vw, 320px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3: Scan Food, Scan Barcode & Scan Nutrition */}
          <div className="md:col-span-12 bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#E6EAE2] shadow-sm hover:border-[#C3D9C0] transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Column: 3 Interactive Scan Modes */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#192019] tracking-tight leading-tight">
                    Scan Food, Barcodes &amp; Nutrition Labels.
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A564A] leading-relaxed">
                    Log meals in seconds without manual typing. Choose how you capture your food and My NutriFit Ai logs the exact calories and macros.
                  </p>
                </div>

                {/* Minimalist Large Mode Selectors: Scan Food, Scan Barcode, Scan Nutrition */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {scanModes.map((mode) => {
                    const isSelected = activeScanMode === mode.key;
                    const Icon =
                      mode.key === "food"
                        ? Camera
                        : mode.key === "barcode"
                        ? ScanBarcode
                        : ScanText;

                    return (
                      <button
                        key={mode.key}
                        type="button"
                        onClick={() => selectScanMode(mode.key)}
                        className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-base sm:text-[17px] font-semibold tracking-tight border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 ${
                          isSelected
                            ? "bg-forest-800 text-white border-forest-800 shadow-sm"
                            : "bg-[#FBF9F5] text-[#192019] border-[#E6EAE2] hover:border-[#C3D9C0] hover:bg-[#E8EFE6]/60"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{mode.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Full-Size Auto-Swiping Mobile Smart Scanner */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="relative mx-auto lg:ml-auto lg:mr-0 w-full max-w-[272px] sm:max-w-[292px] select-none">
                  {/* Soft botanical aura */}
                  <div className="absolute -inset-3 bg-gradient-to-tr from-sage/30 via-forest-800/10 to-transparent rounded-[40px] blur-2xl -z-10 pointer-events-none" />

                  {/* Phone Bezel (Matches Hero & Card 1 Mobile Dimensions) */}
                  <div className="relative rounded-[36px] p-2 bg-[#1E221E] shadow-2xl border border-[#C8D1C4]/70">
                    <div
                      onTouchStart={handleTouchStart}
                      onTouchEnd={handleTouchEnd}
                      className="relative rounded-[28px] bg-[#F5F4EF] overflow-hidden text-[#192019] flex flex-col min-h-[545px] sm:min-h-[572px]"
                    >
                      {/* Slim Status Bar */}
                      <div className="pt-2 pb-1 px-4 flex items-center justify-between text-[9px] font-medium text-[#192019]">
                        <span className="tabular-nums">9:41</span>
                        <div className="w-2.5 h-2.5 rounded-full bg-[#192019]" />
                        <div className="flex items-center gap-1 text-[8.5px] text-[#4A564A]">
                          <span>5G</span>
                          <span className="tabular-nums font-semibold">64%</span>
                        </div>
                      </div>

                      {/* Top Scanner Header & Mode Pills (ordered by auto-swipe rotation) */}
                      <div className="px-3 pt-0.5 space-y-2">
                        <div className="flex items-center justify-between px-0.5">
                          <span className="text-[17px] font-bold tracking-tight text-[#192019]">
                            {scanModes.find((m) => m.key === activeScanMode)?.title}
                          </span>
                          {/* Swipe Indicator Dots */}
                          <div className="flex items-center gap-1" aria-label="Scanner slide indicator">
                            {scanRotationOrder.map((modeKey) => {
                              const active = activeScanMode === modeKey;
                              return (
                                <button
                                  key={modeKey}
                                  type="button"
                                  aria-label={`Show ${modeKey} scanner`}
                                  onClick={() => selectScanMode(modeKey)}
                                  className={`h-1.5 rounded-full transition-all duration-300 ${
                                    active ? "w-4 bg-[#1B5E32]" : "w-1.5 bg-[#C8D1C4]"
                                  }`}
                                />
                              );
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-3 bg-[#EAE9E2] p-0.5 rounded-full border border-[#DFDFD6]">
                          {scanRotationOrder.map((modeKey) => {
                            const mode = scanModes.find((m) => m.key === modeKey)!;
                            const active = activeScanMode === modeKey;
                            return (
                              <button
                                key={modeKey}
                                type="button"
                                onClick={() => selectScanMode(modeKey)}
                                className={`py-1 rounded-full text-[10.5px] transition-all focus:outline-none ${
                                  active
                                    ? "bg-[#FBF9F5] text-[#192019] font-semibold border border-[#C3D9C0] shadow-sm"
                                    : "text-[#5C665C] hover:text-[#192019] font-medium"
                                }`}
                              >
                                {mode.shortLabel}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Horizontal Auto-Swiping Carousel Viewport */}
                      <div className="flex-1 overflow-hidden pt-2.5 pb-16">
                        <div
                          className={`flex h-full ${
                            animateSlide
                              ? "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                              : ""
                          }`}
                          style={{
                            transform: `translateX(-${slideIndex * 100}%)`,
                          }}
                        >
                          {scanTrackSlides.map((slideKey, slideIdx) => {
                            const slide = scanModes.find((m) => m.key === slideKey)!;
                            return (
                              <div key={`${slideKey}-${slideIdx}`} className="w-full shrink-0 px-3 space-y-2.5">
                                {/* Generous Camera Viewfinder */}
                                <div className="relative rounded-2xl overflow-hidden border border-[#DCE2D8] bg-white h-[218px] flex items-center justify-center">
                                  {slideKey === "barcode" && (
                                    <div className="w-full h-full bg-[#FBF9F5] flex flex-col items-center justify-center p-4 gap-3">
                                      <span className="text-[8.5px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E8EFE6] text-[#1B5E32]">
                                        {slide.detectedLabel}
                                      </span>
                                      <div className="w-44 bg-white rounded-xl border border-[#E6EAE2] p-3.5 shadow-sm flex flex-col items-center">
                                        {/* Crisp Vector UPC Barcode */}
                                        <div className="flex items-stretch justify-center gap-[2px] h-16 w-full px-2">
                                          {[3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2].map(
                                            (w, i) => (
                                              <div
                                                key={i}
                                                className={i % 2 === 0 ? "bg-[#192019]" : "bg-transparent"}
                                                style={{ width: `${w * 1.65}px` }}
                                              />
                                            )
                                          )}
                                        </div>
                                        <div className="mt-2 text-[9.5px] font-mono tracking-[0.2em] text-[#4A564A]">
                                          0 49000 02891 1
                                        </div>
                                      </div>
                                      <span className="text-[9px] font-medium text-[#526B4E]">
                                        Verified Pantry Database Entry
                                      </span>
                                    </div>
                                  )}

                                  {slideKey === "food" && (
                                    <>
                                      <Image
                                        src="/meal-dinner.jpg"
                                        alt="Scanned meal plate with avocado, eggs, sourdough, and tomatoes"
                                        fill
                                        sizes="268px"
                                        className="object-cover object-center"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />
                                      <span className="absolute top-2.5 left-2.5 text-[8.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/95 text-[#1B5E32] shadow-sm z-10">
                                        {slide.detectedLabel}
                                      </span>
                                      <div className="absolute bottom-2.5 inset-x-2.5 flex flex-wrap gap-1 z-10">
                                        {slide.tags.map((tag) => (
                                          <span
                                            key={tag}
                                            className="px-2 py-0.5 rounded-full bg-white/95 backdrop-blur-sm text-[8px] font-semibold text-[#192019] shadow-sm"
                                          >
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    </>
                                  )}

                                  {slideKey === "nutrition" && (
                                    <div className="w-full h-full bg-[#FBF9F5] p-3.5 flex flex-col items-center justify-center gap-2">
                                      <span className="text-[8.5px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#E8EFE6] text-[#1B5E32]">
                                        {slide.detectedLabel}
                                      </span>
                                      <div className="w-full max-w-[215px] bg-white rounded-xl border border-[#192019]/75 p-3 shadow-sm text-[#192019] space-y-1.5">
                                        <div className="text-[11.5px] font-extrabold tracking-tight border-b-2 border-[#192019] pb-0.5">
                                          Nutrition Facts
                                        </div>
                                        <div className="flex justify-between text-[8.5px] border-b border-[#E6EAE2] pb-0.5">
                                          <span>Serving Size</span>
                                          <span className="font-semibold">40g (1/2 cup)</span>
                                        </div>
                                        <div className="flex justify-between items-baseline border-b-2 border-[#192019] py-0.5">
                                          <span className="text-[10px] font-bold">Calories</span>
                                          <span className="text-[14px] font-extrabold tabular-nums">160</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-x-2.5 gap-y-0.5 text-[8.5px] pt-0.5 tabular-nums">
                                          <div className="flex justify-between">
                                            <span>Protein</span>
                                            <span className="font-bold text-[#1B5E32]">12g</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span>Carbs</span>
                                            <span className="font-bold">18g</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span>Total Fat</span>
                                            <span className="font-bold">4g</span>
                                          </div>
                                          <div className="flex justify-between">
                                            <span>Fiber</span>
                                            <span className="font-bold text-[#1B5E32]">5g</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  )}

                                  {/* Calm Forest-Green Scanner Corner Brackets */}
                                  <div className="pointer-events-none absolute inset-2.5 z-10">
                                    <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#236836] rounded-tl-md" />
                                    <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#236836] rounded-tr-md" />
                                    <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#236836] rounded-bl-md" />
                                    <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#236836] rounded-br-md" />
                                  </div>
                                </div>

                                {/* Extracted Nutrition Result Card */}
                                <div className="bg-white rounded-2xl p-2.5 border border-[#ECEAE3] shadow-[0_2px_8px_rgba(0,0,0,0.03)] space-y-2">
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <div className="text-[11px] font-bold text-[#192019] leading-snug">
                                        {slide.itemName}
                                      </div>
                                      <div className="text-[8.5px] text-[#5C665C] mt-0.5">
                                        Instant macro extraction ready to save
                                      </div>
                                    </div>
                                    <span className="text-[10.5px] font-bold text-[#1B5E32] tabular-nums shrink-0">
                                      {slide.kcal}
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-4 gap-1 text-center">
                                    <div className="bg-[#F4F7FC] border border-[#E3EAF6] rounded-lg py-1.5">
                                      <div className="text-[7px] text-[#3B4454]">Protein</div>
                                      <div className="text-[9.5px] font-bold tabular-nums">{slide.protein}</div>
                                    </div>
                                    <div className="bg-[#FCF7F0] border border-[#F5E8D6] rounded-lg py-1.5">
                                      <div className="text-[7px] text-[#4D3F30]">Carbs</div>
                                      <div className="text-[9.5px] font-bold tabular-nums">{slide.carbs}</div>
                                    </div>
                                    <div className="bg-[#FCF4F4] border border-[#F5DFDF] rounded-lg py-1.5">
                                      <div className="text-[7px] text-[#523737]">Fat</div>
                                      <div className="text-[9.5px] font-bold tabular-nums">{slide.fat}</div>
                                    </div>
                                    <div className="bg-[#F2F7F2] border border-[#E2ECE2] rounded-lg py-1.5">
                                      <div className="text-[7px] text-[#2E4231]">Fiber</div>
                                      <div className="text-[9.5px] font-bold tabular-nums">{slide.fiber}</div>
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() =>
                                      setScanLogged((prev) => ({
                                        ...prev,
                                        [slideKey]: !prev[slideKey],
                                      }))
                                    }
                                    className={`w-full py-2 rounded-xl text-[10px] font-semibold transition-all flex items-center justify-center gap-1.5 ${
                                      scanLogged[slideKey]
                                        ? "bg-[#E8F3EB] text-[#1B5E32] border border-[#C3DFCA]"
                                        : "bg-[#1B5E32] text-white hover:bg-[#164D29]"
                                    }`}
                                  >
                                    {scanLogged[slideKey] ? (
                                      <>
                                        <Check className="w-3 h-3" />
                                        <span>Added to Food Diary</span>
                                      </>
                                    ) : (
                                      <>
                                        <Plus className="w-3 h-3" />
                                        <span>Add to Food Diary</span>
                                      </>
                                    )}
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Floating Pill Bottom Navigation Bar (Matching Hero & Planner Mobiles) */}
                      <div className="absolute inset-x-2 bottom-2 z-10">
                        <div className="bg-white/95 backdrop-blur-md rounded-full px-1 py-1 border border-[#E6E5DE] shadow-[0_4px_14px_rgba(0,0,0,0.08)] grid grid-cols-5 items-center text-center">
                          <div className="flex flex-col items-center justify-center py-1 rounded-full bg-[#E8F3EB] text-[#1B5E32]">
                            <Home className="w-3.5 h-3.5" />
                            <span className="text-[7px] font-semibold mt-0.5">Home</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                            <Calendar className="w-3.5 h-3.5" />
                            <span className="text-[7px] font-medium mt-0.5">Planner</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="14" cy="4" r="1.75" />
                              <path d="M10 21l2-5 3 2v4" />
                              <path d="M6 15l3-3 3 1 3-3 3 1" />
                              <path d="M9 12l2-3 4 1" />
                            </svg>
                            <span className="text-[7px] font-medium mt-0.5">Activity</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                            <BarChart2 className="w-3.5 h-3.5" />
                            <span className="text-[7px] font-medium mt-0.5">Progress</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                            <User className="w-3.5 h-3.5" />
                            <span className="text-[7px] font-medium mt-0.5">Profile</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
