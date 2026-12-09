#!/usr/bin/env python3
"""
Firma un firmware de LionCode para la actualización OTA por Wi-Fi.

El firmware solo acepta por OTA archivos firmados con la clave privada cuya clave
pública está en main/ota_pubkey.h. Por USB se puede grabar cualquier firmware.

Uso:
  python scripts/sign_ota.py build/esp32_psa_diag.bin
  python scripts/sign_ota.py build/esp32_psa_diag.bin --key ~/.lioncode/ota_signing_key.pem -o lioncode_ota.bin

Formato de salida: firmware .bin + [firma DER rellenada a 72 bytes][longitud uint16 LE]["LCOTASIG"].
Necesita el comando openssl.
"""
from __future__ import annotations

import argparse
import struct
import subprocess
import sys
import tempfile
from pathlib import Path

SIG_MAX = 72
MAGIC = b"LCOTASIG"
DEFAULT_KEY = Path.home() / ".lioncode" / "ota_signing_key.pem"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("firmware", type=Path, help="firmware .bin generado por idf.py build")
    ap.add_argument("--key", type=Path, default=DEFAULT_KEY, help=f"clave privada ECDSA P-256 (por defecto {DEFAULT_KEY})")
    ap.add_argument("-o", "--output", type=Path, help="archivo de salida (por defecto <firmware>_ota_firmado.bin)")
    args = ap.parse_args()

    fw = args.firmware.read_bytes()
    if not fw or fw[0] != 0xE9:
        sys.exit("El archivo no parece un firmware ESP-IDF (falta el byte 0xE9 al principio).")
    if not args.key.is_file():
        sys.exit(f"No encuentro la clave privada: {args.key}")

    with tempfile.TemporaryDirectory() as tmp:
        sig_path = Path(tmp) / "fw.sig"
        subprocess.run(["openssl", "dgst", "-sha256", "-sign", str(args.key), "-out", str(sig_path), str(args.firmware)],
                       check=True)
        sig = sig_path.read_bytes()
        # Comprobación con la clave pública derivada de la privada
        pub_path = Path(tmp) / "pub.pem"
        subprocess.run(["openssl", "ec", "-in", str(args.key), "-pubout", "-out", str(pub_path)],
                       check=True, capture_output=True)
        subprocess.run(["openssl", "dgst", "-sha256", "-verify", str(pub_path), "-signature", str(sig_path), str(args.firmware)],
                       check=True, capture_output=True)

    if len(sig) > SIG_MAX:
        sys.exit(f"Firma demasiado larga ({len(sig)} bytes): ¿la clave es ECDSA P-256?")
    trailer = sig.ljust(SIG_MAX, b"\0") + struct.pack("<H", len(sig)) + MAGIC

    out = args.output or args.firmware.with_name(args.firmware.stem + "_ota_firmado.bin")
    out.write_bytes(fw + trailer)
    print(f"Firmware firmado: {out} ({len(fw) + len(trailer)} bytes)")
    print("Comprueba que la clave pública de main/ota_pubkey.h corresponde a esta clave privada.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
