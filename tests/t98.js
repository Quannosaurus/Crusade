// @name storage-robust
// A-095 (finding H-1 of the code review A-091 and the six mutations that survived the whole suite there).
// (a) Storage full or blocked: the entry lives only in the open page – a note with the backup button stands on every page
//     at once and goes when a save works again; a browser that blocks storage shows it from the start.
// (b) Damaged stored text (cut-off JSON): the page "Saved data is damaged" appears, nothing is written (also not by save()),
//     the text can be saved as a file; "Start with empty data" asks twice and keeps the damaged text under kz_app_v3_bad;
//     restoring a backup works from that page and keeps the damaged text too.
// (c) A stored state with a shape the app cannot run on (entries no list, profile no object, …): the same page with
//     "Repair and continue" (everything readable is kept); a start step that throws ends on this page, not on an empty one.
// (d) Healthy states never see the page: fresh, a minimal old state, missing optional fields, a v2 state, "null", an empty
//     object, a bare value. An object with data but without a profile is damaged data (kept, not overwritten).
// (e) Rules no test held before: esc() masks the apostrophe; day progress older than 14 days is dropped on start and on
//     import (14 days stay); the test hook does not exist on the live site; a backup text over 10 MB is refused; the kept
//     damaged text goes after 30 days.
// 11 mutations must turn red.
const {JSDOM,expectRescue}=require('./domguard');const fs=require('fs'),path=require('path');
const clock=require('./clock'),TD='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const P=[];const issue=m=>P.push(m);const rep=[];
const addD=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
function boot(html,ls,o){o=o||{};const dom=new JSDOM(html||HTML,{runScripts:'outside-only',url:o.url||'https://x.test/'});const w=dom.window;
  if(ls)Object.keys(ls).forEach(q=>w.localStorage.setItem(q,ls[q]));if(o.pre)o.pre(w);
  clock.jsdom(w,TD);w.scrollTo=()=>{};w.URL.createObjectURL=()=>'blob:x';w.URL.revokeObjectURL=()=>{};
  w.eval((html||HTML).match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz,d:w.document,app:w.document.getElementById('app')};}
const KEY='kz_app_v3',BADK='kz_app_v3_bad';
function good(n){const logs=[];for(let i=0;i<(n||6);i++)logs.push({d:addD(TD,-2*(n||6)+2*i),id:i%2?'KA':'RE',t:i%2?'Pull & push':'Easy run',rpe:6,km:i%2?undefined:5,min:i%2?70:30,note:''});
  return {v:3,onb:true,start:'2026-10-05',theme:'plain',profile:{pull:8,dips:10,push:20,expl:0,negmu:0,mu:0,hang:30,tuck:10,lsit:0,hollow:30,hsw:20,hsf:0,pike:5},focus:'bal',loc:'g',kickDays:[],
    logs:JSON.parse(JSON.stringify(logs)),ex:{'g_ht#0':{r:10,w:60,d:addD(TD,-3),hold:false,n:'Barbell hip thrust'}},pr:{},vr:{},days:{},skills:{hs:false,mu:false,ls:false,fl:false,pl:false}};}
const stored=x=>x.w.localStorage.getItem(KEY);
const tabs=x=>[...x.d.querySelectorAll('#nav [data-tab]')];

/* (a) storage full / blocked */
function full(html){const out=[];
  {const x=boot(html,{[KEY]:JSON.stringify(good())}),proto=Object.getPrototypeOf(x.w.localStorage),orig=proto.setItem,before=stored(x);
    proto.setItem=function(){const e=new Error('QuotaExceededError');e.name='QuotaExceededError';throw e;};
    const D=x.k.D();D.logs.push({d:TD,id:'RS',t:'Recovery',rpe:3});x.k.save();
    if(!x.k.saveFail())out.push('full: the failed save is not noticed');
    if(!x.d.getElementById('svwarn'))out.push('full: no note on the open page right after the failed save');
    for(const t of tabs(x).map(b=>b.dataset.tab)){const b=tabs(x).find(q=>q.dataset.tab===t);b.click();const w=x.d.getElementById('svwarn');
      if(!w)out.push('full: no note on tab '+t);else{if(!/not saved/i.test(w.textContent))out.push('full: note on '+t+' does not say "not saved": '+w.textContent.slice(0,60));if(!w.querySelector('[data-a=bkfile]'))out.push('full: note on '+t+' has no backup button');}}
    if(stored(x)!==before)out.push('full: stored text changed although saving fails');
    proto.setItem=orig;const b=tabs(x)[0];b.click();
    if(x.d.getElementById('svwarn'))out.push('full: note stays after a save worked again');if(x.k.saveFail())out.push('full: flag stays after a save worked again');
    const n=JSON.parse(stored(x)).logs.length;if(n!==D.logs.length)out.push('full: after storage works again '+n+' of '+D.logs.length+' entries stored');}
  {const x=boot(html,null,{pre:w=>{const proto=Object.getPrototypeOf(w.localStorage);proto.getItem=function(){throw new Error('SecurityError');};proto.setItem=function(){throw new Error('SecurityError');};}});
    if(x.app.hasAttribute('data-bad'))out.push('blocked: shows the damaged-data page');const D=x.k.D();D.onb=true;D.tab='start';x.k.render();
    if(!x.d.getElementById('svwarn'))out.push('blocked: no note when the browser blocks storage');}
  return out;}
{const f=full();f.forEach(m=>issue('(a) '+m));rep.push('(a) storage full or blocked: '+(f.length?f.length+' issue(s)':'note on every page with the backup button, gone after the next save'));}

