/* ================= Targets from the latest entries ================= */
/* P-5 progression: weight steps of about 5 % (at least 0.5 kg, rounded to 0.5 / 1 / 2.5 kg by load), three logs without
   progress (stall) take 10 % off the weight or 2 reps off and build up again, the top of a bodyweight range offers the next
   variation in one tap. The pause is measured per movement pattern (patLast). */
function kgUnit(w){return w<20?0.5:(w<50?1:2.5);}
function kgStep(w){var u=kgUnit(w);return Math.max(u,Math.round(Math.max(0.5,w*0.05)/u)*u);}
function kgRnd(x,w){var u=kgUnit(w);return Math.max(0,Math.round(x/u)*u);}
/* Only where the option list is a known progression: stage lists ("next stage") run upward, items with start variants
   (lv = [base, advanced]) run toward the advanced one. Gym-only weighted options and easier forms are never "next". */
var EASYV=/assist|negative|knee|incline|easier|between (two )?chairs|bench dips|wall push/i;
/* ===== A-039 step ladder (L2). Options stay in their stored order (variant indices are saved data); ORD lists the
   bodyweight forms of an item from easy to hard, so "Next variation" also works where the list mixes equipment.
   After the variations, every bodyweight progression gets fixed rungs (D.ex[key].lad 0–5): slow lowering 3 s, 5 s, a 2 s
   pause at the hardest point, 15 s less rest between sets, then a load (vest, backpack, plate) with normal weight steps.
   Holds in seconds skip the tempo rungs. A rung is offered after the top of the range twice in a row; the range starts
   again at the bottom. Source: [Q8] (repetitions, tempo and rest are valid overload where load is not possible). */
/* A-071: ladders for "I can do this already": b_neg (muscle-up transition, easy → hard) and the muscle-up skill drill (fixed
   item, keyed by vkey). */
var ORD={b_neg:[3,1,0,2],"f:Transition on a Smith machine, low bar, feet on floor":[1,0,2,3],x_sp:[2,1,0],x_lr:[2,1,0],x_aw:[2,1,0],x_be:[2,1,0],g_45:[2,1,0],h_dip:[2,0,1],a2_ww:[2,0,1],h_sq:[0,2,3],g_bss:[2,1,0],g_su:[2,1],
  c_calf:[0,1],h_ham:[0,2],g_ht:[2,3],h_pike:[1,0],c_lu:[2,0],ch_row:[3,0],a2_row:[0],u_row:[3],h_pull:[2,0],b_pu:[3,2],b2_dp:[2],g_fp:[2,1],x_db:[1,0],
  /* A-043 rotation sets: bodyweight forms easy → hard */
  r_lu1:[1,2],r_lu2:[1,2],r_bs1:[1,2],r_bs2:[1],r_su1:[1,2],r_su2:[1,2],r_rd1:[1,2],r_rd2:[2],r_kb1:[2],r_kb2:[2],r_fp1:[1,2],r_fp2:[1,2],r_45a:[1,2],r_45b:[2,1],
  r_ca1:[2,1],r_ca2:[1,2],r_gm1:[2],r_gm2:[2,1],r_db1:[1,2],r_db2:[1,2],r_pa1:[2],r_pa2:[1,2],r_sp1:[1,2],r_sp2:[1,2],r_lr1:[2,1],r_lr2:[1,2],r_aw1:[1,2],r_aw2:[1,2],r_ur1:[2],r_ur2:[2]};
