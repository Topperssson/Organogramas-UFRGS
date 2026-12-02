# Organograma Interativo: História (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **História** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Trilhas / Turnos Suportados (4):**
  - **Bacharelado (Diurno)** (`333/45/131`): 269 disciplinas (19 obrigatórias, 250 eletivas) · 154 cr totais (72 ob + 52 el + 14 comp + 16 conv) · 8 etapas
  - **Bacharelado (Noturno)** (`333/46/132`): 269 disciplinas (19 obrigatórias, 250 eletivas) · 154 cr totais (72 ob + 52 el + 14 comp + 16 conv) · 8 etapas
  - **Licenciatura (Diurno)** (`333/106/291`): 290 disciplinas (31 obrigatórias, 259 eletivas) · 206 cr totais (140 ob + 42 el + 14 comp + 10 conv) · 10 etapas
  - **Licenciatura (Noturno)** (`333/107/292`): 289 disciplinas (31 obrigatórias, 258 eletivas) · 206 cr totais (140 ob + 42 el + 14 comp + 10 conv) · 10 etapas
- **Namespaces de Armazenamento Local:** `trajetoria_historia_bach_d_ufrgs_v1`, `trajetoria_historia_bach_n_ufrgs_v1`, `trajetoria_historia_lic_d_ufrgs_v1`, `trajetoria_historia_lic_n_ufrgs_v1`
- **Prefixo de Exportação:** `grade_historia_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\historia\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_historia_bach_d_ufrgs_v1` (e chaves específicas por trilha)).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_historia_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
