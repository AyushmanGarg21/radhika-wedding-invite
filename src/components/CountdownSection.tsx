"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WEDDING_DATA } from "@/data/wedding";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateRemaining(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownSection() {
  const shadiCeremony =
    WEDDING_DATA.ceremonies.find((c) => c.id === "wedding") ??
    WEDDING_DATA.ceremonies[1];

  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(calculateRemaining(shadiCeremony.isoStart));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [shadiCeremony.isoStart]);

  const boxes = [
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hrs", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Min", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Sec", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  return (
    <motion.section
      id="countdown"
      initial={{ opacity: 0, height: 0, y: 12 }}
      animate={{ opacity: 1, height: "auto", y: 0 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="overflow-hidden px-5 py-3"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#C69749]/35 bg-gradient-to-b from-[#6F1722] to-[#4A0E17] p-5 text-center text-[#FAF4EA] shadow-[0_14px_34px_rgba(74,14,23,0.22)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#E59A14]/15 blur-2xl"
        />

        <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F2CB78]">
          Counting Down To Wedding
        </p>

        {/* Countdown Grid */}
        <div className="mt-4 grid grid-cols-4 gap-2.5">
          {boxes.map((box) => (
            <div
              key={box.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-[#E5C37B]/25 bg-[#3A0A11]/70 py-3 shadow-inner"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${box.label}-${box.value}`}
                  initial={{ y: -6, opacity: 0.4 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="font-display text-2xl font-bold tabular-nums text-[#FFF7E6]"
                >
                  {box.value}
                </motion.span>
              </AnimatePresence>
              <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#E5C37B]">
                {box.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-3 font-cursive text-base text-[#F2DFC0]/90">
          {timeLeft?.isPast
            ? "Wedding celebrations are underway!"
            : `${shadiCeremony.fullDateLabel} · ${shadiCeremony.timeRange}`}
        </p>
      </div>
    </motion.section>
  );
}
