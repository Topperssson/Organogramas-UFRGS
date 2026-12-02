var CURRICULUM_DATA = {
  "curso": "Ciências Atuariais",
  "codigo": 306,
  "habilitacao": 53,
  "curriculo": 169,
  "habilitacao_nome": "Ciências Atuariais - Noturna",
  "instituicao": "UFRGS",
  "versao_catalogo": "2026/1",
  "estatisticas_nominais": {
    "creditos_obrigatorios": 156,
    "creditos_eletivos": 12,
    "creditos_complementares": 12,
    "creditos_convertidos": 10,
    "creditos_totais_diplomacao": 190,
    "carga_horaria_obrigatoria": 2490,
    "carga_horaria_eletiva": 180,
    "carga_horaria_total": 2850,
    "horas_extensao_diplomacao": 285
  },
  "disciplinas": {
    "MAT01353": {
      "codigo": "MAT01353",
      "nome": "Cálculo e Geometria Analítica I - A",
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
    "ECO03062": {
      "codigo": "ECO03062",
      "nome": "Contabilidade e Análise das Demonstrações Contábeis - EAD",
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
    "DIR02204": {
      "codigo": "DIR02204",
      "nome": "Instituições de Direito",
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
    "MAT01031": {
      "codigo": "MAT01031",
      "nome": "Matemática Financeira - EAD",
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
    "MAT01355": {
      "codigo": "MAT01355",
      "nome": "Álgebra Linear I - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01353"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01354": {
      "codigo": "MAT01354",
      "nome": "Cálculo e Geometria Analítica II - A",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01353"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT02214": {
      "codigo": "MAT02214",
      "nome": "Estatística Geral I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01353"
      ],
      "corequisitos": [],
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
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 2,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01353"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "ECO02120"
    },
    "ECO02120": {
      "codigo": "ECO02120",
      "nome": "Economia a - EAD",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "MAT01353"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "ECO02254"
    },
    "ECO03010": {
      "codigo": "ECO03010",
      "nome": "Análise de Demonstrações Contábeis - EAD",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 30,
      "carga_horaria_extensao": 30,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO03062"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02207": {
      "codigo": "ECO02207",
      "nome": "Análise Microeconômica I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO02254",
        "MAT01354"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03020": {
      "codigo": "ECO03020",
      "nome": "Introdução à Atuária",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 45,
      "carga_horaria_extensao": 45,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01031"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "INF01040": {
      "codigo": "INF01040",
      "nome": "Introdução à Programação",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 3,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01353"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "INF01073"
    },
    "INF01073": {
      "codigo": "INF01073",
      "nome": "Introdução à Programação - EAD",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "MAT01353"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "INF01040"
    },
    "ECO02208": {
      "codigo": "ECO02208",
      "nome": "Análise Microeconômica II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO02207"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "DIR02260": {
      "codigo": "DIR02260",
      "nome": "Direito Comercial",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "DIR02204"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT02215": {
      "codigo": "MAT02215",
      "nome": "Estatística Geral II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT02214"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03022": {
      "codigo": "ECO03022",
      "nome": "Teoria Atuarial - Riscos Pessoais",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 45,
      "carga_horaria_extensao": 45,
      "etapa_sugerida": 4,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO03010",
        "ECO03020",
        "MAT02214"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02273": {
      "codigo": "ECO02273",
      "nome": "Análise Macroeconômica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO02207"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03001": {
      "codigo": "ECO03001",
      "nome": "Contabilidade de Seguro Privado",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "DIR02260",
        "ECO03010"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT02207": {
      "codigo": "MAT02207",
      "nome": "Estatística Econômica",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01355",
        "MAT02215"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ADM01101": {
      "codigo": "ADM01101",
      "nome": "Introdução à Administração",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03059": {
      "codigo": "ECO03059",
      "nome": "Métodos Quantitativos Aplicados à Contabilidade",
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
    "ECO03057": {
      "codigo": "ECO03057",
      "nome": "Modelagem e Análise de Decisão - EAD",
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
    "ECO03019": {
      "codigo": "ECO03019",
      "nome": "Teoria Atuarial - Riscos Patrimoniais e Ambientais",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 30,
      "carga_horaria_extensao": 30,
      "etapa_sugerida": 5,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO03010",
        "ECO03020",
        "MAT02215"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT02208": {
      "codigo": "MAT02208",
      "nome": "Econometria",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT02207"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01356": {
      "codigo": "MAT01356",
      "nome": "Equações Diferenciais e Diferenças Finitas",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01354",
        "MAT01355"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "DIR02261": {
      "codigo": "DIR02261",
      "nome": "Legislação de Seguros",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "DIR02260"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03023": {
      "codigo": "ECO03023",
      "nome": "Teoria Atuarial - Riscos Previdenciários",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 45,
      "carga_horaria_extensao": 45,
      "etapa_sugerida": 6,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO02273",
        "ECO03001",
        "ECO03022"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ADM01139": {
      "codigo": "ADM01139",
      "nome": "Administração Financeira I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 15,
      "carga_horaria_extensao": 15,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ADM01101",
        "ECO03010",
        "MAT01031",
        "MAT02207"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03038": {
      "codigo": "ECO03038",
      "nome": "Metodologia de Pesquisa em Contabilidade e Atuária",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO03019",
        "ECO03023"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03021": {
      "codigo": "ECO03021",
      "nome": "Teoria do Risco e Credibilidade",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 45,
      "carga_horaria_extensao": 45,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO02273",
        "ECO03019",
        "MAT01356",
        "MAT02208"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01032": {
      "codigo": "MAT01032",
      "nome": "Cálculo Numérico A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 7,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01355",
        "MAT01356"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "MAT01217"
    },
    "MAT01217": {
      "codigo": "MAT01217",
      "nome": "Cálculo Numérico a - EAD",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "MAT01355",
        "MAT01356"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "MAT01032"
    },
    "ADM01140": {
      "codigo": "ADM01140",
      "nome": "Administração Financeira II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ADM01139",
        "MAT02208"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "DIR04418": {
      "codigo": "DIR04418",
      "nome": "Direito Tributário I - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "DIR02204"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03024": {
      "codigo": "ECO03024",
      "nome": "Práticas Atuariais",
      "creditos": 6,
      "carga_horaria": 90,
      "horas_extensao": 60,
      "carga_horaria_extensao": 60,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "DIR02261",
        "ECO03001",
        "ECO03021",
        "ECO03023"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03320": {
      "codigo": "ECO03320",
      "nome": "Metodologia Básica de Custos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 10,
      "carga_horaria_extensao": 10,
      "etapa_sugerida": 8,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO03001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "ECO03061"
    },
    "ECO03061": {
      "codigo": "ECO03061",
      "nome": "Metodologia Básica de Custos - EAD",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 10,
      "carga_horaria_extensao": 10,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO03001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": "ECO03320"
    },
    "ADM01131": {
      "codigo": "ADM01131",
      "nome": "Administração de Carteira de Investimentos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ADM01140",
        "ECO03320"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT02262": {
      "codigo": "MAT02262",
      "nome": "Estatística Demográfica I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "MAT01032",
        "MAT02215"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ATU99001": {
      "codigo": "ATU99001",
      "nome": "Trabalho de Diplomação em Atuária",
      "creditos": 0,
      "carga_horaria": 150,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": 9,
      "tipo": "obrigatoria",
      "prerequisitos": [
        "ECO03038"
      ],
      "corequisitos": [],
      "min_credits": 140,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01057": {
      "codigo": "MAT01057",
      "nome": "Análise Matemática A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "MAT01058": {
      "codigo": "MAT01058",
      "nome": "Análise Matemática B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "MAT01057"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02093": {
      "codigo": "ECO02093",
      "nome": "Crises Financeiras",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02002"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "DIR04415": {
      "codigo": "DIR04415",
      "nome": "Direito Previdenciário",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "DIR02261",
        "DIR04418"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "DIR04419": {
      "codigo": "DIR04419",
      "nome": "Direito Tributário II - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "DIR04418"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02209": {
      "codigo": "ECO02209",
      "nome": "Economia Brasileira",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 100,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02117": {
      "codigo": "ECO02117",
      "nome": "Economia Computacional I",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "MAT01353"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02118": {
      "codigo": "ECO02118",
      "nome": "Economia Computacional II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02117"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02033": {
      "codigo": "ECO02033",
      "nome": "Economia da Pobreza",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02273"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02012": {
      "codigo": "ECO02012",
      "nome": "Economia do Setor Público",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 10,
      "carga_horaria_extensao": 10,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02208",
        "ECO02273"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02289": {
      "codigo": "ECO02289",
      "nome": "Economia e Meio Ambiente",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 100,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02001": {
      "codigo": "ECO02001",
      "nome": "Economia Matemática A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "MAT01354",
        "MAT01355"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02111": {
      "codigo": "ECO02111",
      "nome": "Economia Matemática B",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02001"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02002": {
      "codigo": "ECO02002",
      "nome": "Economia Monetária I - A",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02273"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "EDU03107": {
      "codigo": "EDU03107",
      "nome": "Educação e Relações Étnico-Raciais",
      "creditos": 2,
      "carga_horaria": 30,
      "horas_extensao": 4,
      "carga_horaria_extensao": 4,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02011": {
      "codigo": "ECO02011",
      "nome": "Elaboração e Análise de Projetos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 45,
      "carga_horaria_extensao": 45,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02208",
        "ECO03010",
        "MAT01031"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "LET02228": {
      "codigo": "LET02228",
      "nome": "Espanhol Instrumental I",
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
    "LET02229": {
      "codigo": "LET02229",
      "nome": "Espanhol Instrumental II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "LET02228"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "LET02268": {
      "codigo": "LET02268",
      "nome": "Inglês Instrumental I",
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
    "LET02269": {
      "codigo": "LET02269",
      "nome": "Inglês Instrumental II",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "LET02268"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "DIR04401": {
      "codigo": "DIR04401",
      "nome": "Introdução ao Direito do Trabalho",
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
    "INT00003": {
      "codigo": "INT00003",
      "nome": "Introdução ao Empreendedorismo e Inovação",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 30,
      "carga_horaria_extensao": 30,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ADM01141": {
      "codigo": "ADM01141",
      "nome": "Introdução ao Marketing",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 30,
      "carga_horaria_extensao": 30,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ADM01110",
        "ECO02208",
        "MAT02214"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO03039": {
      "codigo": "ECO03039",
      "nome": "Laboratório de Práticas Inovadoras e Tópicos Avançados em Ciências Atuariais",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO03021",
        "ECO03023"
      ],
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
      "min_credits": 24,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02284": {
      "codigo": "ECO02284",
      "nome": "Mercado de Capitais",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02208",
        "MAT02208"
      ],
      "corequisitos": [],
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
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "INF01040"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "LET01405": {
      "codigo": "LET01405",
      "nome": "Produção de Textos",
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
    "ADM01110": {
      "codigo": "ADM01110",
      "nome": "Psicologia Aplicada à Administração",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ADM01101"
      ],
      "corequisitos": [],
      "min_credits": 0,
      "periodicidade": "ambos",
      "alternativeOf": null
    },
    "ECO02038": {
      "codigo": "ECO02038",
      "nome": "Teoria dos Jogos",
      "creditos": 4,
      "carga_horaria": 60,
      "horas_extensao": 0,
      "carga_horaria_extensao": 0,
      "etapa_sugerida": null,
      "tipo": "eletiva",
      "prerequisitos": [
        "ECO02208"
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
