function blockSec(b,c,id){if(b.warm)return (b.min||8)*60;if(b.cool)return 300;
  var its=b.items.filter(function(it){return curVar(it,LOC())>=0;});if(!its.length)return 0;var wu=0,inf=String(b.info||"");
  its.forEach(function(it){var x=wuSets(it,curVar(it,LOC()));if(x)wu+=x.length*60;});
  var m=inf.match(/^(\d+) min/)||inf.match(/for (\d+) minutes/);if(m)return +m[1]*60+wu;
  /* A-035: anchor set by set with full rest, the companions after it back to back (rest after each round). */
  if(b.ser){var ts=0,cp=0,cr=0;its.forEach(function(it){var n=setsOf(it,b,c,id);if(it.anc){ts+=n*(40+(b.ancR||ANCREST));return;}cp+=n*45;cr=Math.max(cr,n);});return ts+cp+cr*(b.rest||0)+wu;}
  if(b.rounds){var R=rounds(b,c,id);return R*its.length*45+R*(b.rest||0)+wu;}
  var t=0;its.forEach(function(it){if(it.iso){var q=isoQ(it.iso,D.profile[it.iso]);t+=q.n*(q.h+(b.rest||60));return;}if(it.test){t+=180;return;}
    var n=it.f?fSets(it.f):setsOf(it,b,c,id);t+=n*(40+(b.rest||0));});
  return t+wu;}
function estMin(s,c,id){var t=0;s.blocks.forEach(function(b){t+=blockSec(b,c,id);});if(s.ab)t+=(s.ab.rounds/2+1)*60;return Math.round(t/60);}
/* A-114 (D-19, D-20; Captain 04.12.2026): a strength session is built from the bottom up out of the week's budget per
   pattern. The unit only says which patterns are due today (its template is the pool and the order); no fixed set or round
   count of the template counts. Order: warm-up → Always include (own sets, never cut, they count) → skill/trial/test →
   goal anchor → emphasis anchor → per pattern pool exercises with 2 sets each while today's share holds → extras from the
   emphasis pool → one set or round more in turn up to the share → cool-down 5 min. Around 90 min (D-20, a rough target)
   no further work is added; nothing that is in is ever taken out for the clock. There is no other cut. */
var DURMAX=90,DURMIN=45,BANDIDS={KA:1,KB:1,KC:1,CH:1,HO:1};
function isFavIt(it){var v=curVar(it,LOC());return v>=0&&(D.fav||[]).indexOf(it.opts[v].n)>=0;}
/* A-047: a tired day is designed as the normal session first (frozen in b.tr), then tiredCut() takes one set per exercise
   away (A-112). Hold strength uses the same cut. A taper session keeps its taper. */
function design(s,id,c){if((rdDay()!==3&&!holdOn("str"))||!BANDIDS[id])return design0(s,id,c);
  RD2=true;try{s=design0(s,id,c);s.blocks.forEach(function(b){if(b.rounds&&b.tr==null&&!b.warm&&!b.cool)b.tr=rounds(b,c,id);});}finally{RD2=false;}
  if(!NOCUT&&!s.taper&&tiredCut(s,c,id))s.min=estMin(s,c,id);return s;}
/* A-097: test switch (only through the test hook): the session a Tired or Hold day is cut from, without the cut */
var NOCUT=false;
/* A-114: test switch (only through the test hook): the unit's whole pool as planned before the budget build – for the tests
   of the steps before it (planDedup, rotation, filters) */
var NOBUD=false;
/* A-114: what today may add per pattern. rest = band upper limit − every logged set of the last 6 days (today's own logs
   left out, so a logged session does not shrink afterwards); share = rest spread over the sessions of that pattern still
   to come this training week, today included. The sessions to come are read from the rhythm of the last 28 days (sessions
   with ≥ 2 sets of the pattern per week; 3 without history) – the week preview itself builds sessions through S() and
   cannot be asked from inside a build. A deload week or the first sessions after a comeback take 0.6 of the share. */
/* [Q71] (docs/longterm-concept.md, time-efficient design): 2–3 sets per exercise in its own rep range – an exercise or a
   circuit grows to 3 sets (rounds) at most; the share beyond that stays unused today. */
