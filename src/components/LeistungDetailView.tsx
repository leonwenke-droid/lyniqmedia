import type { CSSProperties } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageShell from "@/components/PageShell";
import {
  leistungList,
  type LeistungPage,
  type LeistungSlug,
} from "@/data/leistungen-content";
import {
  breadcrumbListSchema,
  jsonLdGraph,
  jsonLdScript,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";

const pagePad: CSSProperties = {
  minHeight: "100vh",
  padding: "140px 56px 80px",
  maxWidth: "900px",
  margin: "0 auto",
};

const eyebrowRow: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  marginBottom: "16px",
};

const monoEyebrow: CSSProperties = {
  fontFamily: "JetBrains Mono, monospace",
  fontSize: "10px",
  letterSpacing: "3px",
  color: "#00c2cb",
  textTransform: "uppercase",
};

const h1Style: CSSProperties = {
  fontFamily: "Sora, sans-serif",
  fontSize: "clamp(2rem, 5vw, 3.5rem)",
  fontWeight: 800,
  color: "#f5f9ff",
  letterSpacing: "-0.04em",
  lineHeight: 1.05,
  marginBottom: "20px",
};

const bodyStyle: CSSProperties = {
  fontFamily: "DM Sans, sans-serif",
  fontSize: "16px",
  fontWeight: 300,
  color: "rgba(245,249,255,0.65)",
  lineHeight: 1.75,
  marginBottom: "28px",
};

const h2Style: CSSProperties = {
  fontFamily: "Sora, sans-serif",
  fontSize: "1.35rem",
  fontWeight: 700,
  color: "#f5f9ff",
  letterSpacing: "-0.02em",
  margin: "40px 0 12px",
};

const linkStyle: CSSProperties = {
  color: "#00c2cb",
  textDecoration: "none",
};

const cardStyle: CSSProperties = {
  display: "block",
  padding: "18px 20px",
  marginBottom: "12px",
  border: "0.5px solid rgba(0,194,203,0.15)",
  borderRadius: "10px",
  background: "rgba(8,18,34,0.6)",
  textDecoration: "none",
  color: "inherit",
};

export function leistungMetadata(page: LeistungPage): Metadata {
  return buildPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.href,
    absoluteTitle: true,
  });
}

export function LeistungDetailView({ page }: { page: LeistungPage }) {
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Leistungen", href: "/leistungen" },
    { label: page.navLabel },
  ];

  const schema = jsonLdGraph([
    webPageSchema({
      path: page.href,
      name: page.h1,
      description: page.metaDescription,
    }),
    serviceSchema({
      path: page.href,
      name: page.title,
      description: page.metaDescription,
      serviceType: page.serviceType,
    }),
    breadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Leistungen", path: "/leistungen" },
      { name: page.navLabel, path: page.href },
    ]),
  ]);

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }}
      />
      <div style={pagePad} className="leistung-page">
        <Breadcrumbs items={crumbs} />
        <div style={eyebrowRow}>
          <div style={{ width: 32, height: 1, background: "#00c2cb" }} />
          <span style={monoEyebrow}>Leistungen</span>
        </div>
        <h1 style={h1Style}>{page.h1}</h1>
        <p style={bodyStyle}>{page.intro}</p>

        {page.sections.map((section) => (
          <section key={section.heading}>
            <h2 style={h2Style}>{section.heading}</h2>
            <p style={{ ...bodyStyle, marginBottom: 8 }}>{section.body}</p>
          </section>
        ))}

        <h2 style={h2Style}>Relevante Projekte</h2>
        <p style={{ ...bodyStyle, marginBottom: 16 }}>
          Statusangaben stammen aus den jeweiligen Case Studies — Konzept und
          Demo sind klar gekennzeichnet.
        </p>
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px" }}>
          {page.projects.map((project) => (
            <li key={project.slug}>
              <Link href={`/projekte/${project.slug}`} style={cardStyle}>
                <div
                  style={{
                    fontFamily: "Sora, sans-serif",
                    fontWeight: 700,
                    fontSize: "15px",
                    color: "#f5f9ff",
                    marginBottom: 4,
                  }}
                >
                  {project.label}
                </div>
                {project.note ? (
                  <div
                    style={{
                      fontFamily: "JetBrains Mono, monospace",
                      fontSize: "10px",
                      letterSpacing: "1px",
                      color: "rgba(0,194,203,0.7)",
                    }}
                  >
                    {project.note}
                  </div>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>

        <h2 style={h2Style}>Weiterführend</h2>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 0 40px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {page.relatedLeistungen.map((slug: LeistungSlug) => {
            const related = leistungList.find((l) => l.slug === slug);
            if (!related) return null;
            return (
              <li key={slug}>
                <Link href={related.href} style={linkStyle}>
                  {related.title}
                </Link>
              </li>
            );
          })}
          {page.relatedBlog?.map((item) => (
            <li key={item.href}>
              <Link href={item.href} style={linkStyle}>
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/projekte" style={linkStyle}>
              Alle Projekte & Case Studies
            </Link>
          </li>
        </ul>

        <div
          style={{
            marginTop: 24,
            padding: "28px 24px",
            border: "0.5px solid rgba(0,194,203,0.2)",
            borderRadius: 12,
            background: "rgba(0,194,203,0.04)",
          }}
        >
          <p style={{ ...bodyStyle, marginBottom: 16 }}>
            Projekt skizzieren — Antwort direkt von der Entwicklung.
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
            {"// Projekt starten →"}
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

export default LeistungDetailView;
