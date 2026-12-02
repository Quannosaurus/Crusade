// @name duration-and-peaks
// A-093 (follow-up of the A-087 probe): (F-1) every planned strength unit in the studio lasts 60–90 min, also without
// favourites and without an emphasis block – the base fill in design() has a fixed order (a round in a main circuit with band
// room, Core Blitz while core has room, Shoulder stability full, arms and shoulders, accessory rounds); (F-2) the 7-day peaks
// stay under the limit also with favourites and fixed load items: core = its upper limit, emphasis/goal + 2, the others + 4
// (control station 01.12.2026). The four A-087 profiles (Captain Strength & skills + muscle-up + kickboxing Tue/Thu, Partner
// Legs & glutes with the favourites Barbell hip thrust + Cable kickbacks, Runner, Beginner "Just starting") follow the
// recommendation for 4 weeks of history + 12 weeks (shared run tests/fixtures/peaks.js, course of t49). Measured: every
// planned KA/KB/KC/CH/HO (not Limited time, Tired, Hold, deload, comeback, taper; Express has its own id) 60–90 min; every
// 7-day sum of the logged sets ≤ the limit, over it only with a floor note (60 min, 2 sets, legs + hinge 10, leg session 6).
// Units: the reproduction of A-087 (Beginner on its own, KA under 60 without the base fill), the fill keeps band room and
// adds nothing twice, pkLim core = upper limit. Mutations must turn red: "fill step off", "peakGuard skips favourites",
// "fixed load items not counted", "core limit + 4 instead of the upper limit", A-088 (D-10) "favourite leaves" (a favourite is
// never left out for a peak and keeps ≥ 2 sets; the notes "band floor" (D-09) and "favourite" count as floors).
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const PK=require('./fixtures/peaks.js');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(html){const dom=new JSDOM(html||HTML,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};const errs=[];
  w.addEventListener('error',e=>errs.push(e.message));w.eval((html||HTML).match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz,errs};}
const START='2026-08-10',DAYS=112,HIST=28;
/* the measurement of one profile: sessions out of 60–90 (after the history) and peaks over the limit without a floor note */
function measure(k,p,days){const r=PK.run(k,p,START,days||DAYS),bad=[],notes=[];
  r.ses.forEach(e=>{if(e.i<HIST||!PK.STRU.includes(e.id)||e.flags)return;if(e.min<60||e.min>90)bad.push(e.d+' '+e.id+' '+e.min+' min');});
  const pk=PK.peaks(r,START),over=pk.filter(x=>!x.floor.length);pk.filter(x=>x.floor.length).forEach(x=>notes.push(x.d+' '+x.q+' '+x.sum+'/'+x.lim+' floor: '+x.floor.join('; ')));
  const fav=[];r.ses.forEach(e=>{if(e.fav&&e.fav.length)fav.push(e.d+' '+e.id+' '+e.fav.join(', '));});/* A-088 (D-10) */
  /* A-088: every note "2 sets" / "favourite" must be true, also where the logged 7-day sum stayed under the limit */
  r.ses.forEach(e=>{if(e.pkbad)Object.keys(e.pkbad).forEach(q=>over.push({d:e.d,q,sum:'note '+e.pkx[q],lim:'not true',parts:e.pkbad[q].join(', ')}));});
  return {r,bad,over,notes,fav};}

// 1 the four profiles, 4 weeks of history + 12 weeks
const RES={};
Object.keys(PK.PROF).forEach(n=>{const {k,errs}=boot(),m=measure(k,PK.PROF[n]);RES[n]=m;
  const st=m.r.ses.filter(e=>e.i>=HIST&&PK.STRU.includes(e.id)&&!e.flags),mins=st.map(e=>e.min);
  rep.push(n+': '+st.length+' planned strength units '+Math.min(...mins)+'–'+Math.max(...mins)+' min, '+m.r.ses.filter(e=>e.flags).length+' with a flag, peaks over the limit '+m.over.length+', floor notes '+m.notes.length);
  m.bad.forEach(b=>issue(n+' '+b+' (60–90 by design)'));
  m.over.forEach(x=>issue(n+' '+x.d+' '+x.q+' '+x.sum+' sets in 7 days > '+x.lim+' ('+x.parts+')'));
  m.notes.forEach(t=>rep.push('  note: '+n+' '+t));m.fav.forEach(t=>issue(n+' favourite left out / under 2 sets: '+t));
  if(errs.length)issue(n+' JS errors '+errs.join('; '));});

