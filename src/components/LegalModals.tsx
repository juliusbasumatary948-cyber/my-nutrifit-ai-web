"use client";

import React from "react";
import { X, ShieldCheck, FileText, LifeBuoy, Mail } from "lucide-react";

interface LegalModalProps {
  type: "privacy" | "terms" | "support" | "contact" | null;
  onClose: () => void;
}

export default function LegalModal({ type, onClose }: LegalModalProps) {
  if (!type) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#192019]/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-[#FBF9F5] w-full max-w-2xl rounded-3xl border border-[#E6EAE2] shadow-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto relative text-[#192019]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-[#E8EFE6] text-forest-800 hover:bg-[#C3D9C0] transition-colors focus:outline-none"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {type === "privacy" && (
          <div className="space-y-4 text-xs sm:text-sm text-[#4A564A] leading-relaxed">
            <div className="flex items-center gap-2 text-forest-800 font-bold uppercase tracking-wider text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>My NutriFit Ai Privacy Charter (/privacy)</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
              Privacy &amp; Data Protection Overview
            </h3>
            <p>
              Last Updated: November 2026 • Validated across iOS 17+ and Android 14+
            </p>
            <div className="space-y-3 pt-2">
              <h4 className="font-semibold text-base text-[#192019]">1. Zero Data Monetization</h4>
              <p>
                My NutriFit Ai will never sell, lease, license, or provide telemetry regarding your weight logs, body metrics, dietary habits, or workout history to any third party, broker, or insurance carrier under any circumstances.
              </p>
              <h4 className="font-semibold text-base text-[#192019]">2. Native Biometric Sandbox</h4>
              <p>
                Integration with Apple HealthKit and Google Health Connect runs within your operating system's local permission sandbox. Readings are ingested for on-device calculation and never transmitted to advertising networks.
              </p>
              <h4 className="font-semibold text-base text-[#192019]">3. Cryptographic Deletion</h4>
              <p>
                When you tap "Delete Account" in the My NutriFit Ai mobile settings, an asynchronous cryptographic shredding command is executed across all replica clusters. All telemetry associated with your account key is permanently and irrecoverably erased within 60 seconds.
              </p>
            </div>
          </div>
        )}

        {type === "terms" && (
          <div className="space-y-4 text-xs sm:text-sm text-[#4A564A] leading-relaxed">
            <div className="flex items-center gap-2 text-forest-800 font-bold uppercase tracking-wider text-xs">
              <FileText className="w-4 h-4" />
              <span>Terms of Service (/terms)</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
              Agreement &amp; Clinical Boundaries
            </h3>
            <div className="p-3 bg-[#E8EFE6]/70 rounded-xl border border-[#C3D9C0] text-[#192019] text-xs font-medium">
              Medical Disclaimer: My NutriFit Ai provides nutritional wellness suggestions and is not a substitute for clinical medical diagnosis or treatment.
            </div>
            <div className="space-y-3 pt-2">
              <h4 className="font-semibold text-base text-[#192019]">1. Educational and Informational Nature</h4>
              <p>
                My NutriFit Ai assists individuals with lifestyle habits, meal composition, and exercise form powered by verified databases (including the MuscleWiki library and Monash FODMAP literature). It does not prescribe medications, calculate clinical insulin doses for acute type 1 diabetes, or replace licensed physician care.
              </p>
              <h4 className="font-semibold text-base text-[#192019]">2. Member Conduct &amp; Accuracy</h4>
              <p>
                You agree to supply accurate physiological details (such as known allergies and diagnosed celiac disease) to ensure the adaptive recommendation algorithms appropriately filter food triggers.
              </p>
            </div>
          </div>
        )}

        {type === "support" && (
          <div className="space-y-4 text-xs sm:text-sm text-[#4A564A] leading-relaxed">
            <div className="flex items-center gap-2 text-forest-800 font-bold uppercase tracking-wider text-xs">
              <LifeBuoy className="w-4 h-4" />
              <span>Member Concierge &amp; Clinical Support (/support)</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
              How can we assist your ritual?
            </h3>
            <p>
              Our dedicated support team includes registered dietitians and biomedical technical specialists available Monday through Friday.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="bg-white p-4 rounded-xl border border-[#E6EAE2]">
                <span className="font-semibold text-[#192019] block mb-1">Steps &amp; Activity Questions</span>
                <p className="text-xs text-[#707E70]">
                  Troubleshoot step count, active calories, and account sync settings across iOS and Android.
                </p>
                <span className="text-xs font-semibold text-forest-800 mt-2 block">support@mynutrifitai.com</span>
              </div>
              <div className="bg-white p-4 rounded-xl border border-[#E6EAE2]">
                <span className="font-semibold text-[#192019] block mb-1">Dietitian Inquiries</span>
                <p className="text-xs text-[#707E70]">
                  Questions on custom low-FODMAP substitutions or kidney/renal macro considerations.
                </p>
                <span className="text-xs font-semibold text-forest-800 mt-2 block">clinical@mynutrifitai.com</span>
              </div>
            </div>
          </div>
        )}

        {type === "contact" && (
          <div className="space-y-4 text-xs sm:text-sm text-[#4A564A] leading-relaxed">
            <div className="flex items-center gap-2 text-forest-800 font-bold uppercase tracking-wider text-xs">
              <Mail className="w-4 h-4" />
              <span>Contact My NutriFit Ai</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#192019] tracking-tight">
              Get in Touch with Our Team
            </h3>
            <p>
              For press inquiries, clinical partnership opportunities, or institutional research studies:
            </p>
            <div className="bg-white p-5 rounded-xl border border-[#E6EAE2] space-y-2">
              <div className="font-semibold text-[#192019]">My NutriFit Ai Inc.</div>
              <div className="text-xs text-[#707E70]">San Francisco, CA &amp; Zurich, Switzerland</div>
              <div className="text-xs text-forest-800 font-medium pt-1">hello@mynutrifitai.com</div>
            </div>
          </div>
        )}

        <div className="pt-6 mt-6 border-t border-[#E6EAE2] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 transition-colors"
          >
            Close Document
          </button>
        </div>
      </div>
    </div>
  );
}