/* (b) damaged text */
function damaged(html){const out=[],raw=JSON.stringify(good(8)),bad=raw.slice(0,Math.floor(raw.length*0.8));
  {const x=boot(html,{[KEY]:bad});if(!x.app.hasAttribute('data-bad'))out.push('damaged: no damaged-data page');if(x.app.hasAttribute('data-rescue'))out.push('damaged: rescue page instead');
    if(!/damaged/i.test(x.app.textContent)||!/nothing has been changed/i.test(x.app.textContent))out.push('damaged: page text '+x.app.textContent.slice(0,80));
    if(x.app.textContent.indexOf('('+bad.length+' characters)')<0)out.push('damaged: size of the stored text not named');
    if(x.d.querySelector('[data-a=badfix]'))out.push('damaged: Repair offered for unreadable text');
    const b0=x.k.bad();if(!b0||b0.n!==bad.length)out.push('damaged: state '+JSON.stringify(b0));
    x.k.save();x.k.render();x.d.querySelector('[data-a=badfile]').click();if(stored(x)!==bad)out.push('damaged: the stored text was overwritten before the user chose');
    if(!/saved to your downloads/i.test(x.app.textContent))out.push('damaged: no confirmation after saving the file');
    x.d.querySelector('[data-a=badnew]').click();if(stored(x)!==bad||!x.app.hasAttribute('data-bad'))out.push('damaged: one tap on "Start with empty data" already acts');
    if(!/really/i.test(x.d.querySelector('[data-a=badnew]').textContent))out.push('damaged: second question missing');
    x.d.querySelector('[data-a=badnew]').click();if(x.app.hasAttribute('data-bad'))out.push('damaged: page stays after starting again');
    let s2=null;try{s2=JSON.parse(stored(x));}catch(e){}if(!s2||!s2.profile||s2.logs.length)out.push('damaged: no fresh state stored after starting again');
    let kept=null;try{kept=JSON.parse(x.w.localStorage.getItem(BADK));}catch(e){}if(!kept||kept.raw!==bad||typeof kept.at!=='number')out.push('damaged: the damaged text is not kept under '+BADK);
    const y=boot(html,Object.assign({},{[KEY]:stored(x),[BADK]:x.w.localStorage.getItem(BADK)}));if(y.app.hasAttribute('data-bad'))out.push('damaged: page again on the next start');if(!y.w.localStorage.getItem(BADK))out.push('damaged: kept text gone on the next start');}
  {const x=boot(html,{[KEY]:bad}),bk=JSON.stringify(Object.assign(good(5),{bkTs:clock.now(TD)}));
    if(x.k.restoreText('{"no":"backup"}','start'))out.push('damaged: an invalid backup was taken');if(stored(x)!==bad)out.push('damaged: invalid backup changed the stored text');
    if(!x.k.restoreText(bk,'start'))out.push('damaged: a valid backup was refused');
    if(x.k.bad())out.push('damaged: still on the damaged-data page after the restore');if(x.k.D().logs.length!==5)out.push('damaged: restore gave '+x.k.D().logs.length+' entries');
    let s2=null;try{s2=JSON.parse(stored(x));}catch(e){}if(!s2||!s2.logs||s2.logs.length!==5)out.push('damaged: restored state not stored');
    let kept=null;try{kept=JSON.parse(x.w.localStorage.getItem(BADK));}catch(e){}if(!kept||kept.raw!==bad)out.push('damaged: restore did not keep the damaged text');}
  return out;}
{const f=damaged();f.forEach(m=>issue('(b) '+m));rep.push('(b) damaged text: '+(f.length?f.length+' issue(s)':'page shown, nothing written until the user chooses, damaged text kept apart'));}

