'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

type CyclePhase = 'ACCUMULATING' | 'SHEDDING';
type FlakeKind = 'crystal' | 'tuft' | 'bokeh' | 'micro';

interface FallingFlake {
  x: number;
  y: number;
  vy: number;
  windFactor: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  angle: number;
  spin: number;
  size: number;
  opacity: number;
  kind: FlakeKind;
}

interface ImpactPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

interface ShedClump {
  x: number;
  y: number;
  vx: number;
  vy: number;
  scale: number;
  angle: number;
  vr: number;
  alpha: number;
  isChunk: boolean;
  lobes: { dx: number; dy: number; r: number }[];
}

const BIN_COUNT = 84;
const TARGET_ACCUM_SECONDS = 8.2;
const SHED_DURATION_MS = 1350;

/** Pre-render 4 realistic offscreen sprites once so 60fps frames cost almost zero CPU. */
function buildSnowSprites() {
  // 1. Hand-crafted 6-branch dendritic ice crystal (48x48)
  const crystal = document.createElement('canvas');
  crystal.width = 48;
  crystal.height = 48;
  const cCtx = crystal.getContext('2d');
  if (cCtx) {
    const cx = 24;
    const cy = 24;
    // Soft alpine backdrop halo for contrast over light Ivory backgrounds
    const halo = cCtx.createRadialGradient(cx, cy, 2, cx, cy, 22);
    halo.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    halo.addColorStop(0.55, 'rgba(218, 236, 248, 0.18)');
    halo.addColorStop(1, 'rgba(20, 42, 37, 0)');
    cCtx.fillStyle = halo;
    cCtx.fillRect(0, 0, 48, 48);

    cCtx.save();
    cCtx.translate(cx, cy);
    cCtx.lineCap = 'round';
    cCtx.shadowColor = 'rgba(20, 42, 37, 0.28)';
    cCtx.shadowBlur = 2.5;
    cCtx.strokeStyle = '#FFFFFF';

    for (let i = 0; i < 6; i++) {
      cCtx.save();
      cCtx.rotate((i * Math.PI) / 3);
      // Main branch needle
      cCtx.lineWidth = 1.6;
      cCtx.beginPath();
      cCtx.moveTo(0, 0);
      cCtx.lineTo(0, -16);
      cCtx.stroke();

      // Secondary inner & outer crystalline chevrons
      cCtx.lineWidth = 1.15;
      cCtx.beginPath();
      cCtx.moveTo(0, -6.5);
      cCtx.lineTo(-4.2, -10.2);
      cCtx.moveTo(0, -6.5);
      cCtx.lineTo(4.2, -10.2);
      cCtx.moveTo(0, -11.2);
      cCtx.lineTo(-3.1, -14.2);
      cCtx.moveTo(0, -11.2);
      cCtx.lineTo(3.1, -14.2);
      cCtx.stroke();
      cCtx.restore();
    }

    // Bright icy center nucleus
    cCtx.fillStyle = '#FFFFFF';
    cCtx.beginPath();
    cCtx.arc(0, 0, 2.2, 0, Math.PI * 2);
    cCtx.fill();
    cCtx.restore();
  }

  // 2. Irregular organic cotton-snow powder tuft (40x40)
  const tuft = document.createElement('canvas');
  tuft.width = 40;
  tuft.height = 40;
  const tCtx = tuft.getContext('2d');
  if (tCtx) {
    const lobes = [
      { x: 20, y: 20, r: 9.5 },
      { x: 15, y: 18, r: 6.8 },
      { x: 25, y: 19, r: 6.4 },
      { x: 19, y: 14, r: 6.0 },
      { x: 22, y: 25, r: 5.8 },
    ];
    tCtx.save();
    tCtx.shadowColor = 'rgba(20, 42, 37, 0.24)';
    tCtx.shadowBlur = 4;
    for (const lb of lobes) {
      const g = tCtx.createRadialGradient(lb.x - 1.5, lb.y - 1.5, 0.5, lb.x, lb.y, lb.r);
      g.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
      g.addColorStop(0.65, 'rgba(235, 245, 252, 0.72)');
      g.addColorStop(1, 'rgba(210, 228, 242, 0)');
      tCtx.fillStyle = g;
      tCtx.beginPath();
      tCtx.arc(lb.x, lb.y, lb.r, 0, Math.PI * 2);
      tCtx.fill();
    }
    tCtx.restore();
  }

  // 3. Soft out-of-focus foreground bokeh cluster (48x48)
  const bokeh = document.createElement('canvas');
  bokeh.width = 48;
  bokeh.height = 48;
  const bCtx = bokeh.getContext('2d');
  if (bCtx) {
    const g = bCtx.createRadialGradient(24, 24, 1, 24, 24, 22);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
    g.addColorStop(0.4, 'rgba(242, 248, 253, 0.42)');
    g.addColorStop(0.8, 'rgba(218, 232, 244, 0.1)');
    g.addColorStop(1, 'rgba(218, 232, 244, 0)');
    bCtx.fillStyle = g;
    bCtx.fillRect(0, 0, 48, 48);
  }

  // 4. Crisp background alpine glint (16x16)
  const micro = document.createElement('canvas');
  micro.width = 16;
  micro.height = 16;
  const mCtx = micro.getContext('2d');
  if (mCtx) {
    const g = mCtx.createRadialGradient(8, 8, 0.4, 8, 8, 7);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    g.addColorStop(0.55, 'rgba(224, 238, 248, 0.55)');
    g.addColorStop(1, 'rgba(20, 42, 37, 0)');
    mCtx.fillStyle = g;
    mCtx.fillRect(0, 0, 16, 16);
  }

  return { crystal, tuft, bokeh, micro };
}

