# Personal Site V2 Implementation Plan

**Goal:** Implement the approved two-page, three-language static personal site in the current checkout.
**Spec:** ../specs/2026-10-21-personal-site-v2-design.md
**Architecture:** Shared Astro page components, localized data, one thoughts collection and one publication policy for routes, language links and sitemap. No new runtime dependencies.
**Execution:** Native implementation in this session. User explicitly requested starting file edits; preserve current checkout, do not commit, push, publish or change remotes.

## Global constraints

- Keep Astro ^7.4.1, Node >=22.22.0, Windows content bridge, static output and dist.
- Archive all nine existing Markdown files without changing bytes.
- Do not invent project achievements, contacts, photographs, article text or dates.
- Chinese default, English /en/, Japanese /ja/; only homepage and thoughts navigation.

## Tasks

- [x] 1. Update built-output regression checks first; run against V1 and observe missing localized pages.
- [x] 2. Archive inspected examples; add localized dictionaries, profile/project/CV configuration, validated thoughts collection and draft files.
- [x] 3. Implement shared layout, header, footer, home, thoughts list/detail and language-aware route generation; add native i18n settings, SEO, sitemap and legacy redirects.
- [x] 4. Replace decorative CSS with restrained responsive typography; remove unused old pages/components/assets only after archiving.
- [x] 5. Verify build and tests; use temporary published/translated/draft/future articles and a PDF fixture to exercise detail routes, translation fallbacks, sitemap exclusion and CV availability. Clean fixtures in finally, rebuild real output.
- [x] 6. Inspect desktop/mobile browser output, update README and report actual results and missing real content.

## Review focus

- Same translationKey, different slugs: language switch must use the actual target slug.
- Draft or future translation: fallback to target list; no false hreflang or sitemap entries.
- Drafts without dates: build successfully, never get public detail routes.
- Missing PDFs: no clickable broken downloads; existing PDFs use the configured language path.
- Unknown site origin: no fake absolute SEO URLs; Cloudflare builds use configured PUBLIC_SITE_URL or CF_PAGES_URL.

## Progress and decisions

- Baseline: npm run build passed (15 pages); npm test passed (321 local references).
- Ruling: work in user-named existing checkout, without Git mutations, as explicitly requested.
- Ruling: no formula plugin added; original project has no math configuration.
- Ruling: no speculative contact inference from Git remote; retain explicit empty contact fields.
- Review: independent reviewer verified all 14 archived files against baseline and found one publication-date coercion defect. Reproduced with a failing integration assertion; fixed strict input validation and verified null/empty/numeric/boolean dates fail.
- Ruling: Astro's YAML timestamp parser normalizes unquoted calendar dates before schema validation; recommend quoted YYYY-MM-DD strings, and test invalid calendar strings without adding a custom loader.
- Final: npm run test:content passed, cleaned all synthetic articles and PDF, rebuilt real content; npm run build passed (7 HTML pages); npm test passed (2 unit tests and 67 local references plus localization/SEO/draft/CV/redirect checks); git diff --check passed.
- Browser: desktop Chinese homepage, 390px English homepage switch and 320px Japanese list/navigation, list-language switch and Escape menu behavior verified. No deploy or Git mutations.
