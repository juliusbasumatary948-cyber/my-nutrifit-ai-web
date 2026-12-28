"use client";

import React, { useEffect, useId, useState } from "react";
import NutriBot3D from "./NutriBot3D";

interface NutriBotProps {
  compact?: boolean;
  reactionKey?: number;
  introKey?: number;
  onApproachReady?: () => void;
  onApproachProgress?: (progress: number) => void;
}

function NutriBotSvg({
  compact = false,
  onApproachReady,
  onApproachProgress,
}: {
  compact?: boolean;
  onApproachReady?: () => void;
  onApproachProgress?: (progress: number) => void;
}) {
  const rawId = useId();
  const uid = rawId.replace(/:/g, "");
  const bodyGradId = `botBodyGrad-${uid}`;
  const sheenId = `botSheen-${uid}`;
  const antennaGlowId = `antennaGlow-${uid}`;
  const eyeGradId = `eyeGrad-${uid}`;

  const [lookX, setLookX] = useState<number>(0);
  const [tiltDeg, setTiltDeg] = useState<number>(0);
  const [isBlinking, setIsBlinking] = useState<boolean>(false);
  const [happyHop, setHappyHop] = useState<boolean>(false);

  useEffect(() => {
    if (!compact) {
      onApproachProgress?.(1);
      onApproachReady?.();
    }
  }, [compact, onApproachReady, onApproachProgress]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        const t = setTimeout(resolve, ms);
        timers.push(t);
      });

    const blinkOnce = async () => {
      if (cancelled) return;
      setIsBlinking(true);
      await wait(140);
      if (cancelled) return;
      setIsBlinking(false);
    };

    const runLoop = async () => {
      while (!cancelled) {
        // Center & initial blink
        setLookX(0);
        setTiltDeg(0);
        await wait(900);
        await blinkOnce();
        await wait(350);

        // Look Left
        if (cancelled) break;
        setLookX(-5.5);
        setTiltDeg(-2.5);
        await wait(1350);

        // Return Center & Blink
        if (cancelled) break;
        setLookX(0);
        setTiltDeg(0);
        await blinkOnce();
        await wait(650);

        // Look Right
        if (cancelled) break;
        setLookX(5.5);
        setTiltDeg(2.5);
        await wait(1350);

        // Return Center & Double Blink
        if (cancelled) break;
        setLookX(0);
        setTiltDeg(0);
        await blinkOnce();
        await wait(160);
        await blinkOnce();
        await wait(900);
      }
    };

    runLoop();

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
    };
  }, []);

  const triggerPlayfulReaction = () => {
    setIsBlinking(true);
    setHappyHop(true);
    setTimeout(() => setIsBlinking(false), 160);
    setTimeout(() => setHappyHop(false), 320);
  };

  const wrapperProps = compact
    ? {
        className: "relative inline-flex flex-col items-center select-none pointer-events-none",
      }
    : {
        onClick: triggerPlayfulReaction,
        onMouseEnter: triggerPlayfulReaction,
        className: "relative inline-flex flex-col items-center cursor-pointer select-none group",
        "aria-label": "My NutriFit Ai animated companion",
        role: "img" as const,
      };

  return (
    <div {...wrapperProps}>
      {/* Floating Bot Outer Wrapper */}
      <div className="bot-float">
        {/* Interactive Tilt & Hop Inner Wrapper */}
        <div
          className={`transition-transform duration-300 ease-out ${
            happyHop ? "-translate-y-3 scale-105" : ""
          }`}
          style={{
            transform: `rotate(${tiltDeg}deg)`,
          }}
        >
        <svg
          width={compact ? 36 : 168}
          height={compact ? 50 : 236}
          viewBox="0 0 120 168"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={
            compact
              ? "overflow-visible drop-shadow-[0_6px_12px_rgba(20,61,34,0.24)]"
              : "overflow-visible drop-shadow-[0_18px_32px_rgba(27,67,41,0.12)]"
          }
        >
          <defs>
            {/* Soft 3D matte sage capsule gradient matched to reference image */}
            <radialGradient
              id={bodyGradId}
              cx="36%"
              cy="28%"
              r="72%"
              fx="34%"
              fy="26%"
            >
              <stop offset="0%" stopColor="#E6F2E8" />
              <stop offset="52%" stopColor="#C1DDC4" />
              <stop offset="88%" stopColor="#A2C6A7" />
              <stop offset="100%" stopColor="#92B898" />
            </radialGradient>

            {/* Subtle top-left specular sheen */}
            <linearGradient id={sheenId} x1="20%" y1="15%" x2="75%" y2="85%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#1B4329" stopOpacity="0.08" />
            </linearGradient>

            {/* Glowing mint antenna tip halo */}
            <radialGradient id={antennaGlowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8BFF9F" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#6EEB83" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#6EEB83" stopOpacity="0" />
            </radialGradient>

            {/* Glossy deep forest-emerald eyes */}
            <radialGradient id={eyeGradId} cx="35%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#268C49" />
              <stop offset="60%" stopColor="#13572C" />
              <stop offset="100%" stopColor="#093418" />
            </radialGradient>
          </defs>

          {/* Soft Mint Antenna Stem & Glowing Bulb */}
          <g
            style={{
              transform: `translateX(${(lookX * 0.25).toFixed(2)}px)`,
              transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <path
              d="M60 44 C60 32, 62 24, 67 17"
              stroke="#9FC3A4"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
            />
            {/* Ambient mint glow around tip */}
            <circle cx="68.5" cy="14.5" r="14" fill={`url(#${antennaGlowId})`} />
            {/* Solid glowing tip bead */}
            <circle cx="68.5" cy="14.5" r="5.5" fill="#8CF79E" />
            <circle cx="67" cy="13" r="1.8" fill="#E6FFEA" />
          </g>

          {/* Rounded Capsule Body */}
          <rect
            x="16"
            y="40"
            width="88"
            height="112"
            rx="44"
            fill={`url(#${bodyGradId})`}
          />
          <rect
            x="16"
            y="40"
            width="88"
            height="112"
            rx="44"
            fill={`url(#${sheenId})`}
          />

          {/* Face Group: Eyes + Smile (shifts smoothly left and right) */}
          <g
            style={{
              transform: `translateX(${lookX}px)`,
              transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Left Eye */}
            <g
              style={{
                transformOrigin: "41px 86px",
                transform: `scaleY(${isBlinking ? 0.08 : 1})`,
                transition: "transform 110ms ease-in-out",
              }}
            >
              <circle cx="41" cy="86" r="5.8" fill={`url(#${eyeGradId})`} />
              <circle cx="39" cy="83.8" r="1.8" fill="#B5FBC1" opacity="0.92" />
            </g>

            {/* Right Eye */}
            <g
              style={{
                transformOrigin: "79px 86px",
                transform: `scaleY(${isBlinking ? 0.08 : 1})`,
                transition: "transform 110ms ease-in-out",
              }}
            >
              <circle cx="79" cy="86" r="5.8" fill={`url(#${eyeGradId})`} />
              <circle cx="77" cy="83.8" r="1.8" fill="#B5FBC1" opacity="0.92" />
            </g>

            {/* Gentle Smile */}
            <path
              d="M52.5 92.5 Q60 99 67.5 92.5"
              stroke="#143D22"
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </svg>
        </div>
      </div>

      {/* Soft Floating Ground Shadow (Hero only) */}
      {!compact && (
        <div className="bot-shadow -mt-2.5 w-[104px] h-3.5 rounded-full bg-[#1B4329]/15 blur-[5px]" />
      )}
    </div>
  );
}

/**
 * NutriBot companion: renders tactile WebGL 3D in Hero (with SVG fallback)
 * and crisp lightweight SVG inside compact mobile screen buttons.
 */
export default function NutriBot({
  compact = false,
  reactionKey = 0,
  introKey = 0,
  onApproachReady,
  onApproachProgress,
}: NutriBotProps) {
  if (compact) {
    return <NutriBotSvg compact />;
  }

  return (
    <NutriBot3D
      reactionKey={reactionKey}
      introKey={introKey}
      onApproachReady={onApproachReady}
      onApproachProgress={onApproachProgress}
      fallback={
        <NutriBotSvg
          onApproachReady={onApproachReady}
          onApproachProgress={onApproachProgress}
        />
      }
    />
  );
}
