import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { CERTIFICATES } from "@/lib/certificates";

export const metadata: Metadata = {
  title: "KI-Zertifizierungen — Anthropic",
  description:
    "Anthropic Certificates of Completion von Leon Wenke — Claude API, Claude Code, MCP, Claude 101, AI Fluency.",
  alternates: { canonical: "https://lyniqmedia.com/zertifikate" },
  openGraph: { url: "https://lyniqmedia.com/zertifikate" },
};

export default function ZertifikatePage() {
  return (
    <PageShell>
      <div
        style={{
          minHeight: "100vh",
          padding: "140px 56px 80px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          <div style={{ width: "32px", height: "1px", background: "#00c2cb" }} />
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#00c2cb",
              textTransform: "uppercase",
            }}
          >
            Zertifikate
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
            marginBottom: "12px",
          }}
        >
          KI-Zertifizierungen
        </h1>

        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: "15px",
            fontWeight: 300,
            color: "rgba(245,249,255,0.45)",
            lineHeight: 1.7,
            marginBottom: "40px",
            maxWidth: "48ch",
          }}
        >
          Anthropic · Certificate of Completion — Leon Wenke.
        </p>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {CERTIFICATES.map((cert) => (
            <li key={cert.href}>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                  padding: "20px 24px",
                  background: "rgba(10,21,37,0.6)",
                  border: "0.5px solid rgba(0,194,203,0.08)",
                  borderRadius: "8px",
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "16px",
                    fontWeight: 300,
                    color: "rgba(245,249,255,0.75)",
                    lineHeight: 1.4,
                  }}
                >
                  {cert.title}
                </span>
                <span
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "9px",
                    letterSpacing: "1px",
                    color: "rgba(245,249,255,0.25)",
                    flexShrink: 0,
                  }}
                >
                  PDF
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
