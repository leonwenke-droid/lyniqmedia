import { LINKEDIN_URL } from "@/lib/social-links";
import {
  absoluteUrl,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_URL,
  WEBSITE_ID,
} from "@/lib/seo";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "LYNIQ",
    alternateName: "LYNIQ Media",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/lyniq-mark.svg`,
    description:
      "KI-Software, MVPs und Automatisierung für KMU. Entwickelt von Leon Wenke aus Ostfriesland — deutschlandweit.",
    founder: { "@id": PERSON_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Alte Poststraße 17a",
      addressLocality: "Holtland",
      addressRegion: "Niedersachsen",
      postalCode: "26835",
      addressCountry: "DE",
    },
    email: "info@lyniqmedia.com",
    telephone: "+49-1517-5007219",
    sameAs: [LINKEDIN_URL],
    areaServed: {
      "@type": "Country",
      name: "Deutschland",
    },
  };
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Leon Wenke",
    jobTitle: "Gründer & KI-Softwareentwickler",
    url: absoluteUrl("/ueber-mich"),
    email: "info@lyniqmedia.com",
    telephone: "+4915175007219",
    sameAs: [LINKEDIN_URL],
    founderOf: { "@id": ORGANIZATION_ID },
    worksFor: { "@id": ORGANIZATION_ID },
    knowsAbout: [
      "Künstliche Intelligenz",
      "Softwareentwicklung",
      "KMU Digitalisierung",
      "Next.js",
      "Supabase",
    ],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "LYNIQ",
    description: "KI-Software & digitale Produkte für KMU",
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "de-DE",
  };
}

export function breadcrumbListSchema(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "ContactPage" | "ProfilePage" | "CollectionPage";
}) {
  return {
    "@type": type,
    "@id": `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    inLanguage: "de-DE",
  };
}

export function serviceSchema({
  path,
  name,
  description,
  serviceType,
}: {
  path: string;
  name: string;
  description: string;
  serviceType: string;
}) {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    serviceType,
    description,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: {
      "@type": "Country",
      name: "Deutschland",
    },
    url: absoluteUrl(path),
  };
}

export function creativeWorkSchema({
  path,
  name,
  description,
  keywords,
  sameAs,
}: {
  path: string;
  name: string;
  description: string;
  keywords?: string[];
  sameAs?: string | null;
}) {
  return {
    "@type": "CreativeWork",
    "@id": `${absoluteUrl(path)}#creativework`,
    name,
    description,
    url: absoluteUrl(path),
    creator: [
      { "@id": PERSON_ID },
      { "@id": ORGANIZATION_ID },
    ],
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
    ...(sameAs ? { sameAs } : {}),
  };
}

export function articleSchema({
  path,
  headline,
  description,
  datePublished,
  dateModified,
  articleType = "Article",
}: {
  path: string;
  headline: string;
  description: string;
  datePublished: string;
  dateModified?: string;
  articleType?: "Article" | "TechArticle";
}) {
  return {
    "@type": articleType,
    "@id": `${absoluteUrl(path)}#article`,
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#webpage`,
    },
    datePublished,
    dateModified: dateModified ?? datePublished,
    inLanguage: "de-DE",
    author: { "@id": PERSON_ID },
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function jsonLdGraph(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data);
}
