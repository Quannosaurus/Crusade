// @name catalogue-gap-closure
// A-084: missing standard gym forms join the catalogue, plan forms become loggable in Own workout, name duplicates merge.
// a) every new form is in the picker exactly once, in its group; picker sum = catalogue (313); Push-ups and Goblet squat keep
//    the key of their plan item (gl_push#0, gl_sq#1), Cable curls the plan curls (u_cur#4); every alternative of a new item is a
//    catalogue name.
// b) movement pattern and group as in the doctrine (A-064, independent table below), one own technique note each (HOW84),
//    Bar/Added exactly for the bar lifts (A-072), trap bar starts at 25 kg, pain regions as in the table.
// c) no catalogue form appears in a generated session (gym and home, balanced / upper / lower, 42 days).
// d) no duplicate names in the catalogue, ignoring case, and no singular/plural pair.
// e) migration: old spellings in favourites, Never, favourite question, Own workout templates, additions, bar weights, Swap
//    choices of fixed items, D.ex / D.pr names and log summaries become the kept name – on restore and on load; values stay;
//    a second pass changes nothing.
// f) Hollow body hold and Plank log seconds through the Own workout form (D.ex, record, seconds label).
// g) Cable curls is the last option of u_cur and b2_cu; the options before it keep their order.
// One mutation per point must turn it red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');const sim=require('./fixtures/sim.js');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML0=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const P=[];const issue=m=>P.push(m);const rep=[];const TD='2026-12-01';
// name, pattern, picker group, bar lift, pain regions (w wrist, s shoulder, e elbow, k knee, b lower back, a ankle, h hip)
const NEW=[
  ['Barbell bench press','push','Push',1,''],['Close-grip bench press','push','Push',1,'e'],['Barbell overhead press','push','Push',1,'s'],
  ['Incline dumbbell press','push','Push',0,''],['Cable chest fly','push','Push',0,''],['Feet-elevated push-ups','push','Push',0,'w'],
  ['Barbell bent-over row','pull','Pull',1,'b'],['Seated machine row','pull','Pull',0,''],['Assisted pull-up machine','pull','Pull',0,'e'],
  ['Weighted chin-ups','pull','Pull',0,'e'],['Chin-ups','pull','Pull',0,'e'],['Shrugs','','Arms & shoulders',0,''],
  ['Machine lateral raises','','Arms & shoulders',0,''],['Cable rear delt fly','','Arms & shoulders',0,''],
  ['Front squat','legs','Squat & lunge',1,'wk'],['Trap bar deadlift','hinge','Glutes & hamstrings',1,'b'],
  ['Dumbbell Romanian deadlift','hinge','Glutes & hamstrings',0,'b'],['Single-leg leg press','legs','Squat & lunge',0,'k'],
  ['Smith machine split squat','legs','Squat & lunge',1,'kh'],['Barbell reverse lunges','legs','Squat & lunge',1,'kah'],
  ['Cable hip adduction','','Adductors',0,'h'],['B-stance hip thrust','hinge','Glutes & hamstrings',1,'h'],
  ['Single-leg hip thrust','hinge','Glutes & hamstrings',0,'h'],['Smith machine hip thrust','hinge','Glutes & hamstrings',1,'h'],
  ['Cable curls','','Arms & shoulders',0,'e'],['Cable rope hammer curls','','Arms & shoulders',0,'e'],['Single-arm cable curls','','Arms & shoulders',0,'e'],
  ['Incline dumbbell curls','','Arms & shoulders',0,'e'],['Preacher curls','','Arms & shoulders',0,'e'],['Cable overhead triceps extension','push','Push',0,'se'],
  ["Farmer's carry",'core','Core',0,''],['Hollow body hold','core','Core',0,''],['Plank','core','Core',0,'']];
