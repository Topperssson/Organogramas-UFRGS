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

console.log('=== VALIDAÇÃO HEADLESS (createEngine) DOS 27 NOVOS SIMULADORES (31 TRILHAS) ===\n');

const baseDir = path.resolve(__dirname, '..');
const batch5Folders = [
  'administracao',
  'administracao-publica-social',
  'ciencias-atuariais',
  'ciencias-contabeis',
  'cooperativismo',
  'gestao-publica-litoral-norte',
  'politicas-publicas',
  'relacoes-internacionais',
  'agronomia',
  'desenvolvimento-rural',
  'biomedicina',
  'biotecnologia',
  'ciencias-biologicas-bacharelado',
  'ciencias-biologicas-marinha',
  'ciencias-biologicas-licenciatura',
  'ciencias-biologicas-licenciatura-ead',
  'educacao-fisica',
  'enfermagem',
  'farmacia',
  'fisioterapia',
  'fonoaudiologia',
  'medicina',
  'medicina-veterinaria',
  'nutricao',
  'odontologia',
  'saude-coletiva',
  'zootecnia'
];

const allowedFiles = new Set(['organograma.html', 'styles.css', 'app.js', 'curriculum_data.js', 'curriculum_data.json', 'README.md']);

batch5Folders.forEach(folder => {
  const distDir = path.join(baseDir, 'dist', folder);
  const files = fs.readdirSync(distDir);
  assert(files.length === 6 && files.every(f => allowedFiles.has(f)), `[${folder}] Estritamente 6/6 arquivos de produção`);

  ['app.js', 'curriculum_data.js'].forEach(f => {
    execSync(`node --check "${path.join(distDir, f)}"`, { stdio: 'pipe' });
  });
  assert(true, `[${folder}] Sintaxe JS válida`);

  const json = JSON.parse(fs.readFileSync(path.join(distDir, 'curriculum_data.json'), 'utf-8'));
  const appMod = require(path.join(distDir, 'app.js'));
  assert(typeof appMod.createEngine === 'function', `[${folder}] app.js exporta createEngine`);

  const tracks = json.disciplinas ? [['único', json]] : Object.entries(json);
  tracks.forEach(([trName, trData]) => {
    const discMap = trData.disciplinas || {};
    const codes = Object.keys(discMap);
    const eng = appMod.createEngine(trData);
    const allocKeys = Object.keys(eng.state.allocations);
    assert(allocKeys.length === codes.length, `[${folder}:${trName}] createEngine inicializou ${allocKeys.length}/${codes.length} alocações`);

    const overflow = codes.filter(c => {
      const a = eng.state.allocations[c];
      return a && typeof a.semester === 'number' && a.semester >= 20;
    });
    assert(overflow.length === 0, `[${folder}:${trName}] Sem overflow falso >= Semestre 20 (${overflow.join(', ') || '0'})`);
  });
});

console.log('\n========================================================================');
if (failures === 0) {
  console.log('✅ BATCH 5 (27 CURSOS / 31 TRILHAS): 100% VALIDADO!');
  process.exit(0);
} else {
  console.error(`❌ BATCH 5 FALHOU COM ${failures} ERRO(S)!`);
  process.exit(1);
}
