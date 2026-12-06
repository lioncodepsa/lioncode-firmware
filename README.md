<p align="center"><img src="docs/logo_readme.png" alt="LionCode" width="360"></p>

# LionCode — Standalone WebServer (53 ECUs)

Firmware autónomo en **ESP-IDF v5.3.x** para **ESP32-C3-WROOM-02** + transceptor CAN **SN65HVD230** que permite diagnosticar y telecodificar vehículos **PSA / Stellantis** directamente desde el navegador del móvil/PC, sin necesidad de ejecutar PyPSADiag en un ordenador.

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

## Hardware (ESP32-C3 + SN65HVD230)
| Señal | GPIO ESP32-C3 | Notas |
| :--- | :--- | :--- |
| CAN TX | **18** | Al TX del SN65HVD230 |
| CAN RX | **19** | Al RX del SN65HVD230 |
| Velocidad | **500 kbps** | CAN-DIAG PSA |
| Conmutador OBD DPDT | **3/8** (`AEE2004`/`AEE2010`) · **6/14** (`NEA2020`) | Quitar R120Ω fija en vehículo |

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
- **Funcionalidades detalladas por marca y modelo**: [FUNCIONALIDADES_POR_VEHICULO.md](FUNCIONALIDADES_POR_VEHICULO.md)
- **Hardware v3 (esquemáticos KiCad, BOM JLCPCB SMT, alimentación 12V OBD y relé auto)**: [hardware_v3/README.md](hardware_v3/README.md)
