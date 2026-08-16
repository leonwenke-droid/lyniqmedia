import { getAllPosts } from "@/lib/blog";
import { PROJECT_SLUGS } from "@/lib/project-slugs";
import { SITE_URL } from "@/lib/seo";
import { wissenArticles } from "@/data/wissen-content";
import { MetadataRoute } from "next";

/** Absolute sitemap URL — always a single expression, trimmed, no stray whitespace. */
function loc(path = ""): string {
  return `${SITE_URL}${path ? `/${path.replace(/^\/+/, "")}` : ""}`.trim();
}

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  opts?: {
    lastModified?: Date;
    changeFrequency?: Entry["changeFrequency"];
    priority?: number;
  },
): Entry {
  return {
    url: loc(path),
    ...(opts?.lastModified ? { lastModified: opts.lastModified } : {}),
    ...(opts?.changeFrequency
      ? { changeFrequency: opts.changeFrequency }
      : {}),
    ...(opts?.priority !== undefined ? { priority: opts.priority } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts = getAllPosts();

  return [
    entry("", { changeFrequency: "weekly", priority: 1.0 }),
    entry("leistungen", { changeFrequency: "monthly", priority: 0.9 }),
    entry("leistungen/ki-software", {
      changeFrequency: "monthly",
      priority: 0.85,
    }),
    entry("leistungen/web-saas", { changeFrequency: "monthly", priority: 0.85 }),
    entry("leistungen/automatisierung", {
      changeFrequency: "monthly",
      priority: 0.85,
    }),
    entry("leistungen/mvp-entwicklung", {
      changeFrequency: "monthly",
      priority: 0.85,
    }),
    entry("projekte", { changeFrequency: "weekly", priority: 0.85 }),
    ...PROJECT_SLUGS.map((slug) =>
      entry(`projekte/${slug}`, {
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    entry("wissen", { changeFrequency: "weekly", priority: 0.75 }),
    ...wissenArticles.map((article) =>
      entry(article.href.replace(/^\//, ""), {
        lastModified: new Date(article.datePublished),
        changeFrequency: "monthly",
        priority: 0.7,
      }),
    ),
    entry("gastronomie", { changeFrequency: "monthly", priority: 0.8 }),
    entry("ueber-mich", { changeFrequency: "monthly", priority: 0.8 }),
    entry("zertifikate", { changeFrequency: "yearly", priority: 0.4 }),
    entry("kontakt", { changeFrequency: "monthly", priority: 0.7 }),
    entry("blog", {
      ...(blogPosts[0] ? { lastModified: new Date(blogPosts[0].date) } : {}),
      changeFrequency: "weekly",
      priority: 0.7,
    }),
    ...blogPosts.map((post) =>
      entry(`blog/${post.slug}`, {
        lastModified: new Date(post.date),
        changeFrequency: "monthly",
        priority: 0.6,
      }),
    ),
  ];
}
