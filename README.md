<p align="center"><img src="docs/logo_readme.png" alt="LionCode" width="360"></p>

# LionCode — Standalone WebServer (53 ECUs)

Firmware autónomo en **ESP-IDF v5.3.x** para **ESP32-C3-WROOM-02** + transceptor CAN automotriz **TJA1051T/3** (Hardware v3; compatible también con Hardware v2 **SN65HVD230** poniendo `#define HW_REV_V3 0`) que permite diagnosticar y telecodificar vehículos **PSA / Stellantis** directamente desde el navegador del móvil/PC, sin necesidad de ejecutar PyPSADiag en un ordenador.

## Características
- **Catálogo completo de PyPSADiag (53 ECUs + tablas DTC e Identificación)** empaquetado en `.json.gz` dentro de la partición SPIFFS (~300 KB en Flash, servido con `Content-Encoding: gzip` sin descomprimir en RAM).
- **3 protocolos PSA soportados**: `uds` (AEE2010 / NEA2020), `kwp_hab` y `kwp_is` (AEE2004).
- **ISO-TP completo** (Single Frame y Multi-Frame con Flow Control + manejo automático de `7F xx 78`).
- **Seed-Key PSA** nativo en C (`main/psa_seedkey.c`) + trazabilidad automática `2E 29 01 FD 00 00 00 01 01 01` + **Keep-Alive** en segundo plano.
- **Interfaz web** (`http://192.168.4.1`, red Wi-Fi **`LionCode`**):
  - Buscador de ECUs por familia/nombre y selector de clave Seed-Key.
  - Lectura de zonas, edición visual (ASCII, hex y combobox por máscara de bits), descarga de **backup JSON** antes de escribir y escritura controlada.
  - Lectura y borrado de **DTCs** con traducción desde las tablas `data/dtc/`.
  - **Consola Raw ISO-TP** para pruebas avanzadas.

## Hardware v3 (ESP32-C3 + TJA1051T/3 + Relé OBD automático)
| Señal | GPIO ESP32-C3 | Notas |
| :--- | :--- | :--- |
| CAN TX | **4** | Al `TXD` del `TJA1051T/3` (`VIO = 3,3 V`) |
| CAN RX | **5** | Al `RXD` del `TJA1051T/3` |
| Relé OBD (`K1`) | **6** | `0` = pines **6/14** (`NEA2020`, reposo) · `1` = pines **3/8** (`AEE2004`/`AEE2010`) |
| LED estado (`LED2`) | **7** | LED azul de estado |
| USB-C nativo (`D-`/`D+`) | **18 / 19** | USB Serial/JTAG para flasheo y consola (sin CH340) |
| Velocidad CAN | **500 kbps** | CAN-DIAG PSA (`JP1` 120 Ω abierto en vehículo, cerrado solo en banco) |

> *Compatibilidad Hardware v2 (`SN65HVD230` + conmutador manual DPDT):* cambia `#define HW_REV_V3 0` en `main/main.c` (CAN en `GPIO 18/19`) y comenta `CONFIG_ESP_CONSOLE_USB_SERIAL_JTAG=y` en `sdkconfig.defaults`.

## Compilación y flasheo (ESP-IDF v5.3.x)

> ⚠️ Con la placa Hardware v3: **No conectes el USB-C a un PC con el equipo enchufado a la toma OBD del coche.** El USB sirve solo para programar el equipo fuera del vehículo: el GND del USB y el del OBD son el mismo (sin aislamiento galvánico) y los dos alimentan la placa a la vez.

1. Empaquetar las 53 ECUs de `../PyPSADiag` (ya generado en `storage_data/`, repetir solo si actualizas PyPSADiag):
   ```bash
   python3 scripts/pack_ecus.py
   ```
2. Compilar y flashear (flashea firmware + imagen SPIFFS automáticamente):
   ```bash
   idf.py set-target esp32c3
   idf.py build flash monitor
   ```
3. Conectar el móvil/PC a la Wi-Fi **`LionCode`** y abrir **`http://192.168.4.1`**.

## Documentación adicional
- **Web comercial y catálogo interactivo (lista para GitHub Pages `/docs`)**: [docs/index.html](docs/index.html)
- **Guía del cliente (22 páginas con fotos de pantallas y 38 modelos)**: [LionCode_Guia_Cliente.pdf](LionCode_Guia_Cliente.pdf)
- **Funcionalidades detalladas por marca y modelo**: [FUNCIONALIDADES_POR_VEHICULO.md](FUNCIONALIDADES_POR_VEHICULO.md)
- **Hardware v3 (esquemáticos KiCad, BOM JLCPCB SMT, alimentación 12V OBD y relé auto)**: [hardware_v3/README.md](hardware_v3/README.md)
