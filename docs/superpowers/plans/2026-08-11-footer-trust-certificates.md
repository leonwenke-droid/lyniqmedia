# Footer Trust Line & Certificates Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a quiet Anthropic trust line in the site footer, a one-line note on Über-mich, and a `/zertifikate` list page that serves the five local Certificate of Completion PDFs.

**Architecture:** Shared certificate metadata lives in `src/lib/certificates.ts`. PDFs are static files under `public/certificates/`. The new page lists them; Footer and Über-mich only link to `/zertifikate`. Footer bottom bar becomes a two-row column (legal row + trust row).

**Tech Stack:** Next.js App Router, React, existing inline styles / `globals.css` footer classes, `PageShell`, no new UI libraries.

**Spec:** `docs/superpowers/specs/2026-08-11-footer-trust-certificates-design.md`

## Global Constraints

- Anthropic only — no Google logo or Google certificates
- No hero / above-the-fold placement; no badge graphics on About
- No new design tokens or color inventing — reuse Footer / Über-mich colors (`#040910`, `rgba(245,249,255,…)`, `#00c2cb`, fonts Sora / DM Sans / JetBrains Mono)
- Footer trust typography quieter than menu links (`0.5`) — use ~`rgba(245,249,255,0.14–0.18)` and logo `opacity ≈ 0.55`
- Footer copy: `Zertifiziert in KI-Entwicklung`
- About copy: `Zertifiziert von Anthropic in KI-Entwicklung.`
- Page H1: `KI-Zertifizierungen`
- Whole footer trust line links to `/zertifikate`
- Do **not** commit until Leon reviews the diff (he asked to see the diff before commit). Skip per-task `git commit` steps; stage nothing until final review unless he explicitly says to commit.

---

## File Structure

| File | Responsibility |
|---|---|
| `src/lib/certificates.ts` | Canonical list: title + public PDF path |
| `public/certificates/*.pdf` | Five renamed Anthropic PDFs |
| `src/app/zertifikate/page.tsx` | List page + metadata |
| `src/app/sitemap.ts` | Include `/zertifikate` |
| `src/components/Footer.tsx` | Trust row UI + link |
| `src/components/AnthropicMark.tsx` | Small inline SVG wordmark (opacity controlled by parent) |
| `src/app/globals.css` | `site-footer__bar` column + trust-row helpers |
| `src/app/ueber-mich/page.tsx` | One-liner after `// WER ICH BIN` |

---

### Task 1: Certificate data + PDF assets

**Files:**
- Create: `src/lib/certificates.ts`
- Create: `public/certificates/claude-with-the-anthropic-api.pdf`
- Create: `public/certificates/claude-code-in-action.pdf`
- Create: `public/certificates/introduction-to-model-context-protocol.pdf`
- Create: `public/certificates/claude-101.pdf`
- Create: `public/certificates/ai-fluency-framework-foundations.pdf`

**Interfaces:**
- Produces: `export type Certificate = { title: string; href: string }; export const CERTIFICATES: Certificate[]`

- [ ] **Step 1: Create `public/certificates/` and copy PDFs with stable names**

```bash
mkdir -p "public/certificates"
cp "/Users/londinium06/Downloads/certificate-5t74fbucswoo-1786407601.pdf" \
  "public/certificates/claude-with-the-anthropic-api.pdf"
cp "/Users/londinium06/Downloads/certificate-94j3k55aucqg-1786404986.pdf" \
  "public/certificates/claude-code-in-action.pdf"
cp "/Users/londinium06/Downloads/certificate-aoeq3xbae59y-1786403325.pdf" \
  "public/certificates/introduction-to-model-context-protocol.pdf"
cp "/Users/londinium06/Downloads/certificate-u6p383zamge7-1786397835.pdf" \
  "public/certificates/claude-101.pdf"
cp "/Users/londinium06/Downloads/certificate-vuot63sguptf-1786400862.pdf" \
  "public/certificates/ai-fluency-framework-foundations.pdf"
```

- [ ] **Step 2: Verify five files exist and are non-empty**

```bash
ls -la public/certificates/
# Expected: five PDFs, each > 50KB
```

- [ ] **Step 3: Add `src/lib/certificates.ts`**

