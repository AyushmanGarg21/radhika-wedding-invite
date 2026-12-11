"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { LotusDivider, MandalaCrest, MarigoldToran } from "./Ornaments";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-between overflow-hidden bg-[#FAF4EA] pb-2"
    >
      {/* Bespoke Palace Courtyard Arch Illustration */}
      <div className="relative h-[34dvh] min-h-[205px] max-h-[290px] w-full overflow-hidden">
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
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF4EA] via-[#FAF4EA]/85 to-transparent"
        />

        {/* Animated swaying marigold & mango-leaf toran */}
        <div className="absolute inset-x-0 top-0 z-10">
          <MarigoldToran />
        </div>
      </div>

      {/* Editorial Couple Title (Date-Free Opening Page) */}
      <div className="relative z-10 -mt-12 flex flex-col items-center px-6 text-center">
        <div className="pointer-events-none absolute -top-10 opacity-20">
          <MandalaCrest className="h-36 w-36" color="#C69749" opacity={0.45} />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative text-[10px] font-semibold tracking-[0.22em] text-[#8B1E2B]"
        >
          {WEDDING_DATA.invocation}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="relative mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#C69749]/40 bg-[#FFFBF2]/90 px-3.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#7A5420] shadow-sm backdrop-blur-sm"
        >
          <Sparkles className="h-2.5 w-2.5 text-[#E59A14]" />
          Shubh Vivah
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="relative mt-2.5 px-2"
        >
          <h1 className="font-script text-[2.85rem] leading-[1.06] font-normal text-[#4D1219] sm:text-[3.1rem]">
            {WEDDING_DATA.bride}
          </h1>
          <span className="block font-cursive text-2xl font-semibold text-gold-foil">
            &amp;
          </span>
          <h1 className="font-script text-[2.85rem] leading-[1.06] font-normal text-[#4D1219] sm:text-[3.1rem]">
            {WEDDING_DATA.groom}
          </h1>
        </motion.div>

        <div className="mt-1.5">
          <LotusDivider tone="gold" />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-1 max-w-[300px] font-cursive text-[16px] leading-snug text-[#5C4038]"
        >
          {WEDDING_DATA.blessingsLine}
        </motion.p>
      </div>
    </section>
  );
}
