"use client";

import { useState } from "react";
import Image from "next/image";
import PhoneMockup from "./PhoneMockup";

type ScanModeKey = "food" | "barcode" | "nutrition";

const scanModes: {
  key: ScanModeKey;
  title: string;
  shortLabel: string;
  description: string;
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
    description:
      "Snap any homemade plate or restaurant dish to estimate portions, calories, protein, carbs, fat, and fiber.",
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
    description:
      "Point at any packaged bottle, snack, or pantry barcode to load exact serving sizes and macro breakdowns.",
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
    description:
      "Read any printed Nutrition Facts panel directly from bottles, imported groceries, or homemade wraps.",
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
      },
      {
        slot: "Lunch",
        kcal: "947 kcal",
        dish: "Chana Dal with Jeera Brown Rice & Bhindi",
        macros: "51g P · 126g C · 26g F",
      },
      {
        slot: "Dinner",
        kcal: "811 kcal",
        dish: "Vegetable Dal Khichdi with Roasted Papad",
        macros: "43g P · 109g C · 22g F",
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
      },
      {
        slot: "Lunch",
        kcal: "980 kcal",
        dish: "Grilled Chicken Breast, Brown Rice & Stir-Fry Greens",
        macros: "62g P · 112g C · 26g F",
      },
      {
        slot: "Dinner",
        kcal: "860 kcal",
        dish: "Wild Salmon Bowl with Roasted Sweet Potato",
        macros: "52g P · 94g C · 25g F",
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
      },
      {
        slot: "Lunch",
        kcal: "1,040 kcal",
        dish: "Rajma Masala with Jeera Rice & Avocado Salad",
        macros: "46g P · 138g C · 32g F",
      },
      {
        slot: "Dinner",
        kcal: "920 kcal",
        dish: "Avocado, Soft Eggs & Whole-Grain Sourdough",
        macros: "42g P · 92g C · 38g F",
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
      },
      {
        slot: "Lunch",
        kcal: "780 kcal",
        dish: "Seasonal Melon, Green Grapes & Walnut Platter",
        macros: "36g P · 94g C · 24g F",
      },
      {
        slot: "Dinner",
        kcal: "690 kcal",
        dish: "Poached Eggs, Sliced Avocado & Artisan Toast",
        macros: "38g P · 64g C · 28g F",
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
      },
      {
        slot: "Lunch",
        kcal: "860 kcal",
        dish: "Herb Chicken, Quinoa & Crisp Fruit Medley",
        macros: "48g P · 106g C · 22g F",
      },
      {
        slot: "Dinner",
        kcal: "740 kcal",
        dish: "Soft-Boiled Eggs, Avocado & Cherry Tomato Plate",
        macros: "40g P · 72g C · 26g F",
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
      },
      {
        slot: "Lunch",
        kcal: "760 kcal",
        dish: "Soothing Sous-Vide Poultry, Grapes & Melon Bowl",
        macros: "44g P · 92g C · 18g F",
      },
      {
        slot: "Dinner",
        kcal: "680 kcal",
        dish: "Slow-Fermented Sourdough, Eggs & Ripe Avocado",
        macros: "36g P · 68g C · 24g F",
      },
    ],
  },
];

const previews = ["Meal planner", "Food log", "Movement", "App tour"] as const;
type Preview = (typeof previews)[number];

