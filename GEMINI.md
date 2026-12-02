# Organogramas UFRGS Contract: `organogramas-ufrgs`

> **Inheritance**: Inherits all universal behavioral, security, token economy, and Git standards from `~/.gemini/GEMINI.md`. This contract defines the domain rules, mathematical invariants, and zero-server standalone architecture of the Organogramas UFRGS Curriculum Simulators.

---

## 1. Domain Scopes & Repository Structure
- **`dist/<curso>/`**: Standalone production simulator bundles. Each supported course lives in its dedicated distribution folder containing **strictly 6 production files**:
  - `organograma.html`: Clean semantic DOM, header controls, credit sidebar, and interactive canvas board.
  - `styles.css`: Dark-themed design system (`#0B0F19`, `#161F30`), Miro canvas, pastel badges, and responsive controls.
  - `app.js`: State management, DAG solver, pan/zoom engine, drag-and-drop, `localStorage` persistence, and native Canvas 2D export.
  - `curriculum_data.js`: Vanilla JS fallback enabling zero-server `file://` execution.
  - `curriculum_data.json`: Master JSON curriculum schema for programmatic validation and imports.
  - `README.md`: Guia de utilização e especificidades curriculares do curso.
- **`dev_tests/`**: Automated validation suites (`validate_all_projects.js`, `validate_eletrica.js`, etc.), canonical simulator templates (`dev_tests/canonical/{organograma.html,styles.css,app.js}`), deterministic 16-course sync generator (`sync_all_simulators.py`), and official `plone.php` scrapers.
- **`planos-curriculares-salvos/`**: User-saved curricular snapshots and test state fixtures.
- **`.agents/skills/academic-curriculum-planner/`**: Dedicated domain skill providing architectural guidelines, scraping specs, and DAG solver references.

---

## 2. Stack-Specific Invariants & Architectural Rules

### 1. Zero-Server `file://` Execution Protocol
- Every simulator in `dist/<curso>/` must execute seamlessly when opened directly from disk via double-click or `file://` without requiring Node.js, Python HTTP servers, or build tools.
- Dual-mode data loader in `app.js`: Attempt asynchronous `fetch('curriculum_data.json')` and immediately fall back to `window.CURRICULUM_DATA` provided by `curriculum_data.js` if CORS or local filesystem restrictions occur.

### 2. Strict Isolation between `dist/` and `dev_tests/`
- Production distribution folders (`dist/<curso>/`) must remain strictly pristine: **exactly 6 production files**, 0 test files, 0 build artifacts, and 0 temporary files.
- Automated validation suites and generators reside exclusively in `dev_tests/`.
- **Canonical Single-Source Sync**: Never patch `organograma.html`, `styles.css`, or `app.js` ad-hoc inside individual `dist/<curso>/` folders. Edit `dev_tests/canonical/` and run `python dev_tests/sync_all_simulators.py` so all 16 standalone 6-file bundles stay 100% synchronized.

