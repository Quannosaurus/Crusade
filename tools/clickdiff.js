// Click proof (A-103): node tools/clickdiff.js <base-commit>  (after python3 tools/build.py)
// Builds the base commit in a temporary directory and compares, action by action, what a tap does in both builds. For every
// state (fresh onboarding, Captain and Partner after N weeks, gym profiles, pause, pain, an open import preview, Train together
// on, damaged storage) and every page (all tabs, the training page per unit, onboarding steps) it lists every element with
// data-a or data-tab, picks per kind of element (action + data-k/-v/-m/value) the first and the last one, and for each:
// a fresh window, the page set up, the element tapped (inputs and selects get a change with a value), then tapped a second
// time if it is still there (two-tap actions ask first). After each tap it records localStorage (every key), the body HTML,
// the body class and the runtime errors. Elements that appear only after a tap (dialogs, cards, pickers) are followed up to
// 3 taps deep. The crawl runs on the base build; the working build replays the same taps. Dates are frozen at the test day,
// so two runs of the same build give the same result.
//   --html <a> <b>  compare two builds   --weeks n  history (default 52)   --quick  one state per profile, fewer pages
// Output: number of taps, differences (first 10 with the first differing spot), runtime errors, action coverage.
'use strict';
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const R=path.resolve(__dirname,'..');
const J=require('jsdom');const clock=require(path.join(R,'tests/clock'));const SD=require('./snapdiff.js');
const G=require(path.join(R,'tests/fixtures/fitgen.js'));
const END=SD.END,DEPTH=4,PER=2;
const tick=()=>new Promise(r=>setImmediate(r));
const H=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,16);
const addD=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
const SEL='[data-a],[data-tab]';
const KEYA=['data-a','data-tab','data-k','data-v','data-m','value'];
const sigOf=el=>el.tagName+'|'+KEYA.map(a=>el.getAttribute(a)||'').join('|');
const fullOf=el=>el.tagName+'|'+[...el.attributes].filter(a=>/^data-|^value$|^type$/.test(a.name)).map(a=>a.name+'='+a.value).sort().join('|');
const nameOf=el=>el.dataset.a||('tab:'+el.dataset.tab);
const quietly=f=>J.allow?J.allow(f):f();/* under tests/domguard the guard leaves the errors to this tool, which compares them */

function load(file){const h=fs.readFileSync(file,'utf8').replace(/<link[^>]*>/g,'');const m=h.match(/<script>([\s\S]*)<\/script>/);
  return {page:h.replace(m[0],''),js:m[1]};}
/* one window on the frozen test day */
function boot(B,raw,pre,td,ls){td=td||END;const dom=new J.JSDOM(B.page,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;
  clock.jsdom(w,td);const T0=new w.Date(td+'T12:00:00').getTime(),D0=w.Date;
  class Frozen extends D0{constructor(...a){if(a.length)super(...a);else super(T0);}static now(){return T0;}}w.Date=Frozen;
  w.__sc=[];w.scrollTo=(x,y)=>{w.__sc.push(x+','+y);};w.HTMLElement.prototype.scrollIntoView=function(){w.__sc.push('into');};
  Object.defineProperty(w.navigator,'share',{configurable:true,value:()=>Promise.resolve()});w.URL.createObjectURL=()=>'blob:x';w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){};
  w.__ce=[];w.addEventListener('error',e=>w.__ce.push(String((e&&e.message)||'error')));
  if(raw!=null)w.localStorage.setItem('kz_app_v3',raw);if(ls)Object.keys(ls).forEach(q=>w.localStorage.setItem(q,ls[q]));
  /* a stored secret-theme key: its check never finishes here (no code), so the key stays as on a phone that has it */
  if(ls&&ls.kz_love_k){const never=new Proxy({},{get:()=>()=>new Promise(()=>{})});try{Object.defineProperty(w,'crypto',{configurable:true,value:{subtle:never,getRandomValues:a=>a}});}catch(e){}}
  quietly(()=>w.eval(B.js));const k=w.__kz;if(pre)quietly(()=>pre(k,w));return {w,k,dom};}
