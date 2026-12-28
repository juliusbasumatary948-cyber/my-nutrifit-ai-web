"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import NutriBot from "./NutriBot";
import { DepthTilt3D, PhoneShell3D } from "./DepthTilt3D";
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
type FeatureKey = "nutrition-planner" | "workout-guidance" | "smart-scanner";

const FEATURE_DURATION_MS = 7000;

const featureItems: {
  key: FeatureKey;
  title: string;
  description: string;
}[] = [
    {
      key: "nutrition-planner",
      title: "Your Nutrition. Your Goals. Your Plan.",
      description:
        "Get personalized daily meal plans designed around your calorie requirements, nutritional needs, fitness goals, activity levels and food preferences.",
    },
    {
      key: "workout-guidance",
      title: "AI Fitness & Workout Guidance",
      description:
        "Explore guided workouts and exercise demonstrations for every major muscle group. Learn proper exercise techniques, understand targeted muscles, and build structured workouts around your fitness goals.",
    },
    {
      key: "smart-scanner",
      title: "Scan Food, Barcodes & Nutrition Labels.",
      description:
        "Log meals in seconds without manual typing. Choose how you capture your food and My NutriFit Ai logs the estimated calories and macros.",
    },
  ];

// Auto-swipe rotation order inside mobile preview: Scan Barcode -> Scan Food -> Scan Nutrition -> repeat
const scanRotationOrder: ScanModeKey[] = ["barcode", "food", "nutrition"];
// Trailing clone slide enables continuous forward-only infinite swiping without backward rewind
const scanTrackSlides: ScanModeKey[] = ["barcode", "food", "nutrition", "barcode"];

