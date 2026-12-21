<p align="center"><img src="docs/logo_readme.png" alt="LionCode" width="360"></p>

# LionCode v3.1.0 — Standalone WebServer (53 ECUs)

Standalone firmware built with **ESP-IDF v5.3.x** for the **ESP32-C3-WROOM-02** + **TJA1051T/3** automotive CAN transceiver (Hardware v3; Hardware v2 with the **SN65HVD230** is also supported by setting `#define HW_REV_V3 0`). It lets you diagnose and code **PSA / Stellantis** vehicles straight from a phone or PC browser, with no software to install and no laptop required.

> 🌐 **Official website, VIN checker and interactive catalog (ES / FR / EN / DE):** https://lioncodepsa.github.io/

## Features (v3.1.0)
- **Full PyPSADiag catalog (53 ECUs + DTC and identification tables)** packed as `.json.gz` in the SPIFFS partition (`~268 KB / 768 KB`, served with `Content-Encoding: gzip` without decompressing into RAM).
- **3 PSA protocols + LIN extended addressing**: `uds` (AEE2010 / NEA2020), `kwp_hab`, `kwp_is` (AEE2004), plus ISO-TP Extended Addressing (`lin_id`) for the 3 `[LIN]` units (`EMF_DGT_UDS_GP`, `BECB_GEN4`, `VCI`).
- **Full ISO-TP** (Single Frame and Multi-Frame with Flow Control + automatic handling of `7F xx 78`) + quick **OBD-II** readout (12 V battery voltage, RPM and coolant temperature).
- **Native PSA Seed-Key** in C (`main/psa_seedkey.c`) + automatic traceability write `2E 29 01 FD 00 00 00 01 01 01` + background **Keep-Alive**.
- **Wi-Fi OTA updates with safe rollback**: dual partition table (`ota_0` / `ota_1`, `1.56 MB` each) and automatic confirmation of a valid boot. Only firmware signed with the LionCode key is accepted over the air (ECDSA P-256).
- **Embedded web interface** (`http://192.168.4.1`, unique Wi-Fi network **`LionCode-XXXX`**, ES / EN / FR / DE):
  - **Vehicle detection**: reads the VIN, architecture and OBD bus, probes `NAC / RCC / IVI` head units and checks the 12 V battery / OBD-II.
  - **Extended quick scan** (BSI, engine, ESP90/MK100, steering, G5/G6 sensors and NAC/RCC/IVI head units).
  - **Step-by-step guided wizards**: enable **Apple CarPlay / Android Auto**, **rear camera**, **VIN-pair a NAC/RCC/IVI head unit**, exit **Eco Mode**, register a **12 V battery**, **SCR / AdBlue** reset, **Start&Stop** and VIN-pair **RD4 / RD45** radios.
  - **Safe visual coding** with a diff view before writing, plus **automatic backup and restore** (mandatory before every write, both in Expert Mode and in the wizards).
  - **Raw ISO-TP console** (with optional `LIN ID` support) and **OTA `.bin`** firmware upload.

## Hardware v3 (ESP32-C3 + TJA1051T/3 + automatic OBD relay)
| Signal | ESP32-C3 GPIO | Notes |
| :--- | :--- | :--- |
| CAN TX | **4** | To `TXD` on the `TJA1051T/3` (`VIO = 3.3 V`) |
| CAN RX | **5** | To `RXD` on the `TJA1051T/3` |
| OBD relay (`K1`) | **6** | `0` = pins **6/14** (`NEA2020`, idle) · `1` = pins **3/8** (`AEE2004`/`AEE2010`) |
| Status LED (`LED2`) | **7** | Heartbeat (AP ready), steady (ECU connected), fast blink (OTA) |
| Native USB-C (`D-`/`D+`) | **18 / 19** | USB Serial/JTAG for flashing and console (no CH340) |
| CAN bitrate | **500 kbps** | PSA CAN-DIAG (`JP1` 120 Ω open in the vehicle, closed only on the bench) |

> *Hardware v2 compatibility (`SN65HVD230` + manual DPDT switch):* set `#define HW_REV_V3 0` in `main/main.c` (CAN on `GPIO 18/19`) and comment out `CONFIG_ESP_CONSOLE_USB_SERIAL_JTAG=y` in `sdkconfig.defaults`.

## Building and flashing (ESP-IDF v5.3.x)

> ⚠️ **Hardware v3 safety:** **Never connect the USB-C port to a PC while the device is plugged into the car's OBD socket.** USB is only for programming the device outside the vehicle: USB ground and OBD ground are the same (no galvanic isolation).

1. Pack the 53 ECUs from `../PyPSADiag` (already generated in `storage_data/`; only repeat this if you update PyPSADiag):
   ```bash
   python3 scripts/pack_ecus.py
   ```
2. Build and flash over USB-C (flashes the bootloader, firmware and SPIFFS image):
   ```bash
   idf.py set-target esp32c3
   idf.py build flash monitor
   ```
   *(On a blank board, hold `SW2 BOOT` while pressing `SW1 RST` if USB does not enumerate.)*
3. Connect your phone/PC to the **`LionCode-XXXX`** Wi-Fi network (password: **`Lioncode`**, lowercase "c") and open **`http://192.168.4.1`**.
   Future updates can also be uploaded as a **signed** `.bin` from **Expert → Wi-Fi OTA update** without opening the case (it is produced with [scripts/sign_ota.py](scripts/sign_ota.py) and the LionCode private key, which is not in this repository).

### Installing your own modified version (GPLv3)
Wi-Fi OTA only accepts firmware signed with the LionCode key, but **any firmware can be flashed over USB-C** — there is no secure boot and no lock:

1. Unplug the device from the car, open the case and connect the board's USB-C port to your PC (never while the device is in the OBD socket).
2. Build and flash your version with `idf.py build flash` (steps 1–2 above).
3. *(Optional)* To keep updating **your** version over Wi-Fi, create your own key and replace the public key in [main/ota_pubkey.h](main/ota_pubkey.h), then flash over USB-C once more:
   ```bash
   openssl ecparam -name prime256v1 -genkey -noout -out my_ota_key.pem
   openssl ec -in my_ota_key.pem -pubout          # paste this block into main/ota_pubkey.h
   python scripts/sign_ota.py build/esp32_psa_diag.bin --key my_ota_key.pem
   ```
   From then on, the device will only accept Wi-Fi firmware signed with your key.

## More documentation
- **Official website and interactive catalog (ES / FR / EN / DE)**: https://lioncodepsa.github.io/
- **Customer guide (PDF, Spanish)**: https://lioncodepsa.github.io/docs/LionCode_Guia_Cliente.pdf

## License and open source (GNU GPLv3)
This firmware is **free software licensed under the GNU GPLv3** (see [LICENSE](LICENSE), [NOTICE](NOTICE) and [CREDITS.md](CREDITS.md)).
- **Source code:** https://github.com/lioncodepsa/lioncode-firmware
- **Written offer for source code (GPLv3, section 6.b):** you can request it in writing at `lioncodepsa@proton.me` for at least three years from purchase.
- **Credits:** based on [PyPSADiag](https://github.com/Barracuda09/PyPSADiag) (Marc Postema) and [psa-seedkey-algorithm](https://github.com/ludwig-v/psa-seedkey-algorithm) (Ludwig V., Wouter Bokslag & Jason F.).

## Trademarks
Peugeot, Citroën, DS, Opel, Vauxhall, Toyota, Fiat, Stellantis, Apple CarPlay and Android Auto are registered trademarks of their respective owners. LionCode is an independent product, not affiliated with or endorsed by Stellantis N.V. or any of these brands.
