import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ALS Computer Service | Computer & Printer Repair in Ottawa & Nepean",
  description:
    "Fast, honest computer and laser/inkjet printer repair in Ottawa, Nepean, and Gatineau. Over 30 years of local experience, HP Canada Partner, same or next-day on-site, remote, and by-appointment in-shop service. Call 613-224-3591.",
  keywords: [
    "ALS Computer Service",
    "Ottawa computer repair",
    "Nepean computer repair",
    "Ottawa printer repair",
    "laser printer repair Ottawa",
    "HP Canada Partner Ottawa",
    "Windows rebuild Ottawa",
    "printer toner Ottawa",
  ],
  openGraph: {
    title: "ALS Computer Service | Fast, Honest Computer & Printer Repair in Ottawa",
    description:
      "Serving the greater Ottawa & Gatineau area for over 30 years. HP Canada Partner. Same or next-day on-site, online, and by-appointment Nepean service.",
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth antialiased`}>
      <body className="min-h-screen bg-[#F4F5F7] text-[#0B1F3A] selection:bg-slate-200 selection:text-[#0B1F3A]">
        {children}
      </body>
    </html>
  );
}
