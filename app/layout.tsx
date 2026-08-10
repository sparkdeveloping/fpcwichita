import type { Metadata } from "next";
import { Manrope, Newsreader } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";

const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://fpcwichita.org"),
  title: { default: "FPC Wichita | First Pentecostal Church", template: "%s | FPC Wichita" },
  description: "First Pentecostal Church of Wichita, Kansas — worship, the Word, prayer, and Apostolic faith. Plan your visit to 1755 E MacArthur Road.",
  openGraph: { type: "website", locale: "en_US", siteName: "FPC Wichita" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const churchSchema = { "@context": "https://schema.org", "@type": "Church", name: site.name, address: { "@type": "PostalAddress", streetAddress: site.address.street, addressLocality: site.address.city, addressRegion: site.address.state, postalCode: site.address.zip }, telephone: site.phone, sameAs: Object.values(site.social) };
  return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}><Header/><main id="main">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(churchSchema) }} /></body></html>;
}
