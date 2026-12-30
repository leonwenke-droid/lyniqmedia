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


// Isolated portfolio UI excerpts: no authentication, backend or real member data.
function ProjectPreview({ name }: { name: string }) {
  const quorum = name === "Quorum";
  const hermann = name === "Hermann";
  const accent = quorum ? "#b4532a" : hermann ? "#003399" : "#185fa5";
  const background = quorum ? "#f6f3ee" : hermann ? "#eef3fa" : "#f5f5f3";
  const nav = quorum ? ["Übersicht", "Aufgaben", "Planung", "Sitzungen", "Arbeitsgruppen", "Projekte", "Mail"] : ["Übersicht", "Aufgaben", "Schichten", "Teams", "Material", "Finanzen"];
  if (hermann) {
    const clips = [
      {slug:"neues-design",title:"Das neue Design"},
      {slug:"stempeln-mit-qr",title:"QR-Zeiterfassung"},
      {slug:"monat-abgeben",title:"Monatsabschluss"},
    ];
    return (
      <figure className="mb-8 rounded-2xl border border-white/10 bg-[#111e30] p-4 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-3">
          {clips.map(clip => (
            <div key={clip.slug} className="min-w-0">
              <video controls playsInline preload="none" poster={`https://bfd-zeiterfassung.vercel.app/neu/${clip.slug}/poster.jpg`} className="mx-auto block w-full max-w-[260px] rounded-xl bg-[#123293]" style={{aspectRatio:"9 / 16",objectFit:"contain"}} aria-label={clip.title}>
                <source src={`https://bfd-zeiterfassung.vercel.app/neu/${clip.slug}/web.mp4`} type="video/mp4"/>
              </video>
              <p className="mt-3 text-center text-sm font-medium">{clip.title}</p>
            </div>
          ))}
        </div>
        <figcaption className="mt-5 text-center text-xs text-white/60">Originale Produktvideos aus Hermann · direkt abspielbar</figcaption>
      </figure>
    );
  }
  return (
    <figure className="mb-8 overflow-hidden rounded-2xl border border-white/10 bg-[#111e30] p-3 sm:p-8">
      <div className="mx-auto overflow-hidden rounded-xl shadow-2xl" style={{background, color:"#202020", maxWidth: hermann ? 420 : 900}}>
        <div className="flex items-center gap-2 border-b border-black/10 bg-white/70 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-[#ef8278]"/><span className="h-2 w-2 rounded-full bg-[#eac46d]"/><span className="h-2 w-2 rounded-full bg-[#77bb91]"/>
          <span className="ml-3 text-xs text-black/50">{name} · Demo</span>
        </div>
        {hermann ? (
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between"><strong style={{color:accent}}>Hermann</strong><span className="text-xs">Heute</span></div>
            <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full text-white" style={{background:accent}}>M</span><div><strong>Hallo Max</strong><p className="text-xs text-black/60">Dein Bundesfreiwilligendienst</p></div></div>
            <div className="h-1 rounded bg-black/10"><div className="h-1 w-1/3 rounded" style={{background:accent}}/></div>
            <div className="rounded-2xl bg-white p-5"><p className="text-xs text-black/60">Dienstzeit heute</p><p className="my-2 text-3xl font-semibold tabular-nums">04:30</p><div className="rounded-xl p-3 text-center text-sm font-semibold text-white" style={{background:accent}}>QR-Code scannen</div></div>
            <div className="grid grid-cols-2 gap-3">{["Monatsübersicht","Excel-Export"].map(t=><div key={t} className="rounded-xl bg-white p-3 text-sm font-medium">{t}</div>)}</div>
            <div className="flex justify-around border-t border-black/10 pt-3 text-xs" style={{color:accent}}><span>Heute</span><span>Monat</span><span>Mehr</span></div>
          </div>
        ) : (
          <div className="grid min-h-[300px] grid-cols-1 sm:grid-cols-[145px_minmax(0,1fr)]">
            <aside className="hidden border-r border-black/10 p-4 sm:block"><strong className="text-xl" style={{color:accent}}>{quorum ? "quorum." : "OrgFlow"}</strong><div className="mt-7 space-y-2">{nav.map((t,i)=><div key={t} className="rounded-lg px-2 py-2 text-xs" style={{background:i===0?"#ffffff":"transparent",color:i===0?accent:"#666"}}>{t}</div>)}</div></aside>
            <div className="min-w-0 p-4 sm:p-6">
              <p className="text-xs text-black/50">{quorum ? "Workspace" : "Organisation"}</p><h4 className="mt-1 text-xl font-semibold">{quorum ? "Guten Morgen, Max." : "Guten Morgen, Max"}</h4>
              <p className="mt-1 text-xs text-black/60">{quorum ? "Alles Wichtige für deine Arbeit im Plenum." : "Hier ist, was heute noch wichtig ist."}</p><div className="mt-5 grid grid-cols-3 gap-2">{(quorum?["Aufgaben","Termine","Arbeitsgruppen"]:["Engagement","Rang in der Org","Offene Aufgaben"]).map((t,i)=><div key={t} className="rounded-xl border border-black/10 bg-white p-3"><p className="text-[10px] text-black/60">{t}</p><strong className="text-xl" style={{color:accent}}>{[8,3,4][i]}</strong></div>)}</div>
              <div className="mt-4 grid grid-cols-2 gap-3">{(quorum?["Meine Aufgaben","Nächste Sitzung"]:["Meine Aufgaben","Nächste Schichten"]).map((t,i)=><div key={t} className="rounded-xl border border-black/10 bg-white p-3"><p className="mb-3 text-xs font-semibold">{t}</p>{(i===0?["Planung abstimmen","Treffen vorbereiten"]:["Material prüfen","Aufgaben verteilen"]).map(a=><div key={a} className="mb-2 rounded-md border border-black/10 p-2 text-[10px]">{a}</div>)}</div>)}</div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {(quorum?["Diese Woche","Meine Arbeitsgruppen"]:["Schichtplanung","Engagement"]).map((label,i)=><div key={label} className="rounded-xl border border-black/10 bg-white p-3"><p className="mb-3 text-xs font-semibold">{label}</p><div className="flex items-center gap-2"><span className="rounded-md px-2 py-2 text-xs font-semibold" style={{background:quorum?"#f6f3ee":"#e6f1fb",color:accent}}>{i===0?"12":"03"}</span><div className="text-[11px]">{quorum?(i===0?"Planung · 10:00":"Öffentlichkeitsarbeit"):(i===0?"Aufbau · 09:00":"Aufgaben & Schichten")}</div></div></div>)}
              </div>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-4 text-center text-xs text-white/60">UI-Vorschau nach dem Projekt-Designsystem · illustrative Beispieldaten</figcaption>
    </figure>
  );
}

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

      <main id="main-content" className="relative px-6 pb-16 pt-16 sm:px-10 sm:pt-24" style={{width:"100%",maxWidth:1080,margin:"0 auto",paddingInline:"clamp(20px,4vw,40px)"}}>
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
          <div className="grid gap-8">
            {projects.map((project) => (
              <article key={project.name} className="rounded-[24px] border border-white/10 bg-[#0a1422] p-5 sm:p-9">
                <ProjectPreview name={project.name} />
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
