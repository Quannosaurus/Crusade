// @name catalogue-3
// A-089: forms from the comparison with common training apps join the catalogue – catalogue only (Own workout, Swap,
// favourites), never in a generated plan.
// a) every new form is in the picker exactly once, in its group; catalogue = 313 + 31; every one of the 313 older names keeps its
//    item (tests/fixtures/catalogue-313.json); each new lead leads its own item, the alternatives are catalogue names; Rope
//    pushdown and Seated / Lying leg curl are the last options of their items (u_tri#4, c_rdl#3, c_rdl#4); no duplicate names.
// b) movement pattern by the doctrine table (fixtures/pattern-table.js, written by hand) and the table below, one own technique
//    note each (HOW89, it wins), studio gear (gymReq), weight type (kg / bodyweight / seconds), Bar/Added exactly for the bar
//    and Smith lifts (A-072), pain regions as in the table.
// c) every new form logs as Own workout (D.ex, record, sets); a second entry with one rep more raises the stored value.
// d) Swap: as a favourite in a Muscle-up day (KA) at the gym the form offers only forms of its pattern that are not already in
//    the session, none twice; its own options are distinct.
// e) no new form appears in a generated session (gym and home, balanced / upper / lower, 42 days).
// f) a studio without the gear greys the form in the Own workout picker ("missing here", A-086); gear-free forms never grey;
//    a studio without only the back extension greys the glute-ham raise and no other new form.
// g) the pain regions hit through the app's central check painOK (one region switched on at a time).
// One mutation per point must turn it red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');const sim=require('./fixtures/sim.js');
const TBL=require('./fixtures/pattern-table.js');const OLD313=require('./fixtures/catalogue-313.json');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML0=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const P=[];const issue=m=>P.push(m);const rep=[];const TD='2026-12-01';
// name, key#variant, pattern, picker group, studio gear (gymReq joined by ' '), weight type (k kg, b bodyweight, s seconds,
// sk seconds with kg), bar lift, pain regions (w wrist, s shoulder, e elbow, k knee, b lower back, a ankle, h hip)
const NEW=[
  ['Incline barbell bench press','z_ibp#0','push','Push','bb ben','k',1,''],
  ['Dumbbell chest fly','z_dfl#0','push','Push','db ben','k',0,''],
  ['Low-to-high cable fly','z_lhf#0','push','Push','cab','k',0,''],
  ['Arnold press','z_arn#0','push','Push','db','k',0,'s'],
  ['Dumbbell front raises','z_frr#0','','Arms & shoulders','db','k',0,''],
  ['Cable front raises','z_frr#1','','Arms & shoulders','cab','k',0,''],
  ['Rope pushdown','u_tri#4','push','Push','cab','k',0,'e'],
  ['Dumbbell triceps kickbacks','z_tkb#0','push','Push','db','k',0,'e'],
  ['Machine high row','z_mhr#0','pull','Pull','mac','k',0,''],
  ['Rack pull','z_rkp#0','hinge','Glutes & hamstrings','bb','k',1,'b'],
  ['Upright row','z_upr#0','','Arms & shoulders','cab/bb/db','k',0,'s'],
  ['Barbell curls','z_bcu#0','','Arms & shoulders','bb','k',1,'e'],
  ['Concentration curls','z_ccu#0','','Arms & shoulders','db','k',0,'e'],
  ['Spider curls','z_spc#0','','Arms & shoulders','db ben','k',0,'e'],
  ['Behind-the-body cable curls','z_bbc#0','','Arms & shoulders','cab','k',0,'e'],
  ['Smith machine squat','z_smq#0','legs','Squat & lunge','smi','k',1,'k'],
  ['Barbell sumo deadlift','z_ssd#0','hinge','Glutes & hamstrings','bb','k',1,'kbh'],
  ['Seated leg curl','c_rdl#3','hinge','Glutes & hamstrings','mac','k',0,'k'],
  ['Lying leg curl','c_rdl#4','hinge','Glutes & hamstrings','mac','k',0,'k'],
  ['Glute-ham raise','z_ghr#0','hinge','Glutes & hamstrings','bex','b',0,'k'],
  ['Reverse Nordic','z_rnd#0','legs','Squat & lunge','','b',0,'k'],
  ['Smith machine reverse lunges','z_srl#0','legs','Squat & lunge','smi','k',1,'kah'],
  ['Smith machine calf raises','z_scr#0','','Calves','smi','k',1,'a'],
  ['Crunches','z_cru#0','core','Core','','b',0,''],
  ['Machine crunch','z_mcr#0','core','Core','mac','k',0,''],
  ['Russian twists','z_rtw#0','core','Core','','b',0,'b'],
  ['Medicine ball slams','z_mbs#0','core','Core','','k',0,'sb'],
  ['Sled push','z_sld#0','legs','Squat & lunge','','sk',0,'ka'],
  ['Battle ropes','z_btr#0','','Arms & shoulders','','s',0,'s'],
  ['Kettlebell clean and press','z_kcp#0','push','Push','kb','k',0,'s'],
  ['Turkish get-up','z_tgu#0','core','Core','db/kb','k',0,'s']];
