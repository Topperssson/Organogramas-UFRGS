# Organograma Interativo: Odontologia (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Odontologia** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Trilhas / Turnos Suportados (2):**
  - **Odontologia (Diurno)** (`340/120/333`): 97 disciplinas (60 obrigatórias, 37 eletivas) · 328 cr totais (238 ob + 8 el + 7 comp + 75 conv) · 10 etapas
  - **Odontologia (Noturno)** (`340/169/1`): 103 disciplinas (63 obrigatórias, 40 eletivas) · 328 cr totais (238 ob + 8 el + 7 comp + 75 conv) · 16 etapas
- **Namespaces de Armazenamento Local:** `trajetoria_odontologia_diurno_ufrgs_v1`, `trajetoria_odontologia_noturno_ufrgs_v1`
- **Prefixo de Exportação:** `grade_odontologia_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\odontologia\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_odontologia_diurno_ufrgs_v1` (e chaves específicas por trilha)).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_odontologia_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
