// @name daily-form
// A-112 (P-8/A-047 slimmed): Tired is one chip on the training page of a strength session, no Extra. Without the tap
// (also with an old readiness value 1 or 2) the plan is unchanged; with it every exercise gives one set (floor 2), circuits
// one round (floor 2), anchors and goal anchors keep theirs, loads and variations stay, warm-up/cool-down complete, a due
// Skill Trial waits; no "good", no ⅔ target, no 45 min floor, no tired3 card. Log rd 3, passive stats line, backup fields,
// Plain-safe hint; Playwright 390×844 screenshot of the chip.
const TB=require('./boot');const fs=require('fs'),path=require('path');const R=path.resolve(__dirname,'..');
const clock=require('./clock'),CLK='2026-11-16';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const html=TB.html();
const {sim,addD,doTrain,sig}=require('./fixtures/sim.js');const PROF=require('./fixtures/profiles.json');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(pre){const w=TB.window(html,CLK);const errs=TB.errs(w);if(pre)w.localStorage.setItem('kz_app_v3',JSON.stringify(pre));
  TB.run(w,html);const $=s=>w.document.querySelector(s);
  const click=s=>{const e=$(s);if(!e){issue('missing '+s);return false;}e.click();return true;};
  return {w,k:w.__kz,errs,$,click,txt:()=>w.document.getElementById('app').textContent};}
const START='2026-09-21',V=['pull','push','legs','hinge','core'];const prof=n=>PROF.find(p=>p.n===n);
function setup(k,p,start){const D=k.D();Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:p.kick,loc:'g',onb:true,seenFocus:true,seenFav:true,logs:[],ex:{},start:start||START,short:false,fav:(p.fav||[]).slice(),never:[],tab:'start'});
  Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(start||START);return D;}
function simR(k,days,rd,cb){const D=k.D();let s=START;for(let i=0;i<days;i++){k.today(s);if(rd)k.day().ready=rd;const r=k.recAll(s,false);
    if(r.btn==='kick')D.logs.push({d:s,id:'KI',t:'KI',rpe:6});else if(r.btn==='run')D.logs.push({d:s,id:r.id,t:r.id,rpe:6,km:5,min:30});
    else if(r.id==='RS')D.logs.push({d:s,id:'RS',t:'RS',rpe:4});else{const ss=doTrain(k,r.id);if(cb)cb(r.id,ss,s);}s=addD(s,1);}}
const tot=(k,s,c,id)=>{let n=0;s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(k.curVar(it,k.LOC())<0||!it.k||it.f||it.iso||it.test)return;n+=k.setsOf(it,b,c,id);});});return n;};
const hist=(k,p,days)=>{const z=boot(),D=setup(z.k,p,START);simR(z.k,days||28,0);return z;};

// 1 no tap (also an old value 1 or 2): identical plans; the tap changes them
PROF.forEach(p=>{const z=hist(boot().k,p),k=z.k,D=k.D();const td=addD(START,28);k.today(td);const c=k.ctx(td);
  ['KA','KB','KC'].forEach(id=>{const a=sig(k,k.S(id,c));k.day().ready=1;const b=sig(k,k.S(id,c));k.day().ready=2;const e=sig(k,k.S(id,c));k.day().ready=3;const t=sig(k,k.S(id,c)),tT=tot(k,k.S(id,c),c,id);delete k.day().ready;const tN=tot(k,k.S(id,c),c,id);
    if(a!==b||a!==e)issue(p.n+' '+id+': plan changes without the Tired tap');
    const big=k.S(id,c).blocks.some(bb=>!bb.warm&&!bb.cool&&!bb.trial&&!bb.add&&bb.items.some(it=>it.k&&!it.f&&!it.iso&&!it.test&&!it.anc&&!it.gx&&k.curVar(it,'g')>=0&&k.setsOf(it,bb,c,id)>2));
    if(tT>=tN&&big)issue(p.n+' '+id+': Tired changes nothing ('+tN+' → '+tT+' sets)');});
  if(z.errs.length)issue(p.n+' JS errors '+z.errs.join('; '));});
