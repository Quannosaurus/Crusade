// @name run-start-long-run
// A-121. Properties:
// a) D-25: no recommended long run over 110 % of the longest run of the last 30 days (before there is a history: of the start value
//    given), except on the goal day; the long run is never shorter than the easy run – three new runners (does not run yet,
//    20 km a week with 8 km, 35 km a week with 14 km), 12 weeks each, every day follows the recommendation, runs rated easy, fine or mixed.
// b) the runner with 35 km a week and a longest run of 14 km: outside deload and taper the long run never falls under 14 km.
// c) start values only: with 2 weeks of runs the answer changes nothing any more; without an answer the plan is as before;
//    who does not run yet starts with the form "20–30 min easy" with walking breaks and no hard run in the first 4 weeks.
// d) the day before a dated run goal: recovery or a short easy run, no leg work, no hard or long run – Today, the training page and
//    the week preview agree (3 focuses, with and without kickboxing); the own choice stays open; on the goal day the run stands.
// e) goal card: the sentence stands when the time is not enough and names the longest run possible, it stays away when it is
//    enough, without a date and for other goals.
// f) onboarding and More ask with the run focus or a run goal, both values can stay empty; backup keeps them, junk goes, an old
//    backup without the field loads unchanged.
// One mutation per point must turn it red.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* test day (tests/clock.js) */
const {addD}=require('./fixtures/longsim.js');const PK=require('./fixtures/peaks.js');
const HTML=TB.html(),START='2026-01-05';
const P=[];const issue=m=>P.push(m);const rep=[];
const RUN={'does not run yet':{startP:'s0',rs:[['n',true]]},'20 km a week':{startP:'s1',rs:[['w',20],['l',8]]},'35 km a week':{startP:'s2',rs:[['w',35],['l',14]]}};
function boot(html){const z=TB.open(html,CLK,{siv:1});return Object.assign(z,{D:z.k.D()});}
function setup(z,n,o){const {k}=z,D=PK.setup(k,Object.assign({},PK.PROF.Runner,o||{}),START);Object.assign(D,{seenFocus:true,favP:true,startP:RUN[n].startP});RUN[n].rs.forEach(x=>k.rsSet(...x));return D;}
const isRun=l=>['RE','RH','RI'].includes(l.id);
/* every day follows recAll; runs through saveRun with the planned distance; strength as plain entries */
function days(z,n,cb,rate){const {k,D}=z;let j=0;for(let i=0;i<n;i++){const s=addD(START,i);k.today(s);const r=k.recAll(s,false)||{};if(cb)cb(s,r,Math.floor(i/7));
  if(r.btn==='run'){const p=k.runPlan(r.id,s);const dy=k.day();dy.run=r.id;dy.fin={rpe:rate==='easy'||(rate==='mix'&&j++%2)?4:6,km:String(p.km),min:String(Math.round(p.km*6))};k.saveRun();}
  else D.logs.push({d:s,id:r.id||'RS',t:'x',rpe:r.id==='RS'?4:6,vs:{pull:4,push:4,legs:6,hinge:3,core:3},lg:1});}}
