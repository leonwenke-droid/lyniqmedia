"use client";

import Link from "next/link";
import { CONSENT_KEY } from "@/lib/consent";

const linkStyle = {
  color: "rgba(245,249,255,0.45)",
  fontSize: 12,
  textDecoration: "none",
  background: "none",
  border: "none",
  padding: 0,
  cursor: "pointer",
  fontFamily: "inherit",
} as const;

export default function MinimalFooter() {
  return (
    <footer
      style={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "8px 20px",
        padding: "24px 16px calc(24px + env(safe-area-inset-bottom, 0px))",
        fontFamily: "var(--font-dm-sans), DM Sans, sans-serif",
      }}
    >
      <span style={{ ...linkStyle, cursor: "default" }}>
        © {new Date().getFullYear()} LYNIQ
      </span>
      <Link href="/impressum" style={linkStyle} className="minimal-footer-link">
        Impressum
      </Link>
      <Link href="/datenschutz" style={linkStyle} className="minimal-footer-link">
        Datenschutz
      </Link>
      <button
        type="button"
        style={linkStyle}
        className="minimal-footer-link"
        onClick={() => {
          localStorage.removeItem(CONSENT_KEY);
          window.location.reload();
        }}
      >
        Cookie-Einstellungen
      </button>
      <style>{`.minimal-footer-link:hover{color:rgba(245,249,255,0.85)!important}`}</style>
    </footer>
  );
}
