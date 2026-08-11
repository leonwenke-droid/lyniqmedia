import Link from "next/link";

export type Crumb = {
  label: string;
  href?: string;
};

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  if (items.length === 0) return null;

  return (
    <nav aria-label="Brotkrumen" style={{ marginBottom: "28px" }}>
      <ol
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "8px",
        }}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li
              key={`${item.label}-${index}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "10px",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                color: isLast ? "rgba(245,249,255,0.55)" : "rgba(245,249,255,0.35)",
              }}
            >
              {index > 0 ? (
                <span aria-hidden="true" style={{ color: "rgba(0,194,203,0.35)" }}>
                  /
                </span>
              ) : null}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  style={{
                    color: "rgba(245,249,255,0.45)",
                    textDecoration: "none",
                  }}
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
