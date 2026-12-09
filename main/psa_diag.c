#include "psa_diag.h"
#include "psa_isotp.h"
#include "psa_seedkey.h"

#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/semphr.h"
#include "freertos/task.h"

static const char *TAG = "PSA_DIAG";

#define DIAG_TIMEOUT_MS         2000
#define KEEPALIVE_PERIOD_MS     1500
#define KEEPALIVE_TASK_PRIO     6
#define SESSION_SETTLE_MS       500
#define SEEDKEY_DELAY_MS        2000
#define SEEDKEY_MAX_RETRIES     8
#define WRITE_STEP_SETTLE_MS    200
#define ROUTINE_POLL_MS         250

static SemaphoreHandle_t s_bus_mutex = NULL;
static psa_session_status_t s_session = {0};
static volatile bool s_ka_paused = false;

static int64_t diag_now_ms(void) {
    return esp_timer_get_time() / 1000;
}

static void set_err(char *buf, size_t len, const char *msg) {
    if (buf && len > 0) {
        snprintf(buf, len, "%s", msg ? msg : "");
    }
}

uint16_t psa_crc16_x25(const uint8_t *data, size_t len) {
    uint16_t crc = 0xFFFF;
    if (!data) return 0xBEEF;
    for (size_t i = 0; i < len; ++i) {
        crc ^= (uint16_t)data[i];
        for (int b = 0; b < 8; ++b) {
            if (crc & 0x0001U) {
                crc = (uint16_t)((crc >> 1) ^ 0x8408U);
            } else {
                crc >>= 1;
            }
        }
    }
    return (uint16_t)(crc ^ 0xFFFFU);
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
        if (!s_session.connected || s_ka_paused) continue;

        if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(100)) == pdTRUE) {
            if (s_session.connected && !s_ka_paused) {
                uint8_t ka_frame[8] = {0};
                size_t off = (s_session.lin_id != 0) ? 1 : 0;
                if (off) ka_frame[0] = s_session.lin_id;
                if (s_session.protocol == PSA_PROTO_UDS) {
                    /* TesterPresent sin respuesta (3E 80) */
                    ka_frame[off]     = 0x02;
                    ka_frame[off + 1] = 0x3E;
                    ka_frame[off + 2] = 0x80;
                } else {
                    /* KWP2000 TesterPresent (3E) */
                    ka_frame[off]     = 0x01;
                    ka_frame[off + 1] = 0x3E;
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
        xTaskCreate(keepalive_task, "psa_ka", 2048, NULL, KEEPALIVE_TASK_PRIO, NULL);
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

esp_err_t psa_diag_connect(uint32_t tx_id, uint32_t rx_id, uint8_t lin_id, psa_protocol_t proto,
                           char *err_msg, size_t err_msg_len) {
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    s_ka_paused = true;
    psa_isotp_set_ext_addr(lin_id);

    /* Activar filtro hardware TWAI para rx_id antes de abrir sesión */
    esp_err_t ferr = psa_can_set_filter(rx_id);
    if (ferr != ESP_OK) {
        psa_isotp_set_ext_addr(s_session.connected ? s_session.lin_id : 0);
        s_ka_paused = false;
        xSemaphoreGive(s_bus_mutex);
        set_err(err_msg, err_msg_len, "Error configurando filtro hardware CAN");
        return ferr;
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
        s_session.lin_id = 0;
        psa_isotp_set_ext_addr(0);
        s_ka_paused = false;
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
        s_session.lin_id = 0;
        psa_isotp_set_ext_addr(0);
        s_ka_paused = false;
        xSemaphoreGive(s_bus_mutex);
        return ESP_FAIL;
    }

    if (resp_len < 1 || resp[0] != expected_pos) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "Respuesta inesperada al abrir sesión (0x%02X)", resp_len ? resp[0] : 0);
        set_err(err_msg, err_msg_len, tmp);
        s_session.connected = false;
        s_session.lin_id = 0;
        psa_isotp_set_ext_addr(0);
        s_ka_paused = false;
        xSemaphoreGive(s_bus_mutex);
        return ESP_ERR_INVALID_RESPONSE;
    }

    s_session.connected = true;
    s_session.tx_id = tx_id;
    s_session.rx_id = rx_id;
    s_session.lin_id = lin_id;
    s_session.protocol = proto;
    s_session.unlocked = false;

    /* Espera de estabilización tras abrir sesión (PyPSADiag: time.sleep(0.5)) */
    vTaskDelay(pdMS_TO_TICKS(SESSION_SETTLE_MS));
    s_ka_paused = false;

    ESP_LOGI(TAG, "Conectado a ECU TX=0x%03lX RX=0x%03lX LIN=0x%02X proto=%s",
             (unsigned long)tx_id, (unsigned long)rx_id, (unsigned)lin_id, psa_proto_to_str(proto));
    xSemaphoreGive(s_bus_mutex);
    return ESP_OK;
}

esp_err_t psa_diag_disconnect(void) {
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(1000)) != pdTRUE) {
        return ESP_ERR_TIMEOUT;
    }
    s_ka_paused = true;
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
    s_session.lin_id = 0;
    psa_isotp_set_ext_addr(0);
    (void)psa_can_set_filter(0);
    s_ka_paused = false;
    xSemaphoreGive(s_bus_mutex);
    return ESP_OK;
}

