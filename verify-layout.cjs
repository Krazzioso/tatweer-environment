'use strict';

// Only execute in a trusted checkout. Optional browser test requires local Chrome and Playwright.

function run(src,log){
 const impl=src.match(/<script id="model">([\s\S]*?)<\/script>/)[1];
 const M=Function(impl+';return {base,brief,visible,sweep,outputRange,bundle,checkSet,metric,grade,rules,parse,solve,eye,state,point,value,axes,axis,worst,dot}')();
 function ok(v,n){if(!v)throw Error(n)}
 function near(x,y,n,eps=2e-9){ok(Number.isFinite(x+y)&&Math.abs(x-y)<eps,n+' '+x+' vs '+y)}
 ok(!/\bsrc=|href=(?!"#tent"|"index\.html")|\bfetch\(|XMLHttpRequest|localStorage|sessionStorage|sendBeacon|innerHTML|navigator\.|@import/i.test(src),'external asset or storage');
 const B=M.base,rad=Math.PI/180;
 // Independent distance, polar angle and azimuth reconstruction. Coordinates
 // here start at 0, and global origin translation is optional.
 function direct(p,i,x,y,z,n,yaw,origin=0){
  const sx=origin+12+(i?1:-1)*p.s/2,dx=origin+x-sx,dy=y+1.5,dz=p.h-z;
  const rho=Math.hypot(dx,dy),d=Math.sqrt(rho*rho+dz*dz),g=Math.atan2(rho,dz);
  const beta=Math.atan2(dy,dx),head=Math.PI/2+(i?1:-1)*(p.aim+yaw)*rad;
  const I=p.lm/Math.PI*Math.cos(g)*(1+.9*Math.sin(g)*Math.cos(beta-head));
  return I*Math.max(0,(n[2]*dz-n[0]*dx-n[1]*dy)/d)/(d*d);
 }
 // Reconstruct each harmonic from four independent direct readings.
 function series(p,i,x,y,z,n){
  const f=a=>direct(p,i,x,y,z,n,a);
  return [(f(0)+f(180))/2,(f(0)-f(180))/2,(f(90)-f(-90))/2];
 }
 // Support of a circular arc. No stationary-angle computation or search
 // over a shared error. End point or unconstrained vector length.
 function bound([a,b,c],t,max=false){
  if(max)return -bound([-a,-b,-c],t);
  const length=Math.hypot(b,c),co=Math.cos(t*rad);
  return b<=-length*co?a-length:a+b*co-Math.abs(c)*Math.sin(t*rad);
 }
 function stations(width,m){
  const h=m==='fine'?.25:.5,xs=[0];
  for(let j=m==='shift'?.25:h;j<width;j+=h)xs.push(j);
  xs.push(width);
  const w=xs.map(()=>0);
  for(let i=1;i<xs.length;i++){const s=(xs[i]-xs[i-1])/2;w[i]+=s;w[i-1]+=s}
  return xs.map((x,i)=>[x,w[i]]);
 }
 const normal=[0,0,1],upright=[0,-1,0];
 let fitted=0,receivers=0;
 function oracle(p,m){
  const d=M.solve(p,m),xs=stations(24,m),ys=stations(2,m),mean=[[0,0,0],[0,0,0]],pts=[];
  const arc=(r,max=false)=>bound(r[0],p.err,max)+bound(r[1],p.err,max);
  let area=0,vert=0,horiz=0;
  for(const [x,wx] of xs){
   for(const [u,wy] of ys){
    const w=wx*wy,terms=[0,1].map(i=>series(p,i,x,u-1,0,normal));area+=w;pts.push(terms);
    for(let i=0;i<2;i++)for(let j=0;j<3;j++)mean[i][j]+=terms[i][j]*w/48;
   }
   vert=Math.max(vert,arc([0,1].map(i=>series(p,i,x,p.edge,1.5,upright)),true));
   horiz=Math.max(horiz,arc([0,1].map(i=>series(p,i,x,p.edge,0,normal)),true));
  }
  near(area,48,'area');near(d.g.ground.reduce((s,p)=>s+p.w,0),1,'quadrature');
  near(d.floor,.8*Math.min(...pts.map(v=>arc(v))),'floor');near(d.average,.8*arc(mean),'average');
  near(d.spill,vert,'vertical');near(d.horizontal.v,horiz,'horizontal');
  // Certify the proposed minimum ratio by an independent supporting
  // inequality for every point. Also require an attainable witness.
  if(p.lm){
   const gap=Math.min(...pts.map(r=>arc(r.map((c,i)=>c.map((v,j)=>v-d.u*mean[i][j])))));
   near(gap,0,'ratio optimality gap');
   near(M.state(d,d.ratio.a,d.ratio.b).u,d.u,'ratio physical pair');
  }else ok(d.u===null,'undefined ratio');
  for(const q of [d.low,d.mean,d.peak,d.ratio].filter(Boolean))ok(Math.max(Math.abs(q.a),Math.abs(q.b))<=p.err+1e-10,'angle');
  near(M.state(d,d.low.a,d.low.b).dark.v,d.floor,'floor witness');near(M.state(d,d.peak.a,d.peak.b).edge,d.spill,'spill witness');
  near(M.state(d,d.mean.a,d.mean.b).mean,d.average,'mean witness');
  for(const a of [-p.err,0,p.err])for(const b of [-p.err,0,p.err]){
   const s=M.state(d,a,b);
   ok(s.mean>=d.average-1e-9&&s.dark.v>=d.floor-1e-9&&s.edge<=d.spill+1e-9&&(!p.lm||s.u>=d.u-1e-9),'corner bounds');
  }
  fitted++;receivers+=pts.length+2*xs.length;
 }
 for(const p of [B,{...B,s:12},{...B,s:16},{...B,lm:0},{...B,err:0},{...B,lm:20000,s:22,h:3,edge:10,err:20,aim:-60},{...B,s:6,h:9,edge:2,aim:60,err:20},{...B,aim:32,h:4.5,s:13.5,err:17}])
  for(const m of ['normal','shift','fine'])oracle(p,m);
 for(let j=0;j<=32;j++)for(const e of [8,15])oracle({...B,s:6+j/2,err:e},'normal');
 // R1. Keep each point, average and ratio at the same physical installation.
 const test13={...B,s:13,lm:1950,h:4.5,aim:-10,err:10};
 const modes=['normal','shift','fine'];
 const rows=[
  [4.5,10,13.551311619692013,4.090031643355719,.2972092320341196,12.21774031437905,false],
  [5,10,12.148359865680362,4.296391785162516,.3456108144144375,11.995976460844226,true],
  [4.5,8,13.601573680877781,4.18820056331974,.30265294842390855,12.207809150931174,true],
  [5,8,12.195438168555933,4.370768247363688,.3518201164599362,11.985361593622756,true],
  [4.5,9,null,null,.2999309007302212,null,false],
  [5,9,null,null,null,null,true]
 ];
 let witnesses=0,scales=0;
 function fixedTrial(p,m,a,b){
  let low=Infinity,avg=0,spill=0;
  const read=(x,y,z,n)=>direct(p,0,x,y,z,n,a)+direct(p,1,x,y,z,n,b);
  for(const [x,wx] of stations(24,m)){
   spill=Math.max(spill,read(x,p.edge,1.5,upright));
   for(const [y,wy] of stations(2,m)){
    const E=.8*read(x,y-1,0,normal);avg+=wx*wy*E/48;low=Math.min(low,E);
   }
  }
  return [low,avg,low/avg,spill];
 }
 for(const [h,err,avg,min,u,peak,passes] of rows){
  const p={...test13,h,err};
  const ds=M.bundle(p),decision=M.checkSet(ds,'walk',M.brief,false);
  ok(!decision.mismatch&&decision.all===passes,'13 m decision '+h+' '+err);
  for(const [i,d] of ds.entries()){
   oracle(p,modes[i]);
   const rr=decision.states[i];
   ok(rr.length===4&&rr.every((rule,j)=>rule.ok===(j!==2||passes)),'only uniformity may miss');
   const readings=[d.average,d.floor,d.u,d.spill];
   if(!i)[avg,min,u,peak].forEach((target,j)=>{if(target!==null)near(readings[j],target,'13 m value')});
   const fixed=[-err,err].map(angle=>{
    const ref=fixedTrial(p,modes[i],angle,angle),got=M.state(d,angle,angle);
    [got.dark.v,got.mean,got.u,got.edge].forEach((v,j)=>near(v,ref[j],'fixed polar pair'));
    witnesses++;return ref;
   });
   if(h===4.5&&err===10){
    const [dark,bright]=fixed;
    ok(dark[0]<bright[0]&&dark[1]<bright[1]&&dark[2]>.30&&bright[2]<.30,'brighter reversal');
    near(d.u,bright[2],'least even pair');
    if(!i){
     near(dark[2],.3018181382097591,'dark ratio');near(bright[2],.2972092320341196,'brighter ratio');
     near(d.floor,dark[0],'dark witness');ok(d.low.x===0&&Math.abs(d.ratio.x)===12,'locations');
    }else if(i===1)ok(d.floor<dark[0]-1e-5,'shifted minimum changes pair');
   }
   for(const lm of [10,1000,2000,20000]){
    const scaled=M.solve({...p,lm},modes[i]),gain=lm/p.lm;
    for(const k of ['floor','average','spill'])near(scaled[k],d[k]*gain,k+' proportional');
    near(scaled.u,d.u,'positive scaling');
    for(const a of [-err,err]){
     const ref=M.state(d,a,a),x=M.state(scaled,a,a);
     near(x.u,ref.u,'same-state ratio');near(x.dark.v,ref.dark.v*gain,'same-state minimum');
     near(x.mean,ref.mean*gain,'same-state mean');near(x.edge,ref.edge*gain,'same-state spill');
    }
    scales++;
   }
  }
 }
 // Off-step probes are separate model evaluations. No rounding slider input.
 function probe(p,expected){
  const ds=M.bundle(p);
  ds.forEach((d,i)=>{oracle(p,modes[i]);ok(M.grade(M.rules(d,'walk'))===expected[i],'off-step grid '+i)});
  return ds;
 }
 const yes='Meets',no='Misses';
 const short=probe({...test13,h:4.48,err:8},[yes,yes,no]);
 near(short[2].u,.2999470460086177,'two cm lower');
 ok(M.checkSet(short,'walk',M.brief,false).mismatch,'lower height disagreement');
 const tall=probe({...test13,h:5.5},[no,no,no]);
 ok(tall.every(d=>d.u>.30&&d.average<12),'raising further fails average');
 for(const [s,target] of [[14,4.015677371082159],[14.04,3.9843016351012324]]){
  const p={...B,s,lm:2010*.99,err:14},ds=probe(p,s===14?[yes,yes,yes]:[no,yes,no]);
  const fixed=.8*(direct(p,0,12,-1,0,normal,-14)+direct(p,1,12,-1,0,normal,-14));
  near(fixed,target,'offset direct midpoint');
  for(const i of [0,2])near(M.state(ds[i],-14,-14).dark.v,target,'offset minimum');
  ok(M.checkSet(ds,'walk',M.brief,true).mismatch===(s!==14),'offset with walls');
 }
 ok(!/spacing\s+or\s+optics\s+must\s+change/i.test(src),'overprescribed remedy');
 log('R1 independent fixed pairs',witnesses,'scaled cases',scales);
 log('Independent geometry and angular checks',fitted,'layouts',receivers,'receptors');
 // Nadir single head; inverse square, dimensional consistency and high angles.
 near(M.dot(M.axes(B,1,-7,-1.5,0,normal),0),2000/(25*Math.PI),'nadir');
 near(M.dot(M.axes({...B,h:8},1,-7,-1.5,0,normal),0)*4,M.dot(M.axes({...B,h:4},1,-7,-1.5,0,normal),0),'inverse square');
 for(const [x,y,z,n] of [[2.2,-.8,0,normal],[12,4,1.5,upright],[23.9,0,1.8,[-1,0,0]],[24,10,0,normal]]){
  const p={...B,h:3,s:22,aim:37},A=direct(p,0,x,y,z,n,7,100),D=direct(p,1,x,y,z,n,-4,100);
  const r=M.point(p,x-12,y,z,n);
  near(M.dot(r.a,7),A,'translated A');near(M.dot(r.b,-4),D,'translated B');near(M.value(r,7,-4),A+D,'sum');
  const mirror=M.point(p,12-x,y,z,[-n[0],n[1],n[2]]);
  near(M.value(mirror,-4,7),A+D,'reflection');
 }
 const single=M.solve({...B,lm:1000}),full=M.solve(B);
 near(full.floor,2*single.floor,'scaling');near(full.u,single.u,'ratio scale');
 const crown=M.visible(B,7,-1);
 near(crown,direct(B,1,19,4,1.5,upright,0)*Math.hypot(5.5,3.5)**3/5.5/1000,'source kcd');
 const eye=M.eye(B,-3,1.5,1,0,0),turn=M.eye(B,-3,1.5,-1,0,0);
 near(eye.v,direct(B,1,9,0,1.5,[1,0,0],0),'eye east');near(turn.v,direct(B,0,9,0,1.5,[-1,0,0],0),'eye west');
 ok(eye.lamps[0].v===0&&turn.lamps[1].v===0&&turn.peak.v>6*eye.peak.v,'observer reversal');
 near(M.solve({...B,x:1,z:1.8}).average,full.average,'observer independent');
 ok(M.axes(B,1,0,0,6,normal)===null,'unsupported ray');
 let threw=false;try{M.solve({...B,s:NaN})}catch(e){threw=true}ok(threw,'bad geometry');
 for(const raw of ['',null,' ','-1','1e2','2,000','4.00001','<img>','Infinity','1000.01'])ok(M.parse(raw)===null,'invalid '+raw);
 ok(M.parse('0')===0&&M.parse('1.001',1)===null,'zero and ratio');
 ok(M.metric('',4,'≥',4).ok&&M.metric('',4,'≤',4).ok&&!M.metric('',1,'<',1).ok,'equality');
 ok(M.grade(M.rules(full,'other'))==='Hold'&&M.grade(M.rules(M.solve({...B,lm:0}),'us'))==='Hold','missing criteria');
 near(M.rules(full,'us')[1].v,1/full.u,'inverse');ok(M.rules(full,'zone')[0].op==='<'&&M.rules(full,'access')[0].limit===30,'profiles');
 const close=M.solve({...B,s:12});
 // Deliberately wrong calculations: mix different states or check only corners.
 const wrong=close.floor/close.average;
 const vertices=[8,-8].flatMap(a=>[8,-8].map(b=>M.state(close,a,b).u));
 ok(wrong>.26&&close.u<.26&&Math.min(...vertices)>close.u+.00005,'bad ratios must be exposed');
 log('Incorrect mixed ratio',wrong,'corner minimum',Math.min(...vertices),'actual',close.u);
 const d=M.bundle(B),c=M.brief;
 ok(M.checkSet(d,'walk',c,false).all&&M.checkSet(d,'walk',{...c,cap:12.24},false).mismatch,'shifted grid');
 ok(M.sweep(B,c,false).both.join()==='13,13.5,14','baseline sweep');
 const stress={...B,err:15},q=M.sweep(stress,c,true),r=M.outputRange(M.bundle(stress),c,true);
 ok(q.light.join()==='13.5'&&!q.both.length&&r.start===2020&&r.end===2030&&!r.stress,'stress');
 for(const lm of [2010,2020,2030,2040])ok(M.checkSet(M.bundle({...stress,lm}),'walk',c,true).all===(lm===2020||lm===2030),'output '+lm);
 // Enumerate all controller ticks independently of the analytic output intervals.
 for(const err of [14,15]){
  const p={...B,err},hit=M.sweep(p,c,true),pass=[],stable=[];
  for(let j=0;j<33;j++){
   const s=6+j/2,gr=M.bundle({...p,s}),row=hit.bands.find(t=>t.s===s);
   const accept=(lm,drift)=>gr.every(g=>g.place<=5&&g.u>=.3&&g.average*(1-drift)*lm/2000>=12&&g.floor*(1-drift)*lm/2000>=4&&g.spill*(1+drift)*lm/2000<=12.5);
   for(let lm=10;lm<=20000;lm+=10){
    const a=accept(lm,0),b=accept(lm,.01);
    ok(a===!!(row&&lm>=row.from&&lm<=row.to)&&b===!!(row&&row.robust&&lm>=row.lo&&lm<=row.hi),'band '+s+' '+lm);
    if(a)pass.push([s,lm]);if(b)stable.push([s,lm]);
   }
  }
  ok(stable.flat().join()===(err===14?'14,2010':''),'drift rescue');
  log('Joint check, wall on, yaw',err,'hits',pass,'drift survivors',stable);
 }
 for(const gain of [.99,1.01]){
  const x=M.bundle({...B,err:14,lm:2010*gain});
  ok(M.checkSet(x,'walk',c,true).all,'recomputed endpoint');
 }
 log('Power stress',r.start,r.end,r.stressLow,r.stressHigh);
 checkUI(src);log('Simulated UI checks passed');
}

function checkUI(src){
 const c=mount(src);
 const assert=(v,k)=>{if(!v)throw Error(k)};
 const read=n=>n.textContent+' '+n.children.map(read).join(' '),text=k=>read(c[k]),go=k=>c[k].onclick(),set=(k,v)=>{c[k].value=String(v);(c[k].oninput||c[k].onchange)()};
 const has=(k,s)=>assert(text(k).includes(s),k+' expected '+s+' in '+text(k));
 const sig=()=>['gap','board','caption','trial','note','exposure','gridReport'].map(text).join();
 const init=sig();
 assert(c.heat.children.length===245&&c.marker.children[0].attrs.cx==='260'&&c.marker.children[0].attrs.cy==='280','heat scale and critical point');
 go('s12');assert(c.marker.children[0].attrs.cx==='44','end marker');go('s14');
 go('more');has('note','2010 lm');go('less');assert(sig()===init,'output steps');has('headline','meets');has('board','4.39');has('caption','12 m from start');
 for(const [b,v] of [['edit','layout'],['basis','criteria'],['look','view'],['inspect','evidence']]){go(b);assert(c[v].open,'open '+v)}
 for(let n=0;n<3;n++){
  go('s12');has('headline','misses');has('trial','Scaling both outputs');go('s16');has('board','3.01');go('s14');assert(sig()===init,'reverse spacing');
 }
 for(const [k,v,reset] of [['seth',6,5],['sets',13.5,14],['setlm',1800,2000],['setaim',35,0],['seterr',15,8],['setedge',3.5,4]]){
  const before=text('board');set(k,v);assert(text('board')!==before,k+' inert');set(k,reset);assert(sig()===init,k+' stale');
 }
 const ground=text('board');go('west');has('exposure','12.77');set('setx',10);set('setz',1.8);has('exposure','10 m');assert(ground===text('board'),'eye changed path');go('east');
 go('reset');assert(sig()===init,'reset');
 go('sweep');assert(c.choices.children.length===3,'sweep');c.choices.children[1].onclick();has('gap','13.5');go('s14');
 go('wide');assert(!c.choices.children.length,'stale scan');go('wallAlt');go('sweep');has('scanRead','No spacing');has('stressRead','No 10 lm');
 has('jointRead','0 still work');has('ranges','No step with drift');
 go('rescue');assert(c.joint.hidden,'stale bands');go('sweep');has('ranges','With drift · 2010 lm');
 c.ranges.children[0].children[2].onclick();has('note','2010 lm');has('stressRead','Current output fits');has('headline','meets');
 go('less');go('wide');go('usePower');has('headline','meets');has('note','2020 lm');assert(c.usePower.hidden,'stale suggestion');go('tight');go('wall');
 go('reset');set('sets',13.5);
 for(const p of ['zone','us','access','walk']){set('profile',p);has('gap','13.5');assert(c.limits.hidden===(p!=='walk'),'mode');if(p!=='walk')has('headline','Partial')}
 for(const k of ['avg','min','cap','u']){
  const prev=c[k].value;set(k,'');has('headline','Hold');assert(c.sweep.disabled&&c.usePower.hidden,'invalid left action');set(k,'-1');has('board','Missing');set(k,prev)
 }
 set('setlm',0);has('headline','Hold');has('board','—');go('reset');
 set('statePick','peak');has('pair','0.00° / 8.00°');set('station',19);has('stationValue','19 m');assert(text('board')===ground,'inspection mutation');
 for(const v of ['fixed','optics','line','unknown']){set('challenge',v);has('headline','Hold');assert(c.sweep.disabled,'challenge ignored')}
 go('stress');has('headline','grids disagree');has('gridReport','Misses');has('gridReport','Meets');go('reset');assert(sig()===init,'stress reset');
 // R1 interaction and export regression. Inspect never changes the opening trial on its own.
 go('inspect');assert(sig()===init&&c.lesson.hidden,'Inspect altered trial');go('load13');
 has('board','13 m trial');has('byFloor','0.30182');has('byRatio','0.29721');
 has('byFloor','Low at 12 m');has('byRatio','Low at 0 m');
 has('reason13','1.2%');has('reason13','2.7%');has('result13','misses on all three');
 for(const id of ['trial','note']){
  has(id,'same positive factor');has(id,'U₀ stays unchanged');
  assert(!/must change|only remedy|must move/i.test(text(id)),'prescriptive advice '+id);
 }
 for(const x of ['0.30182','0.29721','Formal glare unassessed','sampled locations only','No site approval or compliance finding','Verify installed angles'])has('note',x);
 const note=text('note');go('select');go('print');
 assert(c.note.selected&&c.note.printRequested&&text('note')===note,'export wiring');
 const lessonBoard=text('board');
 for(const [key,sel,where] of [['byRatio','ratio','0 m'],['byFloor','low','12 m'],['byRatio','ratio','0 m']]){
  go(key);assert(c.statePick.value===sel&&c[key].attrs['aria-pressed']==='true','pair pressed');
  has('stationValue',where);assert(lessonBoard===text('board'),'pair altered decision');
 }
 has('pair','10.00° / 10.00°');go('raise13');has('result13','All four limits met');has('note','5 m high');
 assert(!text('note').includes('0.29721')&&!text('trial').includes('U₀ stays unchanged'),'stale advisory');
 has('byRatio','0.34561');go('lower13');go('nine13');has('byRatio','0.29993');has('headline','misses');
 go('eight13');has('byRatio','0.30265');has('headline','meets');has('note','4.48 m');has('note','0.299947');
 go('raise13');has('note','5 m high');has('note','±8°');assert(!text('note').includes('4.48 m'),'stale sensitivity');
 go('ten13');go('lower13');go('compare13');assert(lessonBoard===text('board'),'height and tolerance reversible');
 go('undo13');assert(sig()===init&&c.lesson.hidden&&c.storyActions.hidden,'restore after example');
 go('s12');go('explain13');assert(c.evidence.open&&c.sets.value==12,'advice link changes layout');
 go('wall');go('sweep');go('west');set('station',18);set('min','4.125');set('profile','zone');
 const prev=sig();go('load13');assert(!c.choices.children.length&&c.joint.hidden,'old search');
 set('profile','us');assert(c.lesson.hidden&&c.sets.value==13,'profile overwrote trial');
 has('note','Partial reference');has('note','FHWA');has('note','No site approval or compliance finding');assert(!text('note').includes('13 m example'),'stale story');
 set('profile','access');has('note','PR-402');set('profile','walk');assert(!c.lesson.hidden,'example did not recover');
 go('undo13');assert(sig()===prev&&c.station.value==18&&c.min.value==='4.125','lost custom inputs');
 set('profile','walk');has('wall','Remove 5 m');go('load13');go('wall');has('trial','building offset');has('trial','U₀ stays unchanged');
 set('u','');assert(c.lesson.hidden&&c.load13.hidden,'invalid sample');has('headline','Hold');
 set('u','.30');go('wall');set('setlm',0);has('note','Hold');assert(c.lesson.hidden&&!text('note').includes('same positive factor'),'zero remedy');
 go('undo13');go('reset');go('load13');
 for(const k of ['fixed','line','optics','unknown']){
  set('challenge',k);has('headline','Hold');assert(c.lesson.hidden&&c.load13.hidden&&c.storyActions.hidden,'site hold bypass');
  assert(c.usePower.hidden&&c.sweep.disabled&&!text('note').includes('13 m example'),'hold action');
  go('load13');go('undo13');assert(c.challenge.value===k,'cleared objection');
 }
 set('challenge','demo');go('reset');assert(sig()===init&&c.storyActions.hidden&&!c.evidence.open,'restore opening');
 for(const id of ['load13','byFloor','byRatio','lower13','raise13','ten13','nine13','eight13','compare13','undo13','explain13']){
  assert(c[id].tag==='button'&&typeof c[id].onclick==='function','keyboard button '+id);
 }
}

function mount(src){
 const c={},nodes=[];
 const el=tag=>{
  const n={tag,attrs:{},children:[],value:'',textContent:'',style:{},append(...children){this.children.push(...children)},replaceChildren(...children){this.children=children},setAttribute(k,v){this.attrs[k]=String(v)},getAttribute(k){return this.attrs[k]},focus(){},scrollIntoView(){}};
  nodes.push(n);return n;
 };
 for(const m of src.split('<script')[0].matchAll(/<([\w-]+)[^>]*?\sid="([^"]+)"[^>]*>/g)){
  if(c[m[2]])throw Error('Duplicate '+m[2]);const n=el(m[1]);c[m[2]]=n;n.value=m[0].match(/value="([^"]*)"/)?.[1]||'';n.hidden=/\shidden/.test(m[0]);
 }
 const document={getElementById(k){const match=c[k]||nodes.find(n=>n.id===k);if(!match)throw Error('Missing '+k);return match},createElement:el,createElementNS:(_,tag)=>el(tag),querySelectorAll:t=>nodes.filter(n=>n.tag===t)};
 const code=[...src.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
 document.createRange=()=>({selectNodeContents(n){this.target=n}});
 const viewport={scrollTo(){},print(){c.note.printRequested=true},getSelection(){return {removeAllRanges(){},addRange(r){r.target.selected=true}}}};
 Function('document','window',code)(document,viewport);
 for(const n of nodes)if(n.id)c[n.id]=n;
 return c;
}

