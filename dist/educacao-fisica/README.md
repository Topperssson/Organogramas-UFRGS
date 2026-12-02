# Organograma Interativo: Educação Física (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Educação Física** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Trilhas / Turnos Suportados (2):**
  - **Bacharelado em Educação Física (BEF)** (`314/209/1`): 136 disciplinas (53 obrigatórias, 83 eletivas) · 204 cr totais (145 ob + 4 el + 6 comp + 49 conv) · 8 etapas
  - **Licenciatura em Educação Física (LEF)** (`314/208/1`): 146 disciplinas (51 obrigatórias, 95 eletivas) · 210 cr totais (180 ob + 18 el + 6 comp + 6 conv) · 8 etapas
- **Namespaces de Armazenamento Local:** `trajetoria_ed_fisica_bach_ufrgs_v1`, `trajetoria_ed_fisica_lic_ufrgs_v1`
- **Prefixo de Exportação:** `grade_ed_fisica_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\educacao-fisica\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_ed_fisica_bach_ufrgs_v1` (e chaves específicas por trilha)).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_ed_fisica_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
