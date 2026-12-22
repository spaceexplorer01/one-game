// Flammenkamp's conjecture for "take exactly k, leave 0, 1 or 2 heaps" (0.0^(k-1)7), for all k > 3:
// the k+1-th to k+12-th losing heaps are alpha*k - beta with the lists below.
// Part A, all k >= K0 at once: ends of intervals are pairs (a,b) meaning a*k-b, compared first by a, then by b. That order is the true one
// whenever k is larger than every difference that comes up; the program collects the largest k it needs (need).
// Part B, k = 4 .. K0-1: play the game out by the plain rules.
const alpha=[3,5,9,13,17,21,29,33,41,49,65,69],beta=[1,1,3,5,5,7,9,11,11,13,19,19];
const TOP=+process.env.TOP||70; // work with heaps n < 70k (TOP=360 or 694 for the later rows, then only part A runs)
const cmp=(p,q)=>p[0]-q[0]||q[1]-p[1];
let need=1;const seenB=new Map(); // a -> [min b, max b] of every end that ever occurs
const note=p=>{const r=seenB.get(p[0]);if(!r)seenB.set(p[0],[p[1],p[1]]);else{if(p[1]<r[0])r[0]=p[1];if(p[1]>r[1])r[1]=p[1]}};
// intervals [s,e) with a value; heaps 0..k-1 have value 0
const I=[{s:[0,0],e:[1,0],v:0}];note([0,0]);note([1,0]);
for(let c=1;c<TOP;c++){const lo=[c,0],hi=[c+1,0],ev=[];note(hi);
 // heaps x in I, y in J leave from x+y+k: x+y+k runs over [s+s'+k, e+e'-1+k)
 for(let i=0;i<I.length;i++)for(let j=i;j<I.length;j++){const s=[I[i].s[0]+I[j].s[0]+1,I[i].s[1]+I[j].s[1]],e=[I[i].e[0]+I[j].e[0]+1,I[i].e[1]+I[j].e[1]+1];
  note(s);note(e);if(cmp(e,lo)<=0||cmp(s,hi)>=0)continue;ev.push([cmp(s,lo)<0?lo:s,1,I[i].v^I[j].v]);if(cmp(e,hi)<0)ev.push([e,-1,I[i].v^I[j].v])}
 ev.sort((p,q)=>cmp(p[0],q[0]));const n=new Map();let at=lo,p=0;
 const mex=()=>{let g=0;while(n.get(g)>0)g++;return g};const add=(s,e,v)=>{const q=I[I.length-1];if(q.v===v&&cmp(q.e,s)===0)q.e=e;else I.push({s,e,v})};
 while(p<ev.length&&cmp(ev[p][0],lo)===0){n.set(ev[p][2],(n.get(ev[p][2])||0)+ev[p][1]);p++}
 let cur=mex();while(p<ev.length){const x=ev[p][0];while(p<ev.length&&cmp(ev[p][0],x)===0){n.set(ev[p][2],(n.get(ev[p][2])||0)+ev[p][1]);p++}const g=mex();if(g!==cur){add(at,x,cur);at=x;cur=g}}
 add(at,hi,cur)}
// smallest k for which (a,b) < (a',b') in the program's order is true in numbers, for all pairs of ends that occurred
const A=[...seenB].sort((p,q)=>p[0]-q[0]);for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const d=A[j][1][1]-A[i][1][0];need=Math.max(need,Math.floor(d/(A[j][0]-A[i][0]))+1)}
const zeros=I.filter(x=>x.v===0),K0=need;
console.log(`intervals below ${TOP}k:`,I.length,"| order is right for all k >=",K0);
const name=p=>p[0]+"k"+(p[1]?"-"+p[1]:"");console.log("zeros:",zeros.map(z=>`[${name(z.s)}, ${name(z.e)})`).join(" "));
const one=zeros.slice(1).every(z=>z.s[0]===z.e[0]&&z.s[1]-z.e[1]===1||z.s[1]===1&&z.e[1]===0&&z.s[0]===z.e[0]);
const same=zeros.slice(1).length>=12&&alpha.every((a,i)=>zeros[i+1].s[0]===a&&zeros[i+1].s[1]===beta[i]);
console.log("Part A: each later zero is a single heap:",one,"| the twelve are Flammenkamp's:",same);
if(TOP!==70){const f=new Map();for(const x of I)if(!f.has(x.v))f.set(x.v,name(x.s));console.log("first places:",[1,2,4,8,16,32,64,128,256].map(v=>v+" at "+f.get(v)).join(", "),"| zeros after the first block:",zeros.length-1);process.exit()}
// Part B, and further as a cross-check of part A
const zerosOf=(k,N)=>{const G=new Int32Array(N+1),z=[];for(let n=0;n<=N;n++){if(n>=k){const S=new Set();for(let x=0;x<=n-k;x++)S.add(G[x]^G[n-k-x]);let g=0;while(S.has(g))g++;G[n]=g}if(G[n]===0)z.push(n)}return[z,G]};
let ok=[],bad=[];const LIM=Math.max(K0+12,+process.argv[2]||0);for(let k=4;k<LIM;k++){const [z,G]=zerosOf(k,70*k-1);const z0=z.slice(0,k).every((x,i)=>x===i),t=z.slice(k,k+12);(z0&&t.length===12&&t.every((x,i)=>x===alpha[i]*k-beta[i])?ok:bad).push(k);
 if(k>=K0){for(const r of I){const s=r.s[0]*k-r.s[1],e=r.e[0]*k-r.e[1];for(let n=s;n<e;n++)if(G[n]!==r.v)throw Error("part A disagrees with the plain game at k="+k+" n="+n)}}}
console.log(`Part B: played out k = 4 to ${LIM-1}: right for ${ok.length}, wrong for [${bad}]. For k >= ${K0} every value below 70k also matches part A.`);
