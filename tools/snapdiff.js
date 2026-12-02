#!/usr/bin/env node
// A-099: refactoring proof. Builds two versions of the app and compares what they plan, so a change that only restructures
// code can show that the app behaves exactly as before.
//
//   node tools/snapdiff.js <base-commit>         base commit (built in a temporary directory) against the working build (.build/index.html)
//   node tools/snapdiff.js --html <a> <b>        two single-file builds against each other
//   options: --quick (1 day per situation), --weeks <n> (history per profile, default 52), --json <file> (all keys and hashes)
//
// For every profile state × situation × day × unit it builds S(id, ctx(day)) in both versions and compares the JSON (functions
// left out); per state it also compares weekPlan(), recAll() and recTrain() over 14 days. The states are simulated with the base
// build (tests/fixtures/longsim.js, fixed seed and dates), so both versions read the same data. Exit code 0 only with no
// difference, no runtime error and every situation changing at least 30 % of its units against the plain situation (otherwise
// it would measure nothing). Dates are fixed and the windows run on tests/clock.js, so the result never depends on the real
// calendar.
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),crypto=require('crypto');
const R=path.resolve(__dirname,'..');
const jsdomG=require(path.join(R,'tests/domguard')),{JSDOM}=jsdomG;
const free=dom=>jsdomG.release?jsdomG.release(dom.window):dom.window.close();const clock=require(path.join(R,'tests/clock'));
const {longSim,addD}=require(path.join(R,'tests/fixtures/longsim.js'));const PROF=require(path.join(R,'tests/fixtures/profiles.json'));

const END='2026-12-01';/* last simulated day; the compared days follow it */
const PROFILES=['Captain','Partner glutes','Runner'];
const UNITS=['KA','KB','KC','HO','HK','CH','SK','DL','TE','EX:u','EX:l','EX:f'];
const STRU=['KA','KB','KC','HO','HK','CH'];/* strength units: where Tired, Hold, additions and gym profiles act */
const MINCHG=0.3;
/* situations: name → {set(k,D,dy,ctx), units (default UNITS)}; ctx.tg = together codes of the other profile per unit */
const SIT={
  base:{set(){}},
  /* Never: a few names plus every form of the first two main exercises of KA, KC and HO, so the catalogue stand-in fires
     (a single excluded form is only a variant change) */
  never:{set(k,D,dy,TD){const L=['Pull-ups','Barbell back squat','Dips','Romanian deadlift','Push-ups'];
    ['KA','KC','HO'].forEach(id=>{const s=k.S(id,k.ctx(TD));let n=0;s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(n>=2||it.f||it.test||it.iso||!it.opts)return;n++;it.opts.forEach(o=>L.push(String(o.n||o).split('|')[0]));});});});
    D.never=Array.from(new Set(L));}},
  pain_knee_hip_ankle:{set(k,D){D.pain={k:true,h:true,a:true};}},
  pain_shoulder:{set(k,D){D.pain={s:true};}},
  pain_back_wrist:{set(k,D){D.pain={b:true,w:true};}},
  gym_no_bar_dip_cable_machine:{set(k,D){D.gyms=[{n:'Small studio',m:['pu','dip','cab','mac']}];D.gymSel=0;}},
  gym_no_free_weights:{set(k,D){D.gyms=[{n:'Machine studio',m:['bb','ben','db','kb']}];D.gymSel=0;}},
  home:{set(k,D){D.loc='h';}},
  limited_time:{set(k,D){D.short=true;}},
  kit_nothing:{set(k,D,dy){dy.kit=true;D.kit=[];}},
  kit_band_dumbbell:{set(k,D,dy){dy.kit=true;D.kit=['b','d'];}},
  combo:{set(k,D){D.never=['Push-ups','Goblet squat','Pull-ups'];D.pain={e:true};D.gyms=[{n:'Studio',m:['cab','mac','smi']}];D.gymSel=0;}},
  additions:{set(k,D,dy){dy.add=['Cable curls','Leg extension','Nordic curls'];},units:STRU},
  additions_pain_gym:{set(k,D,dy){dy.add=['Cable curls','Leg extension','Nordic curls','Dips'];D.pain={k:true};D.gyms=[{n:'Studio',m:['cab','dip']}];D.gymSel=0;},units:STRU},
  tired:{set(k,D,dy){D.opt.ready=true;dy.ready=3;},units:STRU},
  hold_strength:{set(k,D){D.hold={str:true,run:false,sk:false};},units:STRU},
  focus_legs:{set(k,D,dy){D.loc='g';dy.fo='l';},units:['KA','KB','KC']},
  focus_upper:{set(k,D,dy){D.loc='g';dy.fo='u';},units:['KA','KB','KC']},
  focus_full:{set(k,D,dy){D.loc='g';dy.fo='f';},units:['KA','KB','KC']},
  together:{set(k,D,dy,x){D.opt.tg=true;},units:['TG:KA','TG:KC','TG:CH']},
};

