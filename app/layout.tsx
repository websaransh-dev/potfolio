import type { Metadata } from "next";
import { Inter } from "next/font/google";
import LogoLoader from "@/components/LogoLoader";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pixel perfection — Social Media Management & Content Creation Agency",
  description:
    "We create viral reels, stunning photoshoots, and social media strategies that grow your brand. Trusted by 500+ brands worldwide.",
  keywords: "social media agency, reel production, content creation, instagram growth, influencer marketing",
  icons: {
    icon: [{ url: "/logo.webp", type: "image/webp" }],
    shortcut: "/logo.webp",
    apple: "/logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased bg-[#0a0a0f] text-white`}>
        <LogoLoader />
        {children}
      </body>
    </html>
  );
}
