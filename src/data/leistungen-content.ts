export type LeistungSlug =
  | "ki-software"
  | "web-saas"
  | "automatisierung"
  | "mvp-entwicklung";

export type LeistungProjectRef = {
  slug: string;
  label: string;
  note?: string;
};

export type LeistungPage = {
  slug: LeistungSlug;
  href: `/leistungen/${LeistungSlug}`;
  navLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  serviceType: string;
  sections: { heading: string; body: string }[];
  projects: LeistungProjectRef[];
  relatedLeistungen: LeistungSlug[];
  relatedBlog?: { href: string; label: string }[];
};

export const leistungenIndex = {
  metaTitle: "KI-Software & Automatisierung für KMU | LYNIQ",
  metaDescription:
    "Individuelle KI-Software, Web-Apps, Automatisierung und MVP-Entwicklung für KMU. Direkt entwickelt von LYNIQ aus Ostfriesland.",
  h1: "KI-Software, Automatisierung & digitale Produkte für KMU",
  intro:
    "LYNIQ entwickelt individuelle Software und KI-Lösungen für mittelständische Unternehmen — mit Sitz in Ostfriesland (Leer/Holtland) und Zusammenarbeit deutschlandweit. Vier Leistungsfelder, klar getrennt, mit echten Case Studies.",
};

