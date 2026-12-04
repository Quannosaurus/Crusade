// @name trial-gap-pause-steps
// A-112: (a) Skill Trial about every 14 days on the next upper-body day (I-80 retired): 4 profiles (Captain, Partner legs,
// Partner glutes, Runner) over 4 weeks of history + 12 weeks, every day follows recAll – every gap between two Skill
// Trials 12–16 days (deload days not counted). (b) step back after a pause of the movement pattern only after ≥ 14 days,
// two steps after > 28 days, deload days not counted (backSteps, gapDays): unit values plus a real target – an exercise
// whose pattern trained 13 days ago holds its target, one at 14 days steps back once, one at 29 days twice; a rested
// exercise whose pattern kept training only gives the rep of `ret`. (c) the Wochensatz proof of A-111 is t103.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=TB.html();
const PK=require('./fixtures/peaks.js');const {longSim,addD}=require('./fixtures/longsim.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const START='2026-01-05',DAYS=16*7,HIST=28;
// (a) trial gaps
['Captain','Partner','PartnerG','Runner'].forEach(n=>{const w=TB.window(HTML,CLK),errs=TB.errs(w);TB.run(w,HTML);const k=w.__kz;const D=PK.setup(k,PK.PROF[n],START);
  longSim(k,DAYS,START,'prog',7);const ch=D.logs.filter(l=>l.id==='CH'&&!l.sim).map(l=>l.d),gaps=[];
  for(let i=1;i<ch.length;i++){if(ch[i]<addD(START,HIST))continue;const dd=Math.round((Date.parse(ch[i])-Date.parse(ch[i-1]))/864e5);let dl=0;for(let x=1;x<dd;x++){const q=addD(ch[i-1],x);if(k.dlWk(q,k.ctx(q)))dl++;}gaps.push(dd-dl);}
  if(gaps.length<4)issue(n+': only '+gaps.length+' trial gaps in 12 weeks');
  gaps.forEach(g=>{if(g<12||g>16)issue(n+': trial gap '+g+' days (deload days not counted)');});
  rep.push(n+': trial gaps '+gaps.join('/'));if(errs.length)issue(n+' JS errors '+errs.join('; '));});
// (b) pause steps
{const w=TB.window(HTML,CLK),errs=TB.errs(w);TB.run(w,HTML);const k=w.__kz;
  [[13,0],[14,1],[28,1],[29,2],[60,2]].forEach(([g,e])=>{if(k.backSteps(g)!==e)issue('backSteps('+g+') = '+k.backSteps(g)+', expected '+e);});
  const D=PK.setup(k,PK.PROF.Captain,'2026-06-01');k.today('2026-10-01');
  const it={k:'g_ht',lo:6,hi:10,unit:'reps',opts:[{n:'Barbell hip thrust',req:'g',w:true}]};
  const at=gap=>{D.logs=[];D.kitD={};D.ex={'g_ht#0':{r:10,w:60,d:addD('2026-10-01',-gap),hold:false,n:'Barbell hip thrust',stall:0}};
    D.logs.push({d:addD('2026-10-01',-gap),id:'KC',t:'KC',rpe:6,ex:{'g_ht#0':[10,60]},vs:{pull:0,push:0,legs:0,hinge:3,core:0}});return k.target(it,0);};
  const dlIn=gap=>{let n=0;for(let x=1;x<gap;x++){const q=addD('2026-10-01',-x);if(k.dlWk(q,k.ctx(q)))n++;}return n;};
  [13,14,29].forEach(g=>{const t=at(g),eff=k.gapDays(addD('2026-10-01',-g),'2026-10-01'),want=k.backSteps(eff);rep.push('pause '+g+' days (counted '+eff+', deload '+dlIn(g)+'): back '+(t.back||0)+', target '+t.r+' × '+t.w+' kg');
    if((t.back||0)!==want)issue('pause '+g+' days (counted '+eff+'): back '+(t.back||0)+', expected '+want);});
  /* the pattern kept training (another hinge exercise 3 days ago): the rested exercise does not step back */
  D.logs=[{d:addD('2026-10-01',-40),id:'KC',t:'KC',rpe:6,ex:{'g_ht#0':[10,60]}},{d:addD('2026-10-01',-3),id:'KC',t:'KC',rpe:6,ex:{'c_rdl#0':[8,60]},vs:{pull:0,push:0,legs:0,hinge:3,core:0}}];
  D.ex={'g_ht#0':{r:10,w:60,d:addD('2026-10-01',-40),hold:false,n:'Barbell hip thrust',stall:0}};const t=k.target(it,0);
  if(t.back)issue('rested exercise stepped back although its pattern trained 3 days ago');if(t.w!==60)issue('rested exercise changed its weight: '+t.w);
  rep.push('rested 40 days, pattern 3 days ago: '+t.r+' × '+t.w+' kg'+(t.ret?' (ret)':''));
  if(errs.length)issue('JS errors '+errs.join('; '));}
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
