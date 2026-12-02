function vOnb(){
  var st=D.obStep||0,T=["Welcome","Choose your path","Your numbers","Equipment & training days"],h='',sk=D.skills;
  h+='<section class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlgt"><div class="dlgh"><span class="eyebrow">'+W("oath")+' · step '+(st+1)+' of 4</span><h2 id="dlgt" tabindex="-1">'+T[st]+'</h2><div class="steps" aria-hidden="true">'+[0,1,2,3].map(function(i){return '<i class="'+(i<=st?"on":"")+'"></i>';}).join("")+'</div></div><div class="dlgb">';
  if(st===0){
    h+='<p>'+esc(W("welcome"))+'</p>'+themeHTML("o")+
      '<fieldset class="fs"><legend>Have a backup?</legend><p class="muted">Coming from another phone or browser? Restore your backup and you are done. New here? Just tap Next.</p><label class="b filebtn2" for="bkin">Restore from backup file</label><input type="file" id="bkin" class="vh" accept=".json,application/json" data-a="bkin"><details class="tv"><summary>Paste backup text instead</summary><textarea id="obbk" aria-label="Backup text" placeholder="Paste your backup text here"></textarea><button type="button" class="b" data-a="obimp">Restore from text</button></details>'+(D._msg?'<p class="warn" role="alert">'+esc(D._msg)+'</p>':'')+'</fieldset>';
  }
  if(st===1){
    h+='<p>'+esc(W("obhi"))+' First: where do you start, and what do you want to work on? Everything can be changed later under “More”.</p>';
    h+='<fieldset class="fs"><legend>Where do you start?</legend>'+Object.keys(STARTP).map(function(k){var x=STARTP[k];return '<label class="optc"><input type="radio" name="o_start" value="'+k+'" data-a="startp"'+(D.startP===k?" checked":"")+'><span><b>'+x[0]+'</b><span class="muted">'+x[1]+'</span></span></label>';}).join("")+'</fieldset>';
    h+='<fieldset class="fs"><legend>Your goal (optional)</legend><p class="muted">One tap is enough. The plan shows your progress; number and date can be adjusted, nothing has to be.</p>'+goalHTML("o",false)+'</fieldset>';
    h+=focusHTML("o",1)+emphHTML("o")+'<details class="tv obsk"'+(selSk().length?" open":"")+'><summary>Skills <span class="muted">· optional</span></summary>'+skillsHTML("o")+'</details><p class="muted">Favourite exercises: star them later under More → Emphasis & favourites, or with ☆ during training.</p>';
  }
  if(st===2){
    var rep=[["push","Push-ups (knees count too)"],["pull","Clean pull-ups"],["dips","Dips"]],hold=[["hang","Hanging from a bar (seconds)"]];
    if(sk.mu){rep.push(["expl","Explosive chest-to-bar pull-ups"]);rep.push(["mu","Clean muscle-ups"]);}
    if(sk.hs){rep.push(["pike","Pike push-ups"]);hold.push(["hsw","Handstand, chest to wall"]);hold.push(["hsf","Freestanding handstand"]);}
    if(sk.ls){hold.push(["tuck","Tuck L-sit"]);hold.push(["lsit","Straight-leg L-sit"]);}
    h+='<p>Rough numbers are fine. Your starting point already filled them in, adjust if you know better. Can’t do something yet? Leave it at 0: that is where most people begin, and the app picks easier variations for you.</p>'+
      '<h3>Reps</h3>'+profGrid(rep,"o_")+'<h3>Holds · seconds</h3>'+profGrid(hold,"o_")+
      '<p class="muted" id="lvlnote" role="status">'+lvlNote()+'</p>';
  }
  if(st===3) h+='<p>Almost done. Do you have a fixed kickboxing class, and what do you have at home?</p><h3>Kickboxing days</h3>'+kickSel("o_kick")+
    '<h3>At home</h3><p class="muted">The yoga mat is always there.</p>'+Object.keys(EQ).map(function(k){return '<label class="chk"><input type="checkbox" data-a="eq" data-k="'+k+'"'+(D.home[k]?" checked":"")+'>'+EQ[k]+'</label>';}).join("")+
    '<div class="sum"><b>'+W("crusade")+'</b><span>'+FOC.filter(function(x){return x[0]===D.focus;})[0][1]+' · emphasis '+EMPH.filter(function(x){return x[0]===emph();})[0][1]+(selSk().length?' · '+["hs","mu","ls","fl","pl"].filter(function(k){return D.skills[k];}).map(function(k){return SKN[k];}).join(", "):'')+(D.goal&&GOALS[D.goal.k]?' · '+esc(goalName(D.goal)):'')+'</span></div>';
  h+='</div><div class="dlgf">'+(st>0?'<button type="button" class="b" data-a="obback">Back</button>':'<span></span>')+(st<3?'<button type="button" class="b red" data-a="obnext">Next</button>':'<button type="button" class="b red" data-a="onb">'+W("begin")+'</button>')+'</div></section>';
  return h;
}
function vStart(){
  var dy=day(),r=recAll(TODAY,dy.noKick),td=onDay(TODAY),h="";
  function was(f){return td.some(f);}
  var dn={morgen:was(function(l){return l.id==="MO";}),train:was(function(l){return GYM.indexOf(l.id)>=0||HOME.indexOf(l.id)>=0||l.id==="EX";}),run:was(isRun),kick:was(function(l){return l.id==="KI";})};
  goalTick();pauseTick();
  if(D.pause){var pz=D.pause;h+=pauseOn(TODAY)?'<div class="pausecard" role="group" aria-label="'+esc(W("paused"))+'"><p><b>'+esc(W("paused"))+'</b> <span class="muted">since '+WDN[pd(pz.from).getDay()]+' '+dLabY(pz.from)+(pz.to?' · until '+WDN[pd(pz.to).getDay()]+' '+dLabY(pz.to):'')+(pz.why==="ill"?' · ill':'')+'</span></p><p class="muted">No plan and no lost streak while it lasts; the cycle waits. Your next logged session ends it too.</p><button type="button" class="b red" data-a="resume">'+esc(W("resume"))+'</button></div>'
    :'<p class="note">'+esc(W("paused"))+' from '+WDN[pd(pz.from).getDay()]+' '+dLabY(pz.from)+'. <button type="button" class="lnk" data-a="resume">Cancel</button></p>';}
  if(D._fin){var fz=D._fin;h+='<div class="fincard" role="status"><span class="eyebrow">Logged</span><b>'+esc(fz.n)+'</b><span>'+(fz.min?'≈ '+fz.min+' min · ':'')+fz.sets+' set'+(fz.sets===1?'':'s')+'</span>'+(fz.pr&&fz.pr.length&&String(D._toast||"").indexOf(W("newrec"))<0?'<span class="gold">'+esc(W("newrec")+fz.pr.join(" · "))+'</span>':'')+'</div>';D._fin=null;}
  if(D._toast){h+='<div class="toast" role="status">'+esc(D._toast)+'</div>';D._toast="";}
  h+=goalFocusHTML();
  if(tired3())h+='<div class="favask tired3" role="group" aria-label="'+esc(W("easy"))+'"><p>Tired three times in 7 days. An easy week could help: lighter sessions, then a test. Your call.</p><div class="row"><button type="button" class="b" data-a="easy">'+esc(W("easy"))+'</button></div></div>';
  h+=loveFinHTML();
  if(D.favQ&&D.favQ.length){var fq=D.favQ[0];h+='<div class="favask" role="group" aria-label="Keep as favourite"><p>You added <b>'+esc(fq)+'</b> today. Keep it as a favourite? Then it joins every strength session.</p><div class="row"><button type="button" class="b red" data-a="favkeep">★ Keep as favourite</button><button type="button" class="b" data-a="favnot">No, today only</button></div></div>';}
  if(!D.seenFav&&D.logs.length) h+='<button type="button" class="warn wbtn" data-tab="favs" data-from="start">New: pick a strength emphasis (legs & glutes, glutes, upper body, core) and star your favourite exercises →</button>';
  else if(!D.seenFocus) h+='<button type="button" class="warn wbtn" data-tab="mehr">New: choose your doctrine. Focus on running, strength or balanced, plus your skills →</button>';

  var bd=bkDue();
  if(bd) h+='<button type="button" class="bkrem" data-a="bkfile" id="bkrem"><b>'+esc(W("bkrem"))+'</b><span class="muted">'+(bd.none?'No backup yet · '+bd.n+' entries live only on this device.':'Last backup '+(bd.d===0?'today':(bd.d===1?'yesterday':bd.d+' days ago'))+(bd.n?' · '+bd.n+' new entr'+(bd.n===1?'y':'ies'):'')+'.')+' Tap to save a backup file.</span></button>';
  function big(tab,title,sub){var rec=r.btn===tab&&!dn[tab],nid=tab=="train"&&r.id!=="RS"?trainId(dy).id:r.id;
    return '<button type="button" class="big'+(dn[tab]?" done":(rec?" rec":""))+'" data-tab="'+tab+'"><span class="bt"><b>'+title+'</b>'+(dn[tab]?'<i class="tag ok">Done</i>':(rec?'<i class="tag">Recommended</i>':''))+'</span><span>'+(dn[tab]?esc(doneSub(tab)):(rec?'<span class="rn">'+esc(shortN(nid))+'</span>'+esc(recDur(nid)):esc(sub)))+'</span></button>';}
  h+=goalCard();h+=goalNextHTML();h+=platHTML();
  if(D.logs.length){var xp0=xpTotal(),st0=streaks();h+='<button type="button" class="rkline lnk" data-tab="stand"><span><b>'+esc(rankLabel(xp0))+'</b> · '+xp0+' XP</span><span>'+(st0.day.now>1?st0.day.now+'-day streak · ':'')+'Stats →</span></button>';}/* A-054 (N-1/N-2): the rank with its stage, the line wraps at 390 px */
  h+=loveCard();
  if(TH().notes){var nt=TH().notes;h+='<p class="quote"><span aria-hidden="true">'+({templar:"✠",sanguine:"✦",sisters:"⚜",slaanesh:"✧",nurgle:"☣",love:"♥",plain:"•"}[thKey()]||"•")+'</span> '+esc((thKey()==='love'?nt[Math.floor(pd(TODAY).getTime()/864e5)%nt.length]:pickNR(nt,Math.floor(pd(TODAY).getTime()/864e5),thKey().length)))+'</p>';}
  h+='<h2 class="q">'+W("orders")+'</h2>';
  h+=big("morgen","Morning routine","Home, on the mat · 7 or 15 min");
  h+=big("train","Training","Gym or home");
  if(r.i80&&!dn.train&&r.btn==="train")h+='<p class="muted i80n">'+esc(r.why)+'</p>';/* A-088 (I-80): the reason for the leg day on Today */
  h+=exBtn(dy);var gyc=gymChip();if(gyc)h+='<div class="chips gyrow">'+gyc+'</div>'+gymPick();
  h+=tgHTML(dy);
  var rro=!dn.run&&r.btn!=="run"&&runRec().opt;
  if(rro) h+='<button type="button" class="big also" data-a="xrun"><span class="bt"><b>Running</b><i class="tag dim">Also possible</i></span><span>Easy run, optional · '+(dn.train?'after your training':'strength day')+'</span></button>';
  else h+=big("run","Running",D.focus==="str"?"Not in the plan · log it anyway":"Easy, intervals or hard "+fmtKg(D.runKm)+" km");
  if(!rro&&!dn.run&&!(r.btn==="run"&&r.id==="RE")) h+='<button type="button" class="lnk ctr xrun" data-a="xrun">'+esc(W("xrun"))+' <span class="muted">· extra and relaxed, '+(dn.train?'after your training':'also on a training day')+'</span></button>';
  /* A-047: the class link speaks of kickboxing only with kickboxing days (then the kickboxing card stands here); without them
     it asks for another class or activity and needs "Other activity" switched on (it replaces the "+ Other activity" link). */
  var oaL=D.opt&&D.opt.oa,kdy=D.kickDays.length||dn.kick;
  if(kdy) h+=big("kick","Kickboxing","Log it, with mobility before and after");
  else if(oaL) h+='<p class="ctr"><button type="button" class="lnk oalnk" data-tab="other">Did another class or activity? Log it →</button></p>';
  if(r.btn==="kick"&&!dn.kick){var alt=recAll(TODAY,true);h+='<button type="button" class="'+(r.pain?'b wide':'lnk ctr')+'" data-a="nokick">'+(r.pain?'Skip kickboxing today. Instead: ':'No kickboxing today? Then: ')+esc(NAMES[alt.id])+'</button>';}
  if(dy.noKick&&isKick(TODAY)&&!dn.kick) h+='<button type="button" class="lnk ctr" data-a="nokick">Kickboxing after all</button>';
  if(oaL&&kdy) h+='<p class="ctr"><button type="button" class="lnk oalnk" data-tab="other">+ '+esc(W("oa"))+' <span class="muted">· hiking, dancing, cycling …</span></button></p>';
  if(D.logs.length) h+='<p class="ctr"><button type="button" class="lnk" data-a="blopen">Missed logging a day? '+esc(W("backlog"))+' →</button></p>';
  h+=weekHTML();
  return h;
}
/* A-029 (U2/U19): cards name the session and its length once; a done card says what was done. */
function shortN(id){return String(NAMES[id]||id).split(":")[0];}
function recDur(id){var m=0;try{if(STR[id]||id==="SK"||id==="HK"||id==="RS"||id==="DL"||id==="TE"){m=S(id,ctx(TODAY)).min;}else if(id==="RE"||id==="RH"||id==="RI")return " · "+runInfo(id).h;}catch(x){m=0;}return m?" · ≈ "+m+" min":"";}
function doneSub(tab){var f={morgen:function(l){return l.id==="MO";},train:function(l){return GYM.indexOf(l.id)>=0||HOME.indexOf(l.id)>=0||l.id==="EX";},run:isRun,kick:function(l){return l.id==="KI";}}[tab],l=onDay(TODAY).filter(f).pop();if(!l)return "";
  if(tab==="morgen")return shortN(l.id)+(l.m&&l.m.length>1?" · full":" · short");
  if(tab==="run")return shortN(l.id)+(l.km?" · "+fmtKg(l.km)+" km":"")+(l.min?" · "+mss(l.min):"");
  return shortN(l.id)+" · "+Math.round(logMin(l))+" min";}