static esp_err_t read_zone_locked(const uint8_t *zbytes, int zlen,
                                  uint8_t *out_data, size_t out_max, size_t *out_len,
                                  char *err_msg, size_t err_msg_len) {
    uint8_t req[4] = {0};
    req[0] = (s_session.protocol == PSA_PROTO_UDS) ? 0x22 : 0x21;
    memcpy(&req[1], zbytes, (size_t)zlen);
    size_t req_len = (size_t)(1 + zlen);

    uint8_t *resp = malloc(PSA_ISOTP_MAX_PAYLOAD);
    if (!resp) {
        set_err(err_msg, err_msg_len, "Sin memoria");
        return ESP_ERR_NO_MEM;
    }

    size_t resp_len = 0;
    esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req, req_len,
                                      resp, PSA_ISOTP_MAX_PAYLOAD, &resp_len, DIAG_TIMEOUT_MS);
    if (err != ESP_OK) {
        free(resp);
        set_err(err_msg, err_msg_len, "Timeout leyendo zona");
        return err;
    }

    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[64];
        snprintf(tmp, sizeof(tmp), "NRC 0x%02X leyendo zona", nrc);
        set_err(err_msg, err_msg_len, tmp);
        free(resp);
        return ESP_FAIL;
    }

    uint8_t expected_sid = (s_session.protocol == PSA_PROTO_UDS) ? 0x62 : 0x61;
    size_t hdr_len = (size_t)(1 + zlen);
    if (resp_len < hdr_len || resp[0] != expected_sid || memcmp(&resp[1], zbytes, (size_t)zlen) != 0) {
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

    esp_err_t err = read_zone_locked(zbytes, zlen, out_data, out_max, out_len, err_msg, err_msg_len);
    xSemaphoreGive(s_bus_mutex);
    return err;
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

    uint8_t req_sub = (s_session.protocol == PSA_PROTO_UDS) ? 0x03 : 0x83;
    uint8_t rsp_sub = (s_session.protocol == PSA_PROTO_UDS) ? 0x04 : 0x84;
    uint8_t req_seed[2] = {0x27, req_sub};
    uint8_t resp[32] = {0};
    size_t resp_len = 0;

    /* Reintento ante NRC 0x37 (Required time delay not expired), igual que PyPSADiag */
    bool got_seed = false;
    for (int attempt = 0; attempt < SEEDKEY_MAX_RETRIES; ++attempt) {
        resp_len = 0;
        esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id,
                                          req_seed, 2, resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
        if (err != ESP_OK) {
            set_err(err_msg, err_msg_len, "Timeout solicitando semilla (27)");
            return err;
        }

        uint8_t nrc = 0;
        if (is_negative_resp(resp, resp_len, &nrc)) {
            if (nrc == 0x37 && attempt + 1 < SEEDKEY_MAX_RETRIES) {
                ESP_LOGW(TAG, "ECU en espera de seguridad (NRC 0x37), reintentando en 2 s...");
                vTaskDelay(pdMS_TO_TICKS(SEEDKEY_DELAY_MS));
                continue;
            }
            char tmp[80];
            snprintf(tmp, sizeof(tmp), "Seed rechazada (NRC 0x%02X)", nrc);
            set_err(err_msg, err_msg_len, tmp);
            return ESP_FAIL;
        }

        if (resp_len == 6 && resp[0] == 0x67 && resp[1] == req_sub) {
            got_seed = true;
            break;
        }

        set_err(err_msg, err_msg_len, "Respuesta Seed inválida");
        return ESP_ERR_INVALID_RESPONSE;
    }

    if (!got_seed) {
        set_err(err_msg, err_msg_len, "No se obtuvo semilla tras reintentos (NRC 0x37)");
        return ESP_ERR_TIMEOUT;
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

    /* Espera obligatoria de 2 s antes de enviar la clave (PyPSADiag) */
    vTaskDelay(pdMS_TO_TICKS(SEEDKEY_DELAY_MS));

    uint32_t key = psa_seedkey_compute(pin, seed);
    uint8_t send_key[6] = {
        0x27,
        rsp_sub,
        (uint8_t)((key >> 24) & 0xFF),
        (uint8_t)((key >> 16) & 0xFF),
        (uint8_t)((key >> 8) & 0xFF),
        (uint8_t)(key & 0xFF),
    };

    resp_len = 0;
    esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id,
                                      send_key, 6, resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
    if (err != ESP_OK) {
        set_err(err_msg, err_msg_len, "Timeout enviando clave calculada");
        return err;
    }

    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[96];
        snprintf(tmp, sizeof(tmp), "Clave rechazada por ECU (NRC 0x%02X) — revisa la clave elegida", nrc);
        set_err(err_msg, err_msg_len, tmp);
        return ESP_FAIL;
    }

    if (resp_len < 2 || resp[0] != 0x67 || resp[1] != rsp_sub) {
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
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(5000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }
    s_ka_paused = true;
    esp_err_t err = unlock_locked(key_hex, err_msg, err_msg_len);
    s_ka_paused = false;
    xSemaphoreGive(s_bus_mutex);
    return err;
}

static esp_err_t write_traceability_locked(char *err_msg, size_t err_msg_len) {
    if (s_session.protocol != PSA_PROTO_UDS) {
        return ESP_OK;
    }
    /* Lectura previa de trazabilidad (22 29 01) antes de escribir, igual que PyPSADiag */
    static const uint8_t read_trace_req[3] = {0x22, 0x29, 0x01};
    uint8_t resp[32] = {0};
    size_t resp_len = 0;
    (void)psa_isotp_request(s_session.tx_id, s_session.rx_id,
                            read_trace_req, sizeof(read_trace_req),
                            resp, sizeof(resp), &resp_len, 2000);
    vTaskDelay(pdMS_TO_TICKS(WRITE_STEP_SETTLE_MS));

    static const uint8_t trace_req[10] = {
        0x2E, 0x29, 0x01, 0xFD, 0x00, 0x00, 0x00, 0x01, 0x01, 0x01
    };
    resp_len = 0;

    esp_err_t err = psa_isotp_request(s_session.tx_id, s_session.rx_id,
                                      trace_req, sizeof(trace_req),
                                      resp, sizeof(resp), &resp_len, 3000);
    if (err != ESP_OK) {
        set_err(err_msg, err_msg_len, "Timeout escribiendo trazabilidad (2E 29 01)");
        return err;
    }

    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[80];
        snprintf(tmp, sizeof(tmp), "Trazabilidad rechazada por ECU (NRC 0x%02X)", nrc);
        set_err(err_msg, err_msg_len, tmp);
        return ESP_FAIL;
    }

    if (resp_len < 3 || resp[0] != 0x6E || resp[1] != 0x29 || resp[2] != 0x01) {
        set_err(err_msg, err_msg_len, "Respuesta inesperada escribiendo trazabilidad");
        return ESP_ERR_INVALID_RESPONSE;
    }

    return ESP_OK;
}

