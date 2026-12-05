// @name budget-build
// A-114 (D-19, D-20): the bottom-up build of a strength session from the week's budget per pattern. Every planned band
// unit (KA KB KC CH HO) of 6 weeks × 3 profiles (Captain, Partner legs with Always include, Partner glutes with Always
// include), built at plan time, must hold: (a) warm-up first, cool-down (5 min) last; (b) Always include in every session
// with its own sets (3), never fewer; (c) every budget exercise has ≥ 2 sets (rounds); (d) per pattern the budget work of
// today ≤ today's share (s.share); a pattern whose share is under 2 has no budget work; (e) around 90 min nothing more
// comes in: a session over 90 min holds no budget work beyond the first exercise that passed it; (f) the reason line
// "<pattern>: n of m sets this week" names the pattern with the most sets today; (g) a tired day keeps the same exercises
// with fewer sets; (h) D-21: the emphasis anchor stands outside the budget like Always include – every anchor of the unit's pool
// (the build before the budget, noBudget) is in the session with its own sets (≥ 2), also for Partner legs and Partner glutes
// with two hip Always include items. Mutations must turn red: floor 1 set, share ignored, Always include cut to 2, no reason
// line, anchor as budget work.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=TB.html();
const PK=require('./fixtures/peaks.js'),{longSim}=require('./fixtures/longsim.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const START='2026-01-05',DAYS=42,BAND={KA:1,KB:1,KC:1,CH:1,HO:1},PATN={pull:'Pull',push:'Push',legs:'Legs',hinge:'Glutes & hamstrings',core:'Core'};
function units(k,s,c,id){const loc=k.LOC(),o=[];s.blocks.forEach(b=>{if(k.bbFixed(b))return;b.items.forEach(it=>{const v=k.curVar(it,loc);if(v<0||it.gone||k.bbKeep(it)||!it.k||it.f||it.iso||it.test)return;
  o.push({b,it,p:k.itPat(it,v),n:k.setsOf(it,b,c,id),name:it.opts[v].n});});});return o;}
function check(html,names){const out=[],cnt={ses:0,fav:0,tired:0,anc:0};
  names.forEach(n=>{const w=TB.window(html,CLK),errs=TB.errs(w);TB.run(w,html);const k=w.__kz;PK.setup(k,PK.PROF[n],START);
    longSim(k,DAYS,START,'prog',7,ev=>{if(ev.type!=='session'||!BAND[ev.id])return;const s=ev.s,id=ev.id,d=ev.d,c=k.ctx(d),tag=n+' '+d+' '+id,loc=k.LOC();cnt.ses++;
      /* (a) */const bl=s.blocks;if(!bl[0]||!bl[0].warm)out.push(tag+': warm-up not first');if(!bl[bl.length-1]||!bl[bl.length-1].cool)out.push(tag+': cool-down not last');
      /* (b) */(k.D().fav||[]).forEach(f=>{let seen=0;bl.forEach(b=>b.items.forEach(it=>{const v=k.curVar(it,loc);if(v>=0&&it.opts[v].n===f&&!it.gone){seen=1;const m=k.setsOf(it,b,c,id);if(b.fav&&m<3)out.push(tag+': Always include '+f+' '+m+' sets');}}));if(!seen&&!k.isNever(f))out.push(tag+': Always include '+f+' missing');else cnt.fav++;});
      const U=units(k,s,c,id);
      /* (c) */U.forEach(u=>{if(u.p&&u.n<2)out.push(tag+': '+u.name+' '+u.n+' set(s)');});
      /* (d) */const sh=s.share||{},use={};U.forEach(u=>{if(u.p)use[u.p]=(use[u.p]||0)+u.n;});
      Object.keys(use).forEach(p=>{if(sh[p]==null)out.push(tag+': no share for '+p);else if(use[p]>sh[p])out.push(tag+': '+p+' budget work '+use[p]+' > share '+sh[p]);});
      /* (e) */if(s.min>92&&U.length>1&&!s.taper)out.push(tag+': '+s.min+' min with '+U.length+' budget exercises');
      /* (f) */const v=k.volSets(s,c,id);let bp='';PK.V.forEach(p=>{if(v[p]>0&&(!bp||v[p]>v[bp]))bp=p;});
      if(bp&&!(s.why||'').startsWith(PATN[bp]+': '))out.push(tag+': reason line "'+(s.why||'')+'" (most sets: '+bp+')');
      else if(bp&&!/^[A-Za-z &]+: \d+ of \d+ sets this week$/.test(s.why))out.push(tag+': reason line form "'+s.why+'"');
      /* (h) */k.noBudget(true);let pool;try{pool=k.S(id,c);}finally{k.noBudget(false);}
      pool.blocks.forEach(b=>{if(!b.lowb)return;b.items.forEach(it=>{if(!it.anc||it.gone||k.curVar(it,loc)<0)return;const nm=it.opts[k.curVar(it,loc)].n;let m=-1;
        bl.forEach(b2=>b2.items.forEach(x=>{const v=k.curVar(x,loc);if(v>=0&&!x.gone&&x.anc&&x.opts[v].n===nm)m=Math.max(m,k.setsOf(x,b2,c,id));}));
        cnt.anc++;if(m<0)out.push(tag+': emphasis anchor '+nm+' missing');else if(m<2)out.push(tag+': emphasis anchor '+nm+' '+m+' set(s)');});});
      /* (g) */if(cnt.ses%5===0){const dy=k.day();dy.ready=3;const t=k.S(id,c);delete dy.ready;const a=units(k,s,c,id).map(u=>u.name).sort().join(),b=units(k,t,c,id).map(u=>u.name).sort().join();
        cnt.tired++;if(a!==b)out.push(tag+': tired day changes the exercises');}
    });
    if(errs.length)out.push(n+' JS errors '+errs.join('; '));});
  return {out,cnt};}
const R0=check(HTML,['Captain','Partner','PartnerG']);R0.out.forEach(issue);
rep.push('band sessions '+R0.cnt.ses+', Always include seen '+R0.cnt.fav+' times, emphasis anchors '+R0.cnt.anc+', tired builds '+R0.cnt.tired);
if(R0.cnt.anc<20)issue('only '+R0.cnt.anc+' emphasis anchors measured');
if(R0.cnt.ses<40)issue('only '+R0.cnt.ses+' band sessions measured');
const MUT=[
  ['floor 1 set','var cap=u.max!=null?Math.min(2,u.max):2;','var cap=1;'],
  ['share ignored','VPAT.forEach(function(p){o[p]=(lm&&','VPAT.forEach(function(p){o[p]=99+(lm&&'],
  ['Always include cut to 2','function bbFixed(b){return b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.rehab||b.fav;}','function bbFixed(b){if(b.fav)b.items.forEach(function(it){it.ts=2;});return b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.rehab||b.fav;}'],
  ['no reason line','s.why=bp?','s.why=false?'],
  ['anchor as budget work','it.fp||it.anc||isFavIt(it)','it.fp||isFavIt(it)',['Partner','PartnerG']]];
MUT.forEach(([name,from,to,who])=>{const h=TB.mutate(HTML,from,to);if(!h){issue('mutation "'+name+'": text not found');return;}
  const m=check(h,who||['Partner']).out;rep.push('mutation "'+name+'": '+m.length+' finding(s)'+(m[0]?' – '+m[0]:''));if(!m.length)issue('mutation "'+name+'" stays green');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
