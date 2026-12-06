#include "psa_diag.h"
#include "psa_isotp.h"
#include "psa_seedkey.h"

#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "esp_log.h"
#include "freertos/FreeRTOS.h"
#include "freertos/semphr.h"
#include "freertos/task.h"

static const char *TAG = "PSA_DIAG";

#define DIAG_TIMEOUT_MS 2000
#define KEEPALIVE_PERIOD_MS 1500

static SemaphoreHandle_t s_bus_mutex = NULL;
static psa_session_status_t s_session = {0};

static void set_err(char *buf, size_t len, const char *msg) {
    if (buf && len > 0) {
        snprintf(buf, len, "%s", msg ? msg : "");
    }
}

int psa_hex_to_bytes(const char *hex, uint8_t *out, size_t out_max) {
    if (!hex || !out) return -1;
    size_t count = 0;
    int hi = -1;
    for (const char *p = hex; *p; ++p) {
        if (isspace((unsigned char)*p) || *p == ':' || *p == '-') continue;
        int v = -1;
        if (*p >= '0' && *p <= '9') v = *p - '0';
        else if (*p >= 'a' && *p <= 'f') v = *p - 'a' + 10;
        else if (*p >= 'A' && *p <= 'F') v = *p - 'A' + 10;
        else return -1;

        if (hi < 0) {
            hi = v;
        } else {
            if (count >= out_max) return -1;
            out[count++] = (uint8_t)((hi << 4) | v);
            hi = -1;
        }
    }
    if (hi >= 0) return -1; /* número impar de dígitos hex */
    return (int)count;
}

void psa_bytes_to_hex(const uint8_t *in, size_t len, char *out, size_t out_max) {
    if (!out || out_max == 0) return;
    size_t pos = 0;
    for (size_t i = 0; i < len && pos + 2 < out_max; ++i) {
        pos += (size_t)snprintf(out + pos, out_max - pos, "%02X", in[i]);
    }
    out[pos] = '\0';
}

bool psa_proto_from_str(const char *s, psa_protocol_t *out) {
    if (!s || !out) return false;
    if (strcmp(s, "uds") == 0) {
        *out = PSA_PROTO_UDS;
        return true;
    }
    if (strcmp(s, "kwp_hab") == 0) {
        *out = PSA_PROTO_KWP_HAB;
        return true;
    }
    if (strcmp(s, "kwp_is") == 0) {
        *out = PSA_PROTO_KWP_IS;
        return true;
    }
    return false;
}

const char *psa_proto_to_str(psa_protocol_t p) {
    switch (p) {
        case PSA_PROTO_UDS: return "uds";
        case PSA_PROTO_KWP_HAB: return "kwp_hab";
        case PSA_PROTO_KWP_IS: return "kwp_is";
        default: return "uds";
    }
}

static void keepalive_task(void *arg) {
    (void)arg;
    for (;;) {
        vTaskDelay(pdMS_TO_TICKS(KEEPALIVE_PERIOD_MS));
        if (!s_session.connected) continue;

        if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(100)) == pdTRUE) {
            if (s_session.connected) {
                uint8_t ka_frame[8] = {0};
                if (s_session.protocol == PSA_PROTO_UDS) {
                    /* TesterPresent sin respuesta (3E 80) */
                    ka_frame[0] = 0x02;
                    ka_frame[1] = 0x3E;
                    ka_frame[2] = 0x80;
                } else {
                    /* KWP2000 TesterPresent (3E) */
                    ka_frame[0] = 0x01;
                    ka_frame[1] = 0x3E;
                }
                psa_can_send_raw(s_session.tx_id, ka_frame, 8, 100);
            }
            xSemaphoreGive(s_bus_mutex);
        }
    }
}

esp_err_t psa_diag_init(void) {
    if (!s_bus_mutex) {
        s_bus_mutex = xSemaphoreCreateMutex();
        if (!s_bus_mutex) return ESP_ERR_NO_MEM;
        xTaskCreate(keepalive_task, "psa_ka", 2048, NULL, 4, NULL);
    }
    return ESP_OK;
}

