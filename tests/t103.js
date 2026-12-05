// @name weekly-sets-proof
// @longrun
// A-114 (D-19 budget build, D-20): the proof that a session built from the week's budget per pattern holds the band.
// 48 weeks × 5 profiles in the studio, every day follows recAll (tests/fixtures/peaks.js, progress course of t49): Captain,
// Partner legs (lower + Always include), Partner glutes (+ Always include), Runner, Beginner without Always include.
// Stones: (1) per pattern the average of the weekly sums (logged l.vs, deload weeks left out) ≥ the band lower limit;
// (2) every training-week sum ≤ the band upper limit (D-22, no tolerance), unless the overhang is covered by the sets of that week that
// stand outside the budget: Always include, goal anchor, skill/trial/test work (CH trial block, skill blocks, fixed load items,
// the Test and Skill sessions), the emphasis anchor (D-21, A-115) and deload (Deload session, deload weeks); (3) ≥ 2 leg sessions
// per training week with at least two strength sessions (deload left out; the other weeks are listed in the output, A-115);
// (4) Always include in every strength session it fits (not on the Never list).
// Every stone has a mutation that must turn red. A value that does not hold is named with its number – the test is never
// loosened for it. Prints the table of the rapport (weekly average per pattern, mean and shortest session).
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=TB.html();
const PK=require('./fixtures/peaks.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const START='2026-01-05',DAYS=336,NAMES=['Captain','Partner','PartnerG','Runner','Beginner'];
const LBL={Captain:'Captain',Partner:'Partner legs',PartnerG:'Partner glutes',Runner:'Runner',Beginner:'Beginner'};
const day=d=>Math.round((Date.parse(d)-Date.parse(START))/864e5);
function legOf(l){return l.lg!=null?!!l.lg:(l.id==='KC'||l.id==='HO');}
const STR={KA:1,KB:1,KC:1,CH:1,DL:1,TE:1,HO:1,OW:1,EX:1},FAVIDS={KA:1,KB:1,KC:1,CH:1,HO:1};
/* sets of a planned session that stand outside the budget, per pattern */
function exempt(k,e){const o=PK.V.reduce((a,q)=>(a[q]=0,a),{}),c=k.ctx(e.d),loc=k.LOC(),s=e.s;
  if(e.id==='DL'||e.id==='TE'||e.id==='SK'||/deload/.test(e.flags)){const v=k.volSets(s,c,e.id);PK.V.forEach(q=>o[q]=v[q]);return o;}
  s.blocks.forEach(b=>{const all=b.fav||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng;b.items.forEach(it=>{const v=k.curVar(it,loc);if(v<0||it.gone)return;
    if(it.fp){if(o[it.fp]!=null)o[it.fp]+=it.fv||1;return;}const p=k.itPat(it,v);if(!p)return;
    if(all||it.gx||it.test||it.anc||k.isFavIt(it))o[p]+=k.setsOf(it,b,c,e.id);});});return o;}
function check(html,only){const out={avg:[],peak:[],leg:[],fav:[]},table=[],one=[];
  NAMES.forEach(n=>{if(only&&!only.includes(n))return;const w=TB.window(html,CLK),errs=TB.errs(w);TB.run(w,html);const k=w.__kz;
    const r=PK.run(k,PK.PROF[n],START,DAYS),D=r.D,weeks=[],ex={};
    for(let x=0;x<DAYS/7;x++)weeks.push({sum:PK.V.reduce((o,q)=>(o[q]=0,o),{}),leg:0,str:0,dl:false,lo:{}});
    r.ses.forEach(e=>{const x=Math.floor(day(e.d)/7);if(weeks[x]&&/deload/.test(e.flags))weeks[x].dl=true;ex[e.d+e.id]=exempt(k,e);});
    Object.keys(r.lim).forEach(d=>{const x=Math.floor(day(d)/7);if(weeks[x])PK.V.forEach(q=>{weeks[x].lo[q]=Math.max(weeks[x].lo[q]||0,r.lim[d].lo[q]);});});
    D.logs.forEach(l=>{if(l.bl)return;const x=Math.floor(day(l.d)/7);if(!weeks[x])return;if(l.vs)PK.V.forEach(q=>{weeks[x].sum[q]+=l.vs[q]||0;});if(STR[l.id]){weeks[x].str++;if(legOf(l))weeks[x].leg++;}});
    const tw=weeks.filter(x=>!x.dl),row={n:LBL[n],avg:{},lo:{}};
    PK.V.forEach(q=>{const a=tw.reduce((s,x)=>s+x.sum[q],0)/tw.length,lo=Math.max(...tw.map(x=>x.lo[q]||0));row.avg[q]=Math.round(a*10)/10;row.lo[q]=lo;
      if(a<lo)out.avg.push(LBL[n]+' '+q+': weekly average '+row.avg[q]+' < band lower limit '+lo);});
    tw.forEach(x=>{const wn=weeks.indexOf(x)+1;if(x.str<2){one.push(LBL[n]+' week '+wn+': '+x.str+' strength session(s)');return;}if(x.leg<2)out.leg.push(LBL[n]+' week '+wn+': '+x.leg+' leg session(s) in '+x.str+' strength session(s)');});
    /* (2) every training-week sum against the band upper limit (D-22); the overhang must be covered by the week's sets outside the budget */
    const L=D.logs.filter(l=>l.vs&&!l.bl);let pk=0,cov=0;
    weeks.forEach((x,wi)=>{const win=L.filter(l=>Math.floor(day(l.d)/7)===wi);if(!win.length)return;const lim=r.lim[win[win.length-1].d];if(!lim)return;
      PK.V.forEach(q=>{const sum=x.sum[q],hi=lim.hi[q];if(sum<=hi)return;
        const free=win.reduce((a,l)=>a+((ex[l.d+l.id]||{})[q]||0),0);if(sum-hi<=free){cov++;return;}pk++;
        out.peak.push(LBL[n]+' '+q+' week '+(wi+1)+': '+sum+' > '+hi+', outside the budget only '+free+' ('+win.filter(l=>l.vs[q]).map(l=>l.d.slice(5)+' '+l.id+' '+l.vs[q]).join(', ')+')');});});
    /* (4) Always include in every strength session it fits */
    const favs=(PK.PROF[n].fav||[]);r.ses.forEach(e=>{if(!FAVIDS[e.id])return;favs.forEach(f=>{if(!(e.favs||[]).includes(f))out.fav.push(LBL[n]+' '+e.d+' '+e.id+': '+f+' missing');});(e.fav||[]).forEach(f=>out.fav.push(LBL[n]+' '+e.d+' '+e.id+' '+f));});
    if(errs.length)out.avg.push(LBL[n]+' JS errors '+errs.join('; '));
    const st=r.ses.filter(e=>PK.STRU.includes(e.id)),mins=st.map(e=>e.min);
    row.mean=Math.round(mins.reduce((a,b)=>a+b,0)/mins.length);row.min=Math.min(...mins);row.max=Math.max(...mins);row.units=st.length;row.weeks=tw.length;row.pk=pk;row.cov=cov;
    table.push(row);});
  return {out,table,one};}
const R0=check(HTML);
rep.push('| Profile | pull | push | legs | hinge | core | mean min | shortest | longest | units | weeks | over, covered | over, not covered |');
rep.push('|---|---|---|---|---|---|---|---|---|---|---|---|---|');
R0.table.forEach(r=>rep.push('| '+r.n+' | '+PK.V.map(q=>r.avg[q]+' / '+r.lo[q]).join(' | ')+' | '+r.mean+' | '+r.min+' | '+r.max+' | '+r.units+' | '+r.weeks+' | '+r.cov+' | '+r.pk+' |'));
rep.push('(weekly average of the training weeks / band lower limit; deload weeks left out; training-week sums over the band upper limit)');
rep.push('weeks with fewer than two strength sessions (stone 3 does not apply): '+(R0.one.length?R0.one.join('; '):'none'));
Object.keys(R0.out).forEach(q=>R0.out[q].forEach(issue));
/* mutations: each stone must see its own break */
const MUT=[
  ['avg','share a third','out[p]=Math.floor(Math.ceil(rest/n)*f);','out[p]=Math.floor(Math.ceil(rest/n)*f/3);',['Captain']],
  ['peak','share ignores the week so far','var rest=Math.max(0,vBand(p)[1]-u[p])','var rest=vBand(p)[1]',['Captain']],
  ['leg','no compact leg block','legB=!lowE&&(kcOld||h.legW<2)&&!painU("leg")','legB=false',['Captain','Runner']],
  ['fav','Always include is budget work','function bbFixed(b){return b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.rehab||b.fav;}\nfunction bbKeep(it){return it.gx||it.test||it.fp||it.anc||isFavIt(it);}','function bbFixed(b){return b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.rehab;}\nfunction bbKeep(it){return it.gx||it.test||it.fp||it.anc;}',['PartnerG']]];
MUT.forEach(([st,name,from,to,who])=>{const h=TB.mutate(HTML,from,to);if(!h){issue('mutation "'+name+'": text not found');return;}
  const m=check(h,who).out[st];rep.push('mutation "'+name+'" ('+st+'): '+m.length+' finding(s)'+(m[0]?' – '+m[0]:''));if(!m.length)issue('mutation "'+name+'" stays green (stone '+st+')');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
