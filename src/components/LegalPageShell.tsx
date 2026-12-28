"use client";

import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { ChevronDown, Printer } from "lucide-react";

export interface LegalTocItem {
  id: string;
  number: string;
  title: string;
}

export type LegalBadgeStatus =
  | "Active on Website"
  | "Planned / Under Development"
  | "Coming Soon";

export function LegalStatusBadge({ label }: { label: LegalBadgeStatus }) {
  const isActive = label === "Active on Website";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
        isActive
          ? "bg-[#E8EFE6] text-[#1B4329] border-[#C3D9C0]"
          : "bg-[#F7F5F0] text-[#3E4A3E] border-[#E6EAE2]"
      }`}
    >
      {label}
    </span>
  );
}

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  introParagraphs: string[];
  effectiveDate: string;
  lastUpdated: string;
  headerExtras?: React.ReactNode;
  tocItems: LegalTocItem[];
  tocLabel: string;
  children: React.ReactNode;
}

/**
 * Shared Warm Botanical editorial shell for legal policy documents.
 * Provides responsive desktop sticky TOC, collapsible mobile TOC, active section tracking, and print support.
 */
export default function LegalPageShell({
  eyebrow,
  title,
  subtitle,
  introParagraphs,
  effectiveDate,
  lastUpdated,
  headerExtras,
  tocItems,
  tocLabel,
  children,
}: LegalPageShellProps) {
  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id ?? "");
  const [mobileTocOpen, setMobileTocOpen] = useState<boolean>(false);

  useEffect(() => {
    const elements = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-110px 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tocItems]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
    setMobileTocOpen(false);
  };

  const activeItem = tocItems.find((t) => t.id === activeId) ?? tocItems[0];
  const mobileTocId = "mobile-legal-toc";

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#192019]">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="pt-9 pb-9 sm:pt-11 sm:pb-11 border-b border-[#E6EAE2] bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1B4329]">
                  {eyebrow}
                </p>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E6EAE2] bg-[#FBF9F5] text-xs font-medium text-[#192019] hover:border-[#C3D9C0] hover:bg-[#E8EFE6]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4329]"
                >
                  <Printer className="w-3.5 h-3.5 text-[#1B4329]" aria-hidden="true" />
                  <span>Print / Save PDF</span>
                </button>
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#192019] leading-[1.12]">
                {title}
              </h1>

              <p className="text-base sm:text-lg font-medium text-[#1B4329] tracking-tight">
                {subtitle}
              </p>

              <div className="space-y-2.5 text-sm sm:text-[15px] text-[#3E4A3E] leading-relaxed pt-1">
                {introParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-[#E6EAE2] flex flex-wrap gap-x-8 gap-y-2 text-xs text-[#4A564A]">
                <div>
                  <span className="font-semibold text-[#192019]">Effective Date:</span>{" "}
                  {effectiveDate}
                </div>
                <div>
                  <span className="font-semibold text-[#192019]">Last Updated:</span>{" "}
                  {lastUpdated}
                </div>
              </div>
            </div>

            {headerExtras}
          </div>
        </section>

        {/* Body Layout: Mobile Collapsible TOC + Desktop Sticky Sidebar + Sections */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          {/* Mobile Collapsible Table of Contents */}
          <div className="lg:hidden mb-8 no-print">
            <div className="bg-white rounded-2xl border border-[#E6EAE2] overflow-hidden">
              <button
                type="button"
                aria-expanded={mobileTocOpen}
                aria-controls={mobileTocId}
                onClick={() => setMobileTocOpen((prev) => !prev)}
                className="w-full px-4 py-3.5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4329]"
              >
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#526B4E]">
                    Table of Contents
                  </div>
                  {activeItem && (
                    <div className="text-xs font-semibold text-[#192019] mt-0.5">
                      {activeItem.number}. {activeItem.title}
                    </div>
                  )}
                </div>
                <ChevronDown
                  aria-hidden="true"
                  className={`w-4 h-4 text-[#1B4329] transition-transform duration-200 ${
                    mobileTocOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {mobileTocOpen && (
                <nav
                  id={mobileTocId}
                  aria-label={`Mobile ${tocLabel}`}
                  className="border-t border-[#E6EAE2] px-2 py-2 max-h-80 overflow-y-auto space-y-0.5"
                >
                  {tocItems.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.id);
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={`block px-3 py-2 rounded-xl text-xs transition-colors ${
                          isActive
                            ? "bg-[#E8EFE6] text-[#1B4329] font-semibold"
                            : "text-[#3E4A3E] hover:bg-[#F7F5F0]"
                        }`}
                      >
                        <span className="tabular-nums text-[#526B4E] mr-2">{item.number}.</span>
                        {item.title}
                      </a>
                    );
                  })}
                </nav>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 no-print">
              <div className="sticky top-24 bg-white rounded-2xl border border-[#E6EAE2] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526B4E] pb-3 mb-2 border-b border-[#E6EAE2]">
                  Contents ({tocItems.length})
                </div>
                <nav
                  aria-label={tocLabel}
                  className="max-h-[calc(100vh-11rem)] overflow-y-auto space-y-0.5 pr-1"
                >
                  {tocItems.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.id);
                        }}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex items-baseline gap-2 px-3 py-1.5 rounded-lg text-xs leading-snug transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4329] ${
                          isActive
                            ? "bg-[#E8EFE6] text-[#1B4329] font-semibold border-l-2 border-[#1B4329]"
                            : "text-[#3E4A3E] hover:bg-[#F7F5F0] hover:text-[#192019]"
                        }`}
                      >
                        <span className="tabular-nums text-[11px] text-[#526B4E] shrink-0">
                          {item.number}
                        </span>
                        <span>{item.title}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Document Body */}
            <article className="lg:col-span-8 xl:col-span-9 legal-content bg-white rounded-3xl border border-[#E6EAE2] p-6 sm:p-10 lg:p-12 divide-y divide-[#E6EAE2]">
              {children}
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
