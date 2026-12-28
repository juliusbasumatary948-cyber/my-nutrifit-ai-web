"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDownRight, Play } from "lucide-react";
import NutriBot from "./NutriBot";
import SculpturalFigure from "./SculpturalFigure";
import HeroSidePhone from "./HeroSidePhone";
import HeroHumanNotes from "./HeroHumanNotes";

const PROGRESS_RING_RADIUS = 16;
const PROGRESS_RING_CIRCUMFERENCE = 2 * Math.PI * PROGRESS_RING_RADIUS;

export default function Hero() {
  const [reactionKey, setReactionKey] = useState<number>(0);
  const [introKey, setIntroKey] = useState<number>(0);
  // Stages: 0 = bot approaching from far back, 1 = Message 1 visible, 2 = Message 2 visible
  const [chatStage, setChatStage] = useState<0 | 1 | 2>(0);
  const [isPlanOpen, setIsPlanOpen] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);
  const hoverOpenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);

  const clearStageTimers = useCallback(() => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  }, []);

  const clearHoverTimers = useCallback(() => {
    if (hoverOpenTimerRef.current) {
      clearTimeout(hoverOpenTimerRef.current);
      hoverOpenTimerRef.current = null;
    }
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const handleApproachProgress = useCallback((progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    if (progressCircleRef.current) {
      progressCircleRef.current.style.strokeDashoffset = String(
        PROGRESS_RING_CIRCUMFERENCE * (1 - clamped)
      );
    }
  }, []);

  const scheduleSecondMessage = useCallback(() => {
    clearStageTimers();
    // Hold "Hey, I'm your personal AI." for ~2 seconds before showing the next chat + goals
    const t2 = setTimeout(() => {
      setChatStage(2);
      setReactionKey((k) => k + 1);
    }, 2000);
    timersRef.current.push(t2);
  }, [clearStageTimers]);

  const handleApproachReady = useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clearStageTimers();
      setChatStage(2);
      return;
    }
    setChatStage((prev) => {
      if (prev >= 1) return prev;
      scheduleSecondMessage();
      return 1;
    });
  }, [clearStageTimers, scheduleSecondMessage]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      clearStageTimers();
      handleApproachProgress(1);
      setChatStage(2);
      return;
    }

    // Safety fallback after the ~2.8s approach if intersection/WebGL callback is delayed
    const safety = setTimeout(() => {
      setChatStage((prev) => {
        if (prev === 0) {
          handleApproachProgress(1);
          scheduleSecondMessage();
          return 1;
        }
        return prev;
      });
    }, 3400);

    return () => {
      clearTimeout(safety);
      clearStageTimers();
    };
  }, [introKey, clearStageTimers, scheduleSecondMessage, handleApproachProgress]);

  // On touch / narrow screens without mouse hover, reveal the floating phone smoothly on scroll
  useEffect(() => {
    const el = stageContainerRef.current;
    if (!el) return;
    const isDesktopHover = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)"
    ).matches;
    if (isDesktopHover) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsPlanOpen(entry.isIntersecting && entry.intersectionRatio >= 0.35);
      },
      { threshold: [0, 0.35, 0.65] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // While the phone is open on desktop, keep it open all the way to the very right edge
  // of the screen; only flip back when the pointer moves left past the stage or vertically away.
  useEffect(() => {
    if (!isPlanOpen) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) {
      return;
    }

    const onWindowPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const stage = stageContainerRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const insideVerticalBand = e.clientY >= rect.top - 48 && e.clientY <= rect.bottom + 48;
      const onStageOrRightSide = insideVerticalBand && e.clientX >= rect.left - 16;

      if (onStageOrRightSide) {
        clearHoverTimers();
      } else if (!hoverCloseTimerRef.current) {
        hoverCloseTimerRef.current = setTimeout(() => {
          hoverCloseTimerRef.current = null;
          setIsPlanOpen(false);
        }, 140);
      }
    };

    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onWindowPointerMove);
  }, [isPlanOpen, clearHoverTimers]);

  useEffect(() => {
    return () => clearHoverTimers();
  }, [clearHoverTimers]);

  const handleStageMouseEnter = () => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    clearHoverTimers();
    if (isPlanOpen) return;
    hoverOpenTimerRef.current = setTimeout(() => {
      hoverOpenTimerRef.current = null;
      setIsPlanOpen(true);
    }, 180);
  };

  const handleStageMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    clearHoverTimers();
    const stage = stageContainerRef.current;
    if (stage && isPlanOpen) {
      const rect = stage.getBoundingClientRect();
      const insideVerticalBand = e.clientY >= rect.top - 48 && e.clientY <= rect.bottom + 48;
      // Moving to/past the very right side keeps the mobile visible instead of flipping back
      if (insideVerticalBand && e.clientX >= rect.right - 24) {
        return;
      }
    }
    hoverCloseTimerRef.current = setTimeout(() => {
      hoverCloseTimerRef.current = null;
      setIsPlanOpen(false);
    }, 140);
  };

  const handleStageTouchToggle = () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) {
      return;
    }
    setIsPlanOpen((prev) => !prev);
  };

  const handleReplay = () => {
    clearStageTimers();
    handleApproachProgress(0);
    setChatStage(0);
    setIntroKey((k) => k + 1);
  };

  return (
    <section className="relative pt-3 pb-7 md:pt-4 md:pb-8 overflow-hidden bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: 3D NutriBot + Staged Warm Botanical Chat + Headline */}
          <div className="lg:col-span-6 min-w-0 space-y-3.5 text-left">
            {/* Depth-Approaching 3D NutriBot + Two-Step Warm Botanical Speech Bubble */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 sm:gap-4">
              <div className="relative -ml-1 sm:-ml-2 shrink-0">
                <NutriBot
                  reactionKey={reactionKey}
                  introKey={introKey}
                  onApproachReady={handleApproachReady}
                  onApproachProgress={handleApproachProgress}
                />

                {/* Round Play Button with Synced Circular Progress Ring at Bot's Bottom-Right Corner */}
                <button
                  type="button"
                  data-testid="bot-play-button"
                  onClick={handleReplay}
                  aria-label="Play bot entrance animation"
                  title="Play animation"
                  className="absolute bottom-1 right-0 z-20 w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm border border-[#E6EAE2] shadow-[0_6px_18px_-4px_rgba(27,67,41,0.18)] flex items-center justify-center text-[#1B4329] hover:bg-[#E8EFE6] hover:scale-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4329]"
                >
                  <svg
                    viewBox="0 0 36 36"
                    className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="18"
                      cy="18"
                      r={PROGRESS_RING_RADIUS}
                      fill="none"
                      stroke="#E6EAE2"
                      strokeWidth="2.5"
                    />
                    <circle
                      ref={progressCircleRef}
                      data-testid="bot-progress-ring"
                      cx="18"
                      cy="18"
                      r={PROGRESS_RING_RADIUS}
                      fill="none"
                      stroke="#236836"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={PROGRESS_RING_CIRCUMFERENCE}
                      strokeDashoffset={PROGRESS_RING_CIRCUMFERENCE}
                    />
                  </svg>
                  <Play className="w-3.5 h-3.5 fill-current translate-x-[0.5px] relative z-10" />
                </button>
              </div>

              {/* Sequential Glassy Message Boxes (hidden cleanly while bot travels forward; shown only after reaching user) */}
              <div
                className="relative flex-1 min-w-0 w-full sm:mt-1 min-h-[112px] flex flex-col justify-center gap-2"
                aria-live="polite"
              >
                {/* Soft botanical refraction glow behind chat stack so frosted glass borders pop visibly */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-2 rounded-3xl bg-[radial-gradient(ellipse_at_45%_45%,rgba(195,217,192,0.34)_0%,rgba(35,104,54,0.1)_48%,transparent_75%)] blur-md -z-10"
                />

                {chatStage >= 1 && (
                  /* First Box: Hey, I'm your personal AI. */
                  <div
                    data-testid="hero-chat-bubble-1"
                    className="glass-note relative rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 animate-fadeIn"
                  >
                    {/* Frosted glass speech pointer */}
                    <span
                      aria-hidden="true"
                      className="sm:hidden absolute -top-[7px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 bg-[#ECF3EB]/65 backdrop-blur-md border-t border-l border-white/85"
                    />
                    <span
                      aria-hidden="true"
                      className="hidden sm:block absolute top-4 -left-[7px] w-3.5 h-3.5 rotate-45 bg-[#ECF3EB]/65 backdrop-blur-md border-b border-l border-white/85"
                    />
                    <p className="text-[13.5px] sm:text-sm text-[#192019] font-medium leading-relaxed">
                      Hey, I&apos;m your personal AI.
                    </p>
                  </div>
                )}

                {chatStage >= 2 && (
                  /* Second Box: Supportive Capabilities Message */
                  <div
                    data-testid="hero-chat-bubble-2"
                    className="glass-note rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 animate-fadeIn"
                  >
                    <p className="text-[13.5px] sm:text-sm text-[#192019] leading-relaxed font-medium">
                      I&apos;m here to make your workouts, nutrition, and fitness journey easier.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-semibold text-[#192019] tracking-[-0.025em] leading-[1.1]">
              Meet your personal{" "}
              <span className="text-forest-700 block sm:inline">
                nutritionist &amp; exercise coach.
              </span>
            </h1>

            {/* Subhead */}
            <p className="text-sm sm:text-[15px] text-[#3E4A3E] leading-relaxed max-w-lg font-normal">
              Personalized meal planning, daily macro tracking, and guided workouts built around your routine.
            </p>

            {/* Elevated First-View Primary Action Row */}
            <div className="pt-0.5 flex flex-wrap items-center gap-2.5">
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#1B4329] text-white text-[13px] font-semibold hover:bg-[#236836] active:scale-[0.98] transition-all shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4329]"
              >
                <span>Preview the app</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Centered 3D Human + Body Glass Notes -> Flip-Dissolve into Phone & Produce */}
          <div className="lg:col-span-6 min-w-0 flex flex-col items-center lg:items-end">
            <div
              ref={stageContainerRef}
              onMouseEnter={handleStageMouseEnter}
              onMouseLeave={handleStageMouseLeave}
              onClick={handleStageTouchToggle}
              className="relative w-full max-w-[390px] sm:max-w-[440px] lg:max-w-[528px] h-[400px] sm:h-[440px] lg:h-[468px] flex items-center justify-center overflow-visible"
            >
              {/* Soft Botanical Refraction Orbs Behind Stage (makes glassmorphism visibly frosted on light linen) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-12 w-36 h-36 rounded-full bg-[radial-gradient(circle,rgba(35,104,54,0.22)_0%,rgba(195,217,192,0.18)_48%,transparent_72%)] blur-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 top-20 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(82,107,78,0.22)_0%,rgba(195,217,192,0.2)_50%,transparent_72%)] blur-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-6 bottom-12 w-36 h-36 rounded-full bg-[radial-gradient(circle,rgba(195,217,192,0.42)_0%,rgba(35,104,54,0.12)_52%,transparent_74%)] blur-md"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-4 bottom-10 w-40 h-40 rounded-full bg-[radial-gradient(circle,rgba(35,104,54,0.2)_0%,rgba(195,217,192,0.22)_50%,transparent_72%)] blur-md"
              />

              {/* Layer 1a: Free-Floating 3D Human (rotates 180°, recedes, dissolves) */}
              <div
                data-testid="hero-sculptural-figure"
                aria-hidden={isPlanOpen}
                className={`absolute inset-0 flex items-center justify-center motion-reduce:transition-none ${
                  isPlanOpen
                    ? "z-10 opacity-0 scale-[0.86] blur-[8px] pointer-events-none transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    : "z-20 opacity-100 scale-100 pointer-events-auto transition-all duration-[760ms] delay-[100ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                }`}
              >
                <div className="w-[244px] sm:w-[272px] lg:w-[290px] h-[364px] sm:h-[404px] lg:h-[432px] shrink-0">
                  <SculpturalFigure
                    selectedGoalKey={null}
                    reactionKey={reactionKey}
                    flipped={isPlanOpen}
                  />
                </div>
              </div>

              {/* Layer 1b: Body Glass Notes as sibling so backdrop-filter directly refracts the 3D human, orbs & canvas */}
              <div
                aria-hidden={isPlanOpen}
                className={`pointer-events-none absolute inset-0 motion-reduce:transition-none ${
                  isPlanOpen
                    ? "z-10 opacity-0 scale-[0.88] blur-[6px] transition-all duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    : "z-30 opacity-100 scale-100 transition-all duration-[720ms] delay-[120ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                }`}
              >
                <HeroHumanNotes
                  selectedGoalKey={null}
                  variant="desktop"
                />
              </div>

              {/* Layer 2: Centered Floating Mini-Phone + Orbiting Produce */}
              <div
                className={`relative flex items-center justify-center ${
                  isPlanOpen ? "z-20 pointer-events-auto" : "z-10 pointer-events-none"
                }`}
              >
                <HeroSidePhone
                  selectedGoalKey={null}
                  open={isPlanOpen}
                />
              </div>
            </div>

            {/* Mobile 2x2 Frosted Glass Body Notes beneath the Human Stage */}
            <HeroHumanNotes
              selectedGoalKey={null}
              variant="mobile"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
