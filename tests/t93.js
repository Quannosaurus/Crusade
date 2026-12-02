// @name focus-choice
// A-088 (Captain 01./02.12.2026): at the gym the session list becomes the quick question Recommended · Legs · Upper body ·
// Full body (today only, day().fo = l/u/f, "All sessions" keeps the old list). Every choice is built by S(id) – same
// pipeline, same unit id in the log (KA/KB/KC) plus the field fo. Checked:
// a) Recommended is byte-identical to a build without the focus code and without I-80, except on I-80 days (listed);
// b) the four A-087 profiles over 4 weeks of history + 12 weeks, every non-deload day, each focus built on top of the
//    recommendation run: Legs = no push/pull work (core stays), a leg session (legSets ≥ 6 → lg); Upper body = no legs or
//    hinge work, no leg block while the week has its leg sessions, with hint and leg block when not; all three 60–90 min;
//    7-day peaks only over the limit with a floor note (s.pkx);
// c) warnings (hint only, never a block): c1 KC after KC, c3 after a hard run, c4 Legs before kickboxing; c2 Upper after a
//    Volume day only with ≥ 6 sets of a pattern yesterday (Captain push 6 yes, Runner pull/push 4 no);
// d) Captain (kickboxing Tue/Thu, muscle-up) over 12 weeks: Legs & full body (KC) in every training week except deload
//    weeks (I-80: leg day before a due Skill Trial), trial gap 12–16 days;
// e) the week preview sees the choice (wkKey), later days follow the recommendation again, nothing is stored; a Skill Trial
//    due today stays due after Upper body; UI: question with the recommendation and its reason, warning in the hero,
//    "Back to plan" restores the plan; log and backup: fo in the KA/KB/KC entry, a build without the A-088 block drops
//    only fo and keeps the entry.
// Mutations must turn red (section 6).
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const PK=require('./fixtures/peaks.js');const {longSim,addD}=require('./fixtures/longsim.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const WINS=[];
function boot(html){const dom=new JSDOM(html||HTML,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);WINS.push(w);while(WINS.length>3){try{WINS.shift().close();}catch(e){}}
  w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};const errs=[];w.addEventListener('error',e=>errs.push(e.message));
  w.eval((html||HTML).match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz,d:w.document,errs};}
const START='2026-08-10',DAYS=112,HIST=28;
const OFF=h=>h.replace('FOC=foCur(id);','FOC="";').replace('var i80w="",i8=i80(s,h,kickT,cb,mS);if(i8){','var i80w="",i8=0;if(i8){').replace('||chGap(s,h)>=16||i80Pend(s,h))?','||chGap(s,h)>=16)?');
const vis=(k,it)=>!it.gone&&k.curVar(it,k.LOC())>=0;
const sig=(k,s)=>JSON.stringify([s.min,s.ab,s.blocks.map(b=>[b.name,b.rounds,b.tr,b.items.map(it=>[it.k||it.opts[0].n,it.gone?0:1,it.ts,k.curVar(it,k.LOC())])])]);

// 1 Recommended byte-identical to the build without A-088 (except I-80 days)
function recRun(html,n){const {k,errs}=boot(html);PK.setup(k,PK.PROF[n],START);const out=[];
  longSim(k,DAYS,START,'prog',7,ev=>{if(ev.type==='session')out.push(ev.d+' '+ev.id+' '+sig(k,ev.s));if(ev.type==='day')out.push(ev.d+' rec '+(ev.r&&ev.r.id)+' '+(ev.r&&ev.r.why));});return {out,errs,k};}
function i80Days(html,n){const {k}=boot(html);PK.setup(k,PK.PROF[n],START);const days=[];
  longSim(k,DAYS,START,'prog',7,null,{day:(k,i,s)=>{const r=k.recAll(s,false),wd=new Date(addD(s,1)+'T12:00:00Z').getUTCDay();
    if(r&&(/Leg day first|Both upper-body days/.test(r.why||'')||(r.id==='CH'&&k.D().kickDays.includes(wd)&&k.chGap(s,k.hist(s))<16)))days.push(s);}});return days;}