var SETMAX=3;
var PATN2={pull:"Pull",push:"Push",legs:"Legs",hinge:"Glutes & hamstrings",core:"Core"};
function dayShare(id,c){var t=vsZero();
  D.logs.forEach(function(l){if(!STR[l.id]||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>6)return;var v=logVs(l);if(!v)return;VPAT.forEach(function(p){t[p]+=v[p]||0;});});
  var u=pgU(t),f=(dlWk(TODAY,c)||cbInfo(TODAY).low)?0.6:1,nd=diff(TODAY,addD(blkStart(TODAY),6)),fr=vsZero(),first="",out={_u:u,_rest:{},_n:{}};
  if(nd<0||nd>6)nd=0;
  D.logs.forEach(function(l){if(!STR[l.id]||l.bl)return;if(!first||l.d<first)first=l.d;var x=diff(l.d,TODAY);if(x<1||x>28)return;var v=logVs(l);if(v)VPAT.forEach(function(p){if((v[p]||0)>=2)fr[p]++;});});
  var hd=first?Math.min(28,diff(first,TODAY)):0,hist=hd>=14,w0d=D.focus==="run"?2:3;
  /* legs twice per training week (A-009): legs and hinge keep sets for the leg sessions the week still needs */
  var wk0=blkStart(TODAY),lw=D.logs.filter(function(l){return STR[l.id]&&!l.bl&&l.d>=wk0&&l.d<TODAY&&legLog(l);}).length,lneed=Math.min(nd+1,Math.max(1,2-lw));
  VPAT.forEach(function(p){var rest=Math.max(0,vBand(p)[1]-u[p]),w=hist?fr[p]*7/hd:w0d,n=1+Math.min(nd,Math.round(nd*w/7));if(p==="legs"||p==="hinge")n=Math.max(n,lneed,w>=2?2:1);
    out._rest[p]=rest;out._n[p]=n;out[p]=Math.floor(Math.ceil(rest/n)*f);});
  /* the focus Legs (A-088) asks for a leg session today as well */
  out._leg=lw<2||FOC==="l";return out;}
/* A-114: the bottom-up build of a band unit (KA/KB/KC/CH/HO). Units: an exercise of a set-by-set block, a circuit (its
   rounds), an exercise of the emphasis block (each its own sets), a block of pattern-free work (2 sets). Kept as they are
   and counted: warm-up, cool-down, Always include, goal anchor, skill/muscle-up/handstand/long skill blocks, the trial,
   tests, fixed load items, rehab, additions. D-21 (Captain 05.12.2026): the emphasis anchor stands outside the budget like
   Always include – in every session whose emphasis block carries it, with its own sets (at least 2), counted in the week.
   A unit only comes in while every pattern it trains has the sets left. */