var LADN=["","Slow lowering, 3 s","Slow lowering, 5 s","2 s pause at the hardest point","15 s less rest between sets","Add a load (vest, backpack or plate)"];
var LADC=["","Lower for 3 s on every rep.","Lower for 5 s on every rep.","Hold 2 s at the hardest point of every rep.","Rest 15 s less between sets than the block says.","Add a light load: about 2.5–5 kg to start, then the weight goes up."];
var LADMAX=5;
function ladOf(it,v){var st=it&&it.k&&D.ex[it.k+"#"+v];return st&&st.lad?st.lad:0;}
/* weight entry: the option has one, or the load rung of the ladder is reached */
function wOn(it,v){return !!(it.opts[v]&&it.opts[v].w)||(!it.f&&!it.iso&&!it.test&&ladOf(it,v)>=LADMAX);}
function ladNext(it,v){var l=ladOf(it,v),isS=it.unit.indexOf("s")===0;if(l>=LADMAX)return 0;var n=l+1;if(isS&&n<4)n=4;return n;}
/* top of the range twice in a row: the stored weakest set now and the previous log of the same variant */
/* one tap: the next rung, the range starts at the bottom (shown as "New step" until the next log) */
function ladTake(it,v){if(!it||!it.k)return false;var e=D.ex[it.k+"#"+v],nl=e&&ladNext(it,v);if(!nl)return false;e.lad=nl;e.r=it.lo;e.hold=true;e.stall=0;return true;}
function topTwice(it,v){var K=it.k+"#"+v,st=D.ex[K];if(!st||st.r<it.hi)return false;var L=D.logs,n=0;
  for(var i=L.length-1,i0=Math.max(0,L.length-400);i>=i0;i--){var l=L[i];if(l.bl||!l.ex||!own(l.ex,K))continue;var x=l.exs&&own(l.exs,K)?Math.min.apply(null,l.exs[K]):l.ex[K][0];if(x>=it.hi)n++;else break;if(n>=2)return true;}
  return false;}
/* A-071 "I can do this already": the next harder form any time (not only at the top of the range) – the ladder of ORD (also
   for fixed drills by vkey), else nextVar's direction; never a form Swap would refuse (it.swa: no duplicate in the session). */
function harderVar(it,v,loc){if(it.kx||it.test||it.iso||it.add||it.gx||it.anc)return -1;var key=vkey(it),a=avail(it,loc),ok=function(j){return a.indexOf(j)>=0&&(!it.swa||it.swa.indexOf(j)>=0);};
  if(own(ORD,key)&&(it.f||!/next stage/.test(it.up||"")&&!(it.lv&&it.lv[0]!==it.lv[1]))){var od=ORD[key],p=od.indexOf(v);if(p<0)return -1;for(var q=p+1;q<od.length;q++)if(ok(od[q]))return od[q];return -1;}
  /* I-67: ladders for "I can do this already" only (planning and "Next variation" keep nextVar): bodyweight top form → its weighted form */
  if(own(HLAD,key)&&!it.fx){var hl=HLAD[key],hp=hl.indexOf(v);if(hp>=0){for(var hq=hp+1;hq<hl.length;hq++)if(ok(hl[hq]))return hl[hq];return -1;}}
  if(it.f||it.fx)return -1;var nv=nextVar(it,v,loc);return nv>=0&&ok(nv)?nv:-1;}
var HLAD={c_pu:[3,2,0,1],a2_wpu:[3,2,0,1],a2_com:[3,2,0,1],b2_sw:[3,2,0,1],c_dip:[2,0,1],c_tib:[0,1]};
function nextVar(it,v,loc){if(it.kx||it.fx||it.test||it.iso||it.f)return -1;
  if(own(ORD,it.k)&&!/next stage/.test(it.up||"")&&!(it.lv&&it.lv[0]!==it.lv[1])){var od=ORD[it.k],p=od.indexOf(v),a0=avail(it,loc);if(p<0)return -1;
    for(var q=p+1;q<od.length;q++)if(a0.indexOf(od[q])>=0)return od[q];return -1;}
  var dir=/next stage/.test(it.up||"")?1:(it.lv&&it.lv[0]!==it.lv[1]?(it.lv[1]>it.lv[0]?1:-1):0);if(!dir)return -1;var a=avail(it,loc);
  /* A-037: a stage ladder ends at its highest stage ("Full …"); nothing after it is offered as the next step. */
  var top=-1;it.opts.forEach(function(o,i){if(top<0&&/^Full /i.test(o.n))top=i;});if(top>=0&&dir>0&&v>=top)return -1;
  for(var j=v+dir;j>=0&&j<it.opts.length&&!(top>=0&&dir>0&&j>top);j+=dir){var o=it.opts[j];if(a.indexOf(j)>=0&&o.req.indexOf("g")<0&&!EASYV.test(o.n))return j;}return -1;}
