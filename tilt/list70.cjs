const L=JSON.parse(require("fs").readFileSync("far/deep.json"));const M=L.filter(x=>x[0]<70||(x[0]===70&&x[1]>0));
const lines=M.map(([a,b,v])=>`${a},${b},${v}`);
const g={};M.forEach(([a,b,v])=>(g[a]??=[]).push(b+":"+v));
const txt=Object.entries(g).map(([a,q])=>a+" "+q.join(" ")).join(" / ");
const h=require("crypto").createHash("sha256").update(lines.join("\n")+"\n").digest("hex");
// check: rebuild from printed text, and compare with a bare game at k=97 and k=7
const back=txt.split(" / ").flatMap(p=>{const[a,...q]=p.split(" ");return q.map(s=>[+a,...s.split(":").map(Number)])});
function game(k){const N=70*k,G=new Uint16Array(N);for(let n=k;n<N;n++){const m=n-k,s=new Uint8Array(4096);for(let i=0;2*i<=m;i++)s[G[i]^G[m-i]]=1;let v=0;while(s[v])v++;G[n]=v}return G}
for(const k of[7,8,31,97]){const G=game(k);let bad=0,runs=1;for(let n=1;n<G.length;n++)if(G[n]!==G[n-1])runs++;
 back.forEach(([a,b,v],i)=>{const s=i?a*k-b:0,e=i+1<back.length?back[i+1][0]*k-back[i+1][1]:G.length;for(let n=s;n<e&&n<G.length;n++)if(G[n]!==v)bad++});console.log("k",k,"wrong heaps",bad,"runs",runs,"of heaps",G.length)}
console.log(M.length,JSON.stringify(M.slice(0,4)),JSON.stringify(M.slice(-6)),"next",JSON.stringify(L[M.length]),"\nsha256",h,"\nlen",txt.length,"\n"+txt);