psa_session_status_t psa_diag_get_status(void) {
    return s_session;
}

static bool is_negative_resp(const uint8_t *resp, size_t len, uint8_t *nrc) {
    if (len >= 3 && resp[0] == 0x7F) {
        if (nrc) *nrc = resp[2];
        return true;
    }
    return false;
}

esp_err_t psa_diag_connect(uint32_t tx_id, uint32_t rx_id, psa_protocol_t proto,
                           char *err_msg, size_t err_msg_len) {
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    uint8_t req[2] = {0};
    size_t req_len = 0;
    uint8_t expected_pos = 0;

    if (proto == PSA_PROTO_UDS) {
        req[0] = 0x10; req[1] = 0x03; req_len = 2; expected_pos = 0x50;
    } else if (proto == PSA_PROTO_KWP_HAB) {
        req[0] = 0x10; req[1] = 0xC0; req_len = 2; expected_pos = 0x50;
    } else {
        req[0] = 0x81; req_len = 1; expected_pos = 0xC1;
    }

    uint8_t resp[64] = {0};
    size_t resp_len = 0;
    esp_err_t err = psa_isotp_request(tx_id, rx_id, req, req_len, resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);

    if (err != ESP_OK) {
        s_session.connected = false;
        xSemaphoreGive(s_bus_mutex);
        set_err(err_msg, err_msg_len, "Sin respuesta de la ECU (revisa contacto ON y pines OBD 3/8 o 6/14)");
        return err;
    }

    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "Sesión rechazada por ECU (NRC 0x%02X)", nrc);
        set_err(err_msg, err_msg_len, tmp);
        s_session.connected = false;
        xSemaphoreGive(s_bus_mutex);
        return ESP_FAIL;
    }

    if (resp_len < 1 || resp[0] != expected_pos) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "Respuesta inesperada al abrir sesión (0x%02X)", resp_len ? resp[0] : 0);
        set_err(err_msg, err_msg_len, tmp);
        s_session.connected = false;
        xSemaphoreGive(s_bus_mutex);
        return ESP_ERR_INVALID_RESPONSE;
    }

    s_session.connected = true;
    s_session.tx_id = tx_id;
    s_session.rx_id = rx_id;
    s_session.protocol = proto;
    s_session.unlocked = false;

    ESP_LOGI(TAG, "Conectado a ECU TX=0x%03lX RX=0x%03lX proto=%s",
             (unsigned long)tx_id, (unsigned long)rx_id, psa_proto_to_str(proto));
    xSemaphoreGive(s_bus_mutex);
    return ESP_OK;
}

esp_err_t psa_diag_disconnect(void) {
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(1000)) != pdTRUE) {
        return ESP_ERR_TIMEOUT;
    }
    if (s_session.connected) {
        uint8_t req[2] = {0};
        size_t req_len = 0;
        if (s_session.protocol == PSA_PROTO_UDS) {
            req[0] = 0x10; req[1] = 0x01; req_len = 2;
        } else if (s_session.protocol == PSA_PROTO_KWP_HAB) {
            req[0] = 0x10; req[1] = 0x81; req_len = 2;
        } else {
            req[0] = 0x82; req_len = 1;
        }
        psa_isotp_send(s_session.tx_id, s_session.rx_id, req, req_len, 200);
    }
    s_session.connected = false;
    s_session.unlocked = false;
    xSemaphoreGive(s_bus_mutex);
    return ESP_OK;
}

