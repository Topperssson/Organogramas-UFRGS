"""Generate batch-4 official UFRGS curriculum datasets from live plone.php endpoints.

Produces `curriculum_data.json` and `curriculum_data.js` for 14 new simulators
(29 live tracks across BICT CLN, Ciências Exatas e da Natureza, and Artes,
Arquitetura e Design):
  Single-track (8):
    1. ciencia-tecnologia-litoral-norte (1332/180/1)
    2. estatistica (327/40/125)
    3. geologia (332/83/241)
    4. computacao-robotica-educativa (1835/203/2)
    5. arquitetura-urbanismo (300/32/75)
    6. danca (805/151/1)
    7. design-produto (1481/184/1)
    8. design-visual (1482/185/1)
  Multi-track (6):
    9. fisica-bacharelado (330/163/1, 330/166/1)
   10. fisica-licenciatura (1764/198/1, 1764/199/1)
   11. quimica (343/50/351, 343/116/323, 343/127/349, 343/155/2)
   12. artes-visuais (303/140/1, 303/141/1)
   13. musica (338/91/275, 338/49/{147,149,151,156,158,352})
   14. teatro (302/92/270, 302/34/{78,82,84})
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

import requests
from bs4 import BeautifulSoup

sys.path.insert(0, str(Path(__file__).resolve().parent))
from generate_batch2_curricula import (
    DIST_DIR,
    MOJIBAKE_RE,
    entries_to_disciplinas,
    fetch_html,
    fetch_periodicity_map,
    parse_moldura_metadata,
    parse_sem_quebra_sections,
    scrape_single_track,
    title_case_pt,
    validate_dag_and_credits,
    write_single_track_bundle,
)

SINGLE_TRACK_BATCH4: list[dict[str, Any]] = [
    {
        "folder": "ciencia-tecnologia-litoral-norte",
        "curso_nome": "Interdisciplinar em Ciência e Tecnologia",
        "prefix": "BICT",
        "curso": 1332,
        "habilitacao": 180,
        "curriculo": 1,
    },
    {
        "folder": "estatistica",
        "curso_nome": "Estatística",
        "prefix": "EST",
        "curso": 327,
        "habilitacao": 40,
        "curriculo": 125,
    },
    {
        "folder": "geologia",
        "curso_nome": "Geologia",
        "prefix": "GEO",
        "curso": 332,
        "habilitacao": 83,
        "curriculo": 241,
    },
    {
        "folder": "computacao-robotica-educativa",
        "curso_nome": "Computação e Robótica Educativa",
        "prefix": "CRE",
        "curso": 1835,
        "habilitacao": 203,
        "curriculo": 2,
    },
    {
        "folder": "arquitetura-urbanismo",
        "curso_nome": "Arquitetura e Urbanismo",
        "prefix": "ARQ",
        "curso": 300,
        "habilitacao": 32,
        "curriculo": 75,
    },
    {
        "folder": "danca",
        "curso_nome": "Dança",
        "prefix": "DAN",
        "curso": 805,
        "habilitacao": 151,
        "curriculo": 1,
    },
    {
        "folder": "design-produto",
        "curso_nome": "Design de Produto",
        "prefix": "DPR",
        "curso": 1481,
        "habilitacao": 184,
        "curriculo": 1,
    },
    {
        "folder": "design-visual",
        "curso_nome": "Design Visual",
        "prefix": "DVI",
        "curso": 1482,
        "habilitacao": 185,
        "curriculo": 1,
    },
]

MULTI_TRACK_BATCH4: list[dict[str, Any]] = [
    {
        "folder": "fisica-bacharelado",
        "var_name": "FISICA_BACH_CURRICULA",
        "default_shift": "fisica",
        "tracks": [
            {
                "shift": "fisica",
                "label": "Bacharelado em Física",
                "curso_nome": "Física — Bacharelado",
                "prefix": "FIS",
                "curso": 330,
                "habilitacao": 163,
                "curriculo": 1,
            },
            {
                "shift": "astrofisica",
                "label": "Bacharelado em Física: Astrofísica",
                "curso_nome": "Física: Astrofísica — Bacharelado",
                "prefix": "AST",
                "curso": 330,
                "habilitacao": 166,
                "curriculo": 1,
            },
        ],
    },
    {
        "folder": "fisica-licenciatura",
        "var_name": "FISICA_LIC_CURRICULA",
        "default_shift": "diurno",
        "tracks": [
            {
                "shift": "diurno",
                "label": "Licenciatura em Física (Diurno)",
                "curso_nome": "Física — Licenciatura",
                "prefix": "FLI",
                "curso": 1764,
                "habilitacao": 198,
                "curriculo": 1,
            },
            {
                "shift": "noturno",
                "label": "Licenciatura em Física (Noturno)",
                "curso_nome": "Física — Licenciatura Noturno",
                "prefix": "FLN",
                "curso": 1764,
                "habilitacao": 199,
                "curriculo": 1,
            },
        ],
    },
    {
        "folder": "quimica",
        "var_name": "QUIMICA_CURRICULA",
        "default_shift": "bacharelado",
        "tracks": [
            {
                "shift": "bacharelado",
                "label": "Bacharelado em Química",
                "curso_nome": "Química — Bacharelado",
                "prefix": "QUI",
                "curso": 343,
                "habilitacao": 50,
                "curriculo": 351,
            },
            {
                "shift": "lic_noturno",
                "label": "Licenciatura em Química (Noturno)",
                "curso_nome": "Química — Licenciatura Noturno",
                "prefix": "QLN",
                "curso": 343,
                "habilitacao": 116,
                "curriculo": 323,
            },
            {
                "shift": "industrial_diurno",
                "label": "Química Industrial (Diurno)",
                "curso_nome": "Química Industrial",
                "prefix": "QID",
                "curso": 343,
                "habilitacao": 127,
                "curriculo": 349,
            },
            {
                "shift": "industrial_noturno",
                "label": "Química Industrial (Noturno)",
                "curso_nome": "Química Industrial Noturno",
                "prefix": "QIN",
                "curso": 343,
                "habilitacao": 155,
                "curriculo": 2,
            },
        ],
    },
    {
        "folder": "artes-visuais",
        "var_name": "ARTES_VISUAIS_CURRICULA",
        "default_shift": "bacharelado",
        "tracks": [
            {
                "shift": "bacharelado",
                "label": "Bacharelado em Artes Visuais",
                "curso_nome": "Artes Visuais — Bacharelado",
                "prefix": "AVB",
                "curso": 303,
                "habilitacao": 140,
                "curriculo": 1,
            },
            {
                "shift": "licenciatura",
                "label": "Licenciatura em Artes Visuais",
                "curso_nome": "Artes Visuais — Licenciatura",
                "prefix": "AVL",
                "curso": 303,
                "habilitacao": 141,
                "curriculo": 1,
                "balance_alternatives": True,
            },
        ],
    },
    {
        "folder": "musica",
        "var_name": "MUSICA_CURRICULA",
        "default_shift": "licenciatura",
        "tracks": [
            {
                "shift": "licenciatura",
                "label": "Licenciatura em Música",
                "curso_nome": "Música — Licenciatura",
                "prefix": "MUS",
                "curso": 338,
                "habilitacao": 91,
                "curriculo": 275,
            },
            {
                "shift": "canto",
                "label": "Bacharelado — Canto",
                "curso_nome": "Música — Canto",
                "prefix": "MUC",
                "curso": 338,
                "habilitacao": 49,
                "curriculo": 147,
            },
            {
                "shift": "composicao",
                "label": "Bacharelado — Composição",
                "curso_nome": "Música — Composição",
                "prefix": "MUO",
                "curso": 338,
                "habilitacao": 49,
                "curriculo": 149,
            },
            {
                "shift": "cordas_sopros",
                "label": "Bacharelado — Cordas ou Sopros",
                "curso_nome": "Música — Cordas ou Sopros",
                "prefix": "MUSC",
                "curso": 338,
                "habilitacao": 49,
                "curriculo": 151,
            },
            {
                "shift": "regencia_coral",
                "label": "Bacharelado — Regência Coral",
                "curso_nome": "Música — Regência Coral",
                "prefix": "MUR",
                "curso": 338,
                "habilitacao": 49,
                "curriculo": 156,
            },
            {
                "shift": "teclado",
                "label": "Bacharelado — Teclado",
                "curso_nome": "Música — Teclado",
                "prefix": "MUT",
                "curso": 338,
                "habilitacao": 49,
                "curriculo": 158,
            },
            {
                "shift": "musica_popular",
                "label": "Bacharelado — Música Popular",
                "curso_nome": "Música — Música Popular",
                "prefix": "MUP",
                "curso": 338,
                "habilitacao": 49,
                "curriculo": 352,
            },
        ],
    },
    {
        "folder": "teatro",
        "var_name": "TEATRO_CURRICULA",
        "default_shift": "licenciatura",
        "tracks": [
            {
                "shift": "licenciatura",
                "label": "Licenciatura em Teatro",
                "curso_nome": "Teatro — Licenciatura",
                "prefix": "TEA",
                "curso": 302,
                "habilitacao": 92,
                "curriculo": 270,
            },
            {
                "shift": "direcao",
                "label": "Bacharelado — Direção Teatral",
                "curso_nome": "Teatro — Direção Teatral",
                "prefix": "TED",
                "curso": 302,
                "habilitacao": 34,
                "curriculo": 78,
            },
            {
                "shift": "interpretacao",
                "label": "Bacharelado — Interpretação Teatral",
                "curso_nome": "Teatro — Interpretação Teatral",
                "prefix": "TEI",
                "curso": 302,
                "habilitacao": 34,
                "curriculo": 82,
            },
            {
                "shift": "escrita",
                "label": "Bacharelado — Escrita Dramatúrgica",
                "curso_nome": "Teatro — Escrita Dramatúrgica",
                "prefix": "TEE",
                "curso": 302,
                "habilitacao": 34,
                "curriculo": 84,
            },
        ],
    },
]


def balance_alternative_group_credits(
    soup: BeautifulSoup,
    disciplinas: dict[str, dict[str, Any]],
    target_obrig_credits: int,
) -> None:
    """Swap variable-credit alternative defaults when first-N selection misses nominal credits."""
    current = sum(d["creditos"] for d in disciplinas.values() if d["tipo"] == "obrigatoria")
    delta = target_obrig_credits - current
    if delta == 0:
        return

    groups: list[list[str]] = []
    for tr in soup.find_all("tr"):
        if "Grupo de Alternativas" in tr.get_text(" ", strip=True):
            codes: list[str] = []
            nxt = tr.find_next_sibling("tr")
            while nxt:
                tds = nxt.find_all("td")
                if len(tds) >= 6 and tds[2].get_text(strip=True) == "Alternativa":
                    code = tds[0].get_text(strip=True)
                    if code in disciplinas:
                        codes.append(code)
                    nxt = nxt.find_next_sibling("tr")
                else:
                    break
            if len(codes) > 2:
                groups.append(codes)

    # First try a single swap matching delta exactly
    for codes in groups:
        ob = [disciplinas[c] for c in codes if disciplinas[c]["tipo"] == "obrigatoria"]
        el = [disciplinas[c] for c in codes if disciplinas[c]["tipo"] == "eletiva"]
        for a in ob:
            for b in el:
                if b["creditos"] - a["creditos"] == delta:
                    b["tipo"] = "obrigatoria"
                    b["etapa_sugerida"] = a["etapa_sugerida"]
                    a["tipo"] = "eletiva"
                    a["etapa_sugerida"] = None
                    return

    # Otherwise greedily reduce |delta| using same-group swaps
    while delta != 0:
        progressed = False
        for codes in groups:
            ob = [disciplinas[c] for c in codes if disciplinas[c]["tipo"] == "obrigatoria"]
            el = [disciplinas[c] for c in codes if disciplinas[c]["tipo"] == "eletiva"]
            best = None
            best_rem = abs(delta)
            for a in ob:
                for b in el:
                    diff = b["creditos"] - a["creditos"]
                    if abs(delta - diff) < best_rem:
                        best_rem = abs(delta - diff)
                        best = (a, b, diff)
            if best:
                a, b, diff = best
                b["tipo"] = "obrigatoria"
                b["etapa_sugerida"] = a["etapa_sugerida"]
                a["tipo"] = "eletiva"
                a["etapa_sugerida"] = None
                delta -= diff
                progressed = True
                break
        if not progressed:
            break


def scrape_track_with_optional_balance(
    spec: dict[str, Any],
    session: requests.Session,
) -> dict[str, Any]:
    """Scrape one track; balance variable-credit alternative groups if requested."""
    if not spec.get("balance_alternatives"):
        return scrape_single_track(spec, session)

    html = fetch_html(
        {
            "r": "relatorio",
            "curso": spec["curso"],
            "habilitacao": spec["habilitacao"],
            "curriculo": spec["curriculo"],
        },
        session,
    )
    soup = BeautifulSoup(html, "lxml")
    meta, stats = parse_moldura_metadata(soup)
    periodicity_map = fetch_periodicity_map(
        spec["curso"], spec["habilitacao"], spec["curriculo"], session
    )
    sections = soup.find_all("div", class_="sem-quebra")
    entries, synthetic_by_title = parse_sem_quebra_sections(
        sections, spec["prefix"], set()
    )
    disciplinas = entries_to_disciplinas(entries, periodicity_map, synthetic_by_title)
    balance_alternative_group_credits(soup, disciplinas, stats["creditos_obrigatorios"])

    obrig_sum = validate_dag_and_credits(
        spec["curso_nome"], disciplinas, stats["creditos_obrigatorios"]
    )
    stages = [d["etapa_sugerida"] for d in disciplinas.values() if d["etapa_sugerida"]]
    max_stage = max(stages) if stages else 8
    print(
        f"[OK] {spec['curso_nome']} ({spec['curso']}/{spec['habilitacao']}/{spec['curriculo']}): "
        f"{len(disciplinas)} courses | obrig {obrig_sum}/{stats['creditos_obrigatorios']} cr | "
        f"elet {stats['creditos_eletivos']} cr | total {stats['creditos_totais_diplomacao']} cr | "
        f"maxStage {max_stage}"
    )

    return {
        "curso": spec["curso_nome"],
        "codigo": spec["curso"],
        "habilitacao": spec["habilitacao"],
        "curriculo": spec["curriculo"],
        "habilitacao_nome": title_case_pt(meta["habilitacao"]),
        "instituicao": "UFRGS",
        "versao_catalogo": "2026/1",
        "estatisticas_nominais": stats,
        "disciplinas": disciplinas,
    }


def scrape_multi_track_entry(
    spec: dict[str, Any],
    session: requests.Session,
) -> dict[str, Any]:
    """Scrape a multi-track entry formatted for canonical shift/track switcher."""
    base = scrape_track_with_optional_balance(spec, session)
    stats = base["estatisticas_nominais"]
    discs = base["disciplinas"]
    stages = [d["etapa_sugerida"] for d in discs.values() if d["etapa_sugerida"]]
    max_stage = max(stages) if stages else 8

    return {
        "label": spec["label"],
        "shift": spec["shift"],
        "curso": spec["curso_nome"],
        "codigo": spec["curso"],
        "habilitacao": spec["habilitacao"],
        "curriculo": spec["curriculo"],
        "instituicao": "UFRGS",
        "versao_catalogo": "2026/1",
        "totalMandatoryCredits": stats["creditos_obrigatorios"],
        "totalElectiveCredits": stats["creditos_eletivos"],
        "totalTargetCredits": stats["creditos_totais_diplomacao"],
        "maxStage": max_stage,
        "hasFdc": False,
        "estatisticas_nominais": stats,
        "disciplinas": discs,
    }


def write_multi_track_bundle(
    folder: str,
    var_name: str,
    default_shift: str,
    payload: dict[str, Any],
) -> None:
    """Write UTF-8 without BOM curriculum_data.json and curriculum_data.js for multi-track."""
    target_dir = DIST_DIR / folder
    target_dir.mkdir(parents=True, exist_ok=True)

    json_str = json.dumps(payload, ensure_ascii=False, indent=2)
    if MOJIBAKE_RE.search(json_str):
        raise AssertionError(f"[{folder}] Mojibake detected in serialized JSON")

    (target_dir / "curriculum_data.json").write_text(
        json_str + "\n", encoding="utf-8", newline="\n"
    )

    js_str = (
        f"var {var_name} = {json_str};\n"
        f"var CURRICULUM_DATA = {var_name}.{default_shift};\n\n"
        "if (typeof globalThis !== 'undefined') {\n"
        f"  globalThis.{var_name} = {var_name};\n"
        "  globalThis.CURRICULUM_DATA = CURRICULUM_DATA;\n"
        "}\n"
        "if (typeof module !== 'undefined' && module.exports) {\n"
        f"  module.exports = {{ {var_name}, CURRICULUM_DATA }};\n"
        "}\n"
    )
    (target_dir / "curriculum_data.js").write_text(js_str, encoding="utf-8", newline="\n")


def main() -> None:
    session = requests.Session()
    session.headers.update({"User-Agent": "Organogramas-UFRGS-Scraper/2.0"})

    for spec in SINGLE_TRACK_BATCH4:
        payload = scrape_single_track(spec, session)
        write_single_track_bundle(spec["folder"], payload)

    for group in MULTI_TRACK_BATCH4:
        multi_payload: dict[str, Any] = {}
        for tspec in group["tracks"]:
            multi_payload[tspec["shift"]] = scrape_multi_track_entry(tspec, session)
        write_multi_track_bundle(
            group["folder"], group["var_name"], group["default_shift"], multi_payload
        )

    print("\nALL 14 BATCH-4 CURRICULA (29 TRACKS) GENERATED AND SELF-VERIFIED SUCCESSFULLY.")


if __name__ == "__main__":
    main()
