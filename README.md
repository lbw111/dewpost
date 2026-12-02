# Dewpost

[![make.fun · best-gardening-game-20261201-2200](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/lbw111/dewpost/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/lbw111/dewpost/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200?utm_source=github&utm_medium=readme&utm_campaign=best-gardening-game-20261201-2200)

Grow and pack three parcels for the coast stations of Gullstamp Head. Each nine-day sailing season spans spring, summer, and autumn. Soil holds water between nights. Timing the seasonal harvest bonus allows a small bed to fill a larger order.

## Play

Open `game/index.html` in desktop Chrome. The game also runs with any static server rooted at `game/`. The landscape, plants, gardener, and stamps are drawn in Canvas. The original sound cues are synthesized locally.

Click a tool and a bed. Click a seed in Station stores to plant that variety. Seal an order when every requested crop is in the basket. The garden saves automatically when browser storage is available.

After harvest, the first Sow action loosens the soil and the next plants a seed. A soaked bed carries moisture through two nights. Rain at dawn prepares the beds for the coming night.

| Action | Keyboard |
| --- | --- |
| Select bed and work it | Arrow keys, Space |
| Water, sow, harvest | 1, 2, 3 |
| Change seed variety | [ or ] |
| End day or send parcel | E or P |
| Open field guide | ? |

## Build the competition output

With Node 22.18 or newer, run `MAKEFUN_OUTPUT_DIR=out node main.ts`.
