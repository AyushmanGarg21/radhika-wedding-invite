"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { WEDDING_DATA, type Ceremony } from "@/data/wedding";
import { getGoogleCalendarUrl } from "@/lib/calendar";
import { LotusDivider } from "./Ornaments";

const THEME_CONFIG = {
  haldi: {
    cardBg: "bg-gradient-to-b from-[#FFFBF0] via-[#FFF4D6] to-[#FDECB8]",
    border: "border-[#E59A14]/45",
    dateChipBg: "bg-[#FFFBEB]/95 text-[#78350F] border-[#E59A14]/45 hover:bg-white",
    titleColor: "text-[#5C2D05]",
    subtitleColor: "text-[#8A4A0B]",
    bodyColor: "text-[#5E3A17]",
    timelineLine: "bg-[#E59A14]/40",
    timelineDot: "bg-[#D97706] ring-[#FDE68A]",
    timelineCard: "bg-white/75 border-[#E59A14]/25",
    dividerTone: "haldi" as const,
  },
  wedding: {
    cardBg: "bg-gradient-to-b from-[#5F131E] via-[#4A0D16] to-[#34070E]",
    border: "border-[#E5C37B]/45",
    dateChipBg: "bg-[#3A0911]/90 text-[#F7DFAA] border-[#E5C37B]/45 hover:bg-[#4B0E17]",
    titleColor: "text-[#FFF7E8]",
    subtitleColor: "text-[#F2CB78]",
    bodyColor: "text-[#EEDCC2]",
    timelineLine: "bg-[#E5C37B]/40",
    timelineDot: "bg-[#F4D793] ring-[#8B1E2B]",
    timelineCard: "bg-[#2C060C]/60 border-[#E5C37B]/20",
    dividerTone: "ivory" as const,
  },
};

function CeremonyCard({ ceremony }: { ceremony: Ceremony }) {
  const styles = THEME_CONFIG[ceremony.theme];

  return (
    <motion.article
      id={ceremony.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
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

        {/* Date Box — directly links to Google Calendar */}
        <a
          href={getGoogleCalendarUrl(ceremony)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Save ${ceremony.title} to Google Calendar`}
          title="Add to Google Calendar"
          className={`absolute left-3.5 top-3.5 flex flex-col items-center rounded-2xl border px-3 py-2 text-center shadow-lg backdrop-blur-md transition hover:scale-105 active:scale-95 ${styles.dateChipBg}`}
        >
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.2em]">
            {ceremony.monthShort}
            <CalendarPlus className="h-2.5 w-2.5 opacity-80" />
          </span>
          <span className="font-display text-2xl leading-none font-bold">
            {ceremony.dayNumber}
          </span>
          <span className="mt-0.5 text-[9px] font-medium opacity-85">
            {ceremony.weekday}
          </span>
        </a>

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
      <div className="mt-5 px-2 text-center">
        <h3 className={`font-script text-[2.5rem] leading-[1.15] font-normal ${styles.titleColor}`}>
          {ceremony.title}
        </h3>
        <p className={`mt-1.5 font-cursive text-[17px] leading-snug ${styles.bodyColor}`}>
          {ceremony.tagline}
        </p>
        <div className="mt-2">
          <LotusDivider tone={styles.dividerTone} />
        </div>
      </div>

      {/* Staggered Schedule Timeline — clean dot-to-dot connecting spine */}
      <div className="relative mt-3 space-y-2.5 pl-5">
        {ceremony.schedule.map((item, idx) => {
          const isLast = idx === ceremony.schedule.length - 1;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className={`relative rounded-2xl border p-3 ${styles.timelineCard}`}
            >
              {!isLast && (
                <span
                  aria-hidden="true"
                  className={`absolute -left-[13px] top-[22px] z-0 h-[calc(100%+10px)] w-0.5 ${styles.timelineLine}`}
                />
              )}
              <span
                aria-hidden="true"
                className={`absolute -left-[18px] top-4 z-10 h-3 w-3 rounded-full ring-4 ${styles.timelineDot}`}
              />
              <div className="flex items-baseline justify-between gap-2">
                <h4 className={`font-cursive text-lg font-bold ${styles.titleColor}`}>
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
          );
        })}
      </div>
    </motion.article>
  );
}

export function CeremoniesSection() {
  return (
    <section id="ceremonies" className="px-5 py-6">
      <div className="text-center">
        <p className="font-script text-[2.3rem] leading-tight text-[#8B1E2B]">
          Wedding Celebrations
        </p>
        <h2 className="mt-0.5 font-cursive text-2xl font-bold text-[#3B1814]">
          Two Days of Love &amp; Tradition
        </h2>
      </div>

      {/* Stacked vertically: Haldi & Mehendi first, then The Wedding */}
      <div className="mt-5 space-y-6">
        {WEDDING_DATA.ceremonies.map((ceremony) => (
          <CeremonyCard key={ceremony.id} ceremony={ceremony} />
        ))}
      </div>
    </section>
  );
}
