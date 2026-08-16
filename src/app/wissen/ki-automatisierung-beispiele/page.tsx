import Link from "next/link";
import type { Metadata } from "next";
import AutomatisierungsMatrixAsset from "@/components/wissen/AutomatisierungsMatrixAsset";
import WissenArticleLayout, {
  WissenCta,
  wissenH2,
  wissenLink,
  wissenP,
  wissenBox,
  wissenUl,
} from "@/components/wissen/WissenArticleLayout";
import { getWissenArticle } from "@/data/wissen-content";
import {
  articleSchema,
  breadcrumbListSchema,
  jsonLdGraph,
  jsonLdScript,
  webPageSchema,
} from "@/lib/schema";
import { buildPageMetadata } from "@/lib/seo";

const meta = getWissenArticle("ki-automatisierung-beispiele")!;

export const metadata: Metadata = buildPageMetadata({
  title: meta.metaTitle,
  description: meta.metaDescription,
  path: meta.href,
  absoluteTitle: true,
  openGraphType: "article",
});

type Process = {
  name: string;
  flow: string;
  needsAi: "nein" | "optional" | "ja";
};

const PROCESSES: { category: string; items: Process[] }[] = [
  {
    category: "Vertrieb",
    items: [
      {
        name: "Lead erfassen",
        flow: "Formular/Mail → Validierung → CRM-Datensatz",
        needsAi: "nein",
      },
      {
        name: "Lead qualifizieren",
        flow: "Rohdaten → Scoring/Intent → Segment + nächster Schritt",
        needsAi: "optional",
      },
      {
        name: "CRM aktualisieren",
        flow: "Ereignis → Feldmapping → Schreibzugriff mit Regeln",
        needsAi: "nein",
      },
      {
        name: "Follow-up vorbereiten",
        flow: "Kontext → Entwurfstext → Freigabe → Versand",
        needsAi: "optional",
      },
    ],
  },
  {
    category: "Kundenservice",
    items: [
      {
        name: "Anfrage klassifizieren",
        flow: "Freitext → Kategorie/Priorität → Routing",
        needsAi: "ja",
      },
      {
        name: "Wissensbasis durchsuchen",
        flow: "Frage → Retrieval → Quellen → Antwortkontext",
        needsAi: "ja",
      },
      {
        name: "Antwort vorbereiten",
        flow: "Kontext + Policy → Entwurf → Human Review",
        needsAi: "ja",
      },
      {
        name: "Eskalation erkennen",
        flow: "Signale (Ton, SLA, Keywords) → Flag → Mensch",
        needsAi: "optional",
      },
    ],
  },
  {
    category: "Administration",
    items: [
      {
        name: "Dokumente auslesen",
        flow: "Upload → Extraktion → strukturierte Felder",
        needsAi: "ja",
      },
      {
        name: "Daten extrahieren & übertragen",
        flow: "Quelle → Mapping → Zielsystem",
        needsAi: "optional",
      },
    ],
  },
  {
    category: "Terminprozesse",
    items: [
      {
        name: "Termin anfragen & qualifizieren",
        flow: "Kanal → Pflichtfragen → Slot-Vorschlag",
        needsAi: "optional",
      },
      {
        name: "Kalender & Bestätigung",
        flow: "Slot → Kalender-API → Bestätigung/Reminder",
        needsAi: "nein",
      },
      {
        name: "Erinnerungen & No-Shows",
        flow: "Zeittrigger → Nachricht → Statusupdate",
        needsAi: "nein",
      },
    ],
  },
  {
    category: "Internes Wissen",
    items: [
      {
        name: "Dokumente indexieren & suchen",
        flow: "Corpus → Embedding/Index → Suche mit Rechten",
        needsAi: "ja",
      },
      {
        name: "Antwort mit Quellen",
        flow: "Frage → RAG → zitierte Passagen → Review",
        needsAi: "ja",
      },
    ],
  },
];

