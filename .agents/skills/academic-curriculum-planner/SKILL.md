---
name: academic-curriculum-planner
description: Automates scraping, generation, validation, and maintenance of standalone zero-server (file://) UFRGS curriculum DAG simulators (6-file dist/<curso>/ bundles, canonical template sync, /1 & /2 parity, min_credits non-overflow guard, Canvas 2D PNG/PDF export). Use when adding or updating UFRGS curriculum simulators. Don't use for UFRGS Moodle audits (use ufrgs-moodle-audit) or non-UFRGS visual design critiques (use impeccable).
---

# Academic Curriculum DAG Simulator Builder (`organogramas-ufrgs`)

Runbook for scraping official UFRGS curricula, syncing canonical standalone `file://` bundles under `dist/<curso>/`, and passing cross-course regression validation.

- Scraping endpoints, JSON/JS schemas, and parsing rules: [references/ufrgs-scraping-guide.md](references/ufrgs-scraping-guide.md)
- Mathematical DAG constraints, BFS cascade, and credit barriers: [references/dag-solver-spec.md](references/dag-solver-spec.md)
- Visual design system and pastel stage tokens (stages 1–16): `DESIGN.md` and `dev_tests/canonical/styles.css`

---

## Non-Negotiable Invariants

1. **Strictly 6 Production Files per `dist/<curso>/`**: `organograma.html`, `styles.css`, `app.js`, `curriculum_data.js`, `curriculum_data.json`, `README.md`. Zero test files, dumps, or build artifacts inside `dist/`.
2. **Canonical Single-Source Sync**: Never edit `organograma.html`, `styles.css`, or `app.js` manually inside individual `dist/<curso>/` folders. Edit `dev_tests/canonical/` and run `python dev_tests/sync_all_simulators.py` (registering new courses/shifts in `COURSES_MANIFEST`).
3. **Zero-Server `file://` Protocol**: Every simulator must load via double-click (`fetch('curriculum_data.json')` with immediate fallback to `window.CURRICULUM_DATA` / configured multi-track global from `curriculum_data.js`).
4. **Unique Persistence & Substring-Disjoint Export Prefixes**:
   - Keys: `trajetoria_<curso>_ufrgs_v1` (plus `<curso>_active_shift` for multi-track) and `grade_<curso>_ufrgs`.
   - `validate_all_projects.js` asserts no course's `exportPrefix + '_'` appears inside another course's `app.js` — disambiguate overlapping stems (e.g., `grade_quimica_curso_ufrgs` vs `grade_quimica_ufrgs`).

---

## Step-by-Step Workflow

### 1. Discover & Scrape Official UFRGS Curriculum
- Always discover the live `(curso, habilitacao, curriculo)` triple from `https://www.ufrgs.br/site/ensino/graduacao/<curso>/` — **never** assume `curriculo=1` (many active courses use 2–3 digit catalog IDs, e.g., `324/77/216`). See [references/ufrgs-scraping-guide.md](references/ufrgs-scraping-guide.md).
- Run pre-flight via `dev_tests/generate_batch2_curricula.py` (`scrape_single_track` + `write_single_track_bundle`) or `dev_tests/generate_batch4_curricula.py` (`write_multi_track_bundle` for multi-shift/habilitação courses; `scrape_track_with_optional_balance` / `balance_alternative_group_credits` for variable-credit alternative groups).
- Skip newly created programs returning *"em construção — Esta formação ainda não teve atividades cadastradas"* (0 credits) and log them as pending in `docs/checklist-cursos.md`.

### 2. Sync Canonical Templates & UI Guards
- Register the course in `COURSES_MANIFEST` inside `dev_tests/sync_all_simulators.py` and run `python dev_tests/sync_all_simulators.py`.
- Preserve critical canonical UI invariants (`dev_tests/canonical/styles.css` + `app.js`):
  - Accent-insensitive search (`normalizeSearchText`) in canvas filter and elective bank drawer.
  - `Legenda & Atalhos` collapsed by default (`aria-expanded="false"`), `.toast-container` anchored bottom-right, and wrappable `.brand-text h1` / `.planned-row`.
  - Use the slate-harmonized pastel CSS variables (`--pastel-sem-1..16`) defined in `dev_tests/canonical/styles.css` and `DESIGN.md`.
  - Respect the `calcAccum(51) >= min_credits` non-overflow guard in `resolveMinCreditsSemester` and collapse exclusive alternatives in `getEffectivePrereqs()` / `resolveAlternativeType()`.

### 3. Validate & Verify (Completion Criteria)
1. Add/update `dev_tests/validate_<curso>.js` and register it in `dev_tests/validate_all_projects.js`. Note that `createEngine` intentionally shifts mandatory courses whose official `etapa_sugerida` conflicts with `periodicidade` (`"1"`/`"2"`), so validator assertions must tolerate parity-adjusted semesters.
2. Run the full automated gate (must achieve 100% PASS across all 86+ courses):
   ```powershell
   node dev_tests/validate_all_projects.js
   ```
3. For UI/template changes, also verify a rendered simulator in a live browser (`1440×900`, fresh state, 0 console/network errors, no CSS clipping or DAG overflow).
