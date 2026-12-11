"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { LotusDivider, MandalaCrest } from "./Ornaments";

export function CoupleSection() {
  return (
    <section id="couple" className="relative px-5 py-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-[2rem] border border-[#C69749]/35 bg-[#FFFDF8] p-5 shadow-[0_10px_30px_rgba(92,64,56,0.08)]"
      >
        <div className="pointer-events-none absolute -left-16 -top-16 opacity-20">
          <MandalaCrest className="h-44 w-44" color="#C69749" opacity={0.4} />
        </div>

        <div className="relative text-center">
          <p className="font-script text-[2.2rem] leading-tight text-[#8B1E2B]">
            Our Forever Begins
          </p>
          <h2 className="mt-0.5 font-cursive text-2xl font-bold text-[#3B1814]">
            The Bride &amp; The Groom
          </h2>
          <div className="mt-2">
            <LotusDivider tone="gold" />
          </div>
        </div>

        {/* Ornate Jharokha Arch Framed Portrait */}
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="relative mx-auto mt-4 w-full max-w-[310px]"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[150px] rounded-b-3xl border-2 border-[#C69749]/65 p-1.5 bg-gradient-to-b from-[#F4DFB6] via-[#FFF9EE] to-[#E9C987] shadow-lg">
            <div className="relative h-full w-full overflow-hidden rounded-t-[142px] rounded-b-[20px]">
              <Image
                src="/images/couple-courtyard.jpg"
                alt="Illustration of Radhika and Sandeep walking hand-in-hand through a heritage palace courtyard surrounded by drifting petals"
                fill
                sizes="(max-width: 480px) 85vw, 310px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Floating Monogram Crest */}
          <div className="mx-auto -mt-5 relative z-10 flex h-11 w-28 items-center justify-center gap-1.5 rounded-full border border-[#C69749] bg-[#6F1722] px-3 text-xs font-semibold tracking-wider text-[#F7DFAA] shadow-md">
            <span>R</span>
            <Heart className="h-3.5 w-3.5 fill-[#F2CB78] text-[#F2CB78]" />
            <span>S</span>
          </div>
        </motion.div>

        <p className="mt-5 text-center font-cursive text-[21px] leading-relaxed text-[#4E2F29]">
          &ldquo;{WEDDING_DATA.coupleStoryCaption}&rdquo;
        </p>

        <p className="mt-3 text-center text-xs leading-relaxed text-[#65473E]">
          {WEDDING_DATA.invitationNote}
        </p>
      </motion.div>
    </section>
  );
}
