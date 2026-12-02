# Organograma Interativo: Engenharia de Gestão de Energia (UFRGS — CLN)

Simulador curricular interativo *standalone* para estudantes de **Engenharia de Gestão de Energia** do **Campus Litoral Norte (CLN)** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1 (1557/191/1).

---

## 🎯 Visão Geral do Curso
- **Total de Disciplinas Mapeadas:** 96 disciplinas (67 obrigatórias e 29 eletivas)
- **Carga Horária para Diplomação:** 259 créditos (221 obrigatórios, 16 eletivos, 6 complementares e 16 convertidos; 403h de extensão)
- **Duração Sugerida:** 10 semestres
- **Namespace de Armazenamento Local:** `trajetoria_eng_gestao_energia_ufrgs_v1`
- **Prefixo de Exportação:** `grade_gestao_energia_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\engenharia-gestao-energia\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

### 1. Núcleos de Formação (Campus Litoral Norte — `DIL` / `EGE`)
A matriz curricular de Engenharia de Gestão de Energia integra o ciclo interdisciplinar do Litoral Norte com a formação específica em energia:
- **Ciclo Básico Interdisciplinar (`DIL`):** Modelos Matemáticos, Cálculos, Estatística, Física para Engenharia, Dinâmicas Espaço-Temporais e Metodologia da Ciência.
- **Engenharia de Sistemas e Processos Energéticos:** Termodinâmica, Eletrotécnica, Máquinas de Fluxo, Energias Renováveis e Sistemas de Potência.
- **Gestão, Regulação e Sustentabilidade:** Planejamento Energético, Economia da Energia, Gestão Ambiental, Mercado de Energia e Eficiência Energética.
- **Culminação de Curso (9ª–10ª etapas):** `EGE99001` (Estágio Curricular para Engenharia de Gestão de Energia), `EGE99002` (TCC I) e `EGE99003` (TCC II).

### 2. Recursos do Canvas Interativo e Solver DAG
- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos e restrições da matriz.
- **Periodicidade:** Todas as disciplinas da matriz contam com oferta semestral contínua (`ambos`).
- **Extensão Universitária:** 403 horas exigidas para diplomação, distribuídas em 30 atividades/disciplinas com carga extensionista.

### 3. Acompanhamento de Metas de Graduação
- **Painel de Progresso na Lateral Esquerda:** Acompanhe em tempo real os créditos obrigatórios, eletivos e totais já integralizados versus os planejados no board.
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_eng_gestao_energia_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_gestao_energia_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
