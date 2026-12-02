// @name express-session
// A-081 (doctrine D-02): "Express · 30 min" – one fixed button every day, quick question Upper / Lower / Full body,
// today only, "Back to plan" restores the planned session. Checked per area × {normal, deload week, pain knee,
// pain shoulder, Field kit Nothing, after a logged session, rest/run/class days, Templar and Plain theme}:
// a) estimate 27–33 min, warm-up first, cool-down last (5 min), nothing twice (name, movement key or function)
// b) only the movement patterns of the area (plus core and pattern-free calves/accessory)
// c) the button stands on Today every day (also rest, run, class, deload/test days and after a done session);
//    "Back to plan" brings the planned session back unchanged; Limited time and Tired do not shorten Express
// d) log and backup: EX entry with area field xa and leg flag (lower/full 1, upper 0); new build keeps xa, a build
//    without the A-081 block (cut out like in t87) drops only xa and keeps the entry
// e) progression after Express: the trained exercise moves on, an untrained one keeps its stored value; in a deload week
//    no step up; the week preview counts lower/full as a leg session, upper not; Skill Trial/test dates do not move
// f) no compensation: tomorrow's planned sets after an Express today are not above tomorrow's sets with nothing today
// g) theme names: Templar "Deep strike · 30 min", Plain "Express · 30 min"; no Train together share button
// At least 8 mutations must turn it red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-11-25';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML0=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const P=[];const issue=m=>P.push(m);const rep=[];const TD='2026-11-25';
const PAT={u:['push','pull','core',''],l:['legs','hinge','core',''],f:['legs','hinge','push','pull','core','']};
const WINS=[];function boot(html,o){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);WINS.push(w);while(WINS.length>4){try{WINS.shift().close();}catch(e){}}w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};
  w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);const k=w.__kz,D=k.D();
  Object.assign(D,{onb:true,seenFocus:true,seenFav:true,loc:'g',logs:[],start:'2026-09-21',kickDays:[3],theme:'plain'},o||{});k.today(TD);k.updNames();return {w,k,d:w.document,D};}
// six weeks of history so the plan has strength, runs and rest days
function hist(){const L=[];for(let d=new Date(2026,9,5);d<new Date(2026,10,25);d.setDate(d.getDate()+1)){const s=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),wd=d.getDay();
  if(wd===1)L.push({d:s,id:'KA',t:'Pull & push',rpe:6,min:75,lg:0,sk:[]});if(wd===3)L.push({d:s,id:'KI',t:'Kickboxing',rpe:7,min:90});if(wd===4)L.push({d:s,id:'KC',t:'Legs & full body',rpe:6,min:75,lg:1,sk:[]});if(wd===6)L.push({d:s,id:'RE',t:'Easy run',rpe:4,km:6,min:36});}return L;}
const vis=(k,it)=>!it.gone&&k.curVar(it,k.LOC())>=0;
function shape(z,a,tag,bad){const {k}=z;k.day().ex=a;const s=k.S('EX',k.ctx(TD)),bl=s.blocks;
  if(s.min<27||s.min>33)bad.push('a: '+tag+' '+a+' estimate '+s.min+' min');
  if(!bl.length||!bl[0].warm)bad.push('a: '+tag+' '+a+' warm-up not first');
  const last=bl[bl.length-1];if(!last||!last.cool)bad.push('a: '+tag+' '+a+' no cool-down at the end');else if(k.blockSec(last,k.ctx(TD),'EX')!==300)bad.push('a: '+tag+' cool-down not 5 min');
  const names={},pks={};let main=0;
  bl.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(!vis(k,it))return;main++;const v=k.curVar(it,k.LOC()),n=it.opts[v].n,pk=it.k?k.patKey(it.k):'',fn=k.funOf(n);
    if(names[n])bad.push('a: '+tag+' '+a+' '+n+' twice');names[n]=1;if(pk){if(pks[pk])bad.push('a: '+tag+' '+a+' movement '+pk+' twice');pks[pk]=1;}
    if(fn){if(pks['f:'+fn])bad.push('a: '+tag+' function '+fn+' twice');pks['f:'+fn]=1;}
    const p=k.itPat(it,v);if(PAT[a].indexOf(p)<0)bad.push('b: '+tag+' '+a+' '+n+' has pattern '+p);
    const sets=k.setsOf(it,b,k.ctx(TD),'EX');if(sets<2||sets>3)bad.push('a: '+tag+' '+a+' '+n+' '+sets+' sets');});});
  if(main<2)bad.push('a: '+tag+' '+a+' only '+main+' main exercises');
  delete k.day().ex;return s;}