/* (c) wrong shape */
function shapes(html,fault){const out=[],g=()=>good(6);
  const cases=[['entries no list',Object.assign(g(),{logs:{a:1}}),0],['an empty slot among the entries',Object.assign(g(),{logs:[null].concat(g().logs)}),6],['profile no object',Object.assign(g(),{profile:'x'}),-1],
    ['stores a list',Object.assign(g(),{ex:[1,2]}),6],['day progress a text',Object.assign(g(),{days:'x'}),6]];
  if(fault)cases.length=0;
  cases.forEach(([lab,st,keep])=>{const raw=JSON.stringify(st);let x;try{x=boot(html,{[KEY]:raw});}catch(e){out.push(lab+': start throws '+String(e.message).slice(0,60));return;}
    if(!x.app.hasAttribute('data-bad')){out.push(lab+': no damaged-data page');return;}if(stored(x)!==raw)out.push(lab+': stored text changed on start');
    const fx=x.d.querySelector('[data-a=badfix]');if(!fx){out.push(lab+': no Repair');return;}fx.click();
    if(keep<0){if(!x.app.hasAttribute('data-bad')&&!x.k.D().profile)out.push(lab+': repaired into a state without profile');return;}
    if(x.app.hasAttribute('data-bad')||x.app.hasAttribute('data-rescue'))out.push(lab+': Repair does not lead back into the app');
    if(x.k.D().logs.length!==keep)out.push(lab+': Repair kept '+x.k.D().logs.length+' entries, expected '+keep);
    let s2=null;try{s2=JSON.parse(stored(x));}catch(e){}if(!s2||!Array.isArray(s2.logs)||s2.logs.length!==keep)out.push(lab+': repaired state not stored');
    let kept=null;try{kept=JSON.parse(x.w.localStorage.getItem(BADK));}catch(e){}if(!kept||kept.raw!==raw)out.push(lab+': original text not kept');});
  /* a start step that throws (here: the name migration, by an injected fault) */
  {const a='function migNames(st){var c=0;';if(!(html||HTML).includes(a))out.push('fault injection: code not found');else{const h=(html||HTML).replace(a,'function migNames(st){if(st&&st.start==="2026-10-05"&&!st._ok)throw new Error("fault");var c=0;'),raw=JSON.stringify(g());
    let x=null;try{x=boot(h,{[KEY]:raw});}catch(e){out.push('start step throws: the start itself throws '+String(e.message).slice(0,60));}
    if(x){if(!x.app.hasAttribute('data-bad'))out.push('start step throws: no damaged-data page');if(stored(x)!==raw)out.push('start step throws: stored text changed');if(!x.d.querySelector('[data-a=badfix]'))out.push('start step throws: no Repair');}}}
  return out;}
{const f=shapes();f.forEach(m=>issue('(c) '+m));rep.push('(c) wrong shape: '+(f.length?f.length+' issue(s)':'5 shapes and a failing start step end on the page; Repair keeps the readable entries'));}

/* (d) healthy states */
function healthy(html){const out=[];const run=(lab,ls,n)=>{let x;try{x=boot(html,ls);}catch(e){out.push(lab+': start throws '+String(e.message).slice(0,60));return;}
    if(x.app.hasAttribute('data-bad')||x.k.bad())out.push(lab+': damaged-data page on a healthy state');if(x.app.hasAttribute('data-rescue'))out.push(lab+': rescue page');
    if(n!=null&&x.k.D().logs.length!==n)out.push(lab+': '+x.k.D().logs.length+' entries, expected '+n);if(x.d.getElementById('svwarn'))out.push(lab+': save note without a failed save');};
  run('empty storage',null,0);run('full state',{[KEY]:JSON.stringify(good(6))},6);
  run('minimal old state',{[KEY]:JSON.stringify({profile:{pull:5},logs:[{d:'2026-11-20',id:'KA',t:'Strength A'}],onb:true,start:'2026-10-05'})},1);
  run('optional fields null',{[KEY]:JSON.stringify(Object.assign(good(4),{days:null,ex:null,pr:null,vr:null}))},4);
  run('text null',{[KEY]:'null'},0);run('empty object',{[KEY]:'{}'},0);run('bare value',{[KEY]:'"x"'},0);run('v2 state only',{kz_app_v2:JSON.stringify({profile:{pull:5},logs:[{d:'2026-11-20',id:'KA',t:'x'}]})},1);
  return out;}
{const f=healthy();f.forEach(m=>issue('(d) '+m));{const x=boot(null,{[KEY]:'{"logs":[{"d":"2026-11-20","id":"KA"}]}'});if(!x.app.hasAttribute('data-bad'))issue('(d) entries without a profile: no damaged-data page');}
  rep.push('(d) healthy states: '+(f.length?f.length+' issue(s)':'8 states start normally'));}