function free(x){try{if(J.release)J.release(x.w);else x.w.close();}catch(e){}}
function snapOf(w){const o={},ks=[];for(let i=0;i<w.localStorage.length;i++)ks.push(w.localStorage.key(i));ks.sort().forEach(k=>o[k]=w.localStorage.getItem(k));
  const ae=w.document.activeElement,f=ae&&ae!==w.document.body?ae.tagName+'#'+(ae.id||'')+'|'+(ae.getAttribute('data-a')||'')+'|'+(ae.getAttribute('data-k')||''):'';
  /* focus and scroll calls tell keepRender (focus and place kept) from render */
  return JSON.stringify({ls:o,cls:w.document.body.className,focus:f,scroll:w.__sc.join(' '),body:w.document.body.innerHTML,errs:w.__ce.slice()});}
/* fill text boxes a tap reads (restore text) the same way in both builds */
function prep(w,S){['bk','obbk'].forEach(id=>{const e=w.document.getElementById(id);if(e&&!e.value)e.value=S.bk;});
  const tg=w.document.getElementById('tgin');if(tg&&!tg.value&&S.tg)tg.value=S.tg;}
function fire(w,el){const tag=el.tagName,ty=String(el.type||'').toLowerCase();
  if(tag==='INPUT'||tag==='SELECT'||tag==='TEXTAREA'){
    if(ty==='file')return 'file';try{el.focus();}catch(e){}
    if(tag==='SELECT'){if(el.options.length<2)return 'noopt';el.selectedIndex=(el.selectedIndex+1)%el.options.length;}
    else if(ty==='checkbox')el.checked=!el.checked;else if(ty==='radio')el.checked=true;else if(ty==='date')el.value=addD(END,7);else el.value='5';
    quietly(()=>el.dispatchEvent(new w.Event('change',{bubbles:true})));}
  else{try{el.focus();}catch(e){}quietly(()=>el.dispatchEvent(new w.MouseEvent('click',{bubbles:true,cancelable:true})));}
  return '';}
async function settle(){for(let i=0;i<4;i++)await tick();}
/* page = state + tab/day set-up; a page is reached by boot, set-up, then the taps of its path */
async function open(B,S,pg,path){const x=boot(B,S.raw,(k,w)=>{if(S.pre)S.pre(k,w);if(pg.set)pg.set(k);k.render();},S.td,S.ls);
  for(const st of path){const els=[...x.w.document.querySelectorAll(SEL)],el=els[st.i];
    if(!el||sigOf(el)!==st.sig){x.miss='path step '+st.sig+' not found';return x;}prep(x.w,S);fire(x.w,el);await settle();}
  return x;}
async function tap(B,S,item){const x=await open(B,S,item.pg,item.path);let out;
  if(x.miss)out=['miss: '+x.miss];
  else{const els=[...x.w.document.querySelectorAll(SEL)],el=els[item.i];
    if(!el||sigOf(el)!==item.sig)out=['miss: element '+item.sig];
    else{const full=fullOf(el);prep(x.w,S);const how=fire(x.w,el);await settle();const s1=snapOf(x.w);let s2='';if(item.found&&!how)item.found([...x.w.document.querySelectorAll(SEL)]);
      const again=[...x.w.document.querySelectorAll(SEL)].find(e=>fullOf(e)===full);
      if(again&&!how){prep(x.w,S);fire(x.w,again);await settle();s2=snapOf(x.w);}
      out=[s1,s2,how];}}
  free(x);await tick();return out;}

