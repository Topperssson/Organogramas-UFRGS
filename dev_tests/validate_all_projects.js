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

console.log('========================================================================');
console.log('AUDITORIA GERAL DE TODOS OS 86 SIMULADORES STANDALONE DA UFRGS');
console.log('(62 Existentes + 24 Novos: Ciências Humanas, Educação e Comunicação)');
console.log('========================================================================\n');

// 1. Resolve base directory dynamically (CWD-independent via __dirname)
let baseDir = path.resolve(__dirname, '..');
if (!fs.existsSync(path.join(baseDir, 'dist', 'engenharia-producao'))) {
  baseDir = process.cwd();
  if (fs.existsSync(path.join(baseDir, 'trajetoria-academica', 'dist', 'engenharia-producao'))) {
    baseDir = path.join(baseDir, 'trajetoria-academica');
  }
}

const projects = [
  {
    name: 'Engenharia de Controle e Automação',
    folder: 'engenharia-controle-automacao',
    expectedKeys: ['trajetoria_eca_ufrgs'],
    exportPrefix: 'grade_eca_ufrgs',
    minCourses: 80,
    hasFdc: true
  },
  {
    name: 'Engenharia Mecânica',
    folder: 'engenharia-mecanica',
    expectedKeys: ['trajetoria_eng_mecanica_ufrgs_v1'],
    exportPrefix: 'grade_mecanica_ufrgs',
    minCourses: 60,
    hasFdc: false
  },
  {
    name: 'Engenharia de Produção',
    folder: 'engenharia-producao',
    expectedKeys: ['trajetoria_eng_producao_ufrgs_v1'],
    exportPrefix: 'grade_producao_ufrgs',
    minCourses: 60,
    hasFdc: false
  },
  {
    name: 'Ciências Econômicas',
    folder: 'ciencias-economicas',
    expectedKeys: [
      'trajetoria_economia_diurno_ufrgs_v1',
      'trajetoria_economia_noturno_ufrgs_v1',
      'trajetoria_economia_active_shift'
    ],
    exportPrefix: 'grade_economia',
    minCourses: 160,
    hasFdc: false
  },
  {
    name: 'Engenharia Elétrica',
    folder: 'engenharia-eletrica',
    expectedKeys: ['trajetoria_eng_eletrica_ufrgs_v1'],
    exportPrefix: 'grade_eletrica_ufrgs',
    minCourses: 80,
    hasFdc: false
  },
  {
    name: 'Engenharia de Computação',
    folder: 'engenharia-computacao',
    expectedKeys: ['trajetoria_eng_computacao_ufrgs_v1'],
    exportPrefix: 'grade_computacao_ufrgs',
    minCourses: 80,
    hasFdc: false
  },
  {
    name: 'Ciência da Computação',
    folder: 'ciencia-computacao',
    expectedKeys: ['trajetoria_ciencia_computacao_ufrgs_v1'],
    exportPrefix: 'grade_ciencia_computacao_ufrgs',
    minCourses: 140,
    hasFdc: false
  },
  {
    name: 'Engenharia Civil',
    folder: 'engenharia-civil',
    expectedKeys: ['trajetoria_eng_civil_ufrgs_v1'],
    exportPrefix: 'grade_civil_ufrgs',
    minCourses: 160,
    hasFdc: false
  },
  {
    name: 'Engenharia Química',
    folder: 'engenharia-quimica',
    expectedKeys: ['trajetoria_eng_quimica_ufrgs_v1'],
    exportPrefix: 'grade_quimica_ufrgs',
    minCourses: 160,
    hasFdc: false
  },
  {
    name: 'Engenharia de Materiais',
    folder: 'engenharia-materiais',
    expectedKeys: ['trajetoria_eng_materiais_ufrgs_v1'],
    exportPrefix: 'grade_materiais_ufrgs',
    minCourses: 120,
    hasFdc: false
  },
  {
    name: 'Engenharia Ambiental',
    folder: 'engenharia-ambiental',
    expectedKeys: ['trajetoria_eng_ambiental_ufrgs_v1'],
    exportPrefix: 'grade_ambiental_ufrgs',
    minCourses: 140,
    hasFdc: false
  },
  {
    name: 'Engenharia Metalúrgica',
    folder: 'engenharia-metalurgica',
    expectedKeys: ['trajetoria_eng_metalurgica_ufrgs_v1'],
    exportPrefix: 'grade_metalurgica_ufrgs',
    minCourses: 100,
    hasFdc: false
  },
  {
    name: 'Engenharia de Minas',
    folder: 'engenharia-minas',
    expectedKeys: ['trajetoria_eng_minas_ufrgs_v1'],
    exportPrefix: 'grade_minas_ufrgs',
    minCourses: 80,
    hasFdc: false
  },
  {
    name: 'Engenharia Física',
    folder: 'engenharia-fisica',
    expectedKeys: ['trajetoria_eng_fisica_ufrgs_v1'],
    exportPrefix: 'grade_fisica_ufrgs',
    minCourses: 80,
    hasFdc: false
  },
  {
    name: 'Engenharia Cartográfica e de Agrimensura',
    folder: 'engenharia-cartografica-agrimensura',
    expectedKeys: ['trajetoria_eng_cartografica_ufrgs_v1'],
    exportPrefix: 'grade_cartografica_ufrgs',
    minCourses: 100,
    hasFdc: false
  },
  {
    name: 'Matemática',
    folder: 'matematica',
    expectedKeys: [
      'trajetoria_matematica_lic_diurno_ufrgs_v1',
      'trajetoria_matematica_lic_noturno_ufrgs_v1',
      'trajetoria_matematica_bach_pura_ufrgs_v1',
      'trajetoria_matematica_bach_aplicada_ufrgs_v1',
      'trajetoria_matematica_active_shift'
    ],
    exportPrefix: 'grade_matematica',
    minCourses: 80,
    hasFdc: true
  },
  {
    name: 'Engenharia de Alimentos',
    folder: 'engenharia-alimentos',
    expectedKeys: ['trajetoria_eng_alimentos_ufrgs_v1'],
    exportPrefix: 'grade_alimentos_ufrgs',
    minCourses: 90,
    hasFdc: false
  },
  {
    name: 'Engenharia de Energia',
    folder: 'engenharia-energia',
    expectedKeys: ['trajetoria_eng_energia_ufrgs_v1'],
    exportPrefix: 'grade_energia_ufrgs',
    minCourses: 100,
    hasFdc: false
  },
  {
    name: 'Engenharia de Gestão de Energia',
    folder: 'engenharia-gestao-energia',
    expectedKeys: ['trajetoria_eng_gestao_energia_ufrgs_v1'],
    exportPrefix: 'grade_gestao_energia_ufrgs',
    minCourses: 90,
    hasFdc: false
  },
  {
    name: 'Engenharia de Serviços',
    folder: 'engenharia-servicos',
    expectedKeys: ['trajetoria_eng_servicos_ufrgs_v1'],
    exportPrefix: 'grade_servicos_ufrgs',
    minCourses: 115,
    hasFdc: false
  },
  {
    name: 'Engenharia Hídrica',
    folder: 'engenharia-hidrica',
    expectedKeys: ['trajetoria_eng_hidrica_ufrgs_v1'],
    exportPrefix: 'grade_hidrica_ufrgs',
    minCourses: 80,
    hasFdc: false
  },
  {
    name: 'Interdisciplinar em Ciência e Tecnologia (CLN)',
    folder: 'ciencia-tecnologia-litoral-norte',
    expectedKeys: ['trajetoria_bict_cln_ufrgs_v1'],
    exportPrefix: 'grade_bict_cln_ufrgs',
    minCourses: 95,
    hasFdc: false
  },
  {
    name: 'Estatística',
    folder: 'estatistica',
    expectedKeys: ['trajetoria_estatistica_ufrgs_v1'],
    exportPrefix: 'grade_estatistica_ufrgs',
    minCourses: 110,
    hasFdc: false
  },
  {
    name: 'Física — Bacharelado',
    folder: 'fisica-bacharelado',
    expectedKeys: [
      'trajetoria_fisica_bach_ufrgs_v1',
      'trajetoria_fisica_astrofisica_ufrgs_v1',
      'trajetoria_fisica_bach_active_shift'
    ],
    exportPrefix: 'grade_fisica_bach_ufrgs',
    minCourses: 130,
    hasFdc: false
  },
  {
    name: 'Física — Licenciatura',
    folder: 'fisica-licenciatura',
    expectedKeys: [
      'trajetoria_fisica_lic_diurno_ufrgs_v1',
      'trajetoria_fisica_lic_noturno_ufrgs_v1',
      'trajetoria_fisica_lic_active_shift'
    ],
    exportPrefix: 'grade_fisica_lic_ufrgs',
    minCourses: 60,
    hasFdc: false
  },
  {
    name: 'Geologia',
    folder: 'geologia',
    expectedKeys: ['trajetoria_geologia_ufrgs_v1'],
    exportPrefix: 'grade_geologia_ufrgs',
    minCourses: 150,
    hasFdc: false
  },
  {
    name: 'Química',
    folder: 'quimica',
    expectedKeys: [
      'trajetoria_quimica_bach_ufrgs_v1',
      'trajetoria_quimica_lic_noturno_ufrgs_v1',
      'trajetoria_quimica_ind_diurno_ufrgs_v1',
      'trajetoria_quimica_ind_noturno_ufrgs_v1',
      'trajetoria_quimica_active_shift'
    ],
    exportPrefix: 'grade_quimica_curso_ufrgs',
    minCourses: 80,
    hasFdc: false
  },
  {
    name: 'Computação e Robótica Educativa (EaD)',
    folder: 'computacao-robotica-educativa',
    expectedKeys: ['trajetoria_comp_robotica_ead_ufrgs_v1'],
    exportPrefix: 'grade_comp_robotica_ufrgs',
    minCourses: 50,
    hasFdc: false
  },
  {
    name: 'Arquitetura e Urbanismo',
    folder: 'arquitetura-urbanismo',
    expectedKeys: ['trajetoria_arquitetura_ufrgs_v1'],
    exportPrefix: 'grade_arquitetura_ufrgs',
    minCourses: 140,
    hasFdc: false
  },
  {
    name: 'Artes Visuais',
    folder: 'artes-visuais',
    expectedKeys: [
      'trajetoria_artes_visuais_bach_ufrgs_v1',
      'trajetoria_artes_visuais_lic_ufrgs_v1',
      'trajetoria_artes_visuais_active_shift'
    ],
    exportPrefix: 'grade_artes_visuais_ufrgs',
    minCourses: 135,
    hasFdc: false
  },
  {
    name: 'Dança',
    folder: 'danca',
    expectedKeys: ['trajetoria_danca_ufrgs_v1'],
    exportPrefix: 'grade_danca_ufrgs',
    minCourses: 160,
    hasFdc: false
  },
  {
    name: 'Design de Produto',
    folder: 'design-produto',
    expectedKeys: ['trajetoria_design_produto_ufrgs_v1'],
    exportPrefix: 'grade_design_produto_ufrgs',
    minCourses: 140,
    hasFdc: false
  },
  {
    name: 'Design Visual',
    folder: 'design-visual',
    expectedKeys: ['trajetoria_design_visual_ufrgs_v1'],
    exportPrefix: 'grade_design_visual_ufrgs',
    minCourses: 140,
    hasFdc: false
  },
  {
    name: 'Música',
    folder: 'musica',
    expectedKeys: [
      'trajetoria_musica_lic_ufrgs_v1',
      'trajetoria_musica_canto_ufrgs_v1',
      'trajetoria_musica_composicao_ufrgs_v1',
      'trajetoria_musica_cordas_sopros_ufrgs_v1',
      'trajetoria_musica_regencia_ufrgs_v1',
      'trajetoria_musica_teclado_ufrgs_v1',
      'trajetoria_musica_popular_ufrgs_v1',
      'trajetoria_musica_active_shift'
    ],
    exportPrefix: 'grade_musica_ufrgs',
    minCourses: 85,
    hasFdc: false
  },
  {
    name: 'Teatro',
    folder: 'teatro',
    expectedKeys: [
      'trajetoria_teatro_lic_ufrgs_v1',
      'trajetoria_teatro_direcao_ufrgs_v1',
      'trajetoria_teatro_interpretacao_ufrgs_v1',
      'trajetoria_teatro_escrita_ufrgs_v1',
      'trajetoria_teatro_active_shift'
    ],
    exportPrefix: 'grade_teatro_ufrgs',
    minCourses: 100,
    hasFdc: false
  },
  // --- Batch 5: Economia, Gestão e Negócios (8) ---
  {
    name: 'Administração',
    folder: 'administracao',
    expectedKeys: [
      'trajetoria_administracao_diurno_ufrgs_v1',
      'trajetoria_administracao_noturno_ufrgs_v1',
      'trajetoria_administracao_active_shift'
    ],
    exportPrefix: 'grade_administracao_ufrgs',
    minCourses: 130,
    hasFdc: false
  },
  {
    name: 'Administração Pública e Social',
    folder: 'administracao-publica-social',
    expectedKeys: ['trajetoria_adm_publica_social_ufrgs_v1'],
    exportPrefix: 'grade_adm_publica_social_ufrgs',
    minCourses: 90,
    hasFdc: false
  },
  {
    name: 'Ciências Atuariais',
    folder: 'ciencias-atuariais',
    expectedKeys: ['trajetoria_ciencias_atuariais_ufrgs_v1'],
    exportPrefix: 'grade_ciencias_atuariais_ufrgs',
    minCourses: 65,
    hasFdc: false
  },
  {
    name: 'Ciências Contábeis',
    folder: 'ciencias-contabeis',
    expectedKeys: ['trajetoria_ciencias_contabeis_ufrgs_v1'],
    exportPrefix: 'grade_ciencias_contabeis_ufrgs',
    minCourses: 90,
    hasFdc: false
  },
  {
    name: 'Cooperativismo',
    folder: 'cooperativismo',
    expectedKeys: ['trajetoria_cooperativismo_ufrgs_v1'],
    exportPrefix: 'grade_cooperativismo_ufrgs',
    minCourses: 45,
    hasFdc: false
  },
  {
    name: 'Gestão Pública e Desenvolvimento Regional',
    folder: 'gestao-publica-litoral-norte',
    expectedKeys: ['trajetoria_gestao_publica_cln_ufrgs_v1'],
    exportPrefix: 'grade_gestao_publica_cln_ufrgs',
    minCourses: 75,
    hasFdc: false
  },
  {
    name: 'Políticas Públicas',
    folder: 'politicas-publicas',
    expectedKeys: ['trajetoria_politicas_publicas_ufrgs_v1'],
    exportPrefix: 'grade_politicas_publicas_ufrgs',
    minCourses: 120,
    hasFdc: false
  },
  {
    name: 'Relações Internacionais',
    folder: 'relacoes-internacionais',
    expectedKeys: ['trajetoria_relacoes_internacionais_ufrgs_v1'],
    exportPrefix: 'grade_relacoes_internacionais_ufrgs',
    minCourses: 130,
    hasFdc: false
  },
  // --- Batch 5: Ciências da Saúde, Biológicas e Agrárias (19) ---
  {
    name: 'Agronomia',
    folder: 'agronomia',
    expectedKeys: ['trajetoria_agronomia_ufrgs_v1'],
    exportPrefix: 'grade_agronomia_ufrgs',
    minCourses: 160,
    hasFdc: false
  },
  {
    name: 'Bacharelado em Desenvolvimento Rural',
    folder: 'desenvolvimento-rural',
    expectedKeys: ['trajetoria_desenvolvimento_rural_ufrgs_v1'],
    exportPrefix: 'grade_desenvolvimento_rural_ufrgs',
    minCourses: 35,
    hasFdc: false
  },
  {
    name: 'Biomedicina',
    folder: 'biomedicina',
    expectedKeys: ['trajetoria_biomedicina_ufrgs_v1'],
    exportPrefix: 'grade_biomedicina_ufrgs',
    minCourses: 110,
    hasFdc: false
  },
  {
    name: 'Biotecnologia',
    folder: 'biotecnologia',
    expectedKeys: [
      'trajetoria_biotecnologia_molecular_ufrgs_v1',
      'trajetoria_biotecnologia_bioinformatica_ufrgs_v1',
      'trajetoria_biotecnologia_active_shift'
    ],
    exportPrefix: 'grade_biotecnologia_ufrgs',
    minCourses: 145,
    hasFdc: false
  },
  {
    name: 'Ciências Biológicas – Bacharelado',
    folder: 'ciencias-biologicas-bacharelado',
    expectedKeys: ['trajetoria_bio_bacharelado_ufrgs_v1'],
    exportPrefix: 'grade_bio_bacharelado_ufrgs',
    minCourses: 300,
    hasFdc: false
  },
  {
    name: 'Ciências Biológicas – Biologia Marinha',
    folder: 'ciencias-biologicas-marinha',
    expectedKeys: ['trajetoria_bio_marinha_ufrgs_v1'],
    exportPrefix: 'grade_bio_marinha_ufrgs',
    minCourses: 100,
    hasFdc: false
  },
  {
    name: 'Ciências Biológicas – Licenciatura',
    folder: 'ciencias-biologicas-licenciatura',
    expectedKeys: ['trajetoria_bio_licenciatura_ufrgs_v1'],
    exportPrefix: 'grade_bio_licenciatura_ufrgs',
    minCourses: 300,
    hasFdc: false
  },
  {
    name: 'Ciências Biológicas – Licenciatura EaD',
    folder: 'ciencias-biologicas-licenciatura-ead',
    expectedKeys: ['trajetoria_bio_licenciatura_ead_ufrgs_v1'],
    exportPrefix: 'grade_bio_licenciatura_ead_ufrgs',
    minCourses: 55,
    hasFdc: false
  },
  {
    name: 'Educação Física',
    folder: 'educacao-fisica',
    expectedKeys: [
      'trajetoria_ed_fisica_bach_ufrgs_v1',
      'trajetoria_ed_fisica_lic_ufrgs_v1',
      'trajetoria_ed_fisica_active_shift'
    ],
    exportPrefix: 'grade_ed_fisica_ufrgs',
    minCourses: 130,
    hasFdc: false
  },
  {
    name: 'Enfermagem',
    folder: 'enfermagem',
    expectedKeys: ['trajetoria_enfermagem_ufrgs_v1'],
    exportPrefix: 'grade_enfermagem_ufrgs',
    minCourses: 55,
    hasFdc: false
  },
  {
    name: 'Farmácia',
    folder: 'farmacia',
    expectedKeys: ['trajetoria_farmacia_ufrgs_v1'],
    exportPrefix: 'grade_farmacia_ufrgs',
    minCourses: 120,
    hasFdc: false
  },
  {
    name: 'Fisioterapia',
    folder: 'fisioterapia',
    expectedKeys: ['trajetoria_fisioterapia_ufrgs_v1'],
    exportPrefix: 'grade_fisioterapia_ufrgs',
    minCourses: 90,
    hasFdc: false
  },
  {
    name: 'Fonoaudiologia',
    folder: 'fonoaudiologia',
    expectedKeys: ['trajetoria_fonoaudiologia_ufrgs_v1'],
    exportPrefix: 'grade_fonoaudiologia_ufrgs',
    minCourses: 110,
    hasFdc: false
  },
  {
    name: 'Medicina',
    folder: 'medicina',
    expectedKeys: ['trajetoria_medicina_ufrgs_v1'],
    exportPrefix: 'grade_medicina_ufrgs',
    minCourses: 90,
    hasFdc: false
  },
  {
    name: 'Medicina Veterinária',
    folder: 'medicina-veterinaria',
    expectedKeys: ['trajetoria_med_veterinaria_ufrgs_v1'],
    exportPrefix: 'grade_med_veterinaria_ufrgs',
    minCourses: 145,
    hasFdc: false
  },
  {
    name: 'Nutrição',
    folder: 'nutricao',
    expectedKeys: ['trajetoria_nutricao_ufrgs_v1'],
    exportPrefix: 'grade_nutricao_ufrgs',
    minCourses: 90,
    hasFdc: false
  },
  {
    name: 'Odontologia',
    folder: 'odontologia',
    expectedKeys: [
      'trajetoria_odontologia_diurno_ufrgs_v1',
      'trajetoria_odontologia_noturno_ufrgs_v1',
      'trajetoria_odontologia_active_shift'
    ],
    exportPrefix: 'grade_odontologia_ufrgs',
    minCourses: 90,
    hasFdc: false
  },
  {
    name: 'Saúde Coletiva',
    folder: 'saude-coletiva',
    expectedKeys: ['trajetoria_saude_coletiva_ufrgs_v1'],
    exportPrefix: 'grade_saude_coletiva_ufrgs',
    minCourses: 55,
    hasFdc: false
  },
  {
    name: 'Zootecnia',
    folder: 'zootecnia',
    expectedKeys: ['trajetoria_zootecnia_ufrgs_v1'],
    exportPrefix: 'grade_zootecnia_ufrgs',
    minCourses: 95,
    hasFdc: false
  },
  // --- Batch 6: Ciências Humanas, Educação e Comunicação (24) ---
  {
    name: 'Arquivologia',
    folder: 'arquivologia',
    expectedKeys: ['trajetoria_arquivologia_ufrgs_v1'],
    exportPrefix: 'grade_arquivologia_ufrgs',
    minCourses: 100,
    hasFdc: false
  },
  {
    name: 'Biblioteconomia',
    folder: 'biblioteconomia',
    expectedKeys: ['trajetoria_biblioteconomia_ufrgs_v1'],
    exportPrefix: 'grade_biblioteconomia_ufrgs',
    minCourses: 95,
    hasFdc: false
  },
  {
    name: 'Direito',
    folder: 'direito',
    expectedKeys: [
      'trajetoria_direito_diurno_ufrgs_v1',
      'trajetoria_direito_noturno_ufrgs_v1',
      'trajetoria_direito_active_shift'
    ],
    exportPrefix: 'grade_direito_ufrgs',
    minCourses: 180,
    hasFdc: false
  },
  {
    name: 'Ciências Sociais',
    folder: 'ciencias-sociais',
    expectedKeys: [
      'trajetoria_csoc_bach_d_ufrgs_v1',
      'trajetoria_csoc_bach_n_ufrgs_v1',
      'trajetoria_csoc_lic_d_ufrgs_v1',
      'trajetoria_csoc_lic_n_ufrgs_v1',
      'trajetoria_csoc_active_shift'
    ],
    exportPrefix: 'grade_ciencias_sociais_ufrgs',
    minCourses: 270,
    hasFdc: false
  },
  {
    name: 'Ciências Sociais – EaD',
    folder: 'ciencias-sociais-ead',
    expectedKeys: ['trajetoria_ciencias_sociais_ead_ufrgs_v1'],
    exportPrefix: 'grade_ciencias_sociais_ead_ufrgs',
    minCourses: 45,
    hasFdc: false
  },
  {
    name: 'Jornalismo',
    folder: 'jornalismo',
    expectedKeys: ['trajetoria_jornalismo_ufrgs_v1'],
    exportPrefix: 'grade_jornalismo_ufrgs',
    minCourses: 260,
    hasFdc: false
  },
  {
    name: 'Publicidade e Propaganda',
    folder: 'publicidade-propaganda',
    expectedKeys: ['trajetoria_publicidade_ufrgs_v1'],
    exportPrefix: 'grade_publicidade_ufrgs',
    minCourses: 250,
    hasFdc: false
  },
  {
    name: 'Relações Públicas',
    folder: 'relacoes-publicas',
    expectedKeys: ['trajetoria_relacoes_publicas_ufrgs_v1'],
    exportPrefix: 'grade_relacoes_publicas_ufrgs',
    minCourses: 260,
    hasFdc: false
  },
  {
    name: 'Educação do Campo – CLN',
    folder: 'educacao-campo-litoral-norte',
    expectedKeys: ['trajetoria_ed_campo_cln_ufrgs_v1'],
    exportPrefix: 'grade_ed_campo_cln_ufrgs',
    minCourses: 60,
    hasFdc: false
  },
  {
    name: 'Educação do Campo – Porto Alegre',
    folder: 'educacao-campo-porto-alegre',
    expectedKeys: ['trajetoria_ed_campo_poa_ufrgs_v1'],
    exportPrefix: 'grade_ed_campo_poa_ufrgs',
    minCourses: 60,
    hasFdc: false
  },
  {
    name: 'Filosofia',
    folder: 'filosofia',
    expectedKeys: [
      'trajetoria_filosofia_bach_ufrgs_v1',
      'trajetoria_filosofia_lic_n_ufrgs_v1',
      'trajetoria_filosofia_active_shift'
    ],
    exportPrefix: 'grade_filosofia_ufrgs',
    minCourses: 200,
    hasFdc: false
  },
  {
    name: 'Geografia',
    folder: 'geografia',
    expectedKeys: [
      'trajetoria_geografia_bach_d_ufrgs_v1',
      'trajetoria_geografia_bach_n_ufrgs_v1',
      'trajetoria_geografia_lic_d_ufrgs_v1',
      'trajetoria_geografia_lic_n_ufrgs_v1',
      'trajetoria_geografia_active_shift'
    ],
    exportPrefix: 'grade_geografia_ufrgs',
    minCourses: 105,
    hasFdc: false
  },
  {
    name: 'Geografia – EaD',
    folder: 'geografia-ead',
    expectedKeys: ['trajetoria_geografia_ead_ufrgs_v1'],
    exportPrefix: 'grade_geografia_ead_ufrgs',
    minCourses: 40,
    hasFdc: false
  },
  {
    name: 'Geografia – Litoral Norte',
    folder: 'geografia-litoral-norte',
    expectedKeys: ['trajetoria_geografia_cln_ufrgs_v1'],
    exportPrefix: 'grade_geografia_cln_ufrgs',
    minCourses: 140,
    hasFdc: false
  },
  {
    name: 'História',
    folder: 'historia',
    expectedKeys: [
      'trajetoria_historia_bach_d_ufrgs_v1',
      'trajetoria_historia_bach_n_ufrgs_v1',
      'trajetoria_historia_lic_d_ufrgs_v1',
      'trajetoria_historia_lic_n_ufrgs_v1',
      'trajetoria_historia_active_shift'
    ],
    exportPrefix: 'grade_historia_ufrgs',
    minCourses: 260,
    hasFdc: false
  },
  {
    name: 'História da Arte',
    folder: 'historia-da-arte',
    expectedKeys: ['trajetoria_historia_arte_ufrgs_v1'],
    exportPrefix: 'grade_historia_arte_ufrgs',
    minCourses: 115,
    hasFdc: false
  },
  {
    name: 'Letras',
    folder: 'letras',
    expectedKeys: [
      'trajetoria_letras_lic_portugues_ufrgs_v1',
      'trajetoria_letras_lic_port_ingles_ufrgs_v1',
      'trajetoria_letras_lic_port_espanhol_ufrgs_v1',
      'trajetoria_letras_lic_port_frances_ufrgs_v1',
      'trajetoria_letras_lic_port_alemao_ufrgs_v1',
      'trajetoria_letras_lic_port_italiano_ufrgs_v1',
      'trajetoria_letras_lic_port_grego_ufrgs_v1',
      'trajetoria_letras_lic_port_latim_ufrgs_v1',
      'trajetoria_letras_lic_ingles_ufrgs_v1',
      'trajetoria_letras_lic_espanhol_ufrgs_v1',
      'trajetoria_letras_lic_frances_ufrgs_v1',
      'trajetoria_letras_lic_alemao_ufrgs_v1',
      'trajetoria_letras_lic_italiano_ufrgs_v1',
      'trajetoria_letras_bach_ingles_ufrgs_v1',
      'trajetoria_letras_bach_espanhol_ufrgs_v1',
      'trajetoria_letras_bach_frances_ufrgs_v1',
      'trajetoria_letras_bach_alemao_ufrgs_v1',
      'trajetoria_letras_bach_italiano_ufrgs_v1',
      'trajetoria_letras_bach_japones_ufrgs_v1',
      'trajetoria_letras_bach_libras_ufrgs_v1',
      'trajetoria_letras_active_shift'
    ],
    exportPrefix: 'grade_letras_ufrgs',
    minCourses: 165,
    hasFdc: false
  },
  {
    name: 'Letras – Língua Inglesa – EaD',
    folder: 'letras-ingles-ead',
    expectedKeys: ['trajetoria_letras_ingles_ead_ufrgs_v1'],
    exportPrefix: 'grade_letras_ingles_ead_ufrgs',
    minCourses: 40,
    hasFdc: false
  },
  {
    name: 'Museologia',
    folder: 'museologia',
    expectedKeys: ['trajetoria_museologia_ufrgs_v1'],
    exportPrefix: 'grade_museologia_ufrgs',
    minCourses: 160,
    hasFdc: false
  },
  {
    name: 'Pedagogia',
    folder: 'pedagogia',
    expectedKeys: [
      'trajetoria_pedagogia_diurno_ufrgs_v1',
      'trajetoria_pedagogia_noturno_ufrgs_v1',
      'trajetoria_pedagogia_active_shift'
    ],
    exportPrefix: 'grade_pedagogia_ufrgs',
    minCourses: 195,
    hasFdc: false
  },
  {
    name: 'Pedagogia – EaD',
    folder: 'pedagogia-ead',
    expectedKeys: ['trajetoria_pedagogia_ead_ufrgs_v1'],
    exportPrefix: 'grade_pedagogia_ead_ufrgs',
    minCourses: 45,
    hasFdc: false
  },
  {
    name: 'Pedagogia – Litoral Norte',
    folder: 'pedagogia-litoral-norte',
    expectedKeys: ['trajetoria_pedagogia_cln_ufrgs_v1'],
    exportPrefix: 'grade_pedagogia_cln_ufrgs',
    minCourses: 55,
    hasFdc: false
  },
  {
    name: 'Psicologia',
    folder: 'psicologia',
    expectedKeys: [
      'trajetoria_psicologia_diurno_ufrgs_v1',
      'trajetoria_psicologia_noturno_ufrgs_v1',
      'trajetoria_psicologia_active_shift'
    ],
    exportPrefix: 'grade_psicologia_ufrgs',
    minCourses: 200,
    hasFdc: false
  },
  {
    name: 'Serviço Social',
    folder: 'servico-social',
    expectedKeys: ['trajetoria_servico_social_ufrgs_v1'],
    exportPrefix: 'grade_servico_social_ufrgs',
    minCourses: 100,
    hasFdc: false
  }
];