async function renderTest(file){
 const {chromium}=require('playwright'),url=require('node:url').pathToFileURL(file).href;
 const browser=await chromium.launch({channel:'chrome',headless:true}),errors=[];
 try{
  for(const [width,height] of [[320,568],[390,844],[768,1024],[1366,810]]){
   const touch=width<=768,p=await browser.newPage({viewport:{width,height},offline:true,hasTouch:touch,isMobile:touch});
   p.on('pageerror',e=>errors.push(e.message));
   p.on('request',r=>{if(r.url()!==url)errors.push(r.url())});
   p.setDefaultTimeout(7000);await p.goto(url);
   const q=id=>p.locator('#'+id),tap=id=>touch?q(id).tap():q(id).click();
   const see=async(id,s)=>{if(!(await q(id).innerText()).includes(s))throw Error(id+' expected '+s)};
   async function fit(){
    const bad=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('button,summary,.board>*,p,label,figcaption,h1,h2,h3,.pairChoices>button>span,.knobs')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).map(e=>e.id||e.tagName));
    if(bad.length)throw Error(width+' px overflow '+bad);
   }
   await fit();await see('board','4.39');await see('caption','12 m from start');
   for(let i=0;i<2;i++){await tap('s12');await see('board','3.36');await tap('s16');await see('board','3.01');await tap('s14')}
   await tap('edit');await q('seth').press('ArrowRight');await see('note','5.5 m high');await q('seth').press('ArrowLeft');
   await tap('wide');await tap('wallAlt');await tap('sweep');await see('scanRead','No spacing');await see('jointRead','0 still work');await fit();
   await q('seterr').press('ArrowLeft');await tap('sweep');await see('ranges','With drift · 2010 lm');
   await q('ranges').locator('button').last().click();await see('stressRead','Current output fits');await tap('less');await tap('wide');await tap('usePower');await see('note','2020 lm');await fit();
   await tap('reset');await tap('look');await tap('west');await see('exposure','12.77');await see('board','4.39');
   await tap('basis');await q('min').fill('-1');await see('headline','Hold');
   await q('min').fill('4');
   for(const k of ['zone','us','access','walk']){await q('profile').selectOption(k);await see('gap','14 m');await fit()}
   await tap('inspect');await q('statePick').selectOption('peak');await see('pair','8.00°');
   await p.locator('#sensitivity summary').click();await tap('stress');await see('headline','grids disagree');await fit();
   await q('challenge').selectOption('optics');await see('note','Hold');
   await p.emulateMedia({media:'print'});
   if(!await q('note').isVisible()||await q('challenge').isVisible())throw Error('print visibility');
   await p.emulateMedia({media:'screen'});await tap('reset');await see('headline','meets');
   if(await q('challenge').inputValue()!=='demo'||await q('cap').inputValue()!=='12.5')throw Error('reset');
   // R1 key navigation and touch routes. Focus, text and meaning must agree.
   await tap('inspect');await see('gap','14 m');await fit();
   await q('load13').press('Enter');
   if(!await q('byFloor').evaluate(n=>n===document.activeElement))throw Error('lesson focus');
   await see('byFloor','0.30182');await see('byRatio','0.29721');if(!(await q('trial').textContent()).includes('U₀ stays unchanged'))throw Error('scale advice');
   await see('note','No site approval or compliance finding');await see('note','sampled locations only');
   await fit();await q('byRatio').press('Space');await see('pair','10.00° / 10.00°');
   if(await q('station').inputValue()!=='0')throw Error('ratio station');
   await tap('byFloor');if(await q('station').inputValue()!=='12')throw Error('floor station');
   await tap('raise13');await see('result13','All four limits met');await see('byRatio','0.34561');await fit();
   await tap('lower13');await tap('nine13');await see('byRatio','0.29993');await see('headline','misses');
   await tap('eight13');await see('headline','meets');await see('note','0.299947');await fit();
   const missing=await p.evaluate(()=>Array.from(document.querySelectorAll('#story button')).filter(b=>{
    if(!b.getClientRects().length)return false;
    const r=b.getBoundingClientRect();
    return !b.innerText.trim()||b.disabled||b.tabIndex<0||r.height<44||r.width<44||r.left<0||r.right>window.innerWidth+1;
   }).map(b=>b.id));
   if(missing.length)throw Error('button name, bounds or target '+missing);
   await tap('ten13');await tap('select');
   if(!await p.evaluate(()=>window.getSelection().toString().includes('0.29721')))throw Error('selection');
   await p.emulateMedia({media:'print'});await see('note','U₀ stays unchanged');await see('note','Formal glare unassessed');
   if(await q('lesson').isVisible()||!await q('note').isVisible())throw Error('print lesson');
   await p.emulateMedia({media:'screen'});await tap('undo13');await see('gap','14 m');
   await tap('s12');await tap('edit');await tap('explain13');await see('gap','12 m');await tap('load13');
   await tap('basis');await q('profile').selectOption('access');await see('note','PR-402');
   if(await q('lesson').isVisible())throw Error('stale case after profile');
   await q('profile').selectOption('walk');await q('u').fill('');await see('note','Hold');
   if(await q('load13').isVisible())throw Error('invalid input bypass');
   await q('u').fill('0.30');await tap('edit');await q('setlm').press('Home');await see('note','Hold');await fit();
   await tap('reset');await tap('inspect');await tap('load13');await q('challenge').selectOption('fixed');
   await see('note','Keep pole positions fixed');if(await q('lesson').isVisible())throw Error('fixed site bypass');
   await tap('reset');await see('headline','meets');await see('gap','14 m');await fit();
   await p.close();console.log('Chrome',browser.version(),width,height,'passed');
  }
  if(errors.length)throw Error(errors.join(', '));
 }finally{await browser.close()}
}

const file=require('node:path').join(__dirname,'Layout.html');

const src=require('node:fs').readFileSync(file,'utf8');

run(src,console.log);

if(process.argv.includes('--browser'))renderTest(file).catch(e=>{console.error(e);process.exitCode=1});

