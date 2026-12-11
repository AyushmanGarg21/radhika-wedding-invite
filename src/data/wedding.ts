export type CeremonyId = "haldi" | "wedding";

export interface ScheduleItem {
  time: string;
  title: string;
  subtitle: string;
}

export interface AttireSwatch {
  name: string;
  hex: string;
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
  hindiTag: string;
  tagline: string;
  timeRange: string;
  venueName: string;
  venueAddress: string;
  mapQuery: string;
  image: string;
  imageAlt: string;
  theme: "haldi" | "wedding";
  dressCodeTitle: string;
  dressCodeNote: string;
  swatches: AttireSwatch[];
  schedule: ScheduleItem[];
}

export interface BlessingNote {
  id: string;
  name: string;
  relation: string;
  message: string;
  ceremonies: string;
}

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
  subtitle: "Haldi & Mehendi on 25th Jan · Shadi on 27th Jan 2027",
  invocation: "|| श्री गणेशाय नमः ||",
  blessingsLine: "With the blessings of our parents, elders & loved ones",
  invitationNote:
    "Together with our families, we joyfully invite you to celebrate the sacred union of our hearts — from sunlit Haldi & Mehendi festivities to starlit vows of Shadi.",
  coupleStoryCaption:
    "Two souls, endless laughter, and a lifetime of togetherness beginning this January.",
  venueCity: "Crystal Lawn, Bhandup West, Mumbai",
  venueShort: "Crystal Lawn · Bhandup West, Mumbai",
  rsvpDeadline: "Kindly RSVP by January 18, 2027",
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
      hindiTag: "शुभ हल्दी व मेहंदी",
      tagline: "Golden turmeric blessings by day & henna melodies by evening",
      timeRange: "Haldi 2:00 PM · Mehendi 7:00 PM",
      venueName: "Crystal Lawn",
      venueAddress: CRYSTAL_LAWN_ADDRESS,
      mapQuery: CRYSTAL_LAWN_MAP_QUERY,
      image: "/images/haldi-ceremony.jpg",
      imageAlt:
        "Antique brass urli filled with golden turmeric paste, fresh marigolds, and sunlit courtyard garlands for the Haldi ceremony",
      theme: "haldi",
      dressCodeTitle: "Marigold & Mehendi Hues",
      dressCodeNote: "Mustard yellow, marigold saffron, emerald green, or ivory silks",
      swatches: [
        { name: "Haldi Gold", hex: "#F0A500" },
        { name: "Marigold", hex: "#E66C1F" },
        { name: "Mehendi Green", hex: "#1C5D4B" },
        { name: "Ivory Cream", hex: "#F7EFE0" },
      ],
      schedule: [
        {
          time: "2:00 PM onwards",
          title: "Haldi Ceremony",
          subtitle: "Sacred turmeric blessings, floral showers & joyful melodies",
        },
        {
          time: "4:30 PM",
          title: "Phoolon Ki Holi & High Tea",
          subtitle: "Marigold petals & festive courtyard refreshments",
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
      isoEnd: "2027-01-28T01:00:00+05:30",
      title: "Shadi — The Wedding",
      hindiTag: "शुभ विवाह",
      tagline: "Sacred vows under the starlit mandap & grand wedding celebration",
      timeRange: "8:00 PM onwards",
      venueName: "Crystal Lawn",
      venueAddress: CRYSTAL_LAWN_ADDRESS,
      mapQuery: CRYSTAL_LAWN_MAP_QUERY,
      image: "/images/wedding-mandap.jpg",
      imageAlt:
        "Illuminated royal Indian wedding mandap decorated with crimson roses, white jasmine garlands, brass diyas, and sacred havan fire under a starry night sky",
      theme: "wedding",
      dressCodeTitle: "Royal Festive Traditional",
      dressCodeNote: "Sindoor crimson, antique gold, jewel emerald, or classic silk ensembles",
      swatches: [
        { name: "Sindoor Crimson", hex: "#8B1E2B" },
        { name: "Antique Gold", hex: "#C8963E" },
        { name: "Peacock Emerald", hex: "#1B5E4A" },
        { name: "Champagne Silk", hex: "#EFE0C6" },
      ],
      schedule: [
        {
          time: "8:00 PM onwards",
          title: "Shadi & Baraat Swagat",
          subtitle: "Royal procession welcome & joyful family milni",
        },
        {
          time: "9:00 PM",
          title: "Varmala Exchange",
          subtitle: "Floral garlands under lantern-lit arches",
        },
        {
          time: "9:45 PM",
          title: "Shubh Muhurat & Saat Phere",
          subtitle: "Seven sacred vows around the holy fire",
        },
        {
          time: "10:30 PM",
          title: "Grand Wedding Dinner",
          subtitle: "Ashirwad, music & celebratory banquet",
        },
      ],
    },
  ] satisfies Ceremony[],
  initialBlessings: [
    {
      id: "blessing-1",
      name: "Meera & Rajesh",
      relation: "Family",
      message: "Wishing Radhika and Sandeep a lifetime luminous with love, laughter, and grace.",
      ceremonies: "Haldi, Mehendi & Shadi",
    },
    {
      id: "blessing-2",
      name: "Ananya Verma",
      relation: "Bride's Best Friend",
      message: "Cannot wait for Haldi & Mehendi on the 25th and celebrating Shadi on the 27th!",
      ceremonies: "Haldi, Mehendi & Shadi",
    },
    {
      id: "blessing-3",
      name: "Vikram & Priya",
      relation: "Groom's Cousins",
      message: "Counting down the days to celebrate our favorite couple in Mumbai!",
      ceremonies: "Shadi",
    },
  ] satisfies BlessingNote[],
} as const;
