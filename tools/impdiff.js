#!/usr/bin/env node
/* impdiff (A-105): proves that a refactoring of cleanImport / parseBk changes nothing it accepts, drops or repairs.
   Build A (the base) writes the backups of four simulated profiles (26 weeks, every optional field set at least once, among
   them the fields between the A-0xx markers) and a corpus of variants of them: every top-level key dropped, set to
   hostile values (null, text, numbers, lists, prototype keys), hostile log entries and fields, old v1/v2 shapes, broken and
   oversize texts, and a text with more entries than LOGMAX. Both builds read every text through parseBk and cleanImport; the
   results (and `cut`) must be identical, a second import of a result must give the same result, and a state loaded from the
   result must export the same text in both builds.
   usage: node tools/impdiff.js <base-commit> | --html <a> <b>  [--weeks n] */
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');
const R=path.resolve(__dirname,'..');
const jsdomG=require(path.join(R,'tests/domguard')),{JSDOM}=jsdomG;
const free=dom=>jsdomG.release?jsdomG.release(dom.window):dom.window.close();const clock=require(path.join(R,'tests/clock'));
const {longSim,addD}=require(path.join(R,'tests/fixtures/longsim.js'));const PROF=require(path.join(R,'tests/fixtures/profiles.json'));
const END='2026-12-01',PROFILES=['Captain','Partner lower','Partner glutes','Runner'];
const bootHtml=file=>fs.readFileSync(file,'utf8').replace(/<link[^>]*>/g,'');
function boot(html,TD,ls){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;
  if(ls)w.localStorage.setItem('kz_app_v3',ls);clock.jsdom(w,TD);w.scrollTo=()=>{};w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz,dom};}
const tick=()=>new Promise(r=>setImmediate(r));
const J=v=>JSON.stringify(v,(q,x)=>typeof x==='function'?undefined:x);

/* every optional log/day/state field at least once, so each marker block of cleanImport has something to read */
function enrich(k,D,pi){const d=END,last=(id)=>{for(let i=D.logs.length-1;i>=0;i--)if(D.logs[i].id===id)return D.logs[i];return null;};
  const s=D.logs.filter(l=>/^(KA|KB|KC|HO|CH|SK)$/.test(l.id));
  if(s[0]){s[0].xa='u';s[0].fo='l';s[0].gw=['pull','lb'];s[0].ws={'p_pull#0':[5,6,7]};s[0].exs=Object.assign(s[0].exs||{},{'p_pull#0':[5,6,7]});s[0].tg=1;s[0].cb=1;s[0].rd=3;s[0].hr=150;s[0].hm=180;s[0].kc=500;s[0].im=62;s[0].fi=123456789;s[0].bl=1;}
  if(s[1]){s[1].hr=999;s[1].hm=20;s[1].kc=99999;s[1].im=5000;s[1].xa='zz';s[1].fo='q';s[1].gw=['__proto__','zz'];s[1].ws={'__proto__':[1],'x#0':[1,2]};}
  D.logs.push({d:addD(d,-1),id:'EX',t:'EX',rpe:6,min:30,xa:'l',lg:1,vs:{},vm:4,ex:{},exs:{},tv:{},pr:0});
  D.logs.push({d:addD(d,-2),id:'RE',t:'RE',rpe:4,km:5,min:30,hr:140,hm:170,kc:300,asc:85,fi:222});
  D.logs.push({d:addD(d,-3),id:'OW',t:'Own',rpe:6,min:50,vs:{},vm:4,ex:{},exs:{},sk:[],note:'x',sum:'y'});
  D.logs.push({d:addD(d,-4),id:'OA',t:'Climbing',rpe:6,min:90});D.logs.push({d:addD(d,-5),id:'KI',t:'KI',rpe:8,min:90,hr:150,fi:333});
  D.goal={k:'pull',v:12,b:5,s:addD(d,-60),s0:2,h:[[addD(d,-30),6],[addD(d,-3),8]],st:1,np:2,pm:'e',pz:addD(d,-9),lp:addD(d,-20),cw:addD(d,-7),ck:7,nb:0,fh:1};
  D.goalsDone=[{k:'d5',v:5,d:addD(d,-100),r:'f'}];D.goalNext=[{k:'d10',v:10}];D.pause=null;D.pauseH=[{f:addD(d,-200),t:addD(d,-190)}];
  D.owT=[{nm:'Push day',ex:['Push-ups','Pull-ups']}];D.never=['Dips'];D.bar={'Barbell back squat':20};D.hold={str:false,run:true,sk:false};D.easy=addD(d,-14);D.easyP=addD(d,-30);D.holdR=addD(d,-40);
  D.gyms=[{n:'Studio',m:['cab','dip']},{n:'Home gym',m:['bb']}];D.gymSel=1;D.per='1y';D.kit=['b'];D.kitD={l_sq:addD(d,-2)};D.fav=['Pull-ups','Dips'];D.pain={k:true};
  D.days=D.days||{};D.days[d]=D.days[d]||{};Object.assign(D.days[d],{dur:60,oan:'Yoga',ready:2,fo:'f',ex:'u',kit:true,add:['Dips'],xr:1,tg:{},tgs:'KA'});
  return D;}
