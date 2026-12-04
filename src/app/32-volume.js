/* ===== P-5 volume: direct working sets per movement pattern (l.vs) and a set band per pattern and 7 days. =====
   Same counting as legSets (F/T/I items never count). Old logs without vs use an estimate per session type; logged past
   days (bl) carry no exercise values and never count. rounds() takes the high count when every pattern of the block is
   under its band and the low one when one is over it; else the old rule. design() keeps the 60–90 min frame. */
var VPAT=["pull","push","legs","hinge","core"];
var VSEST={KA:{pull:8,push:8,core:3},KB:{pull:8,push:8,core:3},KC:{legs:9,hinge:3,pull:6,core:3},CH:{pull:6,push:4,legs:4},HO:{pull:6,push:6,legs:6,core:3},DL:{pull:4,push:4},TE:{pull:2,push:2}};
/* Pattern per item key (patKey, so gym, home, Field kit "mx_" and favourite "fav_" copies share it). Arms, shoulder care,
   forearms, mobility and skill holds count for no pattern. Leg keys match LEGK. */
/* A-026: hip abduction (abductor machine, banded abduction, side-lying leg raises, fire hydrants: key g_ab) is leg
   accessory and counts for no pattern, like the running prehab abduction c_gm; it is no hip hinge. Logs written since
   carry vm = VMAP; for older logs logVs() reads their sets by the new mapping (the logs themselves stay as they are). */
/* A-027 mapping (doctrine): hip extension = hinge (x_be bench, a_hyp); knee flexion (leg curl, Nordic curl) = legs (A-064: hinge);
   by variant: b_jump (swing hinge, jumps legs), x_be (home variants superman holds and bird dog core), u_cur (only chin-up
   negatives pull), u_tri push. Calf raises (c_calf) and hip abduction (g_ab) are leg accessory without a pattern and do not
   count for legs + hinge ≥ 10 or the 6 leg sets of a leg session. The Core Blitz counts for core (rounds / 2 sets), fixed
   items with real load by their pattern (it.fp, it.fv sets: one set per started 10 reps of the dose).
   Logs written since carry vm = VMAP (3 since A-035); older logs are read through logVs() by this mapping, the logs stay unchanged. */
/* A-035: triceps work of Volume day (KB) (b2_tr) counts as pressing too (VMAP 3); logs before carry it under no pattern. */
var VMAP=4,V1P={c_calf:"legs",x_be:"core",u_tri:"",u_cur:"",b_jump:"hinge",c_rdl:"hinge",h_ham:"hinge",b2_tr:""};
var PATK=(function(){var m={},t={pull:"a2_com a2_row a2_wpu a_expu a_lat a_row b2_lr b2_sw b_er b_fr b_neg c_pu ch_row fl_pull gl_pull h_pull mu_neg mu_pro u_row r_ur1 r_ur2 y_bor y_smr y_apm y_wch y_chu z_mhr",
  push:"z_ibp z_dfl z_lhf z_arn z_tkb z_kcp y_bp y_cgb y_ohp y_idp y_cfly y_fepu y_cot y_sip y_fly a2_dtp a2_fl a2_ww a_pike a_sbd b2_am b2_dl b2_dp b2_tr b_pk b_pu c_dip ch_push gl_dip gl_push h_dip h_pike h_pu pl_pu u_sh u_tri",
  legs:"z_smq z_rnd z_srl z_sld y_fsq y_slp y_sss y_brl y_hs y_le l_sq c_lu g_bss g_su gl_sq h_sq r_lu1 r_lu2 r_bs1 r_bs2 r_su1 r_su2",hinge:"z_rkp z_ssd z_ghr y_tbd y_drd y_bht y_slht y_smht y_dl c_rdl g_ht g_kb g_rdl g_fp g_45 h_ham b_gl b_jump a_hyp gl_ht gl_rdl x_be r_rd1 r_rd2 r_kb1 r_kb2 r_fp1 r_fp2 r_45a r_45b",
  core:"z_cru z_mcr z_rtw z_mbs z_tgu y_fc y_hb y_pl y_jk x_aw x_db x_lr x_pal x_sp kp_pal kp_rot r_db1 r_db2 r_pa1 r_pa2 r_sp1 r_sp2 r_lr1 r_lr2 r_aw1 r_aw2"};Object.keys(t).forEach(function(p){t[p].split(" ").forEach(function(k){m[k]=p;});});return m;})();