function sec1(html){const red=[];for(const n of Object.keys(PK.PROF)){const a=recRun(html,n),b=recRun(OFF(html),n),ds=i80Days(html,n);let diff=0,first='',swap='';
    /* the first day whose recommendation changed must be an I-80 day; up to 6 days before it a session may differ (leg reserve) */
    const ra=a.out.filter(x=>x.includes(' rec ')),rb=b.out.filter(x=>x.includes(' rec '));for(let i=0;i<ra.length;i++)if(ra[i].split(' ')[2]!==(rb[i]||'').split(' ')[2]){swap=ra[i].slice(0,10)+' '+(rb[i]||'').split(' ')[2]+' → '+ra[i].split(' ')[2];break;}
    if(swap&&!ds.includes(swap.slice(0,10))){diff++;first='recommendation changed on '+swap;}
    for(let i=0;i<Math.max(a.out.length,b.out.length)&&!diff;i++){if(a.out[i]!==b.out[i]){const d=(a.out[i]||b.out[i]||'').slice(0,10);if(!ds.some(x=>addD(x,-6)<=d)){diff++;first=(a.out[i]||'').slice(0,60)+' vs '+(b.out[i]||'').slice(0,60);}break;}}
    if(diff)red.push(n+' differs without an I-80 day: '+first);
    rep.push('1 '+n+': first changed recommendation '+(swap||'none')+(diff?' · DIFFERS':' · identical before it (sessions up to 6 days before it may differ: the leg reserve reads the week plan)')+' · I-80 rule days in the run: '+ds.length);
    if(a.errs.length)red.push(n+' JS errors '+a.errs.join('; '));}
  return red;}
// the comparison stops at the first difference: it must lie at most 6 days before an I-80 day (the week plan behind the leg
// reserve looks 6 days ahead); I-80 days = leg day first (with or without a due trial) and a due trial taking the second
// upper-body day before kickboxing
sec1(HTML).forEach(m=>issue('1 '+m));

// the leg rule of Upper body, counted here on its own: leg sessions of this training week so far + planned leg days left < 2
function legNeedT(k,s){const D=k.D(),dd=Math.round((Date.parse(s)-Date.parse(D.start))/864e5),w0=addD(D.start,dd-dd%7),left=6-dd%7;
  const done=D.logs.filter(l=>l.d>=w0&&l.d<s&&!l.bl&&!l.sim&&k.isTrain(l)&&(l.lg!=null?!!l.lg:(l.id==='KC'||l.id==='HO'))).length;
  const plan=k.weekPlan().slice(1,left+1).filter(e=>e&&e.leg&&!e.done&&!e.pause).length;return done+plan<2;}
// 2 the four profiles, each focus built on every non-deload day on top of the recommendation run
function sweep(html,profs,opt){opt=opt||{};const bad=[],cnt={l:0,u:0,f:0,leg:0,short:0,note:0};
  for(const n of profs){const {k,errs}=boot(html);PK.setup(k,PK.PROF[n],START);
    longSim(k,opt.days||DAYS,START,'prog',7,null,{day:(k,i,s)=>{if(i<HIST)return;const c=k.ctx(s);if(k.dlWk(s,c)||(k.cbInfo(s)||{}).low||k.gTaper(s))return;
      for(const fo of ['l','u','f']){const dy=k.day();dy.fo=fo;const t=k.trainId(dy);if(t.fo!==fo){bad.push(n+' '+s+' '+fo+': trainId ignores the choice');delete dy.fo;continue;}
        const c1=k.ctx(s),S=k.S(t.id,c1),v=k.volSets(S,c1,t.id),loc=k.LOC(),tag=n+' '+s+' '+fo+' '+t.id;cnt[fo]++;
        if(fo!=='u'&&t.id!=='KC')bad.push(tag+': not Legs & full body');
        if(fo==='u'&&t.id!=='KA'&&t.id!=='KB')bad.push(tag+': not KA/KB');
        if(S.min<60||S.min>90)bad.push(tag+' '+S.min+' min');
        S.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(!vis(k,it))return;const q=k.curVar(it,loc),p=it.fp||k.itPat(it,q),x=k.foCls(it),nm=it.opts[q].n;
          if(fo==='l'&&(p==='push'||p==='pull'||x==='up'))bad.push(tag+': Legs has '+nm+' ('+(p||x)+')');
          if(fo==='u'&&!(b.legs||b.lowb)&&(p==='legs'||p==='hinge'||x==='lo'))bad.push(tag+': Upper has '+nm+' ('+(p||x)+')');});});
        if(fo==='l'&&k.legSets(S,c1,t.id)<6)bad.push(tag+': Legs only '+k.legSets(S,c1,t.id)+' leg sets');
        if(fo==='u'){const lb=S.blocks.some(b=>(b.legs||b.lowb)&&b.items.some(it=>vis(k,it)));const need=legNeedT(k,s);
          if(lb&&!need)bad.push(tag+': leg block although the week has its leg sessions');if(need&&(k.legSets(S,c1,t.id)>0)!==!!S.foLeg)bad.push(tag+': leg hint and leg block disagree');
          if(need&&!lb&&!k.painU('leg'))bad.push(tag+': leg block gone although legs are still due');if(lb)cnt.leg++;}
        if(S.pkx)cnt.note++;
        delete dy.fo;}}});
    if(errs.length)bad.push(n+' JS errors '+errs.join('; '));}
  bad.cnt=cnt;return bad;}