const CATN=313+NEW.length,NOGEAR=NEW.filter(x=>!x[4]).map(x=>x[0]);
function boot(html){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};
  w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);const k=w.__kz,D=k.D();
  Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',kickDays:[],focus:'bal',never:[],fav:[],logs:[],ex:{},pr:{}});
  Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(TD);return {w,k,d:w.document,D};}
const btn=(d,a,f)=>[...d.querySelectorAll('[data-a="'+a+'"]')].find(f||(()=>true));
function unitA(html){const bad=[];const {k}=boot(html),cat=k.favCatalog(),G=k.favGroups();let sum=0;G.forEach(g=>sum+=g[1].length);
  if(Object.keys(cat).length!==CATN)bad.push('a: catalogue holds '+Object.keys(cat).length+' (expected '+CATN+')');
  if(sum!==Object.keys(cat).length)bad.push('a: picker sum '+sum+' ≠ catalogue '+Object.keys(cat).length);
  NEW.forEach(([n,key,,gr])=>{const hits=G.filter(g=>g[1].some(o=>o.n===n));if(hits.length!==1)bad.push('a: '+n+' in '+hits.length+' picker groups');
    else if(hits[0][0]!==gr)bad.push('a: '+n+' in "'+hits[0][0]+'" (expected '+gr+')');
    const c=cat[n];if(!c||c.it.k+'#'+c.v!==key)bad.push('a: '+n+' → '+(c?c.it.k+'#'+c.v:'missing')+' (expected '+key+')');});
  let moved=0;Object.keys(OLD313).forEach(n=>{const c=cat[n];if(!c||c.it.k+'#'+c.v!==OLD313[n]){moved++;if(moved<4)bad.push('a: old name '+n+' → '+(c?c.it.k+'#'+c.v:'missing')+' (was '+OLD313[n]+')');}});
  if(Object.keys(OLD313).length!==313)bad.push('a: fixture holds '+Object.keys(OLD313).length+' names');
  k.GYMX3().forEach(it=>{const lead=it.opts[0].n,c=cat[lead];if(!c||c.it.k!==it.k||c.v!==0)bad.push('a: '+lead+' is not the lead of its own item');
    it.opts.forEach(o=>{if(!cat[o.n])bad.push('a: alternative '+o.n+' of '+lead+' is no catalogue name');});});
  const N=Object.keys(cat),low={};N.forEach(n=>{const l=n.toLowerCase();if(low[l])bad.push('a: duplicate "'+n+'"');low[l]=n;});
  N.forEach(n=>{const l=n.toLowerCase();if(low[l+'s']&&NEW.some(x=>x[0]===n||x[0]===low[l+'s']))bad.push('a: singular/plural "'+n+'" / "'+low[l+'s']+'"');});
  if(!bad.length)rep.push('a: catalogue '+sum+' exercises, '+NEW.length+' new forms once each in their group, 313 old names keep their item');return bad;}
