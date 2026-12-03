/* ================= Recommendation ================= */
/* A-038: entries per date, indexed once per state and number of entries (ODC). */
var ODC={k:"",D:null,L:null,m:null};
/* Shared rule for the history caches: when the same list only got new entries at its end (the week preview and a new log
   append the newest entry), only those are added; anything else rebuilds. */
function grown(C,L){return C.L===L&&C.D===D&&C.n>0&&L.length>C.n&&L[C.n-1]===C.last;}
function onDay(s){var L=D.logs,ln=L.length,ky=ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");
  if(ODC.k!==ky||ODC.D!==D||ODC.L!==L||ODC.last!==L[ln-1]){var m,i0=0;var dp=0;if(grown(ODC,L)&&ODC.dp<8){m=Object.create(ODC.m);dp=ODC.dp+1;i0=ODC.n;}else m={};
    for(var i=i0;i<ln;i++){var l=L[i];if(i0)m[l.d]=(m[l.d]||[]).concat([l]);else (m[l.d]=m[l.d]||[]).push(l);}ODC={k:ky,D:D,L:L,m:m,n:ln,last:L[ln-1],dp:dp};}
  var a=ODC.m[s];return a?a.slice():[];}
function since(id,s){var b="";D.logs.forEach(function(l){if(l.id===id&&l.d<s&&l.d>b)b=l.d;});return b?diff(b,s):Infinity;}
function isTrain(l){return l.id!=="MO"&&l.id!=="OA";}
/* Training weeks from D.start (weeks without training do not count). "Easy week now" (P-4, D.easy = start of that week)
   shifts the count so that week becomes the deload week (part 6); later cycles follow from there. */
/* A-038: the weeks with training are collected once per state, day and number of entries (CWC, like cbInfo), and every
   result is kept per date; before, every call went through all weeks × all entries. */
var CWC={k:"",D:null,L:null,tw:null,r:null};
function cycWk(s){var L=D.logs,ln=L.length,ky=D.start+"|"+(D.easy||"")+"|"+ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");
  if(CWC.k!==ky||CWC.D!==D||CWC.L!==L||CWC.last!==L[ln-1]){var tw,i0=0;var dp=0;if(grown(CWC,L)&&CWC.st===D.start&&CWC.dp<8){tw=Object.create(CWC.tw);dp=CWC.dp+1;i0=CWC.n;}else tw={};
    for(var i=i0;i<ln;i++){var l=L[i];if(isTrain(l)&&l.d>=D.start)tw[Math.floor(diff(D.start,l.d)/7)]=1;}CWC={k:ky,D:D,L:L,tw:tw,r:{},n:ln,last:L[ln-1],st:D.start,dp:dp};}
  var hit=CWC.r[s];if(hit)return {wk:hit.wk,ef:hit.ef};
  var n=Math.floor(Math.max(0,diff(D.start,s))/7),wk=0,sh=0,e=D.easy&&D.easy>=D.start?Math.floor(diff(D.start,D.easy)/7):-1;
  for(var w=0;w<=n;w++){if(w===n||CWC.tw[w])wk++;if(w===e)sh=(6-wk%6)%6;}
  var r={wk:wk,ef:Math.max(1,wk+sh)};CWC.r[s]=r;return {wk:r.wk,ef:r.ef};}
function ctx(s){
  var cw=cycWk(s),wk=cw.wk,we=cw.ef;
  var h=hist(s);
  var lowE=emph()==="lower"||emph()==="glutes",kcOld=h.KC>7,legB=!lowE&&(kcOld||h.legW<2)&&!painU("leg");
  return {week:wk,cyc:(we-1)%6+1,phase:((we-1)%12)<6?1:2,lowFreq:h.lowFreq,kcGap:Math.min(h.KC,h.CH),legB:legB,legWhy:kcOld?"kc":"week",blk:blkNo(s)+1,acc:accOf(s)};
}
/* A-042 (L4): blocks of 6 training weeks (5 work, 1 deload with test, as before) with four accents in turn: base →
   strength → volume → skill & tempo [Q53] (periodised plans bring more maximal strength, variation of the stimulus is
   essential). The block comes from the training week (cycWk().ef), no new field; the running cycle carries on without a
   break (weeks 1–6 = block 1). An active goal co-decides: a kg/rep goal turns the skill block into a strength block, a
   skill goal turns the volume block into a skill block. The accent changes ranges, sets and rests only, never the
   60–90 min, warm-up or cool-down; deload week and goal taper have no accent. Rests [Q3]: 2–3 min for heavy multi-joint
   sets in strength work, 1–2 min for hypertrophy work. */
var ACCK=["base","str","vol","skill"],
    ACCW={templar:["Foundation","Wrath","Endurance","Precision"],sanguine:["Foundation","Fury","Thirst","Grace"],sisters:["Devotion","Zeal","Endurance","Grace"],
      slaanesh:["Prelude","Power","Excess","Finesse"],nurgle:["Rooting","Might","Abundance","Cunning"],plain:["Base","Strength","Volume","Skill"],love:["Basics","Strength","Volume","Skills"]};
