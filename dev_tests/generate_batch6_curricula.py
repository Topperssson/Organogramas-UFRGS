"""Generate batch-6 official UFRGS curriculum datasets from live plone.php endpoints.

Produces `curriculum_data.json` and `curriculum_data.js` for 24 new simulators
(56 live tracks across Ciências Humanas, Educação e Comunicação):
  Single-track (16):
    1. arquivologia (301/33/77)
    2. biblioteconomia (304/51/165)
    3. ciencias-sociais-ead (1654/194/1)
    4. educacao-campo-litoral-norte (1977/212/1)
    5. educacao-campo-porto-alegre (1336/181/3)
    6. geografia-ead (1650/193/1)
    7. geografia-litoral-norte (1548/188/1)
    8. historia-da-arte (908/157/2)
    9. jornalismo (1489/186/1)
   10. letras-ingles-ead (1960/210/1)
   11. museologia (731/145/1)
   12. pedagogia-ead (1655/195/1)
   13. pedagogia-litoral-norte (2077/215/1)
   14. publicidade-propaganda (1660/196/1)
   15. relacoes-publicas (1490/187/1)
   16. servico-social (907/156/1)
  Multi-track (8, 40 tracks):
   17. direito (310/57/183, 310/58/185)
   18. ciencias-sociais (312/38/121, 312/39/122, 312/95/268, 312/96/269)
   19. filosofia (329/41/125, 329/101/286)
   20. geografia (331/43/128, 331/44/129, 331/104/288, 331/105/289)
   21. historia (333/45/131, 333/46/132, 333/106/291, 333/107/292)
   22. letras (20 tracks: 13 Licenciaturas + 7 Bacharelados Tradutor)
   23. pedagogia (341/139/1, 341/211/1)
   24. psicologia (342/126/349, 342/154/1)
"""

from __future__ import annotations

import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from typing import Any

import requests

sys.path.insert(0, str(Path(__file__).resolve().parent))
import generate_batch2_curricula as gb2
from generate_batch2_curricula import write_single_track_bundle
from generate_batch4_curricula import write_multi_track_bundle
from generate_batch5_curricula import scrape_batch5_multi_entry, scrape_batch5_track


def fetch_html_with_retry(
    params: dict[str, Any],
    session: requests.Session,
    timeout: int = 90,
    retries: int = 2,
) -> str:
    """Fetch plone.php HTML with extended timeout and retry for slow reports."""
    last_err: Exception | None = None
    for attempt in range(retries + 1):
        try:
            resp = session.get(gb2.BASE_URL, params=params, timeout=timeout, verify=True)
            resp.raise_for_status()
            resp.encoding = "iso-8859-1"
            return resp.text
        except Exception as exc:
            last_err = exc
            if attempt < retries:
                time.sleep(1.5 * (attempt + 1))
    assert last_err is not None
    raise last_err


# Patch gb2.fetch_html so all downstream helpers inherit 90s timeout + retries
gb2.fetch_html = fetch_html_with_retry


