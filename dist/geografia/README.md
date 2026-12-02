# Organograma Interativo: Geografia (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Geografia** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Trilhas / Turnos Suportados (4):**
  - **Bacharelado (Diurno)** (`331/43/128`): 112 disciplinas (36 obrigatórias, 76 eletivas) · 212 cr totais (158 ob + 28 el + 6 comp + 20 conv) · 9 etapas
  - **Bacharelado (Noturno)** (`331/44/129`): 116 disciplinas (36 obrigatórias, 80 eletivas) · 212 cr totais (158 ob + 28 el + 6 comp + 20 conv) · 9 etapas
  - **Licenciatura (Diurno)** (`331/104/288`): 120 disciplinas (41 obrigatórias, 79 eletivas) · 223 cr totais (187 ob + 12 el + 14 comp + 10 conv) · 9 etapas
  - **Licenciatura (Noturno)** (`331/105/289`): 123 disciplinas (41 obrigatórias, 82 eletivas) · 223 cr totais (187 ob + 12 el + 14 comp + 10 conv) · 9 etapas
- **Namespaces de Armazenamento Local:** `trajetoria_geografia_bach_d_ufrgs_v1`, `trajetoria_geografia_bach_n_ufrgs_v1`, `trajetoria_geografia_lic_d_ufrgs_v1`, `trajetoria_geografia_lic_n_ufrgs_v1`
- **Prefixo de Exportação:** `grade_geografia_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\geografia\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_geografia_bach_d_ufrgs_v1` (e chaves específicas por trilha)).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_geografia_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
