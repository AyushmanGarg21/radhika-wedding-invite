"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CalendarPlus,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Shirt,
  Sparkles,
} from "lucide-react";
import { WEDDING_DATA, type Ceremony } from "@/data/wedding";
import { downloadCeremonyIcs, getGoogleCalendarUrl } from "@/lib/calendar";
import { LotusDivider } from "./Ornaments";

const THEME_CONFIG = {
  haldi: {
    cardBg: "bg-gradient-to-b from-[#FFFBF0] via-[#FFF4D6] to-[#FDECB8]",
    border: "border-[#E59A14]/45",
    badgeBg: "bg-[#B45309] text-[#FFFBEB]",
    dateChipBg: "bg-[#FFFBEB]/95 text-[#78350F] border-[#E59A14]/45",
    titleColor: "text-[#5C2D05]",
    subtitleColor: "text-[#8A4A0B]",
    bodyColor: "text-[#5E3A17]",
    timelineLine: "bg-[#E59A14]/35",
    timelineDot: "bg-[#D97706] ring-[#FDE68A]",
    timelineCard: "bg-white/75 border-[#E59A14]/25",
    primaryBtn: "bg-[#B45309] text-white hover:bg-[#92400E]",
    secondaryBtn: "border-[#B45309]/35 bg-white/80 text-[#78350F] hover:bg-white",
    dividerTone: "haldi" as const,
  },
  wedding: {
    cardBg: "bg-gradient-to-b from-[#5F131E] via-[#4A0D16] to-[#34070E]",
    border: "border-[#E5C37B]/45",
    badgeBg: "bg-[#E5C37B] text-[#430B13]",
    dateChipBg: "bg-[#3A0911]/90 text-[#F7DFAA] border-[#E5C37B]/45",
    titleColor: "text-[#FFF7E8]",
    subtitleColor: "text-[#F2CB78]",
    bodyColor: "text-[#EEDCC2]",
    timelineLine: "bg-[#E5C37B]/35",
    timelineDot: "bg-[#F4D793] ring-[#8B1E2B]",
    timelineCard: "bg-[#2C060C]/60 border-[#E5C37B]/20",
    primaryBtn: "bg-gradient-to-r from-[#F4D793] to-[#D9A74A] text-[#3E0A11] hover:brightness-105",
    secondaryBtn: "border-[#E5C37B]/40 bg-[#3B0A11]/80 text-[#F7DFAA] hover:bg-[#4B0E17]",
    dividerTone: "ivory" as const,
  },
};

