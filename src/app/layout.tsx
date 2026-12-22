import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Analytics from "@/components/Analytics";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://amcreed1999.github.io"),
  title: "Adam Creed · Technical Lead & AI Engineer",
  description:
    "Adam Creed is a technical lead and AI engineer at FreightCyber in Melbourne. Explore his work on live fleet tracking, invoice processing and production reliability.",
  openGraph: {
    title: "Adam Creed · Technical Lead & AI Engineer",
    description:
      "Portfolio of Adam Creed, technical lead and AI engineer at FreightCyber in Melbourne.",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary",
    title: "Adam Creed · Technical Lead & AI Engineer",
    description:
      "Portfolio of Adam Creed, technical lead and AI engineer at FreightCyber in Melbourne.",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f3efe4",
  colorScheme: "only light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script
          async
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <Analytics />
      </body>
    </html>
  );
}