/* Week preview (A-015): a forecast of the next 7 days, assuming every recommended session is done as planned.
   It runs on a deep copy of the state (D and TODAY are swapped and always restored); nothing is saved or logged. */
var WK={sel:-1,key:"",plan:null,sim:false};
var WKSYM={KA:"⚔",KB:"⚔",KC:"⚔",CH:"⚔",HO:"⚔",SK:"✦",HK:"✦",RS:"☾",DL:"▽",TE:"◎",RE:"➶",RH:"➶",RI:"➶",KI:"✊",OW:"⚔",EX:"⚔"};
var WKS={KA:"Pull & push",KB:"Volume",KC:"Legs",CH:"Trial",HO:"Home",SK:"Skill",HK:"Skill",RS:"Rest",DL:"Deload",TE:"Test",RE:"Easy run",RH:"Hard run",RI:"Intervals",KI:"Kick",OW:"Own",EX:"Express"};
var WDN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
function wkKey(){var l=D.logs[D.logs.length-1],dy=D.days[TODAY]||{};return [TODAY,D.logs.length,l?l.d+l.id+(l.rpe||0):"",D.focus,D.emph,D.loc,D.short,D.start,D.kickDays.join(),JSON.stringify(D.skills),(D.fav||[]).join(),nev().join(),JSON.stringify(D.home),gymKey(),!!dy.noKick,lvl(),JSON.stringify(D.pause),JSON.stringify(D.pain),JSON.stringify(D.opt),dy.ready||0,dy.ex||"",dy.fo||""].join("|");}
function wkLog(id,s,c){var o={d:TODAY,id:id,t:NAMES[id],rpe:id==="RS"?4:6,sim:1};
  if(c&&!isRun(o)&&id!=="KI"){var ss=S(id,c),sk=[];ss.blocks.forEach(function(b){if(D.short&&b.p>1)return;if(b.skill&&sk.indexOf(b.skill)<0)sk.push(b.skill);if(b.mu&&sk.indexOf("mu")<0)sk.push("mu");});o.lg=legSets(ss,c,id)>=6?1:0;o.vs=volSets(ss,c,id);o.sk=sk;o._min=ss.min;o._goal=ss.goal;}
  if(isRun(o)){o.km=runPlan(id).km;o.min=Math.round(o.km*6.5);}
  return o;}
function weekPlan(){var k=wkKey();if(WK.plan&&WK.key===k)return WK.plan;
  var D0=D,T0=TODAY,out=[];
  onDay(T0);cycWk(T0);patDates("");idIdx();trDays();/* A-038: the real state's history caches are current before they serve the copy */
  WK.sim=true;try{/* A-038: the entries are shared read-only (the simulation only adds its own), the rest is a deep copy. */
    var lg0=D0.logs,SH={ex:D0.ex,pr:D0.pr,days:D0.days},rd={},d14=addD(T0,-14);Object.keys(D0.days||{}).forEach(function(q){if(q>=d14)rd[q]=D0.days[q];});
    D0.logs=[];D0.ex={};D0.pr={};D0.days=rd;try{D=JSON.parse(JSON.stringify(D0));}finally{D0.logs=lg0;D0.ex=SH.ex;D0.pr=SH.pr;D0.days=SH.days;}D.logs=lg0.slice();D.ex=SH.ex;D.pr=SH.pr;
    /* progress (ex) and records (pr) are only read by the simulation and shared like the entries, day progress is
       copied for the last 14 days only;
       the history caches of the real state serve the copy (they only extend without changing the originals) */
    var SV=[ODC,CWC,RHC,IDI,TDI],fk=function(C){return C&&C.L===lg0&&C.D===D0&&C.n===lg0.length&&C.last===lg0[lg0.length-1]?Object.assign({},C,{L:D.logs,D:D}):C;};
    ODC=fk(ODC);CWC=fk(CWC);RHC=fk(RHC);IDI=fk(IDI);TDI=fk(TDI);if(CWC!==SV[1])CWC.r={};if(RHC!==SV[2])RHC.m={};
    for(var i=0;i<7;i++){var s=addD(T0,i);TODAY=s;updNames();var dy=day(s),c=ctx(s),td=onDay(s).filter(isTrain),e;
      if(i===0&&td.length){var l=td[td.length-1];e={id:l.id,done:1,leg:legLog(l)};}
      else if(pauseOn(s)){e={id:"RS",pause:1,why:"Training paused."};}
      else if(i===0&&dy.ex&&own(EXA,dy.ex)){var xl=wkLog("EX",s,c);xl.lg=dy.ex!=="u"?1:0;xl.xa=dy.ex;addLog(xl);e={id:"EX",why:"",leg:!!xl.lg,min:xl._min,goal:xl._goal,vs:xl.vs};delete xl._min;delete xl._goal;}
      else if(i===0&&foDay(dy)){var fid=foId(dy.fo,s),fl=wkLog(fid,s,c);addLog(fl);e={id:fid,why:"",fo:dy.fo,leg:legLog(fl),min:fl._min,goal:fl._goal,vs:fl.vs};delete fl._min;delete fl._goal;}/* A-088: today's own focus choice */
      else{var r=recAll(s,i===0&&dy.noKick),id=r.id;
        if(r.btn==="train"&&id!=="RS")id=recTrain(s,D.loc,i===0&&dy.noKick).id;
        else if(r.btn==="train"&&D.loc==="h")id=recTrain(s,"h",i===0&&dy.noKick).id;
        var lg=wkLog(id,s,c);addLog(lg);
        e={id:id,why:r.why,leg:legLog(lg),min:lg._min,goal:lg._goal,vs:lg.vs};delete lg._min;delete lg._goal;}
      e.d=s;e.name=e.pause?W("paused"):NAMES[e.id];e.kick=isKick(s);e.dl=dlWk(s,c);e.run=e.id==="RE"||e.id==="RH"||e.id==="RI";e.rest=e.id==="RS";out.push(e);}
  }finally{D=D0;TODAY=T0;WK.sim=false;if(typeof SV!=="undefined"&&SV){ODC=SV[0];CWC=SV[1];RHC=SV[2];IDI=SV[3];TDI=SV[4];}updNames();}
  WK.key=k;WK.plan=out;return out;}
function wkInfo(e){if(e.run){var ri=runInfo(e.id);return {goal:ri.p.split(". ")[0]+".",dur:ri.h};}
  if(e.id==="KI")return {goal:"Your class, with mobility before and after.",dur:"class + ≈ 13 min mobility"};
  return {goal:e.goal||"",dur:e.min?"≈ "+e.min+" min":""};}
function weekHTML(){var P=weekPlan(),legs=P.filter(function(e){return e.leg;}).length,runs=P.filter(function(e){return e.run;}).length,dl=P.some(function(e){return e.dl;});
  var h='<section class="wk" aria-label="'+esc(W("week"))+'"><h2 class="q">'+esc(W("week"))+'</h2><div class="wkr" role="group">';
  P.forEach(function(e,i){var on=WK.sel===i,cls="wkd"+(i===0?" now":"")+(e.done?" done":"")+(e.rest?" rest":"")+(e.dl?" dl":"")+(on?" on":"");
    h+='<button type="button" class="'+cls+'" data-a="wkday" data-v="'+i+'" aria-pressed="'+on+'" aria-label="'+esc((i===0?"Today":WDN[pd(e.d).getDay()])+": "+e.name+(e.done?", done":"")+(e.leg?", legs":"")+(e.kick&&e.id!=="KI"?", kickboxing day":""))+'">'+
      '<span class="wkw">'+(i===0?"Today":WDN[pd(e.d).getDay()])+'</span><span class="wks" aria-hidden="true">'+(e.done?"✓":(e.pause?"‖":(WKSYM[e.id]||"•")))+'</span><span class="wkn">'+esc(e.pause?"Paused":(WKS[e.id]||e.id))+'</span>'+
      '<span class="wkm" aria-hidden="true">'+(e.leg?'<i class="lg">L</i>':'')+(e.kick&&e.id!=="KI"?'<i class="kk">K</i>':'')+'</span></button>';});
  h+='</div>';
  if(WK.sel>=0&&P[WK.sel]){var e=P[WK.sel],inf=wkInfo(e);h+='<div class="wkx" role="status"><b>'+esc(e.name)+'</b>'+(e.done?' <span class="tag ok">Done</span>':'')+(inf.dur?' <span class="muted">· '+esc(inf.dur)+'</span>':'')+(inf.goal?'<p>'+esc(inf.goal)+'</p>':'')+(e.dl?'<p class="muted">Deload/test week: lighter, then test your bests.</p>':'')+'</div>';}
  h+='<p class="muted wkf">Legs '+legs+'× · runs '+runs+'×'+(dl?' · deload/test week':'')+' · L = legs'+(D.kickDays.length?', K = kickboxing day':'')+'. Adapts to what you actually train.</p></section>';
  return h;}
