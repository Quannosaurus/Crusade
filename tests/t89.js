// @name activity-import-kickboxing
// A-082: a FIT recording of a combat sport (FIT profile sport 47 boxing, 80 mixed martial arts) attaches to the
// kickboxing session (KI) logged that day, like strength attaches to the strength session.
// a) one KI that day: preview offers "Add to session"; confirming adds hr, hm, kc, im, fi only – min, rpe, note,
//    title and every other field of the KI entry stay; no new entry
// b) two KI entries that day: a choice (im_to), the chosen one gets the values, the other stays untouched
// c) no KI that day: the recording becomes an Other activity as before (needs a rating, rounded minutes)
// d) the day's load (logLoad) is the same before and after attaching
// e) duplicate protection: the same recording again is refused, also after attaching
// f) backup old ↔ new: an attached KI entry survives the round trip (new build), the build without the A-080 fields
//    drops only the watch fields
// At least 4 mutations must turn it red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');const G=require('./fixtures/fitgen.js');
const clock=require('./clock'),CLK='2026-11-23';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML0=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const P=[];const issue=m=>P.push(m);const rep=[];const TD='2026-11-23';
const ST=G.fitTime(2026,11,20,19,0);
const BOX={st:ST,min:71.6,sport:47,sub:0,hr:148,hm:182,kc:690},MMA={st:ST+7200,min:55.2,sport:80,sub:0,hr:139,hm:175,kc:520};
function boot(html){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};
  w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);const k=w.__kz,D=k.D();
  Object.assign(D,{onb:true,seenFocus:true,seenFav:true,loc:'g',logs:[],start:'2026-09-21',kickDays:[2,5],theme:'plain'});k.today(TD);return {w,k,d:w.document,D};}
