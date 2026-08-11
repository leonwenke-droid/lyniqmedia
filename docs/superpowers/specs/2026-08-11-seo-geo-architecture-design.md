# SEO / GEO Architecture Design — LYNIQ Media

**Date:** 2026-08-11  
**Status:** Approved for planning (design dialogue)  
**Scope:** Structural, technical, and semantic SEO/GEO upgrade — not a redesign  
**Approach:** Additive hub pages + shared SEO libraries (Approach 1)

---

## 1. Goals

- Grow organic discoverability (Google) and AI-search citability without changing brand, visual system, motion, or primary UX.
- Move from one-page-heavy IA to a crawlable hierarchical site.
- Keep production-safe: no invented KPIs/customers/reviews; no doorway pages; no project-slug migration.

## 2. Decisions locked in dialogue

| Topic | Choice |
|-------|--------|
| Implementation approach | Additive hubs + `seo.ts` / `schema.ts`; reuse `PageShell` / project data |
| Claims policy | **A — conservative:** soften only absolute/unprovable claims |
| Blog duplicate `website-kunden-verlieren-kmu` | **A — keep dedicated page;** centralize metadata/teaser with MDX |
| Breadcrumbs | **A — visible** (eyebrow/mono style) + `BreadcrumbList` JSON-LD |

---

## 3. Information architecture

```
/
├── leistungen/
│   ├── ki-software/
│   ├── web-saas/
│   ├── automatisierung/
│   └── mvp-entwicklung/
├── projekte/                    ← real index (remove redirect to /#projekte)
│   └── [existing slugs]         ← unchanged
├── gastronomie/
├── ueber-mich/
├── zertifikate/
├── kontakt/
└── blog/
```

**Preserve:** homepage sections `#services`, `#projekte`, `#kontakt`; legacy redirects `/projekte/01`–`09`; all current project slugs.

**Do not create:** mass local landing pages, keyword-stuffed pages, invented case metrics.

---

## 4. Routing & navigation

### Navigation (`Navigation.tsx`)
Crawlable Next.js `<Link>` (or semantic `<a href>`) for:

| Label | href |
|-------|------|
| Home | `/` |
| Leistungen | `/leistungen` |
| Projekte | `/projekte` |
| Blog | `/blog` |
| Über LYNIQ | `/ueber-mich` |
| Kontakt | `/kontakt` |
| CTA „Projekt starten“ | `/kontakt` |

Keep existing visual styling, hover, mobile menu. Homepage hash sections may remain as secondary in-page anchors where useful, but primary nav must be real URLs.

### Footer (`Footer.tsx`)
| Link | Target |
|------|--------|
| KI-Software | `/leistungen/ki-software` |
| Web & Digitale Produkte | `/leistungen/web-saas` |
| Automatisierung | `/leistungen/automatisierung` |
| MVPs & Prototypen | `/leistungen/mvp-entwicklung` |
| Alle Projekte | `/projekte` |
| Kontakt | `/kontakt` |
| Über mich | `/ueber-mich` |

Existing project detail links unchanged. All must be real crawlable `href`s.

### Homepage services
Each service card links to its leistung page (`services-data` gains `href`).

---

## 5. New / changed pages

### `/leistungen` (commercial hub)
- H1 (sense): „KI-Software, Automatisierung & digitale Produkte für KMU“
- Four core offerings with crawlable links
- Relevant projects as proof
- Regional: Leer/Ostfriesland; also deutschlandweit
- CTA → `/kontakt`
- FAQ only if useful (prefer linking existing FAQ / selective reuse)

### `/leistungen/ki-software`
Individual KI software for KMU: meaning, use cases, analysis tools, dashboards, integrations, differentiated privacy (no blanket „100% DSGVO“), fit companies, process, cases, CTA.

### `/leistungen/web-saas`
Web App / SaaS / digital products; distinguish website vs web app vs SaaS vs custom product; cases: OrgFlow, Burgerstation, Abitur-Lernplattformen (+ others if fitting).

### `/leistungen/automatisierung`
Workflows, integrations, AI Voice Agents, WhatsApp, lead qualification, internal automation; no invented efficiency %; cases: Fahrschule, AI Agenten, Gastronomie links.

### `/leistungen/mvp-entwicklung`
Speed as differentiator, evidence-based (e.g. several projects idea→deploy within a week); link supporting cases (Burgerstation 1 Woche, Cabisino 2 Stunden, etc.).