const PLAN=[['Push-ups','gl_push#0','push','Push'],['Goblet squat','gl_sq#1','legs','Squat & lunge'],['Cable curls','u_cur#4','','Arms & shoulders']];
const OLD={'Band Pull-Aparts':'Band pull-aparts','Diamond Push-Ups':'Diamond push-ups','Pike Push-Ups':'Pike push-ups','Reverse Hyperextension':'Reverse hyperextension',
  'Band row':'Band rows','Single-leg glute bridges':'Single-leg glute bridge','Reverse Butterfly':'Reverse fly machine','Chin-Ups':'Chin-ups','Push-Ups':'Push-ups','Hollow Body Hold':'Hollow body hold'};
const CATN=344;/* A-089: 313 + 31 forms of catalogue part 3 (t94) */
function boot(html,ls){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};
  if(ls)w.localStorage.setItem('kz_app_v3',ls);w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);const k=w.__kz,D=k.D();
  Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',kickDays:[],focus:'bal'});if(!ls)Object.assign(D,{never:[],fav:[],logs:[],ex:{}});
  Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(TD);return {w,k,d:w.document,D};}
const btn=(d,a,f)=>[...d.querySelectorAll('[data-a="'+a+'"]')].find(f||(()=>true));
function unitA(html){const bad=[];const {k}=boot(html),cat=k.favCatalog(),G=k.favGroups();let sum=0;G.forEach(g=>sum+=g[1].length);
  if(Object.keys(cat).length!==CATN)bad.push('a: catalogue holds '+Object.keys(cat).length+' (expected '+CATN+')');
  if(sum!==Object.keys(cat).length)bad.push('a: picker sum '+sum+' ≠ catalogue '+Object.keys(cat).length);
  NEW.concat(PLAN.map(x=>[x[0],x[2],x[3]])).forEach(([n,,gr])=>{const hits=G.filter(g=>g[1].some(o=>o.n===n));if(hits.length!==1)bad.push('a: '+n+' in '+hits.length+' picker groups');
    else if(hits[0][0]!==gr)bad.push('a: '+n+' in "'+hits[0][0]+'" (expected '+gr+')');});
  PLAN.forEach(([n,key])=>{const c=cat[n];if(!c||c.it.k+'#'+c.v!==key)bad.push('a: '+n+' → '+(c?c.it.k+'#'+c.v:'missing')+' (expected '+key+')');});
  k.GYMX2().forEach(it=>{const lead=it.opts[0].n,c=cat[lead];if(!c)return;if(lead!=='Cable curls'&&(c.it.k!==it.k||c.v!==0))bad.push('a: '+lead+' is not the lead of its own item ('+c.it.k+'#'+c.v+')');
    it.opts.forEach(o=>{if(!cat[o.n])bad.push('a: alternative '+o.n+' of '+lead+' is no catalogue name');});});
  if(!bad.length)rep.push('a: catalogue '+sum+' exercises, '+NEW.length+' new forms + 2 plan forms once each in their group');return bad;}
function unitB(html){const bad=[];const {k}=boot(html),cat=k.favCatalog(),H=k.HOW84,txt={};
  NEW.forEach(([n,pt,,bar,pain])=>{const c=cat[n];if(!c){bad.push('b: '+n+' missing');return;}const p=k.itPat(c.it,c.v);if(p!==pt)bad.push('b: '+n+' pattern '+JSON.stringify(p)+' (expected '+JSON.stringify(pt)+')');
    const hi=H.findIndex(h=>h[0].test(n));if(hi<0)bad.push('b: '+n+' has no own technique note');else{if(k.howto(n)!==H[hi][1])bad.push('b: '+n+': an earlier note wins');if(txt[H[hi][1]])bad.push('b: '+n+' shares its note with '+txt[H[hi][1]]);txt[H[hi][1]]=n;}
    if(!!k.barEx(c.it,c.v)!==!!bar)bad.push('b: '+n+' Bar/Added '+k.barEx(c.it,c.v)+' (expected '+!!bar+')');
    const got=['w','s','e','k','b','a','h'].filter(r=>k.PAINRX[r].test(n)).join('');if(got!==pain)bad.push('b: '+n+' pain regions "'+got+'" (expected "'+pain+'")');});
  if(k.barW('Trap bar deadlift')!==25)bad.push('b: trap bar starts at '+k.barW('Trap bar deadlift')+' kg');if(k.barW('Barbell bench press')!==20)bad.push('b: barbell no longer 20 kg');
  if(!bad.length)rep.push('b: patterns, groups, '+Object.keys(txt).length+' own notes, Bar/Added, trap bar 25 kg, pain regions as in the doctrine');return bad;}
