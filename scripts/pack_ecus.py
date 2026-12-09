#!/usr/bin/env python3
"""
Empaqueta las 53 ECUs y tablas de datos de PyPSADiag en storage_data/ comprimidos
en .json.gz para flashear en la partición SPIFFS del ESP32-C3 (~300 KB en total).

Además genera storage_data/catalog.json.gz con el índice de todas las ECUs.
"""

from __future__ import annotations

import gzip
import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PYPSADIAG = ROOT.parent / "PyPSADiag"
OUT_DIR = ROOT / "storage_data"


def write_gz_json(dst: Path, obj: object) -> int:
    dst.parent.mkdir(parents=True, exist_ok=True)
    raw = json.dumps(obj, separators=(",", ":"), ensure_ascii=False).encode("utf-8")
    gz = gzip.compress(raw, compresslevel=9)
    dst.write_bytes(gz)
    return len(gz)


def main() -> int:
    if not (PYPSADIAG / "json").is_dir():
        raise SystemExit(f"No se encuentra PyPSADiag en {PYPSADIAG}")

    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    catalog: list[dict[str, object]] = []
    total_gz = 0

    # 1. Empaquetar las 53 ECUs de PyPSADiag/json/<FAMILIA>/<ECU>.json
    # Nota SPIFFS: rutas cortas (< 64 chars) -> /e/<FAM>/<ECU>.gz
    for src in sorted((PYPSADIAG / "json").rglob("*.json")):
        rel = src.relative_to(PYPSADIAG / "json")
        family = rel.parts[0]
        stem = src.stem
        try:
            data = json.loads(src.read_text(encoding="utf-8"))
        except Exception as exc:
            print(f"[WARN] Saltando {rel}: {exc}")
            continue

        # Normalizar ruta corta para SPIFFS (<= 31..63 chars)
        short_rel = f"e/{family}/{stem}.gz"
        if len(short_rel) >= 58:
            # Acortar nombre manteniendo unicidad
            short_rel = f"e/{family[:8]}/{stem[:36]}.gz"

        gz_bytes = write_gz_json(OUT_DIR / short_rel, data)
        total_gz += gz_bytes

        catalog.append({
            "family": family,
            "id": stem,
            "name": data.get("name", stem),
            "protocol": data.get("protocol", "uds"),
            "tx_id": str(data.get("tx_id", "")),
            "rx_id": str(data.get("rx_id", "")),
            "lin_id": str(data.get("lin_id", "")),
            "key_type": data.get("key_type", "single"),
            "keys": data.get("keys", ""),
            "coding": str(data.get("coding", True)).lower() == "true",
            "errors": str(data.get("errors", True)).lower() == "true",
            "dtc_lookup": data.get("dtc_lookup", ""),
            "include_zone_object": data.get("include_zone_object", ""),
            "path": f"/{short_rel}",
        })

    # 2. Empaquetar tablas auxiliares de PyPSADiag/data/ (Ident, DTC, ErrorResponse...)
    for src in sorted((PYPSADIAG / "data").rglob("*.json")):
        rel = src.relative_to(PYPSADIAG / "data")
        try:
            data = json.loads(src.read_text(encoding="utf-8"))
        except Exception as exc:
            print(f"[WARN] Saltando data/{rel}: {exc}")
            continue
        short_rel = f"d/{rel.with_suffix('.gz').as_posix()}"
        gz_bytes = write_gz_json(OUT_DIR / short_rel, data)
        total_gz += gz_bytes

    # 3. Guardar catálogo
    total_gz += write_gz_json(OUT_DIR / "catalog.gz", {"ecus": catalog})

    print(f"Empaquetadas {len(catalog)} ECUs + tablas auxiliares en {OUT_DIR}")
    print(f"Tamaño total comprimido: {total_gz / 1024:.1f} KB")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
