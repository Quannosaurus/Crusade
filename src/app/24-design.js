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
function estMin(s,c,id){var t=0;s.blocks.forEach(function(b){if(D.short&&b.p>1)return;t+=blockSec(b,c,id);});if(s.ab)t+=(s.ab.rounds/2+1)*60;return Math.round(t/60);}
/* A-111 (D-16): a session lasts as long as its content. 45–90 min is a guideline, 90 min the cap, Express stays 30 min.
   Nothing fills a short session up; the set band decides the work (bandFit cuts sets once the 7 days of a pattern would pass
   its upper limit plus tolerance). Over 90 min a short trim list gives way in five stages: pure accessory (fewer rounds,
   then out), circuit rounds (the band-raised one first, the emphasis block down to 2 rounds, the accent's extra round last), Core Blitz (compact, then out),
   favourites down to 2, secondary blocks (a long skill block to its standard form, the emphasis extras and Shoulder stability to its compact form first; with a goal block secondary main
   blocks may go too); as the last resort one favourite today (they take turns). Limited time, deload, test and non-strength sessions are only kept under 90 min. */
var DURMAX=90,DURMIN=45,BANDIDS={KA:1,KB:1,KC:1,CH:1,HO:1};
function isFavIt(it){var v=curVar(it,LOC());return v>=0&&(D.fav||[]).indexOf(it.opts[v].n)>=0;}
/* Limited time keeps a needed leg block (week < 2 leg sessions or Legs & full body (KC) over 7 days ago). One upper-body round goes instead. */
function shortLegs(s,c){var lb=s.blocks.filter(function(b){return b.legs;})[0];if(!lb||!c.legB)return;lb.p=1;
  s.blocks.some(function(b){if(b.p===1&&b.rounds&&!b.legs&&!b.lowb&&!b.warm&&!b.cool&&b.rounds[0]>2){b.rounds=[b.rounds[0]-1,b.rounds[0]-1];return true;}});}
/* A-047: a tired day is designed as the normal session first (same band and rounds, frozen in b.tr), then tiredCut()
   takes about a third of the session's working sets away. A taper session keeps its taper. */
function design(s,id,c){if((rdDay()!==3&&!holdOn("str"))||!BANDIDS[id])return design0(s,id,c);
  RD2=true;try{s=design0(s,id,c);s.blocks.forEach(function(b){if(b.rounds&&b.tr==null&&!b.warm&&!b.cool)b.tr=rounds(b,c,id);});}finally{RD2=false;}
  if(!NOCUT&&!s.taper&&tiredCut(s,c,id,function(){return estMin(s,c,id);}))s.min=estMin(s,c,id);return s;}
/* A-097: test switch (only through the test hook): the session a Tired or Hold day is cut from, without the cut */
var NOCUT=false;
/* A-111: design0 in named steps. What the steps share travels in one object X: the session s, the context c, the unit id,
   the estimate est() (estMin of s) and the band caps cap (null outside the band units; set after the goal anchor step).
   Order: dzTrims (the list of dzTrimList while over 90 min), dzGoalAnchor (M-3), bandFit, dzTaper (ends the design), the
   early returns (Limited time, non-band unit, deload, comeback), dzEmphExtra. */