esp_err_t psa_diag_write_traceability(char *err_msg, size_t err_msg_len) {
    if (!s_session.connected) {
        set_err(err_msg, err_msg_len, "No conectado a ninguna ECU");
        return ESP_ERR_INVALID_STATE;
    }
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(5000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }
    s_ka_paused = true;
    esp_err_t err = write_traceability_locked(err_msg, err_msg_len);
    s_ka_paused = false;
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

    s_ka_paused = true;

    if (!s_session.unlocked && key_hex && key_hex[0] != '\0') {
        esp_err_t uerr = unlock_locked(key_hex, err_msg, err_msg_len);
        if (uerr != ESP_OK) {
            s_ka_paused = false;
            xSemaphoreGive(s_bus_mutex);
            return uerr;
        }
    }

    /* Pausa previa + lectura de comprobación previa a escritura (igual que PyPSADiag _write_batch_zone) */
    vTaskDelay(pdMS_TO_TICKS(WRITE_STEP_SETTLE_MS));
    {
        uint8_t *pre_buf = malloc(256);
        if (pre_buf) {
            size_t pre_len = 0;
            char pre_err[32] = {0};
            (void)read_zone_locked(zbytes, zlen, pre_buf, 256, &pre_len, pre_err, sizeof(pre_err));
            free(pre_buf);
        }
    }
    vTaskDelay(pdMS_TO_TICKS(WRITE_STEP_SETTLE_MS));

    uint8_t resp[64] = {0};
    size_t resp_len = 0;
    esp_err_t err = ESP_FAIL;

    if (s_session.protocol == PSA_PROTO_KWP_IS) {
        /* Formato PyPSADiag KWP_IS (ej. DAE_BVH2):
         * 34 <zone(1B)> 00 00 00 06 <data[0]> <data[2]> FD 00 00 00 <crc_lo> <crc_hi>
         */
        if (zlen != 1 || data_len < 3) {
            s_ka_paused = false;
            xSemaphoreGive(s_bus_mutex);
            set_err(err_msg, err_msg_len, "Zona KWP_IS inválida (requiere zona de 1 byte y >= 3 bytes de datos)");
            return ESP_ERR_INVALID_ARG;
        }
        uint8_t kwp_is_req[14] = {
            0x34, zbytes[0],
            0x00, 0x00, 0x00, /* address */
            0x06,             /* size = 6 (idx + val + FD000000) */
            data[0],          /* indexTelecodage */
            data[2],          /* zoneData */
            0xFD, 0x00, 0x00, 0x00, /* securedTraceability */
            0x00, 0x00        /* CRC16-X25 LE */
        };
        uint16_t crc = psa_crc16_x25(kwp_is_req, 12);
        kwp_is_req[12] = (uint8_t)(crc & 0xFFU);
        kwp_is_req[13] = (uint8_t)((crc >> 8) & 0xFFU);

        err = psa_isotp_request(s_session.tx_id, s_session.rx_id,
                                kwp_is_req, sizeof(kwp_is_req),
                                resp, sizeof(resp), &resp_len, 4000);
        if (err != ESP_OK) {
            s_ka_paused = false;
            xSemaphoreGive(s_bus_mutex);
            set_err(err_msg, err_msg_len, "Timeout escribiendo zona KWP_IS");
            return err;
        }

        uint8_t nrc = 0;
        if (is_negative_resp(resp, resp_len, &nrc)) {
            char tmp[80];
            snprintf(tmp, sizeof(tmp), "Escritura KWP_IS rechazada (NRC 0x%02X) en zona %s", nrc, zone_hex);
            set_err(err_msg, err_msg_len, tmp);
            s_ka_paused = false;
            xSemaphoreGive(s_bus_mutex);
            return ESP_FAIL;
        }

        if (resp_len >= 2 && resp[0] == 0x74 && resp[1] == 0xA0) {
            set_err(err_msg, err_msg_len, "Checksum CRC16-X25 rechazado por ECU (74 A0)");
            s_ka_paused = false;
            xSemaphoreGive(s_bus_mutex);
            return ESP_FAIL;
        }

        if (resp_len < 2 || resp[0] != 0x74 || resp[1] != 0x02) {
            set_err(err_msg, err_msg_len, "Respuesta inesperada al escribir zona KWP_IS");
            s_ka_paused = false;
            xSemaphoreGive(s_bus_mutex);
            return ESP_ERR_INVALID_RESPONSE;
        }

        s_ka_paused = false;
        xSemaphoreGive(s_bus_mutex);
        return ESP_OK;
    }

    /* UDS (2E) o KWP_HAB (3B) */
    size_t req_len = (size_t)(1 + zlen) + data_len;
    uint8_t *req = malloc(req_len);
    if (!req) {
        s_ka_paused = false;
        xSemaphoreGive(s_bus_mutex);
        set_err(err_msg, err_msg_len, "Sin memoria");
        return ESP_ERR_NO_MEM;
    }

    uint8_t write_sid = (s_session.protocol == PSA_PROTO_UDS) ? 0x2E : 0x3B;
    uint8_t expected_pos = (s_session.protocol == PSA_PROTO_UDS) ? 0x6E : 0x7B;

    req[0] = write_sid;
    memcpy(&req[1], zbytes, (size_t)zlen);
    memcpy(&req[1 + zlen], data, data_len);

    err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req, req_len, resp, sizeof(resp), &resp_len, 4000);
    free(req);

    if (err != ESP_OK) {
        s_ka_paused = false;
        xSemaphoreGive(s_bus_mutex);
        set_err(err_msg, err_msg_len, "Timeout escribiendo zona");
        return err;
    }

    uint8_t nrc = 0;
    if (is_negative_resp(resp, resp_len, &nrc)) {
        char tmp[80];
        snprintf(tmp, sizeof(tmp), "Escritura rechazada (NRC 0x%02X) en zona %s", nrc, zone_hex);
        set_err(err_msg, err_msg_len, tmp);
        s_ka_paused = false;
        xSemaphoreGive(s_bus_mutex);
        return ESP_FAIL;
    }

    if (resp_len < (size_t)(1 + zlen) || resp[0] != expected_pos ||
        memcmp(&resp[1], zbytes, (size_t)zlen) != 0) {
        set_err(err_msg, err_msg_len, "Respuesta inesperada al escribir zona");
        s_ka_paused = false;
        xSemaphoreGive(s_bus_mutex);
        return ESP_ERR_INVALID_RESPONSE;
    }

    /* Verificación read-back (22 / 21), igual que PyPSADiag */
    vTaskDelay(pdMS_TO_TICKS(WRITE_STEP_SETTLE_MS));
    uint8_t *verify_buf = malloc(data_len + 16);
    if (verify_buf) {
        size_t verify_len = 0;
        char v_err[64] = {0};
        esp_err_t verr = read_zone_locked(zbytes, zlen, verify_buf, data_len + 16, &verify_len, v_err, sizeof(v_err));
        bool match = (verr == ESP_OK && verify_len == data_len && memcmp(verify_buf, data, data_len) == 0);
        free(verify_buf);
        if (!match) {
            char tmp[96];
            snprintf(tmp, sizeof(tmp), "Zona %s escrita pero verificación read-back no coincide", zone_hex);
            set_err(err_msg, err_msg_len, tmp);
            s_ka_paused = false;
            xSemaphoreGive(s_bus_mutex);
            return ESP_ERR_INVALID_RESPONSE;
        }
    }

    /* Trazabilidad PSA opcional (verificando 6E 29 01) */
    if (write_traceability && s_session.protocol == PSA_PROTO_UDS) {
        esp_err_t terr = write_traceability_locked(err_msg, err_msg_len);
        if (terr != ESP_OK) {
            s_ka_paused = false;
            xSemaphoreGive(s_bus_mutex);
            return terr;
        }
    }

    s_ka_paused = false;
    xSemaphoreGive(s_bus_mutex);
    return ESP_OK;
}

