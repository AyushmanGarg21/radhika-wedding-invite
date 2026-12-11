"use client";

import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";

interface AmbientPetal {
  id: number;
  leftPercent: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  rotateEnd: number;
  color: string;
  shape: "marigold" | "rose" | "spark";
}

// Deterministic particle seed so Next.js SSR / Cache Components never hit non-deterministic render values
const AMBIENT_PETALS: AmbientPetal[] = [
  { id: 1, leftPercent: 8, size: 12, duration: 11, delay: 0.2, driftX: 28, rotateEnd: 240, color: "#F59E0B", shape: "marigold" },
  { id: 2, leftPercent: 18, size: 9, duration: 13, delay: 2.1, driftX: -22, rotateEnd: -190, color: "#E11D48", shape: "rose" },
  { id: 3, leftPercent: 28, size: 7, duration: 9.5, delay: 1.4, driftX: 18, rotateEnd: 180, color: "#FBBF24", shape: "spark" },
  { id: 4, leftPercent: 39, size: 13, duration: 14, delay: 3.5, driftX: -26, rotateEnd: 290, color: "#EA580C", shape: "marigold" },
  { id: 5, leftPercent: 52, size: 10, duration: 12, delay: 0.8, driftX: 24, rotateEnd: -210, color: "#BE123C", shape: "rose" },
  { id: 6, leftPercent: 64, size: 11, duration: 10.5, delay: 4.2, driftX: -18, rotateEnd: 260, color: "#F59E0B", shape: "marigold" },
  { id: 7, leftPercent: 76, size: 8, duration: 12.5, delay: 1.9, driftX: 20, rotateEnd: 170, color: "#E5C37B", shape: "spark" },
  { id: 8, leftPercent: 86, size: 12, duration: 13.5, delay: 2.8, driftX: -28, rotateEnd: -240, color: "#D97706", shape: "marigold" },
  { id: 9, leftPercent: 93, size: 9, duration: 11.5, delay: 5.0, driftX: -16, rotateEnd: 210, color: "#9F1239", shape: "rose" },
];

const BURST_PETALS = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2;
  const dist = 75 + (i % 4) * 32;
  const colors = ["#F59E0B", "#E66C1F", "#9F1239", "#FCD34D", "#C69749"];
  return {
    id: i,
    x: Math.cos(angle) * dist,
    y: Math.sin(angle) * dist - 20,
    rotate: (i % 2 === 0 ? 1 : -1) * (140 + i * 25),
    color: colors[i % colors.length],
    size: 8 + (i % 3) * 3,
  };
});

const emptySubscribe = () => () => {};

export function PetalCanvas({
  enabled,
  burstCount,
}: {
  enabled: boolean;
  burstCount: number;
}) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 mx-auto max-w-[430px] overflow-hidden"
      aria-hidden="true"
    >
      {/* Gentle drifting ambient marigold & rose petals */}
      {enabled &&
        AMBIENT_PETALS.map((petal) => (
          <motion.div
            key={petal.id}
            initial={{ y: -24, x: 0, opacity: 0, rotate: 0 }}
            animate={{
              y: ["0vh", "105vh"],
              x: [0, petal.driftX, -petal.driftX * 0.5, petal.driftX * 0.6],
              opacity: [0, 0.72, 0.72, 0],
              rotate: [0, petal.rotateEnd],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              left: `${petal.leftPercent}%`,
              top: "-18px",
            }}
          >
            {petal.shape === "spark" ? (
              <span
                className="block rounded-full"
                style={{
                  width: petal.size,
                  height: petal.size,
                  background: `radial-gradient(circle, #FFFBEB 0%, ${petal.color} 70%)`,
                  boxShadow: `0 0 8px ${petal.color}`,
                }}
              />
            ) : (
              <svg
                width={petal.size}
                height={petal.size * 1.25}
                viewBox="0 0 16 20"
                fill="none"
              >
                <path
                  d="M8 1 C14 5, 15 13, 8 19 C1 13, 2 5, 8 1 Z"
                  fill={petal.color}
                  fillOpacity="0.82"
                />
              </svg>
            )}
          </motion.div>
        ))}

      {/* Celebratory burst keyed by burstCount */}
      {burstCount > 0 && (
        <div
          key={burstCount}
          className="absolute inset-0 flex items-center justify-center"
        >
          {BURST_PETALS.map((p) => (
            <motion.span
              key={p.id}
              initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x,
                y: p.y + 40,
                scale: [0.5, 1.15, 0.8],
                opacity: [1, 1, 0],
                rotate: p.rotate,
              }}
              transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute block rounded-full"
              style={{
                width: p.size,
                height: p.size * 1.25,
                backgroundColor: p.color,
                borderRadius: "65% 35% 65% 35%",
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
