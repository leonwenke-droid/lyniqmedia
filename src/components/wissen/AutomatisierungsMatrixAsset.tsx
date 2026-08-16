/** Prioritization matrix — qualitative, no fake precision */

type Cell = {
  title: string;
  ki: string;
  effort: string;
  note: string;
};

const ROWS: { frequency: string; cells: Cell[] }[] = [
  {
    frequency: "Hoch",
    cells: [
      {
        title: "Hoch standardisiert",
        ki: "Oft klassische Automation",
        effort: "Integration bestimmt Aufwand",
        note: "Erste Kandidaten, wenn Daten klar und APIs da sind.",
      },
      {
        title: "Teilweise unstrukturiert",
        ki: "KI für Text/Sprache sinnvoll",
        effort: "Mittel–hoch",
        note: "Klassifikation, Extraktion, Drafts — mit Guardrails.",
      },
      {
        title: "Stark variabel / kritisch",
        ki: "Human-in-the-loop nötig",
        effort: "Hoch",
        note: "Automatisieren nur Teilschritte oder Eskalationspfade.",
      },
    ],
  },
  {
    frequency: "Mittel",
    cells: [
      {
        title: "Hoch standardisiert",
        ki: "Klassisch oft genug",
        effort: "Mittel",
        note: "Lohnt sich, wenn Wartezeiten oder Fehler teuer sind.",
      },
      {
        title: "Teilweise unstrukturiert",
        ki: "KI prüfen",
        effort: "Mittel",
        note: "MVP auf einen Engpass begrenzen.",
      },
      {
        title: "Stark variabel / kritisch",
        ki: "Eher Assistenz als Autopilot",
        effort: "Hoch relativ zum Nutzen",
        note: "Häufig später priorisieren.",
      },
    ],
  },
  {
    frequency: "Niedrig",
    cells: [
      {
        title: "Hoch standardisiert",
        ki: "Meist nicht lohnend",
        effort: "Fixkosten vs. Nutzen",
        note: "Manuell belassen oder Checkliste.",
      },
      {
        title: "Teilweise unstrukturiert",
        ki: "Selten Priorität",
        effort: "Mittel",
        note: "Nur bei hohem Schaden pro Einzelfall.",
      },
      {
        title: "Stark variabel / kritisch",
        ki: "Nicht als erstes",
        effort: "Hoch",
        note: "Expertise behalten, Tools nur unterstützen.",
      },
    ],
  },
];

export default function AutomatisierungsMatrixAsset() {
  return (
    <figure className="wissen-asset" aria-labelledby="auto-matrix-title">
      <figcaption id="auto-matrix-title" className="wissen-asset__caption">
        Automatisierungs-Matrix: Häufigkeit × Standardisierbarkeit
      </figcaption>
      <p className="wissen-asset__note">
        Orientierungshilfe — keine Punkteskala. Zusätzlich immer
        Datenverfügbarkeit, Fehlerrisiko und Integrationsaufwand prüfen.
      </p>
      <div className="wissen-matrix" role="table" aria-label="Priorisierungsmatrix">
        <div className="wissen-matrix__head" role="row">
          <div role="columnheader" className="wissen-matrix__corner">
            Häufigkeit ↓ / Struktur →
          </div>
          <div role="columnheader">Hoch standardisiert</div>
          <div role="columnheader">Teilweise unstrukturiert</div>
          <div role="columnheader">Variabel / kritisch</div>
        </div>
        {ROWS.map((row) => (
          <div className="wissen-matrix__row" role="row" key={row.frequency}>
            <div role="rowheader" className="wissen-matrix__rowhead">
              {row.frequency}
            </div>
            {row.cells.map((cell) => (
              <div role="cell" className="wissen-matrix__cell" key={cell.title}>
                <strong>{cell.ki}</strong>
                <span>Aufwand: {cell.effort}</span>
                <span>{cell.note}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </figure>
  );
}
