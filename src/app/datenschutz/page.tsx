import LegalLayout, { LegalParagraphs } from "@/components/LegalLayout";
import PageShell from "@/components/PageShell";

export const metadata = {
  title: "Datenschutz",
  robots: { index: false },
};

const LAST_UPDATED = "18. Dezember 2026";

const sections = [
  {
    id: "verantwortlicher",
    title: "1. Verantwortlicher",
    content: (
      <LegalParagraphs content="Leon Wenke, LYNIQ Media, Alte Poststraße 17a, 26835 Holtland. E-Mail: info@lyniqmedia.com" />
    ),
  },
  {
    id: "allgemeines",
    title: "2. Allgemeines",
    content: (
      <LegalParagraphs content="Wir verarbeiten personenbezogene Daten nur, soweit dies zur Bereitstellung der Website und zur Bearbeitung von Anfragen erforderlich ist oder soweit Sie eingewilligt haben. Rechtsgrundlagen: Art. 6 Abs. 1 lit. a (Einwilligung), lit. b (Vertrag/vorvertraglich), lit. f (berechtigtes Interesse) DSGVO." />
    ),
  },
  {
    id: "hosting",
    title: "3. Hosting",
    content: (
      <LegalParagraphs content="Gehostet bei Vercel Inc.; Ausführung in der Region Frankfurt (eu-central-1, Deutschland). AVV vorhanden. Technisch notwendige Server-Logs (IP, Zeit, Ressource, Browsertyp). Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO." />
    ),
  },
  {
    id: "kontakt",
    title: "4. Kontaktaufnahme",
    content: (
      <LegalParagraphs
        content={[
          "Wenn Sie uns per E-Mail, Telefon oder WhatsApp kontaktieren, verarbeiten wir die von Ihnen übermittelten Daten (z. B. Name, Kontaktdaten, Inhalt der Nachricht) zur Bearbeitung Ihrer Anfrage.",
          "Rechtsgrundlage: Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Anfrage) bzw. lit. f DSGVO (berechtigtes Interesse an der Beantwortung). Die Daten werden gelöscht, sobald die Anfrage erledigt ist, soweit keine gesetzlichen Aufbewahrungspflichten bestehen.",
          "Bei Kontakt über WhatsApp gelten zusätzlich die Datenschutzbestimmungen der WhatsApp Ireland Limited; dabei kann eine Übermittlung in Drittländer (u. a. USA) erfolgen.",
        ]}
      />
    ),
  },
  {
    id: "schriftarten",
    title: "5. Schriftarten",
    content: (
      <LegalParagraphs content="Lokal vom Server ausgeliefert (self-hosted via next/font). Keine Verbindung zu Drittservern beim Laden." />
    ),
  },
  {
    id: "cookies",
    title: "6. Cookies und Einwilligung",
    content: (
      <LegalParagraphs
        content={[
          "Diese Website verwendet technisch notwendige Cookies sowie — nach Ihrer Einwilligung — Cookies für Webanalyse (siehe Ziff. 7).",
          "Beim ersten Besuch erhalten Sie ein Einwilligungsbanner, über das Sie nicht notwendige Cookies akzeptieren oder ablehnen können. Ihre Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen (Link „Cookie-Einstellungen“ im Footer).",
          "Rechtsgrundlage für nicht notwendige Cookies: Art. 6 Abs. 1 lit. a DSGVO i. V. m. § 25 Abs. 1 TDDDG.",
        ]}
      />
    ),
  },
  {
    id: "google-analytics",
    title: "7. Webanalyse mit Google Analytics",
    content: (
      <LegalParagraphs
        content={[
          "Diese Website nutzt Google Analytics, einen Dienst der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland). Google Analytics verwendet Cookies, die eine Analyse der Nutzung der Website ermöglichen (z. B. Seitenaufrufe, Verweildauer, Herkunft der Zugriffe). Die so erzeugten Informationen können an Server von Google, auch in den USA, übertragen und dort gespeichert werden.",
          "Die Erfassung erfolgt ausschließlich nach Ihrer ausdrücklichen Einwilligung über das Cookie-Banner. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG.",
          "Bei der Übermittlung in die USA stützen wir uns auf die EU-Standardvertragsklauseln bzw. die Zertifizierung von Google unter dem EU-US Data Privacy Framework. Sie können Ihre Einwilligung jederzeit über die Cookie-Einstellungen widerrufen. IP-Anonymisierung ist aktiviert.",
          "Die Erfassung kann jederzeit über den Link „Cookie-Einstellungen“ im Footer dieser Website widerrufen werden.",
        ]}
      />
    ),
  },
  {
    id: "rechte",
    title: "8. Ihre Rechte",
    content: (
      <LegalParagraphs
        content={[
          "Auskunft (Art. 15), Berichtigung (16), Löschung (17), Einschränkung (18), Datenübertragbarkeit (20), Widerspruch (21 DSGVO).",
          "Beschwerderecht bei der Landesbeauftragten für den Datenschutz Niedersachsen (LfD Niedersachsen). Kontakt: info@lyniqmedia.com",
        ]}
      />
    ),
  },
];

export default function Datenschutz() {
  return (
    <PageShell>
      <LegalLayout
        title="Datenschutzerklärung"
        lastUpdated={LAST_UPDATED}
        intro="Informationen zur Verarbeitung personenbezogener Daten auf lyniqmedia.com. Die Website enthält keine Formulare, keine Online-Bezahlung und keine Nutzerkonten."
        sections={sections}
      />
    </PageShell>
  );
}
