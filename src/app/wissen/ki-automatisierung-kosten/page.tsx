import Link from "next/link";
import type { Metadata } from "next";
import KostenmodellAsset from "@/components/wissen/KostenmodellAsset";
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

const meta = getWissenArticle("ki-automatisierung-kosten")!;

export const metadata: Metadata = buildPageMetadata({
  title: meta.metaTitle,
  description: meta.metaDescription,
  path: meta.href,
  absoluteTitle: true,
  openGraphType: "article",
});

export default function KiAutomatisierungKostenPage() {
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
      { name: "KI-Automatisierung Kosten", path: meta.href },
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
        { label: "Kosten" },
      ]}
      lead={
        <>
          Es gibt keinen seriösen Einheitspreis für „KI-Automatisierung“. Was ein
          Vorhaben kostet, hängt vom Prozess, den Systemen und dem gewünschten
          Automatisierungsgrad ab — nicht von einem Chatbot-Slogan. API- und
          Tokenkosten sind häufig{" "}
          <em style={{ fontStyle: "normal", color: "rgba(245,249,255,0.85)" }}>
            nicht
          </em>{" "}
          der größte Block: Integration, Workflow-Engineering, Datenqualität,
          Monitoring und Betrieb bestimmen die Realität. Dieser Artikel erklärt
          die Kostentreiber und wann sich ein Projekt wirtschaftlich lohnt —
          ohne erfundene Pauschalen.
        </>
      }
    >
      <nav className="wissen-toc" aria-label="Inhalt">
        <div className="wissen-toc__title">Inhalt</div>
        <ol>
          <li>
            <a href="#kurze-antwort">Die kurze Antwort</a>
          </li>
          <li>
            <a href="#kostenzusammensetzung">Woraus Kosten entstehen</a>
          </li>
          <li>
            <a href="#szenarien">Drei Beispielarchitekturen</a>
          </li>
          <li>
            <a href="#tokenkosten">Warum Tokenkosten überschätzt werden</a>
          </li>
          <li>
            <a href="#teuer">Was Projekte teuer macht</a>
          </li>
          <li>
            <a href="#lohnt-sich">Wann es sich lohnt — und wann nicht</a>
          </li>
          <li>
            <a href="#ki-vs-klassisch">KI oder klassische Automatisierung?</a>
          </li>
          <li>
            <a href="#vorgehen">Wie LYNIQ vorgeht</a>
          </li>
        </ol>
      </nav>

      <h2 id="kurze-antwort" style={wissenH2}>
        Die kurze Antwort
      </h2>
      <div style={wissenBox}>
        <p style={{ ...wissenP, marginBottom: 10 }}>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            Entscheidung in einem Absatz:
          </strong>
        </p>
        <ul style={{ ...wissenUl, marginBottom: 0 }}>
          <li>
            Preise ohne Prozessverständnis sind Marketing — nicht Planung.
          </li>
          <li>
            Der teure Teil ist meist Engineering + Anbindung bestehender
            Systeme, nicht der einzelne LLM-Call.
          </li>
          <li>
            Starte mit dem kleinsten Workflow, der messbaren Nutzen erzeugt —
            nicht mit „einem Agenten für alles“.
          </li>
          <li>
            Wenn der Prozess selten, chaotisch oder extrem kritisch ist,
            automatisiere erst gar nicht oder nur assistierend.
          </li>
        </ul>
      </div>

      <h2 id="kostenzusammensetzung" style={wissenH2}>
        Woraus sich die Kosten einer KI-Automatisierung zusammensetzen
      </h2>
      <p style={wissenP}>
        Unter KI-Automatisierung verstehen wir hier: ein Geschäftsprozess wird
        teilweise oder vollständig durch Software ausgeführt — mit optionalem
        Einsatz von Sprachmodellen (LLMs), Klassifikatoren oder
        Retrieval-Systemen (RAG), eingebettet in Workflows und Systemaktionen.
      </p>
      <p style={wissenP}>Typische Kostenblöcke:</p>
      <ol style={wissenUl}>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            Prozessanalyse:
          </strong>{" "}
          Ist-Ablauf, Ausnahmen, Verantwortlichkeiten, Messgrößen.
        </li>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            Entwicklung / Workflow Engineering:
          </strong>{" "}
          Orchestrierung, Zustände, Retries, Fehlerpfade.
        </li>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            Integrationen:
          </strong>{" "}
          CRM, Mail, Kalender, Tickets, ERP, Webhooks, Legacy.
        </li>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            Datenaufbereitung:
          </strong>{" "}
          Felder, Mapping, Bereinigung, Wissensbasis für RAG.
        </li>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            KI-/LLM-Nutzung:
          </strong>{" "}
          Modellwahl, Tokens, Embedding, ggf. Fine-Tuning (selten nötig).
        </li>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            Hosting / Infrastruktur:
          </strong>{" "}
          Runtime, Queues, Secrets, Backups.
        </li>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            Monitoring / Logging:
          </strong>{" "}
          Nachvollziehbarkeit, Alerts, Qualitätskontrolle.
        </li>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>Wartung:</strong>{" "}
          Prompt-/Regel-Updates, API-Änderungen, neue Edge Cases.
        </li>
        <li>
          <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
            Datenschutz / Berechtigungen / Governance:
          </strong>{" "}
          Zugriff, Auftragsverarbeitung, Löschkonzepte — projektbezogen, ohne
          pauschale Garantien.
        </li>
      </ol>

      <KostenmodellAsset />

      <h2 id="szenarien" style={wissenH2}>
        Drei typische Automatisierungs-Szenarien
      </h2>
      <p style={wissenP}>
        Die folgenden Szenarien sind{" "}
        <strong style={{ color: "#f5f9ff", fontWeight: 500 }}>
          Beispielarchitekturen
        </strong>
        , keine Kundenreferenzen und keine Preisliste. Sie zeigen, wie
        Komplexität und Kostentreiber skalieren.
      </p>

      <h3
        style={{
          ...wissenH2,
          fontSize: "1.05rem",
          marginTop: 28,
        }}
      >
        Beispiel A — Einfacher administrativer Workflow
      </h3>
      <p style={wissenP}>
        Muster: E-Mail → Klassifikation → strukturierte Datenerfassung → CRM.
        Komplexität eher niedrig, wenn Posteingang und CRM stabile Schnittstellen
        haben. Der KI-Anteil kann klein sein (Betreff/Intent) oder sogar durch
        Regeln ersetzt werden. Laufende Kosten: Hosting + ggf. wenige
        Modellaufrufe. Treiber: Mapping-Qualität und Ausnahmebehandlung.
      </p>

      <h3
        style={{
          ...wissenH2,
          fontSize: "1.05rem",
          marginTop: 28,
        }}
      >
        Beispiel B — Wissens-/Supportprozess mit Human Review
      </h3>
      <p style={wissenP}>
        Muster: Anfrage → Suche in Wissensbasis (RAG) → Antwortentwurf →
        Freigabe durch Mensch. Deterministische Teile: Routing, Template,
        Ticketstatus. KI-Anteil: Verständnis und Formulierung. Laufende Kosten:
        Embedding/Index, Modellnutzung, Review-Zeit. Treiber: Qualität und
        Aktualität der Wissensbasis, nicht nur der Prompt.
      </p>

      <h3
        style={{
          ...wissenH2,
          fontSize: "1.05rem",
          marginTop: 28,
        }}
      >
        Beispiel C — Agentischer Multi-System-Prozess
      </h3>
      <p style={wissenP}>
        Muster: Anfrage → Agent → CRM lesen/schreiben → Kalender → Follow-up →
        Logging. Mehrere Tools, Zustände und Fehlermodi. KI entscheidet und
        plant Schritte; kritische Aktionen brauchen Guardrails. Laufende Kosten
        und Engineeringaufwand steigen deutlich. Treiber: Zuverlässigkeit,
        Berechtigungen, Observability. Praxisnah verwandt mit Voice-/Chat- und
        Follow-up-Ketten — siehe z. B. das Eigenprojekt{" "}
        <Link href="/projekte/ai-agenten-kmu" style={wissenLink}>
          AI Agenten für KMU
        </Link>
        .
      </p>

      <h2 id="tokenkosten" style={wissenH2}>
        Warum Tokenkosten oft überschätzt werden
      </h2>
      <p style={wissenP}>
        Ein LLM-Call kann günstig wirken. Das Gesamtvorhaben bleibt teuer, wenn
        jedes Feld manuell gemappt, jede Exception gebaut und jedes System
        angebunden werden muss. Engineeringstunden, Integrationsaufwand und
        Betrieb (Monitoring, Nachjustieren) übersteigen in vielen Projekten die
        reinen Modellkosten — besonders bei niedrigem bis mittlerem Call-Volumen.
      </p>
      <p style={wissenP}>
        Umgekehrt: Bei sehr hohem Volumen oder großen Kontextfenstern können
        API-Kosten spürbar werden. Dann lohnt Optimierung (Caching, kleinere
        Modelle, weniger Tokens) — aber erst, wenn der Workflow steht.
      </p>

      <h2 id="teuer" style={wissenH2}>
        Welche Faktoren ein Projekt teuer machen
      </h2>
      <ul style={wissenUl}>
        <li>Legacy ohne brauchbare API</li>
        <li>schlechte oder fehlende Datenqualität</li>
        <li>komplexe Rechte- und Rollenmodelle</li>
        <li>viele seltene Edge Cases</li>
        <li>hohe Anforderungen an Zuverlässigkeit und Auditierbarkeit</li>
        <li>regulatorische Vorgaben (branchenspezifisch)</li>
        <li>harte Echtzeit-Anforderungen</li>
        <li>Pflicht zu Human-in-the-loop bei nahezu jedem Schritt</li>
      </ul>

      <h2 id="lohnt-sich" style={wissenH2}>
        Wann sich KI-Automatisierung wirtschaftlich lohnt
      </h2>
      <p style={wissenP}>Günstige Voraussetzungen:</p>
      <ul style={wissenUl}>
        <li>hoher manueller Zeitanteil bei wiederkehrenden Fällen</li>
        <li>klare Eingaben und messbares Ergebnis</li>
        <li>Systeme mit Schnittstellen</li>
        <li>Toleranz für assistierte statt vollautomatischer Entscheidungen</li>
      </ul>
      <p style={wissenP}>Oft lohnt es sich (noch) nicht, wenn:</p>
      <ul style={wissenUl}>
        <li>der Prozess extrem selten auftritt</li>
        <li>der manuelle Aufwand minimal ist</li>
        <li>sich Regeln ständig ändern und niemand dokumentiert</li>
        <li>einfache klassische Automation (Formulare, Regeln, Zapier-ähnlich) reicht</li>
        <li>kein belastbarer Business Case existiert</li>
      </ul>

      <h2 id="ki-vs-klassisch" style={wissenH2}>
        KI oder klassische Automatisierung?
      </h2>
      <div className="wissen-table-wrap">
        <table className="wissen-table">
          <thead>
            <tr>
              <th scope="col">Ausgangslage</th>
              <th scope="col">Geeigneter Ansatz</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Regelbasiert + strukturierte Felder</td>
              <td>Klassische Automation / Workflows</td>
            </tr>
            <tr>
              <td>Unstrukturierter Text, Sprache, Dokumente</td>
              <td>KI (Klassifikation, Extraktion, Draft)</td>
            </tr>
            <tr>
              <td>Aktionen über mehrere Systeme</td>
              <td>Workflow + ggf. Agent mit Tools</td>
            </tr>
            <tr>
              <td>Hohe Kritikalität / Haftung</td>
              <td>Human Review + deterministische Guardrails</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={wissenP}>
        Mehr Prozessbeispiele und eine Priorisierungsmatrix:{" "}
        <Link
          href="/wissen/ki-automatisierung-beispiele"
          style={wissenLink}
        >
          KI-Automatisierung: konkrete Beispiele
        </Link>
        .
      </p>

      <h2 id="vorgehen" style={wissenH2}>
        Wie LYNIQ solche Projekte angeht
      </h2>
      <p style={wissenP}>
        Problem verstehen → Prozess zerlegen → kleinsten wertvollen Workflow
        identifizieren → MVP bauen → mit echten Fällen testen → messen →
        ausbauen. Details zur Leistungsseite:{" "}
        <Link href="/leistungen/automatisierung" style={wissenLink}>
          KI-Automatisierung für Unternehmen
        </Link>
        . Für den ersten deploybaren Schnitt auch:{" "}
        <Link href="/leistungen/mvp-entwicklung" style={wissenLink}>
          MVP-Entwicklung
        </Link>
        .
      </p>

      <WissenCta />
    </WissenArticleLayout>
  );
}
