const{play}=require("./one.cjs");
for(const[k,A]of[[4,300],[5,300],[7,400],[9,400],[13,300],[14,420],[18,300],[37,200],[64,150],[111,90],[24,1300]]){
 const N=k*A,G=new Uint16Array(N),seen=new Int32Array(8192).fill(-1);for(let n=k;n<N;n++){const m=n-k;for(let x=0;2*x<=m;x++)seen[G[x]^G[m-x]]=n;let g=0;while(seen[g]===n)g++;G[n]=g}
 const{x,z}=play(k,A,true);const sh=x.shift(),mk=(1<<sh)-1;let i=0,diff=0,g=0;for(let a=0;a<A;a++)for(let o=0,e=x.cellruns(a+1);o<k;o++){if(i<e&&(x.start(i)>>sh)===o)g=x.start(i++)&mk;if(g!==G[a*k+o])diff++}
 console.log(k,N,"piles, different:",diff,"thirteenth",z)}
