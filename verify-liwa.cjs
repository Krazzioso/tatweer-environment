'use strict';
// Run only in a trusted checkout. No dependency for the core or baseline test.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const file=path.join(__dirname,'Liwa.html');
const src=fs.readFileSync(file,'utf8').replace(/\r\n/g,'\n');
const blob=s=>crypto.createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
console.log('Liwa.html Git blob (LF)',blob(src));
run(src,console.log);
if(process.argv.includes('--baseline')){
 const ref=fs.readFileSync(process.argv[process.argv.indexOf('--baseline')+1],'utf8').replace(/\r\n/g,'\n');
 // Exact LF Git blobs for the original exercise, the home-link revision
 // and the accessible versions before and after the preview label change.
 const allowed=[
  'c328c38d4add876d8362a79be8a14330ebfda37e',
  '2a43d3ded6b46776fc39fc11b2d8ecb2992f0c40',
  '7aa383bf8f8f12255a741d81d9ff1b1031b5dca4',
  '08430562c58bf8eb2dd0985074cc793e9d9c213f'
 ];
 if(!allowed.includes(blob(ref)))throw Error('Wrong Aiming.html');
 compareReference(ref,src,console.log);
}
if(process.argv.includes('--browser'))browser(file).catch(e=>{console.error(e);process.exitCode=1});


