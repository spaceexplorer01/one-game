// Where is value 512 first, by the bare rule, for k = 74 down to 4? (range.cjs settles k >= 75.)
const fs=require("fs"),M=new WebAssembly.Module(fs.readFileSync(__dirname+"/bare.wasm"));
for(let k=+process.argv[2]||74;k>=4;k--){const N=1347*k,W=new WebAssembly.Instance(M,{}).exports;W.setup(N);W.run(k,0,N);let n=0,z=0;for(let i=k;i<N;i++)if(!W.get(i))z++;while(n<N&&W.get(n)!==512)n++;console.log(k,n<N?n:"none below 1347k",n===1346*k-415?"fits":"no","| losing piles beyond the first k, below 1347k:",z)}
