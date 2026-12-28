"use client";

import React from "react";
import { Home, Calendar, BarChart2, User, Check } from "lucide-react";
import type { SculpturalGoalKey } from "./SculpturalFigure";

interface HeroSidePhoneProps {
  selectedGoalKey: SculpturalGoalKey | null;
  open: boolean;
  className?: string;
}

interface GoalPlanData {
  label: string;
  kcal: string;
  protein: string;
  carbs: string;
  fat: string;
  breakfast: string;
  breakfastKcal: string;
  lunch: string;
  lunchKcal: string;
  dinner: string;
  dinnerKcal: string;
}

const GOAL_PLANS: Record<"default" | SculpturalGoalKey, GoalPlanData> = {
  default: {
    label: "For you",
    kcal: "2,150",
    protein: "135g",
    carbs: "230g",
    fat: "72g",
    breakfast: "Idli & Sambar",
    breakfastKcal: "520",
    lunch: "Dal & Brown Rice",
    lunchKcal: "810",
    dinner: "Veg Dal Khichdi",
    dinnerKcal: "690",
  },
  "fat-loss": {
    label: "Fat Loss",
    kcal: "1,780",
    protein: "148g",
    carbs: "155g",
    fat: "58g",
    breakfast: "Egg White Oats",
    breakfastKcal: "430",
    lunch: "Herb Chicken Bowl",
    lunchKcal: "690",
    dinner: "Paneer Veg Soup",
    dinnerKcal: "560",
  },
  "muscle-gain": {
    label: "Build Muscle",
    kcal: "2,640",
    protein: "168g",
    carbs: "312g",
    fat: "76g",
    breakfast: "Idli & Sprouts",
    breakfastKcal: "680",
    lunch: "Chana Dal & Rice",
    lunchKcal: "1,020",
    dinner: "Tofu Khichdi Bowl",
    dinnerKcal: "840",
  },
  "balanced-eating": {
    label: "Eat Healthier",
    kcal: "2,120",
    protein: "128g",
    carbs: "228g",
    fat: "74g",
    breakfast: "Greek Yogurt Bowl",
    breakfastKcal: "510",
    lunch: "Dal & Greens",
    lunchKcal: "790",
    dinner: "Light Veg Khichdi",
    dinnerKcal: "680",
  },
  consistency: {
    label: "Consistent",
    kcal: "2,050",
    protein: "132g",
    carbs: "216g",
    fat: "68g",
    breakfast: "Quick Idli Plate",
    breakfastKcal: "490",
    lunch: "Meal-Prep Dal",
    lunchKcal: "780",
    dinner: "One-Pot Khichdi",
    dinnerKcal: "660",
  },
};

