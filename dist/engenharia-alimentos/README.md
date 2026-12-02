# Organograma Interativo: Engenharia de Alimentos (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Engenharia de Alimentos** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1 (319/71/206).

---

## 🎯 Visão Geral do Curso
- **Total de Disciplinas Mapeadas:** 98 disciplinas (66 obrigatórias e 32 eletivas)
- **Carga Horária para Diplomação:** 284 créditos (242 obrigatórios, 12 eletivos, 6 complementares e 24 convertidos; 442h de extensão)
- **Duração Sugerida:** 10 semestres
- **Namespace de Armazenamento Local:** `trajetoria_eng_alimentos_ufrgs_v1`
- **Prefixo de Exportação:** `grade_alimentos_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\engenharia-alimentos\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

### 1. Núcleos de Formação em Engenharia de Alimentos
A grade curricular de Engenharia de Alimentos da UFRGS integra quatro eixos principais:
- **Ciências Básicas e Química:** Cálculos, Físicas, Química Geral, Química Inorgânica, Química Orgânica, Bioquímica e Físico-Química.
- **Engenharia e Processos:** Fenômenos de Transporte, Termodinâmica, Operações Unitárias, Balanços de Massa e Energia, Controle de Processos e Projetos de Indústria de Alimentos.
- **Ciência e Tecnologia de Alimentos (`ITA`):** Química de Alimentos, Microbiologia de Alimentos, Análise de Alimentos, Análise Sensorial e Tecnologias de Conservação e Processamento.
- **Culminação de Curso (10ª etapa):** `EAL99001` (Estágio Supervisionado - ENG Alimentos) e `EAL99002` (Trabalho de Conclusão em Engenharia de Alimentos).

### 2. Recursos do Canvas Interativo e Solver DAG
- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos e restrições da matriz.
- **Periodicidade:** Todas as disciplinas da matriz contam com oferta semestral contínua (`ambos`).
- **Extensão Universitária:** 442 horas exigidas para diplomação, distribuídas em 24 atividades/disciplinas com carga extensionista.

### 3. Acompanhamento de Metas de Graduação
- **Painel de Progresso na Lateral Esquerda:** Acompanhe em tempo real os créditos obrigatórios, eletivos e totais já integralizados versus os planejados no board.
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_eng_alimentos_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_alimentos_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
