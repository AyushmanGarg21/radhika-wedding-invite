"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Volume2, VolumeX } from "lucide-react";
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

  // Lock page scrolling during the opening cover and until the scratch card is revealed
  useEffect(() => {
    if (datesRevealed) return;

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
  }, [datesRevealed]);

  useEffect(() => {
    weddingAudio.preload();
    return () => {
      weddingAudio.pause();
    };
  }, []);

  const scrollLocked = !datesRevealed;

  return (
    <div
      className={`relative w-full bg-[radial-gradient(circle_at_top,_#4A1219_0%,_#24070B_55%,_#150406_100%)] ${
        scrollLocked
          ? "h-dvh overflow-hidden overscroll-none touch-none sm:py-4"
          : "min-h-dvh sm:py-4"
      }`}
    >
      {/* Centered Mobile-Only Optimized Viewport Canvas */}
      <div
        className={`paper-texture relative mx-auto w-full max-w-[430px] bg-[#FAF4EA] shadow-[0_0_80px_rgba(0,0,0,0.65)] sm:rounded-[2.4rem] sm:border sm:border-[#C69749]/40 ${
          scrollLocked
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
          {/* First Screen Locked Group: Hero + Gold Foil Scratch Card */}
          <div
            className={
              scrollLocked
                ? "flex h-dvh flex-col justify-evenly pb-2 sm:h-[calc(100dvh-2rem)]"
                : ""
            }
          >
            <HeroSection />

            <ScratchDateReveal
              revealed={datesRevealed}
              onReveal={() => {
                setDatesRevealed(true);
                triggerBurst();
              }}
              onReset={() => setDatesRevealed(false)}
              onSelectCeremony={(id) => handleJumpToSection(id)}
            />

            {datesRevealed && (
              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={() => handleJumpToSection("countdown")}
                  aria-label="Continue to invitation details"
                  className="rounded-full p-1 text-[#C69749]"
                >
                  <ChevronDown className="h-5 w-5 animate-bounce" />
                </button>
              </div>
            )}
          </div>

          <AnimatePresence>
            {datesRevealed && <CountdownSection />}
          </AnimatePresence>

          {/* Locked until scratch card is revealed */}
          <div inert={scrollLocked} aria-hidden={scrollLocked}>
            <CoupleSection />
            <CeremoniesSection
              selectedCeremony={selectedCeremony}
              onSelectCeremony={setSelectedCeremony}
            />
            <HonoredGuestSection />
          </div>
        </motion.main>

        {/* Closing Blessings Footer */}
        <footer
          inert={scrollLocked}
          aria-hidden={scrollLocked}
          className="mt-2 px-6 pb-8 pt-2 text-center"
        >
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
      </div>
    </div>
  );
}
