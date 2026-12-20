---
name: academic-curriculum-planner
description: Automates end-to-end creation, scraping, validation, and maintenance of standalone interactive Miro-style academic curriculum DAG simulators for UFRGS undergraduate programs (file:// compatible, BFS cascade DAG solver, /1 and /2 semester parity, minimum credits, pastel original-semester badges, showSaveFilePicker, and native Canvas 2D PNG/PDF export). Use when generating or updating curriculum simulators. Don't use for UFRGS Moodle audits (use ufrgs-moodle-audit) or non-UFRGS frontend styling critiques (use impeccable).
---

# Academic Curriculum DAG Simulator Builder (UFRGS Organogramas Curriculares)

This skill operationalizes the complete engineering pipeline to generate, configure, and validate production-grade, 100% standalone, zero-server academic curriculum simulators for UFRGS courses.

Simulators run directly over the `file://` protocol without Node, Python, or HTTP servers, while providing a rich Miro-style infinite-canvas experience with dynamic topological DAG constraints, credit milestones, and zero-dependency Canvas 2D image/PDF exports.

---

## Architecture & Foundational Principles

### 1. Zero-Server Standalone Hygiene
Every simulator lives in its own isolated distribution folder: `dist/<curso>/`.
It must contain **strictly 6 production files** and no build artifacts, temporary dumps, or testing scripts:
```text
dist/<curso>/
├── organograma.html        # Clean semantic DOM with header, credit sidebar, and interactive canvas board
├── styles.css              # Dark theme (#090d16, #0f172a, #161d2b), Miro canvas, and pastel badges (stages 1–16)
├── app.js                  # State engine, DAG solver, drag & drop, localStorage, Canvas 2D exporter
├── curriculum_data.js      # JS fallback for zero-server file:// protocol execution
├── curriculum_data.json    # JSON master format for schema validation and programmatic imports
└── README.md               # User guide and course-specific curriculum reference
```

### 2. Canonical Template & Deterministic Sync (Single Source of Truth)
**Never edit `organograma.html`, `styles.css`, or `app.js` manually inside individual `dist/<curso>/` folders.**
- Edit the unified templates in `dev_tests/canonical/{organograma.html,styles.css,app.js}` (which natively support single-track, multi-shift, FDC, 8–11 pastel stages, accent-insensitive search, alternative groups, and collapsible legend).
- Register or update course metadata in `COURSES_MANIFEST` inside `dev_tests/sync_all_simulators.py` and run:
  ```powershell
  python dev_tests/sync_all_simulators.py
  ```
- This preserves strictly 6 standalone `file://`-compatible files in every `dist/<curso>/` folder with zero drift.

---

## End-to-End Implementation Workflow

```mermaid
flowchart TD
    A["1. Data Acquisition (UFRGS Scraping & plone.php)"] --> B["2. Dataset Harmonization (JSON Schema)"]
    B --> C["3. Benchmark Cloning (dist/curso/)"]
    C --> D["4. DAG & Constraint Solver Wiring"]
    D --> E["5. UI Customization & Header Rebranding"]
    E --> F["6. Automated Validation Suite (dev_tests/)"]
    F --> G["7. Multi-Course Regression Gate (validate_all_projects.js)"]
```

---

### Step 1: Ingestion & Scraping of Official UFRGS Catalogs

Acquire official curriculum structures from UFRGS systems (COMGRAD, Portal de Graduação, or FCE/Escola de Engenharia).

1. **Scraping Sources:**
   - Official undergraduate degree catalog URL: `https://www.ufrgs.br/site/ensino/graduacao/<curso>/`
   - Official UFRGS public curriculum iframe endpoints (`plone.php`):
     - Complete Curricular Report:
       `https://www1.ufrgs.br/PortalEnsino/GraduacaoCurriculos/plone.php?r=relatorio&curso=<CURSO>&habilitacao=<HABILITACAO>&curriculo=<CURRICULO>`
     - Visual Grid Matrix:
       `https://www1.ufrgs.br/PortalEnsino/GraduacaoCurriculos/plone.php?r=grade&curso=<CURSO>&habilitacao=<HABILITACAO>&curriculo=<CURRICULO>`
   > [!IMPORTANT]
   > Never hand-craft curriculum JSONs or assume `curriculo=1`. Many active UFRGS curricula use 2–3 digit catalog IDs (e.g., `324/77/216` for Mecânica, `322/75/211` for Produção, `318/72/207` for Computação, `323/76/212` for Elétrica). Always discover the live `(curso, habilitacao, curriculo)` triple from the official graduation page (`https://www.ufrgs.br/site/ensino/graduacao/<curso>/`), run a pre-flight dry-run via `dev_tests/generate_batch2_curricula.py`'s `scrape_single_track(spec, session)` + `write_single_track_bundle(folder, payload)`, and verify the curriculum is populated. Some newly created UFRGS courses return HTTP 200 with *"em construção — Esta formação ainda não teve atividades cadastradas"* (0 credits); do **not** scaffold empty simulators for them — record them as pending in `docs/checklist-cursos.md`.
   - **Variable-Credit Alternative Groups (`>2` items):** Some UFRGS curricula (e.g., *Artes Visuais – Licenciatura* `303/141/1`) define `Grupo de Alternativas` with `[N] Atividades Exigidas` and `[C] Créditos Exigidos` across options of differing credit weights (2/3/4 cr), where first-N selection can miss `creditos_obrigatorios` by 1–4 credits. Reuse `scrape_track_with_optional_balance()` / `balance_alternative_group_credits()` from `dev_tests/generate_batch4_curricula.py` to swap default promoted items within the same group until `sum(obrigatoria) == nominal`.

2. **Schema Standardization:**
   Raw `dist/<curso>/curriculum_data.json` files store UFRGS catalog fields in Portuguese (`codigo`, `nome`, `creditos`, `etapa_sugerida`, `tipo`, `prerequisitos`, `corequisitos`, `min_credits`, `periodicidade`, `alternativeOf`), which `app.js` normalizes into the internal JS engine schema below:
   ```json
   {
     "code": "ENG10042",
     "name": "Sistemas Digitais - A",
     "credits": 4,
     "originalSemester": 4,
     "type": "obrigatoria",
     "prereqs": ["ENG10051", "INF01004"],
     "min_credits": 44,
     "periodicity": null,
     "alternativeOf": null,
     "altChoice": false
   }
   ```
3. **Field Specifications:**
   - `code`: Official alphanumeric UFRGS subject code (e.g., `MAT01353`, `ENG10042`).
   - `name`: Official course name in the curricular matrix.
   - `credits`: Number of academic credits (1 credit = 15 teaching hours).
   - `originalSemester`: Recommended nominal semester in the official pedagogical plan (`1` to `8` or `10`).
   - `type`: `"obrigatoria"` for core mandatory subjects, `"eletiva"` for elective bank subjects, or `"fdc"` for track-specific subjects.
   - `prereqs`: Array of direct prerequisite course codes (e.g. `["ENG10051", "INF01004"]`).
   - `min_credits`: Credit barrier threshold required to enroll (e.g. `44`, `120`, `150`, `180`, `190`).
   - `periodicity`: `"/1"` if offered only in odd semesters, `"/2"` if offered only in even semesters, or `null` if offered every semester.
   - `alternativeOf` & `altChoice`: Used when students must choose between mutually exclusive pairs (e.g., in-person vs. EAD alternatives).

---

### Step 2: Multi-Curriculum, Shift & FDC Structures

When courses have shifts (Diurno and Noturno) or multiple specializations (FDCs), structure `curriculum_data.js` and `curriculum_data.json` as a unified container:

```javascript
// Unified curriculum dictionary for multi-shift courses
const ECONOMIA_CURRICULA = {
  diurno: {
    label: "Ciências Econômicas (Diurno)",
    totalMandatoryCredits: 128,
    totalElectiveCredits: 44,
    totalCredits: 172,
    stagesCount: 8,
    courses: [ /* ... 166 courses ... */ ]
  },
  noturno: {
    label: "Ciências Econômicas (Noturno)",
    totalMandatoryCredits: 128,
    totalElectiveCredits: 44,
    totalCredits: 172,
    stagesCount: 10,
    courses: [ /* ... 166 courses ... */ ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ECONOMIA_CURRICULA };
}
```

> [!TIP]
> For any new multi-habilitação or multi-shift course (e.g., *Química*, *Física*, *Artes Visuais*, *Música*, *Teatro*), reuse `write_multi_track_bundle(folder, var_name, default_shift, payload)` in `dev_tests/generate_batch4_curricula.py` and register its `shifts` array + `curricula_var` in `dev_tests/sync_all_simulators.py`. `dev_tests/canonical/app.js` natively binds `{{CURRICULA_VAR}}` without requiring template edits.

For FDC-enabled curricula (such as Engenharia de Controle e Automação):
- Embed `fdc_tracks` metadata mapping each FDC (1 to 4) to its specific track subjects.
- When switching FDCs, non-shared track courses are safely demoted to the Elective Bank (`semester: null`), while new track courses are allocated without breaking completed history.

---

### Step 3: Miro-Style Infinite Canvas & Dynamic Columns

The canvas board displays drag-and-drop columns representing academic semesters:

1. **Dynamic Semester Columns:**
   - Render columns dynamically from Semester 1 up to $S_{\max}$.
   - **Dynamic $S_{\max} + 1$ Empty Buffer:** Always render at least one empty column beyond the highest occupied semester to enable smooth forward drag-and-drop.
   - **Semester 20+ Alert Styling:** Any column with index $\ge 20$ represents an extended graduation buffer. Style the column header and drop area with subtle crimson accents (`#3B1822`, border `#7F1D1D`, badge text `#FCA5A5`) to visually flag prolonged trajectories without hard limits or crashes.
2. **Original Semester Pastel Palette (up to 16 Stages):**
   Courses carry badges indicating their official curriculum semester. Use the muted slate-harmonized pastel variables defined in `dev_tests/canonical/styles.css` (supporting stages 1 through 16; see `DESIGN.md` for exact tokens):
   ```css
   /* Pastel Palette: 1st to 10th Semesters */
   .badge-sem-1  { background: #E0F2FE; color: #0369A1; } /* Pastel Sky */
   .badge-sem-2  { background: #DCFCE7; color: #15803D; } /* Pastel Emerald */
   .badge-sem-3  { background: #FEF9C3; color: #A16207; } /* Pastel Amber */
   .badge-sem-4  { background: #F3E8FF; color: #7E22CE; } /* Pastel Purple */
   .badge-sem-5  { background: #FFE4E6; color: #BE123C; } /* Pastel Rose */
   .badge-sem-6  { background: #E0E7FF; color: #4338CA; } /* Pastel Indigo */
   .badge-sem-7  { background: #FFEDD5; color: #C2410C; } /* Pastel Orange */
   .badge-sem-8  { background: #CCFBF1; color: #0F766E; } /* Pastel Teal */
   .badge-sem-9  { background: #FCE7F3; color: #BE185D; } /* Pastel Pink */
   .badge-sem-10 { background: #EDE9FE; color: #6D28D9; } /* Pastel Violet */
   ```
3. **Interactive Filter:**
   In the sidebar ("Destacar Semestre Original"), render matching clickable pastel chips (`1º Sem`, `2º Sem`, ..., `10º Sem`). When clicked, highlight corresponding cards on the canvas and dim non-matching cards. Dynamically hide 9º/10º chips if the active shift only has 8 stages.

---

### Step 4: Topological DAG Constraint Solver

The simulator enforces strict prerequisite precedence:
$$\forall A \in \text{Prereqs}(B), \quad \text{Semestre}(B) > \text{Semestre}(A)$$

```javascript
/**
 * Propagate semester movements downstream across the DAG using BFS cascade
 */
function cascadeMove(courseCode, targetSemester, visited = new Set()) {
  if (visited.has(courseCode)) return;
  visited.add(courseCode);

  const directDependents = getDirectDependents(courseCode);
  for (const depCode of directDependents) {
    const currentDepSem = state.allocations[depCode];
    if (currentDepSem !== undefined && currentDepSem <= targetSemester) {
      const nextAllowedSem = targetSemester + 1;
      state.allocations[depCode] = nextAllowedSem;
      cascadeMove(depCode, nextAllowedSem, visited);
    }
  }
}
```

1. **Parity Check (`/1` vs. `/2`):**
   - If a course has `periodicity: "/1"` and is placed in an even semester, or `periodicity: "/2"` in an odd semester, flag a visual warning badge (`⚠️ Oferta Semestral Desalinhada`) and provide one-click correction to the nearest valid parity semester.
2. **Minimum Credits Barrier (`min_credits`) — Non-Overflow Guard (`resolveMinCreditsSemester`):**
   - Sum all credits allocated to strictly earlier semesters ($< \text{Semestre}(B)$).
   - Before advancing a course forward to satisfy `min_credits`, verify `calcAccum(51) >= min_credits`. If the total credits currently placed on the board cannot satisfy the threshold (e.g., mandatory-only board before electives are added), keep the course in its prerequisite-valid/nominal semester instead of pushing it to Semester 44/51, and render `🔒 Requer X cr; Atual: Y` (turning green `✓ Mín. X cr` once satisfied).
3. **Exclusive Alternative Groups (`getAlternativeGroup` / `swapAlternative`):**
   - Collapse mutually exclusive alternatives in `getEffectivePrereqs()` and promote the selected alternative to `obrigatoria` via `resolveAlternativeType()` so credit counters and badges stay accurate on swap.

---

### Step 5: Sidebar Counters, Persistence & Native Export

1. **Header Rebranding & Selector:**
   In `.brand-header`, render the title `Organograma <Curso>` with `<span class="badge-ufrgs">UFRGS</span>`:
   ```html
   <header class="top-bar">
     <div class="brand">
       <h1>Organograma <Curso> <span class="badge-ufrgs">UFRGS</span></h1>
       <div class="subtitle"><Curso> • Catálogo 2026/1</div>
     </div>
     <!-- Shift or FDC selector if applicable -->
   </header>
   ```
2. **Independent LocalStorage Isolation:**
   - Key format: `'trajetoria_<curso>_ufrgs_v1'` (or per shift: `'trajetoria_<curso>_<turno>_ufrgs_v1'`)
   - Export prefix: `'grade_<curso>_ufrgs'`
   - Zero cross-contamination between courses or shifts.
   - **Substring-Disjoint Export Prefixes:** `validate_all_projects.js` asserts that no course's `exportPrefix + '_'` appears inside another course's `app.js`. When adding non-engineering courses that share a stem with an existing Engineering simulator, disambiguate the prefix (e.g., `grade_quimica_curso_ufrgs` vs `grade_quimica_ufrgs`; `grade_fisica_bach_ufrgs` / `grade_fisica_lic_ufrgs` vs `grade_fisica_ufrgs`).
3. **Dual Credit Progress Bars:**
   - Mandatory Credits Bar: tracks core required credits.
   - Elective Credits Bar: tracks elective credits added to the trajectory.
   - Total Counter: tracks complete graduation progress towards the degree target.
4. **File System Access API & Native Canvas 2D Export:**
   - **JSON Save/Load:** Use `window.showSaveFilePicker()` with fallback to `<a download>`. Always embed metadata.
   - **Canvas 2D Export:** Draw the grid, cards, pastel badges, and SVG-like bezier connection lines directly onto an offscreen HTML5 `<canvas>` scaled with `devicePixelRatio * 2`. Export as high-res PNG (`canvas.toBlob()`) and PDF via native Canvas 2D / `jsPDF` fallback without bundling heavy third-party server tools.
5. **UI/UX Layout & Accessibility Invariants:**
   - Use accent-insensitive search (`normalizeSearchText`) in both the canvas filter and elective bank drawer.
   - Start `Legenda & Atalhos` collapsed (`collapsed` class, `aria-expanded="false"`) so it never occludes cards in dense columns (≥7 cards in Semestre 1).
   - Anchor `.toast-container` bottom-right (`right: 24px; left: auto;`).
   - Keep `.brand-text h1` and `.planned-row` wrappable (`flex-wrap: wrap`) so the `UFRGS` badge never collides with the `◀` collapse button and `Duração` never clips.
   - Always verify rendered simulators in a live browser (`1440×900`, 0 console/network errors, fresh state) in addition to `node dev_tests/validate_all_projects.js`, since static tests do not catch runtime DAG overflow, CSS clipping, or search/swap regressions.

---

### Step 6: Automated Validation Protocol (`dev_tests/`)

Every simulator must be verified by a dedicated test script (`dev_tests/validate_<curso>.js`) and registered in `dev_tests/validate_all_projects.js`.

The test suite must verify:
1. **File Hygiene**: Strictly 6 permitted files in `dist/<curso>/`:
   `['organograma.html', 'styles.css', 'app.js', 'curriculum_data.js', 'curriculum_data.json', 'README.md']`.
2. **Syntax Validation**: `node --check app.js` and `node --check curriculum_data.js` exit 0.
3. **Curriculum Completeness**: All required credit goals match official pedagogical guidelines (`creditos_obrigatorios >= 20` and `creditos_totais_diplomacao >= 120`, accommodating interdisciplinary/high-elective programs such as BICT CLN with 24 ob / 120 el / 156 tot).
4. **Referential Integrity**: 100% of codes listed in `prereqs` exist in the course catalog.
5. **DAG Acyclicity**: Kahn's topological sort confirms zero dependency cycles.
6. **Persistence Isolation**: Turn/course keys do not collide with other simulators.
7. **JSON Export/Import**: Exported payloads carry the required schema tags.
8. **Headless Engine Init (`createEngine`) & Parity Shifts**: Verify every mandatory course is allocated and every elective starts in the Elective Bank (`semester: null`). Note that official UFRGS `plone.php` catalogs occasionally assign a mandatory course an `etapa_sugerida` whose parity conflicts with its `periodicidade` (`"1"` or `"2"`, e.g. Engenharia de Energia `ENG03133`/`ENG03134`); `createEngine` intentionally shifts these (and downstream dependents) to the next valid parity semester, so validator assertions must allow expected parity-adjusted semesters rather than assuming strict `alloc.semester === etapa_sugerida`.

```powershell
# Run course-specific test suite
node dev_tests/validate_<curso>.js

# Run full cross-course regression test
node dev_tests/validate_all_projects.js
```

---

## Quick Reference Checklist for New Simulators

- [ ] Ingest curriculum from official UFRGS portal or `plone.php` iframe.
- [ ] Determine shift requirements (Single-track, Diurno/Noturno, or FDC specialization).
- [ ] Run pre-flight `scrape_single_track(spec, session)` check (skip courses marked `"em construção"` on `plone.php`).
- [ ] Write `curriculum_data.json` and `curriculum_data.js` via `write_single_track_bundle(folder, payload)`.
- [ ] Register course in `COURSES_MANIFEST` inside `dev_tests/sync_all_simulators.py` and run `python dev_tests/sync_all_simulators.py` (never clone/edit `organograma.html`, `styles.css`, or `app.js` manually).
- [ ] Ensure `localStorage` key names and export prefixes are unique.
- [ ] Configure header titles with `Organograma <Curso>` and badge `UFRGS`.
- [ ] Verify 10-color pastel classes and filter chips.
- [ ] Verify `min_credits` barriers and badges (`badge-credit-req`).
- [ ] Write and execute `dev_tests/validate_<curso>.js`.
- [ ] Register new course in `dev_tests/validate_all_projects.js`.
- [ ] Validate zero-server `file://` execution in a browser.