// 2 tired vs normal for every profile × KA/KB/KC in week 5 and 10: one set less per exercise (floor 2), anchors keep theirs
[28,63].forEach(off=>PROF.forEach(p=>{const z=hist(boot().k,p,off),k=z.k,D=k.D();const td=addD(START,off);k.today(td);const c=k.ctx(td);const wkN=off/7+1;
  ['KA','KB','KC'].forEach(id=>{
    const per=(s,f)=>{const m={};s.blocks.forEach(b=>{if(b.warm||b.cool||b.add||b.trial||b.rehab)return;b.items.forEach(it=>{const v=k.curVar(it,'g');if(v<0||!it.k||it.f||it.iso||it.test)return;m[it.k]=f(it,b,v);});});return m;};
    delete k.day().ready;const sn=k.S(id,c),nn=tot(k,sn,c,id),sN=per(sn,(it,b)=>[k.setsOf(it,b,c,id),!!(it.anc||it.gx)]);
    k.day().ready=3;const st=k.S(id,c),nt=tot(k,st,c,id),sT=per(st,(it,b)=>[k.setsOf(it,b,c,id),!!(it.anc||it.gx)]);
    if(nt>nn)issue(p.n+' '+id+': tired '+nt+' sets > normal '+nn);
    Object.keys(sT).forEach(q=>{if(!sN[q])return;const a=sN[q][0],t=sT[q][0],an=sN[q][1],want=an?a:(a>2?a-1:a);
      if(t!==want)issue(p.n+' '+id+' week '+wkN+' '+q+(an?' (anchor)':'')+': tired '+t+' of '+a+' sets, expected '+want);});
    delete k.day().ready;const wN=per(sn,(it,b,v)=>it.opts[v].n+'|'+(it.opts[v].w?k.target(it,v).w:''));k.day().ready=3;const wT=per(st,(it,b,v)=>it.opts[v].n+'|'+(it.opts[v].w?k.target(it,v).w:''));
    Object.keys(wT).forEach(q=>{if(wN[q]!=null&&wN[q]!==wT[q])issue(p.n+' '+id+' '+q+': load or variation changed when tired '+wN[q]+' → '+wT[q]);});
    const wc=s=>s.blocks.filter(b=>b.warm||b.cool).map(b=>b.name+':'+b.items.length).join();if(wc(sn)!==wc(st))issue(p.n+' '+id+': warm-up/cool-down shortened when tired');
    rep.push(p.n+' '+id+' week '+wkN+': normal '+nn+' sets / '+sn.min+' min · tired '+nt+' sets / '+st.min+' min');});
  D.tab='train';k.day().pick='KC';k.day().ready=3;k.render();if(!/3–4 reps before failure/.test(z.txt()))issue(p.n+': no "3–4 reps before failure" hint');
  if(z.errs.length)issue(p.n+' JS errors '+z.errs.join('; '));}));
// 3 no tests on a tired day: a due Skill Trial waits; no tired3 card any more
{const z=boot(),k=z.k,D=setup(k,prof('Partner glutes'));let td=null;let s=START;
 for(let i=0;i<70&&!td;i++){k.today(s);const r=k.recAll(s,false);if(r.id==='CH'&&r.btn==='train'){td=s;break;}
   if(r.btn==='kick')D.logs.push({d:s,id:'KI',t:'KI',rpe:6});else if(r.btn==='run')D.logs.push({d:s,id:r.id,t:r.id,rpe:6,km:5,min:30});else if(r.id==='RS')D.logs.push({d:s,id:'RS',t:'RS',rpe:4});else doTrain(k,r.id);s=addD(s,1);}
 if(!td)issue('no Skill Trial day found for the tired check');else{k.day().ready=3;const t=k.recTrain(td,'g',false);if(t.id==='CH'||!/Skill Trial waits/.test(t.why))issue('tired day still plans the Skill Trial: '+JSON.stringify(t));
   delete k.day().ready;if(k.recTrain(td,'g',false).id!=='CH')issue('Skill Trial gone without the tired tap');}
 const t0=k.today();[6,3,1].forEach(n=>D.logs.push({d:addD(t0,-n),id:'KA',t:'KA',rpe:6,rd:3}));D.logs.sort((a,b)=>a.d<b.d?-1:1);D.tab='start';k.render();
 if(z.$('.tired3'))issue('tired3 card still shown (A-112: retired)');
 if(z.errs.length)issue('JS errors '+z.errs.join('; '));}
