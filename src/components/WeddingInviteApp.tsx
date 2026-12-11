"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Lock, Volume2, VolumeX } from "lucide-react";
import { WEDDING_DATA, type CeremonyId } from "@/data/wedding";
import { weddingAudio } from "@/lib/audio";
import { ButterflyLayer } from "./ButterflyLayer";
import { CeremoniesSection } from "./CeremoniesSection";
import { CountdownSection } from "./CountdownSection";
import { CoupleSection } from "./CoupleSection";
import { HeroSection } from "./HeroSection";
import { HonoredGuestSection } from "./HonoredGuestSection";
import { InvitationCover } from "./InvitationCover";
import { LotusDivider } from "./Ornaments";
import { PetalCanvas } from "./PetalCanvas";
import { ScratchDateReveal } from "./ScratchDateReveal";

export function WeddingInviteApp() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [datesRevealed, setDatesRevealed] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [burstCount, setBurstCount] = useState(0);
  const [selectedCeremony, setSelectedCeremony] = useState<CeremonyId>("haldi");

  const triggerBurst = useCallback(() => {
    setBurstCount((c) => c + 1);
  }, []);

  const handleStartOpen = () => {
    void weddingAudio.play().then((started) => {
      setAudioEnabled(started);
    });
  };

  const handleOpenComplete = () => {
    setInviteOpen(true);
    triggerBurst();
  };

  const handleToggleAudio = () => {
    void weddingAudio.toggle().then((playing) => {
      setAudioEnabled(playing);
    });
  };

  const handleJumpToSection = useCallback((id: string) => {
    if (id === "haldi" || id === "wedding") {
      setSelectedCeremony(id);
      window.setTimeout(() => {
        document.getElementById("ceremonies")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 60);
      return;
    }
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  // Lock page scrolling ONLY while the closed cover gate is active;
  // once opened, allow scrolling freely down to the scratch card (and unlock below once scratched).
  useEffect(() => {
    if (inviteOpen) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyOverscroll = document.body.style.overscrollBehavior;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.overscrollBehavior = "none";
    window.scrollTo({ top: 0 });

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.style.overscrollBehavior = prevBodyOverscroll;
    };
  }, [inviteOpen]);

  useEffect(() => {
    weddingAudio.preload();
    return () => {
      weddingAudio.pause();
    };
  }, []);

  return (
    <div
      className={`relative w-full bg-[radial-gradient(circle_at_top,_#4A1219_0%,_#24070B_55%,_#150406_100%)] ${
        !inviteOpen ? "h-dvh overflow-hidden sm:py-4" : "min-h-dvh sm:py-4"
      }`}
    >
      {/* Centered Mobile-Only Optimized Viewport Canvas */}
      <div
        className={`paper-texture relative mx-auto w-full max-w-[430px] bg-[#FAF4EA] shadow-[0_0_80px_rgba(0,0,0,0.65)] sm:rounded-[2.4rem] sm:border sm:border-[#C69749]/40 ${
          !inviteOpen
            ? "h-full overflow-hidden sm:h-[calc(100dvh-2rem)]"
            : "min-h-dvh overflow-x-clip pb-8 sm:min-h-[calc(100dvh-2rem)]"
        }`}
      >
        <InvitationCover
          isOpen={inviteOpen}
          onStartOpen={handleStartOpen}
          onOpenComplete={handleOpenComplete}
        />

        <PetalCanvas enabled={inviteOpen} burstCount={burstCount} />
        <ButterflyLayer enabled={inviteOpen} />

        {inviteOpen && (
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={audioEnabled ? "Mute wedding music" : "Play wedding music"}
            className="fixed right-3 top-3 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-[#E5C37B]/60 bg-[#3A0911]/80 text-[#F4D793] shadow-md backdrop-blur-md transition active:scale-90 sm:right-[calc(50%-198px)] sm:top-7"
          >
            {audioEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>
        )}

        <motion.main
          initial={false}
          animate={{ scale: inviteOpen ? 1 : 0.965 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          {/* Scrollable down to the Scratch Card */}
          <HeroSection onJumpToScratch={() => handleJumpToSection("scratch-reveal")} />

          <ScratchDateReveal
            revealed={datesRevealed}
            onReveal={() => {
              setDatesRevealed(true);
              triggerBurst();
            }}
            onReset={() => setDatesRevealed(false)}
            onSelectCeremony={(id) => handleJumpToSection(id)}
          />

          {/* Visual lock seal at bottom of page until card is scratched */}
          {!datesRevealed && (
            <div className="flex flex-col items-center justify-center px-6 pb-8 text-center text-[#8B6A46]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C69749]/40 bg-[#FFFBF2]">
                <Lock className="h-3.5 w-3.5 text-[#C69749]" />
              </span>
            </div>
          )}

          {/* Unlocked smoothly once the Scratch Card is scratched */}
          <AnimatePresence>
            {datesRevealed && (
              <motion.div
                key="unlocked-invite"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
              >
                <div className="-mt-4 mb-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => handleJumpToSection("countdown")}
                    aria-label="Continue to invitation details"
                    className="rounded-full p-1 text-[#C69749]"
                  >
                    <ChevronDown className="h-5 w-5 animate-bounce" />
                  </button>
                </div>

                <CountdownSection />
                <CoupleSection />
                <CeremoniesSection
                  selectedCeremony={selectedCeremony}
                  onSelectCeremony={setSelectedCeremony}
                />
                <HonoredGuestSection />

                <footer className="mt-2 px-6 pb-8 pt-2 text-center">
                  <LotusDivider tone="gold" />
                  <p className="mt-4 font-script text-4xl text-[#8B1E2B]">
                    {WEDDING_DATA.bride} &amp; {WEDDING_DATA.groom}
                  </p>
                  <p className="mt-1 font-cursive text-base text-[#65473E]">
                    With Love &amp; Blessings
                  </p>
                  <p className="mt-1.5 text-[11px] text-[#8B6A46]">
                    {WEDDING_DATA.venueShort}
                  </p>
                </footer>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.main>
      </div>
    </div>
  );
}
