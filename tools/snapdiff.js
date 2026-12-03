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
const TGIDS=['KA','KB','KC','HO','CH','SK'],TGU=TGIDS.map(u=>'TG:'+u);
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
  /* A-104: situations in which each replacement search fires often (marks(): ≥ 100 units per search) */
  never_wide:{set(k,D,dy,TD){D.never=neverList(k,TD,STRU,4,2);}},
  never_kit:{set(k,D,dy,TD){dy.kit=true;D.kit=[];D.never=neverList(k,TD,STRU,3,0);}},
  never_home:{set(k,D,dy,TD){D.loc='h';Object.keys(D.home).forEach(q=>D.home[q]=false);D.never=neverList(k,TD,STRU,4,0);}},
  gym_bare:{set(k,D){D.gyms=[{n:'Bare room',m:['pu','dip','ring','cab','smi','lp','mac','bb','ben','db','kb','lm','tb','bex','box']}];D.gymSel=0;}},
  gym_bar_only:{set(k,D){D.gyms=[{n:'Bar park',m:['dip','ring','cab','smi','lp','mac','bb','ben','db','kb','lm','tb','bex','box']}];D.gymSel=0;D.never=['Push-ups','Bodyweight squats'];}},
  pain_all:{set(k,D){D.pain={k:true,h:true,a:true,s:true,e:true,w:true,b:true};}},
  pain_kit:{set(k,D,dy){dy.kit=true;D.kit=[];D.pain={k:true,s:true,w:true};}},
  pain_home:{set(k,D){D.loc='h';Object.keys(D.home).forEach(q=>D.home[q]=false);D.pain={s:true,e:true,b:true};}},
  additions_pain:{set(k,D,dy){dy.add=['Dips','Barbell back squat','Leg extension','Pull-ups','Romanian deadlift','Barbell bench press'];D.pain={k:true,s:true,b:true,e:true};},units:STRU},
  /* A-109 (D-14): the stand-ins addPain picks with pain alone go on the Never list (read before the list is set, so both builds read
     the same names); the old build kept them, this build passes them over */
  additions_pain_never:{set(k,D,dy,TD){dy.add=['Dips','Barbell back squat','Leg extension','Pull-ups','Romanian deadlift','Barbell bench press'];D.pain={k:true,s:true,b:true,e:true};
    const L=[];STRU.forEach(id=>{k.S(id,k.ctx(TD)).blocks.forEach(b=>{if(!b.add)return;b.items.forEach(it=>{if(it.px&&!it.opts.some(o=>o.n===it.px)){const n=it.opts[it.fx].n;if(L.indexOf(n)<0)L.push(n);}});});});
    D.never=L;},units:STRU},
  additions_gym:{set(k,D,dy){dy.add=['Cable curls','Dips','Leg press','Bench press','Machine chest fly','Pull-ups'];D.gyms=[{n:'Bare room',m:['pu','dip','ring','cab','smi','lp','mac','bb','ben','db','kb']}];D.gymSel=0;},units:STRU},
  kit_pain_never:{set(k,D,dy,TD){dy.kit=true;D.kit=[];D.pain={k:true,s:true,w:true,b:true};D.never=neverList(k,TD,STRU,3,0);}},
  gym_bare_pain:{set(k,D){D.gyms=[{n:'Bare room',m:['pu','dip','ring','cab','smi','lp','mac','bb','ben','db','kb','lm','tb','bex','box']}];D.gymSel=0;D.pain={k:true,s:true,w:true,e:true};}},
  together_kit_pain:{set(k,D,dy){D.opt.tg=true;dy.kit=true;D.kit=[];D.pain={s:true,w:true};},units:TGU},
  together_home_pain:{set(k,D,dy,x){D.opt.tg=true;D.loc='h';D.pain={s:true,k:true};},units:TGU},
  together_bare_never:{set(k,D,dy,TD){D.opt.tg=true;D.loc='h';Object.keys(D.home).forEach(q=>D.home[q]=false);D.skills={hs:false,mu:false,ls:false,fl:false,pl:false};D.never=['Push-ups','Bodyweight squats','Pike push-ups'];},units:TGU},
  /* A-106: a goal anchor whose pattern the emphasis trains (M-3: the emphasis gives – gan, gsw, gcut) and the taper week before a
     goal date; profiles without a leg emphasis take "lower" here, so the step fires in every profile */
  goal_anchor:{set(k,D,dy,TD){goalSet(k,D,TD,D.emph==='glutes'?'ht':'sq');},units:STRU},
  goal_anchor_rdl:{set(k,D,dy,TD){goalSet(k,D,TD,'rdl');},units:STRU},
  goal_taper:{set(k,D,dy,TD){goalSet(k,D,TD,D.emph==='glutes'?'ht':'sq',addD(TD,4));},units:STRU},
  goal_anchor_lower_ht:{set(k,D,dy,TD){D.emph='lower';goalSet(k,D,TD,'ht');},units:STRU},
  /* many favourites of every pattern: the favourites block goes down to 2 (trim) */
  favourites:{set(k,D){D.fav=FAVS.slice();},units:STRU},
  /* the 7-day sums near their limits (a heavy session yesterday, heavier from day to day): the peak steps have to work in every
     pattern; with many favourites the peak stays with the note "favourite", with a lighter day before a favourite gives a set (it.pkf) */
  peak_logs:{set(k,D,dy,TD){peakLog(D,TD);},units:STRU},
  peak_logs_favourites:{set(k,D,dy,TD){D.fav=FAVS.slice();peakLog(D,TD);},units:STRU},
  peak_logs_goal:{set(k,D,dy,TD){goalSet(k,D,TD,'rdl');peakLog(D,TD);},units:STRU},
  peak_light_favourites_lower:{set(k,D,dy,TD){D.emph='lower';D.fav=FAVS.concat(FAVG);peakLog(D,TD,1);},units:STRU},
  goal_anchor_lower_rdl:{set(k,D,dy,TD){D.emph='lower';goalSet(k,D,TD,'rdl');},units:STRU},
  goal_anchor_ht_home:{set(k,D,dy,TD){D.emph='lower';D.loc='h';goalSet(k,D,TD,'ht');},units:STRU},
  /* a bare profile at the gym (no favourites, no emphasis, no skills): the base fill has to bring the session to 60 min */
  bare:{set(k,D){bareSet(D);},units:STRU},
  bare_focus_legs:{set(k,D,dy){bareSet(D);dy.fo='l';},units:['KA','KB','KC']},
  bare_focus_upper:{set(k,D,dy){bareSet(D);dy.fo='u';},units:['KA','KB','KC']},
};
const FAVS=['Barbell hip thrust','Romanian deadlift','Pull-ups','Dips','Barbell back squat','Leg extension','Hanging leg raises','Dumbbell lateral raises','Barbell bench press','Leg press'];
const FAVG=['Goblet box squat','Machine hip extension','Barbell glute bridge','Seated good mornings','Dumbbell curtsy lunges','Dumbbell step-ups'];
function peakLog(D,TD,light){const o=Math.max(1,Math.round((Date.parse(TD)-Date.parse(END))/864e5)),n=light?1+2*o:4+4*o;D.logs.push({d:addD(TD,-1),id:'KB',t:'KB',rpe:6,min:70,vm:4,vs:{pull:n,push:n,legs:n,hinge:n,core:Math.round(n/2)}});}
function bareSet(D){D.loc='g';D.fav=[];D.emph='bal';D.skills={hs:false,mu:false,ls:false,fl:false,pl:false};}
function goalSet(k,D,TD,key,date){if(D.emph!=='glutes'&&D.emph!=='lower')D.emph='lower';const c=k.goalCur(key);D.goal={k:key,v:k.goalDef(key),b:c,s:TD,h:[[TD,c]]};if(date)D.goal.d=date;
  D.goal.st=k.goalPos(D.goal).done;D.goal.s0=D.goal.st;}