/* ---- states ---- */
function day(k,o){const dy=k.day();Object.assign(dy,o);}
const TABS=['start','train','run','kick','morgen','verlauf','stand','mehr','favs','guide','own','other','imp'];
const UNITP=['KA','KB','KC','HO','HK','CH','SK','DL','TE'];
function pagesTabs(tabs){return tabs.map(t=>({n:t,set:k=>{k.D().tab=t;}}));}
async function makeStates(B,o){const weeks=o.weeks||52;const needP=!o.only||o.only.includes('partner');/* the Partner is simulated only when a chosen state needs her */
  const prof=await SD.makeStates(B.page.replace('</body>','<script>'+B.js+'</script></body>'),weeks,needP?['Captain','Partner glutes']:['Captain']);
  const mod=(raw,f)=>{const D=JSON.parse(raw);f(D);return JSON.stringify(D);};
  /* the Captain also carries what some actions need to show: a pending favourite question, templates, a never list, watch values */
  const cap=mod(prof[0].raw,D=>{D.favQ=['Cable kickbacks'];D.owT=[{nm:'Push day',ex:['Push-ups','Dumbbell curls']}];D.never=['Burpees'];
    const L=D.logs[D.logs.length-1];if(L){L.hr=148;L.hm=171;L.fi=1000000001;}}),par=needP?prof[1].raw:prof[0].raw;
  const x=boot(B,null);const fr=JSON.stringify(x.k.D());free(x);await tick();
  const y=boot(B,cap,null,addD(END,1));let tg='';try{const k=y.k;tg=k.tgShow(k.tgMake('KA',k.S('KA',k.ctx(k.today()))).code);}catch(e){}free(y);await tick();
  const enc=JSON.parse(fs.readFileSync(path.join(R,'src/love.enc.json'),'utf8'));const lovek={kz_love_k:'2:'+enc.salt+':clickdiffkey'};
  const fitActs=(k,w)=>[{sport:1,km:8,min:40,hr:150},{sport:10,sub:20,min:60},{sport:15,min:30}].map((s,i)=>{const r=k.fitParse(w.Uint8Array.from(G.fit({sessions:[Object.assign({st:(([y,m,d])=>G.fitTime(y,m,d,8))(addD(END,-1-i).split('-').map(Number))},s)]})));return r.err?null:r.acts[0];}).filter(Boolean);
  const bk=mod(fr,D=>{D.onb=true;D.logs=[{d:addD(END,-2),id:'RE',t:'Easy run',rpe:4,km:5,min:30}];});
  const all=[
    {n:'fresh',raw:fr,pages:[0,1,2,3].map(i=>({n:'ob'+i,set:k=>{k.D().obStep=i;}}))},
    {n:'captain',raw:cap,pages:pagesTabs(TABS).concat(UNITP.map(u=>({n:'train:'+u,set:k=>{k.D().tab='train';day(k,{pick:u});}})),[{n:'train:rpe',own:1,set:k=>{k.D().tab='train';day(k,{fin:{rpe:6}});}}])},
    {n:'partner',raw:mod(par,D=>{D.opt={ready:true,rest:true,oa:true,tg:false};D.theme='plain';D.goalNext=[{k:'pull',v:40},{k:'dips',v:60}];}),pre:k=>{k.setGoal('ht');k.D().goalNext=[{k:'pull',v:10},{k:'dips',v:15}];},pages:pagesTabs(['start','train','stand','mehr','verlauf','other'])},
    {n:'gyms',raw:mod(cap,D=>{D.gyms=[{n:'Home gym',m:['pu','dip','cab','mac']},{n:'City',m:[]}];D.gymSel=0;}),pages:pagesTabs(['start','train','mehr'])},
    {n:'pause',raw:mod(cap,D=>{D.pause={from:addD(END,-3),to:'',why:'pause'};D.goalNext=[{k:'pull',v:40},{k:'dips',v:60}];}),ls:lovek,pages:[{n:'start',set:k=>{k.D().tab='start';}},{n:'mehr',own:1,set:k=>{k.D().tab='mehr';}}]},
    {n:'pain',raw:mod(cap,D=>{D.pain=Object.assign(D.pain||{},{k:true,s:true});D.theme='love';}),td:addD(END,3),pages:pagesTabs(['start','train','kick'])},
    {n:'import',raw:mod(cap,D=>{D.tab='imp';}),pre:(k,w)=>{k.impUI({items:fitActs(k,w).map(a=>({a,src:'act.fit',k:k.impKind(a),st:'',rpe:0,rid:'RE',to:-1})),msgs:[],from:'mehr'});},pages:[{n:'imp'}]},
    {n:'together',raw:mod(cap,D=>{D.opt=Object.assign(D.opt||{},{tg:true});D.focus='str';}),pre:k=>{k.setGoal('d10');},pages:pagesTabs(['start','train'])},
    {n:'damaged',raw:'{"v":3,"logs":[',depth:1,pages:[{n:'bad'}]},
    {n:'damaged-shape',raw:'{"v":3,"profile":{},"logs":5}',depth:1,pages:[{n:'bad'}]}];
  all.forEach(S=>{S.bk=bk;S.tg=tg;if(['partner','gyms','pause','pain','import','together'].includes(S.n))S.grp='captain';if(!S.td&&S.n!=='fresh')S.td=addD(END,1);});
  let sel=o.only?all.filter(S=>o.only.includes(S.n)):null;
  if(sel&&o.pages)sel=sel.map(S=>Object.assign({},S,{pages:S.pages.filter(p=>o.pages.includes(p.n))}));
  if(sel)return sel;
  return o.quick?all.filter(S=>['fresh','captain','damaged'].includes(S.n)).map(S=>S.n==='captain'?Object.assign({},S,{pages:pagesTabs(['start','train','mehr','verlauf'])}):S):all;}

