// @name activity-import
// A-080: importing activity files (FIT, ZIP) through the one file button, in a real browser (390×844) with synthetic files.
// a) a run lands in the log with km, m:ss and pulse (Chronicle "5.2 km in 27:12 · … · avg 152 bpm · ↑ 85 m"), only after
//    the user chose how hard it was; a past day carries bl
// b) the same activity a second time is refused ("Already imported"), also when it comes inside a ZIP
// c) a run logged by hand that day (± 0.3 km) is offered for completion; the user's km, time and note stay
// d) strength recording + logged strength session: pulse and measured minutes hang on that session; its sets, minutes,
//    stored progression, records and profile are byte-identical; two sessions that day give a choice
// e) anything else (and strength without a session that day) becomes an Other activity with minutes and an English name
// f) backup round trip: an old backup reads the same in a build with and without the new fields; a new backup loses only
//    the new fields in a build without them; out-of-range or wrongly typed values are dropped
// g) file and entry names reach the page only through esc()
// h) no request leaves the page (netguard, CSP violations)
// i) one button for all formats: multiple, no accept filter (so phones do not grey out .fit); a broken file changes nothing;
//    the edit form shows the watch values and removes them
// Screenshots: /tmp/a080-preview.png, /tmp/a080-chronicle.png. One mutation per point must turn it red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');const R=path.resolve(__dirname,'..');const G=require('./fixtures/fitgen.js');
const clock=require('./clock'),CLK='2026-11-23';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML0=fs.readFileSync(R+'/.build/index.html','utf8');
const P=[];const issue=m=>P.push(m);const rep=[];const TD='2026-11-23';
const ST=G.fitTime(2026,11,20,7,30);
const RUN={st:ST,min:27.2,km:5.2,sport:1,sub:3,hr:152,hm:171,kc:410,asc:85},STRN={st:ST+3600,min:62.4,sport:10,sub:20,hr:121,hm:160,kc:500},HIKE={st:G.fitTime(2026,11,21,10,0),min:95.4,km:7.1,sport:17,sub:0,hr:104,asc:300};
const buf=u=>Buffer.from(u);
const NEWF=['hr','hm','kc','asc','im','fi'];
// ---------- f) backup round trip (JSDOM) ----------
function bootJ(html){html=html.replace(/<link[^>]*>/g,'');const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);return w.__kz;}
function backup(html){const bad=[];const strip=html.replace(/\/\*A-080>\*\/[\s\S]*?\/\*<A-080\*\//,'');if(strip===html)return ['f: marker of the new fields not found'];
  const kn=bootJ(html),ko=bootJ(strip);
  const base={profile:{pull:8},logs:[{d:'2026-11-10',id:'RE',t:'Easy run',rpe:4,km:6,min:36.25,note:'n'},{d:'2026-11-12',id:'KA',t:'Pull & push',rpe:6,min:80,lg:0,sk:[],ex:{'c_pu#0':[8,0]},exs:{'c_pu#0':[8,8,7]},vs:{pull:6,push:6,legs:0,hinge:0,core:2},vm:4},{d:'2026-11-14',id:'OA',t:'Hiking',rpe:4,min:90}],start:'2026-10-05',theme:'plain',bkTs:1795000000000};
  const cmp=(a,b,tag)=>{const x=JSON.stringify(a),y=JSON.stringify(b);if(x!==y){let i=0;while(x[i]===y[i])i++;bad.push('f: '+tag+' differs at '+i+': …'+x.slice(Math.max(0,i-30),i+40));}};
  const oldTxt=JSON.stringify(base);cmp(kn.parseBk(oldTxt),ko.parseBk(oldTxt),'old backup → new build');
  const nw=JSON.parse(oldTxt);Object.assign(nw.logs[0],{hr:152,hm:171,kc:410,asc:85,fi:ST});Object.assign(nw.logs[1],{hr:121,hm:160,kc:500,im:62,fi:ST+3600});Object.assign(nw.logs[2],{hr:104,fi:ST+9000});
  const newTxt=JSON.stringify(nw),bn=kn.parseBk(newTxt),bo=ko.parseBk(newTxt);
  NEWF.forEach(f=>nw.logs.forEach((l,i)=>{if(bn.logs[i][f]!==l[f])bad.push('f: new backup → new build loses '+f+' of entry '+i);if(f in bo.logs[i])bad.push('f: build without the fields keeps '+f);}));
  const cut=JSON.parse(JSON.stringify(bn));cut.logs.forEach(l=>NEWF.forEach(f=>delete l[f]));cmp(cut,bo,'new backup → old build');
  cmp(kn.parseBk(JSON.stringify(bn)).logs,bn.logs,'new backup read twice');
  const evil=JSON.parse(oldTxt);Object.assign(evil.logs[0],{hr:29,hm:241,kc:-5,asc:1e9,im:'62',fi:1.5});Object.assign(evil.logs[1],{hr:'152',hm:{},kc:[1],asc:null,im:NaN,fi:'x'});Object.assign(evil.logs[2],{hr:30,hm:240});
  const be=kn.parseBk(JSON.stringify(evil));NEWF.forEach(f=>{if(f in be.logs[0]||f in be.logs[1])bad.push('f: bad value of '+f+' kept');});if(be.logs[2].hr!==30||be.logs[2].hm!==240)bad.push('f: limits 30/240 not kept');
  return bad;}
// ---------- browser ----------
async function run(b,file){const bad=[],net=[];const guard=require('./netguard');
  const p=await b.newPage({viewport:{width:390,height:844}});await clock.page(p,CLK);p.on('pageerror',e=>net.push('page error: '+e.message));await guard(p,net);
  await p.addInitScript(()=>{window.__csp=[];document.addEventListener('securitypolicyviolation',e=>window.__csp.push(e.blockedURI||e.violatedDirective));});
  const fresh=async(logs,extra)=>{await p.goto('file://'+file);await p.evaluate(([td,logs,extra])=>{const k=window.__kz,D=k.D();Object.assign(D,{onb:true,seenFocus:true,seenFav:true,loc:'g',logs:logs,start:'2026-10-05',kickDays:[],theme:'templar',tab:'start'},extra||{});k.today(td);k.impUI(null);k.render();},[TD,logs||[],extra||null]);};
  const logs=()=>p.evaluate(()=>JSON.parse(JSON.stringify(window.__kz.D().logs)));
  const tab=async t=>p.evaluate(t=>{const k=window.__kz;k.D().tab=t;k.render();},t);
  const pick=async(files,sel)=>{await p.setInputFiles(sel||'#gfile',files);await p.waitForFunction(()=>window.__kz.D().tab==='imp'&&window.__kz.impUI(),null,{timeout:8000});};
  const F=(name,u)=>({name,mimeType:'application/octet-stream',buffer:buf(u)});
  const txt=()=>p.evaluate(()=>document.getElementById('app').textContent);
  try{
  // i) one button, no accept filter
  await fresh([]);await tab('run');
  const at=await p.evaluate(()=>{const e=document.getElementById('gfile');return e?{m:e.multiple,a:e.getAttribute('accept'),l:(document.querySelector('label[for=gfile]')||{}).textContent}:null;});
  if(!at)return ['i: no file button on the run page'];if(!at.m)bad.push('i: file button without multiple');if(at.a!==null)bad.push('i: accept filter "'+at.a+'" may grey out .fit on phones');if(!/FIT/.test(at.l)||!/GPX/.test(at.l))bad.push('i: label '+at.l);
  // a) run
  await pick([F('run.fit',G.fit({comp:true,sessions:[RUN]}))]);
  if(await p.locator('.imp').count()!==1)bad.push('a: preview shows '+await p.locator('.imp').count()+' activities');
  if((await logs()).length)bad.push('a: saved before the user confirmed');
  let t=await txt();if(!/5\.2 km in 27:12/.test(t)||!/avg 152 bpm/.test(t)||!/max 171 bpm/.test(t)||!/410 kcal/.test(t)||!/↑ 85 m/.test(t))bad.push('a: preview values: '+t.slice(0,300));
  await p.screenshot({path:'/tmp/a080-preview.png'});
  await p.click('[data-a=impok]');if((await logs()).length)bad.push('a: run logged without a rating');if(!/choose how hard/.test(await txt()))bad.push('a: no hint to rate the run');
  await p.selectOption('#im_rpe0','6');await p.click('[data-a=impok]');
  let L=await logs(),l=L[0];
  if(L.length!==1)bad.push('a: '+L.length+' entries after the import');
  else{const exp={d:'2026-11-20',id:'RE',rpe:6,km:5.2,min:27.2,hr:152,hm:171,kc:410,asc:85,fi:ST,bl:1};Object.keys(exp).forEach(k=>{if(l[k]!==exp[k])bad.push('a: log '+k+' '+l[k]+' (expected '+exp[k]+')');});
    if(Object.keys(l).some(k=>/lat|lon|gps|pts/i.test(k)))bad.push('a: position data in the log');}
  const stored=await p.evaluate(()=>localStorage.getItem('kz_app_v3')||'');if(!/"fi":/.test(stored))bad.push('a: import not persisted');
  await p.click('button.b.wide[data-a=impdone]');await tab('verlauf');t=await txt();
  if(!/5\.2 km in 27:12 · 5:14\/km · avg 152 bpm · ↑ 85 m/.test(t))bad.push('a: Chronicle line: '+(t.match(/Easy run.{0,120}/)||[t.slice(0,200)])[0]);
  await p.screenshot({path:'/tmp/a080-chronicle.png'});
  // i) edit form shows and removes the watch values
  await p.click('[data-a=edit][data-i="0"]');t=await txt();if(!/From your watch: avg 152 bpm · max 171 bpm · 410 kcal · ↑ 85 m/.test(t))bad.push('i: edit form without watch values');
  else{await p.click('[data-a=fitrm]');l=(await logs())[0];if(NEWF.some(f=>f in l))bad.push('i: watch values not removed');if(l.km!==5.2||l.min!==27.2)bad.push('i: removing touched the run');}
  // b) duplicate, plain and inside a ZIP
  await fresh([{d:'2026-11-20',id:'RE',t:'Easy run',rpe:6,km:5.2,min:27.2,fi:ST,bl:1}]);await tab('run');
  await pick([F('run.fit',G.fit({sessions:[RUN]})),F('export.zip',G.zip([{name:'1_ACTIVITY.fit',data:G.fit({be:true,sessions:[RUN]}),method:8}]))]);
  t=await txt();if((t.match(/Already imported/g)||[]).length!==2)bad.push('b: duplicate not refused twice: '+(t.match(/Already imported/g)||[]).length);
  if(await p.locator('[data-a=impok]').count())bad.push('b: duplicate still offers a save button');if((await logs()).length!==1)bad.push('b: duplicate created an entry');
  // c) complete a run logged by hand
  const hand={d:'2026-11-20',id:'RH',t:'Hard run',rpe:8,km:5,min:26,note:'mine'};
  await fresh([hand]);await tab('mehr');
  if(!await p.locator('#gfile2').count())bad.push('i: no file button under More');
  await pick([F('run.fit',G.fit({sessions:[RUN]}))],'#gfile2');
  if(await p.locator('[data-a=impok][data-m=merge]').count()!==1)bad.push('c: no offer to complete the logged run');
  else{await p.click('[data-a=impok][data-m=merge]');L=await logs();l=L[0];
    if(L.length!==1)bad.push('c: a second run was created');if(l.km!==5||l.min!==26||l.note!=='mine'||l.rpe!==8||l.id!=='RH')bad.push('c: user values changed: '+JSON.stringify(l));
    if(l.hr!==152||l.asc!==85||l.fi!==ST)bad.push('c: watch values not added: '+JSON.stringify(l));}
  await fresh([Object.assign({},hand,{km:5.6})]);await tab('run');await pick([F('run.fit',G.fit({sessions:[RUN]}))]);
  if(await p.locator('[data-a=impok][data-m=merge]').count())bad.push('c: a run 0.4 km off is offered for completion');
  // d) strength recording on a logged session
  const ka={d:'2026-11-20',id:'KA',t:'Pull & push',rpe:6,min:80,lg:0,sk:['mu'],ex:{'c_pu#0':[8,0]},exs:{'c_pu#0':[8,8,7]},vs:{pull:6,push:6,legs:0,hinge:0,core:2},vm:4,pr:1};
  const ext={ex:{'c_pu#0':{r:7,w:0,d:'2026-11-20',hold:false,n:'Pull-ups',s:[8,8,7]}},pr:{'c_pu#0':{r:8,w:0,d:'2026-11-20'}}};
  await fresh([ka],ext);await tab('run');const snap=()=>p.evaluate(()=>{const D=window.__kz.D();return JSON.stringify([D.ex,D.pr,D.profile,D.runKm,D.runI]);});const s0=await snap();
  await pick([F('gym.fit',G.fit({sessions:[STRN]}))]);t=await txt();
  if(!/Adds duration and heart rate to your session/.test(t)||!/Pull & push/.test(t))bad.push('d: strength recording not offered for the session: '+t.slice(0,200));
  else{await p.click('[data-a=impok]');L=await logs();l=L[0];if(L.length!==1)bad.push('d: '+L.length+' entries');
    if(l.hr!==121||l.hm!==160||l.kc!==500||l.im!==62||l.fi!==ST+3600)bad.push('d: values on the session: '+JSON.stringify(l));
    const c=Object.assign({},l);NEWF.forEach(f=>delete c[f]);if(JSON.stringify(c)!==JSON.stringify(ka))bad.push('d: session entry changed: '+JSON.stringify(c));
    if(await snap()!==s0)bad.push('d: progression, records or profile changed');
    await p.click('button.b.wide[data-a=impdone]');await tab('verlauf');t=await txt();if(!/62 min measured · avg 121 bpm/.test(t))bad.push('d: Chronicle line of the session');}
  await fresh([ka,{d:'2026-11-20',id:'OW',t:'Own workout',rpe:6,min:60,ex:{},sk:[]}],ext);await tab('run');await pick([F('gym.fit',G.fit({sessions:[STRN]}))]);
  if(await p.locator('#im_to0 option').count()!==2)bad.push('d: two sessions that day give no choice');
  else{await p.selectOption('#im_to0','1');await p.click('[data-a=impok]');L=await logs();if(L[1].hr!==121||L[0].hr!=null)bad.push('d: chosen session not used');}
  // e) other activity
  await fresh([]);await tab('run');await pick([F('hike.fit',G.fit({sessions:[HIKE]})),F('gym.fit',G.fit({sessions:[STRN]}))]);
  t=await txt();if(!/Other activity: Hiking, 95 min/.test(t)||!/Other activity: Strength training, 62 min/.test(t))bad.push('e: preview '+t.slice(0,400));
  await p.selectOption('#im_rpe0','4');await p.click('[data-a=impok][data-i="0"]');await p.click('[data-a=impx][data-i="1"]');L=await logs();l=L[0];
  if(L.length!==1||!l||l.id!=='OA'||l.t!=='Hiking'||l.min!==95||l.rpe!==4||l.hr!==104||l.d!=='2026-11-21'||l.km!=null||l.asc!=null)bad.push('e: other activity entry '+JSON.stringify(L));
  if(!/Discarded/.test(await txt()))bad.push('e: discard not shown');
  // g) names through esc()
  await fresh([]);await tab('run');const evil='<img src=x onerror=window.__x=1>';
  await pick([F(evil+'.zip',G.zip([{name:evil+'.fit',data:G.fit({sessions:[RUN]})},{name:evil+'2.fit',data:buf('broken')}])),F(evil+'.fit',buf('nothing'))]);
  const g=await p.evaluate(()=>({img:document.querySelectorAll('#app img').length,x:window.__x,t:document.getElementById('app').textContent}));
  if(g.img||g.x)bad.push('g: a file name reached the page as HTML');if(!/<img src=x/.test(g.t))bad.push('g: file name not shown as text');
  // i) broken files change nothing
  await fresh([hand]);await tab('run');const before=JSON.stringify(await logs());
  const good=G.fit({sessions:[RUN]}),bc=G.fit({badCrc:true,sessions:[RUN]});
  await pick([F('crc.fit',bc),F('cut.fit',good.slice(0,good.length-9)),F('notes.txt',buf('hello')),F('none.fit',G.fit({noSession:true}))]);
  t=await txt();[['crc.fit: the file is damaged','wrong CRC'],['cut.fit: the file is cut off','cut file'],['notes.txt: not an activity file','foreign file'],['none.fit: no activity found','no session']].forEach(x=>{if(t.indexOf(x[0])<0)bad.push('i: no clear message for '+x[1]);});
  if(await p.locator('.imp').count())bad.push('i: a broken file gives an activity');if(JSON.stringify(await logs())!==before)bad.push('i: broken files changed the log');
  // h) nothing left the page
  const csp=await p.evaluate(()=>window.__csp);net.forEach(m=>bad.push('h: '+m));csp.forEach(m=>bad.push('h: blocked request to '+m));
  }catch(e){bad.push('crash '+e.message.split('\n')[0]);}
  await p.close();return bad;}
(async()=>{
backup(HTML0).forEach(issue);
let chromium;try{({chromium}=require('playwright'));}catch(e){issue('playwright missing');}
if(chromium){const b=await chromium.launch();(await run(b,R+'/.build/index.html')).forEach(issue);
  const MUT=[['a','rpe:it.rpe,note:"",km:km,min:mn};','rpe:it.rpe,note:"",km:km,min:Math.round(mn)};','a'],
    ['a2','if([4,6,8,10].indexOf(it.rpe)<0){it.err="Please choose how hard it was.";return;}','','a'],
    ['b','function impDup(ts){return D.logs.some(function(l){return l.fi===ts;});}','function impDup(ts){return false;}','b'],
    ['c','if(!L.min&&mn)L.min=mn;','L.min=mn;L.km=km;','c'],
    ['c2','Math.abs(l.km-a.km)<=0.3001','Math.abs(l.km-a.km)<=0.5','c'],
    ['d','if(mn>=1)L.im=Math.round(mn);','if(mn>=1)L.min=L.im=Math.round(mn);','d'],
    ['e','return "str";return "oa";}','return "str";return "run";}','e'],
    ['g','<p class="muted impsrc">\'+esc(it.src)+\'</p>','<p class="muted impsrc">\'+it.src+\'</p>','g'],
    ['g2','return \'<p class="warn">\'+esc(m)+\'</p>\';','return \'<p class="warn">\'+m+\'</p>\';','g'],
    ['h','var done=function(){IMP=st;','var done=function(){new Image().src="https://example.invalid/a.png";IMP=st;','h'],
    ['i','class="vh" multiple data-a="gfile">','class="vh" multiple accept=".fit,.zip,.gpx" data-a="gfile">','i'],
    ['i2','if((b[end]|b[end+1]<<8)!==fitCrc(b,p,end))throw "crc";','','i']];
  const tmp=R+'/.build/t87-mut.html';
  for(const [n,a,bb,u] of MUT){const m=HTML0.split(a).join(bb);if(m===HTML0){issue('mutation '+n+': code not found');continue;}
    fs.writeFileSync(tmp,m);let r;try{r=await run(b,tmp);}catch(e){r=['crash '+e.message];}if(!r.some(x=>x.startsWith(u+':')||x.startsWith('crash')))issue('mutation '+n+' stays green'+(r.length?' ('+r[0]+')':''));else rep.push('mutation '+n+': red');}
  try{fs.unlinkSync(tmp);}catch(e){}
  await b.close();}
{const a='&&v>=x[1]&&v<=x[2])o[x[0]]=v;',m=HTML0.split(a).join(')o[x[0]]=v;');if(m===HTML0)issue('mutation f: code not found');else if(!backup(m).some(x=>x.startsWith('f:')))issue('mutation f stays green');else rep.push('mutation f: red');}
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exitCode=P.length?1:0;
})();