const allowedFiles = new Set(['organograma.html', 'styles.css', 'app.js', 'curriculum_data.js', 'curriculum_data.json', 'README.md']);
const foundKeys = new Set();
const foundPrefixes = new Set();

function extractTracks(json) {
  if (json && json.disciplinas) {
    return [{ track: 'único', data: json }];
  }
  return Object.entries(json || {})
    .filter(([, v]) => v && typeof v === 'object' && v.disciplinas)
    .map(([track, data]) => ({ track, data }));
}

// -----------------------------------------------------------------------------
// TESTE 1: SINTAXE JS (node --check) EM TODOS OS 16 PROJETOS
// -----------------------------------------------------------------------------
console.log('--- Teste 1: Validação de Sintaxe JS (node --check) em Todos os Projetos ---');
projects.forEach(p => {
  const pDir = path.join(baseDir, 'dist', p.folder);
  ['app.js', 'curriculum_data.js'].forEach(file => {
    const fPath = path.join(pDir, file);
    assert(fs.existsSync(fPath), `[${p.name}] ${file} presente em dist/${p.folder}/`);
    try {
      execSync(`node --check "${fPath}"`, { stdio: 'pipe' });
      assert(true, `[${p.name}] ${file} - Sintaxe JS 100% válida`);
    } catch (e) {
      assert(false, `[${p.name}] ${file} - Erro de sintaxe: ${e.message}`);
    }
  });
});