export default function InteractiveSnowAccumulation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sprites = buildSnowSprites();

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const isMobileViewport = () => vw < 900;

    const getTargetBarElement = (): HTMLElement | null => {
      const selector = isMobileViewport() ? '.mobile-sticky-bar' : '.booking-bar-form';
      return document.querySelector<HTMLElement>(selector);
    };

    const createFlake = (randomY = false): FallingFlake => {
      const mobile = isMobileViewport();
      const roll = Math.random();
      let kind: FlakeKind;
      let size: number;
      let vy: number;
      let windFactor: number;
      let opacity: number;

      if (roll < 0.34) {
        kind = 'micro';
        size = mobile ? 4 + Math.random() * 3 : 4.5 + Math.random() * 3.5;
        vy = 0.65 + Math.random() * 0.55;
        windFactor = 0.55;
        opacity = 0.45 + Math.random() * 0.3;
      } else if (roll < 0.68) {
        kind = 'tuft';
        size = mobile ? 9 + Math.random() * 5 : 10 + Math.random() * 6;
        vy = 1.05 + Math.random() * 0.75;
        windFactor = 0.95;
        opacity = 0.72 + Math.random() * 0.24;
      } else if (roll < 0.92) {
        kind = 'crystal';
        size = mobile ? 12 + Math.random() * 6 : 14 + Math.random() * 7;
        vy = 1.2 + Math.random() * 0.85;
        windFactor = 1.05;
        opacity = 0.78 + Math.random() * 0.22;
      } else {
        kind = 'bokeh';
        size = mobile ? 16 + Math.random() * 8 : 20 + Math.random() * 10;
        vy = 1.65 + Math.random() * 0.95;
        windFactor = 1.35;
        opacity = 0.45 + Math.random() * 0.3;
      }

      return {
        x: Math.random() * (vw + 40) - 20,
        y: randomY ? Math.random() * vh : -18 - Math.random() * 48,
        vy,
        windFactor,
        swayAmp: 0.25 + Math.random() * 0.55,
        swayFreq: 0.9 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.035,
        size,
        opacity,
        kind,
      };
    };

    const flakeCount = isMobileViewport() ? 76 : 124;
    const flakes: FallingFlake[] = Array.from({ length: flakeCount }, (_, i) =>
      createFlake(i % 5 !== 0)
    );
    const impactPuffs: ImpactPuff[] = [];
    const shedClumps: ShedClump[] = [];

    // 84-bin height-map + organic ridge undulation & scalloped overhang lip
    const bins = new Float32Array(BIN_COUNT);
    const nextBins = new Float32Array(BIN_COUNT);
    const ridgeBias = new Float32Array(BIN_COUNT);
    const overhangBias = new Float32Array(BIN_COUNT);
    const glints = Array.from({ length: 14 }, () => ({
      bin: 6 + Math.floor(Math.random() * (BIN_COUNT - 12)),
      phase: Math.random() * Math.PI * 2,
      speed: 2.2 + Math.random() * 2.5,
    }));

    const seedProfile = () => {
      const offsetA = Math.random() * Math.PI * 2;
      const offsetB = Math.random() * Math.PI * 2;
      for (let i = 0; i < BIN_COUNT; i++) {
        const u = i / (BIN_COUNT - 1);
        // Natural multi-hill drift contour + scalloped dripping overhang lip
        ridgeBias[i] =
          0.78 +
          0.2 * Math.sin(u * Math.PI * 4.5 + offsetA) +
          0.12 * Math.cos(u * Math.PI * 9.5 + offsetB);
        overhangBias[i] =
          0.5 +
          0.5 * Math.sin(u * Math.PI * 11 + offsetA * 1.3) * Math.cos(u * Math.PI * 5 + offsetB);
      }
    };
    seedProfile();

    let phase: CyclePhase = 'ACCUMULATING';
    let accumStartTime = performance.now();
    let shedStartTime = 0;
    let activeTween: gsap.core.Timeline | null = null;
    let lastTime = performance.now();
    let elapsedSec = 0;
    let rafId = 0;

    const getMaxDepth = () => (isMobileViewport() ? 20 : 24);

    const cornerTaper = (index: number) => {
      const u = index / (BIN_COUNT - 1);
      const edgeDist = Math.min(u, 1 - u);
      const shoulder = 0.1;
      if (edgeDist >= shoulder) return 1;
      const t = edgeDist / shoulder;
      return t * t * (3 - 2 * t);
    };

    const addSnowVolume = (binIndex: number, amount: number) => {
      const maxD = getMaxDepth();
      const spread = [0.18, 0.45, 0.85, 1.0, 0.85, 0.45, 0.18];
      for (let offset = -3; offset <= 3; offset++) {
        const idx = binIndex + offset;
        if (idx >= 0 && idx < BIN_COUNT) {
          const cap = maxD * ridgeBias[idx] * cornerTaper(idx);
          bins[idx] = Math.min(cap, bins[idx] + amount * spread[offset + 3]);
        }
      }
    };

    const diffuseBins = () => {
      const maxD = getMaxDepth();
      for (let i = 0; i < BIN_COUNT; i++) {
        const left = i > 0 ? bins[i - 1] : bins[i] * 0.65;
        const right = i < BIN_COUNT - 1 ? bins[i + 1] : bins[i] * 0.65;
        const smoothed = bins[i] * 0.86 + (left + right) * 0.07;
        nextBins[i] = Math.min(maxD * ridgeBias[i] * cornerTaper(i), smoothed);
      }
      bins.set(nextBins);
    };

    const spawnImpactPuffs = (x: number, y: number) => {
      if (impactPuffs.length > 48) return;
      for (let k = 0; k < 2; k++) {
        impactPuffs.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y - 1,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -(0.35 + Math.random() * 0.55),
          radius: 1.4 + Math.random() * 1.4,
          alpha: 0.72,
        });
      }
    };

    const triggerVibrationAndAvalanche = (
      barEl: HTMLElement | null,
      barLeft: number,
      barRight: number,
      barTop: number
    ) => {
      phase = 'SHEDDING';
      shedStartTime = performance.now();

      // Double-shudder GSAP tremor so shaking off stored snow feels physical
      if (barEl) {
        activeTween?.kill();
        activeTween = gsap
          .timeline({
            onComplete: () => {
              gsap.set(barEl, { clearProps: 'x,y,rotation' });
            },
          })
          .to(barEl, { x: -5.5, y: 1.2, rotation: -0.75, duration: 0.055, ease: 'power1.inOut' })
          .to(barEl, { x: 5.5, y: -1.4, rotation: 0.75, duration: 0.06, ease: 'power1.inOut' })
          .to(barEl, { x: -4.8, y: 1.0, rotation: -0.58, duration: 0.06, ease: 'power1.inOut' })
          .to(barEl, { x: 4.5, y: -1.0, rotation: 0.55, duration: 0.06, ease: 'power1.inOut' })
          .to(barEl, { x: -3.2, y: 0.7, rotation: -0.38, duration: 0.065, ease: 'power1.inOut' })
          .to(barEl, { x: 2.5, y: -0.5, rotation: 0.28, duration: 0.065, ease: 'power1.inOut' })
          .to(barEl, { x: -1.3, y: 0.3, rotation: -0.14, duration: 0.065, ease: 'power1.out' })
          .to(barEl, { x: 0, y: 0, rotation: 0, duration: 0.11, ease: 'power2.out' });
      }

      const span = Math.max(120, barRight - barLeft);

      // 1. Sculpted chunky snow slabs breaking loose across the card
      const chunkCount = isMobileViewport() ? 18 : 26;
      for (let i = 0; i < chunkCount; i++) {
        const binIdx = Math.min(
          BIN_COUNT - 1,
          Math.floor(((i + 0.5) / chunkCount) * BIN_COUNT)
        );
        const h = bins[binIdx];
        if (h < 2) continue;

        const px = barLeft + (binIdx / (BIN_COUNT - 1)) * span + (Math.random() - 0.5) * 10;
        const py = barTop - Math.random() * h * 0.7;
        const edgeBias = ((px - barLeft) / span - 0.5) * 2;

        shedClumps.push({
          x: px,
          y: py,
          vx: edgeBias * (0.65 + Math.random() * 1.15) + (Math.random() - 0.5) * 1.1,
          vy: -(1.1 + Math.random() * 1.75),
          scale: 0.85 + Math.random() * 0.7,
          angle: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.14,
          alpha: 0.96,
          isChunk: true,
          lobes: [
            { dx: 0, dy: 0, r: 4.5 + Math.random() * 2.2 },
            { dx: -3.2, dy: 1.1, r: 3.1 + Math.random() * 1.4 },
            { dx: 3.1, dy: -0.8, r: 2.9 + Math.random() * 1.5 },
          ],
        });
      }

      // 2. Dense cascading powder & crystal mist trailing over the card
      const mistCount = isMobileViewport() ? 130 : 180;
      for (let i = 0; i < mistCount; i++) {
        const binIdx = Math.floor(Math.random() * BIN_COUNT);
        const h = bins[binIdx];
        if (h < 1 && Math.random() > 0.35) continue;

        const px = barLeft + (binIdx / (BIN_COUNT - 1)) * span + (Math.random() - 0.5) * 10;
        const py = barTop - Math.random() * Math.max(4, h);
        const edgeBias = ((px - barLeft) / span - 0.5) * 2;

        shedClumps.push({
          x: px,
          y: py,
          vx: edgeBias * (0.4 + Math.random() * 1.4) + (Math.random() - 0.5) * 1.6,
          vy: -(0.6 + Math.random() * 2.1),
          scale: 0.65 + Math.random() * 0.75,
          angle: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.12,
          alpha: 0.85 + Math.random() * 0.15,
          isChunk: false,
          lobes: [{ dx: 0, dy: 0, r: 2.0 + Math.random() * 2.1 }],
        });
      }
    };

    const drawSnowbank3D = (barLeft: number, barRight: number, barTop: number, now: number) => {
      const span = barRight - barLeft;
      if (span <= 40) return;

      let peak = 0;
      for (let i = 0; i < BIN_COUNT; i++) {
        if (bins[i] > peak) peak = bins[i];
      }
      if (peak < 0.45) return;

      const fillRatio = Math.min(1, peak / getMaxDepth());
      const topPts: { x: number; y: number }[] = [];
      const botPts: { x: number; y: number }[] = [];

      for (let i = 0; i < BIN_COUNT; i++) {
        const h = bins[i];
        const px = barLeft + (i / (BIN_COUNT - 1)) * span;
        const overhang = (2.2 + 3.8 * overhangBias[i]) * Math.min(1, h / 4.5) * cornerTaper(i);
        topPts.push({ x: px, y: barTop + 1.5 - h });
        botPts.push({ x: px, y: barTop + 1.5 + overhang });
      }

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);

      // Smooth pillowy upper ridge curve
      for (let i = 0; i < topPts.length - 1; i++) {
        const xc = (topPts[i].x + topPts[i + 1].x) * 0.5;
        const yc = (topPts[i].y + topPts[i + 1].y) * 0.5;
        ctx.quadraticCurveTo(topPts[i].x, topPts[i].y, xc, yc);
      }
      ctx.lineTo(topPts[topPts.length - 1].x, topPts[topPts.length - 1].y);

      // Scalloped front overhang lip draping down across top card bezel
      for (let i = botPts.length - 1; i > 0; i--) {
        const xc = (botPts[i].x + botPts[i - 1].x) * 0.5;
        const yc = (botPts[i].y + botPts[i - 1].y) * 0.5;
        ctx.quadraticCurveTo(botPts[i].x, botPts[i].y, xc, yc);
      }
      ctx.closePath();

      // Cast soft alpine shadow directly onto sticky card beneath snow overhang
      ctx.shadowColor = 'rgba(14, 34, 30, 0.34)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 3;

      const grad = ctx.createLinearGradient(0, barTop - peak, 0, barTop + 6);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.55, '#F1F7FB');
      grad.addColorStop(1, '#B9CFE0');
      ctx.fillStyle = grad;
      ctx.fill();

      // Crisp icy rim contrast so snow pops clearly even against Warm Ivory desktop bar
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(159, 186, 208, 0.85)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Subtle powder-puff highlights along the sunny ridge + sparkling ice glints
      if (fillRatio > 0.25) {
        const t = now * 0.001;
        for (const g of glints) {
          const h = bins[g.bin];
          if (h < 4.5) continue;
          const shine = Math.max(0, Math.sin(t * g.speed + g.phase));
          if (shine < 0.72) continue;
          const gx = barLeft + (g.bin / (BIN_COUNT - 1)) * span;
          const gy = barTop + 1 - h * (0.45 + 0.3 * Math.sin(g.phase));
          ctx.fillStyle = `rgba(255, 255, 255, ${(shine - 0.6) * 2.2})`;
          ctx.beginPath();
          ctx.arc(gx, gy, 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    const drawShedChunk = (c: ShedClump) => {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.scale(c.scale, c.scale);
      ctx.globalAlpha = c.alpha;

      if (c.isChunk) {
        ctx.shadowColor = 'rgba(20, 42, 37, 0.28)';
        ctx.shadowBlur = 4;
        ctx.shadowOffsetY = 1.5;

        for (const l of c.lobes) {
          const g = ctx.createLinearGradient(l.dx, l.dy - l.r, l.dx, l.dy + l.r);
          g.addColorStop(0, '#FFFFFF');
          g.addColorStop(1, '#C2D6E6');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(l.dx, l.dy, l.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const sz = c.lobes[0].r * 3.4;
        ctx.drawImage(sprites.tuft, -sz / 2, -sz / 2, sz, sz);
      }

      ctx.restore();
    };

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);

      if (document.visibilityState === 'hidden') {
        lastTime = now;
        return;
      }

      const rawDt = now - lastTime;
      lastTime = now;
      const dtScale = Math.min(rawDt / 16.6667, 2.4);
      elapsedSec += rawDt * 0.001;

      ctx.clearRect(0, 0, vw, vh);

      // Synchronized shifting Kashmir mountain breeze
      const globalWind =
        0.48 * Math.sin(elapsedSec * 0.28) +
        0.24 * Math.sin(elapsedSec * 0.71 + 1.1) +
        0.16 * Math.cos(elapsedSec * 0.13);

      // Dynamically measure currently visible sticky bar
      const barEl = getTargetBarElement();
      let hasActiveBar = false;
      let barLeft = 0;
      let barRight = 0;
      let barTop = vh;

      if (barEl) {
        const rect = barEl.getBoundingClientRect();
        const computed = window.getComputedStyle(barEl);
        if (
          rect.width > 80 &&
          rect.height > 20 &&
          computed.display !== 'none' &&
          computed.visibility !== 'hidden'
        ) {
          hasActiveBar = true;
          const cornerInset = isMobileViewport() ? 22 : 18;
          barLeft = rect.left + cornerInset;
          barRight = rect.right - cornerInset;
          barTop = rect.top;
        }
      }

      // Accumulate snowbank over ~8.2s then trigger vibration + avalanche cycle
      if (phase === 'ACCUMULATING' && hasActiveBar) {
        diffuseBins();

        // Steady natural buildup across the bar span alongside direct flake landings
        for (let pass = 0; pass < 2; pass++) {
          const ambientIdx = 3 + Math.floor(Math.random() * (BIN_COUNT - 6));
          addSnowVolume(ambientIdx, 0.21 * dtScale);
        }

        let sumHeight = 0;
        let innerCount = 0;
        for (let i = 6; i < BIN_COUNT - 6; i++) {
          sumHeight += bins[i];
          innerCount++;
        }
        const avgHeight = innerCount > 0 ? sumHeight / innerCount : 0;
        const cycleElapsed = (now - accumStartTime) / 1000;

        if (
          (avgHeight >= getMaxDepth() * 0.76 && cycleElapsed >= 6.2) ||
          cycleElapsed >= TARGET_ACCUM_SECONDS
        ) {
          triggerVibrationAndAvalanche(barEl, barLeft, barRight, barTop);
        }
      } else if (phase === 'SHEDDING') {
        const shedElapsed = now - shedStartTime;
        const drainFactor = shedElapsed < 480 ? 0.85 : 0.7;
        for (let i = 0; i < BIN_COUNT; i++) {
          bins[i] *= Math.pow(drainFactor, dtScale);
          if (bins[i] < 0.15) bins[i] = 0;
        }

        if (shedElapsed >= SHED_DURATION_MS) {
          bins.fill(0);
          seedProfile();
          phase = 'ACCUMULATING';
          accumStartTime = now;
        }
      }

      // Draw volumetric 3D shaded snow cap on active sticky bar
      if (hasActiveBar) {
        drawSnowbank3D(barLeft, barRight, barTop, now);
      }

      // Update & draw 3-layer crystalline & powder snowflakes
      const span = Math.max(1, barRight - barLeft);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        const flutter = Math.sin(elapsedSec * f.swayFreq + f.phase) * f.swayAmp;

        f.y += f.vy * dtScale;
        f.x += (globalWind * f.windFactor + flutter) * dtScale;
        f.angle += f.spin * dtScale;

        if (f.x < -28) f.x = vw + 24;
        if (f.x > vw + 28) f.x = -24;

        // Detect impact on top edge of active sticky search/booking bar
        if (
          phase === 'ACCUMULATING' &&
          hasActiveBar &&
          f.x >= barLeft &&
          f.x <= barRight
        ) {
          const binIdx = Math.min(
            BIN_COUNT - 1,
            Math.max(0, Math.floor(((f.x - barLeft) / span) * (BIN_COUNT - 1)))
          );
          const surfaceY = barTop + 1 - bins[binIdx];
          if (f.y >= surfaceY && f.y <= barTop + 10) {
            addSnowVolume(binIdx, 0.55 + f.size * 0.045);
            spawnImpactPuffs(f.x, surfaceY);
            flakes[i] = createFlake(false);
            continue;
          }
        }

        if (f.y > vh + 24) {
          flakes[i] = createFlake(false);
          continue;
        }

        const sprite = sprites[f.kind];
        ctx.save();
        ctx.globalAlpha = f.opacity;
        ctx.translate(f.x, f.y);
        if (f.kind === 'crystal' || f.kind === 'tuft') {
          ctx.rotate(f.angle);
        }
        ctx.drawImage(sprite, -f.size / 2, -f.size / 2, f.size, f.size);
        ctx.restore();
      }

      // Update & draw tiny powdery landing puffs when snowflakes hit the card
      for (let i = impactPuffs.length - 1; i >= 0; i--) {
        const pf = impactPuffs[i];
        pf.x += pf.vx * dtScale;
        pf.y += pf.vy * dtScale;
        pf.vy += 0.04 * dtScale;
        pf.alpha -= 0.04 * dtScale;

        if (pf.alpha <= 0.02) {
          impactPuffs.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = pf.alpha;
        const sz = pf.radius * 3.2;
        ctx.drawImage(sprites.tuft, pf.x - sz / 2, pf.y - sz / 2, sz, sz);
        ctx.restore();
      }

      // Update & draw tumbling snow slabs & cascading powder during shake
      for (let i = shedClumps.length - 1; i >= 0; i--) {
        const c = shedClumps[i];
        c.x += c.vx * dtScale;
        c.vy += (c.isChunk ? 0.24 : 0.17) * dtScale;
        c.vx *= Math.pow(0.988, dtScale);
        c.y += c.vy * dtScale;
        c.angle += c.vr * dtScale;

        if (c.y > vh - 32) {
          c.alpha -= 0.075 * dtScale;
        }

        if (c.y > vh + 28 || c.alpha <= 0.02) {
          shedClumps.splice(i, 1);
          continue;
        }

        drawShedChunk(c);
      }
    };

    const startTimer = window.setTimeout(() => {
      lastTime = performance.now();
      accumStartTime = lastTime;
      rafId = window.requestAnimationFrame(renderFrame);
    }, 400);

    return () => {
      window.clearTimeout(startTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      activeTween?.kill();
    };
  }, []);

  return <canvas ref={canvasRef} className="interactive-snow-canvas" aria-hidden="true" />;
}
