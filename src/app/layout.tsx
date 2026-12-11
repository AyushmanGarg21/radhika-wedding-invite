import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Dancing_Script,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cursive",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Radhika & Sandeep | Wedding Invitation — Jan 25 & 27, 2027",
  description:
    "You are warmly invited to celebrate the wedding of Radhika & Sandeep. Haldi & Mehendi on January 25, 2027 at JP Symphony, Ambernath East and Wedding on January 27, 2027 at Crystal Lawn, Bhandup West, Mumbai.",
  openGraph: {
    title: "Radhika & Sandeep — Wedding Invitation",
    description:
      "Haldi (2:00 PM) & Mehendi (7:00 PM) on 25th Jan at JP Symphony · Wedding (8:00 PM) on 27th Jan 2027 at Crystal Lawn, Mumbai",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#6F1722",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${greatVibes.variable} ${dancingScript.variable} ${plusJakarta.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#1C0B0E] text-[#2D1B18] font-sans selection:bg-[#E59A14]/30 selection:text-[#6F1722]">
        {children}
      </body>
    </html>
  );
}
