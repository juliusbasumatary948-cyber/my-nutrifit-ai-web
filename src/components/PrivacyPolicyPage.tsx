"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import LegalPageShell, {
  LegalStatusBadge as StatusBadge,
  type LegalTocItem as TocItem,
} from "./LegalPageShell";

const TOC_ITEMS: TocItem[] = [
  { id: "introduction-and-scope", number: "01", title: "Introduction and Scope" },
  { id: "information-we-collect", number: "02", title: "Information We Collect" },
  { id: "how-we-collect-information", number: "03", title: "How We Collect Information" },
  { id: "how-we-use-your-information", number: "04", title: "How We Use Your Information" },
  { id: "health-and-sensitive-information", number: "05", title: "Health and Sensitive Personal Information" },
  { id: "ai-and-automated-recommendations", number: "06", title: "AI and Automated Recommendations" },
  { id: "camera-and-photo-library", number: "07", title: "Camera and Photo Library Access" },
  { id: "apple-health-and-healthkit", number: "08", title: "Apple Health and HealthKit" },
  { id: "android-health-connect", number: "09", title: "Android Health Connect" },
  { id: "third-party-services", number: "10", title: "Third-Party Services and Integrations" },
  { id: "payments-and-subscriptions", number: "11", title: "Payments and Subscriptions" },
  { id: "cookies-and-technologies", number: "12", title: "Cookies and Similar Technologies" },
  { id: "how-we-share-information", number: "13", title: "How We Share Information" },
  { id: "data-storage-and-security", number: "14", title: "Data Storage and Security" },
  { id: "data-retention", number: "15", title: "Data Retention" },
  { id: "international-data-transfers", number: "16", title: "International Data Transfers" },
  { id: "your-privacy-rights", number: "17", title: "Your Privacy Rights" },
  { id: "account-and-data-deletion", number: "18", title: "Account and Data Deletion" },
  { id: "childrens-privacy", number: "19", title: "Children's Privacy" },
  { id: "third-party-websites", number: "20", title: "Third-Party Websites" },
  { id: "medical-disclaimer", number: "21", title: "Medical and Health Disclaimer" },
  { id: "applicable-privacy-laws", number: "22", title: "Applicable Privacy Laws" },
  { id: "changes-to-this-policy", number: "23", title: "Changes to This Privacy Policy" },
  { id: "contact-and-grievance", number: "24", title: "Contact and Grievance Information" },
];

const HIGHLIGHTS = [
  {
    title: "Your Data, Your Control",
    description:
      "Understand and manage your personal information, connected services and permissions.",
  },
  {
    title: "Responsible Data Protection",
    description:
      "We work to protect your personal and health information through appropriate safeguards.",
  },
  {
    title: "Transparent AI",
    description:
      "Understand how artificial intelligence processes information to support your health and wellness experience.",
  },
  {
    title: "No Sale of Health Data",
    description:
      "Your sensitive health information is not a product for advertisers or data brokers.",
  },
];

// Static publication metadata — never auto-updated per page render
const EFFECTIVE_DATE = "Pending formal publication (Pre-launch draft dated December 15, 2026)";
const LAST_UPDATED = "December 15, 2026";