const SW=sweep(HTML,Object.keys(PK.PROF));SW.forEach(m=>issue('2 '+m));
rep.push('2 focus builds: Legs '+SW.cnt.l+', Upper '+SW.cnt.u+', Full '+SW.cnt.f+' · Upper with the leg block (legs still due) '+SW.cnt.leg+' · with a floor note '+SW.cnt.note+' · issues '+SW.length);

// 2b peaks: a run that logs the chosen focus on two days a week (Mon Legs, Thu Upper) keeps the 7-day sums ≤ the limit or noted
function peakRun(html,n){const {k,errs}=boot(html);PK.setup(k,PK.PROF[n],START);const ses=[],lim={};
  longSim(k,DAYS,START,'prog',7,ev=>{if(ev.type==='session')ses.push({d:ev.d,id:ev.id,i:ev.i,min:ev.s.min,flags:'',pkx:ev.s.pkx||null,pkbad:{},s:ev.s});if(ev.type==='day'){const o={hi:{},hot:{},vol:k.accNow()==='vol'};PK.V.forEach(q=>{o.hi[q]=k.vBand(q)[1];o.hot[q]=!!k.vHot(q);});lim[ev.d]=o;}},
    {day:(k,i,s)=>{const dy=k.day(),wd=new Date(s+'T12:00:00Z').getUTCDay();if(i>=HIST&&(wd===1||wd===4))dy.fo=wd===1?'l':'u';}});
  const r={D:k.D(),ses,lim},pk=PK.peaks(r,START).filter(x=>!(x.floor.length||ses.some(e=>e.pkx&&e.pkx[x.q]&&Math.abs(Date.parse(e.d)-Date.parse(x.d))<7*864e5)));
  return {pk,errs,fo:k.D().logs.filter(l=>l.fo).length};}
for(const n of ['Captain','Partner']){const r=peakRun(HTML,n);rep.push('2b '+n+': '+r.fo+' focus entries logged, peaks over the limit without a note '+r.pk.length);r.pk.slice(0,3).forEach(x=>issue('2b '+n+' '+x.d+' '+x.q+' '+x.sum+'/'+x.lim+' ('+x.parts+')'));if(r.errs.length)issue('2b JS '+r.errs.join('; '));}

// 3 warnings: c1–c4 (hint only, the choice stays)
function warnCase(html,n,logs,today,fo){const {k}=boot(html);const D=PK.setup(k,PK.PROF[n],'2026-08-03');D.logs=logs;k.today(today);const dy=k.day();dy.fo=fo;const t=k.trainId(dy),w=k.foWarn(fo);return {w,t,k};}
function sec3(html){const out=[],L=[];
  const kc=d=>({d,id:'KC',t:'Legs & full body',rpe:7,min:75,lg:1,vs:{pull:3,push:3,legs:8,hinge:4,core:6},vm:4,sk:[]});
  const kb=(d,pu,ps)=>({d,id:'KB',t:'Volume day',rpe:7,min:75,lg:0,vs:{pull:pu,push:ps,legs:0,hinge:0,core:4},vm:4,sk:[]});
  const c1=warnCase(html,'Captain',[kc('2026-09-03')],'2026-09-04','l');L.push('c1 '+c1.w.length);if(!c1.w.length)out.push('c1 KC after KC: no warning');if(c1.t.fo!=='l')out.push('c1: the warning blocks the choice');
  const c2a=warnCase(html,'Captain',[kb('2026-09-03',5,6)],'2026-09-04','u');L.push('c2 Captain '+c2a.w.length);if(!c2a.w.length)out.push('c2 Captain push 6 yesterday: no warning');
  const c2b=warnCase(html,'Runner',[kb('2026-09-03',4,4)],'2026-09-04','u');L.push('c2 Runner '+c2b.w.length);if(c2b.w.length)out.push('c2 Runner pull/push 4 yesterday: warning '+c2b.w[0]);
  const c3=warnCase(html,'Partner',[{d:'2026-09-03',id:'RH',t:'Hard run',rpe:8,km:8,min:45}],'2026-09-04','l');L.push('c3 '+c3.w.length);if(!c3.w.length)out.push('c3 after a hard run: no warning');
  const c4=warnCase(html,'Captain',[],'2026-09-07','f');L.push('c4 '+c4.w.length);if(!c4.w.length)out.push('c4 before kickboxing (Tue): no warning');if(c4.t.fo!=='f')out.push('c4: the warning blocks the choice');
  const c0=warnCase(html,'Captain',[],'2026-09-09','u');if(c0.w.length)out.push('Upper on a quiet day warns: '+c0.w[0]);
  out.L=L;return out;}
{const r=sec3(HTML);r.forEach(m=>issue('3 '+m));rep.push('3 warnings: '+r.L.join(', '));}

