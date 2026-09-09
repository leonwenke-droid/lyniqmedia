"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useId } from "react";

/* --------------------------------------------------------------------------
 * Editierbarer Inhalt — hier Texte / Link anpassen.
 * Reiner Hinweis-Banner (Übergang Agentur -> AI Venture Studio).
 * Verändert KEINE bestehenden Inhalte, greift NICHT in <head>/Meta ein.
 * ------------------------------------------------------------------------ */
const NOTICE = {
  headline: "LYNIQ befindet sich aktuell im Aufbau eines neuen Modells.",
  subline:
    "Wir testen gerade unseren Übergang zum AI Venture Studio. Diese Seite spiegelt noch unser altes Angebot – mehr dazu in Kürze.",
  toggleLabel: "Was heißt das?",
  contactLabel: "Kontakt",
  contactHref: "/kontakt",
} as const;

// Kurzerklärung im ausklappbaren Bereich.
const STUDIO_INTRO =
  "Ein Venture Studio baut systematisch eigene Unternehmen nach einem festen Prozess – statt einzelner Kundenprojekte.";

// 7 Phasen: nur Name + 3–5 Wörter, keine Zahlen/Ziele/internen Metriken.
const PHASES = [
  { name: "Discover", note: "Probleme in B2B-Nischen" },
  { name: "Validate", note: "Nachfrage echt prüfen" },
  { name: "Pre-Sell", note: "Vor dem Bau verkaufen" },
  { name: "Build", note: "AI-native Produkte bauen" },
  { name: "Retain", note: "Kunden langfristig binden" },
  { name: "Scale", note: "Wachstum systematisch ausbauen" },
  { name: "Spin-Out", note: "Eigenständig ausgründen" },
] as const;

// Bei Textänderung Version hochzählen, damit der Hinweis erneut erscheint.
const STORAGE_KEY = "lyniq_transition_notice_dismissed_v1";

const ACCENT = "#00c2cb";

export default function TransitionNotice() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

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

  if (pathname === "/visitenkarte" || !visible) return null;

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
          flexDirection: "column",
          fontFamily: "var(--font-dm-sans), DM Sans, sans-serif",
        }}
      >
        {/* Kopfzeile */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
          <span
            aria-hidden="true"
            style={{
              marginTop: 6,
              flex: "0 0 auto",
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: ACCENT,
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
                    style={{
                      color: ACCENT,
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {NOTICE.contactLabel}
                  </Link>
                </>
              ) : null}
            </p>

            {/* Toggle */}
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls={panelId}
              className="transition-notice-toggle"
              style={{
                marginTop: 10,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "transparent",
                border: "0.5px solid rgba(0, 194, 203, 0.35)",
                color: ACCENT,
                borderRadius: 999,
                padding: "5px 12px",
                fontFamily: "inherit",
                fontSize: 12.5,
                fontWeight: 500,
                lineHeight: 1,
                cursor: "pointer",
                transition: "background 0.2s ease, border-color 0.2s ease",
              }}
            >
              {NOTICE.toggleLabel}
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                style={{
                  transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.3s ease",
                }}
              >
                <path
                  d="M6 9l6 6 6-6"
                  stroke={ACCENT}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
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

        {/* Ausklappbarer Bereich — sanftes Ein-/Ausblenden, kein Modal, kein Scroll-Jack */}
        <div
          id={panelId}
          aria-hidden={!expanded}
          style={{
            overflow: "hidden",
            maxHeight: expanded ? 320 : 0,
            opacity: expanded ? 1 : 0,
            marginTop: expanded ? 14 : 0,
            transition:
              "max-height 0.35s ease, opacity 0.28s ease, margin-top 0.35s ease",
          }}
        >
          <div
            style={{
              paddingTop: 14,
              borderTop: "0.5px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <p
              style={{
                margin: "0 0 14px",
                fontSize: 12.5,
                lineHeight: 1.55,
                color: "rgba(245, 249, 255, 0.6)",
              }}
            >
              {STUDIO_INTRO}
            </p>

            {/* Horizontale 7-Phasen-Visualisierung */}
            <ol
              className="transition-notice-phases"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 4,
                margin: 0,
                padding: "2px 0 4px",
                listStyle: "none",
                overflowX: "auto",
                WebkitOverflowScrolling: "touch",
              }}
            >
              {PHASES.map((phase, i) => (
                <li
                  key={phase.name}
                  style={{ display: "flex", alignItems: "flex-start" }}
                >
                  <div
                    className="transition-notice-phase"
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      gap: 6,
                      minWidth: 96,
                      maxWidth: 120,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        border: "1px solid rgba(0, 194, 203, 0.5)",
                        color: ACCENT,
                        fontSize: 11,
                        fontWeight: 600,
                        fontFamily: "var(--font-mono), monospace",
                      }}
                    >
                      {i + 1}
                    </span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "rgba(245, 249, 255, 0.9)",
                      }}
                    >
                      {phase.name}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        lineHeight: 1.4,
                        color: "rgba(245, 249, 255, 0.5)",
                      }}
                    >
                      {phase.note}
                    </span>
                  </div>
                  {i < PHASES.length - 1 ? (
                    <span
                      aria-hidden="true"
                      style={{
                        alignSelf: "center",
                        margin: "0 2px",
                        color: "rgba(0, 194, 203, 0.45)",
                        fontSize: 14,
                        flex: "0 0 auto",
                      }}
                    >
                      →
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Hover-States ohne neues Design-System (nur diese Komponente) */}
      <style>{`
        .transition-notice-toggle:hover {
          background: rgba(0, 194, 203, 0.1);
          border-color: rgba(0, 194, 203, 0.6);
        }
        .transition-notice-phase:hover span:first-child {
          border-color: rgba(0, 194, 203, 0.9);
          box-shadow: 0 0 10px rgba(0, 194, 203, 0.35);
        }
        .transition-notice-phases::-webkit-scrollbar { height: 4px; }
        .transition-notice-phases::-webkit-scrollbar-thumb {
          background: rgba(0, 194, 203, 0.3); border-radius: 4px;
        }
      `}</style>
    </aside>
  );
}