function blkNo(s){return Math.floor((cycWk(s).ef-1)/6);}
function accOf(s){var a=ACCK[blkNo(s)%4];if(a==="skill"&&gStr())a="str";else if(a==="vol"&&gSkill())a="skill";return a;}
/* the accent that acts today: none in the deload week of the block and in the goal taper */
function accNow(s){s=s||TODAY;if(ctxCyc(s)>5||gTaper(s))return "base";return accOf(s);}
function accWord(a){var t=ACCW[thKey()]||ACCW.templar;return t[ACCK.indexOf(a)]||"";}
function accLeg(b){return !!b.legs||b.items.some(function(it){var p=itPat(it);return p==="legs"||p==="hinge";});}
function accMain(b){return b.tgr?b.tgr==="m":!b.warm&&!b.cool&&!b.trial&&!b.jump&&!b.add&&!b.skill&&!b.hsb&&!b.acc&&!b.sh&&!b.fav&&!b.rehab&&!b.ser&&(b.p||1)===1;}
function accSide(b){return b.tgr?b.tgr==="s":!b.warm&&!b.cool&&!b.trial&&!b.jump&&!b.add&&!b.skill&&!b.hsb&&!b.fav&&!b.rehab&&!b.ser&&!b.gx&&(b.acc||b.sh||(b.p||1)>1);}
function accRange(it,a){var v=curVar(it,LOC());if(v<0||!wOn(it,v)||it.hi-it.lo<2)return it;var mid=it.lo+Math.floor((it.hi-it.lo)/2),n=Object.assign({},it);
  n.lo0=it.lo;if(a==="str")n.hi=Math.max(it.lo+1,mid);else n.lo=Math.min(it.hi-1,mid);return n;}
function accSets(it,d){if(it.f||it.iso||it.test||it.ts!=null)return it;var n=parseInt(String(it.sets),10);if(isNaN(n)||n<=0)return it;var x=Object.assign({},it);x.sets=Math.max(2,n+d);if(d>0)x.accP=1;return x;}
/* applied in S() after the filters and before design(): design() and the band then keep 60–90 min and the caps */
function accApply(s,id,c){var a=c&&c.acc;if(!a||a==="base"||!BANDIDS[id]||c.cyc>5||gTaper(TODAY))return;s.acc=a;
  s.blocks.forEach(function(b){
    if(a==="str"){
      /* emphasis block: anchor heavier with 3 min rest; the extra anchor set only on Legs & full body (KC) (the leg day stays the
         richest leg session of its week, A-032), companions keep their sets */
      if(b.ser){b.ancR=180;var r0=b.rounds&&b.rounds[0];if(id==="KC"&&b.rounds&&!D.short){b.rounds=[b.rounds[0]+1,b.rounds[1]+1];b.accP=1;}
        b.items=b.items.map(function(it){if(it.anc)return accRange(it,a);if(!b.accP||it.ts!=null)return it;var x=Object.assign({},it);x.ts=r0;return x;});b.info+=" · strength block: anchor heavier with 3 min rest";return;}
      if(b.gx&&!b.skill){b.items=b.items.map(function(it){return accRange(it,a);});return;}
      /* Limited time stays a hard limit (ranges only); the legs + hinge floor ranks above the accent: blocks with leg or
         hinge work keep their sets */
      if(accMain(b)){b.items=b.items.map(function(it){return D.short?accRange(it,a):accSets(accRange(it,a),1);});if(!D.short){if(b.rounds){b.rounds=[b.rounds[0]+1,b.rounds[1]+1];b.accP=1;}if(b.rest)b.rest+=30;b.info+=" · strength block: heavier, 30 s more rest";}return;}
      if(accSide(b)&&!accLeg(b)){b.items=b.items.map(function(it){return accSets(it,-1);});if(b.rounds)b.rounds=[Math.max(2,b.rounds[0]-1),Math.max(2,b.rounds[1]-1)];}
      return;}
    if(a==="vol"){
      if(b.ser){b.ancR=90;b.items=b.items.map(function(it){return it.anc?accRange(it,a):it;});b.info+=" · volume block: anchor in the upper range with 90 s rest";return;}
      if(b.gx&&!b.skill){b.items=b.items.map(function(it){return accRange(it,a);});return;}
      if(accMain(b)||accSide(b)){b.items=b.items.map(function(it){return accRange(it,a);});if(b.rest)b.rest=Math.max(45,b.rest-15);if(accMain(b))b.info+=" · volume block: upper range, 15 s less rest";}
      return;}
    if(a==="skill"&&accMain(b))b.info+=" · skill block: lift fast, lower under control";});}
/* ===== P-8 daily readiness (off by default, D.opt.ready): one tap before training, day().ready 1 good, 2 normal, 3 tired.
   Tired: the low round count, one set fewer per exercise and no extra favourites or emphasis exercises, never under the floors
   (60 min, 2 working sets, legs + hinge ≥ 10, a leg session keeps 6 leg sets). Good: the high round count where every
   pattern of the block has room in the week (bandFit still holds the caps); level 0 is never raised. Off or no tap:
   nothing changes. The log keeps rd for a passive line in the stats. ===== */
var RD2=false;
function rdDay(){if(!D.opt||!D.opt.ready||WK.sim)return 0;if(RD2)return 2;var d=D.days&&D.days[TODAY];var r=d&&d.ready;return r===1||r===2||r===3?r:0;}
/* ===== P-7 pause and comeback =====
   D.pause = {from, to ("" = open), why: "pause"|"ill"} while training is paused (More → Pause training, 1 tap; end date and
   reason optional). It ends with "Resume", with the next training log or after its end date; the paused days go to
   D.pauseH ({f,t}, ≤ 30). Paused days: no recommendation, no streak loss, they do not count for the plateau boost or the
   Skill Trial gap, and paused weeks stay out of the load average. The cycle only counts weeks with training anyway. */
