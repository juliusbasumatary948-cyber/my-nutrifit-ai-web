"use client";

import React from "react";
import type { SculpturalGoalKey } from "./SculpturalFigure";

interface HeroHumanNotesProps {
  selectedGoalKey: SculpturalGoalKey | null;
  variant: "desktop" | "mobile";
}

interface BodyGoalMetrics {
  bodyTitle: string;
  bodySub: string;
  bodyCurve: string;
  energyVal: string;
  energySub: string;
  energyCurve: string;
  workoutTitle: string;
  workoutSub: string;
  ringOffset: number;
  upperPct: number;
  corePct: number;
  lowerPct: number;
}

const BODY_METRICS: Record<"default" | SculpturalGoalKey, BodyGoalMetrics> = {
  default: {
    bodyTitle: "Maintain & Tone",
    bodySub: "Weight & measurements",
    bodyCurve: "M2 14 C28 12, 52 15, 78 10 C98 7, 108 8, 118 7",
    energyVal: "2,150 kcal",
    energySub: "Intake & movement",
    energyCurve: "M2 18 C22 8, 44 16, 68 9 C90 4, 104 11, 118 4",
    workoutTitle: "3× / wk · Strength",
    workoutSub: "Sets, duration & form",
    ringOffset: 34,
    upperPct: 72,
    corePct: 64,
    lowerPct: 78,
  },
  "fat-loss": {
    bodyTitle: "Steady Fat Loss",
    bodySub: "Protect lean muscle",
    bodyCurve: "M2 5 C28 9, 54 11, 78 15 C98 17, 108 18, 118 19",
    energyVal: "1,780 kcal",
    energySub: "Gentle deficit + steps",
    energyCurve: "M2 16 C22 10, 46 14, 72 8 C94 6, 106 10, 118 6",
    workoutTitle: "3× / wk + Steps",
    workoutSub: "Full-body resistance",
    ringOffset: 26,
    upperPct: 68,
    corePct: 74,
    lowerPct: 82,
  },
  "muscle-gain": {
    bodyTitle: "Lean Mass Build",
    bodySub: "Weekly body trend",
    bodyCurve: "M2 18 C28 15, 52 12, 78 9 C98 7, 108 6, 118 4",
    energyVal: "2,640 kcal",
    energySub: "Mild surplus target",
    energyCurve: "M2 17 C24 9, 48 13, 72 7 C94 3, 106 8, 118 3",
    workoutTitle: "4× / wk · Lifting",
    workoutSub: "Compound lift focus",
    ringOffset: 18,
    upperPct: 88,
    corePct: 70,
    lowerPct: 86,
  },
  "balanced-eating": {
    bodyTitle: "Balanced Health",
    bodySub: "Steady weekly check-ins",
    bodyCurve: "M2 13 C28 11, 56 12, 82 10 C100 9, 110 9, 118 8",
    energyVal: "2,120 kcal",
    energySub: "Everyday energy focus",
    energyCurve: "M2 17 C26 10, 48 14, 72 9 C94 6, 108 9, 118 6",
    workoutTitle: "2–3× / wk + Flow",
    workoutSub: "Strength & mobility",
    ringOffset: 30,
    upperPct: 66,
    corePct: 78,
    lowerPct: 72,
  },
  consistency: {
    bodyTitle: "Sustainable Pace",
    bodySub: "Simple progress logs",
    bodyCurve: "M2 13 C28 11, 56 12, 82 10 C100 9, 110 9, 118 8",
    energyVal: "2,050 kcal",
    energySub: "Daily routine balance",
    energyCurve: "M2 16 C26 11, 48 14, 72 10 C94 7, 108 9, 118 7",
    workoutTitle: "25–35 min Plans",
    workoutSub: "Fits your schedule",
    ringOffset: 28,
    upperPct: 70,
    corePct: 70,
    lowerPct: 70,
  },
};

