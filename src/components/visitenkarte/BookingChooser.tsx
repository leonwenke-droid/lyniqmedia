"use client";

import { Mail, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import {
  BOOKING_EMAIL_HREF,
  BOOKING_WHATSAPP_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
} from "@/components/visitenkarte/contact";

const optionStyle = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "12px 14px",
  borderRadius: 8,
  border: "0.5px solid rgba(255,255,255,0.12)",
  background: "transparent",
  color: "#C7CEDB",
  textDecoration: "none",
} as const;

export default function BookingChooser() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  function openDialog() {
    dialogRef.current?.showModal();
  }

  function closeDialog() {
    dialogRef.current?.close();
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    function onBackdropClick(event: MouseEvent) {
      if (event.target === dialog) closeDialog();
    }

    dialog.addEventListener("click", onBackdropClick);
    return () => dialog.removeEventListener("click", onBackdropClick);
  }, []);

  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <button
        type="button"
        className="vcard-cta"
        onClick={openDialog}
        style={{
          display: "block",
          width: "100%",
          padding: 13,
          background: "rgba(183,201,168,0.12)",
          border: "0.5px solid rgba(183,201,168,0.35)",
          borderRadius: 8,
          color: "#D9E5CE",
          fontSize: 14,
          fontWeight: 500,
          fontFamily: "inherit",
          cursor: "pointer",
          transition: "background 0.2s ease, border-color 0.2s ease",
        }}
      >
        Fachgespräch vereinbaren
      </button>

      <dialog
        ref={dialogRef}
        className="vcard-booking-dialog"
        aria-labelledby={titleId}
      >
        <div
          style={{
            width: "min(340px, calc(100vw - 48px))",
            background: "#0B1220",
            border: "0.5px solid rgba(255,255,255,0.12)",
            borderRadius: 16,
            padding: "1.25rem 1.25rem 1.35rem",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 12,
              marginBottom: 16,
            }}
          >
            <p
              id={titleId}
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 500,
                color: "#FFFFFF",
                lineHeight: 1.4,
              }}
            >
              Wie möchtest du das Gespräch führen?
            </p>
            <button
              type="button"
              onClick={closeDialog}
              aria-label="Schließen"
              style={{
                flexShrink: 0,
                width: 28,
                height: 28,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "-4px -6px 0 0",
                background: "transparent",
                border: "none",
                color: "#8A96AC",
                cursor: "pointer",
                borderRadius: 6,
              }}
            >
              <X size={16} strokeWidth={1.75} />
            </button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <a className="vcard-booking-option" href={PHONE_HREF} style={optionStyle}>
              <Phone
                size={17}
                strokeWidth={1.6}
                color="#6B7690"
                aria-hidden
                style={{ flexShrink: 0 }}
              />
              <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: 14, color: "#E7ECF3" }}>
                  Telefon anrufen
                </span>
                <span style={{ fontSize: 12, color: "#8A96AC" }}>
                  {PHONE_DISPLAY}
                </span>
              </span>
            </a>

            <a
              className="vcard-booking-option"
              href={BOOKING_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              style={optionStyle}
            >
              <MessageCircle
                size={17}
                strokeWidth={1.6}
                color="#6B7690"
                aria-hidden
                style={{ flexShrink: 0 }}
              />
              <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: 14, color: "#E7ECF3" }}>
                  WhatsApp schreiben
                </span>
                <span style={{ fontSize: 12, color: "#8A96AC" }}>
                  Vorgefertigte Nachricht
                </span>
              </span>
            </a>

            <a
              className="vcard-booking-option"
              href={BOOKING_EMAIL_HREF}
              style={optionStyle}
            >
              <Mail
                size={17}
                strokeWidth={1.6}
                color="#6B7690"
                aria-hidden
                style={{ flexShrink: 0 }}
              />
              <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: 14, color: "#E7ECF3" }}>
                  E-Mail schreiben
                </span>
                <span style={{ fontSize: 12, color: "#8A96AC" }}>
                  Vorgefertigter Entwurf
                </span>
              </span>
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
