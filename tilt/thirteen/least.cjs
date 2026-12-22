// node least.cjs list.json upto lo hi: smallest k1 with "the list is right up to upto*k for all k >= k1", by halving. hi must pass.
const {execFileSync}=require("child_process"),[,,f,u,l,h]=process.argv;let lo=+l,hi=+h;
const pass=k=>{let o;try{o=execFileSync("node",[__dirname+"/range.cjs",f,k,20000,u]).toString()}catch(e){o=e.stdout.toString()}const ok=/ 0 wrong/.test(o);if(!ok)last=k+": "+o.split("\n").find(x=>/WRONG|ORDER/.test(x));return ok};let last="";
if(!pass(hi))throw Error("hi fails: "+last);while(hi-lo>1){const m=(lo+hi)>>1;pass(m)?hi=m:lo=m}
console.log(`up to ${u}k: right for all k >= ${hi}. Last failure at k = ${last}`);