export default function KiAutomatisierungBeispielePage() {
  const schema = jsonLdGraph([
    webPageSchema({
      path: meta.href,
      name: meta.h1,
      description: meta.metaDescription,
    }),
    articleSchema({
      path: meta.href,
      headline: meta.h1,
      description: meta.metaDescription,
      datePublished: meta.datePublished,
      articleType: "Article",
    }),
    breadcrumbListSchema([
      { name: "Home", path: "/" },
      { name: "Wissen", path: "/wissen" },
      { name: "KI-Automatisierung Beispiele", path: meta.href },
    ]),
  ]);

  return (
    <WissenArticleLayout
      h1={meta.h1}
      datePublished={meta.datePublished}
      jsonLd={jsonLdScript(schema)}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Wissen", href: "/wissen" },
        { label: "Beispiele" },
      ]}
      lead={
        <>
          Echte KI-Automatisierung im Unternehmenskontext bedeutet: Ein
          wiederkehrender Geschäftsprozess nimmt Eingaben entgegen, trifft
          (teil-)automatisierte Entscheidungen und schreibt Ergebnisse zurück in
          Systeme — optional mit LLM, oft mit klassischen Regeln. Es geht nicht
          um „ChatGPT nutzen“, sondern um Input → Process → Entscheidung →
          Systemaktion → ggf. Human Review.
        </>
      }
    >
      <nav className="wissen-toc" aria-label="Inhalt">
        <div className="wissen-toc__title">Inhalt</div>
        <ol>
          <li>
            <a href="#prozesse">15 konkrete Prozesse</a>
          </li>
          <li>
            <a href="#braucht-ki">Was braucht überhaupt KI?</a>
          </li>
          <li>
            <a href="#priorisieren">Was zuerst automatisieren?</a>
          </li>
          <li>
            <a href="#nicht">Was man nicht automatisieren sollte</a>
          </li>
          <li>
            <a href="#mvp">Vom Prozess zum MVP</a>
          </li>
        </ol>
      </nav>

      <h2 id="prozesse" style={wissenH2}>
        15 konkrete Prozesse, die sich automatisieren lassen
      </h2>
      <p style={wissenP}>
        Für jeden Prozess: grober Ablauf und ob KI typischerweise nötig,
        optional oder überflüssig ist. „Optional“ heißt: Regeln reichen oft —
        KI hilft bei Freitext und Unschärfe.
      </p>

      {PROCESSES.map((group) => (
        <section key={group.category} style={{ marginBottom: 28 }}>
          <h3
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: 11,
              letterSpacing: 2,
              color: "rgba(0,194,203,0.75)",
              textTransform: "uppercase",
              margin: "28px 0 12px",
            }}
          >
            {group.category}
          </h3>
          <div className="wissen-table-wrap">
            <table className="wissen-table">
              <thead>
                <tr>
                  <th scope="col">Prozess</th>
                  <th scope="col">Input → Process → Action</th>
                  <th scope="col">KI?</th>
                </tr>
              </thead>
              <tbody>
                {group.items.map((item) => (
                  <tr key={item.name}>
                    <td>
                      <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
                        {item.name}
                      </strong>
                    </td>
                    <td>{item.flow}</td>
                    <td>
                      {item.needsAi === "ja"
                        ? "Typisch ja"
                        : item.needsAi === "optional"
                          ? "Optional"
                          : "Meist nein"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <div style={wissenBox}>
        <p style={{ ...wissenP, marginBottom: 0 }}>
          Praxisnahe Agent-/Voice-/WhatsApp-Ketten (Eigenprojekt, keine
          Kundenreferenz):{" "}
          <Link href="/projekte/ai-agenten-kmu" style={wissenLink}>
            AI Agenten für KMU
          </Link>
          . Konzeptseitig verwandt:{" "}
          <Link href="/projekte/fahrschule-lead-system" style={wissenLink}>
            Fahrschule Lead-System
          </Link>
          .
        </p>
      </div>

      <h2 id="braucht-ki" style={wissenH2}>
        Was davon braucht überhaupt KI?
      </h2>
      <p style={wissenP}>
        <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
          Definition:
        </strong>{" "}
        Klassische Automation führt feste Regeln und Schnittstellen aus. KI
        (hier meist LLMs oder Classifier) interpretiert unstrukturierte
        Sprache/Dokumente oder erzeugt Entwürfe. Ein Agent kombiniert Planung,
        Tool-Aufrufe und Zustand über mehrere Schritte.
      </p>
      <ul style={wissenUl}>
        <li>
          Eindeutig regelbasiert (Felder, Status, Zeittrigger) → keine KI
          nötig.
        </li>
        <li>
          Freitext, Anrufe, PDFs, uneinheitliche Formulierungen → KI kann
          helfen.
        </li>
        <li>
          Mehrere Systeme + Entscheidungen + Schleifen → Workflow, ggf. Agent
          mit Guardrails.
        </li>
      </ul>
      <p style={wissenP}>
        Mehr zu Kostentreibern dieser Architekturentscheidung:{" "}
        <Link href="/wissen/ki-automatisierung-kosten" style={wissenLink}>
          Was kostet KI-Automatisierung?
        </Link>
      </p>

      <h2 id="priorisieren" style={wissenH2}>
        Welche Prozesse sollte man zuerst automatisieren?
      </h2>
      <p style={wissenP}>Decision Framework — grob gewichten:</p>
      <ul style={wissenUl}>
        <li>Häufigkeit</li>
        <li>manueller Zeitaufwand pro Fall</li>
        <li>Standardisierbarkeit</li>
        <li>Datenverfügbarkeit</li>
        <li>Fehlerrisiko / Schaden bei Fehlern</li>
        <li>Integrationsaufwand</li>
        <li>wirtschaftlicher Nutzen (Zeit, Fehler, Durchlauf)</li>
      </ul>

      <AutomatisierungsMatrixAsset />

      <h2 id="nicht" style={wissenH2}>
        Welche Prozesse sollte man NICHT automatisieren?
      </h2>
      <ul style={wissenUl}>
        <li>Einzelfälle mit hohem Ermessensspielraum und Haftung</li>
        <li>Prozesse, die sich wöchentlich inhaltlich neu erfinden</li>
        <li>Abläufe ohne stabile Daten oder ohne Systemzugriff</li>
        <li>
          „Alles mit einem Agenten“ ohne messbaren Engpass — Scope-Explosion
        </li>
        <li>
          Kundenkommunikation, bei der Marke und Empathie den Kern ausmachen und
          Fehler teuer sind — höchstens Assistenz
        </li>
      </ul>

      <h2 id="mvp" style={wissenH2}>
        Vom Prozess zum MVP
      </h2>
      <p style={wissenP}>
        Einen Engpass wählen, End-to-End schmal bauen, mit echten Fällen
        validieren, dann erweitern. Leistungsseite:{" "}
        <Link href="/leistungen/automatisierung" style={wissenLink}>
          KI-Automatisierung
        </Link>
        . Schneller erster Schnitt:{" "}
        <Link href="/leistungen/mvp-entwicklung" style={wissenLink}>
          MVP-Entwicklung
        </Link>
        .
      </p>

      <WissenCta />
    </WissenArticleLayout>
  );
}
