"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarHeart, RotateCcw, Sparkles } from "lucide-react";
import type { CeremonyId } from "@/data/wedding";
import { LotusDivider } from "./Ornaments";

interface FoilFlake {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  angle: number;
  spin: number;
  life: number;
  maxLife: number;
  color: string;
}

const FOIL_COLORS = ["#F9E5A7", "#DFB15B", "#FFF5D6", "#C28A2E", "#E8C374"];

function paintBrushedGoldFoil(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, width, height);

  // Rich multi-stop metallic gold gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#A97524");
  grad.addColorStop(0.2, "#DFB25A");
  grad.addColorStop(0.38, "#F8E3A3");
  grad.addColorStop(0.54, "#C58D32");
  grad.addColorStop(0.76, "#EED184");
  grad.addColorStop(1, "#9B691E");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle brushed-metal horizontal micro-streaks
  for (let i = 0; i < 160; i++) {
    const y = ((i * 19) % height) + (i % 3) * 0.4;
    const xStart = (i * 47) % (width * 0.6);
    const len = 45 + ((i * 29) % 120);
    ctx.strokeStyle =
      i % 2 === 0 ? "rgba(255, 251, 232, 0.16)" : "rgba(104, 62, 10, 0.12)";
    ctx.lineWidth = 0.8 + (i % 3) * 0.3;
    ctx.beginPath();
    ctx.moveTo(xStart, y);
    ctx.lineTo(xStart + len, y - 4);
    ctx.stroke();
  }

  // Embossed filigree border inside the foil
  ctx.strokeStyle = "rgba(92, 48, 12, 0.25)";
  ctx.lineWidth = 1.4;
  ctx.strokeRect(8, 8, width - 16, height - 16);

  ctx.setLineDash([4, 4]);
  ctx.strokeStyle = "rgba(255, 248, 220, 0.45)";
  ctx.lineWidth = 1;
  ctx.strokeRect(13, 13, width - 26, height - 26);
  ctx.setLineDash([]);

  // Center vertical divider embossing
  ctx.strokeStyle = "rgba(104, 58, 14, 0.22)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width / 2, 24);
  ctx.lineTo(width / 2, height - 24);
  ctx.stroke();

  // Two embossed coin medallions on the foil
  const centers = [
    { x: width * 0.26, label: "Haldi & Mehendi" },
    { x: width * 0.74, label: "Shadi" },
  ];

  centers.forEach(({ x, label }) => {
    const cy = height * 0.5;
    const r = Math.min(width * 0.19, height * 0.36);

    const coinGrad = ctx.createRadialGradient(
      x - r * 0.3,
      cy - r * 0.3,
      r * 0.1,
      x,
      cy,
      r
    );
    coinGrad.addColorStop(0, "rgba(255, 247, 214, 0.45)");
    coinGrad.addColorStop(0.65, "rgba(214, 159, 64, 0.22)");
    coinGrad.addColorStop(1, "rgba(122, 74, 16, 0.28)");

    ctx.fillStyle = coinGrad;
    ctx.beginPath();
    ctx.arc(x, cy, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(104, 58, 14, 0.35)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.setLineDash([2.5, 3]);
    ctx.strokeStyle = "rgba(255, 249, 224, 0.65)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, cy, r - 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(77, 24, 16, 0.72)";
    ctx.font = "600 13px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x, cy);
  });
}

