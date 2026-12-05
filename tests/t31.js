// @name goals-plan
// Goals and plan properties. (1) Without a goal, 4 profiles over 42 days with a Never list and pain: band per training week
// (or covered), Always include, anchors, session frame, nothing twice, Never and pain filter (A-117, replaces recorded
// plans). (2) Skill goals: 5 skill contacts as the weekly target (≥ 2 per training week reached); strength goals (pull-ups, squat kg, hip thrust kg) get a goal anchor right after the warm-up at least
// twice per training week that is never trimmed, every session ≤ 90 min; run goal (10 km with the strength focus) keeps
// ≥ 2 runs and 1 long run per week, time goal adds fast runs. Date: taper only in the 7 days before it (about half the
// working sets, same exercises), test on the date, deload week replaced, ended after the date; trend label; one-time focus
// hint; never list vs goal exercise; Field kit bodyweight goal anchor; additions stay outside the precedence.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-11-16';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const html=TB.html();
const {sim,addD}=require('./fixtures/sim.js');const PROF=require('./fixtures/profiles.json');
/* the goal card of Today as plain text – what the user reads */const gline=k=>k.goalCard().replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(){const w=TB.window(html,CLK);const errs=TB.errs(w);TB.run(w,html);const $=s=>w.document.querySelector(s);
  return {w,k:w.__kz,errs,$,click:s=>{const e=$(s);if(!e){issue('missing '+s);return;}e.dispatchEvent(new w.MouseEvent('click',{bubbles:true}));}};}
const START='2026-09-21';
function setup(k,p,start){const D=k.D();Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:p.kick,loc:'g',onb:true,seenFocus:true,seenFav:true,logs:[],start:start||START,fav:(p.fav||[]).slice()});k.today(start||START);return D;}
const prof=n=>PROF.find(p=>p.n===n);
const vol=(k,s,c,id)=>{let n=0;s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(k.curVar(it,k.LOC())<0||!it.k||it.f||it.iso||it.test)return;n+=k.setsOf(it,b,c,id);});});return n;};
// 1 properties without a goal (A-117: instead of recorded plans): the same 4 profiles over 42 days each (168 days), with a
// Never list and an ankle on the pain list. Stones: every training-week sum per pattern ≤ the band upper limit, unless the
// overhang is covered by the week's work outside the budget (D-21: Always include, anchors, goal anchor, skill/trial/test work,
// deload); Always include in every strength session; the emphasis anchor in every unit of a lower/glutes emphasis; warm-up
// first, 5 min cool-down last; no exercise twice; Never and the pain filter hold in every block. Each stone has a mutation.
const NEV=['Romanian deadlift','Dumbbell Bulgarian split squat'],V5=['pull','push','legs','hinge','core'],SIDS={KA:1,KB:1,KC:1,CH:1,HO:1};
function cover(k,r,s){const o={pull:0,push:0,legs:0,hinge:0,core:0},c=k.ctx(s),loc=k.LOC();
  if(k.dlWk(s,c)){const v=k.volSets(r.s,c,r.id);V5.forEach(q=>o[q]=v[q]);return o;}
  r.s.blocks.forEach(b=>{const all=b.fav||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng;b.items.forEach(it=>{const v=k.curVar(it,loc);if(v<0||it.gone)return;
    if(it.fp){if(o[it.fp]!=null)o[it.fp]+=it.fv||1;return;}const p=k.itPat(it,v);if(!p)return;if(all||it.gx||it.test||it.anc||k.isFavIt(it))o[p]+=k.setsOf(it,b,c,r.id);});});return o;}
