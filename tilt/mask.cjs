// node mask.cjs [list.json]: is there a set of bits whose parity splits the values of the limiting game into common and rare? Walsh-Hadamard transform of the counts.
const L=JSON.parse(require("fs").readFileSync(process.argv[2]||"far/limit.json")),N=4096,A=L.at(-1)[0];
const rest=new Float64Array(N),blocks=new Float64Array(N);let long=0;
const par=x=>{let p=0;while(x){p^=1;x&=x-1}return p};
L.forEach(([a,b,v],i)=>{blocks[v]++;const nx=L[i+1];if(nx&&nx[0]>a){rest[v]++;long++}});
const wht=h=>{const f=Float64Array.from(h);for(let s=1;s<N;s*=2)for(let i=0;i<N;i+=2*s)for(let j=i;j<i+s;j++){const x=f[j],y=f[j+s];f[j]=x+y;f[j+s]=x-y}return f};
for(const [n,h,t] of [["values that last a whole cell",rest,long],["all blocks",blocks,L.length]]){const f=wht(h),o=[...f].map((x,i)=>[x/t,i]).filter(x=>x[1]).sort((p,q)=>p[0]-q[0]).slice(0,4);console.log(n,t,"| best masks (share with odd parity):",o.map(([x,i])=>i.toString(2)+" "+((1-x)/2*100).toFixed(1)+"%").join(", "));
 if(n==="all blocks"){const m=o[0][1],rare=L.filter(x=>!par(x[2]&m));console.log("mask",m.toString(2),"rare blocks",rare.length,"rare by cell/100k:",Array.from({length:Math.ceil(A/100)},(_,i)=>rare.filter(x=>x[0]>=i*100&&x[0]<i*100+100).length).join(" "));
  const lr=L.filter((x,i)=>L[i+1]&&L[i+1][0]>x[0]&&!par(x[2]&m));console.log("rare values that last a whole cell",lr.length,"last ones",lr.slice(-5).map(x=>x[0]+"k:"+x[2]).join(" "));
  const mins={};for(const [a,b,v] of L)mins[a]=Math.min(mins[a]??1e9,v);const low=Object.entries(mins).filter(([a,v])=>a>100&&v<16);console.log("cells above 100 with a value under 16:",low.length,"of which rare:",low.filter(([a,v])=>!par(v&m)).length,"| which values:",JSON.stringify(low.reduce((c,[,v])=>(c[v]=(c[v]||0)+1,c),{})))}}
