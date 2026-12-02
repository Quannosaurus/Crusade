// @name rest-points
// A-061: the four rest points of A-059/A-060.
// a) I-50 lower-body trial series: a trial merged into a slot with another weight store (goal anchor gl_ht, Strength C
//    anchor g_ht) is its own measurement – series lbx (tv.lbx, record and progress test:lbx); the lb series, its record
//    and its last-trial line stay like with like. Set 1 is the test; progression, best set, record and goal check of the
//    anchor use the working sets (the set log keeps every set). An old backup with the old lb series loads and gives the
//    same level values as the build before A-061.
// b) I-51 replaced slots: where planDedup or a sesHas step replaced an exercise the session says "Instead of <name>"; Swap
//    is back and offers only forms that bring nothing in twice (sesHas); with no valid alternative the button stays away.
// c) I-52 Test session: goal anchor and test exercise cannot meet in the test session (TE) – TE holds only warm-up, the
//    tests, the flush and the cool-down; goalBlock never puts a goal anchor on TE and no emphasis, leg or favourite block
//    rides on it. Checked for every profile × goal × gym/home/Field kit × the 3 TE versions; the mutation that puts a goal
//    anchor on TE turns it red and shows the A-060 merge then takes over (set 1 = test).
// d) I-49 leg reserve: the look-ahead reserve comes from the real week plan – every planned leg session (A-093: every planned
//    strength session with legs or hinge planned) k days on keeps
//    its floor (4 sets, + 2 for a leg goal, at most what it plans of the pattern) inside the 7 days ending on it; no
//    planned leg session in reach (pause from tomorrow) → no reserve. 60–90 min, hinge peak 20 + 2, legs + hinge ≥ 10 hold.
// Each point has one mutation that must turn its check red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-11-18';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const PROF=require('./fixtures/profiles.json');const {doTrain}=require('./fixtures/sim.js');
const P=[];const issue=m=>P.push(m);const rep=[];const START='2026-09-21';
const addD=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
function boot(html){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};const errs=[];
  w.addEventListener('error',e=>errs.push(e.message));w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);return {k:w.__kz,w,errs};}
const prof=n=>PROF.find(p=>p.n===n);
function setup(k,p,gk,o){o=o||{};const D=k.D();if(p.startP)D.startP=p.startP;
  Object.assign(D.profile,p.prof||{pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,pike:0,tuck:5,lsit:0,hang:15});D.focus=p.focus;D.emph=p.emph;
  D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:p.kick||[],loc:o.loc||p.loc||'g',onb:true,seenFocus:true,seenFav:true,logs:[],ex:{},start:START,short:false,fav:(p.fav||[]).slice(),never:[]});
  Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(START);if(gk){k.setGoal(gk);D.goal.v=999;}return D;}
const items=s=>{const a=[];s.blocks.forEach((b,bi)=>b.items.forEach((it,ii)=>a.push({it,b,key:(b.bi!=null?b.bi:bi)+'-'+ii})));return a;};

// ---------- a) I-50 ----------
/* the old backup: 60 weeks Partner glutes with the lb series at the Strength C anchor weight (as written before A-060);
   level values of the build before A-061 (17b635e): upper 0, lower 2; last trial 15 */
const OLDLV={up:0,lo:2,last:15};
function oldBk(k){const D=k.D();D.focus='bal';D.emph='glutes';D.onb=true;D.start='2025-01-06';D.loc='g';Object.assign(D.profile,{pull:3,dips:5,push:12,hang:30});
  const L=[];for(let wk=0;wk<60;wk++){const d=addD('2025-01-06',wk*7);
    L.push({d:addD(d,2),id:'KC',t:'Strength C',rpe:6,min:70,ex:{'g_ht#0':[10,40+wk*1.5],'l_sq#0':[8,30+wk]},vs:{pull:0,push:0,legs:6,hinge:8,core:3}});
    if(wk%2===0)L.push({d:addD(d,4),id:'CH',t:'Skill Trial',rpe:7,min:65,tv:{pull:3+Math.floor(wk/8),lb:12+(wk%5)},ex:{'test:lb':[12+(wk%5),40+wk*1.5],'test:pull':[3+Math.floor(wk/8),0]}});}
  D.logs=L;D.ex={'g_ht#0':{r:10,w:128.5,d:L[L.length-2].d,hold:false,n:'Barbell hip thrust',stall:0}};D.pr={'test:lb':{sc:128516,r:16,w:128.5,d:'2026-02-20',n:'Barbell hip thrust'}};
  return k.bkJSON();}
