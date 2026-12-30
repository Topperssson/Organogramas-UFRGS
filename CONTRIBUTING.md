# Guia de Contribuição — Organogramas UFRGS

Agradecemos o interesse em contribuir com o **Organogramas UFRGS**! Este projeto visa disponibilizar simuladores interativos e autônomos de trajetórias curriculares para os cursos de graduação da Universidade Federal do Rio Grande do Sul (UFRGS).

---

## 1. Como Contribuir (Fluxo Fork & PR)

1. **Faça um Fork:** Crie uma cópia do repositório em sua conta pessoal no GitHub via botão **Fork**.
2. **Clone e Ramifique:** Clone o seu fork e crie uma branch semântica:
   ```bash
   git checkout -b feat/adicionar-<nome-do-curso>
   ```
3. **Desenvolva e Respeite os Padrões:** Siga as regras arquiteturais e o schema descritos abaixo.
4. **Higiene de Commits:**
   - Utilize [Conventional Commits](https://www.conventionalcommits.org/) (ex.: `feat: add simulador engenharia-quimica`, `fix: corrige prereqs MAT01353`).
   - Nunca commite segredos, arquivos `.env`, pastas de IDE ou temporários de editor.
5. **Abra o Pull Request (PR):** Envie seu PR contra a branch `main` do repositório principal, detalhando o curso adicionado e anexando os links oficiais de consulta da UFRGS utilizados.

---

## 2. Arquitetura Obrigatória de um Curso (`dist/<novo-curso>/`)

Cada graduação deve residir em sua própria pasta sob `dist/<nome-do-curso>/` (em kebab-case) e conter **estritamente 6 arquivos de produção**:

```text
dist/<nome-do-curso>/
├── organograma.html        # Interface do canvas com sidebar e viewport estilo Miro
├── styles.css              # Design system dark (#090d16, #0f172a, #161d2b) e estilização de cards
├── app.js                  # Engine DAG, drag-and-drop, conexões SVG, filtros e exportações
├── curriculum_data.json    # Matriz curricular canônica em JSON puro
├── curriculum_data.js      # Fallback offline via script global (window.CURRICULUM_DATA)
└── README.md               # Guia de utilização e especificidades curriculares do curso
```

### Regras de Ouro da Arquitetura

1. **Fonte Única de Verdade (`dev_tests/canonical/`):**
   - Nunca edite `organograma.html`, `styles.css` ou `app.js` manualmente dentro de `dist/<curso>/`.
   - Para melhorias visuais ou correções no motor DAG, edite os templates em `dev_tests/canonical/`, atualize `COURSES_MANIFEST` em `dev_tests/sync_all_simulators.py` (se for novo curso/trilha) e execute:
     ```bash
     python dev_tests/sync_all_simulators.py
     ```
2. **Execução Standalone via `file://` (Zero Servidores):**
   - O simulador deve funcionar perfeitamente com duplo clique no `organograma.html` em qualquer sistema operacional, sem depender de Node.js em tempo de execução, Python HTTP server ou empacotadores (Webpack, Vite, Rollup).
   - O `app.js` carrega assincronamente o `curriculum_data.json` e, caso ocorra restrição de CORS em `file://`, utiliza imediatamente `window.CURRICULUM_DATA` (ou a variável multi-trilha configurada) fornecida por `curriculum_data.js`.
3. **Isolamento Total de Persistência (`localStorage`) e Exportação:**
   - As chaves `storage_key` e `export_prefix` devem ser únicas e disjuntas entre todos os 86 cursos (verificadas automaticamente por `dev_tests/validate_all_projects.js`).

---

## 3. Contrato de Dados Curriculares e Fontes Oficiais

### Fontes Permitidas
Utilize exclusivamente informações curriculares oficiais e atualizadas:
- Páginas oficiais da Comissão de Graduação (COMGRAD) do curso.
- Catálogos de Graduação da UFRGS (PROGRAD / CONGRAD) disponíveis em `https://www.ufrgs.br/site/ensino/graduacao/`.

### Codificação e Encoding
- Arquivos obrigatoriamente gravados em **UTF-8 puro** (sem BOM), garantindo a integridade dos caracteres acentuados.

### Schema Obrigatório da Disciplina (`disciplinas` em `curriculum_data.json`)
Cada disciplina no dicionário `disciplinas` da matriz curricular segue a estrutura canônica:

```json
"ENG03001": {
  "codigo": "ENG03001",
  "nome": "Mecânica dos Sólidos I",
  "creditos": 4,
  "etapa_sugerida": 3,
  "tipo": "obrigatoria",
  "prerequisitos": ["MAT01353", "FIS01181"],
  "min_credits": 0,
  "periodicidade": "ambos"
}
```

- `codigo` (*string*): Código do catálogo UFRGS (ex.: `"MAT01353"`).
- `nome` (*string*): Nome oficial da disciplina conforme súmula.
- `creditos` (*number*): Quantidade de créditos da disciplina.
- `etapa_sugerida` (*number | null*): Semestre ideal previsto no projeto pedagógico (`1` a `16`, ou `null` para eletivas).
- `tipo` (*string*): Natureza da disciplina (`"obrigatoria"` ou `"eletiva"`).
- `prerequisitos` (*string[]*): Lista de códigos das disciplinas anteriores exigidas.
- `corequisitos` (*string[]*, opcional): Códigos de co-requisitos simultâneos.
- `min_credits` (*number*): Créditos acumulados mínimos exigidos para matrícula (use `0` se não houver).
- `periodicidade` (*string | null*): `"ambos"` / `null` (todo semestre), `"1"` / `"/1"` (somente semestres ímpares) ou `"2"` / `"/2"` (somente semestres pares).
- `alternativeOf` (*string | null*, opcional): Código da disciplina principal quando fizer parte de um grupo de alternativas mutuamente exclusivas.

---

## 4. Checklist de Validação Pré-PR

Antes de submeter o seu Pull Request, execute as seguintes verificações locais:

1. **Validação de Sintaxe JS:**
   ```bash
   node --check dist/<novo-curso>/app.js
   node --check dist/<novo-curso>/curriculum_data.js
   ```
2. **Consistência do Grafo (DAG):**
   - Garanta que todos os códigos listados em `prerequisitos` existem na grade curricular.
   - Certifique-se de que não existem ciclos de pré-requisitos circulares.
3. **Validação Geral da Suíte de Testes:**
   ```bash
   node dev_tests/validate_all_projects.js
   ```
4. **Verificação Funcional Manual (`file://`):**
   - Abra `dist/<novo-curso>/organograma.html` diretamente no navegador.
   - Teste zoom, pan do canvas, arrastar/soltar disciplinas entre semestres e o recálculo automático de pré-requisitos.
   - Verifique se os botões de Desfazer/Refazer, exportação para PNG/PDF e download/carregamento de JSON funcionam normalmente.
