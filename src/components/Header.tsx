"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 16;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "/#features" },
    { label: "Shop", href: "/shop" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 py-4 transition-colors duration-200 ${
        isScrolled
          ? "bg-[#FBF9F5]/95 border-b border-[#E6EAE2] shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 rounded-lg p-1"
            aria-label="My NutriFit Ai Home"
          >
            {/* Official App Icon */}
            <div className="w-10 h-10 rounded-xl bg-white border border-[#E6EAE2] shadow-sm overflow-hidden flex items-center justify-center flex-shrink-0">
              <Image
                src="/app-icon.jpg"
                alt="My NutriFit Ai App Icon"
                width={40}
                height={40}
                className="w-full h-full object-contain scale-[1.15] group-hover:scale-[1.2] transition-transform duration-300"
                priority
              />
            </div>
            <span className="text-[20px] font-semibold tracking-tight text-[#192019] leading-none">
              My NutriFit Ai
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-8 text-[13px] font-medium text-[#4A564A]"
            aria-label="Primary Navigation"
          >
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-forest-800 transition-colors duration-200 relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 rounded"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Header Action Store Badges (Replacing "Get the App") */}
          <div className="hidden sm:flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8EFE6] border border-[#C3D9C0] text-[11px] font-semibold tracking-wide text-[#1B4329] whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#236836]" />
              Coming Soon
            </span>

            <a
              href="/#download"
              aria-label="Download on the App Store"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1A1D21] text-white border border-black/20 hover:bg-black active:scale-[0.98] transition-all shadow-sm"
            >
              <svg className="w-5 h-5 fill-current text-white flex-shrink-0" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.78 1.06-1.85.94-2.93-.93.04-2.03.63-2.68 1.39-.58.67-.99 1.76-.85 2.81 1.03.08 2.06-.52 2.59-1.27z" />
              </svg>
              <div className="text-left leading-none">
                <div className="text-[7.5px] font-normal text-white/90 tracking-[0.01em]">
                  Download on the
                </div>
                <div className="text-[13px] font-semibold text-white tracking-tight mt-0.5">
                  App Store
                </div>
              </div>
            </a>

            <a
              href="/#download"
              aria-label="Get it on Google Play"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#000000] text-white border border-[#A6A6A6]/80 hover:border-white active:scale-[0.98] transition-all shadow-sm"
            >
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3.6 2.5C3.3 2.8 3.1 3.3 3.1 4V20C3.1 20.7 3.3 21.2 3.6 21.5L3.7 21.6L13.5 11.8V11.6V11.4L3.7 1.6L3.6 2.5Z"
                  fill="#00D2FF"
                />
                <path
                  d="M16.8 15.1L13.5 11.8V11.4L16.8 8.1L16.9 8.2L20.8 10.4C21.9 11 21.9 12.2 20.8 12.8L16.9 15L16.8 15.1Z"
                  fill="#FFCE00"
                />
                <path
                  d="M16.9 15L13.5 11.6L3.6 21.5C4 21.9 4.7 22 5.5 21.5L16.9 15Z"
                  fill="#F63448"
                />
                <path
                  d="M16.9 8.2L5.5 1.7C4.7 1.2 4 1.3 3.6 1.7L13.5 11.6L16.9 8.2Z"
                  fill="#00F076"
                />
              </svg>
              <div className="text-left leading-none">
                <div className="text-[7px] font-medium uppercase tracking-[0.06em] text-white/90">
                  GET IT ON
                </div>
                <div className="text-[12.5px] font-semibold text-white tracking-tight mt-0.5">
                  Google Play
                </div>
              </div>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#192019] hover:bg-[#E8EFE6] transition-colors focus:outline-none focus:ring-2 focus:ring-forest-800"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FBF9F5] border-b border-[#E6EAE2] px-6 py-6 space-y-4 shadow-lg animate-fadeIn">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#192019] hover:text-forest-800 transition-colors py-1.5 border-b border-[#E6EAE2]/50"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="pt-2 space-y-2.5">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8EFE6] border border-[#C3D9C0] text-[11px] font-semibold tracking-wide text-[#1B4329]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#236836]" />
                Coming Soon
              </span>
            </div>
            <div className="flex flex-wrap gap-2.5">
            <a
              href="/#download"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#1A1D21] text-white border border-black/20"
            >
              <svg className="w-5 h-5 fill-current text-white flex-shrink-0" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.63-.78 1.06-1.85.94-2.93-.93.04-2.03.63-2.68 1.39-.58.67-.99 1.76-.85 2.81 1.03.08 2.06-.52 2.59-1.27z" />
              </svg>
              <div className="text-left leading-none">
                <div className="text-[7.5px] font-normal text-white/90">Download on the</div>
                <div className="text-[12.5px] font-semibold text-white mt-0.5">App Store</div>
              </div>
            </a>
            <a
              href="/#download"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-black text-white border border-[#A6A6A6]/80"
            >
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                <path d="M3.6 2.5C3.3 2.8 3.1 3.3 3.1 4V20C3.1 20.7 3.3 21.2 3.6 21.5L3.7 21.6L13.5 11.8V11.6V11.4L3.7 1.6L3.6 2.5Z" fill="#00D2FF" />
                <path d="M16.8 15.1L13.5 11.8V11.4L16.8 8.1L16.9 8.2L20.8 10.4C21.9 11 21.9 12.2 20.8 12.8L16.9 15L16.8 15.1Z" fill="#FFCE00" />
                <path d="M16.9 15L13.5 11.6L3.6 21.5C4 21.9 4.7 22 5.5 21.5L16.9 15Z" fill="#F63448" />
                <path d="M16.9 8.2L5.5 1.7C4.7 1.2 4 1.3 3.6 1.7L13.5 11.6L16.9 8.2Z" fill="#00F076" />
              </svg>
              <div className="text-left leading-none">
                <div className="text-[7px] font-medium uppercase tracking-[0.06em] text-white/90">GET IT ON</div>
                <div className="text-[12.5px] font-semibold text-white mt-0.5">Google Play</div>
              </div>
            </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
