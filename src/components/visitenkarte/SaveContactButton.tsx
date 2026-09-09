"use client";

import { EMAIL, PHONE_HREF } from "@/components/visitenkarte/contact";
import { trackGaEvent } from "@/lib/analytics";
import { useState } from "react";

export default function SaveContactButton() {
  const [saved, setSaved] = useState(false);

  function handleSave() {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Wenke;Leon;;;",
      "FN:Leon Wenke",
      "ORG:LYNIQ",
      `TEL;TYPE=CELL:${PHONE_HREF.replace("tel:", "")}`,
      `EMAIL:${EMAIL}`,
      "END:VCARD",
    ].join("\n");
    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Leon Wenke.vcf";
    a.click();
    URL.revokeObjectURL(url);
    trackGaEvent("vcard_save", {
      event_category: "engagement",
      event_label: "visitenkarte",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <button
      type="button"
      onClick={handleSave}
      className="vcard-save"
      style={{
        width: "100%",
        marginTop: "1.5rem",
        padding: 12,
        background: "transparent",
        border: "0.5px solid rgba(255,255,255,0.25)",
        borderRadius: 8,
        color: "#E7ECF3",
        fontSize: 14,
        fontFamily: "inherit",
        fontWeight: 400,
        cursor: "pointer",
        transition: "border-color 0.2s ease, color 0.2s ease",
      }}
    >
      {saved ? "Kontakt gespeichert" : "Kontakt speichern"}
    </button>
  );
}