```ts
export type Certificate = {
  title: string;
  href: string;
};

export const CERTIFICATES: Certificate[] = [
  {
    title: "Claude with the Anthropic API",
    href: "/certificates/claude-with-the-anthropic-api.pdf",
  },
  {
    title: "Claude Code in Action",
    href: "/certificates/claude-code-in-action.pdf",
  },
  {
    title: "Introduction to Model Context Protocol",
    href: "/certificates/introduction-to-model-context-protocol.pdf",
  },
  {
    title: "Claude 101",
    href: "/certificates/claude-101.pdf",
  },
  {
    title: "AI Fluency: Framework & Foundations",
    href: "/certificates/ai-fluency-framework-foundations.pdf",
  },
];
```

- [ ] **Step 4: Smoke-check module resolves (no commit)**

```bash
npx tsc --noEmit -p tsconfig.json 2>&1 | head -40
# Expected: no errors related to certificates.ts (project may have unrelated noise — fix only if this file is cited)
```

---

### Task 2: `/zertifikate` list page

**Files:**
- Create: `src/app/zertifikate/page.tsx`
- Consumes: `CERTIFICATES` from `@/lib/certificates`
- Pattern reference: `src/app/ueber-mich/page.tsx` (PageShell, eyebrow, typography)

**Interfaces:**
- Consumes: `Certificate`, `CERTIFICATES`
- Produces: route `/zertifikate` with metadata canonical `https://lyniqmedia.com/zertifikate`

- [ ] **Step 1: Create the page**

```tsx
import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { CERTIFICATES } from "@/lib/certificates";

export const metadata: Metadata = {
  title: "KI-Zertifizierungen — Anthropic",
  description:
    "Anthropic Certificates of Completion von Leon Wenke — Claude API, Claude Code, MCP, Claude 101, AI Fluency.",
  alternates: { canonical: "https://lyniqmedia.com/zertifikate" },
};

export default function ZertifikatePage() {
  return (
    <PageShell>
      <div
        style={{
          minHeight: "100vh",
          padding: "140px 56px 80px",
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          <div style={{ width: "32px", height: "1px", background: "#00c2cb" }} />
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "#00c2cb",
              textTransform: "uppercase",
            }}
          >
            Zertifikate
          </span>
        </div>

        <h1
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 800,
            color: "#f5f9ff",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            marginBottom: "12px",
          }}
        >
          KI-Zertifizierungen
        </h1>

        <p
          style={{
            fontFamily: "DM Sans, sans-serif",
            fontSize: "15px",
            fontWeight: 300,
            color: "rgba(245,249,255,0.45)",
            lineHeight: 1.7,
            marginBottom: "40px",
            maxWidth: "48ch",
          }}
        >
          Anthropic · Certificate of Completion — Leon Wenke.
        </p>

        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          {CERTIFICATES.map((cert) => (
            <li key={cert.href}>
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "16px",
                  padding: "20px 24px",
                  background: "rgba(10,21,37,0.6)",
                  border: "0.5px solid rgba(0,194,203,0.08)",
                  borderRadius: "8px",
                  textDecoration: "none",
                }}
              >
                <span
                  style={{
                    fontFamily: "DM Sans, sans-serif",
                    fontSize: "16px",
                    fontWeight: 300,
                    color: "rgba(245,249,255,0.75)",
                    lineHeight: 1.4,
                  }}
                >
                  {cert.title}
                </span>
                <span
                  style={{
                    fontFamily: "JetBrains Mono, monospace",
                    fontSize: "9px",
                    letterSpacing: "1px",
                    color: "rgba(245,249,255,0.25)",
                    flexShrink: 0,
                  }}
                >
                  PDF
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
```

- [ ] **Step 2: Verify page compiles in build (or dev)**

```bash
# If dev server already running, open /zertifikate; otherwise:
npm run build 2>&1 | tail -30
# Expected: route /zertifikate present; build succeeds
```

- [ ] **Step 3: Manual check** — open `/zertifikate`, confirm five rows and each PDF opens in a new tab. No commit.

---

### Task 3: Sitemap entry

**Files:**
- Modify: `src/app/sitemap.ts` (after the `ueber-mich` entry ~lines 36–40)

**Interfaces:**
- Consumes: existing `loc()` helper
- Produces: sitemap URL `https://lyniqmedia.com/zertifikate`

