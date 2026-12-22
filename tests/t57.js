// @name run-seasons
// A-112 (A-044 slimmed): no run seasons. The easy run is 25 % of the 4-week mean (with the old fixed distance as floor; A-115:
// no 8/12 km cap), the
// long run grows 10 % after a run rated easy up to 110 % of the longest run of the last 30 days (D-25, A-121), the 130 % week guard stays, at most 1 of 3 runs hard; tempo hint from the own best times (text only);
// "Just starting" keeps 4 weeks of easy runs; run goals up to 42 km stay in the goal chain. No new field.
const TB=require('./boot');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-11-16';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const html=TB.html();
const {longSim}=require('./fixtures/longsim.js');const PROF=require('./fixtures/profiles.json');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(){const w=TB.window(html,CLK);TB.run(w,html);return {w,k:w.__kz,d:w.document};}
const START='2026-01-05';const addD=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
/* state in training week wk: one strength log per week, runs per week (easy 8, 8, long 12; o.re/o.rh change them) */
function setup(k,wk,o){o=o||{};const D=k.D();Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',focus:o.focus||'run',emph:'bal',kickDays:[],logs:[],start:START,goal:null,fav:[],pr:{},runKm:o.runKm||12,runI:o.runI||5});
  delete D.easy;delete D.startP;if(o.startP)D.startP=o.startP;D.days={};
  for(let w=0;w<wk-1;w++){const a=addD(START,w*7);D.logs.push({d:a,id:'KA',t:'KA',rpe:6,min:70,vs:{pull:8},ex:{}});if(!o.noRuns)D.logs.push({d:addD(a,1),id:'RE',t:'Easy run',rpe:4,km:o.re||8,min:52},{d:addD(a,3),id:'RE',t:'Easy run',rpe:4,km:o.re||8,min:52},{d:addD(a,5),id:'RH',t:'Long run',rpe:4,km:o.rh||12,min:80});}
  const T=addD(START,(wk-1)*7+2);k.today(T);k.setGoal('none');return D;}
// 1 A-112: no run seasons – the same history plans the same easy run in every block
{const {k}=boot();const seq=[];for(let wk=3;wk<=21;wk+=6){setup(k,wk);seq.push(k.runPlan('RE').km);}
  if(new Set(seq).size!==1)issue('easy run changes with the block: '+seq);
  rep.push('easy run per block: '+seq.join(' · '));}
// 2 easy run as 25 % of the 4-week mean, old fixed distance as floor
{const {k}=boot();let D=setup(k,9);const bu=k.runPlan('RE').km;
  if(bu!==7)issue('easy run not 25 % of the mean (28 km): '+bu);
  D=setup(k,3,{noRuns:true});if(k.runPlan('RE').km!==6)issue('without run history not the old 6 km: '+k.runPlan('RE').km);
  D=setup(k,3,{focus:'bal',runKm:7});D.logs=D.logs.filter(l=>l.id!=='RE');const sm=k.runPlan('RE').km;if(sm<5)issue('balanced easy run under its old floor 5: '+sm);
  const ri=(setup(k,9),k.runInfo('RE'));if(!/7 km easy/.test(ri.h))issue('easy text without km: '+ri.h);
  if(/Season/.test(k.runInfo('RH').p+k.runInfo('RE').p))issue('season line still shown');
  rep.push('easy run '+bu+' km (mean 28 km/week)');
  /* A-115: no fixed cap – 20 + 20 + 20 km a week give a 15 km easy run with the run focus, 15 km for Balanced too */
  D=setup(k,9,{re:20,rh:20});const big=k.runPlan('RE').km;if(big!==15)issue('easy run at 60 km a week '+big+' km, rule 15');
  D=setup(k,9,{focus:'bal',re:20,rh:20});const bb=k.runPlan('RE').km;if(bb!==15)issue('Balanced easy run at 60 km a week '+bb+' km, rule 15');
  rep.push('easy run at 60 km a week: '+big+' / '+bb+' km (no 8/12 km cap)');}
// 3 long run (12 + 12 + 14 = 38 km a week): cap 110 % of the longest run of the last 30 days, at least the easy run + 1 km, +10 % after a run rated easy in every block, no growth while hold is on
{const {k}=boot();const V={re:12,rh:14};let D=setup(k,9,{runKm:9,...V});const cap=k.longCap(k.today());if(cap!==15.4)issue('long cap not 110 % of 14: '+cap);
  D=setup(k,9,{runKm:10,...V});const p1=k.runPlan('RH').km;D=setup(k,11,{runKm:10,...V});const p3=k.runPlan('RH').km;if(p3!==p1)issue('planned long run moves inside the block: '+p1+' → '+p3);
  const save=(wk,rk,rpe,ho)=>{const D=setup(k,wk,{runKm:rk,...V});if(ho)D.hold={str:true,run:true,sk:true};const dy=k.day();dy.run='RH';dy.fin={rpe,km:String(rk),min:String(rk*6.5)};k.saveRun();return D.runKm;};
  const g1=save(9,9,4),g0=save(3,9,4),g3=save(21,9,4),gh=save(9,9,4,true),gc=save(9,15.4,4),gf=save(9,9,6);
  if(g1!==10||g0!==10||g3!==10)issue('+10 % after an easy run expected 10 in every block, got '+[g1,g0,g3]);if(gh!==9)issue('hold let the long run grow: '+gh);if(gc!==15.4)issue('cap broken: '+gc);if(gf!==9)issue('a run rated fine grew the long run: '+gf);
  const big=save(9,17,4);if(big!==17)issue('a longer stored run was cut: '+big);
  rep.push('long cap '+cap+' km · planned '+p1+' · after easy '+g1+' · with hold '+gh);}
