// @name volume-sets
// A-025/A-111: the weekly set band works through the sets of single exercises (emphasis block, fixed set counts); at level 0
// the band only lowers rounds, never raises them. 48-week simulations of the profiles (plus 2 goal profiles): no strength
// session over 90 min, the anchor in every emphasis block, ≥ 2 working sets per pattern exercise, ≥ 2 leg sessions per
// training week (not with the run focus); the 7-day peaks against the one upper limit of D-16 (+ 2 emphasis/goal, + 4 the
// others, core 0) and the band per accent block (A-057 c, ⅔ floor N-6) are printed – t103 is the proof that names every value
// that does not hold. Units: cut order and floors (2 sets/rounds, anchor last), goal anchor, additions, warm-up and skill
// blocks never cut, a logged session does not shrink afterwards, Limited time, Level 0 vs Level 1 in rounds(), the cut sets
// reach the target text and l.vs, abduction counts for no pattern, a pull surplus cuts pull sets (no swap since A-111).
// Plus Partner with hinge favourites and the Beginner of the A-087 probe over 48 weeks: every favourite in every planned unit
// with ≥ 2 sets.
const TB=require('./boot');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-11-16';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const html=TB.html();
const {sim,addD}=require('./fixtures/sim.js');const PROF=require('./fixtures/profiles.json');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(){const w=TB.window(html,CLK);const errs=TB.errs(w);TB.run(w,html);return {w,k:w.__kz,errs};}
const TD='2026-11-16',START='2026-09-21';
const prof=n=>PROF.find(p=>p.n===n);
function setup(k,p,start){const D=k.D();Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:p.kick,loc:'g',onb:true,seenFocus:true,seenFav:true,logs:[],ex:{},start:start||START,short:false,fav:(p.fav||[]).slice(),never:[]});
  Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(start||TD);return D;}
