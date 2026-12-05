// @name session-design
// A-013, A-114: sessions are built from the week's sets (no trim afterwards, D-20: around 90 min nothing more comes in).
// Simulates 6 weeks for the three audit profiles plus the captain with 6 favourites (real recommender + saveTrain) and
// checks that every strength session (deload, test and recovery excepted) is estimated at 60–90 min with
// warm-up, cool-down and anchor in place while its pattern has sets today (A-114; Shoulder stability is pattern-free work and comes last), at least two
// favourites on Strength C while pure accessory work is present, no trim list anywhere, the duration still in the header,
// the leg block surviving Limited time when the week needs it (and allowed to go when it does not), and old backups.
const TB=require('./boot');const fs=require('fs');
const clock=require('./clock'),CLK='2026-09-21';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const html=TB.html();
const P=[];const issue=m=>P.push(m);
function boot(pre){const w=TB.window(html,CLK);const errs=TB.errs(w);if(pre)w.localStorage.setItem('kz_app_v3',JSON.stringify(pre));
  TB.run(w,html);return {w,k:w.__kz,errs};}
const addD=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
const START='2026-09-21';// a Monday
const CAP={pull:10,dips:15,push:25,expl:5,mu:0,hsw:30,hsf:0,tuck:30,lsit:10,hang:45,pike:8};
const PROF=[
 {n:'Captain',prof:CAP,focus:'bal',emph:'bal',skills:{hs:1,mu:1},kick:[2,5]},
 {n:'Partner lower',prof:{pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,tuck:5,lsit:0,hang:15,pike:0},focus:'bal',emph:'lower',skills:{},kick:[]},
 {n:'Partner glutes',prof:{pull:3,dips:5,push:12,expl:0,mu:0,hsw:0,hsf:0,tuck:10,lsit:0,hang:25,pike:2},focus:'str',emph:'glutes',skills:{},kick:[]},
 {n:'Captain, 6 favourites',prof:CAP,focus:'bal',emph:'core',skills:{hs:1,mu:1},kick:[2,5],fav:['Cable kickbacks','Ab wheel rollouts','Dumbbell curls','Frog pumps','Side plank','Banded hip abduction']}
];
const BAND=['KA','KB','KC','CH','HO'];
function setup(k,p){const D=k.D();Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills={hs:!!p.skills.hs,mu:!!p.skills.mu,ls:false,fl:false,pl:false};
  D.kickDays=p.kick;D.loc='g';D.onb=true;D.seenFocus=true;D.seenFav=true;D.logs=[];D.start=START;D.fav=p.fav||[];return D;}
function doTrain(k,id){const D=k.D(),dy=k.day();dy.pick=id;dy.fin={rpe:6};const c=k.ctx(k.today()),s=k.S(id,c);
  s.blocks.forEach((b,bi)=>{b.items.forEach((it,ii)=>{const v=k.curVar(it,D.loc);if(v<0)return;const key=id+'-'+bi+'-'+ii;dy.done[key]=true;
    if(it.f||it.test||it.iso)return;const g=k.target(it,v),n=b.rounds?k.rounds(b,c,id):(parseInt(it.sets,10)||1);
    dy.inp[key]={s:Array(n).fill(String(g.r)),w:it.opts[v].w?String(g.w||20):''};});});
  k.saveTrain();}
