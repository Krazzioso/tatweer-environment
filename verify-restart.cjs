'use strict';
const fs = require('node:fs');
const html = fs.readFileSync(require('node:path').join(__dirname, 'Restart.html'), 'utf8');
const buttons = {};
for (const [,id] of html.matchAll(/\sid="([^"]+)"/g)) {
 if(buttons[id])throw Error('Repeated control '+id);
 buttons[id] = {value:'100',setAttribute(k,v){this[k]=v}};
}
const {evaluate} = Function('document', [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n')+'\nreturn {evaluate}')({getElementById(id){if(!buttons[id])throw Error(id);return buttons[id]}});
for (let p=40; p<=100; p++) {
 let floor=Infinity, ceiling=-Infinity;
 for(const a of [.97,1.03]) for(const b of [.97,1.03]){
  floor=Math.min(floor,(16*a+13*b)*p/100);
  ceiling=Math.max(ceiling,(7*a+5.3*b)*p/100);
 }
 const {night,back,clear} = evaluate(p);
 if(Math.abs(floor-back.path)>1e-10 || Math.abs(ceiling-back.edge)>1e-10 || clear!==(p>=50&&p<=98)||Math.abs(night.path-15.4715)>1e-10||Math.abs(night.edge-6.96795)>1e-10)throw Error('Calculation '+p);
 buttons.power.value=p; buttons.power.oninput();
 if(!buttons.result.textContent.includes(clear?'Both states':p<50?'path':'edge'))throw Error('Headline '+p);
 if(buttons.back.textContent!=='Restart · '+p+'%' ||buttons.nightPath.textContent!=='15.4715 lx')throw Error('State '+p);
}
for(const [id,p] of [['low',45],['same',55],['near',98],['over',99],['full',100]]) {
 buttons[id].onclick();
 if(Number(buttons.power.value)!==p||buttons[id]['aria-pressed']!=='true')throw Error('Preset '+id);
}
for(const p of [39,101,NaN,50.4]){
 let threw=false;try{evaluate(p)}catch(err){threw=true}
 if(!threw)throw Error('Range '+p);
}
console.log('61 commands verified against all four relative-error corners, five presets, four rejected inputs.');
