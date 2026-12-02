# Organograma Interativo: Artes Visuais (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Artes Visuais** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Modalidades / Trilhas Integradas:** 2 currículos oficiais (186 disciplinas únicas)
- **Prefixo de Exportação:** `grade_artes_visuais_ufrgs`
- **Seletor Dinâmico:** Alterne entre trilhas diretamente no cabeçalho sem perder o histórico salvo de cada modalidade.

### Trilhas Disponíveis

| Habilitação / Turno (Código) | Disciplinas | Créditos | Duração | Chave `localStorage` |
| :--- | :--- | :--- | :--- | :--- |
| **Bacharelado em Artes Visuais** (`303/140/1`) | 140 (29 ob / 111 el) | 200 cr (148 ob + 4 el) | 5 etapas | `trajetoria_artes_visuais_bach_ufrgs_v1` |
| **Licenciatura em Artes Visuais** (`303/141/1`) | 142 (43 ob / 99 el) | 232 cr (206 ob + 0 el) | 5 etapas | `trajetoria_artes_visuais_lic_ufrgs_v1` |

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\artes-visuais\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador cada trilha possui namespace isolado em `localStorage` (ex.: `trajetoria_artes_visuais_bach_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_artes_visuais_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