// Chin-ups and Hollow body hold stand in the plans as fixed items (A-084 item 2): there only their catalogue item counts.
const PLANF=['Chin-ups','Hollow body hold'];
function unitC(html){const bad=[];const names=new Set(NEW.map(x=>x[0]).filter(n=>PLANF.indexOf(n)<0));const seen=new Set();let n=0;
  const keys=new Set(boot(html).k.GYMX2().map(it=>it.k));
  for(const loc of ['g','h'])for(const em of ['bal','upper','lower']){const z=boot(html);Object.assign(z.D,{loc,emph:em,fav:[],logs:[],ex:{},start:'2026-09-01'});
    sim.sim(z.k,42,'2026-09-01',row=>{if(!row.s)return;n++;row.s.blocks.forEach(b=>b.items.forEach(it=>{if(it.gone)return;const v=z.k.curVar(it,z.k.LOC());if(v>=0&&(names.has(it.opts[v].n)||keys.has(String(it.k||'').replace(/^(mx_|fav_)+/,''))))seen.add(it.opts[v].n+' ('+loc+' '+em+' '+row.d+')');}));});}
  if(seen.size)bad.push('c: catalogue form in a generated session: '+[...seen].slice(0,3).join(', '));else rep.push('c: '+n+' generated sessions, no catalogue form');return bad;}
function unitD(html){const bad=[];const {k}=boot(html),N=Object.keys(k.favCatalog()),low={};
  N.forEach(n=>{const l=n.toLowerCase();if(low[l])bad.push('d: duplicate "'+n+'" / "'+low[l]+'"');low[l]=n;});
  N.forEach(n=>{const l=n.toLowerCase();if(low[l+'s'])bad.push('d: singular/plural "'+n+'" / "'+low[l+'s']+'"');});
  Object.keys(OLD).forEach(o=>{if(N.indexOf(o)>=0)bad.push('d: old name in the catalogue: '+o);});
  if(!bad.length)rep.push('d: '+N.length+' names, no duplicate (case-insensitive), no singular/plural pair');return bad;}
function oldState(k){const D=k.D();D.fav=['Band Pull-Aparts','Band pull-aparts','Dumbbell curls'];D.never=['Reverse Butterfly','Push-Ups'];D.favAsk=['Single-leg glute bridges'];D.favQ=['Band row'];
  D.owT=[{nm:'Pump',ex:['Diamond Push-Ups','Pike Push-Ups','Chin-Ups']}];D.days[TD]=Object.assign(D.days[TD]||{},{add:['Reverse Hyperextension','Hollow Body Hold']});
  D.bar={'Reverse Butterfly':5,'Barbell hip thrust':20};D.vr={'g|f:Band Pull-Aparts':1,'h|f:Chin-Ups':2,'g|u_rd':1};
  D.ex={'h_fp#0':{r:12,w:0,d:'2026-11-20',hold:false,n:'Band Pull-Aparts',stall:0},'c_rf#0':{r:10,w:15,d:'2026-11-21',hold:false,n:'Reverse Butterfly',stall:0}};
  D.pr={'c_rf#0':{sc:15010,r:10,w:15,d:'2026-11-21',n:'Reverse Butterfly'}};
  D.logs=[{d:'2026-11-21',id:'OW',t:'Own workout',rpe:6,min:60,sum:'Reverse Butterfly 15 kg × 10, Frenchie Chin-Ups 0 kg × 3',ex:{'c_rf#0':[10,15]}}];return JSON.stringify(D);}
