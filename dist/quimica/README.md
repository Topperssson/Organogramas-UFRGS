# Organograma Interativo: Química (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Química** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Modalidades / Trilhas Integradas:** 4 currículos oficiais (167 disciplinas únicas)
- **Prefixo de Exportação:** `grade_quimica_curso_ufrgs`
- **Seletor Dinâmico:** Alterne entre trilhas diretamente no cabeçalho sem perder o histórico salvo de cada modalidade.

### Trilhas Disponíveis

| Habilitação / Turno (Código) | Disciplinas | Créditos | Duração | Chave `localStorage` |
| :--- | :--- | :--- | :--- | :--- |
| **Bacharelado em Química** (`343/50/351`) | 82 (41 ob / 41 el) | 211 cr (167 ob + 18 el) | 8 etapas | `trajetoria_quimica_bach_ufrgs_v1` |
| **Licenciatura em Química (Noturno)** (`343/116/323`) | 121 (51 ob / 70 el) | 220 cr (182 ob + 20 el) | 10 etapas | `trajetoria_quimica_lic_noturno_ufrgs_v1` |
| **Química Industrial (Diurno)** (`343/127/349`) | 98 (46 ob / 52 el) | 216 cr (176 ob + 8 el) | 8 etapas | `trajetoria_quimica_ind_diurno_ufrgs_v1` |
| **Química Industrial (Noturno)** (`343/155/2`) | 99 (46 ob / 53 el) | 216 cr (176 ob + 8 el) | 10 etapas | `trajetoria_quimica_ind_noturno_ufrgs_v1` |

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\quimica\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador cada trilha possui namespace isolado em `localStorage` (ex.: `trajetoria_quimica_bach_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_quimica_curso_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
