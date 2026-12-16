"use client";

import React, { useEffect, useRef } from "react";

interface GridDot {
  baseX: number;
  baseY: number;
  ox: number;
  oy: number;
  intensity: number;
}

const PITCH = 28;
const BASE_RADIUS = 175;

export default function InteractiveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let dots: GridDot[] = [];

    let targetX = -9999;
    let targetY = -9999;
    let smoothX = -9999;
    let smoothY = -9999;
    let prevX = -9999;
    let prevY = -9999;
    let speed = 0;
    let pointerActive = false;
    let auraVisible = false;
    let rafId: number | null = null;

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / PITCH) + 1;
      const rows = Math.ceil(height / PITCH) + 1;
      const offsetX = ((width % PITCH) * 0.5) || PITCH * 0.5;
      const offsetY = ((height % PITCH) * 0.5) || PITCH * 0.5;

      const nextDots: GridDot[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          nextDots.push({
            baseX: offsetX + c * PITCH,
            baseY: offsetY + r * PITCH,
            ox: 0,
            oy: 0,
            intensity: 0,
          });
        }
      }
      dots = nextDots;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(27, 67, 41, 0.085)";
      ctx.beginPath();
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        ctx.moveTo(d.baseX + 1.05, d.baseY);
        ctx.arc(d.baseX, d.baseY, 1.05, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const updateAura = (active: boolean, x: number, y: number) => {
      const aura = auraRef.current;
      if (!aura) return;
      if (!active || x < -500 || y < -500) {
        if (auraVisible) {
          auraVisible = false;
          aura.style.opacity = "0";
        }
        return;
      }
      if (!auraVisible) {
        auraVisible = true;
        aura.style.opacity = "1";
      }
      aura.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };

    const renderFrame = () => {
      rafId = null;

      let pointerSettling = false;
      if (pointerActive) {
        if (smoothX < -500) {
          smoothX = targetX;
          smoothY = targetY;
          prevX = targetX;
          prevY = targetY;
          pointerSettling = true;
        } else {
          const dxPointer = targetX - smoothX;
          const dyPointer = targetY - smoothY;
          smoothX += dxPointer * 0.16;
          smoothY += dyPointer * 0.16;
          if (Math.abs(dxPointer) > 0.2 || Math.abs(dyPointer) > 0.2) {
            pointerSettling = true;
          }
        }
        const instantSpeed = Math.hypot(targetX - prevX, targetY - prevY);
        speed = speed * 0.82 + Math.min(instantSpeed, 48) * 0.18;
        if (speed > 0.15) {
          pointerSettling = true;
        } else {
          speed = 0;
        }
        prevX = targetX;
        prevY = targetY;
      } else if (speed > 0.15) {
        speed *= 0.82;
        pointerSettling = true;
      } else {
        speed = 0;
      }

      updateAura(pointerActive, smoothX, smoothY);

      const radius = BASE_RADIUS + Math.min(speed * 1.4, 52);
      const pushStrength = 11 + Math.min(speed * 0.16, 6);

      ctx.clearRect(0, 0, width, height);

      let anyMoving = pointerSettling;
      const activeDots: GridDot[] = [];

      // Single batched path for all stationary ambient dots
      ctx.fillStyle = "rgba(27, 67, 41, 0.085)";
      ctx.beginPath();

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let goalOx = 0;
        let goalOy = 0;
        let goalIntensity = 0;

        if (pointerActive) {
          const dx = dot.baseX - smoothX;
          const dy = dot.baseY - smoothY;
          if (Math.abs(dx) < radius && Math.abs(dy) < radius) {
            const dist = Math.hypot(dx, dy);
            if (dist < radius && dist > 0.001) {
              const t = 1 - dist / radius;
              const eased = t * t * (3 - 2 * t);
              goalOx = (dx / dist) * eased * pushStrength;
              goalOy = (dy / dist) * eased * pushStrength;
              goalIntensity = eased;
            } else if (dist <= 0.001) {
              goalIntensity = 1;
            }
          }
        }

        const oxDiff = goalOx - dot.ox;
        const oyDiff = goalOy - dot.oy;
        const intDiff = goalIntensity - dot.intensity;

        if (Math.abs(oxDiff) > 0.03 || Math.abs(oyDiff) > 0.03 || Math.abs(intDiff) > 0.005) {
          dot.ox += oxDiff * 0.18;
          dot.oy += oyDiff * 0.18;
          dot.intensity += intDiff * 0.16;
          anyMoving = true;
        } else {
          dot.ox = goalOx;
          dot.oy = goalOy;
          dot.intensity = goalIntensity;
        }

        if (Math.abs(dot.ox) <= 0.03 && Math.abs(dot.oy) <= 0.03 && dot.intensity <= 0.01) {
          dot.ox = 0;
          dot.oy = 0;
          dot.intensity = 0;
          ctx.moveTo(dot.baseX + 1.05, dot.baseY);
          ctx.arc(dot.baseX, dot.baseY, 1.05, 0, Math.PI * 2);
        } else {
          activeDots.push(dot);
        }
      }

      ctx.fill();

      // Render only the active displaced/highlighted dots near the pointer
      for (let i = 0; i < activeDots.length; i++) {
        const dot = activeDots[i];
        const x = dot.baseX + dot.ox;
        const y = dot.baseY + dot.oy;
        const dotRadius = 1.05 + dot.intensity * 1.55;
        const alpha = 0.085 + dot.intensity * 0.52;
        const r = Math.round(27 + dot.intensity * 8);
        const g = Math.round(67 + dot.intensity * 37);
        const b = Math.round(41 + dot.intensity * 13);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (anyMoving && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const scheduleFrame = () => {
      if (rafId === null && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerActive = true;
      targetX = e.clientX;
      targetY = e.clientY;
      scheduleFrame();
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      scheduleFrame();
    };

    const handleResize = () => {
      buildGrid();
      if (prefersReducedMotion) {
        drawStatic();
      } else {
        scheduleFrame();
      }
    };

    buildGrid();
    drawStatic();

    if (!prefersReducedMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
      window.addEventListener("blur", handlePointerLeave);
    }
    window.addEventListener("resize", handleResize);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Layer 1: Warm Botanical Sunlight Aura (GPU-composited via translate3d) */}
      <div
        ref={auraRef}
        className="absolute top-0 left-0 w-[680px] h-[680px] -ml-[340px] -mt-[340px] opacity-0 transition-opacity duration-500 ease-out will-change-transform pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(195, 217, 192, 0.28), rgba(232, 239, 230, 0.10) 55%, transparent 100%)",
        }}
      />
      {/* Layer 2: 28px Magnetic Dot Matrix */}
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
