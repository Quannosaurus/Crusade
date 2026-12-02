// @name key-lists
// A-094 (finding K-1 of the code review A-091): one key, one list of names. The progress store of an exercise is
// "<key>#<index>", so two items with the same key must carry the same name at every index. Until this order the leg day and
// the compact leg block shared the key c_sq with the first two names swapped, the studio shoulder block and the home session
// the key sh_er with shifted names: the back squat's weight became the split squat's target and the other way round.
// (a) Invariant: over 3,700 built sessions (3 profile tiers × 5 emphases × skills off/on × studio/home × with and without a
//     squat goal × 3 block starts × every unit), Express, a Field kit day and the catalogue no key has two names at one index.
// (b) The forms shown stay as they were: leg day back squat (basic: leg press), compact block split squat (basic and home:
//     assisted pistol squat), shoulder block cable in the studio and band at home, home session band (without a band the
//     side-lying forms; new: the studio block at home without band and dumbbells shows the form without weight instead of
//     nothing). A back squat logged with 80 kg leaves the split squat without a weight target.
// (c) 6 simulated weeks: each store keeps one exercise name for good.
// (d) Migration of stored data (migKeys): entries by their weight summary, else by their session; stores by the name they
//     keep, the exercise that lost its store gets its newest values back from the entries; records; Swap choices; kit days;
//     idempotent; the same through a stored state (app update) and through a backup import; an entry an older build writes
//     later is migrated on its own.
// Mutations must turn red: compact block in the old order, shoulder block in the old order, entries not told apart by their
// session, the lost store not rebuilt.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');
const clock=require('./clock'),TD='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const {longSim}=require('./fixtures/longsim.js');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(html,ls){const dom=new JSDOM(html||HTML,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;if(ls)Object.keys(ls).forEach(q=>w.localStorage.setItem(q,ls[q]));
  clock.jsdom(w,TD);w.scrollTo=()=>{};w.eval((html||HTML).match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz,d:w.document};}
const BS='Barbell back squat',BSS='Dumbbell Bulgarian split squat',LP='Leg press',PS='Assisted pistol squat';
const BAND='Band external rotation',SLD='Side-lying dumbbell external rotation',SLN='Side-lying external rotation, no weight',CAB='Cable external rotation';
const TIERS=[{pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,pike:0,tuck:5,lsit:0,hang:15},{pull:6,dips:10,push:20,expl:2,mu:0,hsw:20,hsf:0,pike:6,tuck:15,lsit:5,hang:30},
  {pull:14,dips:20,push:35,expl:8,mu:4,hsw:60,hsf:20,pike:12,tuck:30,lsit:20,hang:60,flSt:2,plSt:2}];
function prep(k,o){const D=k.D();Object.assign(D.profile,TIERS[o.tier==null?1:o.tier]);Object.assign(D,{focus:'bal',emph:o.emph||'bal',loc:o.loc||'g',onb:true,seenFocus:true,seenFav:true,logs:[],kickDays:[],short:false,
    fav:o.fav||[],start:o.start||'2026-11-02'});D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},o.sk||{});if(o.loc==='h')Object.keys(D.home).forEach(q=>D.home[q]=o.home!==false);
  if(o.goal)D.goal={k:o.goal,v:100,b:5,s:'2026-11-01',h:[]};k.today(TD);return D;}
const items=s=>s.blocks.reduce((a,b)=>a.concat(b.items,b.more||[]),[]);