const longest=(D,s)=>D.logs.filter(l=>isRun(l)&&l.d>addD(s,-30)&&l.d<=s).reduce((m,l)=>Math.max(m,l.km),0);
function ab(html){const bad=[];['easy','fine','mix'].forEach(rate=>Object.keys(RUN).forEach(n=>{const z=boot(html),{k}=z,D=setup(z,n),st=n==='does not run yet'?4:D.rs.l,wk=[],line=[];
    days(z,84,(s,r,w)=>{const x=wk[w]||(wk[w]={l:[],e:[]}),h=D.logs.some(isRun),m=k.kmStat(s).n>=2?longest(D,s):Math.max(longest(D,s),st),L=k.runBase('RH',s),E=k.runBase('RE',s),off=k.dlWk(s,k.ctx(s))||k.gTaper(s);
      if(L<E)bad.push('a: '+n+' '+s+': long run '+L+' < easy run '+E);if(L>m*1.1+1e-9)bad.push('a: '+n+' '+s+': long run '+L+' > 110 % of '+m);
      if(r.btn==='run'){const p=k.runPlan(r.id,s).km;if(r.id==='RH'){x.l.push(p);line.push(p);if(p>m*1.1+1e-9)bad.push('a: '+n+' '+s+': recommended long run '+p+' > 110 % of '+m);if(n==='35 km a week'&&!off&&p<14)bad.push('b: long run '+p+' km on '+s+' under the start value 14');}else if(r.id==='RE')x.e.push(p);}},rate);
    wk.forEach((x,i)=>{if(x.l.length&&x.e.length&&Math.max(...x.l)<Math.max(...x.e))bad.push('a: '+n+' week '+(i+1)+': long run '+x.l+' < easy run '+x.e);});
    if(line.length<4)bad.push('a: '+n+': only '+line.length+' long runs in 12 weeks');if(z.errs.length)bad.push('a: JS '+z.errs[0]);rep.push(n+' ('+rate+'): long runs '+line.join(' · '));}));
  /* set states: a long run a while ago, a stored value far over it, more easy kilometres than the longest run bears */
  {const z=boot(html),{k}=z,D=setup(z,'20 km a week');delete D.rs;const T='2026-06-01';D.logs=[];for(let i=1;i<=56;i++)if(i%7!==3)D.logs.push({d:addD(T,-i),id:i===40?'RH':'RE',t:'x',rpe:4,km:i===40?20:6,min:36});D.logs.sort((a,b)=>a.d<b.d?-1:1);D.runKm=18;k.today(T);
    const L=k.runBase('RH',T),E=k.runBase('RE',T);if(L>6.6+1e-9)bad.push('a: set state: long run '+L+' > 110 % of 6 (the 20 km run is 40 days old)');if(L<E)bad.push('a: set state: long run '+L+' < easy run '+E);}
  return bad;}
function c(html){const bad=[];
  {const z=boot(html),{k}=z,D=setup(z,'does not run yet');k.today(START);const i=k.runInfo('RE');if(!/20–30 min easy/.test(i.h)||!/[Ww]alking breaks/.test(i.p))bad.push('c: first run of a new runner: '+i.h);
    days(z,28,(s,r)=>{if(r.btn==='run'&&r.id!=='RE')bad.push('c: '+r.id+' in the first 4 weeks ('+s+')');},'fine');}
  {/* the answer against the history: the same 3 weeks of runs with and without it */
    const plan=(rs,w)=>{const z=boot(html),{k}=z,D=setup(z,'20 km a week');delete D.rs;D.runKm=6;if(rs)D.rs=Object.assign({d:START},rs);D.logs=[];const T=addD(START,w*7);for(let q=0;q<w;q++)[0,2,5].forEach(x=>D.logs.push({d:addD(START,q*7+x),id:'RE',t:'x',rpe:5,km:9,min:54}));k.today(T);return ['RE','RH','RI'].map(id=>k.runPlan(id,T).km).join('/')+' '+k.longCap(T);};
    if(plan({w:80,l:30},3)!==plan(null,3))bad.push('c: the answer still counts after 3 weeks of runs: '+plan({w:80,l:30},3)+' / '+plan(null,3));
    if(plan({w:35,l:14},0)===plan(null,0))bad.push('c: the answer changes nothing at the start');
    const o=plan(null,0).split(' ')[0];if(o!=='6/7/7')bad.push('c: without an answer not as before (6/7/7): '+o);rep.push('start without an answer '+o+' km, with 35/14 '+plan({w:35,l:14},0).split(' ')[0]);}
  return bad;}
