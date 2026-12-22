// k = 4..239 by the plain rule, below 360k: for which k does each row of first positions hold, and are there more than twelve zeros?
const {game}=require("../radio/period.cjs");const F={8:[20,5],16:[40,10],32:[87,23],64:[178,57],128:[358,109]},bad={8:[],16:[],32:[],64:[],128:[],zeros:[]};
for(let k=4;k<240;k++){const G=game(k,360*k-1);for(const v in F)if(G.indexOf(+v)!==F[v][0]*k-F[v][1])bad[v].push(k);let z=0;for(let n=k;n<360*k;n++)z+=!G[n];if(z!==12)bad.zeros.push(k+":"+z)}
for(const v in bad)console.log(v,"doesn't fit for k =",bad[v].join(" ")||"none");