function props(html,only,quiet){const out=[];PROF.forEach(p=>{if(only&&!only.includes(p.n))return;const w=TB.window(html,CLK),errs=TB.errs(w);TB.run(w,html);const k=w.__kz;const D=setup(k,p);D.never=NEV.slice();D.pain.a=true;
  const wk={},anc=p.emph==='lower'||p.emph==='glutes',bad=m=>out.push(p.n+' '+m);let n=0;
  sim(k,42,START,(r,s)=>{const x=Math.floor((Date.parse(s)-Date.parse(START))/864e5/7),W=wk[x]||(wk[x]={cov:{pull:0,push:0,legs:0,hinge:0,core:0},dl:false});if(k.dlWk(s,k.ctx(s)))W.dl=true;
    if(!r.s||!SIDS[r.id])return;n++;const bl=r.s.blocks,loc=k.LOC(),cv=cover(k,r,s);V5.forEach(q=>W.cov[q]+=cv[q]);
    if(bl.findIndex(b=>b.warm)!==0)bad(s+' '+r.id+': warm-up not first');const cb=bl[bl.length-1];if(!cb||!cb.cool||!/^5 min/.test(cb.info||''))bad(s+' '+r.id+': no 5 min cool-down last');
    const names=[],seen={},all=[];bl.forEach(b=>b.items.forEach(it=>{const v=k.curVar(it,loc);if(v<0||it.gone)return;const nm=it.opts[v].n;all.push(nm);if(b.warm||b.cool)return;names.push(nm);if(!it.k)return;if(seen[nm])bad(s+' '+r.id+': '+nm+' twice');seen[nm]=1;}));
    all.forEach(nm=>{if(D.never.includes(nm))bad(s+' '+r.id+': Never form '+nm);if(k.PAINRX.a.test(nm))bad(s+' '+r.id+': pain-hit form '+nm);});
    (D.fav||[]).forEach(f=>{if(!D.never.includes(f)&&!names.includes(f))bad(s+' '+r.id+': Always include '+f+' missing');});
    if(anc&&!bl.some(b=>b.lowb&&b.items.some(it=>it.anc&&k.curVar(it,loc)>=0)))bad(s+' '+r.id+': no emphasis anchor');});
  if(n<10)bad('only '+n+' strength sessions');
  D.logs.forEach(l=>{if(l.bl||!l.vs)return;const x=Math.floor((Date.parse(l.d)-Date.parse(START))/864e5/7),W=wk[x];if(!W)return;W.sum=W.sum||{pull:0,push:0,legs:0,hinge:0,core:0};V5.forEach(q=>W.sum[q]+=l.vs[q]||0);});
  Object.keys(wk).forEach(x=>{const W=wk[x];if(W.dl||!W.sum)return;V5.forEach(q=>{const hi=k.vBand(q)[1];if(W.sum[q]>hi+W.cov[q])bad('week '+(+x+1)+' '+q+': '+W.sum[q]+' sets > band '+hi+' + covered '+W.cov[q]);});});
  if(!quiet)rep.push('properties, '+p.n+': '+n+' strength sessions, week sums '+Object.keys(wk).map(x=>wk[x].sum?V5.map(q=>wk[x].sum[q]).join('/'):'-').join(' · '));
  if(errs.length)bad('JS errors: '+errs.join('; '));});return out;}
props(html).forEach(issue);
[['band ignores the week','function dayShare(id,c){var u=wkSets(TODAY),','function dayShare(id,c){var u=vsZero(),'],
 ['Always include dropped','return items.length?{name:"★ Always include"','return false?{name:"★ Always include"'],
 ['no anchor','anc.anc=1;out.push(anc);','out.push(anc);'],
 ['cool-down not last','if(COOLK[id]) out.push(COOL(COOLK[id]));','if(COOLK[id]) out.splice(1,0,COOL(COOLK[id]));'],
 ['exercise twice',h=>h.replace('function planDedup(s){var loc=LOC(),','function planDedup(s){return;var loc=LOC(),').replace('return present.indexOf(n)<0&&!isNever(n);','return !isNever(n);'),null],
 ['Never ignored','function isNever(n){return nev().indexOf(n)>=0;}','function isNever(n){return false;}'],
 ['pain filter off','function painHit(name){','function painHit(name){return false;']].forEach(([tg,a,b])=>{const h=TB.mutate(html,a,b);if(h===null){issue('mutation "'+tg+'": anchor missing');return;}
  const red=props(h,['Captain','Partner lower','Partner glutes'],1);rep.push('mutation "'+tg+'": '+(red.length?'red ('+red.length+')':'GREEN'));if(!red.length)issue('mutation "'+tg+'" stayed green');});
