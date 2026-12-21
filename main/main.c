#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <strings.h>
#include <sys/stat.h>

#include "cJSON.h"
#include "driver/gpio.h"
#include "esp_event.h"
#include "esp_http_server.h"
#include "esp_log.h"
#include "esp_netif.h"
#include "esp_ota_ops.h"
#include "mbedtls/pk.h"
#include "mbedtls/sha256.h"
#include "ota_pubkey.h"
#include "esp_spiffs.h"
#include "esp_system.h"
#include "esp_wifi.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"
#include "nvs_flash.h"

#include "psa_diag.h"
#include "psa_isotp.h"

static const char *TAG = "PSA_WEB";

#define LIONCODE_FW_VERSION "3.1.0"

/* Selección de revisión de hardware:
 *   0 = Placa v2 (CH340 + SN65HVD230 en GPIO18/19 + conmutador manual DPDT)
 *   1 = Placa v3 (USB-C nativo en GPIO18/19 + TJA1051T/3 en GPIO4/5 + relé OBD en GPIO6 + LED2 en GPIO7) */
#define HW_REV_V3 1

#if HW_REV_V3
#define CAN_TX_GPIO     4
#define CAN_RX_GPIO     5
#define OBD_RELAY_GPIO  6  /* 0 = pines 6/14 (NEA2020), 1 = pines 3/8 (AEE2004/AEE2010) */
#define LED_STATUS_GPIO 7  /* LED2 azul: parpadeo lento = Wi-Fi listo, fijo = ECU conectada, rápido = OTA */
#else
#define CAN_TX_GPIO     18
#define CAN_RX_GPIO     19
#define OBD_RELAY_GPIO  -1
#define LED_STATUS_GPIO -1
#endif

/* Wi-Fi AP (con WIFI_AP_UNIQUE_SSID=1 genera "LionCode-XXXX" con los últimos 2 bytes de la MAC) */
#define WIFI_AP_SSID_PREFIX "LionCode"
#define WIFI_AP_UNIQUE_SSID 1
#define WIFI_AP_PASS        "Lioncode"
#define WIFI_AP_CHANNEL     6
#define WIFI_AP_MAX_CONN    4

static char s_wifi_ssid[33] = WIFI_AP_SSID_PREFIX;
static volatile bool s_ota_in_progress = false;

/* Archivos web embebidos */
extern const uint8_t index_html_start[] asm("_binary_index_html_start");
extern const uint8_t index_html_end[]   asm("_binary_index_html_end");
extern const uint8_t style_css_start[]  asm("_binary_style_css_start");
extern const uint8_t style_css_end[]    asm("_binary_style_css_end");
extern const uint8_t app_js_start[]     asm("_binary_app_js_start");
extern const uint8_t app_js_end[]       asm("_binary_app_js_end");

/* Estado del relé OBD (solo efectivo cuando OBD_RELAY_GPIO >= 0) */
static int s_obd_relay_level = 0; /* 0 = 6/14, 1 = 3/8 */
static bool s_obd_pins_known = false;

static void set_obd_pins(bool use_3_8) {
    s_obd_relay_level = use_3_8 ? 1 : 0;
#if OBD_RELAY_GPIO >= 0
    gpio_set_level((gpio_num_t)OBD_RELAY_GPIO, s_obd_relay_level);
    vTaskDelay(pdMS_TO_TICKS(40));
#endif
}

static const char *current_obd_pins_str(void) {
#if OBD_RELAY_GPIO >= 0
    return s_obd_relay_level ? "3_8" : "6_14";
#else
    return "manual";
#endif
}

static bool is_nea2020_ecu(const char *ecu_id) {
    if (!ecu_id || !ecu_id[0]) return false;
    return (strcasecmp(ecu_id, "IVI") == 0 ||
            strcasecmp(ecu_id, "FMUX_IVI") == 0 ||
            strcasecmp(ecu_id, "BSRF") == 0 ||
            strcasecmp(ecu_id, "RTBM") == 0);
}

static bool needs_extended_reboot(const char *ecu_id) {
    if (!ecu_id || !ecu_id[0]) return false;
    return (strcasecmp(ecu_id, "IVI") == 0 ||
            strcasecmp(ecu_id, "BSRF") == 0 ||
            strcasecmp(ecu_id, "RTBM") == 0);
}

/* ---------- Helpers HTTP ---------- */

static esp_err_t send_json_resp(httpd_req_t *req, int status_code, cJSON *obj) {
    char *str = cJSON_PrintUnformatted(obj);
    cJSON_Delete(obj);
    if (!str) {
        httpd_resp_send_err(req, HTTPD_500_INTERNAL_SERVER_ERROR, "OOM");
        return ESP_FAIL;
    }
    if (status_code == 400) httpd_resp_set_status(req, "400 Bad Request");
    else if (status_code == 403) httpd_resp_set_status(req, "403 Forbidden");
    else if (status_code == 500) httpd_resp_set_status(req, "500 Internal Server Error");
    else httpd_resp_set_status(req, "200 OK");

    httpd_resp_set_type(req, "application/json");
    httpd_resp_set_hdr(req, "Cache-Control", "no-store");
    esp_err_t err = httpd_resp_send(req, str, HTTPD_RESP_USE_STRLEN);
    free(str);
    return err;
}