SINGLE_TRACK_BATCH6: list[dict[str, Any]] = [
    {"folder": "arquivologia", "curso_nome": "Arquivologia", "prefix": "ARQ", "curso": 301, "habilitacao": 33, "curriculo": 77},
    {"folder": "biblioteconomia", "curso_nome": "Biblioteconomia", "prefix": "BIB", "curso": 304, "habilitacao": 51, "curriculo": 165},
    {"folder": "ciencias-sociais-ead", "curso_nome": "Ciências Sociais – EaD", "prefix": "CSE", "curso": 1654, "habilitacao": 194, "curriculo": 1},
    {"folder": "educacao-campo-litoral-norte", "curso_nome": "Educação do Campo – CLN", "prefix": "ECC", "curso": 1977, "habilitacao": 212, "curriculo": 1},
    {"folder": "educacao-campo-porto-alegre", "curso_nome": "Educação do Campo – Porto Alegre", "prefix": "ECP", "curso": 1336, "habilitacao": 181, "curriculo": 3},
    {"folder": "geografia-ead", "curso_nome": "Geografia – EaD", "prefix": "GEE", "curso": 1650, "habilitacao": 193, "curriculo": 1},
    {"folder": "geografia-litoral-norte", "curso_nome": "Geografia – Litoral Norte", "prefix": "GEL", "curso": 1548, "habilitacao": 188, "curriculo": 1},
    {"folder": "historia-da-arte", "curso_nome": "História da Arte", "prefix": "HAR", "curso": 908, "habilitacao": 157, "curriculo": 2},
    {"folder": "jornalismo", "curso_nome": "Jornalismo", "prefix": "JOR", "curso": 1489, "habilitacao": 186, "curriculo": 1},
    {"folder": "letras-ingles-ead", "curso_nome": "Letras – Língua Inglesa – EaD", "prefix": "LIE", "curso": 1960, "habilitacao": 210, "curriculo": 1},
    {"folder": "museologia", "curso_nome": "Museologia", "prefix": "MUS", "curso": 731, "habilitacao": 145, "curriculo": 1},
    {"folder": "pedagogia-ead", "curso_nome": "Pedagogia – EaD", "prefix": "PEE", "curso": 1655, "habilitacao": 195, "curriculo": 1},
    {"folder": "pedagogia-litoral-norte", "curso_nome": "Pedagogia – Litoral Norte", "prefix": "PEL", "curso": 2077, "habilitacao": 215, "curriculo": 1},
    {"folder": "publicidade-propaganda", "curso_nome": "Publicidade e Propaganda", "prefix": "PUB", "curso": 1660, "habilitacao": 196, "curriculo": 1},
    {"folder": "relacoes-publicas", "curso_nome": "Relações Públicas", "prefix": "RPU", "curso": 1490, "habilitacao": 187, "curriculo": 1},
    {"folder": "servico-social", "curso_nome": "Serviço Social", "prefix": "SSO", "curso": 907, "habilitacao": 156, "curriculo": 1},
]

