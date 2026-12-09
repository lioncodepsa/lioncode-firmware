<p align="center"><img src="docs/logo_readme.png" alt="LionCode" width="360"></p>

# LionCode v3.1.0 — Standalone WebServer (53 ECUs)

Firmware autónomo en **ESP-IDF v5.3.x** para **ESP32-C3-WROOM-02** + transceptor CAN automotriz **TJA1051T/3** (Hardware v3; compatible también con Hardware v2 **SN65HVD230** poniendo `#define HW_REV_V3 0`) que permite diagnosticar y telecodificar vehículos **PSA / Stellantis** directamente desde el navegador del móvil o PC, sin instalar software ni depender de un portátil.

> 🌐 **Web oficial, comprobador VIN y catálogo interactivo (ES / FR / EN / DE):** https://lioncodepsa.github.io/

## Características (v3.1.0)
- **Catálogo completo de PyPSADiag (53 ECUs + tablas DTC e Identificación)** empaquetado en `.json.gz` dentro de la partición SPIFFS (`~268 KB / 768 KB`, servido con `Content-Encoding: gzip` sin descomprimir en RAM).
- **3 protocolos PSA + direccionamiento extendido LIN**: `uds` (AEE2010 / NEA2020), `kwp_hab`, `kwp_is` (AEE2004) y soporte ISO-TP Extended Addressing (`lin_id`) para las 3 unidades `[LIN]` (`EMF_DGT_UDS_GP`, `BECB_GEN4`, `VCI`).
- **ISO-TP completo** (Single Frame y Multi-Frame con Flow Control + manejo automático de `7F xx 78`) + lectura rápida **OBD-II** (voltaje de batería 12 V, RPM y temperatura de refrigerante).
- **Seed-Key PSA** nativo en C (`main/psa_seedkey.c`) + trazabilidad automática `2E 29 01 FD 00 00 00 01 01 01` + **Keep-Alive** en segundo plano.
- **Actualización OTA Wi-Fi con rollback seguro**: tabla de particiones dual (`ota_0` / `ota_1`, `1,56 MB` cada una) y confirmación automática de arranque válido.
- **Interfaz web embebida** (`http://192.168.4.1`, red Wi-Fi única **`LionCode-XXXX`**, ES / EN / FR / DE):
  - **Detectar vehículo**: lee VIN, arquitectura, bus OBD, sondea pantallas `NAC / RCC / IVI` y permite comprobar batería 12 V / OBD-II.
  - **Escaneo rápido ampliado** (BSI, Motor, ESP90/MK100, Dirección, Sensores G5/G6 y pantallas NAC/RCC/IVI).
  - **Asistentes guiados paso a paso**: activar **Apple CarPlay / Android Auto**, **cámara trasera**, **casar pantalla NAC/RCC/IVI con VIN**, salir de **Modo Eco**, registrar **batería 12 V**, reset **SCR / AdBlue**, **Stop & Start** y casar radio **RD4 / RD45**.
  - **Telecodificación visual segura** con vista de diferencias antes de grabar y **copia de seguridad automática y restauración**.
  - **Consola Raw ISO-TP** (con soporte opcional de `LIN ID`) y carga de firmware **OTA `.bin`**.

## Hardware v3 (ESP32-C3 + TJA1051T/3 + Relé OBD automático)
| Señal | GPIO ESP32-C3 | Notas |
| :--- | :--- | :--- |
| CAN TX | **4** | Al `TXD` del `TJA1051T/3` (`VIO = 3,3 V`) |
| CAN RX | **5** | Al `RXD` del `TJA1051T/3` |
| Relé OBD (`K1`) | **6** | `0` = pines **6/14** (`NEA2020`, reposo) · `1` = pines **3/8** (`AEE2004`/`AEE2010`) |
| LED estado (`LED2`) | **7** | Latido (AP listo), fijo (ECU conectada), parpadeo rápido (OTA) |
| USB-C nativo (`D-`/`D+`) | **18 / 19** | USB Serial/JTAG para flasheo y consola (sin CH340) |
| Velocidad CAN | **500 kbps** | CAN-DIAG PSA (`JP1` 120 Ω abierto en vehículo, cerrado solo en banco) |