function pauseOn(s){var p=D.pause;return !!(p&&p.from&&s>=p.from&&(!p.to||s<=p.to));}
function pausedDay(d){return pauseOn(d)||(D.pauseH||[]).some(function(x){return d>=x.f&&d<=x.t;});}
function pausedIn(a,z){if(!D.pause&&!(D.pauseH&&D.pauseH.length))return 0;var n=0;for(var d=a;d<z&&n<400;d=addD(d,1))if(pausedDay(d))n++;return n;}
function pauseEnd(day){var p=D.pause;if(!p)return;var t=addD(day,-1);if(p.to&&p.to<t)t=p.to;if(t>=p.from){(D.pauseH=D.pauseH||[]).push({f:p.from,t:t});if(D.pauseH.length>30)D.pauseH.splice(0,D.pauseH.length-30);}D.pause=null;WK.key="";}
function pauseTick(){var p=D.pause;if(p&&p.to&&p.to<TODAY&&!WK.sim)pauseEnd(addD(p.to,1));}
function pauseStart(){if(D.pause)return;D.pause={from:TODAY,to:"",why:"pause"};WK.key="";}
/* Comeback (≥ 10 days without any training, paused or not, after a rhythm of ≥ 3 training days in the 4 weeks before): the first 2 strength sessions (within 14 days) keep the low round count, add no
   extras and no target steps up (targets of exercises not done for 14+ days step back as always); no tests (Skill Trial,
   test day) in the first 7 days and no hard runs in the first 3. These sessions never count towards a stall or the plateau. */
var CBC={};
/* Index of the first element ≥ s in a sorted list (= number of elements < s). */
function lbIdx(a,s){var lo=0,hi=a.length;while(lo<hi){var md=(lo+hi)>>1;if(a[md]<s)lo=md+1;else hi=md;}return lo;}
/* Training days (sorted, distinct), rh[i] = ≥ 3 training days in the 28 days up to ds[i], q = days that end a break of
   ≥ 10 days after a rhythm (cbInfo). */
var TDI={k:"",D:null,L:null};
function trDays(){var L=D.logs,ln=L.length,ky=ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");
  if(TDI.k===ky&&TDI.D===D&&TDI.L===L&&TDI.last===L[ln-1])return TDI;
  var ds=[],rh=[],q=[],i0=0;if(grown(TDI,L)){var ok=true;for(var j=TDI.n;j<ln;j++)if(isTrain(L[j])&&TDI.ds.length&&L[j].d<TDI.ds[TDI.ds.length-1])ok=false;if(ok){ds=TDI.ds.slice();rh=TDI.rh.slice();q=TDI.q.slice();i0=TDI.n;}}
  if(!i0){var st={};L.forEach(function(l){if(isTrain(l))st[l.d]=1;});ds=Object.keys(st).sort();rh=[];q=[];var from=0;}
  else{var from=ds.length;for(var j2=i0;j2<ln;j2++){var l=L[j2];if(isTrain(l)&&ds[ds.length-1]!==l.d)ds.push(l.d);}}
  for(var i=from;i<ds.length;i++){var n=0;for(var x=i;x>=0&&diff(ds[x],ds[i])<28;x--)n++;rh[i]=n>=3;if(i>0&&diff(ds[i-1],ds[i])>=10&&rh[i-1])q.push(ds[i]);}
  TDI={k:ky,D:D,L:L,ds:ds,rh:rh,q:q,n:ln,last:L[ln-1]};return TDI;}
function cbInfo(s){var lk=D.logs.length+"|"+(D.logs.length?D.logs[D.logs.length-1].d:"")+"|"+(D.pause?1:0)+(D.pauseH||[]).length,k=s+"|"+lk;
  /* A-038: kept per date for the same entries (the week preview asks for several dates in turn). */
  if(CBC.L!==D.logs||CBC.lk!==lk||CBC.last!==D.logs[D.logs.length-1])CBC={L:D.logs,lk:lk,m:{},last:D.logs[D.logs.length-1]};if(CBC.m[s])return CBC.m[s];
  /* A-038: the training days and their qualifying breaks come from a list kept per state (TDI, appended entries are added),
     so a date only needs a binary search; same rules as before. */
  var T=trDays(),ds=T.ds,n=lbIdx(ds,s),R="",gap=0;
  /* A comeback needs a rhythm to come back to: ≥ 3 training days in the 4 weeks before the break. */
  if(n&&diff(ds[n-1],s)>=10&&T.rh[n-1]){R=s;gap=diff(ds[n-1],s);}
  else{var qi=lbIdx(T.q,ds[n-1]||"");/* last qualifying break that ends on or before the last training day < s */
    var qn=qi<T.q.length&&T.q[qi]===ds[n-1]?qi+1:qi;if(qn>0){var e=T.q[qn-1],j=lbIdx(ds,e);R=e;gap=diff(ds[j-1],e);}}
  var v={on:false,low:false,noHard:false,noTest:false,R:R,gap:gap};
  if(R){var dd=diff(R,s),str=0;if(dd<14){for(var q=0;q<dd;q++)onDay(addD(R,q)).forEach(function(l){if(STR[l.id]&&!l.bl)str++;});}
    else{for(var q2=0;q2<dd&&str<2;q2++)onDay(addD(R,q2)).forEach(function(l){if(STR[l.id]&&!l.bl)str++;});}/* A-054: past 14 days only "≥ 2" matters, no scan of the whole history */v.on=dd<7;v.low=dd<14&&str<2;v.noHard=dd<3;v.noTest=v.on;v.n=str;}
  CBC.m[s]=v;return v;}
