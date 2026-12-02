# Organograma Interativo: Ciências Sociais (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Ciências Sociais** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Trilhas / Turnos Suportados (4):**
  - **Bacharelado (Diurno)** (`312/38/121`): 280 disciplinas (23 obrigatórias, 257 eletivas) · 160 cr totais (92 ob + 46 el + 12 comp + 10 conv) · 8 etapas
  - **Bacharelado (Noturno)** (`312/39/122`): 280 disciplinas (23 obrigatórias, 257 eletivas) · 160 cr totais (92 ob + 46 el + 12 comp + 10 conv) · 8 etapas
  - **Licenciatura (Diurno)** (`312/95/268`): 303 disciplinas (33 obrigatórias, 270 eletivas) · 214 cr totais (147 ob + 43 el + 14 comp + 10 conv) · 10 etapas
  - **Licenciatura (Noturno)** (`312/96/269`): 303 disciplinas (33 obrigatórias, 270 eletivas) · 214 cr totais (147 ob + 43 el + 14 comp + 10 conv) · 10 etapas
- **Namespaces de Armazenamento Local:** `trajetoria_csoc_bach_d_ufrgs_v1`, `trajetoria_csoc_bach_n_ufrgs_v1`, `trajetoria_csoc_lic_d_ufrgs_v1`, `trajetoria_csoc_lic_n_ufrgs_v1`
- **Prefixo de Exportação:** `grade_ciencias_sociais_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\ciencias-sociais\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_csoc_bach_d_ufrgs_v1` (e chaves específicas por trilha)).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_ciencias_sociais_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
