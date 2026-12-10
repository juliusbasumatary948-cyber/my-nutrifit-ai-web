"use client";

import React from "react";
import Image from "next/image";
import { Star, ShieldCheck } from "lucide-react";

export default function AppDownloadBanner() {

  return (
    <section id="download" className="py-20 md:py-28 bg-[#1B4329] text-[#FBF9F5] relative overflow-hidden">
      {/* Botanical organic watermark texture */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-forest-700/20 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -top-20 w-96 h-96 rounded-full bg-[#236836]/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          
          <div className="w-16 h-16 rounded-2xl bg-white shadow-lg border border-white/40 overflow-hidden mx-auto flex items-center justify-center">
            <Image
              src="/app-icon.jpg"
              alt="My NutriFit Ai App Icon"
              width={64}
              height={64}
              className="w-full h-full object-contain scale-[1.15]"
            />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-white leading-[1.12]">
            Start training and eating smarter.
          </h2>

          <p className="text-base sm:text-lg text-white/80 leading-relaxed font-normal max-w-2xl mx-auto">
            Join early access members experiencing balanced post-meal energy, undisturbed gut comfort, and metabolic resilience without restrictive dieting.
          </p>

          {/* Download App Store & Google Play Badges */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            {/* Apple App Store */}
            <a
              href="#app-store"
              onClick={(e) => {
                e.preventDefault();
                alert("Redirecting to My NutriFit Ai on the Apple App Store (iOS 17+)...");
              }}
              className="inline-flex items-center gap-3.5 px-6 py-3.5 rounded-2xl bg-white text-[#192019] hover:bg-[#FBF9F5] transition-all shadow-md group focus:outline-none focus:ring-2 focus:ring-[#C3D9C0]"
            >
              <svg className="w-6 h-6 fill-current text-[#192019]" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.78 1.06-1.85.94-2.93-.93.04-2.03.63-2.68 1.39-.58.67-.99 1.76-.85 2.81 1.03.08 2.06-.52 2.59-1.27z" />
              </svg>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-[#707E70] leading-none">
                  Download on the
                </div>
                <div className="text-sm font-bold tracking-wide text-[#192019] leading-tight mt-0.5">
                  Apple App Store
                </div>
              </div>
            </a>

            {/* Google Play */}
            <a
              href="#google-play"
              onClick={(e) => {
                e.preventDefault();
                alert("Redirecting to My NutriFit Ai on Google Play (Android 14+)...");
              }}
              className="inline-flex items-center gap-3.5 px-6 py-3.5 rounded-2xl bg-forest-900 border border-white/20 text-white hover:bg-forest-950 transition-all shadow-md group focus:outline-none focus:ring-2 focus:ring-[#C3D9C0]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3.6 2.5C3.3 2.8 3.1 3.3 3.1 4V20C3.1 20.7 3.3 21.2 3.6 21.5L3.7 21.6L13.5 11.8V11.6V11.4L3.7 1.6L3.6 2.5Z"
                  fill="#8EA98A"
                />
                <path
                  d="M16.8 15.1L13.5 11.8V11.4L16.8 8.1L16.9 8.2L20.8 10.4C21.9 11 21.9 12.2 20.8 12.8L16.9 15L16.8 15.1Z"
                  fill="#FBF9F5"
                />
                <path
                  d="M16.9 15L13.5 11.6L3.6 21.5C4 21.9 4.7 22 5.5 21.5L16.9 15Z"
                  fill="#C3D9C0"
                />
                <path
                  d="M16.9 8.2L5.5 1.7C4.7 1.2 4 1.3 3.6 1.7L13.5 11.6L16.9 8.2Z"
                  fill="#E8EFE6"
                />
              </svg>
              <div className="text-left">
                <div className="text-[10px] uppercase tracking-wider text-white/70 leading-none">
                  Get it on
                </div>
                <div className="text-sm font-bold tracking-wide text-white leading-tight mt-0.5">
                  Google Play
                </div>
              </div>
            </a>
          </div>

          {/* Security & Verification Note */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-white/70">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#C3D9C0]" />
              No credit card required for 14-day preview
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-[#C3D9C0] text-[#C3D9C0]" />
              4.9 ★ Rating across 12,400+ members
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