/* Variant names that move to another pattern than their item key (knee flexion, jumps, home back-extension forms, chin-up negatives).
   A-064 (doctrine of the Captain): knee flexion trains the hamstrings and counts to the posterior chain (hinge) [Q68][Q69];
   adductor forms are their own pattern-free group (kitGroup "hipad") [Q70], also the adductor form of the side-plank rotation. */
var PATN={"Leg curl machine":"hinge","Seated leg curl":"hinge","Lying leg curl":"hinge","Nordic Curls":"hinge","Nordic curls, feet under the sofa":"hinge","Short-lever adductor plank":"","Box Jumps":"legs","Jumping Squats":"legs","Kettlebell Swings":"hinge",
  "Superman holds":"core","Bird dog":"core","Back extension bench":"hinge","Chin-up negatives":"pull"};
var EMPAT={lower:["legs","hinge"],glutes:["hinge"],upper:["pull","push"],core:["core"]};
var GPAT={pull:"pull",dips:"push",push:"push",sq:"legs",ht:"hinge",rdl:"hinge",mu:"pull",fl:"pull",hs:"push",pl:"push",ls:"core"};
function itPat(it,v){if(!it||it.f||it.iso||it.test||!it.k)return "";var k=patKey(it.k);if(v==null)v=it.opts?curVar(it,LOC()):-1;var n=v>=0&&it.opts[v]?it.opts[v].n:"";
  if(own(PATN,n))return PATN[n];return own(PATK,k)?PATK[k]:"";}
/* Leg keys (legs + hinge) derived from PATK; legSets() counts by the pattern of the shown variant. */
var LEGK=(function(){var m={};Object.keys(PATK).forEach(function(k){if(PATK[k]==="legs"||PATK[k]==="hinge")m[k]=1;});return {keys:m,test:function(k){return own(m,patKey(k));}};})();
/* Muscle group for Field kit and Never replacements (M-2): from the pattern; the name rules only for pattern-free items. */
var PGRP={pull:"pull",push:"push",legs:"knee",hinge:"hip",core:"core"},GRPP={pull:"pull",push:"push",knee:"legs",hip:"hinge",core:"core"};
function poolPat(g,n){return own(PATN,n)?PATN[n]:(GRPP[g]||"");}
function fPat(it){return it&&it.f&&it.fp?it.fp:"";}
function blitzSets(ab){return ab?Math.round(ab.rounds/2):0;}
function vsZero(){return {pull:0,push:0,legs:0,hinge:0,core:0};}
/* Sets per pattern of a strength log by today's mapping. A log from before A-026 (no vm) still counts the sets of a
   remapped exercise under its old pattern; they are taken off it (its default 3 sets, as the log keeps no set count). */
/* Old logs by today's mapping: an exercise whose pattern changed has its sets (its default 3, the log keeps no set count)
   moved from the old pattern to the new one; a done Core Blitz adds its core sets. Field kit copies ("mx_") keep their key. */
var KEYV=null;function keyVar(k,i){if(!KEYV){KEYV={c_rdl:["Romanian deadlift","Leg curl machine","Nordic Curls","Seated leg curl","Lying leg curl"]};var cat=favCatalog();Object.keys(cat).forEach(function(n){var it=cat[n].it;if(it.k&&!KEYV[it.k])KEYV[it.k]=it.opts.map(function(o){return o.n;});});}var a=KEYV[k];return a&&a[i]||"";}
function oldPat(k,vm){if(k==="g_ab")return vm<1?"hinge":"";if(own(V1P,k))return V1P[k];return own(PATK,k)?PATK[k]:"";}
/* A-064: patterns of variants before VMAP 4 (knee flexion counted for legs, the adductor plank for core). */
var V4N={"Leg curl machine":"legs","Nordic Curls":"legs","Nordic curls, feet under the sofa":"legs","Short-lever adductor plank":"core"};
function oldPat4(q,b){var h=q.split("#");if(/^mx_/.test(h[0]))return b;var n=keyVar(patKey(h[0]),+h[1]);return own(V4N,n)?V4N[n]:b;}
function newPat(q){var h=q.split("#"),k=patKey(h[0]),n=/^mx_/.test(h[0])?"":keyVar(k,+h[1]);return own(PATN,n)?PATN[n]:(own(PATK,k)?PATK[k]:"");}
function logVs(l){var v=l.vs;if(!v)return VSEST[l.id]||null;var vm=l.vm||0;if(vm>=VMAP)return v;var o={pull:v.pull||0,push:v.push||0,legs:v.legs||0,hinge:v.hinge||0,core:v.core||0},ch=false;
  if(l.ex)Object.keys(l.ex).forEach(function(q){var k=patKey(q.split("#")[0]),b=/^mx_/.test(q)?(own(PATK,k)?PATK[k]:""):newPat(q),a=vm>=2?(k==="b2_tr"&&vm<3?"":oldPat4(q,b)):oldPat(k,vm);if(a===b)return;ch=true;if(a)o[a]=Math.max(0,o[a]-3);if(b)o[b]=Math.min(60,o[b]+3);});
  if(l.abs&&vm<2){o.core=Math.min(60,o.core+({CH:1,TE:1,DL:1}[l.id]?2:4));ch=true;}
  return ch?o:v;}
