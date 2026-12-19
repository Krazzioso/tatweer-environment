'use strict';
// Independent enumeration of the fictional two-lamp sheet, fixed 3% relative error.
const grid=[];
for(let a=0;a<=100;a++) for(let b=0;b<=100;b++){
 const path=(a*28+b*4)*97, reversed=(a*4+b*28)*97;
 const edge=(a*11+b*18)*103,other=(a*18+b*11)*103;
 grid.push({a,b,path,reversed,edge,other,peak:Math.max(edge,other),gap:Math.min(path-140000,125000-Math.max(edge,other))});
}
const good=grid.filter(s=>s.gap>=0);
const best=good.reduce((x,y)=>y.gap>x.gap?y:x);
const matches=good.filter(x=>good.some(y=>x.path===y.path&&x.peak>y.peak));
const pathReversed=grid.filter(s=>s.reversed>=140000&&s.peak<=125000);
if(good.length!==278||pathReversed.length!==278||best.a!==58||best.b!==0||matches.length!==177)throw Error('No match for guide settings');
for(const edge of ['edge','other','peak'])if(grid.some(s=>Math.min(s.path,s.reversed)>=140000&&s[edge]<=125000))throw Error('Edge alone should not suffice');
const start=good.find(x=>x.a===56&&x.b===14);
if(!start||start.path!==best.path||best.path!==157528||start.peak!==119686||best.peak!==107532)throw Error('Matched example');
const atFilmMinimum=good.filter(s=>s.path===start.path);
if(atFilmMinimum.length!==3||atFilmMinimum.map(s=>s.a+'/'+s.b).join(',')!=='56/14,57/7,58/0')throw Error('Film alternatives');
console.log(grid.length+' pairs, '+good.length+' pass. Of those, '+matches.length+' have a lower-spill alternative at their own path minimum. Three pairs match the film minimum. In the film comparison, the upper bound at the edge falls by '+(100*(start.peak-best.peak)/start.peak).toFixed(1)+'%.');