// 4 stats line, backup fields, junk
{const {k,errs,txt}=boot(),D=setup(k,prof('Captain'),'2026-10-01');k.today('2026-11-16');
 [[1,1],[3,3],[5,3],[8,3],[10,2]].forEach(([n,r])=>D.logs.push({d:addD('2026-11-16',-n),id:'KA',t:'x',rpe:6,rd:r}));D.tab='stand';k.render();
 if(!/Tired 3 times in 4 weeks/.test(txt()))issue('no passive tired line in the stats');
 const ci=k.cleanImport({v:3,opt:{ready:true},logs:[{d:'2026-11-10',id:'KA',t:'x',rd:3},{d:'2026-11-11',id:'KA',t:'x',rd:7},{d:'2026-11-12',id:'KA',t:'x',rd:'<b>'}],days:{'2026-11-16':{ready:3},'2026-11-15':{ready:9}}});
 if(!ci||ci.logs[0].rd!==3||ci.logs[1].rd!=null||ci.logs[2].rd!=null||!ci.days['2026-11-16']||ci.days['2026-11-16'].ready!==3||(ci.days['2026-11-15']&&ci.days['2026-11-15'].ready!=null))issue('backup readiness fields wrong '+JSON.stringify(ci&&[ci.logs.map(l=>l.rd),ci.days]));
 if(errs.length)issue('JS errors '+errs.join('; '));}
// 5 UI: the chip, toggle, hint; no Extra; not on a recovery session; Plain-safe
{const {k,errs,click,txt,$}=boot(),D=setup(k,prof('Captain'),'2026-10-01');k.today('2026-11-16');D.tab='mehr';k.render();
 if(/Daily readiness check/.test(txt())||$('[data-a=opt][data-k=ready]'))issue('Extras still have a readiness switch');
 D.tab='train';k.day().pick='KB';k.render();if(!$('.chips.trow [data-a=tired]'))issue('no Tired chip in the chip row');click('[data-a=tired]');if(k.day().ready!==3)issue('tap Tired not stored');
 if(!/3–4 reps before failure/.test(txt()))issue('tired hint missing in the UI');click('[data-a=tired]');if(k.day().ready)issue('second tap did not clear');
 k.day().pick='RS';k.render();if($('[data-a=tired]'))issue('Tired chip on a recovery session');
 D.theme='plain';k.day().pick='KA';k.day().ready=3;k.render();if(/warrior|emperor|crusade/i.test(($('.rdnote')||{}).textContent||''))issue('Plain theme with Warhammer wording');
 if(errs.length)issue('UI JS errors '+errs.join('; '));}
// 6 Playwright 390×844
(async()=>{let chromium;try{({chromium}=require('playwright'));}catch(e){issue('playwright missing');return done();}
 const guard=require('./netguard');const b=await chromium.launch();const errs=[];const p=await TB.page(b,CLK,errs);await p.setViewportSize({width:390,height:844});await guard(p,errs);
 await p.goto('file://'+R+'/.build/index.html');
 await p.evaluate(()=>{const k=window.__kz,D=k.D();Object.assign(D,{onb:true,seenFocus:true,seenFav:true,loc:'g',start:'2026-08-03',tab:'train',bkTs:Date.now()});localStorage.setItem('kz_app_v3',JSON.stringify(D));});
 await p.reload();await p.waitForTimeout(150);await p.evaluate(()=>{const k=window.__kz;k.day().pick='KC';k.render();});await p.waitForTimeout(80);
 const t=p.locator('[data-a=tired]');if(!await t.count())issue('playwright: no tired chip');else{await t.click();await p.waitForTimeout(80);await p.screenshot({path:R+'/.build/t37-tired.png'});}
 const ow=await p.evaluate(()=>document.documentElement.scrollWidth);if(ow>390)issue('playwright overflow '+ow);
 if(errs.length)issue('playwright errors: '+errs.join('; '));await b.close();done();})().catch(e=>{issue('crash: '+e.stack);done();});
function done(){console.log(rep.join('\n'));console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));process.exit(P.length?1:0);}