/* A-037 pause rule by rhythm (L1): the gap of an exercise is measured against the usual rhythm of its movement pattern
   (patKey), the median of its last 4 gaps. One step back only at ≥ 14 days and ≥ 1.5 × the rhythm, two steps at > 28 days
   and ≥ 2 × the rhythm; never twice in a row unless the stepped-back target was reached in between; never under the lower
   end of the range (unless the last value already was). With fewer than 2 known gaps the old rule holds (14 / 28 days).
   Paused days (P-7) count for no gap. Dates per pattern come from the logs (l.ex keys), the kit days (kitD) and D.ex;
   computed once per day and number of entries (RHC). No new data fields. */
var RHC={k:"",L:null,m:null},RHN=40,VPK={pull:1,push:1,legs:1,hinge:1,core:1};
function patDates(p){var L=D.logs,ln=L.length,ky=ln+"|"+(ln?L[ln-1].d:"")+"|"+(D.pause?D.pause.from+D.pause.to:"")+"|"+(D.pauseH||[]).length+"|"+Object.keys(D.kitD||{}).length;
  if(RHC.k!==ky||RHC.L!==L||RHC.D!==D||RHC.last!==L[ln-1]){var lm,i0=0,dp=0;if(grown(RHC,L)&&RHC.dp<8){lm=Object.create(RHC.lm);dp=RHC.dp+1;i0=RHC.n;}else lm={};
    /* A-051: per key (patKey), per pattern group ("@pull" …, from the logged keys and from l.vs, so the Core Blitz, holds and
       loaded fixed items count) and "@all"; each a short ascending list of the newest dates (copied on growth, never shared). */
    var put=function(pk,d){var a=lm[pk];if(!a){a=lm[pk]=[];}else if(i0&&!own(lm,pk)){a=lm[pk]=a.slice(-RHN);}if(a[a.length-1]!==d){a.push(d);if(a.length>2*RHN)lm[pk]=a.slice(-RHN);}};
    /* the entry that was newest last time is read again: saveTrain adds its l.vs after the entry is stored */
    for(var j=i0?i0-1:0;j<ln;j++){var l=L[j],ex=l.ex,vs=l.vs,any=0;if(ex)for(var q in ex){var i=q.indexOf("#");if(i>0){var k0=q.slice(0,i),g=patGrp(k0);put(patKey(k0),l.d);if(g!=="@all")put(g,l.d);any=1;}}
      if(vs&&typeof vs==="object")for(var pp in vs)if(own(vs,pp)&&vs[pp]>0&&own(VPK,pp)){put("@"+pp,l.d);any=1;}if(any)put("@all",l.d);}
    RHC={k:ky,L:L,D:D,lm:lm,n:ln,last:L[ln-1],m:{},dp:dp};}
  /* Per pattern: the newest dates of the logs plus kitD and D.ex, sorted once per state. */
  var r=RHC.m[p];if(r)return r;var m={},a=RHC.lm[p];if(a)for(var x0=Math.max(0,a.length-RHN);x0<a.length;x0++)m[a[x0]]=1;var kd=D.kitD||{};for(var x in kd)if(own(kd,x)&&typeof kd[x]==="string"&&grpHas(p,x))m[kd[x]]=1;
  for(var q in D.ex){var e=D.ex[q],i=q.indexOf("#");if(e&&e.d&&i>0&&grpHas(p,q.slice(0,i)))m[e.d]=1;}
  return RHC.m[p]=Object.keys(m).sort();}
/* A-051: deload and test weeks (cycle week 6) count for no gap, like paused days. */
var DLW={m:{}};
function dlDay(d){if(!D.start||d<D.start)return false;var w=Math.floor(diff(D.start,d)/7),L=D.logs,ln=L.length,e=D.easy||"";
  /* past weeks keep their answer while entries are only appended after them (week preview, a new log) */
  if(DLW.D!==D||DLW.st!==D.start||DLW.e!==e||DLW.L!==L)DLW={D:D,st:D.start,e:e,L:L,n:ln,last:L[ln-1],m:{}};
  else if(DLW.n!==ln||DLW.last!==L[ln-1]){if(grown(DLW,L)){var w0=Math.floor(diff(D.start,L[DLW.n].d)/7);for(var q in DLW.m)if(+q>=w0)delete DLW.m[q];}else DLW.m={};DLW.n=ln;DLW.last=L[ln-1];}
  var r=DLW.m[w];if(r===undefined)r=DLW.m[w]=(cycWk(d).ef-1)%6===5;return r;}