function unitA(html,log){const bad=[];
  /* 1 Skill Trial with the Hip thrust goal: the trial merges into the goal anchor (gl_ht) – another store than the
       Strength C anchor (g_ht) the lb series is measured on */
  {const {k,errs}=boot(html),D=setup(k,prof('Partner glutes'),'ht');
   D.logs.push({d:addD(START,-3),id:'CH',t:'Skill Trial',rpe:7,min:60,tv:{lb:14},ex:{'test:lb':[14,60]}});D.pr['test:lb']={sc:60014,r:14,w:60,d:addD(START,-3),n:'Barbell hip thrust'};
   const dy=k.day();dy.pick='CH';dy.fin={rpe:6};const c=k.ctx(START),s=k.S('CH',c),anc=items(s).find(x=>x.it.gx&&!x.it.gone);
   if(!anc||!anc.it.tsv)bad.push('a: goal anchor without merged trial');
   else{if(anc.it.tsv.t!=='lbx')bad.push('a: trial on the goal anchor writes the series '+anc.it.tsv.t+' (expected lbx)');
     const n=k.setsOf(anc.it,anc.b,c,'CH');dy.inp['CH-'+anc.key]={s:[15].concat(Array(n-1).fill(8)).map(String),w:'40'};dy.done['CH-'+anc.key]=true;k.saveTrain();
     const l=D.logs[D.logs.length-1],v=k.curVar(anc.it,'g'),ek=anc.it.k+'#'+v;
     if(!l.tv||l.tv.lbx!==15||l.tv.lb!=null)bad.push('a: log tv '+JSON.stringify(l.tv)+' (expected lbx 15, no lb)');
     if(k.lastTv('lb')!==14)bad.push('a: last lb trial changed to '+k.lastTv('lb'));
     if(D.pr['test:lb'].r!==14||D.pr['test:lb'].w!==60)bad.push('a: lb record changed '+JSON.stringify(D.pr['test:lb']));
     if(!D.pr['test:lbx']||D.pr['test:lbx'].r!==15||D.pr['test:lbx'].w!==40)bad.push('a: no own lbx record '+JSON.stringify(D.pr['test:lbx']));
     if(!l.ex[ek]||l.ex[ek][0]!==8)bad.push('a: best set of the anchor counts the trial set ('+JSON.stringify(l.ex[ek])+')');
     if(D.pr[ek]&&D.pr[ek].r!==8)bad.push('a: anchor record from the trial set ('+D.pr[ek].r+')');
     if(!D.ex[ek]||D.ex[ek].r!==8||String(D.ex[ek].s)!==String(Array(n-1).fill(8)))bad.push('a: anchor progression '+JSON.stringify(D.ex[ek]));
     if(!l.exs||String(l.exs[ek])!==String([15].concat(Array(n-1).fill(8))))bad.push('a: set log lost the trial set ('+JSON.stringify(l.exs&&l.exs[ek])+')');
     if(k.goalIsCheck(D.goal,l))bad.push('a: the trial set (15 ≥ top 10) made a goal check out of working sets of 8');
     if(l.vs.hinge<n)bad.push('a: the trial set does not count as a hinge set ('+l.vs.hinge+')');
     if(log)log.push('a: goal anchor trial → tv.lbx '+l.tv.lbx+' (record '+D.pr['test:lbx'].r+' × '+D.pr['test:lbx'].w+' kg), lb stays '+k.lastTv('lb')+' × 60 kg, anchor '+D.ex[ek].r+' × '+D.ex[ek].w+' kg, goal check '+k.goalIsCheck(D.goal,l));}
   if(errs.length)bad.push('a: JS '+errs.join('; '));}
  /* 2 the same store stays lb (a trial merged into the anchor it is measured on) */
  {const {k}=boot(html);setup(k,prof('Partner glutes'));const it={k:'g_ht',opts:[{n:'Barbell hip thrust',req:'g',w:true}]};
   if(k.lbKey({test:'lb',lk:'g_ht#0'},it,'g')!=='lb')bad.push('a: trial on its own store leaves the lb series');
   if(k.lbKey({test:'pull'},it,'g')!=='pull')bad.push('a: other tests change their key');}
  /* 3 old backup: loads without error, same level values, the lb series reads as before */
  {const a=boot(html);a.k.today('2026-03-10');const txt=oldBk(a.k);const b=boot(html);b.k.today('2026-03-10');const ok=b.k.restore(txt,'mehr');
   const lv={up:b.k.lvUp(),lo:b.k.lvLo(),last:b.k.lastTv('lb')};
   if(!ok||JSON.stringify(lv)!==JSON.stringify(OLDLV))bad.push('a: old backup '+(ok?'':'refused ')+JSON.stringify(lv)+' (before '+JSON.stringify(OLDLV)+')');
   try{b.k.render();}catch(e){bad.push('a: old backup does not render '+e.message);}
   if(a.errs.length||b.errs.length)bad.push('a: JS '+a.errs.concat(b.errs).join('; '));
   if(log)log.push('a: old backup level upper '+lv.up+' lower '+lv.lo+', last lb '+lv.last+' (as before)');}
  return bad;}

