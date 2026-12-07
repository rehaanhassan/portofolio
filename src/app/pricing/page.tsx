import type { Metadata } from "next";
import { PricingAddOns } from "@/components/pricing/PricingAddOns";
import { PricingCustomCTA } from "@/components/pricing/PricingCustomCTA";
import { PricingExperience } from "@/components/pricing/PricingExperience";
import { PricingFAQ } from "@/components/pricing/PricingFAQ";
import { allPackages, pricingAddOns } from "@/data/pricing";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description:
    "Clear photography and videography packages for one-off projects and monthly content — from essential shoots to ongoing brand storytelling.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: `Services & Pricing · ${siteConfig.name}`,
    description:
      "Clear photography and videography packages for one-off projects and monthly content.",
    url: `${siteConfig.url}/pricing`,
  },
};

function PricingJsonLd() {
  const offers = allPackages.map((pkg) => ({
    "@type": "Offer",
    name: `${pkg.name} — ${pkg.model === "monthly" ? "Monthly content" : "One-off project"}`,
    description: pkg.idealFor,
    priceCurrency: "GBP",
    price: pkg.priceValue,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      priceCurrency: "GBP",
      price: pkg.priceValue,
      ...(pkg.model === "monthly"
        ? { unitText: "MONTH", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } }
        : {}),
    },
    availability: "https://schema.org/InStock",
    url: `${siteConfig.url}/pricing`,
  }));

  const data = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${siteConfig.legalName} photography and videography`,
    provider: {
      "@type": "Organization",
      name: siteConfig.legalName,
      url: siteConfig.url,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      areaServed: siteConfig.location,
    },
    offers,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Photography and videography packages",
      itemListElement: [
        ...allPackages.map((pkg, index) => ({
          "@type": "OfferCatalog",
          name: pkg.name,
          position: index + 1,
        })),
        ...pricingAddOns.map((item, index) => ({
          "@type": "Offer",
          name: item.name,
          position: allPackages.length + index + 1,
          description: item.priceLabel,
        })),
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function PricingPage() {
  return (
    <main>
      <PricingJsonLd />
      <PricingExperience />
      <PricingAddOns />
      <PricingCustomCTA />
      <PricingFAQ />
    </main>
  );
}