/* ---- crawl on build A: the list of taps ---- */
async function crawl(B,states,log){const items=[],grp=new Map();/* counters per group: fresh, damaged and the Captain each count on their own; the Captain's variants
  share his counter, so they tap what is new in them; a page with own:1 has its own counter */
  for(const S of states){const g=S.grp||S.n;if(!grp.has(g))grp.set(g,new Map());const cnt0=grp.get(g),seen=new Set(),queue=[];
    for(const pg of S.pages){const x=await open(B,S,pg,[]);if(!x.miss)[...x.w.document.querySelectorAll(SEL)].forEach(e=>seen.add(sigOf(e)));free(x);await tick();queue.push({pg,path:[],d:0});}
    const own=new Map();
    while(queue.length){const q=queue.shift();const cnt=q.pg.own?(own.get(q.pg.n)||own.set(q.pg.n,new Map()).get(q.pg.n)):cnt0;const x=await open(B,S,q.pg,q.path);if(x.miss){free(x);continue;}
      const els=[...x.w.document.querySelectorAll(SEL)];free(x);await tick();const by=new Map();
      els.forEach((e,i)=>{const s=sigOf(e);if(!by.has(s))by.set(s,{name:nameOf(e),idx:[]});by.get(s).idx.push(i);});
      for(const [sig,g] of by){const left=(B.per||PER)-(cnt.get(sig)||0);if(left<=0)continue;
        const pick=g.idx.length>1&&left>1?[g.idx[0],g.idx[g.idx.length-1]]:[g.idx[0]];cnt.set(sig,(cnt.get(sig)||0)+pick.length);
        for(const i of pick){const it={st:S.n,pg:q.pg,path:q.path,i,sig,name:g.name,key:[S.n,q.pg.n,q.path.map(p=>p.sig).join('>'),sig,i===g.idx[0]?'first':'last'].join(' § ')};
          it.found=fd=>{if(q.d>=(S.depth||B.depth||DEPTH)-1)return;let fresh=false;fd.forEach(e=>{const s=sigOf(e);if(!seen.has(s)){seen.add(s);fresh=true;}});
            if(fresh)queue.push({pg:q.pg,path:q.path.concat([{i,sig}]),d:q.d+1});};
          it.res=pack(await tap(B,S,it));delete it.found;items.push(it);}}}
    if(log)log('clickdiff: state '+S.n+' – '+items.filter(t=>t.st===S.n).length+' taps');}
  return items;}

/* a tap result kept small: hashes of both snapshots, how it was fired, the first runtime error, missing element */
function pack(r){const miss=String(r[0]).startsWith('miss');let err='';if(!miss)try{err=(JSON.parse(r[0]).errs||[])[0]||'';}catch(e){}
  return {h:r.slice(0,2).map(x=>H(x||'')).join(),how:r[2]||'',miss,err};}