- [ ] **Step 1: Insert sitemap item after `ueber-mich`**

```ts
    {
      url: loc("ueber-mich"),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: loc("zertifikate"),
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
```

- [ ] **Step 2: Confirm `loc("zertifikate")` appears when evaluating sitemap**

```bash
npx --yes tsx -e "const s = require('./src/app/sitemap.ts');" 2>/dev/null || true
# Prefer: start next and curl /sitemap.xml | grep zertifikate
# Expected: https://lyniqmedia.com/zertifikate
```

No commit.

---

### Task 4: Anthropic mark + Footer trust row

**Files:**
- Create: `src/components/AnthropicMark.tsx`
- Modify: `src/components/Footer.tsx` (bottom `site-footer__bar` block ~291–326)
- Modify: `src/app/globals.css` (`.site-footer__bar` ~1408–1451)

**Interfaces:**
- Produces: `AnthropicMark({ size?: number })` — inline SVG, `aria-hidden` when used next to visible text
- Footer trust `Link` href `/zertifikate`

- [ ] **Step 1: Create `AnthropicMark.tsx`**

Use a compact wordmark SVG approximating Anthropic’s “ANTHROP\C” letterforms (text-in-SVG is fine if paths are unavailable — keep it muted):

```tsx
export default function AnthropicMark({
  height = 12,
}: {
  height?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      height={height}
      viewBox="0 0 88 14"
      fill="currentColor"
      style={{ display: "block", flexShrink: 0 }}
    >
      <text
        x="0"
        y="11"
        fontFamily="system-ui, sans-serif"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.6"
      >
        ANTHROP\C
      </text>
    </svg>
  );
}
```

- [ ] **Step 2: Update footer CSS — bar becomes column; inner row keeps old horizontal layout**

Replace `.site-footer__bar` rules with:

```css
.site-footer__bar {
  border-top: 0.5px solid rgba(245, 249, 255, 0.05);
  padding-top: 24px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 14px;
}

.site-footer__bar-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.site-footer__trust {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-family: "JetBrains Mono", monospace;
  font-size: 10px;
  letter-spacing: 1px;
  line-height: 1.5;
  color: rgba(245, 249, 255, 0.16);
  text-decoration: none;
  opacity: 0.9;
  transition: color 0.25s, opacity 0.25s;
}

.site-footer__trust:hover {
  color: rgba(245, 249, 255, 0.28);
  opacity: 1;
}

.site-footer__trust-mark {
  opacity: 0.55;
  color: rgba(245, 249, 255, 0.55);
}
```

In the mobile `@media (max-width: 767px)` block, change the existing `.site-footer__bar` override to:

```css
  .site-footer__bar-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
```

(Remove the old `flex-direction: column` on `.site-footer__bar` itself in that media query — the bar is already a column.)

- [ ] **Step 3: Update `Footer.tsx` bar markup**

Import `AnthropicMark`. Replace the `site-footer__bar` block with:

```tsx
      <div className="site-footer__bar">
        <div className="site-footer__bar-row">
          <span
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "10px",
              letterSpacing: "1px",
              lineHeight: 1.7,
              color: "rgba(245,249,255,0.18)",
            }}
          >
            © 2026 LYNIQ · Leon Wenke
            <br />
            Alte Poststraße 17a, 26835 Holtland
            <br />
            +49 (0) 1517 5007219
            <br />
            <a
              href="mailto:info@lyniqmedia.com"
              style={{ color: "rgba(245,249,255,0.18)", textDecoration: "none" }}
            >
              info@lyniqmedia.com
            </a>
          </span>
          <div className="site-footer__legal-links">
            {[
              { text: "Impressum", href: "/impressum" },
              { text: "Datenschutz", href: "/datenschutz" },
              { text: "AGB", href: "/agb" },
              { text: "Cookie-Einstellungen", href: "#cookie-settings" },
            ].map((link) => (
              <FooterLink key={link.text} href={link.href} variant="bottom">
                {link.text}
              </FooterLink>
            ))}
          </div>
        </div>
        <Link
          href="/zertifikate"
          className="site-footer__trust"
          aria-label="Anthropic-Zertifikate ansehen"
        >
          <span>Zertifiziert in KI-Entwicklung</span>
          <span className="site-footer__trust-mark">
            <AnthropicMark height={11} />
          </span>
        </Link>
      </div>
```