const V=['pull','push','legs','hinge','core'];
const vlog=(d,id,vs)=>({d,id,t:id,rpe:6,vs:Object.assign({pull:0,push:0,legs:0,hinge:0,core:0},vs)});
const lowb=s=>s.blocks.find(b=>b.lowb);
// 1 48-week simulations (A-057 c: every accent block measured twice)
const BAND={hot:[12,20],cold:[8,14]};
const GP={ht:'hinge',sq:'legs'};
PROF.map(p=>[p,null]).concat([[prof('Partner glutes'),'ht'],[prof('Partner lower'),'sq']]).forEach(([p,gk])=>{const {k,errs}=boot(),D=setup(k,p,START),pn=p.n+(gk?' + goal '+gk:'');if(gk){k.setGoal(gk);D.goal.v=999;}
  const hotP=(({lower:['legs','hinge'],glutes:['hinge'],upper:['pull','push'],core:['core']})[p.emph]||[]).concat(gk&&!((({lower:['legs','hinge'],glutes:['hinge']})[p.emph]||[]).includes(GP[gk]))?[GP[gk]]:[]);
  p={...p,n:pn};
  /* A-057 c: 48 weeks, so every accent block (base, strength, volume, skill) is measured twice and a single light week (two
     strength sessions) does not decide a block; A-059: the session and peak checks run over the same 48 weeks */
  sim(k,336,START,(r,s)=>{if(!r.s||Date.parse(s)-Date.parse(START)>=336*864e5)return;if(['KA','KB','KC','CH','HO'].includes(r.id)&&!D.short&&(r.min>90))issue(p.n+' '+s+' '+r.id+': '+r.min+' min');
    const lb=lowb(r.s),gxp=r.s.blocks.some(b=>b.gx&&b.items.some(it=>it.gx&&k.curVar(it,k.LOC())>=0&&hotP.includes(k.itPat(it))));
    if(hotP.length&&['lower','glutes'].includes(p.emph)&&['KA','KB','KC','CH'].includes(r.id)&&(!lb||!lb.items.some(it=>it.anc))&&!gxp)issue(p.n+' '+s+' '+r.id+': emphasis block without its anchor (and no goal anchor of its pattern)');
    const c=k.ctx(s);r.s.blocks.forEach(b=>{b.items.forEach(it=>{if(!k.itPat(it)||k.curVar(it,k.LOC())<0)return;const n=k.setsOf(it,b,c,r.id),fl=it.gx||(b.rounds&&!b.lowb)?2:1;/* A-112, D-17 (A-113): over the limit a single exercise – anchors and favourites too – gives down to 1 set */if(n<fl)issue(p.n+' '+s+' '+r.id+' '+it.k+': '+n+' working set(s), floor is '+fl);});});});
  const day=d=>Math.round((Date.parse(d)-Date.parse(START))/864e5);
  const wk={};D.logs.forEach(l=>{const w=Math.floor(day(l.d)/7),x=wk[w]||(wk[w]={pull:0,push:0,legs:0,hinge:0,core:0,dl:false,lg:0});if(l.id==='DL'||l.id==='TE')x.dl=true;if(l.vs)V.forEach(q=>x[q]+=l.vs[q]);if(l.lg)x.lg++;});
  const tw=Object.keys(wk).filter(w=>!wk[w].dl&&+w<11),tw24=Object.keys(wk).filter(w=>!wk[w].dl&&+w<47),sum=[],blk={};
  /* A-057 c: the training weeks per accent block (accOf of the week's middle) */
  tw24.forEach(w=>{const a=k.accOf(addD(START,+w*7+3));(blk[a]=blk[a]||[]).push(w);});
  V.forEach(q=>{const hot=hotP.includes(q),[lo,hi]=hot?BAND.hot:BAND.cold,tol=q==='core'?0:(hot?2:4);let peak=0;
    for(let i=6;i<336;i++){let h=0;D.logs.forEach(l=>{const x=day(l.d);if(x>i-7&&x<=i&&l.vs&&!l.bl)h+=l.vs[q];});peak=Math.max(peak,h);}
    const avg=tw.reduce((a,w)=>a+wk[w][q],0)/(tw.length||1);sum.push(q+' peak '+peak+(peak>hi+tol?'!':'')+' avg '+avg.toFixed(1)+' ('+lo+'–'+hi+(hot?', emphasis':'')+')');
    /* A-057 c: the band per accent block – average per training week ≤ the upper limit and
       ≥ the floor of the block: the lower limit, or ⅔ of it for a pattern outside emphasis and goal in the strength and skill
       blocks (A-056 c, N-6 doctrine, bandLo) */
    const bt=[];Object.keys(blk).forEach(a=>{const ws=blk[a];if(ws.length<3)return;const ba=ws.reduce((x,w)=>x+wk[w][q],0)/ws.length,fl=lo;/* A-112: no ⅔ floor */bt.push(a+' '+ba.toFixed(1));
      if(ba>hi+tol)bt[bt.length-1]+='(>'+(hi+tol)+')';
      if(ba<fl&&q!=='core')bt[bt.length-1]+='(<'+fl+')';});
    sum.push('  blocks '+bt.join('/'));});
  rep.push(p.n+': '+sum.join(' | '));
  rep.push('  '+Object.keys(wk).map(w=>{const x=wk[w];return 'W'+(+w+1)+' H'+x.hinge+'/L'+x.legs+'/P'+x.pull+'/D'+x.push+'/C'+x.core+(x.dl?'(deload)':'');}).join(' '));
  tw.forEach(w=>{const x=wk[w];
    if(p.focus!=='run'&&x.lg<2)issue(p.n+' week '+(+w+1)+': only '+x.lg+' leg session(s)');});
  if(errs.length)issue(p.n+' JS errors '+errs.join('; '));});

