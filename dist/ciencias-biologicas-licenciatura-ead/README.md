# Organograma Interativo: Ciências Biológicas – Licenciatura EaD (UFRGS)

Simulador curricular interativo *standalone* para estudantes de **Ciências Biológicas – Licenciatura EaD** da **Universidade Federal do Rio Grande do Sul (UFRGS)**, estruturado com base no catálogo curricular oficial 2026/1.

---

## 🎯 Visão Geral do Curso
- **Catálogo Oficial UFRGS:** `1819/201/1` (2026/1)
- **Total de Disciplinas Mapeadas:** 62 disciplinas (51 obrigatórias e 11 eletivas)
- **Carga Horária para Diplomação:** 225 créditos (187 obrigatórios, 6 eletivos, 14 complementares e 18 convertidos; 367h de extensão)
- **Duração Sugerida:** 8 semestres
- **Namespace de Armazenamento Local:** `trajetoria_bio_licenciatura_ead_ufrgs_v1`
- **Prefixo de Exportação:** `grade_bio_licenciatura_ead_ufrgs`

---

## 🚀 Como Executar

### Execução Imediata (`file://` — Sem Servidor)
Abra diretamente o arquivo [`organograma.html`](organograma.html) no seu navegador:
```powershell
Start-Process "dist\ciencias-biologicas-licenciatura-ead\organograma.html"
```
Funciona 100% offline e sem necessidade de conexão com a internet ou servidor local.

---

## 🎮 Guia de Navegação e Controles

- **Pan e Zoom Infinito:** Segure <kbd>Espaço</kbd> e arraste para explorar o organograma; use a roda do mouse para aproximar ou afastar.
- **Realce Bézier SVG:** Passe o mouse ou clique sobre qualquer disciplina para visualizar instantaneamente seus pré-requisitos a montante e dependências a jusante.
- **Resolução Topológica de Grade:** Ao mover uma disciplina, o solver DAG recalcula dependências em cascata, garantindo o cumprimento de pré-requisitos, barreiras de créditos mínimos e paridade semestral (`/1` e `/2`).
- **Persistência Segura:** O simulador salva automaticamente suas alterações no navegador (`localStorage`, chave `trajetoria_bio_licenciatura_ead_ufrgs_v1`).
- **Exportação Institucional:** Exporte e restaure snapshots JSON (`grade_bio_licenciatura_ead_ufrgs_YYYY-MM-DD.json`) ou gere imagens PNG (2x) e PDF em formato paisagem via Canvas 2D nativo.