// -----------------------------------------------------------------------------
// TESTE 2: INTEGRIDADE REFERENCIAL, ACYCLICIDADE DO DAG E CRÉDITOS (16 CURSOS)
// -----------------------------------------------------------------------------
console.log('\n--- Teste 2: Integridade Referencial e Acyclicidade dos DAGs (Todos os Simuladores) ---');
projects.forEach(p => {
  const jsonPath = path.join(baseDir, 'dist', p.folder, 'curriculum_data.json');
  assert(fs.existsSync(jsonPath), `[${p.name}] curriculum_data.json presente em dist/${p.folder}/`);
  const rawJson = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
  const tracks = extractTracks(rawJson);
  assert(tracks.length >= 1, `[${p.name}] Pelo menos 1 trilha curricular extraída (${tracks.length})`);

  tracks.forEach(({ track, data }) => {
    const label = tracks.length > 1 ? `${p.name} - ${track}` : p.name;
    const discMap = data.disciplinas || {};
    const codes = Object.keys(discMap);

    assert(codes.length >= p.minCourses, `[${label}] Catálogo possui ${codes.length} disciplinas (>= ${p.minCourses})`);

    // 2.1 Dependências órfãs
    const missingPrereqs = [];
    codes.forEach(code => {
      const prereqs = discMap[code].prerequisitos || [];
      prereqs.forEach(pr => {
        if (!discMap[pr]) {
          missingPrereqs.push(`${code} -> pré-requisito ausente: ${pr}`);
        }
      });
    });
    assert(missingPrereqs.length === 0, `[${label}] Nenhum pré-requisito órfão no DAG (${missingPrereqs.length} falhas)`);

    // 2.2 Ausência de ciclos (Kahn topological sort)
    const inDegree = {};
    const adj = {};
    codes.forEach(c => { inDegree[c] = 0; adj[c] = []; });
    codes.forEach(c => {
      (discMap[c].prerequisitos || []).forEach(pr => {
        if (adj[pr]) adj[pr].push(c);
        inDegree[c]++;
      });
    });

    const queue = codes.filter(c => inDegree[c] === 0);
    let visited = 0;
    while (queue.length > 0) {
      const curr = queue.shift();
      visited++;
      (adj[curr] || []).forEach(nxt => {
        inDegree[nxt]--;
        if (inDegree[nxt] === 0) queue.push(nxt);
      });
    }
    assert(visited === codes.length, `[${label}] DAG estritamente acíclico (${visited}/${codes.length} nós ordenados)`);

    const stats = data.estatisticas_nominais;
    assert(
      stats &&
        Number.isFinite(stats.creditos_obrigatorios) &&
        stats.creditos_obrigatorios >= 20 &&
        stats.creditos_totais_diplomacao >= 120 &&
        stats.creditos_totais_diplomacao >= stats.creditos_obrigatorios,
      `[${label}] Metas de créditos nominais válidas (${stats ? `${stats.creditos_obrigatorios} ob / ${stats.creditos_totais_diplomacao} tot` : 'ausente'})`
    );
  });
});

