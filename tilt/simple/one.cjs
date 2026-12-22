// node one.cjs k A -> first losing pile after 69k-19 (below A*k), played exactly. test: compare every pile with the bare rule
const fs=require("fs");const M=new WebAssembly.Module(fs.readFileSync(__dirname+"/cells.wasm"));
exports.play=(k,A,all)=>{const x=new WebAssembly.Instance(M,{env:{abort(){throw"abort"}}}).exports;x.setup(k,A,Math.min(k*A+10,1500000));let z=-1,a;const lo=k<7?70*k:69*k-18;
 for(a=1;a<A&&(z<0||all);a++){const h=x.cell(a,lo);if(z<0)z=h;if(x.bad.value)throw"bad "+k+" cell "+a}
 return{z,runs:x.runs.value,top:x.top.value,upto:a,x}};
if(require.main===module){const[k,A]=process.argv.slice(2).map(Number);const t=Date.now(),r=exports.play(k,A);console.log(k,r.z,r.z<0?"":Math.ceil(r.z/k)+"k-"+(Math.ceil(r.z/k)*k-r.z),r.runs,r.top,r.upto,(Date.now()-t)/1e3+" s")}
