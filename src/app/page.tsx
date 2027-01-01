import type { Metadata } from "next";
import LyniqLockup from "@/components/LyniqLockup";
import MinimalFooter from "@/components/MinimalFooter";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "LYNIQ – Web-Apps und Automatisierungen",
  description:
    "Leon Wenke entwickelt mit LYNIQ Web-Apps, interne Tools, Schnittstellen und Automatisierungen für Unternehmen und Organisationen.",
  path: "/",
  absoluteTitle: true,
});

const EMAIL = "leon.wenke@lyniqmedia.com";

export default function Home() {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        background: "#060d18",
        fontFamily: "var(--font-dm-sans), DM Sans, sans-serif",
      }}
    >
      <main
        id="main-content"
        style={{
          flex: "1 1 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "48px 24px",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "inherit" }} aria-label="LYNIQ">
          <LyniqLockup size={56} priority />
        </h1>

        <div
          style={{
            marginTop: 40,
            maxWidth: 620,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 12px",
              borderRadius: 999,
              border: "0.5px solid rgba(0,194,203,0.35)",
              color: "#00c2cb",
              fontFamily: "var(--font-mono), monospace",
              fontSize: 11.5,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#00c2cb",
                boxShadow: "0 0 8px rgba(0,194,203,0.7)",
              }}
            />
            Leon Wenke
          </span>
          <h2 style={{ margin: 0, fontSize: "clamp(28px, 5vw, 42px)", lineHeight: 1.15, fontWeight: 600, color: "#f5f9ff" }}>
            Web-Apps und Automatisierungen für Unternehmen und Organisationen
          </h2>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "rgba(245,249,255,0.78)" }}>
            Ich bin Leon Wenke. Ich entwickle Web-Apps und interne Tools, verbinde bestehende Systeme über Schnittstellen und automatisiere wiederkehrende Abläufe. Auch einzelne, klar abgegrenzte Aufgaben übernehme ich, zum Beispiel Fehlerbehebungen, die Aufbereitung von Excel-Daten oder Erweiterungen bestehender React- und Next.js-Projekte.
          </p>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "rgba(245,249,255,0.78)" }}>
            Quorum entwickle ich allein und baue es laufend nach den Bedürfnissen unserer Arbeit im Bundessprecherteam des BFD weiter, etwa für Sitzungen, Aufgaben und Protokolle.
          </p>
          <p style={{ margin: 0, fontSize: 16, lineHeight: 1.65, color: "rgba(245,249,255,0.78)" }}>
            Beschreiben Sie mir kurz Ihre Aufgabe. Bevor ich anfange, halten wir Umfang und Preis gemeinsam fest.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 10 }}>
            <a href={`mailto:${EMAIL}`} style={{ padding: "12px 18px", borderRadius: 8, background: "#00c2cb", color: "#060d18", textDecoration: "none", fontWeight: 600 }}>
              Aufgabe per E-Mail schildern
            </a>
            <a href="/portfolio" style={{ padding: "12px 18px", borderRadius: 8, border: "1px solid rgba(245,249,255,0.4)", color: "#f5f9ff", textDecoration: "none" }}>
              Portfolio ansehen
            </a>
          </div>
          <a
            href={`mailto:${EMAIL}`}
            style={{
              marginTop: 6,
              color: "rgba(245,249,255,0.85)",
              fontSize: 14,
              textDecoration: "none",
              borderBottom: "0.5px solid rgba(245,249,255,0.3)",
              paddingBottom: 2,
            }}
          >
            {EMAIL}
          </a>
        </div>
      </main>
      <MinimalFooter />
    </div>
  );
}
