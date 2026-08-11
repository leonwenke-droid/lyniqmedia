import type { Metadata } from "next";

export const SITE_URL = "https://lyniqmedia.com";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#leon-wenke`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Use absolute title (no "| LYNIQ" template) when true */
  absoluteTitle?: boolean;
  robots?: Metadata["robots"];
  keywords?: string[];
  openGraphType?: "website" | "article";
};

export function buildPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  robots = { index: true, follow: true },
  keywords,
  openGraphType = "website",
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords ? { keywords } : {}),
    robots,
    alternates: { canonical: url },
    openGraph: {
      type: openGraphType,
      locale: "de_DE",
      url,
      siteName: "LYNIQ",
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
