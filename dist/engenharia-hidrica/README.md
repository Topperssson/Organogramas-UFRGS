# Organograma Interativo: Engenharia Hídrica (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Engenharia Hídrica** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1 (1077/173/1).

---

## 🎯 Visão Geral do Curso
- **Total de Disciplinas Mapeadas:** 88 disciplinas (59 obrigatórias e 29 eletivas)
- **Carga Horária para Diplomação:** 273 créditos (232 obrigatórios, 20 eletivos, 6 complementares e 15 convertidos; 454h de extensão)
- **Duração Sugerida:** 10 semestres
- **Namespace de Armazenamento Local:** `trajetoria_eng_hidrica_ufrgs_v1`
- **Prefixo de Exportação:** `grade_hidrica_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\engenharia-hidrica\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

### 1. Núcleos de Formação em Engenharia Hídrica (`IPH`)
A grade curricular de Engenharia Hídrica da UFRGS, sediada no Instituto de Pesquisas Hidráulicas (`IPH`), integra quatro eixos centrais:
- **Núcleo Básico e Geociências:** Cálculos, Álgebra Linear, Físicas, Química Fundamental, Ciência dos Materiais, Desenho Técnico e Antropologia.
- **Hidráulica, Hidrologia e Mecânica dos Fluidos:** Hidráulica Fluvial e Experimental, Hidrologia Geral e Estatística, Drenagem Urbana, Águas Subterrâneas e Obras Hidráulicas.
- **Recursos Hídricos, Saneamento e Ambiente:** Gestão de Bacias Hidrográficas, Qualidade da Água, Tratamento de Água e Efluentes, Energia Hidrelétrica e Modelagem Hidrodinâmica.
- **Culminação de Curso (8ª–10ª etapas):** `EHI99001` (Estágio Supervisionado em Engenharia Hídrica — 8ª etapa), `IPH01042` (Projeto de Conclusão em Engenharia Hídrica — 9ª etapa) e `EHI99002` (TCC — 10ª etapa).

### 2. Recursos do Canvas Interativo e Solver DAG
- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos e restrições da matriz.
- **Periodicidade:** Todas as disciplinas da matriz contam com oferta semestral contínua (`ambos`).
- **Extensão Universitária:** 454 horas exigidas para diplomação.

### 3. Acompanhamento de Metas de Graduação
- **Painel de Progresso na Lateral Esquerda:** Acompanhe em tempo real os créditos obrigatórios, eletivos e totais já integralizados versus os planejados no board.
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_eng_hidrica_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_hidrica_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
