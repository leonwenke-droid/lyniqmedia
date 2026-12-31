import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import LyniqLockup from "@/components/LyniqLockup";
import MinimalFooter from "@/components/MinimalFooter";
import AutomationFeature from "@/components/portfolio/AutomationFeature";
import DoubleSlitDemo from "@/components/portfolio/DoubleSlitDemo";
import InitialHashScroll from "@/components/portfolio/InitialHashScroll";
import SeatingDemo from "@/components/portfolio/SeatingDemo";
import styles from "@/components/portfolio/portfolio.module.css";
import { buildPageMetadata } from "@/lib/seo";
import { LINKEDIN_URL } from "@/lib/social-links";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio von Leon Wenke",
  description:
    "Quorum, Hermann, OrgFlow, Cabisino, Burgerstation und drei Lernplattformen: was Leon Wenke gebaut hat, wer damit arbeitet und wie es funktioniert.",
  path: "/portfolio",
});

const EMAIL = "leon.wenke@lyniqmedia.com";

const INDEX = [
  ["quorum", "Quorum", "Arbeitsplatz der Bundessprecher:innen im Bundesfreiwilligendienst", "Im Einsatz"],
  ["hermann", "Hermann", "Zeiterfassung für Freiwillige im THW", "Im Einsatz"],
  ["orgflow", "OrgFlow", "Organisation eines Abiturjahrgangs mit 73 Mitgliedern", "Genutzt bis Juni 2026"],
  ["cabisino", "Cabisino", "Tickets, Einlass und Saalplan für einen Abiball mit 256 Gästen", "Genutzt im Juni 2026"],
  ["burgerstation", "Burgerstation", "Website mit Bestellstrecke für ein Restaurant in Leer", "Gebaut 2026"],
  ["lernplattformen", "Lernplattformen", "Informatik, Physik und Politik-Wirtschaft fürs Abitur", "Genutzt fürs Abitur 2026"],
] as const;

/** Echter Screenshot der App. Ein Klick öffnet ihn in voller Größe. */
function Shot({ file, alt, phone, sizes, priority }: { file: string; alt: string; phone?: boolean; sizes?: string; priority?: boolean }) {
  const height = file.startsWith("orgflow") ? 1382 : file === "burgerstation-menue" ? 1389 : 1250;
  return (
    <a href={`/portfolio/${file}.webp`} target="_blank" rel="noopener" className={`${styles.shot} ${phone ? styles.phone : ""}`}>
      <Image
        src={`/portfolio/${file}.webp`}
        alt={`${alt} (öffnet das Bild in voller Größe)`}
        width={phone ? 780 : 2000}
        height={phone ? 1688 : height}
        sizes={sizes ?? (phone ? "(max-width: 600px) 60vw, 280px" : "(max-width: 1240px) 94vw, 1150px")}
        priority={priority}
      />
    </a>
  );
}

function Stage({ color, className, children }: { color: string; className?: string; children: ReactNode }) {
  return (
    <div className={styles.stage} style={{ "--stage": color } as CSSProperties}>
      {className ? <div className={className}>{children}</div> : children}
    </div>
  );
}

