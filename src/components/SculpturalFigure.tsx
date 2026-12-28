"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type SculpturalGoalKey =
  | "fat-loss"
  | "muscle-gain"
  | "balanced-eating"
  | "consistency";

export interface SculpturalFigureProps {
  selectedGoalKey?: SculpturalGoalKey | null;
  reactionKey?: number;
  flipped?: boolean;
  disableTouchDrag?: boolean;
  className?: string;
}

interface GoalVisualTuning {
  accentHex: string;
  accentEmissiveHex: string;
  lightHex: number;
  baseEmissive: number;
  pulseSpeed: number;
  poiseLift: number;
  poiseYaw: number;
}

const GOAL_TUNING: Record<SculpturalGoalKey, GoalVisualTuning> = {
  "fat-loss": {
    accentHex: "#B5ECC0",
    accentEmissiveHex: "#369450",
    lightHex: 0x9ef5ab,
    baseEmissive: 0.34,
    pulseSpeed: 2.0,
    poiseLift: 0.02,
    poiseYaw: -0.08,
  },
  "muscle-gain": {
    accentHex: "#D4E8D2",
    accentEmissiveHex: "#3F8E54",
    lightHex: 0xd4f0d8,
    baseEmissive: 0.38,
    pulseSpeed: 1.7,
    poiseLift: 0.015,
    poiseYaw: 0.08,
  },
  "balanced-eating": {
    accentHex: "#9BE0A8",
    accentEmissiveHex: "#2D7E44",
    lightHex: 0xb8f2c2,
    baseEmissive: 0.3,
    pulseSpeed: 1.5,
    poiseLift: 0.018,
    poiseYaw: -0.04,
  },
  consistency: {
    accentHex: "#C5E8CA",
    accentEmissiveHex: "#358A4D",
    lightHex: 0xa4e5b0,
    baseEmissive: 0.34,
    pulseSpeed: 1.85,
    poiseLift: 0.014,
    poiseYaw: 0.05,
  },
};

const DEFAULT_GOAL_TUNING: GoalVisualTuning = {
  accentHex: "#A4E5B0",
  accentEmissiveHex: "#2D7E44",
  lightHex: 0xa4e5b0,
  baseEmissive: 0.22,
  pulseSpeed: 1.4,
  poiseLift: 0,
  poiseYaw: 0,
};

/**
 * Pixel-matched static poster of the exact 3D matte clay sculpture & pedestal
 * so the human figure is immediately visible on first paint while human-figure.glb
 * loads (and if WebGL is unavailable or context is lost).
 */
function SculpturalFigurePoster() {
  return (
    <img
      src="/human-figure-poster.png"
      alt="Anatomical A-pose matte clay human figure on a studio pedestal"
      width={560}
      height={832}
      loading="eager"
      decoding="sync"
      fetchPriority="high"
      className="w-full h-full object-contain pointer-events-none select-none"
    />
  );
}

