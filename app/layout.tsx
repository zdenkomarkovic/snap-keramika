import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import Script from "next/script";
import { ConversionTracker } from "@/components/seo/ConversionTracker";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { CONTACT } from "@/lib/site";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
});

const DESCRIPTION =
  "Fotokeramika i dekorativne keramičke pločice po meri: kuhinje, kupatila, stolovi, kućni brojevi i mozaik paneli. Boje pečene na 900°C, od 1999. godine, Beograd.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Fotokeramika i dekorativna keramika Beograd | SNAP studio",
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "sr_RS",
    url: SITE_URL,
    siteName: SITE_NAME,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sr" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18611186061"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', 'AW-18611186061');`}
        </Script>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: CONTACT.name,
            url: SITE_URL,
            "@id": `${SITE_URL}/#business`,
            telephone: CONTACT.phones.map((p) => p.href.replace("tel:", "")),
            image: `${SITE_URL}/og-image.jpg`,
            areaServed: "Srbija",
            geo: {
              "@type": "GeoCoordinates",
              latitude: 44.7356849,
              longitude: 20.4621461,
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "08:00",
                closes: "16:00",
              },
            ],
            email: CONTACT.email,
            logo: `${SITE_URL}/logo.webp`,
            foundingDate: "1999",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Agaruška 7",
              postalCode: "11090",
              addressLocality: "Beograd",
              addressCountry: "RS",
            },
            sameAs: [CONTACT.facebook, CONTACT.instagram],
          }}
        />
        <ConversionTracker />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
