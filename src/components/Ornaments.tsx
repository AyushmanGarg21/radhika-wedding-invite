"use client";

import { motion } from "framer-motion";

export function MandalaCrest({
  className = "w-48 h-48",
  color = "#C69749",
  opacity = 0.25,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  const innerPetals = Array.from({ length: 8 }, (_, i) => i * 45);

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={`${className} animate-spin-slow`}
      style={{ opacity }}
    >
      <circle cx="100" cy="100" r="92" stroke={color} strokeWidth="0.9" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="78" stroke={color} strokeWidth="0.8" />
      <circle cx="100" cy="100" r="46" stroke={color} strokeWidth="0.8" strokeDasharray="2 3" />
      {petals.map((deg) => (
        <g key={`outer-${deg}`} transform={`rotate(${deg} 100 100)`}>
          <path
            d="M100 12 C108 32, 108 46, 100 54 C92 46, 92 32, 100 12 Z"
            stroke={color}
            strokeWidth="1"
            fill={color}
            fillOpacity="0.06"
          />
          <circle cx="100" cy="8" r="1.8" fill={color} />
        </g>
      ))}
      {innerPetals.map((deg) => (
        <g key={`inner-${deg}`} transform={`rotate(${deg} 100 100)`}>
          <path
            d="M100 54 C108 66, 108 78, 100 84 C92 78, 92 66, 100 54 Z"
            stroke={color}
            strokeWidth="1"
            fill={color}
            fillOpacity="0.1"
          />
        </g>
      ))}
      <circle cx="100" cy="100" r="14" stroke={color} strokeWidth="1.2" />
      <circle cx="100" cy="100" r="5" fill={color} />
    </svg>
  );
}

export function LotusDivider({
  tone = "gold",
}: {
  tone?: "gold" | "haldi" | "ivory";
}) {
  const stroke =
    tone === "haldi" ? "#D97706" : tone === "ivory" ? "#E5C37B" : "#B88435";
  const accent =
    tone === "haldi" ? "#E59A14" : tone === "ivory" ? "#F7DF9E" : "#8B1E2B";

  return (
    <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="h-px w-16 origin-right"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <motion.svg
        width="44"
        height="24"
        viewBox="0 0 44 24"
        fill="none"
        initial={{ scale: 0.7, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <path
          d="M22 3 C25 8, 25 14, 22 18 C19 14, 19 8, 22 3 Z"
          stroke={accent}
          strokeWidth="1.3"
          fill={stroke}
          fillOpacity="0.18"
        />
        <path
          d="M22 18 C17 16, 13 12, 12 7 C17 8, 20 12, 22 18 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.1"
        />
        <path
          d="M22 18 C27 16, 31 12, 32 7 C27 8, 24 12, 22 18 Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.1"
        />
        <circle cx="6" cy="14" r="1.5" fill={stroke} />
        <circle cx="38" cy="14" r="1.5" fill={stroke} />
        <path d="M15 21 H29" stroke={stroke} strokeWidth="1" strokeLinecap="round" />
      </motion.svg>
      <motion.span
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="h-px w-16 origin-left"
        style={{
          background: `linear-gradient(270deg, transparent, ${stroke})`,
        }}
      />
    </div>
  );
}

export function MarigoldToran() {
  const drops = [
    { x: 26, len: 34, color: "#E67E22" },
    { x: 64, len: 24, color: "#F4B400" },
    { x: 102, len: 42, color: "#D35400" },
    { x: 140, len: 26, color: "#F59E0B" },
    { x: 178, len: 48, color: "#E67E22" },
    { x: 215, len: 30, color: "#F4B400" },
    { x: 252, len: 48, color: "#E67E22" },
    { x: 290, len: 26, color: "#F59E0B" },
    { x: 328, len: 42, color: "#D35400" },
    { x: 366, len: 24, color: "#F4B400" },
    { x: 404, len: 34, color: "#E67E22" },
  ];

  return (
    <div className="pointer-events-none w-full overflow-hidden select-none" aria-hidden="true">
      <svg
        viewBox="0 0 430 68"
        className="w-full h-14 animate-sway drop-shadow-[0_3px_6px_rgba(111,23,34,0.16)]"
        fill="none"
      >
        {/* Decorative festooned mango-leaf and jasmine strand */}
        <path
          d="M0 6 Q54 24 108 8 Q162 24 215 8 Q268 24 322 8 Q376 24 430 6"
          stroke="#2E6F40"
          strokeWidth="2.5"
          fill="none"
        />
        <path
          d="M0 10 Q54 28 108 12 Q162 28 215 12 Q268 28 322 12 Q376 28 430 10"
          stroke="#FAF4EA"
          strokeWidth="2"
          strokeDasharray="3 3"
          fill="none"
        />

        {drops.map((d, i) => (
          <g key={i}>
            {/* Mango leaf */}
            <path
              d={`M${d.x} 10 C${d.x - 6} 18, ${d.x - 4} 25, ${d.x} 28 C${d.x + 4} 25, ${d.x + 6} 18, ${d.x} 10 Z`}
              fill="#2E6F40"
              opacity="0.9"
            />
            {/* Hanging jasmine string */}
            <line
              x1={d.x}
              y1="14"
              x2={d.x}
              y2={d.len}
              stroke="#FFF8EC"
              strokeWidth="1.6"
              strokeDasharray="2 2.5"
            />
            {/* Marigold flower */}
            <circle cx={d.x} cy={d.len + 4} r="7.5" fill={d.color} />
            <circle cx={d.x} cy={d.len + 4} r="4.5" fill="#FBBF24" />
            <circle cx={d.x} cy={d.len + 4} r="1.8" fill="#8B1E2B" />
            {/* Tiny brass bell accent */}
            <path
              d={`M${d.x - 3} ${d.len + 13} L${d.x + 3} ${d.len + 13} L${d.x + 4} ${d.len + 17} L${d.x - 4} ${d.len + 17} Z`}
              fill="#C69749"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function KalashSeal({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="21" stroke="#F4D793" strokeWidth="1.2" strokeDasharray="2 2" />
      {/* Mango leaves */}
      <path d="M24 14 C19 9, 14 11, 15 16 C18 17, 22 17, 24 14 Z" fill="#E8C273" />
      <path d="M24 14 C29 9, 34 11, 33 16 C30 17, 26 17, 24 14 Z" fill="#E8C273" />
      {/* Coconut */}
      <circle cx="24" cy="14" r="4.2" fill="#FFF1CF" stroke="#C69749" strokeWidth="1" />
      {/* Kalash pot */}
      <path
        d="M18 19 H30 L28 22 C33 24, 34 31, 29 35 H19 C14 31, 15 24, 20 22 L18 19 Z"
        fill="#F4D793"
        stroke="#8B1E2B"
        strokeWidth="1"
      />
      {/* Sacred swastika / diamond bindi mark */}
      <circle cx="24" cy="28" r="2" fill="#8B1E2B" />
      <path d="M17 37 H31" stroke="#F4D793" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