esp_err_t psa_diag_reboot(bool extended_sequence, char *err_msg, size_t err_msg_len) {
    if (!s_session.connected) {
        set_err(err_msg, err_msg_len, "No conectado a ninguna ECU");
        return ESP_ERR_INVALID_STATE;
    }
    if (s_session.protocol == PSA_PROTO_KWP_IS) {
        set_err(err_msg, err_msg_len, "Reboot no soportado en protocolo KWP_IS");
        return ESP_ERR_NOT_SUPPORTED;
    }

    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    s_ka_paused = true;
    uint8_t resp[64] = {0};
    size_t resp_len = 0;
    esp_err_t err = ESP_FAIL;

    if (s_session.protocol == PSA_PROTO_UDS) {
        if (extended_sequence) {
            /* IVI / BSRF / RTBM requieren sesión extendida + lectura DTC antes de 11 03 */
            uint8_t s_req[2] = {0x10, 0x03};
            uint8_t d_req[3] = {0x19, 0x02, 0x09};
            (void)psa_isotp_request(s_session.tx_id, s_session.rx_id, s_req, 2, resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
            uint8_t *dtc_tmp = malloc(1024);
            if (dtc_tmp) {
                size_t dlen = 0;
                (void)psa_isotp_request(s_session.tx_id, s_session.rx_id, d_req, 3, dtc_tmp, 1024, &dlen, DIAG_TIMEOUT_MS);
                free(dtc_tmp);
            }
        }
        uint8_t req[2] = {0x11, 0x03};
        err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req, 2, resp, sizeof(resp), &resp_len, 3000);
        if (err != ESP_OK) {
            set_err(err_msg, err_msg_len, "Timeout reiniciando ECU (11 03)");
        } else {
            uint8_t nrc = 0;
            if (is_negative_resp(resp, resp_len, &nrc)) {
                char tmp[64];
                snprintf(tmp, sizeof(tmp), "Reboot rechazado por ECU (NRC 0x%02X)", nrc);
                set_err(err_msg, err_msg_len, tmp);
                err = ESP_FAIL;
            } else if (resp_len >= 2 && resp[0] == 0x51 && resp[1] == 0x03) {
                s_session.unlocked = false;
                err = ESP_OK;
            } else {
                set_err(err_msg, err_msg_len, "Respuesta inesperada al reiniciar ECU");
                err = ESP_ERR_INVALID_RESPONSE;
            }
        }
    } else {
        /* KWP_HAB: 31 A8 00 -> 71 A8 01 */
        uint8_t req[3] = {0x31, 0xA8, 0x00};
        err = psa_isotp_request(s_session.tx_id, s_session.rx_id, req, 3, resp, sizeof(resp), &resp_len, 3000);
        if (err != ESP_OK) {
            set_err(err_msg, err_msg_len, "Timeout reiniciando ECU (31 A8 00)");
        } else {
            uint8_t nrc = 0;
            if (is_negative_resp(resp, resp_len, &nrc)) {
                char tmp[64];
                snprintf(tmp, sizeof(tmp), "Reboot rechazado por ECU (NRC 0x%02X)", nrc);
                set_err(err_msg, err_msg_len, tmp);
                err = ESP_FAIL;
            } else if (resp_len >= 3 && resp[0] == 0x71 && resp[1] == 0xA8 && resp[2] == 0x01) {
                s_session.unlocked = false;
                err = ESP_OK;
            } else {
                set_err(err_msg, err_msg_len, "Respuesta inesperada al reiniciar ECU KWP");
                err = ESP_ERR_INVALID_RESPONSE;
            }
        }
    }

    s_ka_paused = false;
    xSemaphoreGive(s_bus_mutex);
    return err;
}