// 2 six-week simulations per goal type (open goal: target out of reach, no date)
function goalSim(pn,gk,check){const {k,errs}=boot(),D=setup(k,prof(pn));k.setGoal(gk);D.goal.v=gk[0]==='t'?1:999;const wk=[];
  sim(k,42,START,(r,s)=>{const w=Math.floor(k.D().logs.length?(Date.parse(s)-Date.parse(START))/864e5/7:0);const x=wk[w]||(wk[w]={runs:0,rh:0,ri:0,ga:0,str:0,dl:false,sk:0,ids:[]});
    if(k.ctx(s).cyc===6)x.dl=true;x.ids.push(r.id);if(r.btn==='run'){x.runs++;if(r.id==='RH')x.rh++;if(r.id==='RI')x.ri++;}
    if(r.s){if(r.min>90)issue(pn+' '+gk+': '+s+' '+r.id+' estimated '+r.min+' min');const gb=r.s.blocks.findIndex(b=>b.gx&&b.items.some(it=>it.gx));
      if(gb>=0){x.ga++;if(gb!==1||!r.s.blocks[0].warm)issue(pn+' '+gk+': goal anchor not right after the warm-up on '+s+' '+r.id);}
      if(check)check(k,r,s,x);}
    const l=k.D().logs[k.D().logs.length-1];if(l&&l.d===s&&l.sk&&l.sk.indexOf(gk)>=0)x.sk++;});
  if(errs.length)issue(pn+' '+gk+' JS errors: '+errs.join('; '));rep.push(pn+' · '+gk+': '+wk.map((x,i)=>'W'+(i+1)+(x.dl?'(DL)':'')+' ['+x.ids.join(' ')+'] runs '+x.runs+' long '+x.rh+' goal anchor '+x.ga).join('\n    '));return {k,wk};}
// skill goals
{const {k,wk}=goalSim('Captain','hs',(k,r,s)=>{if(['KA','KB'].includes(r.id)){const sb=r.s.blocks.filter(b=>b.skill);const fb=r.s.blocks.find(b=>b.fav);if(sb.length&&(sb[0].skill!=='hs'||!sb[0].gx||(!sb[0].lng&&fb&&fb.items.length>2)))issue('hs goal: '+r.id+' on '+s+' skill block '+sb.map(b=>b.skill+(b.lng?'+long':'')).join(','));}});
 if(k.hist(k.today()).skT!==5)issue('hs goal: weekly skill target '+k.hist(k.today()).skT);
 wk.forEach((x,i)=>{if(!x.dl&&x.sk<2)issue('hs goal: week '+(i+1)+' only '+x.sk+' handstand contacts');});}
{const {k}=goalSim('Captain','mu',(k,r,s)=>{if(r.id==='KA'){const i=r.s.blocks.findIndex(b=>/Muscle-Up/i.test(b.name)||b.mu);if(i<0||i>3)issue('mu goal: muscle-up work not early in Strength A on '+s+' (block '+i+')');}});
 if(!k.D().skills.mu)issue('mu goal: skill not on');if(k.hist(k.today()).skT!==5)issue('mu goal: weekly skill target');}
// strength goals
[['Partner glutes','pull'],['Partner lower','sq'],['Captain','ht'],['Captain','pull']].forEach(([pn,gk])=>{const {wk}=goalSim(pn,gk,(k,r,s)=>{
    const gb=r.s.blocks.find(b=>b.gx);const elig=['pull','dips','push'].includes(gk)?['KA','KB','HO'].includes(r.id):(r.id==='KC'||r.s.blocks.some(b=>b.legs||b.lowb));
    if(elig&&!gb)issue(pn+' '+gk+': goal anchor missing in '+r.id+' on '+s);
    if(gb){const v=k.curVar(gb.items[0],'g');if(v<0||!k.target(gb.items[0],v))issue(pn+' '+gk+': goal anchor without target');
      const nm=gb.items[0].opts[v].n;r.s.blocks.forEach(b=>{if(b!==gb&&!b.warm&&!b.cool)b.items.forEach(it=>{const w=k.curVar(it,'g');if(w>=0&&it.opts[w].n===nm&&it.k)issue(pn+' '+gk+': '+nm+' twice on '+s);});});}});
  wk.forEach((x,i)=>{if(!x.dl&&x.ga<2)issue(pn+' '+gk+': week '+(i+1)+' goal anchor only '+x.ga+'×');});});
