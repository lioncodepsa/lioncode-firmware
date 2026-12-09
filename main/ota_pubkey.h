#pragma once
/*
 * Clave pública ECDSA P-256 con la que se verifican las actualizaciones OTA.
 * La clave privada NO está en el repositorio: se guarda fuera (por defecto en
 * ~/.lioncode/ota_signing_key.pem) y se usa con scripts/sign_ota.py.
 * Si cambias de clave, sustituye este bloque y vuelve a grabar por USB.
 */
static const char OTA_SIGNING_PUBKEY_PEM[] =
    "-----BEGIN PUBLIC KEY-----\n"
    "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAE6ZQt1i2iys4D8BgMC+5rt5cF0Kw9\n"
    "aDP1MkZmUdEo47RGdqyWWDO+Cm29v9xWremcMu7Ak41VFxeL7q0yavjo7Q==\n"
    "-----END PUBLIC KEY-----\n";