// -----------------------------------------------------------------------------
// TESTE 3: ISOLAMENTO RIGOROSO DE LOCALSTORAGE E PREFIXOS DE EXPORTAÇÃO
// -----------------------------------------------------------------------------
console.log('\n--- Teste 3: Isolamento de localStorage e Prefixos de Exportação ---');
projects.forEach(p => {
  const pApp = fs.readFileSync(path.join(baseDir, 'dist', p.folder, 'app.js'), 'utf-8');

  p.expectedKeys.forEach(key => {
    assert(pApp.includes(`'${key}'`), `[${p.name}] Chave correta configurada: '${key}'`);
    assert(!foundKeys.has(key), `[${p.name}] Chave '${key}' é única entre os cursos`);
    foundKeys.add(key);
  });

  assert(pApp.includes(`${p.exportPrefix}_`), `[${p.name}] Prefixo de exportação configurado: '${p.exportPrefix}'`);
  assert(!foundPrefixes.has(p.exportPrefix), `[${p.name}] Prefixo '${p.exportPrefix}' é único entre os cursos`);
  foundPrefixes.add(p.exportPrefix);

  // Garantir que não há contaminação cruzada
  projects.forEach(other => {
    if (other.folder !== p.folder) {
      other.expectedKeys.forEach(otherKey => {
        assert(!pApp.includes(`'${otherKey}'`), `[${p.name}] Livre de contaminação cruzada da chave '${otherKey}'`);
      });
      assert(!pApp.includes(`${other.exportPrefix}_`), `[${p.name}] Livre de contaminação cruzada do prefixo '${other.exportPrefix}'`);
    }
  });
});

