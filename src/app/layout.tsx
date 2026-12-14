import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Analytics from "@/components/Analytics";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://amcreed1999.github.io"),
  title: "Adam Creed · Engineering Team Lead",
  description:
    "Adam Creed is an engineering team lead in Melbourne building AWS services for Australian transport operators.",
  openGraph: {
    title: "Adam Creed · Engineering Team Lead",
    description:
      "Portfolio of Adam Creed, engineering team lead at FreightCyber in Melbourne.",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary",
    title: "Adam Creed · Engineering Team Lead",
    description:
      "Portfolio of Adam Creed, engineering team lead at FreightCyber in Melbourne.",
  },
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