// 4 Captain over 12 weeks: KC every training week except deload, trial gap 12–16 days
function sec4(html){const {k,errs}=boot(html),D=PK.setup(k,PK.PROF.Captain,START),out=[];longSim(k,DAYS,START,'prog',7);
  const L=D.logs.filter(l=>!l.sim),wk=d=>Math.floor((Date.parse(d)-Date.parse(START))/(7*864e5)),miss=[];
  for(let w=4;w<16;w++){const d0=addD(START,w*7),c=k.ctx(d0);if(k.dlWk(d0,c)||k.dlWk(addD(d0,3),k.ctx(addD(d0,3))))continue;if(!L.some(l=>l.id==='KC'&&wk(l.d)===w))miss.push('week '+(w+1)+' ('+d0+')');}
  if(miss.length)out.push('no Legs & full body (KC) in '+miss.join(', '));
  const ch=L.filter(l=>l.id==='CH').map(l=>l.d),gaps=[];for(let i=1;i<ch.length;i++){if(ch[i]<addD(START,HIST))continue;const dd=Math.round((Date.parse(ch[i])-Date.parse(ch[i-1]))/864e5);let dl=0;for(let x=1;x<dd;x++){const q=addD(ch[i-1],x);if(k.dlWk(q,k.ctx(q)))dl++;}gaps.push(dd-dl);}
  gaps.forEach(g=>{if(g<12||g>16)out.push('trial gap '+g+' days (deload days not counted)');});
  out.info='KC weeks missing '+miss.length+', trial gaps '+gaps.join('/');if(errs.length)out.push('JS '+errs.join('; '));return out;}
{const r=sec4(HTML);r.forEach(m=>issue('4 '+m));rep.push('4 Captain: '+r.info);}