// 2 the A-087 case: Beginner, Pull & push (KA) of 21.11. – now ≥ 60 min; the units the base fill touched keep band room
{const m=RES.Beginner,e=m.r.ses.find(x=>x.d==='2026-11-21');
 rep.push('Beginner 21.11.: '+(e?e.id+' '+e.min+' min':'no strength session')+' (A-087: KA 52 min)');if(e&&PK.STRU.includes(e.id)&&e.min<60)issue('Beginner 21.11. '+e.id+' still '+e.min+' min');
 let fil=0;Object.keys(RES).forEach(n=>RES[n].r.ses.forEach(x=>x.s.blocks.forEach(b=>{if(b.fil)fil++;})));
 rep.push('base fill blocks in the runs: '+fil);}

// 3 units: pkLim core = the upper limit, the others + 2 / + 4; the fill steps add nothing twice and stay inside the band
{const {k,errs}=boot(),D=PK.setup(k,PK.PROF.Beginner,START);k.today('2026-09-01');
 PK.V.forEach(q=>{const hi=k.vBand(q)[1],hot=k.vHot(q),want=q==='core'?hi-(hot&&k.accNow()==='vol'?2:0):hi-(hot&&k.accNow()==='vol'?2:0)+(hot?2:4);if(k.pkLim(q)!==want)issue('pkLim '+q+' '+k.pkLim(q)+' (expected '+want+')');});
 /* a bare Pull & push of the Beginner under 60 min: the fill brings it to 60 with pattern-free work only, nothing twice */
 D.logs=[{d:'2026-08-20',id:'KA',t:'KA',rpe:6,vs:{pull:0,push:0,legs:0,hinge:0,core:0}},{d:'2026-08-27',id:'KB',t:'KB',rpe:6,vs:{pull:6,push:9,legs:8,hinge:11,core:10}},{d:'2026-08-29',id:'KC',t:'KC',rpe:6,vs:{pull:3,push:3,legs:8,hinge:6,core:8}}];
 const c=k.ctx('2026-09-01'),s=k.S('KA',c),v=k.volSets(s,c,'KA'),u=k.vs7('2026-09-01');
 rep.push('unit Beginner KA: '+s.min+' min, blocks '+s.blocks.map(b=>b.name+(b.fil?'*':'')).join(' · '));
 if(s.min<60||s.min>90)issue('unit Beginner KA '+s.min+' min');
 const names={},funs={};s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(it.gone)return;const q=k.curVar(it,k.LOC());if(q<0)return;const n=it.opts[q].n,f=k.funOf(n);
   if(!it.test&&names[n])issue('unit: '+n+' twice');names[n]=1;if(f&&funs[f]&&b.fil)issue('unit: function '+f+' twice (base fill)');if(f)funs[f]=1;});});
 s.blocks.filter(b=>b.fil).forEach(b=>b.items.forEach(it=>{if(k.itPat(it))issue('base fill brought pattern work '+it.k);}));
 if(errs.length)issue('unit JS errors '+errs.join('; '));}