/* every form of the first n main exercises of each unit as the state stands, plus the first w warm-up names */
function neverList(k,TD,ids,n,w){const L=[];ids.forEach(id=>{const s=k.S(id,k.ctx(TD));let c=0;s.blocks.forEach(b=>{if(b.cool)return;
    if(b.warm){b.items.slice(0,w).forEach(it=>(it.opts||[]).forEach(o=>L.push(o.n)));return;}
    b.items.forEach(it=>{if(c>=n||it.f||it.test||it.iso||!it.opts)return;c++;it.opts.forEach(o=>L.push(o.n));});});});return Array.from(new Set(L));}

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
  for(let si=0;si<states.length;si++){if(opt.only!=null&&si!==opt.only)continue;const st=states[si];
    const other=states[(si+1)%states.length];
    for(let off=1;off<=days;off++){const TD=addD(END,off);
      /* together codes, made by the other profile in this build on this day */
      let codes={};if(sits.some(n=>/^together/.test(n))){const {k,dom}=boot(html,TD,other.raw);k.D().opt.tg=true;
        TGIDS.forEach(u=>{try{k.day().pick=u;const s=k.S(u,k.ctx(TD));codes[u]=k.tgMake(u,s).code;}catch(e){codes[u]=null;}});free(dom);await tick();}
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

/* A-104: the full comparison opens thousands of windows; one process per build and profile keeps the memory flat (a single
   process reached 6 GB). Each child snaps one profile of one build and hands its results back as a file. */
function kid(file,sf,si,opt){return new Promise((res,rej)=>{const of=path.join(os.tmpdir(),'snapdiff-out-'+process.pid+'-'+H(file)+'-'+si+'.json');
  const ch=cp.spawn(process.execPath,['--max-old-space-size=1536',__filename,'--kid',file,sf,String(si),JSON.stringify(opt),of],{stdio:['ignore','ignore','pipe']});let err='';ch.stderr.on('data',d=>{err=(err+d).slice(-2000);});
  ch.on('error',rej);ch.on('close',code=>{let r=null;try{r=JSON.parse(fs.readFileSync(of,'utf8'));}catch(e){}fs.rmSync(of,{force:true});
    if(!r)return rej(new Error('snapshot process for profile '+si+' ended with code '+code+': '+err));if(code)r.errs++;res(r);});});}
async function snapKids(file,sf,n,opt){const out=new Map();let errs=0;for(let si=0;si<n;si++){const r=await kid(file,sf,si,opt);r.out.forEach(e=>out.set(e[0],e[1]));errs+=r.errs;}return {out,errs};}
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

/* A-104: how often does each replacement search really replace? units (and items) per mark: never nx, pain px, gym gyx, Field kit
   kx alone, together tgx, plan duplicate ddx, additions with px/gyx; ":cat" = a catalogue exercise, ":pool" = the Field kit pool,
   ":warm" = a warm-up/cool-down stand-in. A search that fires in under MINREP units is not measured well enough. */
const MINREP=100;
function marks(A){const res={};const hit=(u,m)=>{u[m]=(u[m]||0)+1;};
  A.forEach((v,key)=>{if(v[0]!=='{'||key.split('|')[1]==='rec')return;let s;try{s=JSON.parse(v);}catch(e){return;}if(!s||!Array.isArray(s.blocks))return;const u={};
    s.blocks.forEach(b=>(b.items||[]).forEach(it=>{if(!it)return;const w=b.warm||b.cool,src=w?':warm':it.kx?':pool':':cat';
      if(it.add){if(it.px)hit(u,'add-pain'+(it.opts&&it.opts.some(o=>o.n===it.px)?':form':':cat'));if(it.gyx)hit(u,'add-gym'+(it.opts&&it.opts.some(o=>o.n===it.gyx)?':form':it.kx?':pool':':cat'));if(it.pgone||it.gyg)hit(u,'add-gone');return;}
      if(it.nx)hit(u,'never'+src);if(it.px)hit(u,'pain'+src);if(it.gyx)hit(u,'gym'+src);if(it.tgx)hit(u,'together'+(it.kx||/^mx_/.test(it.k||'')?':pool':':cat'));if(it.ddx)hit(u,'dedup:cat');
      if(it.kx&&!it.nx&&!it.px&&!it.gyx&&!it.tgx)hit(u,'kit:pool');}));
    Object.keys(u).forEach(m=>{const r=res[m]=res[m]||[0,0];r[0]++;r[1]+=u[m];});});return res;}
/* A-106: in how many units does each trim, band, peak and fill step of the session design leave its mark? Read from the marks the
   steps write (b = block, it = item, s = session): the band-raised round given back (b.vb0), accessory and Shoulder stability in
   their compact form (b.accm, b.shm), favourites down to 2 or 1, the goal anchor step (it.gan, it.gsw, it.gcut), the taper, frozen
   rounds and sets (b.tr, it.ts), band swap and leave-out (it.bx, it.bd), the peak steps (it.sw swap, it.pkd leave-out, it.pkf
   favourite set, s.pkx by the floor that stopped a peak) and the fill blocks (b.fil by kind). A step under MINSTEP units is named. */
const MINSTEP=50;
function steps(A){const res={};
  A.forEach((v,key)=>{if(v[0]!=='{'||key.split('|')[1]==='rec')return;let s;try{s=JSON.parse(v);}catch(e){return;}if(!s||!Array.isArray(s.blocks))return;const u={};
    if(s.taper)u.taper=1;if(s.pkx)Object.keys(s.pkx).forEach(q=>{u['pkx:'+s.pkx[q]]=1;});
    s.blocks.forEach(b=>{if(!b)return;if(b.vb0)u.vb0=1;if(b.accm)u.accm=1;if(b.shm)u.shm=1;if(b.tr!=null&&!b.warm&&!b.cool)u.tr=1;if(b.fil)u['fil:'+b.fil]=1;
      if(b.fav&&/^2 today/.test(b.info||''))u.fav2=1;if(b.fav&&/^1 today/.test(b.info||''))u.fav1=1;
      (b.items||[]).forEach(it=>{if(!it)return;['ts','gan','gsw','gcut','bx','bd','sw','pkd','pkf'].forEach(m=>{if(it[m]!=null)u[m]=1;});});});
    Object.keys(u).forEach(m=>{res[m]=(res[m]||0)+1;});});return res;}
function buildCommit(commit){const dir=fs.mkdtempSync(path.join(os.tmpdir(),'snapdiff-'));
  cp.execSync('git archive '+JSON.stringify(commit)+' | tar -x -C '+JSON.stringify(dir),{cwd:R,stdio:['ignore','ignore','inherit'],shell:'/bin/sh'});
  cp.execSync('python3 tools/build.py',{cwd:dir,stdio:['ignore','ignore','inherit']});return {dir,file:path.join(dir,'.build/index.html')};}
function newestSrc(){let m=0;(function walk(d){fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const f=path.join(d,e.name);if(e.isDirectory())walk(f);else m=Math.max(m,fs.statSync(f).mtimeMs);});})(path.join(R,'src'));return m;}