function unitB(html){const bad=[];const {k}=boot(html),cat=k.favCatalog(),H=k.HOW89,txt={};
  NEW.forEach(([n,key,pt,,gear,wt,bar])=>{const c=cat[n];if(!c){bad.push('b: '+n+' missing');return;}const p=k.itPat(c.it,c.v);
    if(p!==pt)bad.push('b: '+n+' pattern '+JSON.stringify(p)+' (expected '+JSON.stringify(pt)+')');
    const tp=TBL.pattern(c.it.k,n);if(tp!==pt)bad.push('b: '+n+' doctrine table says '+JSON.stringify(tp)+' (expected '+JSON.stringify(pt)+')');
    const hi=H.findIndex(h=>h[0].test(n));if(hi<0)bad.push('b: '+n+' has no own technique note');else{if(k.howto(n)!==H[hi][1])bad.push('b: '+n+': an earlier note wins');if(txt[H[hi][1]])bad.push('b: '+n+' shares its note with '+txt[H[hi][1]]);txt[H[hi][1]]=n;}
    const g=k.gymReq(c.it.opts[c.v]).join(' ');if(g!==gear)bad.push('b: '+n+' gear "'+g+'" (expected "'+gear+'")');
    const o=c.it.opts[c.v],sec=/^s\b/.test(c.it.unit||''),got=(sec?'s':'')+(o.w?'k':'');const exp={k:'k',b:'',s:'s',sk:'sk'}[wt];
    if(got!==exp)bad.push('b: '+n+' weight type "'+got+'" (expected "'+exp+'", unit '+c.it.unit+')');
    if(!!k.barEx(c.it,c.v)!==!!bar)bad.push('b: '+n+' Bar/Added '+k.barEx(c.it,c.v)+' (expected '+!!bar+')');});
  // pattern-free forms are in no PATK set and no movement count
  if(!bad.length)rep.push('b: patterns (app and doctrine table), '+Object.keys(txt).length+' own notes, studio gear, weight types, Bar/Added');return bad;}
// Own workout: three entries (≤ 12 exercises each), then the same forms with one rep more
function owLog(k,D,names,day,plus){D._ow={d:day,nm:'',ex:names.map(n=>{const c=k.favCatalog()[n],it=c.it,sec=/^s\b/.test(it.unit||'');const r=(sec?30:8)+plus;return {n,s:[String(r),String(r),String(r)],w:'20'};}),min:'',rpe:6,note:'',pick:false,err:'',at:-1,tpl:false,tk:-1};return k.owSave();}
function unitC(html){const bad=[];const {k,D}=boot(html),cat=k.favCatalog(),N=NEW.map(x=>x[0]),WT={};NEW.forEach(x=>WT[x[0]]=x[5]);
  const parts=[N.slice(0,11),N.slice(11,22),N.slice(22)];
  parts.forEach((p,i)=>{if(owLog(k,D,p,'2026-11-2'+(i+1),0)===false)bad.push('c: Own workout '+(i+1)+' not saved: '+(D._ow&&D._ow.err));});
  N.forEach(n=>{const c=cat[n],K=c.it.k+'#'+c.v,sec=/^s\b/.test(c.it.unit||''),r=sec?30:8,w=/k/.test(WT[n])?20:0;
    if(!D.ex[K]||D.ex[K].r!==r||D.ex[K].w!==w||D.ex[K].n!==n)bad.push('c: '+n+' store '+JSON.stringify(D.ex[K]));
    if(!D.pr[K]||D.pr[K].r!==r)bad.push('c: '+n+' no record');});
  const ow=D.logs.filter(l=>l.id==='OW');if(ow.length!==3)bad.push('c: '+ow.length+' Own workout entries');
  N.forEach(n=>{const c=cat[n],K=c.it.k+'#'+c.v;if(!ow.some(l=>l.exs&&l.exs[K]))bad.push('c: '+n+' no sets in the log');});
  parts.forEach((p,i)=>owLog(k,D,p,'2026-11-2'+(i+5),1));
  N.forEach(n=>{const c=cat[n],K=c.it.k+'#'+c.v,sec=/^s\b/.test(c.it.unit||'');if(!D.ex[K]||D.ex[K].r!==(sec?31:9))bad.push('c: '+n+' no progress ('+JSON.stringify(D.ex[K])+')');});
  if(!bad.length)rep.push('c: '+N.length+' forms logged as Own workout (store, record, sets), a second entry raises every value');return bad;}