const sig=s=>s.blocks.map(b=>b.name+':'+b.items.map(it=>it.k||it.opts[0].n).join(',')).join('|')+'|'+s.min;
function todayBtn(z){z.D.tab='start';z.k.render();const b=z.d.querySelector('#app [data-a=exopen]');return b?b.textContent:'';}
function run(html,only){try{return run0(html,only);}finally{WINS.splice(0).forEach(w=>{try{w.close();}catch(e){}});}}
function run0(html,only){const bad=[],on=x=>!only||only.indexOf(x)>=0;
  // a) b) shapes
  if(on('A')){
  const SC=[['normal',{}],['pain knee',{pain:{k:true}}],['pain shoulder',{pain:{s:true}}],['home',{loc:'h'}],['templar',{theme:'templar'}],['glutes emphasis',{emph:'glutes'}]];
  ['u','l','f'].forEach(a=>{(only?SC.slice(0,1):SC).forEach(([tag,o])=>{const z=boot(html,Object.assign({logs:hist()},o));shape(z,a,tag,bad);});
    {const z=boot(html,{logs:hist(),kit:[]});z.k.day().kit=true;shape(z,a,'Field kit Nothing',bad);}
    {const z=boot(html,{logs:hist(),easy:'2026-11-23'});if(!z.k.dlWk(TD,z.k.ctx(TD)))bad.push('e: deload week setup failed');shape(z,a,'deload week',bad);}
    {const z=boot(html,{logs:hist().concat([{d:TD,id:'KB',t:'Volume day',rpe:6,min:80,lg:0,sk:[]}])});shape(z,a,'after a logged session',bad);}});
  }
  // c) button every day, cancel restores, Limited time and Tired
  if(on('C')){
  {const z=boot(html,{logs:hist(),focus:'bal',opt:{ready:true,rest:true,oa:false}}),{k,D}=z;const kinds={};
   for(let i=0;i<9;i++){const d=new Date(2026,10,25+i),s=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');k.today(s);const r=k.recAll(s);kinds[r.btn+':'+r.id]=1;
     if(!/30 min/.test(todayBtn(z)))bad.push('c: no Express button on '+s+' ('+r.btn+' '+r.id+')');}
   if(!Object.keys(kinds).some(x=>!/^train:/.test(x)||/:RS$/.test(x)))bad.push('c: the days checked had no rest, run or class day: '+Object.keys(kinds).join(' '));}
  {const z=boot(html,{logs:hist().concat([{d:TD,id:'KB',t:'Volume day',rpe:6,min:80,lg:0,sk:[]}])});if(!/30 min/.test(todayBtn(z)))bad.push('c: no button after a done session');}
  {const z=boot(html,{logs:hist(),easy:'2026-11-23'});if(!/30 min/.test(todayBtn(z)))bad.push('c: no button in a deload/test week');}
  {const z=boot(html,{logs:hist()}),{k,d,D}=z;const id0=k.trainId(k.day()).id,s0=sig(k.S(id0,k.ctx(TD)));
   todayBtn(z);d.querySelector('#app [data-a=exopen]').click();const ch=[...d.querySelectorAll('[data-a=exsel]')].map(e=>e.textContent).join('/');
   if(ch!=='Upper body/Lower body/Full body')bad.push('c: quick question chips '+ch);if(!d.querySelector('[data-a=exno]'))bad.push('c: no way to cancel the question');
   d.querySelector('[data-a=exsel][data-v=l]').click();if(D.tab!=='train'||k.trainId(k.day()).id!=='EX')bad.push('c: choosing does not open the Express session');
   const ex=k.S('EX',k.ctx(TD));D.short=true;if(sig(k.S('EX',k.ctx(TD)))!==sig(ex))bad.push('c: Limited time changes Express');D.short=false;
   D.opt=Object.assign({},D.opt,{ready:true});k.day().ready=3;if(sig(k.S('EX',k.ctx(TD)))!==sig(ex))bad.push('c: Tired changes Express');delete k.day().ready;
   k.render();const bk=d.querySelector('#app [data-a=exend]');if(!bk)bad.push('c: no "Back to plan" on the Express page');else bk.click();
   if(k.trainId(k.day()).id!==id0||sig(k.S(id0,k.ctx(TD)))!==s0)bad.push('c: "Back to plan" does not restore the planned session');
   k.day().ex='u';k.render();if(d.querySelector('[data-a=tgshare]'))bad.push('g: Train together offers to share Express');
   D.opt=Object.assign({},D.opt,{tg:true});D.tab='start';k.render();if(d.querySelector('[data-a=tgshare]'))bad.push('g: Train together offers to share Express');}
  }
  // g) names
  if(on('G')){
  {const z=boot(html,{theme:'templar'});if(!/^Deep strike · 30 min/.test(todayBtn(z)))bad.push('g: Templar button "'+todayBtn(z)+'"');}
  {const z=boot(html,{theme:'plain'});if(!/^Express · 30 min/.test(todayBtn(z)))bad.push('g: Plain button "'+todayBtn(z)+'"');}
  {const z=boot(html,{theme:'sanguine'});if(!/^Angel's strike · 30 min/.test(todayBtn(z)))bad.push('g: Sanguinius button "'+todayBtn(z)+'"');}
  }
  // d) e) log, backup, progression, week preview
  if(on('D')){
  ['u','l','f'].forEach(a=>{const z=boot(html,{logs:hist()}),{k,d,D}=z;k.weekPlan();k.day().ex=a;
    const wp=k.weekPlan()[0];if(wp.id!=='EX')bad.push('e: week preview today '+wp.id+' with Express '+a);if(!!wp.leg!==(a!=='u'))bad.push('e: week preview leg flag '+wp.leg+' for '+a);
    const s=k.S('EX',k.ctx(TD));let first=null,bi=-1,ii=-1;s.blocks.forEach((b,i)=>{if(b.warm||b.cool||first)return;b.items.forEach((it,j)=>{if(!first&&vis(k,it)){first=it;bi=i;ii=j;}});});
    const v=k.curVar(first,k.LOC()),key=first.k+'#'+v;D.ex[key]={r:first.lo,w:first.opts[v].w?20:null,d:'2026-11-20',n:first.opts[v].n,stall:0};
    let other=null;s.blocks.forEach(b=>b.items.forEach(it=>{if(it!==first&&vis(k,it)&&it.k&&!other)other=it;}));
    const okey='zz_keep#0';D.ex[okey]={r:9,w:30,d:'2026-11-01',n:'Untrained',stall:0};
    const t0=k.target(first,v);k.day().inp['EX-'+bi+'-'+ii]={s:[String(first.lo+1),String(first.lo+1),String(first.lo+1)],w:first.opts[v].w?'20':undefined};k.day().fin.rpe=6;
    D.tab='train';k.render();d.querySelector('[data-a=savetr]').click();const l=D.logs[D.logs.length-1];
    if(!l||l.id!=='EX')bad.push('d: no EX entry for '+a);else{if(l.xa!==a)bad.push('d: area field '+l.xa+' (expected '+a+')');if(l.lg!==(a==='u'?0:1))bad.push('d: leg flag '+l.lg+' for '+a);if(!(l.min>=27&&l.min<=33))bad.push('d: logged min '+l.min);
      if(!/30 min/.test(l.t))bad.push('d: title '+l.t);}
    if(k.day().ex)bad.push('d: Express still chosen after logging');
    if(!D.ex[key]||D.ex[key].r!==first.lo+1)bad.push('e: trained exercise not progressed ('+JSON.stringify(D.ex[key])+')');
    if(JSON.stringify(D.ex[okey])!==JSON.stringify({r:9,w:30,d:'2026-11-01',n:'Untrained',stall:0}))bad.push('e: untrained exercise changed');
    D.tab='verlauf';k.render();const tx=d.getElementById('app').textContent;if(!/Express · (Upper|Lower|Full) body/.test(tx))bad.push('d: Chronicle mark missing');
    d.querySelector('[data-a=edit][data-i="'+(D.logs.length-1)+'"]').click();const opt=[...d.querySelectorAll('#e_id option')].map(o=>o.value);if(opt.indexOf('EX')<0)bad.push('d: edit form without Express');
    d.querySelector('[data-a=editsave]').click();const l2=D.logs[D.logs.length-1];if(l2.id!=='EX'||l2.xa!==a||!/30 min/.test(l2.t))bad.push('d: editing breaks the Express entry');
    // backup new and old
    const txt=JSON.stringify({profile:{pull:8},logs:[l2],start:'2026-09-21',theme:'plain',bkTs:1795000000000});const bn=k.parseBk(txt);if(!bn||bn.logs[0].xa!==a||bn.logs[0].id!=='EX')bad.push('d: new build loses xa/id');
    const bad1=JSON.parse(txt);bad1.logs[0].xa='q';if(k.parseBk(JSON.stringify(bad1)).logs[0].xa)bad.push('d: junk area kept');
    const strip=html.replace(/\/\*A-081>\*\/[\s\S]*?\/\*<A-081\*\//,'');if(strip===html)bad.push('d: A-081 marker not found');
    else{const zo=boot(strip),bo=zo.k.parseBk(txt);const lo=bo&&bo.logs[0];if(!lo||lo.id!=='EX'||'xa' in lo||lo.lg!==l2.lg||lo.min!==l2.min)bad.push('d: old build '+JSON.stringify(lo));}
    // next day target moves on from the Express value
    k.today('2026-11-26');const t1=k.target(first,v);if(t1.back)bad.push('e: step back the day after Express');k.today(TD);});
  }
  // e) deload: no step up
  if(on('E')){
  {const z=boot(html,{logs:hist(),easy:'2026-11-23'}),{k,D}=z;k.day().ex='l';const s=k.S('EX',k.ctx(TD));let it=null;s.blocks.forEach(b=>{if(!b.warm&&!b.cool)b.items.forEach(x=>{if(!it&&vis(k,x)&&x.opts[k.curVar(x,k.LOC())].w)it=x;});});
   if(!it)bad.push('e: no weighted exercise in the deload check');else{const v=k.curVar(it,k.LOC());D.ex[it.k+'#'+v]={r:it.hi,w:40,d:'2026-11-20',n:it.opts[v].n,stall:0};const g=k.target(it,v);if(g.w!==40||g.r>it.hi)bad.push('e: deload week steps up '+JSON.stringify(g));}}
  }
  // e) trial/test dates unchanged by an Express entry in a trained week
  if(on('T')){
  {const base=hist(),w1=boot(html,{logs:base}),w2=boot(html,{logs:base.concat([{d:'2026-11-17',id:'EX',t:'Express · 30 min',rpe:6,min:30,lg:1,xa:'l',sk:[],vs:{pull:0,push:0,legs:6,hinge:6,core:0}}])});
   const plan=z=>z.k.weekPlan().map(e=>e.id+(e.dl?'*':'')).join(' ');const p1=plan(w1),p2=plan(w2);
   const cy=z=>JSON.stringify(z.k.cycWk(TD));if(cy(w1)!==cy(w2))bad.push('e: Express in a trained week moves the cycle '+cy(w1)+' → '+cy(w2));
   if(p1.replace(/[^A-Z* ]/g,'').split(' ').filter(x=>/CH|TE|DL|\*/.test(x)).join()!==p2.replace(/[^A-Z* ]/g,'').split(' ').filter(x=>/CH|TE|DL|\*/.test(x)).join())bad.push('e: trial/test/deload days move: '+p1+' → '+p2);}
  }
  // f) no compensation the next day
  if(on('F')){
  {const tot=(z,id)=>{const {k}=z;k.today('2026-11-26');const s=k.S(id,k.ctx('2026-11-26'));let n=0;s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(vis(k,it)&&!it.f)n+=k.setsOf(it,b,k.ctx('2026-11-26'),id);});});return [id,n];};
   const zn=boot(html,{logs:hist()}),ze=boot(html,{logs:hist().concat([{d:TD,id:'EX',t:'Express · 30 min',rpe:6,min:30,lg:0,xa:'u',sk:[],vs:{pull:6,push:6,legs:0,hinge:0,core:0},vm:4,ex:{}}])});
   ['KA','KB','KC'].forEach(id=>{const a=tot(zn,id),b=tot(ze,id);if(process.env.DBG)console.log('f',a,b);if(b[1]>a[1])bad.push('f: tomorrow '+b[0]+' has '+b[1]+' sets after Express, '+a[1]+' after nothing (compensation)');});
   ['pull','push','legs','hinge','core'].forEach(p=>{zn.k.today('2026-11-26');ze.k.today('2026-11-26');if(JSON.stringify(zn.k.vBand(p))!==JSON.stringify(ze.k.vBand(p)))bad.push('f: band of '+p+' moved after Express');});}
  }
  return bad;}
