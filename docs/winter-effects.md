# Winter effects in 16.0.2

The 20 scenes in `wled00/winter_modes.inc` occupy IDs 224–243.
Append new entries only, since presets store numeric IDs. Keep `MODE_COUNT` in sync.
The standard WLED names are in English. Russian display names come from `wled00/data/ru-effects.js`.

Strips and panels with fewer than four rows or columns use their longer axis.
Larger panels sample both axes. Coordinates are normalized and motifs repeat on
long runs. WLED handles wiring, orientation, grouping and brightness limiting.
The renderer does not assume a particular distance between LEDs or modify hardware settings.

Speed scales the clock. Intensity scales RGB output from 25% to 100% before the
usual WLED brightness controls. Midnight Chimes is an animation independent of local time.
No additional frame or particle buffers are allocated. The two WLED mode vectors
require 20 more entries each (160 bytes total on 32-bit targets before allocator overhead).
This leaves 11 IDs after the built-in range, plus any unused slots among existing effects.

| ID | Name |
|---:|---|
| 224 | Snow Squall |
| 225 | Dripping Icicles |
| 226 | Aurora Lake |
| 227 | Ice Crystal |
| 228 | Alpine Dawn |
| 229 | Snow Village |
| 230 | Snow Drifts |
| 231 | Winter Train |
| 232 | Sleigh Bells Trail |
| 233 | Polar Beacons |
| 234 | Frost Sparks |
| 235 | Festive Garland |
| 236 | Candy Cane Twist |
| 237 | Gift Parade |
| 238 | Nordic Knit |
| 239 | Swinging Bells |
| 240 | December Comets |
| 241 | Midnight Fireworks |
| 242 | Sky Lanterns |
| 243 | Midnight Chimes |

## Verification

Run the following from the repository root. Run the web tests separately from
firmware builds because they temporarily remove generated headers.

```sh
g++ -std=c++11 -O2 -fsanitize=undefined,float-divide-by-zero -fno-sanitize-recover=all tools/test-winter.cpp -o /tmp/test-winter
/tmp/test-winter
npm ci
npm test
npm run build
pio run -e esp32dev -e nodemcuv2_160_holiday -e esp32c3_holiday
```
