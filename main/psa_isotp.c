#include "psa_isotp.h"

#include <string.h>
#include "driver/twai.h"
#include "esp_log.h"
#include "esp_timer.h"
#include "freertos/FreeRTOS.h"
#include "freertos/task.h"

static const char *TAG = "PSA_ISOTP";
static bool s_can_initialized = false;
static int s_tx_gpio = -1;
static int s_rx_gpio = -1;
static uint32_t s_filter_rx_id = 0; /* 0 = ACCEPT_ALL, >0 = filtro exacto 11-bit */
static uint8_t s_ext_addr = 0;      /* 0 = ISO-TP normal, >0 = N_TA extendido (LIN) */

void psa_isotp_set_ext_addr(uint8_t ext_addr) {
    s_ext_addr = ext_addr;
}

uint8_t psa_isotp_get_ext_addr(void) {
    return s_ext_addr;
}

#define PSA_TWAI_RX_QUEUE_LEN 128
#define PSA_TWAI_TX_QUEUE_LEN 16
#define PSA_PENDING_MAX_MS    30000

static int64_t now_ms(void) {
    return esp_timer_get_time() / 1000;
}

static esp_err_t twai_install_with_filter(uint32_t rx_id) {
    twai_general_config_t g_config = TWAI_GENERAL_CONFIG_DEFAULT(
        (gpio_num_t)s_tx_gpio, (gpio_num_t)s_rx_gpio, TWAI_MODE_NORMAL);
    g_config.rx_queue_len = PSA_TWAI_RX_QUEUE_LEN;
    g_config.tx_queue_len = PSA_TWAI_TX_QUEUE_LEN;

    twai_timing_config_t t_config = TWAI_TIMING_CONFIG_500KBITS();
    twai_filter_config_t f_config = TWAI_FILTER_CONFIG_ACCEPT_ALL();

    uint32_t id11 = rx_id & 0x7FFU;
    if (id11 != 0) {
        /* Filtro hardware SJA1000 single-filter para CAN estándar de 11 bits */
        f_config.acceptance_code = (id11 << 21);
        f_config.acceptance_mask = ~(0x7FFU << 21);
        f_config.single_filter = true;
    }

    esp_err_t err = twai_driver_install(&g_config, &t_config, &f_config);
    if (err != ESP_OK) {
        ESP_LOGE(TAG, "twai_driver_install failed: %s", esp_err_to_name(err));
        return err;
    }

    err = twai_start();
    if (err != ESP_OK) {
        ESP_LOGE(TAG, "twai_start failed: %s", esp_err_to_name(err));
        twai_driver_uninstall();
        return err;
    }

    s_filter_rx_id = id11;
    s_can_initialized = true;
    return ESP_OK;
}

esp_err_t psa_can_init(int tx_gpio, int rx_gpio) {
    if (s_can_initialized) {
        return ESP_OK;
    }

    s_tx_gpio = tx_gpio;
    s_rx_gpio = rx_gpio;
    esp_err_t err = twai_install_with_filter(0);
    if (err == ESP_OK) {
        ESP_LOGI(TAG, "TWAI iniciado a 500 kbps (TX=%d, RX=%d, rx_q=%d)",
                 tx_gpio, rx_gpio, PSA_TWAI_RX_QUEUE_LEN);
    }
    return err;
}

esp_err_t psa_can_set_filter(uint32_t rx_id) {
    if (!s_can_initialized) {
        return ESP_ERR_INVALID_STATE;
    }

    uint32_t id11 = rx_id & 0x7FFU;
    if (id11 == s_filter_rx_id) {
        return ESP_OK;
    }

    s_can_initialized = false;
    (void)twai_stop();
    esp_err_t err = twai_driver_uninstall();
    if (err != ESP_OK) {
        ESP_LOGE(TAG, "twai_driver_uninstall failed: %s", esp_err_to_name(err));
        return err;
    }

    err = twai_install_with_filter(id11);
    if (err == ESP_OK) {
        if (id11 != 0) {
            ESP_LOGI(TAG, "Filtro hardware TWAI activo: RX=0x%03lX", (unsigned long)id11);
        } else {
            ESP_LOGI(TAG, "Filtro hardware TWAI: ACCEPT_ALL");
        }
    }
    return err;
}

void psa_can_check_recover(void) {
    if (!s_can_initialized) return;
    twai_status_info_t st;
    if (twai_get_status_info(&st) == ESP_OK) {
        if (st.state == TWAI_STATE_BUS_OFF) {
            ESP_LOGW(TAG, "TWAI en BUS_OFF, iniciando recuperación...");
            twai_initiate_recovery();
            vTaskDelay(pdMS_TO_TICKS(100));
            twai_start();
        }
    }
}

void psa_can_flush_rx(void) {
    if (!s_can_initialized) return;
    twai_message_t msg;
    while (twai_receive(&msg, 0) == ESP_OK) {
        /* descartar */
    }
}