function live(k,s){const L=[];s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(it.gone)return;const v=k.curVar(it,k.LOC());if(v>=0)L.push({it,n:it.opts[v].n});});});return L;}
function unitD(html){const bad=[];let n=0;const {k,D}=boot(html),cat=k.favCatalog();
  NEW.forEach(([nm])=>{const c=cat[nm],it0=c.it;const names=it0.opts.map(o=>o.n);if(new Set(names).size!==names.length)bad.push('d: '+nm+' has a form twice in its options');
    D.fav=[nm];D.days={};const s=k.S('KA',k.ctx(TD));const L=live(k,s),me=L.find(x=>String(x.it.k).replace(/^(mx_|fav_)+/,'')===it0.k&&x.n===nm);
    if(!me){bad.push('d: favourite '+nm+' not in the session');return;}n++;
    const swa=me.it.swa||[],seen=new Set();swa.forEach(i=>{const o=me.it.opts[i];if(!o)return;if(seen.has(o.n))bad.push('d: '+nm+' Swap offers '+o.n+' twice');seen.add(o.n);
      if(o.n!==nm&&L.some(x=>x!==me&&x.n===o.n))bad.push('d: '+nm+' Swap offers '+o.n+', already in the session');
      const p=k.itPat(me.it,i),p0=k.itPat(me.it,me.it.opts.findIndex(q=>q.n===nm));if(p!==p0)bad.push('d: '+nm+' Swap offers '+o.n+' of another pattern');});});
  if(!bad.length)rep.push('d: '+n+' forms as favourites, Swap only offers forms of their pattern not in the session, none twice');return bad;}
function unitE(html){const bad=[];const names=new Set(NEW.map(x=>x[0]));const seen=new Set();let n=0;
  const keys=new Set(boot(html).k.GYMX3().map(it=>it.k));
  for(const loc of ['g','h'])for(const em of ['bal','upper','lower']){const z=boot(html);Object.assign(z.D,{loc,emph:em,fav:[],logs:[],ex:{},start:'2026-09-01'});
    sim.sim(z.k,42,'2026-09-01',row=>{if(!row.s)return;n++;row.s.blocks.forEach(b=>b.items.forEach(it=>{if(it.gone)return;const v=z.k.curVar(it,z.k.LOC());if(v>=0&&(names.has(it.opts[v].n)||keys.has(String(it.k||'').replace(/^(mx_|fav_)+/,''))))seen.add(it.opts[v].n+' ('+loc+' '+em+' '+row.d+')');}));});}
  if(seen.size)bad.push('e: new form in a generated session: '+[...seen].slice(0,3).join(', '));else rep.push('e: '+n+' generated sessions, no new form');return bad;}
function greyed(html,miss){const {k,d,D}=boot(html);D.gyms=[{n:'Test gym',m:miss}];D.gymSel=0;D.tab='verlauf';k.render();btn(d,'owopen').click();btn(d,'owpick').click();
  const g=new Set();d.querySelectorAll('[data-a="owx"].gymiss').forEach(b=>g.add(b.dataset.n));return g;}