> *Compatibilidad Hardware v2 (`SN65HVD230` + conmutador manual DPDT):* cambia `#define HW_REV_V3 0` en `main/main.c` (CAN en `GPIO 18/19`) y comenta `CONFIG_ESP_CONSOLE_USB_SERIAL_JTAG=y` en `sdkconfig.defaults`.

## Compilación y flasheo (ESP-IDF v5.3.x)

> ⚠️ **Seguridad Hardware v3:** **No conectes el puerto USB-C a un PC con el equipo enchufado a la toma OBD del coche.** El USB sirve solo para programar el equipo fuera del vehículo: el GND del USB y el del OBD son el mismo (sin aislamiento galvánico).

1. Empaquetar las 53 ECUs de `../PyPSADiag` (ya generado en `storage_data/`, repetir solo si actualizas PyPSADiag):
   ```bash
   python3 scripts/pack_ecus.py
   ```
2. Compilar y flashear por USB-C (flashea bootloader, firmware e imagen SPIFFS):
   ```bash
   idf.py set-target esp32c3
   idf.py build flash monitor
   ```
   *(En una placa virgen, mantén pulsado `SW2 BOOT` mientras pulsas `SW1 RST` si el USB no enumera).*
3. Conectar el móvil/PC a la red Wi-Fi **`LionCode-XXXX`** (clave en la guía del equipo) y abrir **`http://192.168.4.1`**.
   Para futuras actualizaciones, también puedes subir el `.bin` **firmado** directamente desde **Experto → Actualización OTA Wi-Fi** sin abrir la caja (ver «OTA firmado» en [README_FW.md](README_FW.md)).

### Instalar tu propia versión modificada (GPLv3)
La OTA por Wi-Fi solo acepta firmware firmado con la clave de LionCode, pero **por USB-C se puede grabar cualquier firmware**, sin secure boot ni bloqueos:

1. Desenchufa el equipo del coche, abre la caja y conecta el USB-C de la placa al PC (nunca con el equipo en la toma OBD).
2. Compila y graba tu versión con `idf.py build flash` (pasos 1–2 de arriba).
3. *(Opcional)* Para seguir actualizando **tu** versión por Wi-Fi, crea tu propia clave y sustituye la pública en [main/ota_pubkey.h](main/ota_pubkey.h); después vuelve a grabar por USB-C una vez:
   ```bash
   openssl ecparam -name prime256v1 -genkey -noout -out mi_clave_ota.pem
   openssl ec -in mi_clave_ota.pem -pubout          # copia este bloque en main/ota_pubkey.h
   python scripts/sign_ota.py build/esp32_psa_diag.bin --key mi_clave_ota.pem
   ```
   A partir de ahí el equipo solo aceptará por Wi-Fi el firmware firmado con tu clave.

## Documentación adicional
- **Web oficial y catálogo interactivo (ES / FR / EN / DE)**: https://lioncodepsa.github.io/
- **Guía del cliente (22 páginas con fotos de pantallas y más de 80 modelos y versiones)**: [LionCode_Guia_Cliente.pdf](LionCode_Guia_Cliente.pdf)
- **Funcionalidades detalladas por marca y modelo**: [FUNCIONALIDADES_POR_VEHICULO.md](FUNCIONALIDADES_POR_VEHICULO.md)
- **Hardware v3 (esquemáticos KiCad, BOM JLCPCB SMT, alimentación 12 V OBD y relé auto)**: [hardware_v3/README.md](hardware_v3/README.md)
- **Lista de verificación pre-producción**: [README_FW.md](README_FW.md)

## Licencia y Código Abierto (GNU GPLv3)
Este firmware es **software libre bajo licencia GNU GPLv3** (ver [LICENSE](LICENSE), [NOTICE](NOTICE) y [CREDITS.md](CREDITS.md)).
- **Código fuente:** https://github.com/lioncodepsa/lioncode-firmware
- **Oferta escrita de código fuente (GPLv3, 6.b):** puedes solicitarlo por escrito en `lioncodepsa@proton.me` durante al menos tres años desde la compra.
- **Créditos:** basado en [PyPSADiag](https://github.com/Barracuda09/PyPSADiag) (Marc Postema) y [psa-seedkey-algorithm](https://github.com/ludwig-v/psa-seedkey-algorithm) (Ludwig V., Wouter Bokslag & Jason F.).
