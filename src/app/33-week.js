/* A-100: the week preview simulation (A-015) – its state WK and the strip words WKSYM/WKS/WDN stay with the views in 52-views.js. */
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
      if(i===0&&td.length){var l=td[td.length-1];e={id:l.id,done:1,leg:legLog(l)};if(isRun(l)&&l.km>0)e.km=l.km;}
      else if(pauseOn(s)){e={id:"RS",pause:1,why:"Training paused."};}
      else if(i===0&&dy.ex&&own(EXA,dy.ex)){var xl=wkLog("EX",s,c);xl.lg=dy.ex!=="u"?1:0;xl.xa=dy.ex;addLog(xl);e={id:"EX",why:"",leg:!!xl.lg,min:xl._min,goal:xl._goal,vs:xl.vs};delete xl._min;delete xl._goal;}
      else if(i===0&&foDay(dy)){var fid=foId(dy.fo,s),fl=wkLog(fid,s,c);addLog(fl);e={id:fid,why:"",fo:dy.fo,leg:legLog(fl),min:fl._min,goal:fl._goal,vs:fl.vs};delete fl._min;delete fl._goal;}/* A-088: today's own focus choice */
      else{var r=recAll(s,i===0&&dy.noKick),id=r.id;
        if(r.btn==="train"&&id!=="RS")id=recTrain(s,D.loc,i===0&&dy.noKick).id;
        else if(r.btn==="train"&&D.loc==="h")id=recTrain(s,"h",i===0&&dy.noKick).id;
        var lg=wkLog(id,s,c);addLog(lg);
        e={id:id,why:r.why,leg:legLog(lg),min:lg._min,goal:lg._goal,vs:lg.vs};if(isRun(lg))e.km=lg.km;delete lg._min;delete lg._goal;}/* A-109 (I-91): the run distance planned for that day */
      e.d=s;e.name=e.pause?W("paused"):NAMES[e.id];e.kick=isKick(s);e.dl=dlWk(s,c);e.run=e.id==="RE"||e.id==="RH"||e.id==="RI";e.rest=e.id==="RS";out.push(e);}
  }finally{D=D0;TODAY=T0;WK.sim=false;if(typeof SV!=="undefined"&&SV){ODC=SV[0];CWC=SV[1];RHC=SV[2];IDI=SV[3];TDI=SV[4];}updNames();}
  WK.key=k;WK.plan=out;return out;}
/* A-107 (M-1 of A-091): the week preview shows the kind of session only, no minutes. Its builds may differ from the
   training page's by a few minutes (fixed leg reserve instead of the look-ahead), so only Today's card and the training
   page name a length. Planning is untouched: weekPlan keeps e.min, only this display text drops it. */
var WKMRX=/\d\s*(?:min|minutes?)\b|≈/i;
function wkNoMin(t){t=String(t||"").replace(/^\s*\d+(?:[–-]\d+)?\s*(?:min|minutes?)\b\s*:\s*/i,"");if(t)t=t.charAt(0).toUpperCase()+t.slice(1);
  var p=t.split(". "),o=[];p.forEach(function(x,i){var y=i<p.length-1?x+".":x;if(y&&!WKMRX.test(y))o.push(y);});return o.join(" ");}
function wkFirst(t){var g=wkNoMin(t).split(". ")[0];return g?(/[.!?]$/.test(g)?g:g+"."):"";}
function wkInfo(e){var nm=String(e.name||"").replace(/\s*·\s*\d+\s*min\b.*$/,"");
  if(e.run){var ri=runInfo(e.id),h=ri.h,kd=e.id==="RE"?"easy":e.id==="RI"?"intervals":(longMode()?"long run":"hard");
    /* A-109 (I-91): the distance comes from this day's plan entry (e.km, planned in the simulation on that day), never from today's runPlan */
    if(e.km>0)h=fmtKg(e.km)+" km "+kd;else if(WKMRX.test(h))h=kd.charAt(0).toUpperCase()+kd.slice(1);return {name:nm,goal:wkFirst(ri.p),dur:h};}
  if(e.id==="KI")return {name:nm,goal:"Your class, with mobility before and after.",dur:"class + mobility"};
  return {name:nm,goal:wkNoMin(e.goal),dur:""};}