/* (e) rules without a test until now */
function rules(html){const out=[];
  {const {k}=boot(html);const e=k.esc('a\'b"c<d>&');if(e!=='a&#39;b&quot;c&lt;d&gt;&amp;')out.push('esc: '+e);
    const st=good(3);st.days={[addD(TD,-14)]:{done:{a:true},inp:{},skip:{},fin:{}},[addD(TD,-15)]:{done:{a:true},inp:{},skip:{},fin:{}},[TD]:{done:{},inp:{},skip:{},fin:{}}};
    const b=k.cleanImport(JSON.parse(JSON.stringify(st)));if(!b.days[addD(TD,-14)])out.push('import: day progress of 14 days ago dropped');if(b.days[addD(TD,-15)])out.push('import: day progress of 15 days ago kept');
    const x=boot(html,{[KEY]:JSON.stringify(st)});if(!x.k.D().days[addD(TD,-14)])out.push('start: day progress of 14 days ago dropped');if(x.k.D().days[addD(TD,-15)])out.push('start: day progress of 15 days ago kept');
    const big='{"profile":{},"logs":[],"x":"'+'a'.repeat(10*1024*1024)+'"}';if(k.parseBk(big)!==null)out.push('backup text over 10 MB is read');
    const ok='{"profile":{},"logs":[],"x":"'+'a'.repeat(1024*1024)+'"}';if(k.parseBk(ok)===null)out.push('backup text of 1 MB is refused');}
  {let x=null;try{x=boot(html,null,{url:'https://quannosaurus.github.io/Crusade/'});}catch(e){out.push('live site: start throws '+e.message);}
    if(x){if(x.w.__kz!==undefined)out.push('live site: the test hook exists');if(!x.app.children.length)out.push('live site: app not drawn');}
    const y=boot(html,null,{url:'http://localhost:8000/'});if(!y.w.__kz)out.push('localhost: no test hook');}
  {const st=JSON.stringify(good(2)),old=JSON.stringify({at:clock.now(TD)-31*864e5,raw:'{"x'}),neu=JSON.stringify({at:clock.now(TD)-29*864e5,raw:'{"x'});
    const x=boot(html,{[KEY]:st,[BADK]:old});if(x.w.localStorage.getItem(BADK))out.push('kept damaged text of 31 days ago is still there');
    const y=boot(html,{[KEY]:st,[BADK]:neu});if(!y.w.localStorage.getItem(BADK))out.push('kept damaged text of 29 days ago is gone');}
  return out;}
{const f=rules();f.forEach(m=>issue('(e) '+m));rep.push('(e) rules: '+(f.length?f.length+' issue(s)':'apostrophe, 14-day window on start and import, no hook on the live site, 10 MB text limit, 30 days for the kept text'));}

// 11 mutations: each must turn the check red
const M=[
  ['no note for a failed save','function svHTML(){return SAVEF||memOnly?','function svHTML(){return false?',full],
  ['note never goes','localStorage.setItem(KEY,JSON.stringify(D));SAVEF=false;memOnly=false;}','localStorage.setItem(KEY,JSON.stringify(D));}',full],
  ['save writes over damaged data','function save(){if(holdSave||BAD)return;','function save(){if(holdSave)return;',damaged],
  ['damaged text not kept','function badKeep(){if(!BAD||typeof BAD.raw!=="string")return false;try{','function badKeep(){return false;try{',damaged],
  ['shape not checked','if(v&&v.profile){if(!shapeOK(v)){BAD={raw:raw,v:v};return fresh();}','if(v&&v.profile){',shapes],
  ['failing start step not caught','(function(){try{if(migNames(D))save();}catch(e){bootBad();}})();','(function(){if(migNames(D))save();})();',h=>shapes(h,1)],
  ['esc without the apostrophe','replace(/[&<>"\']/g,function(c)','replace(/[&<>"]/g,function(c)',rules],
  ['import keeps 140 days of day progress','K=/^[A-Za-z0-9_:#-]{1,40}$/,cut=addD(TODAY,-14)','K=/^[A-Za-z0-9_:#-]{1,40}$/,cut=addD(TODAY,-140)',rules],
  ['start keeps 140 days of day progress','(function(){var cut=addD(TODAY,-14);','(function(){var cut=addD(TODAY,-140);',rules],
  ['test hook on the live site','location.protocol==="file:"||','true||',rules],
  ['no size limit for a backup text','if(typeof txt!=="string"||txt.length>MAXBK)return null;','if(typeof txt!=="string")return null;',rules]];
expectRescue();/* from here on the mutants run: one of them (shape not checked) draws the rescue page on purpose */
M.forEach(([tag,a,b,f])=>{if(!HTML.includes(a)){issue('mutation '+tag+': code not found');return;}let red=[];try{red=f(HTML.replace(a,b));}catch(e){red=['error '+e.message];}
  rep.push('mutation "'+tag+'": '+(red.length?'red ('+String(red[0]).slice(0,100)+')':'GREEN'));if(!red.length)issue('mutation "'+tag+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