run(HTML0).forEach(issue);
const MUT=[
  ['45-min floor acts on Express','s.min=estMin(s,c,"EX");s.ab=null;','s.min=Math.max(DURMIN,estMin(s,c,"EX"));s.ab=null;','a','A'],
  ['cool-down missing','  s.blocks.push(COOL(a==="u"?"up":"legs"));\n','\n','a','A'],
  ['doubling','  s.blocks.push(COOL(a==="u"?"up":"legs"));\n','  s.blocks[1].items.push(exCopy(s.blocks[1].items[0]));s.blocks.push(COOL(a==="u"?"up":"legs"));\n','a','A'],
  ['upper counts as leg session','lgo.lg=dy.ex!=="u"?1:0;','lgo.lg=1;','d','D'],
  ['button only on strength days','  h+=exBtn(dy);','  if(r.btn==="train"&&r.id!=="RS")h+=exBtn(dy);','c','C'],
  ['Tired shortens Express','function exFit(s,c,a,pool,used,loc0){','function exFit(s,c,a,pool,used,loc0){if(rdDay()===3){s.blocks.forEach(function(b){if(b.exb)b.items=b.items.slice(0,1);});return;}','c','C'],
  ['compensation on later days','  if(b.tr!=null) return b.tr;','  if(b.tr!=null) return b.tr;if(D.logs.some(function(l){return l.id==="EX";}))return b.rounds[1]+1;','f','F'],
  ['theme name missing','NAMES.EX=W("exp")+" · 30 min"','NAMES.EX="Express · 30 min"','g','G'],
  ['back to plan keeps Express','else if(a==="exend"){delete dy.ex;D._exAsk=false;}','else if(a==="exend"){D._exAsk=false;}','c','C'],
  ['patterns outside the area','EXP={u:[["ph","rh"],["pv","rv"]]','EXP={u:[["ph","rh"],["sq","rv"]]','b','A'],
  ['deload steps up','if(dl&&it.k)it.exdl=1;','','e','E'],
  ['week preview ignores Express','JSON.stringify(D.opt),dy.ready||0,dy.ex||"",dy.fo||""].join("|");}','JSON.stringify(D.opt),dy.ready||0,dy.fo||""].join("|");}','e','D'],/* A-088: wkKey also carries the focus choice */
];
MUT.forEach(([n,a,b,u,sec])=>{const m=HTML0.split(a).join(b);if(m===HTML0){issue('mutation "'+n+'": code not found');return;}
  let r;try{r=run(m,sec);}catch(e){r=['crash '+e.message];}if(!r.some(x=>x.startsWith(u+':')||x.startsWith('crash')))issue('mutation "'+n+'" stays green');else rep.push('mutation "'+n+'": red');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exitCode=P.length?1:0;