esp_err_t psa_can_send_raw(uint32_t id, const uint8_t *data, uint8_t dlc, uint32_t timeout_ms) {
    if (!s_can_initialized) return ESP_ERR_INVALID_STATE;
    psa_can_check_recover();

    twai_message_t msg;
    memset(&msg, 0, sizeof(msg));
    msg.identifier = id & 0x7FF;
    msg.extd = 0;
    msg.rtr = 0;
    msg.data_length_code = dlc > 8 ? 8 : dlc;
    if (data && dlc > 0) {
        memcpy(msg.data, data, msg.data_length_code);
    }

    return twai_transmit(&msg, pdMS_TO_TICKS(timeout_ms));
}

static esp_err_t send_flow_control(uint32_t tx_id) {
    /* FC: CTS (0x30), BS=0 (sin límite de bloques), STmin=0x05 (5 ms) */
    uint8_t fc[8] = {0};
    size_t off = (s_ext_addr != 0) ? 1 : 0;
    if (off) fc[0] = s_ext_addr;
    fc[off]     = 0x30;
    fc[off + 1] = 0x00;
    fc[off + 2] = 0x05;
    return psa_can_send_raw(tx_id, fc, 8, 200);
}

esp_err_t psa_isotp_send(uint32_t tx_id, uint32_t rx_id, const uint8_t *payload, size_t len, uint32_t timeout_ms) {
    if (!payload || len == 0 || len > PSA_ISOTP_MAX_PAYLOAD) {
        return ESP_ERR_INVALID_ARG;
    }

    const size_t off = (s_ext_addr != 0) ? 1 : 0;
    const size_t sf_max = 7 - off;
    const size_t ff_max = 6 - off;
    const size_t cf_max = 7 - off;

    /* Single Frame (<= 7 bytes normal, <= 6 bytes con N_TA/LIN) */
    if (len <= sf_max) {
        uint8_t frame[8] = {0};
        if (off) frame[0] = s_ext_addr;
        frame[off] = (uint8_t)len;
        memcpy(&frame[off + 1], payload, len);
        return psa_can_send_raw(tx_id, frame, 8, timeout_ms);
    }

    /* Multi-Frame: First Frame */
    uint8_t ff[8] = {0};
    if (off) ff[0] = s_ext_addr;
    ff[off]     = (uint8_t)(0x10 | ((len >> 8) & 0x0F));
    ff[off + 1] = (uint8_t)(len & 0xFF);
    memcpy(&ff[off + 2], payload, ff_max);

    esp_err_t err = psa_can_send_raw(tx_id, ff, 8, timeout_ms);
    if (err != ESP_OK) return err;

    size_t offset = ff_max;
    uint8_t seq = 1;
    uint8_t block_size = 0;
    uint8_t st_min_ms = 5;
    uint8_t frames_in_block = 0;

    /* Esperar Flow Control (0x30 = CTS, 0x31 = Wait, 0x32 = Overflow) */
    bool need_fc = true;

    while (offset < len) {
        if (need_fc) {
            int64_t deadline = now_ms() + (int64_t)timeout_ms;
            bool got_cts = false;
            while (now_ms() < deadline) {
                twai_message_t rx;
                if (twai_receive(&rx, pdMS_TO_TICKS(50)) == ESP_OK) {
                    if (rx.extd || rx.identifier != (rx_id & 0x7FF) || rx.data_length_code < (uint8_t)(3 + off)) {
                        continue;
                    }
                    if (off && rx.data[0] != s_ext_addr) {
                        continue;
                    }
                    uint8_t pci = rx.data[off] & 0xF0;
                    if (pci == 0x30) {
                        uint8_t fs = rx.data[off] & 0x0F;
                        if (fs == 0x00) { /* CTS */
                            block_size = rx.data[off + 1];
                            uint8_t st = rx.data[off + 2];
                            st_min_ms = (st <= 0x7F) ? st : 1;
                            if (st_min_ms < 2) st_min_ms = 2;
                            frames_in_block = 0;
                            got_cts = true;
                            need_fc = false;
                            break;
                        } else if (fs == 0x01) { /* WAIT */
                            deadline = now_ms() + (int64_t)timeout_ms;
                        } else { /* OVERFLOW */
                            return ESP_ERR_NO_MEM;
                        }
                    }
                }
            }
            if (!got_cts) {
                return ESP_ERR_TIMEOUT;
            }
        }

        /* Consecutive Frame */
        uint8_t cf[8] = {0};
        if (off) cf[0] = s_ext_addr;
        cf[off] = (uint8_t)(0x20 | (seq & 0x0F));
        size_t chunk = len - offset;
        if (chunk > cf_max) chunk = cf_max;
        memcpy(&cf[off + 1], payload + offset, chunk);

        err = psa_can_send_raw(tx_id, cf, 8, timeout_ms);
        if (err != ESP_OK) return err;

        offset += chunk;
        seq = (uint8_t)((seq + 1) & 0x0F);
        frames_in_block++;

        if (block_size > 0 && frames_in_block >= block_size && offset < len) {
            need_fc = true;
        } else if (offset < len && st_min_ms > 0) {
            vTaskDelay(pdMS_TO_TICKS(st_min_ms));
        }
    }

    return ESP_OK;
}