static cJSON *read_json_body(httpd_req_t *req) {
    size_t len = req->content_len;
    if (len == 0 || len > 12288) return NULL;

    char *buf = malloc(len + 1);
    if (!buf) return NULL;

    size_t received = 0;
    while (received < len) {
        int r = httpd_req_recv(req, buf + received, len - received);
        if (r <= 0) {
            if (r == HTTPD_SOCK_ERR_TIMEOUT) continue;
            free(buf);
            return NULL;
        }
        received += (size_t)r;
    }
    buf[len] = '\0';

    cJSON *root = cJSON_Parse(buf);
    free(buf);
    return root;
}

static esp_err_t send_spiffs_gz(httpd_req_t *req, const char *spiffs_path) {
    FILE *f = fopen(spiffs_path, "rb");
    if (!f) {
        httpd_resp_send_err(req, HTTPD_404_NOT_FOUND, "Archivo no encontrado en SPIFFS");
        return ESP_FAIL;
    }

    httpd_resp_set_type(req, "application/json");
    httpd_resp_set_hdr(req, "Content-Encoding", "gzip");
    httpd_resp_set_hdr(req, "Cache-Control", "max-age=3600");

    char chunk[1024];
    size_t n;
    while ((n = fread(chunk, 1, sizeof(chunk), f)) > 0) {
        if (httpd_resp_send_chunk(req, chunk, (ssize_t)n) != ESP_OK) {
            fclose(f);
            httpd_resp_sendstr_chunk(req, NULL);
            return ESP_FAIL;
        }
    }
    fclose(f);
    return httpd_resp_send_chunk(req, NULL, 0);
}

/* ---------- Rutas estáticas ---------- */

static esp_err_t h_index(httpd_req_t *req) {
    httpd_resp_set_type(req, "text/html; charset=utf-8");
    httpd_resp_set_hdr(req, "Cache-Control", "no-store");
    return httpd_resp_send(req, (const char *)index_html_start, index_html_end - index_html_start);
}

static esp_err_t h_style(httpd_req_t *req) {
    httpd_resp_set_type(req, "text/css; charset=utf-8");
    httpd_resp_set_hdr(req, "Cache-Control", "no-store");
    return httpd_resp_send(req, (const char *)style_css_start, style_css_end - style_css_start);
}

static esp_err_t h_appjs(httpd_req_t *req) {
    httpd_resp_set_type(req, "application/javascript; charset=utf-8");
    httpd_resp_set_hdr(req, "Cache-Control", "no-store");
    return httpd_resp_send(req, (const char *)app_js_start, app_js_end - app_js_start);
}

static esp_err_t h_catalog(httpd_req_t *req) {
    return send_spiffs_gz(req, "/spiffs/catalog.gz");
}

static esp_err_t h_spiffs_file(httpd_req_t *req) {
    /* Sirve /e/... y /d/... directamente desde /spiffs/e/... y /spiffs/d/... */
    if (strstr(req->uri, "..") != NULL) {
        httpd_resp_send_err(req, HTTPD_400_BAD_REQUEST, "Ruta inválida");
        return ESP_FAIL;
    }
    char path[96];
    int n = snprintf(path, sizeof(path), "/spiffs%s", req->uri);
    if (n < 0 || n >= (int)sizeof(path)) {
        httpd_resp_send_err(req, HTTPD_414_URI_TOO_LONG, "Ruta demasiado larga");
        return ESP_FAIL;
    }
    char *q = strchr(path, '?');
    if (q) *q = '\0';
    return send_spiffs_gz(req, path);
}

/* ---------- Rutas API Diagnóstico ---------- */

static esp_err_t h_api_status(httpd_req_t *req) {
    psa_session_status_t st = psa_diag_get_status();
    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "connected", st.connected);
    cJSON_AddBoolToObject(res, "unlocked", st.unlocked);
    char hex_id[8];
    snprintf(hex_id, sizeof(hex_id), "%03lX", (unsigned long)st.tx_id);
    cJSON_AddStringToObject(res, "tx_id", st.connected ? hex_id : "");
    snprintf(hex_id, sizeof(hex_id), "%03lX", (unsigned long)st.rx_id);
    cJSON_AddStringToObject(res, "rx_id", st.connected ? hex_id : "");
    if (st.connected && st.lin_id != 0) {
        snprintf(hex_id, sizeof(hex_id), "%02X", (unsigned)st.lin_id);
        cJSON_AddStringToObject(res, "lin_id", hex_id);
    } else {
        cJSON_AddStringToObject(res, "lin_id", "");
    }
    cJSON_AddStringToObject(res, "protocol", psa_proto_to_str(st.protocol));
    cJSON_AddStringToObject(res, "obd_pins", current_obd_pins_str());
    cJSON_AddNumberToObject(res, "hw_rev", HW_REV_V3 ? 3 : 2);
    cJSON_AddStringToObject(res, "fw_version", LIONCODE_FW_VERSION);
    cJSON_AddStringToObject(res, "ssid", s_wifi_ssid);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_connect(httpd_req_t *req) {
    cJSON *body = read_json_body(req);
    if (!body) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "JSON inválido");
        return send_json_resp(req, 400, err);
    }

    const cJSON *j_tx    = cJSON_GetObjectItem(body, "tx_id");
    const cJSON *j_rx    = cJSON_GetObjectItem(body, "rx_id");
    const cJSON *j_lin   = cJSON_GetObjectItem(body, "lin_id");
    const cJSON *j_proto = cJSON_GetObjectItem(body, "protocol");
    const cJSON *j_pins  = cJSON_GetObjectItem(body, "obd_pins");
    const cJSON *j_ecu   = cJSON_GetObjectItem(body, "ecu_id");

    uint32_t tx_id = (j_tx && cJSON_IsString(j_tx)) ? (uint32_t)strtoul(j_tx->valuestring, NULL, 16) : 0;
    uint32_t rx_id = (j_rx && cJSON_IsString(j_rx)) ? (uint32_t)strtoul(j_rx->valuestring, NULL, 16) : 0;
    uint8_t lin_id = (j_lin && cJSON_IsString(j_lin) && j_lin->valuestring[0])
                     ? (uint8_t)strtoul(j_lin->valuestring, NULL, 16) : 0;
    psa_protocol_t proto = PSA_PROTO_UDS;
    if (j_proto && cJSON_IsString(j_proto)) {
        psa_proto_from_str(j_proto->valuestring, &proto);
    }

    char pins_mode[16] = "auto";
    if (j_pins && cJSON_IsString(j_pins) && j_pins->valuestring[0]) {
        snprintf(pins_mode, sizeof(pins_mode), "%s", j_pins->valuestring);
    }
    char ecu_id[48] = {0};
    if (j_ecu && cJSON_IsString(j_ecu)) {
        snprintf(ecu_id, sizeof(ecu_id), "%s", j_ecu->valuestring);
    }
    cJSON_Delete(body);

    char emsg[128] = {0};
    esp_err_t err = ESP_FAIL;