// 2 the old surplus case: 18 hinge sets in the last 6 days → today's session adds little, floors and anchor stay
{const {k,errs}=boot(),D=setup(k,prof('Partner glutes'));D.logs=[vlog('2026-10-20','KA',{}),vlog(addD(TD,-6),'KC',{legs:9,hinge:6,pull:3,push:3}),vlog(addD(TD,-4),'KA',{pull:9,push:5,hinge:6}),vlog(addD(TD,-2),'KB',{pull:6,push:6,hinge:6})];
 const cap=k.bandCaps();if(cap.hinge!==k.pkLim('hinge')-18)issue('hinge cap '+cap.hinge+' with 18 sets in 6 days (expected '+(k.pkLim('hinge')-18)+')');
 ['KA','KB','KC'].forEach(id=>{const c=k.ctx(TD),s=k.S(id,c),v=k.volSets(s,c,id),lb=lowb(s);
   if(v.hinge>8)issue(id+' with a full hinge band: '+v.hinge+' hinge sets');
   if(!lb||!lb.items.some(it=>it.anc))issue(id+': anchor gone');
   s.blocks.forEach(b=>b.items.forEach(it=>{if(!k.itPat(it)||k.curVar(it,k.LOC())<0||it.f||it.iso||it.test)return;const n=k.setsOf(it,b,c,id),fl=it.gx||(b.rounds&&!b.lowb)?2:1;if(n<fl)issue(id+' '+it.k+': '+n+' set(s), floor is '+fl);}));
   if(id==='KC'&&k.legSets(s,c,id)<6)issue('KC no longer a leg session: '+k.legSets(s,c,id)+' leg sets');
   if(s.min>90)issue(id+' '+s.min+' min with a full band');
   rep.push('Full hinge band, '+id+': hinge '+v.hinge+', '+s.min+' min, emphasis '+lb.items.map(it=>it.k+'×'+k.setsOf(it,lb,c,id)).join(' '));});
 // the same session with an empty band keeps more hinge
 {const z=boot(),k2=z.k,E=setup(k2,prof('Partner glutes'));E.logs=[vlog('2026-10-20','KA',{}),vlog(addD(TD,-6),'KA',{pull:6,push:6,hinge:2})];const c=k2.ctx(TD),s=k2.S('KC',c),v=k2.volSets(s,c,'KC');
  const s1=k.S('KC',k.ctx(TD)),v1=k.volSets(s1,k.ctx(TD),'KC');if(v.hinge<=v1.hinge)issue('empty band KC hinge '+v.hinge+' not above full band '+v1.hinge);}
 if(errs.length)issue('JS errors '+errs.join('; '));}

// 3 never cut: goal anchor, additions, warm-up/cool-down, skill blocks; a logged session does not shrink afterwards
{const {k,errs}=boot(),D=setup(k,prof('Partner glutes'));D.logs=[vlog('2026-10-20','KA',{}),vlog(addD(TD,-4),'KA',{pull:9,push:5,hinge:9}),vlog(addD(TD,-2),'KB',{pull:6,push:6,hinge:9})];
 k.setGoal('ht');D.goal.v=999;k.day().add=['Cable kickbacks'];
 const c=k.ctx(TD),s=k.S('KC',c);const gx=s.blocks.find(b=>b.gx);
 if(!gx)issue('goal anchor block missing');else gx.items.forEach(it=>{const n=k.setsOf(it,gx,c,'KC');if(n!==4)issue('goal anchor cut to '+n+' sets');});
 const ad=s.blocks.find(b=>b.add);if(!ad||!ad.items.length)issue('addition lost');else ad.items.forEach(it=>{if(it.ts!=null)issue('addition cut');});
 s.blocks.filter(b=>b.warm||b.cool||b.skill||b.mu||b.hsb).forEach(b=>{if(b.tr!=null||b.items.some(it=>it.ts!=null))issue('protected block '+b.name+' cut');});
 // log the session, then the plan of today stays the same
 const before=JSON.stringify(k.bandCaps());
 const dy=k.day();dy.pick='KC';dy.fin={rpe:6};s.blocks.forEach((b,bi)=>{const bix=b.bi!=null?b.bi:bi;b.items.forEach((it,ii)=>{const v=k.curVar(it,k.LOC());if(v<0)return;const key='KC-'+bix+'-'+ii;dy.done[key]=true;if(it.f||it.iso||it.test)return;const g=k.target(it,v);dy.inp[key]={s:Array(k.setsOf(it,b,c,'KC')).fill(String(g.r)),w:it.opts[v].w?String(g.w||20):''};});});
 k.saveTrain();const l=D.logs[D.logs.length-1],exp=k.volSets(s,c,'KC');
 if(!l.vs||l.vs.hinge!==exp.hinge)issue('l.vs hinge '+(l.vs&&l.vs.hinge)+' ≠ planned '+exp.hinge);
 if(JSON.stringify(k.bandCaps())!==before)issue('logging today changed today\'s band caps (the session would shrink afterwards)');
 if(errs.length)issue('JS errors '+errs.join('; '));}

// 4 cut sets show up in the target text (training view)
{const {k,w,errs}=boot(),D=setup(k,prof('Partner glutes'));D.logs=[vlog('2026-10-20','KA',{}),vlog(addD(TD,-4),'KA',{pull:9,push:5,hinge:9}),vlog(addD(TD,-2),'KB',{pull:6,push:6,hinge:9})];
 k.day().pick='KC';D.tab='train';k.render();const c=k.ctx(TD),s=k.S('KC',c),lb=lowb(s);
 const t=w.document.getElementById('app').textContent;lb.items.forEach(it=>{const n=k.setsOf(it,lb,c,'KC'),v=k.curVar(it,'g');if(t.indexOf(it.opts[v].n)<0)issue('emphasis exercise '+it.opts[v].n+' not shown');});
 if(!/2 × /.test(t))issue('no "2 × " target in the training view after the cut');
 if(errs.length)issue('JS errors '+errs.join('; '));}