### `/projekte` (real hub)
- Remove `redirect("/#projekte")`
- Reuse `project-content` / card patterns
- Transparent status: LIVE / EIGENPROJEKT / KONZEPT / DEMO (from existing `type` tokens)
- Never present KONZEPT as customer reference
- H1, intro, problem/industry framing, links to detail pages, CTA `/kontakt`

### Page shell
Use `PageShell` + existing typography/spacing patterns from `ueber-mich` / `zertifikate` / `gastronomie`. No new visual language.

### Breadcrumbs
Shared small component (visual + data for JSON-LD), e.g. Home › Leistungen › KI-Software. „Projekte“ crumb must point to real `/projekte`.

---

## 6. SEO libraries

### `src/lib/seo.ts`
- `SITE_URL = "https://lyniqmedia.com"`
- Helpers: absolute URL, default OG, page metadata factory (`title`, `description`, `canonical`, `robots`, OpenGraph)

### `src/lib/schema.ts`
- IDs: `#organization`, `#leon-wenke`, `#website`
- Builders: Organization, Person, WebSite, WebPage, Service, BreadcrumbList, CreativeWork, BlogPosting, ContactPage/ProfilePage where accurate
- No fake AggregateRating / Review / Award / invented prices or locations

### Layout JSON-LD change
Replace global **LocalBusiness** graph with clean **Organization** (+ Person + WebSite). Keep address only where already public and accurate (Impressum / about / org entity as today). Prefer ProfessionalService/LocalBusiness only where content truly warrants it (e.g. gastronomie landing if still accurate); do not invent branches.

### Canonicals
Remove root-layout homepage canonical so children cannot inherit wrong canonical. Every indexable page sets self-canonical explicitly.

---

## 7. Index / noindex matrix

| URL pattern | robots | In sitemap? | SEO role |
|-------------|--------|-------------|----------|
| `/`, `/leistungen`, `/leistungen/*`, `/projekte`, `/projekte/[slug]`, `/gastronomie`, `/ueber-mich`, `/blog`, published posts | index, follow | Yes | Primary ranking / topical hubs |
| `/kontakt` | index, follow | Yes | **Conversion / sitelink target** — not an organic ranking bet; do not inflate content for SEO |
| `/zertifikate` | index, follow | Yes | **Trust support**, not an SEO hub — strong internal links only where certificates are substantively relevant to the page topic |
| `/blog/tag/*`, `/blog/kategorie/*` | **noindex, follow** | No | Thin archives until editorial critical mass |
| `/impressum`, `/datenschutz`, `/agb`, `/visitenkarte` | noindex (existing) | No | Legal / utility |
| `/mockups-export/*` | **noindex, nofollow** | No | Internal export |
| `/api/*` | Disallow via robots.txt | No | API |

`robots.txt` stays: Allow `/`, Disallow `/api/`, Sitemap URL. No `noindex` in robots.txt.

### Sitemap `lastModified`
- Blog posts: publication/update date from content
- Blog index: latest post date if available
- Static/marketing pages: omit `lastModified` rather than `new Date()` every build
- Projects: omit unless a real date field is added (do not invent)

---

## 8. SSR / a11y / carousel

### StatCard
Initial SSR HTML must show the real semantic value (e.g. `9+`, `1W`, not `0`). Count-up is progressive enhancement; hydrate carefully (initialize state from target, or render static text in DOM and animate overlay only with JS).

### Services carousel
Infinite-loop clones may remain visually, but must not duplicate primary semantics for crawlers/screen readers (`aria-hidden` on clones / presentation role as appropriate). Do not break animation. Prefer fixing live `services-card.tsx` path; `ServicesAnimated.tsx` is unused dead code — leave unless needed.

### Performance constraint
SEO-critical copy must remain in SSR HTML (not behind Spline/client-only gates). Design/motion preserved.

---

## 9. Claims policy (conservative)

Softened when absolute / unprovable / inconsistent:

| Avoid / soften | Prefer |
|----------------|--------|
| „3–5× schneller als klassische Agenturen“ / „ohne Qualitätsverlust“ | „Mehrere LYNIQ-Projekte wurden innerhalb einer Woche von Idee bis Deployment umgesetzt.“ + case links |
| „100% DSGVO-konform“ as blanket | Differentiated: measures actually described (e.g. DE hosting where stated, AVV where true); align with FAQ „orientiert“ tone |
| „AVV mit allen KI-Diensten“ if overstated | Only claim AVV where codebase/docs already assert specifically |