// -----------------------------------------------------------------------------
// TESTE 4: INTERFACE HTML (CONTROLE DE FDCs)
// -----------------------------------------------------------------------------
console.log('\n--- Teste 4: Auditoria de Interface HTML & FDCs ---');
projects.forEach(p => {
  const pHtml = fs.readFileSync(path.join(baseDir, 'dist', p.folder, 'organograma.html'), 'utf-8');
  if (p.hasFdc) {
    assert(pHtml.includes('id="fdc-chips-group"'), `[${p.name}] Contém seletor de FDC (seletor FDC presente)`);
  } else {
    assert(!pHtml.includes('id="fdc-chips-group"'), `[${p.name}] Livre de seletor de FDC`);
    assert(!pHtml.includes('pill-fdc'), `[${p.name}] Livre de mini-card de FDC`);
  }
});

// -----------------------------------------------------------------------------
// TESTE 5: LIMPEZA DAS PASTAS DE DISTRIBUIÇÃO DIST/
// -----------------------------------------------------------------------------
console.log('\n--- Teste 5: Higiene de Distribuição Standalone ---');
projects.forEach(p => {
  const pDir = path.join(baseDir, 'dist', p.folder);
  const files = fs.readdirSync(pDir);
  const extraneous = files.filter(f => !allowedFiles.has(f));
  assert(extraneous.length === 0, `[${p.name}] Pasta limpa sem arquivos residuais de teste (Extras: ${extraneous.join(', ') || 'Nenhum'})`);
  assert(files.length === allowedFiles.size, `[${p.name}] Exatamente ${allowedFiles.size}/${allowedFiles.size} arquivos de produção presentes (incluindo README.md)`);
});

// RESUMO FINAL
console.log('\n========================================================================');
if (failures === 0) {
  console.log(`✅ AUDITORIA COMPLETA: TODOS OS ${projects.length} SIMULADORES ESTÃO 100% VALIDADOS! (${projects.length}/${projects.length} PASS)`);
  projects.forEach(p => {
    console.log(`   - ${p.name}: PRONTO`);
  });
  console.log('========================================================================');
  process.exit(0);
} else {
  console.error(`❌ AUDITORIA FALHOU COM ${failures} ERRO(S)!`);
  console.log('========================================================================');
  process.exit(1);
}
