# Plan: my own checker for the 175 blocks below 70k (Tilt thread 35)
Goal: build a symbolic block list independently and check it for all k>=7.
1. Represent each pile edge as (a,b) meaning a*k-b. Blocks [s,e) carry a value v.
2. The first block is [0,k) with v=0. A move from n removes k and leaves n-k as one pile,
   or splits it into x+y. The sum of two blocks [s1,e1)+[s2,e2) covers [s1+s2, e1+e2-2] fully.
3. Value at n = mex over: G(n-k) and G(x) xor G(y) for x+y=n-k.
   Symbolically: walk n block by block. For each candidate value u, collect the
   intervals of n where u is reachable (shifted by +k), as unions of (a,b)-intervals.
4. Every comparison "a k - b <= a' k - b'" is linear in k: check it at k=7 and k=20000 (Tilt's trick).
5. Cross-check: instantiate at k=7,8,30,268 and compare with plain.c output (dump full g*.bin).
Data: g268.bin / g300.bin hold the full Grundy arrays (check their format in plain.c).
