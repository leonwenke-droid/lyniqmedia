# Trust-Zeile & Zertifikate-Seite

**Date:** 2026-08-11  
**Status:** Approved for planning  
**Scope:** Dezente Anthropic-Trust-Zeile im Footer, einzeiliger About-Hinweis, Listen-Seite `/zertifikate` mit PDFs.

## Goal

Besucher sollen auf den ersten Blick (aber ohne Werbe-Charakter) erkennen, dass Leon/LYNIQ in KI-Entwicklung bei Anthropic zertifiziert ist — und bei Interesse die Certificates of Completion einsehen können.

## Non-goals

- Kein Hero-/above-the-fold-Placement
- Kein Google-Logo (keine Google-Zertifikate im Scope)
- Keine Badge-Grafiken in der About-Sektion
- Keine neuen Design-Tokens oder Farbsysteme
- Kein eigener Footer-Abschnitt / keine Konkurrenz zu Kontakt/Impressum/Social
- Keine Verify-URLs von Anthropic Academy (PDFs lokal gehostet)

## Decisions (locked)

| Entscheidung | Wahl |
|---|---|
| Issuer | Nur Anthropic (5 Certificates of Completion) |
| Footer-Placement | Unter der Bottom-Bar (`site-footer__bar`), volle Zeile |
| Logo-Interaktion | Link zu `/zertifikate` |
| Zertifikate-UI | Listen-Layout (kein Karten-Grid) |
| About | Einzeiler Text + Link, kein Badge |

## Architecture

```
public/certificates/*.pdf
        ↑
src/app/zertifikate/page.tsx  ← list rows link to PDFs (new tab)
        ↑
Footer trust row  ────────────┘
ueber-mich one-liner ─────────┘
```

### Components / files

1. **`src/components/Footer.tsx`** (+ minimal CSS in `globals.css` for trust-row layout)
   - Restructure `site-footer__bar` to a column: row 1 = existing copyright + legal links; row 2 = trust line (full width).
   - Copy: `Zertifiziert in KI-Entwicklung`
   - Anthropic wordmark: inline SVG, grayscale / `opacity ≈ 0.55`
   - Typography: align with bottom bar — `JetBrains Mono`, ~10px, `color: rgba(245,249,255,0.14–0.18)` — clearly quieter than menu links (`0.5`)
   - Whole trust line is one `Link` to `/zertifikate` (accessible name via visible text + `aria-label` on the mark if needed)
   - Mobile: trust line may wrap; must not inflate or shift the legal/copyright block beyond normal wrap

2. **`src/app/ueber-mich/page.tsx`**
   - After the `// WER ICH BIN` body paragraph (same card or immediately after), one line:
     - `Zertifiziert von Anthropic in KI-Entwicklung.`
   - Text only; link to `/zertifikate`; muted relative to body copy but readable

3. **`src/app/zertifikate/page.tsx`** (new)
   - Use `PageShell` like other content pages
   - Metadata: title/description/canonical for Zertifikate
   - Eyebrow + H1 + short subcopy (Anthropic Certificates of Completion · Leon Wenke)
   - Ordered list of five courses; each row opens the matching PDF in a new tab (`target="_blank"`, `rel="noopener noreferrer"`)
   - Visual language: same card/list density as Über-mich sections — no marketing badge collage

4. **`public/certificates/`**
   - Copy the five PDFs from Downloads with stable, descriptive filenames, e.g.:
     - `claude-with-the-anthropic-api.pdf`
     - `claude-code-in-action.pdf`
     - `introduction-to-model-context-protocol.pdf`
     - `claude-101.pdf`
     - `ai-fluency-framework-foundations.pdf`
   - Source files (for implementer reference):
     - `certificate-5t74fbucswoo-1786407601.pdf` → Claude with the Anthropic API
     - `certificate-94j3k55aucqg-1786404986.pdf` → Claude Code in Action
     - `certificate-aoeq3xbae59y-1786403325.pdf` → Introduction to Model Context Protocol
     - `certificate-u6p383zamge7-1786397835.pdf` → Claude 101
     - `certificate-vuot63sguptf-1786400862.pdf` → AI Fluency: Framework & Foundations

5. **`src/app/sitemap.ts`**
   - Add `/zertifikate`

### Optional (out of v1 unless cheap)

- Footer menu link under „Unternehmen“ → Zertifikate
- JSON-LD `hasCredential` on Person schema

## Data / copy

**Footer:** `Zertifiziert in KI-Entwicklung` + Anthropic mark  

**About:** `Zertifiziert von Anthropic in KI-Entwicklung.`  

**Page H1:** `KI-Zertifizierungen`  

**List labels (exact course titles):**

1. Claude with the Anthropic API  
2. Claude Code in Action  
3. Introduction to Model Context Protocol  
4. Claude 101  
5. AI Fluency: Framework & Foundations  

Issuer label on page: Anthropic · Certificate of Completion

## Error handling / edge cases

- Missing PDF: 404 from static file; list still renders — no runtime fetch
- Reduced motion: no new animations required
- Accessibility: trust logo link needs accessible name (e.g. `aria-label="Anthropic-Zertifikate ansehen"`); decorative parts of SVG `aria-hidden` if text is adjacent

## Testing

- Desktop + mobile: footer trust row wraps without pushing legal links into a broken layout
- Contrast: quieter than primary footer links, still legible on `#040910`
- Click Anthropic mark → `/zertifikate`
- Each list row opens correct PDF
- About one-liner present and linked
- `/zertifikate` in sitemap; page loads inside site chrome (nav/footer)

## Implementation notes

- Reuse existing inline style patterns and CSS variables/colors already used in Footer / Über-mich — do not invent a new palette
- Prefer inline SVG for Anthropic wordmark over external image asset
- Keep scope to the files listed above