function bbFixed(b){return b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.rehab||b.fav;}
function bbKeep(it){return it.gx||it.test||it.fp||it.anc||isFavIt(it);}
function bbWork(it){return it.k&&!it.f&&!it.iso&&!it.test&&!it.fp&&!it.gx&&curVar(it,LOC())>=0;}
function budgetBuild(X){var s=X.s,c=X.c,id=X.id,est=X.est,sh=X.share=dayShare(id,c),U=[],B=[],ab0=s.ab;
  /* D-21: the anchor keeps its own sets (the block's rounds as planned, at least 2) */
  var ANC=[];s.blocks.forEach(function(b){if(b.lowb&&!bbFixed(b))b.items.forEach(function(it){if(it.anc&&curVar(it,LOC())>=0){it.ts=Math.max(2,setsOf(it,b,c,id));ANC.push({b:b,it:it});}});});
  s.blocks.forEach(function(b,bi){if(bbFixed(b))return;var all=b.items.slice(),keep=all.filter(bbKeep),pw=all.filter(function(it){return !bbKeep(it)&&bbWork(it)&&itPat(it);});
    var pr=b.acc?4:(b.legs?1:(b.p>=3?3:(b.p===2?2:1)));B.push({b:b,all:all,keep:keep,on:keep.length>0});
    var bx=B[B.length-1];
    if(!pw.length){var fr=all.filter(function(it){return !bbKeep(it)&&bbWork(it);});if(fr.length)U.push({x:bx,its:fr,pool:fr,free:1,pr:pr+0.5,i:bi,r:!!b.rounds&&!b.lowb});else B.pop();return;}
    if(b.lowb)pw.forEach(function(it,q){U.push({x:bx,its:[it],pool:[it],pr:it.anc?0:0.8,i:bi+q/100,max:it.ts});});
    else if(b.rounds)U.push({x:bx,its:pw,pool:pw,r:1,pr:pr,i:bi,max:b.tr});
    else pw.forEach(function(it,q){U.push({x:bx,its:[it],pool:[it],pr:pr,i:bi+q/100,max:it.ts});});});
  /* a training week that still needs a leg session (A-009: ≥ 2, a session counts with ≥ 6 leg and hinge sets): the leg work of
     today's unit comes first and today takes up to 6 of those sets out of what the week has left (never over its rest) */
  var legU=U.filter(function(u){return !u.free&&u.its.every(function(it){var p=itPat(it);return p==="legs"||p==="hinge";});});
  if(sh._leg&&legU.length){legU.forEach(function(u){u.pr-=0.5;u.leg=1;});var fpl=0;s.blocks.forEach(function(b){b.items.forEach(function(it){if((it.fp==='legs'||it.fp==='hinge')&&curVar(it,LOC())>=0)fpl+=it.fv||1;});});var gap=6+fpl-sh.legs-sh.hinge;
    ["legs","hinge"].sort(function(a,b){return (sh._rest[b]-sh[b])-(sh._rest[a]-sh[a]);}).forEach(function(p){if(gap<=0)return;var add=Math.min(gap,sh._rest[p]-sh[p]);if(add>0){sh[p]+=add;gap-=add;}});}
  /* the patterns of the day: what the unit's pool (after focus and filters) trains – extras never bring another one */
  var DP={};U.forEach(function(u){u.its.forEach(function(it){var p=itPat(it);if(p)DP[p]=1;});});s.blocks.forEach(function(b){if(bbFixed(b)&&!b.warm&&!b.cool)b.items.forEach(function(it){var p=itPat(it)||it.fp;if(p)DP[p]=1;});});
  s.share={};VPAT.forEach(function(p){s.share[p]=sh[p];});
  U.sort(function(a,b){return a.pr-b.pr||a.i-b.i;});
  /* start from nothing: only what is kept stands, every unit has 0 sets */
  var ON=[];function sync(){B.forEach(function(x){var b=x.b,on=x.on||ON.some(function(u){return u.x===x;});
      b.items=on?x.all.filter(function(it){if(bbKeep(it))return true;var u=ON.filter(function(u){return u.x===x&&u.its.indexOf(it)>=0;})[0];if(u)return true;
        return !U.some(function(u){return u.x===x&&u.pool.indexOf(it)>=0;});}):[];});}
  function setN(u,n){if(u.r)u.x.b.tr=n;else u.its.forEach(function(it){it.ts=n;});if(u.x.b.lowb){var m=0;u.x.b.items.forEach(function(it){if(it.ts>m)m=it.ts;});u.x.b.tr=Math.max(m,n);}}
  function curN(u){return u.n||0;}
  s.ab=null;U.forEach(function(u){delete u.x.b.tr;u.its.forEach(function(it){delete it.ts;});});
  B.forEach(function(x){if(x.on&&x.b.rounds&&!x.b.lowb)x.b.tr=2;});sync();
  function used(){return volSets(s,c,id);}
  /* a leg unit of a week that still needs its leg session may draw from the week's rest until today holds 6 leg sets */
  function left(v,u,lm0){var o={},lm=u&&u.leg&&sh._leg&&(lm0!=null?lm0:legSets(s,c,id)<6);VPAT.forEach(function(p){o[p]=(lm&&(p==="legs"||p==="hinge")?sh._rest[p]:sh[p])-v[p];});return o;}
  function cnt(u){var n={};if(u.free)return n;u.its.forEach(function(it){var p=itPat(it);n[p]=(n[p]||0)+1;});return n;}
  var full=false;
  /* floors: 2 sets (or rounds) per unit in priority order, the items of a circuit whose pattern lacks the sets stay out */
  function floor(u){if(full)return;var lm0=legSets(s,c,id)<6,L=left(used(),u,lm0),n=cnt(u),its=u.its;
    if(!u.free){var k={};its=u.its.filter(function(it){var p=itPat(it),a=Math.floor(L[p]/2);k[p]=(k[p]||0)+1;return k[p]<=a;});if(!its.length)return;}
    var all=u.its;u.its=its;n=cnt(u);ON.push(u);var cap=u.max!=null?Math.min(2,u.max):2;u.n=cap;sync();setN(u,cap);
    while(est()>DURMAX&&u.r&&u.its.length>1){u.its=u.its.slice(0,-1);n=cnt(u);sync();}
    if(est()>DURMAX){ON.pop();u.its=all;delete u.n;if(u.r)delete u.x.b.tr;else all.forEach(function(it){delete it.ts;});sync();full=true;return;}
    if(!u.free){var L2=left(used(),u,lm0);if(VPAT.some(function(p){return L2[p]<0&&(n[p]||0)>0;})){ON.pop();u.its=all;delete u.n;if(u.r)delete u.x.b.tr;else all.forEach(function(it){delete it.ts;});sync();}}
    else if(!u.r)u.its.forEach(function(it){it.ts=cap;});}
  /* a leg unit of a week that still needs its leg session grows to 6 leg sets before the next unit comes in */
  function legGrow(){for(var g=0;g<12&&!full&&legSets(s,c,id)<6;g++){var best=null;ON.forEach(function(u){if(!u.leg||curN(u)>=(u.max!=null?Math.min(u.max,SETMAX):SETMAX))return;var n=cnt(u),L=left(used(),u,true);
        if(!VPAT.every(function(p){return !(n[p]>0)||L[p]>=n[p];}))return;if(!best||curN(u)<curN(best))best=u;});if(!best)return;
      var o=curN(best);best.n=o+1;setN(best,o+1);if(est()>DURMAX){best.n=o;setN(best,o);full=true;}}}
  U.forEach(function(u){if(!u.free){floor(u);if(u.leg&&sh._leg)legGrow();}});
  /* the Core Blitz counts for core like any work: full, compact or not today */
  if(ab0&&!full){var L=left(used()),fs=blitzSets(ab0);if(!ab0.mini&&L.core<fs){ab0.rounds=4;ab0.mini=true;fs=blitzSets(ab0);}if(L.core>=fs){s.ab=ab0;if(est()>DURMAX)s.ab=null;}}
  /* extras from the emphasis pool for an emphasis pattern that still has sets left */
  var lbx=null;s.blocks.forEach(function(b){if(b.lowb&&b.more&&b.more.length&&!b.oa&&!lbx)lbx=b;});
  var exP=(EMPAT[emph()]||[]).slice();if(sh._leg&&legSets(s,c,id)<6)["legs","hinge"].forEach(function(p){if(exP.indexOf(p)<0)exP.push(p);});
  exP=exP.filter(function(p){return DP[p]||(sh._leg&&FOC!=="u"&&(p==="legs"||p==="hinge"));});
  if(lbx&&!full)exP.forEach(function(p){for(var g=0;g<3&&!full;g++){if(left(used())[p]<2)return;var j=-1;lbx.more.some(function(m,q){if(itPat(m)===p&&curVar(m,LOC())>=0&&!sesHas(s,m)){j=q;return true;}});if(j<0)return;
      var m0=lbx.more[j],x=B.filter(function(y){return y.b===lbx;})[0];if(!x)return;lbx.more.splice(j,1);x.all.push(m0);var u={x:x,its:[m0],pool:[m0],pr:0.9,i:99,n:2};U.push(u);ON.push(u);sync();setN(u,2);
      if(est()>DURMAX||left(used())[p]<0){ON.pop();U.pop();x.all.pop();lbx.more.splice(j,0,m0);delete m0.ts;sync();full=est()>DURMAX;return;}}});
  /* one more set or round in turn, while every pattern of the unit has the sets left and the estimate stays under 90 min */
  var ch=true;while(ch&&!full){ch=false;ON.slice().sort(function(a,b){return a.pr-b.pr||a.i-b.i;}).forEach(function(u){if(full||u.free)return;var n=cnt(u),L=left(used(),u);
      if(curN(u)>=(u.max!=null?Math.min(u.max,SETMAX):SETMAX))return;if(!VPAT.every(function(p){return !(n[p]>0)||L[p]>=n[p];}))return;
      var o=curN(u);u.n=o+1;setN(u,o+1);if(est()>DURMAX){u.n=o;setN(u,o);full=true;return;}ch=true;});}
  /* (the pattern furthest under its band lower limit over the 7 days first) */
  /* a pattern whose share is still open once every exercise of it stands at 3 sets: more exercises of that pattern from the
     catalogue (the same search as the replacements: available here, pain-free, not on the Never list, nothing twice), 2–3 sets */
  var xb=null,cat0=null,v9=used();VPAT.slice().sort(function(a,b){return (sh._u[a]+v9[a]-vBand(a)[0])-(sh._u[b]+v9[b]-vBand(b)[0]);}).forEach(function(p){if(!DP[p]||(FOC&&FOPAT[FOC]&&FOPAT[FOC].indexOf(p)<0&&p!=="core"))return;for(var g=0;g<3&&!full;g++){if(left(used())[p]<2)return;cat0=cat0||favCatalog();
      var x=repCat(cat0,PGRP[p],LOC(),{ok:function(y){if(itPat(y.it,y.v)!==p)return false;var t=repTake(y);return !sesHas(s,t)&&!(xb&&xb.items.some(function(z){return z.opts[z.fx].n===y.it.opts[y.v].n;}));}});if(!x)return;
      var it=repTake(x);it.pex=1;it.ts=2;if(!xb){xb={name:"More from your week",info:"Sets your week still holds for this movement · 60 s rest",p:2,rest:60,pex:1,bi:84,tgb:"s|60|0||s",items:[]};var ci=s.blocks.length;s.blocks.forEach(function(b,i){if(b.cool&&ci===s.blocks.length)ci=i;});s.blocks.splice(ci,0,xb);}
      xb.items.push(it);if(est()>DURMAX||left(used())[p]<0){xb.items.pop();if(!xb.items.length){s.blocks.splice(s.blocks.indexOf(xb),1);xb=null;}full=est()>DURMAX;return;}
      if(left(used())[p]>=1){it.ts=3;if(est()>DURMAX||left(used())[p]<0)it.ts=2;}}});
  /* pattern-free work (shoulder care, forearms, prehab, calves …) comes in last, with 2 sets, while there is time */
  U.forEach(function(u){if(u.free)floor(u);});
  B.forEach(function(x){if(x.b.rounds&&!x.b.lowb&&x.b.tr==null)x.b.tr=2;if(!x.b.rounds)x.b.items.forEach(function(it){if(bbWork(it)&&it.ts==null&&!U.some(function(u){return u.pool.indexOf(it)>=0;}))it.ts=2;});});
  ANC.forEach(function(a){if(a.b.items.indexOf(a.it)>=0)a.b.tr=Math.max(a.b.tr||0,a.it.ts);});
  s.blocks=s.blocks.filter(function(b){return bbFixed(b)||b.items.length;});
  ["legs","hinge"].forEach(function(p){var v0=used()[p];if(v0>s.share[p])s.share[p]=v0;});
  /* one line per session: the pattern with the most sets today and where its week stands */
  var v=used(),bp="";VPAT.forEach(function(p){if(v[p]>0&&(!bp||v[p]>v[bp]))bp=p;});
  s.why=bp?PATN2[bp]+": "+(sh._u[bp]+v[bp])+" of "+vBand(bp)[1]+" sets this week":"";
  s.min=est();}
