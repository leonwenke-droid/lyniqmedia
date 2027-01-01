import type { Entry } from "./assign-seats";

// Vollständig erfundene Gästeliste. Gleicher Startwert ergibt immer dieselbe Liste,
// damit Server und Browser dasselbe rendern.
const FIRST = "Mara Jonas Lea Emil Sophie Noah Karim Tjark Wiebke Enno Fenna Hauke Jule Keno Lina Malte Nele Ole Rieke Tomke Vera Wilko Yara Bente Claas Eike Frauke Gesa Hilke Jelto".split(" ");
const LAST = "Beispiel Muster Probst Testmann Platzhalter Vorlage Exempel Modell Entwurf Skizze".split(" ");

export const DEMO_PERSONS = 256;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createDemoGuests(seed: number): Entry[] {
  const random = mulberry32(seed);
  const used = new Set<string>();
  const entries: Entry[] = [];
  let persons = 0;

  while (persons < DEMO_PERSONS) {
    const vorname = FIRST[Math.floor(random() * FIRST.length)];
    const nachname = LAST[Math.floor(random() * LAST.length)];
    const id = `${vorname} ${nachname}`;
    if (used.has(id)) continue;
    used.add(id);
    const total = Math.min(2 + Math.floor(random() * 3), DEMO_PERSONS - persons);
    entries.push({ id, vorname, nachname, total_persons: total, sitzwunsch: null });
    persons += total;
  }

  // Kleine Freundesgruppen wünschen sich gegenseitig an den Tisch.
  for (let i = 0; i + 3 < entries.length; ) {
    const size = 2 + Math.floor(random() * 2);
    if (random() < 0.8) {
      for (let k = 0; k < size; k++) {
        entries[i + k].sitzwunsch = `mit ${entries[i + ((k + 1) % size)].id}`;
      }
    }
    i += size;
  }
  return entries;
}
