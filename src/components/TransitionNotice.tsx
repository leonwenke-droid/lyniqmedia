"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/* --------------------------------------------------------------------------
 * Editierbarer Inhalt — hier Texte / Link anpassen.
 * Reiner Hinweis-Banner (Übergang Agentur -> AI Venture Studio).
 * Verändert KEINE bestehenden Inhalte, greift NICHT in <head>/Meta ein.
 * ------------------------------------------------------------------------ */
const NOTICE = {
  headline: "LYNIQ befindet sich aktuell im Aufbau eines neuen Modells.",
  subline:
    "Wir testen gerade unseren Übergang zum AI Venture Studio. Diese Seite spiegelt noch unser altes Angebot – mehr dazu in Kürze.",
  contactLabel: "Kontakt",
  contactHref: "/kontakt",
} as const;

// Bei Textänderung Version hochzählen, damit der Hinweis erneut erscheint.
const STORAGE_KEY = "lyniq_transition_notice_dismissed_v1";

export default function TransitionNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(window.localStorage.getItem(STORAGE_KEY) !== "true");
    } catch {
      // localStorage nicht verfügbar (Privatmodus o.ä.) -> Banner trotzdem zeigen
      setVisible(true);
    }
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // ignorieren
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Hinweis zum Unternehmensmodell"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 8000,
        display: "flex",
        justifyContent: "center",
        padding: "0 12px calc(12px + env(safe-area-inset-bottom, 0px))",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          pointerEvents: "auto",
          width: "100%",
          maxWidth: 920,
          background: "rgba(6, 13, 24, 0.94)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "0.5px solid rgba(0, 194, 203, 0.22)",
          borderRadius: 12,
          padding: "14px 16px 14px 18px",
          boxShadow:
            "0 12px 40px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.04) inset",
          display: "flex",
          alignItems: "flex-start",
          gap: 14,
          fontFamily: "var(--font-dm-sans), DM Sans, sans-serif",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            marginTop: 6,
            flex: "0 0 auto",
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#00c2cb",
            boxShadow: "0 0 10px rgba(0, 194, 203, 0.7)",
          }}
        />
        <div style={{ flex: "1 1 auto", minWidth: 0 }}>
          <p
            style={{
              margin: 0,
              fontSize: 14,
              fontWeight: 600,
              lineHeight: 1.45,
              color: "rgba(245, 249, 255, 0.92)",
            }}
          >
            {NOTICE.headline}
          </p>
          <p
            style={{
              margin: "4px 0 0",
              fontSize: 13,
              lineHeight: 1.55,
              color: "rgba(245, 249, 255, 0.62)",
            }}
          >
            {NOTICE.subline}
            {NOTICE.contactHref ? (
              <>
                {" "}
                <Link
                  href={NOTICE.contactHref}
                  style={{ color: "#00c2cb", fontWeight: 500, whiteSpace: "nowrap" }}
                >
                  {NOTICE.contactLabel}
                </Link>
              </>
            ) : null}
          </p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Hinweis schließen"
          style={{
            flex: "0 0 auto",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 32,
            height: 32,
            marginTop: -2,
            marginRight: -4,
            borderRadius: 8,
            border: "none",
            background: "transparent",
            color: "rgba(245, 249, 255, 0.55)",
            fontSize: 20,
            lineHeight: 1,
            cursor: "pointer",
          }}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </aside>
  );
}