const scanModes: {
  key: ScanModeKey;
  title: string;
  shortLabel: string;
  detectedLabel: string;
  calloutTitle: string;
  calloutBody: string;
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
      calloutTitle: "Photo Recognition",
      calloutBody:
        "Spots dishes on your plate and returns estimated calories and macros.",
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
      calloutTitle: "Barcode Lookup",
      calloutBody:
        "Matches packaged food barcodes to serving size and macro breakdowns.",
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
      calloutTitle: "Label Reader",
      calloutBody:
        "Reads printed Nutrition Facts panels directly into structured macros.",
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
  const baseId = useId().replace(/:/g, "");
  const sectionRef = useRef<HTMLElement | null>(null);
  const plannerStageRef = useRef<HTMLDivElement | null>(null);
  const headingRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Automatically advancing accordion index (loops 0 -> 1 -> 2 -> 0)
  const [activeFeature, setActiveFeature] = useState<number>(0);
  const [cycleSeed, setCycleSeed] = useState<number>(0);
  const [isSectionVisible, setIsSectionVisible] = useState<boolean>(true);
  const [plannerNotesRevealed, setPlannerNotesRevealed] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(false);

  // Feature 1: Active nutrition goal, weekday, and Planner tab selector
  const [selectedGoal, setSelectedGoal] = useState<GoalKey>("weight-loss");
  const [plannerTab, setPlannerTab] = useState<PlannerTabKey>("for-you");
  const [selectedDay, setSelectedDay] = useState<string>("9");

  // Feature 3: Continuous auto-swiping Food / Barcode / Nutrition Label scanner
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

  // Track reduced-motion user preference dynamically
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mq.matches);
    syncPreference();
    mq.addEventListener("change", syncPreference);
    return () => mq.removeEventListener("change", syncPreference);
  }, []);

  // Only advance timers while #features is visible in viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsSectionVisible(entries[0].isIntersecting);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reveal Planner side notes smoothly once >= 50% of the feature section enters view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const checkScrollReveal = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.height <= 0 || vh <= 0) return false;
      const visiblePx = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      const ratio = visiblePx / Math.min(rect.height, vh);
      if (ratio >= 0.5) {
        setPlannerNotesRevealed((prev) => {
          if (!prev) {
            setCycleSeed((s) => s + 1);
          }
          return true;
        });
        return true;
      }
      return false;
    };

    if (checkScrollReveal()) return;

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.intersectionRatio >= 0.5) {
            setPlannerNotesRevealed((prev) => {
              if (!prev) {
                setCycleSeed((s) => s + 1);
              }
              return true;
            });
          } else {
            checkScrollReveal();
          }
        },
        { threshold: [0, 0.25, 0.5, 0.75] }
      );
      observer.observe(el);
    }

    const onScrollOrResize = () => checkScrollReveal();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  // Automatically advance feature accordion and loop smoothly (disabled for reduced motion)
  useEffect(() => {
    if (prefersReducedMotion || !isSectionVisible) return;
    const timer = setTimeout(() => {
      setActiveFeature((prev) => (prev + 1) % featureItems.length);
      setCycleSeed((s) => s + 1);
    }, FEATURE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [activeFeature, cycleSeed, isSectionVisible, prefersReducedMotion]);

  // Auto-swipe Smart Scanner inside Feature 3 when active and motion is permitted
  useEffect(() => {
    if (prefersReducedMotion || !isSectionVisible || activeFeature !== 2) return;
    const timer = setInterval(() => {
      setAnimateSlide(true);
      setSlideIndex((prev) => (prev >= scanRotationOrder.length ? 1 : prev + 1));
    }, 2800);

    return () => clearInterval(timer);
  }, [activeFeature, isSectionVisible, manualResetTick, prefersReducedMotion]);

  useEffect(() => {
    if (slideIndex !== scanRotationOrder.length) return;
    const snap = setTimeout(() => {
      setAnimateSlide(false);
      setSlideIndex(0);
    }, 520);

    return () => clearTimeout(snap);
  }, [slideIndex]);

  const selectFeature = (index: number) => {
    setActiveFeature(index);
    setCycleSeed((s) => s + 1);
  };

  const resetFeatureCycle = () => {
    setCycleSeed((s) => s + 1);
  };

  const handleFeatureKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let targetIndex: number | null = null;
    if (e.key === "ArrowDown") {
      targetIndex = (index + 1) % featureItems.length;
    } else if (e.key === "ArrowUp") {
      targetIndex = (index - 1 + featureItems.length) % featureItems.length;
    } else if (e.key === "Home") {
      targetIndex = 0;
    } else if (e.key === "End") {
      targetIndex = featureItems.length - 1;
    }

    if (targetIndex !== null) {
      e.preventDefault();
      selectFeature(targetIndex);
      headingRefs.current[targetIndex]?.focus();
    }
  };

  const selectScanMode = (mode: ScanModeKey) => {
    setAnimateSlide(!prefersReducedMotion);
    setSlideIndex(scanRotationOrder.indexOf(mode));
    setManualResetTick((t) => t + 1);
    resetFeatureCycle();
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
          : (currentIdx - 1 + scanRotationOrder.length) % scanRotationOrder.length;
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

  const notesOpen = activeFeature === 0 && (plannerNotesRevealed || prefersReducedMotion);
  const activeScan = scanModes.find((m) => m.key === activeScanMode)!;
  const activeScanLogged = Boolean(scanLogged[activeScanMode]);
  const scannerNotesOpen = activeFeature === 2 && (isSectionVisible || prefersReducedMotion);

  return (
    <section
      ref={sectionRef}
      id="features"
      aria-label="Core Features Showcase"
      className="scroll-mt-20 py-14 md:py-20 bg-transparent overflow-x-clip"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-testid="features-showcase"
          className="min-w-0 px-2 py-4 sm:px-4 sm:py-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Compact Vertical Feature Headings with Animated Progress Line & Expandable Description */}
            <div className="lg:col-span-5 min-w-0 max-w-[440px] space-y-5">
              {featureItems.map((item, idx) => {
                const isActive = activeFeature === idx;
                const buttonId = `${baseId}-feature-tab-${idx}`;
                const panelId = `${baseId}-feature-panel-${idx}`;

                return (
                  <div
                    key={item.key}
                    data-feature-key={item.key}
                    data-active={isActive ? "true" : "false"}
                    className="relative pl-5 py-0.5"
                  >
                    {/* Slim Vertical Track & Animated Progress Fill Line */}
                    <div
                      aria-hidden="true"
                      className="absolute left-0 top-1 bottom-1 w-[2.5px] rounded-full bg-[#DCE2D8] overflow-hidden"
                    >
                      {isActive && (
                        <span
                          key={`${activeFeature}-${cycleSeed}`}
                          data-testid={`feature-progress-${idx}`}
                          className="feature-progress-line block w-full h-full rounded-full bg-[#1B4329]"
                          style={{
                            animationDuration: `${FEATURE_DURATION_MS}ms`,
                            animationPlayState:
                              isSectionVisible && !prefersReducedMotion ? "running" : "paused",
                          }}
                        />
                      )}
                    </div>

                    <h3 className="m-0">
                      <button
                        ref={(el) => {
                          headingRefs.current[idx] = el;
                        }}
                        id={buttonId}
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={panelId}
                        onClick={() => selectFeature(idx)}
                        onKeyDown={(e) => handleFeatureKeyDown(e, idx)}
                        className={`w-full text-left text-[17px] sm:text-[19px] leading-snug tracking-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4329] rounded-md ${isActive
                          ? "font-semibold text-[#192019]"
                          : "font-medium text-[#5A655A] hover:text-[#192019]"
                          }`}
                      >
                        {item.title}
                      </button>
                    </h3>

                    {isActive && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="mt-2.5 space-y-3.5 animate-fadeIn"
                      >
                        <p className="text-sm sm:text-[15px] text-[#4A564A] leading-relaxed">
                          {item.description}
                        </p>

                        {/* Feature 1 Interactive Goal Pills */}
                        {item.key === "nutrition-planner" && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            {goalPlans.map((goal) => {
                              const goalActive = selectedGoal === goal.key;
                              return (
                                <button
                                  key={goal.key}
                                  type="button"
                                  aria-pressed={goalActive}
                                  onClick={() => {
                                    setSelectedGoal(goal.key);
                                    resetFeatureCycle();
                                  }}
                                  className={`px-3 py-1 rounded-full text-xs sm:text-[13px] font-medium tracking-tight border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192019] ${goalActive
                                    ? "bg-[#EFECE4] text-[#192019] border-[#192019]"
                                    : "bg-[#FBF9F5] text-[#192019] border-[#E6EAE2] hover:border-[#C8D1C4] hover:bg-[#F2EFE9]"
                                    }`}
                                >
                                  {goal.label}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Feature 3 Interactive Scan Mode Selectors */}
                        {item.key === "smart-scanner" && (
                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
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
                                  aria-pressed={isSelected}
                                  onClick={() => selectScanMode(mode.key)}
                                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-[13.5px] font-medium tracking-tight border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 ${isSelected
                                    ? "bg-forest-800 text-white border-forest-800 shadow-sm"
                                    : "bg-[#FBF9F5] text-[#192019] border-[#E6EAE2] hover:border-[#C3D9C0] hover:bg-[#E8EFE6]/60"
                                    }`}
                                >
                                  <Icon className="w-3.5 h-3.5 shrink-0" />
                                  <span>{mode.title}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column: Compact Synced Visual Stage Proportional to Left List */}
            <div className="lg:col-span-7 min-w-0 flex items-center justify-center">
              <div
                ref={plannerStageRef}
                data-testid="feature-visual-stage"
                className="relative w-full min-h-[410px] lg:min-h-[470px] flex items-center justify-center"
              >
                {/* VISUAL 1: Compact 3D Mobile Phone Frame with Interactive Planner UI + Scroll-Triggered Side Notes */}
                <div
                  key="visual-planner"
                  aria-hidden={activeFeature !== 0}
                  className={`w-full flex justify-center transition-opacity duration-300 ${activeFeature === 0
                    ? "relative z-10 opacity-100 visible pointer-events-auto"
                    : "absolute inset-0 z-0 opacity-0 invisible pointer-events-none items-center"
                    }`}
                >
                  <div className="relative flex flex-col items-center w-full sm:w-auto">
                    <PhoneShell3D compact className="mx-auto">
                      {/* Inner Screen Surface */}
                      <div className="relative rounded-[23px] bg-[#F5F4EF] overflow-hidden text-[#192019] flex flex-col">
                        {/* Slim Status Bar */}
                        <div className="pt-1.5 pb-0.5 px-3.5 flex items-center justify-between text-[8px] font-medium text-[#192019]">
                          <span className="tabular-nums">9:41</span>
                          <div className="w-2 h-2 rounded-full bg-[#192019]" />
                          <div className="flex items-center gap-1 text-[7.5px] text-[#4A564A]">
                            <span>5G</span>
                            <span className="tabular-nums font-semibold">64%</span>
                          </div>
                        </div>

                        {/* Screen Body */}
                        <div className="px-2.5 pb-12 space-y-1.5">
                          {/* Planner Header */}
                          <div className="px-0.5 pt-0.5 text-[14px] font-bold tracking-tight text-[#192019] leading-none">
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
                                  onClick={() => {
                                    setPlannerTab(tab.key);
                                    resetFeatureCycle();
                                  }}
                                  className={`py-0.5 rounded-full text-[9px] transition-all focus:outline-none ${active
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
                          <div className="grid grid-cols-7 gap-0.5">
                            {plannerWeekDays.map((day) => {
                              const isActive = selectedDay === day.date;
                              return (
                                <button
                                  key={day.date}
                                  type="button"
                                  onClick={() => {
                                    setSelectedDay(day.date);
                                    resetFeatureCycle();
                                  }}
                                  className={`rounded-lg py-1 flex flex-col items-center justify-center border transition-all ${isActive
                                    ? "bg-[#1B5E32] border-[#1B5E32] text-white shadow-sm"
                                    : "bg-white border-[#E7E6DF] text-[#192019] hover:border-[#C3D9C0]"
                                    }`}
                                >
                                  <span
                                    className={`text-[5.5px] font-semibold uppercase tracking-wide ${isActive ? "text-white/85" : "text-[#7A817A]"
                                      }`}
                                  >
                                    {day.label}
                                  </span>
                                  <span className="text-[8.5px] font-bold tabular-nums leading-tight mt-0.5">
                                    {day.date}
                                  </span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Daily Calorie & Macro Target Card */}
                          <div className="bg-white rounded-xl p-2 border border-[#ECEAE3] shadow-[0_2px_8px_rgba(0,0,0,0.03)] space-y-1.5">
                            <div className="flex items-center justify-between">
                              <div className="flex items-baseline gap-1 tabular-nums">
                                <span className="text-[14px] font-bold tracking-tight text-[#192019]">
                                  {currentGoal.kcalTarget}
                                </span>
                                <span className="text-[9px] font-semibold text-[#1B5E32]">
                                  kcal
                                </span>
                              </div>
                              <span className="inline-flex items-center gap-1 text-[8px] font-medium text-[#6E766E]">
                                <span>Edit Target</span>
                                <Pencil className="w-2 h-2" />
                              </span>
                            </div>

                            <div className="grid grid-cols-4 gap-1">
                              {/* Protein */}
                              <div className="bg-[#F4F7FC] border border-[#E3EAF6] rounded-lg px-1 py-1 text-center">
                                <div className="flex items-center justify-center gap-0.5">
                                  <span className="w-1 h-1 rounded-full bg-[#4B7BEC]" />
                                  <span className="text-[6.5px] font-medium text-[#3B4454]">Protein</span>
                                </div>
                                <div className="text-[8.5px] font-bold text-[#192019] tabular-nums mt-0.5">
                                  {currentGoal.proteinTarget}
                                </div>
                              </div>

                              {/* Carbs */}
                              <div className="bg-[#FCF7F0] border border-[#F5E8D6] rounded-lg px-1 py-1 text-center">
                                <div className="flex items-center justify-center gap-0.5">
                                  <span className="w-1 h-1 rounded-full bg-[#D9822B]" />
                                  <span className="text-[6.5px] font-medium text-[#4D3F30]">Carbs</span>
                                </div>
                                <div className="text-[8.5px] font-bold text-[#192019] tabular-nums mt-0.5">
                                  {currentGoal.carbsTarget}
                                </div>
                              </div>

                              {/* Fat */}
                              <div className="bg-[#FCF4F4] border border-[#F5DFDF] rounded-lg px-1 py-1 text-center">
                                <div className="flex items-center justify-center gap-0.5">
                                  <span className="w-1 h-1 rounded-full bg-[#D94E4E]" />
                                  <span className="text-[6.5px] font-medium text-[#523737]">Fat</span>
                                </div>
                                <div className="text-[8.5px] font-bold text-[#192019] tabular-nums mt-0.5">
                                  {currentGoal.fatTarget}
                                </div>
                              </div>

                              {/* Fiber */}
                              <div className="bg-[#F2F7F2] border border-[#E2ECE2] rounded-lg px-1 py-1 text-center">
                                <div className="flex items-center justify-center gap-0.5">
                                  <span className="w-1 h-1 rounded-full bg-[#236836]" />
                                  <span className="text-[6.5px] font-medium text-[#2E4231]">Fiber</span>
                                </div>
                                <div className="text-[8.5px] font-bold text-[#192019] tabular-nums mt-0.5">
                                  {currentGoal.fiberTarget}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Section Subheading */}
                          <div className="text-[10.5px] font-bold text-[#192019] tracking-tight pt-0.5">
                            {plannerHeading}
                          </div>

                          {/* 3 Meal Cards: Breakfast, Lunch, Dinner (No Snacks) */}
                          <div className="space-y-1">
                            {currentGoal.meals.map((meal) => (
                              <div
                                key={meal.slot}
                                className="bg-white rounded-lg p-1.5 border border-[#ECEAE3] shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex items-center gap-2 hover:border-[#C3D9C0] transition-colors"
                              >
                                <div className="relative w-8 h-8 rounded-md overflow-hidden border border-[#E6EAE2] shrink-0 bg-[#FBF9F5]">
                                  <Image
                                    src={meal.image}
                                    alt={`${meal.slot}: ${meal.dish}`}
                                    fill
                                    sizes="32px"
                                    className="object-cover object-center"
                                  />
                                </div>

                                <div className="min-w-0 flex-1">
                                  <div className="text-[9px] font-bold text-[#192019] leading-tight">
                                    {meal.slot}
                                    <span className="text-[#8E958E] mx-1 font-normal">&middot;</span>
                                    <span className="font-semibold text-[#1B5E32] tabular-nums">
                                      {meal.kcal}
                                    </span>
                                  </div>
                                  <div className="text-[8.5px] text-[#3E4A3E] font-medium leading-tight line-clamp-1 mt-0.5">
                                    {meal.dish}
                                  </div>
                                  <div className="text-[7.5px] text-[#7A817A] tabular-nums mt-0.5">
                                    {meal.macros}
                                  </div>
                                </div>

                                <ChevronRight className="w-3 h-3 text-[#9AA29A] shrink-0" />
                              </div>
                            ))}
                          </div>

                          {/* Footer Alignment Caption */}
                          <p className="text-center italic text-[8px] text-[#7A817A] pt-0.5">
                            Balanced meal ideas aligned with your daily targets
                          </p>
                        </div>

                        {/* Floating NutriBot Companion */}
                        <div
                          aria-hidden="true"
                          className="absolute bottom-11 right-2 flex items-center justify-center z-20 scale-90"
                        >
                          <NutriBot compact />
                        </div>

                        {/* Floating Pill Bottom Navigation Bar */}
                        <div className="absolute inset-x-1.5 bottom-1.5 z-10">
                          <div className="bg-white/95 rounded-full px-1 py-0.5 border border-[#E6E5DE] shadow-[0_4px_14px_rgba(0,0,0,0.08)] grid grid-cols-5 items-center text-center">
                            <div className="flex flex-col items-center justify-center py-0.5 rounded-full text-[#6E756E]">
                              <Home className="w-3 h-3" />
                              <span className="text-[6.5px] font-medium mt-0.5">Home</span>
                            </div>
                            <div className="flex flex-col items-center justify-center py-0.5 rounded-full bg-[#E8F3EB] text-[#1B5E32]">
                              <Calendar className="w-3 h-3" />
                              <span className="text-[6.5px] font-semibold mt-0.5">Planner</span>
                            </div>
                            <div className="flex flex-col items-center justify-center py-0.5 rounded-full text-[#6E756E]">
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
                              <span className="text-[6.5px] font-medium mt-0.5">Activity</span>
                            </div>
                            <div className="flex flex-col items-center justify-center py-0.5 rounded-full text-[#6E756E]">
                              <BarChart2 className="w-3 h-3" />
                              <span className="text-[6.5px] font-medium mt-0.5">Progress</span>
                            </div>
                            <div className="flex flex-col items-center justify-center py-0.5 rounded-full text-[#6E756E]">
                              <User className="w-3 h-3" />
                              <span className="text-[6.5px] font-medium mt-0.5">Profile</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </PhoneShell3D>

                    {/* Staggered Editorial Side Notes (1. AI Meal Planner left -> 2. Built for Your Region left -> 3. AI Nutritionist right pointing to NutriBot) */}
                    <div className="mt-4 w-full max-w-[300px] space-y-2.5 sm:mt-0 sm:contents">
                      {/* Note 1 (1st, Left Top): AI Meal Planner */}
                      <div
                        data-testid="planner-callout-1"
                        data-open={notesOpen ? "true" : "false"}
                        style={{
                          transitionDelay: notesOpen && !prefersReducedMotion ? "0ms" : "0ms",
                        }}
                        className={`planner-callout glass-note relative sm:absolute sm:-left-[132px] sm:top-[44px] z-20 w-full sm:w-[178px] rounded-2xl p-3 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${notesOpen
                          ? "opacity-100 translate-y-0 sm:translate-x-0 scale-100"
                          : "opacity-0 translate-y-2 sm:translate-y-0 sm:translate-x-4 scale-95 pointer-events-none"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute top-6 -right-[6px] w-3 h-3 rotate-45 bg-[#ECF3EB]/60 backdrop-blur-md border-t border-r border-white/80"
                        />
                        <div className="text-[11px] font-semibold text-[#1B4329] tracking-tight">
                          AI Meal Planner
                        </div>
                        <div className="mt-0.5 text-[13px] font-bold text-[#192019] tabular-nums leading-tight">
                          {currentGoal.kcalTarget} kcal Target
                        </div>
                        <div className="text-[10px] text-[#5C665C]">
                          Daily Meal Schedule
                        </div>
                        <div
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-full rounded-full overflow-hidden flex gap-0.5"
                        >
                          <span className="flex-[3] bg-[#4B7BEC] rounded-full" />
                          <span className="flex-[4] bg-[#D9822B] rounded-full" />
                          <span className="flex-[2] bg-[#D94E4E] rounded-full" />
                          <span className="flex-1 bg-[#236836] rounded-full" />
                        </div>
                        <div className="mt-1.5 text-[9.5px] font-medium text-[#3E4A3E] tabular-nums">
                          {currentGoal.proteinTarget} P · {currentGoal.carbsTarget} C · {currentGoal.fatTarget} F
                        </div>
                      </div>

                      {/* Note 2 (2nd, Left Mid): Built for Your Region */}
                      <div
                        data-testid="planner-callout-2"
                        data-open={notesOpen ? "true" : "false"}
                        style={{
                          transitionDelay: notesOpen && !prefersReducedMotion ? "420ms" : "0ms",
                        }}
                        className={`planner-callout glass-note relative sm:absolute sm:-left-[152px] sm:bottom-[138px] z-20 w-full sm:w-[180px] rounded-2xl p-3 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${notesOpen
                          ? "opacity-100 translate-y-0 sm:translate-x-0 scale-100"
                          : "opacity-0 translate-y-2 sm:translate-y-0 sm:translate-x-4 scale-95 pointer-events-none"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute top-1/2 -translate-y-1/2 -right-[6px] w-3 h-3 rotate-45 bg-[#ECF3EB]/60 backdrop-blur-md border-t border-r border-white/80"
                        />
                        <div className="text-[11px] font-semibold text-[#1B4329] tracking-tight">
                          Built for Your Region
                        </div>
                        <p className="mt-1 text-[10.5px] text-[#3E4A3E] leading-snug">
                          Familiar local dishes and regional ingredients balanced around your daily macros.
                        </p>
                      </div>

                      {/* Note 3 (3rd, Right Lower pointed directly at NutriBot): AI Nutritionist */}
                      <div
                        data-testid="planner-callout-3"
                        data-open={notesOpen ? "true" : "false"}
                        style={{
                          transitionDelay: notesOpen && !prefersReducedMotion ? "840ms" : "0ms",
                        }}
                        className={`planner-callout glass-note relative sm:absolute sm:-right-[180px] sm:bottom-[36px] z-20 w-full sm:w-[176px] rounded-2xl p-3 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${notesOpen
                          ? "opacity-100 translate-y-0 sm:translate-x-0 scale-100"
                          : "opacity-0 translate-y-2 sm:translate-y-0 sm:-translate-x-4 scale-95 pointer-events-none"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute bottom-[26px] -left-[6px] w-3 h-3 rotate-45 bg-[#ECF3EB]/60 backdrop-blur-md border-b border-l border-white/80"
                        />
                        <div className="text-[11px] font-semibold text-[#1B4329] tracking-tight">
                          AI Nutritionist
                        </div>
                        <p className="mt-1 text-[10.5px] text-[#3E4A3E] leading-snug">
                          Personalized meal plans &amp; guidance updated daily around your goals.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* VISUAL 2: Workout Guidance Photograph with 3D Depth Tilt */}
                <div
                  key="visual-workout"
                  aria-hidden={activeFeature !== 1}
                  className={`w-full flex justify-center lg:justify-end transition-opacity duration-300 ${activeFeature === 1
                    ? "relative z-10 opacity-100 visible pointer-events-auto"
                    : "absolute inset-0 z-0 opacity-0 invisible pointer-events-none items-center"
                    }`}
                >
                  <DepthTilt3D
                    maxTiltDeg={6}
                    scaleOnHover={1.018}
                    glareClassName="rounded-2xl"
                    className="w-full max-w-[270px] sm:max-w-[300px]"
                  >
                    <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-[#C8D1C4]/80 shadow-[0_24px_48px_-14px_rgba(20,51,31,0.28),0_10px_20px_-8px_rgba(20,51,31,0.16)] bg-[#192019]">
                      <Image
                        src="/workout-guidance.jpg"
                        alt="Athlete performing incline dumbbell chest press workout"
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw, 300px"
                        className="object-cover object-center"
                      />
                    </div>
                  </DepthTilt3D>
                </div>

                {/* VISUAL 3: Compact Auto-Swiping 3D Mobile Smart Scanner + Live-Synced Side Notes */}
                <div
                  key="visual-scanner"
                  aria-hidden={activeFeature !== 2}
                  className={`w-full flex justify-center transition-opacity duration-300 ${activeFeature === 2
                    ? "relative z-10 opacity-100 visible pointer-events-auto"
                    : "absolute inset-0 z-0 opacity-0 invisible pointer-events-none items-center"
                    }`}
                >
                  <div className="relative flex flex-col items-center w-full sm:w-auto">
                    <PhoneShell3D compact className="mx-auto">
                    <div
                      onTouchStart={handleTouchStart}
                      onTouchEnd={handleTouchEnd}
                      className="relative rounded-[23px] bg-[#F5F4EF] overflow-hidden text-[#192019] flex flex-col min-h-[420px] sm:min-h-[446px]"
                    >
                      {/* Slim Status Bar */}
                      <div className="pt-1.5 pb-0.5 px-3.5 flex items-center justify-between text-[8px] font-medium text-[#192019]">
                        <span className="tabular-nums">9:41</span>
                        <div className="w-2 h-2 rounded-full bg-[#192019]" />
                        <div className="flex items-center gap-1 text-[7.5px] text-[#4A564A]">
                          <span>5G</span>
                          <span className="tabular-nums font-semibold">64%</span>
                        </div>
                      </div>

                      {/* Top Scanner Header & Mode Pills */}
                      <div className="px-2.5 pt-0.5 space-y-1.5">
                        <div className="flex items-center justify-between px-0.5">
                          <span className="text-[14px] font-bold tracking-tight text-[#192019]">
                            {scanModes.find((m) => m.key === activeScanMode)?.title}
                          </span>
                          <div className="flex items-center gap-1" aria-label="Scanner slide indicator">
                            {scanRotationOrder.map((modeKey) => {
                              const active = activeScanMode === modeKey;
                              return (
                                <button
                                  key={modeKey}
                                  type="button"
                                  aria-label={`Show ${modeKey} scanner`}
                                  onClick={() => selectScanMode(modeKey)}
                                  className={`h-1 rounded-full transition-all duration-300 ${active ? "w-3.5 bg-[#1B5E32]" : "w-1 bg-[#C8D1C4]"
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
                                className={`py-0.5 rounded-full text-[9px] transition-all focus:outline-none ${active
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
                      <div className="flex-1 overflow-hidden pt-2 pb-12">
                        <div
                          className={`flex h-full ${animateSlide && !prefersReducedMotion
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
                              <div key={`${slideKey}-${slideIdx}`} className="w-full shrink-0 px-2.5 space-y-2">
                                {/* Compact Camera Viewfinder */}
                                <div className="relative rounded-xl overflow-hidden border border-[#DCE2D8] bg-white h-[162px] flex items-center justify-center">
                                  {slideKey === "barcode" && (
                                    <div className="w-full h-full bg-[#FBF9F5] flex flex-col items-center justify-center p-3 gap-2">
                                      <span className="text-[7.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8EFE6] text-[#1B5E32]">
                                        {slide.detectedLabel}
                                      </span>
                                      <div className="w-36 bg-white rounded-lg border border-[#E6EAE2] p-2.5 shadow-sm flex flex-col items-center">
                                        <div className="flex items-stretch justify-center gap-[1.5px] h-11 w-full px-1.5">
                                          {[3, 1, 2, 1, 4, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2].map(
                                            (w, i) => (
                                              <div
                                                key={i}
                                                className={i % 2 === 0 ? "bg-[#192019]" : "bg-transparent"}
                                                style={{ width: `${w * 1.35}px` }}
                                              />
                                            )
                                          )}
                                        </div>
                                        <div className="mt-1.5 text-[8px] font-mono tracking-[0.18em] text-[#4A564A]">
                                          0 49000 02891 1
                                        </div>
                                      </div>
                                      <span className="text-[8px] font-medium text-[#526B4E]">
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
                                        sizes="220px"
                                        className="object-cover object-center"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15" />
                                      <span className="absolute top-2 left-2 text-[7.5px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-white/95 text-[#1B5E32] shadow-sm z-10">
                                        {slide.detectedLabel}
                                      </span>
                                      <div className="absolute bottom-2 inset-x-2 flex flex-wrap gap-1 z-10">
                                        {slide.tags.map((tag) => (
                                          <span
                                            key={tag}
                                            className="px-1.5 py-0.5 rounded-full bg-white/95 text-[7px] font-semibold text-[#192019] shadow-sm"
                                          >
                                            {tag}
                                          </span>
                                        ))}
                                      </div>
                                    </>
                                  )}

                                  {slideKey === "nutrition" && (
                                    <div className="w-full h-full bg-[#FBF9F5] p-2.5 flex flex-col items-center justify-center gap-1.5">
                                      <span className="text-[7.5px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#E8EFE6] text-[#1B5E32]">
                                        {slide.detectedLabel}
                                      </span>
                                      <div className="w-full max-w-[178px] bg-white rounded-lg border border-[#192019]/75 p-2 shadow-sm text-[#192019] space-y-1">
                                        <div className="text-[10px] font-extrabold tracking-tight border-b border-[#192019] pb-0.5">
                                          Nutrition Facts
                                        </div>
                                        <div className="flex justify-between text-[7.5px] border-b border-[#E6EAE2] pb-0.5">
                                          <span>Serving Size</span>
                                          <span className="font-semibold">40g (1/2 cup)</span>
                                        </div>
                                        <div className="flex justify-between items-baseline border-b border-[#192019] py-0.5">
                                          <span className="text-[8.5px] font-bold">Calories</span>
                                          <span className="text-[11.5px] font-extrabold tabular-nums">160</span>
                                        </div>
                                        <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[7.5px] pt-0.5 tabular-nums">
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
                                  <div className="pointer-events-none absolute inset-2 z-10">
                                    <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#236836] rounded-tl-sm" />
                                    <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#236836] rounded-tr-sm" />
                                    <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#236836] rounded-bl-sm" />
                                    <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#236836] rounded-br-sm" />
                                  </div>
                                </div>

                                {/* Extracted Nutrition Result Card */}
                                <div className="bg-white rounded-xl p-2 border border-[#ECEAE3] shadow-[0_2px_8px_rgba(0,0,0,0.03)] space-y-1.5">
                                  <div className="flex items-start justify-between gap-1.5">
                                    <div>
                                      <div className="text-[9.5px] font-bold text-[#192019] leading-snug">
                                        {slide.itemName}
                                      </div>
                                      <div className="text-[7.5px] text-[#5C665C] mt-0.5">
                                        Instant macro extraction ready to save
                                      </div>
                                    </div>
                                    <span className="text-[9.5px] font-bold text-[#1B5E32] tabular-nums shrink-0">
                                      {slide.kcal}
                                    </span>
                                  </div>

                                  <div className="grid grid-cols-4 gap-1 text-center">
                                    <div className="bg-[#F4F7FC] border border-[#E3EAF6] rounded-md py-1">
                                      <div className="text-[6.5px] text-[#3B4454]">Protein</div>
                                      <div className="text-[8.5px] font-bold tabular-nums">{slide.protein}</div>
                                    </div>
                                    <div className="bg-[#FCF7F0] border border-[#F5E8D6] rounded-md py-1">
                                      <div className="text-[6.5px] text-[#4D3F30]">Carbs</div>
                                      <div className="text-[8.5px] font-bold tabular-nums">{slide.carbs}</div>
                                    </div>
                                    <div className="bg-[#FCF4F4] border border-[#F5DFDF] rounded-md py-1">
                                      <div className="text-[6.5px] text-[#523737]">Fat</div>
                                      <div className="text-[8.5px] font-bold tabular-nums">{slide.fat}</div>
                                    </div>
                                    <div className="bg-[#F2F7F2] border border-[#E2ECE2] rounded-md py-1">
                                      <div className="text-[6.5px] text-[#2E4231]">Fiber</div>
                                      <div className="text-[8.5px] font-bold tabular-nums">{slide.fiber}</div>
                                    </div>
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setScanLogged((prev) => ({
                                        ...prev,
                                        [slideKey]: !prev[slideKey],
                                      }));
                                      resetFeatureCycle();
                                    }}
                                    className={`w-full py-1.5 rounded-lg text-[9px] font-semibold transition-all flex items-center justify-center gap-1 ${scanLogged[slideKey]
                                      ? "bg-[#E8F3EB] text-[#1B5E32] border border-[#C3DFCA]"
                                      : "bg-[#1B5E32] text-white hover:bg-[#164D29]"
                                      }`}
                                  >
                                    {scanLogged[slideKey] ? (
                                      <>
                                        <Check className="w-2.5 h-2.5" />
                                        <span>Added to Food Diary</span>
                                      </>
                                    ) : (
                                      <>
                                        <Plus className="w-2.5 h-2.5" />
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

                      {/* Floating Pill Bottom Navigation Bar */}
                      <div className="absolute inset-x-1.5 bottom-1.5 z-10">
                        <div className="bg-white/95 rounded-full px-1 py-0.5 border border-[#E6E5DE] shadow-[0_4px_14px_rgba(0,0,0,0.08)] grid grid-cols-5 items-center text-center">
                          <div className="flex flex-col items-center justify-center py-0.5 rounded-full bg-[#E8F3EB] text-[#1B5E32]">
                            <Home className="w-3 h-3" />
                            <span className="text-[6.5px] font-semibold mt-0.5">Home</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-0.5 rounded-full text-[#6E756E]">
                            <Calendar className="w-3 h-3" />
                            <span className="text-[6.5px] font-medium mt-0.5">Planner</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-0.5 rounded-full text-[#6E756E]">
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
                            <span className="text-[6.5px] font-medium mt-0.5">Activity</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-0.5 rounded-full text-[#6E756E]">
                            <BarChart2 className="w-3 h-3" />
                            <span className="text-[6.5px] font-medium mt-0.5">Progress</span>
                          </div>
                          <div className="flex flex-col items-center justify-center py-0.5 rounded-full text-[#6E756E]">
                            <User className="w-3 h-3" />
                            <span className="text-[6.5px] font-medium mt-0.5">Profile</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    </PhoneShell3D>

                    {/* Live-Synced Borderless Side Notes (1. Active Viewfinder Left Top -> 2. Macro Breakdown Left Lower -> 3. One-Tap Logging Right Lower) */}
                    <div className="mt-4 w-full max-w-[300px] space-y-2.5 sm:mt-0 sm:contents">
                      {/* Note 1 (1st, Left Top): Active Scan Mode */}
                      <div
                        data-testid="scanner-callout-1"
                        data-open={scannerNotesOpen ? "true" : "false"}
                        data-mode={activeScanMode}
                        style={{
                          transitionDelay: scannerNotesOpen && !prefersReducedMotion ? "0ms" : "0ms",
                        }}
                        className={`planner-callout glass-note relative sm:absolute sm:-left-[172px] xl:-left-[184px] sm:top-[64px] z-20 w-full sm:w-[174px] rounded-2xl p-3 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scannerNotesOpen
                          ? "opacity-100 translate-y-0 sm:translate-x-0 scale-100"
                          : "opacity-0 translate-y-2 sm:translate-y-0 sm:translate-x-4 scale-95 pointer-events-none"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute top-1/2 -translate-y-1/2 -right-[6px] w-3 h-3 rotate-45 bg-[#ECF3EB]/60 backdrop-blur-md border-t border-r border-white/80"
                        />
                        <div className="text-[11px] font-semibold text-[#1B4329] tracking-tight">
                          {activeScan.calloutTitle}
                        </div>
                        <p className="mt-1 text-[10.5px] text-[#3E4A3E] leading-snug">
                          {activeScan.calloutBody}
                        </p>
                      </div>

                      {/* Note 2 (2nd, Left Lower): Instant Macro Breakdown */}
                      <div
                        data-testid="scanner-callout-2"
                        data-open={scannerNotesOpen ? "true" : "false"}
                        style={{
                          transitionDelay: scannerNotesOpen && !prefersReducedMotion ? "360ms" : "0ms",
                        }}
                        className={`planner-callout glass-note relative sm:absolute sm:-left-[172px] xl:-left-[184px] sm:bottom-[92px] z-20 w-full sm:w-[176px] rounded-2xl p-3 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scannerNotesOpen
                          ? "opacity-100 translate-y-0 sm:translate-x-0 scale-100"
                          : "opacity-0 translate-y-2 sm:translate-y-0 sm:translate-x-4 scale-95 pointer-events-none"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute top-1/2 -translate-y-1/2 -right-[6px] w-3 h-3 rotate-45 bg-[#ECF3EB]/60 backdrop-blur-md border-t border-r border-white/80"
                        />
                        <div className="text-[11px] font-semibold text-[#1B4329] tracking-tight">
                          Instant Macro Breakdown
                        </div>
                        <div className="mt-0.5 text-[13px] font-bold text-[#192019] tabular-nums leading-tight">
                          {activeScan.kcal}
                        </div>
                        <div
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-full rounded-full overflow-hidden flex gap-0.5"
                        >
                          <span className="flex-[3] bg-[#4B7BEC] rounded-full" />
                          <span className="flex-[4] bg-[#D9822B] rounded-full" />
                          <span className="flex-[2] bg-[#D94E4E] rounded-full" />
                          <span className="flex-1 bg-[#236836] rounded-full" />
                        </div>
                        <div className="mt-1.5 text-[9.5px] font-medium text-[#3E4A3E] tabular-nums">
                          {activeScan.protein} P · {activeScan.carbs} C · {activeScan.fat} F
                        </div>
                      </div>

                      {/* Note 3 (3rd, Right Lower pointed at + Add to Food Diary): One-Tap Logging */}
                      <div
                        data-testid="scanner-callout-3"
                        data-open={scannerNotesOpen ? "true" : "false"}
                        data-logged={activeScanLogged ? "true" : "false"}
                        style={{
                          transitionDelay: scannerNotesOpen && !prefersReducedMotion ? "720ms" : "0ms",
                        }}
                        className={`planner-callout glass-note relative sm:absolute sm:-right-[172px] xl:-right-[184px] sm:bottom-[38px] z-20 w-full sm:w-[176px] rounded-2xl p-3 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scannerNotesOpen
                          ? "opacity-100 translate-y-0 sm:translate-x-0 scale-100"
                          : "opacity-0 translate-y-2 sm:translate-y-0 sm:-translate-x-4 scale-95 pointer-events-none"
                          }`}
                      >
                        <span
                          aria-hidden="true"
                          className="hidden sm:block absolute top-1/2 -translate-y-1/2 -left-[6px] w-3 h-3 rotate-45 bg-[#ECF3EB]/60 backdrop-blur-md border-b border-l border-white/80"
                        />
                        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1B4329] tracking-tight">
                          {activeScanLogged && <Check className="w-3 h-3 text-[#1B5E32] shrink-0" />}
                          <span>{activeScanLogged ? "Saved to Diary" : "One-Tap Food Diary"}</span>
                        </div>
                        <p className="mt-1 text-[10.5px] text-[#3E4A3E] leading-snug">
                          {activeScanLogged
                            ? "Added to today's log — totals update automatically."
                            : "Save any scanned item straight into your daily log without manual typing."}
                        </p>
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
