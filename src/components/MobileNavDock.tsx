"use client";

import { motion } from "framer-motion";
import {
  CalendarHeart,
  Flower2,
  Home,
  MailCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";

export type NavSectionId = "home" | "haldi" | "wedding" | "rsvp";

export function MobileNavDock({
  activeSection,
  onJumpToSection,
  audioEnabled,
  onToggleAudio,
  petalsEnabled,
  onTogglePetals,
}: {
  activeSection: NavSectionId;
  onJumpToSection: (id: NavSectionId) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  petalsEnabled: boolean;
  onTogglePetals: () => void;
}) {
  const navItems: {
    id: NavSectionId;
    label: string;
    icon: typeof Home;
  }[] = [
    { id: "home", label: "Home", icon: Home },
    { id: "haldi", label: "25 Haldi", icon: Flower2 },
    { id: "wedding", label: "27 Shadi", icon: CalendarHeart },
    { id: "rsvp", label: "RSVP", icon: MailCheck },
  ];

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 mx-auto max-w-[430px] px-3 pb-[env(safe-area-inset-bottom)]">
      <nav
        aria-label="Wedding sections navigation"
        className="pointer-events-auto flex items-center justify-between gap-1 rounded-full border border-[#E5C37B]/45 bg-[#3A0911]/90 p-1.5 text-[#FAF4EA] shadow-[0_14px_32px_rgba(28,11,14,0.45)] backdrop-blur-md"
      >
        <div className="flex flex-1 items-center justify-around gap-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToSection(item.id)}
                className={`relative flex flex-col items-center justify-center rounded-full px-3 py-1.5 text-[10px] font-semibold transition-colors ${
                  active ? "text-[#3A0911]" : "text-[#F3DFB8]/85 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-dock-active"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F4D793] to-[#E5B85B]"
                  />
                )}
                <Icon className="relative z-10 h-3.5 w-3.5" />
                <span className="relative z-10 mt-0.5 whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <span className="h-6 w-px bg-[#E5C37B]/25" aria-hidden="true" />

        <div className="flex items-center gap-1 pr-0.5">
          <button
            type="button"
            onClick={onTogglePetals}
            aria-label={petalsEnabled ? "Pause falling petals" : "Enable falling petals"}
            title={petalsEnabled ? "Pause petals" : "Show petals"}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
              petalsEnabled
                ? "border-[#E5C37B]/50 bg-[#5C121D] text-[#F4D793]"
                : "border-white/15 bg-white/5 text-white/55"
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleAudio}
            aria-label={audioEnabled ? "Mute gentle music" : "Play gentle wedding music"}
            title={audioEnabled ? "Mute sound" : "Play gentle melody"}
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
              audioEnabled
                ? "border-[#E5C37B]/50 bg-[#5C121D] text-[#F4D793]"
                : "border-white/15 bg-white/5 text-white/65"
            }`}
          >
            {audioEnabled ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>
    </div>
  );
}