// 5 week preview, trial, UI, log and backup
function sec5(html){const out=[];
  {const {k}=boot(html),D=PK.setup(k,PK.PROF.Captain,START);longSim(k,40,START,'prog',7);const td=addD(START,40);k.today(td);
   const p0=k.weekPlan().map(e=>e.id).join(),dy=k.day();dy.fo='l';const p1=k.weekPlan();
   if(p1[0].id!=='KC'||p1[0].fo!=='l')out.push('week preview today ignores the choice ('+p1[0].id+')');if(!p1[0].leg)out.push('week preview: Legs is no leg day');
   const n0=D.logs.length;k.S('KC',k.ctx(td));if(D.logs.length!==n0)out.push('the preview stored entries');
   dy.fo='u';const p2=k.weekPlan();if(p2[0].fo!=='u'||(p2[0].id!=='KA'&&p2[0].id!=='KB'))out.push('week preview: Upper not today');
   delete dy.fo;if(k.weekPlan().map(e=>e.id).join()!==p0)out.push('Back to plan: the preview differs from before');}
  /* a due Skill Trial stays due after an Upper body choice */
  {const {k}=boot(html),D=PK.setup(k,PK.PROF.Captain,START);let td=null;longSim(k,DAYS,START,'prog',7,null,{day:(k,i,s)=>{if(td||i<HIST)return;const r=k.recAll(s,false);if(r&&r.id==='CH'){td=s;k.day().fo='u';}}});
   if(!td)out.push('no trial day found');else{const L=D.logs.filter(l=>l.d===td);if(!L.some(l=>l.fo==='u'))out.push('trial day '+td+': Upper not logged with fo');const nx=D.logs.filter(l=>l.d>td&&l.id==='CH')[0];
     if(!nx)out.push('trial after Upper on '+td+' never came');else{const g=Math.round((Date.parse(nx.d)-Date.parse(td))/864e5);rep.push('5 trial day '+td+' Upper → trial '+nx.d+' (+'+g+')');if(g>4)out.push('trial moved '+g+' days after Upper');}}}
  /* UI, Plain and Templar */
  for(const th of ['plain','templar']){const {k,d,w}=boot(html),D=PK.setup(k,PK.PROF.Captain,START);longSim(k,40,START,'prog',7);k.today(addD(START,40));D.theme=th;D.tab='train';k.render();
   const q=d.querySelector('details.foq');if(!q){out.push(th+': no focus question');continue;}const chips=[...q.querySelectorAll('[data-a="fosel"]')].map(b=>b.textContent);
   if(!/^Recommended \(.+\)$/.test(chips[0]||'')||chips.slice(1).join()!=='Legs,Upper body,Full body')out.push(th+': chips '+chips.join(' | '));
   if(!q.querySelector('.fowhy')||!/Recommended: .+/.test(q.querySelector('.fowhy').textContent))out.push(th+': recommendation and reason missing');
   const fa=q.querySelector('details.foall');if(!fa||fa.querySelector('summary').textContent!=='All sessions')out.push(th+': All sessions link missing');
   const sel=d.querySelector('details.foq details.foall select#pick');if(!sel||!['CH','SK','RS','DL','TE'].every(x=>[...sel.options].some(o=>o.value===x)))out.push(th+': All sessions list incomplete');
   d.querySelector('[data-a="fosel"][data-v="l"]').click();if(k.day().fo!=='l')out.push(th+': chip Legs not taken');if(k.trainId(k.day()).id!=='KC')out.push(th+': Legs is not KC');
   const hero=d.querySelector('.hero');if(!hero||!hero.querySelector('.foa'))out.push(th+': hero without the choice line');
   if(th==='plain'&&/crusade|emperor|heretic|xenos|templar|vow/i.test((q.textContent||'')+(hero?hero.textContent:'')))out.push('Plain: 40k word in the focus texts');
   d.querySelector('[data-a="foend"]').click();if(k.day().fo)out.push(th+': Back to plan keeps the focus');if(k.trainId(k.day()).fo)out.push(th+': Back to plan: trainId still focus');
   d.querySelector('[data-a="fosel"][data-v="u"]').click();d.querySelector('[data-a="fosel"][data-v="r"]').click();if(k.day().fo)out.push(th+': Recommended keeps the focus');}
  /* warning in the hero (c1 style) */
  {const {k,d}=boot(html),D=PK.setup(k,PK.PROF.Captain,'2026-08-03');D.logs=[{d:'2026-09-03',id:'KC',t:'Legs & full body',rpe:7,min:75,lg:1,vs:{pull:3,push:3,legs:8,hinge:4,core:6},vm:4,sk:[]}];k.today('2026-09-04');D.tab='train';k.day().fo='l';k.render();
   const wn=d.querySelector('.hero .fow');if(!wn||!/Legs were trained hard yesterday/.test(wn.textContent))out.push('hero: warning missing');if(!d.querySelector('[data-a="savetr"]'))out.push('hero warning: logging blocked');}
  /* Today names the leg-day reason on an I-80 day */
  {let td=null;{const z=boot(html);PK.setup(z.k,PK.PROF.Beginner,START);longSim(z.k,DAYS,START,'prog',7,null,{day:(k,i,s)=>{if(!td&&/Leg day first/.test((k.recAll(s,false)||{}).why||''))td=s;}});}
   if(!td)out.push('no "Leg day first" day in the Beginner run');else{const {k,d}=boot(html),D=PK.setup(k,PK.PROF.Beginner,START);longSim(k,Math.round((Date.parse(td)-Date.parse(START))/864e5),START,'prog',7);k.today(td);D.tab='start';k.render();
     const e=d.querySelector('.i80n');if(!e||!/Leg day first – Skill Trial on your next upper-body day\./.test(e.textContent))out.push('Today '+td+': leg-day reason missing');rep.push('5 Today '+td+': '+(e?e.textContent:'no reason line'));}}
  /* log and backup */
  {const {k}=boot(html),D=PK.setup(k,PK.PROF.Captain,START);longSim(k,35,START,'prog',7);const td=addD(START,35);k.today(td);const dy=k.day();dy.fo='l';
   const r=k.trainId(dy);const S=k.S(r.id,k.ctx(td)),loc=k.LOC();S.blocks.forEach((b,bi)=>{const bix=b.bi!=null?b.bi:bi;b.items.forEach((it,ii)=>{if(!vis(k,it)||it.f||it.iso||it.test)return;dy.inp[r.id+'-'+bix+'-'+ii]={s:['8','8','8'],w:it.opts[k.curVar(it,loc)].w?'20':''};});});dy.fin={rpe:6};
   k.saveTrain();const l=D.logs[D.logs.length-1];if(!l||l.id!=='KC'||l.fo!=='l')out.push('log: '+JSON.stringify(l&&{id:l.id,fo:l.fo}));if(l&&!l.lg)out.push('log: Legs without the leg flag');if(k.day().fo)out.push('log: the choice outlives the logged session');
   const bk=JSON.parse(k.bkJSON()),nw=k.cleanImport(JSON.parse(JSON.stringify(bk)));if(!nw.logs.some(x=>x.fo==='l'))out.push('backup: new build drops fo');
   const old=boot(html.replace(/\/\*A-088>\*\/[\s\S]*?\/\*<A-088\*\//,'')),ol=old.k.cleanImport(JSON.parse(JSON.stringify(bk)));const e=ol.logs.filter(x=>x.d===td&&x.id==='KC');if(e.length!==1)out.push('backup: old build lost the entry');else if(e[0].fo)out.push('backup: old build keeps fo');
   bk.logs.push(Object.assign({},bk.logs[bk.logs.length-1],{d:addD(td,-1),fo:'x'}));if(k.cleanImport(bk).logs.some(x=>x.fo==='x'))out.push('backup: unknown fo value kept');
   bk.days[td]=Object.assign({},bk.days[td]||{},{fo:'u'});const c2=k.cleanImport(bk);if(!c2.days[td]||c2.days[td].fo!=='u')out.push('backup: day choice dropped');}
  return out;}
sec5(HTML).forEach(m=>issue('5 '+m));

// 6 mutations
const M=[
  ['Legs contains pushing','return fo==="l"?x!=="up":','return fo==="l"?true:',()=>sweep(HTML_M,['Captain'],{days:40}).length],
  ['Upper contains hinge','(fo==="u"?x!=="lo":true)','(fo==="u"?true:true)',()=>sweep(HTML_M,['Captain','Partner'],{days:40}).length],
  ['leg block gone although legs are missing','return h.legW+n<2;}','return false;}',()=>sweep(HTML_M,['Captain','Partner'],{days:56}).length],
  ['warning missing','if(lo&&hard(FOPAT.l))out.push(W("fwl"));','',()=>sec3(HTML_M).length+sec5(HTML_M).length],
  ['warning blocks','var fo=foDay(dy);if(fo) return','var fo=foDay(dy);if(fo&&!foWarn(fo).length) return',()=>sec3(HTML_M).length],
  ['Recommended changed without an I-80 reason','function foCur(id){if(id==="EX"||!BANDIDS[id])return "";','function foCur(id){if(id==="EX"||!BANDIDS[id])return "";if(id==="KC")return "l";',()=>sec1(HTML_M).length],
  ['trial gap broken','||chGap(s,h)>=16||i80Pend(s,h))?','||chGap(s,h)>=16)?',()=>sec4(HTML_M).length],
  ['no leg day in trial weeks','var i80w="",i8=i80(s,h,kickT,cb,mS);if(i8){','var i80w="",i8=0;if(i8){',()=>sec4(HTML_M).length],
  ['choice not in wkKey','dy.ex||"",dy.fo||""].join("|");}','dy.ex||""].join("|");}',()=>sec5(HTML_M).length],
  ['Back to plan keeps the focus','else if(a==="foend"){delete dy.fo;','else if(a==="foend"){',()=>sec5(HTML_M).length]];
let HTML_M='';
M.forEach(([tag,a,b,f])=>{if(!HTML.includes(a)){issue('mutation '+tag+': code not found');return;}HTML_M=HTML.replace(a,b);let red=0;try{red=f();}catch(e){red=1;}
  rep.push('mutation "'+tag+'": '+(red?'red':'GREEN'));if(!red)issue('mutation "'+tag+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