async function run(fileA,fileB,o){o=o||{};const t0=Date.now();const hA=bootHtml(fileA),hB=bootHtml(fileB);
  const states=await makeStates(hA,o.weeks||52,o.profiles);const opt={days:o.quick?1:3,sits:o.sits,noRec:o.noRec};
  const sf=path.join(os.tmpdir(),'snapdiff-states-'+process.pid+'.json');fs.writeFileSync(sf,JSON.stringify(states));
  let a,b;try{[a,b]=await Promise.all([snapKids(fileA,sf,states.length,opt),snapKids(fileB,sf,states.length,opt)]);}finally{fs.rmSync(sf,{force:true});}
  const c=compare(a.out,b.out),cov=coverage(a.out);
  const thin=Object.keys(cov).filter(s=>cov[s][0]/cov[s][1]<MINCHG);
  return {n:c.n,diffs:c.diffs,errs:a.errs+b.errs,cov,thin,marks:marks(a.out),steps:steps(a.out),ms:Date.now()-t0,A:a.out,B:b.out};}

function report(r,log){log=log||console.log;
  log('snapdiff: '+r.n+' comparisons, '+r.diffs.length+' differences, '+r.errs+' runtime errors');
  log('situations (units changed against the plain situation): '+Object.keys(r.cov).map(s=>s+' '+r.cov[s][0]+'/'+r.cov[s][1]).join(' · '));
  if(r.marks)log('replacements, units (items): '+Object.keys(r.marks).sort().map(m=>m+' '+r.marks[m][0]+' ('+r.marks[m][1]+')').join(' · '));
  if(r.steps){log('design steps, units: '+Object.keys(r.steps).sort().map(m=>m+' '+r.steps[m]).join(' · '));
    const few=Object.keys(r.steps).filter(m=>r.steps[m]<MINSTEP);if(few.length)log('design steps under '+MINSTEP+' units: '+few.sort().join(', '));}
  if(r.thin.length)log('situations that measure too little (< '+Math.round(MINCHG*100)+' %): '+r.thin.join(', '));
  r.diffs.slice(0,10).forEach(d=>log(' - '+d.key+'  '+d.where));
  return r.diffs.length===0&&r.errs===0&&r.thin.length===0;}

module.exports={run,report,makeStates,snap,compare,coverage,marks,steps,MINSTEP,MINREP,firstDiff,buildCommit,newestSrc,SIT,UNITS,END,PROFILES};

if(require.main===module&&process.argv[2]==='--kid'){const [,,,file,sf,si,opt,of]=process.argv;
  (async()=>{const states=JSON.parse(fs.readFileSync(sf,'utf8'));const r=await snap(bootHtml(file),states,Object.assign(JSON.parse(opt),{only:+si}));
    fs.writeFileSync(of,JSON.stringify({out:Array.from(r.out),errs:r.errs}));})().catch(e=>{console.error(e&&e.stack||e);process.exitCode=1;});}
else if(require.main===module){const args=process.argv.slice(2);const o={};let files=null,commit=null;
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
