"use client";

import React from "react";
import Link from "next/link";
import LegalPageShell, {
  LegalStatusBadge as StatusBadge,
  type LegalTocItem,
} from "./LegalPageShell";

const TOC_ITEMS: LegalTocItem[] = [
  { id: "introduction-and-agreement", number: "01", title: "Introduction and Agreement" },
  { id: "eligibility-and-age-requirements", number: "02", title: "Eligibility and Age Requirements" },
  { id: "description-of-services", number: "03", title: "Description of Services" },
  { id: "user-accounts-and-registration", number: "04", title: "User Accounts and Registration" },
  { id: "medical-and-health-disclaimer", number: "05", title: "Medical and Health Disclaimer" },
  { id: "artificial-intelligence-disclaimer", number: "06", title: "Artificial Intelligence Disclaimer" },
  { id: "food-recognition-and-nutritional-accuracy", number: "07", title: "Food Recognition & Nutritional Accuracy" },
  { id: "food-allergies-and-dietary-restrictions", number: "08", title: "Food Allergies & Dietary Restrictions" },
  { id: "fitness-and-exercise-disclaimer", number: "09", title: "Fitness and Exercise Disclaimer" },
  { id: "weight-management-and-results-disclaimer", number: "10", title: "Weight Management & Results Disclaimer" },
  { id: "free-and-premium-services", number: "11", title: "Free and Premium Services" },
  { id: "subscription-plans-and-billing", number: "12", title: "Subscription Plans and Billing" },
  { id: "free-trials-and-promotional-offers", number: "13", title: "Free Trials and Promotional Offers" },
  { id: "subscription-cancellation", number: "14", title: "Subscription Cancellation" },
  { id: "refunds-and-payment-disputes", number: "15", title: "Refunds and Payment Disputes" },
  { id: "price-changes", number: "16", title: "Price Changes" },
  { id: "acceptable-use-policy", number: "17", title: "Acceptable Use Policy" },
  { id: "intellectual-property-rights", number: "18", title: "Intellectual Property Rights" },
  { id: "user-generated-content", number: "19", title: "User-Generated Content" },
  { id: "third-party-services-and-integrations", number: "20", title: "Third-Party Services & Integrations" },
  { id: "apple-health-and-android-health-connect", number: "21", title: "Apple Health & Android Health Connect" },
  { id: "website-shop-and-physical-products", number: "22", title: "Website Shop and Physical Products" },
  { id: "privacy-and-data-protection", number: "23", title: "Privacy and Data Protection" },
  { id: "service-availability-and-maintenance", number: "24", title: "Service Availability and Maintenance" },
  { id: "changes-to-features-and-services", number: "25", title: "Changes to Features and Services" },
  { id: "account-suspension-and-termination", number: "26", title: "Account Suspension and Termination" },
  { id: "account-deletion", number: "27", title: "Account Deletion" },
  { id: "disclaimer-of-warranties", number: "28", title: "Disclaimer of Warranties" },
  { id: "limitation-of-liability", number: "29", title: "Limitation of Liability" },
  { id: "indemnification", number: "30", title: "Indemnification" },
  { id: "force-majeure", number: "31", title: "Force Majeure" },
  { id: "governing-law-and-dispute-resolution", number: "32", title: "Governing Law and Dispute Resolution" },
  { id: "consumer-protection-and-applicable-laws", number: "33", title: "Consumer Protection & Applicable Laws" },
  { id: "severability-and-waiver", number: "34", title: "Severability and Waiver" },
  { id: "changes-to-these-terms", number: "35", title: "Changes to These Terms" },
  { id: "contact-and-grievance", number: "36", title: "Contact and Grievance Information" },
];

// Static publication metadata — never auto-updated per page render
const EFFECTIVE_DATE = "Pending formal publication (Pre-launch draft dated December 15, 2026)";
const LAST_UPDATED = "December 15, 2026";

