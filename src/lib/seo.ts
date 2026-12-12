import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | ${site.name}`, description, url, siteName: site.name, type: "website", locale: "en_IN" },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description },
  };
}

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  logo: `${site.url}/brand/mark-512.png`,
  slogan: site.tagline,
  description: site.description,
  email: site.emails[0],
  telephone: site.phones[0],
  address: { "@type": "PostalAddress", streetAddress: site.addressParts.street, addressLocality: site.addressParts.city, addressRegion: site.addressParts.region, postalCode: site.addressParts.postalCode, addressCountry: site.addressParts.country },
  contactPoint: site.phones.map((p) => ({ "@type": "ContactPoint", telephone: p, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi"] })),
  ...(site.social.length ? { sameAs: site.social.map((s) => s.href) } : {}),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
});
