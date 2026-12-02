"""Generate batch-5 official UFRGS curriculum datasets from live plone.php endpoints.

Produces `curriculum_data.json` and `curriculum_data.js` for 27 new simulators
(31 live tracks across Economia, Gestão e Negócios and Ciências da Saúde,
Biológicas e Agrárias):
  Single-track (23):
    Economia, Gestão e Negócios (7):
      1. administracao-publica-social (1350/182/1)
      2. ciencias-atuariais (306/53/169)
      3. ciencias-contabeis (308/55/172)
      4. cooperativismo (2027/213/1)
      5. gestao-publica-litoral-norte (1549/189/1)
      6. politicas-publicas (914/162/1)
      7. relacoes-internacionais (357/130/1)
    Ciências da Saúde, Biológicas e Agrárias (16):
      8. agronomia (299/31/76)
      9. desenvolvimento-rural (1289/178/1)
     10. biomedicina (361/131/1)
     11. ciencias-biologicas-bacharelado (307/37/123)
     12. ciencias-biologicas-marinha (1880/205/2)
     13. ciencias-biologicas-licenciatura (1680/197/1)
     14. ciencias-biologicas-licenciatura-ead (1819/201/1)
     15. enfermagem (315/66/202)
     16. farmacia (328/82/241)
     17. fisioterapia (812/153/1)
     18. fonoaudiologia (730/146/1)
     19. medicina (336/117/328)
     20. medicina-veterinaria (337/118/330)
     21. nutricao (339/119/330)
     22. saude-coletiva (806/152/1)
     23. zootecnia (1071/172/1)
  Multi-track (4):
    24. administracao (298/1/25, 298/2/20)
    25. biotecnologia (910/159/1, 910/160/1)
    26. educacao-fisica (314/209/1, 314/208/1)
    27. odontologia (340/120/333, 340/169/1)
"""

from __future__ import annotations

import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any

import requests
from bs4 import BeautifulSoup

