import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, Bebas_Neue } from "next/font/google";
import "@fontsource/unbounded/700.css";
import "@fontsource/unbounded/800.css";
import "./globals.css";
import { site } from "@/content/site";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileCta from "@/components/MobileCta";

const bebas = Bebas_Neue({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bebas", display: "swap" });
const condensed = Barlow_Condensed({ preload: false, subsets: ["latin", "latin-ext"], weight: ["600", "700"], variable: "--font-condensed", display: "swap" });
const barlow = Barlow({ preload: false, subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-barlow", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  keywords: [
    "trener personalny Zamość",
    "treningi personalne Zamość",
    "trener personalny online",
    "prowadzenie online Zamość",
    "trener siłownia Zamość",
    "Kacper Chołodowski",
    "trener redukcja Zamość",
    "budowanie masy mięśniowej Zamość",
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: "Kacper Chołodowski – trener personalny Zamość i online" }],
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [site.ogImage] },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0e1c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${barlow.variable} ${bebas.variable} ${condensed.variable}`}>
      <body>
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <MobileCta />
        </Providers>
      </body>
    </html>
  );
}
