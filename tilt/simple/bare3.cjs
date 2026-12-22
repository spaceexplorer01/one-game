for(const k of[4,5,6,7,10,11,14]){const N=k*600,G=new Int32Array(N),z=[];for(let n=0;n<N;n++){const s=new Set();for(let x=0;2*x<=n-k;x++)s.add(G[x]^G[n-k-x]);let g=0;while(s.has(g))g++;G[n]=g;if(!g&&n>=k)z.push(n)}
const t=z[12];console.log(k,"12th",z[11],69*k-19,"13th",t);if(k<7)require("fs").appendFileSync("small3.txt",`${k} ${t} 0 0 ${Math.ceil(t/k)}\n`)}
