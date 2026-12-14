// @name load-minutes-trial-due
// A-119. (a) D-23: the training load (session RPE × minutes [Q72]) takes the minutes the watch measured (`im`, set by the
// activity import) where a log has them, else the logged minutes, else the estimate. Property for every kind of log:
// logLoad = effort × (im > 0 ? im : the load of the same log without im); weekLoad and the monthly statistic sum it.
// The criterion of the order: im 80, min 60, rpe 8 → 640, without im 480. A backup round trip keeps im and the load.
// (b) I-99: the Skill Trial is due from one number (CHDUE, guide value) for every focus. Simulation of 3 profiles
// (Captain with kickboxing, Partner, Runner with the run focus) over 4 weeks of history + 12 weeks: no gap between two
// trials (deload days not counted) is shorter than the constant; a trial the day before kickboxing only after the
// kickboxing wait; chDue equals chGap ≥ the constant on every day. The same with the constant raised to 17 (text
// mutation of the build): every gap follows it.
// Mutations listed at the end must each turn the test red.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* test day of this test (tests/clock.js) */
const HTML=TB.html();
const PK=require('./fixtures/peaks.js');const {longSim,addD}=require('./fixtures/longsim.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const START='2026-01-05',DAYS=16*7,HIST=28;
function boot(html){const w=TB.window(html,CLK),errs=TB.errs(w);TB.run(w,html);return {w,k:w.__kz,errs};}

// (a) load with measured minutes
function load(html){const out=[];const {k,errs}=boot(html),D=k.D();
  const base=[{d:'2026-11-23',id:'KA',t:'KA',rpe:8,min:60},{d:'2026-11-24',id:'KI',t:'KI',rpe:6,min:90},{d:'2026-11-25',id:'RE',t:'RE',rpe:4,km:8,min:48},
    {d:'2026-11-26',id:'RH',t:'RH',rpe:8,km:12},{d:'2026-11-27',id:'OA',t:'Hike',rpe:6,min:150},{d:'2026-11-28',id:'MO',t:'MO'},{d:'2026-11-29',id:'KC',t:'KC',rpe:7}];
  const ims=[80,75,50,70,140,12,95];
  const cr=k.logLoad({d:'2026-11-23',id:'KA',rpe:8,min:60,im:80}),cr0=k.logLoad({d:'2026-11-23',id:'KA',rpe:8,min:60});
  if(cr!==640||cr0!==480)out.push('a: criterion im 80, min 60, rpe 8 gives '+cr+' (want 640), without im '+cr0+' (want 480)');
  let sumIm=0,sum0=0;base.forEach((l,i)=>{const w=Object.assign({},l,{im:ims[i]}),l0=k.logLoad(l),l1=k.logLoad(w),eff=l0/k.logMin(l);
    if(Math.abs(l1-eff*ims[i])>1e-9)out.push('a: '+l.id+' with im '+ims[i]+': load '+l1+', want '+eff+' × '+ims[i]);
    if(k.logLoad(Object.assign({},l,{im:0}))!==l0)out.push('a: '+l.id+' with im 0 differs from the log without im');
    sumIm+=l1;sum0+=l0;});
  D.logs=base.map((l,i)=>Object.assign({},l,{im:ims[i]}));k.today('2026-11-30');
  const wk=k.weekLoad('2026-11-23');if(Math.abs(wk-sumIm)>1e-9)out.push('a: weekLoad '+wk+', want the sum '+sumIm);
  const pm=k.perMonths(),mi=pm.m.indexOf('2026-11');if(mi<0||pm.ld[mi]!==Math.round(sumIm))out.push('a: monthly load '+(mi<0?'missing':pm.ld[mi])+', want '+Math.round(sumIm));
  const b=k.cleanImport(JSON.parse(k.bkJSON())),lb=b&&b.logs||[];
  if(lb.length!==base.length||lb.some((l,i)=>l.im!==ims[i]))out.push('a: backup round trip changed im '+JSON.stringify(lb.map(l=>l.im)));
  else{const s2=lb.reduce((a,l)=>a+k.logLoad(l),0);if(Math.abs(s2-sumIm)>1e-9)out.push('a: load after the round trip '+s2+', want '+sumIm);}
  if(errs.length)out.push('a: JS '+errs.join('; '));
  return {out,txt:'a: criterion 640 / 480; 7 kinds of log, week '+Math.round(sum0)+' → '+Math.round(sumIm)+' with watch minutes; month and backup round trip follow'};}

// (b) trial due from one number
function trial(html,label){const out=[],txt=[];
  ['Captain','Partner','Runner'].forEach(n=>{const {k,errs}=boot(html);const D=PK.setup(k,PK.PROF[n],START);const cd=k.chDays(),wait=cd.due+cd.kick;let mis=0,early=0;
    longSim(k,DAYS,START,'prog',7,null,{day:(k,i,s)=>{const h=k.hist(s),g=k.chGap(s,h),dd=k.chOpen(s,h);
      if(dd&&g<cd.due)mis++;
      const r=k.recAll(s,false),wd=new Date(addD(s,1)+'T12:00:00Z').getUTCDay();
      if(r&&r.id==='CH'&&D.kickDays.includes(wd)&&g<wait)early++;}});
    if(mis)out.push(label+' '+n+': the trial was open on '+mis+' days before '+cd.due+' days');
    if(early)out.push(label+' '+n+': '+early+' trial(s) the day before kickboxing before '+wait+' days');
    const ch=D.logs.filter(l=>l.id==='CH'&&!l.sim).map(l=>l.d),gaps=[];
    for(let i=1;i<ch.length;i++){if(ch[i]<addD(START,HIST))continue;const dd=Math.round((Date.parse(ch[i])-Date.parse(ch[i-1]))/864e5);let dl=0;for(let x=1;x<dd;x++){const q=addD(ch[i-1],x);if(k.dlWk(q,k.ctx(q)))dl++;}gaps.push(dd-dl);}
    if(gaps.length<3)out.push(label+' '+n+': only '+gaps.length+' trial gaps in 12 weeks');
    gaps.forEach(g=>{if(g<cd.due)out.push(label+' '+n+': trial gap '+g+' days, shorter than the constant '+cd.due);});
    txt.push(n+' '+gaps.join('/'));if(errs.length)out.push(label+' '+n+': JS '+errs.join('; '));});
  return {out,txt:label+': '+txt.join(' · ')};}
function trialBoth(html){const a=trial(html,'b13'),h17=TB.mutate(html,'var CHDUE=13;','var CHDUE=17;');
  if(h17===null)return {out:a.out.concat(['b: constant "var CHDUE=13;" not found']),txt:a.txt};
  const b=trial(h17,'b17');return {out:a.out.concat(b.out),txt:a.txt+'\n'+b.txt};}

const A=load(HTML),B=trialBoth(HTML);A.out.concat(B.out).forEach(issue);rep.push(A.txt,B.txt);

// mutations
const MUT=[
  ['watch minutes ignored','function loadMin(l){return l.im>0?l.im:logMin(l);}','function loadMin(l){return logMin(l);}',load],
  ['run focus due from 12','function chDue(s,h){return chGap(s,h)>=CHDUE;}','function chDue(s,h){return chGap(s,h)>=(D.focus==="run"?12:CHDUE);}',trialBoth],
  ['kickboxing wait fixed at 16','!isKick(addD(s,1))||chGap(s,h)>=CHDUE+CHKICK)','!isKick(addD(s,1))||chGap(s,h)>=16)',trialBoth]];
MUT.forEach(([tg,a,b,f])=>{const h=TB.mutate(HTML,a,b);if(h===null){issue('mutation "'+tg+'": anchor missing');return;}
  let red=[];try{red=f(h).out;}catch(e){red=['crash '+e.message];}
  rep.push('mutation "'+tg+'": '+(red.length?'red ('+red[0].slice(0,100)+')':'GREEN'));if(!red.length)issue('mutation "'+tg+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
