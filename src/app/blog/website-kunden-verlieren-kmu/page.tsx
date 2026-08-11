import PageShell from "@/components/PageShell";
import { getPostBySlug } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";
import { LINKEDIN_URL } from "@/lib/social-links";
import type { Metadata } from "next";
import WebsiteKundenVerlierenArticle from "./WebsiteKundenVerlierenArticle";

const SLUG = "website-kunden-verlieren-kmu";
const post = getPostBySlug(SLUG);

/** SEO title can stay punchy; body/list source of truth is MDX frontmatter */
const TITLE = "Website kostet Kunden? 5 Anzeichen für KMU | LYNIQ";
const DESCRIPTION =
  post?.description ??
  "5 Anzeichen, dass Ihre Website Kunden kostet – typische KMU-Probleme in Ostfriesland und konkrete Fixes für Kontakt & Erreichbarkeit.";
const URL = absoluteUrl(`/blog/${SLUG}`);
const DATE = post?.date ?? "2026-07-23";
const HEADLINE =
  post?.title ??
  "5 Anzeichen, dass Ihre Website Kunden kostet – und wie KMU in Ostfriesland das beheben";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    publishedTime: DATE,
    authors: ["Leon Wenke"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: HEADLINE,
  description: DESCRIPTION,
  datePublished: DATE,
  author: {
    "@type": "Person",
    name: "Leon Wenke",
    url: LINKEDIN_URL,
    sameAs: [LINKEDIN_URL],
  },
  publisher: {
    "@type": "Organization",
    name: "LYNIQ",
    url: "https://lyniqmedia.com",
  },
  mainEntityOfPage: URL,
  keywords: (post?.tags ?? []).join(", "),
};

export default function WebsiteKundenVerlierenKmuPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div style={{ background: "#060d18", minHeight: "100vh" }}>
        <WebsiteKundenVerlierenArticle />
      </div>
    </PageShell>
  );
}