function volSets(s,c,id){var t=vsZero();s.blocks.forEach(function(b){if(D.short&&b.p>1)return;b.items.forEach(function(it){var q=curVar(it,LOC()),p=itPat(it,q),fp=fPat(it);if(q<0||painHit(it.opts[q].n))return;if(fp){t[fp]+=it.fv||1;return;}if(!p)return;t[p]+=setsOf(it,b,c,id);});});
  t.core+=blitzSets(s.ab);
  VPAT.forEach(function(p){t[p]=Math.min(60,t[p]);});return t;}
var VSC={};
function vs7(s){var n=D.logs.length,key=s+"|"+n+"|"+(n?D.logs[n-1].d+D.logs[n-1].id:"");if(VSC.L===D.logs&&VSC.k===key)return VSC.v;
  var t=vsZero(),first="";D.logs.forEach(function(l){if(!STR[l.id]||l.bl)return;if(!first||l.d<first)first=l.d;var x=diff(l.d,s);if(x<0||x>6)return;var v=logVs(l);if(v)VPAT.forEach(function(p){t[p]+=v[p]||0;});});
  t.on=!!first&&diff(first,s)>=7;VSC={L:D.logs,k:key,v:t};return t;}
function goalPat(){var g=D.goal;return g&&GOALS[g.k]?(GPAT[g.k]||""):"";}
function pzAge(g){return diff(g.pz,TODAY)-pausedIn(g.pz,TODAY);}
function plBoost(){var g=D.goal;if(!(g&&g.pz&&goalPat()))return false;var a=pzAge(g);return a<21||(!!g.pk&&a<42);}
/* A-056 c (N-6, doctrine): in the strength and skill accent blocks a pattern outside the emphasis and goal may sit at ⅔ of
   its lower band limit (8 → 6 sets a week) while its intensity stays: a third of the building volume keeps strength and size
   [Q56][Q57], and an accent block shifts the weight on purpose [Q53]. The design is unchanged; t42 measures each block
   against this floor. */
function bandLo(p,acc){var lo=vBand(p)[0];return !vHot(p)&&(acc==="str"||acc==="skill")?Math.ceil(lo*2/3):lo;}
function vHot(p){return goalPat()===p||(EMPAT[emph()]||[]).indexOf(p)>=0;}
/* A-111 (D-16): two fixed bands – 8–14 sets per 7 days, 12–20 for the emphasis/goal pattern. The volume block raises the
   upper limit of the emphasis/goal pattern by 2 and the skill block keeps it near its lower edge (accent blocks, until A-112). */
function vBand(p){var hot=vHot(p),b=hot?[12,20]:[8,14];
  var ac=accNow();if(ac==="vol"&&hot)b=[b[0],b[1]+2];else if(ac==="skill")b=[b[0],Math.max(b[0]+4,b[1]-2)];return b;}
/* A-111: a leg/hinge block whose pattern is under its band lower limit over the 7 days (no extra legs + hinge floor) */
function legLow(b){var t=vs7(TODAY);return t.on&&b.items.some(function(it){var p=itPat(it);return (p==="legs"||p==="hinge")&&curVar(it,LOC())>=0&&t[p]<vBand(p)[0];});}
function volBias(b){var P={};b.items.forEach(function(it){var p=itPat(it);if(p&&curVar(it,LOC())>=0)P[p]=1;});var ps=Object.keys(P);if(!ps.length)return 0;
  var t=vs7(TODAY);if(!t.on)return 0;
  if(ps.some(function(p){return t[p]>vBand(p)[1];}))return -1;
  if(ps.every(function(p){return t[p]<vBand(p)[0];}))return 1;return 0;}