/* (a) the invariant */
function invariant(html,small){const sig={};let builds=0;const note=(it,where)=>{if(!it||!it.k||!it.opts)return;const m=sig[it.k]=sig[it.k]||[];it.opts.forEach((o,i)=>{(m[i]=m[i]||{})[o.n]=where;});};
  const tiers=small?[1]:[0,1,2],emphs=small?['bal','lower']:['bal','lower','glutes','upper','core'];
  for(const tier of tiers)for(const emph of emphs)for(const sk of small?[{}]:[{},{hs:true,mu:true,ls:true,fl:true,pl:true}])for(const loc of ['g','h'])for(const goal of small?[null]:[null,'sq']){
    const {k}=boot(html),D=prep(k,{tier,emph,sk,loc,goal,fav:['Dumbbell lateral raises','Cable kickbacks']});
    for(const start of small?['2026-11-30']:['2026-11-30','2026-10-12','2026-08-31']){D.start=start;k.today(TD);
      for(const id of ['KA','KB','KC','CH','HO','SK','HK','DL','TE','RS']){let s;try{k.day().pick=id;s=k.S(id,k.ctx(TD));builds++;}catch(e){continue;}items(s).forEach(it=>note(it,id+(loc==='h'?'@home':'')));}}
    if(tier===1&&!goal){k.day().pick=null;for(const a of ['u','l','f']){k.day().ex=a;try{items(k.S('EX',k.ctx(TD))).forEach(it=>note(it,'EX'));builds++;}catch(e){}}delete k.day().ex;
      D.logs=[{d:'2026-11-28',id:'HO',t:'HO',rpe:6}];try{k.day().pick='HO';items(k.S('HO',k.ctx(TD))).forEach(it=>note(it,'HO legs first'));builds++;}catch(e){}D.logs=[];
      k.day().kit=true;D.kit=['b'];try{k.day().pick='KC';items(k.S('KC',k.ctx(TD))).forEach(it=>note(it,'KC kit'));builds++;}catch(e){}k.day().kit=false;}
    const cat=k.favCatalog();Object.keys(cat).forEach(n=>note(cat[n].it,'catalogue'));}
  const bad=[];Object.keys(sig).sort().forEach(key=>sig[key].forEach((m,i)=>{const ns=Object.keys(m);if(ns.length>1)bad.push(key+'#'+i+': '+ns.map(n=>n+' ('+m[n]+')').join(' | '));}));
  return {bad,builds,keys:Object.keys(sig).length};}
{const r=invariant();r.bad.forEach(m=>issue('(a) one index, two names: '+m));if(r.builds<2000)issue('(a) only '+r.builds+' sessions built');
  rep.push('(a) invariant: '+r.builds+' sessions, '+r.keys+' keys, '+r.bad.length+' with two names at one index');}

/* (b) the forms shown and the stores they read */
function shown(k,id,key){k.day().pick=id;const s=k.S(id,k.ctx(TD));let r=null;s.blocks.forEach(b=>b.items.forEach(it=>{if(it.k===key&&!r){const v=k.curVar(it,k.LOC());r={it,v,n:v>=0?it.opts[v].n:''};}}));return r;}
function forms(html){const out=[];const want=(lab,r,name,idx)=>{if(!r)out.push(lab+': exercise not in the session');else if(r.n!==name||r.v!==idx)out.push(lab+': shows "'+r.n+'" #'+r.v+', expected "'+name+'" #'+idx);};
  {const {k}=boot(html),D=prep(k,{tier:1});want('leg day',shown(k,'KC','l_sq'),BS,0);
    D.ex['l_sq#0']={r:8,w:80,d:'2026-11-28',hold:false,n:BS,s:[8,8,8]};
    for(const id of ['KA','KB','CH']){const a=shown(k,id,'l_sq');want('compact block '+id,a,BSS,1);if(a){const g=k.target(a.it,a.v);if(g.w)out.push('compact block '+id+': split squat target '+g.r+' × '+g.w+' kg from the back squat');}}
    const kc=shown(k,'KC','l_sq'),g=kc&&k.target(kc.it,kc.v);if(!g||g.w!==80)out.push('leg day: back squat target weight '+(g&&g.w)+', expected 80');
    want('shoulder block studio',shown(k,'KA','s_er'),CAB,3);want('shoulder block skill session',shown(k,'SK','s_er'),CAB,3);want('home session in the studio',shown(k,'HO','s_er'),BAND,0);}
  {const {k}=boot(html);prep(k,{tier:0});want('leg day basic',shown(k,'KC','l_sq'),LP,2);want('compact block basic',shown(k,'KA','l_sq'),PS,3);}
  {const {k}=boot(html),D=prep(k,{tier:1,loc:'h'});want('compact block at home',shown(k,'KA','l_sq'),PS,3);want('shoulder block at home',shown(k,'KA','s_er'),BAND,0);want('home session',shown(k,'HO','s_er'),BAND,0);
    D.logs=[{d:'2026-11-28',id:'HO',t:'HO',rpe:6}];want('home session legs first',shown(k,'HO','s_er'),BAND,0);D.logs=[];
    D.home.b=false;want('home session without a band',shown(k,'HO','s_er'),SLD,1);D.home.d=false;want('home session without band and dumbbells',shown(k,'HO','s_er'),SLN,2);
    want('shoulder block at home without band and dumbbells',shown(k,'KA','s_er'),SLN,2);}
  return out;}
{const f=forms();f.forEach(m=>issue('(b) '+m));rep.push('(b) shown forms and stores: '+(f.length?f.length+' issue(s)':'as before, the back squat weight stays with the back squat'));}

