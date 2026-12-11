"use client";

import { useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ButterflySpec {
  id: number;
  topPercent: number;
  size: number;
  duration: number;
  delay: number;
  flapDuration: number;
  wingPrimary: string;
  wingSecondary: string;
  veinColor: string;
  yArc: number[];
  tiltArc: number[];
}

// Deterministic flight specs so SSR and hydration remain identical
const BUTTERFLIES: ButterflySpec[] = [
  {
    id: 1,
    topPercent: 18,
    size: 22,
    duration: 13.5,
    delay: 0.6,
    flapDuration: 0.3,
    wingPrimary: "#F7D37A",
    wingSecondary: "#FFF6D6",
    veinColor: "#9A6820",
    yArc: [0, -18, 8, -22, 4, -10],
    tiltArc: [12, 4, 18, 6, 16, 10],
  },
  {
    id: 2,
    topPercent: 38,
    size: 18,
    duration: 15.5,
    delay: 4.2,
    flapDuration: 0.27,
    wingPrimary: "#F4A9BA",
    wingSecondary: "#FFEBF0",
    veinColor: "#8B1E2B",
    yArc: [0, 14, -16, 10, -20, 0],
    tiltArc: [18, 22, 6, 18, 8, 14],
  },
  {
    id: 3,
    topPercent: 58,
    size: 20,
    duration: 14.5,
    delay: 8.4,
    flapDuration: 0.33,
    wingPrimary: "#F5B041",
    wingSecondary: "#FDEBD0",
    veinColor: "#92400E",
    yArc: [0, -20, 6, -14, 12, -8],
    tiltArc: [10, 4, 16, 8, 20, 12],
  },
  {
    id: 4,
    topPercent: 76,
    size: 17,
    duration: 16.5,
    delay: 12.1,
    flapDuration: 0.28,
    wingPrimary: "#EED089",
    wingSecondary: "#FFFDF5",
    veinColor: "#7A5420",
    yArc: [0, -12, 16, -18, 8, -6],
    tiltArc: [14, 8, 20, 6, 16, 12],
  },
];

const emptySubscribe = () => () => {};

function SmallButterfly({ spec }: { spec: ButterflySpec }) {
  return (
    <motion.div
      initial={{ x: -36, y: 0, opacity: 0 }}
      animate={{
        x: [-36, 90, 210, 330, 465],
        y: spec.yArc,
        rotate: spec.tiltArc,
        opacity: [0, 0.9, 0.92, 0.9, 0],
      }}
      transition={{
        duration: spec.duration,
        delay: spec.delay,
        repeat: Infinity,
        repeatDelay: 2.2,
        ease: "linear",
      }}
      style={{
        position: "absolute",
        top: `${spec.topPercent}%`,
        left: 0,
        width: spec.size,
        height: spec.size,
        filter: "drop-shadow(0 2px 3px rgba(77, 18, 25, 0.22))",
      }}
    >
      <svg
        viewBox="0 0 36 32"
        width={spec.size}
        height={spec.size}
        fill="none"
        className="overflow-visible"
      >
        {/* Left Upper & Lower Wing */}
        <motion.g
          animate={{ scaleX: [1, 0.22, 1] }}
          transition={{
            duration: spec.flapDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "18px 16px" }}
        >
          <path
            d="M17.5 14 C12 4, 2 3, 2 11 C2 16, 9 18, 17.5 16.5 Z"
            fill={spec.wingPrimary}
            stroke={spec.veinColor}
            strokeWidth="0.7"
          />
          <path
            d="M17.5 16.5 C10 17, 5 21, 7 26.5 C9 30, 15 26, 17.5 20.5 Z"
            fill={spec.wingSecondary}
            stroke={spec.veinColor}
            strokeWidth="0.65"
          />
          <circle cx="8" cy="11" r="1.4" fill={spec.wingSecondary} opacity="0.85" />
        </motion.g>

        {/* Right Upper & Lower Wing */}
        <motion.g
          animate={{ scaleX: [1, 0.22, 1] }}
          transition={{
            duration: spec.flapDuration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ transformOrigin: "18px 16px" }}
        >
          <path
            d="M18.5 14 C24 4, 34 3, 34 11 C34 16, 27 18, 18.5 16.5 Z"
            fill={spec.wingPrimary}
            stroke={spec.veinColor}
            strokeWidth="0.7"
          />
          <path
            d="M18.5 16.5 C26 17, 31 21, 29 26.5 C27 30, 21 26, 18.5 20.5 Z"
            fill={spec.wingSecondary}
            stroke={spec.veinColor}
            strokeWidth="0.65"
          />
          <circle cx="28" cy="11" r="1.4" fill={spec.wingSecondary} opacity="0.85" />
        </motion.g>

        {/* Butterfly Body & Antennae */}
        <ellipse cx="18" cy="17" rx="1.15" ry="5.6" fill="#4D1219" />
        <path
          d="M17.4 11.8 C16.2 9, 14.5 7.5, 13.5 7.2"
          stroke="#4D1219"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
        <path
          d="M18.6 11.8 C19.8 9, 21.5 7.5, 22.5 7.2"
          stroke="#4D1219"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}

export function ButterflyLayer({ enabled }: { enabled: boolean }) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const reduceMotion = useReducedMotion();

  if (!isClient || !enabled || reduceMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 mx-auto max-w-[430px] overflow-hidden"
      aria-hidden="true"
    >
      {BUTTERFLIES.map((spec) => (
        <SmallButterfly key={spec.id} spec={spec} />
      ))}
    </div>
  );
}
