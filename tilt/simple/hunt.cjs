// node hunt.cjs w : worker w of 2. Rounds with growing reach; every k drops out once its thirteenth is found. Results: hunt-w.log, "k pile a b reach runs top"
const fs=require("fs"),{play}=require("./one.cjs"),w=+process.argv[2],f=i=>__dirname+`/hunt-${i}.log`;
const read=()=>{const m={};for(const i of[0,1])if(fs.existsSync(f(i)))for(const l of fs.readFileSync(f(i),"utf8").trim().split("\n")){const[k,z,,,u]=l.split(" ").map(Number);if(!k)continue;const o=m[k]||(m[k]={z:-1,u:0});if(z>=0)o.z=z;o.u=Math.max(o.u,u)}return m};
const LIST=new Set([9,12,18,19,22,25,26,28,31,32,50,81,109]); // Flammenkamp's: he finds none, so they go last
const jobs=[];const all=(A,a,b,ok=()=>true)=>{for(let k=a;k<=b;k++)if(ok(k))jobs.push([A,k])};
all(1000,7,85);all(3200,7,120);all(5000,7,120,k=>!LIST.has(k));all(8260,7,120,k=>!LIST.has(k));all(8260,7,120);all(3200,121,267);
for(const[A,k]of jobs){const c=__dirname+`/claims/${A}-${k}`;const m=read()[k];if(m&&(m.z>=0||m.u>=A))continue;
 try{fs.mkdirSync(__dirname+"/claims",{recursive:true});fs.writeFileSync(c,"",{flag:"wx"})}catch{continue}
 const r=play(k,A),a=r.z<0?0:Math.ceil(r.z/k);fs.appendFileSync(f(w),[k,r.z,a,r.z<0?0:a*k-r.z,r.upto,r.runs,r.top].join(" ")+"\n")}
fs.appendFileSync(f(w),"\n");
