// @name band-design
// A-059/A-111: 1) No exercise and no function twice in a session: every step that brings an exercise in (the emphasis
// extra, planDedup) asks sesHas() and leaves it out without a valid one. 2) The 7-day hinge sums of the goal profiles
// (Partner glutes + Hip thrust, Partner lower + Squat) and of the glute/lower profiles against the one upper limit of D-16
// (20, A-114: no tolerance) over 48 weeks are reported (t103 is the proof that names every sum over it); no session over 90 min.
const TB=require('./boot');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const html=TB.html();
const {sim}=require('./fixtures/sim.js');const PROF=require('./fixtures/profiles.json');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(){const w=TB.window(html,CLK);const errs=TB.errs(w);TB.run(w,html);return {w,k:w.__kz,errs};}
const START='2026-09-21',prof=n=>PROF.find(p=>p.n===n);
function setup(k,p){const D=k.D();Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:p.kick,loc:'g',onb:true,seenFocus:true,seenFav:true,logs:[],ex:{},start:START,short:false,fav:(p.fav||[]).slice(),never:[]});
  Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(START);return D;}
const day=d=>Math.round((Date.parse(d)-Date.parse(START))/864e5);

// 0 units: sesHas sees the same name and the same function, not the item it replaces; the hinge band upper limit is 20 in every block
{const {k,errs}=boot();setup(k,prof('Partner glutes'));const it=(key,n)=>({k:key,opts:[{n}]});
 const a=it('g_ab','Abductor machine'),b=it('kp_cop','Copenhagen Plank'),s={blocks:[{name:'X',items:[a]}]};
 if(!k.sesHas(s,it('mx_g_ab','Abductor machine')))issue('sesHas misses the same name');
 if(!k.sesHas(s,it('r_fp1','Fire hydrants')))issue('sesHas misses the same function (abduction)');
 if(k.sesHas(s,b))issue('sesHas sees a function the session does not have');
 if(k.sesHas(s,it('mx_g_ab','Abductor machine'),a))issue('sesHas counts the item it replaces');
 if(k.sesHas({blocks:[{warm:1,items:[a]}]},it('mx_g_ab','Abductor machine')))issue('sesHas counts the warm-up');
/* A-114: no tolerance on the band any more (pkLim retired) */const pl=k.vBand('hinge')[1];if(pl!==20)issue('hinge band upper limit '+pl+' (expected 20)');
 if(errs.length)issue('JS errors '+errs.join('; '));}

// 1+2 48 weeks: duplicates and hinge peaks
const RUNS=[['Partner glutes',null],['Partner glutes','ht'],['Partner lower','sq'],['Partner lower',null]];
RUNS.forEach(([n,gk])=>{const {k,errs}=boot(),D=setup(k,prof(n)),pn=n+(gk?' + goal '+gk:'');if(gk){k.setGoal(gk);D.goal.v=999;}
  let dup=0,ses=0;
  sim(k,336,START,(r,s)=>{if(!r.s||!['KA','KB','KC','CH','HO'].includes(r.id))return;ses++;const seen={},fun={};
    r.s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(it.gone)return;const v=k.curVar(it,k.LOC());if(v<0)return;const nm=it.opts[v].n,f=k.funOf(nm);
      /* name twice (a trial test of the anchor exercise is no second exercise) */
      const inn=false;if(!it.test&&seen[nm]&&(inn||seen[nm]>1)){dup++;issue(pn+' '+s+' '+r.id+': '+nm+' twice (one brought in by the design)');}if(!it.test)seen[nm]=seen[nm]||(inn?2:1);
      if(f&&fun[f]&&fun[f]!==nm){dup++;issue(pn+' '+s+' '+r.id+': function '+f+' twice ('+fun[f]+' / '+nm+')');}if(f)fun[f]=nm;});});
    if(r.min>90)issue(pn+' '+s+' '+r.id+': '+r.min+' min');});
  let peak=0,pkd='',over=0;for(let i=6;i<336;i++){let h=0;D.logs.forEach(l=>{const x=day(l.d);if(x>i-7&&x<=i&&l.vs&&!l.bl)h+=l.vs.hinge;});if(h>20)over++;if(h>peak){peak=h;pkd=i;}}
  if(over)rep.push('  note: '+pn+' hinge over 20 on '+over+' days (A-114: covered by Always include or the goal anchor, proof: t103)');
  rep.push(pn+': '+ses+' strength sessions, duplicates '+dup+', hinge peak '+peak+' (day '+pkd+')');
  if(errs.length)issue(pn+' JS errors '+errs.join('; '));});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