sys.path.insert(0, str(Path(__file__).resolve().parent))
from generate_batch2_curricula import (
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
from generate_batch4_curricula import (
    balance_alternative_group_credits,
    write_multi_track_bundle,
)

SINGLE_TRACK_BATCH5: list[dict[str, Any]] = [
    # Economia, Gestão e Negócios (7 single-track)
    {
        "folder": "administracao-publica-social",
        "curso_nome": "Administração Pública e Social",
        "prefix": "APS",
        "curso": 1350,
        "habilitacao": 182,
        "curriculo": 1,
    },
    {
        "folder": "ciencias-atuariais",
        "curso_nome": "Ciências Atuariais",
        "prefix": "ATU",
        "curso": 306,
        "habilitacao": 53,
        "curriculo": 169,
    },
    {
        "folder": "ciencias-contabeis",
        "curso_nome": "Ciências Contábeis",
        "prefix": "CON",
        "curso": 308,
        "habilitacao": 55,
        "curriculo": 172,
    },
    {
        "folder": "cooperativismo",
        "curso_nome": "Cooperativismo",
        "prefix": "COO",
        "curso": 2027,
        "habilitacao": 213,
        "curriculo": 1,
    },
    {
        "folder": "gestao-publica-litoral-norte",
        "curso_nome": "Gestão Pública e Desenvolvimento Regional",
        "prefix": "GPL",
        "curso": 1549,
        "habilitacao": 189,
        "curriculo": 1,
    },
    {
        "folder": "politicas-publicas",
        "curso_nome": "Políticas Públicas",
        "prefix": "PPB",
        "curso": 914,
        "habilitacao": 162,
        "curriculo": 1,
    },
    {
        "folder": "relacoes-internacionais",
        "curso_nome": "Relações Internacionais",
        "prefix": "RIN",
        "curso": 357,
        "habilitacao": 130,
        "curriculo": 1,
    },
    # Ciências da Saúde, Biológicas e Agrárias (16 single-track)
    {
        "folder": "agronomia",
        "curso_nome": "Agronomia",
        "prefix": "AGR",
        "curso": 299,
        "habilitacao": 31,
        "curriculo": 76,
        "first_emphasis_only": True,
        "balance_alternatives": True,
    },
    {
        "folder": "desenvolvimento-rural",
        "curso_nome": "Bacharelado em Desenvolvimento Rural",
        "prefix": "DRU",
        "curso": 1289,
        "habilitacao": 178,
        "curriculo": 1,
    },
    {
        "folder": "biomedicina",
        "curso_nome": "Biomedicina",
        "prefix": "BMD",
        "curso": 361,
        "habilitacao": 131,
        "curriculo": 1,
    },
    {
        "folder": "ciencias-biologicas-bacharelado",
        "curso_nome": "Ciências Biológicas – Bacharelado",
        "prefix": "CBB",
        "curso": 307,
        "habilitacao": 37,
        "curriculo": 123,
    },
    {
        "folder": "ciencias-biologicas-marinha",
        "curso_nome": "Ciências Biológicas – Biologia Marinha",
        "prefix": "CBM",
        "curso": 1880,
        "habilitacao": 205,
        "curriculo": 2,
    },
    {
        "folder": "ciencias-biologicas-licenciatura",
        "curso_nome": "Ciências Biológicas – Licenciatura",
        "prefix": "CBL",
        "curso": 1680,
        "habilitacao": 197,
        "curriculo": 1,
    },
    {
        "folder": "ciencias-biologicas-licenciatura-ead",
        "curso_nome": "Ciências Biológicas – Licenciatura EaD",
        "prefix": "CBE",
        "curso": 1819,
        "habilitacao": 201,
        "curriculo": 1,
    },
    {
        "folder": "enfermagem",
        "curso_nome": "Enfermagem",
        "prefix": "ENF",
        "curso": 315,
        "habilitacao": 66,
        "curriculo": 202,
    },
    {
        "folder": "farmacia",
        "curso_nome": "Farmácia",
        "prefix": "FAR",
        "curso": 328,
        "habilitacao": 82,
        "curriculo": 241,
        "single_active_alt_group": True,
        "balance_alternatives": True,
    },
    {
        "folder": "fisioterapia",
        "curso_nome": "Fisioterapia",
        "prefix": "FIS",
        "curso": 812,
        "habilitacao": 153,
        "curriculo": 1,
    },
    {
        "folder": "fonoaudiologia",
        "curso_nome": "Fonoaudiologia",
        "prefix": "FON",
        "curso": 730,
        "habilitacao": 146,
        "curriculo": 1,
    },
    {
        "folder": "medicina",
        "curso_nome": "Medicina",
        "prefix": "MED",
        "curso": 336,
        "habilitacao": 117,
        "curriculo": 328,
    },
    {
        "folder": "medicina-veterinaria",
        "curso_nome": "Medicina Veterinária",
        "prefix": "VET",
        "curso": 337,
        "habilitacao": 118,
        "curriculo": 330,
    },
    {
        "folder": "nutricao",
        "curso_nome": "Nutrição",
        "prefix": "NUT",
        "curso": 339,
        "habilitacao": 119,
        "curriculo": 330,
    },
    {
        "folder": "saude-coletiva",
        "curso_nome": "Saúde Coletiva",
        "prefix": "SCO",
        "curso": 806,
        "habilitacao": 152,
        "curriculo": 1,
    },
    {
        "folder": "zootecnia",
        "curso_nome": "Zootecnia",
        "prefix": "ZOO",
        "curso": 1071,
        "habilitacao": 172,
        "curriculo": 1,
    },
]

MULTI_TRACK_BATCH5: list[dict[str, Any]] = [
    {
        "folder": "administracao",
        "var_name": "ADMINISTRACAO_CURRICULA",
        "default_shift": "diurno",
        "tracks": [
            {
                "shift": "diurno",
                "label": "Administração (Diurno)",
                "curso_nome": "Administração (Diurno)",
                "prefix": "ADM",
                "curso": 298,
                "habilitacao": 1,
                "curriculo": 25,
            },
            {
                "shift": "noturno",
                "label": "Administração (Noturno)",
                "curso_nome": "Administração (Noturno)",
                "prefix": "ADN",
                "curso": 298,
                "habilitacao": 2,
                "curriculo": 20,
            },
        ],
    },
    {
        "folder": "biotecnologia",
        "var_name": "BIOTECNOLOGIA_CURRICULA",
        "default_shift": "molecular",
        "tracks": [
            {
                "shift": "molecular",
                "label": "Biotecnologia Molecular",
                "curso_nome": "Biotecnologia — Biotecnologia Molecular",
                "prefix": "BTM",
                "curso": 910,
                "habilitacao": 159,
                "curriculo": 1,
                "balance_alternatives": True,
            },
            {
                "shift": "bioinformatica",
                "label": "Bioinformática",
                "curso_nome": "Biotecnologia — Bioinformática",
                "prefix": "BTI",
                "curso": 910,
                "habilitacao": 160,
                "curriculo": 1,
            },
        ],
    },
    {
        "folder": "educacao-fisica",
        "var_name": "EDUCACAO_FISICA_CURRICULA",
        "default_shift": "bacharelado",
        "tracks": [
            {
                "shift": "bacharelado",
                "label": "Bacharelado em Educação Física (BEF)",
                "curso_nome": "Educação Física — Bacharelado",
                "prefix": "EFB",
                "curso": 314,
                "habilitacao": 209,
                "curriculo": 1,
            },
            {
                "shift": "licenciatura",
                "label": "Licenciatura em Educação Física (LEF)",
                "curso_nome": "Educação Física — Licenciatura",
                "prefix": "EFL",
                "curso": 314,
                "habilitacao": 208,
                "curriculo": 1,
            },
        ],
    },
    {
        "folder": "odontologia",
        "var_name": "ODONTOLOGIA_CURRICULA",
        "default_shift": "diurno",
        "tracks": [
            {
                "shift": "diurno",
                "label": "Odontologia (Diurno)",
                "curso_nome": "Odontologia (Diurno)",
                "prefix": "ODD",
                "curso": 340,
                "habilitacao": 120,
                "curriculo": 333,
            },
            {
                "shift": "noturno",
                "label": "Odontologia (Noturno)",
                "curso_nome": "Odontologia (Noturno)",
                "prefix": "ODN",
                "curso": 340,
                "habilitacao": 169,
                "curriculo": 1,
            },
        ],
    },
]


def demote_secondary_alt_groups(
    soup: BeautifulSoup,
    disciplinas: dict[str, dict[str, Any]],
) -> None:
    """Keep only the first emphasis Grupo de Alternativas promoted as obrigatoria."""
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
            if codes:
                groups.append(codes)

    if len(groups) <= 1:
        return

    keep_codes = set(groups[0])
    for extra_group in groups[1:]:
        for code in extra_group:
            if code not in keep_codes and disciplinas[code]["tipo"] == "obrigatoria":
                disciplinas[code]["tipo"] = "eletiva"
                disciplinas[code]["etapa_sugerida"] = None


def scrape_batch5_track(
    spec: dict[str, Any],
    session: requests.Session,
) -> dict[str, Any]:
    """Scrape a track with optional single-emphasis demotion and credit balancing."""
    if (
        not spec.get("single_active_alt_group")
        and not spec.get("first_emphasis_only")
        and not spec.get("balance_alternatives")
    ):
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
    if spec.get("first_emphasis_only"):
        kept_sections = []
        seen_etapas: set[int] = set()
        stop_collecting = False
        for sec in sections:
            txt = sec.get_text(" ", strip=True)
            m = re.match(r"^Etapa\s+(\d+)\b", txt)
            if m:
                etapa_num = int(m.group(1))
                if etapa_num in seen_etapas:
                    stop_collecting = True
                seen_etapas.add(etapa_num)
            if stop_collecting:
                sec.decompose()
            else:
                kept_sections.append(sec)
        sections = kept_sections

    entries, synthetic_by_title = parse_sem_quebra_sections(
        sections, spec["prefix"], set()
    )
    disciplinas = entries_to_disciplinas(entries, periodicity_map, synthetic_by_title)

    if spec.get("single_active_alt_group"):
        demote_secondary_alt_groups(soup, disciplinas)
    if spec.get("balance_alternatives"):
        balance_alternative_group_credits(
            soup, disciplinas, stats["creditos_obrigatorios"]
        )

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


def scrape_batch5_multi_entry(
    spec: dict[str, Any],
    session: requests.Session,
) -> dict[str, Any]:
    """Scrape a multi-track entry formatted for canonical shift/track switcher."""
    base = scrape_batch5_track(spec, session)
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


def _run_single(spec: dict[str, Any]) -> None:
    session = requests.Session()
    session.headers.update({"User-Agent": "Organogramas-UFRGS-Scraper/2.0"})
    payload = scrape_batch5_track(spec, session)
    write_single_track_bundle(spec["folder"], payload)


def _run_multi(group: dict[str, Any]) -> None:
    session = requests.Session()
    session.headers.update({"User-Agent": "Organogramas-UFRGS-Scraper/2.0"})
    multi_payload: dict[str, Any] = {}
    for tspec in group["tracks"]:
        multi_payload[tspec["shift"]] = scrape_batch5_multi_entry(tspec, session)
    write_multi_track_bundle(
        group["folder"], group["var_name"], group["default_shift"], multi_payload
    )


def main() -> None:
    with ThreadPoolExecutor(max_workers=6) as executor:
        futures = [executor.submit(_run_single, spec) for spec in SINGLE_TRACK_BATCH5]
        futures.extend(executor.submit(_run_multi, grp) for grp in MULTI_TRACK_BATCH5)
        for fut in futures:
            fut.result()

    print("\nALL 27 BATCH-5 CURRICULA (31 TRACKS) GENERATED AND SELF-VERIFIED SUCCESSFULLY.")


if __name__ == "__main__":
    main()