/* Taper week before a goal date (P-2): same exercises and loads, about half the working sets (taken evenly, from the end
     of the session first; every exercise keeps at least 1 set). Frequency stays, nothing is added. */
function dzTaper(X){var s=X.s,c=X.c,id=X.id,est=X.est;
    var U=[];s.blocks.forEach(function(b){if(b.warm||b.cool)return;var its=b.items.filter(function(it){return it.k&&!it.f&&!it.iso&&!it.test&&curVar(it,LOC())>=0;});if(!its.length)return;
      if(b.rounds)U.push({b:b,n:its.length,r:1});else its.forEach(function(it){U.push({b:b,it:it,n:1});});});
    var cur=function(u){return u.r?rounds(u.b,c,id):setsOf(u.it,u.b,c,id);},tot=0;U.forEach(function(u){tot+=cur(u)*u.n;});
    var tg=Math.round(tot*0.5),fl=Math.ceil(tot*0.4),ch=true;
    while(tot>tg&&ch){ch=false;for(var q=U.length-1;q>=0&&tot>tg;q--){var u=U[q],v=cur(u);if(v>1&&tot-u.n>=fl){if(u.r)u.b.tr=v-1;else u.it.ts=v-1;tot-=u.n;ch=true;}}}
    s.taper=1;s.min=est();}