esp_err_t psa_diag_read_zone(const char *zone_hex,
                             uint8_t *out_data, size_t out_max, size_t *out_len,
                             char *err_msg, size_t err_msg_len) {
    if (!s_session.connected) {
        set_err(err_msg, err_msg_len, "No conectado a ninguna ECU");
        return ESP_ERR_INVALID_STATE;
    }

    uint8_t zbytes[4] = {0};
    int zlen = psa_hex_to_bytes(zone_hex, zbytes, sizeof(zbytes));
    if (zlen <= 0 || zlen > 2) {
        set_err(err_msg, err_msg_len, "Código de zona inválido");
        return ESP_ERR_INVALID_ARG;
    }

    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    uint8_t req[4] = {0};
    req[0] = (s_session.protocol == PSA_PROTO_UDS) ? 0x22 : 0x21;
    memcpy(&req[1], zbytes, (size_t)zlen);
    size_t req_len = (size_t)(1 + zlen);

    uint8_t *resp = malloc(PSA_ISOTP_MAX_PAYLOAD);
    if (!resp) {
        xSemaphoreGive(s_bus_mutex);
        set_err(err_msg, err_msg_len, "Sin memoria");
        return ESP_ERR_NO_MEM;
    }

    size_t resp_len = 0;
    esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req, req_len, resp, PSA_ISOTP_MAX_PAYLOAD, &resp_len, DIAG_TIMEOUT_MS);
    xSemaphoreGive(s_bus_mutex);

    if (err != ESP_OK) {
        free(resp);
        set_err(err_msg, err_msg_len, "Timeout leyendo zona");
        return err;
    }

    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "NRC 0x%02X leyendo zona %s", nrc, zone_hex);
        set_err(err_msg, err_msg_len, tmp);
        free(resp);
        return ESP_FAIL;
    }

    uint8_t expected_sid = (s_session.protocol == PSA_PROTO_UDS) ? 0x62 : 0x61;
    size_t hdr_len = (size_t)(1 + zlen);
    if (resp_len < hdr_len || resp[0] != expected_sid) {
        set_err(err_msg, err_msg_len, "Respuesta inesperada leyendo zona");
        free(resp);
        return ESP_ERR_INVALID_RESPONSE;
    }

    size_t data_len = resp_len - hdr_len;
    if (data_len > out_max) data_len = out_max;
    memcpy(out_data, resp + hdr_len, data_len);
    *out_len = data_len;
    free(resp);
    return ESP_OK;
}

static esp_err_t unlock_locked(const char *key_hex, char *err_msg, size_t err_msg_len) {
    if (!key_hex || key_hex[0] == '\0') {
        s_session.unlocked = true;
        return ESP_OK;
    }

    uint8_t kbytes[2] = {0};
    if (psa_hex_to_bytes(key_hex, kbytes, sizeof(kbytes)) != 2) {
        set_err(err_msg, err_msg_len, "Clave Seed-Key inválida (deben ser 4 dígitos hex, ej. B4E0)");
        return ESP_ERR_INVALID_ARG;
    }
    uint16_t pin = ((uint16_t)kbytes[0] << 8) | kbytes[1];

    uint8_t req_seed[2] = {0x27, (s_session.protocol == PSA_PROTO_UDS) ? 0x03 : 0x83};
    uint8_t resp[32] = {0};
    size_t resp_len = 0;

    esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req_seed, 2, resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
    if (err != ESP_OK) {
        set_err(err_msg, err_msg_len, "Timeout solicitando semilla (27)");
        return err;
    }

    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "Seed rechazada (NRC 0x%02X)", nrc);
        set_err(err_msg, err_msg_len, tmp);
        return ESP_FAIL;
    }

    if (resp_len < 6 || resp[0] != 0x67) {
        set_err(err_msg, err_msg_len, "Respuesta Seed inválida");
        return ESP_ERR_INVALID_RESPONSE;
    }

    uint32_t seed = ((uint32_t)resp[2] << 24) |
                    ((uint32_t)resp[3] << 16) |
                    ((uint32_t)resp[4] << 8)  |
                    ((uint32_t)resp[5]);

    /* Si seed == 0x00000000 la ECU ya está desbloqueada */
    if (seed == 0) {
        s_session.unlocked = true;
        return ESP_OK;
    }

    uint32_t key = psa_seedkey_compute(pin, seed);
    uint8_t send_key[6] = {
        0x27,
        (s_session.protocol == PSA_PROTO_UDS) ? 0x04 : 0x84,
        (uint8_t)((key >> 24) & 0xFF),
        (uint8_t)((key >> 16) & 0xFF),
        (uint8_t)((key >> 8) & 0xFF),
        (uint8_t)(key & 0xFF),
    };

    resp_len = 0;
    err = psa_isotp_request(s_session.tx_id, s_session.rx_id, send_key, 6, resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
    if (err != ESP_OK) {
        set_err(err_msg, err_msg_len, "Timeout enviando clave calculada");
        return err;
    }

    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "Clave rechazada por ECU (NRC 0x%02X) — revisa la clave elegida", nrc);
        set_err(err_msg, err_msg_len, tmp);
        return ESP_FAIL;
    }

    if (resp_len < 2 || resp[0] != 0x67) {
        set_err(err_msg, err_msg_len, "Respuesta inesperada al desbloquear");
        return ESP_ERR_INVALID_RESPONSE;
    }

    s_session.unlocked = true;
    ESP_LOGI(TAG, "ECU desbloqueada correctamente (pin=0x%04X)", pin);
    return ESP_OK;
}