unitA(HTML,rep).forEach(issue);

// ---------- b) I-51 ----------
/* the duplicates check of t69 (name, function, patKey outside warm-up/cool-down, additions and hidden blocks) */
function dups(k,s){const D=k.D(),loc=k.LOC(),L=[],out=[];
  s.blocks.forEach(b=>{if(b.warm||b.cool||b.add||(D.short&&b.p>1))return;b.items.forEach(it=>{if(it.gone)return;const v=k.curVar(it,loc);if(v<0)return;L.push({it,n:it.opts[v].n});});});
  for(let i=0;i<L.length;i++)for(let j=0;j<i;j++){const a=L[j],c=L[i],f=k.funOf(a.n);if(a.n===c.n||(f&&f===k.funOf(c.n))||(a.it.k&&c.it.k&&k.patKey(a.it.k)===k.patKey(c.it.k)))out.push(a.n+' / '+c.n);}
  return out;}
/* every form Swap offers, put in place, leaves the session without a duplicate */
function swapClean(k,s){const bad=[],loc=k.LOC();s.blocks.forEach(b=>b.items.forEach((it,ii)=>{if(!it.swa||it.gone)return;const cur=k.curVar(it,loc);
  it.swa.forEach(i=>{if(i===cur)return;const t=Object.assign({},it,{fx:i});b.items[ii]=t;const d=dups(k,s);b.items[ii]=it;if(d.length)bad.push(it.opts[i].n+' → '+d[0]);});}));return bad;}
/* Partner lower until the first Strength A that forces a2_wpu and a2_com onto "Band-assisted pull-ups" */
function caseB(html,never){const {k,w,errs}=boot(html),D=setup(k,prof('Partner lower'));D.never=never||[];
  for(let i=0;i<84;i++){const s=addD(START,i);k.today(s);const r=k.recAll(s,false)||{};
    if(r.btn==='run'||r.btn==='kick'||!r.id||r.id==='RS'||r.btn==='pause'){D.logs.push({d:s,id:r.btn==='run'?r.id:(r.btn==='kick'?'KI':'RS'),t:'x',rpe:5,min:30,km:r.btn==='run'?5:undefined});continue;}
    if(r.id==='KA'){D.vr['g|a2_wpu']=3;D.vr['g|a2_com']=3;const S=k.S('KA',k.ctx(s));const x=items(S).find(y=>y.it.k==='a2_com');if(x&&(x.it.ddv||x.it.ddx))return {k,w,errs,D,s,S,x};}
    doTrain(k,r.id);}
  return {k,w,errs,none:1};}
