// The game by its bare rule, nothing clever: G(n) = mex of G(x) xor G(n-k-x). Shares no code with the other programs here.
// For k = lo..hi below 360k: every losing heap from k on, and the first heap with value 8, 16, 32, 64, 128.
const lo=+process.argv[2],hi=+process.argv[3];
function play(k,N){
  const G=new Uint16Array(N),seen=new Int32Array(65536);
  for(let n=k;n<N;n++){
    const m=n-k,h=m>>1;
    for(let x=0;x<=h;x++)seen[G[x]^G[m-x]]=n;
    let g=0;while(seen[g]===n)g++;
    G[n]=g;
  }
  return G;
}
for(let k=lo;k<=hi;k++){
  const N=360*k,G=play(k,N),z=[],first={8:-1,16:-1,32:-1,64:-1,128:-1};
  for(let n=k;n<N;n++){if(!G[n])z.push(n);if(first[G[n]]===-1)first[G[n]]=n}
  console.log(k,z.length,"zeros",z.join(" "),"| first",Object.values(first).join(" "));
}