esp_err_t psa_diag_unlock(const char *key_hex, char *err_msg, size_t err_msg_len) {
    if (!s_session.connected) {
        set_err(err_msg, err_msg_len, "No conectado a ninguna ECU");
        return ESP_ERR_INVALID_STATE;
    }
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }
    esp_err_t err = unlock_locked(key_hex, err_msg, err_msg_len);
    xSemaphoreGive(s_bus_mutex);
    return err;
}

esp_err_t psa_diag_write_zone(const char *zone_hex,
                              const uint8_t *data, size_t data_len,
                              const char *key_hex, bool write_traceability,
                              char *err_msg, size_t err_msg_len) {
    if (!s_session.connected) {
        set_err(err_msg, err_msg_len, "No conectado a ninguna ECU");
        return ESP_ERR_INVALID_STATE;
    }
    if (!data || data_len == 0 || data_len > PSA_ISOTP_MAX_PAYLOAD - 4) {
        set_err(err_msg, err_msg_len, "Datos de escritura inválidos");
        return ESP_ERR_INVALID_ARG;
    }

    uint8_t zbytes[4] = {0};
    int zlen = psa_hex_to_bytes(zone_hex, zbytes, sizeof(zbytes));
    if (zlen <= 0 || zlen > 2) {
        set_err(err_msg, err_msg_len, "Código de zona inválido");
        return ESP_ERR_INVALID_ARG;
    }

    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(5000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    if (!s_session.unlocked && key_hex && key_hex[0] != '\0') {
        esp_err_t uerr = unlock_locked(key_hex, err_msg, err_msg_len);
        if (uerr != ESP_OK) {
            xSemaphoreGive(s_bus_mutex);
            return uerr;
        }
    }

    size_t req_len = (size_t)(1 + zlen) + data_len;
    uint8_t *req = malloc(req_len);
    if (!req) {
        xSemaphoreGive(s_bus_mutex);
        set_err(err_msg, err_msg_len, "Sin memoria");
        return ESP_ERR_NO_MEM;
    }

    uint8_t write_sid = 0x2E;
    uint8_t expected_pos = 0x6E;
    if (s_session.protocol == PSA_PROTO_KWP_HAB) {
        write_sid = 0x3B; expected_pos = 0x7B;
    } else if (s_session.protocol == PSA_PROTO_KWP_IS) {
        write_sid = 0x34; expected_pos = 0x74;
    }

    req[0] = write_sid;
    memcpy(&req[1], zbytes, (size_t)zlen);
    memcpy(&req[1 + zlen], data, data_len);

    uint8_t resp[64] = {0};
    size_t resp_len = 0;
    esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req, req_len, resp, sizeof(resp), &resp_len, 4000);
    free(req);

    if (err != ESP_OK) {
        xSemaphoreGive(s_bus_mutex);
        set_err(err_msg, err_msg_len, "Timeout escribiendo zona");
        return err;
    }

    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "Escritura rechazada (NRC 0x%02X) en zona %s", nrc, zone_hex);
        set_err(err_msg, err_msg_len, tmp);
        xSemaphoreGive(s_bus_mutex);
        return ESP_FAIL;
    }

    if (resp_len < 1 || resp[0] != expected_pos) {
        set_err(err_msg, err_msg_len, "Respuesta inesperada al escribir zona");
        xSemaphoreGive(s_bus_mutex);
        return ESP_ERR_INVALID_RESPONSE;
    }

    /* En UDS escribir trazabilidad PSA (2E 29 01 FD 00 00 00 01 01 01) */
    if (write_traceability && s_session.protocol == PSA_PROTO_UDS) {
        static const uint8_t trace_req[10] = {0x2E, 0x29, 0x01, 0xFD, 0x00, 0x00, 0x00, 0x01, 0x01, 0x01};
        resp_len = 0;
        psa_isotp_request(s_session.tx_id, s_session.rx_id, trace_req, sizeof(trace_req), resp, sizeof(resp), &resp_len, 2000);
    }

    xSemaphoreGive(s_bus_mutex);
    return ESP_OK;
}

