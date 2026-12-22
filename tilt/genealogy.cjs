// Each edge (a,b) is made by a sum of two older edges: left+left gives b1+b2, right+right gives b1+b2+1. Which kind makes the big edges?
const L=JSON.parse(require("fs").readFileSync("../radio/limit.json")).filter(x=>x[0]<=400),A=400;
const I=L.map((x,i)=>({s:[x[0],x[1]],e:L[i+1]?[L[i+1][0],L[i+1][1]]:null,v:x[2]})).filter(x=>x.e);
const key=p=>p[0]+","+p[1],lt=(p,q)=>p[0]<q[0]||p[0]===q[0]&&p[1]>q[1];
const L0=new Map(),R0=new Map();for(let i=0;i<I.length;i++)for(let j=i;j<I.length;j++){const v=I[i].v^I[j].v,s=key([I[i].s[0]+I[j].s[0]+1,I[i].s[1]+I[j].s[1]]),e=key([I[i].e[0]+I[j].e[0]+1,I[i].e[1]+I[j].e[1]+1]);(L0.get(s)??L0.set(s,[]).get(s)).push(v);(R0.get(e)??R0.set(e,[]).get(e)).push(v)}
// at an edge from value p to value q: q<p means q stopped being an option (a right end of q), q>p means p became an option (a left end of p)
let down=0,up=0,badD=0,badU=0;const c={down:[],up:[]};for(let i=1;i<I.length;i++){const p=I[i-1].v,q=I[i].v,k=key(I[i].s);if(q<p){down++;if(!(R0.get(k)||[]).includes(q))badD++;c.down.push(I[i].s)}else{up++;if(!(L0.get(k)||[]).includes(p))badU++;c.up.push(I[i].s)}}
console.log({down,up,badD,badU});
for(const n of["down","up"]){for(const[f,g]of[[50,150],[150,250],[250,399]]){const p=c[n].filter(x=>x[0]>=f&&x[0]<g);const rho=.3065;console.log(n,f,g,"edges",p.length,"mean of b-0.3065a:",(p.reduce((s,x)=>s+x[1]-rho*x[0],0)/p.length).toFixed(2),"spread",Math.min(...p.map(x=>x[1]-rho*x[0])).toFixed(1),Math.max(...p.map(x=>x[1]-rho*x[0])).toFixed(1))}}
// envelope: smallest and largest b per a
const lo=[],hi=[];for(const[a,b]of L){lo[a]=Math.min(lo[a]??1e9,b);hi[a]=Math.max(hi[a]??-1,b)}for(const a of[20,50,100,150,200,250,300,350,400])console.log(a,"b from",lo[a],"to",hi[a],"ratios",(lo[a]/a).toFixed(3),(hi[a]/a).toFixed(3));
