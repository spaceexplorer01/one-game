// Is a finished list of blocks right for EVERY k from k1 to k2 at once? (and for all k >= k1, if k2 is larger than any b that can occur)
// Block t: heaps S[t] .. S[t+1]-1, value V[t]; each S is a form a*k - b. Every question asked here is "is this form <= that form?".
// Such a difference is linear in k, so an answer that's yes at k1 and yes at k2 is yes for every k between. So each question is asked at
// both, and only a double yes counts. Nothing is searched or counted, the list is only checked:
//  - a pair of blocks with value V[t] must miss block t on the same side at k1 and k2 (else code 1)
//  - every smaller value must reach every heap of block t, by the same chain of pairs at k1 and k2 (else code 2)
let S: usize = 0, FULL: usize = 0, HEAD: usize = 0, LIST: usize = 0;
export let badU: i32 = -1, badI: i32 = -1, badJ: i32 = -1, pairs: i64 = 0, most: i32 = 0;
const LMAX: i32 = 3000000;
// one record of 16 bytes per block: start at k1, start at k2, value
export function setup(n: i32): void { S = 65536; FULL = S + (n + 2) * 16; HEAD = FULL + 65536 * 4; LIST = HEAD + 65536 * 4;
  memory.grow(((LIST + LMAX * 20) >> 16) as i32 + 2 - memory.size()) }
export function put(i: i32, x1: i32, x2: i32, val: i32): void { const p = S + (i as usize) * 16; store<i32>(p, x1); store<i32>(p, x2, 4); store<i32>(p, val, 8) }
@inline function s(i: i32): i32 { return load<i32>(S + ((i as usize) << 4)) }
@inline function r(i: i32): i32 { return load<i32>(S + ((i as usize) << 4), 4) }
@inline function v(i: i32): i32 { return load<i32>(S + ((i as usize) << 4), 8) }
export function check(k1: i32, k2: i32, t: i32): i32 {
  const lo = s(t) - k1, hi = s(t + 1) - 1 - k1, Lo = r(t) - k2, Hi = r(t + 1) - 1 - k2, want = v(t);
  if (t == 0) return want == 0 && hi == -1 && Hi == -1 ? 0 : 3;            // heaps below k: no move
  if (lo < 0 || Lo < 0) return 3;
  for (let u = 0; u < want; u++) { store<i32>(FULL + u * 4, 0); store<i32>(HEAD + u * 4, -1) }
  let used = 0, n = 0; let pa = S + ((t as usize) << 4);                     // pa: last partner that starts early enough at k1 or at k2
  // Partners j of i run downwards from there. The first that ends too early at both k1 and k2 ends the walk: all before it do so too
  for (let i = 0; i <= t; i++) { const pi = S + ((i as usize) << 4);
    const si = load<i32>(pi), li = load<i32>(pi, 16) - 1, ri = load<i32>(pi, 4), qi = load<i32>(pi, 20) - 1, vi = load<i32>(pi, 8);
    const y1 = hi - si, y2 = Hi - ri;
    while (pa >= S && load<i32>(pa) > y1 && load<i32>(pa, 4) > y2) pa -= 16;
    if (pa < pi) break;                                                      // no partner j >= i left, nor for any later i
    for (let q = pa; q >= pi; q -= 16) {
      const B = li + load<i32>(q, 16) - 1, E = qi + load<i32>(q, 20) - 1;     // sums are exactly A..B at k1, C..E at k2
      if (B < lo && E < Lo) break;
      n++; const u = vi ^ load<i32>(q, 8);
      if (u > want) continue;
      const A = si + load<i32>(q), C = ri + load<i32>(q, 4);
      if (u == want) { if (A > hi && C > Hi) continue; badU = u; badI = i; badJ = ((q - S) >> 4) as i32; return 1 }
      if (load<i32>(FULL + u * 4)) continue;
      if (A <= lo && C <= Lo && B >= hi && E >= Hi) { store<i32>(FULL + u * 4, 1); continue }
      if (B < lo || A > hi || E < Lo || C > Hi) continue;
      if (used >= LMAX) return 4;
      const p = LIST + used * 20; store<i32>(p, A); store<i32>(p, B, 4); store<i32>(p, C, 8); store<i32>(p, E, 12); store<i32>(p, load<i32>(HEAD + u * 4), 16); store<i32>(HEAD + u * 4, used++) } }
  pairs += n;
  if (used > most) most = used;
  for (let u = 0; u < want; u++) if (!load<i32>(FULL + u * 4)) {
    let p = lo, P = Lo;                                                     // everything before p (k1) and P (k2) is reached
    while (p <= hi || P <= Hi) { let f = p - 1, F = P - 1;
      for (let q = load<i32>(HEAD + u * 4); q >= 0; q = load<i32>(LIST + q * 20, 16)) { const w = LIST + q * 20;
        if (load<i32>(w) <= p && load<i32>(w, 8) <= P) { const B = load<i32>(w, 4), E = load<i32>(w, 12); if (B >= f && E >= F) { f = B; F = E } } }
      if (f < p && F < P) { badU = u; return 2 } p = f + 1; P = F + 1 } }
  return 0 }
