// @name next-goal
// A-040: next goal and standstill without a goal (L7, part 1). After a reached goal the Today page shows two goals and
// "No goal" (one tap): the next stage of the same goal and a related goal, never one that would already be met; run chain
// 5 → 10 → 21 → 25 → 30 → 42 km, then time goals. A-112: standstill without a goal is retired (no line).
const TB=require('./boot');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-11-16';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const html=TB.html();
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(){const w=TB.window(html,CLK);TB.run(w,html);return {w,k:w.__kz,d:w.document};}
const T0='2026-11-16';const J=x=>JSON.stringify(x);
function setup(k){const D=k.D();Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',focus:'bal',emph:'',kickDays:[],logs:[],start:'2026-06-01',short:false,goal:null});k.today(T0);return D;}
// 1 suggestions per goal
{const {k}=boot();const D=setup(k);Object.assign(D.profile,{mu:1,pull:10,dips:12,push:30,flSt:4,plSt:0,hsf:10,lsit:10});D.pr={'run:long':{km:5}};
  const ex={mu:[['mu',3],'pl'],/* front lever already at its last stage here, so the next related goal */pull:[['pull',15],'dips'],fl:[null,'pl'],d5:[['d10',10],'t5'],d10:[['d21',21],'t10'],d21:[['d25',25],'t10'],d25:[['d30',30],'t10'],d30:[['d42',42],'t10'],d42:[['t10',null],'t5']};
  const v0={mu:1,pull:10,fl:4,d5:5,d10:10,d21:21,d25:25,d30:30,d42:42};
  Object.keys(ex).forEach(g=>{const a=k.goalNextOf({k:g,v:v0[g]}),[same,rel]=ex[g];
    if(same){const x=a.find(y=>y.k===same[0]);if(!x||(same[1]!=null&&x.v!==same[1]))issue(g+': next stage '+J(same)+' missing: '+J(a));}
    if(!a.some(y=>y.k===rel))issue(g+': related goal '+rel+' missing: '+J(a));
    if(a.length>2)issue(g+': more than two suggestions');a.forEach(y=>{if(!k.GOALS[y.k])issue(g+': unknown goal '+y.k);});});
  // never one already met
  D.profile.pull=22;const a=k.goalNextOf({k:'pull',v:10});const p=a.find(y=>y.k==='pull');if(!p||p.v<=22)issue('pull suggestion already met: '+J(a));
  D.pr={'run:long':{km:26}};const b=k.goalNextOf({k:'d10',v:10});if(b.some(y=>y.k==='d21'||y.k==='d25'))issue('met run distance offered: '+J(b));if(!b.some(y=>y.k==='d30'))issue('chain does not skip met distances: '+J(b));
  ['d25','d30','d42'].forEach(q=>{if(!k.GOALS[q]||k.GOALS[q].km!==+q.slice(1))issue('goal '+q+' missing');});
  rep.push('mu 1 → '+k.goalNextOf({k:'mu',v:1}).map(x=>x.k+' '+x.v).join(', ')+' · d21 → '+k.goalNextOf({k:'d21',v:21}).map(x=>x.k+' '+x.v).join(', '));}
// 2 reached goal → card on Today, one tap, No goal
{const {k,d}=boot();const D=setup(k);D.profile.pull=8;k.setGoal('pull');D.goal.v=10;D.profile.pull=10;
  const m=k.goalCheck({d:T0,id:'CH',ex:{}});if(D.goal)issue('goal not archived at the target');if(!/one tap on Today/.test(m))issue('toast does not point to Today: '+m);
  if((D.goalNext||[]).length!==2)issue('two suggestions expected: '+J(D.goalNext));
  D.tab='start';k.render();const ch=[...d.querySelectorAll('[data-a=gnext]')];if(ch.length!==3)issue('Today shows '+ch.length+' choices, expected 3');
  if(!ch.some(x=>x.textContent==='No goal'))issue('no "No goal" choice');
  const want=D.goalNext[0];ch[0].click();const D2=k.D();if(!D2.goal||D2.goal.k!==want.k||D2.goal.v!==want.v)issue('one tap did not set the suggestion: '+J(D2.goal));
  if((D2.goalNext||[]).length)issue('suggestions not cleared after the choice');k.render();if(d.querySelector('[data-a=gnext]'))issue('card still shown');
  D2.goal=null;D2.goalNext=[{k:'dips',v:20}];k.render();d.querySelector('[data-a=gnext][data-k=none]').click();if(k.D().goal||(k.D().goalNext||[]).length)issue('No goal did not clear');
  // a suggestion met in the meantime is not shown
  const D3=k.D();D3.profile.dips=25;D3.goalNext=[{k:'dips',v:20}];k.render();if(d.querySelector('[data-a=gnext]'))issue('met suggestion still offered');}
// 3 backup: goalNext kept, junk refused, old backup without the field
{const {k}=boot();const c=k.cleanImport({v:3,goalNext:[{k:'pull',v:15},{k:'__proto__',v:1},{k:'xx',v:2},{k:'d25',v:'<b>'},{k:'dips',v:12},{k:'fl',v:3}]});
  if(J(c.goalNext)!==J([{k:'pull',v:15},{k:'dips',v:12}]))issue('goalNext import: '+J(c.goalNext));
  const o=k.cleanImport({v:3,logs:[]});if(J(o.goalNext)!=='[]')issue('old backup goalNext: '+J(o.goalNext));}
// 4 standstill without a goal (A-112: retired – no line and no measure without a goal)
{const {k,d}=boot();const D=setup(k);D.logs=[];for(let i=6;i>=1;i--)D.logs.push({d:addD0(T0,-7*i+1),id:'KC',t:'C',rpe:6,min:70,ex:{'g_ht#0':[10,60]}});
  D.ex={'g_ht#0':{r:10,w:60,d:D.logs[5].d,hold:false,n:'Barbell hip thrust',stall:0}};D.goal=null;
  if(k.platHTML())issue('plateau line without a goal: '+k.platHTML());
  D.tab='start';k.render();if(d.querySelector('.gplat'))issue('plateau line on the Today page without a goal');}
function addD0(s,n){return new Date(Date.parse(s)+n*864e5).toISOString().slice(0,10);}
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(p=>console.log(' - '+p));process.exit(0);
