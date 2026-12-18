import type { Metadata } from "next";
import LyniqLockup from "@/components/LyniqLockup";
import MinimalFooter from "@/components/MinimalFooter";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "LYNIQ — AI Venture Studio aus Ostfriesland",
  description:
    "LYNIQ wird zum AI Venture Studio: Wir bauen eigene, KI-native Unternehmen für echte Probleme im Mittelstand.",
  path: "/",
  absoluteTitle: true,
});

const EMAIL = "info@lyniqmedia.com";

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
          role="note"
          aria-label="Hinweis zum Unternehmensmodell"
          style={{
            marginTop: 40,
            maxWidth: 460,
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
            Wird zum AI Venture Studio
          </span>
          <p
            style={{
              margin: 0,
              fontSize: 15,
              lineHeight: 1.65,
              color: "rgba(245,249,255,0.62)",
            }}
          >
            LYNIQ baut sich gerade neu auf: Statt Kundenprojekten entwickeln wir
            eigene, KI-native Unternehmen für echte Probleme im Mittelstand.
            Mehr dazu in Kürze.
          </p>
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