- [ ] **Step 4: Visual check** — desktop + narrow viewport: trust row under legal, wraps without blowing up footer; quieter than Impressum links; click → `/zertifikate`. No commit.

---

### Task 5: Über-mich one-liner

**Files:**
- Modify: `src/app/ueber-mich/page.tsx` (bio cards map ~156–204)

**Interfaces:**
- Consumes: Next `Link` to `/zertifikate`
- Produces: one muted sentence after `// WER ICH BIN` body text

- [ ] **Step 1: Extend section type and render footnote only for WER ICH BIN**

Change the mapped array entries so the first includes `note`, then render it under the `<p>`:

```tsx
        {[
          {
            label: "// WER ICH BIN",
            text: "Du bekommst keinen Agentur-Account-Manager der dein Projekt delegiert. Du arbeitest direkt mit dem Entwickler — Leon Wenke, 19, Solo-Founder aus Leer in Ostfriesland. Ich entwickle individuelle KI-Software und digitale Produkte für KMU, die schnelle Ergebnisse brauchen ohne monatelange Agentur-Prozesse.",
            note: "Zertifiziert von Anthropic in KI-Entwicklung.",
          },
          {
            label: "// WAS MICH ANTREIBT",
            text: "KMU stecken zwischen zwei schlechten Optionen: teure Agenturen die Monate brauchen, oder generische No-Code-Tools die nicht passen. Ich schließe diese Lücke. Individuelle Lösung, in einer Woche geliefert, zu einem Preis der für ein mittelständisches Unternehmen Sinn macht.",
          },
          {
            label: "// WIE ICH ARBEITE",
            text: "Kein Overhead, kein Outsourcing, keine Überraschungen. Vom ersten Gespräch bis zum Launch arbeite ich persönlich an deinem Projekt. Du siehst täglich Fortschritt. MVP in einer Woche ist kein Versprechen — es ist mein nachgewiesener Standard.",
          },
        ].map((section) => (
```

Inside the card, after the body `<p>`, add:

```tsx
            {"note" in section && section.note ? (
              <p
                style={{
                  fontFamily: "DM Sans, sans-serif",
                  fontSize: "14px",
                  fontWeight: 300,
                  color: "rgba(245,249,255,0.4)",
                  lineHeight: 1.6,
                  margin: "14px 0 0",
                }}
              >
                <Link
                  href="/zertifikate"
                  style={{
                    color: "rgba(245,249,255,0.4)",
                    textDecoration: "none",
                    borderBottom: "0.5px solid rgba(245,249,255,0.15)",
                  }}
                >
                  {section.note}
                </Link>
              </p>
            ) : null}
```

Ensure `Link` is already imported from `next/link` (it is on this page).

- [ ] **Step 2: Open `/ueber-mich`** — one line under WER ICH BIN, text only, links to `/zertifikate`. No badge. No commit.

---

### Task 6: End-to-end verification + diff for Leon

**Files:** none new — verify all previous

- [ ] **Step 1: Build**

```bash
npm run build
# Expected: success; routes include /zertifikate
```

- [ ] **Step 2: Checklist**

- [ ] Footer trust row under bottom bar, quiet contrast
- [ ] Trust line → `/zertifikate`
- [ ] Five PDFs open from list
- [ ] About one-liner present + linked
- [ ] `/sitemap.xml` contains `zertifikate`
- [ ] Mobile footer not inflated

- [ ] **Step 3: Show diff to Leon (do not commit yet)**

```bash
git status
git diff --stat
git diff
```

Paste a short summary of the diff in chat and wait for explicit commit approval.

---

## Spec coverage (self-review)

| Spec requirement | Task |
|---|---|
| Footer trust under bottom bar | Task 4 |
| Quiet typography / opacity logos | Task 4 |
| Link to `/zertifikate` | Task 4 |
| About one-liner text only | Task 5 |
| List page + PDFs | Tasks 1–2 |
| Sitemap | Task 3 |
| No hero / no Google / no new tokens | Global Constraints |
| Show diff before commit | Task 6 + Global Constraints |

## Placeholder scan

No TBD/TODO placeholders. Commit steps deferred per Leon’s review gate.