function design0(s,id,c){s.ab=absFor(id);
  var X={s:s,c:c,id:id,est:function(){return estMin(s,c,id);},share:null},est=X.est;
  if(BANDIDS[id]&&!NOBUD)budgetBuild(X);else s.min=est();
  if(gTaper())dzTaper(X);
  return s;}
/* Skill Trial (P-3): test items for the goal and the active skills (values go into the profile and the log's tv), with a
   lower/glute emphasis also a lower-body test: max clean reps of the anchor exercise at its working weight (tv.lb). */
/* Beginners without a pull-up (A-024) test a fitting earlier stage instead of "0 reps": a dead hang in seconds (into the
   profile's hang) while it is under 30 s, then a slow negative pull-up in seconds (only into tv.neg, like the lower-body test). */
function pullTest(){if((D.profile.pull||0)>0)return T("pull","reps",["Clean pull-ups"]);
  if((D.profile.hang||0)<30){var t=T("hang","s",["Dead hang"]);t.c="Hang from the bar, arms straight, shoulders active. Stop when the grip opens.";t.pre=1;return t;}
  return {test:"neg",tvo:1,pre:1,unit:"s",opts:[{n:"Negative pull-ups",req:"",w:false}],c:"Jump to the top, chin over the bar, lower as slowly as you can. Count the seconds until the arms are straight."};}
