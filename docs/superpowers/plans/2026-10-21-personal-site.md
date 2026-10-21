# Personal Website V1 Implementation Plan

**Goal:** A quiet, editorial personal website for recruiting, writing and everyday observation.
**Architecture:** Static Astro 7.4.1 pages, three Markdown collections, shared layouts and plain CSS. No backend, remote image services or framework components.
**Spec:** The user's full V1 brief in this conversation is the implementation authority; direct implementation in the existing checkout is requested.

## Tasks

- [x] Establish a build-output smoke test for required routes and internal links. Starter correctly failed for missing `/work/`.
- [x] Create `src/content.config.ts`, `src/config.ts`, Markdown examples, local SVG prints and shared components. Use `glob`, `getCollection`, `render` and `getStaticPaths`.
- [x] Implement Home, Work, Notes, Journal, About, content details and 404 with shared SEO, navigation, footer and responsive CSS.
- [x] Build and run the smoke test; inspect desktop/mobile UI and keyboard navigation. Fix observed issues.
- [x] Remove starter assets, document content/image/config workflows in README and report real-content needs.

## Review focus

- Missing contact/CV data must have an honest visible state, never a fabricated URL.
- Draft entries must be excluded from indexes and generated detail routes.
- Every generated internal link, fragment and image must resolve.
- Mobile navigation must work with keyboard, Escape and without JavaScript.
- Reduced motion must disable intro/hover movement; long content must fit narrow screens.

## Execution ledger

Ruling: Implement directly in the requested checkout and do not commit, publish or push. User explicitly requested direct local implementation; additional approval stages are omitted.
Ruling: Use original SVG landscape prints as local visual placeholders. These are illustrations, never presented as the user's photographs.

Ruling: Bridge YAML and picomatch CommonJS entrypoints in the Vite content runner. Native Node imports worked; Vite's Windows module evaluation failed. Project-only wrapper fixes the reproduced build failure without changing dependencies or node_modules.

## Verification results

- Final `npm run build`: exit 0, 15 static pages.
- `npm test`: exit 0, 321 local links/assets/fragments across 15 HTML files.
- HTTP: all 14 public routes return 200; unknown route returns custom 404.
- Browser: default desktop opening spread visually checked; all main archive pages plus work/note/journal detail types checked around 354px. Home, Notes, Computational Biology and About checked at 320px without horizontal overflow.
- Keyboard mobile navigation: Enter opens, Escape closes and restores focus; Work link navigates correctly.
- Temporary drafts added to all three collections: absent from indexes and generated routes. Probe files removed.
- Independent code review found SVG social cards; fixed with local 1200×630 PNG and SVG fallback logic.
- Starter Welcome component, logo/background assets and ICO removed. Existing untracked package-lock preserved.
- `git diff --check`: exit 0 (Windows line-ending notices only).