function run(src,log){
 function test(ok,s){if(!ok)throw Error(s)}
 function close(a,b,s){test(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<1e-8,s+' '+a+' vs '+b)}
 const code=src.match(/<script id="model">([\s\S]+?)<\/script>/)[1];
 const M=Function(code+';return {classifyWindow,input,cd,lux,ray,sites,ranges,judge,sample,peak,chord,edgeLimit}')();
 const {rows,gamma}=M.input.photometry,rad=Math.PI/180;
 test(rows.length===23&&gamma.join()==='42.5,45,47.5','data axes');
 test(!/\bsrc=|href=(?!"#tent"|"index\.html")|\bfetch\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon|innerHTML|navigator\.|@import/i.test(src),'unexpected external or storage API');
 for(const [c,...values] of rows)for(let i=0;i<3;i++)close(M.cd(c,gamma[i]),values[i],'knot');
 for(const [c,g] of [[124.999,45],[235.001,45],[140,42.499],[215,47.501],[NaN,45]])test(M.cd(c,g)===null,'outside data');
 // Independent four-corner interpolation, polar-to-Cartesian conversion,
 // normalized surface normal and world-to-lamp rotation. Snap only tiny
 // round-off on the known closed edges after the 3-D round trip.
 function vector(b,r,z,y,horizontal=false,flip=false){
  const x=r*Math.cos(rad*b),w=r*Math.sin(rad*b),dz=8-z,len=Math.hypot(x,w,dz);
  const A=y*rad,u=x*Math.cos(A)+w*Math.sin(A),v=w*Math.cos(A)-x*Math.sin(A);
  let c=(Math.atan2(v,u)/rad+360)%360,g=Math.acos(dz/len)/rad;
  if(c<125-1e-11||c>235+1e-11||g<42.5-1e-11||g>47.5+1e-11)return null;
  c=Math.min(235,Math.max(125,c));g=Math.min(47.5,Math.max(42.5,g));
  const i=Math.min(21,Math.floor((c-125)/5)),j=g<45?1:2;
  const s=(c-rows[i][0])/5,t=(g-gamma[j-1])/2.5;
  const I=(1-s)*(1-t)*rows[i][j]+s*(1-t)*rows[i+1][j]+(1-s)*t*rows[i][j+1]+s*t*rows[i+1][j+1];
  const normal=horizontal?[0,0,1]:[-x/r,-w/r,0];
  const cos=((-x*normal[0]-w*normal[1]+dz*normal[2])/len)*(flip?-1:1);
  return I*Math.max(0,cos)/(len*len);
 }
 const at=(c,g,z)=>vector(c,(8-z)*Math.tan(g*rad),z,0,!z);
 const points=[[205,45],[215,47.5],[200,45]];
 for(const [i,[b,g]] of points.entries()){
  const e=vector(b,7*Math.tan(g*rad),1,0);
  close(M.ray(M.sites[i],0),e,'installed zero');
  test(e.toFixed(2)===['11.37','5.07','14.27'][i],'regression');
 }
 close(M.chord,Math.hypot(7*(Math.cos(205*rad)-Math.cos(200*rad)),7*(Math.sin(205*rad)-Math.sin(200*rad))),'chord');
 test(vector(205,7,1,0,false,true)===0,'back-facing');
 test(Math.abs(vector(205,7,1,0)-vector(205,7,1,5))>1,'yaw sign test sensitive');
 test(M.sample(205,45,0,0).e===null&&M.sample(200,45,0,0).e===null,'height');
 test(M.ray(M.sites[1],-20.01)===null&&M.ray(M.sites[1],-20)>0,'yaw support');
 test(M.classifyWindow(false,15,10)==='unknown'&&M.classifyWindow(false,12,10)==='fail'&&M.classifyWindow(true,null,10)==='unknown'&&M.classifyWindow(true,14,12.5)==='pass','coverage precedence');
 let cells=0,missing=0;
 for(const y of [-20,-6.8,0,8.4,20])for(let b=200;b<=215;b++)for(let j=0;j<=5;j++)for(const z of [0,1]){
  const g=45+j/2,x=M.sample(b,g,y,z).e,v=vector(b,7*Math.tan(g*rad),z,y,!z);
  if(v===null){test(x===null,'unsupported');missing++}else close(x,v,'grid');cells++;
 }
 test(missing===240,'coverage count');log('Paired grid checks',cells,'unknown',missing);
 // Avoid the application root solver and the assumption that the first
 // bearing controls. Sweep every intersected 5-degree cell and numerically
 // maximize over gamma at every endpoint or knot by ternary search.
 const axis=(a,b)=>[a,b,...rows.map(r=>r[0]).filter(c=>c>a&&c<b)];
 const cache=new Map();
 function bandMax(c){
  if(cache.has(c))return cache.get(c);
  let l=45,h=47.5;
  for(let n=0;n<70;n++){
   const p=(2*l+h)/3,q=(l+2*h)/3;
   if(at(c,p,1)>at(c,q,1))h=q;else l=p;
  }
  const e=Math.max(at(c,45,1),at(c,47.5,1),at(c,(l+h)/2,1));
  cache.set(c,e);return e;
 }
 let trials=0,partial=0;
 const scenarios=[['two',205,25,65],['three',200,0,15],['band',205,25,65],['band',200,0,15]];
 for(const [m,b,k5,k3] of scenarios)for(const t of [5,3]){
  const valid=[];
  for(let i=-200;i<=200;i++){
   const a=i/10,lo=Math.max(-20,a-t),hi=Math.min(20,a+t),full=a-t>=-20&&a+t<=20;
   const T=Math.min(...axis(145-hi,155-lo).flatMap(c=>gamma.map(g=>at(c,g,0))));
   const S=m==='band'?Math.max(...axis(b-hi,215-lo).map(bandMax)):
    Math.max(...points.slice(0,m==='two'?2:3).flatMap(([beta,g])=>axis(beta-hi,beta-lo).map(c=>at(c,g,1))));
   const d=M.judge(m,b,a,t),pass=full&&T>=14&&S<=12.5;
   close(d.t.e,T,'task');close(d.s.e,S,'spill');
   test(d.covered===full&&d.state===(T<14||S>12.5?'fail':full?'pass':'unknown'),'classification');
   test(d.pass.includes(a)===pass,'discrete pass');if(pass)valid.push(a);
   if(!full)partial++;trials++;
  }
  test(valid.length===(t===5?k5:k3),'count');
  log(m,b,t,valid.length,valid[0],valid.at(-1));
 }
 log('Window checks',trials,'partially covered',partial);
 for(const c of [180,190.5,191,192.9,195,203.1,235])close(M.peak(c).e,bandMax(c),'band stationary');
 const interior=M.peak(191);
 test(interior.e>Math.max(at(191,45,1),at(191,47.5,1)),'grid misses interior peak');
 for(const b of [200,201,202.5,202.55,202.6,204.9,205]){
  const r=M.ranges('band',b,5);
  close(at(155-r.installed[0],47.5,0),14,'lower root');
  close(bandMax(b-r.installed[1]),12.5,'upper root');
 }
 let bandTrials=0;
 // Exercise all 101 available boundary positions on the actual aim grid.
 for(const tol of [5,3])for(let k=0;k<=100;k++){
  const b=200+k/20,range=M.ranges('band',b,tol);
  for(let i=-200;i<=200;i++){
   const lo=i/10-tol,hi=i/10+tol;
   const ok=lo>=-20&&hi<=20&&axis(145-hi,155-lo).every(c=>gamma.every(g=>at(c,g,0)>=14))&&axis(b-hi,215-lo).every(c=>bandMax(c)<=12.5);
   test(range.pass.includes(i/10)===ok,'boundary sweep '+[b,tol,i]);bandTrials++;
  }
 }
 log('Selectable boundary checks including endpoint bands',bandTrials);
 // Separate sensitivity check on the same 200°–215° band. Light is
 // linear in a common output multiplier. These factors are hypothetical.
 const fixed=M.ranges('band',200,3).pass;
 const robust=fixed.filter(a=>{
  const d=M.judge('band',200,a,3);
  return d.t.e*0.98>=14 && d.s.e*1.02<=12.5;
 });
 test(fixed.length===15 && robust.join(',')==='-6.7,-6.6,-6.5','output sensitivity');
 log('Fixed output:',fixed.length,'aims. Hypothetical ±2% output:',robust.join(', '));
 const limit=M.edgeLimit(5);
 for(const [key,level] of Object.entries(limit)){
  const ok=b=>{const d=M.ranges('band',b,5);return key==='continuous'?!!d.feasible:d.pass.length>0};
  test(ok(level+1e-7)&&!ok(level-1e-7),'boundary '+key);
 }
 const almost=M.ranges('band',202.55,5);
 test(almost.feasible&&almost.pass.length===0,'continuous-only case');
 test(bandMax(202.5+0.5)>12.5&&bandMax(202.6+0.5)<12.5,'last selectable');
 // Deliberately wrong: use the nominal angle alone for S3.
 const nominalOnly=M.judge('three',200,-5,0).state;
 test(nominalOnly==='pass'&&M.judge('three',200,-5,5).state==='fail'&&at(200,45,1)>12.5,'missed adverse installation');
 log('Negative controls rejected. Boundary',limit.continuous,limit.selectable);
 const ui=mount(src),go=k=>ui[k].onclick(),has=(k,s)=>test(ui[k].textContent.includes(s),k+' expected '+s);
 has('count','25 of 401');go('r0');has('reviewText','to dining');go('r2');has('reviewText','Dining to toilets');
 go('three');has('outcome','1.77');has('reviewText','S3');has('next','7.47°');has('next','10°');has('installed','7.47°');go('band');has('count','No selectable aim');has('coverage','S3 included');go('band');has('count','No selectable aim');
 go('narrow');has('count','25 of 401');has('coverage','S3 excluded');
 go('wide');has('count','No selectable aim');go('t3');has('count','15 of 401');has('outcome','fails');go('again');has('outcome','passes');
 has('outputVerdict','fails');has('outputVerdict','13.9778');has('outputAims','3 of 15');has('outputAims','-6.7°, -6.6°, -6.5°');
 has('reviewText','Separate ±2% output test');has('reviewText','13.9778');
 test(!ui.outputTrial.hidden,'offer a passing dial step');has('outputTrial','-6.7');
 go('outputTrial');has('aimVal','-6.7');has('outputVerdict','passes');has('outputTrial','Return');
 has('reviewText','14.0419');has('reviewText','12.3695');has('outputAims','3 of 15');
 go('outputTrial');has('aimVal','-6.8');has('outputVerdict','13.9778');
 go('forward');has('aimVal','-6.7');has('outputVerdict','passes');go('back');
 go('back');has('aimVal','-6.9');go('forward');has('aimVal','-6.8');
 go('openGrid');go('ground');has('gridMax','48 unknown');has('probeRead','Ground unknown');
 ui.grid.children.at(-1).onclick();has('probeRead','5.7561');go('adverse');has('yawVal','-3.8');go('vertical');has('gridMax','96 supported');
 // Regression: the peak at -3.9° is exactly the upper endpoint.
 go('back');has('aimVal','-6.9');has('yawVal','-3.9');has('snapshot','Inside');
 for(const [yaw,expected] of [[-10,'Outside'],[-9.9,'Inside'],[-3.9,'Inside'],[-3.8,'Outside']]){
  ui.yaw.value=yaw;ui.yaw.oninput();has('snapshot',expected);
 }
 go('forward');
 ui.yaw.value=9;ui.yaw.oninput();has('gridMax','17.2579');has('gridBound','17.2585');go('zero');has('probeRead','5.7561');
 go('leftLimit');has('count','No selectable aim');go('betweenLimit');has('next','dial skips');has('reviewText','202.55°');go('rightLimit');has('count','1 of 401');
 for(const key of ['missing','zero','fixed','other']){
  ui.objection.value=key;ui.objection.onchange();has('count','Hold');has('reviewText','HOLD');has('reviewText','Pause');
  test(ui.outputCheck.hidden&&!ui.outputAims.textContent&&ui.outputTrial.hidden&&!ui.outputTrial.onclick,'no output suggestion while held');
  test(ui.again.hidden&&ui.safe.hidden&&ui.choiceNote.hidden&&!ui.outcome.textContent.includes('passes'),'objection');
  go('r0');go('t3');has('count','Hold');has('reviewText','No site decision');
 }
 for(const key of ['missing','zero','fixed','other']){
  go('reset');ui.objection.value=key;ui.objection.onchange();has('count','Hold');has('reviewText','HOLD');
  test(!/passes|passing aims/i.test(ui.reviewText.textContent)&&ui.again.hidden&&!ui.again.onclick,'no recommendation');
 }
 for(const [original,changed] of [['"z":1','"z":100'],['"id":"S1"','"id":"S9"'],['"surface":"spill"','"surface":"ground"'],['"gamma":45','"gamma":null'],['3484.4','null']]){
  let stopped=false; try{Function(code.replace(original,changed))()}catch(e){stopped=/Unexpected fixture/.test(e.message)}
  test(stopped,'must stop for '+changed);
 }
 go('reset');has('count','25 of 401');has('reviewText','tents to toilets');has('yawVal','0°');
 test(ui.edgeBox.hidden&&ui.again.hidden&&!ui.scan.open&&ui.objection.value==='open'&&!ui.reviewText.textContent.includes('Pause'),'reset');
 log('Simulated control and summary checks passed');
 // Reproduce both homepage switches without adding a zero-error control.
 // In the interface, selecting a snapshot must leave every decision intact.
 const state=()=>JSON.stringify([ui.aim.value,ui.edge.value,ui.objection.value,
  ...['t3','t5','two','three','band'].map(id=>ui[id].getAttribute('aria-pressed')),
  ...['count','outcome','reviewText','min','max','outputVerdict','outputAims'].map(id=>ui[id].textContent)]);
 function view(id,angle,active){
  const before=state();go(id);
  test(before===state(),'view changed the review '+id);
  close(+ui.yaw.value,angle,'installed yaw '+id);
  for(const [i,pair] of [['atAim','asAimed'],['atPeak','adverse'],['atZero','zero']].entries())
   for(const k of pair)test(ui[k].getAttribute('aria-pressed')===String(active===i),'selected '+k);
 }
 for(const mode of ['two','three']){
  go(mode);
  for(const effect of [0,5]){
   const d=M.judge(mode,mode==='two'?205:200,-5,effect),y=-5+effect;
   view(effect?'atPeak':'atAim',y,effect?1:0);
   const expected=mode==='two'?(effect?11.37:8.66):(effect?14.27:11.37);
   test(+d.s.e.toFixed(2)===expected && d.state===(expected>12.5?'fail':'pass'),'reference state');
   test(ui.readings.children.length===3,'preview size');
   M.sites.forEach((p,i)=>{
    const [name,bar,value,note]=ui.readings.children[i].children;
    const on=mode==='three'||i<2,e=M.ray(p,y);
    test(name.textContent===p.id&&value.textContent===(on?e.toFixed(2)+' lx':'—'),'point '+i);
    test(note.textContent===(!on?'Excluded':e>12.5?'Over cap':'Within'),'cap '+i);
    close(parseFloat(bar.children[0].style.width),on?5*e:0,'meter');
   });
   has('atPath',M.judge(mode,200,y,0).t.e.toFixed(2));
   has('atMode',mode==='three'?'Fail':'Pass');
  }
 }
 go('band');go('t3');has('yawVal','-2°');go('again');has('atBand','12.07');has('yawVal','-3.8°');
 view('atZero',0,2);has('atPosition','Outside');has('snapshot','Outside');
 go('back');has('yawVal','0°');go('openGrid');view('asAimed',-6.9,0);
 go('forward');has('yawVal','-6.8°');go('t5');has('yawVal','-6.8°');
 view('adverse',-1.8,1);go('t3');has('yawVal','-3.8°');
 go('ground');has('gridMax','48 unknown');view('atAim',-6.8,0);has('gridMax','48 unknown');
 go('narrow');has('coverage','S3 excluded');has('count','65 of 401');
 view('zero',0,2);go('wide');has('count','15 of 401');go('vertical');
 ui.yaw.value=-4;ui.yaw.oninput();go('back');has('yawVal','-4°');go('forward');
 ui.objection.value='zero';ui.objection.onchange();view('asAimed',-6.8,0);view('atPeak',-3.8,1);
 has('atMode','Hold');has('snapshot','Hold');has('reviewText','HOLD');test(ui.outputCheck.hidden,'hold output');
 go('reset');has('count','25 of 401');has('yawVal','0°');has('gridMax','96 supported');
 test(ui.atZero.getAttribute('aria-pressed')==='true'&&!ui.scan.open,'initial fixed view');
 log('Four snapshot cases, tracking, fixed yaw, range verdict, Hold and reset passed');
}

