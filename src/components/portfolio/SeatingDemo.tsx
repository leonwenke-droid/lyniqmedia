"use client";

import { useMemo, useState } from "react";
import { assignSeats, buildWishContext, getTableSatisfaction, type TableSatisfaction } from "./assign-seats";
import { createDemoGuests, DEMO_PERSONS } from "./demo-guests";
import { FloorplanArchitecture } from "./floorplan-architecture";
import { TABLE_POLYGONS } from "./floorplan-table-polygons";
import { ZOLLHAUS_TABLE_NUMBERS } from "./zollhaus-tables";
import styles from "./portfolio.module.css";

const FILL: Record<TableSatisfaction, string> = {
  full: "#c9a227",
  none: "#4f5b52",
  partial: "#d97a34",
  conflict: "#d15656",
  overfull: "#d15656",
};

const LEGEND: [string, string][] = [
  [FILL.full, "Wünsche erfüllt"],
  [FILL.partial, "teilweise erfüllt"],
  [FILL.none, "ohne Wunsch"],
];

export default function SeatingDemo() {
  const [seed, setSeed] = useState(2026);
  const [selected, setSelected] = useState(12);

  const { result, satisfaction } = useMemo(() => {
    const guests = createDemoGuests(seed);
    const assigned = assignSeats(guests);
    const wishes = buildWishContext(guests);
    return {
      result: assigned,
      satisfaction: assigned.tables.map((table) =>
        getTableSatisfaction(table, guests, assigned.unfulfilledWishes, wishes),
      ),
    };
  }, [seed]);

  const table = result.tables[selected];

  return (
    <div className={styles.seating}>
      <div className={styles.seatingBar}>
        <p aria-live="polite">
          <strong>{DEMO_PERSONS}</strong> Personen, <strong>{result.stats.fulfilledWishes}</strong> von{" "}
          <strong>{result.stats.totalWishes}</strong> Sitzwünschen erfüllt
        </p>
        <button type="button" onClick={() => setSeed((value) => value + 1)}>
          Neue Gästeliste verteilen
        </button>
      </div>

      <div className={styles.seatingScroll} tabIndex={0} role="group" aria-label="Saalplan, seitlich scrollbar">
        <svg viewBox="180 360 1600 480" aria-label="Interaktiver Saalplan mit 49 Tischen" role="group">
          <FloorplanArchitecture />
          {ZOLLHAUS_TABLE_NUMBERS.map((number, index) => {
            const { points, tx, ty } = TABLE_POLYGONS[number];
            const seats = result.tables[index].seatsUsed;
            const active = index === selected;
            return (
              <g
                key={number}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                aria-label={`Tisch ${number}, ${seats} Personen`}
                className={styles.seatTable}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelected(index);
                  }
                }}
              >
                <polygon
                  points={points}
                  fill={seats === 0 ? "transparent" : FILL[satisfaction[index]]}
                  stroke={active ? "#ffffff" : seats === 0 ? "#4f5b52" : "none"}
                  strokeWidth={active ? 6 : 2}
                />
                <text x={tx} y={ty + 1} textAnchor="middle" fontSize={22} fontWeight={700} fill={seats === 0 || satisfaction[index] === "none" ? "#ffffff" : "#10170f"}>
                  {number}
                </text>
                <text x={tx} y={ty + 21} textAnchor="middle" fontSize={15} fill={seats === 0 || satisfaction[index] === "none" ? "#ffffff" : "#10170f"}>
                  {seats}/8
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className={styles.seatingFoot}>
        <div aria-live="polite" className={styles.seatingGuests}>
          <h4>Tisch {ZOLLHAUS_TABLE_NUMBERS[selected]}</h4>
          {table.entries.length === 0 ? (
            <p>Bleibt frei, als Reserve für Umzüge am Abend.</p>
          ) : (
            <ul>
              {table.entries.map((entry) => (
                <li key={entry.id}>
                  {entry.id}
                  <span>
                    {" "}
                    {entry.total_persons === 1 ? "allein" : `mit Begleitung (${entry.total_persons} Personen)`}
                    {entry.sitzwunsch ? `, möchte ${entry.sitzwunsch} sitzen` : ""}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ul className={styles.legend}>
          {LEGEND.map(([color, label]) => (
            <li key={label}>
              <i style={{ background: color }} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
