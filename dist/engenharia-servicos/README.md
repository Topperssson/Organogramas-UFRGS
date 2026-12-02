# Organograma Interativo: Engenharia de Serviços (UFRGS — CLN)

Simulador curricular interativo *standalone* para estudantes de **Engenharia de Serviços** do **Campus Litoral Norte (CLN)** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1 (1554/190/1).

---

## 🎯 Visão Geral do Curso
- **Total de Disciplinas Mapeadas:** 122 disciplinas (62 obrigatórias e 60 eletivas)
- **Carga Horária para Diplomação:** 293 créditos (222 obrigatórios, 39 eletivos, 16 complementares e 16 convertidos; 441h de extensão)
- **Duração Sugerida:** 10 semestres
- **Namespace de Armazenamento Local:** `trajetoria_eng_servicos_ufrgs_v1`
- **Prefixo de Exportação:** `grade_servicos_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\engenharia-servicos\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

### 1. Núcleos de Formação (Campus Litoral Norte — `DIL` / `ESE`)
A matriz curricular de Engenharia de Serviços combina base quantitativa e tecnológica com gestão de operações e serviços:
- **Ciclo Básico Interdisciplinar (`DIL`):** Modelos Matemáticos, Cálculos, Estatística, Física para Engenharia, Administração e Tecnologias da Informação.
- **Engenharia de Operações, Logística e Qualidade:** Pesquisa Operacional, Engenharia Econômica, Gestão de Projetos, Logística, Simulação e Engenharia de Processos de Serviços.
- **Sistemas de Serviços e Inovação:** Design de Serviços, Ciência de Dados aplicada a Serviços, Gestão da Qualidade e Sustentabilidade.
- **Culminação de Curso (10ª etapa):** `ESE99001` (Estágio Curricular Obrigatório para Engenharia de Serviços) e `ESE99002` (Trabalho de Conclusão de Curso de Engenharia de Serviços).

### 2. Recursos do Canvas Interativo e Solver DAG
- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos e paridade semestral (`/1` e `/2`).
- **Extensão Universitária:** 441 horas exigidas para diplomação, distribuídas em 44 atividades/disciplinas com carga extensionista.

### 3. Acompanhamento de Metas de Graduação
- **Painel de Progresso na Lateral Esquerda:** Acompanhe em tempo real os créditos obrigatórios, eletivos e totais já integralizados versus os planejados no board.
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_eng_servicos_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_servicos_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
