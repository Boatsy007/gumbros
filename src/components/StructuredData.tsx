import { plainText } from "./Prose";
import { approvedAreas, business, products, subscription } from "@/config/business";
import { siteUrl } from "@/config/site";
import { faqs } from "@/content/faq";

/** Only confirmed facts. No street address, ratings or reviews until they exist. */
export function StructuredData() {
  const offer = (name: string, price: number, unitText: string) => ({
    "@type": "Offer",
    name,
    price: price.toFixed(2),
    priceCurrency: "AUD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: price.toFixed(2),
      priceCurrency: "AUD",
      unitText,
      valueAddedTaxIncluded: true,
    },
  });

  const graph = [
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#business`,
      name: business.name,
      url: siteUrl,
      logo: `${siteUrl}/images/logo-gippsland.png`,
      description: business.product,
      address: {
        "@type": "PostalAddress",
        addressLocality: business.baseTown,
        addressRegion: business.state,
        addressCountry: business.country,
      },
      areaServed: approvedAreas.map((a) => ({
        "@type": "City",
        name: `${a.suburb} VIC ${a.postcode}`,
      })),
      ...(business.phone.enabled ? { telephone: business.phone.dial } : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Red gum firewood",
        itemListElement: [
          ...products.map((p) => offer(`${p.name} of red gum firewood, one-off, free delivery`, p.price, "order")),
          ...products.map((p) => offer(`${p.name} of red gum firewood, ${subscription.name} (${subscription.deliveries} monthly deliveries)`, p.subscriptionPrice, "month")),
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
      })),
    },
  ];

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
