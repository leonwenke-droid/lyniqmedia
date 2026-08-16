import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageShell from "@/components/PageShell";
import { wissenArticles, wissenIndex } from "@/data/wissen-content";
import {
  breadcrumbListSchema,
  jsonLdGraph,
  jsonLdScript,
  webPageSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: wissenIndex.metaTitle,
  description: wissenIndex.metaDescription,
  path: "/wissen",
  absoluteTitle: true,
});

export default function WissenIndexPage() {
  const schema = jsonLdGraph([
    webPageSchema({
      path: "/wissen",
      name: wissenIndex.h1,
      description: wissenIndex.metaDescription,
      type: "CollectionPage",
    }),
    breadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Wissen", path: "/wissen" },
    ]),
  ]);

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }}
      />
      <div
        style={{
          minHeight: "100vh",
          padding: "140px 56px 80px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
        className="wissen-article"
      >
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Wissen" }]}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 16,
          }}
        >
          <div style={{ width: 32, height: 1, background: "#00c2cb" }} />
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 10,
              letterSpacing: 3,
              color: "#00c2cb",
              textTransform: "uppercase",
            }}
          >
            Wissen
          </span>
        </div>
        <h1
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            fontWeight: 800,
            color: "#f5f9ff",
            letterSpacing: "-0.04em",
            lineHeight: 1.08,
            marginBottom: 20,
          }}
        >
          {wissenIndex.h1}
        </h1>
        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 16,
            fontWeight: 300,
            color: "rgba(245,249,255,0.65)",
            lineHeight: 1.75,
            marginBottom: 20,
          }}
        >
          {wissenIndex.intro}
        </p>
        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 14,
            fontWeight: 300,
            color: "rgba(245,249,255,0.45)",
            lineHeight: 1.7,
            marginBottom: 40,
          }}
        >
          Der{" "}
          <Link href="/blog" style={{ color: "#00c2cb", textDecoration: "none" }}>
            Blog
          </Link>{" "}
          bleibt für aktuelle Beiträge und Praxisnotizen. Leistungen und Cases
          findest du unter{" "}
          <Link
            href="/leistungen"
            style={{ color: "#00c2cb", textDecoration: "none" }}
          >
            Leistungen
          </Link>{" "}
          und{" "}
          <Link
            href="/projekte"
            style={{ color: "#00c2cb", textDecoration: "none" }}
          >
            Projekte
          </Link>
          .
        </p>

        <h2
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "#f5f9ff",
            marginBottom: 16,
          }}
        >
          Cluster: KI-Automatisierung
        </h2>
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 40px" }}>
          {wissenArticles.map((article) => (
            <li key={article.slug} style={{ marginBottom: 14 }}>
              <Link
                href={article.href}
                style={{
                  display: "block",
                  padding: "22px 24px",
                  border: "0.5px solid rgba(0,194,203,0.15)",
                  borderRadius: 10,
                  background: "rgba(8,18,34,0.6)",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <div
                  style={{
                    fontFamily: "Sora, sans-serif",
                    fontWeight: 700,
                    fontSize: 17,
                    color: "#f5f9ff",
                    marginBottom: 8,
                  }}
                >
                  {article.title}
                </div>
                <p
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: 14,
                    fontWeight: 300,
                    color: "rgba(245,249,255,0.55)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {article.excerpt}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: 15,
            fontWeight: 300,
            color: "rgba(245,249,255,0.55)",
            lineHeight: 1.7,
          }}
        >
          Kommerzieller Einstieg:{" "}
          <Link
            href="/leistungen/automatisierung"
            style={{ color: "#00c2cb", textDecoration: "none" }}
          >
            KI-Automatisierung für Unternehmen
          </Link>
        </p>
      </div>
    </PageShell>
  );
}
