export type WissenArticleMeta = {
  slug: string;
  href: `/wissen/${string}`;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  excerpt: string;
  datePublished: string;
  cluster: "ki-automatisierung";
};

/** Scalable index for /wissen — add future cluster articles here */
export const wissenArticles: WissenArticleMeta[] = [
  {
    slug: "ki-automatisierung-kosten",
    href: "/wissen/ki-automatisierung-kosten",
    title: "Was kostet KI-Automatisierung für Unternehmen?",
    metaTitle: "Was kostet KI-Automatisierung für Unternehmen? | LYNIQ",
    metaDescription:
      "Woraus reale Kosten für KI-Automatisierung entstehen: Engineering, Integrationen, Daten, Betrieb — und warum Tokenpreise oft überschätzt werden.",
    h1: "Was kostet KI-Automatisierung für Unternehmen?",
    excerpt:
      "Kein Einheitspreis: Kosten entstehen vor allem durch Prozessanalyse, Integrationen, Entwicklung und Betrieb — nicht nur durch API-Tokens.",
    datePublished: "2026-08-16",
    cluster: "ki-automatisierung",
  },
  {
    slug: "ki-automatisierung-beispiele",
    href: "/wissen/ki-automatisierung-beispiele",
    title: "KI-Automatisierung: konkrete Beispiele für Unternehmen",
    metaTitle: "KI-Automatisierung: konkrete Beispiele für Unternehmen | LYNIQ",
    metaDescription:
      "15 konkrete Geschäftsprozesse für KI- und Workflow-Automatisierung — inkl. wann klassische Automation reicht und wie man Prioritäten setzt.",
    h1: "KI-Automatisierung: konkrete Beispiele für Unternehmen",
    excerpt:
      "Keine ChatGPT-Tipps, sondern Prozesse: Lead-Qualifizierung, Support, Dokumente, Termine und internes Wissen — inkl. Priorisierungsmatrix.",
    datePublished: "2026-08-16",
    cluster: "ki-automatisierung",
  },
];

export const wissenIndex = {
  metaTitle: "Wissen zu KI, Software & Automatisierung | LYNIQ",
  metaDescription:
    "Praxiswissen zu KI-Automatisierung, Software und digitalen Produkten: Kostenmodelle, Beispiele und Entscheidungshilfen von LYNIQ.",
  h1: "Wissen aus der Praxis zu KI, Software und Automatisierung",
  intro:
    "Evergreen-Guides und Entscheidungshilfen — getrennt vom Blog. Hier geht es um Kostenstrukturen, Prozessbeispiele und Architekturfragen, die vor einem Projekt klären helfen, was sich wirklich lohnt.",
};

export function getWissenArticle(slug: string) {
  return wissenArticles.find((a) => a.slug === slug);
}