function unitB(html,log){const bad=[];
  {const r=caseB(html);if(r.none){bad.push('b: no Strength A with the forced duplicate in 12 weeks');return bad;}const {k,w,D,s,x}=r,id='KA-'+x.key;
   const sh=()=>x.it.opts[k.curVar(x.it,'g')].n,names=x.it.swa.map(i=>x.it.opts[i].n);
   if(names.includes('Band-assisted pull-ups'))bad.push('b: Swap offers the doubling form ('+names.join(', ')+')');
   if(names.length<2)bad.push('b: Swap not back on the replaced slot ('+names.join(', ')+')');
   D.tab='train';const dy=k.day();dy.pick='KA';k.render();const html0=w.document.getElementById('app').innerHTML;
   if(!html0.includes('Instead of '+(x.it.ddv||x.it.ddx)+' · already in this session'))bad.push('b: no "Instead of" hint on the replaced slot');
   const seen=[sh()];
   for(let t=0;t<names.length;t++){const btn=w.document.querySelector('[data-a="chg"][data-id="'+id+'"]');if(!btn){bad.push('b: Swap button missing after '+t+' taps');break;}btn.click();
     const S2=k.S('KA',k.ctx(s)),y=items(S2).find(q=>q.it.k==='a2_com'),n=y.it.opts[k.curVar(y.it,'g')].n,d=dups(k,S2);seen.push(n);
     if(n==='Band-assisted pull-ups'||d.length)bad.push('b: Swap tap '+(t+1)+' brings a duplicate ('+n+(d.length?'; '+d[0]:'')+')');}
   if(log)log.push('b: Strength A '+s+': '+(x.it.ddv||x.it.ddx)+' twice → slot shows '+seen[0]+' with "Instead of", Swap offers '+names.join(' / ')+'; taps: '+seen.slice(1).join(' → '));
   if(r.errs.length)bad.push('b: JS '+r.errs.join('; '));}
  /* no valid alternative: every other form on the never list → no Swap button */
  {const r=caseB(html,['Commando Pull-Ups','Archer Pull-Ups']);if(r.none)bad.push('b: never case: no forced duplicate');else{const {k,w,D,x}=r;
     D.tab='train';k.day().pick='KA';k.render();const btn=w.document.querySelector('[data-a="chg"][data-id="KA-'+x.key+'"]');
     if(btn||(x.it.swa&&x.it.swa.length>1))bad.push('b: Swap offered without a valid alternative ('+(x.it.swa||[]).map(i=>x.it.opts[i].n).join(', ')+')');
     if(log)log.push('b: other forms on the never list → '+x.it.opts[k.curVar(x.it,'g')].n+', no Swap button');}}
  return bad;}
/* course: 24 weeks Partner glutes + Hip thrust goal and Captain: every Swap offer stays duplicate-free; replaced items carry their hint */
function courseB(html){const bad=[],cnt={ddv:0,ddx:0,bx:0,sx:0,swa:0};[['Partner glutes','ht'],['Captain',null],['Partner lower','sq']].forEach(([n,gk])=>{const {k,errs}=boot(html),D=setup(k,prof(n),gk);
  for(let i=0;i<168;i++){const s=addD(START,i);k.today(s);const r=k.recAll(s,false)||{};
    if(r.btn==='run'||r.btn==='kick'||!r.id||r.id==='RS'||r.btn==='pause'){D.logs.push({d:s,id:r.btn==='run'?r.id:(r.btn==='kick'?'KI':'RS'),t:'x',rpe:5,min:30,km:r.btn==='run'?5:undefined});continue;}
    const S=k.S(r.id,k.ctx(s));items(S).forEach(x=>{['ddv','ddx','bx','sx'].forEach(q=>{if(x.it[q]&&!x.it.gone)cnt[q]++;});if(x.it.swa&&x.it.swa.length>1)cnt.swa++;});
    swapClean(k,S).forEach(m=>{if(bad.length<4)bad.push('b: '+n+' '+s+' '+r.id+': Swap offers '+m);});doTrain(k,r.id);}
  if(errs.length)bad.push('b: JS '+errs.join('; '));});
  return {bad,cnt};}
unitB(HTML,rep).forEach(issue);
{const r=courseB(HTML);r.bad.forEach(issue);rep.push('b: 24 weeks Partner glutes + ht, Captain, Partner lower + sq: replaced slots ddv '+r.cnt.ddv+', ddx '+r.cnt.ddx+', bx '+r.cnt.bx+', sx '+r.cnt.sx+'; items with Swap '+r.cnt.swa+', every offer duplicate-free');}

