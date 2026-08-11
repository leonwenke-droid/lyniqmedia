import Breadcrumbs from "@/components/Breadcrumbs";
import PageShell from "@/components/PageShell";
import {
  leistungList,
  leistungenIndex,
} from "@/data/leistungen-content";
import {
  breadcrumbListSchema,
  jsonLdGraph,
  jsonLdScript,
  webPageSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = buildPageMetadata({
  title: leistungenIndex.metaTitle,
  description: leistungenIndex.metaDescription,
  path: "/leistungen",
  absoluteTitle: true,
});

export default function LeistungenIndexPage() {
  const schema = jsonLdGraph([
    webPageSchema({
      path: "/leistungen",
      name: leistungenIndex.h1,
      description: leistungenIndex.metaDescription,
      type: "CollectionPage",
    }),
    breadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Leistungen", path: "/leistungen" },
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
      >
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Leistungen" },
          ]}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          <div style={{ width: 32, height: 1, background: "#00c2cb" }} />
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#00c2cb",
              textTransform: "uppercase",
            }}
          >
            Leistungen
          </span>
        </div>
        <h1
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            color: "#f5f9ff",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            marginBottom: "20px",
          }}
        >
          {leistungenIndex.h1}
        </h1>
        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: "16px",
            fontWeight: 300,
            color: "rgba(245,249,255,0.65)",
            lineHeight: 1.75,
            marginBottom: "40px",
          }}
        >
          {leistungenIndex.intro}
        </p>

        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 48px" }}>
          {leistungList.map((leistung) => (
            <li key={leistung.slug} style={{ marginBottom: 14 }}>
              <Link
                href={leistung.href}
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
                    fontSize: "17px",
                    color: "#f5f9ff",
                    marginBottom: 8,
                  }}
                >
                  {leistung.title}
                </div>
                <p
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "14px",
                    fontWeight: 300,
                    color: "rgba(245,249,255,0.55)",
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  {leistung.intro}
                </p>
              </Link>
            </li>
          ))}
        </ul>

        <h2
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "1.35rem",
            fontWeight: 700,
            color: "#f5f9ff",
            marginBottom: 12,
          }}
        >
          Proof statt Versprechen
        </h2>
        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: "15px",
            fontWeight: 300,
            color: "rgba(245,249,255,0.6)",
            lineHeight: 1.7,
            marginBottom: 28,
          }}
        >
          Case Studies zu LIVE-, Eigen- und Konzeptprojekten findest du unter{" "}
          <Link href="/projekte" style={{ color: "#00c2cb", textDecoration: "none" }}>
            Projekte
          </Link>
          . Sitz in Ostfriesland (Leer/Holtland), Zusammenarbeit deutschlandweit.
        </p>

        <Link
          href="/kontakt"
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "12px",
            letterSpacing: "1px",
            color: "#00c2cb",
            textDecoration: "none",
          }}
        >
          {"// Projekt anfragen →"}
        </Link>
      </div>
    </PageShell>
  );
}
