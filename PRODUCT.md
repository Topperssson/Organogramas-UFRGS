# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary users:** Undergraduate students at Universidade Federal do Rio Grande do Sul (UFRGS) across 86 degree programs (single-track, multi-shift Diurno/Noturno, multi-habilitação, EaD, Campus Litoral Norte, and FDC-specialized curricula).
- **Situation & job:** Planning semester-by-semester enrollment, simulating graduation timelines, checking prerequisite chains and credit barriers (`min_credits`), balancing `/1` and `/2` semester offerings, choosing electives or mutually exclusive alternatives, and exporting their academic plan before enrolling via the official Portal do Aluno.

## Product Purpose

Organogramas UFRGS provides standalone, interactive curriculum simulators that turn static UFRGS curriculum tables into a live, constraint-aware academic planning board. Success means a student can open their course simulator directly from disk (`file://`) or an eventual static web portal, drag courses across semesters without breaking prerequisites or parity rules, track mandatory and elective credit progress accurately, and export a reliable snapshot (JSON, PNG, or PDF) in minutes.

## Positioning

A 100% zero-server, offline-first curriculum DAG simulator covering 86 UFRGS undergraduate programs from a single canonical engine—requiring no accounts, backend, build step, or internet connection once downloaded, while enforcing deterministic BFS prerequisite cascading, `/1` and `/2` semester parity, minimum credit barriers, FDC/shift switching, and isolated per-course persistence.

## Operating Context

- **Primary delivery:** Individual 6-file standalone ZIP bundles (`dist/<curso>/`) opened directly via double-click (`file://` protocol) in any modern desktop or mobile browser, with local state saved in browser `localStorage` and portable JSON snapshots (`showSaveFilePicker` / download + upload).
- **Planned static distribution:** Eventual static web portal (e.g., GitHub Pages) serving the same zero-server bundles without introducing backend or authentication requirements.
- **Data cadence:** Curricula are scraped from the official public UFRGS curriculum catalog (`plone.php`, currently 2026/1) and validated programmatically across all 86 courses (`dev_tests/validate_all_projects.js`).
- **Academic ritual:** Used before semester enrollment (*encomenda de matrícula*) and throughout the degree to mark completed courses, test "what-if" delays or retakes, respect semester credit caps (*teto de créditos / ROD*), and share or print visual degree plans.

## Capabilities and Constraints

- **Zero-server `file://` invariant:** Every bundle in `dist/<curso>/` must contain strictly 6 production files (`organograma.html`, `styles.css`, `app.js`, `curriculum_data.js`, `curriculum_data.json`, `README.md`) with dual-mode data loading (`fetch` + `window.*` fallback) and zero runtime dependency on Node, Python, or HTTP servers.
- **No backend or login:** All user progress stays strictly local (`localStorage` with collision-free per-course/per-shift keys) plus client-side JSON/PNG/PDF export.
- **Canonical single-source architecture:** All 86 simulators are generated deterministically from `dev_tests/canonical/` via `dev_tests/sync_all_simulators.py`; per-course ad-hoc UI edits in `dist/` are prohibited.
- **Mathematical DAG invariants:** Strict temporal prerequisite ordering (`Semestre(B) > Semestre(A)`), BFS cascade propagation, `/1` vs `/2` parity validation, non-overflow `min_credits` barrier evaluation, mutually exclusive alternative group swapping, dynamic $S_{\max} + 1$ drop buffer, and non-blocking 20+ semester overflow alerts.
- **Domain terminology:** `Etapa sugerida`, `Obrigatória`, `Eletiva`, `FDC` (Formação Diferenciada Complementar), `Banco de Eletivas`, `Oferta /1` e `/2`, `Teto cr/sem`, `DAG Válido`, `COMGRAD`, `Portal do Aluno`.
- **Open decision:** Structure and launch timing of an eventual static GitHub Pages index/portal page are not yet decided.

## Brand Commitments

- **Name:** Organogramas UFRGS.
- **Independence & disclaimer:** Independent open-source project (MIT license) with no official institutional affiliation with UFRGS. Must always preserve a clear reminder to verify prerequisites, equivalences, and semester offerings directly in the **Portal do Aluno da UFRGS** and with the student's **COMGRAD**.
- **Voice:** Clear, direct, technical Brazilian Portuguese aligned with UFRGS academic terminology.

## Evidence on Hand

- 86 validated production curriculum bundles under `dist/<curso>/`, synchronized from `dev_tests/canonical/` and passing `node dev_tests/validate_all_projects.js`.
- Official public UFRGS 2026/1 catalog extraction scripts and curriculum checklists in `dev_tests/` and `docs/checklist-cursos.md`.
- User-saved plan fixtures in `planos-curriculares-salvos/`.
- **Absences not to fabricate:** No official UFRGS endorsement, no analytics/user-count claims, no testimonials, and no commercial pricing.

## Product Principles

1. **Offline and zero-friction first:** Opening a local HTML file must work immediately with full functionality—no install, no server, no login.
2. **Deterministic academic integrity:** Every move on the board must reflect real prerequisite, parity, and credit-barrier consequences transparently without silent corruption or false overflows.
3. **Single canonical truth across 86 courses:** Improvements land once in `dev_tests/canonical/` and ship consistently to every degree program, from 2-stage interdisciplinary courses to 16-stage multi-shift curricula.
4. **Honest independence:** Empower students with structured public catalog data while keeping the official Portal do Aluno and COMGRAD clearly positioned as the authoritative enrollment source.
5. **Operate-first clarity:** Prioritize scannability, direct manipulation, and legible state feedback across desktop and mobile over decorative chrome.

## Accessibility & Inclusion

- **Standard:** WCAG 2.1 AA compliance across contrast (≥4.5:1 normal text, ≥3:1 large text), keyboard operability, semantic landmarks/ARIA states, and respectful `prefers-reduced-motion` support.
- **Multi-device usability:** Full usability on both desktop (mouse, keyboard, pan/zoom) and mobile/tablet viewports (touch panning, non-overlapping overlays, coarse-pointer touch targets).
