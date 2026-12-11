"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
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
      className="relative flex min-h-[82dvh] flex-col justify-between overflow-hidden bg-[#FAF4EA] pb-6"
    >
      {/* Bespoke Palace Courtyard Arch Illustration */}
      <div className="relative h-[54dvh] min-h-[360px] w-full overflow-hidden">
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

      {/* Editorial Couple Title (Date-Free Opening Page) */}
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
          className="relative mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#C69749]/40 bg-[#FFFBF2]/90 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#7A5420] shadow-sm backdrop-blur-sm"
        >
          <Sparkles className="h-3 w-3 text-[#E59A14]" />
          Shubh Vivah
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="relative mt-4 px-2"
        >
          <h1 className="font-script text-[3.7rem] leading-[1.08] font-normal text-[#4D1219]">
            {WEDDING_DATA.bride}
          </h1>
          <span className="my-0.5 block font-cursive text-3xl font-semibold text-gold-foil">
            &amp;
          </span>
          <h1 className="font-script text-[3.7rem] leading-[1.08] font-normal text-[#4D1219]">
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
          className="mt-2 max-w-[300px] font-cursive text-[18px] leading-relaxed text-[#5C4038]"
        >
          {WEDDING_DATA.blessingsLine}
        </motion.p>

        <motion.button
          type="button"
          onClick={() => onJumpToSection("scratch-reveal")}
          aria-label="Go to date reveal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mt-5 inline-flex items-center justify-center rounded-full p-1 text-[#C69749]"
        >
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}
