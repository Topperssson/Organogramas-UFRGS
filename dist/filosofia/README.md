# Organograma Interativo: Filosofia (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Filosofia** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Trilhas / Turnos Suportados (2):**
  - **Bacharelado em Filosofia** (`329/41/125`): 209 disciplinas (16 obrigatórias, 193 eletivas) · 160 cr totais (90 ob + 48 el + 14 comp + 8 conv) · 8 etapas
  - **Licenciatura em Filosofia (Noturno)** (`329/101/286`): 244 disciplinas (33 obrigatórias, 211 eletivas) · 216 cr totais (184 ob + 26 el + 6 comp + 0 conv) · 10 etapas
- **Namespaces de Armazenamento Local:** `trajetoria_filosofia_bach_ufrgs_v1`, `trajetoria_filosofia_lic_n_ufrgs_v1`
- **Prefixo de Exportação:** `grade_filosofia_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\filosofia\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_filosofia_bach_ufrgs_v1` (e chaves específicas por trilha)).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_filosofia_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