// ---------- c) I-52 ----------
const GOALS_C=[null,'pull','dips','push','sq','ht','rdl','mu','hs'];
function unitC(html,log){const bad=[];let n=0,merged=0;
  PROF.concat([{n:'Beginner',prof:null,startP:'s0',focus:'bal',emph:'glutes',skills:{},kick:[]}]).forEach(p=>{const {k,errs}=boot(html);GOALS_C.forEach(gk=>['g','h','m'].forEach(loc=>[1,2,3].forEach(blk=>{
    if(log===null&&bad.length)return;k.D().goal=null;const D=setup(k,p,gk,{loc:loc==='m'?'g':loc});k.day().kit=loc==='m';if(loc==='m')D.kit=['b','d'];
    const c=k.ctx(START);c.blk=blk;k.day().pick='TE';const s=k.S('TE',c);n++;
    s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(it.gone||k.curVar(it,k.LOC())<0)return;
      if(it.tsv)merged++;
      if(it.gx||(it.k&&!it.f&&!it.iso&&!it.test))bad.push('c: '+p.n+(gk?' + '+gk:'')+' '+loc+' TE v'+blk+': training slot in the test session – '+it.opts[k.curVar(it,k.LOC())].n+' ['+b.name+']'+(it.tsv?' (test merged)':''));});});
}))); if(errs.length)bad.push('c: JS '+errs.join('; '));});
  if(log)log.push('c: '+n+' test sessions (6 profiles × '+GOALS_C.length+' goal states × gym/home/Field kit × 3 versions): only tests, flush, warm-up and cool-down – no slot a test could merge into');
  return bad.slice(0,6).concat(merged&&log===null?['c: merged '+merged]:[]);}
unitC(HTML,rep).forEach(issue);

// ---------- d) I-49 ----------
/* Partner glutes, a Strength C 3 days ago with 14 hinge sets, nothing else in the last 6 days; today Strength A */
function caseD(html,pause){const {k,errs}=boot(html),D=setup(k,prof('Partner glutes')),T='2026-11-18';D.start='2026-08-03';
  D.logs=[];for(let i=100;i>=7;i-=2)D.logs.push({d:addD(T,-i),id:['KA','KB','KC'][i%3],t:'x',rpe:6,min:70,vs:{pull:4,push:4,legs:4,hinge:5,core:2},vm:3});
  D.logs.push({d:addD(T,-3),id:'KC',t:'Strength C',rpe:6,min:70,vs:{pull:0,push:0,legs:6,hinge:14,core:0},vm:3});
  if(pause)D.pause={from:addD(T,1),to:'',why:'pause'};k.today(T);k.day().pick='KA';const c=k.ctx(T),s=k.S('KA',c),v=k.volSets(s,c,'KA');
  return {k,errs,s,v,P:k.weekPlan(),pk:k.pkLim('hinge')};}
function unitD(html,log){const bad=[];
  {const r=caseD(html,1),lka=r.s._lka||[];
   if(lka.length)bad.push('d: reserve although no leg session is planned in reach ('+JSON.stringify(lka.map(a=>a.k))+')');
   if(14+r.v.hinge+4<=r.pk)bad.push('d: pause from tomorrow – Strength A hinge '+r.v.hinge+' cut to the fixed reserve (14 + '+r.v.hinge+' + 4 ≤ '+r.pk+')');
   if(14+r.v.hinge>r.pk||r.s.min<60||r.s.min>90)bad.push('d: pause case outside its bounds (hinge '+r.v.hinge+', '+r.s.min+' min)');
   if(log)log.push('d: pause from tomorrow (no leg session in reach): no reserve, Strength A keeps '+r.v.hinge+' hinge sets (7 days '+(14+r.v.hinge)+' ≤ '+r.pk+'; the fixed reserve would have cut it), '+r.s.min+' min');
   if(r.errs.length)bad.push('d: JS '+r.errs.join('; '));}
  {const r=caseD(html,0),lka=r.s._lka||[];
   /* independent derivation from the week plan */
   const exp=[];r.P.forEach((e,i)=>{if(i<1||i>6||e.pause||e.done||!(e.leg||e.id==='KC'||['KA','KB','KC','CH','HO','DL','TE','OW','EX'].includes(e.id)||e.vs))return;/* A-093: every planned strength session keeps its floor */const vs=e.vs||{};if(['pull','push','legs','hinge','core'].some(q=>(vs[q]||0)>0))exp.push(i+':'+vs.hinge);});
   const got=lka.map(a=>a.k+':'+a.vs.hinge);if(got.join()!==exp.join())bad.push('d: look-ahead '+got.join()+' ≠ week plan '+exp.join());
   const first=lka[0];if(!first)bad.push('d: no planned leg session found');
   else{const res=Math.min(4,first.vs.hinge||0),uk=first.k<=3?14:0;
     if(uk+r.v.hinge+res>r.pk)bad.push('d: the planned leg session '+first.k+' days on loses its floor ('+uk+' + '+r.v.hinge+' + '+res+' > '+r.pk+')');
     if(log)log.push('d: plan '+r.P.map(e=>e.id+(e.leg?'·L':'')).join(' ')+' → reserves '+lka.map(a=>'day '+a.k+' min(4, '+a.vs.hinge+')').join(', ')+'; Strength A hinge '+r.v.hinge+' (window to day '+first.k+': '+uk+' + '+r.v.hinge+' + '+res+' ≤ '+r.pk+'), '+r.s.min+' min');}}
  return bad;}
