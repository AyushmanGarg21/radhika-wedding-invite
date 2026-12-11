"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { KalashSeal, MandalaCrest } from "./Ornaments";

export function InvitationCover({
  isOpen,
  onOpen,
}: {
  isOpen: boolean;
  onOpen: () => void;
}) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="invitation-cover"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="fixed inset-0 z-50 mx-auto flex max-w-[430px] items-center justify-center overflow-hidden shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Left velvet door */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "-102%" }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 border-r border-[#D6A656]/35 bg-gradient-to-br from-[#5A111B] via-[#6F1722] to-[#470D14]"
          >
            <div className="pointer-events-none absolute inset-3 rounded-l-2xl border border-[#E5C37B]/25" />
          </motion.div>

          {/* Right velvet door */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: "102%" }}
            transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 border-l border-[#D6A656]/35 bg-gradient-to-bl from-[#5A111B] via-[#6F1722] to-[#470D14]"
          >
            <div className="pointer-events-none absolute inset-3 rounded-r-2xl border border-[#E5C37B]/25" />
          </motion.div>

          {/* Ambient rotating mandala glow */}
          <motion.div
            exit={{ scale: 1.25, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <MandalaCrest className="h-[340px] w-[340px]" color="#E5C37B" opacity={0.18} />
          </motion.div>

          {/* Center Royal Crest Card */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative z-10 mx-6 flex w-full flex-col items-center rounded-3xl border border-[#E5C37B]/40 bg-[#4A0E17]/75 px-6 py-9 text-center text-[#FAF4EA] shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-md"
          >
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#F1D28E]">
              {WEDDING_DATA.invocation}
            </p>

            <div className="mt-3 flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-[#E5C37B]/90">
              <span className="h-px w-6 bg-[#E5C37B]/50" />
              <span>Shubh Vivah</span>
              <span className="h-px w-6 bg-[#E5C37B]/50" />
            </div>

            <h1 className="mt-5 font-display text-5xl font-semibold tracking-wide text-[#FFF7E8]">
              {WEDDING_DATA.bride}
              <span className="mx-2 block font-script text-3xl font-normal text-[#F2CB78]">
                &amp;
              </span>
              {WEDDING_DATA.groom}
            </h1>

            <div className="mt-5 flex items-center gap-2.5 rounded-full border border-[#E5C37B]/35 bg-[#36080F]/65 px-4 py-1.5 text-xs tracking-wider text-[#F7DFAA]">
              <span>25 Jan · Haldi</span>
              <span className="text-[#E5C37B]">•</span>
              <span>27 Jan · Shadi</span>
            </div>

            {/* Royal Wax Seal Open Button */}
            <motion.button
              type="button"
              onClick={onOpen}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              className="group relative mt-8 flex flex-col items-center focus:outline-none"
            >
              <span className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#F4D793]/70 bg-gradient-to-br from-[#C69749] via-[#A9752B] to-[#7D5114] shadow-[0_0_32px_rgba(229,195,123,0.42)]">
                <span className="absolute inset-1 animate-ping rounded-full bg-[#F4D793]/25" />
                <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#FFF2CE]/60 bg-[#6F1722]">
                  <KalashSeal className="h-11 w-11 transition-transform duration-300 group-hover:scale-110" />
                </span>
              </span>

              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F4D793] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#4A0E17] shadow-lg transition-colors group-hover:bg-[#FFE6AC]">
                <Sparkles className="h-3.5 w-3.5" />
                Open Invitation
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
