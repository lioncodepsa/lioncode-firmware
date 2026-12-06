#pragma once

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/**
 * Calcula la respuesta de 32 bits del algoritmo Seed-Key PSA/Stellantis
 * (portado directamente de PyPSADiag / ludwig-v).
 *
 * @param pin  Clave de 16 bits de la ECU (ej. 0xB4E0 para BSI_2010_EVO, 0x2105 para DAE_UDS)
 * @param seed Semilla de 32 bits recibida de la ECU en 67 03 / 67 83
 * @return     Clave calculada de 32 bits para enviar en 27 04 / 27 84
 */
uint32_t psa_seedkey_compute(uint16_t pin, uint32_t seed);

#ifdef __cplusplus
}
#endif