const LEG=new Set(['legs','hinge']);
function d(html){const bad=[];let n=0,rest=0,easy=0;
  ['bal','str','run'].forEach(focus=>[[],[2,5]].forEach(kick=>[2,3,6,10].forEach(off=>['d10','t5'].forEach(g=>{const z=boot(html),{k}=z,D=PK.setup(k,Object.assign({},PK.PROF.Runner,{focus,kick}),START);D.seenFocus=D.favP=true;
      const eve=addD(START,28+off),gd=addD(eve,1);k.today(START);k.setGoal(g);D.goal.v=g==='d10'?10:1;D.goal.d=gd;D.logs=[];
      for(let i=0;i<28+off;i++){const s=addD(START,i),id=['KA','RE','KC','RS','KB','RH','RS'][i%7];D.logs.push(id[0]==='R'&&id!=='RS'?{d:s,id,t:id,rpe:5,km:id==='RH'?9:6,min:40}:{d:s,id,t:id,rpe:id==='RS'?4:6,vs:{pull:4,push:4,legs:id==='KC'?8:0,hinge:0,core:2},lg:id==='KC'?1:0});}
      k.today(addD(eve,-1));k.WK.key='';const pv=k.weekPlan()[1];k.today(eve);k.WK.key='';const r=k.recAll(eve,false),w=k.weekPlan()[0],t=k.trainId(k.day()).id,rr=k.runRec(),tag=focus+' '+g+' '+eve+(kick.length?' kick':'');n++;
      if(r.btn==='kick'){if(t!=='RS')bad.push('d: '+tag+': training page offers '+t);return;}
      if(r.btn==='run'){easy++;if(r.id!=='RE')bad.push('d: '+tag+': '+r.id+' the day before the goal');const p=k.runPlan('RE',eve).km;if(p>k.runBase('RE',eve)*0.75)bad.push('d: '+tag+': easy run not short: '+p);}
      else{rest++;if(r.id!=='RS'){const s=k.S(r.id,k.ctx(eve)),leg=s.blocks.some(b=>!b.warm&&!b.cool&&b.items.some(it=>LEG.has(k.itPat(it))));bad.push('d: '+tag+': '+r.id+(leg?' with leg work':'')+' the day before the goal');}}
      if(t!=='RS')bad.push('d: '+tag+': training page recommends '+t);if(rr.id!=='RE')bad.push('d: '+tag+': run page recommends '+rr.id);
      if(w.id!==r.id)bad.push('d: '+tag+': preview '+w.id+', Today '+r.id);if(pv.id!==r.id&&pv.id!=='RS'&&pv.id!=='RE')bad.push('d: '+tag+': the preview of the day before shows '+pv.id);
      k.day().pick='KC';if(k.trainId(k.day()).id!=='KC')bad.push('d: '+tag+': the own choice is blocked');
      k.today(gd);if(!k.isKick(gd)){const q=k.recAll(gd,false);if(q.id!=='RH'||q.btn!=='run')bad.push('d: '+tag+': goal day without the run ('+q.id+')');}}))));
  if(!rest||!easy)bad.push('d: measured only one kind ('+rest+' rest, '+easy+' easy)');rep.push('d: '+n+' days before a goal: '+rest+' recovery, '+easy+' short easy runs');return [...new Set(bad)];}
function e(html){const bad=[];const mk=(n,g,dd,f)=>{const z=boot(html),D=setup(z,n);z.k.today(START);z.k.setGoal(g);if(dd)D.goal.d=addD(START,dd);if(f)f(D);D.tab='start';z.k.render();const x=z.d.querySelector('.gcard .gshort');return {t:x?x.textContent:'',r:z.k.gLongBy(),D,z};};
  [['35 km a week','d21',56,false],['35 km a week','d42',56,true],['20 km a week','d21',56,true],['20 km a week','d10',56,false],['does not run yet','d10',56,true],['does not run yet','d5',84,false],['35 km a week','d42',0,false],['35 km a week','pull',56,false]].forEach(([n,g,dd,want])=>{const x=mk(n,g,dd);
    if(!!x.t!==want)bad.push('e: '+n+', '+g+' in '+dd+' days: sentence '+(x.t?'shown':'missing'));if(want&&(!new RegExp('about [\\d.]+ km before').test(x.t)||!/big jump/.test(x.t)))bad.push('e: sentence without distance or jump: '+x.t);if(want)rep.push('e: '+n+', '+g+' in '+dd+' days: '+x.t.slice(0,86)+' …');});
  /* the distance named is what the plan can reach: a run at every chance, rated easy, comes close to it */
  {const z=boot(html),{k}=z,D=setup(z,'35 km a week');k.today(START);k.setGoal('d42');D.goal.d=addD(START,56);const say=k.gLongBy().km;days(z,49,null,'easy');const got=D.logs.filter(l=>l.id==='RH').reduce((m,l)=>Math.max(m,l.km),0);rep.push('e: named '+say+' km, reached in the simulation '+got+' km');if(got>say*1.1||got<say*0.75)bad.push('e: named '+say+' km, the plan reaches '+got);}
  return bad;}