async function makeBackups(html,weeks){const out=[];
  for(let i=0;i<PROFILES.length;i++){const n=PROFILES[i],p=PROF.find(x=>x.n===n),START=addD(END,-weeks*7+1);const {k,dom}=boot(html,START);let D=k.D();
    Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
    Object.assign(D,{kickDays:(p.kick||[]).slice(),loc:'g',onb:true,seenFocus:true,seenFav:true,favP:true,logs:[],start:START,startP:p.startP||D.startP,short:false,fav:(p.fav||[]).slice()});
    Object.keys(D.home).forEach(q=>D.home[q]=true);
    longSim(k,weeks*7,START,'prog',7+i,null,{w0:()=>20});k.today(END);D=k.D();enrich(k,D,i);out.push({n,text:k.bkJSON(),raw:J(D)});free(dom);await tick();}
  return out;}
const HOSTILE=()=>[null,'x',-1,1e308,true,[],{},['__proto__','constructor'],{'__proto__':{p:1},constructor:{c:1}},'2026-02-31'];
function corpus(bk){const C=[];const add=(tag,t)=>C.push([tag,t]);
  bk.forEach(b=>{const o=JSON.parse(b.text);const keys=Object.keys(o);add(b.n+'|base',b.text);
    keys.forEach(q=>{const c=Object.assign({},o);delete c[q];add(b.n+'|drop '+q,JSON.stringify(c));
      HOSTILE().forEach((h,hi)=>{const c2=Object.assign({},o);c2[q]=h;add(b.n+'|'+q+'='+hi,JSON.stringify(c2));});});
    /* logs: hostile fields and entries */
    const lf=new Set();o.logs.forEach(l=>Object.keys(l).forEach(q=>lf.add(q)));['d','id','t','rpe','min','km','lg','vs','vm','ex','exs','ws','tv','pr','sk','sum','note','abs','cb','tg','bl','rd','xa','fo','gw','hr','hm','kc','asc','im','fi','dur','oan','tvo'].forEach(q=>lf.add(q));
    if(b.n==='Captain'||b.n==='Partner glutes')Array.from(lf).sort().forEach(q=>HOSTILE().forEach((h,hi)=>{const c=JSON.parse(b.text);[0,Math.floor(c.logs.length/2),c.logs.length-1].forEach(ix=>{if(c.logs[ix])c.logs[ix][q]=h;});add(b.n+'|log.'+q+'='+hi,JSON.stringify(c));}));
    [null,'x',[],7,{},{d:'2026-11-01'},{id:'KA'},{d:'2026-11-01',id:'__proto__'},{d:'2026-11-01',id:'KA',ex:{'__proto__':[1]}}].forEach((h,hi)=>{const c=JSON.parse(b.text);c.logs.splice(3,0,h);add(b.n+'|logentry'+hi,JSON.stringify(c));});
    /* nested stores */
    ['ex','pr','vr','days','profile','home','opt','skills','kitD','bar'].forEach(q=>{if(!o[q]||typeof o[q]!=='object')return;Object.keys(o[q]).slice(0,3).forEach(kk=>HOSTILE().forEach((h,hi)=>{const c=JSON.parse(b.text);c[q][kk]=h;add(b.n+'|'+q+'.'+kk+'='+hi,JSON.stringify(c));}));
      [{'__proto__':{p:1}},{constructor:{x:1}},{toString:1}].forEach((h,hi)=>{const c=JSON.parse(b.text);Object.assign(c[q],JSON.parse(JSON.stringify(h)));add(b.n+'|'+q+' proto'+hi,JSON.stringify(c));});});
    /* old shapes */
    [1,2].forEach(v=>{const c={v:v,profile:o.profile,logs:o.logs.slice(0,20).map(l=>({d:l.d,id:l.id,t:l.t,rpe:l.rpe}))};add(b.n+'|old v'+v,JSON.stringify(c));});
    {const c={profile:o.profile,logs:o.logs.slice(0,5)};add(b.n+'|minimal',JSON.stringify(c));}
    /* more entries than LOGMAX (the cut path) */
    if(b.n==='Captain'){const c=JSON.parse(b.text);const base=c.logs.slice();let ix=0;while(c.logs.length<20060){const l=Object.assign({},base[ix%base.length]);l.d=addD('2024-01-01',(ix*3)%900);c.logs.push(l);ix++;}add(b.n+'|over LOGMAX',JSON.stringify(c));}
  });
  ['{}','[]','null','"x"','7','{"profile":{},"logs":[]}','{"profile":1,"logs":1}','{"profile":{"pull":5},"logs":[],"theme":"__proto__"}','{broken','','{"v":3,"profile":{},"logs":[{"d":"2026-11-10","id":"KA","t":"A","rpe":6,"exs":{"__proto__":[1,2],"constructor":[3]}}]}'].forEach((t,i)=>add('raw'+i,t));
  add('oversize','x'.repeat(10*1024*1024+5));
  return C;}
