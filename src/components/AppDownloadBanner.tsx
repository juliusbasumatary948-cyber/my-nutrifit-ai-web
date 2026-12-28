"use client";

import React from "react";
import Image from "next/image";

export default function AppDownloadBanner() {

  return (
    <section
      id="download"
      className="py-14 md:py-20 bg-transparent relative overflow-hidden border-t border-[#E6EAE2]/80"
    >
      {/* Subtle botanical ambient refraction orbs matching Hero & Features palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-6 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(195,217,192,0.42)_0%,rgba(35,104,54,0.1)_50%,transparent_74%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-2 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(35,104,54,0.16)_0%,rgba(195,217,192,0.22)_50%,transparent_74%)] blur-2xl"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-note max-w-3xl mx-auto rounded-3xl px-6 py-10 sm:px-10 sm:py-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-[#E6EAE2] overflow-hidden mx-auto flex items-center justify-center">
            <Image
              src="/app-icon.jpg"
              alt="My NutriFit Ai App Icon"
              width={48}
              height={48}
              className="w-full h-full object-contain scale-[1.15]"
            />
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-[34px] font-semibold tracking-[-0.02em] text-[#192019] leading-[1.15]">
            Start training and{" "}
            <span className="text-forest-700">eating smarter.</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-[#3E4A3E] leading-relaxed font-normal max-w-xl mx-auto">
            Join early access members experiencing balanced post-meal energy, undisturbed gut comfort, and metabolic resilience without restrictive dieting.
          </p>

          {/* Coming Soon Label & Single Preview CTA */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8EFE6]/90 border border-[#C3D9C0] text-[11px] font-semibold tracking-wide text-[#1B4329] whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#236836]" />
              Coming Soon
            </span>

            <a
              href="#features"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#1B4329] text-white text-[13px] font-semibold hover:bg-[#236836] active:scale-[0.98] transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4329]"
            >
              Preview the app
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