#if OBD_RELAY_GPIO >= 0
    if (strcmp(pins_mode, "6_14") == 0) {
        set_obd_pins(false);
        err = psa_diag_connect(tx_id, rx_id, lin_id, proto, emsg, sizeof(emsg));
        if (err == ESP_OK) s_obd_pins_known = true;
    } else if (strcmp(pins_mode, "3_8") == 0) {
        set_obd_pins(true);
        err = psa_diag_connect(tx_id, rx_id, lin_id, proto, emsg, sizeof(emsg));
        if (err == ESP_OK) s_obd_pins_known = true;
    } else {
        /* Modo automático: KWP siempre usa 3/8; en UDS elige bus preferido y hace fallback si hay timeout */
        bool try_3_8_first = true;
        if (proto == PSA_PROTO_UDS) {
            if (is_nea2020_ecu(ecu_id)) {
                try_3_8_first = false;
            } else if (s_obd_pins_known) {
                try_3_8_first = (s_obd_relay_level != 0);
            }
        }
        set_obd_pins(try_3_8_first);
        err = psa_diag_connect(tx_id, rx_id, lin_id, proto, emsg, sizeof(emsg));
        if (err == ESP_ERR_TIMEOUT && proto == PSA_PROTO_UDS) {
            ESP_LOGI(TAG, "Auto-OBD: sin respuesta en %s, probando %s...",
                     try_3_8_first ? "3/8" : "6/14", try_3_8_first ? "6/14" : "3/8");
            set_obd_pins(!try_3_8_first);
            err = psa_diag_connect(tx_id, rx_id, lin_id, proto, emsg, sizeof(emsg));
        }
        if (err == ESP_OK) s_obd_pins_known = true;
    }
#else
    (void)pins_mode;
    (void)ecu_id;
    (void)set_obd_pins;
    (void)is_nea2020_ecu;
    err = psa_diag_connect(tx_id, rx_id, lin_id, proto, emsg, sizeof(emsg));
