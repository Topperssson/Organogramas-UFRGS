/**
 * Base Curricular Oficial - Engenharia Elétrica (UFRGS)
 * Catálogo 2026/1 (Currículo 212)
 */
var CURRICULUM_DATA = {
  "curso": "Engenharia Elétrica",
  "codigo": 323,
  "habilitacao": 76,
  "instituicao": "UFRGS",
  "versao_catalogo": "2026/1",
  "estatisticas_nominais": {
    "creditos_obrigatorios": 246,
    "creditos_eletivos": 20,
    "creditos_complementares": 6,
    "creditos_convertidos": 12,
    "creditos_totais_diplomacao": 284,
    "carga_horaria_obrigatoria": 3880,
    "carga_horaria_eletiva": 300,
    "carga_horaria_total": 4345,
    "horas_extensao_diplomacao": 435
  },
  "disciplinas": {
    "ENG04079": {
      "codigo": "ENG04079",
      "nome": "Aprendizagem Autônoma I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01353": {
      "codigo": "MAT01353",
      "nome": "Cálculo e Geometria Analítica I - A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ03318": {
      "codigo": "ARQ03318",
      "nome": "Desenho Técnico I-A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ03317": {
      "codigo": "ARQ03317",
      "nome": "Geometria Descritiva II-A",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04080": {
      "codigo": "ENG04080",
      "nome": "Introdução à Engenharia Elétrica - B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "FIS01080": {
      "codigo": "FIS01080",
      "nome": "Física I - E",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "Alternativa",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "FIS01181",
      "alternativeGroup": [
        "FIS01181",
        "FIS01080"
      ]
    },
    "FIS01181": {
      "codigo": "FIS01181",
      "nome": "Física I-C",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "FIS01080",
      "alternativeGroup": [
        "FIS01181",
        "FIS01080"
      ]
    },
    "MAT01355": {
      "codigo": "MAT01355",
      "nome": "Álgebra Linear I - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04079",
        "MAT01353"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01202": {
      "codigo": "INF01202",
      "nome": "Algorítmos E Programação - CIC",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 12,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01354": {
      "codigo": "MAT01354",
      "nome": "Cálculo e Geometria Analítica II - A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04079",
        "MAT01353"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ03319": {
      "codigo": "ARQ03319",
      "nome": "Desenho Técnico II-A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ03317",
        "ARQ03318"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "FIS01183": {
      "codigo": "FIS01183",
      "nome": "Física III-C",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04079",
        "FIS01181",
        "MAT01353",
        "FIS01080"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "QUI01121": {
      "codigo": "QUI01121",
      "nome": "Química Fundamental",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04075": {
      "codigo": "ENG04075",
      "nome": "Eletrônica Digital I",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04079",
        "ENG04080",
        "INF01202"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01167": {
      "codigo": "MAT01167",
      "nome": "Equações Diferenciais II",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01354",
        "MAT01355"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "FIS01184": {
      "codigo": "FIS01184",
      "nome": "Física IV-C",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "FIS01183"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01156": {
      "codigo": "ENG01156",
      "nome": "Mecânica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "FIS01181",
        "MAT01354",
        "FIS01080"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04074": {
      "codigo": "ENG04074",
      "nome": "Teoria de Circuitos I",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04080",
        "MAT01355"
      ],
      "min_credits": 40,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01169": {
      "codigo": "MAT01169",
      "nome": "Cálculo Numérico",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "INF01202",
        "MAT01167"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04077": {
      "codigo": "ENG04077",
      "nome": "Circuitos Eletrônicos I",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04074"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "FIS01182": {
      "codigo": "FIS01182",
      "nome": "Física Geral - Eletromagnetismo",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04074",
        "FIS01184",
        "MAT01167"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01168": {
      "codigo": "MAT01168",
      "nome": "Matemática Aplicada II",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01167"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01212": {
      "codigo": "INF01212",
      "nome": "Metodologia de Programação",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "eletiva",
      "prerequisitos": [
        "INF01202"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04076": {
      "codigo": "ENG04076",
      "nome": "Teoria de Circuitos II",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04074",
        "MAT01167"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04032": {
      "codigo": "ENG04032",
      "nome": "Análise de Circuitos III",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04076",
        "MAT01168"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04078": {
      "codigo": "ENG04078",
      "nome": "Circuitos Eletrônicos II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04076",
        "ENG04077"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "IPH01111": {
      "codigo": "IPH01111",
      "nome": "Hidráulica e Hidrologia Aplicada II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01156"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG02213": {
      "codigo": "ENG02213",
      "nome": "Materiais Elétricos e Magnéticos",
      "creditos": 5,
      "carga_horaria": 75,
      "horas_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "FIS01184"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10017": {
      "codigo": "ENG10017",
      "nome": "Sistemas E Sinais",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01168"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04454": {
      "codigo": "ENG04454",
      "nome": "Teoria Eletromagnética Aplicada A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04076",
        "FIS01182",
        "MAT01168"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "IPH02009": {
      "codigo": "IPH02009",
      "nome": "Aproveitamentos Hidroelétricos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "eletiva",
      "prerequisitos": [
        "IPH01111"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04061": {
      "codigo": "ENG04061",
      "nome": "Circuitos Eletrônicos Integrados",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04078",
        "ENG04454"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01185": {
      "codigo": "INF01185",
      "nome": "Concepção de Circuitos Integrados I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04075"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04407": {
      "codigo": "ENG04407",
      "nome": "Conversão Eletromecânica de Energia I",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04032"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04038": {
      "codigo": "ENG04038",
      "nome": "Eletrônica III",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04078",
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04475": {
      "codigo": "ENG04475",
      "nome": "Microprocessadores I",
      "creditos": 5,
      "carga_horaria": 75,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04075",
        "ENG04078"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04404": {
      "codigo": "ENG04404",
      "nome": "Ondas Eletromagnéticas",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04454"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT02219": {
      "codigo": "MAT02219",
      "nome": "Probabilidade e Estatística",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01353"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04073": {
      "codigo": "ENG04073",
      "nome": "Sistemas de Controle Eletroeletrônicos",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04461": {
      "codigo": "ENG04461",
      "nome": "Sistemas Digitais",
      "creditos": 5,
      "carga_horaria": 75,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04075"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03055": {
      "codigo": "ENG03055",
      "nome": "Fundamentos de Engenharia de Segurança do Trabalho - ELE",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 120,
      "periodicidade": "ambos",
      "alternativeOf": "ENG09044",
      "alternativeGroup": [
        "ENG03055",
        "ENG09044",
        "MED05011"
      ]
    },
    "ENG09044": {
      "codigo": "ENG09044",
      "nome": "Gestão da Segurança e Saúde no Trabalho",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "Alternativa",
      "prerequisitos": [],
      "min_credits": 120,
      "periodicidade": "ambos",
      "alternativeOf": "MED05011",
      "alternativeGroup": [
        "ENG03055",
        "ENG09044",
        "MED05011"
      ]
    },
    "MED05011": {
      "codigo": "MED05011",
      "nome": "Higiene e Segurança do Trabalho - A",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "Alternativa",
      "prerequisitos": [],
      "min_credits": 120,
      "periodicidade": "ambos",
      "alternativeOf": "ENG03055",
      "alternativeGroup": [
        "ENG03055",
        "ENG09044",
        "MED05011"
      ]
    },
    "ENG04436": {
      "codigo": "ENG04436",
      "nome": "Antenas e Propagação",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04404"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04460": {
      "codigo": "ENG04460",
      "nome": "Aplicações Industriais da Eletrônica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04077",
        "ENG04407"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04053": {
      "codigo": "ENG04053",
      "nome": "Automação e Controle",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04073"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01194": {
      "codigo": "INF01194",
      "nome": "Concepção de Circuitos Integrados II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04461",
        "INF01185"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04408": {
      "codigo": "ENG04408",
      "nome": "Conversão Eletromecânica de Energia II",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04407"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04063": {
      "codigo": "ENG04063",
      "nome": "Dispositivos Semicondutores",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04078",
        "ENG04454"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ADM01135": {
      "codigo": "ADM01135",
      "nome": "Engenharia Econômica e Avaliações",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 123,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04457": {
      "codigo": "ENG04457",
      "nome": "Instrumentação A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04078",
        "MAT02219"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10023": {
      "codigo": "ENG10023",
      "nome": "Sistemas de Automação",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04073"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10018": {
      "codigo": "ENG10018",
      "nome": "Sistemas de Controle II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04073"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04081": {
      "codigo": "ENG04081",
      "nome": "Tópicos Especiais em Eletromagnetismo Aplicado",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04404"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03010": {
      "codigo": "ENG03010",
      "nome": "Ciência, Tecnologia E Ambiente",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 70,
      "periodicidade": "ambos",
      "alternativeOf": "BIO11010",
      "alternativeGroup": [
        "ENG03010",
        "BIO11010",
        "ENG09028"
      ]
    },
    "BIO11010": {
      "codigo": "BIO11010",
      "nome": "Fundamento de Ecologia Aplicada - A",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "Alternativa",
      "prerequisitos": [],
      "min_credits": 70,
      "periodicidade": "ambos",
      "alternativeOf": "ENG09028",
      "alternativeGroup": [
        "ENG03010",
        "BIO11010",
        "ENG09028"
      ]
    },
    "ENG09028": {
      "codigo": "ENG09028",
      "nome": "Gestão Ambiental",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "Alternativa",
      "prerequisitos": [],
      "min_credits": 70,
      "periodicidade": "ambos",
      "alternativeOf": "ENG03010",
      "alternativeGroup": [
        "ENG03010",
        "BIO11010",
        "ENG09028"
      ]
    },
    "ENG04444": {
      "codigo": "ENG04444",
      "nome": "Análise de Sistemas de Potência",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04408",
        "MAT01169"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01205": {
      "codigo": "INF01205",
      "nome": "Cad para Sistemas Digitais",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04461"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04422": {
      "codigo": "ENG04422",
      "nome": "Centrais Termoelétricas",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04408"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04055": {
      "codigo": "ENG04055",
      "nome": "Circuitos Integrados Analógicos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04078",
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04040": {
      "codigo": "ENG04040",
      "nome": "Dinâmica de Dispositivos Eletromagnéticos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04408"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02254": {
      "codigo": "ECO02254",
      "nome": "Economia A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 135,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04003": {
      "codigo": "ENG04003",
      "nome": "Eletrônica das Comunicações - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04078",
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04466": {
      "codigo": "ENG04466",
      "nome": "Instalações Elétricas",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04408"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04476": {
      "codigo": "ENG04476",
      "nome": "Microprocessadores II",
      "creditos": 5,
      "carga_horaria": 75,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04475"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04434": {
      "codigo": "ENG04434",
      "nome": "Princípios de Comunicação",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG04077",
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04477": {
      "codigo": "ENG04477",
      "nome": "Processamento Digital de Sinais",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04475",
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01140": {
      "codigo": "ENG01140",
      "nome": "Resistência dos Materiais A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01156"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10019": {
      "codigo": "ENG10019",
      "nome": "Sistemas de Controle Digitais",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04073"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04458": {
      "codigo": "ENG04458",
      "nome": "Telefonia A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04032",
        "MAT02219"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04014": {
      "codigo": "ENG04014",
      "nome": "Teoria da Informação - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "eletiva",
      "prerequisitos": [
        "MAT02219"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "DIR04423": {
      "codigo": "DIR04423",
      "nome": "Tópicos Jurídicos e Sociais",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 120,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ADM01134": {
      "codigo": "ADM01134",
      "nome": "Administração e Finanças",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT02219"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04421": {
      "codigo": "ENG04421",
      "nome": "Centrais Hidroelétricas",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04408"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04001": {
      "codigo": "ENG04001",
      "nome": "Comunicações Óticas",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04404",
        "ENG04434"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ESTAGIO-ELE": {
      "codigo": "ESTAGIO-ELE",
      "nome": "Estágio Supervisionado - ELE",
      "creditos": 0,
      "carga_horaria": 160,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 110,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04438": {
      "codigo": "ENG04438",
      "nome": "Microondas I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04404"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "PD1-ELE": {
      "codigo": "PD1-ELE",
      "nome": "Projeto de Diplomação I - ELE (PD1)",
      "creditos": 0,
      "carga_horaria": 15,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 188,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04039": {
      "codigo": "ENG04039",
      "nome": "Projeto de Dispositivos Eletromagnéticos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04408"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10026": {
      "codigo": "ENG10026",
      "nome": "Robótica A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04475",
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ELE99003": {
      "codigo": "ELE99003",
      "nome": "Seminário de Acompanhamento e Prática Extensionista de Estágio Supervisionado",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 120,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 110,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ELE99001": {
      "codigo": "ELE99001",
      "nome": "Seminário de Acompanhamento e Prática Extensionista de Projeto de Diplomação I",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 120,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "min_credits": 188,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10039": {
      "codigo": "ENG10039",
      "nome": "Sistemas de Distribuição de Energia Elétrica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG01140",
        "ENG04407"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04478": {
      "codigo": "ENG04478",
      "nome": "Sistemas de Televisão",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10040": {
      "codigo": "ENG10040",
      "nome": "Sistemas de Transmissão de Energia Elétrica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG01140",
        "ENG04454"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04070": {
      "codigo": "ENG04070",
      "nome": "Subestações de Alta Tensão",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04408"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04057": {
      "codigo": "ENG04057",
      "nome": "Teste de Sistemas Eletrônicos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04078",
        "ENG04461"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04471": {
      "codigo": "ENG04471",
      "nome": "Tópicos Especiais de Engenharia Elétrica I",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [],
      "min_credits": 200,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10016": {
      "codigo": "ENG10016",
      "nome": "Transitórios em Sistemas de Potência",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04444"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04462": {
      "codigo": "ENG04462",
      "nome": "Acionamento de Máquinas Elétricas",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04408",
        "ENG04460"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04439": {
      "codigo": "ENG04439",
      "nome": "Microondas II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04438"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "PD2-ELE": {
      "codigo": "PD2-ELE",
      "nome": "Projeto de Diplomação II - ELE (PD2)",
      "creditos": 0,
      "carga_horaria": 15,
      "horas_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "PD1-ELE"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04065": {
      "codigo": "ENG04065",
      "nome": "Projeto de Sistemas Analógicos e Mistos Integrados",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04055"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04064": {
      "codigo": "ENG04064",
      "nome": "Projeto de Sistemas de RF Integrados",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04078",
        "ENG04454",
        "ENG10017"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10041": {
      "codigo": "ENG10041",
      "nome": "Proteção e Estabilidade dos Sistemas Elétricos de Potência",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04444"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG10014": {
      "codigo": "ENG10014",
      "nome": "Qualidade de Energia Elétrica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04444"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ELE99002": {
      "codigo": "ELE99002",
      "nome": "Seminário de Acompanhamento e Prática Extensionista de Projeto de Diplomação II",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 120,
      "etapa_sugerida": 10,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ELE99001",
        "PD1-ELE"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04463": {
      "codigo": "ENG04463",
      "nome": "Tópicos Especiais em Engenharia Elétrica",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "eletiva",
      "prerequisitos": [],
      "min_credits": 200,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03052": {
      "codigo": "ENG03052",
      "nome": "Análise de Riscos Industriais",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "FIS01182",
        "MAT01354"
      ],
      "min_credits": 135,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04067": {
      "codigo": "ENG04067",
      "nome": "Comunicação Digital",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04434"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04068": {
      "codigo": "ENG04068",
      "nome": "Comunicação Sem Fio",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04434"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03065": {
      "codigo": "ENG03065",
      "nome": "Engenharia de Reatores Nucleares",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG03062"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01126": {
      "codigo": "INF01126",
      "nome": "Estruturas de Dados I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "INF01202"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "FIS02009": {
      "codigo": "FIS02009",
      "nome": "Explorando o Universo: dos Quarks aos Quasares",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03062": {
      "codigo": "ENG03062",
      "nome": "Fundamentos de Engenharia Nuclear",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "FIS01182",
        "MAT01354"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03050": {
      "codigo": "ENG03050",
      "nome": "Fundamentos de Proteção Radiológica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "min_credits": 60,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03063": {
      "codigo": "ENG03063",
      "nome": "Introdução à Engenharia Nuclear II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG03062"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "EDU03071": {
      "codigo": "EDU03071",
      "nome": "Língua Brasileira de Sinais (Libras)",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "min_credits": 120,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03049": {
      "codigo": "ENG03049",
      "nome": "Linguagem C para Engenharia",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "INF01202"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04071": {
      "codigo": "ENG04071",
      "nome": "Planejamento de Sistemas de Energia Elétrica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04444"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01057": {
      "codigo": "INF01057",
      "nome": "Programação Orientada A Objeto",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "INF01202"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03066": {
      "codigo": "ENG03066",
      "nome": "Técnicas e Medidas Nucleares",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG03062"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03064": {
      "codigo": "ENG03064",
      "nome": "Teoria dos Reatores Nucleares",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG03062"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04020": {
      "codigo": "ENG04020",
      "nome": "Tópicos Especiais em Automação e Controle I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04073"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04027": {
      "codigo": "ENG04027",
      "nome": "Tópicos Especiais em Automação e Controle II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04073"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04021": {
      "codigo": "ENG04021",
      "nome": "Tópicos Especiais em Eletrônica de Potência I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04460"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04028": {
      "codigo": "ENG04028",
      "nome": "Tópicos Especiais em Eletrônica de Potência II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04460"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04062": {
      "codigo": "ENG04062",
      "nome": "Tópicos Especiais em Eletrônica I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04077"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04066": {
      "codigo": "ENG04066",
      "nome": "Tópicos Especiais em Eletrônica II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04078"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04019": {
      "codigo": "ENG04019",
      "nome": "Tópicos Especiais em Instrumentação I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04457"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04026": {
      "codigo": "ENG04026",
      "nome": "Tópicos Especiais em Instrumentação II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04457"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04016": {
      "codigo": "ENG04016",
      "nome": "Tópicos Especiais em Máquinas Elétricas I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04408"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04023": {
      "codigo": "ENG04023",
      "nome": "Tópicos Especiais em Máquinas Elétricas II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04408"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04015": {
      "codigo": "ENG04015",
      "nome": "Tópicos Especiais em Sistemas de Potência I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04444"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04022": {
      "codigo": "ENG04022",
      "nome": "Tópicos Especiais em Sistemas de Potência II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04444"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04025": {
      "codigo": "ENG04025",
      "nome": "Tópicos Especiais em Sistemas Digitais",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04461",
        "ENG04476"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04018": {
      "codigo": "ENG04018",
      "nome": "Tópicos Especiais em Sistemas Digitais I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04461",
        "ENG04476"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04017": {
      "codigo": "ENG04017",
      "nome": "Tópicos Especiais em Telecomunicações I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04434"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG04024": {
      "codigo": "ENG04024",
      "nome": "Tópicos Especiais em Telecomunicações II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG04434"
      ],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    }
  }
};
if (typeof globalThis !== 'undefined') {
  globalThis.CURRICULUM_DATA = CURRICULUM_DATA;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { CURRICULUM_DATA };
}
