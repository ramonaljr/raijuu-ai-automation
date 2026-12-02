import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { FAQ_CONTENT, PRICING_CONTENT, SITE_META } from "@/lib/landing/content";

const baseUrl = (SITE_META.url || "https://raijuu.ai").replace(/\/$/, "");

export const metadata: Metadata = {
  title: SITE_META.ogTitle,
  description: SITE_META.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_META.ogTitle,
    description: SITE_META.ogDescription,
    url: baseUrl,
    siteName: SITE_META.legalName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.ogTitle,
    description: SITE_META.ogDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: SITE_META.legalName,
      alternateName: SITE_META.name,
      url: baseUrl,
      email: SITE_META.email,
      description: SITE_META.description,
      logo: `${baseUrl}/media/landing/hero-poster.jpg`,
    },
    {
      "@type": "ProfessionalService",
      "@id": `${baseUrl}/#service`,
      name: SITE_META.legalName,
      url: baseUrl,
      email: SITE_META.email,
      description: SITE_META.description,
      priceRange: "$299 - $1,999+/mo",
      areaServed: "Worldwide",
      provider: {
        "@id": `${baseUrl}/#organization`,
      },
      hasOfferCatalog: {
        "@id": `${baseUrl}/#offer-catalog`,
      },
    },
    {
      "@type": "OfferCatalog",
      "@id": `${baseUrl}/#offer-catalog`,
      name: "Raijuu AI Automation Retainers",
      itemListElement: PRICING_CONTENT.tiers.map((tier) => {
        const numericPrice = tier.price.replace(/[^0-9.]/g, "");
        return {
          "@type": "Offer",
          name: tier.name,
          description: tier.summary,
          url: `${baseUrl}/${tier.ctaHref}`,
          priceCurrency: "USD",
          price: numericPrice,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: numericPrice,
            priceCurrency: "USD",
            unitText: "MONTH",
          },
        };
      }),
    },
    {
      "@type": "FAQPage",
      "@id": `${baseUrl}/#faq`,
      mainEntity: FAQ_CONTENT.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

const serializedJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
      />
      <LandingPage />
    </>
  );
}
