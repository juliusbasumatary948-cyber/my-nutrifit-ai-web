"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  Sun,
  Utensils,
  Croissant,
  Moon,
  Plus,
  Home,
  Calendar,
  BarChart2,
  User,
  Check,
  Dumbbell,
  Flame,
} from "lucide-react";

type MealSlotKey = "breakfast" | "lunch" | "snacks" | "dinner";
type NavTab = "home" | "planner" | "activity" | "progress" | "profile";

interface SampleMeal {
  name: string;
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

const sampleMeals: Record<MealSlotKey, SampleMeal> = {
  breakfast: {
    name: "Avocado & Soft Egg Sourdough",
    kcal: 665,
    protein: 35,
    carbs: 42,
    fat: 38,
    fiber: 12,
  },
  lunch: {
    name: "Salmon, Quinoa & Greens",
    kcal: 580,
    protein: 38,
    carbs: 44,
    fat: 26,
    fiber: 11,
  },
  snacks: {
    name: "Greek Yogurt & Berries",
    kcal: 240,
    protein: 20,
    carbs: 22,
    fat: 6,
    fiber: 5,
  },
  dinner: {
    name: "Chicken, Sweet Potato & Beans",
    kcal: 620,
    protein: 45,
    carbs: 58,
    fat: 14,
    fiber: 10,
  },
};

const weekDays = [
  { label: "MON", date: "7" },
  { label: "TUE", date: "8" },
  { label: "WED", date: "9" },
  { label: "THU", date: "10" },
  { label: "FRI", date: "11" },
  { label: "SAT", date: "12" },
  { label: "SUN", date: "13" },
];

export default function PhoneMockup() {
  const [selectedDay, setSelectedDay] = useState("9");
  const [activeNav, setActiveNav] = useState<NavTab>("home");
  const [loggedMeals, setLoggedMeals] = useState<Record<MealSlotKey, boolean>>({
    breakfast: false,
    lunch: false,
    snacks: false,
    dinner: false,
  });

  const toggleMeal = (slot: MealSlotKey) => {
    setLoggedMeals((prev) => ({ ...prev, [slot]: !prev[slot] }));
  };

  const quickAddNext = () => {
    const order: MealSlotKey[] = ["breakfast", "lunch", "snacks", "dinner"];
    const nextUnlogged = order.find((k) => !loggedMeals[k]);
    if (nextUnlogged) {
      setLoggedMeals((prev) => ({ ...prev, [nextUnlogged]: true }));
    } else {
      setLoggedMeals({ breakfast: false, lunch: false, snacks: false, dinner: false });
    }
  };

  const totals = (Object.keys(sampleMeals) as MealSlotKey[]).reduce(
    (acc, key) => {
      if (loggedMeals[key]) {
        acc.kcal += sampleMeals[key].kcal;
        acc.protein += sampleMeals[key].protein;
        acc.carbs += sampleMeals[key].carbs;
        acc.fat += sampleMeals[key].fat;
        acc.fiber += sampleMeals[key].fiber;
      }
      return acc;
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  const mealSlots: {
    key: MealSlotKey;
    title: string;
    icon: React.ReactNode;
    iconBg: string;
  }[] = [
    {
      key: "breakfast",
      title: "Breakfast",
      icon: <Sun className="w-3.5 h-3.5 text-[#D9822B]" />,
      iconBg: "bg-[#FDF1E6]",
    },
    {
      key: "lunch",
      title: "Lunch",
      icon: <Utensils className="w-3.5 h-3.5 text-[#1B5E32]" />,
      iconBg: "bg-[#EBF4EC]",
    },
    {
      key: "snacks",
      title: "Snacks",
      icon: <Croissant className="w-3.5 h-3.5 text-[#8E54C7]" />,
      iconBg: "bg-[#F4EDFA]",
    },
    {
      key: "dinner",
      title: "Dinner",
      icon: <Moon className="w-3.5 h-3.5 text-[#4B7BEC]" />,
      iconBg: "bg-[#EDF3FC]",
    },
  ];

  return (
    <div className="relative mx-auto w-full max-w-[272px] sm:max-w-[292px] select-none">
      {/* Subtle soft botanical glow behind device */}
      <div className="absolute -inset-6 bg-[radial-gradient(ellipse_at_center,rgba(195,217,192,0.34)_0%,rgba(27,67,41,0.08)_45%,transparent_72%)] rounded-[44px] -z-10 pointer-events-none" />

      {/* Outer Phone Frame */}
      <div className="relative rounded-[36px] p-2 bg-[#1E221E] shadow-2xl border border-[#C8D1C4]/70">
        {/* Screen Surface */}
        <div className="relative rounded-[28px] bg-[#F5F4EF] overflow-hidden text-[#192019] flex flex-col">
          
          {/* Slim Status Bar */}
          <div className="pt-2 pb-1 px-4 flex items-center justify-between text-[9px] font-medium text-[#192019]">
            <span className="tabular-nums">9:41</span>
            {/* Sleek Camera Cutout */}
            <div className="w-2.5 h-2.5 rounded-full bg-[#192019]" />
            <div className="flex items-center gap-1 text-[8.5px] text-[#4A564A]">
              <span>5G</span>
              <span className="tabular-nums font-semibold">64%</span>
            </div>
          </div>

          {/* Top Bar: "Today v" */}
          <div className="px-3.5 pt-1 pb-2 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setActiveNav("home")}
              className="inline-flex items-center gap-1 text-[17px] font-bold tracking-tight text-[#192019] leading-none"
            >
              <span>Today</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#192019]" />
            </button>
          </div>

          {activeNav === "home" ? (
            <div className="px-3 pb-16 space-y-2.5">
              {/* 7-Day Calendar Strip */}
              <div className="grid grid-cols-7 gap-1">
                {weekDays.map((day) => {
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

              {/* Main Macro & Calorie Card */}
              <div className="bg-white rounded-2xl p-2 border border-[#ECEAE3] shadow-[0_2px_8px_rgba(0,0,0,0.03)] space-y-1.5">
                {/* Full-Width Calories Card */}
                <div className="bg-[#F2F7F2] border border-[#E2ECE2] rounded-xl px-2.5 py-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1B5E32]" />
                      <span className="text-[10px] font-semibold text-[#192019]">Calories</span>
                    </div>
                    <div className="tabular-nums">
                      <span className="text-[11px] font-bold text-[#192019]">{totals.kcal}</span>
                      <span className="text-[9px] text-[#5C665C]"> / 2705 kcal</span>
                    </div>
                  </div>
                  <div className="h-1.5 w-full bg-[#DCE6DC] rounded-full overflow-hidden mt-1.5">
                    <div
                      className="h-full bg-[#1B5E32] rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (totals.kcal / 2705) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* 2x2 Macro Sub-Cards */}
                <div className="grid grid-cols-2 gap-1.5">
                  {/* Protein */}
                  <div className="bg-[#F4F7FC] border border-[#E3EAF6] rounded-xl px-2.5 py-1.5">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4B7BEC]" />
                      <span className="text-[9px] font-medium text-[#3B4454]">Protein</span>
                    </div>
                    <div className="mt-0.5 tabular-nums">
                      <span className="text-[10.5px] font-bold text-[#192019]">{totals.protein}g</span>
                      <span className="text-[8.5px] text-[#5C665C]"> / 146g</span>
                    </div>
                    <div className="h-1 w-full bg-[#DCE4F2] rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-[#4B7BEC] rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (totals.protein / 146) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Carbs */}
                  <div className="bg-[#FCF7F0] border border-[#F5E8D6] rounded-xl px-2.5 py-1.5">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D9822B]" />
                      <span className="text-[9px] font-medium text-[#4D3F30]">Carbs</span>
                    </div>
                    <div className="mt-0.5 tabular-nums">
                      <span className="text-[10.5px] font-bold text-[#192019]">{totals.carbs}g</span>
                      <span className="text-[8.5px] text-[#5C665C]"> / 361g</span>
                    </div>
                    <div className="h-1 w-full bg-[#F2E5D2] rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-[#D9822B] rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (totals.carbs / 361) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Fat */}
                  <div className="bg-[#FCF4F4] border border-[#F5DFDF] rounded-xl px-2.5 py-1.5">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D94E4E]" />
                      <span className="text-[9px] font-medium text-[#523737]">Fat</span>
                    </div>
                    <div className="mt-0.5 tabular-nums">
                      <span className="text-[10.5px] font-bold text-[#192019]">{totals.fat}g</span>
                      <span className="text-[8.5px] text-[#5C665C]"> / 75g</span>
                    </div>
                    <div className="h-1 w-full bg-[#F2DADA] rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-[#D94E4E] rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (totals.fat / 75) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Fiber */}
                  <div className="bg-[#F2F7F2] border border-[#E2ECE2] rounded-xl px-2.5 py-1.5">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#236836]" />
                      <span className="text-[9px] font-medium text-[#2E4231]">Fiber</span>
                    </div>
                    <div className="mt-0.5 tabular-nums">
                      <span className="text-[10.5px] font-bold text-[#192019]">{totals.fiber}g</span>
                      <span className="text-[8.5px] text-[#5C665C]"> / &ge;38g</span>
                    </div>
                    <div className="h-1 w-full bg-[#DCE6DC] rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-[#236836] rounded-full transition-all duration-300"
                        style={{ width: `${Math.min(100, (totals.fiber / 38) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Food Diary Section */}
              <div className="space-y-1.5 pt-0.5">
                <div className="text-[12.5px] font-bold text-[#192019] tracking-tight">
                  Food Diary
                </div>

                {mealSlots.map((slot) => {
                  const isLogged = loggedMeals[slot.key];
                  const meal = sampleMeals[slot.key];
                  return (
                    <div
                      key={slot.key}
                      className="bg-white rounded-xl px-2.5 py-2 border border-[#ECEAE3] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-7 h-7 rounded-lg ${slot.iconBg} flex items-center justify-center flex-shrink-0`}
                        >
                          {slot.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[10.5px] font-semibold text-[#192019] leading-tight">
                            {slot.title}
                          </div>
                          <div className="text-[8.5px] text-[#7A817A] truncate mt-0.5">
                            {isLogged ? `${meal.name} • ${meal.kcal} kcal` : "No food logged"}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleMeal(slot.key)}
                        className={`px-2.5 py-1 rounded-full text-[9px] font-semibold border transition-colors flex-shrink-0 inline-flex items-center gap-1 ${
                          isLogged
                            ? "bg-[#E8F3EB] border-[#C3DFCA] text-[#1B5E32]"
                            : "bg-[#F8F7F4] border-[#E0DFD8] text-[#1B5E32] hover:bg-[#E8F3EB]"
                        }`}
                      >
                        {isLogged ? (
                          <>
                            <Check className="w-2.5 h-2.5" />
                            <span>Logged</span>
                          </>
                        ) : (
                          <span>+ Log</span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Lightweight Sub-Tab View when clicking bottom tabs */
            <div className="px-3.5 pb-20 pt-1 min-h-[410px] space-y-2.5">
              <div className="bg-white rounded-2xl p-3.5 border border-[#ECEAE3] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#192019] capitalize">{activeNav}</span>
                  <button
                    type="button"
                    onClick={() => setActiveNav("home")}
                    className="text-[9.5px] font-semibold text-[#1B5E32] hover:underline"
                  >
                    Back to Today
                  </button>
                </div>
                {activeNav === "planner" && (
                  <p className="text-[10px] text-[#5C665C] leading-relaxed">
                    Daily target calibrated to <strong>2,705 kcal</strong> with 146g protein and whole-food recipes ready to log.
                  </p>
                )}
                {activeNav === "activity" && (
                  <div className="space-y-1.5 text-[10px] text-[#5C665C]">
                    <div className="flex items-center gap-1.5 font-semibold text-[#192019]">
                      <Dumbbell className="w-3.5 h-3.5 text-[#1B5E32]" />
                      Guided Strength Session
                    </div>
                    <p>Romanian Deadlifts • 3 sets × 10 reps • Step-by-step form cueing.</p>
                  </div>
                )}
                {activeNav === "progress" && (
                  <div className="space-y-1 text-[10px] text-[#5C665C]">
                    <div className="flex items-center gap-1.5 font-semibold text-[#192019]">
                      <Flame className="w-3.5 h-3.5 text-[#D9822B]" />
                      Weekly Calorie Consistency
                    </div>
                    <p className="tabular-nums">Today logged: {totals.kcal} / 2705 kcal</p>
                  </div>
                )}
                {activeNav === "profile" && (
                  <p className="text-[10px] text-[#5C665C] leading-relaxed">
                    Targets: 2,705 kcal • 146g Protein • 361g Carbs • 75g Fat • ≥38g Fiber.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Floating Green '+' Action Button */}
          {activeNav === "home" && (
            <button
              type="button"
              onClick={quickAddNext}
              aria-label="Quick log meal"
              className="absolute bottom-14 right-3 w-9 h-9 rounded-full bg-[#1B5E32] text-white shadow-lg hover:bg-[#164D29] active:scale-95 transition-all flex items-center justify-center z-20"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          )}

          {/* Floating Pill Bottom Navigation Bar */}
          <div className="absolute inset-x-2 bottom-2 z-10">
            <div className="bg-white/95 rounded-full px-1 py-1 border border-[#E6E5DE] shadow-[0_4px_14px_rgba(0,0,0,0.08)] grid grid-cols-5 items-center text-center">
              <button
                type="button"
                onClick={() => setActiveNav("home")}
                className={`flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
                  activeNav === "home" ? "bg-[#E8F3EB] text-[#1B5E32]" : "text-[#6E756E] hover:text-[#192019]"
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span className="text-[7px] font-semibold mt-0.5">Home</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveNav("planner")}
                className={`flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
                  activeNav === "planner" ? "bg-[#E8F3EB] text-[#1B5E32]" : "text-[#6E756E] hover:text-[#192019]"
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span className="text-[7px] font-medium mt-0.5">Planner</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveNav("activity")}
                className={`flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
                  activeNav === "activity" ? "bg-[#E8F3EB] text-[#1B5E32]" : "text-[#6E756E] hover:text-[#192019]"
                }`}
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="14" cy="4" r="1.75" />
                  <path d="M10 21l2-5 3 2v4" />
                  <path d="M6 15l3-3 3 1 3-3 3 1" />
                  <path d="M9 12l2-3 4 1" />
                </svg>
                <span className="text-[7px] font-medium mt-0.5">Activity</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveNav("progress")}
                className={`flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
                  activeNav === "progress" ? "bg-[#E8F3EB] text-[#1B5E32]" : "text-[#6E756E] hover:text-[#192019]"
                }`}
              >
                <BarChart2 className="w-3.5 h-3.5" />
                <span className="text-[7px] font-medium mt-0.5">Progress</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveNav("profile")}
                className={`flex flex-col items-center justify-center py-1 rounded-full transition-colors ${
                  activeNav === "profile" ? "bg-[#E8F3EB] text-[#1B5E32]" : "text-[#6E756E] hover:text-[#192019]"
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span className="text-[7px] font-medium mt-0.5">Profile</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
