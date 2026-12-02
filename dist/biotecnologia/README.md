# Organograma Interativo: Biotecnologia (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Biotecnologia** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Trilhas / Turnos Suportados (2):**
  - **Biotecnologia Molecular** (`910/159/1`): 153 disciplinas (47 obrigatórias, 106 eletivas) · 235 cr totais (160 ob + 4 el + 6 comp + 65 conv) · 8 etapas
  - **Bioinformática** (`910/160/1`): 153 disciplinas (46 obrigatórias, 107 eletivas) · 235 cr totais (160 ob + 4 el + 6 comp + 65 conv) · 8 etapas
- **Namespaces de Armazenamento Local:** `trajetoria_biotecnologia_molecular_ufrgs_v1`, `trajetoria_biotecnologia_bioinformatica_ufrgs_v1`
- **Prefixo de Exportação:** `grade_biotecnologia_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\biotecnologia\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_biotecnologia_molecular_ufrgs_v1` (e chaves específicas por trilha)).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_biotecnologia_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
