"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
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

  const handleOpenInvite = () => {
    setInviteOpen(true);
    triggerBurst();
    void weddingAudio.play().then((started) => {
      setAudioEnabled(started);
    });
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

  useEffect(() => {
    weddingAudio.preload();
    return () => {
      weddingAudio.pause();
    };
  }, []);

  return (
    <div className="relative min-h-dvh w-full bg-[radial-gradient(circle_at_top,_#4A1219_0%,_#24070B_55%,_#150406_100%)] sm:py-4">
      {/* Centered Mobile-Only Optimized Viewport Canvas */}
      <div className="paper-texture relative mx-auto min-h-dvh w-full max-w-[430px] overflow-x-clip bg-[#FAF4EA] pb-8 shadow-[0_0_80px_rgba(0,0,0,0.65)] sm:min-h-[calc(100dvh-2rem)] sm:rounded-[2.4rem] sm:border sm:border-[#C69749]/40">
        <InvitationCover isOpen={inviteOpen} onOpen={handleOpenInvite} />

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

        <main>
          <HeroSection onJumpToSection={handleJumpToSection} />

          <ScratchDateReveal
            revealed={datesRevealed}
            onReveal={() => {
              setDatesRevealed(true);
              triggerBurst();
            }}
            onReset={() => setDatesRevealed(false)}
            onSelectCeremony={(id) => handleJumpToSection(id)}
          />

          <AnimatePresence>
            {datesRevealed && <CountdownSection />}
          </AnimatePresence>

          <CoupleSection />
          <CeremoniesSection
            selectedCeremony={selectedCeremony}
            onSelectCeremony={setSelectedCeremony}
          />
          <HonoredGuestSection />
        </main>

        {/* Closing Blessings Footer */}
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
      </div>
    </div>
  );
}