### 3. Isolation of `localStorage` Keys & Export Prefixes
- Each course simulator MUST declare a distinct and collision-free `localStorage` storage key to guarantee zero cross-contamination:
  - **Engenharia de Controle e Automação**: `trajetoria_eca_ufrgs` (prefix: `grade_eca_ufrgs`)
  - **Engenharia Mecânica**: `trajetoria_eng_mecanica_ufrgs_v1` (prefix: `grade_mecanica_ufrgs`)
  - **Engenharia de Produção**: `trajetoria_eng_producao_ufrgs_v1` (prefix: `grade_producao_ufrgs`)
  - **Ciências Econômicas**: `trajetoria_economia_diurno_ufrgs_v1` / `trajetoria_economia_noturno_ufrgs_v1` / `trajetoria_economia_active_shift` (prefix: `grade_economia`)
  - **Engenharia Elétrica**: `trajetoria_eng_eletrica_ufrgs_v1` (prefix: `grade_eletrica_ufrgs`)
  - **Engenharia de Computação**: `trajetoria_eng_computacao_ufrgs_v1` (prefix: `grade_computacao_ufrgs`)
  - **Ciência da Computação**: `trajetoria_ciencia_computacao_ufrgs_v1` (prefix: `grade_ciencia_computacao_ufrgs`)
  - **Engenharia Civil**: `trajetoria_eng_civil_ufrgs_v1` (prefix: `grade_civil_ufrgs`)
  - **Engenharia Química**: `trajetoria_eng_quimica_ufrgs_v1` (prefix: `grade_quimica_ufrgs`)
  - **Engenharia de Materiais**: `trajetoria_eng_materiais_ufrgs_v1` (prefix: `grade_materiais_ufrgs`)
  - **Engenharia Ambiental**: `trajetoria_eng_ambiental_ufrgs_v1` (prefix: `grade_ambiental_ufrgs`)
  - **Engenharia Metalúrgica**: `trajetoria_eng_metalurgica_ufrgs_v1` (prefix: `grade_metalurgica_ufrgs`)
  - **Engenharia de Minas**: `trajetoria_eng_minas_ufrgs_v1` (prefix: `grade_minas_ufrgs`)
  - **Engenharia Física**: `trajetoria_eng_fisica_ufrgs_v1` (prefix: `grade_fisica_ufrgs`)
  - **Engenharia Cartográfica e de Agrimensura**: `trajetoria_eng_cartografica_ufrgs_v1` (prefix: `grade_cartografica_ufrgs`)
  - **Engenharia de Alimentos**: `trajetoria_eng_alimentos_ufrgs_v1` (prefix: `grade_alimentos_ufrgs`)
  - **Engenharia de Energia**: `trajetoria_eng_energia_ufrgs_v1` (prefix: `grade_energia_ufrgs`)
  - **Engenharia de Gestão de Energia**: `trajetoria_eng_gestao_energia_ufrgs_v1` (prefix: `grade_gestao_energia_ufrgs`)
  - **Engenharia de Serviços**: `trajetoria_eng_servicos_ufrgs_v1` (prefix: `grade_servicos_ufrgs`)
  - **Engenharia Hídrica**: `trajetoria_eng_hidrica_ufrgs_v1` (prefix: `grade_hidrica_ufrgs`)
  - **Matemática**: `trajetoria_matematica_lic_diurno_ufrgs_v1` / `trajetoria_matematica_lic_noturno_ufrgs_v1` / `trajetoria_matematica_bach_pura_ufrgs_v1` / `trajetoria_matematica_bach_aplicada_ufrgs_v1` / `trajetoria_matematica_active_shift` (prefix: `grade_matematica`)
  - **Interdisciplinar em Ciência e Tecnologia (CLN)**: `trajetoria_bict_cln_ufrgs_v1` (prefix: `grade_bict_cln_ufrgs`)
  - **Estatística**: `trajetoria_estatistica_ufrgs_v1` (prefix: `grade_estatistica_ufrgs`)
  - **Física — Bacharelado**: `trajetoria_fisica_bach_ufrgs_v1` / `trajetoria_fisica_astrofisica_ufrgs_v1` / `trajetoria_fisica_bach_active_shift` (prefix: `grade_fisica_bach_ufrgs`)
  - **Física — Licenciatura**: `trajetoria_fisica_lic_diurno_ufrgs_v1` / `trajetoria_fisica_lic_noturno_ufrgs_v1` / `trajetoria_fisica_lic_active_shift` (prefix: `grade_fisica_lic_ufrgs`)
  - **Geologia**: `trajetoria_geologia_ufrgs_v1` (prefix: `grade_geologia_ufrgs`)
  - **Química**: `trajetoria_quimica_bach_ufrgs_v1` / `trajetoria_quimica_lic_noturno_ufrgs_v1` / `trajetoria_quimica_ind_diurno_ufrgs_v1` / `trajetoria_quimica_ind_noturno_ufrgs_v1` / `trajetoria_quimica_active_shift` (prefix: `grade_quimica_curso_ufrgs`)
  - **Computação e Robótica Educativa (EaD)**: `trajetoria_comp_robotica_ead_ufrgs_v1` (prefix: `grade_comp_robotica_ufrgs`)
  - **Arquitetura e Urbanismo**: `trajetoria_arquitetura_ufrgs_v1` (prefix: `grade_arquitetura_ufrgs`)
  - **Artes Visuais**: `trajetoria_artes_visuais_bach_ufrgs_v1` / `trajetoria_artes_visuais_lic_ufrgs_v1` / `trajetoria_artes_visuais_active_shift` (prefix: `grade_artes_visuais_ufrgs`)
  - **Dança**: `trajetoria_danca_ufrgs_v1` (prefix: `grade_danca_ufrgs`)
  - **Design de Produto**: `trajetoria_design_produto_ufrgs_v1` (prefix: `grade_design_produto_ufrgs`)
  - **Design Visual**: `trajetoria_design_visual_ufrgs_v1` (prefix: `grade_design_visual_ufrgs`)
  - **Música**: `trajetoria_musica_lic_ufrgs_v1` / `trajetoria_musica_canto_ufrgs_v1` / `trajetoria_musica_composicao_ufrgs_v1` / `trajetoria_musica_cordas_sopros_ufrgs_v1` / `trajetoria_musica_regencia_ufrgs_v1` / `trajetoria_musica_teclado_ufrgs_v1` / `trajetoria_musica_popular_ufrgs_v1` / `trajetoria_musica_active_shift` (prefix: `grade_musica_ufrgs`)
  - **Teatro**: `trajetoria_teatro_lic_ufrgs_v1` / `trajetoria_teatro_direcao_ufrgs_v1` / `trajetoria_teatro_interpretacao_ufrgs_v1` / `trajetoria_teatro_escrita_ufrgs_v1` / `trajetoria_teatro_active_shift` (prefix: `grade_teatro_ufrgs`)
  - **Administração**: `trajetoria_administracao_diurno_ufrgs_v1` / `trajetoria_administracao_noturno_ufrgs_v1` / `trajetoria_administracao_active_shift` (prefix: `grade_administracao_ufrgs`)
  - **Administração Pública e Social**: `trajetoria_adm_publica_social_ufrgs_v1` (prefix: `grade_adm_publica_social_ufrgs`)
  - **Ciências Atuariais**: `trajetoria_ciencias_atuariais_ufrgs_v1` (prefix: `grade_ciencias_atuariais_ufrgs`)
  - **Ciências Contábeis**: `trajetoria_ciencias_contabeis_ufrgs_v1` (prefix: `grade_ciencias_contabeis_ufrgs`)
  - **Cooperativismo**: `trajetoria_cooperativismo_ufrgs_v1` (prefix: `grade_cooperativismo_ufrgs`)
  - **Gestão Pública e Desenvolvimento Regional (CLN)**: `trajetoria_gestao_publica_cln_ufrgs_v1` (prefix: `grade_gestao_publica_cln_ufrgs`)
  - **Políticas Públicas**: `trajetoria_politicas_publicas_ufrgs_v1` (prefix: `grade_politicas_publicas_ufrgs`)
  - **Relações Internacionais**: `trajetoria_relacoes_internacionais_ufrgs_v1` (prefix: `grade_relacoes_internacionais_ufrgs`)
  - **Agronomia**: `trajetoria_agronomia_ufrgs_v1` (prefix: `grade_agronomia_ufrgs`)
  - **Bacharelado em Desenvolvimento Rural**: `trajetoria_desenvolvimento_rural_ufrgs_v1` (prefix: `grade_desenvolvimento_rural_ufrgs`)
  - **Biomedicina**: `trajetoria_biomedicina_ufrgs_v1` (prefix: `grade_biomedicina_ufrgs`)
  - **Biotecnologia**: `trajetoria_biotecnologia_molecular_ufrgs_v1` / `trajetoria_biotecnologia_bioinformatica_ufrgs_v1` / `trajetoria_biotecnologia_active_shift` (prefix: `grade_biotecnologia_ufrgs`)
  - **Ciências Biológicas – Bacharelado**: `trajetoria_bio_bacharelado_ufrgs_v1` (prefix: `grade_bio_bacharelado_ufrgs`)
  - **Ciências Biológicas – Biologia Marinha**: `trajetoria_bio_marinha_ufrgs_v1` (prefix: `grade_bio_marinha_ufrgs`)
  - **Ciências Biológicas – Licenciatura**: `trajetoria_bio_licenciatura_ufrgs_v1` (prefix: `grade_bio_licenciatura_ufrgs`)
  - **Ciências Biológicas – Licenciatura EaD**: `trajetoria_bio_licenciatura_ead_ufrgs_v1` (prefix: `grade_bio_licenciatura_ead_ufrgs`)
  - **Educação Física**: `trajetoria_ed_fisica_bach_ufrgs_v1` / `trajetoria_ed_fisica_lic_ufrgs_v1` / `trajetoria_ed_fisica_active_shift` (prefix: `grade_ed_fisica_ufrgs`)
  - **Enfermagem**: `trajetoria_enfermagem_ufrgs_v1` (prefix: `grade_enfermagem_ufrgs`)
  - **Farmácia**: `trajetoria_farmacia_ufrgs_v1` (prefix: `grade_farmacia_ufrgs`)
  - **Fisioterapia**: `trajetoria_fisioterapia_ufrgs_v1` (prefix: `grade_fisioterapia_ufrgs`)
  - **Fonoaudiologia**: `trajetoria_fonoaudiologia_ufrgs_v1` (prefix: `grade_fonoaudiologia_ufrgs`)
  - **Medicina**: `trajetoria_medicina_ufrgs_v1` (prefix: `grade_medicina_ufrgs`)
  - **Medicina Veterinária**: `trajetoria_med_veterinaria_ufrgs_v1` (prefix: `grade_med_veterinaria_ufrgs`)
  - **Nutrição**: `trajetoria_nutricao_ufrgs_v1` (prefix: `grade_nutricao_ufrgs`)
  - **Odontologia**: `trajetoria_odontologia_diurno_ufrgs_v1` / `trajetoria_odontologia_noturno_ufrgs_v1` / `trajetoria_odontologia_active_shift` (prefix: `grade_odontologia_ufrgs`)
  - **Saúde Coletiva**: `trajetoria_saude_coletiva_ufrgs_v1` (prefix: `grade_saude_coletiva_ufrgs`)
  - **Zootecnia**: `trajetoria_zootecnia_ufrgs_v1` (prefix: `grade_zootecnia_ufrgs`)
  - **Arquivologia**: `trajetoria_arquivologia_ufrgs_v1` (prefix: `grade_arquivologia_ufrgs`)
  - **Biblioteconomia**: `trajetoria_biblioteconomia_ufrgs_v1` (prefix: `grade_biblioteconomia_ufrgs`)
  - **Direito**: `trajetoria_direito_diurno_ufrgs_v1` / `trajetoria_direito_noturno_ufrgs_v1` / `trajetoria_direito_active_shift` (prefix: `grade_direito_ufrgs`)
  - **Ciências Sociais**: `trajetoria_csoc_bach_d_ufrgs_v1` / `trajetoria_csoc_bach_n_ufrgs_v1` / `trajetoria_csoc_lic_d_ufrgs_v1` / `trajetoria_csoc_lic_n_ufrgs_v1` / `trajetoria_csoc_active_shift` (prefix: `grade_ciencias_sociais_ufrgs`)
  - **Ciências Sociais – EaD**: `trajetoria_ciencias_sociais_ead_ufrgs_v1` (prefix: `grade_ciencias_sociais_ead_ufrgs`)
  - **Jornalismo**: `trajetoria_jornalismo_ufrgs_v1` (prefix: `grade_jornalismo_ufrgs`)
  - **Publicidade e Propaganda**: `trajetoria_publicidade_ufrgs_v1` (prefix: `grade_publicidade_ufrgs`)
  - **Relações Públicas**: `trajetoria_relacoes_publicas_ufrgs_v1` (prefix: `grade_relacoes_publicas_ufrgs`)
  - **Educação do Campo – CLN**: `trajetoria_ed_campo_cln_ufrgs_v1` (prefix: `grade_ed_campo_cln_ufrgs`)
  - **Educação do Campo – Porto Alegre**: `trajetoria_ed_campo_poa_ufrgs_v1` (prefix: `grade_ed_campo_poa_ufrgs`)
  - **Filosofia**: `trajetoria_filosofia_bach_ufrgs_v1` / `trajetoria_filosofia_lic_n_ufrgs_v1` / `trajetoria_filosofia_active_shift` (prefix: `grade_filosofia_ufrgs`)
  - **Geografia**: `trajetoria_geografia_bach_d_ufrgs_v1` / `trajetoria_geografia_bach_n_ufrgs_v1` / `trajetoria_geografia_lic_d_ufrgs_v1` / `trajetoria_geografia_lic_n_ufrgs_v1` / `trajetoria_geografia_active_shift` (prefix: `grade_geografia_ufrgs`)
  - **Geografia – EaD**: `trajetoria_geografia_ead_ufrgs_v1` (prefix: `grade_geografia_ead_ufrgs`)
  - **Geografia – Litoral Norte**: `trajetoria_geografia_cln_ufrgs_v1` (prefix: `grade_geografia_cln_ufrgs`)
  - **História**: `trajetoria_historia_bach_d_ufrgs_v1` / `trajetoria_historia_bach_n_ufrgs_v1` / `trajetoria_historia_lic_d_ufrgs_v1` / `trajetoria_historia_lic_n_ufrgs_v1` / `trajetoria_historia_active_shift` (prefix: `grade_historia_ufrgs`)
  - **História da Arte**: `trajetoria_historia_arte_ufrgs_v1` (prefix: `grade_historia_arte_ufrgs`)
  - **Letras**: `trajetoria_letras_<20_tracks>_ufrgs_v1` / `trajetoria_letras_active_shift` (prefix: `grade_letras_ufrgs`)
  - **Letras – Língua Inglesa – EaD**: `trajetoria_letras_ingles_ead_ufrgs_v1` (prefix: `grade_letras_ingles_ead_ufrgs`)
  - **Museologia**: `trajetoria_museologia_ufrgs_v1` (prefix: `grade_museologia_ufrgs`)
  - **Pedagogia**: `trajetoria_pedagogia_diurno_ufrgs_v1` / `trajetoria_pedagogia_noturno_ufrgs_v1` / `trajetoria_pedagogia_active_shift` (prefix: `grade_pedagogia_ufrgs`)
  - **Pedagogia – EaD**: `trajetoria_pedagogia_ead_ufrgs_v1` (prefix: `grade_pedagogia_ead_ufrgs`)
  - **Pedagogia – Litoral Norte**: `trajetoria_pedagogia_cln_ufrgs_v1` (prefix: `grade_pedagogia_cln_ufrgs`)
  - **Psicologia**: `trajetoria_psicologia_diurno_ufrgs_v1` / `trajetoria_psicologia_noturno_ufrgs_v1` / `trajetoria_psicologia_active_shift` (prefix: `grade_psicologia_ufrgs`)
  - **Serviço Social**: `trajetoria_servico_social_ufrgs_v1` (prefix: `grade_servico_social_ufrgs`)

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
- High-fidelity visual exports (PNG 2x and landscape PDF) must rely on native Canvas 2D / `html2canvas` without external heavy server dependencies.
- Plan persistence supports direct JSON snapshot downloads and browser-native `showSaveFilePicker` with `FileReader` restore.

