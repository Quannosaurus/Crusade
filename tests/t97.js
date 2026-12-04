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
// (d) retired by A-113 (the key migration of old data, migKeys, is gone with the other old-data paths).
// Mutations must turn red: compact block in the old order, shoulder block in the old order.
const fs=require('fs'),path=require('path');
const TB=require('./boot');const clock=require('./clock'),TD='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=TB.html();
const {longSim}=require('./fixtures/longsim.js');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(html,ls){const w=TB.window(html||HTML,TD,{ls});
  TB.run(w,html||HTML);return {w,k:w.__kz,d:w.document};}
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

// 4 mutations: each must turn the check red
const M=[
  ['compact block in the old order','["Barbell back squat|g|w","Dumbbell Bulgarian split squat|g|w","Leg press|g|w","Assisted pistol squat"],"more weight","3",[3,1]);it.def=function(){return lvl()===0?3:1;};','["Dumbbell Bulgarian split squat|g|w","Barbell back squat|g|w","Leg press|g|w","Assisted pistol squat"],"more weight","3",[3,0]);',h=>invariant(h,1).bad.concat(forms(h))],
  ['shoulder block in the old order','["Band external rotation|b","Side-lying dumbbell external rotation|d|w","Side-lying external rotation, no weight","Cable external rotation|g|w"],"more weight","2");it.def=function(){return 3;};','["Cable external rotation|g|w","Band external rotation|b","Side-lying dumbbell external rotation|d|w"],"more weight","2");',h=>invariant(h,1).bad]];
M.forEach(([tag,a,b,f])=>{if(!HTML.includes(a)){issue('mutation '+tag+': code not found');return;}let red=[];try{red=f(HTML.replace(a,b));}catch(e){red=['error '+e.message];}
  rep.push('mutation "'+tag+'": '+(red.length?'red ('+String(red[0]).slice(0,110)+')':'GREEN'));if(!red.length)issue('mutation "'+tag+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