export default function HeroHumanNotes({
  selectedGoalKey,
  variant,
}: HeroHumanNotesProps) {
  const m = selectedGoalKey ? BODY_METRICS[selectedGoalKey] : BODY_METRICS.default;

  const bodyCard = (
    <div
      data-testid={variant === "desktop" ? "human-note-body" : undefined}
      className="glass-note rounded-2xl p-2.5 sm:p-3 text-left"
    >
      <div className="text-[10.5px] font-semibold text-[#1B4329] tracking-tight leading-tight">
        Body Goal &amp; Weight
      </div>
      <div className="text-[12px] font-bold text-[#192019] mt-0.5 leading-tight">
        {m.bodyTitle}
      </div>
      <div className="text-[9.5px] text-[#3E4A3E] mt-0.5 leading-tight">
        {m.bodySub}
      </div>
      <svg viewBox="0 0 120 24" className="w-full h-5 mt-1.5" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`bodyArea-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#236836" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#236836" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`${m.bodyCurve} L118 24 L2 24 Z`}
          fill={`url(#bodyArea-${variant})`}
        />
        <path
          d={m.bodyCurve}
          stroke="#236836"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );

  const energyCard = (
    <div
      data-testid={variant === "desktop" ? "human-note-energy" : undefined}
      className="glass-note rounded-2xl p-2.5 sm:p-3 text-left"
    >
      <div className="text-[10.5px] font-semibold text-[#1B4329] tracking-tight leading-tight">
        Daily Energy Balance
      </div>
      <svg viewBox="0 0 120 24" className="w-full h-5 mt-1" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`energyArea-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#236836" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#236836" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d={`${m.energyCurve} L118 24 L2 24 Z`}
          fill={`url(#energyArea-${variant})`}
        />
        <path
          d={m.energyCurve}
          stroke="#236836"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="text-[12.5px] font-bold text-[#192019] tabular-nums leading-tight mt-0.5">
        {m.energyVal}{" "}
        <span className="text-[9px] font-medium text-[#526B4E]">target</span>
      </div>
      <div className="text-[9.5px] text-[#3E4A3E] mt-0.5 leading-tight">
        {m.energySub}
      </div>
    </div>
  );

  const workoutCard = (
    <div
      data-testid={variant === "desktop" ? "human-note-workout" : undefined}
      className="glass-note rounded-2xl p-2.5 sm:p-3 text-left flex items-center gap-2"
    >
      <svg
        viewBox="0 0 40 40"
        className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="rgba(27,67,41,0.14)"
          strokeWidth="4"
        />
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          stroke="#236836"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="100.5"
          strokeDashoffset={m.ringOffset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="min-w-0">
        <div className="text-[10.5px] font-semibold text-[#1B4329] tracking-tight leading-tight">
          Guided Workout
        </div>
        <div className="text-[11px] font-bold text-[#192019] mt-0.5 leading-tight">
          {m.workoutTitle}
        </div>
        <div className="text-[9px] text-[#3E4A3E] mt-0.5 leading-tight">
          {m.workoutSub}
        </div>
      </div>
    </div>
  );

  const muscleCard = (
    <div
      data-testid={variant === "desktop" ? "human-note-muscles" : undefined}
      className="glass-note rounded-2xl p-2.5 sm:p-3 text-left space-y-1.5"
    >
      <div className="text-[10.5px] font-semibold text-[#1B4329] tracking-tight leading-tight">
        Muscle Group Focus
      </div>
      <div className="space-y-1 text-[9.5px]">
        <div className="flex items-center gap-1.5">
          <span className="w-8 text-[#3E4A3E] shrink-0">Upper</span>
          <div className="flex-1 h-1.5 rounded-full bg-[#1B4329]/12 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#236836] transition-all duration-500"
              style={{ width: `${m.upperPct}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-8 text-[#3E4A3E] shrink-0">Core</span>
          <div className="flex-1 h-1.5 rounded-full bg-[#1B4329]/12 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#526B4E] transition-all duration-500"
              style={{ width: `${m.corePct}%` }}
            />
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-8 text-[#3E4A3E] shrink-0">Lower</span>
          <div className="flex-1 h-1.5 rounded-full bg-[#1B4329]/12 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#1B4329] transition-all duration-500"
              style={{ width: `${m.lowerPct}%` }}
            />
          </div>
        </div>
      </div>
      <div className="text-[9px] text-[#3E4A3E] leading-tight">
        Weekly training split
      </div>
    </div>
  );

  if (variant === "mobile") {
    return (
      <div
        data-testid="human-notes-mobile"
        className="lg:hidden grid grid-cols-2 gap-2.5 w-full max-w-[360px] mx-auto mt-6"
      >
        {bodyCard}
        {workoutCard}
        {energyCard}
        {muscleCard}
      </div>
    );
  }

  return (
    <div
      data-testid="human-notes-desktop"
      aria-hidden="true"
      className="hidden lg:block pointer-events-none absolute inset-0 z-30"
    >
      {/* Top-Left: Body Goal & Weight */}
      <div className="absolute left-0 top-[62px] w-[142px] xl:w-[150px]">
        {bodyCard}
      </div>

      {/* Bottom-Left: Daily Energy Balance */}
      <div className="absolute left-0 bottom-[56px] w-[142px] xl:w-[150px]">
        {energyCard}
      </div>

      {/* Top-Right: Guided Workout */}
      <div className="absolute right-0 top-[92px] w-[146px] xl:w-[154px]">
        {workoutCard}
      </div>

      {/* Bottom-Right: Muscle Group Focus */}
      <div className="absolute right-0 bottom-[62px] w-[146px] xl:w-[154px]">
        {muscleCard}
      </div>
    </div>
  );
}
