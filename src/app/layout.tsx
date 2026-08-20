import type { Metadata, Viewport } from "next";
import { Nunito, Figtree } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const description =
  "Hand-made Italian gelato and sorbetto from our plant in Ilinden, Skopje. Seven signature flavours for retail, HORECA and private label across Europe.";

export const metadata: Metadata = {
  metadataBase: new URL("https://cremedelacreme-gelato.vercel.app"),
  title: {
    default: "Crème de la Crème — Artisan Gelato",
    template: "%s · Crème de la Crème",
  },
  description,
  keywords: [
    "artisan gelato",
    "Italian gelato",
    "gelato manufacturer",
    "private label gelato",
    "sorbetto",
    "Skopje",
    "North Macedonia",
    "gelato wholesale Europe",
  ],
  openGraph: {
    type: "website",
    title: "Crème de la Crème — Artisan Gelato",
    description,
    siteName: site.name,
    locale: "en_GB",
    images: [{ url: "/photos/cover.jpg", width: 1800, height: 571, alt: "Crème de la Crème artisan gelato" }],
  },
  twitter: { card: "summary_large_image", title: "Crème de la Crème — Artisan Gelato", description },
  icons: { icon: "/brand/icon.png", apple: "/brand/icon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FCF5E6",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: site.name,
  alternateName: site.legal,
  description,
  image: "https://cremedelacreme-gelato.vercel.app/photos/cover.jpg",
  logo: "https://cremedelacreme-gelato.vercel.app/brand/logo-wordmark.png",
  telephone: site.phone,
  email: site.email,
  servesCuisine: "Gelato",
  address: {
    "@type": "PostalAddress",
    streetAddress: "St. 19 no 109 Ilinden",
    addressLocality: "Skopje",
    postalCode: "1000",
    addressCountry: "MK",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "16:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${figtree.variable}`}>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