/* A-035 (T2): "Just starting" runs easy only in the first 4 training weeks, at most 2 runs per training week; hard runs and
   intervals come after that. */
function begRun(s){return D.startP==="s0"&&cycWk(s).wk<=4;}
function begRuns(s){var w0=blkStart(s);return D.logs.filter(function(l){return isRun(l)&&l.d>=w0&&l.d<s;}).length;}
/* A-038: hist(s) scans the whole history many times per page and per simulated day; it is kept per date, state and
   number of entries (HSC) and handed out as a copy. */
var HSC={k:"",D:null,L:null,r:null};
function hist(s){var L=D.logs,ln=L.length,g=D.goal,ky=TODAY+"|"+ln+"|"+(ln?L[ln-1].d+L[ln-1].id+(L[ln-1].rpe||0):"")+"|"+JSON.stringify([D.skills,g?[g.k,g.v,g.d]:0,D.pain,D.pause,(D.pauseH||[]).length,D.focus,D.emph,D.startP,D.start,D.easy,D.kickDays]);
  if(HSC.k!==ky||HSC.D!==D||HSC.L!==L||HSC.last!==L[ln-1])HSC={k:ky,D:D,L:L,r:{},last:L[ln-1]};var c=HSC.r[s];if(!c)c=HSC.r[s]=hist0(s);var h={};for(var q in c)h[q]=c[q];return h;}
/* A-038: per session id the sorted dates of its entries and the first training date, kept like the day index (IDI). */
var IDI={k:"",D:null,L:null};
function idIdx(){var L=D.logs,ln=L.length,ky=ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");
  if(IDI.k!==ky||IDI.D!==D||IDI.L!==L||IDI.last!==L[ln-1]){var m,f,i0=0,srt=false;var dp=0;if(grown(IDI,L)&&IDI.dp<8){m=Object.create(IDI.m);dp=IDI.dp+1;f=IDI.first;i0=IDI.n;}else{m={};f=null;srt=true;}
    for(var i=i0;i<ln;i++){var l=L[i],a=m[l.id]||[];if(!srt&&a.length&&a[a.length-1]>l.d)srt=true;if(i0)m[l.id]=a.concat([l.d]);else{a.push(l.d);m[l.id]=a;}if(isTrain(l)&&(!f||l.d<f))f=l.d;}
    if(srt)Object.keys(m).forEach(function(q){m[q].sort();});IDI={k:ky,D:D,L:L,m:m,first:f,n:ln,last:L[ln-1],dp:dp};}
  return IDI;}
function lastBefore(a,s){var lo=0,hi=a?a.length:0;while(lo<hi){var md=(lo+hi)>>1;if(a[md]<s)lo=md+1;else hi=md;}return lo>0?a[lo-1]:"";}
function hist0(s){
  var h={},y=onDay(addD(s,-1)),IDS=["KA","KB","KC","CH","RE","RH","RI","DL","TE","HO","SK","KI","RS"],X=idIdx();
  var w0=addD(D.start,7*Math.floor(Math.max(0,diff(D.start,s))/7)),days={};
  h.hsN=0;h.runs7=0;h.str7=0;h.lim7=0;h.skN=0;h.legW=0;
  /* A-038: the windows (≤ 14 days) are read through the day index instead of scanning the whole history; same rules. */
  for(var q=14;q>=0;q--){var d=addD(s,-q);onDay(d).forEach(function(l){
    if(q<=6){if(HASHS[l.id])h.hsN++;if(l.sk?l.sk.length>0:!!HASHS[l.id])h.skN++;}
    if(q>=1&&q<=7){if(isRun(l))h.runs7++;if((l.rpe||0)>=10&&HARD[l.id])h.lim7++;}
    /* A-035 (N-5): the light deload session does not use up one of the run focus' two strength slots. */
    if(q>=1&&q<=6&&STR[l.id]&&l.id!=="DL")h.str7++;
    if(q>=1&&isTrain(l))days[d]=1;if(q>=1&&d>=w0&&legLog(l))h.legW++;});}
  IDS.forEach(function(k){var b=lastBefore(X.m[k],s);h[k]=b?diff(b,s):Infinity;});
  h.C=Math.min(h.KC,h.CH);
  h.strY=y.some(function(l){return STR[l.id];}); h.kcY=y.some(function(l){return l.id==="KC";});
  h.rhY=y.some(function(l){return l.id==="RH"||l.id==="RI";}); h.limitY=y.some(function(l){return (HARD[l.id]||l.id==="OA")&&(l.rpe||0)>=10;});h.oaY=y.some(oaHard);
  h.hardRun=0; for(var i=1;i<=4;i++){if(onDay(addD(s,-i)).some(function(l){return HARD[l.id]&&(l.rpe||6)>=6;}))h.hardRun++;else break;}
  h.skT=selSk().length?(gSkill()?5:4):0; h.hardR=Math.min(h.RH,h.RI);
  h.run=Math.min(h.RE,h.RH,h.RI);h.beg=begRun(s);h.kmOK=kmRoom(s)>=2&&!painRun()&&!(h.beg&&begRuns(s)>=2);
  var td=onDay(s); h.ranToday=td.some(isRun); h.strToday=td.some(function(l){return STR[l.id];});
  h.lowFreq=!!X.first&&diff(X.first,s)>=14&&Object.keys(days).length<=7;
  return h;
}
/* Leg sessions (V1, A-009): legs at least twice per training week (weeks count from D.start, like ctx()). Pull & push / Volume day (KA/KB) (and the
   challenge, which stands in for Legs & full body (KC)) get the compact leg block while Legs & full body (KC) is more than 7 days old or the week has fewer than 2 leg sessions so far. A session counts when it holds ≥ 6 direct lower-body working sets
   (Legs & full body (KC), home strength, a compact leg block or a lower/glute emphasis block). Old logs without "lg": KC and HO count. */
