"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Shield,
  ShieldCheck,
  Printer,
  Download,
  Calendar,
  Lock,
  Smartphone,
  Trash2,
  Mail,
  ChevronRight,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
  Sparkles,
  Server,
  Layers,
  Heart
} from "lucide-react";

interface LegalDocumentProps {
  initialTab?: "privacy" | "terms";
}

export default function LegalDocument({ initialTab = "privacy" }: LegalDocumentProps) {
  const [activeTab, setActiveTab] = useState<"privacy" | "terms">(initialTab);
  const [activeSection, setActiveSection] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState(false);

  // Table of Contents for Privacy Policy
  const privacyTOC = [
    { id: "overview", label: "1. Overview & Fiduciary Philosophy" },
    { id: "data-collected", label: "2. Personal & Health Data Collected" },
    { id: "healthkit-disclosures", label: "3. Apple HealthKit & Health Connect Disclosures" },
    { id: "third-party", label: "4. Third-Party Services & Technical Architecture" },
    { id: "account-deletion", label: "5. Permanent Account & Data Deletion" },
    { id: "cryptographic-security", label: "6. Security Architecture & Encryption" },
    { id: "user-rights", label: "7. Your Rights (GDPR, CCPA/CPRA)" },
    { id: "contact-officer", label: "8. Data Protection Officer & Inquiries" },
  ];

  // Table of Contents for Terms of Service
  const termsTOC = [
    { id: "terms-acceptance", label: "1. Acceptance of Terms" },
    { id: "medical-disclaimer", label: "2. Clinical & Medical Disclaimer" },
    { id: "account-security", label: "3. Account Eligibility & Security" },
    { id: "content-licensing", label: "4. Intellectual Property & Exercise Library" },
    { id: "subscription-billing", label: "5. Subscriptions & Billing" },
    { id: "limitation-liability", label: "6. Limitation of Liability" },
    { id: "governing-law", label: "7. Governing Law & Dispute Resolution" },
  ];

  const currentTOC = activeTab === "privacy" ? privacyTOC : termsTOC;

  // ScrollSpy to highlight active section in sticky sidebar
  useEffect(() => {
    const handleScroll = () => {
      const sections = currentTOC.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(currentTOC[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentTOC, activeTab]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    // In modern browsers, window.print() provides "Save as PDF" destination
    window.print();
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#192019] selection:bg-[#C3D9C0] selection:text-[#14331f]">
      
      {/* Top Banner & Header Bar */}
      <header className="sticky top-0 z-40 bg-[#FBF9F5]/92 backdrop-blur-md border-b border-[#E6EAE2] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#4A564A] hover:text-[#1B4329] transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 text-[#707E70] group-hover:-translate-x-0.5 transition-transform" />
            <span>Return to My NutriFit Ai</span>
          </Link>

          {/* Tab Switcher */}
          <div className="inline-flex p-1 bg-[#F7F5F0] rounded-full border border-[#E6EAE2]">
            <button
              type="button"
              onClick={() => {
                setActiveTab("privacy");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeTab === "privacy"
                  ? "bg-[#1B4329] text-white shadow-sm"
                  : "text-[#4A564A] hover:text-[#192019]"
              }`}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("terms");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                activeTab === "terms"
                  ? "bg-[#1B4329] text-white shadow-sm"
                  : "text-[#4A564A] hover:text-[#192019]"
              }`}
            >
              Terms of Service
            </button>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#E6EAE2] text-xs font-medium text-[#4A564A] hover:text-[#1B4329] hover:border-[#C3D9C0] transition-all shadow-sm"
              title="Print document"
            >
              <Printer className="w-3.5 h-3.5 text-[#1B4329]" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadPDF}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1B4329] text-white text-xs font-semibold hover:bg-[#236836] transition-all shadow-sm"
              title="Save as PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download PDF</span>
            </button>
          </div>

        </div>
      </header>

      {/* Hero Document Header */}
      <section className="pt-10 pb-8 sm:pt-14 sm:pb-12 border-b border-[#E6EAE2] bg-[#F7F5F0]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-4">
            
            {/* Regulatory Verified Pill & Date */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8EFE6] border border-[#C3D9C0] text-[#1B4329] text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1B4329]" />
                Apple &amp; Google Play Review Verified
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E6EAE2] text-[#4A564A] text-xs font-medium">
                <Calendar className="w-3.5 h-3.5 text-[#707E70]" />
                Last Updated: November 2026
              </span>
              <span className="text-xs text-[#707E70] font-medium tabular-nums">
                Version 2.4 • Effective November 1, 2026
              </span>
            </div>

            {/* Document Title */}
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#192019] tracking-tight leading-tight">
              {activeTab === "privacy"
                ? "My NutriFit Ai Privacy Policy & Health Data Governance"
                : "My NutriFit Ai Terms of Service & Clinical Boundaries"}
            </h1>

            {/* Document Subhead */}
            <p className="text-sm sm:text-base text-[#4A564A] leading-relaxed max-w-3xl">
              {activeTab === "privacy"
                ? "A legally binding, human-readable covenant governing personal biometrics, Apple HealthKit telemetry, Google Health Connect integration, and cryptographic data deletion."
                : "The binding legal agreement setting forth member rights, clinical limitations, exercise content licensing, and acceptable use boundaries for the My NutriFit Ai mobile application."}
            </p>

            {/* Summary Highlights */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#526B4E]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1B4329]" />
                Zero third-party advertising trackers
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1B4329]" />
                Zero data broker disclosure
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#1B4329]" />
                1-Click complete cloud account erasure
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* Main Layout: Sticky Sidebar TOC + Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Sticky Sidebar Table of Contents (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 no-print">
            <div className="sticky top-24 space-y-6">
              
              <div className="bg-white rounded-2xl p-5 border border-[#E6EAE2] shadow-sm">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6EAE2]">
                  <span className="text-[11px] uppercase tracking-wider text-[#707E70] font-semibold flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5 text-[#1B4329]" />
                    Table of Contents
                  </span>
                  <span className="text-[10px] text-[#707E70] tabular-nums">
                    {currentTOC.length} Sections
                  </span>
                </div>

                <nav className="space-y-1">
                  {currentTOC.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          const el = document.getElementById(item.id);
                          if (el) {
                            el.scrollIntoView({ behavior: "smooth", block: "start" });
                            setActiveSection(item.id);
                          }
                        }}
                        className={`block text-xs py-2 px-3 rounded-xl transition-all leading-snug ${
                          isActive
                            ? "bg-[#E8EFE6] text-[#1B4329] font-bold border-l-2 border-[#1B4329] pl-2.5"
                            : "text-[#4A564A] hover:bg-[#F7F5F0] hover:text-[#192019]"
                        }`}
                      >
                        {item.label}
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Data Protection Officer Quick Card */}
              <div className="bg-[#E8EFE6]/60 rounded-2xl p-4 border border-[#C3D9C0]/70 text-xs space-y-2">
                <span className="font-semibold text-[#1B4329] block">
                  Data Protection Officer
                </span>
                <p className="text-[#4A564A] leading-relaxed text-[11px]">
                  Direct questions regarding your biometric rights or request full cryptographic ledger deletion:
                </p>
                <a
                  href="mailto:support@mynutrifitai.com"
                  className="text-xs font-semibold text-[#1B4329] hover:underline flex items-center gap-1 pt-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  support@mynutrifitai.com
                </a>
              </div>

            </div>
          </aside>

          {/* Legal Text Content Body */}
          <main className="lg:col-span-8 xl:col-span-9 space-y-12 legal-content">

            {activeTab === "privacy" ? (
              /* ================= PRIVACY POLICY CONTENT ================= */
              <div className="space-y-12">
                
                {/* SECTION 1: Overview */}
                <section id="overview" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Shield className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 1</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    1. Overview &amp; Fiduciary Health Data Philosophy
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    My NutriFit Ai Health Technologies, Inc. ("<strong>My NutriFit Ai</strong>", "<strong>we</strong>", "<strong>us</strong>", or "<strong>our</strong>") develops the My NutriFit Ai mobile application for iOS and Android. We treat your metabolic metrics, dietary logs, and physiological readings as strictly confidential, fiduciary property.
                  </p>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    This Privacy Policy articulates with clinical precision the categories of personal data we collect, how that data is processed solely for your individualized nutrition and fitness protocol, and the cryptographic mechanisms that empower you to retain complete sovereignty over your information.
                  </p>
                  <div className="p-4 bg-[#F7F5F0] rounded-2xl border border-[#E6EAE2] text-xs text-[#192019] space-y-1">
                    <strong className="font-bold">Core Covenant:</strong> We will never sell, lease, monetize, license, or disclose your personal data, activity logs, or dietary logs to third-party data brokers, advertising networks, or healthcare insurers.
                  </div>
                </section>

                {/* SECTION 2: Data Collected */}
                <section id="data-collected" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Layers className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 2</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    2. Personal &amp; Health Data Collected
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    In order to deliver personalized daily meal planning, low-FODMAP gut protection, and skeletal muscle exercise guidance, My NutriFit Ai collects and processes the following discrete data categories:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {/* Item A */}
                    <div className="bg-[#FBF9F5] p-5 rounded-2xl border border-[#E6EAE2] space-y-2">
                      <div className="flex items-center gap-2 font-semibold text-base text-[#192019]">
                        <span className="w-6 h-6 rounded-full bg-[#E8EFE6] text-[#1B4329] text-xs flex items-center justify-center font-bold">A</span>
                        Account Credentials
                      </div>
                      <p className="text-xs text-[#4A564A] leading-relaxed">
                        Collected via <strong>Sign in with Apple</strong> or <strong>Google Sign-In</strong>. Includes your verified legal name, primary authentication identifier, and email address (supporting Apple's private relay masked email service).
                      </p>
                    </div>

                    {/* Item B */}
                    <div className="bg-[#FBF9F5] p-5 rounded-2xl border border-[#E6EAE2] space-y-2">
                      <div className="flex items-center gap-2 font-semibold text-base text-[#192019]">
                        <span className="w-6 h-6 rounded-full bg-[#E8EFE6] text-[#1B4329] text-xs flex items-center justify-center font-bold">B</span>
                        Biometric &amp; Anthropometric Logs
                      </div>
                      <p className="text-xs text-[#4A564A] leading-relaxed">
                        Body weight, height, estimated biological age, and biological sex/gender. These parameters are required to compute Harris-Benedict basal metabolic rates (BMR) and skeletal muscle maintenance thresholds.
                      </p>
                    </div>

                    {/* Item C */}
                    <div className="bg-[#FBF9F5] p-5 rounded-2xl border border-[#E6EAE2] space-y-2">
                      <div className="flex items-center gap-2 font-semibold text-base text-[#192019]">
                        <span className="w-6 h-6 rounded-full bg-[#E8EFE6] text-[#1B4329] text-xs flex items-center justify-center font-bold">C</span>
                        Dietary Preferences &amp; Gut Logs
                      </div>
                      <p className="text-xs text-[#4A564A] leading-relaxed">
                        Nutritional goals, self-reported food sensitivities (gluten, lactose, histamine), Monash Low-FODMAP triggers (fructans, polyols), logged meal descriptions, and optional food photographs.
                      </p>
                    </div>

                    {/* Item D */}
                    <div className="bg-[#FBF9F5] p-5 rounded-2xl border border-[#E6EAE2] space-y-2">
                      <div className="flex items-center gap-2 font-semibold text-base text-[#192019]">
                        <span className="w-6 h-6 rounded-full bg-[#E8EFE6] text-[#1B4329] text-xs flex items-center justify-center font-bold">D</span>
                        Workout &amp; Movement History
                      </div>
                      <p className="text-xs text-[#4A564A] leading-relaxed">
                        Muscle groups trained (via exercise library), specific exercises performed, sets, repetitions, estimated energy expenditure (active calories burned), and completion timestamps.
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION 3: Apple HealthKit & Health Connect Disclosures (MANDATORY & EXACT) */}
                <section id="healthkit-disclosures" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#1B4329] shadow-md space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                      <Smartphone className="w-4 h-4 text-[#1B4329]" />
                      <span>Section 3 • Mandatory Platform Disclosure</span>
                    </div>
                    <span className="text-[11px] bg-[#E8EFE6] text-[#1B4329] px-2.5 py-0.5 rounded-full font-semibold">
                      Apple Guideline 5.1.1 Compliant
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    3. Apple HealthKit &amp; Google Health Connect Explicit Disclosures
                  </h2>

                  {/* Mandatory Explicit Statements highlighted in high-contrast callout boxes */}
                  <div className="space-y-4">
                    <div className="bg-[#E8EFE6] border-l-4 border-[#1B4329] p-4 sm:p-5 rounded-r-2xl space-y-1">
                      <div className="text-[11px] font-semibold text-[#1B4329] uppercase tracking-wider">
                        Mandatory Purpose Statement:
                      </div>
                      <p className="text-base sm:text-lg font-semibold text-[#192019] leading-snug">
                        "We access Apple HealthKit and Health Connect solely to synchronize step counts, active calories, and weight logs within the app."
                      </p>
                    </div>

                    <div className="bg-[#E8EFE6] border-l-4 border-[#1B4329] p-4 sm:p-5 rounded-r-2xl space-y-1">
                      <div className="text-[11px] font-semibold text-[#1B4329] uppercase tracking-wider">
                        Mandatory Prohibition Statement:
                      </div>
                      <p className="text-base sm:text-lg font-semibold text-[#192019] leading-snug">
                        "We will NEVER use HealthKit data for marketing, advertising, or disclose it to third-party data brokers under any circumstances."
                      </p>
                    </div>
                  </div>

                  {/* Technical & Permission Details */}
                  <div className="space-y-3 text-xs sm:text-sm text-[#4A564A] leading-relaxed pt-2">
                    <h3 className="text-base font-semibold text-[#192019]">
                      How HealthKit &amp; Health Connect Data Is Governed:
                    </h3>
                    <ul className="space-y-2 list-disc pl-5">
                      <li>
                        <strong>Strict Permission Sandboxing:</strong> Health data is read exclusively through official native operating system APIs (<code className="bg-[#F7F5F0] px-1.5 py-0.5 rounded text-[#192019] font-mono">HKHealthStore</code> on iOS and <code className="bg-[#F7F5F0] px-1.5 py-0.5 rounded text-[#192019] font-mono">HealthConnectClient</code> on Android). We request granular read permission only for Step Count, Active Caloric Burn, and Body Weight.
                      </li>
                      <li>
                        <strong>No Cross-App Tracking or Profiling:</strong> HealthKit data is never combined with advertising identifiers (IDFA or AAID), analytics tracking SDKs, or third-party behavioral graphs.
                      </li>
                      <li>
                        <strong>User Control &amp; Instant Revocation:</strong> You may grant or withdraw access to HealthKit and Health Connect at any time without terminating your My NutriFit Ai membership. Revoke permissions on iOS via <span className="font-semibold text-[#192019]">Settings &gt; Health &gt; Data Access &amp; Devices &gt; My NutriFit Ai</span>, or on Android via <span className="font-semibold text-[#192019]">Settings &gt; Security &amp; Privacy &gt; Health Connect</span>.
                      </li>
                    </ul>
                  </div>
                </section>

                {/* SECTION 4: Third-Party Integrations */}
                <section id="third-party" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Server className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 4</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    4. Third-Party Services &amp; Technical Architecture
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    My NutriFit Ai integrates exclusively with vetted, enterprise-grade technology providers strictly necessary to execute core functionality. We execute Data Processing Addendums (DPAs) with every sub-processor:
                  </p>

                  <div className="space-y-4">
                    {/* Sub-processor 1 */}
                    <div className="bg-[#FBF9F5] p-5 rounded-2xl border border-[#E6EAE2] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-base text-[#192019]">
                          Exercise &amp; Kinesiology Library Integration
                        </span>
                        <span className="text-[11px] text-[#1B4329] bg-[#E8EFE6] px-2.5 py-0.5 rounded-full font-semibold">
                          Exercise &amp; Kinesiology Library
                        </span>
                      </div>
                      <p className="text-xs text-[#4A564A] leading-relaxed">
                        My NutriFit Ai queries its exercise repository to fetch exercise demonstration videos, targeted muscle group illustrations, and execution form cues. <em>No personal identifiers, user biometrics, or member health records are ever sent to third-party exercise repositories.</em> Queries are static and anonymous.
                      </p>
                    </div>

                    {/* Sub-processor 2 */}
                    <div className="bg-[#FBF9F5] p-5 rounded-2xl border border-[#E6EAE2] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-base text-[#192019]">
                          USDA FoodData Central &amp; OpenFoodFacts
                        </span>
                        <span className="text-[11px] text-[#1B4329] bg-[#E8EFE6] px-2.5 py-0.5 rounded-full font-semibold">
                          Nutritional Database
                        </span>
                      </div>
                      <p className="text-xs text-[#4A564A] leading-relaxed">
                        Used to verify whole-food micronutrient profiles, caloric densities, and barcode lookup information. Barcode requests are processed as stateless lookups with zero user-identifying metadata attached.
                      </p>
                    </div>

                    {/* Sub-processor 3 */}
                    <div className="bg-[#FBF9F5] p-5 rounded-2xl border border-[#E6EAE2] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-base text-[#192019]">
                          Firebase Authentication &amp; Cloud Firestore (Google Cloud)
                        </span>
                        <span className="text-[11px] text-[#1B4329] bg-[#E8EFE6] px-2.5 py-0.5 rounded-full font-semibold">
                          Encrypted Infrastructure
                        </span>
                      </div>
                      <p className="text-xs text-[#4A564A] leading-relaxed">
                        Our primary cloud backend is hosted on Google Cloud Platform's Firebase suite. User records are stored in Cloud Firestore databases encrypted at rest using AES-256 and in transit using TLS 1.3. Google is bound as a data sub-processor under standard contractual clauses (SCCs) and ISO/IEC 27001 standards.
                      </p>
                    </div>
                  </div>
                </section>

                {/* SECTION 5: Permanent Account & Data Deletion */}
                <section id="account-deletion" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                      <Trash2 className="w-4 h-4 text-[#1B4329]" />
                      <span>Section 5</span>
                    </div>
                    <span className="text-[11px] bg-[#E8EFE6] text-[#1B4329] px-2.5 py-0.5 rounded-full font-semibold">
                      App Store Guideline 5.1.1(v) Compliant
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    5. Permanent Account &amp; Data Deletion
                  </h2>

                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    We fully comply with Apple and Google Play mandates requiring immediate, user-initiated account deletion. You hold unconditional ownership of your account and may permanently erase all associated data at any time directly within the mobile app.
                  </p>

                  {/* Step by Step in-app instructions */}
                  <div className="bg-[#FBF9F5] rounded-2xl p-6 border border-[#E6EAE2] space-y-4">
                    <h3 className="text-base font-semibold text-[#192019]">
                      How to Delete Your My NutriFit Ai Account Immediately:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                      <div className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <span className="font-semibold text-[#1B4329] block mb-1">Step 1</span>
                        <span>Open My NutriFit Ai and tap on the <strong>Profile</strong> tab in the bottom bar.</span>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <span className="font-semibold text-[#1B4329] block mb-1">Step 2</span>
                        <span>Select the gear icon to open <strong>Settings</strong>.</span>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <span className="font-semibold text-[#1B4329] block mb-1">Step 3</span>
                        <span>Tap <strong>Account Security &amp; Data Governance</strong>.</span>
                      </div>
                      <div className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <span className="font-semibold text-rose-700 block mb-1">Step 4</span>
                        <span>Tap <strong>Delete Account</strong> and confirm with your biometric/passcode.</span>
                      </div>
                    </div>
                  </div>

                  {/* What gets shredded */}
                  <div className="space-y-2 text-xs sm:text-sm text-[#4A564A] leading-relaxed">
                    <h4 className="font-semibold text-base text-[#192019]">
                      Immediate Cryptographic Purge Process:
                    </h4>
                    <p>
                      When you confirm account deletion:
                    </p>
                    <ul className="space-y-1.5 list-disc pl-5">
                      <li>Your authentication profile is instantly revoked and purged from Firebase Authentication.</li>
                      <li>All Firestore user documents, meal logs, biometric histories, and HealthKit tokens are permanently shredded within <strong>60 seconds</strong>.</li>
                      <li>Any residual distributed server database cache is scrubbed automatically during the next replication cycle.</li>
                      <li><strong>This action is irreversible.</strong> Deleted records cannot be restored.</li>
                    </ul>
                  </div>
                </section>

                {/* SECTION 6: Security Architecture */}
                <section id="cryptographic-security" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Lock className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 6</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    6. Security Architecture &amp; Encryption Standards
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    My NutriFit Ai applies defense-in-depth engineering principles to safeguard physiological and nutritional data against unauthorized interception or tampering:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div className="bg-[#FBF9F5] p-4 rounded-xl border border-[#E6EAE2]">
                      <span className="font-semibold text-[#1B4329] block mb-1">Transport Security</span>
                      <span>Enforced TLS 1.3 with Perfect Forward Secrecy (PFS) across all API endpoints.</span>
                    </div>
                    <div className="bg-[#FBF9F5] p-4 rounded-xl border border-[#E6EAE2]">
                      <span className="font-semibold text-[#1B4329] block mb-1">Storage Encryption</span>
                      <span>AES-256-GCM symmetric encryption for all persistent database tables and backups.</span>
                    </div>
                    <div className="bg-[#FBF9F5] p-4 rounded-xl border border-[#E6EAE2]">
                      <span className="font-semibold text-[#1B4329] block mb-1">Hardware Enclave</span>
                      <span>Cryptographic authentication tokens anchored in Apple Secure Enclave &amp; Android StrongBox.</span>
                    </div>
                  </div>
                </section>

                {/* SECTION 7: User Rights */}
                <section id="user-rights" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 7</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    7. Your Rights (GDPR, CCPA/CPRA, Australian Privacy Principles)
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    Regardless of your geographic residence, My NutriFit Ai extends universal data subject rights:
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#4A564A] list-disc pl-5 leading-relaxed">
                    <li><strong>Right to Access &amp; Portability:</strong> Request an export of your full metabolic journal and profile in standard, machine-readable JSON format.</li>
                    <li><strong>Right to Rectification:</strong> Edit or correct any inaccurate anthropometric or biological parameters at any time in Profile.</li>
                    <li><strong>Right to Erasure ("Right to Be Forgotten"):</strong> Delete your account and all associated telemetry instantly using the in-app tool or via email.</li>
                    <li><strong>Right to Opt-Out of Sale:</strong> We do not sell personal data. You are perpetually opted out by default.</li>
                  </ul>
                </section>

                {/* SECTION 8: Contact Officer */}
                <section id="contact-officer" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Mail className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 8</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    8. Data Protection Officer &amp; Legal Inquiries
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    For questions regarding this policy, to request a comprehensive data export, or to resolve privacy inquiries with our dedicated compliance team, contact our Data Protection Officer:
                  </p>
                  <div className="bg-[#F7F5F0] p-6 rounded-2xl border border-[#E6EAE2] space-y-2">
                    <div className="font-semibold text-base text-[#192019]">
                      My NutriFit Ai Health Technologies, Inc. — Privacy &amp; Legal Governance
                    </div>
                    <div className="text-xs text-[#707E70]">
                      Attention: Data Protection Officer
                    </div>
                    <div className="text-xs text-[#1B4329] font-semibold pt-1">
                      Email: <a href="mailto:support@mynutrifitai.com" className="underline">support@mynutrifitai.com</a>
                    </div>
                    <div className="text-[11px] text-[#707E70] pt-1">
                      Inquiries are verified and fulfilled within 72 business hours.
                    </div>
                  </div>
                </section>

              </div>
            ) : (
              /* ================= TERMS OF SERVICE CONTENT ================= */
              <div className="space-y-12">
                
                {/* SECTION 1: Acceptance */}
                <section id="terms-acceptance" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <FileText className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 1</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    1. Acceptance of Terms &amp; Scope
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    By downloading, installing, accessing, or using the My NutriFit Ai mobile application (the "App") or website, you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, do not install or use the App.
                  </p>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    These Terms constitute a legally binding agreement between you and My NutriFit Ai Health Technologies, Inc. governing your access to adaptive meal plans, low-FODMAP recommendations, and exercise mechanics.
                  </p>
                </section>

                {/* SECTION 2: Medical Disclaimer */}
                <section id="medical-disclaimer" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#1B4329] shadow-md space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <AlertCircle className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 2 • Crucial Health Boundary</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    2. Clinical &amp; Medical Disclaimer
                  </h2>
                  <div className="p-4 bg-[#E8EFE6] rounded-2xl border border-[#C3D9C0] text-sm text-[#192019] space-y-2">
                    <strong className="font-bold block text-[#1B4329]">
                      MANDATORY CLINICAL NOTICE:
                    </strong>
                    <p className="leading-relaxed">
                      MY NUTRIFIT AI PROVIDES NUTRITIONAL WELLNESS SUGGESTIONS AND IS NOT A SUBSTITUTE FOR CLINICAL MEDICAL DIAGNOSIS, PRESCRIPTION, OR TREATMENT.
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4A564A] leading-relaxed">
                    The App is designed solely for healthy adults seeking to optimize meal composition, identify digestive sensitivities, and engage in resistance exercise. My NutriFit Ai does not diagnose gastrointestinal pathology (such as Crohn's disease, ulcerative colitis, or acute pancreatitis), nor does it calculate clinical insulin bolus units for individuals with Type 1 Diabetes. Always consult a licensed board-certified physician or registered dietitian before initiating restrictive elimination diets or intensive exercise regimens.
                  </p>
                </section>

                {/* SECTION 3: Account Eligibility */}
                <section id="account-security" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Lock className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 3</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    3. Account Eligibility &amp; Security
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    You must be at least 18 years of age to establish an account on My NutriFit Ai. You are responsible for maintaining the confidentiality of your device passcode and credentials, and for all activities that occur under your account. You agree to notify us immediately of any unauthorized breach at <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">support@mynutrifitai.com</a>.
                  </p>
                </section>

                {/* SECTION 4: Exercise Library & Content Licensing */}
                <section id="content-licensing" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Layers className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 4</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    4. Intellectual Property &amp; Exercise Library Licensing
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    All software, design elements, editorial text, algorithms, and branding within My NutriFit Ai are the proprietary property of My NutriFit Ai Health Technologies, Inc. Exercise demonstration videos, muscle maps, and movement kinesiology cues remain subject to their respective content licensing agreements. You may not scrape, copy, modify, distribute, or reverse-engineer any portion of the App.
                  </p>
                </section>

                {/* SECTION 5: Subscription Billing */}
                <section id="subscription-billing" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Clock className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 5</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    5. Subscriptions, In-App Purchases &amp; Cancellations
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    Certain features of My NutriFit Ai require an active membership subscription (monthly or annual). In-app subscriptions are processed and managed entirely through the Apple App Store (In-App Purchase) or Google Play Billing. Subscriptions renew automatically unless canceled at least 24 hours prior to the end of the current billing cycle via your device's App Store or Google Play account settings.
                  </p>
                </section>

                {/* SECTION 6: Limitation of Liability */}
                <section id="limitation-liability" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <Shield className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 6</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    6. Limitation of Liability
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    To the maximum extent permitted by applicable law, My NutriFit Ai and its directors, employees, and licensors shall not be liable for any indirect, incidental, punitive, or consequential damages arising from your reliance upon meal suggestions, nutritional estimates, or exercise routines. Your participation in any movement or dietary protocol is undertaken at your own voluntary risk.
                  </p>
                </section>

                {/* SECTION 7: Governing Law */}
                <section id="governing-law" className="legal-section bg-white rounded-3xl p-6 sm:p-10 border border-[#E6EAE2] shadow-sm space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1B4329] uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4 text-[#1B4329]" />
                    <span>Section 7</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
                    7. Governing Law &amp; Dispute Resolution
                  </h2>
                  <p className="text-sm text-[#4A564A] leading-relaxed">
                    These Terms shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law principles. Any dispute arising out of or related to these Terms shall be resolved through confidential, binding individual arbitration administered by JAMS in San Francisco, California.
                  </p>
                </section>

              </div>
            )}

            {/* Bottom Actions & Support Contact Footer */}
            <div className="pt-8 border-t border-[#E6EAE2] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#707E70] no-print">
              <div className="flex items-center gap-2">
                <span>Direct questions regarding policy governance:</span>
                <a href="mailto:support@mynutrifitai.com" className="font-semibold text-[#1B4329] underline">
                  support@mynutrifitai.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="px-4 py-2 rounded-full bg-white border border-[#E6EAE2] text-[#192019] hover:bg-[#F7F5F0] transition-colors"
                >
                  Print Full Policy
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPDF}
                  className="px-4 py-2 rounded-full bg-[#1B4329] text-white hover:bg-[#236836] transition-colors"
                >
                  Download PDF
                </button>
              </div>
            </div>

          </main>

        </div>
      </div>

    </div>
  );
}
