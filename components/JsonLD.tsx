import { config } from "@/lib/config";

interface JsonLDProps {
  data: object;
}

export function JsonLD({ data }: JsonLDProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

// LocalBusiness / AutoDealer structured data
export function generateDealerSchema() {
  const { brand, contact, business } = config;

  // Only include verified information
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    "name": brand.name,
    "description": brand.tagline,
    "url": brand.url,
  };

  // Only add address if verified
  if (contact.address.street) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.state,
      addressCountry: contact.address.country,
    };
  }

  // Only add contact if verified
  if (contact.phone) {
    schema.telephone = contact.phone;
  }
  if (contact.email) {
    schema.email = contact.email;
  }

  // Only add opening hours if verified
  if (business.openingHours) {
    schema.openingHoursSpecification = [
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "09:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "09:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "09:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "09:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "09:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "16:00" },
    ];
  }

  return schema;
}

// WebSite structured data
export function generateWebsiteSchema() {
  const { brand } = config;

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": brand.name,
    "url": brand.url,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${brand.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

// BreadcrumbList structured data
export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
