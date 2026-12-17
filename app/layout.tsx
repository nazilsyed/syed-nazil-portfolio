import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter, Instrument_Serif } from "next/font/google";
import { seo, isPlaceholder } from "@/content/site";
import "./globals.css";

const clash = localFont({
  src: [
    { path: "./fonts/ClashDisplay-Semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ClashDisplay-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash",
  display: "swap",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

const siteUrl = !isPlaceholder(seo.siteUrl)
  ? seo.siteUrl
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: seo.title,
    description: seo.description,
    siteName: "Syed Nazil",
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: "Syed Nazil — I turn ad spend into real leads." }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0612",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${clash.variable} ${inter.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  );
}
