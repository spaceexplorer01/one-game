// Where is value 256 first, by the bare rule, for k = 243 down to 4? The row says 693k-200 (proved for k >= 244).
const fit=[];for(let k=243;k>=4;k--){const N=694*k,G=new Uint16Array(N),seen=new Int32Array(65536);let at=0;
for(let n=k;n<N;n++){const m=n-k,h=m>>1;for(let x=0;x<=h;x++)seen[G[x]^G[m-x]]=n;let g=0;while(seen[g]===n)g++;G[n]=g;if(g===256){at=n;break}}
console.log(k,at||"none below 694k",at===693*k-200?"fits":"DOESN'T FIT")}
console.log("done");
