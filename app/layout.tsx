import type { Metadata } from "next";
import { Newsreader, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Newsreader({ subsets: ["latin"], variable: "--font-display", style: ["normal", "italic"] });
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" });

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";
const title = "MD Tahsenul Haque Maheen | AI Response Evaluation & Data Annotation";
const description = "CSE undergraduate in Bangladesh seeking remote roles in AI training, AI response evaluation, data annotation and content quality assessment.";

export const metadata: Metadata = {
  metadataBase: new URL(base), title, description,
  openGraph: { title, description, type: "website", images: [{ url: "/maheen.jpg", width: 1200, height: 1600, alt: "Portrait of MD Tahsenul Haque Maheen" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/maheen.jpg"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