#endif

    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    cJSON_AddStringToObject(res, "obd_pins", current_obd_pins_str());
    if (err != ESP_OK) cJSON_AddStringToObject(res, "error", emsg);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_disconnect(httpd_req_t *req) {
    psa_diag_disconnect();
    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", true);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_read_zone(httpd_req_t *req) {
    cJSON *body = read_json_body(req);
    if (!body) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "JSON inválido");
        return send_json_resp(req, 400, err);
    }
    const cJSON *j_zone = cJSON_GetObjectItem(body, "zone");
    if (!j_zone || !cJSON_IsString(j_zone)) {
        cJSON_Delete(body);
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Falta campo 'zone'");
        return send_json_resp(req, 400, err);
    }

    char zone[16];
    snprintf(zone, sizeof(zone), "%s", j_zone->valuestring);
    cJSON_Delete(body);

    uint8_t *buf = malloc(PSA_ISOTP_MAX_PAYLOAD);
    if (!buf) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Sin memoria");
        return send_json_resp(req, 500, err);
    }

    size_t out_len = 0;
    char emsg[128] = {0};
    esp_err_t err = psa_diag_read_zone(zone, buf, PSA_ISOTP_MAX_PAYLOAD, &out_len, emsg, sizeof(emsg));

    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    cJSON_AddStringToObject(res, "zone", zone);
    if (err == ESP_OK) {
        char *hex = malloc(out_len * 2 + 1);
        if (hex) {
            psa_bytes_to_hex(buf, out_len, hex, out_len * 2 + 1);
            cJSON_AddStringToObject(res, "data", hex);
            free(hex);
        }
    } else {
        cJSON_AddStringToObject(res, "error", emsg);
    }
    free(buf);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_write_zone(httpd_req_t *req) {
    cJSON *body = read_json_body(req);
    if (!body) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "JSON inválido");
        return send_json_resp(req, 400, err);
    }

    const cJSON *j_zone = cJSON_GetObjectItem(body, "zone");
    const cJSON *j_data = cJSON_GetObjectItem(body, "data");
    const cJSON *j_key  = cJSON_GetObjectItem(body, "key");
    const cJSON *j_trc  = cJSON_GetObjectItem(body, "traceability");

    if (!j_zone || !cJSON_IsString(j_zone) || !j_data || !cJSON_IsString(j_data)) {
        cJSON_Delete(body);
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Faltan 'zone' o 'data'");
        return send_json_resp(req, 400, err);
    }

    uint8_t *raw = malloc(PSA_ISOTP_MAX_PAYLOAD);
    if (!raw) {
        cJSON_Delete(body);
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Sin memoria");
        return send_json_resp(req, 500, err);
    }

    int dlen = psa_hex_to_bytes(j_data->valuestring, raw, PSA_ISOTP_MAX_PAYLOAD);
    const char *key_hex = (j_key && cJSON_IsString(j_key)) ? j_key->valuestring : "";
    bool trace = (j_trc && cJSON_IsBool(j_trc)) ? cJSON_IsTrue(j_trc) : false;

    char emsg[128] = {0};
    esp_err_t err = ESP_ERR_INVALID_ARG;
    if (dlen > 0) {
        err = psa_diag_write_zone(j_zone->valuestring, raw, (size_t)dlen, key_hex, trace, emsg, sizeof(emsg));
    } else {
        snprintf(emsg, sizeof(emsg), "Datos hex inválidos");
    }

    free(raw);
    cJSON_Delete(body);

    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    if (err != ESP_OK) cJSON_AddStringToObject(res, "error", emsg);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_traceability(httpd_req_t *req) {
    char emsg[128] = {0};
    esp_err_t err = psa_diag_write_traceability(emsg, sizeof(emsg));
    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    if (err != ESP_OK) cJSON_AddStringToObject(res, "error", emsg);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_reboot(httpd_req_t *req) {
    bool extended = false;
    cJSON *body = read_json_body(req);
    if (body) {
        const cJSON *j_ecu = cJSON_GetObjectItem(body, "ecu_id");
        const cJSON *j_ext = cJSON_GetObjectItem(body, "extended");
        if (j_ext && cJSON_IsBool(j_ext)) {
            extended = cJSON_IsTrue(j_ext);
        } else if (j_ecu && cJSON_IsString(j_ecu)) {
            extended = needs_extended_reboot(j_ecu->valuestring);
        }
        cJSON_Delete(body);
    }

    char emsg[128] = {0};
    esp_err_t err = psa_diag_reboot(extended, emsg, sizeof(emsg));
    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    if (err != ESP_OK) cJSON_AddStringToObject(res, "error", emsg);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_routine(httpd_req_t *req) {
    cJSON *body = read_json_body(req);
    if (!body) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "JSON inválido");
        return send_json_resp(req, 400, err);
    }

    const cJSON *j_rid  = cJSON_GetObjectItem(body, "routine");
    const cJSON *j_pins = cJSON_GetObjectItem(body, "obd_pins");
    if (!j_rid || !cJSON_IsString(j_rid) || !j_rid->valuestring[0]) {
        cJSON_Delete(body);
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Falta campo 'routine'");
        return send_json_resp(req, 400, err);
    }

    char routine_id[32];
    snprintf(routine_id, sizeof(routine_id), "%s", j_rid->valuestring);
    char pins_mode[16] = "auto";
    if (j_pins && cJSON_IsString(j_pins) && j_pins->valuestring[0]) {
        snprintf(pins_mode, sizeof(pins_mode), "%s", j_pins->valuestring);
    }
    cJSON_Delete(body);

    char detail[128] = {0};
    bool opened = false;
    esp_err_t err = ESP_FAIL;

#if OBD_RELAY_GPIO >= 0
    if (strcmp(pins_mode, "6_14") == 0) {
        set_obd_pins(false);
        err = psa_diag_run_routine(routine_id, &opened, detail, sizeof(detail));
    } else if (strcmp(pins_mode, "3_8") == 0) {
        set_obd_pins(true);
        err = psa_diag_run_routine(routine_id, &opened, detail, sizeof(detail));
    } else {
        bool try_3_8_first = s_obd_pins_known ? (s_obd_relay_level != 0) : true;
        set_obd_pins(try_3_8_first);
        err = psa_diag_run_routine(routine_id, &opened, detail, sizeof(detail));
        if (err == ESP_ERR_TIMEOUT && !opened) {
            ESP_LOGI(TAG, "Auto-OBD rutina '%s': sin respuesta en %s, probando %s...",
                     routine_id, try_3_8_first ? "3/8" : "6/14", try_3_8_first ? "6/14" : "3/8");
            set_obd_pins(!try_3_8_first);
            err = psa_diag_run_routine(routine_id, &opened, detail, sizeof(detail));
        }
        if (err == ESP_OK || opened) s_obd_pins_known = true;
    }
#else
    (void)pins_mode;
    err = psa_diag_run_routine(routine_id, &opened, detail, sizeof(detail));
#endif

    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    cJSON_AddStringToObject(res, "routine", routine_id);
    cJSON_AddStringToObject(res, "obd_pins", current_obd_pins_str());
    if (err == ESP_OK) {
        cJSON_AddStringToObject(res, "message", detail);
    } else {
        cJSON_AddStringToObject(res, "error", detail);
    }
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_read_dtc(httpd_req_t *req) {
    uint8_t *buf = malloc(PSA_ISOTP_MAX_PAYLOAD);
    if (!buf) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Sin memoria");
        return send_json_resp(req, 500, err);
    }

    size_t out_len = 0;
    char emsg[128] = {0};
    esp_err_t err = psa_diag_read_dtc(buf, PSA_ISOTP_MAX_PAYLOAD, &out_len, emsg, sizeof(emsg));

    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    if (err == ESP_OK) {
        char *hex = malloc(out_len * 2 + 1);
        if (hex) {
            psa_bytes_to_hex(buf, out_len, hex, out_len * 2 + 1);
            cJSON_AddStringToObject(res, "raw", hex);
            free(hex);
        }
    } else {
        cJSON_AddStringToObject(res, "error", emsg);
    }
    free(buf);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_clear_dtc(httpd_req_t *req) {
    char emsg[128] = {0};
    esp_err_t err = psa_diag_clear_dtc(emsg, sizeof(emsg));
    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    if (err != ESP_OK) cJSON_AddStringToObject(res, "error", emsg);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_raw(httpd_req_t *req) {
    cJSON *body = read_json_body(req);
    if (!body) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "JSON inválido");
        return send_json_resp(req, 400, err);
    }

    psa_session_status_t st = psa_diag_get_status();
    const cJSON *j_tx   = cJSON_GetObjectItem(body, "tx_id");
    const cJSON *j_rx   = cJSON_GetObjectItem(body, "rx_id");
    const cJSON *j_lin  = cJSON_GetObjectItem(body, "lin_id");
    const cJSON *j_hex  = cJSON_GetObjectItem(body, "hex");
    const cJSON *j_pins = cJSON_GetObjectItem(body, "obd_pins");

    uint32_t tx_id = (j_tx && cJSON_IsString(j_tx) && j_tx->valuestring[0]) ? (uint32_t)strtoul(j_tx->valuestring, NULL, 16) : st.tx_id;
    uint32_t rx_id = (j_rx && cJSON_IsString(j_rx) && j_rx->valuestring[0]) ? (uint32_t)strtoul(j_rx->valuestring, NULL, 16) : st.rx_id;
    uint8_t lin_id = (j_lin && cJSON_IsString(j_lin) && j_lin->valuestring[0]) ? (uint8_t)strtoul(j_lin->valuestring, NULL, 16) : st.lin_id;

#if OBD_RELAY_GPIO >= 0
    if (j_pins && cJSON_IsString(j_pins)) {
        if (strcmp(j_pins->valuestring, "6_14") == 0) set_obd_pins(false);
        else if (strcmp(j_pins->valuestring, "3_8") == 0) set_obd_pins(true);
    }
#else
    (void)j_pins;
#endif

    uint8_t *req_buf = malloc(1024);
    if (!req_buf) {
        cJSON_Delete(body);
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Sin memoria");
        return send_json_resp(req, 500, err);
    }
    int rlen = (j_hex && cJSON_IsString(j_hex)) ? psa_hex_to_bytes(j_hex->valuestring, req_buf, 1024) : -1;
    cJSON_Delete(body);

    if (rlen <= 0 || tx_id == 0 || rx_id == 0) {
        free(req_buf);
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Revisa tx_id, rx_id y trama hex");
        return send_json_resp(req, 400, err);
    }

    uint8_t *resp = malloc(PSA_ISOTP_MAX_PAYLOAD);
    if (!resp) {
        free(req_buf);
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Sin memoria");
        return send_json_resp(req, 500, err);
    }

    size_t resp_len = 0;
    char emsg[128] = {0};
    esp_err_t err = psa_diag_raw_request(tx_id, rx_id, lin_id, req_buf, (size_t)rlen,
                                         resp, PSA_ISOTP_MAX_PAYLOAD, &resp_len, emsg, sizeof(emsg));
    free(req_buf);

    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    if (err == ESP_OK) {
        char *hex = malloc(resp_len * 2 + 1);
        if (hex) {
            psa_bytes_to_hex(resp, resp_len, hex, resp_len * 2 + 1);
            cJSON_AddStringToObject(res, "raw", hex);
            free(hex);
        }
    } else {
        cJSON_AddStringToObject(res, "error", emsg);
    }
    free(resp);
    return send_json_resp(req, 200, res);
}

