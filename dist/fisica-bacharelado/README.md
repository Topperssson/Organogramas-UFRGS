# Organograma Interativo: Física — Bacharelado (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Física — Bacharelado** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Modalidades / Trilhas Integradas:** 2 currículos oficiais (139 disciplinas únicas)
- **Prefixo de Exportação:** `grade_fisica_bach_ufrgs`
- **Seletor Dinâmico:** Alterne entre trilhas diretamente no cabeçalho sem perder o histórico salvo de cada modalidade.

### Trilhas Disponíveis

| Habilitação / Turno (Código) | Disciplinas | Créditos | Duração | Chave `localStorage` |
| :--- | :--- | :--- | :--- | :--- |
| **Bacharelado em Física** (`330/163/1`) | 137 (38 ob / 99 el) | 177 cr (141 ob + 24 el) | 8 etapas | `trajetoria_fisica_bach_ufrgs_v1` |
| **Bacharelado em Física: Astrofísica** (`330/166/1`) | 137 (43 ob / 94 el) | 194 cr (158 ob + 24 el) | 8 etapas | `trajetoria_fisica_astrofisica_ufrgs_v1` |

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\fisica-bacharelado\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador cada trilha possui namespace isolado em `localStorage` (ex.: `trajetoria_fisica_bach_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_fisica_bach_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