Do **not** invent new numbers. Keep belegbare stats (`9+` Projekte, `1W` where cases support). Remove age „19“ from `public/llms.txt`. Sync llms.txt with site facts; treat as AI-helper file, not Google ranking factor.

Touch points (as needed): homepage stats copy, Manifesto, FAQ data, services-data, layout meta if needed, website-bot, llms.txt — not a full marketing rewrite.

---

## 10. Internal linking (topical graph)

- Leistung ↔ matching projects ↔ related leistungen ↔ relevant blog ↔ `/kontakt`
- Gastronomie ↔ Burgerstation ↔ Automatisierung ↔ gastronomie blog post
- Project detail ↔ matching leistung ↔ related projects ↔ kontakt
- Descriptive anchors (not only „Mehr erfahren“)

**`/kontakt`:** Keep as CTA endpoint (forms, sitelinks). Do not expand into a long SEO landing page; ContactPage/WebPage schema only if it matches the lean visible content.

**`/zertifikate`:** Trust-support page. Footer/about trust links stay. Do not weave Zertifikate into every topical cluster; only link from pages where Anthropic/KI-certification is genuinely relevant (e.g. Über mich, KI-Software context if natural). Not a commercial or topical SEO hub.

Project status display: parse existing `type` tokens only; never invent customer vs concept.

---

## 11. Blog architecture

- Keep MDX system.
- For `website-kunden-verlieren-kmu`: dedicated App Router page remains source of rendered article layout; metadata/list teaser sourced or synchronized from MDX frontmatter to avoid dual truth drift. Do not casually change article presentation.

---

## 12. Metadata examples (direction)

- `/leistungen` — „KI-Software & Automatisierung für KMU | LYNIQ“
- `/leistungen/ki-software` — „Individuelle KI-Software für KMU | LYNIQ“
- `/leistungen/automatisierung` — „KI-Automatisierung für Unternehmen | LYNIQ“
- `/leistungen/mvp-entwicklung` — „MVP entwickeln lassen – schnell von Idee zu Produkt | LYNIQ“
- `/projekte` — „Software- & KI-Projekte – Case Studies | LYNIQ“

Unique description + self-canonical + OG + index/follow per page. No keyword stuffing; existing keyword arrays need not expand.

---

## 13. Files expected (indicative)

**Create**
- `src/app/leistungen/page.tsx`
- `src/app/leistungen/ki-software/page.tsx`
- `src/app/leistungen/web-saas/page.tsx`
- `src/app/leistungen/automatisierung/page.tsx`
- `src/app/leistungen/mvp-entwicklung/page.tsx`
- `src/lib/seo.ts`, `src/lib/schema.ts`
- Shared breadcrumb component (path TBD under `src/components/`)
- Optional: `src/data/leistungen-content.ts` for shared copy/project maps

**Replace / heavily modify**
- `src/app/projekte/page.tsx` (remove redirect)
- `src/components/Navigation.tsx`, `Footer.tsx`, `StatCard.tsx`
- `src/components/ui/services-card.tsx`, `src/lib/services-data.ts`
- `src/app/layout.tsx` (canonical + Organization schema)
- `src/app/sitemap.ts`
- Blog tag/category metadata; mockups-export metadata
- `public/llms.txt`
- Selective claim copy files listed in §9

**Preserve**
- Project detail pages/slugs, legacy redirects in `next.config.ts`, visual design system

---

## 14. Validation (acceptance)

Must pass: build + lint; new routes 200; `/projekte` not redirect; legacy redirects intact; sitemap contents per §7; StatCard SSR not `0 …`; nav crawlable; four service links distinct; JSON-LD syntactically valid; no visual regression mandate beyond link/IA changes; deliver post-deploy GSC checklist to Leon.

---

## 15. Out of scope

Redesign; Spline removal; new fake local SEO pages; changing live project URLs; inventing customers/KPIs/reviews; making tags/categories indexable now; inflating `/kontakt` for ranking; turning `/zertifikate` into a topical SEO hub.

---

## 16. Risks & conservative defaults

| Risk | Default |
|------|---------|
| Carousel a11y vs motion | Hide clone semantics; keep motion |
| StatCard hydration mismatch | SSR = final label; animate from that baseline or CSS-only bar |
| LocalBusiness removal from root | Organization globally; review gastronomie schema for accuracy only |
| Claim edits feel like brand change | Minimal wording swaps; keep layout/stats structure |
| Blog sync complexity | Prefer frontmatter as metadata source for dedicated page; keep React article body |