export default function HeroSidePhone({
  selectedGoalKey,
  open,
  className = "",
}: HeroSidePhoneProps) {
  const plan = selectedGoalKey ? GOAL_PLANS[selectedGoalKey] : GOAL_PLANS.default;

  return (
    <div
      data-testid="hero-side-phone"
      aria-hidden={!open}
      className={`relative w-[198px] sm:w-[216px] lg:w-[224px] xl:w-[232px] select-none motion-reduce:transition-none will-change-transform ${
        open
          ? "opacity-100 scale-100 blur-0 [transform:perspective(1100px)_rotateY(0deg)_translateZ(0px)] pointer-events-auto transition-all duration-[780ms] delay-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          : "opacity-0 scale-[0.86] blur-[3px] [transform:perspective(1100px)_rotateY(-18deg)_translateZ(-30px)] pointer-events-none transition-all duration-[480ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      } ${className}`}
    >
      {/* Floating Produce: Avocado Half (top-left, clear of Planner heading) */}
      <img
        src="/hero/avocado-float.png"
        alt=""
        aria-hidden="true"
        width={96}
        height={96}
        className={`pointer-events-none absolute -left-11 sm:-left-14 lg:-left-[64px] top-[72px] z-30 w-[44px] sm:w-[54px] lg:w-[60px] xl:w-[64px] h-auto object-contain drop-shadow-[0_12px_18px_rgba(20,51,31,0.2)] transition-all ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open
            ? "opacity-100 translate-x-0 translate-y-0 -rotate-12 scale-100 duration-[760ms] delay-[280ms]"
            : "opacity-0 translate-x-5 translate-y-3 rotate-6 scale-75 duration-[360ms]"
        }`}
      />

      {/* Floating Produce: Strawberry (top-right, clear of goal badge) */}
      <img
        src="/hero/strawberry-float.png"
        alt=""
        aria-hidden="true"
        width={88}
        height={88}
        className={`pointer-events-none absolute -right-8 sm:-right-10 lg:-right-12 -top-3 z-30 w-[38px] sm:w-[46px] lg:w-[50px] xl:w-[54px] h-auto object-contain drop-shadow-[0_10px_16px_rgba(20,51,31,0.18)] transition-all ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open
            ? "opacity-100 translate-x-0 translate-y-0 rotate-12 scale-100 duration-[760ms] delay-[320ms]"
            : "opacity-0 -translate-x-4 translate-y-2 -rotate-6 scale-75 duration-[360ms]"
        }`}
      />

      {/* Floating Produce: Blueberries + Mint (mid-right) */}
      <img
        src="/hero/blueberries-mint-float.png"
        alt=""
        aria-hidden="true"
        width={88}
        height={88}
        className={`pointer-events-none absolute -right-9 sm:-right-11 lg:-right-[52px] top-[38%] z-30 w-[38px] sm:w-[48px] lg:w-[52px] xl:w-[56px] h-auto object-contain drop-shadow-[0_10px_16px_rgba(20,51,31,0.18)] transition-all ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open
            ? "opacity-100 translate-x-0 translate-y-0 rotate-6 scale-100 duration-[820ms] delay-[360ms]"
            : "opacity-0 -translate-x-4 translate-y-2 rotate-12 scale-75 duration-[360ms]"
        }`}
      />

      {/* Soft Ground Contact Shadow beneath Phone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2.5 inset-x-4 h-4 rounded-full bg-[#1B4329]/18 blur-md -z-10"
      />

      {/* Sleek Titanium / Charcoal Bezel */}
      <div className="relative rounded-[28px] lg:rounded-[32px] p-[6px] bg-gradient-to-br from-[#3C453D] via-[#1C221C] to-[#111511] border-t border-l border-[#5A675B]/55 border-r-[2px] border-b-[3px] border-r-[#0D110D] border-b-[#0A0E0A] shadow-[0_26px_56px_-16px_rgba(20,51,31,0.34)]">
        {/* Inner App Screen */}
        <div className="rounded-[22px] lg:rounded-[26px] bg-[#FBF9F5] overflow-hidden border border-black/10 px-3 pt-2.5 pb-2.5 space-y-2.5">
          {/* Status Bar */}
          <div className="flex items-center justify-between text-[8px] font-semibold text-[#192019] px-0.5">
            <span>9:41</span>
            <span className="w-2 h-2 rounded-full bg-[#192019]" aria-hidden="true" />
            <span className="text-[7.5px] text-[#3E4A3E]">5G</span>
          </div>

          {/* Planner Title + Goal Chip */}
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[12.5px] lg:text-[13.5px] font-semibold text-[#192019] tracking-tight leading-none">
              Planner
            </span>
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#E8EFE6] border border-[#C3D9C0] text-[7.5px] font-semibold text-[#1B4329] whitespace-nowrap shrink-0">
              <Check className="w-2 h-2 shrink-0" />
              {plan.label}
            </span>
          </div>

          {/* Mini Segmented Control */}
          <div className="grid grid-cols-3 rounded-full bg-[#EFECE6]/80 p-0.5 text-[7.5px] font-medium text-[#667566] text-center">
            <span>Plan</span>
            <span className="rounded-full bg-white text-[#1B4329] font-semibold shadow-sm py-0.5">
              For you
            </span>
            <span>History</span>
          </div>

          {/* Target Calories + Macro Chips */}
          <div className="rounded-xl bg-white border border-[#E6EAE2] p-2.5 space-y-1.5 shadow-[0_2px_8px_rgba(27,67,41,0.04)]">
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] lg:text-[15px] font-semibold text-[#192019] leading-none">
                {plan.kcal}{" "}
                <span className="text-[8px] font-medium text-[#526B4E]">kcal</span>
              </span>
              <span className="text-[7px] text-[#667566]">Daily target</span>
            </div>
            <div className="grid grid-cols-3 gap-1 text-center">
              <div className="rounded-lg bg-[#EFF4FA] py-1 px-0.5">
                <div className="text-[6.8px] text-[#35639B] font-medium">Protein</div>
                <div className="text-[9px] font-semibold text-[#192019]">{plan.protein}</div>
              </div>
              <div className="rounded-lg bg-[#FBF2E6] py-1 px-0.5">
                <div className="text-[6.8px] text-[#B5651D] font-medium">Carbs</div>
                <div className="text-[9px] font-semibold text-[#192019]">{plan.carbs}</div>
              </div>
              <div className="rounded-lg bg-[#F9EEEE] py-1 px-0.5">
                <div className="text-[6.8px] text-[#A24040] font-medium">Fat</div>
                <div className="text-[9px] font-semibold text-[#192019]">{plan.fat}</div>
              </div>
            </div>
          </div>

          {/* Breakfast / Lunch / Dinner Only (No Snacks) */}
          <div className="space-y-1.5">
            <div className="text-[8px] font-semibold text-[#192019] px-0.5">
              Today&apos;s Meals
            </div>

            {[
              {
                label: "Breakfast",
                meal: plan.breakfast,
                kcal: plan.breakfastKcal,
                img: "/meal-breakfast.jpg",
              },
              {
                label: "Lunch",
                meal: plan.lunch,
                kcal: plan.lunchKcal,
                img: "/meal-lunch.jpg",
              },
              {
                label: "Dinner",
                meal: plan.dinner,
                kcal: plan.dinnerKcal,
                img: "/meal-dinner.jpg",
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center gap-2 rounded-xl bg-white border border-[#E6EAE2] p-1.5"
              >
                <img
                  src={row.img}
                  alt={row.label}
                  width={28}
                  height={28}
                  className="w-7 h-7 rounded-lg object-cover shrink-0 border border-[#E6EAE2]"
                />
                <div className="min-w-0 flex-1 leading-tight">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[8px] font-semibold text-[#192019]">
                      {row.label}
                    </span>
                    <span className="text-[7px] font-medium text-[#526B4E]">
                      {row.kcal} kcal
                    </span>
                  </div>
                  <div className="text-[7.2px] text-[#667566] truncate">{row.meal}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Pill Bottom Navigation Bar (matching app design) */}
          <div className="pt-1">
            <div className="bg-white/95 rounded-full px-1 py-0.5 border border-[#E6E5DE] shadow-[0_4px_14px_rgba(0,0,0,0.06)] grid grid-cols-5 items-center text-center">
              <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                <Home className="w-3 h-3" strokeWidth={1.9} />
                <span className="text-[6.2px] font-medium mt-0.5 leading-none">Home</span>
              </div>
              <div className="flex flex-col items-center justify-center py-1 rounded-full bg-[#E8F3EB] text-[#1B5E32]">
                <Calendar className="w-3 h-3" strokeWidth={2} />
                <span className="text-[6.2px] font-semibold mt-0.5 leading-none">Planner</span>
              </div>
              <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                <svg
                  className="w-3 h-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="15" cy="4.5" r="1.9" />
                  <path d="M6.5 11.5 9 9l3.8-.2L15.5 11.5l3-1" />
                  <path d="M12.5 8.8 10.4 13.8" />
                  <path d="M10.4 13.8 14 15.8l-.4 4.7" />
                  <path d="M10.4 13.8 7 19.5" />
                </svg>
                <span className="text-[6.2px] font-medium mt-0.5 leading-none">Activity</span>
              </div>
              <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                <BarChart2 className="w-3 h-3" strokeWidth={1.9} />
                <span className="text-[6.2px] font-medium mt-0.5 leading-none">Progress</span>
              </div>
              <div className="flex flex-col items-center justify-center py-1 rounded-full text-[#6E756E]">
                <User className="w-3 h-3" strokeWidth={1.9} />
                <span className="text-[6.2px] font-medium mt-0.5 leading-none">Profile</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Produce: Fresh Salad Bowl (overlapping bottom-right corner cleanly) */}
      <img
        src="/hero/salad-bowl-float.png"
        alt=""
        aria-hidden="true"
        width={128}
        height={128}
        className={`pointer-events-none absolute -right-8 sm:-right-10 lg:-right-12 -bottom-6 z-30 w-[58px] sm:w-[72px] lg:w-[82px] xl:w-[88px] h-auto object-contain drop-shadow-[0_14px_22px_rgba(20,51,31,0.24)] transition-all ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open
            ? "opacity-100 translate-x-0 translate-y-0 scale-100 duration-[800ms] delay-[300ms]"
            : "opacity-0 translate-x-5 translate-y-4 scale-75 duration-[360ms]"
        }`}
      />
    </div>
  );
}
