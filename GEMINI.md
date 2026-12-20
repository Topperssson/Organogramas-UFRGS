---
description: "Organogramas UFRGS repository contract covering the 6-file dist/<curso>/ bundle invariant, dev_tests/canonical/ single-source sync, file:// offline protocol, DAG solver rules, localStorage isolation, and validate_all_projects.js gate."
---

# Organogramas UFRGS Contract: `organogramas-ufrgs`

> **Inheritance**: Inherits all universal behavioral, security, token economy, and Git standards from `~/.gemini/GEMINI.md`. This contract defines the domain rules, mathematical invariants, and zero-server standalone architecture of the Organogramas UFRGS Curriculum Simulators.

---

## 1. Domain Scopes & Repository Structure
- **`dist/<curso>/`**: Standalone production simulator bundles. Each supported course lives in its dedicated distribution folder containing **strictly 6 production files**:
  - `organograma.html`: Clean semantic DOM, header controls, credit sidebar, and interactive canvas board.
  - `styles.css`: Dark-themed design system (`#090d16`, `#0f172a`, `#161d2b`), Miro canvas, pastel badges (up to 16 stages), and responsive controls.
  - `app.js`: State management, DAG solver, pan/zoom engine, drag-and-drop, `localStorage` persistence, and native Canvas 2D export.
  - `curriculum_data.js`: Vanilla JS fallback enabling zero-server `file://` execution.
  - `curriculum_data.json`: Master JSON curriculum schema for programmatic validation and imports.
  - `README.md`: Guia de utilização e especificidades curriculares do curso.
- **`dev_tests/`**: Automated validation suites (`validate_all_projects.js`, `validate_eletrica.js`, etc.), canonical simulator templates (`dev_tests/canonical/{organograma.html,styles.css,app.js}`), deterministic sync generator (`sync_all_simulators.py`), and saved HTML curriculum snapshots.
- **`.agents/skills/academic-curriculum-planner/`**: Dedicated domain skill providing architectural guidelines, scraping specs, and DAG solver references.

---

## 2. Stack-Specific Invariants & Architectural Rules

### 1. Zero-Server `file://` Execution Protocol
- Every simulator in `dist/<curso>/` must execute seamlessly when opened directly from disk via double-click or `file://` without requiring Node.js, Python HTTP servers, or build tools.
- Dual-mode data loader in `app.js`: Attempt asynchronous `fetch('curriculum_data.json')` and immediately fall back to `window.CURRICULUM_DATA` provided by `curriculum_data.js` if CORS or local filesystem restrictions occur.

### 2. Strict Isolation between `dist/` and `dev_tests/`
- Production distribution folders (`dist/<curso>/`) must remain strictly pristine: **exactly 6 production files**, 0 test files, 0 build artifacts, and 0 temporary files.
- Automated validation suites and generators reside exclusively in `dev_tests/`.
- **Canonical Single-Source Sync**: Never patch `organograma.html`, `styles.css`, or `app.js` ad-hoc inside individual `dist/<curso>/` folders. Edit `dev_tests/canonical/` and run `python dev_tests/sync_all_simulators.py` so all 86 standalone 6-file bundles stay 100% synchronized.

### 3. Isolation of `localStorage` Keys & Export Prefixes
- Every course simulator MUST declare a unique `localStorage` key (`trajetoria_<curso>_ufrgs_v1` + `<curso>_active_shift` for multi-track courses) and export prefix (`grade_<curso>_ufrgs`).
- Single source of truth lives in each bundle's `curriculum_data.json` / `dev_tests/sync_all_simulators.py` and is verified deterministically for global uniqueness by `node dev_tests/validate_all_projects.js`.

### 4. Mathematical DAG Constraint Solver Invariants
- **Strict Temporal Dependency**: $\forall A \in \text{Prereqs}(B), \; \text{Semestre}(B) > \text{Semestre}(A)$.
- **Topological BFS Cascade**: Moving discipline $A$ to semester $S$ propagates in cascade:
  - If $S \le \text{Semestre}(P)$ for any allocated prerequisite $P$, $A$ is pushed to $\max(\text{Semestre}(P)) + 1$.
  - All direct and indirect dependents of $A$ violating the temporal rule are pushed to subsequent valid semesters.
- **Semester Parity**: Disciplines marked with `periodicity: "/1"` can only reside in odd semesters; `periodicity: "/2"` only in even semesters.
- **Minimum Credit Barriers (`min_credits`)**: Real-time evaluation of accumulated credits strictly prior to the target semester. Disciplines with unsatisfied credit thresholds automatically advance to the first compliant semester **only when total credits currently on the board (`calcAccum(51)`) can satisfy `min_credits`**; otherwise, keep the discipline in its prerequisite-valid/nominal semester with the `🔒 Requer X cr; Atual: Y` warning badge (preventing false Semester 44/51 overflow before electives are placed).
- **FDC Track Commutation**: When switching FDCs (in ECA), non-shared mandatory courses are safely demoted to the Elective Bank (`semester: null`), while new track courses are allocated without breaking completed history.
- **Dynamic $S_{\max} + 1$ Buffer**: Display strictly $N_{\text{visíveis}} = \min(20, \max(1, S_{\max} + 1))$ columns. Column $S_{\max} + 1$ acts as the dashed drop target.
- **Overflow Protection**: Dependencies cascading past the 20th semester receive the non-blocking badge `⚠️ Semestre 20+` without crashing or corrupting the graph state.

### 5. Native Zero-Dependency Canvas 2D Export & Persistence
- High-fidelity visual exports (PNG 2x and landscape PDF) must rely on native Canvas 2D + dynamically loaded `jsPDF` (with built-in native PDF fallback) without requiring a local backend server.
- Plan persistence supports direct JSON snapshot downloads and browser-native `showSaveFilePicker` with `FileReader` restore.

---

## 3. Validation Gates & Pre-Commit Quality
- **Scoped Conventional Commits**: `feat(<curso>|scripts): ...`, `fix(dag): ...`, `test: ...`, `docs: ...`, `chore: ...`.
- **Final Gate (pre-commit)**:
```powershell
node dev_tests/validate_all_projects.js
```
All 86 curriculum simulators must achieve 100% PASS across syntax, DAG acyclicity, `localStorage` uniqueness, HTML interface cleanliness, and 6/6 distribution file hygiene.
