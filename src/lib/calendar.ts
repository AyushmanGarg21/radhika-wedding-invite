import type { Ceremony } from "@/data/wedding";

function toIcsUtc(isoDate: string): string {
  const date = new Date(isoDate);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

export function getGoogleCalendarUrl(ceremony: Ceremony): string {
  const start = toIcsUtc(ceremony.isoStart);
  const end = toIcsUtc(ceremony.isoEnd);
  const text = encodeURIComponent(`Radhika & Sandeep — ${ceremony.title}`);
  const details = encodeURIComponent(ceremony.tagline);
  const location = encodeURIComponent(`${ceremony.venueName}, ${ceremony.venueAddress}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}&location=${location}`;
}
