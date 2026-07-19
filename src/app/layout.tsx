import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Inner Calm — EMDR Bilateral Stimulation",
  description: "Free bilateral stimulation tool inspired by EMDR therapy. Calm your nervous system with eye movements, audio tones, and ASMR ambient sounds. Safe for all ages.",
  keywords: ["EMDR", "bilateral stimulation", "stress relief", "anxiety", "calm", "meditation", "ASMR", "binaural beats", "butterfly hug"],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>",
  },
  openGraph: {
    title: "Inner Calm — EMDR Bilateral Stimulation",
    description: "Calm your nervous system in seconds. Free bilateral stimulation tool with ASMR ambient sounds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-white selection:bg-violet-500/30 selection:text-violet-100`}
      >
        {children}
      </body>
    </html>
  );
}