/* A-111 (D-16): one upper limit per pattern. cap[p] = what today's session may add to pattern p: the band upper limit plus
   its tolerance (pkLim: + 2 emphasis/goal, + 4 the others, core none) minus the sets of the last 6 days (every logged set,
   today's own logs excluded, so a logged session does not shrink afterwards). bandFit() cuts single sets while a pattern
   is over it; there is no share per session. cap._u = the sets of the 6 days. */
function bandCaps(id){var t=vsZero(),cap={};
  D.logs.forEach(function(l){if(!STR[l.id]||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>6)return;var v=logVs(l);if(!v)return;VPAT.forEach(function(p){t[p]+=v[p]||0;});});
  var u=pgU(t);VPAT.forEach(function(p){cap[p]=Math.max(0,pkLim(p)-u[p]);});cap._u=u;return cap;}
/* A-029 Tired doctrine (control station after research: Bell et al. 2023, Sports Medicine – Open 9:87; Spiering et al. 2021,
   J Legs & full body (KC)ond Res 35(5)): a tired day is a volume deload for one day. About a third fewer working sets (3 → 2, 4 → 3,
   at least 2 per exercise), circuits one round less, load and variation unchanged; every set ends 3–4 reps before failure,
   no tests and no max attempts. Accessory and circuits give way first; anchor and skill stay, only shorter. The duration
   follows from that, never under 45 min (DURMIN); warm-up and cool-down stay complete. Each step is undone if it takes the
   session under 45 min, a leg session under 6 leg sets or legs + hinge of the 7 days under 10. */
/* A-047 Tired doctrine (control station): measured on the whole session. Target about a third fewer working sets of the
   session (T = ⅔ of the normal count, ± 1). Order: first whole accessory and circuit exercises go (D1 rank from the bottom:
   pure accessory, shoulder stability, secondary circuits, the emphasis/leg block's companions), then one set less per
   exercise (floor 2) and circuits one round less (floor 2), the anchor and goal anchor last; they always stay. Load and
   variation unchanged, 3–4 reps in reserve, no tests, never under 45 min (DURMIN), warm-up and cool-down complete. The weekly
   floor legs + hinge ≥ 10 holds over the week, not on the tired day: a leg session may go down to its anchor + 1 exercise
   (≥ 4 leg sets). Sources: Bell et al. 2023; Spiering et al. 2021. */