function f(html){const bad=[];const z=boot(html),{k,D,d}=z,ch=(el,v)=>{if(el.type==='checkbox')el.checked=v;else el.value=v;el.dispatchEvent(new z.w.Event('change',{bubbles:true}));};
  Object.assign(D,{onb:false,obStep:2,focus:'bal',goal:null,logs:[]});k.render();if(d.querySelector('.runq'))bad.push('f: asked without a run focus or goal');
  k.setGoal('d10');k.render();if(!d.querySelector('.runq'))bad.push('f: not asked with a run goal');k.setGoal('none');D.focus='run';D.startP='s2';D.runKm=7;k.render();if(!d.querySelector('.runq'))return bad.concat('f: not asked with the run focus');
  ch(d.querySelector('[data-rs=w]'),'35');ch(d.querySelector('[data-rs=l]'),'14');if(!D.rs||D.rs.w!==35||D.rs.l!==14||D.runKm!==14)bad.push('f: answer not kept '+JSON.stringify(D.rs)+' '+D.runKm);
  const y=boot(html);y.k.today(CLK);const same=(a,b)=>!!a&&['w','l','n','d'].every(q=>a[q]===b[q]);if(!y.k.restore(k.bkJSON())||!same(y.k.D().rs,D.rs))bad.push('f: backup loses the answer '+JSON.stringify(y.k.D().rs));
  ch(d.querySelector('[data-a=norun]'),true);if(!D.rs||D.rs.n!==1||D.runKm!==4)bad.push('f: "I don\'t run yet" '+JSON.stringify(D.rs)+' '+D.runKm);ch(d.querySelector('[data-a=norun]'),false);if(D.rs||D.runKm!==7)bad.push('f: taking it back '+JSON.stringify(D.rs)+' '+D.runKm);
  D.obStep=3;k.render();d.querySelector('[data-a=onb]').click();if(!D.onb||D.rs)bad.push('f: skipping is not possible');D.tab='mehr';k.render();if(!d.querySelector('.runq'))bad.push('f: not under More');
  [{n:2,d:CLK},{w:'x',d:CLK},{w:5},[1],{w:-3,l:0,d:CLK},{l:5,d:'<b>'}].forEach(x=>{const q=k.cleanImport({v:3,logs:[],rs:x});if(q.rs)bad.push('f: junk kept '+JSON.stringify(x)+' → '+JSON.stringify(q.rs));});
  const old={v:3,onb:true,start:'2026-09-01',focus:'run',startP:'s0',runKm:9.5,runI:6,logs:[{d:'2026-11-20',id:'RH',t:'Long run',rpe:4,km:9,min:60}]},q=k.cleanImport(old);if('rs' in q||q.runKm!==9.5||q.runI!==6||q.logs.length!==1)bad.push('f: old backup changed '+JSON.stringify([q.rs,q.runKm,q.runI]));
  if(z.errs.length||y.errs.length)bad.push('f: JS '+z.errs.concat(y.errs)[0]);return bad;}
const U={a:ab,b:h=>ab(h).filter(x=>x[0]==='b'),c,d,e,f};
ab(HTML).concat(c(HTML),d(HTML),e(HTML),f(HTML)).forEach(issue);const n0=rep.length;
const MUT=[['a','LONGUP=1.1,','LONGUP=1.2,'],['a','i<30;i++)onDay(addD(s,-i)).forEach','i<60;i++)onDay(addD(s,-i)).forEach'],['a','(lm?Math.min(easyKm(s),longKm(s)):easyKm(s))','easyKm(s)'],
  ['b','return Math.min(c,Math.max(D.runKm,easyKm(s)+1));','return Math.min(c,r2(0.3*(kmBase(s).avg||99)),Math.max(D.runKm,easyKm(s)+1));'],
  ['c','return r&&!kmHist(kmStat(s))?r:null;','return r||null;'],['c','(D.startP==="s0"||!!(D.rs&&D.rs.n))','(false)'],
  ['d','if(gEve(s)) return h.run>=2','if(false) return h.run>=2'],['d','  if(gEve(s))return {id:"RS"','  if(false)return {id:"RS"'],
  ['e','return r&&!r.ok?"Time','return r&&r.ok?"Time'],['e','L=L?L*LONGUP:','L=L?L*1:'],
  ['f','if(typeof n.rs','if(false&&typeof n.rs'],['f','&&DS.test(n.rs.d)){','){']];
MUT.forEach(([u,x,y])=>{let h;if(u==='f'&&x.startsWith('if(typeof'))[x,y]=['if(n.rs&&typeof n.rs','if(false&&typeof n.rs'];h=TB.mutate(HTML,x,y);if(h===null){issue('mutation '+u+': code not found ('+x.slice(0,50)+')');return;}let r;try{r=U[u](h);}catch(er){r=['crash '+er.message];}
  rep.length=Math.max(n0,rep.filter((q,i)=>i<n0||/^mutation/.test(q)).length);rep.push('mutation '+u+' "'+x.slice(0,40)+'": '+(r.length?'red ('+r[0].slice(0,110)+')':'GREEN'));if(!r.length)issue('mutation '+u+' stays green ('+x.slice(0,50)+')');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
