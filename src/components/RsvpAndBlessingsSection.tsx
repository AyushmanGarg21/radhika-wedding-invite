"use client";

import { useMemo, useState, useSyncExternalStore, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  HeartHandshake,
  Minus,
  Plus,
  Send,
  Share2,
  Sparkles,
  Users,
} from "lucide-react";
import { WEDDING_DATA, type BlessingNote } from "@/data/wedding";
import { LotusDivider } from "./Ornaments";

type AttendanceChoice = "both" | "haldi" | "wedding";

interface SavedRsvp {
  name: string;
  relation: string;
  guests: number;
  attending: AttendanceChoice;
  message: string;
}

const ATTENDANCE_OPTIONS: {
  id: AttendanceChoice;
  label: string;
  sub: string;
}[] = [
  { id: "both", label: "Both Celebrations", sub: "25 Jan Haldi & Mehendi · 27 Jan Shadi" },
  { id: "haldi", label: "Haldi & Mehendi", sub: "Monday, 25th January 2027" },
  { id: "wedding", label: "Shadi Only", sub: "Wednesday, 27th January 2027" },
];

const STORAGE_RSVP_KEY = "radhika-sandeep-rsvp-v1";
const STORAGE_WISHES_KEY = "radhika-sandeep-wishes-v1";
const STORAGE_EVENT = "radhika-sandeep-storage-update";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function useLocalStorageRaw(key: string): string | null {
  return useSyncExternalStore(
    subscribeStorage,
    () => {
      try {
        return window.localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    () => null
  );
}

function writeStorage(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

function attendanceLabel(choice: AttendanceChoice): string {
  if (choice === "haldi") return "Haldi & Mehendi (25 Jan)";
  if (choice === "wedding") return "Shadi (27 Jan)";
  return "Haldi & Mehendi (25 Jan) & Shadi (27 Jan)";
}

export function RsvpAndBlessingsSection({
  onCelebrate,
}: {
  onCelebrate: () => void;
}) {
  const rawRsvp = useLocalStorageRaw(STORAGE_RSVP_KEY);
  const rawWishes = useLocalStorageRaw(STORAGE_WISHES_KEY);

  const savedRsvp = useMemo<SavedRsvp | null>(() => {
    if (!rawRsvp) return null;
    try {
      return JSON.parse(rawRsvp) as SavedRsvp;
    } catch {
      return null;
    }
  }, [rawRsvp]);

  const wishes = useMemo<BlessingNote[]>(() => {
    if (!rawWishes) return [...WEDDING_DATA.initialBlessings];
    try {
      const parsed = JSON.parse(rawWishes) as BlessingNote[];
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : [...WEDDING_DATA.initialBlessings];
    } catch {
      return [...WEDDING_DATA.initialBlessings];
    }
  }, [rawWishes]);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [guests, setGuests] = useState(2);
  const [attending, setAttending] = useState<AttendanceChoice>("both");
  const [message, setMessage] = useState("");
  const [shareStatus, setShareStatus] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const showPass = Boolean(savedRsvp && !isEditing);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setFormError("Please share your name so we can reserve your welcome seat.");
      return;
    }
    setFormError(null);

    const payload: SavedRsvp = {
      name: trimmedName,
      relation: relation.trim() || "Dear Guest",
      guests,
      attending,
      message: message.trim(),
    };

    writeStorage(STORAGE_RSVP_KEY, payload);

    if (payload.message) {
      const newWish: BlessingNote = {
        id: `wish-${Date.now()}`,
        name: payload.name,
        relation: payload.relation,
        message: payload.message,
        ceremonies: attendanceLabel(payload.attending),
      };
      writeStorage(STORAGE_WISHES_KEY, [newWish, ...wishes]);
    }

    setIsEditing(false);
    onCelebrate();
  };

  const handleEditRsvp = () => {
    if (!savedRsvp) return;
    setName(savedRsvp.name);
    setRelation(savedRsvp.relation === "Dear Guest" ? "" : savedRsvp.relation);
    setGuests(savedRsvp.guests);
    setAttending(savedRsvp.attending);
    setMessage(savedRsvp.message);
    setIsEditing(true);
  };

  const handleShareInvite = async () => {
    const shareData = {
      title: WEDDING_DATA.title,
      text: "You're invited to Radhika & Sandeep's wedding celebrations — Haldi & Mehendi on 25th Jan & Shadi on 27th Jan 2027 at Crystal Lawn, Mumbai!",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setShareStatus("Invite link copied!");
        window.setTimeout(() => setShareStatus(null), 2500);
      }
    } catch {
      setShareStatus("Ready to share!");
      window.setTimeout(() => setShareStatus(null), 2500);
    }
  };

  return (
    <section id="rsvp" className="px-5 py-6">
      {/* RSVP Interactive Card */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] border border-[#C69749]/40 bg-[#FFFDF8] p-5 shadow-[0_12px_34px_rgba(92,64,56,0.1)]"
      >
        <div className="text-center">
          <p className="font-script text-3xl text-[#8B1E2B]">Be Our Honored Guest</p>
          <h2 className="mt-0.5 font-display text-2xl font-semibold text-[#3B1814]">
            RSVP &amp; Blessings
          </h2>
          <p className="mt-1 text-[11px] text-[#65473E]">{WEDDING_DATA.rsvpDeadline}</p>
          <div className="mt-2">
            <LotusDivider tone="gold" />
          </div>
        </div>

        <AnimatePresence mode="wait">
          {showPass && savedRsvp ? (
            <motion.div
              key="rsvp-pass"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="mt-4 overflow-hidden rounded-3xl border border-[#E5C37B]/60 bg-gradient-to-br from-[#6F1722] to-[#460B13] p-5 text-[#FAF4EA] shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5C37B]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4D793]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirmed Pass
                </span>
                <span className="font-script text-2xl text-[#F4D793]">R &amp; S</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                {savedRsvp.name}
              </h3>
              <p className="text-xs text-[#EEDCC2]">
                {savedRsvp.relation} · Party of {savedRsvp.guests}{" "}
                {savedRsvp.guests === 1 ? "Guest" : "Guests"}
              </p>

              <div className="mt-4 rounded-2xl border border-[#E5C37B]/30 bg-[#32060C]/65 p-3 text-xs">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2CB78]">
                  Celebrating With Us On
                </p>
                <p className="mt-1 font-medium text-[#FFF7E8]">
                  {attendanceLabel(savedRsvp.attending)}
                </p>
              </div>

              {savedRsvp.message && (
                <p className="mt-3 text-xs italic text-[#F3DFB8]/90">
                  &ldquo;{savedRsvp.message}&rdquo;
                </p>
              )}

              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleEditRsvp}
                  className="flex-1 rounded-xl border border-[#E5C37B]/40 bg-white/10 py-2.5 text-xs font-semibold text-[#FFF7E8] transition hover:bg-white/20"
                >
                  Update Response
                </button>
                <button
                  type="button"
                  onClick={handleShareInvite}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F4D793] px-4 py-2.5 text-xs font-semibold text-[#460B13] transition active:scale-95"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Share
                </button>
              </div>
              {shareStatus && (
                <p className="mt-2 text-center text-[11px] text-[#F4D793]">{shareStatus}</p>
              )}
            </motion.div>
          ) : (
            <motion.form
              key="rsvp-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="mt-4 space-y-4"
            >
              <div>
                <label
                  htmlFor="guest-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4038]"
                >
                  Your Full Name *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Aarav Sharma"
                  className="mt-1.5 w-full rounded-xl border border-[#C69749]/40 bg-[#FAF4EA]/60 px-3.5 py-2.5 text-sm text-[#2D1B18] placeholder:text-[#9C8174] focus:border-[#8B1E2B] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="guest-relation"
                    className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4038]"
                  >
                    Family / City
                  </label>
                  <input
                    id="guest-relation"
                    type="text"
                    value={relation}
                    onChange={(e) => setRelation(e.target.value)}
                    placeholder="e.g., Bride's Side"
                    className="mt-1.5 w-full rounded-xl border border-[#C69749]/40 bg-[#FAF4EA]/60 px-3 py-2.5 text-sm text-[#2D1B18] placeholder:text-[#9C8174] focus:border-[#8B1E2B] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4038]">
                    Guests
                  </span>
                  <div className="mt-1.5 flex items-center justify-between rounded-xl border border-[#C69749]/40 bg-[#FAF4EA]/60 px-2 py-1.5">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      aria-label="Decrease guest count"
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#6F1722] shadow-sm active:scale-90"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#2D1B18]">
                      <Users className="h-3.5 w-3.5 text-[#8B1E2B]" />
                      {guests}
                    </span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(8, g + 1))}
                      aria-label="Increase guest count"
                      className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#6F1722] shadow-sm active:scale-90"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Ceremony Attendance Selector */}
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4038]">
                  Which Celebrations Will You Grace?
                </span>
                <div className="mt-2 space-y-2">
                  {ATTENDANCE_OPTIONS.map((opt) => {
                    const selected = attending === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAttending(opt.id)}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition ${
                          selected
                            ? "border-[#8B1E2B] bg-[#8B1E2B]/8 shadow-sm"
                            : "border-[#C69749]/35 bg-[#FAF4EA]/45"
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold text-[#3B1814]">{opt.label}</p>
                          <p className="text-[11px] text-[#65473E]">{opt.sub}</p>
                        </div>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            selected
                              ? "border-[#8B1E2B] bg-[#8B1E2B] text-white"
                              : "border-[#C69749]/60 bg-white"
                          }`}
                        >
                          {selected && <Sparkles className="h-3 w-3" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="guest-wish"
                  className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5C4038]"
                >
                  Blessing Note for Radhika &amp; Sandeep
                </label>
                <textarea
                  id="guest-wish"
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your warm wishes for the couple..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#C69749]/40 bg-[#FAF4EA]/60 px-3.5 py-2.5 text-sm text-[#2D1B18] placeholder:text-[#9C8174] focus:border-[#8B1E2B] focus:bg-white focus:outline-none"
                />
              </div>

              {formError && (
                <p className="text-xs font-medium text-[#9F1239]">{formError}</p>
              )}

              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#6F1722] to-[#8B1E2B] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF4EA] shadow-lg transition hover:brightness-105"
              >
                <Send className="h-3.5 w-3.5" />
                Confirm Joyful Attendance
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Blessings & Warm Wishes Wall */}
      <div className="mt-6">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5">
            <HeartHandshake className="h-4 w-4 text-[#8B1E2B]" />
            <h3 className="font-display text-xl font-semibold text-[#3B1814]">
              Warm Wishes Wall
            </h3>
          </div>
          <button
            type="button"
            onClick={handleShareInvite}
            className="inline-flex items-center gap-1 rounded-full border border-[#C69749]/45 bg-[#FFFBF2] px-3 py-1 text-[11px] font-semibold text-[#6F1722] active:scale-95"
          >
            <Share2 className="h-3 w-3" />
            Invite Link
          </button>
        </div>

        <div className="mt-3 space-y-2.5">
          {wishes.map((wish) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="rounded-2xl border border-[#C69749]/30 bg-[#FFFDF8] p-3.5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#4D1219]">{wish.name}</p>
                <span className="rounded-full bg-[#FFF4D6] px-2.5 py-0.5 text-[10px] font-medium text-[#92400E]">
                  {wish.ceremonies}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5C4038]">
                &ldquo;{wish.message}&rdquo;
              </p>
              <p className="mt-1 text-[10px] font-medium text-[#8B6A46]">
                — {wish.relation}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