// 4 interval run: 3 min fast reps; runI rises after a run rated ≤ 6, not while hold is on
{const {k}=boot();let D=setup(k,15);const h=k.runInfo('RI').h;if(!/× 3 min fast/.test(h))issue('interval form not 3 min: '+h);
  D=setup(k,21,{runI:6});if(!/^6 × 3 min/.test(k.runInfo('RI').h))issue('intervals changed with the block: '+k.runInfo('RI').h);
  D=setup(k,15);const i0=D.runI;let dy=k.day();dy.run='RI';dy.fin={rpe:6,km:'7',min:'45'};k.saveRun();if(D.runI!==i0+1&&i0<8)issue('runI did not rise after an easy interval run');
  D=setup(k,15);D.hold={str:true,run:true,sk:true};const i1=D.runI;dy=k.day();dy.run='RI';dy.fin={rpe:6,km:'7',min:'45'};k.saveRun();if(D.runI!==i1)issue('runI rose while hold is on');
  rep.push('intervals: '+h);}
// 5 tempo hint (A-075): only real efforts (rpe ≥ 8, ≥ 5 km) give the 5 km reference; without one the easy guide follows the
//   recent easy runs, intervals stay feel-based; a fast record from an easy run is no reference
{const {k}=boot();let D=setup(k,3);const nRE=D.logs.filter(l=>l.id==='RE'&&l.km>0&&l.min>0).length,t0=k.runInfo('RE').p;
  if(nRE>=2?!/Pace guide: easy like your recent easy runs/.test(t0):/Pace guide/.test(t0))issue('pace hint without a hard run: '+t0);
  D.pr['run:t5']={min:28,d:addD(k.today(),-10)};if(/best hard run/.test(k.runInfo('RE').p))issue('a record without a hard run became the reference');
  D.logs.push({d:addD(k.today(),-10),id:'RI',t:'Intervals',rpe:8,km:5,min:30.8});const t=k.runInfo('RE').p;if(!/your best hard run 6:10\/km \(5 km pace\), today easy from about 7:10\/km/.test(t))issue('easy pace hint: '+t);
  setup(k,15);k.D().logs.push({d:addD(k.today(),-5),id:'RH',t:'Hard run',rpe:9,km:10,min:62});const ri=k.runInfo('RI');if(!/Pace guide/.test(ri.p)&&!/strides/.test(ri.h))issue('interval pace hint missing: '+ri.p);
  rep.push('hint: '+t.match(/Pace guide[^.]*\./)[0]);}
// 6 kept: Just starting (easy only in the first 4 weeks), 130 % guard, ≤ 1 of 3 runs hard, goal chain to 42 km
{const {k}=boot();let D=setup(k,2,{startP:'s0',focus:'run'});const r=k.recAll(k.today(),false)||{};if(r.id==='RH'||r.id==='RI')issue('Just starting: hard run in week 2');
  D=setup(k,9);D.logs.push({d:addD(k.today(),-1),id:'RE',t:'Easy run',rpe:4,km:30,min:200});const pl=k.runPlan('RH');if(pl.km>Math.max(2,k.kmStat().avg*1.3-k.kmStat().cur)+0.01&&pl.why!=='cap')issue('130 % guard lost: '+JSON.stringify(pl));
  const ch=JSON.stringify(k.GCHAIN||'');if(ch.indexOf('d42')<0)issue('goal chain without 42 km');
  rep.push('just starting, 130 % guard, chain with 42 km');}
// 7 52-week runner (progress): hard ≤ 1/3 of runs, weekly km ≤ 130 % of the 4-week mean
{const {k}=boot();const p=PROF.find(x=>x.n==='Runner');const D=k.D();Object.assign(D.profile,p.prof||{});D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:p.kick||[],loc:'g',onb:true,seenFocus:true,seenFav:true,logs:[],start:'2026-11-16',fav:[]});delete D.startP;k.today('2026-11-16');
  const ph={},runs=[];let hard=0,over=0;
  longSim(k,52*7,'2026-11-16','prog',11,ev=>{if(ev.type==='run'){const x='all',R=ph[x]||(ph[x]={km:0,lr:[],d:new Set()});R.km+=ev.km;if(ev.id==='RH')R.lr.push(ev.km);runs.push(ev.id);if(ev.id==='RI')hard++;}
    if(ev.type==='day'){const x='all';(ph[x]||(ph[x]={km:0,lr:[],d:new Set()})).d.add(ev.d);if(ev.i%7===6){const st=k.kmStat(ev.d);if(st.n>=4&&st.cur>1.3*st.avg+2.01)over++;}}});
  const pk=Object.keys(ph).map(x=>[x,ph[x].km/(ph[x].d.size/7),ph[x].lr.reduce((a,b)=>a+b,0)/(ph[x].lr.length||1)]);
  const sp=i=>{const a=pk.map(r=>r[i]);return (Math.max(...a)-Math.min(...a))/Math.min(...a);};
  if(hard>runs.length/3+1)issue('hard runs '+hard+' of '+runs.length);if(over)issue(over+' weeks over 130 % of the 4-week mean');
  rep.push('52-week runner: '+pk.map(r=>r[0]+' '+r[1].toFixed(1)+' km/wk, long '+r[2].toFixed(1)).join(' · ')+' · intervals '+hard+'/'+runs.length);}
// 8 no new field; old backup loads
{const {k}=boot();const D=setup(k,9);const c=k.cleanImport(JSON.parse(JSON.stringify(D)));if(!c)issue('backup does not load');else['runPh','season','rf'].forEach(f=>{if(f in c)issue('new field '+f);});}
rep.forEach(r=>console.log(' · '+r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(x=>console.log(' - '+x));
