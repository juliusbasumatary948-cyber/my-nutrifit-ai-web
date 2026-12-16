"use client";

import React, { useState } from "react";
import Link from "next/link";
import LegalModal from "./LegalModals";

export default function Footer() {
  const [modalType, setModalType] = useState<"privacy" | "terms" | "support" | "contact" | null>(null);

  return (
    <>
      <footer className="bg-[#F7F5F0] border-t border-[#E6EAE2] pt-12 pb-10 text-[#192019]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Legal & Privacy + Existing Support Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-8 border-b border-[#E6EAE2]">
            <div className="flex flex-col items-start gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-forest-800">
                Legal &amp; Privacy
              </h2>
              <ul className="flex flex-col items-start gap-2 text-xs text-[#4A564A]">
                <li>
                  <Link
                    href="/privacy-policy"
                    className="hover:text-forest-800 transition-colors font-medium"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-and-conditions"
                    className="hover:text-forest-800 transition-colors font-medium"
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy#medical-disclaimer"
                    className="hover:text-forest-800 transition-colors font-medium"
                  >
                    Medical Disclaimer
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy#cookies-and-technologies"
                    className="hover:text-forest-800 transition-colors font-medium"
                  >
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-start gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-forest-800">
                Support
              </h2>
              <ul className="flex flex-col items-start gap-2 text-xs text-[#4A564A]">
                <li>
                  <Link
                    href="/support"
                    className="hover:text-forest-800 transition-colors font-medium"
                  >
                    Help &amp; Support
                  </Link>
                </li>
                <li>
                  <Link
                    href="/support#contact"
                    className="hover:text-forest-800 transition-colors font-medium"
                  >
                    Contact Team
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Medical Disclaimer Callout (Mandatory & Grounded) */}
          <div className="py-6 border-b border-[#E6EAE2]">
            <div className="p-4 rounded-2xl bg-[#FBF9F5] border border-[#E6EAE2] text-xs text-[#707E70] leading-relaxed">
              <strong className="text-[#192019] font-semibold">Medical Disclaimer:</strong> My NutriFit Ai provides nutritional wellness suggestions and is not a substitute for clinical medical diagnosis or treatment. Always consult a board-certified physician or licensed registered dietitian before initiating restrictive elimination diets or managing diagnosed metabolic disorders such as Type 1 or Type 2 Diabetes.
            </div>
          </div>

          {/* Copyright & Social Links */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#707E70]">
            <div>
              &copy; {new Date().getFullYear()} My NutriFit Ai Health Technologies, Inc. All rights reserved.
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/healthy_it_?evlk=b213enFyZHVzbTA1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="My NutriFit Ai on Instagram"
                className="w-8 h-8 rounded-full bg-white border border-[#E6EAE2] flex items-center justify-center text-[#4A564A] hover:text-forest-800 hover:border-[#C3D9C0] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="My NutriFit Ai on LinkedIn"
                className="w-8 h-8 rounded-full bg-white border border-[#E6EAE2] flex items-center justify-center text-[#4A564A] hover:text-forest-800 hover:border-[#C3D9C0] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

        </div>
      </footer>

      {/* Interactive Legal Modals for /privacy, /terms, /support, /contact */}
      <LegalModal type={modalType} onClose={() => setModalType(null)} />
    </>
  );
}