const bootHtml=file=>fs.readFileSync(file,'utf8').replace(/<link[^>]*>/g,'');
function boot(html,TD,ls){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;
  if(ls)w.localStorage.setItem('kz_app_v3',ls);clock.jsdom(w,TD);w.scrollTo=()=>{};w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz,dom};}
/* windows are only freed once the event loop turns (jsdom), so every loop over windows waits a tick after each one */
const tick=()=>new Promise(r=>setImmediate(r));
const J=v=>JSON.stringify(v,(q,x)=>typeof x==='function'?undefined:x);
const H=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,12);

/* profile states: 'weeks' of training history ending on END, simulated in one build (fixed seed) */
async function makeStates(html,weeks,names){names=names||PROFILES;const START=addD(END,-weeks*7+1);const res=[];
  for(let i=0;i<names.length;i++){const n=names[i];const p=PROF.find(x=>x.n===n);const {k,dom}=boot(html,START);const D=k.D();
    Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
    Object.assign(D,{kickDays:(p.kick||[]).slice(),loc:'g',onb:true,seenFocus:true,seenFav:true,favP:true,logs:[],start:START,startP:p.startP||D.startP,short:false,fav:(p.fav||[]).slice()});
    Object.keys(D.home).forEach(q=>D.home[q]=true);
    longSim(k,weeks*7,START,'prog',7+i,null,{w0:()=>20});k.today(END);const raw=JSON.stringify(D);free(dom);await tick();res.push({n,raw});}
  return res;}

/* one fresh window per state × situation × day; units built in a fixed order */
async function snap(html,states,opt){opt=opt||{};const days=opt.days||3,sits=opt.sits||Object.keys(SIT),out=new Map();let errs=0;
  const put=(key,fn)=>{let v;try{v=J(fn());}catch(e){v='ERR '+String(e&&e.message||e);errs++;}out.set(key,v);};
  for(let si=0;si<states.length;si++){const st=states[si];
    const other=states[(si+1)%states.length];
    for(let off=1;off<=days;off++){const TD=addD(END,off);
      /* together codes, made by the other profile in this build on this day */
      let codes={};if(sits.includes('together')){const {k,dom}=boot(html,TD,other.raw);k.D().opt.tg=true;
        ['KA','KC','CH'].forEach(u=>{try{k.day().pick=u;const s=k.S(u,k.ctx(TD));codes[u]=k.tgMake(u,s).code;}catch(e){codes[u]=null;}});free(dom);await tick();}
      for(const sn of sits){const sit=SIT[sn];const {k,dom}=boot(html,TD,st.raw);const D=k.D(),dy=k.day();
        try{sit.set(k,D,dy,TD);}catch(e){out.set(st.n+'|'+sn+'|'+TD+'|set','ERR '+e.message);errs++;}
        (sit.units||UNITS).forEach(u=>put(st.n+'|'+sn+'|'+TD+'|'+u,()=>{
          if(u.startsWith('EX:')){dy.ex=u.slice(3);try{return k.S('EX',k.ctx(TD));}finally{delete dy.ex;}}
          if(u.startsWith('TG:')){const id=u.slice(3);if(!codes[id])throw new Error('no together code for '+id);const r=k.tgParse(codes[id]);if(!r.ok)throw new Error('code not read: '+r.err);
            dy.tg=r.ok;dy.pick=id;try{return k.S(id,k.ctx(TD));}finally{delete dy.tg;delete dy.pick;}}
          return k.S(u,k.ctx(TD));}));
        free(dom);await tick();}}
    /* recommendations and week preview over 14 days, plain situation */
    if(!opt.noRec){const {k,dom}=boot(html,addD(END,1),st.raw);
      for(let i=1;i<=14;i++){const d=addD(END,i);k.today(d);
        put(st.n+'|rec|'+d+'|recAll',()=>k.recAll(d,false));put(st.n+'|rec|'+d+'|recTrain',()=>k.recTrain(d));put(st.n+'|rec|'+d+'|weekPlan',()=>k.weekPlan());}
      free(dom);await tick();}}
  return {out,errs};}

/* first path where two JSON values differ */
function firstDiff(a,b,p){p=p||'';if(a===b)return null;if(typeof a!==typeof b||a===null||b===null||typeof a!=='object')return p+' : '+String(J(a)).slice(0,80)+' ≠ '+String(J(b)).slice(0,80);
  if(Array.isArray(a)!==Array.isArray(b))return p+' : array ≠ object';
  const ks=Array.from(new Set(Object.keys(a).concat(Object.keys(b))));for(const k of ks){const r=firstDiff(a[k],b[k],p+(Array.isArray(a)?'['+k+']':'.'+k));if(r)return r;}return null;}
