// How far must a list go so that it really covers every heap below T*k at k = k1? Then run range.cjs that far.
const fs=require("fs"),{execFileSync}=require("child_process");const L=JSON.parse(fs.readFileSync("far/deep.json"));
const run=(k,u)=>{let o;try{o=execFileSync("node",["thirteen/range.cjs","far/deep.json",k,20000,u]).toString()}catch(e){o=e.stdout.toString()}const q=/DONE/.test(o)&&/ 0 wrong/.test(o);return[q,o.split("\n").filter(x=>/WRONG|ORDER|DONE/.test(x)).join(" | ")]};
for(const[T,k0]of[[70,7],[178,18],[360,26],[694,51],[1347,75],[1799,86]]){
 let k=k0;for(;;k++){
  let u=T;for(;;u++){const nx=L.find(b=>b[0]>u);if(nx[0]*k-nx[1]>=T*k)break}   // starts rise with the list, so this is where the checked part ends
  const[ok,msg]=run(k,u);console.log(`T ${T} k ${k}: list to a = ${u} `+(ok?"PASSES ":"fails ")+msg);if(ok)break}
}