export default function PrivacyPolicyPage() {
  const highlightsBlock = (
    <div
      aria-label="Privacy Highlights"
      className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {HIGHLIGHTS.map((item) => (
        <div
          key={item.title}
          className="bg-[#FBF9F5] rounded-2xl p-5 border border-[#E6EAE2] space-y-2"
        >
          <div className="w-2 h-2 rounded-full bg-[#1B4329]" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-[#192019] tracking-tight">
            {item.title}
          </h2>
          <p className="text-xs text-[#3E4A3E] leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );

  return (
    <LegalPageShell
      eyebrow="PRIVACY & DATA PROTECTION"
      title="Privacy Policy"
      subtitle="Your health. Your data. Your choice."
      introParagraphs={[
        "At MyNutriFitAI, we believe privacy is an essential part of your health and wellness journey. We are committed to handling your personal information responsibly and being transparent about how your information is collected, used, stored and shared.",
        "This Privacy Policy explains our data practices, your privacy rights and the choices available to you when using our website, mobile application and related services.",
      ]}
      effectiveDate={EFFECTIVE_DATE}
      lastUpdated={LAST_UPDATED}
      headerExtras={highlightsBlock}
      tocItems={TOC_ITEMS}
      tocLabel="Privacy Policy Table of Contents"
    >
              {/* 01. Introduction and Scope */}
              <section id="introduction-and-scope" className="legal-section pb-10 scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    01. Introduction and Scope
                  </span>
                  <StatusBadge label="Active on Website" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Introduction and Scope
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  This Privacy Policy applies to the public MyNutriFitAI website available at{" "}
                  <a href="https://mynutrifitai.com" className="text-[#1B4329] underline font-medium">
                    mynutrifitai.com
                  </a>{" "}
                  and outlines our planned data practices for the upcoming MyNutriFitAI iOS and Android mobile applications and related digital services.
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  <strong>Distinction Between Live Website and App Features Under Development:</strong>{" "}
                  At the date of this document, only the informational MyNutriFitAI website is operating publicly. The mobile application, user accounts, cloud health database, AI-powered nutrition and coaching services, Apple HealthKit sync, Android Health Connect sync, and commercial checkout/subscriptions are currently under development and are not yet live on this site. Interactive UI previews displayed on the homepage (including meal planners and food/barcode/nutrition scanners) run strictly with sample demonstration data inside your browser.
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  <strong>Operator &amp; Geographical Scope:</strong> MyNutriFitAI is operated by the MyNutriFitAI founder/operator team (formal registered legal entity name, correspondence address, and regional operating jurisdictions are flagged for final verification prior to commercial app launch). Because our website is hosted globally on edge infrastructure, visitors may access it from India and other jurisdictions worldwide.
                </p>
              </section>

              {/* 02. Information We Collect */}
              <section id="information-we-collect" className="legal-section py-10 scroll-mt-24 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    02. Information We Collect
                  </span>
                  <StatusBadge label="Active on Website" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Information We Collect
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  We distinguish strictly between information currently processed by our live website and categories planned for collection once the MyNutriFitAI mobile app launches:
                </p>

                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#E6EAE2] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#192019]">
                        Technical &amp; Website Information
                      </h3>
                      <StatusBadge label="Active on Website" />
                    </div>
                    <p className="text-sm text-[#3E4A3E] leading-relaxed">
                      When you browse <strong>mynutrifitai.com</strong>, our hosting provider (Vercel) automatically receives standard web request metadata such as your IP address, browser type, operating system, requested URL, referring page, and timestamps strictly to deliver pages reliably and protect network security. Browser local storage (<code className="bg-white px-1.5 py-0.5 rounded border border-[#E6EAE2] text-xs font-mono">my-nutrifit-ai-cart</code>) stores client-side storefront state if applicable, and no analytics, crash reporting, or ad-tracking SDKs are installed on the website.
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#E6EAE2] space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#192019]">
                        Planned Mobile Application Categories
                      </h3>
                      <StatusBadge label="Planned / Under Development" />
                    </div>
                    <p className="text-sm text-[#3E4A3E] leading-relaxed">
                      Once released, and only with appropriate notice and user permissions, the MyNutriFitAI mobile application is designed to collect only the categories you choose to provide or synchronize:
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-[#3E4A3E]">
                      <li className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <strong className="text-[#192019] block mb-1">Personal Information</strong>
                        Full name, email address, age or date of birth, gender, account identifiers, and optional profile photograph.
                      </li>
                      <li className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <strong className="text-[#192019] block mb-1">Health and Wellness Information</strong>
                        Height, weight, body measurements, body mass index (BMI), weight management goals, dietary preferences, food allergies/intolerances, and user-provided wellness notes.
                      </li>
                      <li className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <strong className="text-[#192019] block mb-1">Nutrition Information</strong>
                        Food consumption history, meal logs, calorie intake, macronutrient intake, micronutrient intake, water consumption, saved recipes, and dietary restrictions.
                      </li>
                      <li className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <strong className="text-[#192019] block mb-1">Fitness Information</strong>
                        Exercise history, workout duration, physical activity, step count, energy expenditure, fitness goals, and (if explicitly authorized via connected health platforms) heart rate and sleep information.
                      </li>
                      <li className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <strong className="text-[#192019] block mb-1">AI and Image Information</strong>
                        Optional food photographs, barcode lookup inputs, AI assistant conversations, user prompts, and feedback on AI recommendations.
                      </li>
                      <li className="bg-white p-3.5 rounded-xl border border-[#E6EAE2]">
                        <strong className="text-[#192019] block mb-1">Technical &amp; Purchase Information</strong>
                        Device model, OS version, app version, diagnostic/crash logs, and app store subscription status, purchase history, and transaction identifiers (without direct card storage by MyNutriFitAI if processed by Apple/Google Play).
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* 03. How We Collect Information */}
              <section id="how-we-collect-information" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  03. How We Collect Information
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  How We Collect Information
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Currently on the public website, information is processed only through normal web delivery interactions, local browser state, and when you initiate an email to{" "}
                  <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">
                    support@mynutrifitai.com
                  </a>{" "}
                  (note that the preview inquiry form on <Link href="/support" className="text-[#1B4329] underline">/support</Link> currently displays an on-screen demonstration confirmation without transmitting form data to a remote database).
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  For the upcoming mobile application, information will be collected through:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
                  <li><strong>Account registration and onboarding</strong> (mandatory account identifier/email and core calorie-target inputs such as height, weight, age/date of birth, and activity goal).</li>
                  <li><strong>Voluntary user entries</strong> (optional food logs, allergies, saved recipes, hydration, and workout tracking).</li>
                  <li><strong>Device camera and photo library permissions</strong> (strictly optional and requested on-demand for food scanning, barcode scanning, or profile photos).</li>
                  <li><strong>AI-powered features and assistant prompts</strong> (processed only when you actively submit a meal image, question, or feedback).</li>
                  <li><strong>Connected health platforms</strong> (strictly opt-in via Apple HealthKit or Android Health Connect).</li>
                  <li><strong>Customer support communications</strong> (messages you send directly to our support team).</li>
                </ul>
              </section>

              {/* 04. How We Use Your Information */}
              <section id="how-we-use-your-information" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  04. How We Use Your Information
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  How We Use Your Information
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  On the live website, technical request logs are used solely to serve pages securely, maintain availability, and respond to direct support inquiries. For the mobile application once active, collected information will be used strictly for:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
                  <li>Providing, operating, and maintaining MyNutriFitAI accounts and core services.</li>
                  <li>Personalizing nutrition targets, meal plans, and workout suggestions to your stated goals.</li>
                  <li>Tracking calorie, macro/micronutrient, hydration, body metric, and fitness progress.</li>
                  <li>Delivering AI-powered food recognition, assistant responses, and dietary insights.</li>
                  <li>Managing premium memberships, subscriptions, and verifying purchase entitlements.</li>
                  <li>Responding to customer support requests and debugging crashes or performance issues.</li>
                  <li>Preventing fraud, abuse, or unauthorized access and meeting legal obligations.</li>
                </ul>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  <strong>Lawful Grounds &amp; Consent:</strong> Where required under applicable privacy laws (including India&apos;s DPDP Act and GDPR where applicable), we rely on your explicit, informed consent for health/wellness data, camera permissions, AI processing, and platform health integrations, as well as contractual necessity to deliver requested services and legitimate security interests.
                </p>
              </section>

              {/* 05. Health and Sensitive Personal Information */}
              <section id="health-and-sensitive-information" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  05. Health and Sensitive Personal Information
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Health and Sensitive Personal Information
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  We recognize that nutrition logs, body measurements, allergies, activity records, heart rate, and sleep metrics constitute sensitive personal and health-related information.
                </p>
                <div className="p-5 rounded-2xl bg-[#FBF9F5] border-l-4 border-[#1B4329] space-y-2 text-sm text-[#3E4A3E]">
                  <p className="font-semibold text-[#192019]">Strict Prohibition on Secondary Commercial Exploitation</p>
                  <p className="leading-relaxed">
                    MyNutriFitAI does not sell, rent, trade, or share personal or connected health information with advertisers, marketing networks, data brokers, credit agencies, or insurance underwriters. Health information may only be processed by contracted technical infrastructure providers strictly required to deliver the core features you choose to use.
                  </p>
                </div>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  This website currently does not store cloud health records. Before the mobile app collects or stores health records remotely, finalized database encryption, access-control rules, and service-provider contracts will be verified and documented here.
                </p>
              </section>

              {/* 06. Artificial Intelligence and Automated Recommendations */}
              <section id="ai-and-automated-recommendations" className="legal-section py-10 scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    06. Artificial Intelligence and Automated Recommendations
                  </span>
                  <StatusBadge label="Planned / Under Development" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Artificial Intelligence and Automated Recommendations
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  MyNutriFitAI is being designed with AI-assisted features for meal photo recognition, nutritional estimation, personalized meal planning, workout guidance, and health/nutrition assistant conversations. <strong>No external AI model APIs are currently connected or receiving user inputs on this website.</strong>
                </p>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#3E4A3E] leading-relaxed">
                  <li><strong>Inputs Submitted (Planned):</strong> When you actively trigger an AI feature in the mobile app, only the relevant prompt, food photograph, or structured nutrition/fitness context needed to answer your request will be processed.</li>
                  <li><strong>External AI Providers &amp; Training Controls:</strong> Final selection of external AI APIs (if any) and zero-data-retention / no-model-training API commitments are flagged as pre-launch verification items. Where third-party AI processing applies, MyNutriFitAI will obtain explicit user consent prior to transmitting personal information and will provide clear opt-out controls.</li>
                  <li><strong>Protection of Health Platform Data:</strong> Apple HealthKit and Android Health Connect data will never be transmitted to external AI providers unless explicitly permitted by Apple/Google platform policies, applicable privacy law, and unambiguous user authorization.</li>
                  <li><strong>AI Accuracy Notice:</strong> AI-generated nutrition estimates, meal suggestions, and coaching responses are automated informational outputs that may contain errors or omissions and must never replace qualified medical or clinical dietary advice.</li>
                </ul>
              </section>

              {/* 07. Camera and Photo Library Access */}
              <section id="camera-and-photo-library" className="legal-section py-10 scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    07. Camera and Photo Library Access
                  </span>
                  <StatusBadge label="Planned / Under Development" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Camera and Photo Library Access
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  The current website does not request device camera or photo library permissions. Within the upcoming mobile application, optional just-in-time permissions will be requested only when you choose to:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
                  <li>Capture or upload food photos for meal recognition or meal logging.</li>
                  <li>Scan packaged food barcodes and nutrition facts labels.</li>
                  <li>Select an optional profile photograph.</li>
                </ul>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Whether barcode decoding occurs strictly on-device (e.g., via on-device ML vision) and whether meal images are temporarily stored in cloud object storage or transmitted to an AI inference provider will be finalized and explicitly updated prior to app store release. You can revoke camera or photo permissions at any time through iOS or Android system settings, and you will be able to delete uploaded meal or profile images from your account.
                </p>
              </section>

              {/* 08. Apple Health and HealthKit */}
              <section id="apple-health-and-healthkit" className="legal-section py-10 scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    08. Apple Health and HealthKit
                  </span>
                  <StatusBadge label="Planned / Under Development" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Apple Health and HealthKit
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  <strong>Current Status:</strong> Apple HealthKit integration is a <strong>planned feature under development</strong> and is not active on this website or in any released build yet.
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  When launched on iOS, MyNutriFitAI intends to request granular read-only (or clearly specified read/write) permission strictly for wellness metrics necessary for user-facing tracking (such as step count, active calories burned, and body weight, plus any other explicitly authorized workout or nutrition category). In strict compliance with Apple HealthKit Guidelines:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
                  <li>HealthKit data will be used exclusively to deliver user-facing health and fitness insights inside MyNutriFitAI.</li>
                  <li>HealthKit data will <strong>never</strong> be used for advertising, marketing, or data mining, and will <strong>never</strong> be sold or disclosed to data brokers or third parties.</li>
                  <li>Before launch, we will confirm exact read/write permissions, whether synced records are cached outside the device, and full deletion steps; users can revoke permissions anytime under <strong>iOS Settings &gt; Health &gt; Data Access &amp; Devices &gt; MyNutriFitAI</strong>.</li>
                </ul>
              </section>

              {/* 09. Android Health Connect */}
              <section id="android-health-connect" className="legal-section py-10 scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    09. Android Health Connect
                  </span>
                  <StatusBadge label="Planned / Under Development" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Android Health Connect
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  <strong>Current Status:</strong> Android Health Connect integration is a <strong>planned feature under development</strong> and is not active in this codebase yet.
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Once launched on Android, MyNutriFitAI will request only the specific Health Connect permissions required for active in-app features (such as steps, active energy expenditure, exercise sessions, and body weight) and will disclose exact read vs. write scopes and cloud storage details at that time. In accordance with Google Play Health Connect policies:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
                  <li>Health Connect data will never be used for targeted advertising, credit scoring, insurance eligibility, or unrelated profiling.</li>
                  <li>You can grant, customize, or revoke permissions anytime via <strong>Android Settings &gt; Security &amp; Privacy &gt; Privacy Controls &gt; Health Connect</strong>, and delete previously imported records upon account/data deletion.</li>
                </ul>
              </section>

              {/* 10. Third-Party Services and Integrations */}
              <section id="third-party-services" className="legal-section py-10 scroll-mt-24 space-y-5">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  10. Third-Party Services and Integrations
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Third-Party Services and Integrations
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Based on a direct audit of our current repository, below is the exact status of third-party services:
                </p>

                <div className="space-y-3">
                  <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#E6EAE2] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#192019]">Vercel Inc.</h3>
                      <StatusBadge label="Active on Website" />
                    </div>
                    <p className="text-sm text-[#3E4A3E] leading-relaxed">
                      <strong>Purpose:</strong> Cloud hosting, TLS/HTTPS delivery, and edge content distribution for <strong>mynutrifitai.com</strong>.<br />
                      <strong>Information Shared:</strong> Standard HTTP request logs (IP address, browser user-agent, URL requested, timestamp).<br />
                      <strong>Policy:</strong>{" "}
                      <a
                        href="https://vercel.com/legal/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#1B4329] underline font-medium"
                      >
                        Vercel Privacy Policy <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#E6EAE2] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#192019]">
                        Planned / Under Review Integrations (Not Yet Active)
                      </h3>
                      <StatusBadge label="Planned / Under Development" />
                    </div>
                    <p className="text-sm text-[#3E4A3E] leading-relaxed">
                      No authentication provider, cloud database, analytics SDK, payment gateway, external AI API, or nutrition/exercise API is active in this website codebase. Planned integrations under evaluation for the mobile app (such as Google Firebase for authentication/database, external AI APIs, food/barcode/recipe/exercise databases like OpenFoodFacts, USDA FoodData Central, or licensed kinesiology libraries, Apple App Store / Google Play Billing, and crash diagnostics) will be added to this section with links to each provider&apos;s privacy notice and retention practices once finalized and activated.
                    </p>
                  </div>
                </div>
              </section>

              {/* 11. Payments and Subscriptions */}
              <section id="payments-and-subscriptions" className="legal-section py-10 scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    11. Payments and Subscriptions
                  </span>
                  <StatusBadge label="Planned / Under Development" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Payments and Subscriptions
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  <strong>Current Status:</strong> No paid subscriptions, premium memberships, or online checkout processors are active on <strong>mynutrifitai.com</strong> at this time (the <Link href="/shop" className="text-[#1B4329] underline">/shop</Link> page currently shows a pre-launch notice with no live payment collection).
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  When premium services launch in our mobile applications or storefront, payments will be processed through authorized third-party payment providers (such as Apple In-App Purchases, Google Play Billing, or an appointed web payment gateway). Before checkout goes live, we will verify and disclose the exact billing providers and confirm whether MyNutriFitAI receives only tokenized transaction/subscription status records or additional billing details.
                </p>
              </section>

              {/* 12. Cookies and Similar Technologies */}
              <section id="cookies-and-technologies" className="legal-section py-10 scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    12. Cookies and Similar Technologies
                  </span>
                  <StatusBadge label="Active on Website" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Cookies and Similar Technologies
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-sm text-[#3E4A3E] leading-relaxed">
                  <li><strong>Essential &amp; Authentication Cookies:</strong> This website does not currently set user authentication cookies or non-essential cookies, as user login is not yet enabled on the public site.</li>
                  <li><strong>Analytics &amp; Advertising Cookies:</strong> <strong>None used.</strong> We do not use Google Analytics, advertising pixels, retargeting cookies, or behavioral profiling scripts.</li>
                  <li><strong>Local Storage:</strong> Browser <code className="bg-[#F7F5F0] px-1.5 py-0.5 rounded text-xs font-mono">localStorage</code> (<code className="bg-[#F7F5F0] px-1.5 py-0.5 rounded text-xs font-mono">my-nutrifit-ai-cart</code>) is present solely to remember storefront items locally on your device when storefront items are enabled. Fonts are self-hosted at build time without external font tracking requests.</li>
                  <li><strong>Managing Preferences:</strong> You can clear or block cookies and browser local storage anytime via your browser settings. If we introduce optional analytics or non-essential cookies in the future, we will implement a clear consent mechanism beforehand.</li>
                </ul>
              </section>

              {/* 13. How We Share Information */}
              <section id="how-we-share-information" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  13. How We Share Information
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  How We Share Information
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  We do not sell personal information and do not share health data for cross-context behavioral advertising. Information may only be disclosed under the following narrow circumstances:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
                  <li><strong>Cloud &amp; Technical Service Providers:</strong> Strictly as needed to host the website (Vercel) and operate future backend/AI services under written data-protection commitments.</li>
                  <li><strong>User-Authorized Integrations:</strong> Only when you explicitly connect a third-party service such as Apple Health or Android Health Connect.</li>
                  <li><strong>Payment Providers (Planned):</strong> To process subscriptions or orders you initiate once paid services launch.</li>
                  <li><strong>Legal &amp; Safety Obligations:</strong> If required by valid legal process, court order, or applicable law, or to prevent fraud or physical harm.</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or asset sale, subject to confidentiality safeguards and advance user notice where required.</li>
                </ul>
              </section>

              {/* 14. Data Storage and Security */}
              <section id="data-storage-and-security" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  14. Data Storage and Security
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Data Storage and Security
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  The live website is served over encrypted HTTPS/TLS via Vercel and minimizes stored data by keeping no user accounts or health databases online today. As we build the mobile application backend, we are designing safeguards including encrypted transmission (TLS), encrypted cloud storage at rest, authentication and database security rules, least-privilege administrative access, security monitoring, and data minimization.
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  <strong>Honest Security Disclosure:</strong> MyNutriFitAI does not claim HIPAA compliance, ISO certification, SOC 2 attestation, or end-to-end zero-knowledge encryption without independent verification. No method of internet transmission or electronic storage is 100% immune to security risk.
                </p>
              </section>

              {/* 15. Data Retention */}
              <section id="data-retention" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  15. Data Retention
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Data Retention
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Currently on the public website, we do not store user accounts, nutrition records, fitness logs, uploaded photographs, or AI conversations. Browser local storage remains on your own device until cleared. Support emails sent to{" "}
                  <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">
                    support@mynutrifitai.com
                  </a>{" "}
                  are retained only as long as reasonably necessary to resolve inquiries.
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  <strong>Pending Owner Decisions (Pre-Launch Review):</strong> Exact retention schedules for future mobile application categories (account records, meal/fitness logs, uploaded food photos, AI conversation history, transaction records, and automated backup purge windows) are currently under owner review and will be specified prior to mobile app launch. When no longer required, data will be permanently deleted or irreversibly anonymized unless retention is legally mandated (e.g., statutory tax/accounting records).
                </p>
              </section>

              {/* 16. International Data Transfers */}
              <section id="international-data-transfers" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  16. International Data Transfers
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  International Data Transfers
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Our website is hosted on Vercel&apos;s global edge network (which routes traffic across regional edge nodes and primary cloud regions such as the United States / <code className="bg-[#F7F5F0] px-1.5 py-0.5 rounded text-xs font-mono">iad1</code>). Consequently, standard web request metadata may be processed outside your country of residence. As we finalize mobile cloud regions (such as India or global data centers) and sub-processors prior to launch, we will apply appropriate cross-border safeguards under applicable privacy laws.
                </p>
              </section>

              {/* 17. Your Privacy Rights */}
              <section id="your-privacy-rights" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  17. Your Privacy Rights
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Your Privacy Rights
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Subject to applicable laws in your jurisdiction, you have rights including:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
                  <li><strong>Access &amp; Portability:</strong> Request confirmation of what personal data we hold and obtain a portable copy where applicable.</li>
                  <li><strong>Correction:</strong> Request correction or updating of inaccurate or incomplete personal information.</li>
                  <li><strong>Deletion:</strong> Request erasure of your personal information and account records.</li>
                  <li><strong>Consent Withdrawal &amp; Permission Control:</strong> Withdraw prior consent at any time and manage camera, photo, Apple Health, or Health Connect permissions directly in device settings.</li>
                  <li><strong>Restriction, Objection &amp; Complaints:</strong> Request limits on certain processing or lodge a grievance with our privacy contact or your local data protection authority (such as the Data Protection Board of India, when operational, or EU/UK/state authorities).</li>
                </ul>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  To exercise any of these rights today, email{" "}
                  <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline font-medium">
                    support@mynutrifitai.com
                  </a>.
                </p>
              </section>

              {/* 18. Account and Data Deletion */}
              <section id="account-and-data-deletion" className="legal-section py-10 scroll-mt-24 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                    18. Account and Data Deletion
                  </span>
                  <StatusBadge label="Planned / Under Development" />
                </div>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Account and Data Deletion
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  User accounts are not active on this website yet. Once the mobile app launches, MyNutriFitAI will provide a verified, permanent in-app account deletion option (not merely temporary deactivation) alongside a dedicated web deletion mechanism in compliance with Apple App Store and Google Play requirements.
                </p>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Permanent deletion will erase your account profile, nutrition/meal logs, fitness records, uploaded food or profile photographs, AI conversation history, saved meal plans, and any MyNutriFitAI-hosted copies of connected health platform records, subject only to mandatory legal retention (such as tax/billing records) and finite backup-rotation schedules that will be confirmed and disclosed before launch. Until app launch, any inquiry or data removal request can be sent to{" "}
                  <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline font-medium">
                    support@mynutrifitai.com
                  </a>.
                </p>
              </section>

              {/* 19. Children's Privacy */}
              <section id="childrens-privacy" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  19. Children&apos;s Privacy
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Children&apos;s Privacy
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  MyNutriFitAI is not directed at children and we do not knowingly collect personal information from minors without verifiable parental or legal guardian consent where required by law (including under India&apos;s DPDP Act for individuals under 18, GDPR regional thresholds, and COPPA for users under 13). The final minimum permitted user age policy (e.g., 18+ vs. younger teen access with guardian consent) is pending formal owner confirmation prior to app store submission. If you believe a minor has provided personal data without required consent, contact{" "}
                  <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">
                    support@mynutrifitai.com
                  </a>{" "}
                  for prompt removal.
                </p>
              </section>

              {/* 20. Third-Party Websites */}
              <section id="third-party-websites" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  20. Third-Party Websites
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Third-Party Websites
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Our website includes links to external services (such as Instagram, LinkedIn, Apple App Store, Google Play, and Vercel documentation). External sites operate independently under their own privacy policies and terms, and MyNutriFitAI is not responsible for their privacy practices. We encourage you to review the privacy policy of every third-party service you visit.
                </p>
              </section>

              {/* 21. Medical and Health Disclaimer */}
              <section id="medical-disclaimer" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  21. Medical and Health Disclaimer
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Medical and Health Disclaimer
                </h2>
                <div className="p-5 rounded-2xl bg-[#FBF9F5] border border-[#E6EAE2] space-y-3 text-sm text-[#3E4A3E] leading-relaxed">
                  <p>
                    MyNutriFitAI is designed to support general nutrition, fitness and wellness goals. Information, nutritional estimates, meal plans, workout recommendations and AI-generated responses are provided strictly for informational and educational purposes.
                  </p>
                  <p>
                    <strong className="text-[#192019]">
                      MyNutriFitAI is not a substitute for professional medical advice, diagnosis or treatment.
                    </strong>{" "}
                    Users should consult qualified healthcare professionals before making significant changes to their diet, exercise routine, medication or medical treatment.
                  </p>
                  <p>
                    Nutritional estimates and AI-generated recommendations may be inaccurate or incomplete. MyNutriFitAI is not intended for emergency medical assistance.
                  </p>
                </div>
              </section>

              {/* 22. Applicable Privacy Laws */}
              <section id="applicable-privacy-laws" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  22. Applicable Privacy Laws
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Applicable Privacy Laws
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  This Privacy Policy is structured with consideration for applicable privacy and platform standards as our product matures toward launch, including:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
                  <li>India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act) and Digital Personal Data Protection Rules, 2025 (including phased commencement requirements).</li>
                  <li>Other applicable Indian information technology and data-protection rules.</li>
                  <li>The General Data Protection Regulation (GDPR / UK GDPR) and California privacy laws (CCPA/CPRA), where applicable to visitors or users.</li>
                  <li>Apple App Store Review Guidelines, Apple HealthKit requirements, Google Play Developer Policies, and Android Health Connect data policies.</li>
                </ul>
                <p className="text-xs text-[#526B4E] leading-relaxed">
                  Note: Final legal compliance sign-off across target launch jurisdictions requires a formal legal and technical readiness review prior to releasing commercial mobile features.
                </p>
              </section>

              {/* 23. Changes to This Privacy Policy */}
              <section id="changes-to-this-policy" className="legal-section py-10 scroll-mt-24 space-y-4">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  23. Changes to This Privacy Policy
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  Changes to This Privacy Policy
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  We may update this Privacy Policy as we launch mobile features, integrate verified technology partners, or adapt to evolving legal and platform obligations. When material changes occur, we will update the <strong>Last Updated</strong> date at the top of this page and provide appropriate prominent notice on the website or inside the mobile application before new data practices take effect.
                </p>
              </section>

              {/* 24. Contact and Grievance Information */}
              <section id="contact-and-grievance" className="legal-section pt-10 scroll-mt-24 space-y-5">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
                  24. Contact and Grievance Information
                </span>
                <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
                  MyNutriFitAI — Privacy &amp; Data Protection
                </h2>
                <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
                  Privacy inquiries, personal data requests, consent withdrawal, account deletion requests and privacy-related complaints can be submitted through our designated privacy contact.
                </p>

                <div className="bg-[#FBF9F5] rounded-2xl p-6 sm:p-7 border border-[#E6EAE2] space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#526B4E]">
                        Service &amp; Brand
                      </div>
                      <div className="font-semibold text-[#192019] mt-0.5">MyNutriFitAI</div>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#526B4E]">
                        Official Website
                      </div>
                      <a
                        href="https://mynutrifitai.com"
                        className="font-semibold text-[#1B4329] underline mt-0.5 inline-block"
                      >
                        https://mynutrifitai.com
                      </a>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#526B4E]">
                        Customer Support &amp; Privacy Contact
                      </div>
                      <a
                        href="mailto:support@mynutrifitai.com"
                        className="font-semibold text-[#1B4329] underline mt-0.5 inline-block"
                      >
                        support@mynutrifitai.com
                      </a>
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#526B4E]">
                        Support Center
                      </div>
                      <Link
                        href="/support"
                        className="font-semibold text-[#1B4329] underline mt-0.5 inline-block"
                      >
                        mynutrifitai.com/support
                      </Link>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E6EAE2] text-xs text-[#4A564A] leading-relaxed">
                    <strong className="text-[#192019]">Pre-Launch Verification Notice:</strong> Formal legal entity name, registered business correspondence address, named Grievance Officer details, and dedicated aliases (<code className="bg-white px-1 py-0.5 rounded border border-[#E6EAE2] font-mono">privacy@mynutrifitai.com</code>, <code className="bg-white px-1 py-0.5 rounded border border-[#E6EAE2] font-mono">legal@mynutrifitai.com</code>) will be published here once created, verified, and legally confirmed by the operator.
                  </div>
                </div>
              </section>
    </LegalPageShell>
  );
}
