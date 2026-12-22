// G(n) = mex{ G(x) xor G(n-k-x) }, by the bare rule. A value counts as present only when a pair giving it is in hand,
// and as absent only after every pair has been looked at. Each value remembers up to four pairs that gave it last time, which saves most searches.
const P: usize = 1<<17; // G as u16 from here; witnesses (four i32 per value) below
export function setup(n: i32): void { memory.grow((((n as usize)*2 + P + 4096) >> 16) as i32 + 2) }
export function get(i: i32): i32 { return load<u16>(P + ((i as usize) << 1)) }
@inline function g(i: i32): i32 { return load<u16>(P + ((i as usize) << 1)) }
// some x in 0..h with G(x) xor G(m-x) = v, or -1 after looking at all of them
function find(v: i32, h: i32, m: i32): i32 {
  let x = 0; const V = i16x8.splat(v as i16);
  while (x + 63 <= h) { let acc = i64x2.splat(0);
    let pa = P + ((x as usize) << 1), pb = P + (((m - x - 7) as usize) << 1);
    for (let j = 0; j < 8; j++) { const a = v128.load(pa); let b = v128.load(pb);
      b = v128.shuffle<u16>(b, b, 7, 6, 5, 4, 3, 2, 1, 0); acc = v128.or(acc, i16x8.eq(v128.xor(a, b), V)); pa += 16; pb -= 16 }
    if (v128.any_true(acc)) break; x += 64 }
  for (; x <= h; x++) if ((g(x) ^ g(m - x)) == v) return x;
  return -1 }
let seed: u32 = 1;
@inline function ok(w: i32, m: i32, v: i32): bool { return w >= 0 && w <= m && (g(w) ^ g(m - w)) == v }
export function run(k: i32, n0: i32, n1: i32): void {
  for (let n = n0; n < n1; n++) { if (n < k) { store<u16>(P + ((n as usize) << 1), 0); continue }
    const m = n - k, h = m >> 1; let v = 0;
    // a few hundred splits at random, to keep fresh witnesses (four for each value)
    for (let t = 0; t < 400; t++) { seed = seed * 1664525 + 1013904223; const x = ((seed as u64) * ((h + 1) as u64) >> 32) as i32; const u = g(x) ^ g(m - x); if (u < 4096) store<i32>(((u as usize) << 4) + (((seed >> 9) & 3) << 2), x) }
    while (true) { const s = (v as usize) << 4; let live = false;
      for (let j: usize = 0; j < 16; j += 4) { const w = load<i32>(s + j); if (ok(w, m, v)) live = true; else if (ok(w + 1, m, v)) { store<i32>(s + j, w + 1); live = true } }
      if (!live) { const x = find(v, h, m); if (x < 0) break; store<i32>(s, x) } v++ }
    store<u16>(P + ((n as usize) << 1), v) } }