function readAll(k,C){return C.map(([tag,t])=>{let a,b,c;try{const r=k.parseBk(t);a=r?J(r):'null';b=k.parseBk.cut||0;}catch(e){a='THROW '+(e&&e.message);b=0;}
  try{const o=JSON.parse(t);const r=k.cleanImport(o);c=J(r)+'|'+(k.cleanImport.cut||0);
    /* a second import of the result gives the same result */
    try{const r2=k.cleanImport(JSON.parse(J(r)));c+='|'+(J(r2)===J(r)?'same':'again:'+J(r2).length);}catch(e){c+='|THROW2 '+(e&&e.message);}}catch(e){c=/JSON|Unexpected|position|property/.test(String(e&&e.message))&&!k?'':('THROW '+(e&&e.name==='SyntaxError'?'syntax':(e&&e.message)));}
  return [tag,a+'|'+b,c];});}
const H=s=>require('crypto').createHash('sha1').update(s).digest('hex').slice(0,12);
async function runBuild(file,C,bk){const html=bootHtml(file);const {k,dom}=boot(html,addD(END,1));const rows=readAll(k,C);free(dom);await tick();
  /* load each backup's state in a window and export it again */
  const ex=[];for(const b of bk){const {k:k2,dom:d2}=boot(html,END,b.raw);let t=null;try{t=k2.bkJSON().replace(/"bkTs":\d+/,'"bkTs":0');}catch(e){t='THROW '+e.message;}ex.push([b.n+'|export',t]);free(d2);await tick();}
  return {rows,ex};}
