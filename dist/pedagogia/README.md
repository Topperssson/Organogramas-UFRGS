# Organograma Interativo: Pedagogia (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Pedagogia** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Trilhas / Turnos Suportados (2):**
  - **Pedagogia (Diurno)** (`341/139/1`): 206 disciplinas (51 obrigatórias, 155 eletivas) · 221 cr totais (184 ob + 20 el + 11 comp + 6 conv) · 9 etapas
  - **Pedagogia (Noturno)** (`341/211/1`): 205 disciplinas (51 obrigatórias, 154 eletivas) · 221 cr totais (184 ob + 20 el + 11 comp + 6 conv) · 11 etapas
- **Namespaces de Armazenamento Local:** `trajetoria_pedagogia_diurno_ufrgs_v1`, `trajetoria_pedagogia_noturno_ufrgs_v1`
- **Prefixo de Exportação:** `grade_pedagogia_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\pedagogia\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_pedagogia_diurno_ufrgs_v1` (e chaves específicas por trilha)).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_pedagogia_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
