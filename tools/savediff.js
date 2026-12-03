#!/usr/bin/env node
/* savediff (A-105): proves that a refactoring of saveTrain changes nothing it stores.
   Two builds simulate the same weeks per profile (Captain, Partner lower, Partner glutes, Runner): every day follows recAll
   and every strength day is logged through saveTrain; on a fixed rota of days the situation changes (Tired, Limited time,
   Field kit, gym profile, home, pain, Never, additions, focus choice, Express, Train together read from its own code,
   weight per set, bar lifts, Hold). After every log the whole state (`D`), the stored text and the new entry are compared.
   usage: node tools/savediff.js <base-commit> | --html <a> <b>  [--weeks n] [--json file]
   A difference is never "fixed" by changing the tool (see CLAUDE.md, Refactoring proof). */
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process'),crypto=require('crypto');
const R=path.resolve(__dirname,'..');
const jsdomG=require(path.join(R,'tests/domguard')),{JSDOM}=jsdomG;
const free=dom=>jsdomG.release?jsdomG.release(dom.window):dom.window.close();const clock=require(path.join(R,'tests/clock'));
const {longSim,addD}=require(path.join(R,'tests/fixtures/longsim.js'));const PROF=require(path.join(R,'tests/fixtures/profiles.json'));
const END='2026-12-01';
const PROFILES=['Captain','Partner lower','Partner glutes','Runner'];
const STRIDS=['KA','KB','KC','HO','HK','CH','SK','DL','TE','EX'];
const bootHtml=file=>fs.readFileSync(file,'utf8').replace(/<link[^>]*>/g,'');
function boot(html,TD){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;
  clock.jsdom(w,TD);w.scrollTo=()=>{};w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz,dom};}
const tick=()=>new Promise(r=>setImmediate(r));
const J=v=>JSON.stringify(v,(q,x)=>typeof x==='function'?undefined:x);
const H=s=>crypto.createHash('sha1').update(s).digest('hex').slice(0,12);
function rng(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x>>>=0;x^=x>>17;x>>>=0;x^=x<<5;x>>>=0;return (x%100000)/100000;};}

/* the rota: what is switched on at day i (every field is set every day, so the days do not depend on each other) */
function rota(k,D,dy,i,pi){
  D.opt=D.opt||{};D.opt.ready=true;D.opt.tg=true;D.opt.rest=false;
  D.loc=(i%29>=10&&i%29<=12)?'h':'g';
  D.short=(i%23===3);
  D.hold=(i>=60&&i<66)?{str:true,run:false,sk:false}:{str:false,run:false,sk:false};
  D.pain=(i%31>=14&&i%31<=16)?{k:true,s:true}:((i%37>=20&&i%37<=21)?{b:true,w:true}:{});
  D.never=(i%26>=5&&i%26<=7)?['Push-ups','Goblet squat','Pull-ups','Barbell back squat']:[];
  if(i%41>=24&&i%41<=27){D.gyms=[{n:'Small studio',m:['pu','dip','cab','mac']}];D.gymSel=0;}
  else if(i%41>=30&&i%41<=31){D.gyms=[{n:'Bare room',m:['pu','dip','ring','cab','smi','lp','mac','bb','ben','db','kb']}];D.gymSel=0;}
  else{delete D.gyms;delete D.gymSel;}
  if(i%9===2)dy.ready=3;else if(i%9===5)dy.ready=1;
  if(i%11===4){dy.kit=true;D.kit=(i%22===4)?[]:['b','d'];}
  if(i%19===8)dy.add=['Cable curls','Leg extension','Nordic curls'];
  if(i%7===3&&(pi%2===0))dy.fo=['l','u','f'][(i/7|0)%3];
  if(i%17===5)dy.ex=['u','l','f'][(i/17|0)%3];
}
const NOEX=new Set(['RE','RH','RI','RS','KI','MO','OA']);