function Case({ id, title, intro, facts, children }: { id: string; title: string; intro: string; facts: [string, string][]; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={styles.case}>
      <div className={styles.caseHead}>
        <div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p>{intro}</p>
        </div>
        <dl className={styles.facts}>
          {facts.map(([term, value]) => (
            <div key={term} style={{ display: "contents" }}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {children}
    </section>
  );
}

function Detail({ color, file, alt, title, children }: { color: string; file: string; alt: string; title: string; children: ReactNode }) {
  return (
    <figure>
      <Stage color={color}>
        <Shot file={file} alt={alt} sizes="(max-width: 860px) 90vw, 560px" />
      </Stage>
      <figcaption>
        <strong>{title}</strong>
        {children}
      </figcaption>
    </figure>
  );
}

const CLIPS = [
  ["stempeln-mit-qr", "Mit QR-Code stempeln", "Aushang scannen, Standort wird geprüft, fertig."],
  ["monat-abgeben", "Monat abgeben", "Prüfen, unterschreiben, Tabelle und PDF mitnehmen."],
  ["dokumente-scannen", "Dokumente scannen", "Die Texterkennung läuft auf dem Gerät."],
  ["urlaub-beantragen", "Urlaub beantragen", "Der Antrag wird im vorhandenen Formular ausgefüllt."],
] as const;

export default function PortfolioPage() {
  return (
    <div className={styles.page}>
      <header className={`${styles.wrap} ${styles.header}`}>
        <Link href="/" aria-label="LYNIQ Startseite">
          <LyniqLockup size={28} priority />
        </Link>
        <a href="#kontakt">Kontakt</a>
      </header>

      <main id="main-content" className={styles.wrap}>
        <div className={styles.hero}>
          <h1>Was ich gebaut habe und wer damit arbeitet</h1>
          <p>
            Ich bin Leon Wenke und entwickle unter LYNIQ Webanwendungen. Die meisten davon sind entstanden, weil in
            meinem Umfeld etwas fehlte: im Jahrgang, beim Abiball, im Freiwilligendienst. Die Screenshots zeigen die
            echten Apps, für diese Seite mit erfundenen Daten gestartet. Zwei Bausteine laufen direkt hier und lassen
            sich ausprobieren.
          </p>
        </div>

        <AutomationFeature email={EMAIL} />

        <nav aria-label="Projekte">
          <ul className={styles.index}>
            {INDEX.map(([id, name, what, status]) => (
              <li key={id}>
                <a href={`#${id}`}>
                  <strong>{name}</strong>
                  <span>{what}</span>
                  <span>{status}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Case
          id="quorum"
          title="Quorum"
          intro="Der gemeinsame Arbeitsplatz der Bundessprecher:innen im Bundesfreiwilligendienst: Aufgaben, Sitzungen, Beschlüsse, Dokumente und Mail an einem Ort."
          facts={[
            ["Für", "Bundessprecher:innen im BFD"],
            ["Stand", "Im Einsatz, wird weiterentwickelt"],
            ["Technik", "Next.js, React, TypeScript, Supabase"],
          ]}
        >
          <Stage color="#e9e2d8" className={styles.stageDuo}>
            <Shot file="quorum-uebersicht" alt="Startseite von Quorum mit eigenen Aufgaben, nächster Sitzung und Wochenübersicht" sizes="(max-width: 600px) 90vw, 860px" />
            <Shot file="quorum-mobil" alt="Dieselbe Übersicht auf dem Handy" phone />
          </Stage>
          <div className={styles.body}>
            <div>
              <h3>Worum es geht</h3>
              <p>
                Ein Plenum, das über ganz Deutschland verteilt ist und jedes Jahr neu besetzt wird, verliert leicht den
                Faden. Wer hat was übernommen? Was wurde im November beschlossen, und mit welcher Mehrheit?
              </p>
              <p>
                Quorum hält diese Kette zusammen. Aus einem Tagesordnungspunkt wird ein Beschluss mit Nummer und
                Abstimmungsergebnis, daraus eine Aufgabe mit zuständiger Person und Frist. Die nächste Amtsperiode kann
                das alles noch nachlesen.
              </p>
            </div>
            <div>
              <h3>Wie es gebaut ist</h3>
              <ul>
                <li><strong>Rechte liegen in der Datenbank.</strong> Postgres entscheidet bei jeder Zeile, wer sie sehen darf. Ein Fehler in der Oberfläche öffnet dadurch keine fremden Daten.</li>
                <li><strong>Getestet wird aus sieben Rollen.</strong> Eine Testmatrix prüft für jede Tabelle, was etwa ein Mitglied, eine AG-Leitung oder jemand ohne Zugehörigkeit darf und was nicht.</li>
                <li><strong>Google bleibt angebunden.</strong> Termine, Meet-Links und Drive-Ordner werden abgeglichen, damit niemand doppelt pflegt.</li>
                <li><strong>Installierbar auf dem Handy</strong>, mit Push-Nachrichten und eigenem Mailprogramm im selben Fenster.</li>
              </ul>
            </div>
          </div>
          <div className={styles.gallery}>
            <Detail color="#e9e2d8" file="quorum-aufgaben" alt="Aufgabenboard mit den Spalten Offen, In Bearbeitung, Wartet auf Rückmeldung und Erledigt" title="Aufgaben">
              Board oder Liste, gefiltert nach Arbeitsgruppe. Blockierte Aufgaben zeigen, worauf sie warten.
            </Detail>
            <Detail color="#e9e2d8" file="quorum-sitzung" alt="Plenumssitzung mit Tagesordnung, Zeitangaben, Rollen und Zusagen" title="Sitzungen">
              Tagesordnung mit Zeitbudget, Moderation, Protokoll und Zusagen. Themen können alle vorschlagen.
            </Detail>
            <Detail color="#e9e2d8" file="quorum-projekt" alt="Projektseite Website-Relaunch mit Zielen, Fortschritt und nächsten Meilensteinen" title="Projekte">
              Ziele, Meilensteine und Zeitplan. Der Fortschritt ergibt sich aus den erledigten Aufgaben.
            </Detail>
            <Detail color="#e9e2d8" file="quorum-beschluesse" alt="Beschlussregister mit Kennung, Datum, Abstimmungsergebnis und Status" title="Beschlüsse">
              Jeder Beschluss hat eine feste Kennung und bleibt über Amtsperioden hinweg auffindbar.
            </Detail>
          </div>
        </Case>

        <Case
          id="hermann"
          title="Hermann"
          intro="Freiwillige im THW stempeln per QR-Code und laden am Monatsende die vorgeschriebene Excel-Tabelle fertig ausgefüllt herunter."
          facts={[
            ["Für", "Bundesfreiwillige im THW"],
            ["Stand", "Im Einsatz, wird weiterentwickelt"],
            ["Technik", "Next.js, IndexedDB, Ed25519, Service Worker"],
          ]}
        >
          <div className={styles.clips} tabIndex={0} role="group" aria-label="Vier kurze Produktvideos">
            {CLIPS.map(([slug, title, text]) => (
              <figure key={slug}>
                <video controls muted playsInline preload="none" poster={`/portfolio/hermann/${slug}.jpg`} aria-label={`Produktvideo ohne Ton: ${title}`}>
                  <source src={`/portfolio/hermann/${slug}.mp4`} type="video/mp4" />
                </video>
                <figcaption>
                  <strong>{title}</strong>
                  {text}
                </figcaption>
              </figure>
            ))}
          </div>
          <div className={styles.body}>
            <div>
              <h3>Worum es geht</h3>
              <p>
                Ich mache selbst einen Freiwilligendienst beim THW. Die Arbeitszeit gehört dort in eine bestimmte
                Excel-Tabelle. Hermann ersetzt diese Tabelle nicht, sondern füllt sie aus. So bekommt die Dienststelle
                genau das Dokument, das sie kennt.
              </p>
              <p>
                Dazu kommen Urlaubsantrag, Unterschrift und ein Dokumentenscanner. Hermann ist ein privates Projekt und
                kein offizielles Angebot des THW.
              </p>
            </div>
            <div>
              <h3>Wie es gebaut ist</h3>
              <ul>
                <li><strong>Kein Konto, kein Server.</strong> Alle Zeiten bleiben im Browser auf dem eigenen Gerät. Die App funktioniert auch ohne Netz.</li>
                <li><strong>Die Excel-Tabelle hat recht.</strong> Hermann rechnet ihre Formeln nach. Tests vergleichen das Ergebnis mit einer echten Tabellenkalkulation.</li>
                <li><strong>Signierte QR-Codes.</strong> Die App erkennt, ob ein Aushang echt ist, und prüft beim Stempeln den Standort.</li>
                <li><strong>393 automatisierte Tests</strong> laufen vor einer Veröffentlichung durch.</li>
              </ul>
            </div>
          </div>
        </Case>

        <Case
          id="orgflow"
          title="OrgFlow"
          intro="Zwei Jahre lang hat mein Abiturjahrgang damit Aufgaben, Schichten und Kasse organisiert."
          facts={[
            ["Für", "Abiturjahrgang 2026, 73 Mitglieder"],
            ["Stand", "Abgeschlossen, genutzt 2024 bis Juni 2026"],
            ["Technik", "Next.js, TypeScript, Supabase, Stripe"],
          ]}
        >
          <Stage color="#dce4ec" className={styles.stageDuo}>
            <Shot file="orgflow-schichten" alt="Schichtplanung in OrgFlow mit belegten und freien Plätzen" sizes="(max-width: 600px) 90vw, 860px" />
            <Shot file="orgflow-mobil" alt="Persönliche Startseite mit Punktestand und offenen Aufgaben auf dem Handy" phone />
          </Stage>
          <div className={styles.body}>
            <div>
              <h3>Worum es geht</h3>
              <p>
                Als Jahrgangssprecher war ich für rund 25.000 Euro Budget und die Organisation bis zum Abitur
                mitverantwortlich. Bei 73 Leuten bleibt die Arbeit schnell an wenigen hängen, wenn niemand sieht, wer schon
                was gemacht hat.
              </p>
              <p>
                OrgFlow macht das sichtbar. Erledigte Aufgaben und Schichten geben Punkte, und neue Aufgaben lassen sich
                automatisch zuerst an diejenigen verteilen, die bisher wenig übernommen haben.
              </p>
            </div>
            <div>
              <h3>Wie es gebaut ist</h3>
              <ul>
                <li><strong>Schichten zum Selbsteintragen</strong>, mit Anwesenheit per QR-Code und Liste als PDF.</li>
                <li><strong>Kasse mit Kategorien</strong>, laufendem Saldo und CSV-Export für die Abrechnung.</li>
                <li><strong>Mitglieder per Excel-Import</strong> und Einladungslink, mit Rollen für Leitung, Teams und Mitglieder.</li>
                <li><strong>Mehrere Organisationen</strong> laufen getrennt voneinander in derselben Anwendung. Ein Abomodell mit Stripe ist angelegt.</li>
              </ul>
            </div>
          </div>
          <div className={styles.gallery}>
            <Detail color="#dce4ec" file="orgflow-aufgaben" alt="Aufgabenboard mit Teams, Fristen und automatischer Zuteilung" title="Aufgaben">
              Nach Teams gefiltert, mit Beleg zur Aufgabe und Zuteilung nach bisherigem Einsatz.
            </Detail>
            <Detail color="#dce4ec" file="orgflow-finanzen" alt="Finanzübersicht mit Einnahmen, Ausgaben, Verlauf und Buchungen" title="Finanzen">
              Einnahmen und Ausgaben über sechs Monate, darunter jede Buchung mit Saldo.
            </Detail>
          </div>
        </Case>

        <Case
          id="cabisino"
          title="Cabisino"
          intro="Die Ticket-App zu unserem Abiball: online anmelden, QR-Ticket bekommen, am Einlass scannen, Sitzplatz finden."
          facts={[
            ["Für", "Abiball im Zollhaus Leer, 256 Gäste"],
            ["Stand", "Abgeschlossen, genutzt im Juni 2026"],
            ["Technik", "Next.js, TypeScript, Supabase, PDF-Export"],
          ]}
        >
          <Stage color="#13231a">
            <div className={styles.phones}>
              <Shot file="cabisino-anmeldung" alt="Voranmeldung im Casino-Design mit Vor- und Nachname" phone />
              <Shot file="cabisino-ticket" alt="Fertiges Ticket mit QR-Code, Begleitung und Betrag" phone />
              <Shot file="cabisino-kasse" alt="Ticketkasse mit Anmeldungen, bezahlten Tickets und Einnahmen" phone />
            </div>
          </Stage>
          <div className={styles.body}>
            <div>
              <h3>Vor dem Abend</h3>
              <p>
                Gäste melden sich mit Begleitung an und tragen ein, neben wem sie sitzen möchten. Das
                Team hakt Zahlungen in der Ticketkasse ab und sieht dort jederzeit, was noch offen ist.
              </p>
            </div>
            <div>
              <h3>Am Abend</h3>
              <p>
                Ein Handy am Eingang genügt zum Scannen. Tischaufsteller, Platzkarten und die Pinnwand mit allen Namen
                kommen als druckfertige Dateien aus derselben App. Wer seinen Platz sucht, findet ihn über einen
                QR-Code.
              </p>
            </div>
          </div>
          <div className={styles.demo}>
            <h3>Saalplan zum Ausprobieren</h3>
            <p>
              Das ist der echte Verteilalgorithmus mit dem echten Grundriss. Er liest Wünsche wie „mit Lea Muster“, hält
              Gruppen zusammen und trennt sie nur, wenn ein Tisch nicht reicht. Tisch 12 bleibt als Reserve frei. Tippe
              einen Tisch an, um zu sehen, wer dort sitzt. Die Namen sind erfunden.
            </p>
            <SeatingDemo />
          </div>
        </Case>

        <Case
          id="burgerstation"
          title="Burgerstation Leer"
          intro="Website für ein Smashburger-Restaurant in Leer, mit eigener Speisekarte, Warenkorb und Anbindung an die Kasse."
          facts={[
            ["Für", "Restaurant in Leer, eröffnet im Mai 2026"],
            ["Aufgabe", "Gestaltung, Frontend und Bestellstrecke"],
            ["Technik", "React, Vite, Tailwind CSS, Express, SumUp"],
          ]}
        >
          <Stage color="#f3e98c" className={styles.stageDuo}>
            <Shot file="burgerstation-start" alt="Startseite der Burgerstation mit gezeichnetem Burger und Preis" sizes="(max-width: 600px) 90vw, 860px" />
            <Shot file="burgerstation-warenkorb" alt="Warenkorb mit zwei Burgern und Zwischensumme auf dem Handy" phone />
          </Stage>
          <div className={styles.body}>
            <div>
              <h3>Gestaltung</h3>
              <p>
                Dicke Konturen, harte Schatten, warmes Gelb. Die Burger auf der Karte sind gezeichnet statt fotografiert,
                alle im selben Stil und passend zu ihren Zutaten.
              </p>
            </div>
            <div>
              <h3>Bestellstrecke</h3>
              <ul>
                <li><strong>Bestätigung per E-Mail-Code</strong> gegen Spaßbestellungen, mit Sperre für Wegwerfadressen und zu viele Versuche.</li>
                <li><strong>Übergabe an die SumUp-Kasse</strong>, damit im Laden niemand Bestellungen abtippt.</li>
              </ul>
            </div>
          </div>
          <div className={styles.demo}>
            <Stage color="#f3e98c">
              <Shot file="burgerstation-menue" alt="Speisekarte mit sechs gezeichneten Burgern, Zutaten und Preisen" />
            </Stage>
          </div>
        </Case>

        <Case
          id="lernplattformen"
          title="Drei Lernplattformen"
          intro="Für jeden meiner Leistungskurse habe ich mir die App gebaut, mit der ich selbst lernen wollte."
          facts={[
            ["Für", "Meine Abiturvorbereitung 2026"],
            ["Fächer", "Informatik, Physik, Politik-Wirtschaft"],
            ["Technik", "React, Next.js, Vite, p5.js"],
          ]}
        >
          <div className={styles.gallery} style={{ marginTop: 0 }}>
            <Detail color="#101a33" file="lernen-informatik" alt="SQL-Referenz der Informatik-Plattform mit Syntax und typischen Fehlern" title="Informatik">
              Ein Lernpfad in 15 Etappen, SQL-Labor und Visualisierungen, etwa zu Huffman-Bäumen, Hamming-Code, endlichen
              Automaten und Kellerautomaten.
            </Detail>
            <Detail color="#cfdcf3" file="lernen-politik" alt="Startseite der Politik-Wirtschaft-Plattform mit vier Kurshalbjahren" title="Politik-Wirtschaft">
              Vier Kurshalbjahre mit Quiz, Karteikarten und Lernplakaten, passend zum niedersächsischen Lehrplan.
            </Detail>
          </div>
          <div className={styles.demo}>
            <h3>Physik: Licht am Doppelspalt</h3>
            <p>
              Eine Simulation aus der Physik-Plattform mit 32 Lektionen. Verändere Spaltabstand, Spaltbreite und
              Wellenlänge und sieh zu, wie sich das Muster auf dem Schirm verschiebt. Die Berechnung stammt aus der App,
              für diese Seite habe ich nur die Darstellung angepasst.
            </p>
            <DoubleSlitDemo />
          </div>
        </Case>

        <section aria-labelledby="weitere-title" className={styles.case}>
          <h2 id="weitere-title" className={styles.sectionTitle}>Weitere Arbeiten</h2>
          <div className={styles.smaller}>
            <article>
              <Stage color="#dfe6f2">
                <div className={styles.phones}>
                  <Shot file="zeiterfassung-monat" alt="Monatsübersicht der Zeiterfassung mit Einträgen" phone />
                  <Shot file="zeiterfassung-sprache" alt="Spracheingabe der Zeiterfassung, bereit zum Sprechen" phone />
                </div>
              </Stage>
              <h3>Zeiterfassung per Sprache</h3>
              <p>
                Gedacht für ein Bestattungsunternehmen: Einsatz ansagen, die KI macht daraus einen Eintrag mit Datum,
                Uhrzeit und Tätigkeit. Einträge bleiben auf dem Gerät gespeichert, der Monat kommt als PDF heraus.
              </p>
            </article>
            <article>
              <Stage color="#c9d7e6">
                <Shot file="fussbodenheizung" alt="Startseite für einen Fußbodenheizungsbetrieb mit Anfrageformular" sizes="(max-width: 860px) 90vw, 560px" />
              </Stage>
              <h3>Website für einen Heizungsbetrieb</h3>
              <p>
                Demo-Website für einen Fachbetrieb für Fußbodenheizungen, mit Leistungen, Referenzen und Anfrageformular.
                Reines HTML und CSS, ohne Framework.
              </p>
            </article>
          </div>
          <dl className={styles.also}>
            <div>
              <dt>Finanzanalyse mit KI</dt>
              <dd>Private App, die ich täglich nutze. Sie wertet Einnahmen und Ausgaben über die Anthropic-API aus. Next.js und Supabase.</dd>
            </div>
            <div>
              <dt>Software für Gebäudereinigung</dt>
              <dd>In Entwicklung. Mehrsprachige Anwendung mit Next.js, Supabase und Automatisierungen in n8n.</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="koennen-title" className={styles.case}>
          <h2 id="koennen-title" className={styles.sectionTitle}>Was ich kann, und wo man es sieht</h2>
          <dl className={styles.skills}>
            <div>
              <dt>Webanwendungen von Anfang bis Betrieb</dt>
              <dd>Next.js, React und TypeScript, vom ersten Entwurf bis zum laufenden System: <a href="#quorum">Quorum</a>, <a href="#orgflow">OrgFlow</a>, <a href="#hermann">Hermann</a>.</dd>
            </div>
            <div>
              <dt>Datenbank, Rollen und Rechte</dt>
              <dd>Postgres mit Supabase, Zugriffsregeln pro Zeile und Tests, die sie prüfen: <a href="#quorum">Quorum</a>.</dd>
            </div>
            <div>
              <dt>Apps ohne Server</dt>
              <dd>Speicherung im Browser, Offline-Betrieb, Installation auf dem Startbildschirm: <a href="#hermann">Hermann</a>.</dd>
            </div>
            <div>
              <dt>Vorhandene Dokumente weiterverwenden</dt>
              <dd>Excel-Vorlagen und PDF-Formulare ausfüllen, einlesen und unterschreiben: <a href="#hermann">Hermann</a>. Druckvorlagen erzeugen: <a href="#cabisino">Cabisino</a>.</dd>
            </div>
            <div>
              <dt>Schnittstellen</dt>
              <dd>Google Kalender, Meet und Drive in <a href="#quorum">Quorum</a>, SumUp bei der <a href="#burgerstation">Burgerstation</a>, Stripe in <a href="#orgflow">OrgFlow</a>.</dd>
            </div>
            <div>
              <dt>KI in Anwendungen</dt>
              <dd>Sprache zu strukturierten Daten in der <a href="#weitere-title">Zeiterfassung</a>, Auswertung von Einnahmen und Ausgaben in der Finanz-App.</dd>
            </div>
            <div>
              <dt>Algorithmen und Simulationen</dt>
              <dd>Sitzplatzverteilung in <a href="#cabisino">Cabisino</a>, Physik- und Informatikmodelle in den <a href="#lernplattformen">Lernplattformen</a>.</dd>
            </div>
            <div>
              <dt>Gestaltung</dt>
              <dd>Jede App hat ein eigenes Aussehen, das zu ihren Leuten passt, von der <a href="#burgerstation">Burgerstation</a> bis zu <a href="#quorum">Quorum</a>.</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="person-title" className={`${styles.case} ${styles.about}`}>
          <Image src="/images/leon-wenke.jpg" alt="Leon Wenke" width={512} height={512} sizes="220px" />
          <div>
            <h2 id="person-title" className={styles.sectionTitle}>Wie ich arbeite</h2>
            <p>
              Ich entwickle KI-gestützt, mit Claude Code, Cursor und Codex. Deshalb kann ich allein Anwendungen dieser
              Größe bauen. Was gebaut wird, wie es sich anfühlt, was getestet sein muss und wann es fertig ist,
              entscheide ich.
            </p>
            <p style={{ color: "var(--soft)" }}>
              Abitur 2026 am Teletta-Groß-Gymnasium in Leer, seit September 2026 Bundesfreiwilliger beim THW. LYNIQ gibt
              es seit April 2025. Kurse bei Anthropic habe ich zur Claude-API, zu Claude Code und zum Model Context
              Protocol abgeschlossen.
            </p>
          </div>
        </section>

        <section id="kontakt" aria-labelledby="kontakt-title" className={styles.contact}>
          <h2 id="kontakt-title" className={styles.sectionTitle}>Projekt besprechen</h2>
          <p>
            Für klar abgegrenzte Frontend-Aufgaben, kleinere Webtools und digitale Abläufe bin ich nach Absprache remote
            verfügbar. Umfang, Termine und Abnahme klären wir vor dem Auftrag. Weitere Einblicke in die Apps zeige ich
            gern im Gespräch.
          </p>
          <a href={`mailto:${EMAIL}?subject=Projektanfrage%20LYNIQ`} className={styles.cta}>{EMAIL}</a>
          <p style={{ marginTop: 20 }}>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline", textUnderlineOffset: 4 }}>Leon Wenke auf LinkedIn</a>
          </p>
        </section>
      </main>
      <MinimalFooter />
      <InitialHashScroll />
    </div>
  );
}
