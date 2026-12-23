import type { Metadata, Viewport } from "next";
import Analytics from "@/components/Analytics";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { portfolioVersion } from "@/lib/portfolio-version";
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
  viewportFit: "cover",
  themeColor: portfolioVersion === "adam-os" ? "#17263a" : "#f3efe4",
  colorScheme: "only light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if (location.hostname === 'amcreed1999.github.io') {
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted'
  });
  gtag('js', new Date());
  gtag('config', '${GA_MEASUREMENT_ID}', {
    send_page_view: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
}
            `.trim(),
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
