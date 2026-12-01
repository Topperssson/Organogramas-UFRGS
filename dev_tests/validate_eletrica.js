const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

let failures = 0;
function assert(condition, message) {
  if (!condition) {
    console.error(`[FAIL] ${message}`);
    failures++;
  } else {
    console.log(`[PASS] ${message}`);
  }
}

console.log('=== VALIDAÇÃO DO SIMULADOR DE ENGENHARIA ELÉTRICA (UFRGS) ===\n');

let baseDir = path.resolve(__dirname, '..');
if (!fs.existsSync(path.join(baseDir, 'dist', 'engenharia-eletrica'))) {
  baseDir = process.cwd();
  if (fs.existsSync(path.join(baseDir, 'trajetoria-academica', 'dist', 'engenharia-eletrica'))) {
    baseDir = path.join(baseDir, 'trajetoria-academica');
  }
}

const distDir = path.join(baseDir, 'dist', 'engenharia-eletrica');
const expectedKey = 'trajetoria_eng_eletrica_ufrgs_v1';
const exportPrefix = 'grade_eletrica_ufrgs';

// TEST 1: Sintaxe JS (node --check)
console.log('--- Teste 1: Validação de Sintaxe JS (node --check) ---');
['app.js', 'curriculum_data.js'].forEach(file => {
  const filePath = path.join(distDir, file);
  assert(fs.existsSync(filePath), `Arquivo ${file} existe em dist/engenharia-eletrica/`);
  try {
    execSync(`node --check "${filePath}"`, { stdio: 'pipe' });
    assert(true, `Sintaxe de ${file} válida (node --check passou sem erros)`);
  } catch (err) {
    assert(false, `Erro de sintaxe em ${file}: ${err.message}`);
  }
});

// TEST 2: Integridade Referencial e Acyclicidade do Grafo DAG
console.log('\n--- Teste 2: Integridade Referencial e Grafo DAG ---');
const currJsonPath = path.join(distDir, 'curriculum_data.json');
assert(fs.existsSync(currJsonPath), 'curriculum_data.json existe');
const currData = JSON.parse(fs.readFileSync(currJsonPath, 'utf-8'));
const discMap = currData.disciplinas || {};
const discCodes = Object.keys(discMap);

assert(discCodes.length >= 80, `Catálogo de disciplinas possui ${discCodes.length} disciplinas (>= 80)`);

let missingPrereqs = [];
discCodes.forEach(code => {
  const prereqs = discMap[code].prerequisitos || [];
  prereqs.forEach(p => {
    if (!discMap[p]) {
      missingPrereqs.push(`${code} -> pré-requisito inexistente: ${p}`);
    }
  });
});
assert(missingPrereqs.length === 0, `Nenhum pré-requisito órfão encontrado (${missingPrereqs.length} falhas)`);

// Acyclicidade (Kahn)
const inDegree = {};
const adj = {};
discCodes.forEach(c => { inDegree[c] = 0; adj[c] = []; });
discCodes.forEach(c => {
  (discMap[c].prerequisitos || []).forEach(p => {
    if (adj[p]) adj[p].push(c);
    inDegree[c]++;
  });
});
const queue = discCodes.filter(c => inDegree[c] === 0);
let visited = 0;
while (queue.length > 0) {
  const curr = queue.shift();
  visited++;
  (adj[curr] || []).forEach(nxt => {
    inDegree[nxt]--;
    if (inDegree[nxt] === 0) queue.push(nxt);
  });
}
assert(visited === discCodes.length, `DAG estritamente acíclico (${visited}/${discCodes.length} nós ordenados)`);

// TEST 3: Isolamento de localStorage
console.log('\n--- Teste 3: Isolamento de localStorage e Prefixos de Exportação ---');
const appJsContent = fs.readFileSync(path.join(distDir, 'app.js'), 'utf-8');
assert(appJsContent.includes(`'${expectedKey}'`), `Chave correta configurada: '${expectedKey}'`);
assert(appJsContent.includes(`${exportPrefix}_`), `Prefixo de exportação configurado: '${exportPrefix}'`);
assert(!appJsContent.includes("'trajetoria_eng_producao_ufrgs_v1'"), "Sem contaminação da chave de Produção");
assert(!appJsContent.includes("'trajetoria_eng_mecanica_ufrgs_v1'"), "Sem contaminação da chave de Mecânica");

