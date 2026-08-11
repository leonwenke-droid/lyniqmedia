import Breadcrumbs from "@/components/Breadcrumbs";
import PageShell from "@/components/PageShell";
import { projectData } from "@/data/project-content";
import { PROJECT_SLUGS } from "@/lib/project-slugs";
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
  title: "Software- & KI-Projekte – Case Studies | LYNIQ",
  description:
    "Case Studies von LYNIQ: LIVE-Kundenprojekte, Eigenprojekte, Demos und Konzepte — transparent gekennzeichnet, mit Problem, Lösung und Ergebnis.",
  path: "/projekte",
  absoluteTitle: true,
});

function statusKind(type: string): "LIVE" | "EIGENPROJEKT" | "KONZEPT" | "DEMO" | "OTHER" {
  if (type.includes("KONZEPT")) return "KONZEPT";
  if (type.includes("DEMO")) return "DEMO";
  if (type.includes("EIGENPROJEKT")) return "EIGENPROJEKT";
  if (type.includes("LIVE")) return "LIVE";
  return "OTHER";
}

function statusHint(kind: ReturnType<typeof statusKind>): string {
  switch (kind) {
    case "LIVE":
      return "Live / produktiv";
    case "EIGENPROJEKT":
      return "Eigenprojekt — keine Kundenreferenz";
    case "KONZEPT":
      return "Konzept — keine Kundenreferenz";
    case "DEMO":
      return "Demo — keine Live-Kundenwebsite";
    default:
      return "";
  }
}

export default function ProjekteIndexPage() {
  const schema = jsonLdGraph([
    webPageSchema({
      path: "/projekte",
      name: "Software- & KI-Projekte",
      description:
        "Übersicht der LYNIQ Case Studies mit transparentem Status.",
      type: "CollectionPage",
    }),
    breadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Projekte", path: "/projekte" },
    ]),
  ]);

  const projects = PROJECT_SLUGS.map((slug) => ({
    slug,
    ...projectData[slug],
    kind: statusKind(projectData[slug].type),
  }));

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
          maxWidth: "960px",
          margin: "0 auto",
        }}
      >
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Projekte" },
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
            Projekte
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
          Software- & KI-Projekte
        </h1>
        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: "16px",
            fontWeight: 300,
            color: "rgba(245,249,255,0.65)",
            lineHeight: 1.75,
            marginBottom: "20px",
          }}
        >
          Case Studies aus Gastronomie, SaaS, KI-Analyse, Automatisierung und
          Bildung. LIVE-Projekte sind produktiv im Einsatz; Eigenprojekte,
          Demos und Konzepte sind transparent gekennzeichnet und keine
          Kundenreferenzen.
        </p>
        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: "15px",
            fontWeight: 300,
            color: "rgba(245,249,255,0.5)",
            lineHeight: 1.7,
            marginBottom: "40px",
          }}
        >
          Typische Problemfelder: digitale Bestellprozesse, interne Organisation,
          Lead-Qualifizierung, Lernplattformen und KI-gestützte Auswertung.{" "}
          <Link href="/leistungen" style={{ color: "#00c2cb", textDecoration: "none" }}>
            Zu den Leistungen
          </Link>
        </p>

        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 48px" }}>
          {projects.map((project) => (
            <li key={project.slug} style={{ marginBottom: 14 }}>
              <Link
                href={`/projekte/${project.slug}`}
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
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "10px",
                    letterSpacing: "1.5px",
                    color: "rgba(0,194,203,0.75)",
                    marginBottom: 8,
                    textTransform: "uppercase",
                  }}
                >
                  {project.type}
                  {statusHint(project.kind) ? ` · ${statusHint(project.kind)}` : ""}
                </div>
                <div
                  style={{
                    fontFamily: "Sora, sans-serif",
                    fontWeight: 700,
                    fontSize: "18px",
                    color: "#f5f9ff",
                    marginBottom: 8,
                  }}
                >
                  {project.name}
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
                  {project.description.length > 220
                    ? `${project.description.slice(0, 220).trim()}…`
                    : project.description}
                </p>
                <div
                  style={{
                    marginTop: 12,
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "10px",
                    letterSpacing: "1px",
                    color: "rgba(245,249,255,0.35)",
                  }}
                >
                  {project.duration} · {project.stack}
                </div>
              </Link>
            </li>
          ))}
        </ul>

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
          {"// Projekt besprechen →"}
        </Link>
      </div>
    </PageShell>
  );
}
