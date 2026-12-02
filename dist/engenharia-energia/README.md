# Organograma Interativo: Engenharia de Energia (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Engenharia de Energia** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1 (909/158/1).

---

## 🎯 Visão Geral do Curso
- **Total de Disciplinas Mapeadas:** 108 disciplinas (53 obrigatórias e 55 eletivas)
- **Carga Horária para Diplomação:** 258 créditos (227 obrigatórios, 12 eletivos, 6 complementares e 13 convertidos; 388h de extensão)
- **Duração Sugerida:** 10 semestres
- **Namespace de Armazenamento Local:** `trajetoria_eng_energia_ufrgs_v1`
- **Prefixo de Exportação:** `grade_energia_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\engenharia-energia\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

### 1. Núcleos de Formação em Engenharia de Energia
A grade de Engenharia de Energia da UFRGS articula formação multidisciplinar em sistemas energéticos:
- **Núcleo Básico e Representação:** Cálculos, Álgebra Linear, Físicas, Química Fundamental, Desenho Técnico e Geometria Descritiva.
- **Conversão, Termociências e Fluidos:** Termodinâmica, Mecânica dos Fluidos, Transferência de Calor e Massa, Máquinas Térmicas e Hidráulicas.
- **Sistemas Elétricos e Fontes Renováveis (`EEN`):** Circuitos Elétricos, Eletromagnetismo, Geração, Transmissão e Distribuição de Energia, Energia Solar, Eólica, Biomassa e Eficiência Energética.
- **Culminação de Curso (9ª–10ª etapas):** `EEN99014` (Pré-TCC em Engenharia de Energia), `EEN99002` (Estágio Supervisionado - Engenharia de Energia) e `EEN99003` (Trabalho de Conclusão de Curso - Engenharia de Energia).

### 2. Recursos do Canvas Interativo e Solver DAG
- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos e restrições da matriz.
- **Periodicidade:** Todas as disciplinas da matriz contam com oferta semestral contínua (`ambos`).
- **Extensão Universitária:** 388 horas exigidas para diplomação, distribuídas em 5 atividades/disciplinas com carga extensionista.

### 3. Acompanhamento de Metas de Graduação
- **Painel de Progresso na Lateral Esquerda:** Acompanhe em tempo real os créditos obrigatórios, eletivos e totais já integralizados versus os planejados no board.
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_eng_energia_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_energia_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
