import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sekharbanarjee.com"),
  title: "Sekhar Banarjee | AI Architect & Consultant",
  description:
    "I help startups and scale-ups move from AI ambition to production reality. Strategy, PoC development, deployment, and responsible AI governance.",
  keywords: [
    "AI consultant",
    "AI architect",
    "LLM",
    "NLP",
    "machine learning consultant",
    "AI strategy",
    "responsible AI",
    "startup AI",
  ],
  authors: [{ name: "Sekhar Banarjee" }],
  creator: "Sekhar Banarjee",
  openGraph: {
    title: "Sekhar Banarjee | AI Architect & Consultant",
    description:
      "Build AI that actually ships. I help startups and scale-ups move from AI ambition to production reality.",
    type: "website",
    locale: "en_GB",
    url: "https://sekharbanarjee.com",
    siteName: "Sekhar Banarjee",
    images: [
      {
        url: "/sekhar-profile.png",
        width: 800,
        height: 800,
        alt: "Sekhar Banarjee - AI Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sekhar Banarjee | AI Architect & Consultant",
    description:
      "Build AI that actually ships. Strategy, PoC development, deployment, and responsible AI governance.",
    images: ["/sekhar-profile.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
      >
        <Header />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