// 3b fixed load items count: with yesterday's pull sets from 0 to 20, today's Muscle-up day (KA, muscle-up skill block) and
// Skill Trial (CH, Muscle-Up EMOM) of the Captain keep the 7 days ≤ the limit – counted here on their own (sets of every
// pattern exercise, the fixed items by their load fp/fv), so a design that leaves the fixed items out goes over
function unitFp(html){const {k,errs}=boot(html),D=PK.setup(k,PK.PROF.Captain,'2026-08-01'),TD='2026-09-01',out=[],notes=[];let n=0;
  for(let x=0;x<=20;x++)for(const id of ['KA','CH']){D.logs=[{d:'2026-08-10',id:'KB',t:'KB',rpe:6,vs:{pull:4,push:4,legs:0,hinge:0,core:0}},{d:'2026-08-31',id:'KB',t:'KB',rpe:6,vs:{pull:x,push:0,legs:0,hinge:0,core:0}}];
    k.today(TD);const c=k.ctx(TD),s=k.S(id,c),loc=k.LOC();let own=0,fx=0;s.blocks.forEach(b=>b.items.forEach(it=>{if(it.gone)return;const v=k.curVar(it,loc);if(v<0)return;
      if(it.f&&it.fp){if(it.fp==='pull'){own+=it.fv||1;fx++;}return;}if(k.itPat(it,v)==='pull')own+=k.setsOf(it,b,c,id);}));if(fx)n++;
    const lim=k.vBand('pull')[1]+(k.vHot('pull')?2:4);if(x+own>lim&&s.pkx&&PK.FLOORS.concat(['band floor']).includes(s.pkx.pull))notes.push(id+' '+x+'+'+own+' '+s.pkx.pull);else if(x+own>lim)out.push(id+' yesterday '+x+' + today '+own+' > '+lim+(s.pkx?' '+JSON.stringify(s.pkx):'')+(process.env.DBG?' '+s.blocks.map(b=>b.name+':'+b.items.filter(i=>!i.gone&&k.curVar(i,loc)>=0).map(i=>(i.k||'f')+(i.f?'(f'+(i.fv||'')+')':'')+'x'+k.setsOf(i,b,c,id)).join('/')).join(' | '):''));}
  if(!n)out.push('no session with a fixed pull load item');if(errs.length)out.push('JS errors '+errs.join('; '));out.notes=notes;return out;}
/* a session that cannot go lower without breaking another pattern's band floor (A-059, ⅔ doctrine) says so: noted, not failed
   (only with 16 or more pull sets in one session yesterday, which no plan builds) */
{const u=unitFp();u.forEach(m=>issue('fixed load: '+m));rep.push('fixed load items: Captain KA/CH × yesterday 0–20 pull sets, '+(u.length?u.length+' over':'all ≤ the limit')+(u.notes.length?', noted by a floor: '+u.notes.join(', '):''));}

// 3c A-088 (D-10/D-09): Partner (favourites Barbell hip thrust + Cable kickbacks) with 0–24 hinge sets in the last days: no
// favourite leaves for a peak, a favourite outside a circuit keeps ≥ 2 sets; a 7-day hinge sum over the limit only with a true
// floor note (a note "favourite" or "2 sets" is checked: no other single hinge exercise and no favourite outside a circuit
// keeps more than 2 sets)
function unitFav(html){const {k,errs}=boot(html),D=PK.setup(k,PK.PROF.Partner,'2026-08-01'),TD='2026-09-01',out=[],notes=[];let favs=0;
  for(let x=0;x<=24;x+=3)for(const id of ['KA','KB','KC']){D.logs=[{d:'2026-08-10',id:'KB',t:'KB',rpe:6,vs:{pull:4,push:4,legs:2,hinge:4,core:0}},{d:'2026-08-30',id:'KC',t:'KC',rpe:6,vs:{pull:0,push:0,legs:4,hinge:Math.floor(x/2),core:0}},{d:'2026-08-31',id:'KA',t:'KA',rpe:6,vs:{pull:0,push:0,legs:0,hinge:Math.ceil(x/2),core:0}}];
    k.today(TD);const c=k.ctx(TD),s=k.S(id,c),fo=PK.favOut(k,s,TD,id),cl=PK.claim(k,s,TD,id),own=k.volSets(s,c,id).hinge,lim=k.pkLim('hinge');
    s.blocks.forEach(b=>b.items.forEach(it=>{if(k.isFavIt(it)&&!it.gone&&k.curVar(it,k.LOC())>=0)favs++;}));
    fo.forEach(f=>out.push(id+' hinge '+x+': favourite '+f));
    if(x+own>lim){const n=s.pkx&&s.pkx.hinge;if(n&&PK.FLOORS.includes(n)&&!cl.hinge)notes.push(id+' '+x+'+'+own+' '+n);else out.push(id+' yesterday '+x+' + today '+own+' > '+lim+(n?' note '+n+(cl.hinge?' (not true: '+cl.hinge.join(', ')+')':''):''));}}
  if(!favs)out.push('no favourite in the units');if(errs.length)out.push('JS errors '+errs.join('; '));out.notes=notes;return out;}
{const u=unitFav();u.forEach(m=>issue('favourites: '+m));rep.push('favourites (D-10): Partner KA/KB/KC × 0–24 hinge sets, '+(u.length?u.length+' issue(s)':'every favourite in with ≥ 2 sets, sums ≤ the limit')+(u.notes.length?', noted: '+u.notes.join(', '):''));}
/* the A-087 unit of section 3 on its own (bare Beginner Pull & push): the fill brings it to 60 */
function unitKA(html){const {k}=boot(html),D=PK.setup(k,PK.PROF.Beginner,START);k.today('2026-09-01');
  D.logs=[{d:'2026-08-20',id:'KA',t:'KA',rpe:6,vs:{pull:0,push:0,legs:0,hinge:0,core:0}},{d:'2026-08-27',id:'KB',t:'KB',rpe:6,vs:{pull:6,push:9,legs:8,hinge:11,core:10}},{d:'2026-08-29',id:'KC',t:'KC',rpe:6,vs:{pull:3,push:3,legs:8,hinge:6,core:8}}];
  return k.S('KA',k.ctx('2026-09-01')).min;}

