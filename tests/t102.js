// @name never-preview-header
// A-109: three small corrections.
// a) D-14: an addition on the pain list that needs a catalogue stand-in never gets one on the Never list (Captain, units KA KB KC HO CH,
//    additions Dips, Barbell back squat, Leg extension, Pull-ups, Romanian deadlift, Barbell bench press with knee/shoulder/back/elbow pain):
//    the stand-ins picked with pain alone go on the Never list → every addition shows a form that is not on it; with every catalogue
//    exercise of those groups on the Never list → each such addition goes for today (pgone = its old name, place kept).
// b) I-91: Runner after 6 weeks, 10 test days: every run in the week preview carries the planned distance e.km, and the detail of a
//    later run day names exactly e.km of its plan entry (also where it differs from today's plan of that run, which must occur).
// c) I-78: the app day differs from the system day (tests/clock.js puts Date on the test day, k.today moves the app day 5 days on
//    and 40 days back): the header line shows the app day.
// Mutations red: "addPain without Never", "preview distance from today", "header from new Date()".
const TB=require('./boot');const clock=require('./clock'),CLK='2026-12-03';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const {longSim,addD}=require('./fixtures/longsim.js');const PK=require('./fixtures/peaks.js');
const HTML=TB.html();
const P=[];const issue=m=>P.push(m);const rep=[];
const ADDS=['Dips','Barbell back squat','Leg extension','Pull-ups','Romanian deadlift','Barbell bench press'],UNITS=['KA','KB','KC','HO','CH'];
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
let WINS=[];
function boot(html){const w=TB.window(html,CLK,{siv:1});WINS.push(w);while(WINS.length>2){try{WINS.shift().close();}catch(e){}}
  const errs=TB.errs(w);TB.run(w,html);return {w,k:w.__kz,d:w.document,errs};}
const addItems=(k,u)=>{const b=k.S(u,k.ctx(k.D().start)).blocks.find(x=>x.add);return b?b.items:[];};
function check(html,tag){const out=[],seen={stand:0,keptOff:0,gone:0,run:0,runDiff:0,head:0};const bad=m=>out.push(tag+' '+m);
  /* a) additions + pain + Never */
  {const {k,errs}=boot(html);const D=PK.setup(k,PK.PROF.Captain,CLK);const dy=k.day();dy.add=ADDS.slice();D.pain={k:true,s:true,b:true,e:true};
    const L=[],st={};UNITS.forEach(u=>addItems(k,u).forEach((it,i)=>{if(it.px&&!it.opts.some(o=>o.n===it.px)){const n=it.opts[it.fx].n;st[u+i]=it.px;if(L.indexOf(n)<0)L.push(n);}}));
    seen.stand=Object.keys(st).length;if(!L.length)bad('a: no catalogue stand-in for an addition with pain – the case is not reached');
    D.never=L.slice();
    UNITS.forEach(u=>addItems(k,u).forEach((it,i)=>{if(it.gone){if(!it.pgone)bad('a: '+u+' addition '+i+' gone without pgone');return;}
      const n=it.opts[it.fx].n;if(L.indexOf(n)>=0)bad('a: '+u+' addition '+i+' shows "'+n+'" from the Never list');else if(st[u+i])seen.keptOff++;}));
    /* every catalogue exercise of the stand-ins' groups on the Never list → no Never-free stand-in → pgone */
    const cat=k.favCatalog(),G={};L.forEach(n=>{const x=cat[n];if(x)G[k.kitGroup(x.it,x.v)]=1;});
    D.never=Object.keys(cat).filter(n=>{const x=cat[n];return G[k.kitGroup(x.it,x.v)];});
    UNITS.forEach(u=>addItems(k,u).forEach((it,i)=>{if(!st[u+i])return;
      if(!it.gone||it.pgone!==st[u+i])bad('a: '+u+' addition '+i+' ('+st[u+i]+') should go for today (pgone), shows "'+(it.gone?'gone':it.opts[it.fx].n)+'"');else seen.gone++;}));
    if(errs.length)bad('a: runtime errors '+errs.join('; '));}
  /* b) run distance in the week preview from the plan entry of that day */
  {const {k,d,errs}=boot(html);const D=PK.setup(k,PK.PROF.Runner,'2026-08-10');longSim(k,42,'2026-08-10','prog',7);
    for(let j=0;j<10;j++){const td=addD('2026-08-10',42+j);k.today(td);D.tab='start';k.render();const Pl=k.weekPlan();
      const btn=()=>d.querySelectorAll('[data-a=wkday]');
      for(let i=1;i<Pl.length;i++){const e=Pl[i];if(!e.run||e.done)continue;seen.run++;
        if(!(e.km>0)){bad('b: '+e.d+' '+e.id+': plan entry without e.km');continue;}
        if(e.km!==k.runPlan(e.id).km)seen.runDiff++;
        btn()[i].click();const t=(d.querySelector('.wkx')||{}).textContent||'';const m=t.match(/(\d+(?:\.\d+)?) km\b/);
        if(!m||parseFloat(m[1])!==e.km)bad('b: '+td+' → '+e.d+' '+e.id+': detail "'+(m?m[0]:t.slice(0,60))+'", plan entry '+e.km+' km');
        btn()[i].click();}}
    if(errs.length)bad('b: runtime errors '+errs.join('; '));}
  /* c) header line from the app day */
  {const {k,d,errs}=boot(html);const D=PK.setup(k,PK.PROF.Captain,CLK);
    for(const n of [5,-40]){const td=addD(CLK,n);k.today(td);D.tab='start';k.render();const sub=(d.getElementById('subline')||{}).textContent||'';
      const x=new Date(td+'T12:00:00'),want=DN[x.getDay()]+' '+x.getDate()+' '+MN[x.getMonth()]+' · Week ';
      if(sub.indexOf(want)!==0)bad('c: app day '+td+': header "'+sub+'", expected it to start "'+want+'"');else seen.head++;}
    if(errs.length)bad('c: runtime errors '+errs.join('; '));}
  return {out,seen};}

const A=check(HTML,'');A.out.forEach(issue);
rep.push('base: '+JSON.stringify(A.seen));
if(A.seen.stand<3)issue('too few additions with a catalogue stand-in ('+A.seen.stand+')');
if(A.seen.keptOff<A.seen.stand)issue('a: not every stand-in addition got a Never-free form ('+A.seen.keptOff+'/'+A.seen.stand+')');
if(A.seen.run<10)issue('too few run days seen ('+A.seen.run+')');if(A.seen.runDiff<1)issue('b: no run day whose plan differs from today – the case is not reached');
if(A.seen.head<2)issue('c: header case not reached');

const MUT=[
  ['addPain without Never','var pick=repCat(cat,g,loc,{used:used});/* D-14','var pick=(function(){var nv=D.never;D.never=[];try{return repCat(cat,g,loc,{used:used});}finally{D.never=nv;}})();/* D-14'],
  ['preview distance from today','if(e.km>0)h=fmtKg(e.km)+" km "+kd','if(e.km>0)h=fmtKg(runPlan(e.id).km)+" km "+kd'],
  ['header from new Date()','d=pd(TODAY);','d=new Date();']];
MUT.forEach(([tg,from,to])=>{const h=TB.mutate(HTML,from,to);if(h===null){issue('mutation "'+tg+'": anchor missing');return;}
  let red;try{red=check(h,'['+tg+']').out.length>0;}catch(e){red=true;}rep.push('mutation "'+tg+'": '+(red?'red':'GREEN'));if(!red)issue('mutation "'+tg+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
