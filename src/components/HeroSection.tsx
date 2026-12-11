"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarHeart, ChevronDown, Sparkles } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { LotusDivider, MandalaCrest, MarigoldToran } from "./Ornaments";

export function HeroSection({
  onJumpToSection,
}: {
  onJumpToSection: (id: string) => void;
}) {
  return (
    <section
      id="home"
      className="relative flex min-h-[90dvh] flex-col justify-between overflow-hidden bg-[#FAF4EA] pb-8"
    >
      {/* Bespoke Palace Courtyard Arch Illustration */}
      <div className="relative h-[56dvh] min-h-[380px] w-full overflow-hidden">
        <motion.div
          initial={{ scale: 1.07, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="relative h-full w-full"
        >
          <Image
            src="/images/hero-arch.jpg"
            alt="Rajasthani heritage palace courtyard arch adorned with marigold and jasmine garlands"
            fill
            preload
            sizes="(max-width: 480px) 100vw, 430px"
            className="object-cover object-top"
          />
        </motion.div>

        {/* Seamless ivory paper blend at lower edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#FAF4EA] via-[#FAF4EA]/85 to-transparent"
        />

        {/* Animated swaying marigold & mango-leaf toran */}
        <div className="absolute inset-x-0 top-0 z-10">
          <MarigoldToran />
        </div>
      </div>

      {/* Editorial Couple Title & Dates */}
      <div className="relative z-10 -mt-20 flex flex-col items-center px-6 text-center">
        <div className="pointer-events-none absolute -top-12 opacity-20">
          <MandalaCrest className="h-44 w-44" color="#C69749" opacity={0.45} />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative text-[11px] font-semibold tracking-[0.22em] text-[#8B1E2B]"
        >
          {WEDDING_DATA.invocation}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="relative mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#C69749]/40 bg-[#FFFBF2]/90 px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5420] shadow-sm backdrop-blur-sm"
        >
          <Sparkles className="h-3 w-3 text-[#E59A14]" />
          January 25 &amp; 27, 2027
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="relative mt-4"
        >
          <h1 className="font-display text-[3.1rem] leading-[0.98] font-semibold tracking-tight text-[#4D1219]">
            {WEDDING_DATA.bride}
          </h1>
          <span className="my-1 block font-script text-4xl text-gold-foil">
            &amp;
          </span>
          <h1 className="font-display text-[3.1rem] leading-[0.98] font-semibold tracking-tight text-[#4D1219]">
            {WEDDING_DATA.groom}
          </h1>
        </motion.div>

        <div className="mt-4">
          <LotusDivider tone="gold" />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-2 max-w-[300px] text-xs leading-relaxed text-[#5C4038]"
        >
          {WEDDING_DATA.blessingsLine}
        </motion.p>

        {/* Two-Day Celebration Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.6 }}
          className="mt-5 grid w-full grid-cols-2 gap-3"
        >
          <button
            type="button"
            onClick={() => onJumpToSection("haldi")}
            className="group flex flex-col items-center rounded-2xl border border-[#E59A14]/45 bg-gradient-to-br from-[#FFF9E6] to-[#FDEBB8] px-3 py-3 text-center shadow-sm transition-transform active:scale-95"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#B45309]">
              25 Jan · Mon
            </span>
            <span className="mt-0.5 font-display text-lg font-semibold text-[#5C2D05]">
              Haldi &amp; Mehendi
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-[#92400E]">
              <CalendarHeart className="h-3 w-3" /> 2 PM · 7 PM
            </span>
          </button>

          <button
            type="button"
            onClick={() => onJumpToSection("wedding")}
            className="group flex flex-col items-center rounded-2xl border border-[#8B1E2B]/35 bg-gradient-to-br from-[#6F1722] to-[#4A0E17] px-3 py-3 text-center text-[#FAF4EA] shadow-sm transition-transform active:scale-95"
          >
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F2CB78]">
              27 Jan · Wed
            </span>
            <span className="mt-0.5 font-display text-lg font-semibold text-[#FFF7E8]">
              Shadi
            </span>
            <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-medium text-[#F5DDB0]">
              <CalendarHeart className="h-3 w-3" /> 8:00 PM onwards
            </span>
          </button>
        </motion.div>

        <motion.button
          type="button"
          onClick={() => onJumpToSection("countdown")}
          aria-label="Go to countdown"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-5 inline-flex items-center justify-center rounded-full p-1 text-[#C69749]"
        >
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}
