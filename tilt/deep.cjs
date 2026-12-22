// The limiting game, fast. Every edge is a*k - b. Order: by a, then by falling b. True for every k > largest b seen (all b here are >= 0).
// node deep.cjs A [out.json]
// Counts are carried along the whole number line: cnt[v] = number of ordered block pairs whose sums (+k) cover the present place with value v.
const A=+process.argv[2]||360,out=process.argv[3],fs=require("fs");
const sb=[[0]],sv=[[0]];                 // starts by cell a: b (falling) and value of the block that starts there
const eb=[[],],ev=[[],];                 // ends by cell: b and value of the block that ends there (exclusive end)
let BM=64,VM=64,D=new Int32Array(BM*VM),cnt=new Int32Array(4096),cur=0,maxb=0,top=0,zeros=[],minb=0,first={},edges=1;const t0=Date.now();
const grow=(b,v)=>{while(BM<=b)BM*=2;while(VM<=v)VM*=2;D=new Int32Array(BM*VM);if(VM>cnt.length){const c=new Int32Array(VM);c.set(cnt);cnt=c}};
for(let a=1;a<A;a++){
  let need=0;                            // largest b any event of this cell can have
  for(let i=0;i<a;i++){const j=a-1-i;if(sb[i].length&&sb[j].length)need=Math.max(need,sb[i][0]+sb[j][0]);if(eb[i].length&&eb[j].length)need=Math.max(need,eb[i][0]+eb[j][0]+1)}
  let vt=1;while(vt<=top)vt*=2;if(need>=BM||vt>VM)grow(need,vt-1);maxb=Math.max(maxb,need);
  const add=(X,Y,sg,sh)=>{for(let i=0;2*i<=a-1;i++){const j=a-1-i,w=i===j?sg:2*sg,P=X[i],Q=X[j],pv=Y[i],qv=Y[j];
    for(let p=0;p<P.length;p++){const b=P[p]+sh,v=pv[p];for(let q=0;q<Q.length;q++)D[(b+Q[q])*VM+(v^qv[q])]+=w}}};
  add(sb,sv,1,0);add(eb,ev,-1,1);
  const nb=[],nv=[],fb=[],fv=[];
  for(let b=need;b>=0;b--){const o=b*VM;let ch=false;
    for(let v=0;v<VM;v++){const d=D[o+v];if(d){cnt[v]+=d;D[o+v]=0;ch=true;if(cnt[v]<0)throw"negative count"}}
    if(!ch)continue;let g=0;while(cnt[g]>0)g++;
    if(g!==cur){nb.push(b);nv.push(g);fb.push(b);fv.push(cur);if(g===0){zeros.push([a,b]);console.log(`ZERO ${zeros.length}: ${a}k-${b}, true for k > ${maxb}`)}if(first[g]===undefined){first[g]=[a,b];if((g&g-1)===0)console.log(`first ${g}: ${a}k-${b}`)}cur=g;edges++;if(g>top)top=g}}
  sb.push(Float64Array.from(nb));sv.push(Int32Array.from(nv));eb.push(Float64Array.from(fb));ev.push(Int32Array.from(fv));
  if(a%200===199||a===A-1){let lo=1e9;for(let c=a-199;c<=a;c++)if(c>0)for(const v of sv[c])lo=Math.min(lo,v);console.log(`below ${a+1}k: ${edges} blocks, top ${top}, largest b ${maxb}, smallest value in the last 200: ${lo}, zeros ${zeros.length}, ${((Date.now()-t0)/1000).toFixed(1)} s`)}
}
if(out){const L=[];sb.forEach((B,a)=>B.forEach((b,i)=>L.push([a,b,sv[a][i]])));fs.writeFileSync(out,JSON.stringify(L))}