function checkMig(D,tag){const bad=[];const has=(a,n)=>Array.isArray(a)&&a.indexOf(n)>=0,J=JSON.stringify(D);
  if(!(has(D.fav,'Band pull-aparts')&&D.fav.filter(x=>x==='Band pull-aparts').length===1&&has(D.fav,'Dumbbell curls')))bad.push('e '+tag+': fav '+JSON.stringify(D.fav));
  if(!(has(D.never,'Reverse fly machine')&&has(D.never,'Push-ups')))bad.push('e '+tag+': never '+JSON.stringify(D.never));
  if(!has(D.favAsk,'Single-leg glute bridge')||!has(D.favQ,'Band rows'))bad.push('e '+tag+': favourite question');
  const t=(D.owT||[])[0];if(!t||t.ex.join('/')!=='Diamond push-ups/Pike push-ups/Chin-ups')bad.push('e '+tag+': template '+JSON.stringify(t));
  const dy=(D.days||{})[TD];if(!dy||!dy.add||dy.add.join('/')!=='Reverse hyperextension/Hollow body hold')bad.push('e '+tag+': additions '+JSON.stringify(dy&&dy.add));
  if(!D.bar||D.bar['Reverse fly machine']!==5||D.bar['Barbell hip thrust']!==20)bad.push('e '+tag+': bar '+JSON.stringify(D.bar));
  if(!D.vr||D.vr['g|f:Band pull-aparts']!==1||D.vr['h|f:Chin-ups']!==2||D.vr['g|u_rd']!==1)bad.push('e '+tag+': vr '+JSON.stringify(D.vr));
  if(!D.ex||D.ex['h_fp#0'].n!=='Band pull-aparts'||D.ex['h_fp#0'].r!==12||D.ex['c_rf#0'].n!=='Reverse fly machine'||D.ex['c_rf#0'].w!==15)bad.push('e '+tag+': D.ex '+JSON.stringify(D.ex));
  if(!D.pr||D.pr['c_rf#0'].n!=='Reverse fly machine'||D.pr['c_rf#0'].sc!==15010)bad.push('e '+tag+': D.pr');
  const l=(D.logs||[])[0];if(!l||l.sum!=='Reverse fly machine 15 kg × 10, Frenchie Chin-Ups 0 kg × 3')bad.push('e '+tag+': log summary '+(l&&l.sum));
  Object.keys(OLD).forEach(o=>{if(o==='Chin-Ups')return;if(J.indexOf('"'+o+'"')>=0)bad.push('e '+tag+': old name left: '+o);});return bad;}
function unitE(html){let bad=[];const z=boot(html),st=oldState(z.k);
  const p=z.k.parseBk(st);if(!p)bad.push('e: restore failed');else{bad=bad.concat(checkMig(p,'restore'));const c2=JSON.parse(JSON.stringify(p));if(z.k.migNames(c2)!==0)bad.push('e: second pass changes something');}
  const z2=boot(html,st);bad=bad.concat(checkMig(z2.k.D(),'load'));
  if(!bad.length)rep.push('e: old names migrated on restore and on load (10 spellings, 10 places), values kept, idempotent');return bad;}
