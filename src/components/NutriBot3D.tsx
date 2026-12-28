"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface NutriBot3DProps {
  fallback: React.ReactNode;
  reactionKey?: number;
  introKey?: number;
  onApproachReady?: () => void;
  onApproachProgress?: (progress: number) => void;
}

const APPROACH_DURATION_SEC = 2.8;
const START_Z = -18.0;
const START_SCALE = 0.44;

/**
 * Interactive WebGL 3D NutriBot companion sculpted procedurally with Three.js.
 * - Enters from far behind the screen (z = -12.5, small perspective size) gliding smoothly
 *   toward the viewer into resting position, syncing its ground shadow and glowing antenna.
 * - Naturally floats, looks left/right, blinks, tracks desktop pointer subtly, and nods/hops on tap or goal selection.
 */
export default function NutriBot3D({
  fallback,
  reactionKey = 0,
  introKey = 0,
  onApproachReady,
  onApproachProgress,
}: NutriBot3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const [useFallback, setUseFallback] = useState(false);

  const onApproachReadyRef = useRef(onApproachReady);
  useEffect(() => {
    onApproachReadyRef.current = onApproachReady;
  }, [onApproachReady]);

  const onApproachProgressRef = useRef(onApproachProgress);
  useEffect(() => {
    onApproachProgressRef.current = onApproachProgress;
  }, [onApproachProgress]);

  const interactionRef = useRef({
    pointerYaw: 0,
    pointerPitch: 0,
    hopStart: -1,
    nodStart: -1,
    blinkUntil: -1,
    approachStart: 0,
    approachNotified: false,
    lastProgressSent: -1,
  });

  // Trigger friendly hop + nod + blink whenever a goal quick-chip is clicked
  useEffect(() => {
    if (reactionKey <= 0) return;
    const now = performance.now();
    interactionRef.current.hopStart = now;
    interactionRef.current.nodStart = now;
    interactionRef.current.blinkUntil = now + 170;
  }, [reactionKey]);

  // Replay far-to-near entrance flight whenever introKey increments
  useEffect(() => {
    if (introKey <= 0) return;
    const now = performance.now();
    interactionRef.current.approachStart = now;
    interactionRef.current.approachNotified = false;
    interactionRef.current.lastProgressSent = 0;
    interactionRef.current.hopStart = -1;
    interactionRef.current.nodStart = -1;
    onApproachProgressRef.current?.(0);
  }, [introKey]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUseFallback(true);
      onApproachProgressRef.current?.(1);
      onApproachReadyRef.current?.();
      return;
    }

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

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
      onApproachProgressRef.current?.(1);
      onApproachReadyRef.current?.();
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
      onApproachProgressRef.current?.(1);
      onApproachReadyRef.current?.();
      return;
    }

    const width = 222;
    const height = 296;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0.28, 6.2);
    camera.lookAt(0, 0.25, 0);

    // Warm Botanical Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xf6fcf7, 0x6f9675, 1.55);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffdf6, 1.75);
    keyLight.position.set(-2.6, 3.8, 4.2);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe4f5e7, 0.72);
    fillLight.position.set(2.8, 0.8, 2.8);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xd2f5d9, 1.05);
    rimLight.position.set(1.8, 2.6, -3.4);
    scene.add(rimLight);

    const botGroup = new THREE.Group();
    scene.add(botGroup);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const fadeTargets: { mat: THREE.Material; baseOpacity: number; alwaysTransparent: boolean }[] = [];

    const trackFadeMaterial = (
      mat: THREE.Material,
      baseOpacity = 1,
      alwaysTransparent = false
    ) => {
      materials.push(mat);
      fadeTargets.push({ mat, baseOpacity, alwaysTransparent });
      return mat;
    };

    // 1. Matte Ceramic Sage Capsule Body
    const bodyGeo = new THREE.CapsuleGeometry(0.86, 0.72, 24, 48);
    geometries.push(bodyGeo);
    const bodyMat = trackFadeMaterial(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#BBDAC0"),
        roughness: 0.42,
        metalness: 0.02,
        clearcoat: 0.22,
        clearcoatRoughness: 0.36,
        sheen: 0.6,
        sheenColor: new THREE.Color("#EEF8F0"),
        sheenRoughness: 0.55,
      })
    );
    botGroup.add(new THREE.Mesh(bodyGeo, bodyMat));

    // 2. Curved Botanical Antenna + Glowing Tip
    const antennaGroup = new THREE.Group();
    botGroup.add(antennaGroup);

    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.15, 0),
      new THREE.Vector3(0.04, 1.46, 0.03),
      new THREE.Vector3(0.18, 1.72, 0.05),
    ]);
    const stemGeo = new THREE.TubeGeometry(stemCurve, 20, 0.048, 14, false);
    geometries.push(stemGeo);
    const stemMat = trackFadeMaterial(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#9CC2A1"),
        roughness: 0.45,
        metalness: 0.04,
      })
    );
    antennaGroup.add(new THREE.Mesh(stemGeo, stemMat));

    const bulbGeo = new THREE.SphereGeometry(0.132, 24, 24);
    geometries.push(bulbGeo);
    const bulbMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#8CF79E"),
      emissive: new THREE.Color("#6EEB83"),
      emissiveIntensity: 0.9,
      roughness: 0.16,
      clearcoat: 0.8,
    });
    trackFadeMaterial(bulbMat);
    const bulbMesh = new THREE.Mesh(bulbGeo, bulbMat);
    bulbMesh.position.set(0.18, 1.72, 0.05);
    antennaGroup.add(bulbMesh);

    const haloGeo = new THREE.SphereGeometry(0.24, 20, 20);
    geometries.push(haloGeo);
    const haloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color("#8BFF9F"),
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    });
    trackFadeMaterial(haloMat, 0.24, true);
    const haloMesh = new THREE.Mesh(haloGeo, haloMat);
    haloMesh.position.copy(bulbMesh.position);
    antennaGroup.add(haloMesh);

    const antennaLight = new THREE.PointLight(0x8cf79e, 0.95, 3.6, 2);
    antennaLight.position.set(0.18, 1.78, 0.22);
    antennaGroup.add(antennaLight);

    // 3. Facial Assembly Pivoted at Origin so Features Slide Naturally Across Curved Dome
    const faceGroup = new THREE.Group();
    botGroup.add(faceGroup);

    const eyeGeo = new THREE.SphereGeometry(0.125, 24, 24);
    geometries.push(eyeGeo);
    const eyeMat = trackFadeMaterial(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color("#13572C"),
        emissive: new THREE.Color("#072C14"),
        emissiveIntensity: 0.25,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      })
    );

    const catchGeo = new THREE.SphereGeometry(0.036, 14, 14);
    geometries.push(catchGeo);
    const catchMat = trackFadeMaterial(new THREE.MeshBasicMaterial({ color: 0xc5ffd0 }));

    const createEye = (xPos: number) => {
      const eyePivot = new THREE.Group();
      eyePivot.position.set(xPos, 0.16, 0.815);
      eyePivot.rotation.y = xPos > 0 ? 0.32 : -0.32;

      const sphere = new THREE.Mesh(eyeGeo, eyeMat);
      sphere.scale.set(1, 1, 0.62);
      eyePivot.add(sphere);

      const catchlight = new THREE.Mesh(catchGeo, catchMat);
      catchlight.position.set(-0.04, 0.042, 0.072);
      eyePivot.add(catchlight);

      faceGroup.add(eyePivot);
      return eyePivot;
    };

    const leftEye = createEye(-0.31);
    const rightEye = createEye(0.31);

    const smileCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.16, 0.015, 0.848),
      new THREE.Vector3(0, -0.085, 0.872),
      new THREE.Vector3(0.16, 0.015, 0.848)
    );
    const smileGeo = new THREE.TubeGeometry(smileCurve, 24, 0.03, 12, false);
    geometries.push(smileGeo);
    const smileMat = trackFadeMaterial(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#143D22"),
        roughness: 0.35,
      })
    );
    faceGroup.add(new THREE.Mesh(smileGeo, smileMat));

    // Pointer tracking across desktop window
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 420));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
      interactionRef.current.pointerYaw = dx * 0.24;
      interactionRef.current.pointerPitch = dy * 0.11;
    };

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (canHover) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    let isVisible = true;
    let rafId: number | null = null;
    const mountTime = performance.now();
    interactionRef.current.approachStart = mountTime;
    interactionRef.current.approachNotified = false;
    interactionRef.current.lastProgressSent = 0;
    onApproachProgressRef.current?.(0);

    let currBodyYaw = 0;
    let currBodyPitch = 0;
    let currFaceYaw = 0;
    let currEyeScaleY = 1;

    const getIdleLookAndBlink = (elapsedSec: number) => {
      const t = elapsedSec % 4.8;
      let idleYaw = 0;
      let idleTilt = 0;
      let isBlinking = false;

      if (t >= 0.65 && t < 0.78) isBlinking = true;
      if (t >= 0.95 && t < 1.95) {
        idleYaw = -0.24;
        idleTilt = -0.055;
      } else if (t >= 2.08 && t < 2.2) {
        isBlinking = true;
      } else if (t >= 2.5 && t < 3.55) {
        idleYaw = 0.24;
        idleTilt = 0.055;
      } else if ((t >= 3.75 && t < 3.87) || (t >= 4.0 && t < 4.12)) {
        isBlinking = true;
      }

      return { idleYaw, idleTilt, isBlinking };
    };

    const applyFadeOpacity = (fadeP: number) => {
      for (let i = 0; i < fadeTargets.length; i++) {
        const item = fadeTargets[i];
        if (fadeP < 1) {
          item.mat.transparent = true;
          item.mat.opacity = item.baseOpacity * fadeP;
        } else {
          item.mat.transparent = item.alwaysTransparent;
          item.mat.opacity = item.baseOpacity;
        }
      }
    };

    const animate = (now: number) => {
      if (!isVisible) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(animate);

      const elapsedSec = (now - mountTime) / 1000;
      const {
        pointerYaw,
        pointerPitch,
        hopStart,
        nodStart,
        blinkUntil,
        approachStart,
        approachNotified,
      } = interactionRef.current;

      // 1. Far-to-Near 2.8s Zig-Zag Depth Approach along +Z axis
      const approachElapsed = Math.max(0, (now - approachStart) / 1000);
      const p = Math.min(1, approachElapsed / APPROACH_DURATION_SEC);
      const ease = 1 - Math.pow(1 - p, 1.85);

      const zOffset = START_Z * (1 - ease);
      const approachScale = START_SCALE + (1 - START_SCALE) * ease;
      // Gentle multi-turn zig-zag path that starts small in the distance and settles cleanly at x=0
      const zigFade = Math.pow(1 - p, 1.15);
      const zigPhase = p * Math.PI * 5.0; // 2.5 full left-right weaves
      const zigX = Math.sin(zigPhase) * 1.45 * zigFade;
      const zigBank = -Math.cos(zigPhase) * 0.22 * zigFade;
      const zigYaw = Math.cos(zigPhase) * 0.28 * zigFade;
      const arcY = Math.sin(p * Math.PI) * 0.26 + Math.abs(Math.sin(p * Math.PI * 2.5)) * 0.14 * zigFade;
      const glideLeanPitch = (1 - p) * 0.18;

      const fadeP = Math.min(1, approachElapsed / 0.3);
      applyFadeOpacity(fadeP);

      // Sync circular play-button progress ring cleanly with bot travel (0 -> 1)
      if (
        Math.abs(p - interactionRef.current.lastProgressSent) > 0.002 ||
        (p >= 1 && interactionRef.current.lastProgressSent < 1)
      ) {
        interactionRef.current.lastProgressSent = p;
        onApproachProgressRef.current?.(p);
      }

      // Notify Hero only after bot reaches front resting position + perform welcome nod
      if (!approachNotified && p >= 0.96) {
        interactionRef.current.approachNotified = true;
        interactionRef.current.nodStart = now + 50;
        interactionRef.current.blinkUntil = now + 220;
        onApproachReadyRef.current?.();
      }

      // 2. Idle look left/right + blinks once settled (suppressed smoothly during zig-zag flight)
      const { idleYaw, idleTilt, isBlinking } = getIdleLookAndBlink(elapsedSec);
      const lookWeight = Math.max(0, (p - 0.82) / 0.18);

      // Playful click/tap hop
      let hopY = 0;
      let hopRotY = 0;
      let glowBoost = 0;
      if (hopStart > 0) {
        const hopElapsed = (now - hopStart) / 1000;
        if (hopElapsed < 0.42) {
          const hp = hopElapsed / 0.42;
          hopY = Math.sin(hp * Math.PI) * 0.22;
          hopRotY = Math.sin(hp * Math.PI * 2) * 0.16;
          glowBoost = Math.sin(hp * Math.PI) * 0.85;
        } else {
          interactionRef.current.hopStart = -1;
        }
      }

      // Friendly head nod animation
      let nodPitch = 0;
      if (nodStart > 0 && now >= nodStart) {
        const nodElapsed = (now - nodStart) / 1000;
        if (nodElapsed < 0.45) {
          const np = nodElapsed / 0.45;
          nodPitch = Math.sin(np * Math.PI * 2) * 0.15;
        } else {
          interactionRef.current.nodStart = -1;
        }
      }

      const targetBodyYaw = (pointerYaw * 0.65 + idleYaw * 0.55) * lookWeight + zigYaw + hopRotY;
      const targetFaceYaw = (pointerYaw * 0.45 + idleYaw * 0.6) * lookWeight;
      const targetPitch = pointerPitch * 0.7 * lookWeight + glideLeanPitch + nodPitch;

      currBodyYaw += (targetBodyYaw - currBodyYaw) * 0.15;
      currFaceYaw += (targetFaceYaw - currFaceYaw) * 0.17;
      currBodyPitch += (targetPitch - currBodyPitch) * 0.16;

      const blinkingNow = isBlinking || now < blinkUntil;
      const targetEyeY = blinkingNow ? 0.06 : 1;
      currEyeScaleY += (targetEyeY - currEyeScaleY) * 0.44;

      // Combine Z-depth zig-zag approach + brisk levitation
      const floatY = Math.sin(elapsedSec * 3.0) * 0.075 * ease;
      botGroup.position.set(zigX, floatY + arcY + hopY, zOffset);
      botGroup.scale.setScalar(approachScale);
      botGroup.rotation.y = currBodyYaw;
      botGroup.rotation.x = currBodyPitch;
      botGroup.rotation.z = zigBank - currBodyYaw * 0.14 - idleTilt * lookWeight;

      faceGroup.rotation.y = currFaceYaw * 0.7;
      leftEye.scale.y = currEyeScaleY;
      rightEye.scale.y = currEyeScaleY;

      // Sync ground shadow X position, scale & opacity with zig-zag distance
      if (shadowRef.current) {
        const sScale = (0.25 + 0.75 * ease) * (1 - (floatY / 0.075) * 0.12);
        const sOpacity = (0.12 + 0.63 * ease) * (fadeP * 0.9 + 0.1);
        const shadowShiftPx = zigX * 18;
        shadowRef.current.style.transform = `translateX(${shadowShiftPx.toFixed(1)}px) scaleX(${sScale.toFixed(3)})`;
        shadowRef.current.style.opacity = sOpacity.toFixed(3);
      }

      // Gentle antenna sway + mint glow pulse
      antennaGroup.rotation.z = Math.sin(elapsedSec * 3.0 - 0.6) * 0.055 - currBodyYaw * 0.18;
      antennaLight.intensity = 0.85 + Math.sin(elapsedSec * 3.8) * 0.18 + glowBoost;
      bulbMat.emissiveIntensity = 0.85 + Math.sin(elapsedSec * 3.8) * 0.15 + glowBoost * 0.6;
      haloMesh.scale.setScalar(1 + Math.sin(elapsedSec * 3.8) * 0.08 + glowBoost * 0.25);

      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nowVisible = entry.isIntersecting;
        if (nowVisible && !isVisible) {
          isVisible = true;
          if (rafId === null) rafId = requestAnimationFrame(animate);
        } else if (!nowVisible) {
          isVisible = false;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // Draw initial frame from far distance (invisible fade-in start) so there is zero full-size pop flash
    botGroup.position.set(0, 0, START_Z);
    botGroup.scale.setScalar(START_SCALE);
    applyFadeOpacity(0);
    renderer.render(scene, camera);

    rafId = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      if (canHover) {
        window.removeEventListener("pointermove", onPointerMove);
      }
      if (rafId !== null) cancelAnimationFrame(rafId);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  if (useFallback) {
    return <>{fallback}</>;
  }

  const triggerPlayfulTap = () => {
    const now = performance.now();
    interactionRef.current.hopStart = now;
    interactionRef.current.nodStart = now;
    interactionRef.current.blinkUntil = now + 180;
  };

  return (
    <div
      ref={containerRef}
      onClick={triggerPlayfulTap}
      onMouseEnter={triggerPlayfulTap}
      className="relative inline-flex flex-col items-center cursor-pointer select-none"
      role="img"
      aria-label="My NutriFit Ai interactive 3D companion"
    >
      <canvas
        ref={canvasRef}
        width={168}
        height={224}
        className="w-[154px] sm:w-[168px] h-[204px] sm:h-[224px] block"
        aria-hidden="true"
      />
      <div
        ref={shadowRef}
        className="-mt-2.5 w-[104px] h-3.5 rounded-full bg-[#1B4329]/20 blur-[5px] transition-opacity duration-150"
        style={{ opacity: 0.15, transform: "scaleX(0.28)" }}
      />
    </div>
  );
}