async function scenario(html,pname,weeks){
  const START=addD(END,-weeks*7+1),p=PROF.find(x=>x.n===pname),pi=PROFILES.indexOf(pname),rnd=rng(11+pi);
  const {k,dom}=boot(html,START);let D=k.D();
  Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:(p.kick||[]).slice(),loc:'g',onb:true,seenFocus:true,seenFav:true,favP:true,logs:[],start:START,startP:p.startP||D.startP,short:false,fav:(p.fav||[]).slice()});
  Object.keys(D.home).forEach(q=>D.home[q]=true);
  D=k.D();if(pi===2&&k.setGoal){k.setGoal('ht');k.D().goal.v=999;}if(pi===1&&k.setGoal){k.setGoal('sq');k.D().goal.v=999;}D=k.D();
  const rows=[],cov={days:0,tired:0,kit:0,gym:0,ws:0,tg:0,ex:0,ch:0,te:0,cb:0,gyx:0,tsv:0,pain:0,never:0,add:0,fo:0,home:0,short:0,hold:0,lad:0,bar:0,logs:0},errs=[];
  const days=weeks*7;
  for(let i=0;i<days;i++){const s=addD(START,i);k.today(s);D=k.D();const dy=k.day();
    rota(k,D,dy,i,pi);
    const r=k.recAll(s,false);
    if(r.btn==='kick'){D.logs.push({d:s,id:'KI',t:'KI',rpe:6});continue;}
    if(r.btn==='run'){const km=r.id==='RE'?5:(r.id==='RH'?Math.max(6,D.runKm):6);D.logs.push({d:s,id:r.id,t:r.id,rpe:6,km,min:km*6});continue;}
    if(r.id==='RS'){D.logs.push({d:s,id:'RS',t:'RS',rpe:4});continue;}
    if(r.btn==='pause'||NOEX.has(r.id)||!r.id)continue;
    try{
      dy.pick=r.id;dy.fin={rpe:[4,6,8,10][i%4]};
      /* Train together: the day's own code, read on the same phone (the log path of phone 2 and of the shared unit) */
      if(i%19===7&&k.tgMake&&k.tgParse&&['KA','KB','KC','HO','CH','SK'].indexOf(r.id)>=0){const c0=k.S(r.id,k.ctx(s));const code=k.tgMake(r.id,c0).code;const q=k.tgParse(code);if(q.ok)dy.tg=q.ok;}
      const id=k.trainId(dy).id,c=k.ctx(s),S=k.S(id,c),loc=k.LOC();
      if(S.ab&&i%3!==0)dy.done['abs-T']=true;
      S.blocks.forEach((b,bi)=>{if(D.short&&b.p>1)return;const bix=b.bi!=null?b.bi:bi;b.items.forEach((it,ii)=>{if(it.gone)return;const v=k.curVar(it,loc);if(v<0)return;const key=id+'-'+bix+'-'+ii;
        if((i+ii)%11!==0)dy.done[key]=true;
        if(it.f)return;const n=k.setsOf(it,b,c,id);
        if(it.iso){dy.inp[key]={s:Array(Math.min(n,3)).fill(String(10+(i%7)+Math.floor(rnd()*4)))};return;}
        if(it.test){dy.inp[key]={s:[String((D.profile[it.test]||0)+(rnd()<0.5?1:0))]};return;}
        const g=k.target(it,v),w=!!(it.opts[v].w||g.wl),hit=rnd()<0.75;
        const reps=Array.from({length:n},(q,j)=>String(Math.max(1,(g.r||5)-(hit?0:(j===n-1?2:0)))));
        if(it.tsv&&reps.length)reps[0]=String(Math.max((D.profile[it.tsv.t]||0)+1,g.r||5));
        const inp={s:reps,w:w?String(g.w||20):''};
        if(w&&i%5===1&&reps.length>1){inp.pw=true;inp.ws=reps.map((q,j)=>String((g.w||20)+(j%2?2.5:0)));}
        if(w&&k.barEx&&k.barEx(it,v)&&i%6===0){inp.bar='20';inp.add=String(Math.max(0,(g.w||20)-20));if(inp.pw)inp.wa=reps.map((q,j)=>String(Math.max(0,(g.w||20)-20)+(j%2?2.5:0)));}
        dy.inp[key]=inp;});});
      let gyx=0,tsv=0,bar=0;S.blocks.forEach(b=>b.items.forEach(it=>{if(it.gyx)gyx++;if(it.tsv)tsv++;}));Object.keys(dy.inp).forEach(q=>{if(dy.inp[q]&&dy.inp[q].bar)bar++;});
      const fl={kit:!!dy.kit,add:!!dy.add,fo:!!dy.fo,tg:!!dy.tg},n0=D.logs.length;k.saveTrain();D=k.D();
      const log=D.logs[D.logs.length-1];const ls=w=>{try{return k.__ls?k.__ls():null;}catch(e){return null;}};
      if(D.logs.length>n0){cov.logs++;if(log.rd===3)cov.tired++;if(log.ws)cov.ws++;if(log.tg)cov.tg++;if(log.id==='EX')cov.ex++;if(log.id==='CH')cov.ch++;if(log.id==='TE')cov.te++;if(log.cb)cov.cb++;if(log.gw)cov.gym++;}
      if(fl.kit)cov.kit++;if(D.gyms)cov.gym++;if(D.pain&&Object.keys(D.pain).length)cov.pain++;if(D.never&&D.never.length)cov.never++;if(fl.add)cov.add++;if(fl.fo)cov.fo++;if(D.loc==='h')cov.home++;if(D.short)cov.short++;if(D.hold&&D.hold.str)cov.hold++;
      if(gyx)cov.gyx++;if(tsv)cov.tsv++;if(bar)cov.bar++;cov.lad+=Object.keys(D.ex).filter(q=>D.ex[q].lad).length?1:0;cov.days++;
      rows.push([pname+'|'+s+'|'+id,J(D),J(log)]);
    }catch(e){errs.push(pname+'|'+s+'|'+(e&&e.message||e));rows.push([pname+'|'+s+'|ERR',String(e&&e.message||e),'']);}
  }
  free(dom);await tick();return {rows,cov,errs};}