function tWork(s,c,id){var n=0;s.blocks.forEach(function(b){if(b.warm||b.cool||(D.short&&b.p>1))return;/* A-052 (M-3): blocks hidden by Limited time do not count */b.items.forEach(function(it){if(!it.k||it.f||it.iso||it.test||curVar(it,LOC())<0)return;n+=setsOf(it,b,c,id);});});return n;}
function tiredCut(s,c,id,est){var ch=false,lg0=legSets(s,c,id),W=tWork(s,c,id),T=Math.round(W*2/3);
  function ok(){return (D.short||est()>=DURMIN)&&!(lg0>=4&&legSets(s,c,id)<Math.min(4,lg0));}
  function live(b){return !(b.warm||b.cool||b.add||b.trial||b.rehab||(D.short&&b.p>1));}
  function anc(it){return !!(it&&(it.anc||it.gx));}
  function work(it){return it.k&&!it.f&&!it.iso&&!it.test&&curVar(it,LOC())>=0;}
  function core(b){return b.gx||b.skill||b.mu||b.hsb||b.lng||b.jump;}
  function left(b){return b.items.filter(work).length;}
  /* 1 whole exercises */
  function drop(b,keep){for(var i=b.items.length-1;i>=0&&W>T;i--){var it=b.items[i];if(!work(it)||anc(it)||it.add||left(b)<=keep)continue;var n=setsOf(it,b,c,id);if(W-n<T-1)continue;
      it.gone=1;it.tdrop=1;if(ok()){W=tWork(s,c,id);ch=true;}else{delete it.gone;delete it.tdrop;}}}
  var bl=s.blocks.filter(live),rv=bl.slice().reverse();
  rv.forEach(function(b){if(b.acc)drop(b,0);});
  rv.forEach(function(b){if(b.sh)drop(b,1);});
  rv.forEach(function(b){if(!b.acc&&!b.sh&&!b.fav&&!core(b)&&!b.lowb&&!b.legs&&b.rounds)drop(b,1);});
  rv.forEach(function(b){if((b.lowb||b.legs)&&!core(b))drop(b,b.items.some(anc)?2:1);});
  /* 2 one set / one round less (floor 2): accessory, circuits, single exercises, then anchor and goal anchor */
  function cutR(b){if(W<=T)return;var r=rounds(b,c,id),k=b.items.filter(work).length;if(r<=2||!k||W-k<T-1)return;var o=b.tr;b.tr=r-1;if(ok()){b.rdc=1;W=tWork(s,c,id);ch=true;}else b.tr=o;}
  function cutI(b,it){if(W<=T||!work(it))return;var n=setsOf(it,b,c,id);if(n<=2)return;var o=it.ts;it.ts=n-1;if(ok()){it.rdc=1;W=tWork(s,c,id);ch=true;}else if(o==null)delete it.ts;else it.ts=o;}
  function circ(b){return b.rounds&&!b.lowb;}
  bl.forEach(function(b){if(b.acc){if(circ(b))cutR(b);else b.items.forEach(function(it){cutI(b,it);});}});
  bl.forEach(function(b){if(!b.acc&&!core(b)&&circ(b))cutR(b);});
  bl.forEach(function(b){if(!b.acc&&!circ(b))b.items.forEach(function(it){if(!anc(it))cutI(b,it);});});
  bl.forEach(function(b){if(core(b)&&circ(b))cutR(b);});
  bl.forEach(function(b){if(!circ(b))b.items.forEach(function(it){if(anc(it))cutI(b,it);});});
  /* 3 a long skill block to its standard form */
  s.blocks.forEach(function(b,x){if(W<=T||!b.lng||!live(b))return;var nb=SKB(b.lng[0],false,b.lng[1]);if(b.gx)nb.gx=1;if(FAVIDS[id])favDef(nb);s.blocks[x]=nb;painFix(s);if(ok()){W=tWork(s,c,id);ch=true;}else s.blocks[x]=b;});
  return ch;}
/* A-029: three tired days within 7 days → a passive hint toward the existing easy week (the user decides). */
function tired3(){if(!D.opt||!D.opt.ready||easyOpen()||ctx(TODAY).cyc===6)return false;var n=D.logs.filter(function(l){var x=diff(l.d,TODAY);return l.rd===3&&x>=0&&x<7;}).length;
  var d=D.days&&D.days[TODAY];if(d&&d.ready===3&&!onDay(TODAY).some(function(l){return l.rd===3;}))n++;return n>=3;}
/* A-032: under the band a leg session stays one (≥ 6 leg sets, A-009). With lower/glutes only where it is needed: Legs & full body (KC),
   or a training week that still needs a second leg session besides Legs & full body (KC) (a goal anchor alone does not lock it). */
function legKeep(id,lg0){if(lg0<6)return false;var e=emph();if(id==="KC"||(e!=="lower"&&e!=="glutes")||painU("kc"))return true;
  /* with lower/glutes Legs & full body (KC) comes every training week and every session carries leg work, so a session only has to
     stay a leg session while the week still needs it besides Legs & full body (KC) */
  var w0=blkStart(TODAY),kc=!D.logs.some(function(l){return l.id==="KC"&&l.d>=w0&&l.d<=TODAY;});return hist(TODAY).legW+(kc?1:0)<2;}
/* A-111 (D-16): bandFit cuts single sets while the 7 days (6 days + today) of a pattern would pass its upper limit plus
   tolerance (cap). Order: pure accessory → secondary blocks → main blocks → favourites → leg block → emphasis block (its
   exercises one by one, the anchor last); a unit is cut first only while every pattern it trains is over. Then the Core
   Blitz gives (full → compact → none) while core is over, and last a circuit that holds an over pattern gives a round even
   when another of its patterns has room, as long as that one keeps its band floor (bandLo) over the 7 days. Never below 2 sets or rounds, and a leg session keeps ≥ 6 leg sets (A-009,
   legKeep). Favourites stay and give sets down to 2 at most. Warm-up, cool-down, skill blocks, tests, fixed load items, the
   goal anchor and the user's additions are never cut. No time floor: the session lasts as long as its content (D-16). */
