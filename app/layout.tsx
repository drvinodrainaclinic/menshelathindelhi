import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientRoot from "@/components/ClientRoot";
import JsonLd from "@/components/JsonLd";
import { getSettings } from "@/lib/settings";
import { SITE_URL, CLINIC_NAME, buildClinicJsonLd } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Vinod Raina Clinic | HIV Treatment & Sexual Health in Delhi",
    template: "%s | Dr. Vinod Raina Clinic",
  },
  description:
    "Confidential, evidence-based HIV treatment (ART), emergency PEP within 72 hours, PrEP, STI testing, and men's sexual health care in Saket, New Delhi. Book online or in-clinic.",
  keywords: [
    "Dr. Vinod Raina Clinic",
    "HIV treatment in Delhi",
    "PEP within 72 hours Delhi",
    "PrEP clinic Delhi",
    "Best sexologist in Delhi",
    "Men's sexual health Delhi",
    "Erectile dysfunction treatment Delhi",
    "Premature ejaculation doctor Delhi",
    "Confidential STI testing Delhi",
  ],
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dr. Vinod Raina Clinic | HIV Treatment & Sexual Health in Delhi",
    description:
      "Confidential, evidence-based HIV treatment, PEP/PrEP, STI testing, and men's sexual health services in New Delhi.",
    type: "website",
    locale: "en_IN",
    siteName: CLINIC_NAME,
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Vinod Raina Clinic | HIV Treatment & Sexual Health in Delhi",
    description:
      "Confidential, evidence-based HIV treatment, PEP/PrEP, and men's sexual health care in New Delhi.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#dc2626",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();
  return (
    <html lang="en-IN">
      <head>
        <JsonLd data={buildClinicJsonLd(settings)} />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17581315055"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);} 
          gtag('js', new Date());

          gtag('config', 'AW-17581315055');
        `}</Script>
        <Script id="gtag-conversion" strategy="afterInteractive">{`
          window.gtag_report_conversion = function(url) {
            var callback = function () {
              if (typeof(url) !== 'undefined') {
                window.location = url;
              }
            };
            gtag('event', 'conversion', {
              'send_to': 'AW-17581315055/fEzyCLWQ-6obEO-ntr9B',
              'value': 1.0,
              'currency': 'INR',
              'event_callback': callback
            });
            return false;
          };
        `}</Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="min-h-[calc(100vh-64px)]">{children}</main>
        <ClientRoot />
        <Footer />
      </body>
    </html>
  );
}