// 5 Level 0 only lowers: under the band level 0 keeps the low count, level 1 takes the high one; over the band both low
{const {k,errs}=boot(),D=setup(k,prof('Partner lower'));const c=k.ctx(TD);
 const under=()=>{D.logs=[vlog('2026-10-20','KA',{}),vlog(addD(TD,-3),'KA',{pull:2,push:2,legs:2,hinge:2})];D.ex={};};
 const over=()=>{D.logs=[vlog('2026-10-20','KA',{}),vlog(addD(TD,-3),'KA',{pull:30,push:30,legs:30,hinge:30,core:30})];};
 // rounds() alone, without the cuts bandFit or the trims may have stamped on the block (tr, vb0)
 const rb=()=>{const b=k.S('KC',c).blocks.find(b=>b.rounds&&b.rounds[0]<b.rounds[1]&&!b.lowb&&!b.acc);if(!b)return null;const x=Object.assign({},b);delete x.tr;delete x.vb0;return x;};
 under();if(k.lvl()!==0)issue('Partner lower not level 0');let b=rb();
 if(!b)issue('no Strength C block with a round range');else{
  if(k.volBias(b)!==1)issue('test setup: block not under the band');
  if(k.rounds(b,c,'KC')!==b.rounds[0])issue('level 0 under the band: '+k.rounds(b,c,'KC')+' rounds (band raised it)');
  over();b=rb();if(k.rounds(b,c,'KC')!==b.rounds[0])issue('level 0 over the band not low');
  Object.assign(D.profile,{pull:8,dips:12});under();b=rb();if(k.lvl()<1)issue('setup: not level 1');
  else if(k.rounds(b,c,'KC')!==b.rounds[1]&&c.cyc>2)issue('level 1 under the band: '+k.rounds(b,c,'KC')+' rounds, expected the high count');}
 if(errs.length)issue('JS errors '+errs.join('; '));}

// 6 Limited time stays possible below 60 min, nothing breaks; Captain and Runner keep their upper body near the old values
{const {k,errs}=boot(),D=setup(k,prof('Partner glutes'));D.logs=[vlog('2026-10-20','KA',{}),vlog(addD(TD,-2),'KB',{pull:6,push:6,hinge:16})];D.short=true;
 const s=k.S('KA',k.ctx(TD));if(!s.blocks.length||s.min>90)issue('Limited time session broken: '+s.min+' min');D.short=false;
 if(errs.length)issue('JS errors '+errs.join('; '));}

