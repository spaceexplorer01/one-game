// How far below 4t is the beat of "take exactly t in a row, split if you like"? Least squares phase over windows, best mask near 1/(4t-1).
const par=x=>{x^=x>>16;x^=x>>8;x^=x>>4;return(0x6996>>(x&15))&1};
function game(t,N){const G=new Uint16Array(N+1),seen=new Int32Array(65536).fill(-1);for(let n=t;n<=N;n++){const r=n-t;for(let a=0;a<=r>>1;a++)seen[G[a]^G[r-a]]=n;let g=0;while(seen[g]===n)g++;G[n]=g}return G}
const pw=(s,a,b,w,t)=>{let x=0,y=0;const c=Math.cos(2*Math.PI*w),d=Math.sin(2*Math.PI*w);let u=Math.cos(2*Math.PI*w*(a+t)),v=Math.sin(2*Math.PI*w*(a+t));for(let i=a;i<b;i++){x+=s[i]*u;y+=s[i]*v;[u,v]=[u*c-v*d,u*d+v*c]}return[Math.hypot(x,y)/(b-a),(Math.atan2(y,x)/2/Math.PI+1)%1]};
const fit=(s,a,b,t,lo,hi)=>{const st=.3/(b-a);let B=[0],W=lo;for(let w=lo;w<hi;w+=st){const q=pw(s,a,b,w,t);if(q[0]>B[0]){B=q;W=w}}let h=st/2;for(let r=0;r<9;r++){for(const w of[W-h,W+h]){const q=pw(s,a,b,w,t);if(q[0]>B[0]){B=q;W=w}}h/=2}return[W,...B]};
module.exports={par,game,pw,fit};
if(require.main===module){console.log("t | period, 4t-period, strength, phase | first half, second half | mask | starts of runs of the 2s bit / t");
for(const t of process.argv.slice(2).map(Number)){const N=Math.min(40000,Math.max(9000,160*t)),G=game(t,N);let top=0;for(const g of G)top=Math.max(top,g);const M=1<<(32-Math.clz32(top)),c=1/(4*t-1);let best=[0];
 const s=new Float64Array(N+1),A=N>>3;const S=m=>{let a=0;for(let i=0;i<=N;i++)a+=s[i]=par(G[i]&m)?-1:1;a/=N+1;for(let i=0;i<=N;i++)s[i]-=a};
 for(let m=1;m<M;m++){S(m);const e=Math.min(N,A+40*t+2000);const q=fit(s,A,e,t,c*.93,c*1.07);if(q[1]>(best[1]||0))best=[m,q[1]]}
 S(best[0]);const f=fit(s,A,N,t,c*.97,c*1.03),h=(A+N)>>1,f1=fit(s,A,h,t,c*.97,c*1.03),f2=fit(s,h,N,t,c*.97,c*1.03);
 const runs=[];let p=0;for(let i=1;i<22*t&&runs.length<9;i++){const q=par(G[i]&best[0]);if(q!==p){runs.push((i/t).toFixed(2));p=q}}
 console.log(t,"|",(1/f[0]).toFixed(3),(4*t-1/f[0]).toFixed(3),f[1].toFixed(2),f[2].toFixed(3),"|",(1/f1[0]).toFixed(3),(1/f2[0]).toFixed(3),"|",best[0],"of",M,"|",runs.join(" "))}}
