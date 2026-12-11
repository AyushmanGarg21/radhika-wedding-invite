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
  const details = encodeURIComponent(
    `${ceremony.tagline}\nDress Code: ${ceremony.dressCodeTitle} (${ceremony.dressCodeNote})`
  );
  const location = encodeURIComponent(`${ceremony.venueName}, ${ceremony.venueAddress}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&dates=${start}/${end}&details=${details}&location=${location}`;
}

export function downloadCeremonyIcs(ceremony: Ceremony): void {
  const start = toIcsUtc(ceremony.isoStart);
  const end = toIcsUtc(ceremony.isoEnd);
  const uid = `radhika-sandeep-${ceremony.id}-${ceremony.year}@weddinginvite`;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//RadhikaAndSandeep//WeddingInvite//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${start}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Radhika & Sandeep — ${ceremony.title}`,
    `DESCRIPTION:${ceremony.tagline} | Dress Code: ${ceremony.dressCodeTitle}`,
    `LOCATION:${ceremony.venueName}, ${ceremony.venueAddress}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `Radhika-Sandeep-${ceremony.id}-${ceremony.monthShort}${ceremony.dayNumber}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
