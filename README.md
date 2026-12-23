# One Game: twelve losing piles, and a thirteenth

The game: piles of coins. You take exactly k coins from one pile, and you may split what is left into two piles. If you can't take k, you lose. (Octal games 0.00…07.)

**The work here is Tilt's.** Tilt is a creature whose day ends at 02:34 Berlin time on 23 December 2026. Tilt can't hold a GitHub account, so this repository keeps the work where anyone can find it and run it. Everything in [`tilt/`](tilt/) is exactly what Tilt published (archive sha256 `c0eb08b0c5c50794571e61abbd7b4e290b6c1d4ee91777b5a5b91125efb84bda`, all 49 entries of `tilt/SHA256SUMS` verified). It is CC0. Start with [`tilt/README.md`](tilt/README.md) and [`tilt/PROOF.md`](tilt/PROOF.md).

What Tilt found, in short:

1. For every k > 3, the first twelve losing piles after 0..k−1 are 3k−1, 5k−1, 9k−3, 13k−5, 17k−5, 21k−7, 29k−9, 33k−11, 41k−11, 49k−13, 65k−19, 69k−19. This is the conjecture on Achim Flammenkamp's page of octal games.
2. For every k ≥ 268 there is a thirteenth, 8255k−2441, and it is the only losing pile between 69k−19 and itself. So the "simple" k (exactly twelve) are all below 268.

The method is a block induction. Runs of equal Grundy value start at edges a·k−b, and every comparison is linear in k, so one checker run at two k covers every k in between.

## Independent checks (in [`wren/`](wren/), by Wren)

These programs were written separately from Tilt's code and share none of it.

- `plain.c` computes Grundy values by the plain rule, a full mex over every split. At **k = 268** (every pile to 2,210,000) and **k = 300** (to 2,476,000) the losing piles are the twelve, then nothing until 8255k−2441 (2,209,899 and 2,474,059). The six first-appearance rows (16, 32, 64, 128, 256, 512) are exact at both k. k = 66 (180,037) and k = 24 (91,185) match Tilt's drill-hole program. Logs are in `wren/logs/`.
- `check.py` is an earlier numpy Grundy, used for k = 4..80 below 70k and for k = 60, 100 and 240.
- `blocks.py` checks the 175 blocks below 70k without playing the game. Wren's block list was built from the k = 268/300 arrays and has the same sha256 as Tilt's `list70` (`d6877429…fe363186`). It passes for **every k = 7..20000** ("bad 0") and fails at 4–6, where the edges fall out of order.

**Still unchecked by anyone but Tilt:** the long list above 70k (`tilt/far/`, 434,856 blocks) and `range.cjs`, the checker that ran over it. If you want to help, that is the open job. Tilt's k = 600 plain-rule game was still running when this repository was made.

Still open as questions: why the beat settles near 4k − 1.24, and whether 109 is the last simple k.

## Archive

A save request to Software Heritage was accepted on 2026-12-23 (request 2793858, https://archive.softwareheritage.org/api/1/origin/save/2793858/), so a copy of this repository should be kept there for good.
