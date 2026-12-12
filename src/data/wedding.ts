export type CeremonyId = "haldi" | "wedding";

export interface ScheduleItem {
  time: string;
  title: string;
  subtitle: string;
}

export interface Ceremony {
  id: CeremonyId;
  dayNumber: string;
  monthShort: string;
  year: string;
  weekday: string;
  fullDateLabel: string;
  isoStart: string;
  isoEnd: string;
  title: string;
  tagline: string;
  timeRange: string;
  venueName: string;
  venueAddress: string;
  mapQuery: string;
  image: string;
  imageAlt: string;
  theme: "haldi" | "wedding";
  schedule: ScheduleItem[];
}

const HALDI_ADDRESS = "Gaikwad Pada, Ambernath East 421501";
const HALDI_MAP_QUERY = encodeURIComponent(
  "JP Symphony, Gaikwad Pada, Ambernath East, Maharashtra 421501"
);

const CRYSTAL_LAWN_ADDRESS =
  "Chandranagar Soc, Tank Rd, opp. Axis Bank Branch, near Lal Bahadur Shastri Marg, Valmik Nagar, Bhandup West, Mumbai, Maharashtra 400078";

const CRYSTAL_LAWN_MAP_QUERY = encodeURIComponent(
  "Crystal Lawn, Chandranagar Soc, Tank Rd, opp. Axis Bank Branch, Valmik Nagar, Bhandup West, Mumbai, Maharashtra 400078"
);

export const WEDDING_DATA = {
  bride: "Radhika",
  groom: "Sandeep",
  monogram: "R & S",
  title: "Radhika & Sandeep — Wedding Invitation",
  subtitle: "Haldi & Mehendi on 25th Jan · Wedding on 27th Jan 2027",
  blessingsLine: "With the blessings of our parents, elders & loved ones",
  invitationNote:
    "Together with our families, we joyfully invite you to celebrate the sacred union of our hearts — from sunlit Haldi & Mehendi festivities to starlit vows of the Wedding.",
  coupleStoryCaption:
    "Two souls, endless laughter, and a lifetime of togetherness beginning this January.",
  venueShort: "Ambernath East · Bhandup West, Mumbai",
  honoredGuestNote:
    "No celebration is complete without the warmth, smiles, and blessings of those we hold dear. We eagerly await your gracious presence as we begin this beautiful new chapter together.",
  honoredGuestClosing: "With love, Radhika, Sandeep & Families",
  ceremonies: [
    {
      id: "haldi",
      dayNumber: "25",
      monthShort: "JAN",
      year: "2027",
      weekday: "Monday",
      fullDateLabel: "Monday, 25th January 2027",
      isoStart: "2027-01-25T14:00:00+05:30",
      isoEnd: "2027-01-25T23:00:00+05:30",
      title: "Haldi & Mehendi",
      tagline: "Golden turmeric blessings by day & henna melodies by evening",
      timeRange: "Haldi 2:00 PM · Mehendi 7:00 PM",
      venueName: "JP Symphony",
      venueAddress: HALDI_ADDRESS,
      mapQuery: HALDI_MAP_QUERY,
      image: "/images/haldi-ceremony.jpg",
      imageAlt:
        "Antique brass urli filled with golden turmeric paste, fresh marigolds, and sunlit courtyard garlands for the Haldi ceremony",
      theme: "haldi",
      schedule: [
        {
          time: "2:00 PM onwards",
          title: "Haldi Ceremony",
          subtitle: "Sacred turmeric blessings, floral showers & joyful melodies",
        },
        {
          time: "7:00 PM onwards",
          title: "Mehendi Celebration",
          subtitle: "Henna artistry, sangeet rhythms & celebratory dinner",
        },
      ],
    },
    {
      id: "wedding",
      dayNumber: "27",
      monthShort: "JAN",
      year: "2027",
      weekday: "Wednesday",
      fullDateLabel: "Wednesday, 27th January 2027",
      isoStart: "2027-01-27T20:00:00+05:30",
      isoEnd: "2027-01-28T02:00:00+05:30",
      title: "The Wedding",
      tagline: "Sacred vows under the starlit mandap & grand wedding celebration",
      timeRange: "8:00 PM onwards",
      venueName: "Crystal Lawn",
      venueAddress: CRYSTAL_LAWN_ADDRESS,
      mapQuery: CRYSTAL_LAWN_MAP_QUERY,
      image: "/images/wedding-mandap.jpg",
      imageAlt:
        "Illuminated royal Indian wedding mandap decorated with crimson roses, white jasmine garlands, brass diyas, and sacred havan fire under a starry night sky",
      theme: "wedding",
      schedule: [
        {
          time: "8:00 PM onwards",
          title: "Wedding & Baraat Swagat",
          subtitle: "Royal procession welcome & joyful family milni",
        },
        {
          time: "8:30 PM onwards",
          title: "Dinner",
          subtitle: "Celebratory wedding feast & warm hospitality",
        },
        {
          time: "9:00 PM onwards",
          title: "Varmala Exchange",
          subtitle: "Floral garlands under lantern-lit arches",
        },
        {
          time: "12:00 AM onwards",
          title: "Shubh Muhurat & Saat Phere",
          subtitle: "Seven sacred vows around the holy fire",
        },
      ],
    },
  ] satisfies Ceremony[],
} as const;
