// @name week-budget
// A-116 (D-22, Captain 05.12.2026): the budget per pattern counts the training week – rest = band upper limit minus the
// sets logged this training week before today, spread over the sessions still to come; no rolling window.
// (a) sets of the week before leave the rest untouched; (b) sets of this week lower it by exactly their number, also the
// sets of a session outside the strength units (Skill session), a past-day entry (bl) never counts; (c) on the first day
// of a training week the rest is the whole band, whatever the days before held; (d) the share never passes the rest;
// (e) the built session stays inside the share plus the work outside the budget. Mutation: the rolling 6 days back → red.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-11-19';/* test day of this test, k.today and Date (tests/clock.js); a Thursday: day 4 of the training week that starts on 2026-11-16 */
const HTML=TB.html();const PROF=require('./fixtures/profiles.json');
const P=[];const issue=m=>P.push(m);const rep=[];
const V=['pull','push','legs','hinge','core'],TD=CLK,START='2026-09-21';
const addD=(d,n)=>new Date(Date.parse(d+'T12:00:00Z')+n*864e5).toISOString().slice(0,10);
const vlog=(d,id,vs,x)=>Object.assign({d,id,t:id,rpe:6,vs:Object.assign({pull:0,push:0,legs:0,hinge:0,core:0},vs)},x||{});
function boot(html){const w=TB.window(html,CLK);const errs=TB.errs(w);TB.run(w,html);const k=w.__kz,D=k.D(),p=PROF.find(x=>x.n==='Captain');
  Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:[],loc:'g',onb:true,seenFocus:true,seenFav:true,logs:[],ex:{},start:START,fav:[],never:[]});Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(TD);return {k,D,errs};}
const HISTORY=[vlog('2026-10-20','KA',{pull:6,push:6}),vlog('2026-10-23','KC',{legs:6,hinge:4})];
function check(html){const out=[];
  /* (a) the week before: 12 sets per pattern on its last three days */
  {const {k,D,errs}=boot(html);D.logs=HISTORY.concat([vlog(addD(TD,-6),'KA',{pull:12,push:12}),vlog(addD(TD,-5),'KC',{legs:12,hinge:12,core:12}),vlog(addD(TD,-4),'KB',{pull:2,push:2})]);
    const sh=k.dayShare('KA',k.ctx(TD));V.forEach(q=>{const hi=k.vBand(q)[1];if(sh._rest[q]!==hi)out.push('a: '+q+' rest '+sh._rest[q]+' after sets of the week before (band '+hi+')');});
    if(errs.length)out.push('a: JS '+errs.join('; '));}
  /* (b) this week: Monday KA, Tuesday a Skill session with sets, Wednesday a past-day entry */
  {const {k,D,errs}=boot(html);D.logs=HISTORY.concat([vlog(addD(TD,-3),'KA',{pull:5,push:4,core:2}),vlog(addD(TD,-2),'SK',{pull:2,core:3}),vlog(addD(TD,-1),'KC',{legs:9,hinge:9},{bl:1})]);
    const sh=k.dayShare('KB',k.ctx(TD)),want={pull:7,push:4,legs:0,hinge:0,core:5};
    V.forEach(q=>{const hi=k.vBand(q)[1];if(sh._rest[q]!==hi-want[q])out.push('b: '+q+' rest '+sh._rest[q]+' (band '+hi+' − '+want[q]+' sets this week)');
      if(sh[q]>sh._rest[q])out.push('d: '+q+' share '+sh[q]+' > rest '+sh._rest[q]);});
    /* (e) the session built from it */
    const c=k.ctx(TD),s=k.S('KB',c),v=k.volSets(s,c,'KB'),free=V.reduce((o,q)=>(o[q]=0,o),{});
    s.blocks.forEach(b=>{const all=k.bbFixed(b);b.items.forEach(it=>{const x=k.curVar(it,k.LOC());if(x<0||it.gone)return;if(it.fp){free[it.fp]+=it.fv||1;return;}const p=k.itPat(it,x);if(p&&(all||k.bbKeep(it)))free[p]+=k.setsOf(it,b,c,'KB');});});
    V.forEach(q=>{if(v[q]-free[q]>sh._rest[q])out.push('e: KB '+q+' budget work '+(v[q]-free[q])+' > rest of the week '+sh._rest[q]);});
    rep.push('this week pull 7, push 4, core 5 logged → rest '+V.map(q=>q+' '+sh._rest[q]).join(', ')+' · KB today '+V.map(q=>q+' '+v[q]).join(', '));
    if(errs.length)out.push('b: JS '+errs.join('; '));}
  /* (c) first day of a training week after a full week */
  {const {k,D,errs}=boot(html);k.today('2026-11-16');D.logs=HISTORY.concat([vlog('2026-11-13','KA',{pull:14,push:14}),vlog('2026-11-15','KC',{legs:14,hinge:14,core:14})]);
    const sh=k.dayShare('KA',k.ctx('2026-11-16'));V.forEach(q=>{const hi=k.vBand(q)[1];if(sh._rest[q]!==hi)out.push('c: '+q+' rest '+sh._rest[q]+' on the first day of the week (band '+hi+')');});
    if(errs.length)out.push('c: JS '+errs.join('; '));}
  return out;}
check(HTML).forEach(issue);
const M=TB.mutate(HTML,'if(l.bl||l.d<wk0||l.d>=TODAY)return;','if(l.bl||diff(l.d,TODAY)<1||diff(l.d,TODAY)>6)return;');
if(!M)issue('mutation "rolling 6 days": text not found');else{const m=check(M);rep.push('mutation "rolling 6 days": '+m.length+' finding(s)'+(m[0]?' – '+m[0]:''));if(!m.length)issue('mutation "rolling 6 days" stays green');}
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
