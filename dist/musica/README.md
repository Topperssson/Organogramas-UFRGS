# Organograma Interativo: Música (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Música** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Modalidades / Trilhas Integradas:** 7 currículos oficiais (495 disciplinas únicas)
- **Prefixo de Exportação:** `grade_musica_ufrgs`
- **Seletor Dinâmico:** Alterne entre trilhas diretamente no cabeçalho sem perder o histórico salvo de cada modalidade.

### Trilhas Disponíveis

| Habilitação / Turno (Código) | Disciplinas | Créditos | Duração | Chave `localStorage` |
| :--- | :--- | :--- | :--- | :--- |
| **Licenciatura em Música** (`338/91/275`) | 265 (56 ob / 209 el) | 210 cr (184 ob + 10 el) | 8 etapas | `trajetoria_musica_lic_ufrgs_v1` |
| **Bacharelado — Canto** (`338/49/147`) | 107 (43 ob / 64 el) | 156 cr (134 ob + 16 el) | 8 etapas | `trajetoria_musica_canto_ufrgs_v1` |
| **Bacharelado — Composição** (`338/49/149`) | 98 (44 ob / 54 el) | 158 cr (138 ob + 14 el) | 8 etapas | `trajetoria_musica_composicao_ufrgs_v1` |
| **Bacharelado — Cordas ou Sopros** (`338/49/151`) | 207 (41 ob / 166 el) | 152 cr (130 ob + 16 el) | 8 etapas | `trajetoria_musica_cordas_sopros_ufrgs_v1` |
| **Bacharelado — Regência Coral** (`338/49/156`) | 105 (46 ob / 59 el) | 155 cr (137 ob + 12 el) | 8 etapas | `trajetoria_musica_regencia_ufrgs_v1` |
| **Bacharelado — Teclado** (`338/49/158`) | 112 (39 ob / 73 el) | 154 cr (126 ob + 22 el) | 8 etapas | `trajetoria_musica_teclado_ufrgs_v1` |
| **Bacharelado — Música Popular** (`338/49/352`) | 89 (34 ob / 55 el) | 158 cr (102 ob + 38 el) | 8 etapas | `trajetoria_musica_popular_ufrgs_v1` |

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\musica\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador cada trilha possui namespace isolado em `localStorage` (ex.: `trajetoria_musica_lic_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_musica_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