function dzBlk(s,f){return s.blocks.filter(f)[0];}
function dzDrop(s,f){for(var j=s.blocks.length-1;j>=0;j--){if(f(s.blocks[j])){s.blocks.splice(j,1);return true;}}return false;}
function dzFree(b){return !b.warm&&!b.cool&&!b.legs&&!b.lowb&&!b.fav&&!b.sh&&!b.acc&&!b.gx;}
function dzLng(s,id,gx){var j=-1;s.blocks.forEach(function(b,x){if(b.lng&&!b.gx===!gx&&j<0)j=x;});if(j<0)return false;var o=s.blocks[j],nb=SKB(o.lng[0],false,o.lng[1]);if(gx)nb.gx=1;if(FAVIDS[id])favDef(nb);s.blocks[j]=nb;painFix(s);return true;}
function dzTrimList(X){var s=X.s,c=X.c,id=X.id;
  function low(f){var ch=false;s.blocks.forEach(function(b){if(b.rounds&&f(b)&&b.rounds[1]>b.rounds[0]){b.rounds=[b.rounds[0],b.rounds[0]];ch=true;}});return ch;}
  var trim=[
    /* 1 pure accessory: fewer rounds, then out */
    function(){return low(function(b){return b.acc;});},
    function(){return dzDrop(s,function(b){return b.acc;});},
    function(){return dzDrop(s,function(b){return b.acc;});},
    /* 2 circuit rounds: the band-raised round first (P-5), then secondary, then every circuit outside the leg blocks */
    function(){var ch=false;s.blocks.forEach(function(b){if(b.rounds&&!b.vb0&&b.tr==null&&volBias(b)>0&&!legLow(b)){var r1=rounds(b,c,id);b.vb0=1;if(rounds(b,c,id)<r1)ch=true;}});return ch;},
    function(){return low(function(b){return b.p>1&&!b.lowb&&!b.legs;});},
    function(){return low(function(b){return !b.lowb&&!b.legs;});},
    function(){var b=dzBlk(s,function(x){return x.lowb;});if(b&&b.rounds&&b.rounds[1]>2){b.rounds=[2,2];return true;}},
    /* A-042: the strength block's extra round / set gives way, so the accent never breaks 90 min */
    function(){var ch=false;s.blocks.forEach(function(b){if(b.accP&&b.rounds){b.rounds=[b.rounds[0]-1,b.rounds[1]-1];b.accP=0;ch=true;}b.items.forEach(function(it){if(it.accP&&it.ts==null){it.sets=Math.max(2,parseInt(String(it.sets),10)-1);it.accP=0;ch=true;}});});return ch;},
    /* 3 Core Blitz: compact, then out */
    function(){if(s.ab&&!s.ab.mini){s.ab.rounds=4;s.ab.mini=true;return true;}},
    function(){if(s.ab){s.ab=null;return true;}},
    /* 4 favourites down to 2 */
    function(){var b=dzBlk(s,function(x){return x.fav;});if(b&&b.items.length>2){b.items=b.items.slice(0,2);b.info="2 today, they take turns · 60–90 s rest";return true;}},
    /* 5 secondary blocks: a long skill block to its standard form, then secondary blocks from the end */
    function(){return dzLng(s,id,false);},
    function(){var b=dzBlk(s,function(x){return x.lowb;});if(b&&b.items.length>1){var a=b.items.filter(function(it,i){return it.anc||isFavIt(it)||(i===0&&!b.items.some(function(x){return x.anc;}));});if(a.length<b.items.length){b.items=a;return true;}}},
    function(){var b=dzBlk(s,function(x){return x.sh&&!x.shm&&x.items.length>2;});if(!b)return false;b.shm=1;b.items=b.items.slice(0,2);b.rounds=[2,2];b.info="Compact · 2 exercises back to back · 60 s rest after the round";return true;}];
  for(var r=0;r<8;r++)trim.push(function(){return dzDrop(s,function(b){return b.p>=2&&dzFree(b);});});
  /* the goal skill (P-2, D1) keeps its long form until here; with a goal block secondary main blocks give way before it */
  trim.push(function(){return dzLng(s,id,true);});
  /* last resort, once no pure accessory is left: one favourite today (they take turns, the block stays) */
  trim.push(function(){var b=dzBlk(s,function(x){return x.fav;});if(b&&b.items.length>1&&!dzBlk(s,function(x){return x.acc;})){b.items=b.items.slice(0,1);b.info="1 today, they take turns · 60–90 s rest";return true;}});
  if(dzBlk(s,function(x){return x.gx;}))for(var g2=0;g2<4;g2++)trim.push(function(){return dzDrop(s,function(b){return dzFree(b)&&!b.skill&&!b.mu&&!b.hsb;});});
  return trim;}
function dzTrims(X){var s=X.s,est=X.est,trim=dzTrimList(X);
  s.min=est();
  for(var i=0;i<trim.length&&s.min>DURMAX;i++){if(trim[i]())s.min=est();}}