export function ScratchDateReveal({
  revealed,
  onReveal,
  onReset,
  onSelectCeremony,
}: {
  revealed: boolean;
  onReveal: () => void;
  onReset: () => void;
  onSelectCeremony: (id: CeremonyId) => void;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const foilCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCounterRef = useRef(0);
  const revealedRef = useRef(revealed);
  const flakesRef = useRef<FoilFlake[]>([]);
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef({ width: 340, height: 184 });

  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    revealedRef.current = revealed;
  }, [revealed]);

  const drawFoilSurface = useCallback(() => {
    const canvas = foilCanvasRef.current;
    const particleCanvas = particleCanvasRef.current;
    const container = containerRef.current;
    if (!canvas || !particleCanvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(260, Math.round(rect.width));
    const height = Math.max(148, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    sizeRef.current = { width, height };

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintBrushedGoldFoil(ctx, width, height);
    }

    particleCanvas.width = Math.round(width * dpr);
    particleCanvas.height = Math.round(height * dpr);
    const pCtx = particleCanvas.getContext("2d");
    if (pCtx) {
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  useEffect(() => {
    drawFoilSurface();
    const handleResize = () => {
      if (!revealedRef.current) {
        drawFoilSurface();
      }
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [drawFoilSurface]);

  const runParticleLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const pCanvas = particleCanvasRef.current;
      const pCtx = pCanvas?.getContext("2d");
      const { width, height } = sizeRef.current;

      if (!pCtx) {
        rafRef.current = null;
        return;
      }

      pCtx.clearRect(0, 0, width, height);
      const nextFlakes: FoilFlake[] = [];

      for (const f of flakesRef.current) {
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.22; // gravity
        f.vx *= 0.985;
        f.angle += f.spin;
        f.life += 1;

        if (f.life < f.maxLife && f.y < height + 20) {
          const alpha = Math.max(0, 1 - f.life / f.maxLife);
          pCtx.save();
          pCtx.translate(f.x, f.y);
          pCtx.rotate(f.angle);
          pCtx.globalAlpha = alpha;
          pCtx.fillStyle = f.color;
          pCtx.fillRect(
            -f.size / 2,
            -(f.size * f.aspect) / 2,
            f.size,
            f.size * f.aspect
          );
          pCtx.restore();
          nextFlakes.push(f);
        }
      }

      flakesRef.current = nextFlakes;

      if (nextFlakes.length > 0) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        pCtx.clearRect(0, 0, width, height);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  const spawnFoilFlakes = useCallback(
    (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const seed = (strokeCounterRef.current * 17 + i * 31) % 360;
        const rad = (seed * Math.PI) / 180;
        const speed = 1.2 + ((seed % 7) * 0.45);
        flakesRef.current.push({
          x: x + Math.cos(rad) * 4,
          y: y + Math.sin(rad) * 4,
          vx: Math.cos(rad) * speed,
          vy: Math.sin(rad) * speed - 1.4,
          size: 3 + (i % 4) * 1.4,
          aspect: 0.45 + (i % 3) * 0.25,
          angle: rad,
          spin: (i % 2 === 0 ? 1 : -1) * 0.18,
          life: 0,
          maxLife: 26 + (i % 4) * 8,
          color: FOIL_COLORS[(seed + i) % FOIL_COLORS.length],
        });
      }
      runParticleLoop();
    },
    [runParticleLoop]
  );

  const checkRevealProgress = useCallback(() => {
    if (revealedRef.current) return;
    const canvas = foilCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const data = ctx.getImageData(0, 0, w, h).data;

    let totalSamples = 0;
    let clearedSamples = 0;
    const stride = 24; // sample every 6th pixel across RGBA buffer

    for (let i = 3; i < data.length; i += stride) {
      totalSamples += 1;
      if (data[i] < 45) clearedSamples += 1;
    }

    if (totalSamples > 0 && clearedSamples / totalSamples >= 0.44) {
      revealedRef.current = true;
      const { width, height } = sizeRef.current;
      spawnFoilFlakes(width * 0.28, height * 0.5, 14);
      spawnFoilFlakes(width * 0.72, height * 0.5, 14);
      onReveal();
    }
  }, [onReveal, spawnFoilFlakes]);

  const punchScratchAt = useCallback(
    (x: number, y: number) => {
      const canvas = foilCanvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx) return;

      ctx.save();
      ctx.globalCompositeOperation = "destination-out";

      // Soft core + slightly ragged micro-satellites for authentic foil scraping
      const radius = 21;
      const grad = ctx.createRadialGradient(x, y, radius * 0.35, x, y, radius);
      grad.addColorStop(0, "rgba(0, 0, 0, 1)");
      grad.addColorStop(0.75, "rgba(0, 0, 0, 0.92)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Tiny jagged satellite scrapes along brush rim
      const step = strokeCounterRef.current;
      for (let j = 0; j < 3; j++) {
        const ang = ((step * 53 + j * 115) % 360) * (Math.PI / 180);
        const ox = x + Math.cos(ang) * (radius * 0.55);
        const oy = y + Math.sin(ang) * (radius * 0.55);
        ctx.fillStyle = "rgba(0,0,0,0.65)";
        ctx.beginPath();
        ctx.arc(ox, oy, 7 + (j % 3) * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    },
    []
  );

  const scratchTo = useCallback(
    (x: number, y: number) => {
      if (revealedRef.current) return;
      const prev = lastPointRef.current ?? { x, y };
      const dx = x - prev.x;
      const dy = y - prev.y;
      const dist = Math.hypot(dx, dy);
      const steps = Math.max(1, Math.ceil(dist / 5));

      for (let s = 0; s <= steps; s++) {
        const ix = prev.x + (dx * s) / steps;
        const iy = prev.y + (dy * s) / steps;
        strokeCounterRef.current += 1;
        punchScratchAt(ix, iy);
      }

      lastPointRef.current = { x, y };

      if (strokeCounterRef.current % 3 === 0) {
        spawnFoilFlakes(x, y, 3);
      }
      if (strokeCounterRef.current % 14 === 0) {
        try {
          navigator.vibrate?.(4);
        } catch {
          // Ignore unsupported haptic API
        }
        checkRevealProgress();
      }
    },
    [checkRevealProgress, punchScratchAt, spawnFoilFlakes]
  );

  const getLocalCoords = (clientX: number, clientY: number) => {
    const canvas = foilCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setHasInteracted(true);
    const pt = getLocalCoords(e.clientX, e.clientY);
    lastPointRef.current = pt;
    scratchTo(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealedRef.current) return;
    const pt = getLocalCoords(e.clientX, e.clientY);
    scratchTo(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkRevealProgress();
  };

  const handleReplay = () => {
    revealedRef.current = false;
    setHasInteracted(false);
    strokeCounterRef.current = 0;
    onReset();
    window.requestAnimationFrame(() => {
      drawFoilSurface();
    });
  };

  return (
    <section id="scratch-reveal" className="px-5 py-2.5">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[1.75rem] border border-[#C69749]/45 bg-[#FFFDF8] p-3.5 shadow-[0_12px_34px_rgba(92,64,56,0.1)]"
      >
        <div className="flex items-center justify-between px-1">
          <div className="w-7" />
          <div className="text-center">
            <p className="font-script text-[1.95rem] leading-tight text-[#8B1E2B]">
              Shubh Muhurat
            </p>
            <h2 className="font-cursive text-lg font-bold text-[#3B1814]">
              Save The Dates
            </h2>
          </div>
          {revealed ? (
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Reset gold foil scratch card"
              title="Scratch again"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#C69749]/40 bg-[#FAF4EA] text-[#6F1722] transition active:scale-90"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          ) : (
            <div className="flex h-7 w-7 items-center justify-center text-[#C69749]">
              <Sparkles className="h-4 w-4 animate-pulse" />
            </div>
          )}
        </div>

        <div className="mb-2 mt-0.5">
          <LotusDivider tone="gold" />
        </div>

        {/* Recessed Scratch Card Container */}
        <div
          ref={containerRef}
          className="relative h-[156px] w-full overflow-hidden rounded-2xl border-2 border-[#C69749]/60 bg-gradient-to-br from-[#FFFDF7] via-[#FBF0DA] to-[#F4DFBA] shadow-[inset_0_3px_12px_rgba(92,50,18,0.16)]"
        >
          {/* Underlying Revealed Dates Layer */}
          <div className="grid h-full grid-cols-2 divide-x divide-[#C69749]/35">
            <button
              type="button"
              onClick={() => revealed && onSelectCeremony("haldi")}
              disabled={!revealed}
              className="flex flex-col items-center justify-center px-2 py-3 text-center transition hover:bg-[#FDE68A]/20 disabled:cursor-default"
            >
              <span className="font-cursive text-base font-bold text-[#B45309]">
                Haldi &amp; Mehendi
              </span>
              <span className="mt-0.5 font-display text-4xl leading-none font-bold text-[#4D1219]">
                25
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#78350F]">
                Jan 2027 · Mon
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#FFF4D6] px-2.5 py-0.5 text-[10px] font-semibold text-[#92400E]">
                <CalendarHeart className="h-3 w-3" /> 2 PM · 7 PM
              </span>
            </button>

            <button
              type="button"
              onClick={() => revealed && onSelectCeremony("wedding")}
              disabled={!revealed}
              className="flex flex-col items-center justify-center px-2 py-3 text-center transition hover:bg-[#8B1E2B]/5 disabled:cursor-default"
            >
              <span className="font-cursive text-base font-bold text-[#8B1E2B]">
                Shadi
              </span>
              <span className="mt-0.5 font-display text-4xl leading-none font-bold text-[#4D1219]">
                27
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#6F1722]">
                Jan 2027 · Wed
              </span>
              <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#6F1722] px-2.5 py-0.5 text-[10px] font-semibold text-[#FAF4EA]">
                <CalendarHeart className="h-3 w-3 text-[#F4D793]" /> 8 PM onwards
              </span>
            </button>
          </div>

          {/* Interactive Brushed Gold Foil Canvas */}
          <canvas
            ref={foilCanvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Gold foil scratch surface"
            className={`absolute inset-0 h-full w-full touch-none select-none transition-all duration-700 ${
              revealed
                ? "pointer-events-none scale-105 opacity-0"
                : "cursor-crosshair opacity-100"
            }`}
          />

          {/* Metallic Specular Glint Sweep (before revealed) */}
          {!revealed && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              <div className="animate-shimmer h-full w-24 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            </div>
          )}

          {/* Subtle Animated Fingertip Glimmer Before First Scratch */}
          {!revealed && !hasInteracted && (
            <motion.div
              aria-hidden="true"
              animate={{ x: [28, 120, 220, 140, 28], opacity: [0.35, 0.9, 0.35] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute top-1/2 -translate-y-1/2"
            >
              <span className="block h-9 w-9 rounded-full bg-white/40 blur-[2px] ring-2 ring-[#FFF8E1]/70" />
            </motion.div>
          )}

          {/* Live 60fps Foil Flakes Particle Canvas */}
          <canvas
            ref={particleCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