function compareReference(html,source,log){
 const into=Function(source.match(/<script id="model">([\s\S]+?)<\/script>/)[1]+';return {input,ranges}')();
 const raw=html.split('candidate:(function(module){')[1].split('return module.exports;})')[0];
 if(!html.includes(JSON.stringify(into.input,null,2)))throw Error('Input JSON differs');
 const ref=Function('module',raw+';return module.exports')({});
 const p=ref.prepare(into.input,0.5),ranges=ref.allowed(into.input,p);
 for(const t of [5,3]){
  const a=into.ranges('two',205,t);
  for(let i=0;i<2;i++)if(Math.abs(ranges[0][i]-a.installed[i])>1e-9)throw Error('Reference interval');
  for(let i=-200;i<=200;i++){
   const expected=ref.classify(into.input,ranges,i/10,t).allowance==='passes throughout';
   if(a.pass.includes(i/10)!==expected)throw Error('Reference mismatch '+i);
  }
 }
 log('Aiming.html matches the original model for',802,ranges);
}

function mount(src){
 const controls={},nodes=[];
 const el=tag=>{
  const n={tag,attrs:{},children:[],value:'',textContent:'',style:{setProperty(k,v){this[k]=v}},classList:{toggle(){}},append(...children){this.children.push(...children)},appendChild(x){this.append(x);return x},replaceChildren(...c){this.children=c},setAttribute(k,v){this.attrs[k]=String(v)},getAttribute(k){return this.attrs[k]},focus(){},scrollIntoView(){}};
  nodes.push(n);return n;
 };
 const markup=src.split('<script')[0];
 for(const m of markup.matchAll(/<([\w-]+)[^>]*?\sid="([^"]+)"[^>]*>/g)){
  if(controls[m[2]])throw Error('Duplicate '+m[2]);const n=el(m[1]);controls[m[2]]=n;n.value=m[0].match(/value="([^"]*)"/)?.[1]||'';n.hidden=/\shidden/.test(m[0]);
 }
 const document={getElementById(k){if(!controls[k])throw Error('Missing '+k);return controls[k]},createElement:el,createElementNS:(_,tag)=>el(tag),querySelectorAll:t=>nodes.filter(n=>n.tag===t)};
 const code=[...src.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
 Function('document','window',code)(document,{scrollTo(){}});
 return controls;
}

