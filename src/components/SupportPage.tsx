"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

interface FAQItem {
  id: string;
  category: "sync" | "nutrition" | "workouts" | "privacy";
  question: string;
  answer: string;
  tags: string[];
}

const faqList: FAQItem[] = [
  {
    id: "healthkit-sync",
    category: "sync",
    question: "How do I connect Apple Health or Google Health Connect?",
    answer:
      "To connect your biometric sensors, open My NutriFit Ai and navigate to Profile > Settings > Connected Platforms. Tap 'Sync Apple Health' on iOS or 'Sync Health Connect' on Android. You will be prompted by your operating system to grant permissions. My NutriFit Ai requests read access exclusively for Step Count, Active Energy Burned, and Body Weight. We never access unneeded records, and HealthKit telemetry is never used for marketing or disclosed to data brokers.",
    tags: ["apple health", "healthkit", "health connect", "google", "sync", "steps", "calories", "weight"],
  },
  {
    id: "macro-calculation",
    category: "nutrition",
    question: "How is my daily calorie and macro target calculated?",
    answer:
      "My NutriFit Ai computes your baseline targets using the clinically validated Mifflin-St Jeor and Harris-Benedict formulas based on your height, body weight, biological sex, and biological age. These baseline targets adapt based on your activity goals and active caloric expenditure synced from Apple HealthKit or Health Connect. Protein thresholds are prioritized (1.6g to 2.2g per kg of lean mass) to preserve muscle protein synthesis and steady daily energy.",
    tags: ["calories", "macros", "protein", "carbs", "fats", "calculation", "bmr", "target"],
  },
  {
    id: "gut-fodmap-intolerances",
    category: "nutrition",
    question: "How do I manage my gut-friendly food intolerances?",
    answer:
      "Navigate to Profile > Dietary Preferences > Digestive Intolerances. Here you can toggle the Monash University Low-FODMAP protocol and select specific digestive sensitivities (e.g., Fructans, GOS, Excess Fructose, Lactose, Polyols, or Histamine). When enabled, your daily meal plans automatically exclude high-fermentative trigger foods and suggest bioavailable whole-food substitutes, such as swapping garlic for cold-pressed garlic-infused olive oil and stone fruits for antioxidant-rich wild blueberries.",
    tags: ["gut", "fodmap", "bloating", "intolerances", "allergies", "digestion", "fructans", "polyols", "monash"],
  },
  {
    id: "account-data-deletion",
    category: "privacy",
    question: "How do I delete my account and all personal data?",
    answer:
      "In compliance with Apple App Store Guideline 5.1.1(v) and GDPR Article 17, you can irreversibly delete your account at any time directly inside the app. Open My NutriFit Ai > Profile > Settings > Account Security & Data Governance > Delete Account. Upon confirming with your device passcode or biometrics, an automated cloud script executes immediately: your Firebase Auth credentials, Cloud Firestore profile documents, all logged meals, and historical biometric traces are permanently and cryptographically purged within 60 seconds.",
    tags: ["delete", "account", "privacy", "data deletion", "gdpr", "purge", "erase"],
  },
  {
    id: "musclewiki-workouts",
    category: "workouts",
    question: "How does AI Fitness & Workout Guidance powered by MuscleWiki work?",
    answer:
      "My NutriFit Ai integrates the official MuscleWiki exercise library to provide step-by-step form mechanics, video demonstrations, and anatomical target maps. The app recommends specific compound movements (e.g., Romanian Deadlifts, Bulgarian Split Squats, Neutral Rows) tailored to your workout schedule to build lean strength and support healthy body composition.",
    tags: ["musclewiki", "workouts", "strength", "exercises", "hypertrophy", "training", "fitness"],
  },
  {
    id: "data-export",
    category: "privacy",
    question: "Can I export my nutrition and biometric data?",
    answer:
      "Yes. You retain full sovereignty over your health ledger. Navigate to Profile > Settings > Account Security > Export Health Data. My NutriFit Ai will generate a comprehensive, machine-readable JSON or CSV archive containing your meal histories, macro breakdowns, and synchronized biometric logs within minutes.",
    tags: ["export", "download", "csv", "json", "portability", "data"],
  },
];

const topics = [["all","All topics"], ["sync","Health sync"], ["nutrition","Nutrition"], ["workouts","Workouts"], ["privacy","Privacy"]] as const;
const supportEmail = "support@mynutrifitai.com";

export default function SupportPage() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const search = query.trim().toLowerCase();
  const results = faqList.filter((faq) =>
    (topic === "all" || topic === faq.category) &&
    [faq.question, faq.answer, ...faq.tags].some((text) => text.toLowerCase().includes(search))
  );

  function composeEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = "MyNutriFitAI support — " + data.get("category");
    const body = [data.get("message"), "", "From: " + data.get("name"), "Reply to: " + data.get("email"), "Device: " + data.get("device")].join("\n");
    window.location.href = "mailto:" + supportEmail + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  return (
    <main className="wrap support-page">
      <div className="page-heading"><h1>How can we help?</h1><p>Find an answer below or <a href="#contact">contact the team</a>.</p></div>
      <div className="support-layout">
        <section aria-labelledby="questions">
          <h2 id="questions">Common questions</h2>
          <label className="field-label">Search questions<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try “meal planning” or “privacy”" /></label>
          <div className="filter-links" role="group" aria-label="Filter by topic">{topics.map(([key,name]) => <button key={key} type="button" aria-pressed={topic === key} onClick={() => setTopic(key)}>{name}</button>)}</div>
          {results.map((faq) => <details className="faq" key={faq.id}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
          {results.length === 0 && <p role="status">No matching questions. <button className="text-link" type="button" onClick={() => {setQuery(""); setTopic("all");}}>Show all questions</button></p>}
          <div className="footer-links support-legal"><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of service</Link></div>
        </section>
        <section id="contact" className="contact-panel">
          <h2>Contact support</h2><p>This form opens a draft in your email app. You can also write directly to <a href={"mailto:" + supportEmail}>{supportEmail}</a>.</p>
          <form onSubmit={composeEmail}>
            <label>Your name<input name="name" autoComplete="name" required /></label>
            <label>Your email<input name="email" autoComplete="email" type="email" required /></label>
            <div className="form-pair">
              <label>Topic<select name="category">{["General question","App launch","Shop","Health sync","Meal planning","Workouts","Account and data","Billing"].map((item) => <option key={item}>{item}</option>)}</select></label>
              <label>Device<select name="device">{["Website","iOS","Android","Other"].map((item) => <option key={item}>{item}</option>)}</select></label>
            </div>
            <label>Message<textarea rows={4} name="message" required /></label>
            <button className="primary-link" type="submit">Open email draft ↗</button>
          </form>
        </section>
      </div>
    </main>
  );
}
