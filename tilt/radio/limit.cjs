// The one game itself: t = 2^40 (exact in doubles), values kept as intervals. node limit.cjs A  -> all edges up to A*t
const t=2**30,A=+process.argv[2]||40;let S=[0],E=[t],V=[0]; // [S,E) has value V
const t0=Date.now();
for(let k=1;k<A;k++){const lo=k*t,hi=lo+t,ev=[];let base=new Int32Array(4096);
 // I+J+t, I<=J, overlapping [lo,hi)
 const K=S.length;let j0=K-1;for(let i=0;i<K;i++){const v=V[i];
  // smallest j with E[i]+E[j]-1+t > lo
  let l=i,h=K;while(l<h){const m=(l+h)>>1;if(E[i]+E[m]-1+t>lo)h=m;else l=m+1}
  for(let j=l;j<K;j++){const a=S[i]+S[j]+t;if(a>=hi)break;const b=E[i]+E[j]-1+t,x=v^V[j];if(a<=lo)base[x]++;else ev.push(a*1,x+1);if(b<hi)ev.push(b,-x-1)}}
 const n=ev.length/2,id=new Uint32Array(n).map((_,i)=>i).sort((p,q)=>ev[2*p]-ev[2*q]);
 const mex=()=>{let g=0;while(base[g]>0)g++;return g};
 let cur=mex(),st=lo,p=0;const push=(s,e,v)=>{const q=V.length-1;if(V[q]===v&&E[q]===s)E[q]=e;else{S.push(s);E.push(e);V.push(v)}};
 while(p<n){const x=ev[2*id[p]];while(p<n&&ev[2*id[p]]===x){const c=ev[2*id[p]+1];if(c>0)base[c-1]++;else base[-c-1]--;p++}const g=mex();if(g!==cur){if(x>st)push(st,x,cur);st=x;cur=g}}
 push(st,hi,cur);
 if(k%20===19||k===A-1)console.error(`up to ${k+1}t: ${S.length} intervals, top value ${V.reduce((a,b)=>Math.max(a,b),0)}, ${((Date.now()-t0)/1000).toFixed(1)} s`)}
const list=S.map((s,i)=>{const a=Math.round(s/t);return[a,a*t-s,V[i]]});require("fs").writeFileSync("limit.json",JSON.stringify(list));
console.log(list.slice(0,40).map(([a,b,v])=>`${a}t${b?"-"+b:""}:${v}`).join("  "));console.log("largest b",list.reduce((m,x)=>Math.max(m,Math.abs(x[1])),0),"last",list[list.length-1].join(" "));