async function runBuild(file,weeks){const html=bootHtml(file);const rows=[],cov={},errs=[];
  for(const n of PROFILES){const r=await scenario(html,n,weeks);rows.push(...r.rows);errs.push(...r.errs);Object.keys(r.cov).forEach(q=>cov[q]=(cov[q]||0)+r.cov[q]);}
  return {rows,cov,errs};}
function firstDiff(a,b,p){p=p||'';if(a===b)return null;if(typeof a!==typeof b||a===null||b===null||typeof a!=='object')return p+' : '+String(J(a)).slice(0,80)+' ≠ '+String(J(b)).slice(0,80);
  const ks=Array.from(new Set(Object.keys(a).concat(Object.keys(b)))).sort();for(const q of ks){const d=firstDiff(a[q],b[q],p+'/'+q);if(d)return d;}return p;}
function compare(A,B){const diffs=[];let n=0;const mb=new Map(B.map(r=>[r[0],r]));
  A.forEach(ra=>{n++;const rb=mb.get(ra[0]);if(rb&&rb[1]===ra[1]&&rb[2]===ra[2])return;let where='missing in B';
    if(rb){try{where=rb[1]!==ra[1]?'state'+firstDiff(JSON.parse(ra[1]),JSON.parse(rb[1])):'log'+firstDiff(JSON.parse(ra[2]),JSON.parse(rb[2]));}catch(e){where=String(ra[1]).slice(0,60)+' ≠ '+String(rb[1]).slice(0,60);}}
    diffs.push({key:ra[0],where});});
  if(B.length!==A.length)diffs.push({key:'count',where:A.length+' ≠ '+B.length});return {n,diffs};}
const NEED={gyx:3,tsv:1,bar:3,logs:200,tired:5,ws:5,tg:4,ex:5,ch:5,te:2,cb:0,kit:10,gym:5,pain:10,never:10,add:5,fo:5,home:5,short:5,hold:5};
async function run(fileA,fileB,o){o=o||{};const t0=Date.now(),weeks=o.weeks||20;
  const [a,b]=[await runBuild(fileA,weeks),await runBuild(fileB,weeks)];
  const c=compare(a.rows,b.rows);const thin=Object.keys(NEED).filter(q=>(a.cov[q]||0)<NEED[q]);
  return {n:c.n,diffs:c.diffs,errs:a.errs.length+b.errs.length,errList:a.errs.concat(b.errs).slice(0,5),cov:a.cov,thin,ms:Date.now()-t0,A:a.rows,B:b.rows};}
function report(r,log){log=log||console.log;
  log('savediff: '+r.n+' logs compared, '+r.diffs.length+' differences, '+r.errs+' runtime errors');
  log('what the logs reached: '+Object.keys(r.cov).map(q=>q+' '+r.cov[q]).join(' · '));
  if(r.thin.length)log('situations that measure too little: '+r.thin.join(', '));
  r.errList.forEach(e=>log(' ! '+e));r.diffs.slice(0,10).forEach(d=>log(' - '+d.key+'  '+d.where));
  return r.diffs.length===0&&r.errs===0&&r.thin.length===0;}
function buildCommit(commit){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'savediff-'));
  cp.execSync('git archive '+JSON.stringify(commit)+' | tar -x -C '+JSON.stringify(dir),{cwd:R,stdio:['ignore','ignore','inherit'],shell:'/bin/sh'});
  cp.execSync('python3 tools/build.py',{cwd:dir,stdio:['ignore','ignore','inherit']});return {dir,file:path.join(dir,'.build/index.html')};}
function newestSrc(){let m=0;(function walk(d){fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const f=path.join(d,e.name);if(e.isDirectory())walk(f);else m=Math.max(m,fs.statSync(f).mtimeMs);});})(path.join(R,'src'));return m;}
module.exports={run,report,compare,runBuild,buildCommit,newestSrc,PROFILES,NEED};

if(require.main===module){const args=process.argv.slice(2);const o={};let files=null,commit=null;
  for(let i=0;i<args.length;i++){const a=args[i];if(a==='--weeks')o.weeks=+args[++i];else if(a==='--json')o.json=args[++i];else if(a==='--html'){files=[args[++i],args[++i]];}else if(!commit)commit=a;}
  if(!files&&!commit){console.error('usage: node tools/savediff.js <base-commit> | --html <a> <b>  [--weeks n] [--json file]');process.exit(2);}
  let tmp=null;
  if(!files){const cur=path.join(R,'.build/index.html');if(!fs.existsSync(cur)||fs.statSync(cur).mtimeMs<newestSrc()){console.error('savediff: the working build is older than src/ – run python3 tools/build.py first');process.exit(2);}
    tmp=buildCommit(commit);files=[tmp.file,cur];}
  (async()=>{let ok=false;try{const r=await run(files[0],files[1],o);ok=report(r);console.error('savediff: '+Math.round(r.ms/1000)+' s');
    if(o.json)fs.writeFileSync(o.json,JSON.stringify(r.A.map(x=>[x[0],H(x[1]),H(x[2])])));}
  catch(e){console.error('savediff: '+(e&&e.stack||e));}
  finally{if(tmp)fs.rmSync(tmp.dir,{recursive:true,force:true});}
  if(!ok)process.exitCode=1;})();}
