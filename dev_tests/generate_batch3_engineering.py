"""Generate batch-3 official UFRGS engineering curriculum datasets from live plone.php endpoints.

Produces `curriculum_data.json` and `curriculum_data.js` for the 5 remaining
published UFRGS Engineering programs:
  1. engenharia-alimentos (319/71/206)
  2. engenharia-energia (909/158/1)
  3. engenharia-gestao-energia (1557/191/1)
  4. engenharia-servicos (1554/190/1)
  5. engenharia-hidrica (1077/173/1)
"""

from __future__ import annotations

import sys
from pathlib import Path
from typing import Any

import requests

sys.path.insert(0, str(Path(__file__).resolve().parent))
from generate_batch2_curricula import scrape_single_track, write_single_track_bundle

BATCH3_ENGINEERING_SPECS: list[dict[str, Any]] = [
    {
        "folder": "engenharia-alimentos",
        "curso_nome": "Engenharia de Alimentos",
        "prefix": "EAL",
        "curso": 319,
        "habilitacao": 71,
        "curriculo": 206,
    },
    {
        "folder": "engenharia-energia",
        "curso_nome": "Engenharia de Energia",
        "prefix": "EEN",
        "curso": 909,
        "habilitacao": 158,
        "curriculo": 1,
    },
    {
        "folder": "engenharia-gestao-energia",
        "curso_nome": "Engenharia de Gestão de Energia",
        "prefix": "EGE",
        "curso": 1557,
        "habilitacao": 191,
        "curriculo": 1,
    },
    {
        "folder": "engenharia-servicos",
        "curso_nome": "Engenharia de Serviços",
        "prefix": "ESE",
        "curso": 1554,
        "habilitacao": 190,
        "curriculo": 1,
    },
    {
        "folder": "engenharia-hidrica",
        "curso_nome": "Engenharia Hídrica",
        "prefix": "EHI",
        "curso": 1077,
        "habilitacao": 173,
        "curriculo": 1,
    },
]


def main() -> None:
    session = requests.Session()
    session.headers.update({"User-Agent": "Organogramas-UFRGS-Scraper/2.0"})

    for spec in BATCH3_ENGINEERING_SPECS:
        payload = scrape_single_track(spec, session)
        write_single_track_bundle(spec["folder"], payload)

    print("\nALL 5 BATCH-3 ENGINEERING CURRICULA GENERATED AND SELF-VERIFIED SUCCESSFULLY.")


if __name__ == "__main__":
    main()