function trialItems(){var sk=D.skills,g=D.goal&&GOALS[D.goal.k]?D.goal.k:"",out=[pullTest()];
  if(sk.mu||g==="mu"){out.push(T("expl","reps",["Explosive chest-to-bar pull-ups"]));out.push(T("mu","reps",["Clean muscle-ups"]));}
  if(sk.hs||g==="hs"){out.push(T("hsw","s",["Chest-to-wall handstand"]));out.push(T("hsf","s",["Freestanding handstand"]));}
  if(sk.ls||g==="ls"){out.push(lsKey()==="lsit"?T("lsit","s",["Straight-leg L-sit hold"]):T("tuck","s",["Tuck L-sit hold"]));}
  if(g==="dips")out.push(T("dips","reps",["Dips"]));if(g==="push")out.push(T("push","reps",["Push-ups"]));
  var lb=lbTest();if(lb)out.push(lb);return out;}
function lbTest(){var e=emph();if(e!=="lower"&&e!=="glutes")return null;var key=(ANCH[e].KC||[])[0],src=(e==="lower"?GLUTES():GLUTEX()).filter(function(it){return it.k===key;})[0];if(!src)return null;
  var v=curVar(src,LOC());if(v<0)return null;var o=src.opts[v],st=D.ex[src.k+"#"+v],w=o.w&&st?st.w:0;
  return {test:lbSer(v),tvo:1,unit:"reps",lw:w,lk:src.k+"#"+v,opts:[{n:o.n,req:o.req,w:false}],c:"Max clean reps"+(w?" with your working weight "+fmtKg(w)+" kg":" at your working weight")+". Stop when the form breaks."};}
/* I-53: the lower-body trial is one series per variant of its exercise (its weight store <key>#<v>): variant 0 stays "lb"
   (old entries keep it), variant n is "lb"+LBV[n] (e.g. machine "lbb", home dumbbell "lbd"). A trial at another variant is
   another measurement, so last trial, record and progress compare like with like. Letters only (cleanImport tv keys). */