/* newest logged date of a pattern group up to t (logged keys and l.vs; kitD and D.ex come live through patLast) */
function grpLogLast(p,t){patDates(p);var a=RHC.lm[p];if(!a||!a.length)return "";var i=lbIdx(a,addD(t,1))-1;return i>=0?a[i]:"";}
function gapDays(a,z){var n=diff(a,z),o=0;if(n<=0)return 0;var p=D.pause||(D.pauseH&&D.pauseH.length);for(var d=a,i=0;d<z&&i<400;d=addD(d,1),i++)if(dlDay(d)||(p&&pausedDay(d)))o++;return Math.max(0,n-o);}
/* Usual rhythm of a pattern up to date d (median of the last 4 gaps up to d), null with fewer than 2 gaps. */
function rhythm(p,d){var a=patDates(p),g=[],e=lbIdx(a,d);if(e<a.length&&a[e]===d)e++;for(var i=e-1;i>0&&g.length<4;i--)g.push(gapDays(a[i-1],a[i]));
  if(g.length<2)return null;g.sort(function(x,y){return x-y;});var n=g.length;return n%2?g[(n-1)/2]:(g[n/2-1]+g[n/2])/2;}
function backSteps(gap,rh){if(rh==null)return gap>=14?(gap>28?2:1):0;return gap>28&&gap>=2*rh?2:(gap>=14&&gap>=1.5*rh?1:0);}
/* Was the last session of this variant itself a step back whose target was not reached? Then no second step back. */
function backTwice(it,v,step){var K=it.k+"#"+v,p=patGrp(it.k),h=[];D.logs.forEach(function(l){if(l.ex&&l.ex[K]&&l.d<TODAY)h.push([l.d,l.ex[K]]);});
  if(!h.length)return false;var last=h[h.length-1],dl=last[0],a=patDates(p),ai=lbIdx(a,dl);if(!ai)return false;
  var pg=a[ai-1],bl=backSteps(gapDays(pg,dl),rhythm(p,pg));if(!bl)return false;var prev=h.length>1?h[h.length-2][1]:null;if(!prev)return false;
  var rT=Math.max(Math.min(it.lo,prev[0]),Math.min(it.hi,prev[0])-bl*step),wT=prev[1]?kgRnd(prev[1]-bl*kgStep(prev[1]),prev[1]):0;
  return !(last[1][0]>=rT&&(last[1][1]||0)>=wT);}
function target(it,v){
  var o=it.opts[v], st=D.ex[it.k+"#"+v], isS=it.unit.indexOf("s")===0, step=isS?(it.hi-it.lo>=20?5:2):1, w=null, ow=wOn(it,v);
  if(!st) return {r:it.lo,w:null,note:"",first:true};
  /* A-081: Express in a deload week: the loads of the week, no step up */
  if(it.exdl) return {r:Math.max(1,Math.min(it.hi,st.r)),w:st.w||null,note:"Deload week: same load as last time, no step up."};
  var g=target0(it,v,o,st,isS,step,ow),lad=st.lad||0;if(lad){g.ladC=LADC[lad];if(lad>=LADMAX)g.wl=true;}
  if(g.top&&!ow&&!holdOn("str")&&nextVar(it,v,LOC())<0&&topTwice(it,v)){var nl=ladNext(it,v);if(nl){g.lad=nl;g.note="Top of the range twice: next step “"+LADN[nl]+"”.";}}
  return g;}