function CeremonyCard({ ceremony }: { ceremony: Ceremony }) {
  const styles = THEME_CONFIG[ceremony.theme];
  const [activeSwatch, setActiveSwatch] = useState(ceremony.swatches[0].name);
  const [calendarSaved, setCalendarSaved] = useState(false);

  const handleDownloadIcs = () => {
    downloadCeremonyIcs(ceremony);
    setCalendarSaved(true);
    window.setTimeout(() => setCalendarSaved(false), 2600);
  };

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${ceremony.mapQuery}`;

  return (
    <motion.article
      id={ceremony.id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65 }}
      className={`relative overflow-hidden rounded-[2rem] border ${styles.border} ${styles.cardBg} p-4 shadow-[0_18px_42px_rgba(45,27,24,0.14)]`}
    >
      {/* Ceremony Artwork Banner */}
      <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-3xl border border-white/25 shadow-md">
        <Image
          src={ceremony.image}
          alt={ceremony.imageAlt}
          fill
          sizes="(max-width: 480px) 92vw, 380px"
          className="object-cover transition-transform duration-700 hover:scale-[1.03]"
        />

        {/* Subtle bottom scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
        />

        {/* Floating Calendar Date Stamp */}
        <div
          className={`absolute left-3.5 top-3.5 flex flex-col items-center rounded-2xl border px-3 py-2 text-center shadow-lg backdrop-blur-md ${styles.dateChipBg}`}
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
            {ceremony.monthShort}
          </span>
          <span className="font-display text-2xl leading-none font-bold">
            {ceremony.dayNumber}
          </span>
          <span className="mt-0.5 text-[9px] font-medium opacity-85">
            {ceremony.weekday}
          </span>
        </div>

        {/* Hindi / Cultural Ribbon */}
        <div
          className={`absolute right-3.5 top-3.5 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold shadow-md ${styles.badgeBg}`}
        >
          <Sparkles className="h-3 w-3" />
          {ceremony.hindiTag}
        </div>

        {/* Time & Venue Pill over image bottom */}
        <div className="absolute inset-x-3.5 bottom-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 backdrop-blur-md">
            <Clock className="h-3.5 w-3.5 text-[#FCD34D]" />
            {ceremony.timeRange}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-[#FCD34D]" />
            {ceremony.venueName}
          </span>
        </div>
      </div>

      {/* Ceremony Title & Intro */}
      <div className="mt-5 px-1 text-center">
        <p className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${styles.subtitleColor}`}>
          {ceremony.fullDateLabel}
        </p>
        <h3 className={`mt-1 font-display text-3xl font-semibold ${styles.titleColor}`}>
          {ceremony.title}
        </h3>
        <p className={`mt-1.5 text-xs leading-relaxed ${styles.bodyColor}`}>
          {ceremony.tagline}
        </p>
        <div className="mt-2">
          <LotusDivider tone={styles.dividerTone} />
        </div>
      </div>

      {/* Staggered Schedule Timeline */}
      <div className="relative mt-3 space-y-2.5 pl-5">
        <span
          aria-hidden="true"
          className={`absolute bottom-3 left-[7px] top-3 w-0.5 ${styles.timelineLine}`}
        />
        {ceremony.schedule.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            className={`relative rounded-2xl border p-3 ${styles.timelineCard}`}
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[18px] top-4 h-3 w-3 rounded-full ring-4 ${styles.timelineDot}`}
            />
            <div className="flex items-baseline justify-between gap-2">
              <h4 className={`text-sm font-semibold ${styles.titleColor}`}>
                {item.title}
              </h4>
              <span className={`shrink-0 text-[11px] font-bold ${styles.subtitleColor}`}>
                {item.time}
              </span>
            </div>
            <p className={`mt-0.5 text-[11px] leading-snug ${styles.bodyColor} opacity-90`}>
              {item.subtitle}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Dress Code Swatches */}
      <div className={`mt-4 rounded-2xl border p-3.5 ${styles.timelineCard}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Shirt className={`h-4 w-4 ${styles.subtitleColor}`} />
            <span className={`text-xs font-semibold ${styles.titleColor}`}>
              {ceremony.dressCodeTitle}
            </span>
          </div>
          <span className={`text-[10px] font-medium ${styles.subtitleColor}`}>
            {activeSwatch}
          </span>
        </div>
        <p className={`mt-1 text-[11px] leading-relaxed ${styles.bodyColor} opacity-90`}>
          {ceremony.dressCodeNote}
        </p>
        <div className="mt-2.5 flex items-center gap-2.5">
          {ceremony.swatches.map((swatch) => {
            const isSelected = activeSwatch === swatch.name;
            return (
              <button
                key={swatch.name}
                type="button"
                onClick={() => setActiveSwatch(swatch.name)}
                aria-label={`Attire shade ${swatch.name}`}
                className={`h-7 w-7 rounded-full border-2 transition-transform ${
                  isSelected
                    ? "scale-110 border-white ring-2 ring-[#C69749]"
                    : "border-white/70 opacity-85 hover:opacity-100"
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Venue Address, Maps & Calendar Actions */}
      <div className={`mt-3 rounded-2xl border p-3.5 text-xs ${styles.timelineCard}`}>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2">
            <MapPin className={`mt-0.5 h-4 w-4 shrink-0 ${styles.subtitleColor}`} />
            <div>
              <p className={`font-semibold ${styles.titleColor}`}>{ceremony.venueName}</p>
              <p className={`mt-0.5 text-[11px] leading-relaxed ${styles.bodyColor} opacity-90`}>
                {ceremony.venueAddress}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className={`inline-flex items-center justify-center gap-1 rounded-xl px-2.5 py-2.5 text-[11px] font-semibold shadow-sm transition active:scale-95 ${styles.primaryBtn}`}
          >
            <CalendarPlus className="h-3.5 w-3.5 shrink-0" />
            <span>{calendarSaved ? "Saved!" : "Save Date"}</span>
          </button>

          <a
            href={getGoogleCalendarUrl(ceremony)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-1 rounded-xl border px-2.5 py-2.5 text-[11px] font-semibold transition active:scale-95 ${styles.secondaryBtn}`}
          >
            <span>Google Cal</span>
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-1 rounded-xl border px-2.5 py-2.5 text-[11px] font-semibold transition active:scale-95 ${styles.secondaryBtn}`}
          >
            <Navigation className="h-3 w-3 shrink-0" />
            <span>Map</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export type CeremonyFilter = "all" | "haldi" | "wedding";

export function CeremoniesSection({
  filter,
  onFilterChange,
}: {
  filter: CeremonyFilter;
  onFilterChange: (next: CeremonyFilter) => void;
}) {
  const visibleCeremonies =
    filter === "all"
      ? WEDDING_DATA.ceremonies
      : WEDDING_DATA.ceremonies.filter((c) => c.id === filter);

  return (
    <section id="ceremonies" className="px-5 py-6">
      <div className="text-center">
        <p className="font-script text-3xl text-[#8B1E2B]">Wedding Celebrations</p>
        <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#3B1814]">
          Two Days of Love &amp; Tradition
        </h2>

        {/* Segmented Filter */}
        <div className="mt-4 inline-flex rounded-full border border-[#C69749]/40 bg-[#FFFBF2] p-1 shadow-sm">
          {(
            [
              { id: "all", label: "Both Days" },
              { id: "haldi", label: "25 Jan · Haldi" },
              { id: "wedding", label: "27 Jan · Shadi" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                  active ? "text-[#FAF4EA]" : "text-[#5C4038]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="ceremony-filter-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#6F1722]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 space-y-6">
        {visibleCeremonies.map((ceremony) => (
          <CeremonyCard key={ceremony.id} ceremony={ceremony} />
        ))}
      </div>
    </section>
  );
}
