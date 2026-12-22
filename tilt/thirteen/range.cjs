// node range.cjs list.json k1 k2 upto [part parts] [maxbad]: checks every block that starts below upto*k, for all k from k1 to k2 at once (see range.ts)
const fs=require("fs"),[,,file,k1s,k2s,ups,p="0",ps="1",mb="1"]=process.argv,k1=+k1s,k2=+k2s,upto=+ups,part=+p,parts=+ps;
const L=JSON.parse(fs.readFileSync(file)).filter(b=>b[0]<=upto+1),n=L.length-1;   // the last block of the list has no end, so it is never used or checked
const W=new WebAssembly.Instance(new WebAssembly.Module(fs.readFileSync(__dirname+"/range.wasm")),{env:{abort(){throw Error("abort")}}}).exports;W.setup(n);
let l1=-1,l2=-1,maxb=0;L.forEach(([a,b,v],i)=>{const x=i?a*k1-b:0,y=i?a*k2-b:0;if(x<=l1||y<=l2){console.log(`ORDER fails at block ${i} ${JSON.stringify(L[i-1])} ${JSON.stringify(L[i])}`);process.exit(1)}if(y>2147483647)throw Error("too big");l1=x;l2=y;maxb=Math.max(maxb,b);W.put(i,x,y,v)});
const t0=Date.now();let said=t0,done=0,bad=0,z=[];console.log(`k ${k1} to ${k2}${k2>4*maxb+4?" (larger than 4 times every b, so: all k from "+k1+")":""}, ${n} blocks, part ${part} of ${parts}`);
for(let t=part;t<n&&L[t][0]<=upto;t+=parts){const r=W.check(k1,k2,t);done++;if(!r&&L[t][2]===0&&t)z.push(L[t][0]+"k-"+L[t][1]);
 if(r){bad++;console.log(`WRONG code ${r} at block ${t} ${JSON.stringify(L[t])}, value ${W.badU.value}`+(r===1?`, pair ${JSON.stringify(L[W.badI.value])} ${JSON.stringify(L[W.badJ.value])}`:""));if(bad>=+mb)break}
 if(Date.now()-said>60000){said=Date.now();console.log(`at block ${t} (${L[t][0]}k), ${((said-t0)/1e3).toFixed(0)} s`)}}
console.log(`DONE k ${k1} to ${k2}: ${done} blocks, ${bad} wrong, ${W.pairs.value} pairs, ${((Date.now()-t0)/1e3).toFixed(1)} s, losing blocks: ${z.join(" ")}`);