static esp_err_t h_api_obd_basics(httpd_req_t *req) {
    /* OBD-II estándar (7DF/7E8) vive siempre en pines 6/14; restauramos el relé al terminar */
#if OBD_RELAY_GPIO >= 0
    int prev_relay = s_obd_relay_level;
    if (prev_relay != 0) {
        set_obd_pins(false);
    }
#endif
    psa_obd_basics_t obd;
    char emsg[128] = {0};
    esp_err_t err = psa_diag_read_obd_basics(&obd, emsg, sizeof(emsg));
#if OBD_RELAY_GPIO >= 0
    if (prev_relay != 0) {
        set_obd_pins(true);
    }
#endif
    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", err == ESP_OK);
    if (err == ESP_OK) {
        if (obd.has_voltage) {
            cJSON_AddNumberToObject(res, "voltage_mv", obd.voltage_mv);
            cJSON_AddNumberToObject(res, "voltage_v", ((double)obd.voltage_mv) / 1000.0);
        }
        if (obd.has_rpm) {
            cJSON_AddNumberToObject(res, "rpm", obd.rpm);
        }
        if (obd.has_coolant) {
            cJSON_AddNumberToObject(res, "coolant_c", obd.coolant_c);
        }
    } else {
        cJSON_AddStringToObject(res, "error", emsg);
    }
    return send_json_resp(req, 200, res);
}

