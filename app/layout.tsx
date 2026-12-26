import type { Metadata } from "next";
import { IBM_Plex_Serif, DM_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-plex-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALS Computer Service | Printer & Computer Repair in Ottawa & Nepean",
  description:
    "Laser and inkjet printer repair, computer diagnostics, Windows rebuilds, and toner supplies in Ottawa, Nepean, and Gatineau. Over 30 years in business. HP Canada Partner. Call 613-224-3591.",
  keywords: [
    "ALS Computer Service",
    "Ottawa printer repair",
    "Ottawa computer repair",
    "Nepean computer repair",
    "laser printer repair Ottawa",
    "HP Canada Partner Ottawa",
    "Windows rebuild Ottawa",
    "printer toner Ottawa",
  ],
  openGraph: {
    title: "ALS Computer Service — Printer & Computer Repair in Ottawa",
    description:
      "Serving the Ottawa & Gatineau area for over 30 years. HP Canada Partner. On-site, online, and by-appointment Nepean service.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSerif.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF9F6] font-sans text-[#141413] selection:bg-[#0F2942] selection:text-white">
        {children}
      </body>
    </html>
  );
}
