// node nopair.cjs [k ...]: takes the list of blocks from far/deep.json as given and asks only this:
// is there a split of n = a*k - b (after taking k) into two piles of equal value? None means n is losing.
// Done with plain numbers for each k, block against block. First run on the twelve known losing piles and on their neighbours.
const L=JSON.parse(require("fs").readFileSync(__dirname+"/../far/deep.json")),ks=process.argv.slice(2).map(Number);if(!ks.length)ks.push(2800,5000,1000003);
for(const k of ks){const S=L.map(([a,b])=>a*k-b),V=L.map(x=>x[2]);S[0]=0;for(let i=1;i<S.length;i++)if(S[i]<=S[i-1])throw Error("blocks out of order at k="+k);
 const equal=n=>{const m=n-k;let i=0,j=S.length-1,c=0;while(S[j]>m)j--;while(true){if(V[i]===V[j])c++;const nx=i+1<S.length?S[i+1]:Infinity,ny=m-S[j]+1;const x=Math.min(nx,ny);if(x>m-x&&x>m/2+1)break;if(nx===x)i++;if(ny===x)j--;if(j<0)break}return c};
 const at=[[3,1],[5,1],[9,3],[13,5],[17,5],[21,7],[29,9],[33,11],[41,11],[49,13],[65,19],[69,19],[8255,2441]];
 console.log("k",k,"stretches with an equal pair at the thirteen:",at.map(([a,b])=>equal(a*k-b)).join(" "),"| one pile earlier:",at.map(([a,b])=>equal(a*k-b-1)).join(" "),"| one later:",at.map(([a,b])=>equal(a*k-b+1)).join(" "));
 const z=[];for(let i=1;i<L.length;i++)if(V[i]===0)z.push(L[i][0]+"k-"+L[i][1]+" length "+((S[i+1]??NaN)-S[i]));console.log("losing blocks:",z.join(", "))}
