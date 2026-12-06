/*
 * Copyright (C) 2020 Ludwig V. <https://github.com/ludwig-v>
 * Original algorithm by Wouter Bokslag & Jason F.
 * Copyright (C) 2024-2025 Marc Postema (mpostema09 at gmail.com)
 *   (Python port in PyPSADiag)
 * Copyright (C) 2026 LionCode
 *   (C port for this firmware)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 *
 * Based on:
 *   https://github.com/ludwig-v/psa-seedkey-algorithm
 *   https://github.com/Barracuda09/PyPSADiag
 */

#include "psa_seedkey.h"
#include <stdbool.h>

static uint16_t psa_transform(uint8_t data_msb, uint8_t data_lsb, const uint8_t sec[3]) {
    int32_t data = ((int32_t)data_msb << 8) | (int32_t)data_lsb;
    bool neg = false;

    if (data & 0x8000) {
        data -= 0x10000;
        data = -data;
        neg = true;
    }

    int32_t rem = data % (int32_t)sec[0];
    int32_t num = data / (int32_t)sec[0];
    if (neg) {
        rem = -rem;
        num = -num;
    }

    int32_t dom1 = (int32_t)((int16_t)rem) * (int32_t)sec[2];
    int32_t dom2 = (int32_t)((int16_t)num) * (int32_t)sec[1];
    int32_t result = dom1 - dom2;

    if (result < 0) {
        result += ((int32_t)sec[0] * (int32_t)sec[2]) + (int32_t)sec[1];
    }

    return (uint16_t)(result & 0xFFFF);
}

uint32_t psa_seedkey_compute(uint16_t pin, uint32_t seed) {
    static const uint8_t sec_1[3] = {0xB2, 0x3F, 0xAA};
    static const uint8_t sec_2[3] = {0xB1, 0x02, 0xAB};

    uint16_t res_msb = psa_transform((uint8_t)(pin >> 8), (uint8_t)(pin & 0xFF), sec_1) |
                       psa_transform((uint8_t)((seed >> 24) & 0xFF), (uint8_t)(seed & 0xFF), sec_2);

    uint16_t res_lsb = psa_transform((uint8_t)((seed >> 16) & 0xFF), (uint8_t)((seed >> 8) & 0xFF), sec_1) |
                       psa_transform((uint8_t)(res_msb >> 8), (uint8_t)(res_msb & 0xFF), sec_2);

    return ((uint32_t)res_msb << 16) | (uint32_t)res_lsb;
}