typedef struct {
    const char *id;
    uint32_t tx_id;
    uint32_t rx_id;
    uint16_t rid;
    bool has_arg;
    uint8_t arg;
    bool check_bsi_reco;
    uint32_t timeout_ms;
} psa_routine_def_t;

static const psa_routine_def_t s_routines[] = {
    { "eco_exit",          0x752, 0x652, 0xDF0A, true,  0x3C, true,  10000 },
    { "battery",           0x6A8, 0x688, 0xDF20, false, 0x00, false, 30000 },
    { "scr_df2b",          0x6A8, 0x688, 0xDF2B, false, 0x00, false, 30000 },
    { "scr_dd1e",          0x6A8, 0x688, 0xDD1E, false, 0x00, false, 30000 },
    { "stop_start_off",    0x6A8, 0x688, 0xDFC7, true,  0x02, false, 30000 },
    { "stop_start_normal", 0x6A8, 0x688, 0xDFC7, true,  0x00, false, 30000 },
};

esp_err_t psa_diag_run_routine(const char *routine_id,
                               bool *opened_session,
                               char *detail_msg, size_t detail_msg_len) {
    if (opened_session) *opened_session = false;
    if (!routine_id || !routine_id[0]) {
        set_err(detail_msg, detail_msg_len, "Falta identificador de rutina");
        return ESP_ERR_INVALID_ARG;
    }

    const psa_routine_def_t *def = NULL;
    for (size_t i = 0; i < sizeof(s_routines) / sizeof(s_routines[0]); ++i) {
        if (strcmp(s_routines[i].id, routine_id) == 0) {
            def = &s_routines[i];
            break;
        }
    }
    if (!def) {
        set_err(detail_msg, detail_msg_len, "Rutina UDS desconocida");
        return ESP_ERR_NOT_FOUND;
    }

    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(5000)) != pdTRUE) {
        set_err(detail_msg, detail_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    s_ka_paused = true;
    psa_isotp_set_ext_addr(0);
    bool opened = false;
    esp_err_t result = ESP_FAIL;

    esp_err_t ferr = psa_can_set_filter(def->rx_id);
    if (ferr != ESP_OK) {
        set_err(detail_msg, detail_msg_len, "Error configurando filtro CAN para rutina");
        result = ferr;
        goto cleanup;
    }

    uint8_t resp[64] = {0};
    size_t resp_len = 0;
    uint8_t nrc = 0;

    /* En eco_exit (BSI2010), comprobar primero 22 F0 80 -> 62 F0 80 */
    if (def->check_bsi_reco) {
        uint8_t reco[3] = {0x22, 0xF0, 0x80};
        esp_err_t err = psa_isotp_request(def->tx_id, def->rx_id, reco, 3,
                                          resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
        if (err != ESP_OK) {
            set_err(detail_msg, detail_msg_len, "Sin respuesta de BSI2010 (752/652)");
            result = err;
            goto cleanup;
        }
        if (resp_len < 3 || resp[0] != 0x62 || resp[1] != 0xF0 || resp[2] != 0x80) {
            set_err(detail_msg, detail_msg_len, "No se detecta identificación BSI2010 (62 F0 80)");
            result = ESP_ERR_INVALID_RESPONSE;
            goto cleanup;
        }
    }

    /* 1. Abrir sesión extendida 10 03 */
    {
        uint8_t s_req[2] = {0x10, 0x03};
        esp_err_t err = psa_isotp_request(def->tx_id, def->rx_id, s_req, 2,
                                          resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
        if (err != ESP_OK) {
            set_err(detail_msg, detail_msg_len, "Sin respuesta al abrir sesión extendida (10 03)");
            result = err;
            goto cleanup;
        }
        if (is_negative_resp(resp, resp_len, &nrc)) {
            char tmp[80];
            snprintf(tmp, sizeof(tmp), "Sesión extendida rechazada por ECU (NRC 0x%02X)", nrc);
            set_err(detail_msg, detail_msg_len, tmp);
            result = ESP_FAIL;
            goto cleanup;
        }
        if (resp_len < 2 || resp[0] != 0x50 || resp[1] != 0x03) {
            set_err(detail_msg, detail_msg_len, "Respuesta inesperada al abrir sesión (10 03)");
            result = ESP_ERR_INVALID_RESPONSE;
            goto cleanup;
        }
        opened = true;
        if (opened_session) *opened_session = true;
    }

    /* 2. Iniciar rutina 31 01 <RID> [arg] */
    uint8_t rid_hi = (uint8_t)((def->rid >> 8) & 0xFFU);
    uint8_t rid_lo = (uint8_t)(def->rid & 0xFFU);
    uint8_t start_req[5] = {0x31, 0x01, rid_hi, rid_lo, def->arg};
    size_t start_len = def->has_arg ? 5 : 4;

    {
        esp_err_t err = psa_isotp_request(def->tx_id, def->rx_id, start_req, start_len,
                                          resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
        if (err != ESP_OK) {
            set_err(detail_msg, detail_msg_len, "Timeout iniciando rutina UDS (31 01)");
            result = err;
            goto cleanup;
        }
        if (is_negative_resp(resp, resp_len, &nrc)) {
            char tmp[96];
            snprintf(tmp, sizeof(tmp), "Rutina %04X rechazada por ECU (NRC 0x%02X)", def->rid, nrc);
            set_err(detail_msg, detail_msg_len, tmp);
            result = ESP_FAIL;
            goto cleanup;
        }
        if (resp_len < 4 || resp[0] != 0x71 || resp[1] != 0x01 || resp[2] != rid_hi || resp[3] != rid_lo) {
            set_err(detail_msg, detail_msg_len, "Respuesta inesperada iniciando rutina (71 01)");
            result = ESP_ERR_INVALID_RESPONSE;
            goto cleanup;
        }

        uint8_t status = (resp_len >= 5) ? resp[4] : 0x01;
        if (status == 0x02) {
            char tmp[80];
            snprintf(tmp, sizeof(tmp), "Rutina %04X completada correctamente (OK)", def->rid);
            set_err(detail_msg, detail_msg_len, tmp);
            result = ESP_OK;
            goto cleanup;
        }
        if (status != 0x00 && status != 0x01) {
            char tmp[80];
            snprintf(tmp, sizeof(tmp), "Rutina %04X no completada (estado 0x%02X)", def->rid, status);
            set_err(detail_msg, detail_msg_len, tmp);
            result = ESP_FAIL;
            goto cleanup;
        }
    }

    /* 3. Polling 31 03 <RID> cada 250 ms hasta estado 0x02 o timeout */
    {
        int64_t deadline = diag_now_ms() + (int64_t)def->timeout_ms;
        uint8_t poll_req[4] = {0x31, 0x03, rid_hi, rid_lo};

        while (diag_now_ms() < deadline) {
            vTaskDelay(pdMS_TO_TICKS(ROUTINE_POLL_MS));
            resp_len = 0;
            esp_err_t err = psa_isotp_request(def->tx_id, def->rx_id, poll_req, 4,
                                              resp, sizeof(resp), &resp_len, DIAG_TIMEOUT_MS);
            if (err != ESP_OK) {
                set_err(detail_msg, detail_msg_len, "Timeout consultando estado de rutina (31 03)");
                result = err;
                goto cleanup;
            }
            if (is_negative_resp(resp, resp_len, &nrc)) {
                char tmp[80];
                snprintf(tmp, sizeof(tmp), "Error consultando rutina %04X (NRC 0x%02X)", def->rid, nrc);
                set_err(detail_msg, detail_msg_len, tmp);
                result = ESP_FAIL;
                goto cleanup;
            }
            if (resp_len < 5 || resp[0] != 0x71 || resp[1] != 0x03 || resp[2] != rid_hi || resp[3] != rid_lo) {
                set_err(detail_msg, detail_msg_len, "Respuesta inesperada consultando rutina (71 03)");
                result = ESP_ERR_INVALID_RESPONSE;
                goto cleanup;
            }

            uint8_t status = resp[4];
            if (status == 0x02) {
                char tmp[80];
                snprintf(tmp, sizeof(tmp), "Rutina %04X completada correctamente (OK)", def->rid);
                set_err(detail_msg, detail_msg_len, tmp);
                result = ESP_OK;
                goto cleanup;
            }
            if (status != 0x01) {
                char tmp[96];
                if (def->check_bsi_reco && status == 0x03 && resp_len >= 6 && resp[5] == 0x07) {
                    snprintf(tmp, sizeof(tmp), "Modo Eco no desactivado: error de telecodificado (03 07)");
                } else {
                    snprintf(tmp, sizeof(tmp), "Rutina %04X finalizó sin éxito (estado 0x%02X)", def->rid, status);
                }
                set_err(detail_msg, detail_msg_len, tmp);
                result = ESP_FAIL;
                goto cleanup;
            }
        }

        set_err(detail_msg, detail_msg_len, "Timeout esperando confirmación de la rutina UDS");
        result = ESP_ERR_TIMEOUT;
    }

cleanup:
    if (opened) {
        uint8_t close_req[2] = {0x10, 0x01};
        uint8_t close_resp[16] = {0};
        size_t close_len = 0;
        (void)psa_isotp_request(def->tx_id, def->rx_id, close_req, 2,
                                close_resp, sizeof(close_resp), &close_len, 1000);
        if (def->check_bsi_reco) {
            vTaskDelay(pdMS_TO_TICKS(500));
        }
        if (s_session.connected && s_session.tx_id == def->tx_id && s_session.rx_id == def->rx_id) {
            s_session.connected = false;
            s_session.unlocked = false;
        }
    }

    /* Restaurar filtro TWAI y N_TA de la sesión activa (si la había) */
    psa_isotp_set_ext_addr(s_session.connected ? s_session.lin_id : 0);
    (void)psa_can_set_filter(s_session.connected ? s_session.rx_id : 0);
    s_ka_paused = false;
    xSemaphoreGive(s_bus_mutex);
    return result;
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

esp_err_t psa_diag_raw_request(uint32_t tx_id, uint32_t rx_id, uint8_t lin_id,
                               const uint8_t *req, size_t req_len,
                               uint8_t *resp, size_t resp_max, size_t *resp_len,
                               char *err_msg, size_t err_msg_len) {
    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    s_ka_paused = true;
    psa_isotp_set_ext_addr(lin_id);
    (void)psa_can_set_filter(rx_id);
    esp_err_t err = psa_isotp_request(tx_id, rx_id, req, req_len, resp, resp_max, resp_len, DIAG_TIMEOUT_MS);
    psa_isotp_set_ext_addr(s_session.connected ? s_session.lin_id : 0);
    (void)psa_can_set_filter(s_session.connected ? s_session.rx_id : 0);
    s_ka_paused = false;

    xSemaphoreGive(s_bus_mutex);
    if (err != ESP_OK) {
        set_err(err_msg, err_msg_len, "Timeout en petición raw ISO-TP");
    }
    return err;
}

esp_err_t psa_diag_read_obd_basics(psa_obd_basics_t *out, char *err_msg, size_t err_msg_len) {
    if (!out) return ESP_ERR_INVALID_ARG;
    memset(out, 0, sizeof(*out));

    if (xSemaphoreTake(s_bus_mutex, pdMS_TO_TICKS(3000)) != pdTRUE) {
        set_err(err_msg, err_msg_len, "Bus CAN ocupado");
        return ESP_ERR_TIMEOUT;
    }

    s_ka_paused = true;
    psa_isotp_set_ext_addr(0);
    (void)psa_can_set_filter(0x7E8);

    uint8_t resp[32] = {0};
    size_t rlen = 0;

    /* 1. Tensión de batería (OBD-II Mode 01 PID 42 -> 41 42 A B, mV = (A<<8)|B) */
    const uint8_t q_volt[2] = {0x01, 0x42};
    if (psa_isotp_request(0x7DF, 0x7E8, q_volt, 2, resp, sizeof(resp), &rlen, 700) == ESP_OK &&
        rlen >= 4 && resp[0] == 0x41 && resp[1] == 0x42) {
        out->has_voltage = true;
        out->voltage_mv = (uint16_t)(((uint16_t)resp[2] << 8) | resp[3]);
    }

    /* 2. RPM motor (OBD-II Mode 01 PID 0C -> 41 0C A B, rpm = ((A<<8)|B)/4) */
    const uint8_t q_rpm[2] = {0x01, 0x0C};
    rlen = 0;
    if (psa_isotp_request(0x7DF, 0x7E8, q_rpm, 2, resp, sizeof(resp), &rlen, 700) == ESP_OK &&
        rlen >= 4 && resp[0] == 0x41 && resp[1] == 0x0C) {
        out->has_rpm = true;
        out->rpm = (uint16_t)((((uint16_t)resp[2] << 8) | resp[3]) / 4U);
    }

    /* 3. Temperatura refrigerante (OBD-II Mode 01 PID 05 -> 41 05 A, °C = A - 40) */
    const uint8_t q_temp[2] = {0x01, 0x05};
    rlen = 0;
    if (psa_isotp_request(0x7DF, 0x7E8, q_temp, 2, resp, sizeof(resp), &rlen, 700) == ESP_OK &&
        rlen >= 3 && resp[0] == 0x41 && resp[1] == 0x05) {
        out->has_coolant = true;
        out->coolant_c = (int16_t)resp[2] - 40;
    }

    psa_isotp_set_ext_addr(s_session.connected ? s_session.lin_id : 0);
    (void)psa_can_set_filter(s_session.connected ? s_session.rx_id : 0);
    s_ka_paused = false;
    xSemaphoreGive(s_bus_mutex);

    if (!out->has_voltage && !out->has_rpm && !out->has_coolant) {
        set_err(err_msg, err_msg_len, "Sin respuesta OBD-II estándar (7DF/7E8 en pines 6/14)");
        return ESP_ERR_TIMEOUT;
    }
    return ESP_OK;
}
