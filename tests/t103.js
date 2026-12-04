// @name weekly-sets-proof
// A-111 (D-16, "duration follows content"): the proof that the weekly sets per pattern hold once nothing fills a session up
// to 60 min and bandFit is the one upper limit (6 days + today ≤ band upper limit + tolerance: + 2 emphasis/goal, + 4 the
// others, core none). 48 weeks × 5 profiles in the studio, every day follows recAll (tests/fixtures/peaks.js, progress
// course of t49): Captain, Partner legs (lower + favourites), Partner glutes (+ favourites), Runner, Beginner without
// favourites and emphasis. Per pattern and profile: the average of the weekly sums (logged l.vs, deload weeks left out) ≥ the
// band lower limit; every 7-day sum ≤ the upper limit + tolerance; no strength session over 90 min; ≥ 2 leg sessions per
// training week (deload left out); every favourite in each session with ≥ 2 sets. A value that does not hold is named with
// its number – the test is never loosened for it. Prints the table of the rapport (weekly average per pattern against the
// lower limit, mean and shortest session).
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=TB.html();
const PK=require('./fixtures/peaks.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const START='2026-01-05',DAYS=336,NAMES=['Captain','Partner','PartnerG','Runner','Beginner'];
const LBL={Captain:'Captain',Partner:'Partner legs',PartnerG:'Partner glutes',Runner:'Runner',Beginner:'Beginner'};
const day=d=>Math.round((Date.parse(d)-Date.parse(START))/864e5);
function legOf(l){return l.lg!=null?!!l.lg:(l.id==='KC'||l.id==='HO');}
const STR={KA:1,KB:1,KC:1,CH:1,DL:1,TE:1,HO:1,OW:1,EX:1};
const table=[];
NAMES.forEach(n=>{const w=TB.window(HTML,CLK),errs=TB.errs(w);TB.run(w,HTML);const k=w.__kz;
  const r=PK.run(k,PK.PROF[n],START,DAYS),D=r.D,weeks=[];
  for(let x=0;x<DAYS/7;x++)weeks.push({sum:PK.V.reduce((o,q)=>(o[q]=0,o),{}),leg:0,dl:false,lo:{},days:[]});
  r.ses.forEach(e=>{const x=Math.floor(day(e.d)/7);if(weeks[x]&&/deload/.test(e.flags))weeks[x].dl=true;});
  Object.keys(r.lim).forEach(d=>{const x=Math.floor(day(d)/7);if(weeks[x])PK.V.forEach(q=>{weeks[x].lo[q]=Math.max(weeks[x].lo[q]||0,r.lim[d].lo[q]);});});
  D.logs.forEach(l=>{if(l.bl)return;const x=Math.floor(day(l.d)/7);if(!weeks[x])return;if(l.vs)PK.V.forEach(q=>{weeks[x].sum[q]+=l.vs[q]||0;});if(STR[l.id]&&legOf(l))weeks[x].leg++;});
  const tw=weeks.filter(x=>!x.dl),row={n:LBL[n],avg:{},lo:{}};
  PK.V.forEach(q=>{const a=tw.reduce((s,x)=>s+x.sum[q],0)/tw.length,lo=Math.max(...tw.map(x=>x.lo[q]||0));row.avg[q]=Math.round(a*10)/10;row.lo[q]=lo;
    if(a<lo)issue(LBL[n]+' '+q+': weekly average '+row.avg[q]+' < band lower limit '+lo);});
  tw.forEach((x,i)=>{if(x.leg<2)issue(LBL[n]+' week '+(weeks.indexOf(x)+1)+': '+x.leg+' leg session(s)');});
  const st=r.ses.filter(e=>PK.STRU.includes(e.id)),mins=st.map(e=>e.min);
  st.forEach(e=>{if(e.min>90)issue(LBL[n]+' '+e.d+' '+e.id+' '+e.min+' min > 90');});
  row.mean=Math.round(mins.reduce((a,b)=>a+b,0)/mins.length);row.min=Math.min(...mins);row.max=Math.max(...mins);row.units=st.length;row.weeks=tw.length;
  /* one line per pattern: how many 7-day sums pass the limit, by how much at most, and the worst window */
  const pk=PK.peaks(r,START);row.peaks=pk.length;PK.V.forEach(q=>{const o=pk.filter(x=>x.q===q);if(!o.length)return;const w=o.reduce((a,x)=>x.sum-x.lim>a.sum-a.lim?x:a);
    issue(LBL[n]+' '+q+': '+o.length+' 7-day sums over the limit, at most +'+(w.sum-w.lim)+' ('+w.d+' '+w.sum+' > '+w.lim+': '+w.parts+')');});
  r.ses.forEach(e=>{(e.fav||[]).forEach(f=>issue(LBL[n]+' '+e.d+' '+e.id+' favourite '+f));});
  const favN=r.ses.reduce((a,e)=>a+(e.favs||[]).length,0);row.fav=favN;
  if((PK.PROF[n].fav||[]).length&&!favN)issue(LBL[n]+': no favourite in any session');
  if(errs.length)issue(LBL[n]+' JS errors '+errs.join('; '));
  table.push(row);});
rep.push('| Profile | pull | push | legs | hinge | core | mean min | shortest | longest | units | weeks | peaks over |');
rep.push('|---|---|---|---|---|---|---|---|---|---|---|---|');
table.forEach(r=>rep.push('| '+r.n+' | '+PK.V.map(q=>r.avg[q]+' / '+r.lo[q]).join(' | ')+' | '+r.mean+' | '+r.min+' | '+r.max+' | '+r.units+' | '+r.weeks+' | '+r.peaks+' |'));
rep.push('(weekly average of the training weeks / band lower limit; deload weeks left out)');
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
