import { PLANS, PLAN_EXTRAS } from "@/lib/services";

// JSON-LD for search engines and AI answer engines. Built from the same
// data the page renders, so prices never drift.
const BASE = "https://davismakes.com";

function money(price: string) {
  return price.replace(/[^0-9.]/g, "");
}

// A "from" price is a minimum, not the price.
function offerPrice(price: string, terms: string) {
  const amount = money(price);
  return terms.startsWith("from")
    ? { priceSpecification: { "@type": "PriceSpecification", minPrice: amount, priceCurrency: "USD" } }
    : { price: amount, priceCurrency: "USD" };
}

export default function StructuredData() {
  const business = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${BASE}/#business`,
    name: "Davis Makes",
    alternateName: ["davismakes.com", "Boxes & Colors Inc."],
    legalName: "Boxes & Colors Inc.",
    url: BASE,
    logo: `${BASE}/brand/davis-makes-square.png`,
    image: `${BASE}/opengraph-image`,
    description:
      "Fixed-price apps and websites for founders and small businesses, designed and built by one senior product designer who writes the code. Live in 2 to 6 weeks. Clients own all code and IP.",
    founder: { "@id": `${BASE}/#person` },
    address: { "@type": "PostalAddress", addressLocality: "Salt Lake City", addressRegion: "UT", addressCountry: "US" },
    areaServed: ["Salt Lake City", "Utah", "United States"],
    priceRange: "From $1,500",
    sameAs: ["https://www.linkedin.com/in/michaelausdavis/", "https://breakoff.io"],
    knowsAbout: ["MVP development", "iOS app development", "Web app development", "Marketing websites", "Product design", "UX design", "Next.js", "React Native", "Expo", "Flutter", "Supabase", "AI-assisted development"],
    makesOffer: [
      ...PLANS.map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: `${p.tagline} ${p.includes.join(". ")}.`,
        ...offerPrice(p.price, p.per),
        url: `${BASE}/#pricing`,
      })),
      ...PLAN_EXTRAS.map((e) => ({
        "@type": "Offer",
        name: e.label,
        ...offerPrice(e.value, e.value),
        url: `${BASE}/#pricing`,
      })),
    ],
  };

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${BASE}/#person`,
    name: "Michael Davis",
    alternateName: "Michael A. Davis",
    jobTitle: "Product designer and developer",
    description:
      "Senior product design leader with 12+ years shipping software. Builds mobile and web apps end to end. Founder of BreakOff, a screen time app on the App Store and Google Play. Has led design at Strider, Arbiter, and Verb. Freelance clients include Mountain Crane and Elevation Digital Management.",
    url: BASE,
    worksFor: { "@id": `${BASE}/#business` },
    address: { "@type": "PostalAddress", addressLocality: "Salt Lake City", addressRegion: "UT", addressCountry: "US" },
    sameAs: ["https://www.linkedin.com/in/michaelausdavis/"],
  };

  const site = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE}/#website`,
    url: BASE,
    name: "Davis Makes",
    publisher: { "@id": `${BASE}/#business` },
  };

  return (
    <>
      {[business, person, site].map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }}
        />
      ))}
    </>
  );
}
