# Organograma Interativo: Teatro (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Teatro** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Modalidades / Trilhas Integradas:** 4 currículos oficiais (157 disciplinas únicas)
- **Prefixo de Exportação:** `grade_teatro_ufrgs`
- **Seletor Dinâmico:** Alterne entre trilhas diretamente no cabeçalho sem perder o histórico salvo de cada modalidade.

### Trilhas Disponíveis

| Habilitação / Turno (Código) | Disciplinas | Créditos | Duração | Chave `localStorage` |
| :--- | :--- | :--- | :--- | :--- |
| **Licenciatura em Teatro** (`302/92/270`) | 123 (40 ob / 83 el) | 236 cr (206 ob + 10 el) | 8 etapas | `trajetoria_teatro_lic_ufrgs_v1` |
| **Bacharelado — Direção Teatral** (`302/34/78`) | 114 (36 ob / 78 el) | 221 cr (164 ob + 12 el) | 8 etapas | `trajetoria_teatro_direcao_ufrgs_v1` |
| **Bacharelado — Interpretação Teatral** (`302/34/82`) | 113 (34 ob / 79 el) | 209 cr (152 ob + 12 el) | 8 etapas | `trajetoria_teatro_interpretacao_ufrgs_v1` |
| **Bacharelado — Escrita Dramatúrgica** (`302/34/84`) | 104 (28 ob / 76 el) | 195 cr (126 ob + 24 el) | 8 etapas | `trajetoria_teatro_escrita_ufrgs_v1` |

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\teatro\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador cada trilha possui namespace isolado em `localStorage` (ex.: `trajetoria_teatro_lic_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_teatro_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