function bandFit(s,c,id,cap,est){var U=[],ch=false,lg0=legSets(s,c,id);
  s.blocks.forEach(function(b,bi){
    if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||(D.short&&b.p>1))return;
    var its=b.items.filter(function(it){return itPat(it)&&!it.gx&&curVar(it,LOC())>=0;});if(!its.length)return;
    var pr=b.acc?0:(b.lowb?5:(b.legs?4:(b.fav?3:(b.p>1?1:2))));
    if(b.lowb)its.forEach(function(it){U.push({b:b,its:[it],pr:it.anc?6:5,i:bi});});
    else if(b.rounds)U.push({b:b,its:its,r:1,pr:pr,i:bi});else its.forEach(function(it){U.push({b:b,its:[it],pr:pr,i:bi});});});
  function cur(x){return x.r?rounds(x.b,c,id):setsOf(x.its[0],x.b,c,id);}
  function legOK(){return !(legKeep(id,lg0)&&legSets(s,c,id)<6);}
  /* a mixed circuit gives a round only while each of its patterns with room keeps its band floor over the 7 days (bandLo, ⅔ doctrine A-059) */
  function loOK(x,v){var n={};x.its.forEach(function(it){var p=itPat(it);n[p]=(n[p]||0)+1;});return Object.keys(n).every(function(p){return v[p]>cap[p]||cap._u[p]+v[p]-n[p]>=bandLo(p,accNow());});}
  for(var g=0;g<200;g++){var v=volSets(s,c,id),over=VPAT.filter(function(p){return v[p]>cap[p];});if(!over.length)break;
    var best=null,mix=null;U.forEach(function(x){if(x.no||cur(x)<=2)return;var all=x.its.every(function(it){return over.indexOf(itPat(it))>=0;});
      if(all){if(!best||x.pr<best.pr||(x.pr===best.pr&&x.i>best.i))best=x;}
      else if(x.r&&x.its.some(function(it){return over.indexOf(itPat(it))>=0;})&&loOK(x,v)&&(!mix||x.pr<mix.pr||(x.pr===mix.pr&&x.i>mix.i)))mix=x;});
    if(!best&&over.indexOf("core")>=0&&s.ab){var ab0=s.ab,ar=ab0.rounds,am=ab0.mini;if(am)s.ab=null;else{ab0.rounds=4;ab0.mini=true;}ch=true;continue;}
    best=best||mix;if(!best)break;
    var o=best.r?best.b.tr:best.its[0].ts,n=cur(best)-1;if(best.r)best.b.tr=n;else best.its[0].ts=n;
    if(!legOK()){if(best.r){if(o==null)delete best.b.tr;else best.b.tr=o;}else{if(o==null)delete best.its[0].ts;else best.its[0].ts=o;}best.no=1;}else ch=true;}
  return ch;}
var FUNX=[["abd",/abduct|band walks?|fire hydrants?|side-lying leg raises|clamshells?/i],["add",/adduct|copenhagen/i],["rear",/reverse fl|rear delt|pull-aparts?|t-raises?/i],["fp",/face pulls?/i],["lat",/lateral raises?/i],["tib",/tibialis|shin/i],["sa",/serratus|scapula push-ups plus/i]];
function funOf(n){for(var i=0;i<FUNX.length;i++)if(FUNX[i][1].test(n))return FUNX[i][0];return "";}
/* A-059: no exercise and no function twice in a session (outside warm-up/cool-down): every step that brings an exercise in
   (band swap, emphasis swap, the under-60 fill, the emphasis extra, the goal swap) asks sesHas first; skip = the item it
   replaces. Without a valid replacement the step does not happen. */
function sesHas(s,m,skip){var loc=LOC(),q=curVar(m,loc);if(q<0)return false;var n=m.opts[q].n,f=funOf(n),pk=m.k?patKey(m.k):"";
  return s.blocks.some(function(b){if(b.warm||b.cool)return false;return b.items.some(function(it){if(it===m||it===skip||it.gone)return false;var v=curVar(it,loc);if(v<0)return false;var nn=it.opts[v].n;
    return nn===n||(f&&funOf(nn)===f)||(pk&&it.k&&patKey(it.k)===pk);});});}