function legSets(s,c,id){var n=0;s.blocks.forEach(function(b){if(D.short&&b.p>1)return;b.items.forEach(function(it){var q=curVar(it,LOC()),p=itPat(it,q);if((p!=="legs"&&p!=="hinge")||q<0||painHit(it.opts[q].n))return;n+=setsOf(it,b,c,id);});});return n;}
function easyPick(h,why){
  var F=D.focus;
  if(gRun()&&F==="str"&&h.runs7<2&&h.run>=1&&!h.rhY&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:why+" Today an easy run for your goal."};
  if(F==="run"&&h.runs7<5&&h.run>=1&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:why+" Today just an easy run, very relaxed."};
  if(F==="bal"&&h.runs7<2&&h.run>=1&&!h.rhY&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:why+" Today just an easy run."};
  if(h.skN<h.skT&&!gymSkOff()) return skPick(h,why);
  if(F!=="str"&&h.runs7<3&&h.run>=2&&!h.rhY&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:why+" Today just an easy run."};
  return {btn:"train",id:"RS",why:why+" Today recovery and mobility."};
}
/* Skill Trial due (A-024): 13 days since the last one (deload days not counted) and 2 weeks of strength history. */
function chGap(s,h){if(!D.logs.some(function(l){return STR[l.id]&&diff(l.d,s)>=13;}))return 0;if(h.CH===Infinity){var f=null;for(var i=0;i<D.logs.length;i++){var l=D.logs[i];if(STR[l.id]&&l.d<s){f=l;break;}}return f?Math.max(13,diff(f.d,s)-1):0;}/* A-054: the first strength entry, found without scanning the whole history */
  var g=h.CH;if(g<13)return g;for(var q=1;q<h.CH&&q<60;q++)if(ctxCyc(addD(s,-q))===6||pausedDay(addD(s,-q)))g--;return g;}
/* A-035 (N-5): the run focus has only 2 strength slots a week, so its trial may take one from day 12 (14 − 2) on. */
function chDue(s,h){return chGap(s,h)>=(D.focus==="run"?12:13);}
/* A-035 (N-4): a deload cycle week that a comeback stands in for is no deload week: its sessions are designed like any
   other (filled up to 60 min unless the comeback keeps them low) and the header shows no "Deload". */
function dlWk(s,c){return (c||ctx(s)).cyc===6&&!gNear(s)&&!cbInfo(s).on;}
function ctxCyc(s){return (cycWk(s).ef-1)%6+1;}
/* Easy week now (P-4): the current training week if it has no training yet, else the next one. Undo while it has not begun. */
function blkStart(s){return addD(D.start,7*Math.floor(Math.max(0,diff(D.start,s))/7));}
function easyNext(){var b=blkStart(TODAY);return D.logs.some(function(l){return isTrain(l)&&l.d>=b&&l.d<=TODAY;})?addD(b,7):b;}
function easyOpen(){return !!D.easy&&D.easy>=blkStart(TODAY)&&!D.logs.some(function(l){return isTrain(l)&&l.d>=D.easy;});}
/* Weekly rest day (P-4, Extras, default off): at most 6 active days in 7. Active = any log but morning routine and recovery. */
function actLog(l){return l.id!=="MO"&&l.id!=="RS";}
function restDue(s){function act(k){var d=addD(s,-k);return D.logs.some(function(l){return l.d===d&&actLog(l);});}
  var n=isKick(addD(s,1))?5:6;for(var k=1;k<=n;k++)if(!act(k))return false;return true;}
/* A-047: with "Tired" chosen for today, Today follows the training page: a due Skill Trial waits for a fresher day
   (a Skill Trial picked by hand stays allowed). */
function recAll(s,noKick,noPause){var r=recAll0(s,noKick,noPause);
  if(r&&r.btn==="train"&&r.id==="CH"&&s===TODAY&&D.loc==="g"&&rdDay()===3){var h=hist(s),ab2=cap(h.KA)>=cap(h.KB)?"KA":"KB";return {btn:"train",id:ab2,why:"Tired today: the Skill Trial waits for a fresher day. "+NAMES[ab2]+" "+ago(h[ab2])+".",tired:1};}
  return r;}
/* A-088 (I-80): both upper-body days of this training week done – KA and KB, a Skill Trial counting as the KA/KB day whose slot
   it took (P-3) –, KC still missing and possible today: 1 = KA and KB, 2 = with a Skill Trial. With a due trial the caller
   defers it only on its first due day; without one the leg day goes first only when a trial took one of the two slots. */
/* recAll0 has its own W (weights): its words come through gW */
function gW(k){return W(k);}
function i80(s,h,kickT,cb,mS){if(!(h.KC>=mS)||kickT||h.oaY||painU("kc")||h.strY||h.strToday)return false;
  var w0=blkStart(s),up={},kc=false;for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.d<w0)break;if(l.d>=s||l.bl)continue;if(l.id==="KA"||l.id==="KB"||l.id==="CH")up[l.id]=1;if(l.id==="KC")kc=true;}
  return !kc&&(up.KA?1:0)+(up.KB?1:0)+(up.CH?1:0)>=2?(up.CH?2:1):0;}
