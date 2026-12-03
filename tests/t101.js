// @name week-preview-no-minutes
// A-107 (M-1 of A-091, decision of the Captain 03.12.2026): the week preview builds a slightly different session for a day than
// the training page (fixed leg reserve instead of the look-ahead), so it names no length at all – only the kind of session.
// Checked on Captain (kickboxing days, muscle-up), Partner (Legs & glutes) and Runner after 6 weeks of history, on 7 test days each:
// a) the week strip and the detail of every tapped day (today included) contain no minutes ("min", "minutes", "≈"), but the
//    session's name (strip word, detail name); a run detail names its distance (km); kickboxing "class + mobility";
// b) Today's card of a strength day keeps "≈ N min", the training page of today keeps "⏱ ≈ N min";
// c) Express chosen today: the preview names it without "· 30 min", its goal without "30 minutes";
// d) planning unchanged: weekPlan entries still carry e.min for strength days (display only).
// Mutations red: "preview shows minutes again", "Today without minutes", "run distance missing".
const TB=require('./boot');const clock=require('./clock'),CLK='2026-12-03';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const {longSim,addD}=require('./fixtures/longsim.js');const PK=require('./fixtures/peaks.js');
const HTML=TB.html();
const P=[];const issue=m=>P.push(m);const rep=[];
const MINRX=/\bmin\b|\bminutes?\b|≈/i,START='2026-08-10',HIST=42;
const STRID=/^(KA|KB|KC|CH|HO|EX)$/;
let WINS=[];
function boot(html){const w=TB.window(html,CLK,{siv:1});WINS.push(w);while(WINS.length>2){try{WINS.shift().close();}catch(e){}}
  const errs=TB.errs(w);TB.run(w,html);return {w,k:w.__kz,d:w.document,errs};}
function check(html,tag){const out=[],seen={run:0,kick:0,str:0,today:0,ex:0};const bad=m=>out.push(tag+' '+m);
  for(const n of ['Captain','Partner','Runner']){const {k,d,errs}=boot(html);const D=PK.setup(k,PK.PROF[n],START);longSim(k,HIST,START,'prog',7);
    for(let j=0;j<7;j++){const td=addD(START,HIST+j);k.today(td);D.tab='start';k.render();
      const Pl=k.weekPlan(),strip=d.querySelector('.wkr');if(!strip){bad(n+' '+td+': no week strip');continue;}
      if(MINRX.test(strip.textContent))bad(n+' '+td+': strip shows minutes "'+strip.textContent+'"');
      const btn=()=>d.querySelectorAll('[data-a=wkday]');
      for(let i=0;i<Pl.length;i++){const e=Pl[i];if(!e.done&&!e.pause&&!e.rest&&STRID.test(e.id)&&!(e.min>0))bad(n+' '+e.d+': plan entry '+e.id+' lost e.min');
        btn()[i].click();const x=d.querySelector('.wkx');if(!x){bad(n+' '+e.d+': no detail');continue;}const t=x.textContent;
        if(MINRX.test(t))bad(n+' '+e.d+' '+e.id+': detail shows minutes "'+t+'"');
        const nm=String(e.name||'').replace(/\s*·\s*\d+\s*min\b.*$/,'');if(!nm||t.indexOf(nm)<0)bad(n+' '+e.d+' '+e.id+': detail without name "'+nm+'"');
        if(e.run&&!e.done){seen.run++;if(!/\d(?:\.\d+)? km\b/.test(t))bad(n+' '+e.d+' '+e.id+': run without distance "'+t+'"');}
        if(e.id==='KI'&&!e.done){seen.kick++;if(t.indexOf('class + mobility')<0)bad(n+' '+e.d+': kickboxing without its kind "'+t+'"');}
        if(STRID.test(e.id)&&!e.done)seen.str++;
        if(i===0)seen.today++;
        btn()[i].click();}
      /* b) Today's card keeps its minutes on a strength day */
      const r=k.recAll(td,false);if(r&&r.btn==='train'&&!(Pl[0]&&Pl[0].done)){const c=d.querySelector('.big.rec');const ct=c?c.textContent:'';
        if(!/≈ \d+ min/.test(ct))bad(n+' '+td+': Today card without minutes "'+ct.slice(0,80)+'"');
        D.tab='train';k.render();const du=d.querySelector('.dur');if(!du||!/≈ \d+ min/.test(du.textContent))bad(n+' '+td+': training page without minutes');}}
    /* c) Express today */
    if(n==='Captain'){const td=addD(START,HIST+7);k.today(td);k.day().ex='u';D.tab='start';k.render();const b=d.querySelectorAll('[data-a=wkday]')[0];
      if(k.weekPlan()[0].id!=='EX')bad('Express today not in the preview');else{seen.ex++;b.click();const t=(d.querySelector('.wkx')||{}).textContent||'';
        if(MINRX.test(t))bad('Express detail shows minutes "'+t+'"');if(t.indexOf(k.NAMES.EX.replace(/\s*·.*$/,''))<0)bad('Express detail without its name "'+t+'"');
        if(!/supersets/i.test(t))bad('Express detail lost its goal "'+t+'"');}
      D.tab='start';delete k.day().ex;k.render();}
    if(errs.length)bad(n+': runtime errors '+errs.join('; '));}
  return {out,seen};}

const A=check(HTML,'');A.out.forEach(issue);
rep.push('base: '+JSON.stringify(A.seen));
if(A.seen.run<3)issue('too few run days seen ('+A.seen.run+')');if(A.seen.kick<2)issue('too few kickboxing days seen ('+A.seen.kick+')');
if(A.seen.str<20)issue('too few strength days seen ('+A.seen.str+')');if(A.seen.ex<1)issue('Express case not reached');

const MUT=[
  ['preview shows minutes again','return {name:nm,goal:wkNoMin(e.goal),dur:""};}','return {name:nm,goal:wkNoMin(e.goal),dur:e.min?"≈ "+e.min+" min":""};}'],
  ['Today without minutes','return m?" · ≈ "+m+" min":"";}','return "";}'],
  ['run distance missing','return {name:nm,goal:wkFirst(ri.p),dur:h};}','return {name:nm,goal:wkFirst(ri.p),dur:""};}']];
MUT.forEach(([tg,from,to])=>{const h=TB.mutate(HTML,from,to);if(h===null){issue('mutation "'+tg+'": anchor missing');return;}
  let red;try{red=check(h,'['+tg+']').out.length>0;}catch(e){red=true;}rep.push('mutation "'+tg+'": '+(red?'red':'GREEN'));if(!red)issue('mutation "'+tg+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