function lineDiff(a,b){if(a===b)return null;let i=0;while(i<a.length&&a[i]===b[i])i++;return '…'+a.slice(Math.max(0,i-60),i+60).replace(/\s+/g,' ')+'… ≠ …'+b.slice(Math.max(0,i-60),i+60).replace(/\s+/g,' ')+'…';}
function handlerNames(js){const ci=js.indexOf('document.addEventListener("click",function(e){'),chi=js.indexOf('document.addEventListener("change",function(e){');
  const click=js.slice(ci,js.indexOf('document.addEventListener("input"',ci)),change=js.slice(chi,js.indexOf('});',chi));
  const out=new Set();[...click.matchAll(/\ba==="([a-z0-9_]+)"/g)].forEach(m=>out.add(m[1]));[...change.matchAll(/q\.a==="([a-z0-9_]+)"/g)].forEach(m=>out.add(m[1]));
  /* A-103: the click table – one key per action */
  const ti=js.indexOf('var ACT={');if(ti>=0){const tb=js.slice(ti,js.indexOf('\n};',ti));[...tb.matchAll(/^  "([a-z0-9_]+)":\[/gm)].forEach(m=>out.add(m[1]));}
  return out;}

/* compare a list of taps (crawled on A) with build B */
async function replay(B,states,items,A){const SB=new Map(states.map(S=>[S.n,S]));const diffs=[];
  for(const it of items){const r=await tap(B,SB.get(it.st),it),p=pack(r);
    if(p.h!==it.res.h||p.how!==it.res.how){let where='';
      if(A&&diffs.length<10){const ra=await tap(A,SB.get(it.st),it);for(let j=0;j<2&&!where;j++)where=lineDiff(ra[j]||'',r[j]||'')||'';}
      diffs.push({key:it.key,where});}}
  return diffs;}
/* one crawl on A, then every file of Bs (t100: the build itself and its mutants) */
async function runMany(fileA,filesB,o){o=o||{};const A=load(fileA);A.depth=o.depth;A.per=o.per;const states=await makeStates(A,o);const items=await crawl(A,states,o.log);
  const out=[];for(const f of filesB)out.push(await replay(load(f),states,items,A));return {items,diffs:out};}
async function run(fileA,fileB,o){o=o||{};const t0=Date.now();const A=load(fileA),B=load(fileB);const log=o.log;A.depth=o.depth;
  const states=await makeStates(A,o);const items=await crawl(A,states,log);
  const diffs=await replay(B,states,items,A);
  const errs=items.filter(it=>it.res.err).map(it=>it.key+' : '+it.res.err);
  const hit=new Set(items.filter(it=>!it.res.miss&&!it.res.how).map(it=>it.name));
  const names=handlerNames(B.js),miss=[...names].filter(n=>!hit.has(n)).sort();
  const dead=items.filter(it=>it.res.miss).map(it=>it.key);
  return {n:items.length,diffs,errs,names:names.size,hit:[...names].filter(n=>hit.has(n)).length,miss,dead,ms:Date.now()-t0,items};}

function report(r,log){log=log||console.log;
  log('clickdiff: '+r.n+' taps, '+r.diffs.length+' differences, actions reached '+r.hit+'/'+r.names);
  if(r.miss.length)log('actions not reached: '+r.miss.join(', '));
  if(r.errs.length)log('runtime errors after a tap (both builds compared, not fixed here): '+r.errs.length+(r.errs.length?' – '+r.errs.slice(0,3).join(' | '):''));
  r.diffs.slice(0,10).forEach(d=>log(' - '+d.key+'  '+d.where.slice(0,300)));
  return r.diffs.length===0;}

module.exports={run,runMany,report,load,boot,handlerNames,makeStates,crawl,END};

/* the windows of a full run are garbage long before V8 collects them with its default limit (5.6 GB seen); a small heap limit
   makes it collect in time (1.2 GB) */
if(require.main===module&&!/max-old-space-size/.test(process.execArgv.join(' ')+' '+(process.env.NODE_OPTIONS||''))){
  const r=require('child_process').spawnSync(process.execPath,['--max-old-space-size=1536',__filename].concat(process.argv.slice(2)),{stdio:'inherit'});process.exit(r.status==null?1:r.status);}
if(require.main===module){const args=process.argv.slice(2);const o={log:m=>console.error(m)};let files=null,commit=null;
  for(let i=0;i<args.length;i++){const a=args[i];if(a==='--quick')o.quick=true;else if(a==='--only')o.only=args[++i].split(',');else if(a==='--weeks')o.weeks=+args[++i];else if(a==='--html')files=[args[++i],args[++i]];else if(!commit)commit=a;}
  if(!files&&!commit){console.error('usage: node tools/clickdiff.js <base-commit> | --html <a> <b>  [--quick] [--weeks n]');process.exit(2);}
  let tmp=null;
  if(!files){const cur=path.join(R,'.build/index.html');if(!fs.existsSync(cur)||fs.statSync(cur).mtimeMs<SD.newestSrc()){console.error('clickdiff: the working build is older than src/ – run python3 tools/build.py first');process.exit(2);}
    tmp=SD.buildCommit(commit);files=[tmp.file,cur];}
  (async()=>{let ok=false;try{const r=await run(files[0],files[1],o);ok=report(r);console.error('clickdiff: '+Math.round(r.ms/1000)+' s');}
    catch(e){console.error('clickdiff: '+(e&&e.stack||e));}
    finally{if(tmp)fs.rmSync(tmp.dir,{recursive:true,force:true});}
    if(!ok)process.exitCode=1;})();}
