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
      className={`sticky top-0 z-50 py-3 transition-colors duration-200 ${
        isScrolled
          ? "bg-[#FBF9F5]/95 border-b border-[#E6EAE2] shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800 rounded-lg p-1"
            aria-label="My NutriFit Ai Home"
          >
            {/* Official App Icon */}
            <div className="w-9 h-9 rounded-xl bg-white border border-[#E6EAE2] shadow-sm overflow-hidden flex items-center justify-center flex-shrink-0">
              <Image
                src="/app-icon.jpg"
                alt="My NutriFit Ai App Icon"
                width={36}
                height={36}
                className="w-full h-full object-contain scale-[1.15] group-hover:scale-[1.2] transition-transform duration-300"
                priority
              />
            </div>
            <span className="text-[18px] font-semibold tracking-tight text-[#192019] leading-none">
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

          {/* Header Coming Soon & Preview CTA (Replacing Store Badges) */}
          <div className="hidden sm:flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8EFE6] border border-[#C3D9C0] text-[11px] font-semibold tracking-wide text-[#1B4329] whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-[#236836]" />
              Coming Soon
            </span>

            <Link
              href="/#features"
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 active:scale-[0.98] transition-all shadow-sm whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-800"
            >
              Preview the app
            </Link>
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
              <Link
                href="/#features"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-forest-800 text-white text-xs font-semibold hover:bg-forest-700 active:scale-[0.98] transition-all shadow-sm"
              >
                Preview the app
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
