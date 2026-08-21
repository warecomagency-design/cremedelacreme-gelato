import type { Metadata } from "next";
import { KitPage } from "@/components/kit-page";
import { kitFaq } from "@/data/kit";
import { site } from "@/data/site";

const description =
  "All seven Crème de la Crème gelato flavours, the full price list and the technical dossier — shipped free within five working days. For retail, HORECA, distributors and private label across Europe.";

export const metadata: Metadata = {
  title: "Free sample kit",
  description,
  alternates: { canonical: "/numune" },
  openGraph: {
    type: "website",
    title: "Free sample kit — Crème de la Crème",
    description,
    url: "/numune",
    images: [{ url: "/photos/cover.jpg", width: 1800, height: 571, alt: "Crème de la Crème sample kit" }],
  },
  twitter: { card: "summary_large_image", title: "Free sample kit — Crème de la Crème", description },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: kitFaq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const offerLd = {
  "@context": "https://schema.org",
  "@type": "Offer",
  name: "Crème de la Crème artisan gelato sample kit",
  description,
  price: "0",
  priceCurrency: "EUR",
  availability: "https://schema.org/InStock",
  seller: {
    "@type": "Organization",
    name: site.name,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "St. 19 no 109 Ilinden",
      addressLocality: "Skopje",
      postalCode: "1000",
      addressCountry: "MK",
    },
  },
};

export default function NumunePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerLd) }} />
      <main>
        <KitPage />
      </main>
    </>
  );
}