function compare(A,B){const diffs=[];let n=0;A.forEach((va,key)=>{n++;const vb=B.get(key);if(vb===va)return;let where;
    try{where=vb==null?'missing in second build':(/^ERR /.test(va)||/^ERR /.test(vb))?String(va).slice(0,90)+' ≠ '+String(vb).slice(0,90):firstDiff(JSON.parse(va),JSON.parse(vb));}catch(e){where='?';}
    diffs.push({key,where});});
  B.forEach((v,key)=>{if(!A.has(key)){n++;diffs.push({key,where:'missing in first build'});}});return {n,diffs};}
/* does each situation change what it should? share of its units that differ from the plain situation */
function coverage(A){const res={};A.forEach((v,key)=>{const [st,sn,d,u]=key.split('|');if(sn==='base'||sn==='rec'||u==='set')return;
    const bu=u.startsWith('TG:')?u.slice(3):u;const b=A.get(st+'|base|'+d+'|'+bu);const r=res[sn]=res[sn]||[0,0];r[1]++;if(b!==v)r[0]++;});return res;}

function buildCommit(commit){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'snapdiff-'));
  cp.execSync('git archive '+JSON.stringify(commit)+' | tar -x -C '+JSON.stringify(dir),{cwd:R,stdio:['ignore','ignore','inherit'],shell:'/bin/sh'});
  cp.execSync('python3 tools/build.py',{cwd:dir,stdio:['ignore','ignore','inherit']});return {dir,file:path.join(dir,'.build/index.html')};}
function newestSrc(){let m=0;(function walk(d){fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const f=path.join(d,e.name);if(e.isDirectory())walk(f);else m=Math.max(m,fs.statSync(f).mtimeMs);});})(path.join(R,'src'));return m;}

async function run(fileA,fileB,o){o=o||{};const t0=Date.now();const hA=bootHtml(fileA),hB=bootHtml(fileB);
  const states=await makeStates(hA,o.weeks||52,o.profiles);const opt={days:o.quick?1:3,sits:o.sits,noRec:o.noRec};
  const a=await snap(hA,states,opt),b=await snap(hB,states,opt);const c=compare(a.out,b.out),cov=coverage(a.out);
  const thin=Object.keys(cov).filter(s=>cov[s][0]/cov[s][1]<MINCHG);
  return {n:c.n,diffs:c.diffs,errs:a.errs+b.errs,cov,thin,ms:Date.now()-t0,A:a.out,B:b.out};}

function report(r,log){log=log||console.log;
  log('snapdiff: '+r.n+' comparisons, '+r.diffs.length+' differences, '+r.errs+' runtime errors');
  log('situations (units changed against the plain situation): '+Object.keys(r.cov).map(s=>s+' '+r.cov[s][0]+'/'+r.cov[s][1]).join(' · '));
  if(r.thin.length)log('situations that measure too little (< '+Math.round(MINCHG*100)+' %): '+r.thin.join(', '));
  r.diffs.slice(0,10).forEach(d=>log(' - '+d.key+'  '+d.where));
  return r.diffs.length===0&&r.errs===0&&r.thin.length===0;}

module.exports={run,report,makeStates,snap,compare,coverage,firstDiff,buildCommit,newestSrc,SIT,UNITS,END,PROFILES};

if(require.main===module){const args=process.argv.slice(2);const o={};let files=null,commit=null;
  for(let i=0;i<args.length;i++){const a=args[i];if(a==='--quick')o.quick=true;else if(a==='--weeks')o.weeks=+args[++i];else if(a==='--json')o.json=args[++i];
    else if(a==='--html'){files=[args[++i],args[++i]];}else if(!commit)commit=a;}
  if(!files&&!commit){console.error('usage: node tools/snapdiff.js <base-commit> | --html <a> <b>  [--quick] [--weeks n] [--json file]');process.exit(2);}
  let tmp=null;
  if(!files){const cur=path.join(R,'.build/index.html');if(!fs.existsSync(cur)||fs.statSync(cur).mtimeMs<newestSrc()){console.error('snapdiff: the working build is older than src/ – run python3 tools/build.py first');process.exit(2);}
    tmp=buildCommit(commit);files=[tmp.file,cur];}
  (async()=>{let ok=false;try{const r=await run(files[0],files[1],o);ok=report(r);console.error('snapdiff: '+Math.round(r.ms/1000)+' s');
    if(o.json){const all={};r.A.forEach((v,k)=>{all[k]=[H(v),H(r.B.get(k)||'')];});fs.writeFileSync(o.json,JSON.stringify(all));}}
  catch(e){console.error('snapdiff: '+(e&&e.stack||e));}
  finally{if(tmp)fs.rmSync(tmp.dir,{recursive:true,force:true});}
  if(!ok)process.exitCode=1;})();}