// TEST 4: Higiene da pasta de distribuição
console.log('\n--- Teste 4: Higiene de Distribuição Standalone ---');
const allowedFiles = new Set(['organograma.html', 'styles.css', 'app.js', 'curriculum_data.js', 'curriculum_data.json', 'README.md']);
const files = fs.readdirSync(distDir);
const extraneous = files.filter(f => !allowedFiles.has(f));
assert(extraneous.length === 0, `Pasta limpa sem resíduos (Extras: ${extraneous.join(', ') || 'Nenhum'})`);
assert(files.length === allowedFiles.size, `Exatamente ${allowedFiles.size}/${allowedFiles.size} arquivos de produção presentes`);

// TEST 5: Qualidade UTF-8, Grupos Alternativos e Interface HTML
console.log('\n--- Teste 5: UTF-8, Grupos de Alternativas e Interface HTML ---');
const jsonRaw = fs.readFileSync(path.join(distDir, 'curriculum_data.json'), 'utf-8');
const jsDataRaw = fs.readFileSync(path.join(distDir, 'curriculum_data.js'), 'utf-8');
const parsedData = JSON.parse(jsonRaw);
const mojibakeRe = /[\uFFFD]|ï¿½/i;
assert(!mojibakeRe.test(jsonRaw), 'curriculum_data.json sem caracteres corrompidos (mojibake)');
assert(!mojibakeRe.test(jsDataRaw), 'curriculum_data.js sem caracteres corrompidos (mojibake)');

const expectedGroups = [
  ['FIS01181', 'FIS01080'],
  ['ENG03055', 'ENG09044', 'MED05011'],
  ['ENG03010', 'BIO11010', 'ENG09028']
];
expectedGroups.forEach(grp => {
  const validGrp = grp.every(c => {
    const d = parsedData.disciplinas[c];
    return d && Array.isArray(d.alternativeGroup) && grp.every(m => d.alternativeGroup.includes(m));
  });
  assert(validGrp, `Grupo alternativo íntegro: ${grp.join(' / ')}`);
});

const orphanAlt = discCodes.filter(c => parsedData.disciplinas[c].tipo === 'Alternativa' && (!Array.isArray(parsedData.disciplinas[c].alternativeGroup) || parsedData.disciplinas[c].alternativeGroup.length < 2));
assert(orphanAlt.length === 0, `Nenhuma alternativa órfã sem grupo (encontradas: ${orphanAlt.length})`);

const htmlRaw = fs.readFileSync(path.join(distDir, 'organograma.html'), 'utf-8');
assert(htmlRaw.includes('id="btn-toggle-legend"'), 'Legenda recolhível configurada em organograma.html');
assert(!htmlRaw.includes('id="stat-planned-obrig-target">210<'), 'Meta obrigatória atualizada (246 cr, sem placeholder 210)');

// TEST 6: Conformidade com o Currículo Oficial UFRGS (curriculo=212)
console.log('\n--- Teste 6: Conformidade com Currículo Oficial UFRGS (curriculo=212) ---');
const d = parsedData.disciplinas;
assert(!d['ELE99004'], 'ELE99004 inexistente removida do catálogo');
assert(!!d['ESTAGIO-ELE'] && !!d['PD1-ELE'] && !!d['PD2-ELE'], 'Atividades obrigatórias ESTAGIO-ELE, PD1-ELE e PD2-ELE presentes');
assert(d['ELE99003'] && d['ELE99003'].creditos === 10 && d['ELE99003'].horas_extensao === 120 && d['ELE99003'].min_credits === 110, 'ELE99003 com 10 cr, 120h extensão e min_credits 110');
assert(d['ELE99001'] && d['ELE99001'].min_credits === 188 && d['ELE99001'].horas_extensao === 120, 'ELE99001 com min_credits 188 e 120h extensão');
assert(d['INF01202']?.min_credits === 12 && d['ENG04074']?.min_credits === 40 && d['ADM01135']?.min_credits === 123 && d['ECO02254']?.min_credits === 135 && d['ENG04471']?.min_credits === 200 && d['ENG04463']?.min_credits === 200, 'Barreiras oficiais de créditos mínimos (12, 40, 123, 135, 200) conferidas');
assert(d['MAT02219']?.etapa_sugerida === 6 && d['ENG04460']?.etapa_sugerida === 7 && d['ENG04444']?.etapa_sugerida === 8, 'Etapas recomendadas oficiais (MAT02219=6, ENG04460=7, ENG04444=8) conferidas');

console.log('\n========================================================================');
if (failures === 0) {
  console.log('✅ ENGENHARIA ELÉTRICA: 100% VALIDADA E PRONTA PARA PRODUÇÃO!');
  process.exit(0);
} else {
  console.error(`❌ VALIDAÇÃO FALHOU COM ${failures} ERRO(S)!`);
  process.exit(1);
}