// run goals
{const {wk}=goalSim('Partner glutes','d10');wk.forEach((x,i)=>{if(x.runs<2)issue('d10 with strength focus: week '+(i+1)+' only '+x.runs+' runs');if(!x.dl&&x.rh<1)issue('d10: week '+(i+1)+' no long run');});}
{const {wk}=goalSim('Runner','t5');const ri=wk.reduce((a,x)=>a+x.ri,0);if(ri<3)issue('t5: only '+ri+' interval runs in 6 weeks');/* A-112: the week guard no longer pushes the long run of a time goal */}
// 3 date: taper, test day, deload replaced, ended afterwards
{const {k,errs}=boot(),D=setup(k,prof('Partner glutes'));k.setGoal('d10');D.goal.v=999;const DT=addD(START,40);D.goal.d=DT;const tp=[];
 sim(k,41,START,(r,s)=>{if(k.gTaper(s))tp.push(s);const x=Math.round((Date.parse(DT)-Date.parse(s))/864e5);
   if(x>=0&&x<=10&&(r.id==='DL'||r.id==='TE'))issue('date: deload/test inside the last 10 days on '+s);
   if(s===DT&&(r.id!=='RH'||!/Goal day/.test(r.why||'')))issue('date: no run test on the date, got '+r.id);
   if(r.s&&k.gTaper(s)&&!r.s.taper)issue('date: taper session not marked on '+s);});
 if(tp.length!==7||tp[0]!==addD(DT,-7)||tp[6]!==addD(DT,-1))issue('date: taper days '+tp.join(','));
 k.today(DT);D.goal&&(k.D().tab='run');const ri=k.D().goal?null:1;if(ri)issue('date: goal gone too early');
 k.today(addD(DT,1));k.D().tab='start';k.render();if(k.D().goal)issue('date: goal not ended after the date');
 if(!(k.D().goalsDone||[]).some(x=>x.k==='d10'&&x.r==='e'))issue('date: no "ended" archive entry');
 if(errs.length)issue('date JS errors: '+errs.join('; '));}
{const {k}=boot(),D=setup(k,prof('Captain'),'2026-10-05');k.today('2026-11-16');k.setGoal('pull');const c=k.ctx('2026-11-16');
 ['KA','KB','KC'].forEach(id=>{delete D.goal.d;const a=k.S(id,c),va=vol(k,a,c,id);D.goal.d='2026-11-20';const t=k.S(id,c),vt=vol(k,t,c,id),cut=1-vt/va;
   if(cut<0.4||cut>0.6)issue('taper '+id+': working sets '+va+' → '+vt+' ('+Math.round(cut*100)+' %)');
   const na=JSON.stringify(a.blocks.map(b=>b.items.map(it=>it.opts[Math.max(0,k.curVar(it,'g'))].n))),nt=JSON.stringify(t.blocks.map(b=>b.items.map(it=>it.opts[Math.max(0,k.curVar(it,'g'))].n)));
   if(na!==nt)issue('taper '+id+': exercises changed (only sets should go)');if(!t.blocks.some(b=>b.gx)&&id!=='KC')issue('taper '+id+': goal anchor gone');});
 D.goal.d='2026-12-24';if(k.gTaper('2026-11-16'))issue('taper three weeks before the date');delete D.goal.d;if(k.gTaper('2026-11-16'))issue('taper without a date');
 D.goal.d='2026-11-16';D.logs=[];if(k.recAll('2026-11-16',false).id!=='CH')issue('date: strength goal test day is not the Skill Trial');}