export default function BentoGrid() {
  const [preview, setPreview] = useState<Preview>("Meal planner");
  const [goal, setGoal] = useState<GoalKey>("healthy-eating");
  const [day, setDay] = useState("9");
  const [plannerTab, setPlannerTab] = useState<PlannerTabKey>("for-you");
  const [scanMode, setScanMode] = useState<ScanModeKey>("food");
  const [logged, setLogged] = useState<Partial<Record<ScanModeKey, boolean>>>({});
  const plan = goalPlans.find((item) => item.key === goal)!;
  const currentDay = plannerWeekDays.find((item) => item.date === day)!;
  const scan = scanModes.find((item) => item.key === scanMode)!;

  return (
    <section id="features" className="preview-section">
      <div className="wrap">
        <div className="section-heading"><h2>Inside the app</h2></div>
        <div className="preview-nav" role="group" aria-label="Choose a preview">
          {previews.map((item) => <button key={item} type="button" aria-pressed={preview === item} onClick={() => setPreview(item)}>{item}</button>)}
        </div>
        {preview === "Meal planner" && (
          <div className="preview-layout">
            <div className="preview-intro">
              <h3>Plan your week.</h3>
              <p>Choose a goal and explore a sample menu, from the first meal of the day to the last.</p>
              <label>Meal plan goal
                <select value={goal} onChange={(event) => setGoal(event.target.value as GoalKey)}>
                  {goalPlans.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
                </select>
              </label>
            </div>
            <div className="sample-panel">
              <div className="mini-nav" role="group" aria-label="Planner view">
                {([["plan","Plan"], ["for-you","For you"], ["previous","Previous"]] as const).map(([key,label]) =>
                  <button type="button" key={key} aria-pressed={plannerTab === key} onClick={() => setPlannerTab(key)}>{label}</button>)}
              </div>
              <div className="week" role="group" aria-label="Choose a day">
                {plannerWeekDays.map((item) => <button type="button" key={item.date} aria-pressed={day === item.date} onClick={() => setDay(item.date)}>{item.label}<b>{item.date}</b></button>)}
              </div>
              <h4>{plannerTab === "previous" ? "Previously logged meals" : plannerTab === "plan" ? currentDay.title.replace("Meals","Plan") : currentDay.title}</h4>
              {plan.meals.map((meal) => <div className="meal-row" key={meal.slot}><div><small>{meal.slot}</small><strong>{meal.dish}</strong></div><span>{meal.kcal}</span></div>)}
              <p className="panel-note">Sample menu · {plan.kcalTarget} kcal daily target</p>
            </div>
          </div>
        )}
        {preview === "Food log" && (
          <div className="preview-layout">
            <div className="preview-intro"><h3>Log a meal.</h3><p>Try a sample food, barcode, or nutrition label to see what goes into a food log.</p></div>
            <div className="sample-panel">
              <div className="mini-nav" role="group" aria-label="Sample scan type">{scanModes.map((item) => <button key={item.key} type="button" aria-pressed={scanMode === item.key} onClick={() => setScanMode(item.key)}>{item.shortLabel}</button>)}</div>
              <h4>{scan.itemName}</h4><p className="scan-energy">{scan.kcal}</p>
              <dl className="nutrients">{[["Protein",scan.protein],["Carbs",scan.carbs],["Fat",scan.fat],["Fibre",scan.fiber]].map(([name,value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
              <button type="button" className="primary-link" aria-pressed={Boolean(logged[scanMode])} onClick={() => setLogged({...logged, [scanMode]: !logged[scanMode]})}>{logged[scanMode] ? "Remove from sample log" : "Add to sample log"}</button>
            </div>
          </div>
        )}
        {preview === "Movement" && (
          <div className="preview-layout"><div className="preview-intro"><h3>Make time to move.</h3><p>Explore steps, workouts, and activity alongside your meals in the app tour.</p><button type="button" className="text-link" onClick={() => setPreview("App tour")}>Open the app tour →</button></div>
            <div className="movement-photo"><Image src="/workout-guidance.jpg" alt="A person training with dumbbells" fill sizes="(max-width: 720px) 92vw, 50vw" /></div></div>
        )}
        <div hidden={preview !== "App tour"}><div className="preview-layout"><div className="preview-intro"><h3>Try a sample day.</h3><p>Tap a meal to log it, or use the menu in the phone preview to explore your planner, activity, and progress.</p></div><div className="phone-panel"><PhoneMockup /></div></div></div>
      </div>
    </section>
  );
}
