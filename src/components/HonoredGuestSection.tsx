"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MapPin, Navigation, Share2 } from "lucide-react";
import { WEDDING_DATA } from "@/data/wedding";
import { LotusDivider, MandalaCrest } from "./Ornaments";

export function HonoredGuestSection() {
  const [shareStatus, setShareStatus] = useState<string | null>(null);

  const handleShareInvite = async () => {
    const shareData = {
      title: WEDDING_DATA.title,
      text: "You're invited to Radhika & Sandeep's wedding celebrations — Haldi & Mehendi on 25th Jan at JP Symphony, Ambernath East & Wedding on 27th Jan 2027 at Crystal Lawn, Mumbai!",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus("Invite link copied");
        window.setTimeout(() => setShareStatus(null), 2400);
      }
    } catch {
      // Ignore user-cancelled share dialog
    }
  };

  return (
    <section id="honored-guest" className="px-5 py-6">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] border border-[#C69749]/45 bg-gradient-to-b from-[#FFFDF8] via-[#FAF2E3] to-[#F5E7CE] p-6 text-center shadow-[0_14px_36px_rgba(92,64,56,0.1)]"
      >
        <div className="pointer-events-none absolute -right-14 -top-14 opacity-15">
          <MandalaCrest className="h-40 w-40" color="#C69749" opacity={0.45} />
        </div>

        <p className="font-script text-[2.3rem] leading-tight text-[#8B1E2B]">
          Be Our Honored Guest
        </p>
        <h2 className="mt-0.5 font-cursive text-2xl font-bold text-[#3B1814]">
          Your Presence Is Our Blessing
        </h2>

        <div className="mt-2">
          <LotusDivider tone="gold" />
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#5C4038]">
          {WEDDING_DATA.honoredGuestNote}
        </p>

        <div className="mt-4 space-y-2.5 text-left">
          {WEDDING_DATA.ceremonies.map((ceremony) => {
            const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${ceremony.mapQuery}`;
            return (
              <div
                key={ceremony.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#C69749]/35 bg-white/75 px-3.5 py-2.5 text-xs text-[#4D1219]"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8B1E2B]" />
                      {ceremony.venueName}
                    </span>
                    <span className="font-cursive text-sm font-bold text-[#92400E]">
                      {ceremony.id === "haldi" ? "Haldi & Mehendi" : "Wedding"}
                    </span>
                  </div>
                  <p className="mt-1 pl-5 text-[11px] leading-relaxed text-[#65473E]">
                    {ceremony.venueAddress}
                  </p>
                </div>

                {/* Icon-only Google Maps redirection */}
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${ceremony.venueName} on Google Maps`}
                  title={`Directions to ${ceremony.venueName}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#C69749]/45 bg-[#FAF4EA] text-[#8B1E2B] shadow-sm transition hover:bg-[#FFF4D6] active:scale-90"
                >
                  <Navigation className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-col items-center gap-2">
          <p className="inline-flex items-center gap-1.5 font-cursive text-xl font-semibold text-[#6F1722]">
            <Heart className="h-3.5 w-3.5 fill-[#8B1E2B] text-[#8B1E2B]" />
            {WEDDING_DATA.honoredGuestClosing}
          </p>

          <button
            type="button"
            onClick={handleShareInvite}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#8B1E2B]/30 bg-[#6F1722] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF4EA] shadow-sm transition active:scale-95"
          >
            <Share2 className="h-3.5 w-3.5 text-[#F4D793]" />
            {shareStatus ?? "Share Invitation"}
          </button>
        </div>
      </motion.div>
    </section>
  );
}