/* A-088 (I-80): a due trial may take the week's second upper-body day also the day before kickboxing (trialDay() then leaves
   out the jumps and keeps Romanian deadlifts ≤ 2 sets, as for the 16-day fallback) while KC is still missing, so it does not
   end up on the leg day's slot */
function i80Pend(s,h){var w0=blkStart(s),up=false,kc=false;for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.d<w0)break;if(l.d>=s||l.bl)continue;if(l.id==="KA"||l.id==="KB")up=true;if(l.id==="KC")kc=true;}
  return up&&!kc&&!painU("kc");}
/* A-105: recAll0 in named steps. Q carries what the steps share (the day's facts, then the weights, the candidates and what the
   guards need); the steps run in the order of the old function and the early returns are the old ones. */
function recAll0(s,noKick,noPause){
  if(!noPause&&pauseOn(s))return {btn:"pause",id:"RS",pause:1,why:D.pause.why==="ill"?"Training paused: get well first. No plan until you resume or log a session.":"Training paused. No plan until you resume or log a session."};
  var h=hist(s),c=ctx(s),td=onDay(s),F=D.focus,kickT=isKick(addD(s,1)),cb=cbInfo(s);
  var gd=goalDay(s,td);if(gd)return gd;
  var Q={s:s,h:h,c:c,td:td,F:F,kickT:kickT,cb:cb};
  var r0=raStop(Q,noKick);if(r0)return r0;
  var strOK=!h.strY&&!h.strToday&&(F!=="run"||h.str7<2);
  /* P-7: a comeback week stands in for a deload week (it is light already and has no tests). */
  Q.strOK=strOK;
  r0=raDeload(Q);if(r0)return r0;
  raWeights(Q);raCands(Q);raGuards(Q);
  var C=Q.C,i80w=Q.i80w;
  C.sort(function(a,b){return b.sc-a.sc;});
  if(C.length){var w=C[0];return i80w&&w.id==="KC"?{btn:w.btn,id:w.id,why:w.why,i80:1}:{btn:w.btn,id:w.id,why:w.why};}
  if(h.skN<h.skT&&!gymSkOff()) return skPick(h,"Weekly goals are met. Skill training only "+h.skN+"× in 7 days, the goal is "+h.skT+".");
  if(F!=="str"&&h.runs7<3&&h.run>=2&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:"Third run of the week, easy."};
  return {btn:"train",id:"RS",why:"All weekly goals are met. Today mobility."};
}
/* the days that stand before every weighing: kickboxing, strength done today, rest day, hard days behind us */
function raStop(Q,noKick){var s=Q.s,h=Q.h,td=Q.td;
  if(isKick(s)&&!noKick&&!td.some(function(l){return l.id==="KI";})) return painU("kick")?{btn:"kick",id:"KI",pain:1,why:"Kickboxing day, but knee or ankle is on the pain list. Better skip it today (one tap below), or only train what stays pain-free."}:{btn:"kick",id:"KI",why:"Today is kickboxing day."};
  /* A-035: once today's strength session is logged, the day stays a strength day: no run is recommended any more (an extra
     easy run stays possible via "+ Easy run"). */
  if(h.strToday) return {btn:"train",id:"RS",done:1,why:"Strength is done for today. An easy run stays optional."};
  if(D.opt&&D.opt.rest&&restDue(s)&&!td.some(function(l){return actLog(l);})) return {btn:"train",id:"RS",why:"Weekly rest day: "+(isKick(addD(s,1))?"kickboxing tomorrow after five active days":"six active days in a row")+". Today light mobility or nothing at all."};
  if(h.rhY) return easyPick(h,"Yesterday was a hard run.");
  if(h.limitY) return easyPick(h,"Yesterday was at the limit.");
  if(h.lim7>=3&&h.RS>=3) return {btn:"train",id:"RS",why:"Three hard sessions at the limit in 7 days: today is a rest day with light mobility. Progress happens while you recover."};
  if(h.hardRun>=3) return easyPick(h,"Three hard days in a row.");
  return null;
}
/* deload week (a comeback week stands in for it): its own plan */
function raDeload(Q){var s=Q.s,h=Q.h,c=Q.c,F=Q.F,cb=Q.cb,strOK=Q.strOK;
  if(c.cyc===6&&!gNear(s)&&!cb.on){
    if(strOK&&h.DL>=6&&h.TE>=6) return {btn:"train",id:"DL",why:"Week "+c.week+" is a deload week."};
    var teOK=strOK&&h.TE>=6&&h.DL>=2&&!cb.noTest&&!painU("test"),gte=teOK&&gymTestAll("TE")?gymTest("TE").replace(/ today without the .*? – /," waits: "):"";/* A-092: only a Test session with no test left waits */
    if(teOK&&!gte) return {btn:"train",id:"TE",why:"Deload done, now test your bests."+(gymTest("TE")?" "+gymTest("TE"):"")};
    if((F!=="str"||gRun())&&h.RE>=2&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:(gte?gte+" ":"")+"Deload week: easy running only."};
    return easyPick(h,(gte?gte+" ":"")+"Deload week.");
  }
  return null;
}
/* weights per focus, emphasis and run goal; the candidate list starts empty */
function raWeights(Q){var F=Q.F;
  var W={bal:{KA:10,KB:9,C:8,RH:7,RE:6,RI:0},str:{KA:10,KB:9,C:9,RH:0,RE:0,RI:0},run:{KA:7,KB:6,C:7,RH:8,RE:9,RI:8}}[F]||{},mS=F==="str"?4:6;
  var em0=emph();
  if(em0==="lower"||em0==="glutes"){W={KA:W.KA-1,KB:W.KB-1,C:(W.C||8)+3,RH:W.RH,RE:W.RE,RI:W.RI};}
  else if(em0==="upper"){W={KA:W.KA+1,KB:W.KB+1,C:Math.max(1,(W.C||8)-2),RH:W.RH,RE:W.RE,RI:W.RI};}
  /* Run goal (P-2): at least 2 runs a week, one of them long, also with the strength focus; time goals add one fast run. */
  var gr=gRun();if(gr){W={KA:W.KA,KB:W.KB,C:W.C,RH:Math.max(W.RH||0,7),RE:Math.max(W.RE||0,6),RI:GOALS[gr].g==="t"?Math.max(W.RI||0,6):W.RI};}
  Q.W=W;Q.mS=mS;Q.em0=em0;Q.gr=gr;Q.C=[];
}
/* the candidates: strength sessions (with the Skill Trial and the leg day before it), runs */
function raCands(Q){var s=Q.s,h=Q.h,c=Q.c,F=Q.F,cb=Q.cb,kickT=Q.kickT,strOK=Q.strOK,W=Q.W,mS=Q.mS,em0=Q.em0,gr=Q.gr,C=Q.C;
  function add(id,btn,wt,since,ok,why,min){ if(wt&&ok&&since>=(min||6)) C.push({id:id,btn:btn,sc:wt*cap(since)/7,why:why}); }
  var hardOK=!h.kcY&&!h.ranToday&&!kickT&&!h.oaY&&!cb.noHard&&!h.beg;
  /* Skill Trial every 14 ± 2 days for every emphasis (P-3, A-024): it takes the slot of the more due of Pull & push / Volume day (KA/KB), never
     Legs & full body (KC); the leg block of KA/KB comes along via ctx().legB;, not the day before kickboxing (unless it is 16 days old, so
     plans with kickboxing on alternate days still get it); it needs 2 weeks of strength
     history first. Deload weeks keep their own plan (returned above). */
  var lowE=em0==="lower"||em0==="glutes",chAB=chDue(s,h)&&!cb.noTest&&!painU("test")&&!h.oaY&&(!kickT||chGap(s,h)>=16||i80Pend(s,h))?(cap(h.KA)>=cap(h.KB)?"KA":"KB"):"",chG=chAB?gymTest("CH"):"",chW=chG||"The skill trial has been due for 2 weeks.";/* A-092: due as without a gym profile, only the test without its gear drops out (Today says which) */
  /* A due trial counts as a week-old session from its due day on and grows more urgent each day (A-024), so a recent
     Pull & push / Volume day (KA/KB) does not hold it back past 14 ± 2 days. */
  var chS=chAB?7+chGap(s,h)-13:0;
  /* A-088 (I-80): a real leg day before a due Skill Trial – once Pull & push / Volume day (KA/KB) of the training week are done
     and Legs & full body (KC) is missing, KC goes first; the trial takes the next KA/KB day. With a due trial only on its first
     due day (chGap ≤ 13, so the next upper-body day keeps 14 ± 2); later the trial goes first (P-3 in spirit). */
  var i80w="",i8=i80(s,h,kickT,cb,mS);if(i8){if(!chAB){if(i8===2&&!lowE)i80w=gW("legwk");}/* Legs & glutes has its own leg-day guard (week guard, A-032) */else if(chGap(s,h)<=13){chAB="";chS=0;i80w=gW("i80");}}
  add(chAB==="KA"?"CH":"KA","train",W.KA,chAB==="KA"?Math.max(h.KA,chS):h.KA,strOK&&!h.ranToday,chAB==="KA"?chW:NAMES.KA+" "+ago(h.KA)+".",mS);
  add(chAB==="KB"?"CH":"KB","train",W.KB,chAB==="KB"?Math.max(h.KB,chS):h.KB,strOK,chAB==="KB"?chW:NAMES.KB+" "+ago(h.KB)+".",mS);
  add("KC","train",W.C,h.KC,strOK&&!kickT&&!h.oaY&&!painU("kc")&&(!!i80w||!(F==="run"&&h.hardR<=1)),i80w||"Legs and full body "+ago(h.KC)+".",mS);
  var h3=hard3OK(s),lm=longMode(),kmOK=h.kmOK;if(!kmOK)hardOK=false;
  add("RH","run",W.RH,h.RH,hardOK&&(lm||h3),(lm?"Long run ":"Hard run ")+ago(h.RH)+".");
  add("RI","run",W.RI,h.RI,hardOK&&h.RH>=2&&h3,"Intervals "+ago(h.RI)+".",5);
  add("RE","run",W.RE,h.RE,kmOK&&!h.ranToday&&h.runs7<(F==="run"?5:3),"Easy run "+ago(h.RE)+".",F==="run"?2:3);
  if(gr&&h.kmOK&&h.runs7<2&&!h.ranToday&&h.run>=2&&!C.some(function(x){return x.btn==="run";})&&!strOK) C.push({id:"RE",btn:"run",sc:0.1,why:"Your goal needs 2 runs a week. Today an easy one."});
  Q.lowE=lowE;Q.chAB=chAB;Q.i80w=i80w;Q.lm=lm;
}
/* week guards and the order of the trial and the leg day: they change the scores of the candidates */
function raGuards(Q){var s=Q.s,h=Q.h,c=Q.c,F=Q.F,lowE=Q.lowE,chAB=Q.chAB,i80w=Q.i80w,lm=Q.lm,C=Q.C;
  /* Week guard (P-6): run steering may push strength out at the end of a training week. On its last 2 days a still
     missing leg session (≥ 2 per week) or, with lower/glutes, a missing Legs & full body (KC) gets priority over a run; in long-run
     mode a missing long run gets priority too. */
  var dLeft=6-Math.floor(Math.max(0,diff(D.start,s)))%7,w0=blkStart(s),wkL=[];for(var wi=D.logs.length-1;wi>=0;wi--){var wl=D.logs[wi];if(wl.d<w0)break;if(wl.d<s)wkL.push(wl);}/* A-054: this training week only, read from the end */
  var kcW=wkL.some(function(l){return l.id==="KC";});
  var rhW=wkL.some(function(l){return l.id==="RH";});
  /* A-035: the run focus promises strength twice a week (one of them with legs): on the last 3 days of a training week a
     missing second strength session gets priority too (a day earlier than the long run, so both fit). */
  var strW=wkL.filter(function(l){return STR[l.id];}).length;
  if(dLeft<=2&&!(c.cyc===6)&&F==="run")C.forEach(function(x){if(x.id==="RH"&&!rhW&&!lowE&&dLeft===2)x.sc*=1.6;});
  if(dLeft<=1&&!(c.cyc===6))C.forEach(function(x){if(x.id==="RH"&&longMode()&&!rhW&&!lowE)x.sc*=1.6;if(x.btn!=="train")return;if((lowE&&x.id==="KC"&&!kcW)||(!lowE&&h.legW<2&&{KA:1,KB:1,CH:1,KC:1}[x.id]))x.sc*=1.5;});
  /* A-053: a hard run on the second-last day would block a still missing Legs & full body (KC) on the last day (no strength after a
     hard run); with fewer hard runs it can land there, so it waits. */
  if(dLeft===1&&!(c.cyc===6)&&lowE&&!kcW&&!painU("kc"))C=C.filter(function(x){return !(x.id==="RI"||(x.id==="RH"&&!lm));});
  if(dLeft<=2&&!(c.cyc===6)&&F==="run"&&strW<2)C.forEach(function(x){if(x.btn==="train"&&{KA:1,KB:1,CH:1,KC:1}[x.id])x.sc*=1.6;});
  /* A-035 (N-5): from 14 days (deload days not counted) no run pushes a trial whose slot is open further out, so the gap
     holds 14 ± 2 with the run focus too. */
  /* With the run focus a due trial also goes before the other strength sessions (it brings the compact leg block). */
  if(chAB&&(chGap(s,h)>=14||F==="run")){var rmx=0;C.forEach(function(x){if(x.btn==="run"?chGap(s,h)>=14:(F==="run"&&x.id!=="CH"))rmx=Math.max(rmx,x.sc);});C.forEach(function(x){if(x.id==="CH"&&x.sc<=rmx)x.sc=rmx+0.01;});}
  /* A-088 (I-80): the leg day goes first */
  if(i80w){var kcx=C.filter(function(x){return x.id==="KC";})[0];if(kcx){var mx=0;C.forEach(function(x){if(x!==kcx)mx=Math.max(mx,x.sc);});kcx.sc=Math.max(kcx.sc,mx+0.01);}}
  Q.C=C;
}
function recTrain(s,loc,noKick){
  var r=recAll(s,noKick,true),h=hist(s),c=ctx(s),strOK=!h.strY&&!h.strToday&&!h.rhY&&!h.limitY&&h.hardRun<3;
  if(r.btn==="train"&&r.id==="CH"&&loc==="g"&&rdDay()===3){var ab2=cap(h.KA)>=cap(h.KB)?"KA":"KB";return {id:ab2,why:"Tired today: the Skill Trial waits for a fresher day. "+NAMES[ab2]+" "+ago(h[ab2])+"."};}
  if(r.btn==="train"&&r.id!=="RS"){
    if(loc==="g") return r;
    if(STR[r.id]) return {id:"HO",why:"Today without the gym: "+r.why};
    return {id:"HK",why:r.why};
  }
  if(loc==="h") return strOK&&Math.min(h.KA,h.KB,h.HO)>=3&&c.cyc!==6?{id:"HO",why:"Strength "+ago(Math.min(h.KA,h.KB,h.HO))+"."}:{id:"HK",why:"Today only technique at home."};
  if(r.id==="RS") return r;
  if(!strOK||c.cyc===6) return {id:h.skN<h.skT&&!gymSkOff()?"SK":"RS",why:"No heavy strength training today."};
  var best=[["KA",h.KA],["KB",h.KB],["KC",h.C]].filter(function(x){return !(x[0]==="KA"&&h.ranToday)&&!(x[0]==="KC"&&(h.oaY||painU("kc")));}).sort(function(a,b){return cap(b[1])-cap(a[1]);})[0];
  if(best&&best[1]>=3) return {id:best[0],why:(h.ranToday&&best[0]!=="KA"?"Already ran today, so no "+NAMES.KA+" today. ":"")+NAMES[best[0]]+" "+ago(best[1])+"."};
  return {id:selSk().length?"SK":"RS",why:"Strength sessions were done recently. Today "+(selSk().length?"technique.":"mobility.")};
}