function unitF(html){const bad=[];const z=boot(html),{k,d,D}=z;D.tab='verlauf';k.render();btn(d,'owopen').click();
  for(const [n,sec] of [['Hollow body hold',35],['Plank',50]]){btn(d,'owpick').click();const r=btn(d,'owx',b=>b.dataset.n===n);if(!r){bad.push('f: picker has no '+n);continue;}r.click();}
  const lab=[...d.querySelectorAll('#owf [data-ows]')].map(e=>e.getAttribute('aria-label'));if(!lab.length||!lab.every(a=>/seconds$/.test(a)))bad.push('f: set fields not in seconds: '+lab.slice(0,2).join(' | '));
  D._ow.ex.forEach((x,i)=>{d.querySelectorAll('[data-owi="'+i+'"][data-ows]').forEach(e=>{e.value=x.n==='Plank'?'50':'35';});});
  d.getElementById('ow_d').value=TD;btn(d,'owrpe',b=>+b.dataset.v===6).click();btn(d,'owsave').click();const cat=k.favCatalog(),l=D.logs[D.logs.length-1];
  if(!l||l.id!=='OW')bad.push('f: no OW entry');else[['Hollow body hold',35],['Plank',50]].forEach(([n,s])=>{const c=cat[n],K=c.it.k+'#'+c.v;
    if(!D.ex[K]||D.ex[K].r!==s||D.ex[K].w!==0)bad.push('f: '+n+' store '+JSON.stringify(D.ex[K]));if(!D.pr[K]||D.pr[K].r!==s)bad.push('f: '+n+' no record');if(!l.exs||!l.exs[K])bad.push('f: '+n+' no sets in the log');});
  if(!bad.length)rep.push('f: Hollow body hold 35 s and Plank 50 s logged as Own workout (seconds fields, D.ex, record)');return bad;}
function unitG(html){const bad=[];const {k}=boot(html),cat=k.favCatalog();
  const u=cat['EZ-bar curls'].it.opts.map(o=>o.n).join('/');if(u!=='EZ-bar curls/Dumbbell curls/Band curls/Chin-up negatives/Cable curls')bad.push('g: u_cur options '+u);
  let b2=null;['KB'].forEach(id=>[1,2].forEach(ph=>{const s=k.S0(id,{phase:ph,week:2,cyc:2,lowFreq:false});s.blocks.forEach(b=>b.items.forEach(it=>{if(it.k==='b2_cu')b2=it.opts.map(o=>o.n).join('/');}));}));
  if(b2!=='Dumbbell curls/Hammer Curls/Bodyweight Bar Curls/Cable curls')bad.push('g: b2_cu options '+b2);
  if(!bad.length)rep.push('g: Cable curls last in u_cur and b2_cu, order kept');return bad;}
function run(html,quick){return [].concat(unitA(html),unitB(html),quick?[]:unitC(html),unitD(html),unitE(html),unitF(html),unitG(html));}
run(HTML0,false).forEach(issue);
const MUT=[['a','CATPLAN().forEach(function(x){add(x[0],x[1]);});','','a'],
  ['b','z_ghr y_tbd y_drd','z_ghr y_drd','b'],['b2','|adductors?|adduction|cossack|','|adductors?|cossack|','b'],
  ['c','["EZ-bar curls|g|w","Dumbbell curls|d|w","Band curls|b","Chin-up negatives|k","Cable curls|g|w"]','["Cable curls|g|w","EZ-bar curls|g|w","Dumbbell curls|d|w","Band curls|b","Chin-up negatives|k"]','c',false],
  ['d','"Band pull-aparts|b","Prone Y-T-W"','"Band Pull-"+"Aparts|b","Prone Y-T-W"','d'],
  ['e','  migNames(b);\n  return b;}','  return b;}','e'],
  ['f','30,60,"s","Forearms under','30,60,"reps","Forearms under','f'],
  ['g','"Bodyweight Bar Curls","Cable curls|g|w"]','"Bodyweight Bar Curls"]','g']];
MUT.forEach(([n,a,b,u,quick])=>{const m=HTML0.split(a).join(b);if(m===HTML0){issue('mutation '+n+': code not found ('+a.slice(0,40)+')');return;}
  let r;try{r=run(m,quick!==false);}catch(e){r=['crash '+e.message];}
  if(!r.some(x=>x.startsWith(u+':')||x.startsWith(u+' ')||x.startsWith('crash')))issue('mutation '+n+' stays green');else rep.push('mutation '+n+': red');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exitCode=P.length?1:0;