/* A-111 (M-3): when the goal anchor trains the same pattern as the emphasis, every emphasis exercise of that pattern gives
   one set (floor 2; a leg session keeps 6 leg sets). The goal anchor itself is never cut. */
function dzGoalAnchor(X){var s=X.s,c=X.c,id=X.id;
  var gxi=null;s.blocks.forEach(function(b){if(b.gx)b.items.forEach(function(it){if(it.gx&&curVar(it,LOC())>=0)gxi=it;});});
  var gpx=gxi?itPat(gxi):"",lbg=dzBlk(s,function(x){return x.lowb;});
  if(!gpx||!lbg||(EMPAT[emph()]||[]).indexOf(gpx)<0)return;
  var lg0=legSets(s,c,id);lbg.items.forEach(function(it){if(itPat(it)!==gpx||curVar(it,LOC())<0)return;var n=setsOf(it,lbg,c,id),t0=it.ts;if(n<=2)return;it.ts=n-1;
    /* the floor: a leg session keeps 6 leg sets (A-009) */
    if(legKeep(id,lg0)&&legSets(s,c,id)<6){if(t0==null)delete it.ts;else it.ts=t0;}else it.gcut=1;});
  s.min=X.est();}
/* Taper week before a goal date (P-2): same exercises and loads, about half the working sets (taken evenly, from the end
     of the session first; every exercise keeps at least 1 set). Frequency stays, nothing is added. */
function dzTaper(X){var s=X.s,c=X.c,id=X.id,est=X.est;
    var U=[];s.blocks.forEach(function(b){if(b.warm||b.cool)return;var its=b.items.filter(function(it){return it.k&&!it.f&&!it.iso&&!it.test&&curVar(it,LOC())>=0;});if(!its.length)return;
      if(b.rounds)U.push({b:b,n:its.length,r:1});else its.forEach(function(it){U.push({b:b,it:it,n:1});});});
    var cur=function(u){return u.r?rounds(u.b,c,id):setsOf(u.it,u.b,c,id);},tot=0;U.forEach(function(u){tot+=cur(u)*u.n;});
    var tg=Math.round(tot*0.5),fl=Math.ceil(tot*0.4),ch=true;
    while(tot>tg&&ch){ch=false;for(var q=U.length-1;q>=0&&tot>tg;q--){var u=U[q],v=cur(u);if(v>1&&tot-u.n>=fl){if(u.r)u.b.tr=v-1;else u.it.ts=v-1;tot-=u.n;ch=true;}}}
    s.taper=1;s.min=est();}
/* A-035/A-111: the one addition that follows the weekly sets, not the minutes: an emphasis pattern still under its band
     lower limit (6 days + today) gets one more emphasis exercise of that pattern when it fits its cap and 90 min. */
function dzEmphExtra(X){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;
  if(cap&&rdDay()!==3){var lbx=dzBlk(s,function(x){return x.lowb&&x.more&&x.more.length;});if(lbx){var vv=volSets(s,c,id);(EMPAT[emph()]||[]).some(function(p){var lo=vBand(p)[0];
      if(cap._u[p]+vv[p]>=lo)return false;var j=-1;lbx.more.some(function(m,q){if(itPat(m)===p&&curVar(m,LOC())>=0&&!sesHas(s,m)){j=q;return true;}});if(j<0)return false;
      var m0=lbx.more[j];lbx.items.push(m0);lbx.more.splice(j,1);var m1=est(),v1=volSets(s,c,id);if(m1>DURMAX||v1[p]>cap[p]){lbx.items.pop();lbx.more.splice(j,0,m0);return false;}s.min=m1;return true;});}}}
function design0(s,id,c){s.ab=absFor(id);
  var X={s:s,c:c,id:id,est:function(){return estMin(s,c,id);},cap:null},est=X.est;
  dzTrims(X);
  dzGoalAnchor(X);
  var cap=X.cap=BANDIDS[id]?bandCaps(id):null;if(cap&&bandFit(s,c,id,cap,est))s.min=est();
  if(gTaper()){dzTaper(X);return s;}
  if(D.short||!BANDIDS[id]||dlWk(TODAY,c)||cbInfo(TODAY).low)return s;
  dzEmphExtra(X);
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
