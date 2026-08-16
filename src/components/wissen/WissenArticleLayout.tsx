import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageShell from "@/components/PageShell";

const pagePad: CSSProperties = {
  minHeight: "100vh",
  padding: "140px 56px 100px",
  maxWidth: "740px",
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
  fontSize: "clamp(1.85rem, 4.5vw, 2.75rem)",
  fontWeight: 800,
  color: "#f5f9ff",
  letterSpacing: "-0.035em",
  lineHeight: 1.12,
  marginBottom: "20px",
};

const leadStyle: CSSProperties = {
  fontFamily: "DM Sans, sans-serif",
  fontSize: "17px",
  fontWeight: 300,
  color: "rgba(245,249,255,0.7)",
  lineHeight: 1.75,
  marginBottom: "36px",
};

export const wissenH2: CSSProperties = {
  fontFamily: "Sora, sans-serif",
  fontSize: "1.25rem",
  fontWeight: 700,
  color: "#f5f9ff",
  letterSpacing: "-0.02em",
  margin: "48px 0 14px",
  scrollMarginTop: "100px",
};

export const wissenP: CSSProperties = {
  fontFamily: "DM Sans, sans-serif",
  fontSize: "15.5px",
  fontWeight: 300,
  color: "rgba(245,249,255,0.62)",
  lineHeight: 1.8,
  marginBottom: "16px",
};

export const wissenLink: CSSProperties = {
  color: "#00c2cb",
  textDecoration: "none",
};

export const wissenBox: CSSProperties = {
  margin: "28px 0",
  padding: "22px 22px",
  border: "0.5px solid rgba(0,194,203,0.2)",
  borderRadius: 10,
  background: "rgba(0,194,203,0.04)",
};

export const wissenUl: CSSProperties = {
  ...wissenP,
  paddingLeft: "1.2em",
  marginBottom: "20px",
};

type Props = {
  eyebrow?: string;
  h1: string;
  lead: ReactNode;
  crumbs: { label: string; href?: string }[];
  datePublished: string;
  children: ReactNode;
  jsonLd: string;
};

export default function WissenArticleLayout({
  eyebrow = "Wissen",
  h1,
  lead,
  crumbs,
  datePublished,
  children,
  jsonLd,
}: Props) {
  const formatted = new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(datePublished));

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <article style={pagePad} className="wissen-article">
        <Breadcrumbs items={crumbs} />
        <div style={eyebrowRow}>
          <div style={{ width: 32, height: 1, background: "#00c2cb" }} />
          <span style={monoEyebrow}>{eyebrow}</span>
        </div>
        <h1 style={h1Style}>{h1}</h1>
        <p
          style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "10px",
            letterSpacing: "1.5px",
            color: "rgba(245,249,255,0.35)",
            marginBottom: 20,
            textTransform: "uppercase",
          }}
        >
          Veröffentlicht {formatted}
        </p>
        <div style={leadStyle}>{lead}</div>
        {children}

        <footer
          style={{
            marginTop: 56,
            paddingTop: 28,
            borderTop: "0.5px solid rgba(0,194,203,0.12)",
          }}
        >
          <p
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "10px",
              letterSpacing: "2px",
              color: "rgba(0,194,203,0.65)",
              marginBottom: 8,
              textTransform: "uppercase",
            }}
          >
            Autor
          </p>
          <p style={{ ...wissenP, marginBottom: 4 }}>
            <Link href="/ueber-mich" style={wissenLink}>
              Leon Wenke
            </Link>
            {" · "}
            LYNIQ
          </p>
          <p style={{ ...wissenP, fontSize: "14px", marginBottom: 0 }}>
            Gründer & KI-Softwareentwickler — direkte Zusammenarbeit ohne
            Agentur-Overhead.
          </p>
        </footer>
      </article>
    </PageShell>
  );
}

export function WissenCta({
  href = "/kontakt",
  label = "Projekt besprechen →",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <div style={wissenBox}>
      <p style={{ ...wissenP, marginBottom: 14 }}>
        Prozess skizzieren — Antwort direkt von der Entwicklung.
      </p>
      <Link
        href={href}
        style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "12px",
          letterSpacing: "1px",
          color: "#00c2cb",
          textDecoration: "none",
        }}
      >
        {label}
      </Link>
    </div>
  );
}
