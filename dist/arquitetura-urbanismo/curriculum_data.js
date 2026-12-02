var CURRICULUM_DATA = {
  "curso": "Arquitetura e Urbanismo",
  "codigo": 300,
  "habilitacao": 32,
  "curriculo": 75,
  "habilitacao_nome": "Arquitetura e Urbanismo",
  "instituicao": "UFRGS",
  "versao_catalogo": "2026/1",
  "estatisticas_nominais": {
    "creditos_obrigatorios": 266,
    "creditos_eletivos": 10,
    "creditos_complementares": 6,
    "creditos_convertidos": 30,
    "creditos_totais_diplomacao": 312,
    "carga_horaria_obrigatoria": 4440,
    "carga_horaria_eletiva": 150,
    "carga_horaria_total": 4793,
    "horas_extensao_diplomacao": 480
  },
  "disciplinas": {
    "MAT01339": {
      "codigo": "MAT01339",
      "nome": "Cálculo e Geometria Analítica para Arquitetos",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01046": {
      "codigo": "ARQ01046",
      "nome": "Desenho de Concepção I",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ03004": {
      "codigo": "ARQ03004",
      "nome": "Geometria Descritiva Aplicada à Arquitetura",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01001": {
      "codigo": "ARQ01001",
      "nome": "História da Arquitetura e da Arte I",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01044": {
      "codigo": "ARQ01044",
      "nome": "Introdução ao Projeto Arquitetônico I",
      "creditos": 9,
      "carga_horaria": 135,
      "horas_extensao": 84,
      "carga_horaria_extensao": 84,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01045": {
      "codigo": "ARQ01045",
      "nome": "Maquetes",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ03006": {
      "codigo": "ARQ03006",
      "nome": "Técnicas de Representação Arquitetônica",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 1,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01047": {
      "codigo": "ARQ01047",
      "nome": "Desenho de Concepção II",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01044",
        "ARQ01045",
        "ARQ01046",
        "ARQ03004",
        "ARQ03006"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01003": {
      "codigo": "ARQ01003",
      "nome": "História da Arquitetura e da Arte II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01049": {
      "codigo": "ARQ01049",
      "nome": "Introdução ao Projeto Arquitetônico II",
      "creditos": 9,
      "carga_horaria": 135,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01044",
        "ARQ01045",
        "ARQ01046",
        "ARQ03004",
        "ARQ03006"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01139": {
      "codigo": "ENG01139",
      "nome": "Mecânica para Arquitetos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01339"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02020": {
      "codigo": "ARQ02020",
      "nome": "Práticas Sociais na Arquitetura e no Urbanismo",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01075": {
      "codigo": "ARQ01075",
      "nome": "Representação Gráfica I",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01046",
        "ARQ03006"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "GEO05501": {
      "codigo": "GEO05501",
      "nome": "Topografia I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ03004"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01005": {
      "codigo": "ARQ01005",
      "nome": "Arquitetura no Brasil",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 20,
      "carga_horaria_extensao": 20,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01003",
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01085": {
      "codigo": "ARQ01085",
      "nome": "Habitabilidade das Edificações I",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01087": {
      "codigo": "ARQ01087",
      "nome": "Habitabilidade das Edificações II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01004": {
      "codigo": "ARQ01004",
      "nome": "História da Arquitetura e da Arte III",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01003"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01007": {
      "codigo": "ARQ01007",
      "nome": "Projeto Arquitetônico I",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01047",
        "ARQ01049",
        "ARQ01075",
        "GEO05501",
        "MAT01339"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01076": {
      "codigo": "ARQ01076",
      "nome": "Representação Gráfica II",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01047",
        "ARQ01075"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01169": {
      "codigo": "ENG01169",
      "nome": "Resistência dos Materiais para Arquitetos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01139"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02201": {
      "codigo": "ARQ02201",
      "nome": "Evolução Urbana",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 18,
      "carga_horaria_extensao": 18,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01007",
        "ARQ02020"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01086": {
      "codigo": "ARQ01086",
      "nome": "História da Arquitetura e da Arte IV",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01004"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "IPH02045": {
      "codigo": "IPH02045",
      "nome": "Instalações Hidráulicas Prediais A",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01007"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "IPH02046": {
      "codigo": "IPH02046",
      "nome": "Instalações Hidráulicas Prediais B",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01007"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01008": {
      "codigo": "ARQ01008",
      "nome": "Projeto Arquitetônico II",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 100,
      "carga_horaria_extensao": 100,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01004",
        "ARQ01007",
        "ARQ01076"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01053": {
      "codigo": "ARQ01053",
      "nome": "Representação Gráfica III",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01007",
        "ARQ01076"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01171": {
      "codigo": "ENG01171",
      "nome": "Técnicas de Edificação A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01007"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01129": {
      "codigo": "ENG01129",
      "nome": "Análise dos Sistemas Estruturais",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01169"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01170": {
      "codigo": "ENG01170",
      "nome": "Estabilidade das Edificações",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01169"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01094": {
      "codigo": "ARQ01094",
      "nome": "Habitabilidade das Edificações III",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 15,
      "carga_horaria_extensao": 15,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01008",
        "ARQ01085",
        "ARQ01087"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01009": {
      "codigo": "ARQ01009",
      "nome": "Projeto Arquitetônico III",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01008",
        "ARQ01053",
        "ENG01139"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01172": {
      "codigo": "ENG01172",
      "nome": "Técnicas de Edificação B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01008",
        "ENG01171"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02001": {
      "codigo": "ARQ02001",
      "nome": "Teorias Sobre o Espaço Urbano",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ02201"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01173": {
      "codigo": "ENG01173",
      "nome": "Estruturas de Aço e de Madeira A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01129",
        "ENG01170"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01011": {
      "codigo": "ARQ01011",
      "nome": "Projeto Arquitetônico IV",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01009",
        "ENG01169",
        "ENG01172"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01176": {
      "codigo": "ENG01176",
      "nome": "Técnicas de Edificação C",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01172"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01088": {
      "codigo": "ARQ01088",
      "nome": "Teoria da Arquitetura I",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01009",
        "ARQ01086"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02002": {
      "codigo": "ARQ02002",
      "nome": "Urbanismo I",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG03015": {
      "codigo": "ENG03015",
      "nome": "Acústica Aplicada",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01011",
        "ARQ01087"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01073": {
      "codigo": "ARQ01073",
      "nome": "Economia e Gestão da Edificação",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 30,
      "carga_horaria_extensao": 30,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01176"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01174": {
      "codigo": "ENG01174",
      "nome": "Estrutura de Concreto Armado A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01129",
        "ENG01170"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02213": {
      "codigo": "ARQ02213",
      "nome": "Morfologia e Infraestrutura Urbana",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01013": {
      "codigo": "ARQ01013",
      "nome": "Projeto Arquitetônico V",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01011",
        "ARQ01087",
        "ENG01170",
        "ENG01176"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02003": {
      "codigo": "ARQ02003",
      "nome": "Urbanismo II",
      "creditos": 7,
      "carga_horaria": 105,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ02002"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ99001": {
      "codigo": "ARQ99001",
      "nome": "Estágio Supervisionado em Arquitetura e Urbanismo",
      "creditos": 0,
      "carga_horaria": 180,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01011",
        "ARQ02002"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01175": {
      "codigo": "ENG01175",
      "nome": "Estrutura de Concreto Armado B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ENG01174"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01017": {
      "codigo": "ARQ01017",
      "nome": "Legislação e Exercício Profissional na Arquitetura",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01013"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02005": {
      "codigo": "ARQ02005",
      "nome": "Planejamento e Gestão Urbana",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ02003"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01090": {
      "codigo": "ARQ01090",
      "nome": "Práticas em Obras I",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01073"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01016": {
      "codigo": "ARQ01016",
      "nome": "Projeto Arquitetônico VI",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01013",
        "ARQ01088",
        "ARQ01094",
        "ENG01173"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01089": {
      "codigo": "ARQ01089",
      "nome": "Teoria da Arquitetura II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01013",
        "ARQ01088"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02004": {
      "codigo": "ARQ02004",
      "nome": "Urbanismo III",
      "creditos": 7,
      "carga_horaria": 105,
      "horas_extensao": 30,
      "carga_horaria_extensao": 30,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ02003"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01099": {
      "codigo": "ARQ01099",
      "nome": "Habitabilidade das Edificações IV",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01016"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01091": {
      "codigo": "ARQ01091",
      "nome": "Práticas em Obras II",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 15,
      "carga_horaria_extensao": 15,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01090"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01020": {
      "codigo": "ARQ01020",
      "nome": "Projeto Arquitetônico VII",
      "creditos": 10,
      "carga_horaria": 150,
      "horas_extensao": 20,
      "carga_horaria_extensao": 20,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01016",
        "ENG01175"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01018": {
      "codigo": "ARQ01018",
      "nome": "Técnicas Retrospectivas",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 30,
      "carga_horaria_extensao": 30,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ01011",
        "ARQ01086"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02006": {
      "codigo": "ARQ02006",
      "nome": "Urbanismo IV",
      "creditos": 7,
      "carga_horaria": 105,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ02004"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ99002": {
      "codigo": "ARQ99002",
      "nome": "Trabalho de Conclusão de Curso de Arquitetura e Urbanismo",
      "creditos": 0,
      "carga_horaria": 270,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ99001"
      ],
      "corequisitos": [],
      "min_credits": 254,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01098": {
      "codigo": "ARQ01098",
      "nome": "Seminário de TCC - Projeto Arquitetônico",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 10,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ARQ99001"
      ],
      "corequisitos": [],
      "min_credits": 254,
      "periodicidade": "ambos",
      "alternativeOf": "ARQ02028"
    },
    "ARQ02028": {
      "codigo": "ARQ02028",
      "nome": "Seminário de TCC - Projeto/Plano Urbanístico",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ99001"
      ],
      "corequisitos": [],
      "min_credits": 254,
      "periodicidade": "ambos",
      "alternativeOf": "ARQ01098"
    },
    "ARQ02216": {
      "codigo": "ARQ02216",
      "nome": "Análise de Dados e Modelo Urbano",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01141": {
      "codigo": "ARQ01141",
      "nome": "Arquitetura de Interiores I",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01009"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01142": {
      "codigo": "ARQ01142",
      "nome": "Arquitetura de Interiores II",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01141"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01096": {
      "codigo": "ARQ01096",
      "nome": "Arquitetura Moderna e Contemporânea no Sul Brasileiro",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01005"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01095": {
      "codigo": "ARQ01095",
      "nome": "Arquitetura Moderna na América Latina",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01005"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02217": {
      "codigo": "ARQ02217",
      "nome": "Circulação e Transportes Urbanos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01100": {
      "codigo": "ARQ01100",
      "nome": "Desafios e Possibilidades da Assistência Técnica e Extensão Universitária em Arquitetura e Urbanismo",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 20,
      "carga_horaria_extensao": 20,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "PSI01025": {
      "codigo": "PSI01025",
      "nome": "Diversidade e Desenvolvimento Humano",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01135": {
      "codigo": "ENG01135",
      "nome": "Edificação Industrializada",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG01172"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01018": {
      "codigo": "ENG01018",
      "nome": "Edificações e Comunidades Sustentáveis",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01094"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ03139": {
      "codigo": "ARQ03139",
      "nome": "Ergonomia Aplicada ao Design I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 20,
      "carga_horaria_extensao": 20,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01044"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01051": {
      "codigo": "ENG01051",
      "nome": "Especificação de Materiais e Projeto de Revestimentos Cerâmicos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG01176"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01054": {
      "codigo": "ARQ01054",
      "nome": "Estratégias Generativas de Projeto I",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01055": {
      "codigo": "ARQ01055",
      "nome": "Estratégias Generativas de Projeto II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01044"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ENG01010": {
      "codigo": "ENG01010",
      "nome": "Estruturas de Edifícios",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG01170"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "BIO02224": {
      "codigo": "BIO02224",
      "nome": "Estudo da Vegetação",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "HUM04815": {
      "codigo": "HUM04815",
      "nome": "Estudos de Sociologia Urbana",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02020"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02215": {
      "codigo": "ARQ02215",
      "nome": "Evolução Urbana no Brasil",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02201"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ03018": {
      "codigo": "ARQ03018",
      "nome": "Fotografia Aplicada à Arquitetura",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01044"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01084": {
      "codigo": "ARQ01084",
      "nome": "Fotografia de Arquitetura e Cidade",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "IPH01014": {
      "codigo": "IPH01014",
      "nome": "Gerenciamento da Drenagem Urbana",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01077": {
      "codigo": "ARQ01077",
      "nome": "Gerenciamento de Obras",
      "creditos": 1,
      "carga_horaria": 15,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ENG01176"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01139": {
      "codigo": "ARQ01139",
      "nome": "Habitabilidade B",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01087"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01092": {
      "codigo": "ARQ01092",
      "nome": "Habitação Social e Cidade",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01009"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ART02189": {
      "codigo": "ART02189",
      "nome": "História da Arte I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ART02190": {
      "codigo": "ART02190",
      "nome": "História da Arte II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ART02189"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ART02191": {
      "codigo": "ART02191",
      "nome": "História da Arte III",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ART02190"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ART02135": {
      "codigo": "ART02135",
      "nome": "História da Arte IV",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ART02191"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01210": {
      "codigo": "INF01210",
      "nome": "Introdução à Informática",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "PSI05010": {
      "codigo": "PSI05010",
      "nome": "Introdução a Questões do Envelhecimento",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01043": {
      "codigo": "ARQ01043",
      "nome": "Introdução ao Trabalho Final de Graduação",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01016"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "BIO11417": {
      "codigo": "BIO11417",
      "nome": "Introdução Ecologia",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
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
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01071": {
      "codigo": "ARQ01071",
      "nome": "Luminotécnica Aplicada à Arquitetura",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01087"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02026": {
      "codigo": "ARQ02026",
      "nome": "Mobiliário e Comunicação Visual Urbana",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "AGR06004": {
      "codigo": "AGR06004",
      "nome": "Paisagismo e Meio Ambiente",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 15,
      "carga_horaria_extensao": 15,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02201"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "AGR06014": {
      "codigo": "AGR06014",
      "nome": "Paisagismo e o Ambiente Construído",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 15,
      "carga_horaria_extensao": 15,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02201"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "AGR06027": {
      "codigo": "AGR06027",
      "nome": "Paisagismo Rural",
      "creditos": 3,
      "carga_horaria": 45,
      "horas_extensao": 15,
      "carga_horaria_extensao": 15,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02201"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02021": {
      "codigo": "ARQ02021",
      "nome": "Percepção Ambiental e Urbanismo",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02020"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02007": {
      "codigo": "ARQ02007",
      "nome": "Plano Diretor - Conteúdo e Tendências",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02020"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01097": {
      "codigo": "ARQ01097",
      "nome": "Projeto de Arquitetura de Interiores",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01011"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02027": {
      "codigo": "ARQ02027",
      "nome": "Sistemas de Informações Geográficas em Urbanismo",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02201"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01042": {
      "codigo": "ARQ01042",
      "nome": "Tópicos Esp em Legisl e Exerc Profissional na Arquitetura I - C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01017"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01038": {
      "codigo": "ARQ01038",
      "nome": "Tópicos Especiais em Arquitetura no Brasil - C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01005"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01026": {
      "codigo": "ARQ01026",
      "nome": "Tópicos Especiais em História da Arquitetura e da Arte",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01004"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01039": {
      "codigo": "ARQ01039",
      "nome": "Tópicos Especiais em História da Arquitetura e da Arte II - B1",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01003",
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01040": {
      "codigo": "ARQ01040",
      "nome": "Tópicos Especiais em História da Arquitetura e da Arte II - B2",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01003",
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01056": {
      "codigo": "ARQ01056",
      "nome": "Tópicos Especiais em Informática Aplicada à Arquitetura I - A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01076"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01057": {
      "codigo": "ARQ01057",
      "nome": "Tópicos Especiais em Informática Aplicada à Arquitetura I - B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01075"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01058": {
      "codigo": "ARQ01058",
      "nome": "Tópicos Especiais em Informática Aplicada à Arquitetura I-C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01075"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01059": {
      "codigo": "ARQ01059",
      "nome": "Tópicos Especiais em Informática Aplicada à Arquitetura II - A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01075"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01060": {
      "codigo": "ARQ01060",
      "nome": "Tópicos Especiais em Informática Aplicada à Arquitetura II - B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01076"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01061": {
      "codigo": "ARQ01061",
      "nome": "Tópicos Especiais em Informática Aplicada à Arquitetura II - C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01076"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01062": {
      "codigo": "ARQ01062",
      "nome": "Tópicos Especiais em Introdução ao Projeto Arquitetônico I - A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01044"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01063": {
      "codigo": "ARQ01063",
      "nome": "Tópicos Especiais em Introdução ao Projeto Arquitetônico I - B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01044"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01064": {
      "codigo": "ARQ01064",
      "nome": "Tópicos Especiais em Introdução ao Projeto Arquitetônico I - C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01044"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01065": {
      "codigo": "ARQ01065",
      "nome": "Tópicos Especiais em Introdução ao Projeto Arquitetônico II - A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01066": {
      "codigo": "ARQ01066",
      "nome": "Tópicos Especiais em Introdução ao Projeto Arquitetônico II - B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01067": {
      "codigo": "ARQ01067",
      "nome": "Tópicos Especiais em Introdução ao Projeto Arquitetônico II - C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01049"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01027": {
      "codigo": "ARQ01027",
      "nome": "Tópicos Especiais em Projeto Arquitetônico I-A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 50,
      "carga_horaria_extensao": 50,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01007"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01028": {
      "codigo": "ARQ01028",
      "nome": "Tópicos Especiais em Projeto Arquitetônico I-B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01009"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01029": {
      "codigo": "ARQ01029",
      "nome": "Tópicos Especiais em Projeto Arquitetônico I-C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 20,
      "carga_horaria_extensao": 20,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01009"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01030": {
      "codigo": "ARQ01030",
      "nome": "Tópicos Especiais em Projeto Arquitetônico II-A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01011"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01031": {
      "codigo": "ARQ01031",
      "nome": "Tópicos Especiais em Projeto Arquitetônico II-B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01011"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01032": {
      "codigo": "ARQ01032",
      "nome": "Tópicos Especiais em Projeto Arquitetônico II-C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01011"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01033": {
      "codigo": "ARQ01033",
      "nome": "Tópicos Especiais em Projeto Arquitetônico III-A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01013"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01034": {
      "codigo": "ARQ01034",
      "nome": "Tópicos Especiais em Projeto Arquitetônico III-B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01013"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01035": {
      "codigo": "ARQ01035",
      "nome": "Tópicos Especiais em Projeto Arquitetônico III-C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01013"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01078": {
      "codigo": "ARQ01078",
      "nome": "Tópicos Especiais em Representação Gráfica I - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01046"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01079": {
      "codigo": "ARQ01079",
      "nome": "Tópicos Especiais em Representação Gráfica I - B",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01046"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01080": {
      "codigo": "ARQ01080",
      "nome": "Tópicos Especiais em Representação Gráfica II - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01075"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01081": {
      "codigo": "ARQ01081",
      "nome": "Tópicos Especiais em Representação Gráfica II - B",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01075"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01082": {
      "codigo": "ARQ01082",
      "nome": "Tópicos Especiais em Representação Gráfica III - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01076"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01083": {
      "codigo": "ARQ01083",
      "nome": "Tópicos Especiais em Representação Gráfica III - B",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01076"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01072": {
      "codigo": "ARQ01072",
      "nome": "Tópicos Especiais em Técnicas Retrospectivas",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01018"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01022": {
      "codigo": "ARQ01022",
      "nome": "Tópicos Especiais em Teoria e Estética da Arquitetura",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01088"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ01041": {
      "codigo": "ARQ01041",
      "nome": "Tópicos Especiais em Teoria e Estética da Arquitetura I - C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ01088"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02024": {
      "codigo": "ARQ02024",
      "nome": "Tópicos Especiais em Teorias Sobre o Espaço Urbano I - B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02025": {
      "codigo": "ARQ02025",
      "nome": "Tópicos Especiais em Teorias Sobre o Espaço Urbano I - C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02011": {
      "codigo": "ARQ02011",
      "nome": "Tópicos Especiais em Urbanismo I-A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 50,
      "carga_horaria_extensao": 50,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02012": {
      "codigo": "ARQ02012",
      "nome": "Tópicos Especiais em Urbanismo I-B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02013": {
      "codigo": "ARQ02013",
      "nome": "Tópicos Especiais em Urbanismo I-C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 20,
      "carga_horaria_extensao": 20,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02014": {
      "codigo": "ARQ02014",
      "nome": "Tópicos Especiais em Urbanismo II-A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02002"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02015": {
      "codigo": "ARQ02015",
      "nome": "Tópicos Especiais em Urbanismo II-B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02002"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02016": {
      "codigo": "ARQ02016",
      "nome": "Tópicos Especiais em Urbanismo II-C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02020"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02017": {
      "codigo": "ARQ02017",
      "nome": "Tópicos Especiais em Urbanismo III-A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02003"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02018": {
      "codigo": "ARQ02018",
      "nome": "Tópicos Especiais em Urbanismo III-B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02003"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ARQ02019": {
      "codigo": "ARQ02019",
      "nome": "Tópicos Especiais em Urbanismo III-C",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ARQ02003"
      ],
      "corequisitos": [],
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