// 4 trend label
{const {k}=boot(),D=setup(k,prof('Captain'),'2026-10-05');k.today('2026-11-16');k.setGoal('pull');D.goal.v=20;D.goal.d='2027-01-15';
 D.goal.h=[['2026-10-20',8],['2026-11-01',10],['2026-11-14',13]];if(k.gTrend()!=='on course')issue('trend on course: '+k.gTrend());
 D.goal.h=[['2026-10-20',8],['2026-11-01',8],['2026-11-14',9]];if(k.gTrend()!=='tight')issue('trend tight: '+k.gTrend());if(!/tight/.test(gline(k)))issue('trend not in the start line');
 delete D.goal.d;if(k.gTrend())issue('trend without a date');}
// 5 one-time focus hint
{const z=boot(),k=z.k,D=setup(k,prof('Partner glutes'),'2026-10-05');k.today('2026-11-16');k.setGoal('d5');D.tab='start';k.render();
 if(!z.$('[data-a=goalfoc]'))issue('focus hint missing (run goal, strength focus)');else{z.click('[data-a=goalfoc]');if(D.focus!=='run'||!D.goal.fh)issue('focus switch');if(z.$('[data-a=goalfoc]'))issue('focus hint shown again');}
 D.focus='run';k.setGoal('hs');k.render();if(!z.$('[data-a=goalfh]'))issue('skill goal with runner focus: no note');else{z.click('[data-a=goalfh]');if(z.$('[data-a=goalfh]'))issue('note shown again');}
 D.focus='bal';k.setGoal('pull');k.render();if(z.$('[data-a=goalfh]'))issue('focus hint without a conflict');}
// 6 never list vs goal exercise; Field kit; additions
{const z=boot(),k=z.k,D=setup(k,prof('Captain'),'2026-10-05');k.today('2026-11-16');Object.keys(D.home).forEach(q=>D.home[q]=true);k.setGoal('pull');const c=k.ctx('2026-11-16');
 const gi=s=>{const b=s.blocks.find(b=>b.gx);return b&&b.items[0];};
 D.never=['Clean pull-ups'];let it=gi(k.S('KA',c));if(!it||it.opts[k.curVar(it,'g')].n==='Clean pull-ups'||it.nh)issue('never: alternative variant not used');
 D.never=['Clean pull-ups','Band-assisted pull-ups','Negative pull-ups, 5 s down'];it=gi(k.S('KA',c));if(!it||!it.nh)issue('never: goal exercise without alternative not kept with hint');
 D.tab='train';k.day().pick='KA';k.render();if(!/your goal exercise/.test(z.w.document.body.textContent))issue('never: hint not shown');D.never=[];
 k.setGoal('sq');k.day().kit=true;D.kit=[];let s=k.S('KC',c),g=s.blocks.find(b=>b.gx);if(!g)issue('kit: goal block gone');else{const v=k.curVar(g.items[0],'m');if(v<0||/barbell|goblet/i.test(g.items[0].opts[v].n))issue('kit: goal anchor not bodyweight '+(v>=0&&g.items[0].opts[v].n));}
 k.day().kit=false;k.day().add=['Cable kickbacks'];s=k.S('KC',c);if(!s.blocks.some(b=>b.add)||!s.blocks.some(b=>b.gx))issue('additions with a goal: '+s.blocks.map(b=>b.name).join(','));
 if(z.errs.length)issue('never/kit JS errors: '+z.errs.join('; '));}
// 7 backup keeps the focus-hint flag
{const {k}=boot(),D=setup(k,prof('Captain'));k.setGoal('d5');D.goal.fh=1;D.goal.d='2027-04-01';const y=boot();y.k.today(START);if(!y.k.restore(k.bkJSON()))issue('backup rejected');else{const g=y.k.D().goal;if(!g||!g.fh||g.d!=='2027-04-01')issue('backup goal '+JSON.stringify(g));}}
console.log(rep.join('\n'));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