static void ota_reboot_task(void *arg) {
    (void)arg;
    vTaskDelay(pdMS_TO_TICKS(700));
    esp_restart();
}

/*
 * OTA firmado. El archivo que se sube es el firmware .bin seguido de un bloque final:
 *   [firma ECDSA P-256 en DER, rellenada hasta 72 bytes][longitud de la firma, uint16 LE][magic "LCOTASIG"]
 * Se graba solo la parte del firmware y se calcula su SHA-256 mientras llega; al final se
 * verifica la firma con OTA_SIGNING_PUBKEY_PEM. Si no coincide, la partición nueva no se activa.
 * El archivo firmado se genera con scripts/sign_ota.py.
 */
#define OTA_SIG_MAX      72
#define OTA_TRAILER_LEN  (OTA_SIG_MAX + 2 + 8)
static const char OTA_MAGIC[8] = { 'L', 'C', 'O', 'T', 'A', 'S', 'I', 'G' };

static esp_err_t ota_fail(httpd_req_t *req, int status, const char *msg) {
    s_ota_in_progress = false;
    cJSON *j = cJSON_CreateObject();
    cJSON_AddBoolToObject(j, "ok", false);
    cJSON_AddStringToObject(j, "error", msg);
    return send_json_resp(req, status, j);
}

static bool ota_signature_ok(const uint8_t hash[32], const uint8_t *trailer) {
    if (memcmp(trailer + OTA_SIG_MAX + 2, OTA_MAGIC, sizeof(OTA_MAGIC)) != 0) return false;
    size_t sig_len = (size_t)trailer[OTA_SIG_MAX] | ((size_t)trailer[OTA_SIG_MAX + 1] << 8);
    if (sig_len < 8 || sig_len > OTA_SIG_MAX) return false;

    mbedtls_pk_context pk;
    mbedtls_pk_init(&pk);
    bool ok = false;
    if (mbedtls_pk_parse_public_key(&pk, (const unsigned char *)OTA_SIGNING_PUBKEY_PEM,
                                    sizeof(OTA_SIGNING_PUBKEY_PEM)) == 0 &&
        mbedtls_pk_can_do(&pk, MBEDTLS_PK_ECKEY)) {
        ok = mbedtls_pk_verify(&pk, MBEDTLS_MD_SHA256, hash, 32, trailer, sig_len) == 0;
    }
    mbedtls_pk_free(&pk);
    return ok;
}