function target0(it,v,o,st,isS,step,ow){var w=null;
  w=st.w||null; var gp=patGrp(it.k), p0=patLast(it.k,st.d), pl=grpLogLast(gp,TODAY);if(pl>p0)p0=pl;var gap=gapDays(p0,TODAY), inc=w?kgStep(w):0, rh=rhythm(gp,p0), back=backSteps(gap,rh);
  if(back&&backTwice(it,v,step)) back=0;
  /* A-051: the exercise rested (rotation, phase change) while its pattern kept training: no weight step back, at most one rep
     less for getting used to the technique again. Only a real pause of the whole pattern steps back (below). */
  var gk=0;if(!back){var k0=patLast(it.k,st.d,1);gk=gapDays(k0,TODAY);if(!(gk>28&&backSteps(gk,rhythm(patKey(it.k),k0))))gk=0;}
  /* A-043: a rotation set that returns after a block pause steps back once, never twice (L5) */
  if(back>1&&it.rot) back=1;
  if(back){var fl=Math.max(1,Math.min(it.lo,st.r)), r0=Math.max(fl,Math.min(it.hi,st.r)-back*step), w0=(ow&&w)?kgRnd(w-back*inc,w):w;
    return {r:r0,w:w0,back:back,note:"Last entry "+gap+" days"+(rh?" (usual rhythm about "+Math.round(rh)+" days)":"")+": "+(back===2?"two steps":"one step")+" back."};}
  if(cbInfo(TODAY).low) return {r:Math.min(it.hi,Math.max(st.r,1)),w:w,note:"Comeback after a break: same target as last time, no step up yet."};
  if(st.hold&&st.lad&&st.r===it.lo) return {r:it.lo,w:w,note:"New step: "+LADN[st.lad]+". Start at the bottom of the range."};
  if(st.hold) return {r:Math.min(it.hi,Math.max(st.r,1)),w:w,note:"At the limit last time: same target."};
  if((st.stall||0)>=3&&!holdOn("str")){
    if(ow&&w){var w1=kgRnd(w*0.9,w);if(w1>=w)w1=kgRnd(w-kgUnit(w),w);
      return {r:Math.min(it.hi,Math.max(st.r,it.lo)),w:w1,note:"Three times without progress: 10 % lighter, then build back up.",low:true,reset:true};}
    var rr=Math.max(Math.max(1,Math.min(it.lo,st.r)),Math.min(it.hi,st.r)-2*step),dd=Math.min(it.hi,st.r)-rr;
    return {r:rr,w:w,note:"Three times without progress: "+(dd>0?dd+" "+(isS?"s":"reps")+" fewer":"hold at the bottom of the range")+", then build back up.",low:true,reset:true};}
  /* A-051: return after a rest of the exercise (rotation, phase change, > 28 days) while the pattern trained: at most one rep
     less, weight holds (a new block range that moved its bottom above the last value aims for its bottom, below). */
  if(gk&&!(ow&&w&&st.r<it.lo)){var flr=Math.max(1,Math.min(it.lo,st.r)),rb=Math.max(flr,Math.min(it.hi,st.r)-(isS?step:1));
    return {r:rb,w:w,ret:true,note:"Back after "+gk+" days (the movement pattern kept training): "+(rb<Math.min(it.hi,st.r)?"one "+(isS?"step":"rep")+" less":"same target")+(ow&&w?", same weight":"")+"."};}
  if(st.r>=it.hi){ if(ow&&w) return {r:it.lo,w:w+inc,note:"Last time "+st.r+" at "+fmtKg(w)+" kg: weight up.",top:true};
    return {r:it.hi,w:w,note:"Top of the range reached"+(it.up?". Next step: "+it.up:"")+". If it stays easy, "+(nextVar(it,v,LOC())>=0?"take the next variation.":"swap the variation."),top:true}; }
  /* A-051 (N-12): the block's range moved its bottom above a value that was inside the normal range: no failure, the weight
     holds and the target is the new bottom. */
  if(st.r<it.lo&&ow&&w&&it.lo0!=null&&st.r>=it.lo0) return {r:it.lo,w:w,rng:true,note:"New range this block ("+it.lo+"–"+it.hi+"): same weight, aim for "+it.lo+"."};
  if(st.r<it.lo){ if(ow&&w) return {r:it.lo,w:kgRnd(w-inc,w),note:"Last time only "+st.r+": weight down.",low:true};
    return {r:Math.max(1,st.r+1),w:w,note:"Below the range. Easier variation or band via “Swap” until "+it.lo+" are clean.",low:true}; }
  return {r:Math.min(it.hi,st.r+step),w:w,note:"Last time "+st.r+(ow&&w?" at "+fmtKg(w)+" kg":"")+"."};
}
function setsOf(it,b,c,id){ if(b&&b.rounds){var r=rounds(b,c,id);return b.lowb&&it.ts!=null?Math.min(it.ts,r):r;} var n=parseInt(String(it.sets),10); if(it.ts!=null) return it.ts; return isNaN(n)?1:n; }

