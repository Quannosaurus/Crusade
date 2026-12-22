// @name run-budget
// A-115 (Captain: no fixed caps where a rule from the own history does the same): the run plan follows only these rules,
// from the own history (4-week mean of weeks with runs, kmStat; longest run): (1) week ≤ 130 % of the mean (kmRoom); (2) long run ≤ 110 % of
// the longest run of the last 30 days (longCap, D-25, A-121) and at least the easy run + 1 km up to that cap; (3) easy run 25 % of the mean, never under the old start
// value (Captain 05.12.2026) and never longer than the long run; (4) the long run grows 10 % after a run rated easy, nothing else moves it; (5) at most 1 of 3
// runs of the last 14 days hard; (6) no hard run the day before kickboxing, the day after a hard other activity and in the
// first beginner weeks; (7) hold × ⅔ and the 7 days after it × 0.9. 24 weeks × 3 profiles (Runner starting at about 20 km a
// week with a kickboxing day, a hard other activity each week and a hold phase; Runner at about 50 km a week; Balanced with one
// run a week) plus 6 beginner weeks and three set histories for rule (5); the 50 km runner gets long runs over 16 km once 110 % allow it. Each rule has a mutation that turns red.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=TB.html();
const {train,run,addD,rng}=require('./fixtures/longsim.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const SEED='2026-01-05',START=addD(SEED,42),WEEKS=24;
const r2=x=>Math.round(x*2)/2;
const PROF={
  R20:{focus:'run',runKm:8,kick:[3],hold:[10,12],oa:1,runs:[[0,'RE',6],[3,'RE',6],[5,'RH',8]]},
  R50:{focus:'run',runKm:15,runs:[[0,'RE',11],[1,'RI',8],[3,'RE',11],[4,'RE',6],[6,'RH',15]]},
  BAL:{focus:'bal',runKm:6,one:1,runs:[[4,'RE',6]]},
  BEG:{focus:'bal',runKm:4,beg:1,runs:[],weeks:6}};
function setup(k,o){const D=k.D();Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',focus:o.focus,emph:'bal',kickDays:(o.kick||[]).slice(),logs:[],start:o.beg?START:SEED,goal:null,fav:[],pr:{},runKm:o.runKm,runI:4,hold:{str:false,run:false,sk:false}});
  if(o.beg)D.startP='s0';
  for(let w=0;w<6&&!o.beg;w++){const a=addD(SEED,w*7);o.runs.forEach(([dd,id,km])=>D.logs.push({d:addD(a,dd),id,t:id,rpe:5,km,min:km*6}));D.logs.push({d:addD(a,2),id:'KA',t:'KA',rpe:6,min:70,vs:{pull:8,push:8},ex:{}});}
  D.logs.sort((a,b)=>a.d<b.d?-1:1);k.today(START);k.setGoal('none');}
const isRun=l=>l.id==='RE'||l.id==='RH'||l.id==='RI';
function check(html,names){const out=[],cnt={runs:0,long16:0,cap16:0,hold:0,trans:0,grow:0,hard:0,kickEve:0,oaNext:0,beg:0};
  names.forEach(n=>{const o=PROF[n],w=TB.window(html,CLK),errs=TB.errs(w);TB.run(w,html);const k=w.__kz,D=k.D();setup(k,o);const rnd=rng(17),days=(o.weeks||WEEKS)*7;
    for(let i=0;i<days;i++){const s=addD(START,i);k.today(s);const wk=Math.floor(i/7),tag=n+' '+s;
      if(o.hold&&i%7===0){if(wk===o.hold[0])D.hold={str:true,run:true,sk:true};if(wk===o.hold[1]){D.hold={str:false,run:false,sk:false};D.holdR=s;}}
      const r=k.recAll(s,false)||{};
      if(r.btn==='kick'){D.logs.push({d:s,id:'KI',t:'KI',rpe:6,min:90});continue;}
      if(r.btn==='run'){const ws=addD(START,wk*7);if(o.one&&D.logs.some(l=>isRun(l)&&l.d>=ws&&l.d<s)){D.logs.push({d:s,id:'RS',t:'RS',rpe:4});continue;}
        const id=r.id,st=k.kmStat(s),hs=st.n>=2&&st.avg>0,R=D.focus==='run',lm=k.longMode(),old=R?6:(D.runKm<6?4:5),plan=k.runPlan(id,s).km,base=k.runBase(id,s),hold=k.hold('run'),tr=k.transWk(s);cnt.runs++;
        /* (1) */if(hs&&st.cur+plan>1.3*st.avg+1e-9)out.push(tag+' '+id+': week '+st.cur+' + '+plan+' > 130 % of '+st.avg);
        if(!hold&&!tr){
          /* (3) */const ez=hs?Math.max(old,r2(st.avg*0.25)):old,lng=D.logs.filter(l=>isRun(l)&&l.d>addD(s,-30)&&l.d<=s).reduce((m,l)=>Math.max(m,l.km),0),cap=Math.floor(lng*11+1e-6)/10,wantL=lng?Math.min(cap,Math.max(D.runKm,ez+1)):0,ezW=lm&&lng?Math.min(ez,wantL):ez;if(id==='RE'&&base!==ezW)out.push(tag+' RE: '+base+' km, rule '+ezW);
          /* (2) */if(id==='RH'&&lm&&hs&&lng){const lo=Math.min(cap,ez+1);if(base>lng*1.1+1e-9)out.push(tag+' RH: long run '+base+' > 110 % of '+lng);if(base<lo)out.push(tag+' RH: long run '+base+' < easy '+ez+' + 1 (up to '+cap+')');
            if(cap>16)cnt.cap16++;if(base>16)cnt.long16++;}}
        /* (7) */if(hold||tr){const h0=D.hold,r0=D.holdR;D.hold={str:false,run:false,sk:false};delete D.holdR;const full=k.runBase(id,s);D.hold=h0;if(r0)D.holdR=r0;
          const want=Math.max(2,r2(full*(hold?2/3:0.9)));if(base!==want)out.push(tag+' '+id+': '+(hold?'hold':'week after hold')+' '+base+' km, rule '+want+' of '+full);if(hold)cnt.hold++;else cnt.trans++;}
        const hard=id==='RI'||(id==='RH'&&!lm);
        if(hard){cnt.hard++;const h=k.hist(s);
          /* (6) */if(k.isKick(addD(s,1))){cnt.kickEve++;out.push(tag+' '+id+': hard run the day before kickboxing');}
          if(h.oaY){cnt.oaNext++;out.push(tag+' '+id+': hard run the day after a hard other activity');}
          if(h.beg){cnt.beg++;out.push(tag+' '+id+': hard run in a beginner week');}}
        const rk=D.runKm,lc=k.longCap(s,plan);run(k,id,s,i,days,'prog',rnd,null);const l=D.logs[D.logs.length-1];
        /* (4) */if(id==='RH'&&lm){const easy=l.rpe<=4&&!hold,want=easy&&rk<lc?Math.min(lc,Math.max(rk+0.5,r2(rk*1.1))):rk;if(easy&&rk<lc)cnt.grow++;if(D.runKm!==want)out.push(tag+' RH rated '+l.rpe+': long run '+rk+' → '+D.runKm+', rule '+want);}
        /* (5) */if(hard){const lo=addD(s,-14),win=D.logs.filter(x=>isRun(x)&&x.d>=lo&&x.d<=s),hn=win.filter(x=>x.id==='RI'||(x.id==='RH'&&!lm)).length;if(hn*3>win.length)out.push(tag+' '+id+': '+hn+' hard of '+win.length+' runs in 14 days');}
      }else if(r.id==='RS'||!r.id||r.btn==='pause')D.logs.push({d:s,id:'RS',t:'RS',rpe:4});
      else train(k,r.id,s,i,days,'prog',rnd,null,{});
      if(o.oa&&i%7===wk%7)D.logs.push({d:s,id:'OA',t:'Hiking',rpe:9,min:180});}
    const wkm=[];for(let x=0;x<(o.weeks||WEEKS);x++){const a=addD(START,x*7),b=addD(a,6);wkm.push(Math.round(D.logs.filter(l=>isRun(l)&&l.d>=a&&l.d<=b).reduce((t,l)=>t+l.km,0)));}
    rep.push(n+' km per week: '+wkm.join(' '));
    if(errs.length)out.push(n+' JS errors '+errs.join('; '));});
  /* (5) set histories, Balanced (the hard run counts as hard): the next run may be hard only while at most 1 of 3 is */
  if(names.includes('R20')){const w=TB.window(html,CLK);TB.run(w,html);const k=w.__kz;setup(k,{focus:'bal',runKm:6,runs:[]});const D=k.D(),T='2026-03-02';
    [[[['RE',13],['RE',9],['RE',5]],true],[[['RE',13],['RH',9],['RE',5]],false],[[['RI',12],['RE',9],['RE',7],['RE',5],['RE',2]],true],[[['RE',12],['RH',4],['RE',2]],false]].forEach(([h,ok],q)=>{
      D.logs=h.map(([id,b])=>({d:addD(T,-b),id,t:id,rpe:5,km:6,min:36}));k.today(T);const g=k.hard3OK(T);if(g!==ok)out.push('history '+(q+1)+' ('+h.map(x=>x[0]).join(' ')+'): hard run '+(g?'allowed':'refused')+', rule '+(ok?'allowed':'refused'));});}
  /* I-99 (A-119): rules (1) and (6) also on a set state, so they do not hang on where the simulated weeks happen to fall.
     (1) four weeks of 20 km, 24 km this week: no planned run takes the week over 130 %. (6) run focus, strength done, a hard
     run due: without a hard other activity yesterday the recommendation is a hard run, with one it is not. */
  if(names.includes('R20')){const w=TB.window(html,CLK);TB.run(w,html);const k=w.__kz;setup(k,{focus:'run',runKm:8,runs:[]});const D=k.D(),T='2026-03-04',ws=addD(T,-(Math.round((Date.parse(T)-Date.parse(SEED))/864e5)%7));/* the training week counts from D.start */
    D.logs=[];for(let x=1;x<=4;x++)[0,3].forEach(dd=>D.logs.push({d:addD(ws,-7*x+dd),id:'RE',t:'RE',rpe:5,km:10,min:60}));
    [0,1].forEach(dd=>{const d=addD(ws,dd);if(d<T)D.logs.push({d,id:'RE',t:'RE',rpe:5,km:12,min:72});});D.logs.sort((a,b)=>a.d<b.d?-1:1);k.today(T);
    const st=k.kmStat(T);if(st.n<2||st.cur<=0)out.push('set state (1): no 4-week mean or no km this week ('+JSON.stringify(st)+')');
    else['RE','RH','RI'].forEach(id=>{const p=k.runPlan(id,T).km;if(st.cur+p>1.3*st.avg+1e-9)out.push('set state (1) '+id+': week '+st.cur+' + '+p+' > 130 % of '+st.avg);});
    /* (2) a stored long run under the easy run: the plan still stands 1 km over it, up to the limit (A-121) */
    {const rk=D.runKm;D.runKm=5;const l=k.runBase('RH',T),e=k.runBase('RE',T),c=k.longCap(T);if(l<Math.min(c,e+1))out.push('set state (2) RH: long run '+l+' < easy '+e+' + 1 (up to '+c+')');D.runKm=rk;}
    D.logs=[];for(let x=0;x<8;x++){const a=addD(SEED,x*7);[[0,'RE',6],[3,'RE',6],[5,'RH',8]].forEach(([dd,id,km])=>{const d=addD(a,dd);if(d<addD(T,-6))D.logs.push({d,id,t:id,rpe:5,km,min:km*6});});}
    D.logs.push({d:addD(T,-3),id:'RE',t:'RE',rpe:5,km:6,min:36});['CH','KB','KC'].forEach(id=>D.logs.push({d:addD(T,-2),id,t:id,rpe:6,min:60,vs:{legs:8,hinge:6},lg:id==='KC'?1:0,ex:{}}));
    D.logs.sort((a,b)=>a.d<b.d?-1:1);k.today(T);const hd=r=>!!r&&(r.id==='RI'||(r.id==='RH'&&!k.longMode()));const r0=k.recAll(T,false);
    D.logs.push({d:addD(T,-1),id:'OA',t:'Hiking',rpe:9,min:180});k.today(T);const r1=k.recAll(T,false);
    if(!hd(r0))out.push('set state (6): without the other activity no hard run is recommended ('+(r0&&r0.id)+') – the state measures nothing');
    if(hd(r1))out.push('set state (6): '+r1.id+' the day after a hard other activity');}
  return {out,cnt};}
const R0=check(HTML,['R20','R50','BAL','BEG']);R0.out.forEach(issue);const c=R0.cnt;
rep.push('runs '+c.runs+', hard '+c.hard+', hold runs '+c.hold+', runs in the week after hold '+c.trans+', long-run growth '+c.grow+', R50 long runs over 16 km '+c.long16+' (cap over 16 km on '+c.cap16+' long-run days)');
if(c.hold<2||c.trans<1)issue('hold phase measures too little: '+c.hold+' / '+c.trans);if(c.grow<3)issue('long-run growth measured only '+c.grow+' times');
if(c.cap16&&!c.long16)issue('110 % allow a long run over 16 km, but none was planned');if(!c.cap16)issue('R50: 110 % never allow 16 km – nothing measured');
const MUT=[
  ['week 160 %','Math.floor((1.3*st.avg-st.cur)*2)/2','Math.floor((1.6*st.avg-st.cur)*2)/2',['R20','R50']],
  ['long run 125 %','var LONGUP=1.1,','var LONGUP=1.25,',['R20','R50']],
  ['long run without easy + 1','Math.max(D.runKm,easyKm(s)+1)','Math.max(D.runKm,easyKm(s)+0)',['R20','R50']],
  ['easy run 30 %','EASYQ=0.25;','EASYQ=0.3;',['R20','R50']],
  ['growth 20 %','Math.round(D.runKm*1.1*2)/2','Math.round(D.runKm*1.2*2)/2',['R20','R50']],
  ['hard 1 of 2','return (h+1)*3<=n+1;','return (h+1)*2<=n+1;',['R20','R50']],
  ['hard before kickboxing','var hardOK=!h.kcY&&!h.ranToday&&!kickT&&','var hardOK=!h.kcY&&!h.ranToday&&',['R20']],
  ['hard after other activity','&&!h.oaY&&!cb.noHard&&!h.beg;','&&!cb.noHard&&!h.beg;',['R20']],
  ['hard in beginner weeks','&&!h.oaY&&!cb.noHard&&!h.beg;','&&!h.oaY&&!cb.noHard;',['BEG']],
  ['no hold factor','if(holdOn("run"))km=Math.max(2,r2(km*2/3));','',['R20']],
  ['no week after hold','if(transWk(s))km=Math.max(2,r2(km*0.9));','',['R20']]];
MUT.forEach(([name,from,to,who])=>{const h=TB.mutate(HTML,from,to);if(!h){issue('mutation "'+name+'": text not found');return;}
  const m=check(h,who).out;rep.push('mutation "'+name+'": '+m.length+' finding(s)'+(m[0]?' – '+m[0]:''));if(!m.length)issue('mutation "'+name+'" stays green');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