export const leistungenPages: Record<LeistungSlug, LeistungPage> = {
  "ki-software": {
    slug: "ki-software",
    href: "/leistungen/ki-software",
    navLabel: "KI-Software",
    title: "KI-Software für KMU",
    metaTitle: "Individuelle KI-Software für KMU | LYNIQ",
    metaDescription:
      "Individuelle KI-Software für mittelständische Unternehmen: intelligente Dashboards, Datenanalyse, KI-Integrationen und maßgeschneiderte Anwendungen.",
    h1: "Individuelle KI-Software für KMU",
    intro:
      "Individuelle KI-Software bei LYNIQ bedeutet: Anwendungen, die auf eure Daten, Prozesse und Systeme zugeschnitten sind — keine generische Demo, sondern Werkzeuge für den Arbeitsalltag im Mittelstand.",
    serviceType: "Individuelle KI-Softwareentwicklung",
    sections: [
      {
        heading: "Was individuelle KI-Software bedeutet",
        body: "Statt Standard-Tools mit begrenzter Anpassung entstehen Produkte, die eure Fachlogik abbilden: Analyse, Entscheidungshilfe, Automatisierung von Teilschritten und Integration in bestehende Software. Der Fokus liegt auf klaren Geschäftsproblemen, nicht auf Technologie-Shows.",
      },
      {
        heading: "Typische Einsatzfälle",
        body: "Intelligente Dashboards, Analyse- und Auswertungs-Tools, Dokumenten- oder Bildauswertung, Assistenten in bestehenden Workflows sowie KI-Funktionen in Web-Apps und SaaS-Produkten. Geeignet, wenn manuelle Auswertung zu langsam ist oder Daten verteilt in mehreren Systemen liegen.",
      },
      {
        heading: "Datenverarbeitung & Datenschutz",
        body: "Datenschutz wird projektbezogen geplant: Welche Daten fließen wohin, welche Modelle und Anbieter genutzt werden, und welche Verträge (z. B. AVV) und technischen Maßnahmen nötig sind. Absolute Aussagen wie „jedes KI-System ist pauschal 100 % DSGVO-konform“ sind fachlich nicht haltbar — entscheidend ist die konkrete Architektur eures Vorhabens.",
      },
      {
        heading: "Für wen das passt",
        body: "Für KMU und mittelständische Teams, die einen konkreten Use Case haben, Daten oder Prozesse digitalisieren wollen und eine direkte Zusammenarbeit mit der Entwicklung bevorzugen — ohne große Agentur-Overhead-Schichten.",
      },
      {
        heading: "Vorgehensweise",
        body: "Kurz den Use Case schärfen, Datenquellen und Schnittstellen klären, einen lauffähigen Kern bauen, dann iterativ erweitern. Wo sinnvoll startet das als MVP und wächst mit dem echten Nutzungsverhalten.",
      },
    ],
    projects: [
      {
        slug: "ki-finanzanalyse-app",
        label: "KI-Finanzanalyse App",
        note: "Eigenprojekt · Analyse-Dashboard",
      },
      {
        slug: "abitur-lernplattformen",
        label: "Abitur-Lernplattformen",
        note: "LIVE · SaaS mit KI-Anteilen",
      },
      {
        slug: "ai-agenten-kmu",
        label: "AI Agenten für KMU",
        note: "Eigenprojekt · Voice & WhatsApp",
      },
      {
        slug: "gebaeudereinigung-mvp",
        label: "Gebäudereinigung MVP",
        note: "Konzept · KI-gestützte Analyse",
      },
    ],
    relatedLeistungen: ["automatisierung", "mvp-entwicklung", "web-saas"],
    relatedBlog: [
      {
        href: "/blog/ki-automatisierung-gastronomie-ostfriesland",
        label: "KI-Automatisierung in der Gastronomie",
      },
    ],
  },
  "web-saas": {
    slug: "web-saas",
    href: "/leistungen/web-saas",
    navLabel: "Web & SaaS",
    title: "Web-Apps, SaaS & digitale Produkte",
    metaTitle: "Web-App & SaaS entwickeln lassen | LYNIQ",
    metaDescription:
      "Web-Apps, SaaS und digitale Produkte für Unternehmen: von der Unternehmenssoftware bis zum Bestell- oder Buchungssystem — entwickelt von LYNIQ.",
    h1: "Web-Apps, SaaS und digitale Produkte entwickeln lassen",
    intro:
      "LYNIQ baut Web-Anwendungen und digitale Produkte, die Prozesse tragen — nicht nur eine Visitenkarte im Netz. Von der klaren Unternehmenswebsite bis zum SaaS mit Auth, Rollen und Abrechnung.",
    serviceType: "Webentwicklung & SaaS-Produkte",
    sections: [
      {
        heading: "Website, Web-App, SaaS, digitales Produkt",
        body: "Eine Website informiert und konvertiert. Eine Web-App bildet Workflows ab (Bestellung, Buchung, Verwaltung). SaaS ist ein Produkt mit Accounts, Rechtekonzept und oft Abomodell. Ein individuelles digitales Produkt kann all das kombinieren — maßgeschneidert auf euren Betrieb.",
      },
      {
        heading: "Was typischerweise entsteht",
        body: "Unternehmenssoftware, Bestell- und Kassensystem-Anbindungen, interne Tools, Kundenportale und SaaS-Plattformen. Stack und Architektur richten sich nach Skalierung, Datenschutz und Betriebsaufwand — nicht nach Trendlisten.",
      },
      {
        heading: "Zusammenarbeit",
        body: "Direkt mit der Entwicklung: Scope festziehen, in kurzen Iterationen liefern, live schalten und nachschärfen. Regional verwurzelt in Leer/Ostfriesland, Projekte auch deutschlandweit.",
      },
    ],
    projects: [
      {
        slug: "orgflow-saas",
        label: "OrgFlow",
        note: "LIVE · SaaS",
      },
      {
        slug: "burgerstation-leer",
        label: "Burgerstation Leer",
        note: "LIVE · Website & Bestellsystem",
      },
      {
        slug: "abitur-lernplattformen",
        label: "Abitur-Lernplattformen",
        note: "LIVE · SaaS",
      },
      {
        slug: "cabisino-gaesteliste",
        label: "Cabisino Gästeliste",
        note: "LIVE · Event-Produkt",
      },
      {
        slug: "fussbodenheizung-website",
        label: "Fußbodenheizung Website",
        note: "DEMO · Web",
      },
    ],
    relatedLeistungen: ["mvp-entwicklung", "ki-software", "automatisierung"],
    relatedBlog: [
      {
        href: "/blog/website-kunden-verlieren-kmu",
        label: "Warum Websites Kunden verlieren",
      },
    ],
  },
  automatisierung: {
    slug: "automatisierung",
    href: "/leistungen/automatisierung",
    navLabel: "Automatisierung",
    title: "KI-Automatisierung & Prozesse",
    metaTitle: "KI-Automatisierung für Unternehmen | LYNIQ",
    metaDescription:
      "Geschäftsprozesse mit KI und Automatisierung vereinfachen: Workflows, Voice Agents, WhatsApp-Kommunikation und Systemintegrationen für KMU.",
    h1: "KI-Automatisierung für Unternehmen",
    intro:
      "Manuelle Routine frisst Zeit und Fehlerquellen. LYNIQ automatisiert Workflows, verbindet Systeme und baut kommunizierende Agenten — dort, wo der Nutzen messbar im Alltag liegt.",
    serviceType: "Prozess- und KI-Automatisierung",
    sections: [
      {
        heading: "Woran wir arbeiten",
        body: "Workflow-Automatisierung, Systemintegrationen, AI Voice Agents, WhatsApp-Kommunikation, Lead-Qualifizierung und interne Prozessketten. Ziel ist weniger Medienbruch — nicht Automatisierung um ihrer selbst willen.",
      },
      {
        heading: "Realistisch statt Prozentversprechen",
        body: "Wie viel Zeit oder Kosten gespart werden, hängt vom Ausgangsprozess ab. Deshalb keine pauschalen Effizienzprozente: Stattdessen konkrete Systeme, die Anfragen annehmen, vorqualifizieren oder Routinen übernehmen — belegt durch Case Studies und Demos.",
      },
      {
        heading: "Brancheneinstieg Gastronomie",
        body: "Für Gastronomie und lokale Betriebe gibt es eine eigene Übersicht zu KI und Automatisierung — inklusive Anknüpfung an umgesetzte Projekte wie Burgerstation Leer.",
      },
    ],
    projects: [
      {
        slug: "fahrschule-lead-system",
        label: "Fahrschule Lead-System",
        note: "Konzept · Voice & Chat",
      },
      {
        slug: "ai-agenten-kmu",
        label: "AI Agenten für KMU",
        note: "Eigenprojekt · Voice & WhatsApp",
      },
      {
        slug: "gebaeudereinigung-mvp",
        label: "Gebäudereinigung MVP",
        note: "Konzept · Prozesskette",
      },
    ],
    relatedLeistungen: ["ki-software", "mvp-entwicklung", "web-saas"],
    relatedBlog: [
      {
        href: "/wissen/ki-automatisierung-kosten",
        label: "Was kostet KI-Automatisierung?",
      },
      {
        href: "/wissen/ki-automatisierung-beispiele",
        label: "KI-Automatisierung: konkrete Beispiele",
      },
      {
        href: "/blog/ki-automatisierung-gastronomie-ostfriesland",
        label: "KI-Automatisierung Gastronomie Ostfriesland",
      },
      {
        href: "/gastronomie",
        label: "Gastronomie-Leistungsseite",
      },
    ],
  },
  "mvp-entwicklung": {
    slug: "mvp-entwicklung",
    href: "/leistungen/mvp-entwicklung",
    navLabel: "MVP-Entwicklung",
    title: "MVP-Entwicklung",
    metaTitle: "MVP entwickeln lassen – schnell von Idee zu Produkt | LYNIQ",
    metaDescription:
      "MVP entwickeln lassen mit LYNIQ: von der Idee zum deploybaren Produkt — inkl. Case Studies, in denen Projekte innerhalb einer Woche live gingen.",
    h1: "MVP entwickeln lassen — von der Idee zum Produkt",
    intro:
      "Ein MVP soll eine Hypothese testen, nicht monatelang in Workshops stecken. LYNIQ liefert schlanke, deploybare Produkte — Geschwindigkeit ist ein zentrales Merkmal, aber an konkreten Projekten festgemacht.",
    serviceType: "MVP- und Prototyp-Entwicklung",
    sections: [
      {
        heading: "Geschwindigkeit mit Belegen",
        body: "Mehrere LYNIQ-Projekte wurden innerhalb einer Woche von Idee bis Deployment umgesetzt — darunter die Website und das Bestellsystem für Burgerstation Leer. Andere Lieferungen lagen im Bereich weniger Tage (z. B. Cabisino Gästeliste). Das ersetzt keine Garantie für jedes Vorhaben, zeigt aber den Arbeitsmodus.",
      },
      {
        heading: "Was ein MVP hier bedeutet",
        body: "Ein nutzbares Kernprodukt mit echten Nutzern oder echten Betriebsabläufen: Auth wo nötig, Kernflows, Deployment, messbare nächste Schritte. Kein wegwerfbares Clickdummy ohne technische Basis — aber auch kein überladenes Endprodukt am Tag eins.",
      },
      {
        heading: "Für wen",
        body: "Gründer, KMU und interne Innovationsteams, die schnell validieren wollen und danach iterieren — regional in Ostfriesland und deutschlandweit.",
      },
    ],
    projects: [
      {
        slug: "burgerstation-leer",
        label: "Burgerstation Leer",
        note: "1 Woche · LIVE",
      },
      {
        slug: "cabisino-gaesteliste",
        label: "Cabisino Gästeliste",
        note: "2 Stunden · LIVE",
      },
      {
        slug: "fussbodenheizung-website",
        label: "Fußbodenheizung Website",
        note: "1 Woche · DEMO",
      },
      {
        slug: "orgflow-saas",
        label: "OrgFlow",
        note: "3 Wochen · LIVE SaaS",
      },
      {
        slug: "gebaeudereinigung-mvp",
        label: "Gebäudereinigung MVP",
        note: "Konzept · in Entwicklung",
      },
    ],
    relatedLeistungen: ["web-saas", "ki-software", "automatisierung"],
  },
};

export const leistungList = Object.values(leistungenPages);