MULTI_TRACK_BATCH6: list[dict[str, Any]] = [
    {
        "folder": "direito",
        "var_name": "DIREITO_CURRICULA",
        "default_shift": "diurno",
        "tracks": [
            {"shift": "diurno", "label": "Ciências Jurídicas e Sociais (Diurno)", "curso_nome": "Ciências Jurídicas e Sociais (Diurno)", "prefix": "DIRD", "curso": 310, "habilitacao": 57, "curriculo": 183},
            {"shift": "noturno", "label": "Ciências Jurídicas e Sociais (Noturno)", "curso_nome": "Ciências Jurídicas e Sociais (Noturno)", "prefix": "DIRN", "curso": 310, "habilitacao": 58, "curriculo": 185},
        ],
    },
    {
        "folder": "ciencias-sociais",
        "var_name": "CIENCIAS_SOCIAIS_CURRICULA",
        "default_shift": "bacharelado_diurno",
        "tracks": [
            {"shift": "bacharelado_diurno", "label": "Bacharelado (Diurno)", "curso_nome": "Ciências Sociais — Bacharelado (Diurno)", "prefix": "CSBD", "curso": 312, "habilitacao": 38, "curriculo": 121},
            {"shift": "bacharelado_noturno", "label": "Bacharelado (Noturno)", "curso_nome": "Ciências Sociais — Bacharelado (Noturno)", "prefix": "CSBN", "curso": 312, "habilitacao": 39, "curriculo": 122},
            {"shift": "licenciatura_diurno", "label": "Licenciatura (Diurno)", "curso_nome": "Ciências Sociais — Licenciatura (Diurno)", "prefix": "CSLD", "curso": 312, "habilitacao": 95, "curriculo": 268},
            {"shift": "licenciatura_noturno", "label": "Licenciatura (Noturno)", "curso_nome": "Ciências Sociais — Licenciatura (Noturno)", "prefix": "CSLN", "curso": 312, "habilitacao": 96, "curriculo": 269},
        ],
    },
    {
        "folder": "filosofia",
        "var_name": "FILOSOFIA_CURRICULA",
        "default_shift": "bacharelado",
        "tracks": [
            {"shift": "bacharelado", "label": "Bacharelado em Filosofia", "curso_nome": "Filosofia — Bacharelado", "prefix": "FILB", "curso": 329, "habilitacao": 41, "curriculo": 125},
            {"shift": "licenciatura_noturno", "label": "Licenciatura em Filosofia (Noturno)", "curso_nome": "Filosofia — Licenciatura (Noturno)", "prefix": "FILL", "curso": 329, "habilitacao": 101, "curriculo": 286, "balance_alternatives": True},
        ],
    },
    {
        "folder": "geografia",
        "var_name": "GEOGRAFIA_CURRICULA",
        "default_shift": "bacharelado_diurno",
        "tracks": [
            {"shift": "bacharelado_diurno", "label": "Bacharelado (Diurno)", "curso_nome": "Geografia — Bacharelado (Diurno)", "prefix": "GEBD", "curso": 331, "habilitacao": 43, "curriculo": 128},
            {"shift": "bacharelado_noturno", "label": "Bacharelado (Noturno)", "curso_nome": "Geografia — Bacharelado (Noturno)", "prefix": "GEBN", "curso": 331, "habilitacao": 44, "curriculo": 129},
            {"shift": "licenciatura_diurno", "label": "Licenciatura (Diurno)", "curso_nome": "Geografia — Licenciatura (Diurno)", "prefix": "GELD", "curso": 331, "habilitacao": 104, "curriculo": 288},
            {"shift": "licenciatura_noturno", "label": "Licenciatura (Noturno)", "curso_nome": "Geografia — Licenciatura (Noturno)", "prefix": "GELN", "curso": 331, "habilitacao": 105, "curriculo": 289},
        ],
    },
    {
        "folder": "historia",
        "var_name": "HISTORIA_CURRICULA",
        "default_shift": "bacharelado_diurno",
        "tracks": [
            {"shift": "bacharelado_diurno", "label": "Bacharelado (Diurno)", "curso_nome": "História — Bacharelado (Diurno)", "prefix": "HIBD", "curso": 333, "habilitacao": 45, "curriculo": 131},
            {"shift": "bacharelado_noturno", "label": "Bacharelado (Noturno)", "curso_nome": "História — Bacharelado (Noturno)", "prefix": "HIBN", "curso": 333, "habilitacao": 46, "curriculo": 132},
            {"shift": "licenciatura_diurno", "label": "Licenciatura (Diurno)", "curso_nome": "História — Licenciatura (Diurno)", "prefix": "HILD", "curso": 333, "habilitacao": 106, "curriculo": 291},
            {"shift": "licenciatura_noturno", "label": "Licenciatura (Noturno)", "curso_nome": "História — Licenciatura (Noturno)", "prefix": "HILN", "curso": 333, "habilitacao": 107, "curriculo": 292},
        ],
    },
    {
        "folder": "letras",
        "var_name": "LETRAS_CURRICULA",
        "default_shift": "lic_portugues",
        "tracks": [
            {"shift": "lic_portugues", "label": "Lic. — Língua Portuguesa", "curso_nome": "Letras — Lic. Língua Portuguesa", "prefix": "LLP", "curso": 334, "habilitacao": 109, "curriculo": 318},
            {"shift": "lic_port_ingles", "label": "Lic. — Português / Inglês", "curso_nome": "Letras — Lic. Português / Inglês", "prefix": "LPI", "curso": 334, "habilitacao": 109, "curriculo": 298},
            {"shift": "lic_port_espanhol", "label": "Lic. — Português / Espanhol", "curso_nome": "Letras — Lic. Português / Espanhol", "prefix": "LPE", "curso": 334, "habilitacao": 109, "curriculo": 296},
            {"shift": "lic_port_frances", "label": "Lic. — Português / Francês", "curso_nome": "Letras — Lic. Português / Francês", "prefix": "LPF", "curso": 334, "habilitacao": 109, "curriculo": 297},
            {"shift": "lic_port_alemao", "label": "Lic. — Português / Alemão", "curso_nome": "Letras — Lic. Português / Alemão", "prefix": "LPA", "curso": 334, "habilitacao": 109, "curriculo": 295},
            {"shift": "lic_port_italiano", "label": "Lic. — Português / Italiano", "curso_nome": "Letras — Lic. Português / Italiano", "prefix": "LPT", "curso": 334, "habilitacao": 109, "curriculo": 299},
            {"shift": "lic_port_grego", "label": "Lic. — Português / Grego", "curso_nome": "Letras — Lic. Português / Grego", "prefix": "LPG", "curso": 334, "habilitacao": 109, "curriculo": 308},
            {"shift": "lic_port_latim", "label": "Lic. — Português / Latim", "curso_nome": "Letras — Lic. Português / Latim", "prefix": "LPL", "curso": 334, "habilitacao": 109, "curriculo": 310},
            {"shift": "lic_ingles", "label": "Lic. — Língua Inglesa", "curso_nome": "Letras — Lic. Língua Inglesa", "prefix": "LLI", "curso": 334, "habilitacao": 109, "curriculo": 313},
            {"shift": "lic_espanhol", "label": "Lic. — Língua Espanhola", "curso_nome": "Letras — Lic. Língua Espanhola", "prefix": "LLE", "curso": 334, "habilitacao": 109, "curriculo": 311},
            {"shift": "lic_frances", "label": "Lic. — Língua Francesa", "curso_nome": "Letras — Lic. Língua Francesa", "prefix": "LLF", "curso": 334, "habilitacao": 109, "curriculo": 312},
            {"shift": "lic_alemao", "label": "Lic. — Língua Alemã", "curso_nome": "Letras — Lic. Língua Alemã", "prefix": "LLA", "curso": 334, "habilitacao": 109, "curriculo": 300},
            {"shift": "lic_italiano", "label": "Lic. — Língua Italiana", "curso_nome": "Letras — Lic. Língua Italiana", "prefix": "LLT", "curso": 334, "habilitacao": 109, "curriculo": 314},
            {"shift": "bach_ingles", "label": "Bach. Tradutor — Português / Inglês", "curso_nome": "Letras — Bach. Tradutor Inglês", "prefix": "BTI", "curso": 334, "habilitacao": 47, "curriculo": 147},
            {"shift": "bach_espanhol", "label": "Bach. Tradutor — Português / Espanhol", "curso_nome": "Letras — Bach. Tradutor Espanhol", "prefix": "BTE", "curso": 334, "habilitacao": 47, "curriculo": 145},
            {"shift": "bach_frances", "label": "Bach. Tradutor — Português / Francês", "curso_nome": "Letras — Bach. Tradutor Francês", "prefix": "BTF", "curso": 334, "habilitacao": 47, "curriculo": 146},
            {"shift": "bach_alemao", "label": "Bach. Tradutor — Português / Alemão", "curso_nome": "Letras — Bach. Tradutor Alemão", "prefix": "BTA", "curso": 334, "habilitacao": 47, "curriculo": 144},
            {"shift": "bach_italiano", "label": "Bach. Tradutor — Português / Italiano", "curso_nome": "Letras — Bach. Tradutor Italiano", "prefix": "BTT", "curso": 334, "habilitacao": 47, "curriculo": 148},
            {"shift": "bach_japones", "label": "Bach. Tradutor — Português / Japonês", "curso_nome": "Letras — Bach. Tradutor Japonês", "prefix": "BTJ", "curso": 334, "habilitacao": 47, "curriculo": 149},
            {"shift": "bach_libras", "label": "Bach. Tradutor/Intérprete — Libras", "curso_nome": "Letras — Bach. Tradutor Libras", "prefix": "BTL", "curso": 334, "habilitacao": 47, "curriculo": 150},
        ],
    },
    {
        "folder": "pedagogia",
        "var_name": "PEDAGOGIA_CURRICULA",
        "default_shift": "diurno",
        "tracks": [
            {"shift": "diurno", "label": "Pedagogia (Diurno)", "curso_nome": "Pedagogia (Diurno)", "prefix": "PEDD", "curso": 341, "habilitacao": 139, "curriculo": 1, "first_emphasis_only": True, "balance_alternatives": True},
            {"shift": "noturno", "label": "Pedagogia (Noturno)", "curso_nome": "Pedagogia (Noturno)", "prefix": "PEDN", "curso": 341, "habilitacao": 211, "curriculo": 1, "first_emphasis_only": True, "balance_alternatives": True},
        ],
    },
    {
        "folder": "psicologia",
        "var_name": "PSICOLOGIA_CURRICULA",
        "default_shift": "diurno",
        "tracks": [
            {"shift": "diurno", "label": "Psicologia (Diurno)", "curso_nome": "Psicologia (Diurno)", "prefix": "PSID", "curso": 342, "habilitacao": 126, "curriculo": 349},
            {"shift": "noturno", "label": "Psicologia (Noturno)", "curso_nome": "Psicologia (Noturno)", "prefix": "PSIN", "curso": 342, "habilitacao": 154, "curriculo": 1},
        ],
    },
]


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
    with ThreadPoolExecutor(max_workers=4) as executor:
        futures = [executor.submit(_run_single, spec) for spec in SINGLE_TRACK_BATCH6]
        futures.extend(executor.submit(_run_multi, grp) for grp in MULTI_TRACK_BATCH6)
        for fut in futures:
            fut.result()

    print("\nALL 24 BATCH-6 CURRICULA (56 TRACKS) GENERATED AND SELF-VERIFIED SUCCESSFULLY.")


if __name__ == "__main__":
    main()