const KI1={d:'2026-11-20',id:'KI',t:'Kickboxing',rpe:7,min:90,note:'pads and sparring'},KI2={d:'2026-11-20',id:'KI',t:'Kickboxing',rpe:5,min:60,note:'technique'};
const cp=o=>JSON.parse(JSON.stringify(o));
function preview(z,acts){const {k,D}=z;k.impUI({items:acts.map(a=>({a,src:'class.fit',k:k.impKind(a),st:'',rpe:0,rid:'RE',to:-1})),msgs:[],from:'start'});D.tab='imp';k.render();}
function acts(z,s){const r=z.k.fitParse(z.w.Uint8Array.from(G.fit({sessions:[s]})));return r.err?[]:r.acts;}
const dayLoad=(z,d)=>z.D.logs.filter(l=>l.d===d).reduce((a,l)=>a+z.k.logLoad(l),0);
function run(html){const bad=[];
  // a) + d) + e) one KI that day
  {const z=boot(html),{k,d,D}=z;D.logs=[cp(KI1),{d:'2026-11-19',id:'KA',t:'Pull & push',rpe:6,min:80,lg:0,sk:[]}];
   const A=acts(z,BOX);if(A.length!==1)return ['a: decoder gave '+A.length+' activities'];
   if(k.impKind(A[0])!=='ki')bad.push('a: boxing recording is "'+k.impKind(A[0])+'", not attached to kickboxing');
   if(k.impKind(acts(z,MMA)[0])!=='ki')bad.push('a: mixed martial arts recording is not attached to kickboxing');
   const before=cp(D.logs[0]),load0=dayLoad(z,'2026-11-20');
   preview(z,A);const t=d.getElementById('app').textContent;
   if(!/Add to session/.test(t))bad.push('a: preview offers no "Add to session"');if(/Becomes an/.test(t))bad.push('a: preview offers an Other activity despite the kickboxing session');
   d.querySelector('[data-a=impok]').click();
   if(D.logs.length!==2)bad.push('a: '+D.logs.length+' entries after attaching (expected 2)');
   const l=D.logs.find(x=>x.id==='KI');
   const exp={hr:148,hm:182,kc:690,im:72,fi:ST};Object.keys(exp).forEach(f=>{if(!l||l[f]!==exp[f])bad.push('a: '+f+' '+(l&&l[f])+' (expected '+exp[f]+')');});
   if(l){['min','rpe','note','t','d','id'].forEach(f=>{if(l[f]!==before[f])bad.push('a: '+f+' changed '+before[f]+' → '+l[f]);});
     const extra=Object.keys(l).filter(f=>!(f in before)&&!(f in exp));if(extra.length)bad.push('a: extra fields '+extra.join(','));
     if('asc' in l)bad.push('a: ascent added to a class');}
   const load1=dayLoad(z,'2026-11-20');if(load0!==load1)bad.push('d: day load '+load0+' → '+load1+' (counted twice or min changed)');
   if(D.logs.some(x=>x.id==='OA'))bad.push('a: an Other activity was created');
   // e) the same recording again
   preview(z,acts(z,BOX));const it=k.impUI().items[0];
   d.querySelector('[data-a=impok]')&&d.querySelector('[data-a=impok]').click();
   if(D.logs.length!==2)bad.push('e: duplicate created an entry ('+D.logs.length+')');
   if(it.st!=='dup'&&!/Already imported/.test(d.getElementById('app').textContent))bad.push('e: duplicate not refused');}
  // b) two KI entries: choice
  {const z=boot(html),{k,d,D}=z;D.logs=[cp(KI1),cp(KI2)];preview(z,acts(z,BOX));
   const sel=d.getElementById('im_to0');if(!sel)bad.push('b: no choice with two kickboxing sessions');
   else{sel.value='1';d.querySelector('[data-a=impok]').click();
     if(D.logs[1].fi!==ST||D.logs[1].im!==72)bad.push('b: chosen session did not get the values');
     if(D.logs[0].fi||D.logs[0].hr)bad.push('b: the other session was touched');
     if(D.logs[1].min!==60||D.logs[1].rpe!==5)bad.push('b: chosen session min/rpe changed');
     if(D.logs.length!==2)bad.push('b: entry count '+D.logs.length);}}
  // c) no KI that day → Other activity
  {const z=boot(html),{k,d,D}=z;D.logs=[{d:'2026-11-20',id:'KA',t:'Pull & push',rpe:6,min:80,lg:0,sk:[]},{d:'2026-11-18',id:'KI',t:'Kickboxing',rpe:7,min:90}];
   preview(z,acts(z,MMA));const t=d.getElementById('app').textContent;
   if(!/Becomes an/.test(t))bad.push('c: without a kickboxing session that day no Other activity offered');
   d.querySelector('[data-a=impok]').click();if(D.logs.length!==2)bad.push('c: logged without a rating');
   d.getElementById('im_rpe0').value='8';d.querySelector('[data-a=impok]').click();
   const o=D.logs.find(x=>x.id==='OA');if(!o)bad.push('c: no Other activity');else{if(o.min!==55)bad.push('c: minutes '+o.min);if(o.t!=='Mixed martial arts')bad.push('c: name '+o.t);if(o.fi!==ST+7200)bad.push('c: no import mark');}
   if(D.logs.find(x=>x.id==='KA').fi||D.logs.find(x=>x.id==='KI').fi)bad.push('c: a session of another day/kind got the values');}
  // f) backup round trip
  {const z=boot(html),{k,D}=z;const st={profile:{pull:8},logs:[Object.assign(cp(KI1),{hr:148,hm:182,kc:690,im:72,fi:ST})],start:'2026-10-05',theme:'plain',kickDays:[2,5],bkTs:1795000000000};
   const bn=k.parseBk(JSON.stringify(st));const l=bn&&bn.logs&&bn.logs[0];
   if(!l)bad.push('f: backup not read');else{['hr','hm','kc','im','fi','min','rpe','note'].forEach(f=>{if(l[f]!==st.logs[0][f])bad.push('f: new build loses '+f);});
     if(JSON.stringify(k.parseBk(JSON.stringify(bn)).logs)!==JSON.stringify(bn.logs))bad.push('f: read twice differs');}
   const strip=html.replace(/\/\*A-080>\*\/[\s\S]*?\/\*<A-080\*\//,'');if(strip===html)bad.push('f: marker not found');
   else{const zo=boot(strip),bo=zo.k.parseBk(JSON.stringify(st)).logs[0];if(['hr','hm','kc','im','fi'].some(f=>f in bo))bad.push('f: old build keeps watch fields');if(bo.min!==90||bo.note!==KI1.note||bo.id!=='KI')bad.push('f: old build breaks the class entry');}}
  return bad;}
run(HTML0).forEach(issue);
const MUT=[
  ['other activity despite KI','if(FITCOMBAT.indexOf(a.sport)>=0)return "ki";','','a'],
  ['overwrites min','impVals(L,a,false);if(mn>=1)L.im=Math.round(mn);','impVals(L,a,false);if(mn>=1){L.im=Math.round(mn);L.min=Math.round(mn);}','a'],
  ['counts twice','it.st="ok";it.msg="Added to "+L.t+"."','if(k==="ki")addLog({d:a.d,id:"OA",t:impName(a),rpe:6,min:Math.round(mn),note:""});it.st="ok";it.msg="Added to "+L.t+"."','a'],
  ['ignores fi duplicate','function impDup(ts){return D.logs.some(function(l){return l.fi===ts;});}','function impDup(ts){return false;}','e'],
  ['no choice','(c.length>1?\'<div class="grid2"><label for="im_to','(c.length>99?\'<div class="grid2"><label for="im_to','b'],
  ['takes any session','(k==="ki"?l.id==="KI":own(STR,l.id))','(own(STR,l.id)||l.id==="KI")','c'],
];
MUT.forEach(([n,a,b,u])=>{const m=HTML0.split(a).join(b);if(m===HTML0){issue('mutation '+n+': code not found');return;}
  let r;try{r=run(m);}catch(e){r=['crash '+e.message];}if(!r.some(x=>x.startsWith(u+':')||x.startsWith('d:')||x.startsWith('crash')))issue('mutation "'+n+'" stays green');else rep.push('mutation "'+n+'": red');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exitCode=P.length?1:0;
