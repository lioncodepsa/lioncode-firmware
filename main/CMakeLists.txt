idf_component_register(
    SRCS
        "main.c"
        "psa_seedkey.c"
        "psa_isotp.c"
        "psa_diag.c"
    INCLUDE_DIRS "."
    EMBED_FILES
        "web/index.html"
        "web/style.css"
        "web/app.js"
    REQUIRES
        driver
        esp_http_server
        esp_wifi
        esp_event
        esp_netif
        nvs_flash
        spiffs
        json
        esp_timer
        app_update
        mbedtls
)

spiffs_create_partition_image(storage ../storage_data FLASH_IN_PROJECT)