---

### 6. Modern Web Standards & Frontend Quality
- All production simulator frontends in `dist/` adhere to modern HTML5 semantic landmarks, CSS Grid/Flexbox architecture, ES2022+ vanilla JavaScript, and WCAG accessibility standards as defined in [`.agents/skills/modern-web-guidance/SKILL.md`](.agents/skills/modern-web-guidance/SKILL.md).

---

## 3. Validation Gates & Pre-Commit Quality
- **Scoped Conventional Commits**: `feat(eca): ...`, `feat(mecanica): ...`, `feat(producao): ...`, `feat(economia): ...`, `feat(eletrica): ...`, `feat(computacao): ...`, `feat(cic): ...`, `feat(civil): ...`, `feat(quimica): ...`, `feat(materiais): ...`, `feat(ambiental): ...`, `feat(metalurgica): ...`, `feat(minas): ...`, `feat(fisica): ...`, `feat(cartografica): ...`, `feat(alimentos): ...`, `feat(energia): ...`, `feat(gestao-energia): ...`, `feat(servicos): ...`, `feat(hidrica): ...`, `feat(engenharias): ...`, `feat(matematica): ...`, `feat(scripts): ...`, `fix(dag): ...`, `test: ...`, `docs: ...`, `chore: ...`.
- **Quick Check (per slice)**: `node --check dist/<curso>/app.js` or targeted validator: `node dev_tests/validate_<curso>.js`.
- **Final Gate (pre-push)**:
```powershell
node dev_tests/validate_all_projects.js
```
All 86 curriculum simulators must achieve 100% PASS across syntax, DAG acyclicity, `localStorage` uniqueness, HTML interface cleanliness, and 6/6 distribution file hygiene.