/* A-060: no duplicate out of the base plan itself. planDedup(s) runs in S() after the filters and before design() (so the
   design measures and fills the cleaned session) and once more after it, over every slot outside warm-up/cool-down:
   same name, same function or same patKey counts as a duplicate (like sesHas).
   - A test whose exercise is already a training slot (goal anchor "Barbell hip thrust" + lower-body test, "Clean pull-ups"
     goal + pull test …) merges into that slot: its first set is the trial (it.tsv), the value counts for test and goal,
     the test item goes (it.tsg). A fixed or hold slot cannot carry a test: there the other slot gives way.
   - Otherwise the later slot gives way (an anchor, goal anchor, favourite or test never does; then the other one): another
     form of the same item nearest in its list (it.fx, it.ddv, progression stays at its own key), else for a progression
     item a catalogue exercise of the same group (it.ddx), else it goes (it.gone, it.ddg) and design() fills the time. */
function dupWhy(a,b,loc){var va=curVar(a,loc),vb=curVar(b,loc);if(va<0||vb<0)return "";var na=a.opts[va].n,nb=b.opts[vb].n;if(na===nb)return "name";
  var f=funOf(na);if(f&&f===funOf(nb))return "fun";if(a.k&&b.k&&patKey(a.k)===patKey(b.k))return "key";return "";}
function ddFix(it,b){return !!(it.anc||it.gx||it.test||it.add||b.fav||isFavIt(it));}
/* A-061 (I-50): the lower-body trial measures max clean reps at one exercise's working weight; that is its unit. Merged
   into a slot with another weight store (the goal anchor gl_ht carries its own weight, the Legs & full body (KC) anchor g_ht another),
   the value is a different measurement: it goes into its own series "lbx" (tv.lbx, record and progress test:lbx), so the
   lb series, its last-trial line and its record compare only like with like. No conversion between weights (a rep-max
   formula would add a model error). Merged into the anchor of the same store, it stays "lb". */
function lbKey(t,it,loc){return isLb(t.test)&&t.lk!==it.k+"#"+curVar(it,loc)?"lbx":t.test;}
function planDedup(s){var loc=LOC(),L=[],cat=null,n0=0;
  s.blocks.forEach(function(b){if(b.warm||b.cool||b.add||(D.short&&b.p>1))return;b.items.forEach(function(it,ii){L.push({it:it,b:b,ii:ii});});});
  function live(x){return !x.it.gone&&curVar(x.it,loc)>=0;}
  function clash(it,self){for(var i=0;i<L.length;i++){var y=L[i];if(y.it===self||y.it===it||!live(y))continue;if(dupWhy(it,y.it,loc))return y;}return null;}
  function cp(it){var t={};Object.keys(it).forEach(function(k){t[k]=it[k];});return t;}
  function swapIn(x,n){x.b.items[x.ii]=n;x.it=n;}
  function drop(x,m){var t=cp(x.it);t.gone=1;t[m]=1;swapIn(x,t);}
  function yieldIt(x){var it=x.it,v=curVar(it,loc),a=avail(it,loc).filter(function(q){return q!==v;});
    a.sort(function(p,q){return Math.abs(p-v)-Math.abs(q-v)||p-q;});
    for(var i=0;i<a.length;i++){var t=cp(it);t.fx=a[i];if(!clash(t,it)){delete t.def;t.ddv=it.opts[v].n;swapIn(x,t);return;}}
    if(it.k&&!it.f&&!it.iso){var g=kitGroup(it);cat=cat||favCatalog();var pick=null;
      repCat(cat,g,loc,{ok:function(c0){var t=cp(c0.it);t.fx=c0.v;if(clash(t,it))return false;pick=t;return true;}});
      if(pick){delete pick.def;delete pick.lv;["ts","nx","px","pxk"].forEach(function(f){if(it[f]!=null)pick[f]=it[f];});pick.ddx=it.opts[v].n;swapIn(x,pick);return;}}
    drop(x,"ddg");}
  for(var i=0;i<L.length;i++){var x=L[i];if(!live(x))continue;
    for(var j=0;j<i;j++){var y=L[j];if(!live(y)||!live(x))continue;if(!dupWhy(y.it,x.it,loc))continue;n0++;
      var tst=x.it.test?x:(y.it.test?y:null),oth=tst===x?y:x;
      if(tst&&!oth.it.test&&oth.it.k&&!oth.it.f&&!oth.it.iso&&!oth.it.tsv){var t0=tst.it,m=cp(oth.it),tk=lbKey(t0,oth.it,loc),lt=lastTv(tk);
        m.tsv={t:tk,tvo:t0.tvo?1:0,n:t0.opts[0].n};m.c="Set 1 is your trial: max clean reps, it counts for trial and goal"+(lt!=null?" (last trial "+lt+")":"")+"."+(m.c?" · "+m.c:"");swapIn(oth,m);drop(tst,"tsg");continue;}
      var lose=ddFix(x.it,x.b)?(ddFix(y.it,y.b)?null:y):x;if(lose)yieldIt(lose);}}
  return n0;}