var LBV="abcdefghij";function lbSer(v){return v>0&&v<LBV.length?"lb"+LBV[v]:"lb";}function isLb(k){return k==="lb"||/^lb[a-j]$/.test(k);}
function lastTv(k){for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.tv&&l.tv[k]!=null)return l.tv[k];}return null;}
/* A-033 (M-5): blocks 2–4 of the Skill Trial follow skills and level. Lever, planche and dragon-flag work only with the front
   lever / planche skill (the back lever goes with the front lever); without any skill the trial brings the "Pull & push"
   circuit plus one core block; at level 0 every item starts with its easy variant (it.lv). */
function trialBlocks(L){var sk=D.skills,fl=!!sk.fl,pl=!!sk.pl,any=["hs","mu","ls","fl","pl"].some(function(k){return sk[k];});
  function ez(it){it.lv=[1,0];return it;}
  /* A-060: a third form, never the default (lv picks 0 or 1), so the core finishers of blocks 2–4 can differ (planDedup). */
  function core(cue){return ez(F("5",cue,fl?["Negative Dragon Flags","Lying leg lowers (easier)","Reverse crunches"]:["Lying leg lowers","Bent-knee leg lowers (easier)","Reverse crunches"]));}
  if(!any)return [{name:"Core",info:"60 s rest between exercises",p:1,rest:60,items:[ez(F("3 × 30 s","Lower back on the floor, ribs down",["Hollow body hold","Dead bug (easier)"])),ez(F("3 × 8 each side","Straight line from head to heels",["Side plank","Side plank on knees (easier)"])),ez(F("3 × 10","5 s lowering, lower back stays down",["Lying leg lowers","Bent-knee leg lowers (easier)"]))]}];
  var b2=[ez(FL(F("30","",["Push-ups","Knee push-ups (easier)"]),"push",3)),core("5 s lowering")],b3=[FL(F("30","",["Bodyweight Rows","Cable row"]),"pull",3),core("")],b4=[ez(FL(F("30","",["Jumping Squats","Bodyweight squats (easier)"]),"legs",3)),core("")];
  b2.unshift(fl?ez(F("60 s accumulated","",["Tuck Front Lever","Straight-arm pulldown hold"])):F("60 s accumulated","Arms straight, pull the bar to the thighs and hold",["Straight-arm pulldown hold","Band straight-arm pulldown hold|b"]));
  b3.unshift(pl?ez(F("60 s accumulated","",["Tuck planche on parallettes","Planche lean (easier)"])):ez(F("60 s accumulated","Lower back on the floor, ribs down",["Hollow body hold","Dead bug (easier)"])));
  b4.unshift(fl?ez(F("60 s accumulated","",["Tuck Back Lever","Reverse hyperextension hold"])):F("60 s accumulated","",["Reverse hyperextension hold","Superman hold"]));
  return [{name:"Block 2",info:"60 s rest between exercises",p:1,rest:60,items:b2},{name:"Block 3",info:"60 s rest",p:2,rest:60,items:b3},{name:"Block 4",info:"60 s rest",p:2,rest:60,jump:1,items:b4}];}
/* A-033 (M-6 and the kick rule): a Skill Trial the day after a hard other activity carries only the emphasis anchor with 2
   sets; after a hard other activity and the day before kickboxing (also the 16-day fallback) it has no jump block, and on the
   day before kickboxing every Romanian deadlift has at most 2 sets. */
function trialDay(s,c){var oa=hist(TODAY).oaY,kt=isKick(addD(TODAY,1));if(!oa&&!kt)return;
  /* the jump block loses its jumps (its hold and core work stay, so the trial keeps its time) */
  if(oa||kt)s.blocks.forEach(function(b){if(b.jump){b.items=b.items.filter(function(it){return it.fp!=="legs";});b.jump=0;b.nojump=1;}});
  if(oa)s.blocks.forEach(function(b){if(!b.lowb)return;var a=b.items.filter(function(it){return it.anc;});if(a.length)b.items=a.slice(0,1);b.items.forEach(function(it){it.ts=2;});b.more=[];b.oa=1;});
  if(kt)s.blocks.forEach(function(b){if(b.warm||b.cool)return;b.items.forEach(function(it){var v=curVar(it,LOC());if(v>=0&&it.k&&/romanian deadlift/i.test(it.opts[v].n)){var n=setsOf(it,b,c,"CH");if(n>2)it.ts=2;}});});}