/* (c) simulated weeks: a store never changes its exercise */
{const {k}=boot(),D=prep(k,{tier:1,start:'2026-10-19'});D.kickDays=[2,5];const START='2026-10-19';k.today(START);const seen={};let n=0;
  longSim(k,42,START,'prog',7,ev=>{if(ev.type!=='day')return;Object.keys(D.ex).forEach(q=>{if(!/^(l_sq|s_er)#/.test(q))return;const nm=D.ex[q].n;n++;if(seen[q]&&seen[q]!==nm)issue('(c) store '+q+' changed from "'+seen[q]+'" to "'+nm+'" on '+ev.d);seen[q]=nm;});},{w0:()=>20});
  k.today(TD);const kinds=Object.keys(seen).map(q=>q+' '+seen[q]);if(!seen['l_sq#0']||!seen['l_sq#1'])issue('(c) the run never logged both squat forms: '+kinds.join(', '));
  if(seen['l_sq#0']&&seen['l_sq#0']!==BS)issue('(c) l_sq#0 holds '+seen['l_sq#0']);if(seen['l_sq#1']&&seen['l_sq#1']!==BSS)issue('(c) l_sq#1 holds '+seen['l_sq#1']);
  if(D.logs.some(l=>l.ex&&Object.keys(l.ex).some(q=>/(^|_)(c_sq|sh_er)#/.test(q))))issue('(c) a new entry carries an old key');
  rep.push('(c) 6 weeks: '+kinds.join(' · '));}

/* (d) migration */
function oldState(){return {v:3,onb:true,start:'2026-10-05',theme:'plain',profile:{pull:8,dips:10,push:20},focus:'bal',loc:'g',kickDays:[],
  logs:[
    {d:'2026-11-03',id:'KC',t:'Legs & full body',rpe:7,sum:BS+' 70 kg × 8',ex:{'c_sq#0':[8,70],'g_ht#0':[10,60]},exs:{'c_sq#0':[8,8,8]}},
    {d:'2026-11-05',id:'KA',t:'Pull & push',rpe:7,sum:'',ex:{'c_sq#0':[10,18],'sh_er#0':[12,10],'c_pu#0':[8,0]},exs:{'c_sq#0':[10,10,9],'sh_er#0':[12,12]}},
    {d:'2026-11-07',id:'KB',t:'Volume day',rpe:7,sum:'Lat pulldown 50 kg × 10',ex:{'c_sq#1':[6,65],'sh_er#1':[15,0]},exs:{'c_sq#1':[6,6,6]}},
    {d:'2026-11-08',id:'HO',t:'Home · upper body first',rpe:6,sum:'',ex:{'sh_er#0':[14,0],'sh_er#2':[13,0]}},
    {d:'2026-11-09',id:'SK',t:'Skill session',rpe:6,sum:'',ex:{'sh_er#2':[12,5]}},
    {d:'2026-11-10',id:'KC',t:'Legs & full body',rpe:7,sum:BS+' 80 kg × 7',ex:{'c_sq#0':[8,80]},exs:{'c_sq#0':[8,7,7]}},
    {d:'2026-11-11',id:'KC',t:'Legs & full body',rpe:7,sum:'',ex:{'c_sq#2':[10,120],'mx_c_sq#2':[12,0]}},
    {d:'2026-11-12',id:'EX',t:'Express · 30 min',rpe:7,xa:'l',sum:BSS+' 22 kg × 9, Barbell hip thrust 60 kg × 8',ex:{'c_sq#0':[9,22]}},
    {d:'2026-11-13',id:'EX',t:'Express · 30 min',rpe:7,xa:'f',sum:BS+' 75 kg × 8',ex:{'c_sq#0':[8,75]}},
    {d:'2026-11-14',id:'OW',t:'Own workout',rpe:6,sum:'',ex:{'sh_er#2':[15,0],'c_sq#3':[8,0]}},
    {d:'2026-11-15',id:'OW',t:'Own workout',rpe:6,sum:SLD+' 4 kg × 12',ex:{'sh_er#2':[12,4]}},
    {d:'2026-11-20',id:'KA',t:'Pull & push',rpe:7,sum:'',ex:{'c_sq#0':[10,20]},exs:{'c_sq#0':[10,10,10]},ws:{'c_sq#0':[18,20,20]}}],
  ex:{'c_sq#0':{r:10,w:20,d:'2026-11-20',hold:false,n:BSS,stall:1,s:[10,10]},'c_sq#1':{r:6,w:65,d:'2026-11-07',hold:false,n:BS,stall:0,s:[6,6,6]},'c_sq#2':{r:10,w:120,d:'2026-11-11',hold:false,n:LP,stall:0},
    'mx_c_sq#2':{r:12,w:0,d:'2026-11-11',hold:false,n:'Bodyweight squat'},'sh_er#0':{r:14,w:0,d:'2026-11-08',hold:false,n:BAND},'sh_er#1':{r:15,w:0,d:'2026-11-07',hold:false,n:BAND},
    'sh_er#2':{r:12,w:4,d:'2026-11-15',hold:false,n:SLD},'g_ht#0':{r:10,w:60,d:'2026-11-03',hold:false,n:'Barbell hip thrust'}},
  pr:{'c_sq#0':{sc:80008,r:8,w:80,d:'2026-11-10',n:BS},'c_sq#2':{sc:120010,r:10,w:120,d:'2026-11-11',n:LP},'sh_er#0':{sc:10012,r:12,w:10,d:'2026-11-05',n:CAB},'g_ht#0':{sc:60010,r:10,w:60,d:'2026-11-03',n:'Barbell hip thrust'}},
  vr:{'g|c_sq':1,'h|sh_er':1,'m|mx_c_sq':1,'g|g_ht':1},kitD:{c_sq:'2026-11-11',sh_er:'2026-11-02',b_pu:'2026-11-01'}};}
const canon=v=>JSON.stringify(v,(q,x)=>x&&typeof x==='object'&&!Array.isArray(x)?Object.keys(x).sort().reduce((o,z)=>(o[z]=x[z],o),{}):x);
function checkMig(st,lab){const out=[],L=st.logs,by=d=>L.find(l=>l.d===d),keys=l=>Object.keys(l.ex).sort().join(',');
  const want=(d,exp,why)=>{const l=by(d);if(!l)return out.push(lab+' entry '+d+' missing');if(keys(l)!==exp.split(',').sort().join(','))out.push(lab+' entry '+d+' ('+why+'): '+keys(l)+', expected '+exp);};
  want('2026-11-03','l_sq#0,g_ht#0','leg day, summary names the back squat');want('2026-11-05','l_sq#1,s_er#3,c_pu#0','compact block and studio shoulder block');
  want('2026-11-07','l_sq#0,s_er#0','compact block swapped to the back squat, band');want('2026-11-08','s_er#0,s_er#2','home session keeps its indices');
  want('2026-11-09','s_er#1','skill session, side-lying dumbbell');want('2026-11-10','l_sq#0','leg day');want('2026-11-11','l_sq#2,mx_l_sq#2','leg press and Field kit copy');
  want('2026-11-12','l_sq#1','Express, summary names the split squat');want('2026-11-13','l_sq#0','Express, summary names the back squat');
  want('2026-11-14','s_er#2,l_sq#3','own workout without weight');want('2026-11-15','s_er#1','own workout with weight');want('2026-11-20','l_sq#1','compact block');
  const l20=by('2026-11-20');if(l20&&(canon(l20.exs)!==canon({'l_sq#1':[10,10,10]})||canon(l20.ws)!==canon({'l_sq#1':[18,20,20]})))out.push(lab+' sets and set weights of 20.11. did not move together: '+canon(l20.exs)+' '+canon(l20.ws));
  if(L.some(l=>['ex','exs','ws'].some(f=>l[f]&&Object.keys(l[f]).some(q=>/(^|_)(c_sq|sh_er)#/.test(q)))))out.push(lab+' an entry still carries an old key');
  const E=st.ex,eq=(q,o)=>{const e=E[q];if(!e)return out.push(lab+' store '+q+' missing');Object.keys(o).forEach(f=>{if(canon(e[f])!==canon(o[f]))out.push(lab+' store '+q+'.'+f+' = '+canon(e[f])+', expected '+canon(o[f]));});};
  eq('l_sq#1',{r:10,w:20,d:'2026-11-20',n:BSS,stall:1,s:[10,10]});               /* the split squat keeps what it logged last */
  eq('l_sq#0',{r:8,w:75,d:'2026-11-13',n:BS,stall:0});                           /* the back squat gets its newest entry back */
  eq('l_sq#2',{r:10,w:120,n:LP});eq('mx_l_sq#2',{n:'Bodyweight squat'});eq('s_er#0',{r:14,w:0,d:'2026-11-08',n:BAND});eq('s_er#1',{r:12,w:4,d:'2026-11-15',n:SLD});
  eq('s_er#3',{r:12,w:10,d:'2026-11-05',n:CAB});eq('s_er#2',{r:15,w:0,d:'2026-11-14',n:SLN});eq('g_ht#0',{r:10,w:60});
  if(Object.keys(E).some(q=>/(^|_)(c_sq|sh_er)#/.test(q)))out.push(lab+' a store still has an old key: '+Object.keys(E).join(','));
  const R=st.pr,rq=(q,sc,n)=>{const e=R[q];if(!e||e.sc!==sc||e.n!==n)out.push(lab+' record '+q+' = '+canon(e)+', expected '+sc+' '+n);};
  rq('l_sq#0',80008,BS);rq('l_sq#1',22009,BSS);rq('l_sq#2',120010,LP);rq('s_er#3',10012,CAB);rq('s_er#1',5012,SLD);rq('g_ht#0',60010,'Barbell hip thrust');
  if(Object.keys(R).some(q=>/(^|_)(c_sq|sh_er)#/.test(q)))out.push(lab+' a record still has an old key');
  if(canon(st.vr)!==canon({'m|mx_l_sq':1,'g|g_ht':1}))out.push(lab+' Swap choices: '+canon(st.vr));
  if(canon(st.kitD)!==canon({l_sq:'2026-11-11',s_er:'2026-11-02',b_pu:'2026-11-01'}))out.push(lab+' kit days: '+canon(st.kitD));
  return out;}
function migration(html){const out=[];
  {const {k}=boot(html),st=oldState(),n=k.migKeys(st);if(!n)out.push('direct: nothing migrated');checkMig(st,'direct').forEach(m=>out.push(m));
    const snap=canon(st),n2=k.migKeys(st);if(n2||canon(st)!==snap)out.push('direct: second run changed the state ('+n2+')');
    /* an older build writes one more entry under the old key: only that entry moves */
    st.logs.push({d:'2026-11-25',id:'KA',t:'Pull & push',rpe:7,sum:'',ex:{'c_sq#0':[9,22]},exs:{'c_sq#0':[9,9,9]}});st.ex['c_sq#0']={r:9,w:22,d:'2026-11-25',hold:false,n:BSS,stall:0,s:[9,9,9]};
    k.migKeys(st);const l=st.logs[st.logs.length-1];if(!l.ex['l_sq#1']||l.ex['c_sq#0'])out.push('late entry: '+canon(l.ex));if(!st.ex['l_sq#1']||st.ex['l_sq#1'].d!=='2026-11-25'||st.ex['l_sq#0'].w!==75)out.push('late entry: stores '+canon(st.ex['l_sq#1'])+' / '+canon(st.ex['l_sq#0']));}
  {const x=boot(html,{kz_app_v3:JSON.stringify(oldState())}),D=x.k.D();checkMig(D,'app update').forEach(m=>out.push(m));
    const stored=JSON.parse(x.w.localStorage.getItem('kz_app_v3'));if(/"(mx_)?(c_sq|sh_er)#/.test(JSON.stringify(stored)))out.push('app update: the stored state still has old keys');
    const y=boot(html,{kz_app_v3:JSON.stringify(stored)});if(canon(y.k.D().logs)!==canon(stored.logs)||canon(y.k.D().ex)!==canon(stored.ex))out.push('app update: second start changed the state');}
  {const {k}=boot(html),b=k.cleanImport(oldState());checkMig(b,'import').forEach(m=>out.push(m));const b2=k.cleanImport(JSON.parse(JSON.stringify(b)));
    if(canon(b2.logs)!==canon(b.logs)||canon(b2.ex)!==canon(b.ex)||canon(b2.pr)!==canon(b.pr)||canon(b2.vr)!==canon(b.vr))out.push('import: second import changed the state');
    /* a Swap choice with an unambiguous index stays */
    const o2=oldState();o2.vr={'g|c_sq':2};const b3=k.cleanImport(o2);if(canon(b3.vr)!==canon({'g|l_sq':2}))out.push('import: Swap choice leg press '+canon(b3.vr));}
  return out;}
{const m=migration();m.forEach(x=>issue('(d) '+x));rep.push('(d) migration: '+(m.length?m.length+' issue(s)':'entries, stores, records, Swap choices and kit days moved; idempotent; app update and import alike'));}

// 4 mutations: each must turn the check red
const M=[
  ['compact block in the old order','["Barbell back squat|g|w","Dumbbell Bulgarian split squat|g|w","Leg press|g|w","Assisted pistol squat"],"more weight","3",[3,1]);it.def=function(){return lvl()===0?3:1;};','["Dumbbell Bulgarian split squat|g|w","Barbell back squat|g|w","Leg press|g|w","Assisted pistol squat"],"more weight","3",[3,0]);',h=>invariant(h,1).bad.concat(forms(h))],
  ['shoulder block in the old order','["Band external rotation|b","Side-lying dumbbell external rotation|d|w","Side-lying external rotation, no weight","Cable external rotation|g|w"],"more weight","2");it.def=function(){return 3;};','["Cable external rotation|g|w","Band external rotation|b","Side-lying dumbbell external rotation|d|w"],"more weight","2");',h=>invariant(h,1).bad],
  ['entries not told apart by their session','j=e>=0?e:(l&&own(M.std,l.id)?i:alt());','j=e>=0?e:alt();',h=>migration(h)],
  ['the lost store is not rebuilt','if(c){var X=st.ex&&typeof st.ex==="object"?st.ex:null','if(0){var X=st.ex&&typeof st.ex==="object"?st.ex:null',h=>migration(h)]];
M.forEach(([tag,a,b,f])=>{if(!HTML.includes(a)){issue('mutation '+tag+': code not found');return;}let red=[];try{red=f(HTML.replace(a,b));}catch(e){red=['error '+e.message];}
  rep.push('mutation "'+tag+'": '+(red.length?'red ('+String(red[0]).slice(0,110)+')':'GREEN'));if(!red.length)issue('mutation "'+tag+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