/* A-061 (I-51): where planDedup (it.ddv, it.ddx) replaced
   an exercise, the item says "Instead of <name>" and Swap is back: it.swa = the forms Swap may offer – available, the
   same pattern as the shown form and none that would bring an exercise, function or form in twice (sesHas). A Swap
   choice (D.vr) of a replaced item counts when it is in that list. Every other item's Swap skips doubling forms too;
   with no other valid form the button stays away. Not in the week preview (WK.sim). */
function swapOpts(s){var loc=LOC(),ch=false;
  function cp(it,f){var t={};Object.keys(it).forEach(function(k){t[k]=it[k];});if(f===undefined)delete t.fx;else t.fx=f;return t;}
  s.blocks.forEach(function(b){if(b.warm||b.cool||b.add||b.rehab||(D.short&&b.p>1))return;b.items.forEach(function(it){if(it.gone||it.test||it.kx)return;var cur=curVar(it,loc);if(cur<0)return;
    var rp=it.ddv||it.ddx,base=it.fx==null?avail(it,loc):(rp?avail(cp(it),loc):null);if(!base)return;
    var pt=itPat(it,cur),ok=base.filter(function(i){return i===cur||(itPat(it,i)===pt&&!sesHas(s,cp(it,i),it));});
    if(it.fx!=null){var pf=D.vr[loc+"|"+vkey(it)];if(pf!==cur&&ok.indexOf(pf)>=0){it.fx=pf;ch=true;}}
    it.swa=ok;});});
  return ch;}
/* A-111 (D-16, tolerance of A-026): the one upper limit per 7 days – the band upper limit + 2 for an emphasis/goal pattern,
   + 4 for the others, core none; the volume block's + 2 is left out (it raises the weekly band, not the limit). pgU counts
   every logged set of the last 6 days, also of sessions outside the band design (Skill session). */
function pgU(t){var u={};VPAT.forEach(function(q){u[q]=t[q];});D.logs.forEach(function(l){if(STR[l.id]||!l.vs||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>6)return;var w=logVs(l);VPAT.forEach(function(q){u[q]+=w[q]||0;});});return u;}
function pkLim(p){var hot=vHot(p),hi=vBand(p)[1]-(hot&&accNow()==="vol"?2:0);return p==="core"?hi:hi+(hot?2:4);}
function legLog(l){return l.lg!=null?!!l.lg:(l.id==="KC"||l.id==="HO");}
function ago(n){return n===Infinity?"still to do":(n===1?"was yesterday":"last done "+n+" days ago");}
function cap(n){return n===Infinity?21:Math.min(n,21);}
function isRun(l){return l.id==="RE"||l.id==="RH"||l.id==="RI";}
function skPick(h,why){return {btn:"train",id:"SK",why:why+" Today technique: "+selSk().map(function(k){return SKN[k];}).join(", ")+"."};}
var SKN={hs:"Handstand",mu:"Muscle-Up",ls:"L-Sit",fl:"Front Lever",pl:"Planche"};
function absFor(id){
  var i=D.abs%ABS.length; if((id==="KA"||id==="SK"||id==="HK")&&i===1) i=2; if(id==="KC"&&i===2) i=3;
  var mini=id==="CH"||id==="TE"||id==="DL"||D.short;
  /* A-027: with a pain region the Blitz takes the next group whose two exercises have a pain-free variant, else none. */
  if(painAny()){var j=0;for(;j<ABS.length;j++){var q=(i+j)%ABS.length;if(ABS[q].items.every(function(it){return painOK(it);})){i=q;break;}}if(j===ABS.length)return null;}
  return {i:i,rounds:mini?4:8,mini:mini};
}
function COOLS_KICK(){return COOLS.kick.items.map(function(x){return F(x[1],x[2],[x[0]]);});}