esp_err_t psa_isotp_recv(uint32_t tx_id, uint32_t rx_id, uint8_t *out_buf, size_t out_max, size_t *out_len, uint32_t timeout_ms) {
    if (!out_buf || !out_len || out_max == 0) {
        return ESP_ERR_INVALID_ARG;
    }
    *out_len = 0;

    const size_t off = (s_ext_addr != 0) ? 1 : 0;
    const size_t sf_max = 7 - off;
    const size_t ff_max = 6 - off;
    const size_t cf_max = 7 - off;

    int64_t deadline = now_ms() + (int64_t)timeout_ms;
    int64_t hard_deadline = now_ms() + PSA_PENDING_MAX_MS;
    bool assembling = false;
    size_t expected_len = 0;
    size_t received = 0;
    uint8_t expected_seq = 1;

    while (now_ms() < deadline) {
        twai_message_t rx;
        if (twai_receive(&rx, pdMS_TO_TICKS(50)) != ESP_OK) {
            continue;
        }
        if (rx.extd || rx.identifier != (rx_id & 0x7FF) || rx.data_length_code < (uint8_t)(2 + off)) {
            continue;
        }
        if (off && rx.data[0] != s_ext_addr) {
            continue;
        }

        uint8_t pci_type = rx.data[off] & 0xF0;

        if (!assembling) {
            if (pci_type == 0x00) {
                /* Single Frame */
                uint8_t sf_len = rx.data[off] & 0x0F;
                if (sf_len == 0 || sf_len > sf_max) continue;

                /* UDS/KWP Response Pending (7F xx 78) o error keep-alive PSA (7F 3E 03) */
                if (sf_len >= 3 && rx.data[off + 1] == 0x7F &&
                    (rx.data[off + 3] == 0x78 || (rx.data[off + 2] == 0x3E && rx.data[off + 3] == 0x03))) {
                    int64_t ext = now_ms() + (int64_t)timeout_ms + 2000;
                    deadline = (ext < hard_deadline) ? ext : hard_deadline;
                    continue;
                }

                if (sf_len > out_max) return ESP_ERR_NO_MEM;
                memcpy(out_buf, &rx.data[off + 1], sf_len);
                *out_len = sf_len;
                return ESP_OK;
            } else if (pci_type == 0x10) {
                /* First Frame */
                expected_len = (((size_t)(rx.data[off] & 0x0F)) << 8) | rx.data[off + 1];
                if (expected_len == 0 || expected_len > out_max) {
                    return ESP_ERR_NO_MEM;
                }
                size_t first_copy = expected_len < ff_max ? expected_len : ff_max;
                memcpy(out_buf, &rx.data[off + 2], first_copy);
                received = first_copy;
                expected_seq = 1;
                assembling = true;

                esp_err_t err = send_flow_control(tx_id);
                if (err != ESP_OK) return err;
                deadline = now_ms() + (int64_t)timeout_ms;
            }
        } else if (pci_type == 0x20) {
            /* Consecutive Frame */
            uint8_t seq = rx.data[off] & 0x0F;
            if (seq != expected_seq) {
                ESP_LOGW(TAG, "Secuencia ISO-TP inesperada: esperado %u, recibido %u", expected_seq, seq);
                return ESP_ERR_INVALID_RESPONSE;
            }
            size_t rem = expected_len - received;
            size_t chunk = rem > cf_max ? cf_max : rem;
            memcpy(out_buf + received, &rx.data[off + 1], chunk);
            received += chunk;
            expected_seq = (uint8_t)((expected_seq + 1) & 0x0F);
            deadline = now_ms() + (int64_t)timeout_ms;

            if (received >= expected_len) {
                *out_len = received;
                return ESP_OK;
            }
        }
    }

    return ESP_ERR_TIMEOUT;
}

esp_err_t psa_isotp_request(uint32_t tx_id, uint32_t rx_id,
                            const uint8_t *req, size_t req_len,
                            uint8_t *resp, size_t resp_max, size_t *resp_len,
                            uint32_t timeout_ms) {
    psa_can_flush_rx();
    esp_err_t err = psa_isotp_send(tx_id, rx_id, req, req_len, timeout_ms);
    if (err != ESP_OK) return err;
    return psa_isotp_recv(tx_id, rx_id, resp, resp_max, resp_len, timeout_ms);
}