function vMorgen(){
  var dy=day(),m=morning(TODAY),short=D.mlen==="k",L=mSections(m,short);
  var h=back()+'<div class="seg" role="group" aria-label="Length"><button type="button" class="b'+(!short?" on":"")+'" data-a="mlen" data-v="n" aria-pressed="'+(!short)+'">Normal · 15 min</button><button type="button" class="b'+(short?" on":"")+'" data-a="mlen" data-v="k" aria-pressed="'+short+'">Short · 7 min</button></div><div class="hero"><span class="eyebrow">'+esc(TH().morns?TH().morns[Math.floor(pd(TODAY).getTime()/864e5)%TH().morns.length]:TH().morn)+' · home, on the mat</span><h2>Morning routine</h2><p>'+esc(m.why.join(" "))+'</p><p class="muted">Gentle start: no deep forward bends in the first hour after waking.</p></div>';
  L.forEach(function(sec,si){
    h+='<details class="blk" open><summary><span class="bn">'+esc(sec.n)+'</span><span class="bi">'+esc(sec.info)+'</span></summary>';
    sec.items.forEach(function(x,ii){h+=poseRow(x,"m-"+sec.k+"-"+ii,dy);});
    h+='</details>';});
  var dM=onDay(TODAY).some(function(l){return l.id==="MO";});
  h+=(dM?'<p class="ctr"><span class="pill ok">Done today</span></p>':'<button type="button" class="b red wide" data-a="savemo">Morning routine done</button>');
  return h;
}
function kitHTML(kon){
  var h='';
  if(!D._kitAsk) return h;var sel=D._kitSel||[];
  h+='<div class="kitq" role="group" aria-labelledby="kitqh"><p class="q" id="kitqh">What do you have today?</p><div class="chips">'+KITS.map(function(x){var on=x[0]==="n"?!sel.length:sel.indexOf(x[0])>=0;
    return '<button type="button" class="chip'+(on?" on":"")+'" data-a="kitsel" data-k="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join("")+'</div>'+
    '<button type="button" class="b red wide" data-a="kitok">Confirm</button><button type="button" class="lnk ctr" data-a="kitno">Cancel</button></div>';
  return h;}
/* "+ Add exercise" at the end of a strength or skill session: tap, then tap the exercise (search narrows the list). */
function addHTML(s,loc){
  if(!D._addOpen) return '<button type="button" class="b wide addb" data-a="addopen">'+esc(W("addex"))+' <span class="muted">· today only</span></button>';
  var pres={},q=(D._addq||"").toLowerCase();s.blocks.forEach(function(b){b.items.forEach(function(it){var v=curVar(it,loc);if(v>=0)pres[it.opts[v].n]=1;});});
  var h='<div class="card addp" id="addp"><div class="sec"><h3>'+esc(W("addex").replace(/^\+ /,""))+'</h3><p class="muted">Joins today\'s session before the cool-down. Tomorrow the plan is as before.</p><label class="lab" for="addq">Search</label><input type="search" id="addq" placeholder="e.g. kickback, curl, plank" value="'+esc(D._addq||"")+'" autocomplete="off">';
  addRows(loc).forEach(function(g,gi){var vis=g[1].filter(function(o){return !q||o.n.toLowerCase().indexOf(q)>=0;}).length;
    h+='<details class="fvg adg'+(vis?'':' hid')+'"'+(gi<1||q?" open":"")+'><summary>'+esc(g[0])+' <span class="muted fvc">'+vis+'</span></summary><div class="fvlist">'+g[1].map(function(o){var inS=!!pres[o.n],hid=q&&o.n.toLowerCase().indexOf(q)<0;
      return '<button type="button" class="fvrow adr'+(hid?" hid":"")+'" data-a="addx" data-n="'+esc(o.n)+'"'+(inS?' disabled':'')+'><span class="st" aria-hidden="true">+</span><span class="fn">'+esc(o.n)+'</span>'+(inS?'<span class="gt">In session</span>':'')+(isNever(o.n)?'<span class="gt">'+esc(W("never"))+'</span>':'')+(painHit(o.n)?'<span class="gt">Pain</span>':'')+'</button>';}).join("")+'</div></details>';});
  return h+'<button type="button" class="lnk ctr" data-a="addclose">Cancel</button></div></div>';}
/* A-088: the quick question at the gym – Recommended (with its name and reason) · Legs · Upper body · Full body; "All sessions"
   opens the old list (Skill Trial, Skill session, Recovery, Deload, Test stay reachable). Today only; the hero says the rest. */
function foHTML(dy,Tt,id,list){var fo=Tt.fo||"",r=recTrain(TODAY,"g",dy.noKick),rn=NAMES[r.id]||r.id,rw=whyX(r.why)||r.why||"",own0=!!(fo||(dy.pick&&list.indexOf(dy.pick)>=0)),cur=fo?FOV[fo]:(own0?NAMES[id]:"Recommended");
  var ch=function(v,t,on){return '<button type="button" class="chip'+(on?" on":"")+'" data-a="fosel" data-v="'+v+'" aria-pressed="'+on+'">'+t+'</button>';};
  var h='<details class="opt foq"'+(own0||D._foOpen?" open":"")+'><summary>Session focus <span class="muted">· '+esc(cur)+'</span></summary><div class="chips" role="group" aria-label="Session focus">'+ch("r","Recommended ("+esc(rn)+")",!own0)+ch("l","Legs",fo==="l")+ch("u","Upper body",fo==="u")+ch("f","Full body",fo==="f")+'</div>';
  h+='<p class="muted fowhy"><b>Recommended: '+esc(rn)+'</b>'+(rw?' – '+esc(rw):'')+'</p>';
  if(fo)h+=foWarn(fo).map(function(w){return '<p class="c gold fow" role="note">⚠ '+esc(w)+'</p>';}).join("");
  h+='<details class="foall"'+(dy.pick&&!fo?" open":"")+'><summary>All sessions</summary><label class="lab" for="pick">Session</label><select id="pick" data-a="pick">'+list.map(function(k){return '<option value="'+k+'"'+(k===id?" selected":"")+'>'+NAMES[k]+'</option>';}).join("")+'</select></details>';
  return h;}
function vTrain(){
  var dy=day(),loc=LOC(),c=ctx(TODAY),Tt=trainId(dy),id=Tt.id,s=S(id,c),ab=s.ab,f=dy.fin,list=D.loc==="g"?GYM:HOME,pn=D.pain||{},kon=kitOn();
  var ch=function(a,v,on,t){return '<button type="button" class="chip'+(on?" on":"")+'" data-a="'+a+'"'+(v?' data-v="'+v+'"':'')+' aria-pressed="'+on+'">'+t+'</button>';};
  var h=back()+'<div class="chips trow" role="group" aria-label="Today\'s setup">'+ch("loc","g",D.loc==="g","Gym")+ch("loc","h",D.loc==="h","Home")+ch("short","",!!D.short,"Limited time")+ch("kit","",kon,esc(W("kit"))+(kon?" · "+esc(kitLabel()):""))+'<button type="button" class="chip'+(id==="EX"?" on":"")+'" data-a="exopen" aria-expanded="'+!!D._exAsk+'">'+esc(NAMES.EX)+'</button>'+gymChip()+'</div>'+kitHTML(kon)+gymPick()+exHTML(dy);
  var pnK=Object.keys(PAINN).filter(function(k){return pn[k];}),pnL=pnK.map(function(k){return PAINN[k];}),cbk=cbInfo(TODAY);
  h+='<div class="hero"><span class="eyebrow">Week '+c.week+(dlWk(TODAY,c)?' · Deload':' · Block '+c.blk+' · '+accWord(accNow()))+(D.short?' · shortened':'')+(kon?' · '+esc(W("kit")):'')+(s.tg?' · Together':'')+'</span><h2>'+esc(NAMES[id])+'</h2>'+(id==="EX"?'<p class="exa"><b>'+esc(EXA[dy.ex])+'</b> · supersets of compound lifts, warm-up first, 5 min cool-down. <button type="button" class="lnk" data-a="exend">Back to plan</button></p>':'')+(Tt.fo?'<p class="exa foa"><b>'+esc(FOV[Tt.fo])+'</b> · your choice for today. <button type="button" class="lnk" data-a="foend">Back to plan</button></p>'+foWarn(Tt.fo).map(function(w){return '<p class="c gold fow" role="note">⚠ '+esc(w)+'</p>';}).join("")+(s.foLeg?'<p class="muted foleg">'+esc(W("foleg"))+'</p>':'')+(s.min<DURLO&&!D.short?'<p class="muted foshort">'+esc(W("foshort").replace("%",FOV[Tt.fo]))+'</p>':''):'')+'<p class="dur">⏱ ≈ '+s.min+' min'+(s.addMin?' <span class="muted">· with your additions</span>':'')+'</p>'+(s.min<DURMIN&&STR[id]&&id!=="EX"?'<p class="muted">A short one today. Nothing gets padded: shorter is fine.</p>':'')+(s.tg?'<p class="muted tgnote">Training your partner\'s session. <button type="button" class="lnk" data-a="tgend">Back to my plan</button></p>':'')+'<p>'+esc(s.goal)+'</p>'+(Tt.rec&&whyX(Tt.rec.why[0])?'<p class="muted">'+esc(whyX(Tt.rec.why[0]))+'</p>':'')+(STR[id]&&cbk.low?'<p class="c gold">'+esc(W("comeback"))+': fewer rounds, targets hold for now · session '+((cbk.n||0)+1)+' of 2</p>':'')+(pnL.length?'<p class="c gold">Rehab active: '+pnL.join(", ")+'</p><div class="chips">'+pnK.map(function(k){return '<button type="button" class="chip" data-a="healed" data-k="'+k+'">'+esc(W("healed"))+': '+PAINN[k]+'</button>';}).join("")+'</div>'+(painRun()?'<p class="muted">No runs are planned while the knee or ankle is on the list.</p>':''):'')+'</div>';
  h+=readyHTML(id);
  if(D._nhMsg){h+='<p class="note" role="status">'+esc(D._nhMsg+" An equivalent for the same muscles takes its place; what you logged stays. Undo under More → My gyms.")+'</p>';D._nhMsg="";}
  if(D._nvMsg){h+='<p class="note" role="status">'+esc("“"+D._nvMsg+"” will not be suggested again. An equivalent for the same muscles takes its place. Bring it back under More.")+'</p>';D._nvMsg="";}
  if(FAVIDS[id]&&!D.favP){D.favP=true;save();var nf=(D.fav||[]).length,emn=EMPH.filter(function(x){return x[0]===emph();})[0][1];h+='<button type="button" class="favcard" data-tab="favs" data-from="train"><span class="fvi" aria-hidden="true">★</span><span><b>'+(nf?nf+' favourite'+(nf>1?"s":"")+' in your plan':'Add your favourite exercises')+'</b><span class="muted">Emphasis: '+emn+(nf?'':' · starred exercises join every strength session')+'</span></span><span class="go">Edit →</span></button>';}
  h+='<div class="optrow">'+(D.loc==="g"?foHTML(dy,Tt,id,list):'<details class="opt"><summary>Other session'+(D.loc==="h"?' · equipment':'')+'</summary><label class="lab" for="pick">Session</label><select id="pick" data-a="pick">'+list.map(function(k){return '<option value="'+k+'"'+(k===id?" selected":"")+'>'+NAMES[k]+'</option>';}).join("")+'</select>')+
     (D.loc==="h"?'<p class="muted">What do you have at home? The mat is always there.</p>'+Object.keys(EQ).map(function(k){return '<label class="chk"><input type="checkbox" data-a="eq" data-k="'+k+'"'+(D.home[k]?" checked":"")+'>'+EQ[k]+'</label>';}).join(""):'')+'</details>'+
     '<details class="opt pain"'+(pnK.length?" open":"")+'><summary>Something hurts?'+(pnK.length?' <span class="muted">· '+esc(pnL.join(", "))+'</span>':'')+'</summary><p class="muted">Pain? Affected exercises are skipped and a rehab block is added. The region stays on until you tap “'+esc(W("healed"))+'”.</p>'+Object.keys(PAINN).map(function(k){return '<label class="chk"><input type="checkbox" data-a="pain" data-k="'+k+'"'+(pn[k]?" checked":"")+'>'+PAINN[k]+'</label>';}).join("")+
     '<p class="muted painrule">Pain rule: up to 5 of 10 during the exercise is fine if it is back to normal the next morning. If it lasts or gets worse, see a doctor.</p></details></div>';
  var first=true,extraDone=false;
  function extras(){ if(extraDone) return; extraDone=true;
    Object.keys(REHAB).forEach(function(k,ki){ if(pn[k]) h+=blockHTML({name:REHAB[k].name,info:"light and pain-free",items:REHAB[k].items,rest:0,rehab:true},90+ki,id,dy,loc,c,false); });
    if(ab){var ao=first&&!dy.done["abs-T"]; h+=absHTML(ab,dy,loc,ao); if(ao) first=false;} }
  s.blocks.forEach(function(b,bi0){ if(D.short&&b.p>1) return; var bi=b.bi!=null?b.bi:bi0;
    if(b.cool||b.add) extras();
    var all=b.items.every(function(it,ii){var v=curVar(it,loc);return v<0||dy.done[id+"-"+bi+"-"+ii]||dy.skip[id+"-"+bi+"-"+ii]||painHit(it.opts[v].n);});
    var x=blockHTML(b,bi,id,dy,loc,c,first&&!all); if(x&&first&&!all) first=false; h+=x; });
  extras();
  s.blocks.forEach(function(b){if(b.add)b.items.forEach(function(it){if(it.pgone)h+='<p class="note" role="status">'+esc(it.pgone)+': removed today · no pain-free choice. It comes back once you tap “'+esc(W("healed"))+'”.</p>';});});
  if(ADDIDS[id]) h+=addHTML(s,loc);
  h+='<div class="card"><div class="sec">'+rpeHTML(f)+'<label class="lab" for="f_note">Note (optional)</label><textarea id="f_note" data-fin="note">'+esc(f.note)+'</textarea>'+(f.eask?'<div class="favask" id="eask" role="alert"><p>Nothing logged – log anyway?</p><div class="row"><button type="button" class="b red" data-a="saveany">Log anyway</button><button type="button" class="b" data-a="saveno">Back</button></div></div>':'<button type="button" class="b red wide" data-a="savetr">Log training</button>')+(f.err?'<p class="warn" role="alert">'+esc(f.err)+'</p>':'')+'</div></div>';
  return h;
}
function runRec(){var h0=hist(TODAY),a=recAll(TODAY,true,true);if(a.btn==="run")return a;
  if(painRun())return {id:"RE",why:"Knee or ankle on the pain list: no run is planned. If you run anyway, keep it short and easy."};
  /* A-035: Today follows the week preview. On a strength day (planned or already logged) a run is at most an optional
     easy one, never a recommended hard run. */
  if(h0.strToday||(a.btn==="train"&&STR[a.id]))return {id:"RE",opt:1,why:"Strength day: a run is optional today, easy only."};
  var hardOK=!h0.beg&&!cbInfo(TODAY).noHard&&!h0.kcY&&!h0.rhY&&!h0.oaY&&!isKick(addD(TODAY,1))&&!(isKick(TODAY)&&!day().noKick);
  var h3=hard3OK(TODAY);
  if(hardOK&&h3&&D.focus==="run"&&h0.RI>=5&&h0.RH>=2&&cap(h0.RI)>=cap(h0.RH)) return {id:"RI",why:"Intervals "+ago(h0.RI)+"."};
  return (hardOK&&(h3||longMode())&&cap(h0.RH)>=cap(h0.RE)&&h0.RH>=6)?{id:"RH",why:NAMES.RH+" "+ago(h0.RH)+"."}:{id:"RE",why:"Easy run "+ago(h0.RE)+"."};}
var RUNT={RE:"Easy",RI:"Intervals",RH:"Hard"};
/* Run steering (P-6). Long-run mode (focus run or a run goal): the hard run becomes a true long run, easy, +10 % after an
   easy rating. Hard = intervals, and the hard run outside long-run mode; at most every 3rd run is hard (hard3OK). Planned
   distance (runPlan): base per type, half in the goal taper (gTaper, the 7 days before the date), and capped so the week's km
   stay ≤ 130 % of the 4-week average (weeks with runs only). Extra easy runs and logged past runs count via their km. */
function longMode(){return D.focus==="run"||!!gRun();}
function hardRunL(l){return l.id==="RI"||(l.id==="RH"&&!longMode());}
/* A-053: a hard run only when the last 2 runs were easy and at most 1 of 3 of the runs actually run in the last 14 days
   (this one included) is hard; so a run that is the only one of its week is easy or brisk. */
function hard3OK(s){var r=[],n=0,h=0,lo=addD(s,-14);for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(!isRun(l)||l.d>s)continue;if(l.d<lo&&r.length>=2)break;if(r.length<2)r.unshift(l);if(l.d>=lo){n++;if(hardRunL(l))h++;}}
  return !r.some(hardRunL)&&(h+1)*3<=n+1;}
/* A-038: summed from the entries per date (onDay index) instead of a scan of the whole history. */
function weekKm(ws){var a=0;for(var i=0;i<7;i++)onDay(addD(ws,i)).forEach(function(l){a+=l.km||0;});return a;}
function kmStat(s){s=s||TODAY;var ws=weekKey(s),cur=weekKm(ws),prev=[];
  for(var i=1;i<=12&&prev.length<4;i++){var w=addD(ws,-7*i),ran=false;for(var q=0;q<7&&!ran;q++)ran=onDay(addD(w,q)).some(isRun);if(ran)prev.push(weekKm(w));}
  return {cur:Math.round(cur*10)/10,avg:prev.length?Math.round(prev.reduce(function(a,x){return a+x;},0)/prev.length*10)/10:0,n:prev.length};}
/* A-044 (L6): run seasons in step with the accent blocks (blkNo % 4, goals do not shift them): base (the easy share grows the
   weekly volume), build (the long run grows), tempo (the interval forms take turns), hold (every run −20 %: volume down,
   intensity kept, [Q57]). The easy run is a share of the 4-week mean instead of fixed km (80/20: most kilometres easy,
   [Q44][Q18]); the long run may grow up to 30 % of the 4-week mean (A-053, was 35 %) ([Q61]; growth per session ≤ 10 %, [Q62]); the 130 % week
   guard stays. Interval forms [Q60]: 3 min fast, 1 min fast / 1 min jog, 6–8 min brisk, strides. */
var RUNPH=["base","build","tempo","hold"],RUNPN={base:"Base",build:"Build",tempo:"Tempo",hold:"Hold"};
function runPh(s){return RUNPH[blkNo(s||TODAY)%4];}
function r2(x){return Math.round(x*2)/2;}
function easyKm(s,old){var st=kmStat(s);if(!(st.n>=2&&st.avg>0))return old;var R=D.focus==="run",E=runPh(s)==="base"&&!transWk(s)?0.3:0.25;/* A-053: the base share starts after the transition week */
  return Math.max(old,Math.min(R?12:8,r2(st.avg*E)));}
function longCap(s){var st=kmStat(s),c=Math.max(6,r2(LONGQ*(st.n>=2?st.avg:0)));if(gRun())c=Math.max(c,Math.min(24,GOALS[gRun()].km+2));return c;}
/* A-053: long run ≤ 30 % of the 4-week mean [Q61] (25–30 % of the weekly volume), at least the easy run + 1 km; the first
   training week after the hold season or after hold running ends runs at × 0.9 [Q62] (≤ 10 % over the longest recent run);
   Balanced: the hard run stays ≤ 8 km and grows through brisk parts. */
var LONGQ=0.3,HARDMAX=8;
function transWk(s){if(holdOn("run"))return false;if(D.holdR&&D.holdR<=s&&diff(D.holdR,s)<7)return true;return runPh(s)==="base"&&blkNo(s)>0&&ctxCyc(s)===1;}
/* A-056 b: plateau answers for a run goal, like a strength goal (3 checks in ≥ 21 days: easy week [Q9] when the load is high,
   else a run measure for 21 days; 6 checks in ≥ 42 days: another form). Run measure: the easy runs about 10 % longer – more
   volume at low intensity [Q18][Q44] – still capped by the 130 % guard (kmRoom [Q16][Q17]) and the 30 % long-run cap.
   Another form: the interval run switches between short fast reps and longer brisk efforts [Q60]; the hard-run limit
   (at most 1 of 3) is untouched because only the form changes. */
function runPm(){var g=D.goal;if(!gRun()||!g||!g.pm||holdOn("run"))return "";if(g.pm==="s")return g.pz&&pzAge(g)<21?"s":"";return g.pm;}
function riForm0(s){var ph=runPh(s),n=0;for(var i=0;i<D.logs.length;i++){var l=D.logs[i];if(l.id==="RI"&&l.d<s)n++;}
  return ph==="tempo"?["i3","i1","i6","str"][n%4]:ph==="build"?(n%2?"i6":"i3"):"i3";}
function riForm(s){var f=riForm0(s);if(runPm()==="v"&&runPh(s)!=="hold")return f==="i6"?"i3":"i6";return f;}
/* build season: the planned long run rises 5 % per training week of the block (up to the cap), on top of the stored length */
function runBase(id,s){s=s||TODAY;var R=D.focus==="run",km;if(id==="RH"){km=D.runKm;if(longMode()){var lc=longCap(s);if(runPh(s)==="build"){var cy=ctxCyc(s);if(cy<=5)km=Math.max(km,Math.min(lc,r2(km*(1+0.05*(cy-1)))));}
      km=Math.max(km,Math.min(lc,easyKm(s,R?6:(D.runKm<6?4:5))+1));}else km=Math.min(km,HARDMAX);}else if(id==="RI")km=Math.round((4+D.runI*0.8)*2)/2;else km=easyKm(s,R?6:(D.runKm<6?4:5));
  if(id==="RE"&&runPm()==="s"&&runPh(s)!=="hold")km=r2(km*1.1);
  if(runPh(s)==="hold")km=Math.max(2,r2(km*0.8));else if(transWk(s))km=Math.max(2,r2(km*0.9));if(holdOn("run"))km=Math.max(2,r2(km*2/3));return km;}
/* tempo hint from the own best times (text only): easy about 60–90 s/km slower than the best 5 km pace [Q61] */
function bestPace(){var a=D.pr["run:t5"],b=D.pr["run:t10"];if(a&&a.min>0)return a.min/5;if(b&&b.min>0)return b.min/10-0.15;return 0;}
/* A-075: the pace guide reads only runs that were a real effort (rated Hard or At the limit, rpe ≥ 8, ≥ 5 km, last 365 days)
   as the 5 km reference (a 10 km effort counts as its pace − 9 s/km). The fastest run alone may be an easy one: adding a
   minute to it made the easy guide too slow. Without such a run the easy guide follows the recent easy runs. [Q61] */
function effPace(){var lim=addD(TODAY,-365),best=0;D.logs.forEach(function(l){if(!isRun(l)||!(l.km>=5)||!(l.min>0)||!(l.rpe>=8)||l.d<lim)return;
  var p=l.min/l.km-(l.km>=10?0.15:0);if(p>2&&(!best||p<best))best=p;});return best;}
function easyPace(){var r=D.logs.filter(function(l){return l.id==="RE"&&l.km>0&&l.min>0;}).slice(-5).map(function(l){return l.min/l.km;}).sort(function(x,y){return x-y;});
  return r.length>=2?r[Math.floor((r.length-1)/2)]:0;}
function paceHint(kind){var p=effPace(),pk=function(x){return fmtPace(x)+"/km";};if(!p){var ep=kind==="easy"?easyPace():0;return ep?" Pace guide: easy like your recent easy runs, about "+pk(ep)+".":"";}var r="your best hard run "+pk(p)+" (5 km pace)";
  var t=kind==="easy"?"easy from about "+pk(p+1):kind==="i3"?"fast reps about "+pk(p):kind==="i1"?"fast minutes about "+pk(p-0.1):kind==="i6"?"brisk about "+pk(p+0.3):"";
  return t?" Pace guide: "+r+", today "+t+".":"";}
function kmRoom(s){var st=kmStat(s);return st.n>=2&&st.avg>0&&!(gRun()&&D.goal.d===s)?Math.floor((1.3*st.avg-st.cur)*2)/2:Infinity;}
function runPlan(id,s){s=s||TODAY;var km=runBase(id,s),why="";
  if(gRun()&&gTaper(s)&&D.goal.d!==s){km=Math.max(2,Math.round(km*0.5*2)/2);why="taper";}
  var room=kmRoom(s);if(km>room){km=Math.max(Math.min(km,2),room);why=why||"cap";}
  return {km:km,why:why};}
function runInfo(id){var R=D.focus==="run",rp=runPlan(id),tx=rp.why==="taper"?" Taper week: about half the distance, keep it easy and stay fresh.":(rp.why==="cap"?" Shorter today: your weekly kilometres stay within 30 % of the last weeks.":"");
  var ri=runInfo0(id,R,rp);if(tx&&!(id==="RH"&&gRun()&&D.goal.d===TODAY))ri={h:ri.h,p:ri.p+tx};
  var ph=runPh(TODAY),sx={base:" Season: base – the easy share grows your weekly volume.",build:longMode()?" Season: build – the long run grows.":" Season: build – steady distance, more brisk minutes in the hard run.",tempo:" Season: tempo – the interval form changes each time.",hold:" Season: hold – about 20 % less, same effort."}[ph];
  if(D.focus!=="str"||gRun())ri={h:ri.h,p:ri.p+sx};return ri;}
function runInfo0(id,R,rp){
  if(id==="RH"&&gRun()&&D.goal.d===TODAY) return {h:"Goal day: "+goalName(D.goal),p:"Your test. Warm up with 10 min easy jogging, start calmly and find your pace after the first kilometre. Drink, eat lightly 2–3 h before."};
  if(rp.why&&id!=="RI") return id==="RE"||longMode()?{h:fmtKg(rp.km)+" km "+(id==="RH"?"long, easy":"easy"),p:"Easy enough that you can speak in full sentences."}:{h:fmtKg(rp.km)+" km steady",p:"Steady, not to the limit. 5 min warm-up jog, no strength training afterwards."};
  if(id==="RH"&&longMode()){var ph0=runPh(TODAY);return {h:fmtKg(rp.km)+" km long run",p:"Your long run: easy all the way, you can talk in full sentences. Walk briefly to drink. "+(ph0==="build"?"Rated easy, the next one is 10 % longer":ph0==="base"?"Rated easy, the next one is 0.5 km longer":"It holds its length this season")+" (up to "+fmtKg(longCap(TODAY))+" km, 30 % of your weekly average). No strength training afterwards."+paceHint("easy")};}
  if(id==="RE"&&D.runKm<6&&!R) return {h:"20–30 min easy",p:"Easy enough to talk. Walking breaks are completely fine: e.g. 3 min jog, 1 min walk. Strength training today as well? Then strength first, or keep 3 hours apart."};
  if(id==="RE"){var ek=rp.km;return {h:fmtKg(ek)+" km easy",p:"About "+Math.round(ek*6.5)+" min. Easy enough that you can speak in full sentences."+(R?" At the end 4–6 strides of 20 s: build speed smoothly, walk back.":"")+" Strength training today as well? Then strength first, or keep 3 hours apart."+paceHint("easy")};}
  if(id==="RI"){var fm=riForm(TODAY),n=runPh(TODAY)==="hold"?Math.max(3,Math.round(D.runI*0.8)):D.runI,end=" 10 min cool-down jog. No strength training afterwards.";
    if(fm==="i1")return {h:(2*n)+" × 1 min fast",p:"10 min warm-up jog. Then "+(2*n)+" × 1 min fast, 1 min easy jog in between. Fast means: only single words possible, every minute equally quick."+end+paceHint("i1")};
    if(fm==="i6")return {h:(n>=6?3:2)+" × 6–8 min brisk",p:"10 min warm-up jog. Then "+(n>=6?3:2)+" × 6–8 min brisk with 2 min jogging in between. Brisk means: comfortably hard, short sentences still possible."+end+paceHint("i6")};
    if(fm==="str")return {h:fmtKg(rp.km)+" km easy + strides",p:"Easy run, then 6–8 strides of 20 s: build speed smoothly to fast, walk or jog back fully. Relaxed and tall, never sprinting to the limit."+end};
    return {h:n+" × 3 min fast",p:"10 min warm-up jog. Then "+n+" × 3 min fast with 2 min jogging in between. Fast means: only single words possible, but every rep equally quick."+end+paceHint("i3")};}
  var hk=rp&&rp.km?rp.km:Math.min(D.runKm,HARDMAX);
  return {h:fmtKg(hk)+" km "+(hk<6?"steady":"hard"),p:(hk<6?"Faster than your easy runs, but steady the whole way.":hardPace())+(D.runKm>=HARDMAX?" It stays at "+HARDMAX+" km: when it feels easy, run more of it brisk instead of further.":"")+" 5 min warm-up jog, no strength training afterwards."};}
/* A-029 (U23): the hard-run pace follows the profile: about 45 s/km faster than the recent easy runs, else by feel. */
function hardPace(){var r=D.logs.filter(function(l){return l.id==="RE"&&l.km>0&&l.min>0&&!l.bl;}).slice(-5);if(r.length<2)return "Comfortably hard: only short sentences possible.";
  var p=r.reduce(function(a,l){return a+l.min/l.km;},0)/r.length-0.75;p=Math.max(3,p);return "About "+Math.floor(p)+":"+pad(Math.round((p%1)*60)%60)+"/km, about 45 s per km faster than your easy runs.";}
function vRun(){
  var dy=day(),rr=runRec(),id=dy.run||rr.id,f=dy.fin,ri=runInfo(id);
  var h=back()+'<div class="seg" role="group" aria-label="Run type">'+["RE","RI","RH"].map(function(k){return '<button type="button" class="b'+(id===k?" on":"")+'" data-a="runtype" data-v="'+k+'" aria-pressed="'+(id===k)+'">'+RUNT[k]+'</button>';}).join("")+'</div>';
  var xr=dy.xr&&id==="RE";
  h+='<div class="hero"><span class="eyebrow">'+(xr?"Extra easy run":(id===rr.id?"Recommended":"Your choice"))+'</span><h2>'+esc(ri.h)+'</h2><p>'+esc(ri.p)+'</p>'+(xr?'<p class="c gold xrh">Order: best after your strength training, or a few hours apart from it. Keep it truly easy.</p>':(whyX(rr.why)?'<p class="muted">'+esc(whyX(rr.why))+'</p>':''))+'</div>';
  h+='<details class="blk"><summary><span class="bn">Cool-down</span><span class="bi">5 min after the run · hold each stretch, breathe slowly</span></summary>'+coolItems("run","h").map(function(x,i){return poseRow(x,"rc-"+i,dy);}).join("")+'</details>';
  h+='<div class="card"><div class="sec"><p class="q">After the run</p><div class="inp two"><label>Distance km<input type="number" id="f_km" step="0.01" inputmode="decimal" data-fin="km" value="'+esc(f.km)+'"></label><label>Time<span class="ms"><input type="number" id="f_min" step="1" min="0" inputmode="numeric" aria-label="Minutes" placeholder="min" data-fin="mm" value="'+esc(f.mm!=null?f.mm:msPair(num(f.min))[0])+'"><span>:</span><input type="number" id="f_sec" step="1" min="0" max="59" inputmode="numeric" aria-label="Seconds" placeholder="s" data-fin="ss" value="'+esc(f.ss!=null?f.ss:msPair(num(f.min))[1])+'"></span></label></div>'+
     (num(f.km)>0&&num(f.min)>0?'<p class="tg">Pace '+pace({km:num(f.km),min:num(f.min)})+'</p>':'')+
     ''+impFileBtn("gfile","Import activity file (FIT/ZIP/GPX/TCX)")+''+(f.gmsg?'<p class="muted" role="status">'+esc(f.gmsg)+'</p>':'')+'</div>'+
     '<div class="sec">'+rpeHTML(f)+'<label class="lab" for="f_note">Note (optional)</label><textarea id="f_note" data-fin="note">'+esc(f.note)+'</textarea><button type="button" class="b red wide" data-a="saverun">Log run</button>'+(f.err?'<p class="warn" role="alert">'+esc(f.err)+'</p>':'')+'</div></div>';
  return h;
}
function durOf(v,def){var n=num(v);return n!==null&&n>=5&&n<=900?Math.round(n):def;}
function durHTML(f,def){return '<label class="lab" for="f_dur">Duration min</label><input type="number" id="f_dur" class="dur" inputmode="numeric" step="5" min="5" max="900" data-fin="dur" value="'+esc(f.dur!=null&&f.dur!==""?f.dur:def)+'">';}
/* Other activity (P-4, Extras): hiking, dancing, cycling … with minutes and how hard; counts for the weekly load and the next day. */
function vOther(){var dy=day(),f=dy.fin,nm=f.oan||"";
  return back()+'<div class="hero"><span class="eyebrow">'+esc(W("oa"))+'</span><h2>'+esc(nm||"What did you do?")+'</h2><p>Counts for your weekly load. After a hard one the next day stays free of leg day and hard runs.</p></div>'+
    '<div class="card"><div class="sec"><div class="chips">'+OAS.map(function(x){return '<button type="button" class="chip'+(nm===x?" on":"")+'" data-a="oaname" data-v="'+esc(x)+'" aria-pressed="'+(nm===x)+'">'+esc(x)+'</button>';}).join("")+'</div>'+
    '<label class="lab" for="f_oan">Activity</label><input type="text" id="f_oan" maxlength="40" data-fin="oan" value="'+esc(nm)+'" placeholder="e.g. Climbing">'+durHTML(f,60)+'</div>'+
    '<div class="sec">'+rpeHTML(f)+'<label class="lab" for="f_note">Note (optional)</label><textarea id="f_note" data-fin="note">'+esc(f.note)+'</textarea><button type="button" class="b red wide" data-a="saveoa">Log activity</button>'+(f.err?'<p class="warn" role="alert">'+esc(f.err)+'</p>':'')+'</div></div>';}
function saveOther(){var dy=day();if(needRpe(dy))return;var f=dy.fin,nm=String(f.oan||"").trim().slice(0,40)||NAMES.OA,rk0=rankOf(xpTotal());
  addLog({d:TODAY,id:"OA",t:nm,rpe:f.rpe,min:durOf(f.dur,60),note:(f.note||"").slice(0,300)});afterLog(rk0,[]);finish(dy,true);}
/* A-066: "+ Log own workout" – a session put together freely from catalogue exercises with its sets, for today or a past
   day (never the future). Log id "OW", title = own name or "Own workout", a strength entry (STR/HARD): the plan reads it like
   any planned session (set band and 7-day peaks via l.vs, pause rule via l.ex, leg sessions via l.lg from the logged leg and
   hinge sets ≥ 6, strength yesterday/today, load, records, level, goals, honours, stats). Progression uses the same stores as
   saveTrain (D.ex per <key>#<variant>, D.pr, profile re-rating), with two limits of the doctrine: clean sets raise a stored
   value, a weaker entry never lowers it (no stall either), and a past entry never overwrites a newer stored value
   (D.ex[..].d is the date of the newest value, so "last" means newest by date, not by time of logging). Only catalogue
   exercises (favCatalog); "Other activity" stays the place for sport without exercises. */
var OWMAX=12,OWSMAX=12;
/* A-072: bar exercises take the bar and the added plates in two fields. The stored weight stays the total (progression,
   records, goals, old entries and backups unchanged); the bar weight is kept per exercise name in D.bar (default 20 kg,
   EZ/SZ bar 10 kg). */
var BARX=/barbell|smith|landmine|ez-bar|\bsz\b|t-bar|trap bar/i;
/* barbell lifts whose name does not say "barbell" (Romanian deadlift, good mornings, seal row …), unless the name names other gear */
var BARN=/romanian deadlift|good mornings?|seal row|back squat|front squat|bench press|overhead press|military press|bent-over row|hip thrust|rack pull/i,NOBAR=/dumbbell|kettlebell|single-leg|cable|machine|band|goblet|one-arm/i;
function barEx(it,v){if(!(v>=0&&!!it.opts[v]&&wOn(it,v)&&!it.iso&&!it.test))return false;var n=it.opts[v].n;return BARX.test(n)||(BARN.test(n)&&!NOBAR.test(n));}
function barW(n){var b=D.bar&&own(D.bar,n)?D.bar[n]:null;return typeof b==="number"&&b>=0?b:(/ez-bar|\bsz\b/i.test(n)?10:/trap bar/i.test(n)?25:20);}
/* A-077: "only Bar" means training with the bar alone: the bar is the total (Training and Own workout alike);
   no input at all keeps the target total. The Added placeholder shows target − bar, never below 0. */
function addPh(tw,bw){return tw>0?Math.max(0,tw-(bw||0)):"";}
function barTot(inp,n){var b=num(inp.bar),a=num(inp.add);if(b===null&&a===null)return null;return Math.max(0,(b===null?barW(n):b)+(a===null?0:a));}
/* A-090: weight per set (optional, doctrine proposal of the Captain's wish 01.12.2026). A small link "kg per set" next to
   the kg field gives each set its own kg field, prefilled with the main weight; a set left at (or set back to) the main
   weight follows it, "Same kg for all" switches back. Bar lifts keep one shared bar, each set varies "Added". Saved as
   l.ws[key] (parallel to l.exs[key]) only when the weights differ. w = working weight = the heaviest weight of a set
   actually done (reps > 0); progression (target, stall, records, goal check) reads only the sets at that weight, the
   lighter sets count for the set band. Warm-up sets stay display only. */
var PSMAX=999;
function psNum(x){var v=num(x);return v!==null&&v>=0&&v<=PSMAX?Math.round(v*10)/10:null;}
function psSame(a){return a.every(function(x){return x===a[0];});}
function psWork(reps,ws){var hi=-1,ix=[];reps.forEach(function(r,i){if(r>0&&ws[i]>hi)hi=ws[i];});if(hi<0)hi=Math.max.apply(null,ws);ws.forEach(function(w,i){if(w===hi)ix.push(i);});return {w:hi,ix:ix};}
function psTxt(ws){return ws.map(fmtKg).join("/")+" kg";}
function psMainT(it,v,inp,g){var m;if(barEx(it,v)){m=barTot(inp,it.opts[v].n);if(m===null)m=g.w||0;}else{m=num(inp.w);if(m===null)m=g.w||0;}return Math.round(Math.max(0,Math.min(PSMAX,m))*10)/10;}
function psSetW(it,v,inp,g,i){var m=psMainT(it,v,inp,g);if(barEx(it,v)){var a=psNum((inp.wa||[])[i]);if(a===null)return m;var b=num(inp.bar);return Math.round(Math.min(PSMAX,(b!==null&&b>=0?b:barW(it.opts[v].n))+a)*10)/10;}var e=psNum((inp.ws||[])[i]);return e===null?m:e;}
/* the main weight just changed: every set field not changed on its own follows it */
function psSync(id){var e=(day().inp||{})[id]||{};if(!e.pw)return;var wi=document.querySelector('[data-inp="w"][data-id="'+id+'"]')||document.querySelector('[data-inp="add"][data-id="'+id+'"]');if(!wi)return;var m=wi.value!==""?wi.value:wi.placeholder;
  document.querySelectorAll('[data-psw][data-id="'+id+'"]').forEach(function(x){var A=e[x.dataset.pk]||[],sv=A[+x.dataset.psw];if(sv==null||sv==="")x.value=m;x.dataset.pv=m;});}
function owPsSync(){var o=D._ow;if(!o||!Array.isArray(o.ex))return;document.querySelectorAll("#owf [data-owpw]").forEach(function(e){var i=+e.dataset.owi,x=o.ex[i];if(!x||!x.pw)return;var ad=document.querySelector('#owf [data-owadd][data-owi="'+i+'"]'),m=ad?ad.value:String(x.w||""),A=x[e.dataset.pk]||[],sv=A[+e.dataset.owpw];if(sv==null||sv==="")e.value=m;e.dataset.pv=m;});}
function psEdit(l){if(!l.ws||typeof l.ws!=="object"||!l.exs)return "";var h="";Object.keys(l.ws).forEach(function(k){var w=l.ws[k],s=own(l.exs,k)?l.exs[k]:null;if(!Array.isArray(w)||!Array.isArray(s)||w.length!==s.length)return;
  var n=(own(D.ex,k)&&D.ex[k].n)||(own(D.pr,k)&&D.pr[k].n)||k;h+='<li>'+esc(n)+': '+esc(s.map(function(r,i){return r+" × "+fmtKg(w[i])+" kg";}).join(" · "))+'</li>';});
  return h?'<div class="psed"><p class="lab">Weight per set</p><ul class="gd">'+h+'</ul></div>':'';}
/* A-070: saved Own workout templates (D.owT, ≤ OWTMAX: {nm, ex:[catalogue names]}); a chip opens the form with those
   exercises, each row prefilled from its newest stored value. */
var OWTMAX=12;function owTpls(){return Array.isArray(D.owT)?D.owT:[];}
function owBtn(){var T=owTpls();return '<button type="button" class="b wide owb" data-a="owopen">+ Log own workout</button>'+
  (T.length?'<div class="chips owt" role="group" aria-label="Your templates">'+T.map(function(t,i){return '<button type="button" class="chip" data-a="owtpl" data-i="'+i+'">↻ '+esc(t.nm)+'</button>';}).join("")+'</div>':'')+(D._owOk?'<p class="muted" role="status">'+esc(D._owOk)+'</p>':'');}
function owNew(){return {d:TODAY,nm:"",ex:[],min:"",rpe:0,note:"",pick:false,err:"",at:-1,tpl:false,tk:-1};}
function owSt(){var o=D._ow;if(!o||typeof o!=="object"||!Array.isArray(o.ex))o=D._ow=owNew();return o;}
/* a new row starts from the newest stored value of that exercise: its sets (else the weakest set per planned set) and weight */
function owRow(n,cat){var c=cat[n],it=c.it,v=c.v,pv=own(D.ex,it.k+"#"+v)?D.ex[it.k+"#"+v]:null,k=Math.max(1,Math.min(5,parseInt(String(it.sets),10)||3)),s=[],i;
  if(pv&&pv.s&&pv.s.length)s=pv.s.slice(0,OWSMAX).map(String);else for(i=0;i<k;i++)s.push(pv&&pv.r?String(pv.r):"");
  return {n:n,s:s,w:pv&&pv.w&&wOn(it,v)?String(pv.w):""};}
function owRead(){var o=D._ow;if(!o||!Array.isArray(o.ex)||!document.getElementById("owf"))return;var g=function(id){var e=document.getElementById(id);return e?e.value:null;},v;
  v=g("ow_d");if(v!=null)o.d=v;v=g("ow_nm");if(v!=null)o.nm=v.slice(0,40);v=g("ow_min");if(v!=null)o.min=v;v=g("ow_note");if(v!=null)o.note=v.slice(0,300);var tc=document.getElementById("ow_tpl");if(tc)o.tpl=!!tc.checked;
  document.querySelectorAll("#owf [data-owpw]").forEach(function(e){var x=o.ex[+e.dataset.owi],k=e.dataset.pk;if(!x||(k!=="ws"&&k!=="wa"))return;var A=x[k]||(x[k]=[]),j=+e.dataset.owpw;if(j>=0&&j<20)A[j]=e.value===e.dataset.pv?"":e.value;});
  document.querySelectorAll("#owf [data-ows]").forEach(function(e){var x=o.ex[+e.dataset.owi];if(x&&+e.dataset.ows<x.s.length)x.s[+e.dataset.ows]=e.value;});
  document.querySelectorAll("#owf [data-oww]").forEach(function(e){var x=o.ex[+e.dataset.owi];if(x)x.w=e.value;});
  document.querySelectorAll("#owf [data-owbar]").forEach(function(e){var i=+e.dataset.owi,x=o.ex[i],ad=document.querySelector('#owf [data-owadd][data-owi="'+i+'"]');if(!x)return;
    x.bar=e.value;var t=barTot({bar:e.value,add:ad?ad.value:""},x.n);x.w=t===null?"":String(t);});}
/* the rows that carry at least one set, each with its catalogue item */
function owParse(o,cat){var out=[];(o.ex||[]).forEach(function(x){if(!x||typeof x.n!=="string"||!own(cat,x.n))return;var c=cat[x.n],wo=wOn(c.it,c.v),w=wo?num(x.w):null;w=w!==null&&w>0&&w<=999?Math.round(w*10)/10:0;
  /* A-090: one weight per kept set; a set field left empty (or at the main weight) follows the main weight */
  var s=[],ws=[],isB=barEx(c.it,c.v),bq=num(x.bar),bw=bq!==null&&bq>=0?bq:barW(x.n);(Array.isArray(x.s)?x.s:[]).slice(0,12).forEach(function(sv,j){var a=setsArr([sv]);if(!a.length)return;s.push(a[0]);
    var e=x.pw&&wo?psNum((x[isB?"wa":"ws"]||[])[j]):null;ws.push(e===null?w:Math.round(Math.min(PSMAX,isB?bw+e:e)*10)/10);});if(!s.length)return;
  out.push({c:c,n:x.n,s:s,w:w,bar:x.bar,ws:x.pw&&wo?ws:null});});return out;}
function owSave(){var o=owSt(),cat=favCatalog(),d=String(o.d||"");
  if(!dOK(d)){o.err="Please pick a day.";return false;}
  if(d>TODAY){o.err="That day lies in the future. Pick today or a past day.";return false;}
  var X=owParse(o,cat);if(!X.length){o.err="Log at least one set first.";return false;}
  if([4,6,8,10].indexOf(o.rpe)<0){o.err="Please choose how hard it was.";return false;}
  var rk0=rankOf(xpTotal()),L0=[lvUp(),lvLo()],exl={},exs={},wsO={},vsA=vsZero(),lgN=0,prs=[],wts=[],hold=o.rpe>=10;
  X.forEach(function(x){var it=x.c.it,v=x.c.v,K=it.k+"#"+v,s=x.s,w=x.w,sw=s,mix=!!(x.ws&&!psSame(x.ws));
    /* A-090: mixed weights → working weight = heaviest done; only its sets drive progression and the record */
    if(x.ws&&x.ws.length===s.length){if(mix){var pwk=psWork(s,x.ws);w=pwk.w;sw=pwk.ix.map(function(i){return s[i];});}else w=x.ws[0];}
    var r=Math.min.apply(null,sw),mx=Math.max.apply(null,sw),pv=own(D.ex,K)?D.ex[K]:null;
    /* newest by date wins; clean sets raise (more weight, or more reps at the same weight), never lower */
    if(!(pv&&pv.d&&pv.d>d)&&(!pv||w>(pv.w||0)||(w===(pv.w||0)&&r>(pv.r||0)))){var e={r:r,w:w,d:d,hold:hold,n:x.n,stall:0,s:sw.slice()};if(pv&&pv.lad)e.lad=pv.lad;D.ex[K]=e;}
    exs[K]=s.slice();if(mix)wsO[K]=x.ws.slice();exl[K]=[mx,w];if(barEx(it,v)){var xb=num(x.bar);if(xb!==null&&xb>=0&&xb<=60){D.bar=D.bar||{};D.bar[x.n]=xb;}}
    var sc=w*1000+mx,b=D.pr[K];if(b&&sc>b.sc)prs.push(x.n+": "+mx+(w?" × "+fmtKg(w)+" kg":""));if(!b||sc>b.sc)D.pr[K]={sc:sc,r:mx,w:w,d:d,n:x.n};
    var ptn=itPat(it,v);if(ptn)vsA[ptn]=Math.min(60,vsA[ptn]+s.length);if(ptn==="legs"||ptn==="hinge")lgN+=s.length;
    if((it.k==="fl_h"||it.k==="pl_h")&&v<=4&&r>=it.lo){var sk=it.k==="fl_h"?"flSt":"plSt";if(v>D.profile[sk])D.profile[sk]=v;}
    var pk=PATP[x.n];if(pk&&!(w>0)&&mx>(D.profile[pk]||0))D.profile[pk]=mx;
    if(wOn(it,v)&&w)wts.push(x.n+" "+(mix?psTxt(x.ws):fmtKg(w)+" kg")+" × "+r);});
  var nm=String(o.nm||"").trim().slice(0,40)||NAMES.OW,z=D.logs.length?D.logs[D.logs.length-1].d:"";
  var lg={d:d,id:"OW",t:nm,min:durOf(o.min,MINEST.OW),vs:vsA,vm:VMAP,lg:lgN>=6?1:0,rpe:o.rpe,note:String(o.note||"").slice(0,300),sum:wts.slice(0,4).join(", "),sk:[],ex:exl,exs:exs,pr:prs.length};if(Object.keys(wsO).length)lg.ws=wsO;
  if(o.tpl){var T=owTpls().slice(),tn={nm:nm,ex:X.map(function(x){return x.n;}).slice(0,OWMAX)},ti=-1;T.forEach(function(t,q){if(t.nm===nm)ti=q;});
    if(ti>=0)T[ti]=tn;else T.push(tn);D.owT=T.slice(-OWTMAX);}
  addLog(lg);if(d<z){CWC.k=RHC.k=HSC.k=ODC.k=IDI.k=TDI.k="";lvClr();}WK.key="";
  afterLog(rk0,prs,lg);var L1=[lvUp(),lvLo()],lu=[];if(L1[0]>L0[0])lu.push("Upper "+LVN[L1[0]]);if(L1[1]>L0[1])lu.push("Lower "+LVN[L1[1]]);if(lu.length&&!holdOn("str"))D._toastX=(D._toastX?D._toastX+" ":"")+"Level up: "+lu.join(" · ")+".";
  D._owOk="Logged for "+dLab(d)+": "+nm+"."+(D._toastX?" "+D._toastX:"");D._toastX="";D._ow=null;D._addq="";D.tab="verlauf";return true;}
function owAct(a,t){
  if(a==="owopen"){D._ow=owNew();D._owOk="";D._addq="";D.tab="own";save();render();window.scrollTo(0,0);return;}
  if(a==="owtpl"){var T0=owTpls(),tp=T0[+t.dataset.i];if(!tp)return;var ct=favCatalog(),o0=owNew();o0.nm=tp.nm;o0.tk=+t.dataset.i;o0.tpl=true;
    tp.ex.forEach(function(n){if(own(ct,n)&&o0.ex.length<OWMAX)o0.ex.push(owRow(n,ct));});D._ow=o0;D._owOk="";D._addq="";D.tab="own";save();render();window.scrollTo(0,0);return;}
  if(a==="owtdel"){var o1=owSt(),T1=owTpls().slice();if(o1.tk>=0&&o1.tk<T1.length){T1.splice(o1.tk,1);D.owT=T1;}o1.tk=-1;o1.tpl=false;save();render();return;}
  var o=owSt(),i=+t.dataset.i,x=o.ex[i];owRead();o.err="";o.at=-1;
  if(a==="owpick"){o.pick=true;D._addq="";}
  else if(a==="owshut"){o.pick=false;D._addq="";}
  else if(a==="owx"){var n=t.dataset.n,cat=favCatalog(),j=-1;o.ex.forEach(function(y,q){if(y.n===n)j=q;});
    /* each exercise once: a second add jumps to its row */
    if(j<0&&own(cat,n)&&o.ex.length<OWMAX){o.ex.push(owRow(n,cat));j=o.ex.length-1;}o.pick=false;D._addq="";o.at=j;}
  else if(a==="owset"){if(x&&x.s.length<OWSMAX)x.s.push(x.s.length?x.s[x.s.length-1]:"");o.at=i;}
  else if(a==="owsetrm"){if(x&&x.s.length>1)x.s.pop();o.at=i;}
  else if(a==="owpw"){if(x){if(x.pw){delete x.pw;delete x.ws;delete x.wa;}else x.pw=1;}o.at=i;}
  else if(a==="owrm"){if(x)o.ex.splice(i,1);}
  else if(a==="owrpe"){o.rpe=+t.dataset.v;}
  else if(a==="owcancel"){D._ow=null;D._addq="";D.tab="verlauf";save();render();window.scrollTo(0,0);return;}
  else if(a==="owsave"){if(owSave()){save();render();window.scrollTo(0,0);return;}}
  save();render();
  var r=o.at>=0?document.getElementById("owr-"+o.at):(a==="owpick"?document.getElementById("addp"):(a==="owsave"?document.getElementById("owerr"):null));if(r&&r.scrollIntoView)r.scrollIntoView({block:"center"});
  if(a==="owpick"){var qe=document.getElementById("addq");if(qe)qe.focus({preventScroll:true});}}
/* the picker: groups, search and favourites, every catalogue exercise (whatever was done, at the gym or at home) */
function owPick(o){var gmh=D.loc==="g"&&!kitOn()&&gymOn(),q=(D._addq||"").toLowerCase(),inW={},cat=favCatalog(),G=favGroups(),fv=(D.fav||[]).filter(function(n){return own(cat,n);}).sort();
  o.ex.forEach(function(x){inW[x.n]=1;});if(fv.length)G=[["★ Favourites",fv.map(function(n){return cat[n].it.opts[cat[n].v];})]].concat(G);
  var h='<div class="card addp" id="addp"><div class="sec"><h3>Add exercise</h3><p class="muted">From the catalogue. Each exercise once: picking it again jumps to its row.</p><label class="lab" for="addq">Search</label><input type="search" id="addq" placeholder="e.g. squat, row, plank" value="'+esc(D._addq||"")+'" autocomplete="off">';
  G.forEach(function(g,gi){var vis=g[1].filter(function(x){return !q||x.n.toLowerCase().indexOf(q)>=0;}).length;
    h+='<details class="fvg adg'+(vis?'':' hid')+'"'+(gi<1||q?" open":"")+'><summary>'+esc(g[0])+' <span class="muted fvc">'+vis+'</span></summary><div class="fvlist">'+g[1].map(function(x){var hid=q&&x.n.toLowerCase().indexOf(q)<0,gm=gmh&&!gymOK(x);/* A-086: missing here = grey, still selectable (logged from another gym) */
      return '<button type="button" class="fvrow adr'+(hid?" hid":"")+(inW[x.n]?" on":"")+(gm?" gymiss":"")+'" data-a="owx" data-n="'+esc(x.n)+'"><span class="st" aria-hidden="true">'+(inW[x.n]?"✓":"+")+'</span><span class="fn">'+esc(x.n)+'</span>'+(inW[x.n]?'<span class="gt">In workout</span>':'')+(gm?'<span class="gt">missing here</span>':'')+'</button>';}).join("")+'</div></details>';});
  return h+'<button type="button" class="lnk ctr" data-a="owshut">Close</button></div></div>';}
/* A-074: "Getting started" – one page with everything a new user needs: what the app does, where the data lives, the
   settings, the Extras, what to tap during training, logging and how progress works. Opens once right after the first
   onboarding of a new user (no entries yet) and any time under More. Plain words, no theme wording. */
function vGuide(){var sec=function(t,b){return '<div class="sec"><h3>'+t+'</h3>'+b+'</div>';},ul=function(a){return '<ul class="gd">'+a.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>';};
  var h='<button type="button" class="lnk bk" data-tab="start">← Today</button><div class="hero"><span class="eyebrow">Getting started</span><h2>How this app works</h2><p>Read it once, change anything later under More. You can open this page again from there.</p></div><div class="card guide">';
  h+=sec("1 · What it does",ul(["Every day it suggests one session of about 60–90 min: warm-up first, 5 min of cool-down at the end.","It plans from what you logged: your values, your week, your goal. Log your sets and it adapts.","Today shows the suggestion and your week; tap a day in the week strip to see what is planned."]));
  h+=sec("2 · Your data",ul(["Everything stays on this phone, in this browser. Nothing is sent anywhere.","So make a backup now and then (More → Data). Installed from the home screen? Use only that icon, the browser tab keeps its own data."])+'<button type="button" class="b" data-a="bkfile">Make a backup now</button>');
  h+=sec("3 · Settings",ul(["Focus, emphasis, skills and an optional goal decide what your sessions hold.","Gym or home, your equipment and fixed class days (e.g. kickboxing) shape the plan.","My gyms (More → Training): mark what a studio does not have, and every session uses only what is there.","The theme only changes looks and words."])+themeHTML("g")+'<button type="button" class="b" data-tab="mehr">Open all settings</button>');
  h+=sec("4 · Extras (off unless you switch them on)",ul(["Daily readiness check: tell the app you are tired and the session gets about a third fewer sets.","Weekly rest day, Other activity (classes, hikes), Easy week now.","Train together: share today's session as a text code; your partner gets the same exercises at their own level.","Hold: keep your level with less volume during busy weeks."]));
  h+=sec("5 · During training",ul(["Swap: another form of the same exercise. ⋯ menu: favourite, skip, never suggest, and “I can do this already” for a harder form.","Something hurts? Pick the area and the plan leaves those exercises out.","Limited time keeps the essentials; Field kit plans with what you have with you.","At the gym “Session focus” on the training page asks: Recommended, Legs, Upper body or Full body – your choice holds for today, the reason for the recommendation stands next to it and a hint says when the choice collides with yesterday or tomorrow.","Short on time? “"+esc(NAMES.EX)+"” under Training on Today builds a 30-minute session for upper body, lower body or full body, for today only; “Back to plan” undoes it.","Numbers: “3 × 8–12” = 3 sets of 8 to 12 reps; a tempo like 4-0-2-2 is spelled out; “How?” explains every exercise.","Bar exercises take the bar and the added weight in two fields."]));
  h+=sec("6 · Logging",ul(["Log your sets as you go; the last values are filled in.","+ Log own workout (Chronicle): your own session from the catalogue, today or a past day. Save it as a template to repeat it with one tap.","Other activity: sport without single exercises.","From your watch: in the watch app open the activity, export the original file (.fit, or the .zip it comes in) and open it under More → Watch import or on the run screen. You confirm each entry first; nothing leaves this phone."]));
  h+=sec("7 · Progress",ul(["Reach the top of the range in every set and the weight or the form goes up.","Blocks of 6 training weeks change the accent; the 6th week is lighter with a test.","A step back only comes after a real break of a movement, not when one exercise rests while others train the same muscles.","Levels on two axes, upper and lower body, grow with your training weeks."]));
  return h+'<button type="button" class="b red wide" data-tab="start">Start</button></div>';}
function vOwn(){var o=owSt(),cat=favCatalog(),h='<button type="button" class="lnk bk" data-tab="verlauf">← '+esc(W("chron"))+'</button>';
  h+='<div class="hero"><span class="eyebrow">Own workout</span><h2>'+esc(String(o.nm||"").trim()||"Log own workout")+'</h2><p>Put it together from the catalogue and log your sets. It counts like a planned session: targets, records, level and the plan ahead. Sport without exercises goes to Other activity.</p></div>';
  h+='<div id="owf"><div class="card"><div class="sec"><div class="grid2"><label for="ow_d">Day</label><input type="date" id="ow_d" data-ow="d" max="'+TODAY+'" value="'+esc(o.d||TODAY)+'">'+
    '<label for="ow_nm">Name (optional)</label><input type="text" id="ow_nm" data-ow="nm" maxlength="40" placeholder="'+esc(NAMES.OW)+'" value="'+esc(o.nm||"")+'"></div><label class="chk owtc"><input type="checkbox" id="ow_tpl" data-ow="tpl"'+(o.tpl?' checked':'')+'> Save as template (repeat it later with one tap)</label>'+(o.tk>=0?'<button type="button" class="lnk" data-a="owtdel">✕ Delete this template</button>':'')+'</div>';
  h+='<div class="sec"><h3>Exercises</h3>'+(o.ex.length?'':'<p class="muted">No exercise yet.</p>');
  o.ex.forEach(function(x,i){var c=own(cat,x.n)?cat[x.n]:null;if(!c){h+='<div class="owx" id="owr-'+i+'"><b>'+esc(x.n)+'</b><p class="muted">Not in the catalogue of this version.</p><button type="button" class="lnk" data-a="owrm" data-i="'+i+'">✕ Remove</button></div>';return;}
    var it=c.it,v=c.v,isS=it.unit==="s"||/^s\b/.test(it.unit||""),pv=own(D.ex,it.k+"#"+v)?D.ex[it.k+"#"+v]:null,lt=lastTxt(it,v,pv);
    h+='<div class="owx'+(o.at===i?" on":"")+'" id="owr-'+i+'"><b>'+esc(x.n)+'</b><span class="muted"> · '+esc(it.lo+"–"+it.hi+" "+it.unit)+(lt?' · last: '+esc(lt):'')+'</span><div class="inp">';
    if(barEx(it,v)){var ob=x.bar!=null&&x.bar!==""?x.bar:barW(x.n),ow=num(x.w),oa=ow===null?"":Math.max(0,ow-(num(ob)||0));
      h+='<div class="barp"><label>Bar kg<input type="number" step="0.5" min="0" inputmode="decimal" data-ow="bar" data-owi="'+i+'" data-owbar="1" value="'+esc(ob)+'"></label><label>Added kg<input type="number" step="0.5" min="0" inputmode="decimal" data-ow="add" data-owi="'+i+'" data-owadd="1" value="'+esc(oa)+'"></label></div>';}
    else if(wOn(it,v))h+='<label>kg<input type="number" step="0.5" inputmode="decimal" data-ow="w" data-owi="'+i+'" data-oww="1" value="'+esc(x.w)+'"></label>';
    var opk=wOn(it,v),opw=opk&&!!x.pw,obk=barEx(it,v)?"wa":"ws",om=opw?String(obk==="wa"?oa:(x.w||"")):"";
    x.s.forEach(function(sv,j){var pe=opw?(x[obk]||[])[j]:null;h+='<label>'+(j+1)+'.<input type="number" inputmode="numeric" data-ow="s" data-owi="'+i+'" data-ows="'+j+'" value="'+esc(sv)+'" placeholder="'+esc(String(it.lo))+'" aria-label="'+esc(x.n)+' set '+(j+1)+(isS?" seconds":" "+it.unit)+'">'+
      (opw?'<input type="number" step="0.5" min="0" inputmode="decimal" class="psw" data-ow="pw" data-owi="'+i+'" data-owpw="'+j+'" data-pk="'+obk+'" data-pv="'+esc(om)+'" value="'+esc(pe!=null&&pe!==""?pe:om)+'" aria-label="'+esc(x.n)+' set '+(j+1)+(obk==="wa"?" added kg":" kg")+'">':'')+'</label>';});
    h+='</div>'+(opw?'<p class="muted psl">Each set: reps, then '+(obk==="wa"?'added kg':'kg')+'</p>':'')+'<div class="row owr"><button type="button" class="lnk" data-a="owset" data-i="'+i+'">+ Set</button>'+(opk?'<button type="button" class="lnk psk'+(opw?' on':'')+'" data-a="owpw" data-i="'+i+'">'+(opw?'Same kg for all':'kg per set')+'</button>':'')+(x.s.length>1?'<button type="button" class="lnk" data-a="owsetrm" data-i="'+i+'">− Set</button>':'')+'<button type="button" class="lnk" data-a="owrm" data-i="'+i+'">✕ Remove</button></div></div>';});
  h+=(o.pick?'':(o.ex.length<OWMAX?'<button type="button" class="b wide addb" data-a="owpick">+ Add exercise</button>':'<p class="muted">At most '+OWMAX+' exercises.</p>'))+'</div></div>'+(o.pick?owPick(o):'');
  h+='<div class="card"><div class="sec"><label class="lab" for="ow_min">Duration min</label><input type="number" id="ow_min" class="dur" inputmode="numeric" step="5" min="5" max="900" data-ow="min" value="'+esc(o.min)+'" placeholder="'+MINEST.OW+'">'+
    '<p class="q" id="owrq">'+W("battle")+'</p><div class="seg" role="group" aria-labelledby="owrq">'+[[4,"Easy"],[6,"Fine"],[8,"Hard"],[10,"At the limit"]].map(function(r){return '<button type="button" class="b'+(o.rpe===r[0]?" on":"")+'" data-a="owrpe" data-v="'+r[0]+'" aria-pressed="'+(o.rpe===r[0])+'">'+r[1]+'</button>';}).join("")+'</div>'+
    '<label class="lab" for="ow_note">Note (optional)</label><textarea id="ow_note" data-ow="note" maxlength="300">'+esc(o.note||"")+'</textarea>'+
    '<button type="button" class="b red wide" data-a="owsave">Log own workout</button>'+(o.err?'<p class="warn" id="owerr" role="alert">'+esc(o.err)+'</p>':'')+'<button type="button" class="lnk ctr" data-a="owcancel">Cancel</button></div></div></div>';
  return h;}
function vKick(){
  var dy=day(),f=dy.fin,c=ctx(TODAY);
  return back()+'<div class="hero"><span class="eyebrow">'+esc(W("kday"))+'</span><h2>Kickboxing</h2><p>No handstand today, wrists and shoulders get enough work.</p></div>'+blockHTML(KM_PRE,0,"KI",dy,"h",c,true)+blockHTML(KMPOST(),1,"KI",dy,"h",c,false)+
    '<div class="card"><div class="sec">'+durHTML(f,90)+'</div><div class="sec">'+rpeHTML(f)+'<label class="lab" for="f_note">Note (optional)</label><textarea id="f_note" data-fin="note">'+esc(f.note)+'</textarea><button type="button" class="b red wide" data-a="savekick">Log kickboxing</button>'+(f.err?'<p class="warn" role="alert">'+esc(f.err)+'</p>':'')+'</div></div>';
}
