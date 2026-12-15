import type { Metadata } from "next";
import { contactLinks } from "@/content/contact";
import { idCard } from "@/content/idcard";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// structured data: tells search engines this site is about one person, and which profiles are theirs
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.jobTitle,
  url: site.url,
  image: idCard.headshot ? new URL(idCard.headshot, site.url).toString() : undefined,
  address: site.cities.map((city) => ({ "@type": "PostalAddress", addressLocality: city, addressCountry: "IN" })),
  knowsLanguage: idCard.languages,
  sameAs: contactLinks.map((c) => c.url).filter((u) => u.startsWith("https://")),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      {/* name stays for screen readers and search; visitors see the handle + ID card instead */}
      <h1 className="sr-only-text">
        {site.name}, {site.jobTitle}
      </h1>
      <p className="sr-only-text">
        {site.name} works in product marketing and growth, based in Delhi and Bengaluru. Use the section links to read
        her projects, background and contact details.
      </p>
    </>
  );
}