esp_err_t psa_diag_read_dtc(uint8_t *out_raw, size_t out_max, size_t *out_len,
                            char *err_msg, size_t err_msg_len) {
    if (!s_session.connected) {
        set_err(err_msg, err_msg_len, "No conectado a ninguna ECU");
        return ESP_ERR_INVALID_STATE;
    }
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    uint8_t req[3];
    if (s_session.protocol == PSA_PROTO_UDS) {
        req[0] = 0x19; req[1] = 0x02; req[2] = 0x09;
    } else {
        req[0] = 0x17; req[1] = 0xFF; req[2] = 0x00;
    }

    esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req, 3, out_raw, out_max, out_len, DIAG_TIMEOUT_MS);
    xSemaphoreGive(s_bus_mutex);

    if (err != ESP_OK) {
        set_err(err_msg, err_msg_len, "Timeout leyendo DTCs");
        return err;
    }
    uint8_t nrc = 0;
    if (is_negative_resp(out_raw, *out_len, &nrc)) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "Lectura DTC rechazada (NRC 0x%02X)", nrc);
        set_err(err_msg, err_msg_len, tmp);
        return ESP_FAIL;
    }
    return ESP_OK;
}

esp_err_t psa_diag_clear_dtc(char *err_msg, size_t err_msg_len) {
    if (!s_session.connected) {
        set_err(err_msg, err_msg_len, "No conectado a ninguna ECU");
        return ESP_ERR_INVALID_STATE;
    }
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    uint8_t req[4];
    size_t req_len = 0;
    if (s_session.protocol == PSA_PROTO_UDS) {
        req[0] = 0x14; req[1] = 0xFF; req[2] = 0xFF; req[3] = 0xFF; req_len = 4;
    } else {
        req[0] = 0x14; req[1] = 0xFF; req[2] = 0x00; req_len = 3;
    }

    uint8_t resp[32] = {0};
    size_t resp_len = 0;
    esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req, req_len, resp, sizeof(resp), &resp_len, 3000);
    xSemaphoreGive(s_bus_mutex);

    if (err != ESP_OK) {
        set_err(err_msg, err_msg_len, "Timeout borrando DTCs");
        return err;
    }
    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "Borrado DTC rechazado (NRC 0x%02X)", nrc);
        set_err(err_msg, err_msg_len, tmp);
        return ESP_FAIL;
    }
    return ESP_OK;
}

esp_err_t psa_diag_raw_request(uint32_t tx_id, uint32_t rx_id,
                               const uint8_t *req, size_t req_len,
                               uint8_t *resp, size_t resp_max, size_t *resp_len,
                               char *err_msg, size_t err_msg_len) {
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }
    esp_err_t err = psa_isotp_request(tx_id, rx_id, req, req_len, resp, resp_max, resp_len, DIAG_TIMEOUT_MS);
    xSemaphoreGive(s_bus_mutex);
    if (err != ESP_OK) {
        set_err(err_msg, err_msg_len, "Timeout en petición raw ISO-TP");
    }
    return err;
}
