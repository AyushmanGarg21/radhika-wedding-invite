"use client";

import { useRef, useState } from "react";
import { WEDDING_DATA } from "@/data/wedding";
import { SilkRibbonBow } from "./ribbon/SilkRibbonBow";
import { useRibbonTimeline } from "./ribbon/useRibbonTimeline";

function CornerFloral({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 6 C22 14, 34 26, 46 42 M14 4 C28 10, 48 16, 68 18"
        stroke="#4B6A47"
        strokeWidth="1.2"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      <path d="M26 16 C31 10, 38 11, 37 17 C33 20, 28 19, 26 16 Z" fill="#5D7D58" fillOpacity="0.6" />
      <path d="M46 14 C52 9, 59 11, 57 17 C52 19, 48 18, 46 14 Z" fill="#5D7D58" fillOpacity="0.55" />
      <path d="M18 30 C12 34, 13 42, 19 41 C22 37, 21 32, 18 30 Z" fill="#5D7D58" fillOpacity="0.6" />
      <circle cx="15" cy="14" r="6.5" fill="#9E3B4B" fillOpacity="0.72" />
      <circle cx="15" cy="14" r="3.2" fill="#D57B8A" fillOpacity="0.85" />
      <circle cx="34" cy="24" r="4.5" fill="#B54D5E" fillOpacity="0.65" />
      <circle cx="58" cy="15" r="3.8" fill="#B54D5E" fillOpacity="0.6" />
      <circle cx="24" cy="40" r="3.5" fill="#C46B7A" fillOpacity="0.55" />
    </svg>
  );
}

export function InvitationCover({
  isOpen,
  onStartOpen,
  onOpenComplete,
}: {
  isOpen: boolean;
  onStartOpen: () => void;
  onOpenComplete: () => void;
}) {
  const [isTriggered, setIsTriggered] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { triggerUntie } = useRibbonTimeline({
    containerRef,
    onStartOpen,
    onOpenComplete,
  });

  if (isOpen) return null;

  const handleClick = () => {
    if (isTriggered) return;
    setIsTriggered(true);
    triggerUntie();
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 mx-auto flex max-w-[430px] items-center justify-center overflow-hidden shadow-2xl"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
    >
      {/* Left Frosted Translucent Vellum Flap */}
      <div
        data-cover="left-door"
        className="absolute inset-y-0 left-0 w-1/2 border-r border-white/85 bg-gradient-to-br from-[#FBF7F1]/76 via-[#F5ECE0]/66 to-[#EDE0CF]/76 shadow-[inset_-10px_0_24px_rgba(120,88,62,0.12)] backdrop-blur-lg"
      >
        <CornerFloral className="pointer-events-none absolute left-1 top-1 h-24 w-24" />
        <CornerFloral className="pointer-events-none absolute bottom-1 left-1 h-24 w-24 -scale-y-100" />

        {/* Satin tension pleats pinched at the ribbon knot */}
        <svg
          data-cover="seam-crease"
          viewBox="0 0 180 600"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 h-full w-24 opacity-75"
        >
          <path
            d="M180 306 L92 22 M180 306 L125 65 M180 306 L106 575 M180 306 L145 525"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeOpacity="0.68"
          />
          <path
            d="M180 306 L68 112 M180 306 L82 496"
            stroke="#D5C1AB"
            strokeWidth="1"
            strokeOpacity="0.38"
          />
        </svg>

        <div className="pointer-events-none absolute right-6 top-[26%] flex h-20 -translate-y-1/2 items-center">
          <span className="font-display text-6xl font-light tracking-wide text-[#7E675C]/85">
            R
          </span>
        </div>
      </div>

      {/* Right Frosted Translucent Vellum Flap */}
      <div
        data-cover="right-door"
        className="absolute inset-y-0 right-0 w-1/2 border-l border-white/85 bg-gradient-to-bl from-[#FBF7F1]/76 via-[#F5ECE0]/66 to-[#EDE0CF]/76 shadow-[inset_10px_0_24px_rgba(120,88,62,0.12)] backdrop-blur-lg"
      >
        <CornerFloral className="pointer-events-none absolute right-1 top-1 h-24 w-24 -scale-x-100" />
        <CornerFloral className="pointer-events-none absolute bottom-1 right-1 h-24 w-24 -scale-100" />

        <svg
          data-cover="seam-crease"
          viewBox="0 0 180 600"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 h-full w-24 opacity-75"
        >
          <path
            d="M0 306 L88 22 M0 306 L55 65 M0 306 L74 575 M0 306 L35 525"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeOpacity="0.68"
          />
          <path
            d="M0 306 L112 112 M0 306 L98 496"
            stroke="#D5C1AB"
            strokeWidth="1"
            strokeOpacity="0.38"
          />
        </svg>

        <div className="pointer-events-none absolute left-6 top-[26%] flex h-20 -translate-y-1/2 items-center">
          <span className="font-script text-6xl font-normal text-[#8B1E2B]/80">
            S
          </span>
        </div>
      </div>

      {/* Center Seam Invitation Header */}
      <div
        data-cover="header"
        className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex flex-col items-center text-center"
      >
        <p className="text-[10px] font-medium tracking-[0.22em] text-[#7D4B3D]/85">
          {WEDDING_DATA.invocation}
        </p>
        <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#6E564B]/85">
          Wedding Invitation
        </p>
      </div>

      <div
        data-cover="header"
        className="pointer-events-none absolute inset-x-0 top-[26%] z-10 flex h-20 -translate-y-1/2 items-center justify-center"
      >
        <span className="font-display text-2xl italic text-[#7E6254]/90">
          &amp;
        </span>
      </div>

      <p
        data-cover="header"
        className="pointer-events-none absolute inset-x-0 top-[33%] z-10 text-center font-cursive text-xl text-[#6F1722]/85"
      >
        {WEDDING_DATA.bride} &amp; {WEDDING_DATA.groom}
      </p>

      {/* Glossy Burgundy Satin Ribbon & Bow Tied Around the Invitation */}
      <div className="absolute inset-x-0 top-[48%] z-20">
        <SilkRibbonBow isTriggered={isTriggered} onTrigger={handleClick} />
      </div>
    </div>
  );
}
