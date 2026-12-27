import localFont from "next/font/local";
import { IBM_Plex_Sans_Arabic, Inter_Tight } from "next/font/google";

// Latin typeface — Inter Tight (display + body)
export const interTight = Inter_Tight({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

// Arabic support — IBM Plex Sans Arabic
export const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Editorial Arabic serif display — thmanyah
export const thmanyah = localFont({
  variable: "--font-serif",
  display: "swap",
  src: [{ path: "../fonts/thmanyahserifdisplay-Black.otf", weight: "900", style: "normal" }],
});
