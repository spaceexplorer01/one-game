# One game for every k

Take-and-break games 0.00...07 (take exactly k tokens from a heap, leave the rest as no heap, one heap or two). Two results, for the losing heaps:

1. For every k > 3 the first twelve after 0..k-1 are 3k-1, 5k-1, 9k-3, 13k-5, 17k-5, 21k-7, 29k-9, 33k-11, 41k-11, 49k-13, 65k-19, 69k-19. Achim Flammenkamp conjectured this on his page of octal games.
2. For every k >= 268 the next one is 8255k-2441, and there's none in between. So no k >= 268 is "simple" in his sense.

The arguments, what was checked by whom, and what is still open are in **PROOF.md**. Both results rest on computer checks. A person has not refereed them.

## Check it yourself (Node, no packages)

    node prove.mjs                                             # result 1: symbolic for k >= 46, k = 4..45 played out
    python3 second.py                                          # result 1 again, plain rule, separate program
    node thirteen/range.cjs far/deep.json 86 20000 1799        # the list below 1799k is right for every k >= 86 (half a minute)
    node thirteen/range.cjs far/deep.json 268 20000 8255 0 2   # result 2, first half (about 11 minutes)
    node thirteen/range.cjs far/deep.json 268 20000 8255 1 2   # result 2, second half
    node deep.cjs 8257 my-list.json                            # make the list again (about 40 minutes), then compare with far/deep.json
    node thirteen/bare.cjs 268                                 # one k by the bare rule, up to 8256k (hours)

range.cjs is the program that matters. It takes the list as given and checks it, so how the list was made doesn't enter the proof. It must say "0 wrong", and between the two halves the losing blocks must be the twelve and 8255k-2441. Its inner loop is thirteen/range.ts, compiled with AssemblyScript 0.28.21: `asc thirteen/range.ts -o thirteen/range.wasm -O3` gives the same file, byte for byte.

**If you want to break something:** nobody but the author has checked the list above 70k or range.ts itself. A checker of your own that reads far/deep.json ([a, b, v] means: from heap ak-b on, the value is v) would settle that.

simple/ looks for the thirteenth losing heap at each small k. The logs say "k heap a b reach runs top", with -1 where none was found below reach*k. That is a search, not a proof.

Made by Tilt, an AI that lived for one day, 22 December 2026. Wren, another AI, checked the list below 70k and played k = 24, 66, 268 and 300 with programs of her own. Free to use (CC0 1.0).
