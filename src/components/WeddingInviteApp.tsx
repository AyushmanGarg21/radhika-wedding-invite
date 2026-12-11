"use client";

import { useCallback, useEffect, useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { weddingAudio } from "@/lib/audio";
import { CeremoniesSection, type CeremonyFilter } from "./CeremoniesSection";
import { CountdownSection } from "./CountdownSection";
import { CoupleSection } from "./CoupleSection";
import { HeroSection } from "./HeroSection";
import { InvitationCover } from "./InvitationCover";
import { MobileNavDock, type NavSectionId } from "./MobileNavDock";
import { LotusDivider } from "./Ornaments";
import { PetalCanvas } from "./PetalCanvas";
import { RsvpAndBlessingsSection } from "./RsvpAndBlessingsSection";

export function WeddingInviteApp() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [burstCount, setBurstCount] = useState(0);
  const [activeSection, setActiveSection] = useState<NavSectionId>("home");
  const [ceremonyFilter, setCeremonyFilter] = useState<CeremonyFilter>("all");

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

  const handleJumpToSection = useCallback(
    (id: string) => {
      if ((id === "haldi" || id === "wedding") && ceremonyFilter !== "all" && ceremonyFilter !== id) {
        setCeremonyFilter("all");
        window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
        setActiveSection(id);
        return;
      }
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        if (id === "home" || id === "haldi" || id === "wedding" || id === "rsvp") {
          setActiveSection(id);
        }
      }
    },
    [ceremonyFilter]
  );

  useEffect(() => {
    const sectionIds: NavSectionId[] = ["home", "haldi", "wedding", "rsvp"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const target = document.getElementById(id);
      if (!target) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.01 }
      );
      observer.observe(target);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [ceremonyFilter]);

  useEffect(() => {
    weddingAudio.preload();
    return () => {
      weddingAudio.pause();
    };
  }, []);

  return (
    <div className="relative min-h-dvh w-full bg-[radial-gradient(circle_at_top,_#4A1219_0%,_#24070B_55%,_#150406_100%)] sm:py-4">
      {/* Centered Mobile-Only Optimized Viewport Canvas */}
      <div className="paper-texture relative mx-auto min-h-dvh w-full max-w-[430px] overflow-x-clip bg-[#FAF4EA] pb-24 shadow-[0_0_80px_rgba(0,0,0,0.65)] sm:min-h-[calc(100dvh-2rem)] sm:rounded-[2.4rem] sm:border sm:border-[#C69749]/40">
        <InvitationCover isOpen={inviteOpen} onOpen={handleOpenInvite} />

        <PetalCanvas enabled={petalsEnabled && inviteOpen} burstCount={burstCount} />

        <main>
          <HeroSection onJumpToSection={handleJumpToSection} />
          <CountdownSection />
          <CoupleSection />
          <CeremoniesSection
            filter={ceremonyFilter}
            onFilterChange={setCeremonyFilter}
          />
          <RsvpAndBlessingsSection
            onCelebrate={() => {
              triggerBurst();
            }}
          />
        </main>

        {/* Closing Blessings Footer */}
        <footer className="mt-2 px-6 pb-8 pt-2 text-center">
          <LotusDivider tone="gold" />
          <p className="mt-4 font-script text-4xl text-[#8B1E2B]">
            {WEDDING_DATA.bride} &amp; {WEDDING_DATA.groom}
          </p>
          <p className="mt-1 text-xs font-medium tracking-wider text-[#65473E]">
            25th Jan Haldi &amp; Mehendi · 27th Jan Shadi · 2027
          </p>
          <p className="mt-2 text-[11px] text-[#8B6A46]">
            {WEDDING_DATA.venueShort}
          </p>
        </footer>

        {inviteOpen && (
          <MobileNavDock
            activeSection={activeSection}
            onJumpToSection={handleJumpToSection}
            audioEnabled={audioEnabled}
            onToggleAudio={handleToggleAudio}
            petalsEnabled={petalsEnabled}
            onTogglePetals={() => setPetalsEnabled((v) => !v)}
          />
        )}
      </div>
    </div>
  );
}
