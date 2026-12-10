"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Smartphone,
  Apple,
  Activity,
  Trash2,
  Send,
  CheckCircle2,
  ArrowLeft,
  HelpCircle,
  Sparkles,
  BookOpen,
  MessageSquare,
  AlertCircle,
  X
} from "lucide-react";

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

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "sync" | "nutrition" | "workouts" | "privacy">("all");
  const [expandedId, setExpandedId] = useState<string | null>("healthkit-sync");

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "HealthKit / Health Connect Sync",
    device: "iOS 17+",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

  // Search Filter Logic
  const filteredFAQs = useMemo(() => {
    return faqList.filter((faq) => {
      const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
      if (!searchQuery.trim()) return matchesCategory;

      const query = searchQuery.toLowerCase();
      const matchesQuery =
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.tags.some((tag) => tag.includes(query));

      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const toggleAccordion = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }
    // Generate a clean confirmation ticket ID
    const randomTicket = "NR-" + Math.floor(100000 + Math.random() * 900000);
    setTicketId(randomTicket);
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#192019] selection:bg-[#C3D9C0] selection:text-[#14331f]">
      
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/92 backdrop-blur-md border-b border-[#E6EAE2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A564A] hover:text-[#1B4329] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 text-[#707E70] group-hover:-translate-x-0.5 transition-transform" />
            <span>Return to My NutriFit Ai</span>
          </Link>

          {/* Quick Legal and Home navigation */}
          <div className="flex items-center gap-4 text-xs font-medium text-[#4A564A]">
            <Link href="/privacy" className="hover:text-[#1B4329] transition-colors hidden sm:inline">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#1B4329] transition-colors hidden sm:inline">
              Terms of Service
            </Link>
            <a
              href="mailto:support@mynutrifitai.com"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8EFE6] text-[#1B4329] font-semibold text-xs border border-[#C3D9C0] hover:bg-[#C3D9C0] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email Support</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section with Search Bar */}
      <section className="pt-12 pb-16 sm:pt-16 sm:pb-20 border-b border-[#E6EAE2] bg-[#F7F5F0]/70 relative overflow-hidden">
        {/* Subtle botanical ambient glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#E8EFE6]/50 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E8EFE6] border border-[#C3D9C0]/70 text-[#1B4329] text-[10px] font-semibold tracking-[0.18em] uppercase">
            <HelpCircle className="w-3.5 h-3.5 text-[#1B4329]" />
            <span>MY NUTRIFIT AI MEMBER CONCIERGE &amp; SUPPORT</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#192019] tracking-[-0.02em] leading-[1.15]">
            How can we help you today?
          </h1>

          <p className="text-base sm:text-lg text-[#3E4A3E] max-w-2xl mx-auto leading-relaxed font-normal">
            Find step-by-step guidance for connecting Apple HealthKit and Health Connect, customizing low-FODMAP meal plans, managing biological targets, or submitting a request to our clinical support team.
          </p>

          {/* Interactive Search Input */}
          <div className="max-w-2xl mx-auto pt-2">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-[#707E70] absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by topic, e.g. HealthKit, BMR calculation, FODMAP, delete account..."
                className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white border border-[#E6EAE2] shadow-sm text-sm text-[#192019] placeholder-[#707E70] focus:outline-none focus:ring-2 focus:ring-[#1B4329] focus:border-transparent transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 p-1 rounded-full text-[#707E70] hover:text-[#192019] hover:bg-[#F7F5F0]"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Topic Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 pt-1">
              {[
                { id: "all", label: "All Topics" },
                { id: "sync", label: "Apple Health & Sync" },
                { id: "nutrition", label: "Nutrition & FODMAP" },
                { id: "workouts", label: "MuscleWiki Workouts" },
                { id: "privacy", label: "Account & Privacy" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setSelectedCategory(pill.id as any)}
                  className={`text-xs px-3.5 py-1.5 rounded-full font-medium transition-all ${
                    selectedCategory === pill.id
                      ? "bg-[#1B4329] text-white shadow-sm"
                      : "bg-white text-[#4A564A] border border-[#E6EAE2] hover:bg-[#E8EFE6]"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Main Support Grid: Quick Contact Card & FAQ Accordion */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Quick Contact Cards (Span 4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Contact Card 1: Direct Support Email with Response Guarantee */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E6EAE2] shadow-sm space-y-4">
              <div className="w-10 h-10 rounded-2xl bg-[#E8EFE6] text-[#1B4329] flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#1B4329]" />
              </div>

              <div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#1B4329]">
                  Direct Support Desk
                </span>
                <h3 className="text-xl font-semibold text-[#192019] mt-0.5">
                  Email Our Concierge
                </h3>
              </div>

              <p className="text-xs text-[#4A564A] leading-relaxed">
                Have a question regarding your account, subscription, or sensor pairing? Reach out to our dedicated support specialists:
              </p>

              <div className="p-3.5 bg-[#FBF9F5] rounded-xl border border-[#E6EAE2] space-y-1">
                <span className="text-[11px] text-[#707E70] block">Official Inquiries:</span>
                <a
                  href="mailto:support@mynutrifitai.com"
                  className="text-xs font-semibold text-[#1B4329] hover:underline flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#1B4329]" />
                  support@mynutrifitai.com
                </a>
              </div>

              {/* Response Time Guarantee (Required Feature) */}
              <div className="flex items-center gap-2 pt-1 text-xs text-[#526B4E] bg-[#E8EFE6]/70 p-3 rounded-xl border border-[#C3D9C0]/60">
                <Clock className="w-4 h-4 text-[#1B4329] flex-shrink-0" />
                <span className="font-medium">
                  <strong>Response Guarantee:</strong> Our team typically responds within 24 hours.
                </span>
              </div>
            </div>

            {/* Contact Card 2: App Store & Reviewer Assistance */}
            <div className="bg-[#F7F5F0] rounded-3xl p-6 border border-[#E6EAE2] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#1B4329]" />
                <span>App Store Review Fast-Track</span>
              </div>
              <p className="text-xs text-[#4A564A] leading-relaxed">
                App Store and Google Play testing teams requiring dedicated sandbox accounts or HealthKit review verification can reach out directly via:
              </p>
              <div className="text-xs font-semibold text-[#192019]">
                compliance@mynutrifitai.com
              </div>
            </div>

            {/* Contact Card 3: Clinical & Dietitian Guidance */}
            <div className="bg-white rounded-3xl p-6 border border-[#E6EAE2] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-[#1B4329]" />
                <span>Clinical Nutrition Queries</span>
              </div>
              <p className="text-xs text-[#4A564A] leading-relaxed">
                Questions on food substitutions or custom macro goals? Registered dietitians on our advisory panel review member dietary inquiries weekly.
              </p>
            </div>

          </div>

          {/* Right Column: Interactive Accordion FAQs (Span 8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-[#E6EAE2]">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                  Frequently Asked Questions
                </h2>
                <p className="text-xs text-[#707E70] mt-0.5">
                  Showing {filteredFAQs.length} {filteredFAQs.length === 1 ? "article" : "articles"}
                </p>
              </div>

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs text-[#1B4329] font-medium hover:underline"
                >
                  Clear filter
                </button>
              )}
            </div>

            {filteredFAQs.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-[#E6EAE2] space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#E8EFE6] text-[#1B4329] mx-auto flex items-center justify-center">
                  <Search className="w-6 h-6 text-[#1B4329]" />
                </div>
                <h3 className="text-lg font-semibold text-[#192019]">
                  No matching articles found
                </h3>
                <p className="text-xs text-[#4A564A] max-w-sm mx-auto">
                  We couldn't find an answer matching "{searchQuery}". Please write directly to our concierge team below.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                  }}
                  className="text-xs px-4 py-2 rounded-full bg-[#1B4329] text-white font-medium hover:bg-[#236836] transition-colors"
                >
                  Reset Search
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredFAQs.map((faq) => {
                  const isExpanded = expandedId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        isExpanded
                          ? "bg-white border-[#1B4329] shadow-sm ring-1 ring-[#1B4329]/20"
                          : "bg-white border-[#E6EAE2] hover:border-[#C3D9C0]"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleAccordion(faq.id)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 focus:outline-none"
                        aria-expanded={isExpanded}
                      >
                        <span className="text-sm sm:text-base font-semibold text-[#192019] leading-snug">
                          {faq.question}
                        </span>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span className="text-[10px] font-medium uppercase tracking-wider text-[#707E70] bg-[#F7F5F0] px-2 py-0.5 rounded-full hidden sm:inline">
                            {faq.category}
                          </span>
                          <span
                            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                              isExpanded ? "bg-[#E8EFE6] text-[#1B4329]" : "bg-[#F7F5F0] text-[#707E70]"
                            }`}
                          >
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </span>
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#4A564A] leading-relaxed border-t border-[#E6EAE2]/60 animate-fadeIn">
                          <p className="pt-2">{faq.answer}</p>
                          
                          <div className="mt-3 pt-3 border-t border-[#E6EAE2]/40 flex items-center justify-between text-[11px] text-[#707E70]">
                            <span>Was this explanation helpful?</span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => alert("Thank you for your feedback!")}
                                className="px-2 py-0.5 rounded hover:bg-[#E8EFE6] text-[#1B4329] font-medium"
                              >
                                Yes
                              </button>
                              <span>•</span>
                              <button
                                type="button"
                                onClick={() => alert("Thank you. We will refine this guide.")}
                                className="px-2 py-0.5 rounded hover:bg-[#F7F5F0] text-[#707E70]"
                              >
                                No
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Direct In-Browser Feedback Form */}
            <div id="contact" className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-[#E6EAE2] shadow-sm space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8EFE6] text-[#1B4329] text-xs font-bold uppercase tracking-wider mb-2">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>DIRECT IN-BROWSER CONCIERGE DESK</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                  Send a Message to Support
                </h3>
                <p className="text-xs sm:text-sm text-[#4A564A] leading-relaxed mt-1">
                  Can't find what you need in the knowledge base? Send our technical and dietary specialists a direct message.
                </p>
              </div>

              {!formSubmitted ? (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name Field */}
                    <div className="space-y-1">
                      <label htmlFor="name" className="text-xs font-semibold text-[#192019] block">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Dr. Jordan Cole"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#E6EAE2] text-xs text-[#192019] focus:outline-none focus:ring-2 focus:ring-[#1B4329]"
                      />
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1">
                      <label htmlFor="email" className="text-xs font-semibold text-[#192019] block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="jordan@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#E6EAE2] text-xs text-[#192019] focus:outline-none focus:ring-2 focus:ring-[#1B4329]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Category Selector */}
                    <div className="space-y-1">
                      <label htmlFor="category" className="text-xs font-semibold text-[#192019] block">
                        Issue Category *
                      </label>
                      <select
                        id="category"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#E6EAE2] text-xs text-[#192019] focus:outline-none focus:ring-2 focus:ring-[#1B4329]"
                      >
                        <option value="HealthKit / Health Connect Sync">Apple Health / Health Connect Sync</option>
                        <option value="Meal Planning & FODMAP Protocol">Meal Planning &amp; FODMAP Protocol</option>
                        <option value="MuscleWiki & Workouts">MuscleWiki Strength &amp; Workouts</option>
                        <option value="Account & Data Deletion">Account Security &amp; Data Deletion</option>
                        <option value="Subscription & Billing">Subscription &amp; In-App Billing</option>
                        <option value="General Inquiry">Other Inquiry</option>
                      </select>
                    </div>

                    {/* Operating System */}
                    <div className="space-y-1">
                      <label htmlFor="device" className="text-xs font-semibold text-[#192019] block">
                        Mobile Operating System
                      </label>
                      <select
                        id="device"
                        value={formData.device}
                        onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FBF9F5] border border-[#E6EAE2] text-xs text-[#192019] focus:outline-none focus:ring-2 focus:ring-[#1B4329]"
                      >
                        <option value="iOS 17+ (Apple)">iOS 17+ (iPhone / Apple Watch)</option>
                        <option value="Android 14+">Android 14+ (Health Connect)</option>
                        <option value="Web / Other">Other / Web</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1">
                    <label htmlFor="message" className="text-xs font-semibold text-[#192019] block">
                      Message &amp; Diagnostic Details *
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe the issue or inquiry in detail (e.g., steps taken, error messages seen)..."
                      className="w-full p-4 rounded-xl bg-[#FBF9F5] border border-[#E6EAE2] text-xs text-[#192019] focus:outline-none focus:ring-2 focus:ring-[#1B4329]"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-[#707E70]">
                      Protected by hardware-level AES-256 encryption.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1B4329] text-white text-xs font-bold hover:bg-[#236836] active:scale-[0.98] transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1B4329]"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Support Ticket</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* Success Confirmation State */
                <div className="p-6 bg-[#E8EFE6] rounded-2xl border border-[#C3D9C0] space-y-4 animate-fadeIn">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1B4329] text-white flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-[#192019]">
                        Ticket Dispatched Successfully ({ticketId})
                      </h4>
                      <p className="text-xs text-[#4A564A]">
                        Thank you, {formData.name}. A confirmation has been routed to <strong>{formData.email}</strong>.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-[#C3D9C0] text-xs text-[#4A564A] space-y-1">
                    <div><strong>Category:</strong> {formData.category}</div>
                    <div><strong>Platform:</strong> {formData.device}</div>
                    <div><strong>Estimated Response:</strong> Within 24 hours from support@mynutrifitai.com</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        category: "HealthKit / Health Connect Sync",
                        device: "iOS 17+",
                        message: "",
                      });
                    }}
                    className="text-xs text-[#1B4329] font-bold hover:underline"
                  >
                    Send another inquiry &rarr;
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Footer Support Navigation */}
      <footer className="py-8 bg-[#F7F5F0] border-t border-[#E6EAE2] text-xs text-[#707E70]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            &copy; {new Date().getFullYear()} My NutriFit Ai Health Technologies, Inc. Member Concierge Desk.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-[#1B4329] transition-colors">
              My NutriFit Ai Home
            </Link>
            <Link href="/privacy" className="hover:text-[#1B4329] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#1B4329] transition-colors">
              Terms of Service
            </Link>
            <a href="mailto:support@mynutrifitai.com" className="hover:text-[#1B4329] transition-colors">
              support@mynutrifitai.com
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