// Optional rendering pass. Local Playwright and Chrome, no server.
async function browser(path){
 const {chromium}=require('playwright');
 const url=require('node:url').pathToFileURL(path).href,errors=[];
 const app=await chromium.launch({channel:'chrome',headless:true});
 try{
  for(const [width,height] of [[320,568],[360,640],[390,844],[768,1024],[821,768],[1366,810]]){
   const touch=width<500,p=await app.newPage({viewport:{width,height},isMobile:touch,hasTouch:touch,offline:true});
   p.setDefaultTimeout(5000);
   p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url()!==url)errors.push(r.url())});
   await p.goto(url);
   const q=k=>p.locator('#'+k),tap=k=>touch?q(k).tap():q(k).click();
   const has=async(k,t)=>{if(!(await q(k).innerText()).includes(t))throw Error(k+' expected '+t)};
   async function check(){
    const over=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('button,h1,h2,p,summary,#grid')].filter(n=>n.clientWidth&&n.scrollWidth>n.clientWidth+2).map(n=>n.id||n.tagName));
    if(over.length)throw Error(width+' overflow '+over);
   }
   // Offline browser acceptance. Measure the opening layout before interaction.
   const fold=await p.evaluate(()=>{
    const ids=['three','atAim','atPeak','atZero','readings','out','t3'];
    return Object.fromEntries(ids.map(id=>[id,Math.ceil(document.getElementById(id).getBoundingClientRect().bottom)]));
   });
   console.log('Viewport',width,height,'control bottoms',fold);
   if(fold.atZero>height||fold.three>height||fold.readings>height)throw Error('Opening controls below fold');
   const focus=async id=>{if(!await q(id).evaluate(n=>document.activeElement===n))throw Error('Focus '+id)};
   const targets=async()=>{const small=await p.evaluate(()=>[...document.querySelectorAll('button,summary,input,select')]
    .filter(n=>{const b=n.getBoundingClientRect();return b.height && (b.height<44 || b.width<32)})
    .map(n=>n.id||n.tagName));if(small.length)throw Error('Small targets '+small.join())};
   await check();await targets();await tap('three');
   const summary=await q('reviewText').textContent();
   await q('atAim').press('Enter');await focus('atAim');await has('readings','11.37');await has('atMode','Fail');
   await p.keyboard.press('Tab');await focus('atPeak');await p.keyboard.press('Space');
   await has('readings','14.27');await has('outcome','1.77');
   if(summary!==await q('reviewText').textContent())throw Error('Preview changed print text');
   await tap('mapLink');await focus('r1');await tap('r0');await tap('toTest');await focus('three');
   await tap('band');await tap('t3');await tap('again');await focus('out');await has('atBand','12.07');
   await tap('openGrid');await focus('scanHeading');await tap('asAimed');await has('yawVal','-6.8');
   await tap('zero');await has('snapshot','Outside');await tap('adverse');await has('yawVal','-3.8');
   await tap('ground');await has('gridMax','48 unknown');await check();await targets();
   await q('objection').selectOption('zero');await tap('atAim');await has('reviewText','HOLD');
   await p.emulateMedia({media:'print'});
   if(!await q('reviewText').isVisible()||await q('preview').isVisible()||await q('scan').isVisible()||
     await q('outputCheck').isVisible()||/passing aims|passes/i.test(await q('reviewText').innerText()))throw Error('Hold in print');
   await p.emulateMedia({media:'screen'});await tap('reset');await has('yawVal','0°');
   if((await q('atZero').getAttribute('aria-pressed'))!=='true')throw Error('Reset view');
   await has('count','25 of 401');await check();await tap('r2');await tap('three');await has('outcome','1.77');
   await tap('band');await has('coverage','S3 included');await has('count','No selectable aim');await tap('band');await has('count','No selectable aim');await tap('narrow');await has('count','25 of 401');await tap('wide');await tap('t3');await has('count','15 of 401');await has('outcome','fails');
   await tap('again');await has('outcome','passes');await check();
   await tap('openGrid');await tap('ground');await has('gridMax','48 unknown');await check();
   await p.locator('#grid button').last().click();await has('probeRead','5.7561');
   await tap('adverse');await has('yawVal','-3.8');await tap('vertical');await has('gridMax','96 supported');
   await tap('openLimits');await tap('rightLimit');await has('windowTitle','1 of 401');await check();
   await q('objection').selectOption('fixed');await has('reviewText','Pause');await has('count','Hold');
   await p.emulateMedia({media:'print'});
   if(!await q('reviewText').isVisible()||await q('scan').isVisible())throw Error('Print layout');
   await p.emulateMedia({media:'screen'});await tap('reset');await has('count','25 of 401');
   if(await q('edgeBox').isVisible()||await q('again').isVisible()||await q('objection').inputValue()!=='open')throw Error('Reset');
   console.log('Offline Chrome',app.version(),width,height,'passed');await p.close();
  }
  if(errors.length)throw Error(errors.join(', '));
 }finally{await app.close()}
}