/* course: 24 weeks Partner glutes and Partner lower + squat goal – the look-ahead always equals the week plan, 60–90 min at the gym, hot peak ≤ upper limit + 2 */
function courseD(html){const bad=[];let n=0,res=0,none=0;[['Partner glutes',null],['Partner lower','sq']].forEach(([nm,gk])=>{const {k,errs}=boot(html),D=setup(k,prof(nm),gk);
  for(let i=0;i<168;i++){const s=addD(START,i);k.today(s);const r=k.recAll(s,false)||{};
    if(r.btn==='run'||r.btn==='kick'||!r.id||r.id==='RS'||r.btn==='pause'){D.logs.push({d:s,id:r.btn==='run'?r.id:(r.btn==='kick'?'KI':'RS'),t:'x',rpe:5,min:30,km:r.btn==='run'?5:undefined});continue;}
    const P=k.weekPlan(),S=doTrain(k,r.id);if(!['KA','KB','KC','CH'].includes(r.id))continue;n++;
    const exp=[];P.forEach((e,j)=>{if(j<1||j>6||e.pause||e.done||!(e.leg||e.id==='KC'||['KA','KB','KC','CH','HO','DL','TE','OW','EX'].includes(e.id)||e.vs))return;/* A-093: every planned strength session keeps its floor */const vs=e.vs||{};if(['pull','push','legs','hinge','core'].some(q=>(vs[q]||0)>0))exp.push(j);});
    const got=(S._lka||[]).map(a=>a.k);if(got.join()!==exp.join()&&bad.length<4)bad.push('d: '+nm+' '+s+' '+r.id+': look-ahead '+got.join()+' ≠ plan '+exp.join());if(got.length)res++;else none++;
    if((S.min<60||S.min>90)&&bad.length<4)bad.push('d: '+nm+' '+s+' '+r.id+': '+S.min+' min');
['legs','hinge'].forEach(q=>{let t=0;D.logs.forEach(l=>{const x=(new Date(s)-new Date(l.d))/864e5;if(x>=0&&x<=6&&['KA','KB','KC','CH','HO'].includes(l.id)&&!l.bl){const w=k.logVs(l);if(w)t+=w[q]||0;}});
      if(k.vBand(q)[1]>=20&&t>k.pkLim(q)&&bad.length<4)bad.push('d: '+nm+' '+s+': 7-day '+q+' '+t+' > '+k.pkLim(q));});}
  if(errs.length)bad.push('d: JS '+errs.join('; '));});
  return {bad,n,res,none};}
unitD(HTML,rep).forEach(issue);
{const r=courseD(HTML);r.bad.forEach(issue);rep.push('d: 24 weeks Partner glutes and Partner lower + sq: '+r.n+' strength sessions, look-ahead = week plan in all, with a planned leg session in reach '+r.res+', without '+r.none+'; 60–90 min and hot 7-day peaks held');}

// ---------- mutations ----------
const MUT=[['a','return isLb(t.test)&&t.lk!==','return 0&&isLb(t.test)&&t.lk!==',unitA],
  ['b','itPat(it,i)===pt&&!sesHas(s,cp(it,i),it)','itPat(it,i)===pt',unitB],
  ['c','ok=up?({KA:1,KB:1,HO:1,CH:1}[id]','ok=up?({KA:1,KB:1,HO:1,CH:1,TE:1}[id]',unitC],
  ['d','var AH=s._lka||(','var AH=(legPlan()?[{k:2,vs:null}]:[])||(',unitD]];
MUT.forEach(([tag,a,b,fn])=>{if(!HTML.includes(a)){issue('mutation '+tag+': code "'+a+'" not found');return;}const u=fn(HTML.replace(a,b),null);
  rep.push('mutation '+tag+': '+(u.length?'red ('+u[0]+')':'green'));if(!u.length)issue('mutation '+tag+' stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
