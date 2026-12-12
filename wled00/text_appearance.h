#pragma once
#include <stdint.h>

// A self-contained, per-segment option word; zero is the historical behavior.
class TextAppearance {
  uint16_t value;
  static uint8_t wave(uint8_t n) {
    const uint16_t t = n < 128 ? n * 2u : (255u - n) * 2u;
    return (t * t * (765u - 2u * t) + 32512u) / 65025u;
  }
  static uint8_t mix(uint8_t a, uint8_t b, uint8_t f) {
    return (a * (255u - f) + b * f + 127u) / 255u;
  }
public:
  explicit TextAppearance(uint16_t word = 0) : value(word & 0x3fff) {}
  uint16_t raw() const { return value; }
  uint8_t font() const { const auto f = value & 7; return f <= 4 ? f : 0; }
  uint8_t mode() const { const auto m = (value >> 3) & 7; return m <= 6 ? m : 0; }
  uint8_t strength() const { return value >> 6; }
  bool legacy() const { return mode() == 0; }
  static constexpr uint16_t pack(uint8_t f, uint8_t m, uint8_t level) {
    return (uint16_t(level) << 6) | ((m & 7) << 3) | (f & 7);
  }
  uint32_t pixel(uint32_t a, uint32_t b, unsigned x, unsigned y,
                 unsigned width, unsigned height, uint32_t ms) const {
    const uint8_t m = mode(), level = strength();
    if (!m || m == 6 || !level) return 0;
    uint8_t f = 0;
    uint8_t shade = 255;
    const uint8_t t = ms / 40;
    if (m == 2) f = height > 1 ? y * 255 / (height - 1) : 0;
    if (m >= 3) {
      const uint8_t u = width > 1 ? x * 255 / (width - 1) : 0;
      const uint8_t v = height > 1 ? y * 255 / (height - 1) : 0;
      switch (m) {
        case 3: { // aurora: a bright, bending band
          int d = int(v) - int(40 + wave(u + t) * 2 / 3);
          if (d < 0) d = -d;
          f = wave(u - t + v / 2);
          shade = d >= 110 ? 24 : 24 + (110 - d) * 2;
          break;
        }
        case 4: // waves: two crossing waves
          f = wave(v + wave(u + t * 2) / 2 - t);
          shade = 80 + wave(u / 2 + v - t / 2) / 2;
          break;
        case 5: // nebula: two drifting, overlapping clouds
          f = (unsigned(wave(u + v / 2 + t)) + wave(u / 2 - v - t / 2)) / 2;
          shade = 72 + wave(v / 2 + t) / 2;
          break;
      }
    }
    const unsigned amount = (unsigned(level) * shade + 127) / 255;
    uint32_t result = 0;
    for (unsigned shift=0; shift<32; shift+=8)
      result |= uint32_t((mix(a >> shift, b >> shift, f) * amount + 127) / 255) << shift;
    return result;
  }
};
