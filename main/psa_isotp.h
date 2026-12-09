#pragma once

#include <stdbool.h>
#include <stddef.h>
#include <stdint.h>
#include "esp_err.h"

#ifdef __cplusplus
extern "C" {
#endif

#define PSA_ISOTP_MAX_PAYLOAD 4095

/**
 * Inicializa el controlador TWAI del ESP32-C3 a 500 kbps (cola RX de 128 tramas).
 */
esp_err_t psa_can_init(int tx_gpio, int rx_gpio);

/**
 * Configura el filtro hardware del controlador TWAI:
 *   - rx_id > 0 (11 bits): acepta únicamente tramas con ese CAN ID en silicio.
 *   - rx_id == 0: acepta todas las tramas (TWAI_FILTER_CONFIG_ACCEPT_ALL).
 * Solo reinstala el driver si el filtro solicitado cambia.
 */
esp_err_t psa_can_set_filter(uint32_t rx_id);

/**
 * Configura direccionamiento extendido ISO-TP (LIN sobre UDS/CAN, ISO 15765-2):
 *   - ext_addr == 0: direccionamiento normal (sin byte N_TA).
 *   - ext_addr > 0 (ej. 0x47, 0x44, 0x48): antepone ext_addr en byte 0 de cada trama CAN.
 */
void psa_isotp_set_ext_addr(uint8_t ext_addr);
uint8_t psa_isotp_get_ext_addr(void);

/**
 * Recupera el bus TWAI si entró en estado BUS_OFF.
 */
void psa_can_check_recover(void);

/**
 * Descarta tramas pendientes en la cola RX del controlador TWAI.
 */
void psa_can_flush_rx(void);

/**
 * Envía una trama CAN estándar de 11 bits (8 bytes).
 */
esp_err_t psa_can_send_raw(uint32_t id, const uint8_t *data, uint8_t dlc, uint32_t timeout_ms);

/**
 * Envía un mensaje ISO-TP (Single Frame o Multi-Frame con Flow Control) a tx_id
 * escuchando Flow Control en rx_id.
 */
esp_err_t psa_isotp_send(uint32_t tx_id, uint32_t rx_id, const uint8_t *payload, size_t len, uint32_t timeout_ms);

/**
 * Recibe un mensaje ISO-TP (Single Frame o Multi-Frame enviando Flow Control a tx_id)
 * filtrado por rx_id. Maneja automáticamente respuestas 7F xx 78 (Response Pending).
 */
esp_err_t psa_isotp_recv(uint32_t tx_id, uint32_t rx_id, uint8_t *out_buf, size_t out_max, size_t *out_len, uint32_t timeout_ms);

/**
 * Transacción completa petición -> respuesta ISO-TP.
 */
esp_err_t psa_isotp_request(uint32_t tx_id, uint32_t rx_id,
                            const uint8_t *req, size_t req_len,
                            uint8_t *resp, size_t resp_max, size_t *resp_len,
                            uint32_t timeout_ms);

#ifdef __cplusplus
}
#endif
