# Organograma Interativo: Ciências Biológicas – Biologia Marinha (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Ciências Biológicas – Biologia Marinha** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Catálogo Oficial UFRGS:** `1880/205/2` (2026/1)
- **Total de Disciplinas Mapeadas:** 108 disciplinas (63 obrigatórias e 45 eletivas)
- **Carga Horária para Diplomação:** 269 créditos (213 obrigatórios, 10 eletivos, 6 complementares e 40 convertidos; 411h de extensão)
- **Duração Sugerida:** 9 semestres
- **Namespace de Armazenamento Local:** `trajetoria_bio_marinha_ufrgs_v1`
- **Prefixo de Exportação:** `grade_bio_marinha_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\ciencias-biologicas-marinha\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_bio_marinha_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_bio_marinha_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