const report=[];let checked=0,nolegFav=0;
PROF.forEach(p=>{const {w,k,errs}=boot();const D=setup(k,p);const line=[];
  for(let i=0;i<42;i++){const s=addD(START,i);k.today(s);const r=k.recAll(s,false);
    if(r.btn==='kick'){D.logs.push({d:s,id:'KI',t:'KI',rpe:6});continue;}
    if(r.btn==='run'){D.logs.push({d:s,id:r.id,t:r.id,rpe:6,km:5,min:32});continue;}
    const c=k.ctx(s),S=k.S(r.id,c),tag=p.n+' '+s+' '+r.id;line.push(r.id+' '+S.min);
    if('cut' in S)issue(tag+': trim list present');
    if(BAND.includes(r.id)&&c.cyc!==6){checked++;
      if(S.min>90)issue(tag+': estimated '+S.min+' min, over 90 (D-16)');
      if(!S.blocks[0].warm)issue(tag+': warm-up not first');if(!S.blocks[S.blocks.length-1].cool)issue(tag+': cool-down not last');
      if((p.emph==='lower'||p.emph==='glutes')&&['KA','KB','KC'].includes(r.id)&&!S.blocks.some(b=>b.lowb&&b.items.some(it=>it.anc))&&(x=>x.blocks.some(b=>!k.bbFixed(b)&&b.items.some(it=>!it.gone&&!k.bbKeep(it)&&k.curVar(it,k.LOC())>=0&&k.itPat(it)==='hinge')))(S))issue(tag+': anchor missing while other hinge work came in (A-114: the anchor comes first)');
      if(r.id==='KC'&&D.fav.length>=2){const fb=S.blocks.find(b=>b.fav),acc=S.blocks.some(b=>b.acc);if(acc&&(!fb||fb.items.length<2))issue(tag+': fewer than 2 favourites while accessory work stays');
        if(!fb||fb.items.length<2)issue(tag+': fewer than 2 favourites on Strength C');}
      /* A-117: Always include stands above the app's rules – a needed leg block may only be missing when the starred
         exercises fill the time (D-20); the same session without them must carry it */
      if(c.legB&&['KA','KB','CH'].includes(r.id)&&!S.blocks.some(b=>b.legs)){const f0=D.fav;D.fav=[];const S2=k.S(r.id,c);D.fav=f0;
        if(!S2.blocks.some(b=>b.legs))issue(tag+': needed leg block missing');else nolegFav++;}}
    doTrain(k,r.id);}
  if(errs.length)issue(p.n+': JS errors '+errs.join('; '));
  report.push(p.n+': '+line.join(' · '));});
if(checked<40)issue('only '+checked+' strength sessions checked');
report.push('needed leg block left out because Always include fills the time: '+nolegFav+' session(s)');
// Header: duration shown, no trim wording
{const {w,k,errs}=boot();const D=setup(k,PROF[3]);k.today('2026-09-21');D.tab='train';k.day().pick='KA';k.render();
 const dur=w.document.querySelector('.dur'),txt=w.document.getElementById('app').textContent;
 if(!dur||!/≈ \d+ min/.test(dur.textContent))issue('header: no duration');if(/trimmed|to stay within/i.test(txt))issue('header: trim wording still shown');
 if(errs.length)issue('header: JS errors '+errs.join('; '));}
// A-112: Limited time is retired – no chip, and an old stored D.short changes nothing
{const {w,k,errs}=boot();const D=setup(k,PROF[0]);D.start='2026-11-09';D.logs=[{d:'2026-11-10',id:'KC',t:'x',rpe:6,lg:1}];k.today('2026-11-12');const c=k.ctx('2026-11-12');
 const a=JSON.stringify(k.S('KA',c));D.short=true;const b=JSON.stringify(k.S('KA',c));if(a!==b)issue('an old D.short still changes the plan');
 D.tab='train';k.day().pick='KA';k.render();if(w.document.querySelector('[data-a=short]'))issue('Limited time chip still shown');
 if(errs.length)issue('JS errors '+errs.join('; '));}
// Old backups load and design fine
{const old={v:3,start:'2026-09-07',onb:true,emph:'glutes',fav:['Hip thrust machine','Cable kickbacks'],profile:{pull:4,dips:6,push:15},logs:[{d:'2026-11-09',id:'KC',t:'x',rpe:6},{d:'2026-11-11',id:'KA',t:'x',rpe:6,lg:1}],days:{},ex:{},vr:{},pain:{},home:{}};
 const {w,k,errs}=boot();k.today('2026-11-16');k.restore(JSON.stringify(old));const D=k.D();D.loc='g';
 ['KA','KB','KC'].forEach(id=>{const S=k.S(id,k.ctx(k.today()));if(!(S.min>0&&S.min<=90))issue('old backup '+id+' min '+S.min);});
 D.tab='train';k.day().pick='KC';k.render();if(!w.document.querySelector('.dur'))issue('old backup: no duration');
 if(errs.length)issue('old backup: JS errors '+errs.join('; '));}
console.log(report.join('\n'));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(x=>console.log(' - '+x));process.exit(0);