static esp_err_t h_api_ota(httpd_req_t *req) {
    if (req->content_len <= OTA_TRAILER_LEN + 1024 || req->content_len > 0x190000) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Tamaño de firmware inválido (máx. 1,56 MB)");
        return send_json_resp(req, 400, err);
    }
    const size_t fw_len = (size_t)req->content_len - OTA_TRAILER_LEN;

    const esp_partition_t *update_part = esp_ota_get_next_update_partition(NULL);
    if (!update_part) {
        cJSON *err = cJSON_CreateObject();
        cJSON_AddBoolToObject(err, "ok", false);
        cJSON_AddStringToObject(err, "error", "Sin partición OTA disponible (verifica tabla de particiones)");
        return send_json_resp(req, 500, err);
    }

    psa_diag_disconnect();
    s_ota_in_progress = true;

    esp_ota_handle_t ota_handle = 0;
    esp_err_t err = esp_ota_begin(update_part, fw_len, &ota_handle);
    if (err != ESP_OK) return ota_fail(req, 500, "Error iniciando OTA en Flash");

    uint8_t *buf = malloc(4096);
    if (!buf) {
        esp_ota_abort(ota_handle);
        return ota_fail(req, 500, "Sin memoria para buffer OTA");
    }

    uint8_t trailer[OTA_TRAILER_LEN];
    size_t trailer_got = 0;
    mbedtls_sha256_context sha;
    mbedtls_sha256_init(&sha);
    mbedtls_sha256_starts(&sha, 0);

    size_t received = 0;
    const size_t total = (size_t)req->content_len;
    while (received < total) {
        size_t to_read = total - received > 4096 ? 4096 : total - received;
        int r = httpd_req_recv(req, (char *)buf, to_read);
        if (r <= 0) {
            if (r == HTTPD_SOCK_ERR_TIMEOUT) continue;
            err = ESP_FAIL;
            break;
        }
        if (received == 0 && buf[0] != 0xE9) { /* Magic byte imagen ESP-IDF */
            err = ESP_ERR_INVALID_ARG;
            break;
        }
        /* Parte de este bloque que pertenece al firmware y parte que es el bloque final */
        size_t fw_part = 0;
        if (received < fw_len) fw_part = (fw_len - received) < (size_t)r ? (fw_len - received) : (size_t)r;
        if (fw_part) {
            mbedtls_sha256_update(&sha, buf, fw_part);
            err = esp_ota_write(ota_handle, buf, fw_part);
            if (err != ESP_OK) break;
        }
        size_t tr_part = (size_t)r - fw_part;
        if (tr_part) {
            if (trailer_got + tr_part > OTA_TRAILER_LEN) { err = ESP_ERR_INVALID_SIZE; break; }
            memcpy(trailer + trailer_got, buf + fw_part, tr_part);
            trailer_got += tr_part;
        }
        received += (size_t)r;
    }
    free(buf);

    uint8_t hash[32];
    mbedtls_sha256_finish(&sha, hash);
    mbedtls_sha256_free(&sha);

    if (err != ESP_OK) {
        esp_ota_abort(ota_handle);
        return ota_fail(req, 400, err == ESP_ERR_INVALID_ARG
            ? "Archivo inválido (debe ser un firmware firmado de LionCode para ESP32-C3)"
            : "Error recibiendo o grabando firmware OTA");
    }

    if (trailer_got != OTA_TRAILER_LEN || !ota_signature_ok(hash, trailer)) {
        esp_ota_abort(ota_handle);
        ESP_LOGW(TAG, "OTA rechazado: firma ausente o no válida");
        return ota_fail(req, 403, "Firmware rechazado: no está firmado por LionCode");
    }

    err = esp_ota_end(ota_handle);
    if (err != ESP_OK) return ota_fail(req, 400, "Validación de imagen OTA fallida");

    err = esp_ota_set_boot_partition(update_part);
    if (err != ESP_OK) return ota_fail(req, 500, "No se pudo activar la nueva partición OTA");

    ESP_LOGI(TAG, "OTA firmado verificado y completado en partición '%s'. Reiniciando...", update_part->label);
    cJSON *res = cJSON_CreateObject();
    cJSON_AddBoolToObject(res, "ok", true);
    cJSON_AddStringToObject(res, "partition", update_part->label);
    cJSON_AddStringToObject(res, "message", "Firmware actualizado correctamente. Reiniciando LionCode...");
    esp_err_t s_err = send_json_resp(req, 200, res);
    xTaskCreate(ota_reboot_task, "ota_rst", 2048, NULL, 5, NULL);
    return s_err;
}

#if LED_STATUS_GPIO >= 0
static void led_status_task(void *arg) {
    (void)arg;
    bool state = false;
    for (;;) {
        if (s_ota_in_progress) {
            state = !state;
            gpio_set_level((gpio_num_t)LED_STATUS_GPIO, state ? 1 : 0);
            vTaskDelay(pdMS_TO_TICKS(100));
        } else if (psa_diag_get_status().connected) {
            gpio_set_level((gpio_num_t)LED_STATUS_GPIO, 1);
            vTaskDelay(pdMS_TO_TICKS(250));
        } else {
            /* Latido suave indicando Wi-Fi AP activo y listo */
            gpio_set_level((gpio_num_t)LED_STATUS_GPIO, 1);
            vTaskDelay(pdMS_TO_TICKS(150));
            gpio_set_level((gpio_num_t)LED_STATUS_GPIO, 0);
            vTaskDelay(pdMS_TO_TICKS(1850));
        }
    }
}
#endif

/* ---------- Inicialización Wi-Fi, SPIFFS y HTTP ---------- */

static void init_spiffs(void) {
    esp_vfs_spiffs_conf_t conf = {
        .base_path = "/spiffs",
        .partition_label = "storage",
        .max_files = 8,
        .format_if_mount_failed = false,
    };
    esp_err_t ret = esp_vfs_spiffs_register(&conf);
    if (ret != ESP_OK) {
        ESP_LOGE(TAG, "Error montando SPIFFS (%s)", esp_err_to_name(ret));
        return;
    }
    size_t total = 0, used = 0;
    esp_spiffs_info("storage", &total, &used);
    ESP_LOGI(TAG, "SPIFFS montado: %u / %u bytes usados", (unsigned)used, (unsigned)total);
}

static void init_wifi_ap(void) {
    ESP_ERROR_CHECK(esp_netif_init());
    ESP_ERROR_CHECK(esp_event_loop_create_default());
    esp_netif_create_default_wifi_ap();

    wifi_init_config_t cfg = WIFI_INIT_CONFIG_DEFAULT();
    ESP_ERROR_CHECK(esp_wifi_init(&cfg));

#if WIFI_AP_UNIQUE_SSID
    uint8_t mac[6] = {0};
    if (esp_wifi_get_mac(WIFI_IF_AP, mac) == ESP_OK) {
        snprintf(s_wifi_ssid, sizeof(s_wifi_ssid), "%s-%02X%02X",
                 WIFI_AP_SSID_PREFIX, mac[4], mac[5]);
    }
#else
    snprintf(s_wifi_ssid, sizeof(s_wifi_ssid), "%s", WIFI_AP_SSID_PREFIX);
#endif

    wifi_config_t wifi_cfg = {0};
    size_t ssid_len = strnlen(s_wifi_ssid, sizeof(wifi_cfg.ap.ssid));
    memcpy(wifi_cfg.ap.ssid, s_wifi_ssid, ssid_len);
    wifi_cfg.ap.ssid_len = ssid_len;
    wifi_cfg.ap.channel = WIFI_AP_CHANNEL;
    wifi_cfg.ap.max_connection = WIFI_AP_MAX_CONN;
    wifi_cfg.ap.authmode = strlen(WIFI_AP_PASS) ? WIFI_AUTH_WPA2_PSK : WIFI_AUTH_OPEN;
    if (strlen(WIFI_AP_PASS)) {
        snprintf((char *)wifi_cfg.ap.password, sizeof(wifi_cfg.ap.password), "%s", WIFI_AP_PASS);
    }

    ESP_ERROR_CHECK(esp_wifi_set_mode(WIFI_MODE_AP));
    ESP_ERROR_CHECK(esp_wifi_set_config(WIFI_IF_AP, &wifi_cfg));
    ESP_ERROR_CHECK(esp_wifi_start());
    ESP_LOGI(TAG, "Wi-Fi AP iniciado: SSID='%s' IP=192.168.4.1", s_wifi_ssid);
}

