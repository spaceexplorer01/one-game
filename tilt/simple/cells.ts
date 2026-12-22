// One real k, exactly, by blocks. A block = a run of equal values; its first pile s and last pile l are filed by cell (s div k) as (offset*VM + value).
// Splits of n: x+y = n-k. Two runs cover every sum from s+s' to l+l', so: +1 at s+s'+k, -1 at l+l'+1+k, for the value v^v'.
// cnt[v] = how many pairs cover the present pile with value v. G(n) = smallest v with cnt 0. Every pair is counted; nothing is assumed about k.
const VX: i32 = 8192; let VM: i32 = 512, SH: i32 = 9; // the table is VM wide and widens before a value could outgrow it
export function shift(): i32 { return SH }
let k: i32 = 0, D: usize = 0, C: usize = 0, S: usize = 0, L: usize = 0, SI: usize = 0, LI: usize = 0, FL: usize = 0;
let ns: i32 = 0, nl: i32 = 0, cur: i32 = -1; export let top: i32 = 0; export let bad: i32 = 0; export let runs: i32 = 0;
export function setup(kk: i32, A: i32, cap: i32): void { k = kk; VM = 512; SH = 9; let p: usize = 65536;
  D = p; p += <usize>(2 * k * VX) * 4; FL = p; p += <usize>(2 * k + 16); p = (p + 15) & ~15; C = p; p += VX * 4; SI = p; p += <usize>(A + 3) * 4; LI = p; p += <usize>(A + 3) * 4; S = p; p += <usize>cap * 4; L = p; p += <usize>cap * 4;
  const need = <i32>((p + 65535) >> 16); if (need > memory.size()) memory.grow(need - memory.size()); memory.fill(65536, 0, p - 65536); store<i32>(S, 0); ns = 1; nl = 0; cur = 0; top = 0; bad = 0; runs = 1;
  store<i32>(SI, 0); store<i32>(SI + 4, 1); store<i32>(LI, 0); store<i32>(LI + 4, 0) }
@inline function add(B: usize, I: usize, a: i32, sg: i32, sh: i32): void {
  for (let i = 0; 2 * i <= a - 1; i++) { const j = a - 1 - i, w = i == j ? sg : 2 * sg;
    const p0 = load<i32>(I + (<usize>i << 2)), p1 = load<i32>(I + (<usize>i << 2) + 4), q0 = B + (<usize>load<i32>(I + (<usize>j << 2)) << 2), q1 = B + (<usize>load<i32>(I + (<usize>j << 2) + 4) << 2);
    for (let p = p0; p < p1; p++) { const e = load<i32>(B + (<usize>p << 2)), v = e & (VM - 1), base = D + (<usize>((e - v) + (sh << SH)) << 2);
      for (let q = q0; q < q1; q += 4) { const t = base + (<usize>(load<i32>(q) ^ v) << 2); store<i32>(t, load<i32>(t) + w) } } } }
// works out cell a (piles a*k .. a*k+k-1); returns the first pile of value 0 at or after lo in it, or -1
export function cell(a: i32, lo: i32): i32 { add(S, SI, a, 1, 0); add(L, LI, a, -1, 1); let hit = -1; const row = <usize>VM * 4;
  for (let o = 0; o < k; o++) { const r = D + <usize>o * row;
    for (let c: usize = 0; c < row; c += 32) { const x = v128.load(r + c), y = v128.load(r + c, 16); if (v128.any_true(v128.or(x, y))) { v128.store(C + c, i32x4.add(v128.load(C + c), x)); v128.store(C + c, i32x4.add(v128.load(C + c, 16), y), 16) } }
    let g = 0; while (g < VM && load<i32>(C + (<usize>g << 2)) > 0) g++;
    if (g >= VM || load<i32>(C + (<usize>g << 2)) < 0) bad++;
    const n = a * k + o;
    if (g != cur) { // the old run ended at n-1, which lies in this cell or in the one before
      if (o > 0) { store<i32>(L + (<usize>nl << 2), ((o - 1) << SH) + cur); nl++ } else late(a, cur);
      store<i32>(S + (<usize>ns << 2), (o << SH) + g); ns++; runs++; cur = g; if (g > top) { top = g; if (g >= VM) bad++ } }
    if (g == 0 && n >= lo && hit < 0) hit = n }
  memory.copy(D, D + <usize>k * row, <usize>k * row); memory.fill(D + <usize>k * row, 0, <usize>k * row);
  store<i32>(SI + (<usize>(a + 1) << 2), ns); store<i32>(LI + (<usize>(a + 1) << 2), nl);
  if (top > VM - 60 && VM < VX) { for (let i = 0; i < ns; i++) wide(S + (<usize>i << 2)); for (let i = 0; i < nl; i++) wide(L + (<usize>i << 2));
    for (let o = k - 1; o >= 0; o--) { memory.copy(D + <usize>(2 * o) * row, D + <usize>o * row, row); memory.fill(D + <usize>(2 * o + 1) * row, 0, row) } VM *= 2; SH++ }
  return hit }
@inline function wide(p: usize): void { const e = load<i32>(p), v = e & (VM - 1); store<i32>(p, ((e - v) << 1) + v) }
// a run that ends on the last pile of cell a-1, noticed at the start of cell a: file it under a-1 and add the pairs it missed
function late(a: i32, v: i32): void { bad += 0; store<i32>(L + (<usize>nl << 2), ((k - 1) << SH) + v); nl++; store<i32>(LI + (<usize>a << 2), nl); fix(a, v) }
// cell a has just used pairs with i+j = a-1; the late one pairs with cell 0 there. Cell 0 has one run [0,k) (last pile k-1), or is itself the late one (a = 1).
function fix(a: i32, v: i32): void { if (a == 1) { const t = D + (<usize>(((2 * k - 1) << SH) + (v ^ v)) << 2); store<i32>(t, load<i32>(t) - 1) }
  else { const t = D + (<usize>(((2 * k - 1) << SH) + v) << 2); store<i32>(t, load<i32>(t) - 2) } }
export function start(i: i32): i32 { return load<i32>(S + (<usize>i << 2)) }
export function cellruns(a: i32): i32 { return load<i32>(SI + (<usize>a << 2)) }
