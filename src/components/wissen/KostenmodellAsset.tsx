/** SSR-safe cost model — no fake euro amounts, qualitative cost drivers only */

const BLOCKS = [
  {
    id: "discovery",
    label: "Discovery / Prozess",
    hint: "Scope, Edge Cases, Messziele",
    weight: "mittel–hoch",
  },
  {
    id: "engineering",
    label: "Engineering",
    hint: "Workflows, Orchestration, Tests",
    weight: "oft dominant",
  },
  {
    id: "integrations",
    label: "Integrationen",
    hint: "CRM, Mail, Kalender, APIs, Legacy",
    weight: "oft dominant",
  },
  {
    id: "infra",
    label: "Infrastruktur",
    hint: "Hosting, Queues, Secrets, Logging",
    weight: "laufend",
  },
  {
    id: "ai",
    label: "KI / API",
    hint: "Tokens, Modelle, Embedding, RAG",
    weight: "häufig kleiner als erwartet",
  },
  {
    id: "ops",
    label: "Betrieb",
    hint: "Monitoring, Prompt-/Rule-Updates, Support",
    weight: "laufend",
  },
] as const;

export default function KostenmodellAsset() {
  return (
    <figure className="wissen-asset" aria-labelledby="kostenmodell-title">
      <figcaption id="kostenmodell-title" className="wissen-asset__caption">
        Kostenmodell einer KI-Automatisierung (qualitativ)
      </figcaption>
      <p className="wissen-asset__note">
        Keine Euro-Beträge — die Anteile verschieben sich je nach Prozess und
        Systemlandschaft. Tokenkosten sind oft nicht der größte Block.
      </p>
      <ul className="wissen-cost-tree">
        <li className="wissen-cost-tree__root">
          <span className="wissen-cost-tree__label">Gesamtkosten</span>
          <ul>
            {BLOCKS.map((block) => (
              <li key={block.id}>
                <div className="wissen-cost-tree__row">
                  <span className="wissen-cost-tree__label">{block.label}</span>
                  <span className="wissen-cost-tree__weight">{block.weight}</span>
                </div>
                <span className="wissen-cost-tree__hint">{block.hint}</span>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </figure>
  );
}
