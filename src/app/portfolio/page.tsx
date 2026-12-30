import type { Metadata } from "next";
import Link from "next/link";
import LyniqLockup from "@/components/LyniqLockup";
import MinimalFooter from "@/components/MinimalFooter";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio – ausgewählte Praxisprojekte",
  description: "Drei digitale Praxisprojekte von Leon Wenke und LYNIQ: OrgFlow, Quorum und Hermann. Webentwicklung, digitale Zusammenarbeit und Prozessautomatisierung.",
  path: "/portfolio",
});

const projects = [
  {
    name: "Quorum",
    type: "Digitale Zusammenarbeit",
    status: "Aktiv genutzt · in Entwicklung",
    introduction: "Eine zentrale Organisationsplattform für die Bundessprechenden des Bundesfreiwilligendienstes.",
    challenge: "Aufgaben, Termine, Zuständigkeiten und Informationen an einem Ort zusammenführen.",
    solution: "Eine Webanwendung mit Kalender, Aufgaben, Rollen und Arbeitsgruppen. Quorum wird bereits aktiv genutzt und laufend weiterentwickelt.",
    stack: ["Next.js", "React", "TypeScript", "Supabase"],
  },
  {
    name: "Hermann",
    type: "Prozessdigitalisierung",
    status: "Weiterhin im Einsatz",
    introduction: "Eine lokale Zeiterfassungsanwendung für den Einsatz im THW.",
    challenge: "Erfasste Zeiten ohne unnötige manuelle Übertragung in einer bestehenden Zeiterfassungstabelle dokumentieren.",
    solution: "Eine Anwendung mit QR-Erfassung und automatischer Befüllung der Zeiterfassungstabelle. Hermann ist weiterhin aktiv im Einsatz.",
    stack: ["Next.js", "IndexedDB", "QR-Erfassung"],
  },
  {
    name: "OrgFlow",
    type: "Organisationsplattform",
    status: "Einsatz 2026 abgeschlossen",
    introduction: "Eine digitale Organisationsplattform für einen 73-köpfigen Abschlussjahrgang.",
    challenge: "Aufgaben, Rollen und organisatorische Abläufe während der Abiturzeit übersichtlich strukturieren.",
    solution: "Ein gemeinsamer digitaler Arbeitsbereich für den Jahrgang. OrgFlow wurde während der Abiturzeit praktisch eingesetzt und wird mittlerweile nicht mehr aktiv genutzt.",
    stack: ["Next.js", "TypeScript", "Supabase"],
  },
] as const;

export default function PortfolioPage() {
  return (
    <div className="relative min-h-dvh bg-[#060d18] text-[#f5f9ff]">
      <header className="relative mx-auto flex max-w-[1080px] items-center justify-between gap-5 border-b border-white/10 px-6 py-6 sm:px-10">
        <Link href="/" aria-label="LYNIQ – Startseite" className="inline-flex items-center">
          <LyniqLockup size={28} priority />
        </Link>
        <a href="mailto:leon.wenke@lyniqmedia.com" className="rounded-full border border-white/20 px-4 py-2 text-sm text-white transition-colors hover:border-white/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          Kontakt
        </a>
      </header>

      <main id="main-content" className="relative mx-auto max-w-[1080px] px-6 pb-16 pt-16 sm:px-10 sm:pt-24">
        <section aria-labelledby="portfolio-title" className="mb-14 max-w-[760px] sm:mb-20">
          <p className="mb-5 text-sm font-medium text-[#50d0e0]">Portfolio / Leon Wenke</p>
          <h1 id="portfolio-title" className="text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[1.05] tracking-[-0.06em]" style={{ fontFamily: "var(--font-sora), Sora, sans-serif" }}>
            Digitale Lösungen.<br />Im echten Einsatz.
          </h1>
          <p className="mt-7 max-w-[660px] text-base leading-relaxed text-white/70 sm:text-xl">
            Ich entwickle mit LYNIQ KI-gestützt Webanwendungen und digitale Workflows.
            Hier sind drei ausgewählte Projekte aus meiner bisherigen Praxis – von
            der Zeiterfassung bis zur digitalen Gremienarbeit.
          </p>
        </section>

        <section aria-labelledby="projects-heading">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="projects-heading" className="text-2xl font-semibold tracking-tight">Ausgewählte Projekte</h2>
            <p className="text-sm text-white/55">Eigene Praxis- und Entwicklungsprojekte</p>
          </div>
          <div className="overflow-hidden rounded-[24px] border border-white/10 bg-[#0a1422]">
            {projects.map((project, index) => (
              <article key={project.name} className={index === 0 ? "p-6 sm:p-9" : "border-t border-white/10 p-6 sm:p-9"}>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-12">
                  <div>
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.12em] text-white/55">{project.type}</p>
                    <h3 className="mb-3 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl" style={{ fontFamily: "var(--font-sora), Sora, sans-serif" }}>{project.name}</h3>
                    <p className="mb-5 text-sm font-medium text-[#50d0e0]">{project.status}</p>
                    <p className="text-base leading-relaxed text-white/85">{project.introduction}</p>
                  </div>
                  <div>
                    <dl className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <dt className="mb-2 text-sm font-semibold text-white">Aufgabe</dt>
                        <dd className="text-sm leading-relaxed text-white/70">{project.challenge}</dd>
                      </div>
                      <div>
                        <dt className="mb-2 text-sm font-semibold text-white">Umsetzung</dt>
                        <dd className="text-sm leading-relaxed text-white/70">{project.solution}</dd>
                      </div>
                    </dl>
                    <ul aria-label="Technologien" className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <li key={item} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/80">{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-title" className="mt-14 border-t border-white/10 pt-10 sm:mt-20 sm:pt-12">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
            <div>
              <h2 id="contact-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Projektbezogene Zusammenarbeit</h2>
              <p className="mt-3 max-w-[650px] text-base leading-relaxed text-white/70">
                Für klar abgegrenzte Frontend-Aufgaben, kleinere Webtools und digitale Workflows
                bin ich nach Absprache remote verfügbar. Leistungsumfang, Termine und Abnahme
                stimmen wir vor dem Auftrag gemeinsam ab.
              </p>
            </div>
            <a href="mailto:leon.wenke@lyniqmedia.com?subject=Projektanfrage%20LYNIQ" className="inline-flex w-fit items-center gap-3 rounded-full bg-[#f5f9ff] px-6 py-3.5 text-sm font-semibold text-[#060d18] transition-colors hover:bg-[#50d0e0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Projekt besprechen <span aria-hidden="true">↗</span>
            </a>
          </div>
          <a href="mailto:leon.wenke@lyniqmedia.com" className="mt-5 inline-block text-sm text-white/80 underline underline-offset-4 hover:text-white">leon.wenke@lyniqmedia.com</a>
        </section>
      </main>
      <MinimalFooter />
    </div>
  );
}
