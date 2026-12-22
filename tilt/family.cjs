// Is there a losing heap between 69k and 398k for k = 18..150? Bare rule.
for(let k=18;k<=150;k++){const N=398*k,G=new Uint16Array(N),seen=new Int32Array(65536),z=[];
for(let n=k;n<N;n++){const m=n-k,h=m>>1;for(let x=0;x<=h;x++)seen[G[x]^G[m-x]]=n;let g=0;while(seen[g]===n)g++;G[n]=g;if(!g)z.push(n)}
if(z.length!==12)console.log(k,z.slice(12).join(" "))}
console.log("done 18..150 below 398k");
