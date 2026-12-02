"""Deterministic generator that syncs all 35 standalone UFRGS simulators from dev_tests/canonical/.

Usage:
    python dev_tests/sync_all_simulators.py

Guarantees:
- Every folder in dist/<curso>/ keeps strictly 6 standalone file://-compatible files.
- Identical canonical styles.css, semantic organograma.html, and unified app.js across all 35 courses.
- Collision-free localStorage keys and export prefixes matching GEMINI.md and validate_all_projects.js.
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parent.parent
CANON_DIR = REPO_ROOT / "dev_tests" / "canonical"
DIST_DIR = REPO_ROOT / "dist"

COURSES_MANIFEST: list[dict[str, Any]] = [
    {
        "folder": "ciencia-computacao",
        "course_name": "Ciência da Computação",
        "h1": "Organograma Ciência da Computação",
        "subtitle": "Ciência da Computação • Catálogo 2026/1",
        "storage_key": "trajetoria_ciencia_computacao_ufrgs_v1",
        "export_prefix": "grade_ciencia_computacao_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "ciencias-economicas",
        "course_name": "Ciências Econômicas",
        "h1": "Organograma Economia",
        "subtitle": None,
        "storage_key": "trajetoria_economia_diurno_ufrgs_v1",
        "active_shift_key": "trajetoria_economia_active_shift",
        "export_prefix": "grade_economia",
        "has_fdc": False,
        "curricula_var": "ECONOMIA_CURRICULA",
        "default_shift": "diurno",
        "shifts": [
            {
                "id": "diurno",
                "key": "trajetoria_economia_diurno_ufrgs_v1",
                "suffix": "diurno",
                "label": "Ciências Econômicas (Diurno)",
                "option_label": "☀️ Ciências Econômicas • Diurno",
                "defaultMaxStage": 8,
            },
            {
                "id": "noturno",
                "key": "trajetoria_economia_noturno_ufrgs_v1",
                "suffix": "noturno",
                "label": "Ciências Econômicas (Noturno)",
                "option_label": "🌙 Ciências Econômicas • Noturno",
                "defaultMaxStage": 10,
            },
        ],
    },
    {
        "folder": "engenharia-alimentos",
        "course_name": "Engenharia de Alimentos",
        "h1": "Organograma Alimentos",
        "subtitle": "Engenharia de Alimentos • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_alimentos_ufrgs_v1",
        "export_prefix": "grade_alimentos_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-ambiental",
        "course_name": "Engenharia Ambiental",
        "h1": "Organograma Ambiental",
        "subtitle": "Engenharia Ambiental • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_ambiental_ufrgs_v1",
        "export_prefix": "grade_ambiental_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-cartografica-agrimensura",
        "course_name": "Engenharia Cartográfica e de Agrimensura",
        "h1": "Organograma Cartográfica",
        "subtitle": "Engenharia Cartográfica e de Agrimensura • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_cartografica_ufrgs_v1",
        "export_prefix": "grade_cartografica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-civil",
        "course_name": "Engenharia Civil",
        "h1": "Organograma Civil",
        "subtitle": "Engenharia Civil • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_civil_ufrgs_v1",
        "export_prefix": "grade_civil_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-computacao",
        "course_name": "Engenharia de Computação",
        "h1": "Organograma Computação",
        "subtitle": "Engenharia de Computação • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_computacao_ufrgs_v1",
        "export_prefix": "grade_computacao_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-controle-automacao",
        "course_name": "Engenharia de Controle e Automação",
        "h1": "Organograma ECA",
        "subtitle": "Engenharia de Controle e Automação • Catálogo 2026/1",
        "storage_key": "trajetoria_eca_ufrgs",
        "export_prefix": "grade_eca_ufrgs",
        "has_fdc": True,
        "curricula_var": "CURRICULUM_DATA",
        "fdc_chips": [
            ("1", "FDC 1 CAD/CAM"),
            ("2", "FDC 2 Mecânica"),
            ("3", "FDC 3 Potência"),
            ("4", "FDC 4 Digitais"),
        ],
    },
    {
        "folder": "engenharia-eletrica",
        "course_name": "Engenharia Elétrica",
        "h1": "Organograma Elétrica",
        "subtitle": "Engenharia Elétrica • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_eletrica_ufrgs_v1",
        "export_prefix": "grade_eletrica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-energia",
        "course_name": "Engenharia de Energia",
        "h1": "Organograma Energia",
        "subtitle": "Engenharia de Energia • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_energia_ufrgs_v1",
        "export_prefix": "grade_energia_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-fisica",
        "course_name": "Engenharia Física",
        "h1": "Organograma Eng. Física",
        "subtitle": "Engenharia Física • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_fisica_ufrgs_v1",
        "export_prefix": "grade_fisica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-gestao-energia",
        "course_name": "Engenharia de Gestão de Energia",
        "h1": "Organograma Gestão de Energia",
        "subtitle": "Engenharia de Gestão de Energia (CLN) • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_gestao_energia_ufrgs_v1",
        "export_prefix": "grade_gestao_energia_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-hidrica",
        "course_name": "Engenharia Hídrica",
        "h1": "Organograma Eng. Hídrica",
        "subtitle": "Engenharia Hídrica • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_hidrica_ufrgs_v1",
        "export_prefix": "grade_hidrica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-materiais",
        "course_name": "Engenharia de Materiais",
        "h1": "Organograma Materiais",
        "subtitle": "Engenharia de Materiais • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_materiais_ufrgs_v1",
        "export_prefix": "grade_materiais_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-mecanica",
        "course_name": "Engenharia Mecânica",
        "h1": "Organograma Mecânica",
        "subtitle": "Engenharia Mecânica • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_mecanica_ufrgs_v1",
        "export_prefix": "grade_mecanica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-metalurgica",
        "course_name": "Engenharia Metalúrgica",
        "h1": "Organograma Metalúrgica",
        "subtitle": "Engenharia Metalúrgica • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_metalurgica_ufrgs_v1",
        "export_prefix": "grade_metalurgica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-minas",
        "course_name": "Engenharia de Minas",
        "h1": "Organograma Minas",
        "subtitle": "Engenharia de Minas • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_minas_ufrgs_v1",
        "export_prefix": "grade_minas_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-producao",
        "course_name": "Engenharia de Produção",
        "h1": "Organograma Produção",
        "subtitle": "Engenharia de Produção • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_producao_ufrgs_v1",
        "export_prefix": "grade_producao_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-quimica",
        "course_name": "Engenharia Química",
        "h1": "Organograma Química",
        "subtitle": "Engenharia Química • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_quimica_ufrgs_v1",
        "export_prefix": "grade_quimica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "engenharia-servicos",
        "course_name": "Engenharia de Serviços",
        "h1": "Organograma Eng. Serviços",
        "subtitle": "Engenharia de Serviços (CLN) • Catálogo 2026/1",
        "storage_key": "trajetoria_eng_servicos_ufrgs_v1",
        "export_prefix": "grade_servicos_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "matematica",
        "course_name": "Matemática",
        "h1": "Organograma Matemática",
        "subtitle": None,
        "storage_key": "trajetoria_matematica_lic_diurno_ufrgs_v1",
        "active_shift_key": "trajetoria_matematica_active_shift",
        "export_prefix": "grade_matematica",
        "has_fdc": True,
        "curricula_var": "MATEMATICA_CURRICULA",
        "default_shift": "lic_diurno",
        "shifts": [
            {
                "id": "lic_diurno",
                "key": "trajetoria_matematica_lic_diurno_ufrgs_v1",
                "suffix": "lic_diurno",
                "label": "Licenciatura em Matemática (Diurno)",
                "option_label": "☀️ Licenciatura • Diurno",
                "defaultMaxStage": 8,
            },
            {
                "id": "lic_noturno",
                "key": "trajetoria_matematica_lic_noturno_ufrgs_v1",
                "suffix": "lic_noturno",
                "label": "Licenciatura em Matemática (Noturno)",
                "option_label": "🌙 Licenciatura • Noturno",
                "defaultMaxStage": 10,
            },
            {
                "id": "bach_pura",
                "key": "trajetoria_matematica_bach_pura_ufrgs_v1",
                "suffix": "bach_pura",
                "label": "Bacharelado — Matemática Pura",
                "option_label": "📐 Bacharelado • Matemática Pura",
                "defaultMaxStage": 8,
            },
            {
                "id": "bach_aplicada",
                "key": "trajetoria_matematica_bach_aplicada_ufrgs_v1",
                "suffix": "bach_aplicada",
                "label": "Bacharelado — Matemática Aplicada e Computacional",
                "option_label": "💻 Bacharelado • Aplicada e Comp.",
                "defaultMaxStage": 8,
            },
        ],
        "fdc_chips": [
            ("1", "FDC 1 Acad. Aplicada"),
            ("2", "FDC 2 Acad. Comput."),
            ("3", "FDC 3 Profissional"),
        ],
    },
    {
        "folder": "ciencia-tecnologia-litoral-norte",
        "course_name": "Interdisciplinar em Ciência e Tecnologia",
        "h1": "Organograma BICT (CLN)",
        "subtitle": "Interdisciplinar em Ciência e Tecnologia (CLN) • Catálogo 2026/1",
        "storage_key": "trajetoria_bict_cln_ufrgs_v1",
        "export_prefix": "grade_bict_cln_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "estatistica",
        "course_name": "Estatística",
        "h1": "Organograma Estatística",
        "subtitle": "Estatística • Catálogo 2026/1",
        "storage_key": "trajetoria_estatistica_ufrgs_v1",
        "export_prefix": "grade_estatistica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "fisica-bacharelado",
        "course_name": "Física — Bacharelado",
        "h1": "Organograma Física (Bach.)",
        "subtitle": None,
        "storage_key": "trajetoria_fisica_bach_ufrgs_v1",
        "active_shift_key": "trajetoria_fisica_bach_active_shift",
        "export_prefix": "grade_fisica_bach_ufrgs",
        "has_fdc": False,
        "curricula_var": "FISICA_BACH_CURRICULA",
        "default_shift": "fisica",
        "shifts": [
            {
                "id": "fisica",
                "key": "trajetoria_fisica_bach_ufrgs_v1",
                "suffix": "fisica",
                "label": "Bacharelado em Física",
                "option_label": "⚛️ Bacharelado • Física",
                "defaultMaxStage": 8,
            },
            {
                "id": "astrofisica",
                "key": "trajetoria_fisica_astrofisica_ufrgs_v1",
                "suffix": "astrofisica",
                "label": "Bacharelado em Física: Astrofísica",
                "option_label": "🔭 Bacharelado • Astrofísica",
                "defaultMaxStage": 8,
            },
        ],
    },
    {
        "folder": "fisica-licenciatura",
        "course_name": "Física — Licenciatura",
        "h1": "Organograma Física (Lic.)",
        "subtitle": None,
        "storage_key": "trajetoria_fisica_lic_diurno_ufrgs_v1",
        "active_shift_key": "trajetoria_fisica_lic_active_shift",
        "export_prefix": "grade_fisica_lic_ufrgs",
        "has_fdc": False,
        "curricula_var": "FISICA_LIC_CURRICULA",
        "default_shift": "diurno",
        "shifts": [
            {
                "id": "diurno",
                "key": "trajetoria_fisica_lic_diurno_ufrgs_v1",
                "suffix": "diurno",
                "label": "Licenciatura em Física (Diurno)",
                "option_label": "☀️ Licenciatura • Diurno",
                "defaultMaxStage": 9,
            },
            {
                "id": "noturno",
                "key": "trajetoria_fisica_lic_noturno_ufrgs_v1",
                "suffix": "noturno",
                "label": "Licenciatura em Física (Noturno)",
                "option_label": "🌙 Licenciatura • Noturno",
                "defaultMaxStage": 11,
            },
        ],
    },
    {
        "folder": "geologia",
        "course_name": "Geologia",
        "h1": "Organograma Geologia",
        "subtitle": "Geologia • Catálogo 2026/1",
        "storage_key": "trajetoria_geologia_ufrgs_v1",
        "export_prefix": "grade_geologia_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "quimica",
        "course_name": "Química",
        "h1": "Organograma Química (Curso)",
        "subtitle": None,
        "storage_key": "trajetoria_quimica_bach_ufrgs_v1",
        "active_shift_key": "trajetoria_quimica_active_shift",
        "export_prefix": "grade_quimica_curso_ufrgs",
        "has_fdc": False,
        "curricula_var": "QUIMICA_CURRICULA",
        "default_shift": "bacharelado",
        "shifts": [
            {
                "id": "bacharelado",
                "key": "trajetoria_quimica_bach_ufrgs_v1",
                "suffix": "bacharelado",
                "label": "Bacharelado em Química",
                "option_label": "🧪 Bacharelado em Química",
                "defaultMaxStage": 8,
            },
            {
                "id": "lic_noturno",
                "key": "trajetoria_quimica_lic_noturno_ufrgs_v1",
                "suffix": "lic_noturno",
                "label": "Licenciatura em Química (Noturno)",
                "option_label": "🌙 Licenciatura • Noturno",
                "defaultMaxStage": 10,
            },
            {
                "id": "industrial_diurno",
                "key": "trajetoria_quimica_ind_diurno_ufrgs_v1",
                "suffix": "industrial_diurno",
                "label": "Química Industrial (Diurno)",
                "option_label": "🏭 Química Industrial • Diurno",
                "defaultMaxStage": 8,
            },
            {
                "id": "industrial_noturno",
                "key": "trajetoria_quimica_ind_noturno_ufrgs_v1",
                "suffix": "industrial_noturno",
                "label": "Química Industrial (Noturno)",
                "option_label": "🌙 Química Industrial • Noturno",
                "defaultMaxStage": 10,
            },
        ],
    },
    {
        "folder": "computacao-robotica-educativa",
        "course_name": "Computação e Robótica Educativa",
        "h1": "Organograma Comp. e Robótica",
        "subtitle": "Computação e Robótica Educativa (EaD) • Catálogo 2026/1",
        "storage_key": "trajetoria_comp_robotica_ead_ufrgs_v1",
        "export_prefix": "grade_comp_robotica_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "arquitetura-urbanismo",
        "course_name": "Arquitetura e Urbanismo",
        "h1": "Organograma Arquitetura",
        "subtitle": "Arquitetura e Urbanismo • Catálogo 2026/1",
        "storage_key": "trajetoria_arquitetura_ufrgs_v1",
        "export_prefix": "grade_arquitetura_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "artes-visuais",
        "course_name": "Artes Visuais",
        "h1": "Organograma Artes Visuais",
        "subtitle": None,
        "storage_key": "trajetoria_artes_visuais_bach_ufrgs_v1",
        "active_shift_key": "trajetoria_artes_visuais_active_shift",
        "export_prefix": "grade_artes_visuais_ufrgs",
        "has_fdc": False,
        "curricula_var": "ARTES_VISUAIS_CURRICULA",
        "default_shift": "bacharelado",
        "shifts": [
            {
                "id": "bacharelado",
                "key": "trajetoria_artes_visuais_bach_ufrgs_v1",
                "suffix": "bacharelado",
                "label": "Bacharelado em Artes Visuais",
                "option_label": "🎨 Bacharelado",
                "defaultMaxStage": 5,
            },
            {
                "id": "licenciatura",
                "key": "trajetoria_artes_visuais_lic_ufrgs_v1",
                "suffix": "licenciatura",
                "label": "Licenciatura em Artes Visuais",
                "option_label": "🖌️ Licenciatura",
                "defaultMaxStage": 5,
            },
        ],
    },
    {
        "folder": "danca",
        "course_name": "Dança",
        "h1": "Organograma Dança",
        "subtitle": "Dança — Licenciatura • Catálogo 2026/1",
        "storage_key": "trajetoria_danca_ufrgs_v1",
        "export_prefix": "grade_danca_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "design-produto",
        "course_name": "Design de Produto",
        "h1": "Organograma Design de Produto",
        "subtitle": "Design de Produto • Catálogo 2026/1",
        "storage_key": "trajetoria_design_produto_ufrgs_v1",
        "export_prefix": "grade_design_produto_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "design-visual",
        "course_name": "Design Visual",
        "h1": "Organograma Design Visual",
        "subtitle": "Design Visual • Catálogo 2026/1",
        "storage_key": "trajetoria_design_visual_ufrgs_v1",
        "export_prefix": "grade_design_visual_ufrgs",
        "has_fdc": False,
        "curricula_var": "CURRICULUM_DATA",
    },
    {
        "folder": "musica",
        "course_name": "Música",
        "h1": "Organograma Música",
        "subtitle": None,
        "storage_key": "trajetoria_musica_lic_ufrgs_v1",
        "active_shift_key": "trajetoria_musica_active_shift",
        "export_prefix": "grade_musica_ufrgs",
        "has_fdc": False,
        "curricula_var": "MUSICA_CURRICULA",
        "default_shift": "licenciatura",
        "shifts": [
            {
                "id": "licenciatura",
                "key": "trajetoria_musica_lic_ufrgs_v1",
                "suffix": "licenciatura",
                "label": "Licenciatura em Música",
                "option_label": "🎼 Licenciatura",
                "defaultMaxStage": 8,
            },
            {
                "id": "canto",
                "key": "trajetoria_musica_canto_ufrgs_v1",
                "suffix": "canto",
                "label": "Bacharelado — Canto",
                "option_label": "🎤 Bacharelado • Canto",
                "defaultMaxStage": 8,
            },
            {
                "id": "composicao",
                "key": "trajetoria_musica_composicao_ufrgs_v1",
                "suffix": "composicao",
                "label": "Bacharelado — Composição",
                "option_label": "🎹 Bacharelado • Composição",
                "defaultMaxStage": 8,
            },
            {
                "id": "cordas_sopros",
                "key": "trajetoria_musica_cordas_sopros_ufrgs_v1",
                "suffix": "cordas_sopros",
                "label": "Bacharelado — Cordas ou Sopros",
                "option_label": "🎻 Bacharelado • Cordas/Sopros",
                "defaultMaxStage": 8,
            },
            {
                "id": "regencia_coral",
                "key": "trajetoria_musica_regencia_ufrgs_v1",
                "suffix": "regencia_coral",
                "label": "Bacharelado — Regência Coral",
                "option_label": "🎶 Bacharelado • Regência Coral",
                "defaultMaxStage": 8,
            },
            {
                "id": "teclado",
                "key": "trajetoria_musica_teclado_ufrgs_v1",
                "suffix": "teclado",
                "label": "Bacharelado — Teclado",
                "option_label": "🎹 Bacharelado • Teclado",
                "defaultMaxStage": 8,
            },
            {
                "id": "musica_popular",
                "key": "trajetoria_musica_popular_ufrgs_v1",
                "suffix": "musica_popular",
                "label": "Bacharelado — Música Popular",
                "option_label": "🎸 Bacharelado • Música Popular",
                "defaultMaxStage": 8,
            },
        ],
    },
    {
        "folder": "teatro",
        "course_name": "Teatro",
        "h1": "Organograma Teatro",
        "subtitle": None,
        "storage_key": "trajetoria_teatro_lic_ufrgs_v1",
        "active_shift_key": "trajetoria_teatro_active_shift",
        "export_prefix": "grade_teatro_ufrgs",
        "has_fdc": False,
        "curricula_var": "TEATRO_CURRICULA",
        "default_shift": "licenciatura",
        "shifts": [
            {
                "id": "licenciatura",
                "key": "trajetoria_teatro_lic_ufrgs_v1",
                "suffix": "licenciatura",
                "label": "Licenciatura em Teatro",
                "option_label": "🎭 Licenciatura",
                "defaultMaxStage": 8,
            },
            {
                "id": "direcao",
                "key": "trajetoria_teatro_direcao_ufrgs_v1",
                "suffix": "direcao",
                "label": "Bacharelado — Direção Teatral",
                "option_label": "🎬 Bacharelado • Direção",
                "defaultMaxStage": 8,
            },
            {
                "id": "interpretacao",
                "key": "trajetoria_teatro_interpretacao_ufrgs_v1",
                "suffix": "interpretacao",
                "label": "Bacharelado — Interpretação Teatral",
                "option_label": "🎭 Bacharelado • Interpretação",
                "defaultMaxStage": 8,
            },
            {
                "id": "escrita",
                "key": "trajetoria_teatro_escrita_ufrgs_v1",
                "suffix": "escrita",
                "label": "Bacharelado — Escrita Dramatúrgica",
                "option_label": "✍️ Bacharelado • Escrita",
                "defaultMaxStage": 8,
            },
        ],
    },
    # --- Batch 5: Economia, Gestão e Negócios (8) ---
    {
        "folder": "administracao",
        "course_name": "Administração",
        "h1": "Organograma Administração",
        "subtitle": None,
        "storage_key": "trajetoria_administracao_diurno_ufrgs_v1",
        "active_shift_key": "trajetoria_administracao_active_shift",
        "export_prefix": "grade_administracao_ufrgs",
        "has_fdc": False,
        "curricula_var": "ADMINISTRACAO_CURRICULA",
        "default_shift": "diurno",
        "shifts": [
            {
                "id": "diurno",
                "key": "trajetoria_administracao_diurno_ufrgs_v1",
                "suffix": "diurno",
                "label": "Administração (Diurno)",
                "option_label": "☀️ Diurno",
                "defaultMaxStage": 10,
            },
            {
                "id": "noturno",
                "key": "trajetoria_administracao_noturno_ufrgs_v1",
                "suffix": "noturno",
                "label": "Administração (Noturno)",
                "option_label": "🌙 Noturno",
                "defaultMaxStage": 10,
            },
        ],
    },
    {
        "folder": "administracao-publica-social",
        "course_name": "Administração Pública e Social",
        "h1": "Organograma Administração Pública e Social",
        "subtitle": "Administração Pública e Social • Catálogo 2026/1",
        "storage_key": "trajetoria_adm_publica_social_ufrgs_v1",
        "export_prefix": "grade_adm_publica_social_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "ciencias-atuariais",
        "course_name": "Ciências Atuariais",
        "h1": "Organograma Ciências Atuariais",
        "subtitle": "Ciências Atuariais • Catálogo 2026/1",
        "storage_key": "trajetoria_ciencias_atuariais_ufrgs_v1",
        "export_prefix": "grade_ciencias_atuariais_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "ciencias-contabeis",
        "course_name": "Ciências Contábeis",
        "h1": "Organograma Ciências Contábeis",
        "subtitle": "Ciências Contábeis • Catálogo 2026/1",
        "storage_key": "trajetoria_ciencias_contabeis_ufrgs_v1",
        "export_prefix": "grade_ciencias_contabeis_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "cooperativismo",
        "course_name": "Cooperativismo",
        "h1": "Organograma Cooperativismo",
        "subtitle": "Cooperativismo • Catálogo 2026/1",
        "storage_key": "trajetoria_cooperativismo_ufrgs_v1",
        "export_prefix": "grade_cooperativismo_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "gestao-publica-litoral-norte",
        "course_name": "Gestão Pública e Desenvolvimento Regional",
        "h1": "Organograma Gestão Pública (CLN)",
        "subtitle": "Gestão Pública e Desenvolvimento Regional • Litoral Norte 2026/1",
        "storage_key": "trajetoria_gestao_publica_cln_ufrgs_v1",
        "export_prefix": "grade_gestao_publica_cln_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "politicas-publicas",
        "course_name": "Políticas Públicas",
        "h1": "Organograma Políticas Públicas",
        "subtitle": "Políticas Públicas • Catálogo 2026/1",
        "storage_key": "trajetoria_politicas_publicas_ufrgs_v1",
        "export_prefix": "grade_politicas_publicas_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "relacoes-internacionais",
        "course_name": "Relações Internacionais",
        "h1": "Organograma Relações Internacionais",
        "subtitle": "Relações Internacionais • Catálogo 2026/1",
        "storage_key": "trajetoria_relacoes_internacionais_ufrgs_v1",
        "export_prefix": "grade_relacoes_internacionais_ufrgs",
        "has_fdc": False,
    },
    # --- Batch 5: Ciências da Saúde, Biológicas e Agrárias (19) ---
    {
        "folder": "agronomia",
        "course_name": "Agronomia",
        "h1": "Organograma Agronomia",
        "subtitle": "Agronomia • Catálogo 2026/1",
        "storage_key": "trajetoria_agronomia_ufrgs_v1",
        "export_prefix": "grade_agronomia_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "desenvolvimento-rural",
        "course_name": "Bacharelado em Desenvolvimento Rural",
        "h1": "Organograma Desenvolvimento Rural",
        "subtitle": "Desenvolvimento Rural (EaD) • Catálogo 2026/1",
        "storage_key": "trajetoria_desenvolvimento_rural_ufrgs_v1",
        "export_prefix": "grade_desenvolvimento_rural_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "biomedicina",
        "course_name": "Biomedicina",
        "h1": "Organograma Biomedicina",
        "subtitle": "Biomedicina • Catálogo 2026/1",
        "storage_key": "trajetoria_biomedicina_ufrgs_v1",
        "export_prefix": "grade_biomedicina_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "biotecnologia",
        "course_name": "Biotecnologia",
        "h1": "Organograma Biotecnologia",
        "subtitle": None,
        "storage_key": "trajetoria_biotecnologia_molecular_ufrgs_v1",
        "active_shift_key": "trajetoria_biotecnologia_active_shift",
        "export_prefix": "grade_biotecnologia_ufrgs",
        "has_fdc": False,
        "curricula_var": "BIOTECNOLOGIA_CURRICULA",
        "default_shift": "molecular",
        "shifts": [
            {
                "id": "molecular",
                "key": "trajetoria_biotecnologia_molecular_ufrgs_v1",
                "suffix": "molecular",
                "label": "Biotecnologia Molecular",
                "option_label": "🧬 Biotecnologia Molecular",
                "defaultMaxStage": 8,
            },
            {
                "id": "bioinformatica",
                "key": "trajetoria_biotecnologia_bioinformatica_ufrgs_v1",
                "suffix": "bioinformatica",
                "label": "Bioinformática",
                "option_label": "💻 Bioinformática",
                "defaultMaxStage": 8,
            },
        ],
    },
    {
        "folder": "ciencias-biologicas-bacharelado",
        "course_name": "Ciências Biológicas – Bacharelado",
        "h1": "Organograma Ciências Biológicas (Bach.)",
        "subtitle": "Ciências Biológicas — Bacharelado • Catálogo 2026/1",
        "storage_key": "trajetoria_bio_bacharelado_ufrgs_v1",
        "export_prefix": "grade_bio_bacharelado_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "ciencias-biologicas-marinha",
        "course_name": "Ciências Biológicas – Biologia Marinha",
        "h1": "Organograma Biologia Marinha",
        "subtitle": "Ciências Biológicas — Biologia Marinha • Catálogo 2026/1",
        "storage_key": "trajetoria_bio_marinha_ufrgs_v1",
        "export_prefix": "grade_bio_marinha_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "ciencias-biologicas-licenciatura",
        "course_name": "Ciências Biológicas – Licenciatura",
        "h1": "Organograma Ciências Biológicas (Lic.)",
        "subtitle": "Ciências Biológicas — Licenciatura • Catálogo 2026/1",
        "storage_key": "trajetoria_bio_licenciatura_ufrgs_v1",
        "export_prefix": "grade_bio_licenciatura_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "ciencias-biologicas-licenciatura-ead",
        "course_name": "Ciências Biológicas – Licenciatura EaD",
        "h1": "Organograma Ciências Biológicas (EaD)",
        "subtitle": "Ciências Biológicas — Licenciatura EaD • Catálogo 2026/1",
        "storage_key": "trajetoria_bio_licenciatura_ead_ufrgs_v1",
        "export_prefix": "grade_bio_licenciatura_ead_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "educacao-fisica",
        "course_name": "Educação Física",
        "h1": "Organograma Educação Física",
        "subtitle": None,
        "storage_key": "trajetoria_ed_fisica_bach_ufrgs_v1",
        "active_shift_key": "trajetoria_ed_fisica_active_shift",
        "export_prefix": "grade_ed_fisica_ufrgs",
        "has_fdc": False,
        "curricula_var": "EDUCACAO_FISICA_CURRICULA",
        "default_shift": "bacharelado",
        "shifts": [
            {
                "id": "bacharelado",
                "key": "trajetoria_ed_fisica_bach_ufrgs_v1",
                "suffix": "bacharelado",
                "label": "Bacharelado em Educação Física (BEF)",
                "option_label": "🏃 Bacharelado (BEF)",
                "defaultMaxStage": 8,
            },
            {
                "id": "licenciatura",
                "key": "trajetoria_ed_fisica_lic_ufrgs_v1",
                "suffix": "licenciatura",
                "label": "Licenciatura em Educação Física (LEF)",
                "option_label": "🎓 Licenciatura (LEF)",
                "defaultMaxStage": 8,
            },
        ],
    },
    {
        "folder": "enfermagem",
        "course_name": "Enfermagem",
        "h1": "Organograma Enfermagem",
        "subtitle": "Enfermagem • Catálogo 2026/1",
        "storage_key": "trajetoria_enfermagem_ufrgs_v1",
        "export_prefix": "grade_enfermagem_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "farmacia",
        "course_name": "Farmácia",
        "h1": "Organograma Farmácia",
        "subtitle": "Farmácia • Catálogo 2026/1",
        "storage_key": "trajetoria_farmacia_ufrgs_v1",
        "export_prefix": "grade_farmacia_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "fisioterapia",
        "course_name": "Fisioterapia",
        "h1": "Organograma Fisioterapia",
        "subtitle": "Fisioterapia • Catálogo 2026/1",
        "storage_key": "trajetoria_fisioterapia_ufrgs_v1",
        "export_prefix": "grade_fisioterapia_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "fonoaudiologia",
        "course_name": "Fonoaudiologia",
        "h1": "Organograma Fonoaudiologia",
        "subtitle": "Fonoaudiologia • Catálogo 2026/1",
        "storage_key": "trajetoria_fonoaudiologia_ufrgs_v1",
        "export_prefix": "grade_fonoaudiologia_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "medicina",
        "course_name": "Medicina",
        "h1": "Organograma Medicina",
        "subtitle": "Medicina • Catálogo 2026/1",
        "storage_key": "trajetoria_medicina_ufrgs_v1",
        "export_prefix": "grade_medicina_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "medicina-veterinaria",
        "course_name": "Medicina Veterinária",
        "h1": "Organograma Medicina Veterinária",
        "subtitle": "Medicina Veterinária • Catálogo 2026/1",
        "storage_key": "trajetoria_med_veterinaria_ufrgs_v1",
        "export_prefix": "grade_med_veterinaria_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "nutricao",
        "course_name": "Nutrição",
        "h1": "Organograma Nutrição",
        "subtitle": "Nutrição • Catálogo 2026/1",
        "storage_key": "trajetoria_nutricao_ufrgs_v1",
        "export_prefix": "grade_nutricao_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "odontologia",
        "course_name": "Odontologia",
        "h1": "Organograma Odontologia",
        "subtitle": None,
        "storage_key": "trajetoria_odontologia_diurno_ufrgs_v1",
        "active_shift_key": "trajetoria_odontologia_active_shift",
        "export_prefix": "grade_odontologia_ufrgs",
        "has_fdc": False,
        "curricula_var": "ODONTOLOGIA_CURRICULA",
        "default_shift": "diurno",
        "shifts": [
            {
                "id": "diurno",
                "key": "trajetoria_odontologia_diurno_ufrgs_v1",
                "suffix": "diurno",
                "label": "Odontologia (Diurno)",
                "option_label": "☀️ Diurno (10 etapas)",
                "defaultMaxStage": 10,
            },
            {
                "id": "noturno",
                "key": "trajetoria_odontologia_noturno_ufrgs_v1",
                "suffix": "noturno",
                "label": "Odontologia (Noturno)",
                "option_label": "🌙 Noturno (16 etapas)",
                "defaultMaxStage": 16,
            },
        ],
    },
    {
        "folder": "saude-coletiva",
        "course_name": "Saúde Coletiva",
        "h1": "Organograma Saúde Coletiva",
        "subtitle": "Saúde Coletiva • Catálogo 2026/1",
        "storage_key": "trajetoria_saude_coletiva_ufrgs_v1",
        "export_prefix": "grade_saude_coletiva_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "zootecnia",
        "course_name": "Zootecnia",
        "h1": "Organograma Zootecnia",
        "subtitle": "Zootecnia • Catálogo 2026/1",
        "storage_key": "trajetoria_zootecnia_ufrgs_v1",
        "export_prefix": "grade_zootecnia_ufrgs",
        "has_fdc": False,
    },
    # --- Batch 6: Ciências Humanas, Educação e Comunicação (24) ---
    {
        "folder": "arquivologia",
        "course_name": "Arquivologia",
        "h1": "Organograma Arquivologia",
        "subtitle": "Arquivologia • Catálogo 2026/1",
        "storage_key": "trajetoria_arquivologia_ufrgs_v1",
        "export_prefix": "grade_arquivologia_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "biblioteconomia",
        "course_name": "Biblioteconomia",
        "h1": "Organograma Biblioteconomia",
        "subtitle": "Biblioteconomia • Catálogo 2026/1",
        "storage_key": "trajetoria_biblioteconomia_ufrgs_v1",
        "export_prefix": "grade_biblioteconomia_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "direito",
        "course_name": "Direito",
        "h1": "Organograma Direito",
        "subtitle": None,
        "storage_key": "trajetoria_direito_diurno_ufrgs_v1",
        "active_shift_key": "trajetoria_direito_active_shift",
        "export_prefix": "grade_direito_ufrgs",
        "has_fdc": False,
        "curricula_var": "DIREITO_CURRICULA",
        "default_shift": "diurno",
        "shifts": [
            {"id": "diurno", "key": "trajetoria_direito_diurno_ufrgs_v1", "suffix": "diurno", "label": "Ciências Jurídicas e Sociais (Diurno)", "option_label": "☀️ Diurno", "defaultMaxStage": 10},
            {"id": "noturno", "key": "trajetoria_direito_noturno_ufrgs_v1", "suffix": "noturno", "label": "Ciências Jurídicas e Sociais (Noturno)", "option_label": "🌙 Noturno", "defaultMaxStage": 10},
        ],
    },
    {
        "folder": "ciencias-sociais",
        "course_name": "Ciências Sociais",
        "h1": "Organograma Ciências Sociais",
        "subtitle": None,
        "storage_key": "trajetoria_csoc_bach_d_ufrgs_v1",
        "active_shift_key": "trajetoria_csoc_active_shift",
        "export_prefix": "grade_ciencias_sociais_ufrgs",
        "has_fdc": False,
        "curricula_var": "CIENCIAS_SOCIAIS_CURRICULA",
        "default_shift": "bacharelado_diurno",
        "shifts": [
            {"id": "bacharelado_diurno", "key": "trajetoria_csoc_bach_d_ufrgs_v1", "suffix": "bach_d", "label": "Bacharelado (Diurno)", "option_label": "☀️ Bacharelado • Diurno", "defaultMaxStage": 8},
            {"id": "bacharelado_noturno", "key": "trajetoria_csoc_bach_n_ufrgs_v1", "suffix": "bach_n", "label": "Bacharelado (Noturno)", "option_label": "🌙 Bacharelado • Noturno", "defaultMaxStage": 8},
            {"id": "licenciatura_diurno", "key": "trajetoria_csoc_lic_d_ufrgs_v1", "suffix": "lic_d", "label": "Licenciatura (Diurno)", "option_label": "🎓 Licenciatura • Diurno", "defaultMaxStage": 10},
            {"id": "licenciatura_noturno", "key": "trajetoria_csoc_lic_n_ufrgs_v1", "suffix": "lic_n", "label": "Licenciatura (Noturno)", "option_label": "🌙 Licenciatura • Noturno", "defaultMaxStage": 10},
        ],
    },
    {
        "folder": "ciencias-sociais-ead",
        "course_name": "Ciências Sociais – EaD",
        "h1": "Organograma Ciências Sociais (EaD)",
        "subtitle": "Ciências Sociais — Licenciatura EaD • Catálogo 2026/1",
        "storage_key": "trajetoria_ciencias_sociais_ead_ufrgs_v1",
        "export_prefix": "grade_ciencias_sociais_ead_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "jornalismo",
        "course_name": "Jornalismo",
        "h1": "Organograma Jornalismo",
        "subtitle": "Jornalismo • Catálogo 2026/1",
        "storage_key": "trajetoria_jornalismo_ufrgs_v1",
        "export_prefix": "grade_jornalismo_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "publicidade-propaganda",
        "course_name": "Publicidade e Propaganda",
        "h1": "Organograma Publicidade e Propaganda",
        "subtitle": "Publicidade e Propaganda • Catálogo 2026/1",
        "storage_key": "trajetoria_publicidade_ufrgs_v1",
        "export_prefix": "grade_publicidade_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "relacoes-publicas",
        "course_name": "Relações Públicas",
        "h1": "Organograma Relações Públicas",
        "subtitle": "Relações Públicas • Catálogo 2026/1",
        "storage_key": "trajetoria_relacoes_publicas_ufrgs_v1",
        "export_prefix": "grade_relacoes_publicas_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "educacao-campo-litoral-norte",
        "course_name": "Educação do Campo – CLN",
        "h1": "Organograma Educação do Campo (CLN)",
        "subtitle": "Educação do Campo — Ciências da Natureza • Litoral Norte 2026/1",
        "storage_key": "trajetoria_ed_campo_cln_ufrgs_v1",
        "export_prefix": "grade_ed_campo_cln_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "educacao-campo-porto-alegre",
        "course_name": "Educação do Campo – Porto Alegre",
        "h1": "Organograma Educação do Campo (POA)",
        "subtitle": "Educação do Campo — Ciências da Natureza • Porto Alegre 2026/1",
        "storage_key": "trajetoria_ed_campo_poa_ufrgs_v1",
        "export_prefix": "grade_ed_campo_poa_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "filosofia",
        "course_name": "Filosofia",
        "h1": "Organograma Filosofia",
        "subtitle": None,
        "storage_key": "trajetoria_filosofia_bach_ufrgs_v1",
        "active_shift_key": "trajetoria_filosofia_active_shift",
        "export_prefix": "grade_filosofia_ufrgs",
        "has_fdc": False,
        "curricula_var": "FILOSOFIA_CURRICULA",
        "default_shift": "bacharelado",
        "shifts": [
            {"id": "bacharelado", "key": "trajetoria_filosofia_bach_ufrgs_v1", "suffix": "bacharelado", "label": "Bacharelado em Filosofia", "option_label": "🏛️ Bacharelado", "defaultMaxStage": 8},
            {"id": "licenciatura_noturno", "key": "trajetoria_filosofia_lic_n_ufrgs_v1", "suffix": "licenciatura_noturno", "label": "Licenciatura em Filosofia (Noturno)", "option_label": "🌙 Licenciatura • Noturno", "defaultMaxStage": 10},
        ],
    },
    {
        "folder": "geografia",
        "course_name": "Geografia",
        "h1": "Organograma Geografia",
        "subtitle": None,
        "storage_key": "trajetoria_geografia_bach_d_ufrgs_v1",
        "active_shift_key": "trajetoria_geografia_active_shift",
        "export_prefix": "grade_geografia_ufrgs",
        "has_fdc": False,
        "curricula_var": "GEOGRAFIA_CURRICULA",
        "default_shift": "bacharelado_diurno",
        "shifts": [
            {"id": "bacharelado_diurno", "key": "trajetoria_geografia_bach_d_ufrgs_v1", "suffix": "bach_d", "label": "Bacharelado (Diurno)", "option_label": "☀️ Bacharelado • Diurno", "defaultMaxStage": 9},
            {"id": "bacharelado_noturno", "key": "trajetoria_geografia_bach_n_ufrgs_v1", "suffix": "bach_n", "label": "Bacharelado (Noturno)", "option_label": "🌙 Bacharelado • Noturno", "defaultMaxStage": 9},
            {"id": "licenciatura_diurno", "key": "trajetoria_geografia_lic_d_ufrgs_v1", "suffix": "lic_d", "label": "Licenciatura (Diurno)", "option_label": "🎓 Licenciatura • Diurno", "defaultMaxStage": 9},
            {"id": "licenciatura_noturno", "key": "trajetoria_geografia_lic_n_ufrgs_v1", "suffix": "lic_n", "label": "Licenciatura (Noturno)", "option_label": "🌙 Licenciatura • Noturno", "defaultMaxStage": 9},
        ],
    },
    {
        "folder": "geografia-ead",
        "course_name": "Geografia – EaD",
        "h1": "Organograma Geografia (EaD)",
        "subtitle": "Geografia — Licenciatura EaD • Catálogo 2026/1",
        "storage_key": "trajetoria_geografia_ead_ufrgs_v1",
        "export_prefix": "grade_geografia_ead_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "geografia-litoral-norte",
        "course_name": "Geografia – Litoral Norte",
        "h1": "Organograma Geografia (CLN)",
        "subtitle": "Geografia — Licenciatura • Litoral Norte 2026/1",
        "storage_key": "trajetoria_geografia_cln_ufrgs_v1",
        "export_prefix": "grade_geografia_cln_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "historia",
        "course_name": "História",
        "h1": "Organograma História",
        "subtitle": None,
        "storage_key": "trajetoria_historia_bach_d_ufrgs_v1",
        "active_shift_key": "trajetoria_historia_active_shift",
        "export_prefix": "grade_historia_ufrgs",
        "has_fdc": False,
        "curricula_var": "HISTORIA_CURRICULA",
        "default_shift": "bacharelado_diurno",
        "shifts": [
            {"id": "bacharelado_diurno", "key": "trajetoria_historia_bach_d_ufrgs_v1", "suffix": "bach_d", "label": "Bacharelado (Diurno)", "option_label": "☀️ Bacharelado • Diurno", "defaultMaxStage": 8},
            {"id": "bacharelado_noturno", "key": "trajetoria_historia_bach_n_ufrgs_v1", "suffix": "bach_n", "label": "Bacharelado (Noturno)", "option_label": "🌙 Bacharelado • Noturno", "defaultMaxStage": 8},
            {"id": "licenciatura_diurno", "key": "trajetoria_historia_lic_d_ufrgs_v1", "suffix": "lic_d", "label": "Licenciatura (Diurno)", "option_label": "🎓 Licenciatura • Diurno", "defaultMaxStage": 10},
            {"id": "licenciatura_noturno", "key": "trajetoria_historia_lic_n_ufrgs_v1", "suffix": "lic_n", "label": "Licenciatura (Noturno)", "option_label": "🌙 Licenciatura • Noturno", "defaultMaxStage": 10},
        ],
    },
    {
        "folder": "historia-da-arte",
        "course_name": "História da Arte",
        "h1": "Organograma História da Arte",
        "subtitle": "História da Arte (Noturno) • Catálogo 2026/1",
        "storage_key": "trajetoria_historia_arte_ufrgs_v1",
        "export_prefix": "grade_historia_arte_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "letras",
        "course_name": "Letras",
        "h1": "Organograma Letras",
        "subtitle": None,
        "storage_key": "trajetoria_letras_lic_portugues_ufrgs_v1",
        "active_shift_key": "trajetoria_letras_active_shift",
        "export_prefix": "grade_letras_ufrgs",
        "has_fdc": False,
        "curricula_var": "LETRAS_CURRICULA",
        "default_shift": "lic_portugues",
        "shifts": [
            {"id": "lic_portugues", "key": "trajetoria_letras_lic_portugues_ufrgs_v1", "suffix": "lic_pt", "label": "Lic. — Língua Portuguesa", "option_label": "🎓 Lic • Português", "defaultMaxStage": 8},
            {"id": "lic_port_ingles", "key": "trajetoria_letras_lic_port_ingles_ufrgs_v1", "suffix": "lic_pt_en", "label": "Lic. — Português / Inglês", "option_label": "🎓 Lic • Port / Inglês", "defaultMaxStage": 9},
            {"id": "lic_port_espanhol", "key": "trajetoria_letras_lic_port_espanhol_ufrgs_v1", "suffix": "lic_pt_es", "label": "Lic. — Português / Espanhol", "option_label": "🎓 Lic • Port / Espanhol", "defaultMaxStage": 9},
            {"id": "lic_port_frances", "key": "trajetoria_letras_lic_port_frances_ufrgs_v1", "suffix": "lic_pt_fr", "label": "Lic. — Português / Francês", "option_label": "🎓 Lic • Port / Francês", "defaultMaxStage": 9},
            {"id": "lic_port_alemao", "key": "trajetoria_letras_lic_port_alemao_ufrgs_v1", "suffix": "lic_pt_de", "label": "Lic. — Português / Alemão", "option_label": "🎓 Lic • Port / Alemão", "defaultMaxStage": 9},
            {"id": "lic_port_italiano", "key": "trajetoria_letras_lic_port_italiano_ufrgs_v1", "suffix": "lic_pt_it", "label": "Lic. — Português / Italiano", "option_label": "🎓 Lic • Port / Italiano", "defaultMaxStage": 9},
            {"id": "lic_port_grego", "key": "trajetoria_letras_lic_port_grego_ufrgs_v1", "suffix": "lic_pt_el", "label": "Lic. — Português / Grego", "option_label": "🎓 Lic • Port / Grego", "defaultMaxStage": 9},
            {"id": "lic_port_latim", "key": "trajetoria_letras_lic_port_latim_ufrgs_v1", "suffix": "lic_pt_la", "label": "Lic. — Português / Latim", "option_label": "🎓 Lic • Port / Latim", "defaultMaxStage": 9},
            {"id": "lic_ingles", "key": "trajetoria_letras_lic_ingles_ufrgs_v1", "suffix": "lic_en", "label": "Lic. — Língua Inglesa", "option_label": "🎓 Lic • Inglês", "defaultMaxStage": 8},
            {"id": "lic_espanhol", "key": "trajetoria_letras_lic_espanhol_ufrgs_v1", "suffix": "lic_es", "label": "Lic. — Língua Espanhola", "option_label": "🎓 Lic • Espanhol", "defaultMaxStage": 8},
            {"id": "lic_frances", "key": "trajetoria_letras_lic_frances_ufrgs_v1", "suffix": "lic_fr", "label": "Lic. — Língua Francesa", "option_label": "🎓 Lic • Francês", "defaultMaxStage": 8},
            {"id": "lic_alemao", "key": "trajetoria_letras_lic_alemao_ufrgs_v1", "suffix": "lic_de", "label": "Lic. — Língua Alemã", "option_label": "🎓 Lic • Alemão", "defaultMaxStage": 8},
            {"id": "lic_italiano", "key": "trajetoria_letras_lic_italiano_ufrgs_v1", "suffix": "lic_it", "label": "Lic. — Língua Italiana", "option_label": "🎓 Lic • Italiano", "defaultMaxStage": 8},
            {"id": "bach_ingles", "key": "trajetoria_letras_bach_ingles_ufrgs_v1", "suffix": "bach_en", "label": "Bach. Tradutor — Português / Inglês", "option_label": "📘 Bach • Trad. Inglês", "defaultMaxStage": 8},
            {"id": "bach_espanhol", "key": "trajetoria_letras_bach_espanhol_ufrgs_v1", "suffix": "bach_es", "label": "Bach. Tradutor — Português / Espanhol", "option_label": "📘 Bach • Trad. Espanhol", "defaultMaxStage": 8},
            {"id": "bach_frances", "key": "trajetoria_letras_bach_frances_ufrgs_v1", "suffix": "bach_fr", "label": "Bach. Tradutor — Português / Francês", "option_label": "📘 Bach • Trad. Francês", "defaultMaxStage": 8},
            {"id": "bach_alemao", "key": "trajetoria_letras_bach_alemao_ufrgs_v1", "suffix": "bach_de", "label": "Bach. Tradutor — Português / Alemão", "option_label": "📘 Bach • Trad. Alemão", "defaultMaxStage": 8},
            {"id": "bach_italiano", "key": "trajetoria_letras_bach_italiano_ufrgs_v1", "suffix": "bach_it", "label": "Bach. Tradutor — Português / Italiano", "option_label": "📘 Bach • Trad. Italiano", "defaultMaxStage": 8},
            {"id": "bach_japones", "key": "trajetoria_letras_bach_japones_ufrgs_v1", "suffix": "bach_ja", "label": "Bach. Tradutor — Português / Japonês", "option_label": "📘 Bach • Trad. Japonês", "defaultMaxStage": 8},
            {"id": "bach_libras", "key": "trajetoria_letras_bach_libras_ufrgs_v1", "suffix": "bach_libras", "label": "Bach. Tradutor/Intérprete — Libras", "option_label": "🤟 Bach • Libras", "defaultMaxStage": 8},
        ],
    },
    {
        "folder": "letras-ingles-ead",
        "course_name": "Letras – Língua Inglesa – EaD",
        "h1": "Organograma Letras Inglês (EaD)",
        "subtitle": "Letras — Língua Inglesa EaD • Catálogo 2026/1",
        "storage_key": "trajetoria_letras_ingles_ead_ufrgs_v1",
        "export_prefix": "grade_letras_ingles_ead_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "museologia",
        "course_name": "Museologia",
        "h1": "Organograma Museologia",
        "subtitle": "Museologia • Catálogo 2026/1",
        "storage_key": "trajetoria_museologia_ufrgs_v1",
        "export_prefix": "grade_museologia_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "pedagogia",
        "course_name": "Pedagogia",
        "h1": "Organograma Pedagogia",
        "subtitle": None,
        "storage_key": "trajetoria_pedagogia_diurno_ufrgs_v1",
        "active_shift_key": "trajetoria_pedagogia_active_shift",
        "export_prefix": "grade_pedagogia_ufrgs",
        "has_fdc": False,
        "curricula_var": "PEDAGOGIA_CURRICULA",
        "default_shift": "diurno",
        "shifts": [
            {"id": "diurno", "key": "trajetoria_pedagogia_diurno_ufrgs_v1", "suffix": "diurno", "label": "Pedagogia (Diurno)", "option_label": "☀️ Diurno (9 etapas)", "defaultMaxStage": 9},
            {"id": "noturno", "key": "trajetoria_pedagogia_noturno_ufrgs_v1", "suffix": "noturno", "label": "Pedagogia (Noturno)", "option_label": "🌙 Noturno (11 etapas)", "defaultMaxStage": 11},
        ],
    },
    {
        "folder": "pedagogia-ead",
        "course_name": "Pedagogia – EaD",
        "h1": "Organograma Pedagogia (EaD)",
        "subtitle": "Pedagogia — Licenciatura EaD • Catálogo 2026/1",
        "storage_key": "trajetoria_pedagogia_ead_ufrgs_v1",
        "export_prefix": "grade_pedagogia_ead_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "pedagogia-litoral-norte",
        "course_name": "Pedagogia – Litoral Norte",
        "h1": "Organograma Pedagogia (CLN)",
        "subtitle": "Pedagogia — Licenciatura • Litoral Norte 2026/1",
        "storage_key": "trajetoria_pedagogia_cln_ufrgs_v1",
        "export_prefix": "grade_pedagogia_cln_ufrgs",
        "has_fdc": False,
    },
    {
        "folder": "psicologia",
        "course_name": "Psicologia",
        "h1": "Organograma Psicologia",
        "subtitle": None,
        "storage_key": "trajetoria_psicologia_diurno_ufrgs_v1",
        "active_shift_key": "trajetoria_psicologia_active_shift",
        "export_prefix": "grade_psicologia_ufrgs",
        "has_fdc": False,
        "curricula_var": "PSICOLOGIA_CURRICULA",
        "default_shift": "diurno",
        "shifts": [
            {"id": "diurno", "key": "trajetoria_psicologia_diurno_ufrgs_v1", "suffix": "diurno", "label": "Psicologia (Diurno)", "option_label": "☀️ Diurno (10 etapas)", "defaultMaxStage": 10},
            {"id": "noturno", "key": "trajetoria_psicologia_noturno_ufrgs_v1", "suffix": "noturno", "label": "Psicologia (Noturno)", "option_label": "🌙 Noturno (12 etapas)", "defaultMaxStage": 12},
        ],
    },
    {
        "folder": "servico-social",
        "course_name": "Serviço Social",
        "h1": "Organograma Serviço Social",
        "subtitle": "Serviço Social (Noturno) • Catálogo 2026/1",
        "storage_key": "trajetoria_servico_social_ufrgs_v1",
        "export_prefix": "grade_servico_social_ufrgs",
        "has_fdc": False,
    },
]


def inspect_curriculum_metrics(folder: str, default_shift: str | None) -> tuple[int, int, int, int, int]:
    """Return (obrig, ele, total, default_max_stage, overall_max_stage) from curriculum_data.json."""
    data = json.loads((DIST_DIR / folder / "curriculum_data.json").read_text(encoding="utf-8"))
    if default_shift and default_shift in data:
        primary = data[default_shift]
        all_tracks = list(data.values())
    else:
        primary = data
        all_tracks = [data]

    stats = primary.get("estatisticas_nominais", {})
    obrig = int(stats.get("creditos_obrigatorios", 0))
    ele = int(stats.get("creditos_eletivos", 0))
    total = int(stats.get("creditos_totais_diplomacao", obrig + ele))

    def track_max_stage(tr: dict[str, Any]) -> int:
        if tr.get("maxStage"):
            return int(tr["maxStage"])
        stages = [
            int(d["etapa_sugerida"])
            for d in tr.get("disciplinas", {}).values()
            if d.get("etapa_sugerida")
        ]
        return max(stages) if stages else 10

    default_max = track_max_stage(primary)
    overall_max = max(track_max_stage(tr) for tr in all_tracks)
    return obrig, ele, total, default_max, overall_max


def build_stage_chips_html(overall_max: int) -> str:
    lines = [
        '            <button type="button" class="stage-chip active" data-stage="all" title="Mostrar todas as disciplinas normalmente">',
        '              <span class="stage-chip-label">Todos</span>',
        '            </button>',
    ]
    for st in range(1, overall_max + 1):
        lines.extend([
            f'            <button type="button" class="stage-chip" data-stage="{st}" title="Destacar disciplinas originais do {st}º Semestre">',
            f'              <span class="stage-chip-dot dot-stage-{st}"></span>',
            f'              <span class="stage-chip-label">{st}º</span>',
            '            </button>',
        ])
    lines.extend([
        '            <button type="button" class="stage-chip" data-stage="elet" title="Destacar disciplinas Eletivas / Sem etapa fixa">',
        '              <span class="stage-chip-dot dot-stage-elet"></span>',
        '              <span class="stage-chip-label">Elet</span>',
        '            </button>',
    ])
    return "\n".join(lines)


def build_course_config_js(spec: dict[str, Any], default_max_stage: int) -> str:
    shifts = spec.get("shifts")
    if shifts:
        shift_entries = []
        for s in shifts:
            shift_entries.append(
                f"    {s['id']}: {{\n"
                f"      key: '{s['key']}',\n"
                f"      suffix: '{s['suffix']}',\n"
                f"      label: '{s['label']}',\n"
                f"      defaultMaxStage: {s['defaultMaxStage']}\n"
                f"    }}"
            )
        shifts_js = "{\n" + ",\n".join(shift_entries) + "\n  }"
        default_shift = spec["default_shift"]
        active_key = f"'{spec['active_shift_key']}'"
    else:
        shifts_js = (
            "{\n"
            f"    default: {{\n"
            f"      key: '{spec['storage_key']}',\n"
            f"      suffix: 'ufrgs',\n"
            f"      label: '{spec['course_name']}',\n"
            f"      defaultMaxStage: {default_max_stage}\n"
            f"    }}\n"
            "  }"
        )
        default_shift = "default"
        active_key = "null"

    return (
        f"  const SHIFT_CONFIG = {shifts_js};\n"
        f"  const DEFAULT_SHIFT = '{default_shift}';\n"
        f"  const ACTIVE_SHIFT_KEY = {active_key};"
    )


def render_course(
    spec: dict[str, Any],
    css_tpl: str,
    html_tpl: str,
    js_tpl: str,
) -> None:
    folder = spec["folder"]
    target_dir = DIST_DIR / folder
    obrig, ele, total, default_max, overall_max = inspect_curriculum_metrics(
        folder, spec.get("default_shift")
    )

    # 1. styles.css (identical canonical stylesheet across all 16 courses)
    (target_dir / "styles.css").write_text(css_tpl, encoding="utf-8", newline="\n")

    # 2. organograma.html
    if spec.get("shifts"):
        opts = "\n".join(
            f'                <option value="{s["id"]}">{s["option_label"]}</option>'
            for s in spec["shifts"]
        )
        subtitle_or_shift = (
            '<div class="shift-selector-wrapper">\n'
            f'              <select id="shift-select" class="shift-select" aria-label="Selecionar turno ou habilitação de {spec["course_name"]}" title="Alternar turno ou habilitação">\n'
            f"{opts}\n"
            "              </select>\n"
            "            </div>"
        )
    else:
        subtitle_or_shift = f'<p class="subtitle">{spec["subtitle"]}</p>'

    if spec["has_fdc"]:
        fdc_pills_class = " has-fdc"
        fdc_pill_html = (
            '              <div class="credit-pill pill-fdc" title="Créditos de FDC Concluídos">\n'
            '                <span class="pill-dot dot-fdc"></span>\n'
            '                <span class="pill-lbl">FDC:</span>\n'
            '                <span class="pill-val" id="stat-done-fdc">0 cr</span>\n'
            '              </div>\n'
        )
        chips_html = "\n".join(
            f'            <button type="button" class="fdc-chip{" active" if idx == 0 else ""}" data-fdc="{fid}" title="{lbl}">{lbl}</button>'
            for idx, (fid, lbl) in enumerate(spec["fdc_chips"])
        )
        fdc_selector_html = (
            '      <!-- BLOCO 1.5: SELETOR DE ÊNFASE / FDC -->\n'
            '      <div class="sidebar-block fdc-selector-section" id="fdc-selector-section">\n'
            '        <div class="sidebar-label">Ênfase / FDC:</div>\n'
            '        <div class="fdc-chips-group" id="fdc-chips-group" role="tablist" aria-label="Selecionar Formação Diversificada Complementar">\n'
            f"{chips_html}\n"
            "        </div>\n"
            "      </div>\n\n"
        )
        tracker_obrig_title = "Obrigatórios + FDC" if not spec.get("shifts") else "Créditos Obrigatórios"
    else:
        fdc_pills_class = ""
        fdc_pill_html = ""
        fdc_selector_html = ""
        tracker_obrig_title = "Créditos Obrigatórios"

    html = html_tpl
    replacements = {
        "{{PAGE_TITLE}}": f"Organograma Interativo | {spec['course_name']} UFRGS",
        "{{H1_TITLE}}": spec["h1"],
        "{{SUBTITLE_OR_SHIFT_HTML}}": subtitle_or_shift,
        "{{TRACKER_OBRIG_TITLE}}": tracker_obrig_title,
        "{{TARGET_OBRIG}}": str(obrig),
        "{{TARGET_ELE}}": str(ele),
        "{{TARGET_TOTAL}}": str(total),
        "{{MAX_STAGE}}": str(default_max),
        "{{FDC_PILLS_CLASS}}": fdc_pills_class,
        "{{FDC_PILL_HTML}}": fdc_pill_html,
        "{{FDC_SELECTOR_HTML}}": fdc_selector_html,
        "{{STAGE_CHIPS_HTML}}": build_stage_chips_html(overall_max),
    }
    for k, v in replacements.items():
        html = html.replace(k, v)
    (target_dir / "organograma.html").write_text(html, encoding="utf-8", newline="\n")

    # 3. app.js
    if spec.get("shifts"):
        export_pattern = f"{spec['export_prefix']}_${{shiftSuffix}}_ufrgs_${{dateStr}}"
    else:
        export_pattern = f"{spec['export_prefix']}_${{dateStr}}"

    js = js_tpl
    js_replacements = {
        "{{COURSE_NAME}}": spec["course_name"],
        "{{COURSE_CONFIG_BLOCK}}": build_course_config_js(spec, default_max),
        "{{CURRICULA_VAR}}": spec.get("curricula_var", "CURRICULUM_DATA"),
        "{{APP_ID}}": spec["storage_key"],
        "{{EXPORT_FILE_PATTERN}}": export_pattern,
    }
    for k, v in js_replacements.items():
        js = js.replace(k, v)

    # Guard against any unreplaced template tokens
    assert "{{" not in js and "{{" not in html, f"[{folder}] Unreplaced template token found!"
    (target_dir / "app.js").write_text(js, encoding="utf-8", newline="\n")
    print(f"[SYNCED] {folder:36} | obrig={obrig:3} ele={ele:2} tot={total:3} maxStg={default_max:2}/{overall_max:2} fdc={spec['has_fdc']}")


def main() -> None:
    css_tpl = (CANON_DIR / "styles.css").read_text(encoding="utf-8")
    html_tpl = (CANON_DIR / "organograma.html").read_text(encoding="utf-8")
    js_tpl = (CANON_DIR / "app.js").read_text(encoding="utf-8")

    for spec in COURSES_MANIFEST:
        render_course(spec, css_tpl, html_tpl, js_tpl)

    print(f"\nALL {len(COURSES_MANIFEST)} SIMULATORS SYNCHRONIZED FROM dev_tests/canonical/.")


if __name__ == "__main__":
    main()
