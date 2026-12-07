#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include "esp_err.h"

#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
    PSA_PROTO_UDS = 0,
    PSA_PROTO_KWP_HAB,
    PSA_PROTO_KWP_IS,
} psa_protocol_t;

typedef struct {
    bool connected;
    uint32_t tx_id;
    uint32_t rx_id;
    psa_protocol_t protocol;
    bool unlocked;
} psa_session_status_t;

/**
 * Inicializa el motor de diagnóstico (mutex + tarea keep-alive).
 */
esp_err_t psa_diag_init(void);

/**
 * Convierte nombre de protocolo ("uds", "kwp_hab", "kwp_is") a enum.
 */
bool psa_proto_from_str(const char *s, psa_protocol_t *out);
const char *psa_proto_to_str(psa_protocol_t p);

/**
 * Abre sesión diagnóstica con la ECU (10 03 en UDS, 10 C0 en kwp_hab, 81 en kwp_is),
 * activa el filtro hardware TWAI para rx_id y arranca el keep-alive periódico.
 */
esp_err_t psa_diag_connect(uint32_t tx_id, uint32_t rx_id, psa_protocol_t proto,
                           char *err_msg, size_t err_msg_len);

/**
 * Cierra la sesión diagnóstica, detiene el keep-alive y restaura el filtro TWAI.
 */
esp_err_t psa_diag_disconnect(void);

/**
 * Devuelve el estado actual de la sesión.
 */
psa_session_status_t psa_diag_get_status(void);

/**
 * Lee una zona (hex string, ej. "F190", "2101" en UDS o "80", "A0" en KWP).
 * Devuelve los bytes de datos (sin la cabecera de respuesta 62 <zone> / 61 <zone>).
 */
esp_err_t psa_diag_read_zone(const char *zone_hex,
                             uint8_t *out_data, size_t out_max, size_t *out_len,
                             char *err_msg, size_t err_msg_len);

/**
 * Desbloquea la ECU con Security Access (2703/2704 en UDS, 2783/2784 en KWP),
 * respetando la espera de 2 s y reintentando ante NRC 0x37.
 * Si key_hex es vacío (ej. algunas ECU KWP), omite Seed-Key.
 */
esp_err_t psa_diag_unlock(const char *key_hex, char *err_msg, size_t err_msg_len);

/**
 * Escribe una zona (previo desbloqueo si se proporciona key_hex):
 *   - UDS: 2E + verificación read-back (22) + trazabilidad opcional.
 *   - KWP_HAB: 3B + verificación read-back (21).
 *   - KWP_IS (DAE_BVH2): trama 34 con cabecera, trazabilidad FD000000 y CRC16-X25.
 */
esp_err_t psa_diag_write_zone(const char *zone_hex,
                              const uint8_t *data, size_t data_len,
                              const char *key_hex, bool write_traceability,
                              char *err_msg, size_t err_msg_len);

/**
 * Escribe y verifica la trazabilidad segura PSA en UDS (2E 29 01 FD 00 00 00 01 01 01 -> 6E 29 01).
 * Útil para escribirla una sola vez al final de un lote de zonas.
 */
esp_err_t psa_diag_write_traceability(char *err_msg, size_t err_msg_len);

/**
 * Reinicia la ECU conectada:
 *   - UDS: 11 03 (si extended_sequence=true para IVI/BSRF/RTBM: 10 03 -> 19 02 09 -> 11 03).
 *   - KWP_HAB: 31 A8 00 -> 71 A8 01.
 */
esp_err_t psa_diag_reboot(bool extended_sequence, char *err_msg, size_t err_msg_len);

/**
 * Ejecuta una rutina UDS predefinida (según PyPSADiag):
 *   - "eco_exit"          : Salir de modo ahorro de energía en BSI2010 (752/652, DF0A 3C)
 *   - "battery"           : Registrar cambio de batería 12V en motor (6A8/688, DF20)
 *   - "scr_df2b"          : Reset fallos SCR/AdBlue DF2B en motor (6A8/688)
 *   - "scr_dd1e"          : Reset fallos SCR/AdBlue DD1E en motor (6A8/688)
 *   - "stop_start_off"    : Inhibir Stop & Start en motor (6A8/688, DFC7 02)
 *   - "stop_start_normal" : Stop & Start normal en motor (6A8/688, DFC7 00)
 * Si *opened_session es false al fallar con ESP_ERR_TIMEOUT, indica que la ECU no respondió
 * en el bus OBD activo (permite reintentar automáticamente en el otro par de pines).
 */
esp_err_t psa_diag_run_routine(const char *routine_id,
                               bool *opened_session,
                               char *detail_msg, size_t detail_msg_len);

/**
 * Lee fallos (DTCs) de la ECU (19 02 09 en UDS; 17 FF 00 en KWP).
 * Devuelve la respuesta cruda ISO-TP para parseo en la web con las tablas DTC.
 */
esp_err_t psa_diag_read_dtc(uint8_t *out_raw, size_t out_max, size_t *out_len,
                            char *err_msg, size_t err_msg_len);

/**
 * Borra fallos (DTCs) de la ECU (14 FF FF FF en UDS; 14 FF 00 en KWP).
 */
esp_err_t psa_diag_clear_dtc(char *err_msg, size_t err_msg_len);

/**
 * Envía una petición ISO-TP cruda (bytes) a la ECU conectada (o a tx_id/rx_id indicados).
 */
esp_err_t psa_diag_raw_request(uint32_t tx_id, uint32_t rx_id,
                               const uint8_t *req, size_t req_len,
                               uint8_t *resp, size_t resp_max, size_t *resp_len,
                               char *err_msg, size_t err_msg_len);

/* Utilidades hex y CRC16-X25 (polinomio 0x8408, init 0xFFFF, xorout 0xFFFF) */
int psa_hex_to_bytes(const char *hex, uint8_t *out, size_t out_max);
void psa_bytes_to_hex(const uint8_t *in, size_t len, char *out, size_t out_max);
uint16_t psa_crc16_x25(const uint8_t *data, size_t len);

#ifdef __cplusplus
}
#endif