export default function SculpturalFigure({
  selectedGoalKey = null,
  reactionKey = 0,
  flipped = false,
  disableTouchDrag = false,
  className = "",
}: SculpturalFigureProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);

  const stateRef = useRef({
    selectedGoalKey: selectedGoalKey as SculpturalGoalKey | null,
    reactionStart: -1,
    flipped,
    disableTouchDrag,
    hoverYaw: 0,
    hoverPitch: 0,
    isDragging: false,
    dragPointerId: -1,
    dragStartX: 0,
    dragStartYaw: 0,
    dragYaw: 0,
    dragVelocity: 0,
    lastDragX: 0,
    lastDragTime: 0,
  });

  const renderSingleFrameRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    stateRef.current.disableTouchDrag = disableTouchDrag;
  }, [disableTouchDrag]);

  useEffect(() => {
    stateRef.current.flipped = flipped;
    renderSingleFrameRef.current?.();
  }, [flipped]);

  useEffect(() => {
    stateRef.current.selectedGoalKey = selectedGoalKey ?? null;
    if (selectedGoalKey) {
      stateRef.current.reactionStart = performance.now();
    }
    renderSingleFrameRef.current?.();
  }, [selectedGoalKey]);

  useEffect(() => {
    if (reactionKey <= 0) return;
    stateRef.current.reactionStart = performance.now();
    renderSingleFrameRef.current?.();
  }, [reactionKey]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const contextAttrs: WebGLContextAttributes = {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    };
    let gl: RenderingContext | null = null;
    try {
      gl =
        canvas.getContext("webgl2", contextAttrs) ||
        canvas.getContext("webgl", contextAttrs) ||
        canvas.getContext("experimental-webgl", contextAttrs);
    } catch {
      gl = null;
    }

    if (!gl) {
      setUseFallback(true);
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        context: gl as WebGLRenderingContext,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setUseFallback(true);
      return;
    }

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
    camera.position.set(0, 0.08, 6.65);
    camera.lookAt(0, 0.08, 0);

    // Sculptural Studio Lighting Rig calibrated for sage-stone anatomy on warm linen (#FBF9F5)
    const hemiLight = new THREE.HemisphereLight(0xfbfdf9, 0x3b4d3f, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffcf5, 2.35);
    keyLight.position.set(-2.8, 4.6, 4.4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdce8dd, 0.62);
    fillLight.position.set(3.4, 0.8, 2.8);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xd9efe0, 1.25);
    rimLight.position.set(2.2, 2.5, -3.6);
    scene.add(rimLight);

    const auraLight = new THREE.PointLight(0xa4e5b0, 0.25, 6, 2);
    auraLight.position.set(0.35, -0.15, 1.65);
    scene.add(auraLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Matte botanical sage-stone sculpture material matching My NutriFit Ai palette on light linen
    const clayMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#7A8B7C"),
        roughness: 0.66,
        metalness: 0.04,
      })
    );

    const sculptureRoot = new THREE.Group();
    scene.add(sculptureRoot);

    // Unified High-Detail Anatomical A-Pose Human Mesh (free-floating, no pedestal/plate)
    const bodyGroup = new THREE.Group();
    sculptureRoot.add(bodyGroup);

    let isDisposed = false;
    const loader = new GLTFLoader();
    loader.load(
      "/models/human-figure.glb",
      (gltf) => {
        if (isDisposed) {
          gltf.scene.traverse((obj) => {
            const mesh = obj as THREE.Mesh;
            if (mesh.isMesh) {
              mesh.geometry?.dispose();
            }
          });
          return;
        }
        gltf.scene.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh) {
            if (mesh.geometry) trackGeo(mesh.geometry);
            mesh.material = clayMat;
          }
        });
        bodyGroup.add(gltf.scene);
        syncSize();
        renderStaticFrame();
        setModelLoaded(true);
      },
      undefined,
      () => {
        if (!isDisposed) {
          setUseFallback(true);
        }
      }
    );

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      if (width <= 0 || height <= 0) return;

      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const resizeObserver = new ResizeObserver(() => {
      syncSize();
      if (prefersReducedMotion) {
        renderStaticFrame();
      }
    });
    resizeObserver.observe(container);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      setUseFallback(true);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    const onContainerPointerMove = (e: PointerEvent) => {
      if (!canHover || e.pointerType !== "mouse" || stateRef.current.isDragging) return;
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      stateRef.current.hoverYaw = Math.max(-1, Math.min(1, nx)) * 0.14;
      stateRef.current.hoverPitch = Math.max(-1, Math.min(1, ny)) * 0.05;
    };

    const onContainerPointerLeave = () => {
      if (!stateRef.current.isDragging) {
        stateRef.current.hoverYaw = 0;
        stateRef.current.hoverPitch = 0;
      }
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      const s = stateRef.current;
      if (!s.isDragging || (s.dragPointerId !== -1 && e.pointerId !== s.dragPointerId)) return;
      const dx = e.clientX - s.dragStartX;
      s.dragYaw = Math.max(-2.8, Math.min(2.8, s.dragStartYaw + dx * 0.009));
      const now = performance.now();
      const dt = Math.max(8, now - s.lastDragTime);
      s.dragVelocity = ((e.clientX - s.lastDragX) / dt) * 0.25;
      s.lastDragX = e.clientX;
      s.lastDragTime = now;
      if (prefersReducedMotion) {
        renderStaticFrame();
      }
    };

    const endDrag = (e: PointerEvent) => {
      const s = stateRef.current;
      if (!s.isDragging || (s.dragPointerId !== -1 && e.pointerId !== s.dragPointerId)) return;
      s.isDragging = false;
      s.dragPointerId = -1;
      try {
        if (container.hasPointerCapture(e.pointerId)) {
          container.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if pointer capture is unsupported or already released
      }
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };

    const onContainerPointerDown = (e: PointerEvent) => {
      if (stateRef.current.disableTouchDrag && e.pointerType !== "mouse") return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const s = stateRef.current;
      s.isDragging = true;
      s.dragPointerId = e.pointerId;
      s.dragStartX = e.clientX;
      s.dragStartYaw = s.dragYaw;
      s.lastDragX = e.clientX;
      s.lastDragTime = performance.now();
      s.dragVelocity = 0;

      try {
        container.setPointerCapture(e.pointerId);
      } catch {
        // Fallback to window-scoped listeners attached below
      }
      window.addEventListener("pointermove", onWindowPointerMove);
      window.addEventListener("pointerup", endDrag);
      window.addEventListener("pointercancel", endDrag);
    };

    container.addEventListener("pointerdown", onContainerPointerDown);
    if (canHover) {
      container.addEventListener("pointermove", onContainerPointerMove, { passive: true });
      container.addEventListener("pointerleave", onContainerPointerLeave);
    }

    let currentYaw = 0;
    let currentPitch = 0;
    let currentLift = 0;
    let currentRecede = 0;
    let isVisible = true;
    let rafId: number | null = null;
    const startTime = performance.now();

    const applyGoalColors = (pulseBoost: number, recede: number) => {
      const activeKey = stateRef.current.selectedGoalKey;
      const tuning = activeKey ? GOAL_TUNING[activeKey] : DEFAULT_GOAL_TUNING;
      auraLight.color.setHex(tuning.lightHex);
      auraLight.intensity = (0.25 + pulseBoost * 0.45) * (1 - recede);
      return tuning;
    };

    const renderStaticFrame = () => {
      const width = Math.round(container.getBoundingClientRect().width);
      const height = Math.round(container.getBoundingClientRect().height);
      if (width <= 0 || height <= 0) return;

      const tuning = applyGoalColors(0, stateRef.current.flipped ? 1 : 0);
      sculptureRoot.rotation.y = tuning.poiseYaw + stateRef.current.dragYaw;
      sculptureRoot.rotation.x = 0.015;
      sculptureRoot.position.y = tuning.poiseLift;
      bodyGroup.scale.set(1, 1, 1);

      renderer.render(scene, camera);
    };

    renderSingleFrameRef.current = () => {
      if (prefersReducedMotion) {
        renderStaticFrame();
      }
    };

    const animate = (now: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(animate);

      const width = Math.round(container.getBoundingClientRect().width);
      const height = Math.round(container.getBoundingClientRect().height);
      if (width <= 0 || height <= 0) return;

      const elapsed = (now - startTime) / 1000;
      const s = stateRef.current;

      let reactionPulse = 0;
      let reactionTurn = 0;
      let reactionLift = 0;
      if (s.reactionStart > 0) {
        const re = (now - s.reactionStart) / 1000;
        if (re < 0.72) {
          const rp = re / 0.72;
          reactionPulse = Math.sin(rp * Math.PI);
          reactionTurn = Math.sin(rp * Math.PI) * 0.18;
          reactionLift = Math.sin(rp * Math.PI) * 0.035;
        } else {
          s.reactionStart = -1;
        }
      }

      const targetRecede = s.flipped ? 1 : 0;
      currentRecede += (targetRecede - currentRecede) * 0.065;

      const tuning = applyGoalColors(reactionPulse, currentRecede);

      if (!s.isDragging) {
        s.dragYaw += s.dragVelocity;
        s.dragVelocity *= 0.88;
        s.dragYaw *= 0.965;
      }

      // Calm breathing + smooth 180-degree back-side turn when flipped/dissolving
      const breath = Math.sin(elapsed * 1.7) * 0.005 * (1 - currentRecede);
      const idleOrbitalYaw = Math.sin(elapsed * 0.36) * 0.08 * (1 - currentRecede * 0.8);
      const flipYaw = s.flipped ? Math.PI : 0;

      const targetYaw =
        flipYaw +
        idleOrbitalYaw +
        s.hoverYaw * (1 - currentRecede * 0.8) +
        s.dragYaw +
        tuning.poiseYaw +
        reactionTurn;
      const targetPitch = 0.015 + s.hoverPitch * (1 - currentRecede * 0.8) + currentRecede * 0.04;
      const targetLift = tuning.poiseLift + reactionLift - currentRecede * 0.06;

      const yawEase = s.flipped ? 0.072 : 0.078;
      currentYaw += (targetYaw - currentYaw) * yawEase;
      currentPitch += (targetPitch - currentPitch) * 0.08;
      currentLift += (targetLift - currentLift) * 0.08;

      sculptureRoot.rotation.y = currentYaw;
      sculptureRoot.rotation.x = currentPitch;
      sculptureRoot.position.y = currentLift;

      const recedeScale = 1 - currentRecede * 0.1;
      bodyGroup.scale.set(
        recedeScale * (1 + breath * 0.35),
        recedeScale * (1 + breath),
        recedeScale * (1 + breath * 0.45)
      );

      renderer.render(scene, camera);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVisible = entry.isIntersecting;
        if (prefersReducedMotion) {
          if (nowVisible) renderStaticFrame();
          return;
        }
        if (nowVisible && !isVisible) {
          isVisible = true;
          if (rafId === null) {
            rafId = requestAnimationFrame(animate);
          }
        } else if (!nowVisible) {
          isVisible = false;
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    syncSize();
    if (prefersReducedMotion) {
      renderStaticFrame();
    } else {
      renderStaticFrame();
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      isDisposed = true;
      renderSingleFrameRef.current = null;
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      container.removeEventListener("pointerdown", onContainerPointerDown);
      if (canHover) {
        container.removeEventListener("pointermove", onContainerPointerMove);
        container.removeEventListener("pointerleave", onContainerPointerLeave);
      }
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  if (useFallback) {
    return (
      <div
        className={`relative w-full h-full ${className}`}
        role="img"
        aria-label="Anatomical A-pose matte clay human figure on a studio pedestal"
      >
        <SculpturalFigurePoster />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      style={{ touchAction: "pan-y" }}
      className={`relative w-full h-full ${
        disableTouchDrag
          ? "lg:cursor-grab lg:active:cursor-grabbing"
          : "cursor-grab active:cursor-grabbing"
      } select-none ${className}`}
      role="img"
      aria-label="Interactive 3D anatomical A-pose human figure with balanced proportions"
    >
      {/* Whisper-soft feathered ground shadow (fades out cleanly as human dissolves) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[52%] h-5 rounded-full bg-[#1B4329]/15 blur-md transition-opacity duration-[780ms] motion-reduce:transition-none ${
          flipped ? "opacity-0" : "opacity-100"
        }`}
      />
      {!modelLoaded && (
        <div
          data-testid="sculptural-figure-poster"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <SculpturalFigurePoster />
        </div>
      )}
      <canvas
        ref={canvasRef}
        className={`w-full h-full block ${modelLoaded ? "opacity-100" : "opacity-0"}`}
        aria-hidden="true"
      />
    </div>
  );
}