static void start_webserver(void) {
    httpd_config_t config = HTTPD_DEFAULT_CONFIG();
    config.max_uri_handlers = 24;
    config.uri_match_fn = httpd_uri_match_wildcard;
    config.stack_size = 8192;

    httpd_handle_t server = NULL;
    if (httpd_start(&server, &config) != ESP_OK) {
        ESP_LOGE(TAG, "Error iniciando servidor HTTP");
        return;
    }

    const httpd_uri_t uris[] = {
        { .uri = "/",                 .method = HTTP_GET,  .handler = h_index },
        { .uri = "/style.css",        .method = HTTP_GET,  .handler = h_style },
        { .uri = "/app.js",           .method = HTTP_GET,  .handler = h_appjs },
        { .uri = "/api/catalog",      .method = HTTP_GET,  .handler = h_catalog },
        { .uri = "/api/status",       .method = HTTP_GET,  .handler = h_api_status },
        { .uri = "/api/connect",      .method = HTTP_POST, .handler = h_api_connect },
        { .uri = "/api/disconnect",   .method = HTTP_POST, .handler = h_api_disconnect },
        { .uri = "/api/read_zone",    .method = HTTP_POST, .handler = h_api_read_zone },
        { .uri = "/api/write_zone",   .method = HTTP_POST, .handler = h_api_write_zone },
        { .uri = "/api/traceability", .method = HTTP_POST, .handler = h_api_traceability },
        { .uri = "/api/reboot",       .method = HTTP_POST, .handler = h_api_reboot },
        { .uri = "/api/routine",      .method = HTTP_POST, .handler = h_api_routine },
        { .uri = "/api/read_dtc",     .method = HTTP_POST, .handler = h_api_read_dtc },
        { .uri = "/api/clear_dtc",    .method = HTTP_POST, .handler = h_api_clear_dtc },
        { .uri = "/api/raw",          .method = HTTP_POST, .handler = h_api_raw },
        { .uri = "/api/obd_basics",   .method = HTTP_POST, .handler = h_api_obd_basics },
        { .uri = "/api/ota",          .method = HTTP_POST, .handler = h_api_ota },
        { .uri = "/e/*",              .method = HTTP_GET,  .handler = h_spiffs_file },
        { .uri = "/d/*",              .method = HTTP_GET,  .handler = h_spiffs_file },
    };

    for (size_t i = 0; i < sizeof(uris) / sizeof(uris[0]); ++i) {
        httpd_register_uri_handler(server, &uris[i]);
    }
    ESP_LOGI(TAG, "Servidor HTTP listo en http://192.168.4.1");
}

void app_main(void) {
    esp_err_t ret = nvs_flash_init();
    if (ret == ESP_ERR_NVS_NO_FREE_PAGES || ret == ESP_ERR_NVS_NEW_VERSION_FOUND) {
        ESP_ERROR_CHECK(nvs_flash_erase());
        ESP_ERROR_CHECK(nvs_flash_init());
    }

    init_spiffs();
#if OBD_RELAY_GPIO >= 0
    gpio_reset_pin((gpio_num_t)OBD_RELAY_GPIO);
    gpio_set_direction((gpio_num_t)OBD_RELAY_GPIO, GPIO_MODE_OUTPUT);
    gpio_set_level((gpio_num_t)OBD_RELAY_GPIO, 0); /* Reposo: pines 6/14 */
#endif
#if LED_STATUS_GPIO >= 0
    gpio_reset_pin((gpio_num_t)LED_STATUS_GPIO);
    gpio_set_direction((gpio_num_t)LED_STATUS_GPIO, GPIO_MODE_OUTPUT);
    gpio_set_level((gpio_num_t)LED_STATUS_GPIO, 0);
#endif
    ESP_ERROR_CHECK(psa_can_init(CAN_TX_GPIO, CAN_RX_GPIO));
    ESP_ERROR_CHECK(psa_diag_init());
    init_wifi_ap();
    start_webserver();
#if LED_STATUS_GPIO >= 0
    xTaskCreate(led_status_task, "led_st", 1536, NULL, 3, NULL);
#endif
    /* Si venimos de una actualización OTA, confirmar arranque válido para cancelar rollback */
    (void)esp_ota_mark_app_valid_cancel_rollback();
}