// 4 mutations: each must turn the check red
const M=[
  ['fill step off','function fillSteps(s,c,id,cap){var u=cap._u,loc=LOC();','function fillSteps(s,c,id,cap){return [];var u=cap._u,loc=LOC();',['Beginner'],'dur'],/* A-088: the refill of peakGuard uses the same steps, so the steps go off */
  ['peakGuard skips favourites','var fv0=isFavIt(it);if(!vis(it)||','var fv0=isFavIt(it);if(fv0||!vis(it)||',['Partner'],'peak'],
  ['fixed load items not counted','if(fp){t[fp]+=it.fv||1;return;}','if(fp)return;',[],'unit'],
  ['core limit + 4 instead of the upper limit','return p==="core"?hi:hi+(hot?2:4);','return hi+(hot?2:4);',['Beginner','Runner'],'peak'],
  ['favourite leaves','var x=C[j],n0=setsOf(x.it,x.b,c,id),t0=x.it.ts;if(x.fav)continue;','var x=C[j],n0=setsOf(x.it,x.b,c,id),t0=x.it.ts;',['Partner'],'fav']];
M.forEach(([tag,a,b,profs,kind])=>{if(!HTML.includes(a)){issue('mutation '+tag+': code not found');return;}const h=HTML.replace(a,b);let red=0;const why=[];
  if(kind==='unit'){const u=unitFp(h);red=u.length;if(red)why.push(u[0]);}
  if(kind==='dur'){const m=unitKA(h);if(m<60){red++;why.push('unit Beginner KA '+m+' min');}}
  if(kind==='peak'||kind==='fav'){const u=unitFav(h);if(u.length){red+=u.length;why.push('unit '+u[0]);}}
  for(const n of profs){const {k}=boot(h),m=measure(k,PK.PROF[n]);const x=kind==='dur'?m.bad.length:(kind==='fav'?m.fav.length:m.over.length);if(kind==='fav'&&x){why.push(n+' '+m.fav[0]);red+=x;break;}red+=x;if(x)why.push(n+' '+(kind==='dur'?m.bad[0]:m.over[0].d+' '+m.over[0].q+' '+m.over[0].sum+'/'+m.over[0].lim));if(red)break;}
  rep.push('mutation "'+tag+'": '+(red?'red ('+why.join('; ')+')':'GREEN'));if(!red)issue('mutation "'+tag+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