// 7 A-026 mapping: abduction counts for no pattern, old logs are read by the new mapping without being changed, new logs
// carry vm; a full pull pattern cuts pull sets (A-111)
{const {k,w,errs}=boot(),D=setup(k,prof('Partner glutes'));
 if(k.itPat({k:'g_ab',opts:[{n:'Abductor machine'}]})!==''||k.itPat({k:'mx_g_ab'})!==''||k.itPat({k:'fav_g_ab'})!=='')issue('abduction still counts for a pattern');
 if(k.itPat({k:'g_ht'})!=='hinge'||k.itPat({k:'g_kb'})!=='hinge'||k.itPat({k:'l_sq'})!=='legs')issue('other leg mappings changed');
 const old={d:addD(TD,-1),id:'KB',t:'KB',rpe:6,vs:{pull:4,push:4,legs:4,hinge:10,core:0},ex:{'g_ab#0':[15,30],'g_45#0':[12,0]}};
 const neu={d:addD(TD,-2),id:'KA',t:'KA',rpe:6,vs:{pull:4,push:4,legs:0,hinge:6,core:0},vm:1,ex:{'g_ab#0':[15,30]}};
 D.logs=[vlog('2026-10-20','KA',{}),neu,old];const snap=JSON.stringify(D.logs);
 const t=k.vs7(TD);if(t.hinge!==16)issue('logs not read as logged (A-113: no old mapping): hinge '+t.hinge+' (expected 10 + 6)');
 if(JSON.stringify(D.logs)!==snap)issue('reading the stats changed the logs');
 const ci=k.cleanImport({v:3,logs:[neu,old]});if(!ci||ci.logs[0].vm!==1||ci.logs[1].vm!=null)issue('cleanImport: vm not kept/added as sent');
 const ci2=k.cleanImport({v:3,logs:[Object.assign({},neu,{vm:'<b>'}),Object.assign({},neu,{vm:99})]});if(!ci2||ci2.logs.some(l=>l.vm!=null&&!(l.vm>=0&&l.vm<=4)))issue('cleanImport: junk vm accepted');
 // a logged session today carries vm
 D.logs=[vlog('2026-10-20','KA',{})];const dy=k.day();dy.pick='KA';dy.fin={rpe:6};const c=k.ctx(TD),s=k.S('KA',c);s.blocks.forEach((b,bi)=>{const bix=b.bi!=null?b.bi:bi;b.items.forEach((it,ii)=>{if(k.curVar(it,k.LOC())>=0)dy.done['KA-'+bix+'-'+ii]=true;});});
 k.saveTrain();const l=D.logs[D.logs.length-1];if(l.vm!==4)issue('new log without vm (A-064: VMAP 4)');
 // pull far over the band: A-111 – pull sets are cut toward the cap (no swap), floors 2
 const z=boot(),k2=z.k,E=setup(k2,prof('Partner glutes'));E.logs=[vlog('2026-10-20','KA',{}),vlog(addD(TD,-5),'KB',{pull:6,push:4,hinge:4}),vlog(addD(TD,-3),'KC',{pull:3,push:3,legs:6,hinge:4}),vlog(addD(TD,-1),'KB',{pull:6,push:4,hinge:4})];
 const c2=k2.ctx(TD),s2=k2.S('KA',c2),v2=k2.volSets(s2,c2,'KA'),z0=boot(),k0=z0.k,E0=setup(k0,prof('Partner glutes'));E0.logs=[vlog('2026-10-20','KA',{})];const v0=k0.volSets(k0.S('KA',k0.ctx(TD)),k0.ctx(TD),'KA');
 if(s2.blocks.some(b=>b.items.some(it=>it.bx)))issue('a band swap is back (bx)');
 if(v2.pull>=v0.pull)issue('pull over the band: KA keeps '+v2.pull+' pull sets (empty band '+v0.pull+')');
 if(s2.min>90)issue('KA '+s2.min+' min');
 rep.push('Pull over the band, KA: pull '+v2.pull+' (empty band '+v0.pull+'), cap '+k2.bandCaps().pull);
 if(errs.length||z.errs.length)issue('JS errors '+errs.concat(z.errs).join('; '));}

// 8 Partner (favourites Barbell hip thrust + Cable kickbacks) and Beginner of the A-087 probe over 48 weeks (tests/fixtures/peaks.js,
// studio): the 7-day sums over the one limit are counted (t103 names them); every favourite in every planned unit with ≥ 2 sets
{const PK=require('./fixtures/peaks.js');['Partner','Beginner'].forEach(n=>{const {k,errs}=boot(),r=PK.run(k,PK.PROF[n],'2026-08-10',336),pk=PK.peaks(r,'2026-08-10');
  rep.push(n+' (48 weeks, A-087 profile): '+r.ses.length+' sessions, 7-day sums over the limit '+pk.length);
  /* A-088 (D-10): every favourite is in every session where it was planned (the strength units of the favourites), with ≥ 2 sets */
  const fo=r.ses.filter(e=>e.fav&&e.fav.length);fo.slice(0,5).forEach(e=>issue('A-088 '+n+' '+e.d+' '+e.id+': favourite '+e.fav.join(', ')));
  const pl=r.ses.filter(e=>PK.STRU.includes(e.id)&&!e.flags),miss=pl.filter(e=>(r.D.fav||[]).some(f=>!e.favs.includes(f)));
  if((r.D.fav||[]).length){rep.push('A-088 '+n+': favourites in '+(pl.length-miss.length)+' of '+pl.length+' planned strength units with ≥ 2 sets, left out for a peak '+fo.length);miss.slice(0,5).forEach(e=>issue('A-088 '+n+' '+e.d+' '+e.id+': a favourite is missing ('+e.favs.join(', ')+')'));}
  if(errs.length)issue('A-093 '+n+' JS errors '+errs.join('; '));});}

console.log('--- 48 weeks per profile (peak = most sets in 7 days, avg = per training week; H hinge / L legs / P pull / D push / C core) ---');rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