function compare(A,B){const diffs=[];A.rows.forEach((r,i)=>{const q=B.rows[i];if(!q||q[1]!==r[1]||q[2]!==r[2])diffs.push({key:r[0],where:(q&&q[1]!==r[1]?'parseBk ':'cleanImport ')+H(r[1])+' ≠ '+(q?H(q[1]):'-')});});
  A.ex.forEach((r,i)=>{if(B.ex[i][1]!==r[1])diffs.push({key:r[0],where:'export '+r[1].length+' ≠ '+B.ex[i][1].length});});return diffs;}
async function run(fileA,fileB,o){o=o||{};const t0=Date.now();const hA=bootHtml(fileA);
  const bk=await makeBackups(hA,o.weeks||26);const C=corpus(bk);
  const a=await runBuild(fileA,C,bk),b=await runBuild(fileB,C,bk);const diffs=compare(a,b);
  const kinds={ok:0,rejected:0,threw:0,again:0,cut:0};a.rows.forEach(r=>{if(/^null\|/.test(r[1]))kinds.rejected++;else if(/^THROW/.test(r[1]))kinds.threw++;else kinds.ok++;if(/\|again:/.test(r[2]))kinds.again++;if(/\|[1-9]\d*$/.test(r[1]))kinds.cut++;});
  const exp=a.ex.filter(e=>!/^THROW/.test(e[1])&&e[1].length>1000).length;
  return {n:C.length,diffs,kinds,exp,ms:Date.now()-t0};}
function report(r,log){log=log||console.log;
  log('impdiff: '+r.n+' texts, '+r.diffs.length+' differences ('+r.kinds.ok+' accepted, '+r.kinds.rejected+' rejected, '+r.kinds.threw+' thrown, '+r.kinds.cut+' cut at LOGMAX, '+r.kinds.again+' not stable on a second import), '+r.exp+' of 4 exports compared');
  r.diffs.slice(0,10).forEach(d=>log(' - '+d.key+'  '+d.where));return r.diffs.length===0&&r.n>=1500&&r.exp===4&&r.kinds.ok>=1200&&r.kinds.rejected>=5&&r.kinds.cut>=1;}
function buildCommit(commit){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'impdiff-'));
  cp.execSync('git archive '+JSON.stringify(commit)+' | tar -x -C '+JSON.stringify(dir),{cwd:R,stdio:['ignore','ignore','inherit'],shell:'/bin/sh'});
  cp.execSync('python3 tools/build.py',{cwd:dir,stdio:['ignore','ignore','inherit']});return {dir,file:path.join(dir,'.build/index.html')};}
function newestSrc(){let m=0;(function walk(d){fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const f=path.join(d,e.name);if(e.isDirectory())walk(f);else m=Math.max(m,fs.statSync(f).mtimeMs);});})(path.join(R,'src'));return m;}
module.exports={run,report,compare,buildCommit,newestSrc,corpus,makeBackups};
if(require.main===module){const args=process.argv.slice(2);const o={};let files=null,commit=null;
  for(let i=0;i<args.length;i++){const a=args[i];if(a==='--weeks')o.weeks=+args[++i];else if(a==='--html'){files=[args[++i],args[++i]];}else if(!commit)commit=a;}
  if(!files&&!commit){console.error('usage: node tools/impdiff.js <base-commit> | --html <a> <b>  [--weeks n]');process.exit(2);}
  let tmp=null;
  if(!files){const cur=path.join(R,'.build/index.html');if(!fs.existsSync(cur)||fs.statSync(cur).mtimeMs<newestSrc()){console.error('impdiff: the working build is older than src/ – run python3 tools/build.py first');process.exit(2);}
    tmp=buildCommit(commit);files=[tmp.file,cur];}
  (async()=>{let ok=false;try{const r=await run(files[0],files[1],o);ok=report(r);console.error('impdiff: '+Math.round(r.ms/1000)+' s');}
  catch(e){console.error('impdiff: '+(e&&e.stack||e));}
  finally{if(tmp)fs.rmSync(tmp.dir,{recursive:true,force:true});}
  if(!ok)process.exitCode=1;})();}