function unitF(html){const bad=[];const all=boot(html).k.GYMEQ.map(x=>x[0]);
  const g1=greyed(html,all);NEW.forEach(([n,,,,gear])=>{if(!!gear!==g1.has(n))bad.push('f: without any gear '+n+(g1.has(n)?' greyed':' not greyed'));});
  const g2=greyed(html,['bex']),nw=NEW.map(x=>x[0]).filter(n=>g2.has(n));if(nw.join()!=='Glute-ham raise')bad.push('f: without the back extension greyed: '+(nw.join(', ')||'none'));
  const g3=greyed(html,['smi']),sm=NEW.map(x=>x[0]).filter(n=>g3.has(n)).sort().join();if(sm!=='Smith machine calf raises,Smith machine reverse lunges,Smith machine squat')bad.push('f: without the Smith machine greyed: '+sm);
  if(!bad.length)rep.push('f: studio without gear greys '+(NEW.length-NOGEAR.length)+' forms, '+NOGEAR.length+' gear-free forms never; back extension and Smith machine alone as expected');return bad;}
function unitG(html){const bad=[];const {k,D}=boot(html);let n=0;
  for(const r of ['w','s','e','k','b','a','h']){Object.keys(D.pain).forEach(q=>D.pain[q]=q===r);
    NEW.forEach(([nm,,,,,,,pain])=>{const hit=!k.painOK(nm);if(hit)n++;if(hit!==pain.includes(r))bad.push('g: '+nm+' region '+r+(hit?' filters':' does not filter')+' (expected '+(pain.includes(r)?'filter':'none')+')');});}
  Object.keys(D.pain).forEach(q=>D.pain[q]=false);
  if(!bad.length)rep.push('g: pain regions through painOK ('+n+' hits over 7 regions)');return bad;}
function run(html,quick){return [].concat(unitA(html),unitB(html),unitC(html),unitD(html),quick?[]:unitE(html),unitF(html),unitG(html));}
run(HTML0,false).forEach(issue);
const MUT=[['a','var g3=GYMX3();g3.forEach(function(it){add(it,0);});','var g3=[];','a'],
  ['a2','GLUTES().concat(GLUTEX(),UPPERX(),COREX(),GYMX())','GYMX3().concat(GLUTES(),GLUTEX(),UPPERX(),COREX(),GYMX())','a'],
  ['a3','|lateral raise|front raise|upright row|','|lateral raise|upright row|','a'],
  ['b','hinge:"z_rkp z_ssd z_ghr','hinge:"z_rkp z_ghr','b'],
  ['b2','var HOWTO=HOW89.concat(HOW84,','var HOWTO=HOW84.concat(HOW89,','b'],
  ['b3','|hip thrust|rack pull/i,NOBAR','|hip thrust/i,NOBAR','b'],
  ['b4','["Battle ropes|g"]','["Battle ropes|g|w"]','b'],
  ['c','["Rack pull|g|w",','["Rack pull|g",','c'],
  ['d','["Machine high row|g|w","Seated machine row|g|w"','["Machine high row|g|w","Machine high row|g|w"','d'],
  ['e','"Bench dips between chairs|s","Rope pushdown|g|w"]','"Bench dips between chairs|s"].concat(["Rope pushdown|g|w"]).reverse()','e',false],
  ['f','  if(/glute-ham/.test(n))add("bex");\n','','f'],
  ['f2','&&!/machine|medicine ball|sled/.test(n))add("db/kb")','&&!/machine|medicine ball/.test(n))add("db/kb")','f'],
  ['g','h:/\\btriceps kickbacks?\\b/gi};','};','g'],
  ['g2','|rack pulls?|russian twists?|slams?)','|rack pulls?|slams?)','g']];
const REP0=rep.length,MR=[];
MUT.forEach(([n,a,b,u,quick])=>{const m=HTML0.split(a).join(b);if(m===HTML0){issue('mutation '+n+': code not found ('+a.slice(0,40)+')');return;}
  let r;try{r=run(m,quick!==false);}catch(e){r=['crash '+e.message];}
  rep.length=REP0;if(!r.some(x=>x.startsWith(u+':')||x.startsWith(u+' ')||x.startsWith('crash')))issue('mutation '+n+' stays green');else MR.push('mutation '+n+': red');});
rep.length=REP0;rep.push(...MR);
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exitCode=P.length?1:0;