export default function TermsAndConditionsPage() {
  return (
    <LegalPageShell
      eyebrow="LEGAL & USER AGREEMENT"
      title="Terms and Conditions"
      subtitle="A healthier journey starts with mutual understanding."
      introParagraphs={[
        "Welcome to MyNutriFitAI. These Terms and Conditions govern your access to and use of our website, mobile applications, products, features and related services.",
        "Our goal is to provide a responsible, transparent and supportive platform that helps individuals make informed decisions about their nutrition, fitness and overall well-being.",
        "Please read these Terms carefully before using our services.",
      ]}
      effectiveDate={EFFECTIVE_DATE}
      lastUpdated={LAST_UPDATED}
      tocItems={TOC_ITEMS}
      tocLabel="Terms and Conditions Table of Contents"
    >
      {/* 01. Introduction and Agreement */}
      <section id="introduction-and-agreement" className="legal-section pb-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            01. Introduction and Agreement
          </span>
          <StatusBadge label="Active on Website" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Introduction and Agreement
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          These Terms and Conditions (&ldquo;Terms&rdquo;) form a legally binding agreement governing the relationship between the verified legal operator of MyNutriFitAI (pending formal entity confirmation prior to commercial launch) and any individual accessing or using the{" "}
          <a href="https://mynutrifitai.com" className="text-[#1B4329] underline font-medium">
            mynutrifitai.com
          </a>{" "}
          website or future MyNutriFitAI digital services.
        </p>

        <div className="bg-[#FBF9F5] rounded-2xl p-5 border border-[#E6EAE2] space-y-2.5 text-sm text-[#3E4A3E] leading-relaxed">
          <h3 className="text-sm font-semibold text-[#192019]">Key Definitions</h3>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>MyNutriFitAI (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;):</strong> The MyNutriFitAI operator team and forthcoming verified legal entity operating the platform.</li>
            <li><strong>Platform:</strong> Collectively, the MyNutriFitAI website, upcoming mobile applications, APIs, and associated digital storefronts or tools.</li>
            <li><strong>Services:</strong> Information, interactive previews, nutrition/fitness tools, meal plans, workout guidance, AI features, and related support provided through the Platform.</li>
            <li><strong>Website:</strong> The publicly accessible website at mynutrifitai.com and all its pages.</li>
            <li><strong>Mobile application:</strong> The upcoming iOS and Android software applications branded as MyNutriFitAI (currently under development).</li>
            <li><strong>User (&ldquo;you&rdquo;, &ldquo;your&rdquo;):</strong> Any visitor browsing the Website or individual registering for, purchasing, or using our Services.</li>
            <li><strong>Account:</strong> A registered user profile created to access personalized app or web features once registration is launched.</li>
            <li><strong>Subscription:</strong> A recurring paid membership unlocking premium features once commercial billing is launched.</li>
            <li><strong>User-generated content:</strong> Food photographs, meal entries, workout logs, personal notes, AI prompts, feedback, profile details, or other materials submitted by a User.</li>
          </ul>
        </div>

        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          <strong>How Acceptance Works:</strong> By browsing this public Website, you acknowledge these Website usage terms. Because account registration, paid subscriptions, and live e-commerce checkout are not yet active, no binding account or subscription contract is formed on this informational preview site. When account registration or purchasing becomes available, you will be given an opportunity to review the full Terms and Privacy Policy before affirmatively selecting an unselected opt-in confirmation box (&ldquo;I agree to the Terms and Conditions and acknowledge that I have read the Privacy Policy&rdquo;), at which point the agreement takes effect.
        </p>
      </section>

      {/* 02. Eligibility and Age Requirements */}
      <section id="eligibility-and-age-requirements" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            02. Eligibility and Age Requirements
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Eligibility and Age Requirements
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          To enter into an agreement for future MyNutriFitAI accounts, subscriptions, or merchandise orders, you must have the legal capacity to form a binding contract under applicable law (including Section 11 of the Indian Contract Act, 1872, or equivalent laws in your place of residence).
        </p>
        <div className="p-4 rounded-xl bg-[#FBF9F5] border border-[#E6EAE2] text-xs sm:text-sm text-[#3E4A3E] leading-relaxed space-y-2">
          <p>
            <strong className="text-[#192019]">Minimum Age Policy Pending Owner Approval:</strong> Because MyNutriFitAI will provide calorie calculations, weight-management guidance, and exercise recommendations, we recommend an <strong>adults-only (18+) launch policy</strong> for consideration before opening user accounts or app store distribution.
          </p>
          <p>
            Until the verified minimum age threshold is finalized by the operator, no official minor-access policy is established. If any access for users below the age of majority is ever approved in the future, it will require verifiable parental or legal guardian consent, guardian supervision of health and fitness activity, and strict compliance with applicable child data-protection laws (such as India&apos;s DPDP Act for individuals under 18).
          </p>
        </div>
      </section>

      {/* 03. Description of Services */}
      <section id="description-of-services" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            03. Description of Services
          </span>
          <StatusBadge label="Active on Website" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Description of Services
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          MyNutriFitAI is currently under development. We clearly distinguish between what operates on this Website today and features planned for upcoming releases:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li><strong>Currently Available on Website:</strong> Public informational overview of MyNutriFitAI, static browser-side UI demonstrations (sample meal cards and simulated food/barcode/nutrition scanner previews with sample data), a pre-launch Shop notice at <Link href="/shop" className="text-[#1B4329] underline">/shop</Link>, and FAQ/contact information at <Link href="/support" className="text-[#1B4329] underline">/support</Link>.</li>
          <li><strong>Planned / Under Development (Not Yet Live):</strong> User accounts, cloud meal/nutrient tracking, AI-assisted food recognition, live barcode/nutrition scanning, personalized nutrition insights and meal planning, recipe discovery, exercise/workout recommendations, physical activity and progress monitoring, Apple Health and Android Health Connect integrations, educational health libraries, and AI assistant conversations.</li>
        </ul>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Once released, available features may vary based on free vs. subscription tiers, device hardware and operating system compatibility, geographical availability, and staged product rollouts.
        </p>
      </section>

      {/* 04. User Accounts and Registration */}
      <section id="user-accounts-and-registration" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            04. User Accounts and Registration
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          User Accounts and Registration
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Account creation and sign-in are not currently active on <strong>mynutrifitai.com</strong>. Once registration opens in the mobile applications or web portal, users who create an Account will be responsible for:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li>Providing accurate, complete, and truthful registration information and keeping profile details updated.</li>
          <li>Maintaining the confidentiality of login credentials and device access, and accepting responsibility for authorized activity under their Account.</li>
          <li>Promptly notifying us at <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">support@mynutrifitai.com</a> upon discovering suspected unauthorized access or credential compromise.</li>
          <li>Never impersonating another person, creating misleading profiles, or registering accounts for fraudulent, automated, or abusive purposes.</li>
        </ul>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          We reserve the right to restrict, suspend, or terminate accounts in accordance with Section 26 if serious violations, security threats, or unlawful uses occur. Users who believe an account action was made in error may request review and submit supporting details through our support team, and we will review disputes in good faith.
        </p>
      </section>

      {/* 05. Medical and Health Disclaimer */}
      <section id="medical-and-health-disclaimer" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          05. Medical and Health Disclaimer
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Medical and Health Disclaimer
        </h2>
        <div className="p-6 rounded-2xl bg-[#FBF9F5] border-2 border-[#C3D9C0] space-y-3 text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          <p className="font-semibold text-[#192019]">
            Important Health Notice — Please Read Carefully
          </p>
          <p>
            MyNutriFitAI is designed solely to provide general educational information and digital tools that support nutrition, physical activity, and overall wellness. <strong>MyNutriFitAI does not provide professional medical advice, medical diagnosis, medical treatment, or emergency healthcare services.</strong>
          </p>
          <p>
            Information, meal suggestions, and exercise content made available through MyNutriFitAI must never replace consultation with qualified physicians, registered dietitians, healthcare professionals, or certified fitness specialists. Always consult appropriate healthcare professionals before making significant changes to your diet, exercise routine, medications, supplements, or medical treatment.
          </p>
          <p>
            Individuals who are pregnant, breastfeeding, managing chronic or acute medical conditions (including diabetes, cardiovascular, kidney, metabolic, or gastrointestinal disorders), recovering from injury or surgery, taking prescription medications, or experiencing or recovering from eating disorders must seek qualified medical guidance prior to using calorie-tracking, weight-management, or workout tools.
          </p>
          <p>
            <strong>Never disregard professional medical advice or delay seeking medical attention because of information seen on MyNutriFitAI. In the event of a medical emergency, contact your doctor or local emergency services immediately.</strong>
          </p>
          <p className="text-xs text-[#4A564A]">
            MyNutriFitAI is a general wellness platform and is not medically approved, clinically validated, or regulated as a medical device.
          </p>
        </div>
      </section>

      {/* 06. Artificial Intelligence Disclaimer */}
      <section id="artificial-intelligence-disclaimer" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            06. Artificial Intelligence Disclaimer
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Artificial Intelligence Disclaimer
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Upcoming releases of MyNutriFitAI plan to incorporate artificial intelligence and automated estimation models for food recognition, nutrition suggestions, workout ideas, and conversational wellness assistance. Automated and AI-generated outputs have inherent limitations and may:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li>Contain factual or computational inaccuracies or outdated figures.</li>
          <li>Misidentify visual food items, hidden sauces, oils, or mixed dishes.</li>
          <li>Incorrectly estimate weights, volumes, or portion sizes from images or text.</li>
          <li>Produce incomplete micronutrient or macronutrient breakdowns.</li>
          <li>Generate recommendations unsuitable for your specific health status or goals.</li>
          <li>Misinterpret user prompts, dietary restrictions, or training experience.</li>
          <li>Fail to recognize individual allergies, contraindications, or medical risks.</li>
        </ul>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          AI-generated information is not guaranteed to be accurate, complete, or suitable for any individual and must not be relied upon as an authoritative health assessment. Always verify critical information independently before acting on it. AI data collection, disclosures, and consent controls are governed by our{" "}
          <Link href="/privacy-policy" className="text-[#1B4329] underline font-medium">
            Privacy Policy
          </Link>.
        </p>
      </section>

      {/* 07. Food Recognition and Nutritional Accuracy */}
      <section id="food-recognition-and-nutritional-accuracy" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            07. Food Recognition and Nutritional Accuracy
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Food Recognition and Nutritional Accuracy
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Currently, food-scanning interfaces shown on the Website operate purely as static sample demonstrations. Once live nutritional tracking launches, calorie, macronutrient, and micronutrient figures may come from third-party food databases, product packaging labels, user-submitted entries, and AI estimates. Actual nutritional content can vary significantly based on:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li>Exact portion sizes and weighing accuracy.</li>
          <li>Food preparation methods, added oils, dressings, or sauces.</li>
          <li>Ingredient substitutions and home vs. restaurant recipes.</li>
          <li>Regional product formulation differences and manufacturer updates.</li>
          <li>Underlying database variations and individual serving measurements.</li>
        </ul>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          All calorie, protein, carbohydrate, fat, vitamin, and mineral values displayed on MyNutriFitAI must be treated as general estimates unless verified against the physical product packaging or clinical guidance. Where nutritional precision is medically important (such as carbohydrate counting for insulin dosing), always inspect official product labels and consult a healthcare professional.
        </p>
      </section>

      {/* 08. Food Allergies and Dietary Restrictions */}
      <section id="food-allergies-and-dietary-restrictions" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          08. Food Allergies and Dietary Restrictions
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Food Allergies and Dietary Restrictions
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          MyNutriFitAI cannot guarantee that any meal idea, ingredient, barcode entry, recipe, or AI-generated food recommendation is free from allergens, intolerances, gluten, lactose, nuts, soy, or other dietary triggers.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          If you have food allergies, severe sensitivities, celiac disease, or medically restricted diets, you must independently verify every ingredient, official manufacturer allergen statement, food preparation method, cross-contamination risk, and substitution before consuming any food. AI-generated meal suggestions must never be used as the sole safety check for allergy-related or medically required dietary decisions.
        </p>
      </section>

      {/* 09. Fitness and Exercise Disclaimer */}
      <section id="fitness-and-exercise-disclaimer" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            09. Fitness and Exercise Disclaimer
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Fitness and Exercise Disclaimer
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Workout plans, strength demonstrations, and physical activity suggestions on MyNutriFitAI are provided strictly for general informational and wellness purposes. Physical exercise carries inherent risks of muscular strain, joint injury, cardiovascular stress, or other physical harm, and recommendations may not be suitable for every individual.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Before starting any workout program, honestly evaluate your current fitness level, medical history, mobility limits, and safe environment. <strong>Stop exercising immediately and seek qualified medical attention</strong> if you experience chest pain, severe shortness of breath, dizziness, lightheadedness, fainting, heart palpitations, or unusual or severe pain. MyNutriFitAI does not guarantee injury-free participation or specific physical outcomes.
        </p>
      </section>

      {/* 10. Weight Management and Results Disclaimer */}
      <section id="weight-management-and-results-disclaimer" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          10. Weight Management and Results Disclaimer
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Weight Management and Results Disclaimer
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          MyNutriFitAI promotes balanced, sustainable nutrition and movement habits rather than extreme dieting or unsafe physical regimens. We do <strong>not</strong> guarantee weight loss, weight gain, muscle hypertrophy, improved athletic performance, body composition changes, improvement in any health or medical condition, or any specific wellness outcome. Individual outcomes vary substantially based on genetics, sleep, stress, medical status, consistency, and many factors outside our control.
        </p>
      </section>

      {/* 11. Free and Premium Services */}
      <section id="free-and-premium-services" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            11. Free and Premium Services
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Free and Premium Services
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          No paid memberships or premium tiers are currently active on MyNutriFitAI. Once launched, MyNutriFitAI may offer a free baseline tier alongside optional paid premium memberships, AI usage allowances, specialized coaching modules, or add-on features. All included features, plan boundaries, AI usage limits, and regional availability will be displayed clearly prior to any purchase commitment.
        </p>
      </section>

      {/* 12. Subscription Plans and Billing */}
      <section id="subscription-plans-and-billing" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            12. Subscription Plans and Billing
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Subscription Plans and Billing
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          At present, no subscription billing provider is active on this Website. When paid Subscriptions launch through the Apple App Store, Google Play Store, or an authorized website payment processor:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li><strong>Full Pre-Purchase Disclosure:</strong> Before you confirm any subscription, we will clearly present the total price, applicable taxes, billing cycle (such as monthly, annual, or other approved periods), included features, and renewal conditions.</li>
          <li><strong>Automatic Renewal &amp; Management:</strong> Where a plan includes recurring billing, you will see exact renewal dates and cancellation steps before subscribing. Subscriptions will renew automatically at the disclosed cycle unless cancelled prior to the renewal cutoff.</li>
          <li><strong>Failed Payments:</strong> If a recurring payment fails due to expired payment methods or insufficient funds, your billing store or payment provider may retry billing or transition the Account back to free access until resolved.</li>
        </ul>
      </section>

      {/* 13. Free Trials and Promotional Offers */}
      <section id="free-trials-and-promotional-offers" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            13. Free Trials and Promotional Offers
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Free Trials and Promotional Offers
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          If MyNutriFitAI offers free trials, introductory discounts, or promotional subscriptions in the future, the offer screen will plainly state the trial duration, eligibility rules, included features, whether the trial converts into a paid recurring Subscription, the exact post-trial price, the date the first charge occurs, and how to cancel before billing starts. Affirmative consent will always be obtained before initiating paid billing, without hidden charges or misleading urgency timers.
        </p>
      </section>

      {/* 14. Subscription Cancellation */}
      <section id="subscription-cancellation" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            14. Subscription Cancellation
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Subscription Cancellation
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Once subscriptions become available, you may cancel automatic renewal at any time prior to the next billing date through the platform where you originally subscribed:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li><strong>Apple App Store:</strong> Open your iOS device <em>Settings</em> &rarr; tap your Apple ID &rarr; <em>Subscriptions</em> &rarr; select MyNutriFitAI &rarr; tap <em>Cancel Subscription</em>.</li>
          <li><strong>Google Play Store:</strong> Open the Google Play app &rarr; tap your profile icon &rarr; <em>Payments &amp; subscriptions</em> &rarr; <em>Subscriptions</em> &rarr; select MyNutriFitAI &rarr; tap <em>Cancel subscription</em>.</li>
          <li><strong>Website Subscriptions (if later offered):</strong> Manage or cancel directly inside your web account billing settings or by contacting <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">support@mynutrifitai.com</a> prior to renewal.</li>
        </ul>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Cancellation stops future recurring charges and generally takes effect at the end of the current paid billing period, during which you retain premium access before reverting to free features. <strong>Uninstalling the mobile app does not cancel an active subscription.</strong> Additionally, deleting your MyNutriFitAI Account may not automatically cancel a recurring billing agreement managed by Apple or Google; always cancel directly in the App Store or Google Play as well.
        </p>
      </section>

      {/* 15. Refunds and Payment Disputes */}
      <section id="refunds-and-payment-disputes" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            15. Refunds and Payment Disputes
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Refunds and Payment Disputes
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          No payments are collected on the Website today. Once paid subscriptions or orders are enabled, refund handling will depend on the checkout platform and will always respect mandatory statutory consumer protection rights:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li><strong>Apple App Store Purchases:</strong> Processed by Apple; refund requests must generally be submitted through Apple&apos;s official reporting portal (<a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer" className="text-[#1B4329] underline">reportaproblem.apple.com</a>) under Apple Media Services terms.</li>
          <li><strong>Google Play Purchases:</strong> Processed by Google Play; refund requests follow Google Play refund procedures and applicable consumer law.</li>
          <li><strong>Direct Website Billing / Billing Errors (if launched):</strong> For duplicate charges, unauthorized transactions, billing errors, or paid services not delivered as agreed, contact <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">support@mynutrifitai.com</a> with your order reference and date.</li>
        </ul>
        <p className="text-xs text-[#526B4E] leading-relaxed">
          Nothing in these Terms waives non-excludable statutory refund or cancellation rights available under Indian consumer protection law or applicable local consumer laws. Detailed commercial refund windows will be finalized and published prior to accepting live payments.
        </p>
      </section>

      {/* 16. Price Changes */}
      <section id="price-changes" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            16. Price Changes
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Price Changes
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Once paid plans are active, we may adjust subscription pricing prospectively to reflect feature expansion, infrastructure costs, or taxes. We will never apply retroactive price increases or unauthorized charges. Where required by applicable law or app store policy, you will receive clear advance notice before any new price takes effect on your next renewal cycle, along with a straightforward way to cancel prior to renewal and affirmative consent where mandated.
        </p>
      </section>

      {/* 17. Acceptable Use Policy */}
      <section id="acceptable-use-policy" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            17. Acceptable Use Policy
          </span>
          <StatusBadge label="Active on Website" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Acceptable Use Policy
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          You agree to use MyNutriFitAI lawfully, respectfully, and only for its intended personal wellness and informational purposes. You must not:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li>Attempt unauthorized access to accounts, administrative interfaces, servers, or private APIs.</li>
          <li>Engage in fraudulent purchases, payment abuse, chargeback fraud, or false identity registration.</li>
          <li>Upload or transmit viruses, malware, worms, or disruptive automated payloads.</li>
          <li>Harass, threaten, abuse, or harm other individuals, support staff, or community members.</li>
          <li>Impersonate another individual, clinician, company, or MyNutriFitAI representative.</li>
          <li>Interfere with, overload, or disrupt Website or Platform performance, or bypass security controls.</li>
          <li>Conduct unauthorized bulk scraping, automated harvesting, or commercial redistribution of protected Platform content.</li>
          <li>Infringe copyrights, trademarks, or other intellectual property rights, or upload unlawful or harmful content.</li>
          <li>Misuse AI features to generate harmful medical prescriptions, unsafe self-harm material, or deceptive outputs, or exploit software vulnerabilities for malicious gain.</li>
        </ul>
        <p className="text-xs text-[#526B4E] leading-relaxed">
          Nothing in this section restricts lawful consumer commentary, fair dealing permitted by law, or good-faith responsible reporting of security vulnerabilities to <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">support@mynutrifitai.com</a>.
        </p>
      </section>

      {/* 18. Intellectual Property Rights */}
      <section id="intellectual-property-rights" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            18. Intellectual Property Rights
          </span>
          <StatusBadge label="Active on Website" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Intellectual Property Rights
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Subject to third-party rights described below, MyNutriFitAI retains ownership of its brand name, app icon and visual marks, Website layout and UI design, original software source code, original editorial copy, custom illustrations, original educational guides, and proprietary application systems. MyNutriFitAI does not claim registered trademark status in any jurisdiction unless and until official trademark registration has been verified.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Third-party libraries, open-source components, stock photography, external food/exercise databases, APIs, and AI outputs remain governed by their respective licenses and applicable legal ownership rules. Subject to your compliance with these Terms, we grant you a limited, personal, non-exclusive, non-transferable, non-commercial license to access and use the Website and Services solely for your personal, lawful purposes.
        </p>
      </section>

      {/* 19. User-Generated Content */}
      <section id="user-generated-content" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            19. User-Generated Content
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          User-Generated Content
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          When interactive logging launches, you may submit User-generated content such as meal photographs, nutrition logs, workout records, personal notes, AI prompts, profile details, support feedback, or optional community contributions. You retain whatever ownership rights you legally hold in the content you create and submit.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          We claim no ownership over your personal health records. You grant MyNutriFitAI only a limited, non-exclusive, revocable permission strictly necessary to store, process, format, and display your submitted content back to you (and to process your explicit requests) in order to operate the Services. Any processing of personal or sensitive health data remains governed by our{" "}
          <Link href="/privacy-policy" className="text-[#1B4329] underline font-medium">
            Privacy Policy
          </Link>{" "}
          and requires your separate affirmative permissions where applicable.
        </p>
      </section>

      {/* 20. Third-Party Services and Integrations */}
      <section id="third-party-services-and-integrations" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            20. Third-Party Services and Integrations
          </span>
          <StatusBadge label="Active on Website" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Third-Party Services and Integrations
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          <strong>Verified Active Infrastructure:</strong> The public Website is hosted and delivered using <strong>Vercel</strong> and includes outbound links to our social channels and external app documentation.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          <strong>Planned Future Integrations (Not Yet Active):</strong> Upcoming mobile and cloud versions may integrate verified third-party providers for authentication and cloud storage (such as Google Firebase), AI inference, food/recipe/exercise databases, payment processors (Apple App Store, Google Play, or authorized web checkout), and OS health platforms (Apple Health and Android Health Connect). None of those backend integrations are connected on the Website today.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          External third-party services operate under their own terms, policies, and uptime constraints. While MyNutriFitAI is not responsible for independent third-party websites you visit separately, we remain accountable for our lawful selection, configuration, and contractual oversight of service providers we integrate directly into our Platform.
        </p>
      </section>

      {/* 21. Apple Health and Android Health Connect */}
      <section id="apple-health-and-android-health-connect" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            21. Apple Health and Android Health Connect
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Apple Health and Android Health Connect
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Apple HealthKit and Android Health Connect integrations are <strong>planned mobile features</strong> and are not currently active. When released, connecting your device health repository will always be completely optional:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li>You may grant or revoke specific read/write permissions at any time through iOS Health settings or Android Health Connect settings.</li>
          <li>Exchanged metrics (such as step counts, workouts, active energy, or weight measurements), device OS compatibility, and sync frequency limits will be disclosed in-app before you connect.</li>
          <li>Data synchronization depends on your device OS, background refresh rules, and permissions; displayed totals may differ from source apps due to rounding or sync delays, and you remain responsible for ensuring your source health records are accurate.</li>
          <li>Revoking OS permissions stops future synchronization but may not automatically erase metrics previously imported into your Account; follow the deletion steps described in our{" "}
            <Link href="/privacy-policy#account-and-data-deletion" className="text-[#1B4329] underline">
              Privacy Policy
            </Link>{" "}
            to remove stored data.
          </li>
        </ul>
        <p className="text-xs text-[#526B4E] leading-relaxed">
          MyNutriFitAI is an independent wellness platform and is not endorsed by, partnered with, or officially affiliated with Apple Inc. or Google LLC.
        </p>
      </section>

      {/* 22. Website Shop and Physical Products */}
      <section id="website-shop-and-physical-products" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            22. Website Shop and Physical Products
          </span>
          <StatusBadge label="Coming Soon" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Website Shop and Physical Products
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          <strong>Current Storefront Status:</strong> The MyNutriFitAI{" "}
          <Link href="/shop" className="text-[#1B4329] underline font-medium">
            /shop
          </Link>{" "}
          page currently displays a &ldquo;Coming Soon&rdquo; notice with zero active product listings and no live checkout or payment processing.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          If MyNutriFitAI launches curated health and fitness merchandise in the future (such as water bottles, portion scales, or training accessories), live sales will be governed by pre-checkout disclosures covering accurate product descriptions, stock availability, full itemized pricing and taxes, order confirmation notices, authorized payment processing, verified shipping timelines, order cancellation rules, returns/exchanges, damaged or defective item replacements, any applicable manufacturer warranties, and customer support contact details. No shipping windows, return periods, or warranty durations are finalized or promised while the storefront remains in Coming Soon status.
        </p>
      </section>

      {/* 23. Privacy and Data Protection */}
      <section id="privacy-and-data-protection" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          23. Privacy and Data Protection
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Privacy and Data Protection
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          How we collect, use, store, protect, and delete personal information is governed by our{" "}
          <Link href="/privacy-policy" className="text-[#1B4329] underline font-medium">
            Privacy Policy
          </Link>. Accepting these Terms does not replace or override any separate, granular opt-in consent required under data protection laws for processing sensitive health information, accessing device permissions (such as camera, photos, or OS health platforms), sharing inputs with external AI providers, or sending optional marketing communications.
        </p>
      </section>

      {/* 24. Service Availability and Maintenance */}
      <section id="service-availability-and-maintenance" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          24. Service Availability and Maintenance
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Service Availability and Maintenance
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          We make reasonable efforts to keep the Website and future Services dependable and accessible. However, temporary unavailability may occur due to scheduled maintenance, software updates, internet or carrier disruptions, server outages, third-party API downtime, security incidents, or events outside our reasonable control. We do not guarantee uninterrupted or error-free uptime. Where future paid Services fail to be delivered as agreed or experience material prolonged outages, your statutory consumer remedies and applicable refund rights remain protected.
        </p>
      </section>

      {/* 25. Changes to Features and Services */}
      <section id="changes-to-features-and-services" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          25. Changes to Features and Services
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Changes to Features and Services
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Because MyNutriFitAI is an evolving platform, we may introduce, refine, modify, or retire features over time. Should any future modification materially reduce or remove core benefits of an active paid Subscription, we will provide reasonable advance notice and honor applicable cancellation, pro-rata refund, or statutory consumer remedies.
        </p>
      </section>

      {/* 26. Account Suspension and Termination */}
      <section id="account-suspension-and-termination" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            26. Account Suspension and Termination
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Account Suspension and Termination
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Once user Accounts are introduced, we may temporarily suspend or permanently terminate access if necessary to address fraudulent transactions, serious breaches of these Terms, active security threats, unlawful use, repeated abusive behavior, or mandatory legal orders. Where lawful and safe to do so, we will notify the user of the reason and provide an opportunity to appeal or clarify via{" "}
          <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">
            support@mynutrifitai.com
          </a>.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Upon account termination, stored account access ends and any active recurring subscription should be cancelled through the applicable billing store. Any statutory refund or consumer protection obligations arising from wrongful termination or unused prepaid periods remain unaffected.
        </p>
      </section>

      {/* 27. Account Deletion */}
      <section id="account-deletion" className="legal-section py-10 scroll-mt-24 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
            27. Account Deletion
          </span>
          <StatusBadge label="Planned / Under Development" />
        </div>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Account Deletion
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Permanent Account deletion is distinct from temporary deactivation or uninstalling an app. Once user Accounts launch, an in-app and dedicated web deletion request mechanism (planned for <strong>/delete-account</strong> prior to public app store launch) will allow users to permanently delete their Account, profile details, meal and workout logs, saved plans, uploaded photographs, and AI interaction history, subject only to narrow legal retention exceptions (such as tax or billing compliance records) and confirmed processing timelines.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Deleting an Account permanently removes access to stored data and premium features, and does not automatically cancel an active Apple App Store or Google Play Store subscription—always cancel store billing separately as described in Section 14. For current pre-launch inquiries, see{" "}
          <Link href="/privacy-policy#account-and-data-deletion" className="text-[#1B4329] underline font-medium">
            Privacy Policy — Account and Data Deletion
          </Link>.
        </p>
      </section>

      {/* 28. Disclaimer of Warranties */}
      <section id="disclaimer-of-warranties" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          28. Disclaimer of Warranties
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Disclaimer of Warranties
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          To the maximum extent permitted by applicable law, the informational Website and future digital Services (including nutritional estimates, AI-generated suggestions, workout guidance, uptime availability, third-party datasets, and external device compatibility) are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without implied warranties of specific health outcomes, absolute nutritional precision, or uninterrupted operation. Nothing in these Terms excludes or restricts mandatory statutory warranties, service quality obligations, or non-excludable consumer guarantees under applicable law.
        </p>
      </section>

      {/* 29. Limitation of Liability */}
      <section id="limitation-of-liability" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          29. Limitation of Liability
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Limitation of Liability
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Subject strictly to applicable law, MyNutriFitAI is not liable for indirect, incidental, or consequential losses resulting from reliance on unverified nutritional or AI estimates, inaccurate user-entered health metrics, unauthorized account access caused by compromised user credentials, third-party internet or platform disruptions, unforeseeable technical faults, or misuse of the Platform contrary to these Terms and medical disclaimers.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          <strong>Mandatory Carve-Outs:</strong> Nothing in these Terms limits or excludes liability for fraud, wilful misconduct, gross or legally non-excludable negligence, death or personal injury where exclusion is prohibited by law, failure to deliver paid goods or services, or any mandatory statutory consumer rights. Any commercial monetary liability cap will only be incorporated if permitted by law and formally reviewed by qualified legal counsel prior to launch.
        </p>
      </section>

      {/* 30. Indemnification */}
      <section id="indemnification" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          30. Indemnification
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Indemnification
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          To the extent permitted by applicable consumer law, you agree to be responsible for third-party claims or direct damages caused by your unlawful use of the Platform, intentional misconduct, or violation of another party&apos;s intellectual property or legal rights. This provision does not impose disproportionate liability on consumers or shift losses arising from MyNutriFitAI&apos;s own acts or defects.
        </p>
      </section>

      {/* 31. Force Majeure */}
      <section id="force-majeure" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          31. Force Majeure
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Force Majeure
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          Neither party shall be in breach for temporary delays or failures caused by extraordinary events beyond reasonable control, including natural disasters, severe weather, widespread telecommunications or power failures, government restrictions, cyberattacks despite reasonable safeguards, or major cloud infrastructure outages. Where such events prevent delivery of paid goods or services for an unreasonable period, users retain applicable statutory cancellation and refund rights.
        </p>
      </section>

      {/* 32. Governing Law and Dispute Resolution */}
      <section id="governing-law-and-dispute-resolution" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          32. Governing Law and Dispute Resolution
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Governing Law and Dispute Resolution
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          These Terms are drafted with primary consideration for the laws of India. Before initiating formal action, we encourage you to contact us at{" "}
          <a href="mailto:support@mynutrifitai.com" className="text-[#1B4329] underline">
            support@mynutrifitai.com
          </a>{" "}
          so we can attempt to resolve any question, billing error, or consumer complaint promptly through informal resolution and grievance redressal.
        </p>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          These Terms do not impose mandatory binding arbitration or restrict consumers from bringing claims before competent courts or statutory consumer dispute redressal commissions. The specific city/state court jurisdiction tied to the legal operator&apos;s registered place of business will be finalized after formal legal review, and mandatory consumer rights and local forum protections in your jurisdiction of residence remain preserved where required by law.
        </p>
      </section>

      {/* 33. Consumer Protection and Applicable Laws */}
      <section id="consumer-protection-and-applicable-laws" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          33. Consumer Protection and Applicable Laws
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Consumer Protection and Applicable Laws
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          These Terms are designed with attention to applicable legal, consumer-protection, and platform frameworks, without claiming formal regulatory certification prior to pre-launch legal review:
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#3E4A3E] leading-relaxed">
          <li>Indian Contract Act, 1872 and Consumer Protection Act, 2019.</li>
          <li>Consumer Protection (E-Commerce) Rules, 2020 and Guidelines for Prevention and Regulation of Dark Patterns, 2023.</li>
          <li>Applicable Indian information technology and personal data protection legislation (including the DPDP Act, 2023 and DPDP Rules, 2025).</li>
          <li>Google Play Developer Policies, Apple App Store Review Guidelines, and applicable international consumer protection statutes where Services are offered.</li>
        </ul>
      </section>

      {/* 34. Severability and Waiver */}
      <section id="severability-and-waiver" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          34. Severability and Waiver
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Severability and Waiver
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          If any court or competent authority finds a provision of these Terms invalid or unenforceable, that provision will be narrowed or severed only to the minimum extent required by law, and all remaining provisions will continue in full force. A delay or failure to enforce any provision in a particular instance does not waive our right to enforce it later.
        </p>
      </section>

      {/* 35. Changes to These Terms */}
      <section id="changes-to-these-terms" className="legal-section py-10 scroll-mt-24 space-y-4">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          35. Changes to These Terms
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          Changes to These Terms
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          We may update these Terms as we launch mobile features, introduce subscriptions or storefront products, update technical providers, or comply with new legal or app store rules. When material changes are made, we will update the static <strong>Last Updated</strong> date at the top of this page, maintain an archive of prior effective versions as appropriate, notify registered users through clear in-app or email notice, and request renewed affirmative acceptance where required by law.
        </p>
      </section>

      {/* 36. Contact and Grievance Information */}
      <section id="contact-and-grievance" className="legal-section py-10 scroll-mt-24 space-y-5">
        <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#1B4329]">
          36. Contact and Grievance Information
        </span>
        <h2 className="text-2xl font-semibold text-[#192019] tracking-tight">
          MyNutriFitAI — Legal &amp; Customer Support
        </h2>
        <p className="text-sm sm:text-base text-[#3E4A3E] leading-relaxed">
          For questions regarding these Terms and Conditions, subscriptions, billing, account access, consumer complaints, or other service-related concerns, users may contact our designated support team.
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
                Active Customer Support Contact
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
                Help &amp; Support Center
              </div>
              <Link
                href="/support"
                className="font-semibold text-[#1B4329] underline mt-0.5 inline-block"
              >
                mynutrifitai.com/support
              </Link>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E6EAE2] space-y-2 text-xs text-[#4A564A] leading-relaxed">
            <p>
              <strong className="text-[#192019]">Complaint Handling:</strong> Inquiries received via <code className="bg-white px-1 py-0.5 rounded border border-[#E6EAE2] font-mono">support@mynutrifitai.com</code> are targeted for initial response within 24 hours. Formal e-commerce grievance acknowledgement and statutory resolution timelines will be published once storefront orders or paid subscriptions launch.
            </p>
            <p>
              <strong className="text-[#192019]">Pre-Launch Verification Notice:</strong> Formal legal business name, registered correspondence address, appointed Grievance Officer details, and dedicated legal/privacy aliases (<code className="bg-white px-1 py-0.5 rounded border border-[#E6EAE2] font-mono">legal@mynutrifitai.com</code>, <code className="bg-white px-1 py-0.5 rounded border border-[#E6EAE2] font-mono">privacy@mynutrifitai.com</code>) will be displayed here once created, verified, and approved by the operator.
            </p>
          </div>
        </div>
      </section>

      {/* Related Policies */}
      <section aria-labelledby="related-policies-heading" className="pt-10 space-y-5">
        <div className="space-y-1">
          <span className="text-xs font-semibold tracking-[0.12em] uppercase text-[#526B4E]">
            Documentation Index
          </span>
          <h2 id="related-policies-heading" className="text-2xl font-semibold text-[#192019] tracking-tight">
            Related Policies
          </h2>
          <p className="text-xs sm:text-sm text-[#4A564A]">
            Direct links to active policy pages and document sections across MyNutriFitAI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Medical and Health Disclaimer", href: "#medical-and-health-disclaimer" },
            { label: "Refund and Cancellation Policy", href: "#refunds-and-payment-disputes" },
            { label: "Subscription Terms", href: "#subscription-plans-and-billing" },
            { label: "Cookie Policy", href: "/privacy-policy#cookies-and-technologies" },
            { label: "Storefront & Shop Terms", href: "#website-shop-and-physical-products" },
            { label: "Account Deletion", href: "/privacy-policy#account-and-data-deletion" },
            { label: "Contact and Support", href: "/support" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group p-4 rounded-2xl bg-[#FBF9F5] border border-[#E6EAE2] hover:border-[#C3D9C0] hover:bg-[#E8EFE6]/45 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4329]"
            >
              <div className="text-xs font-semibold text-[#192019] group-hover:text-[#1B4329] transition-colors">
                {item.label}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </LegalPageShell>
  );
}
