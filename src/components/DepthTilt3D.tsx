"use client";

import React, { useEffect, useRef, useState } from "react";

interface DepthTilt3DProps {
  children: React.ReactNode;
  className?: string;
  glareClassName?: string;
  maxTiltDeg?: number;
  scaleOnHover?: number;
  glare?: boolean;
}

/**
 * Hardware-accelerated CSS 3D tilt container.
 * Activates only on hover-capable desktop pointers and disables under prefers-reduced-motion
 * so touch scrolling and mobile carousels stay completely interference-free.
 */
export function DepthTilt3D({
  children,
  className = "",
  glareClassName = "rounded-[36px]",
  maxTiltDeg = 7,
  scaleOnHover = 1.014,
  glare = true,
}: DepthTilt3DProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const enabledRef = useRef<boolean>(false);

  const stateRef = useRef({
    targetRx: 0,
    targetRy: 0,
    targetScale: 1,
    currRx: 0,
    currRy: 0,
    currScale: 1,
    glareX: 50,
    glareY: 35,
    glareOpacity: 0,
    targetGlareOpacity: 0,
    rafId: null as number | null,
  });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    enabledRef.current = canHover && !reduced;

    return () => {
      if (stateRef.current.rafId !== null) {
        cancelAnimationFrame(stateRef.current.rafId);
      }
    };
  }, []);

  const tick = () => {
    const s = stateRef.current;
    s.rafId = null;

    s.currRx += (s.targetRx - s.currRx) * 0.14;
    s.currRy += (s.targetRy - s.currRy) * 0.14;
    s.currScale += (s.targetScale - s.currScale) * 0.14;
    s.glareOpacity += (s.targetGlareOpacity - s.glareOpacity) * 0.14;

    const inner = innerRef.current;
    if (inner) {
      const isAtRest =
        Math.abs(s.currRx) < 0.02 &&
        Math.abs(s.currRy) < 0.02 &&
        Math.abs(s.currScale - 1) < 0.0008 &&
        s.targetScale === 1;

      if (isAtRest) {
        s.currRx = 0;
        s.currRy = 0;
        s.currScale = 1;
        s.glareOpacity = 0;
        inner.style.transform = "";
      } else {
        inner.style.transform = `perspective(1150px) rotateX(${s.currRx.toFixed(2)}deg) rotateY(${s.currRy.toFixed(2)}deg) scale3d(${s.currScale.toFixed(4)}, ${s.currScale.toFixed(4)}, 1)`;
        s.rafId = requestAnimationFrame(tick);
      }
    }

    const glareEl = glareRef.current;
    if (glareEl) {
      glareEl.style.opacity = s.glareOpacity.toFixed(3);
      if (s.glareOpacity > 0.005) {
        glareEl.style.background = `radial-gradient(circle at ${s.glareX.toFixed(1)}% ${s.glareY.toFixed(1)}%, rgba(255,255,255,0.22) 0%, rgba(195,217,192,0.08) 38%, transparent 72%)`;
      }
    }
  };

  const ensureTick = () => {
    if (stateRef.current.rafId === null) {
      stateRef.current.rafId = requestAnimationFrame(tick);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enabledRef.current || !outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    stateRef.current.targetRy = (nx - 0.5) * 2 * maxTiltDeg;
    stateRef.current.targetRx = (0.5 - ny) * 2 * maxTiltDeg;
    stateRef.current.targetScale = scaleOnHover;
    stateRef.current.glareX = nx * 100;
    stateRef.current.glareY = ny * 100;
    stateRef.current.targetGlareOpacity = 1;
    ensureTick();
  };

  const handleMouseLeave = () => {
    if (!enabledRef.current) return;
    stateRef.current.targetRx = 0;
    stateRef.current.targetRy = 0;
    stateRef.current.targetScale = 1;
    stateRef.current.targetGlareOpacity = 0;
    ensureTick();
  };

  return (
    <div
      ref={outerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      <div
        ref={innerRef}
        className="relative transition-shadow duration-300"
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
        {glare && (
          <div
            ref={glareRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${glareClassName} opacity-0 z-30`}
          />
        )}
      </div>
    </div>
  );
}

interface PhoneShell3DProps {
  children: React.ReactNode;
  className?: string;
  compact?: boolean;
}

/**
 * Tactile 3D-beveled device housing shared across interactive phone mockups.
 * Combines stepped titanium edge thickness, botanical depth glow, and desktop 3D tilt.
 */
export function PhoneShell3D({
  children,
  className = "",
  compact = false,
}: PhoneShell3DProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`relative w-full ${
        compact ? "max-w-[224px] sm:max-w-[238px]" : "max-w-[272px] sm:max-w-[292px]"
      } select-none ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Layered Soft Botanical Depth Aura */}
      <div
        aria-hidden="true"
        className={`absolute ${
          compact ? "-inset-5 rounded-[38px]" : "-inset-7 rounded-[48px]"
        } -z-10 pointer-events-none transition-all duration-500 ${
          hovered ? "scale-105 opacity-100" : "scale-100 opacity-85"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(195,217,192,0.42) 0%, rgba(27,67,41,0.12) 48%, transparent 74%)",
        }}
      />

      {/* Stepped Ground Contact Shadow */}
      <div
        aria-hidden="true"
        className={`absolute ${
          compact ? "-bottom-3 inset-x-6 h-5" : "-bottom-4 inset-x-7 h-6"
        } rounded-full bg-[#14331f]/20 blur-md -z-10 pointer-events-none`}
      />

      <DepthTilt3D maxTiltDeg={7.5} scaleOnHover={1.016}>
        {/* Outer Sculpted Titanium / Charcoal 3D Bezel */}
        <div
          className={`relative ${
            compact ? "rounded-[30px] p-[7px]" : "rounded-[36px] p-[9px]"
          } bg-gradient-to-br from-[#2B332B] via-[#1C211C] to-[#121612] border-t border-l border-[#526052]/55 border-r-[3px] border-b-[4px] border-r-[#0D110D] border-b-[#0A0E0A] shadow-[0_26px_54px_-14px_rgba(20,51,31,0.34),0_10px_22px_-8px_rgba(20,51,31,0.2)]`}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Subtle Hardware Side Volume / Power Accents */}
          <span
            aria-hidden="true"
            className={`hidden sm:block absolute -right-[3px] ${
              compact ? "top-20 h-9" : "top-24 h-11"
            } w-[3px] rounded-r-sm bg-[#3C463C]`}
          />
          <span
            aria-hidden="true"
            className={`hidden sm:block absolute -left-[3px] ${
              compact ? "top-16 h-6" : "top-20 h-7"
            } w-[3px] rounded-l-sm bg-[#3C463C]`}
          />
          <span
            aria-hidden="true"
            className={`hidden sm:block absolute -left-[3px] ${
              compact ? "top-24 h-7" : "top-[120px] h-9"
            } w-[3px] rounded-l-sm bg-[#3C463C]`}
          />

          {/* Inner Screen Plane lifted slightly forward in 3D space */}
          <div style={{ transform: "translateZ(14px)" }}>
            {children}
          </div>
        </div>
      </DepthTilt3D>
    </div>
  );
}
