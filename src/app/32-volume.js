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
/* A-032/A-035: the band of the other patterns follows the strength sessions per week of the focus (strength & skills: up to
   4), so the floors of 4 sessions (2 sets, 2 circuit rounds) do not push it over by design: + 2 per session over 3. */
var UNITS={str:4,bal:3,run:2};
function vUnits(){return UNITS[D.focus]||3;}
/* A-041: at the fourth stand of its axis the pattern's upper limit rises by 2 sets: the dose-response of weekly sets keeps
   paying off in trained lifters, with smaller gains per set [Q2][Q4]. */
function vBand(p){var gp=goalPat(),hot=vHot(p),b=hot?[12,20]:[8,14+2*Math.max(0,vUnits()-3)];if(pStand(p)>=3)b=[b[0],b[1]+2];
  /* A-042: volume block +2 on the upper limit of the emphasis/goal pattern; skill block keeps the band at its lower edge */
  var ac=accNow();if(ac==="vol"&&hot)b=[b[0],b[1]+2];else if(ac==="skill")b=[b[0],Math.max(b[0]+4,b[1]-2)];
  if(gp===p&&plBoost())b=[b[0]+2,b[1]+2];else if(!D.goal){var ng=plNoGoal();if(ng&&ng.pm==="s"&&ng.p===p)b=[b[0]+2,b[1]+2];}return b;}
function legLow(b){var t=vs7(TODAY);return t.on&&t.legs+t.hinge<10&&b.items.some(function(it){var p=itPat(it);return (p==="legs"||p==="hinge")&&curVar(it,LOC())>=0;});}
function volBias(b){var P={};b.items.forEach(function(it){var p=itPat(it);if(p&&curVar(it,LOC())>=0)P[p]=1;});var ps=Object.keys(P);if(!ps.length)return 0;
  var t=vs7(TODAY);if(!t.on)return 0;
  if(ps.some(function(p){return t[p]>vBand(p)[1];}))return -1;
  /* Legs always ≥ 10 sets per 7 days (legs and hinge together, V1/A-009). */
  if(ps.every(function(p){return t[p]<vBand(p)[0]||((p==="legs"||p==="hinge")&&t.legs+t.hinge<10);}))return 1;return 0;}
/* A-025: band per session. cap[p] = what today's session may add to pattern p: the room left in the band over the last
   6 days (today's own logs excluded, so a logged session does not shrink afterwards) and a fair share of the band upper
   limit per session with that pattern (its sessions in the window incl. today; for a goal/emphasis pattern, which rides
   on every strength session, at least NDEF per focus and half its sessions of the last 14 days; NDEF for every pattern
   while the history is short). bandFit() then cuts single sets
   until every pattern fits: pure accessory first, then secondary blocks, main blocks, favourites, the leg block and the
   emphasis block last; a unit is only cut while every pattern it trains is over its cap and keeps its band lower limit
   (bandLoOK), never below 2 sets/rounds, and
   legs + hinge stay ≥ 10 per 7 days. Warm-up, cool-down, skill blocks, tests, the goal anchor and the user's additions are
   never cut. Last step: the emphasis block keeps only its anchor (and favourites). It only ever lowers, never below
   60 min (outside Limited time) and never below 6 leg sets in a session that is a leg session. */
var NDEF={str:3,bal:3,run:2};
/* A-032: legs and hinge: Legs & full body (KC) (the leg day) takes the bigger share of the per-session cap (weight KCW), the other
   sessions the smaller one, so the leg day is not the thinnest leg dose of the week. */
var KCW=1.6;
function bandCaps(id){var t=vsZero(),n=vsZero(),f=vsZero(),cap={};
  D.logs.forEach(function(l){if(!STR[l.id]||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>14)return;var v=logVs(l);if(!v)return;VPAT.forEach(function(p){if(v[p]){f[p]++;if(x<7){t[p]+=v[p];n[p]++;}}});});
  /* a second Legs & full body (KC) within 6 days takes the normal share: the bigger one belongs to one leg day per 7 days */
  var kc6=D.logs.some(function(l){var x=diff(l.d,TODAY);return l.id==="KC"&&!l.bl&&x>=1&&x<=6;});
  var on=vs7(TODAY).on;cap._n={};VPAT.forEach(function(p){var hi=vBand(p)[1],nw=on&&!vHot(p)?n[p]+1:Math.max(n[p]+1,NDEF[D.focus]||3,Math.ceil(f[p]/2),vUnits()),sh=hi/nw;
    if((p==="legs"||p==="hinge")&&nw>1&&legPlan())sh=hi*(id==="KC"&&!kc6?KCW:1)/(nw-1+KCW);
    cap[p]=Math.max(0,Math.min(hi-t[p],Math.floor(sh)));cap._n[p]=nw;});
  cap._u=t;return cap;}
/* Profiles whose week has a leg day (Legs & full body (KC)): every one but the upper-body emphasis and a knee/ankle/hip pain week. */
function legPlan(){return emph()!=="upper"&&!painU("kc");}
/* A cut keeps a pattern at its band lower limit: over the 7 days, or at least its share of it per session. */
function bandLoOK(cap,v,p,k){var lo=vBand(p)[0];return cap._u[p]+v[p]-k>=lo||v[p]-k>=Math.round(lo/cap._n[p]);}
/* A-029 Tired doctrine (control station after research: Bell et al. 2023, Sports Medicine – Open 9:87; Spiering et al. 2021,
   J Legs & full body (KC)ond Res 35(5)): a tired day is a volume deload for one day. About a third fewer working sets (3 → 2, 4 → 3,
   at least 2 per exercise), circuits one round less, load and variation unchanged; every set ends 3–4 reps before failure,
   no tests and no max attempts. Accessory and circuits give way first; anchor and skill stay, only shorter. The duration
   follows from that, never under 45 min (DURMIN); warm-up and cool-down stay complete. Each step is undone if it takes the
   session under 45 min, a leg session under 6 leg sets or legs + hinge of the 7 days under 10. */
function tiredSets(n){return Math.min(n,Math.max(2,Math.ceil(n*2/3)));}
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
  function anc(it){return !!(it&&(it.anc||it.gx||it.gan));}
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
/* A-035: a band swap never takes away the last exercise of a muscle group (kitGroup) in the session. */
function grpLast(s,it){var g=kitGroup(it),n=0;s.blocks.forEach(function(b){if(b.warm||b.cool)return;b.items.forEach(function(x){if(x!==it&&x.k&&!x.f&&curVar(x,LOC())>=0&&kitGroup(x)===g)n++;});});return n===0;}
/* A-032: under the band a leg session stays one (≥ 6 leg sets, A-009). With lower/glutes only where it is needed: Legs & full body (KC),
   or a training week that still needs a second leg session besides Legs & full body (KC) (a goal anchor alone does not lock it). */
function legKeep(id,lg0){if(lg0<6)return false;var e=emph();if(id==="KC"||(e!=="lower"&&e!=="glutes")||painU("kc"))return true;
  /* with lower/glutes Legs & full body (KC) comes every training week and every session carries leg work, so a session only has to
     stay a leg session while the week still needs it besides Legs & full body (KC) */
  var w0=blkStart(TODAY),kc=!D.logs.some(function(l){return l.id==="KC"&&l.d>=w0&&l.d<=TODAY;});return hist(TODAY).legW+(kc?1:0)<2;}
/* A-032: the leg day is not the thinnest leg dose of its training week. Legs & full body (KC) keeps at least the legs + hinge sets of
   every other strength session of the week so far (kcLow, a floor above the band); a session after Legs & full body (KC) in the same
   week counts as over its leg/hinge share once it would pass Legs & full body (KC) (kcCeil). Profiles with a leg day only (legPlan). */
function wkLh(f){var w0=blkStart(TODAY),m=0;D.logs.forEach(function(l){if(!STR[l.id]||l.bl||l.d<w0||l.d>=TODAY||!f(l))return;var v=logVs(l);if(v)m=Math.max(m,(v.legs||0)+(v.hinge||0));});return m;}
var KCF=0;
/* Set at the start of bandFit: the floor for today's Legs & full body (KC), or 0. The band tolerance ranks first: the floor holds only
   while it fits into the room legs and hinge have left over the 7 days up to their tolerance (upper limit + 2 for an
   emphasis/goal pattern, + 4 for the others). */
function kcFloor(s,c,id){if(id!=="KC"||!legPlan())return 0;var f=wkLh(function(l){return l.id!=="KC";});if(!f)return 0;var u=vs7(TODAY),tl=function(p){return vBand(p)[1]+(vHot(p)?2:4);};
  return f<=tl("legs")-u.legs+tl("hinge")-u.hinge?f:0;}
function kcLow(s,c,id,v0){if(!KCF||id!=="KC")return false;var v=volSets(s,c,id);if(v.legs+v.hinge>=KCF)return false;
  /* a cut that brings legs or hinge back into the tolerance is never undone for the floor */
  if(v0){var u=vs7(TODAY);if(["legs","hinge"].some(function(p){return v[p]<v0[p]&&u[p]+v0[p]>vBand(p)[1]+(vHot(p)?2:4);}))return false;}return true;}
function kcCeil(id){if(id==="KC"||!legPlan())return 0;return wkLh(function(l){return l.id==="KC";});}
/* The time floor of the band steps: 60 min, 45 min on a tired day (explicit user wish, A-035). */
function bfLo(){return rdDay()===3?DURMIN:DURLO;}
function bandFit(s,c,id,cap,est){var u=cap._u,U=[],ch=false,lb=null,lg0=legSets(s,c,id);
  s.blocks.forEach(function(b,bi){if(b.lowb)lb=b;
    if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||(D.short&&b.p>1))return;
    var its=b.items.filter(function(it){return itPat(it)&&!it.gx&&curVar(it,LOC())>=0;});if(!its.length)return;
    var pr=b.acc?0:(b.lowb?5:(b.legs?4:(b.fav?3:(b.p>1?1:2))));
    /* The emphasis block is not a circuit: its exercises are cut one by one (it.ts, read by setsOf), the anchor last (an
       anchor whose pattern the goal anchor already trains ranks like the other emphasis exercises, M-3). */
    if(b.lowb)its.forEach(function(it){U.push({b:b,its:[it],pr:it.anc&&!it.gan?6:5,i:bi});});
    else if(b.rounds)U.push({b:b,its:its,r:1,pr:pr,i:bi});else its.forEach(function(it){U.push({b:b,its:[it],pr:pr,i:bi});});});
  function cur(x){return x.r?rounds(x.b,c,id):setsOf(x.its[0],x.b,c,id);}
  var kcc=kcCeil(id);KCF=kcFloor(s,c,id);
  for(var g=0;g<200;g++){var v=volSets(s,c,id),over=VPAT.filter(function(p){return v[p]>cap[p]||((p==="legs"||p==="hinge")&&kcc&&v[p]>0&&v.legs+v.hinge>kcc);});if(!over.length)break;
    var best=null;U.forEach(function(x){if(x.no)return;var ps={};x.its.forEach(function(it){var p=itPat(it);ps[p]=(ps[p]||0)+1;});
      if(!Object.keys(ps).every(function(p){return over.indexOf(p)>=0&&bandLoOK(cap,v,p,ps[p]);})||cur(x)<=2)return;
      var lh=(ps.legs||0)+(ps.hinge||0);if(lh&&u.legs+u.hinge+v.legs+v.hinge-lh<10)return;
      if(!best||x.pr<best.pr||(x.pr===best.pr&&x.i>best.i))best=x;});
    if(best){var o=best.r?best.b.tr:best.its[0].ts,n=cur(best)-1;if(best.r)best.b.tr=n;else best.its[0].ts=n;
      /* The 60–90 min frame stays the hard limit (concept 5.3) and a leg session stays one (≥ 6 leg sets, A-009). */
      if((!D.short&&est()<bfLo())||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){if(best.r)best.b.tr=o;else best.its[0].ts=o;best.no=1;}else ch=true;continue;}
    /* A-026: an exercise of a full pattern outside the emphasis block (circuits mix patterns, so their rounds cannot be cut
       for one of them) swaps for a pattern-free one of the same body area and the same sets: rear delts for a pull,
       lateral raises for a push, hip abduction, adductors or shins for legs and hinge. Same order as the cuts. Only for a
       real surplus: the 7 days with today's session would go over the band upper limit, not just over the fair share. */
    if(bandSwap(s,c,id,cap,v,over,est,lg0)||bandDrop(s,c,id,cap,v,over,est,lg0)){ch=true;continue;}
    /* Before dropping: an emphasis exercise of a full pattern swaps for one whose pattern has room (same time, fewer sets
       of the full pattern), e.g. a split squat for a kickback once hinge is full. */
    var sw=lb?lb.items.filter(function(it){var p=itPat(it);return !(it.anc&&!it.gan)&&!isFavIt(it)&&!it.sw&&p&&over.indexOf(p)>=0&&!grpLast(s,it);}).pop():null;
    if(sw&&lb.more){var r3=setsOf(sw,lb,c,id),nx=null;/* A-027: an exercise of a pattern with room goes before a pattern-free one. */[1,0].some(function(pp){return lb.more.some(function(m){var p=itPat(m);if(curVar(m,LOC())>=0&&!sesHas(s,m,sw)&&(pp?(p&&over.indexOf(p)<0&&v[p]+r3<=cap[p]):!p)){nx=m;return true;}});});
      var lh3=nx&&(itPat(sw)==="legs"||itPat(sw)==="hinge")&&!(itPat(nx)==="legs"||itPat(nx)==="hinge")?r3:0;
      if(nx&&bandLoOK(cap,v,itPat(sw),r3)&&(!lh3||u.legs+u.hinge+v.legs+v.hinge-lh3>=10)){
        var its0=lb.items,more0=lb.more,tsS=sw.ts,tsN=nx.ts,e0=est();nx.ts=sw.ts;delete sw.ts;
        lb.items=lb.items.map(function(it){return it===sw?nx:it;});lb.more=lb.more.filter(function(m){return m!==nx;}).concat([sw]);
        /* a swap of the same sets only fails the time floor when it makes the session shorter */
        if((!D.short&&est()<bfLo()&&est()<e0)||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){lb.items=its0;lb.more=more0;sw.ts=tsS;nx.ts=tsN;}else{nx.sw=1;nx.sx=sw.opts[curVar(sw,LOC())].n;nx.sxr="w";ch=true;}
        sw.sw=1;continue;}}
    var drop=lb?lb.items.filter(function(it){var p=itPat(it);return !(it.anc&&!it.gan)&&!isFavIt(it)&&p&&over.indexOf(p)>=0;}).pop():null;
    if(drop&&lb.items.length>1){var r2=rounds(lb,c,id),lh2=(itPat(drop)==="legs"||itPat(drop)==="hinge")?r2:0;if((lh2&&u.legs+u.hinge+v.legs+v.hinge-lh2<10)||!bandLoOK(cap,v,itPat(drop),r2))break;
      var keep=lb.items;lb.items=lb.items.filter(function(it){return it!==drop;});
      if((!D.short&&est()<bfLo())||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){lb.items=keep;break;}
      lb.more=[drop].concat(lb.more||[]);lb.vcut=1;ch=true;continue;}
    break;}
  return ch;}
var BSWAP={pull:["Reverse fly machine","Cable face pulls","Bent-over dumbbell reverse fly","Band face pulls","Band pull-aparts","Prone T-raises","Prone Y-Raises"],
  push:["Cable lateral raises","Dumbbell lateral raises","Band lateral raises","Scapula Push-Ups Plus"],
  legs:["Abductor machine","Lateral band walks","Copenhagen Plank","Wall tibialis raises","Side-lying leg raises"],
  hinge:["Abductor machine","Banded hip abduction","Lateral band walks","Copenhagen Plank","Fire hydrants"],core:[]};
/* A-032 (M-4): at most 1 band swap per session, never the first exercise of a main block, never a basic exercise of a stage
   (BASEK), sets are cut first (bandFit), and the swap brings no function the session already has (e.g. abduction twice). */
var BASEK=/^(fav_|mx_)?(mu_neg|a_expu|a2_wpu|b2_sw|c_pu|c_dip|l_sq|c_rdl|g_ht|g_rdl|b_gl|a_sbd|a2_dtp|b2_dl|h_pull|h_pu|h_sq)$/;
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
      Object.keys(cat).some(function(nm){var c0=cat[nm];if(isNever(nm)||painHit(nm)||c0.it.f||c0.it.iso||c0.it.test||!can(c0.it.opts[c0.v],loc)||kitGroup(c0.it,c0.v)!==g)return false;
        var t=cp(c0.it);t.fx=c0.v;if(clash(t,it))return false;pick=t;return true;});
      if(pick){delete pick.def;delete pick.lv;["ts","nx","px","pxk"].forEach(function(f){if(it[f]!=null)pick[f]=it[f];});pick.ddx=it.opts[v].n;swapIn(x,pick);return;}}
    drop(x,"ddg");}
  for(var i=0;i<L.length;i++){var x=L[i];if(!live(x))continue;
    for(var j=0;j<i;j++){var y=L[j];if(!live(y)||!live(x))continue;if(!dupWhy(y.it,x.it,loc))continue;n0++;
      var tst=x.it.test?x:(y.it.test?y:null),oth=tst===x?y:x;
      if(tst&&!oth.it.test&&oth.it.k&&!oth.it.f&&!oth.it.iso&&!oth.it.tsv){var t0=tst.it,m=cp(oth.it),tk=lbKey(t0,oth.it,loc),lt=lastTv(tk);
        m.tsv={t:tk,tvo:t0.tvo?1:0,n:t0.opts[0].n};m.c="Set 1 is your trial: max clean reps, it counts for trial and goal"+(lt!=null?" (last trial "+lt+")":"")+"."+(m.c?" · "+m.c:"");swapIn(oth,m);drop(tst,"tsg");continue;}
      var lose=ddFix(x.it,x.b)?(ddFix(y.it,y.b)?null:y):x;if(lose)yieldIt(lose);}}
  return n0;}
/* A-061 (I-51): where planDedup (it.ddv, it.ddx) or a sesHas step (band swap it.bx, emphasis/goal swaps it.sx) replaced
   an exercise, the item says "Instead of <name>" and Swap is back: it.swa = the forms Swap may offer – available, the
   same pattern as the shown form and none that would bring an exercise, function or form in twice (sesHas). A Swap
   choice (D.vr) of a replaced item counts when it is in that list. Every other item's Swap skips doubling forms too;
   with no other valid form the button stays away. Not in the week preview (WK.sim). */
function swapOpts(s){var loc=LOC(),ch=false;
  function cp(it,f){var t={};Object.keys(it).forEach(function(k){t[k]=it[k];});if(f===undefined)delete t.fx;else t.fx=f;return t;}
  s.blocks.forEach(function(b){if(b.warm||b.cool||b.add||b.rehab||(D.short&&b.p>1))return;b.items.forEach(function(it){if(it.gone||it.test||it.kx)return;var cur=curVar(it,loc);if(cur<0)return;
    if(it.sx&&s.blocks.some(function(x){return x.items.some(function(y){return y!==it&&!y.gone&&curVar(y,loc)>=0&&y.opts[curVar(y,loc)].n===it.sx;});})){delete it.sx;delete it.sxr;}
    var rp=it.ddv||it.ddx||it.bx,base=it.fx==null?avail(it,loc):(rp?avail(cp(it),loc):null);if(!base)return;
    var pt=itPat(it,cur),ok=base.filter(function(i){return i===cur||(itPat(it,i)===pt&&!sesHas(s,cp(it,i),it));});
    if(it.fx!=null){var pf=D.vr[loc+"|"+vkey(it)];if(pf!==cur&&ok.indexOf(pf)>=0){it.fx=pf;ch=true;}}
    it.swa=ok;});});
  return ch;}
function bandSwap(s,c,id,cap,v,over,est,lg0){var u=cap._u,loc=LOC(),used={},keys={},fun={},C=[],cat=null,nsw=0;
  s.blocks.forEach(function(b){b.items.forEach(function(it){var q=curVar(it,loc);if(q>=0){used[it.opts[q].n]=1;if(!b.warm&&!b.cool){var f=funOf(it.opts[q].n);if(f)fun[f]=1;}}if(it.k)keys[patKey(it.k)]=1;if(it.bx)nsw++;});});
  if(nsw>=1)return false;
  s.blocks.forEach(function(b,bi){if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.lowb||(D.short&&b.p>1))return;
    var pr=b.acc?0:(b.legs?4:(b.fav?3:(b.p>1?1:2))),main=!b.acc&&!b.sh&&!b.fav,first=-1;b.items.forEach(function(x,q){if(first<0&&curVar(x,loc)>=0)first=q;});
    b.items.forEach(function(it,ii){var p=itPat(it);if(!p||over.indexOf(p)<0||u[p]+v[p]<=vBand(p)[1]||it.anc||it.gx||it.add||it.bx||isFavIt(it)||curVar(it,loc)<0)return;
      if((main&&ii===first)||BASEK.test(it.k||""))return;C.push({b:b,it:it,ii:ii,p:p,pr:pr,i:bi});});});
  /* the one swap goes to the pattern with the biggest surplus over its band upper limit, then by the cut order */
  var sur=function(p){return u[p]+v[p]-vBand(p)[1];};
  C.sort(function(a,b){return sur(b.p)-sur(a.p)||a.pr-b.pr||b.i-a.i||b.ii-a.ii;});
  for(var j=0;j<C.length;j++){var x=C[j],n0=setsOf(x.it,x.b,c,id),lh=(x.p==="legs"||x.p==="hinge")?n0:0;
    if(!bandLoOK(cap,v,x.p,n0)||(lh&&u.legs+u.hinge+v.legs+v.hinge-lh<10))continue;
    cat=cat||favCatalog();var pick=null;
    BSWAP[x.p].some(function(nm){var y=cat[nm];if(!y||used[nm]||keys[patKey(y.it.k)]||(funOf(nm)&&fun[funOf(nm)])||isNever(nm)||painHit(nm)||y.it.f||y.it.iso||y.it.test||itPat(y.it)||!can(y.it.opts[y.v],loc))return false;pick=y;return true;});
    if(!pick)continue;var n={};Object.keys(pick.it).forEach(function(k){n[k]=pick.it[k];});delete n.def;delete n.lv;delete n.up;n.fx=pick.v;n.bx=x.it.opts[curVar(x.it,loc)].n;n.bxk=x.it.k||"";n.bxf=x.ii===0;
    if(!x.b.rounds)n.ts=n0;var old=x.b.items,e0=est();x.b.items=old.map(function(it){return it===x.it?n:it;});
    if((!D.short&&est()<bfLo()&&est()<e0)||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){x.b.items=old;continue;}
    return true;}
  return false;}
/* A-032: once the session's one swap is used, a real surplus (the 7 days with today over the band upper limit) leaves out
   the last fitting exercise of the full pattern in a block outside the emphasis block (same rules as the swap: never the
   first exercise of a main block, a basic exercise, anchor, goal anchor, favourite or addition; the block keeps 2
   exercises; 60 min, leg session and the Legs & full body (KC) floor hold). It keeps its place (it.gone, it.bd = name for the hint). */
function bandDrop(s,c,id,cap,v,over,est,lg0){var u=cap._u,loc=LOC(),C=[];
  s.blocks.forEach(function(b,bi){if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.lowb||(D.short&&b.p>1))return;
    var vis=b.items.filter(function(x){return curVar(x,loc)>=0;});if(vis.length<3)return;var main=!b.acc&&!b.sh&&!b.fav,first=b.items.indexOf(vis[0]);
    b.items.forEach(function(it,ii){var p=itPat(it);if(!p||over.indexOf(p)<0||u[p]+v[p]<=vBand(p)[1]||it.anc||it.gx||it.add||it.bx||isFavIt(it)||curVar(it,loc)<0)return;
      if((main&&ii===first)||BASEK.test(it.k||""))return;C.push({b:b,it:it,ii:ii,p:p,pr:b.acc?0:(b.legs?4:(b.fav?3:(b.p>1?1:2))),i:bi});});});
  C.sort(function(a,b){return a.pr-b.pr||b.i-a.i||b.ii-a.ii;});
  for(var j=0;j<C.length;j++){var x=C[j],n0=setsOf(x.it,x.b,c,id),lh=(x.p==="legs"||x.p==="hinge")?n0:0;
    if(!bandLoOK(cap,v,x.p,n0)||(lh&&u.legs+u.hinge+v.legs+v.hinge-lh<10))continue;
    var nm=x.it.opts[curVar(x.it,loc)].n;x.it.gone=1;
    /* a leave-out may take the session a little under 60 min: the under-60 fill then adds what fits the band */
    if((!D.short&&est()<bfLo()-(rdDay()===3?0:4))||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){delete x.it.gone;continue;}
    x.it.bd=nm;return true;}
  return false;}
/* A-059 (control station): the 7-day peak of an emphasis/goal pattern stays at the band upper limit + 2 (tolerance rule
   A-026) also in the volume block, whose +2 raises the weekly band, not the peak. Design, not trimming: the goal anchor
   and the emphasis anchor stay; the companions of the pattern give way – one set at a time down to 2, then they swap for
   an emphasis exercise of a pattern with room or a pattern-free one (never an exercise or function the session already
   has), else they go. The time they leave is filled with work of patterns that have room (a circuit round, the full Core
   Blitz, an emphasis exercise or favourite of another pattern); 60–90 min, legs + hinge ≥ 10, the leg session and the
   floors of the other patterns (⅔ in the strength and skill blocks, bandLo) hold, else the step is undone. Legs and hinge
   also look ahead: the session leaves every leg session of the week plan its floor (KCRES 4 sets, + 2 for a leg goal,
   at most what it plans; A-061) inside the 7 days that will end on it, and it takes at most its share (cap) + 2. */
var KCRES=4;
/* A-061 (I-49): the look-ahead comes from the real week plan: every planned leg session (leg flag or Legs & full body (KC) with
   legs/hinge planned) in the next 6 days, with the day it falls on and its planned sets. Without one in reach: no reserve.
   Called at the start of S() (outside the week preview: the preview itself keeps the old fixed look-ahead, legPlan()
   and a leg day 2 days on, so it never calls itself). */
function legAhead(){var P=weekPlan(),out=[];for(var k=1;k<P.length&&k<=6;k++){var e=P[k];if(!e||e.pause||e.done||!(e.leg||e.id==="KC"||STR[e.id]||e.vs))continue;/* A-093: every planned session with sets (strength, deload/test, skill) keeps its floor (favourites, anchor), not only the leg sessions */var vs=e.vs||{};
  if(VPAT.some(function(q){return (vs[q]||0)>0;}))out.push({k:k,vs:vs});}return out;}
/* A-093 (control station 01.12.2026, A-026 word for word): core may reach only its upper limit, the others + 2 (emphasis/goal)
   or + 4. */
/* A-093: the 7-day peak counts every logged set of the last 6 days, also of sessions outside the band design (Skill session) */
function pgU(t){var u={};VPAT.forEach(function(q){u[q]=t[q];});D.logs.forEach(function(l){if(STR[l.id]||!l.vs||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>6)return;var w=logVs(l);VPAT.forEach(function(q){u[q]+=w[q]||0;});});return u;}
function pkLim(p){var hot=vHot(p),hi=vBand(p)[1]-(hot&&accNow()==="vol"?2:0);return p==="core"?hi:hi+(hot?2:4);}
function peakGuard(s,c,id,cap,est){var u=pgU(cap._u),loc=LOC(),lg0=legSets(s,c,id),ch=false,lo=D.short?0:bfLo();
  /* A-093 (F-2): every pattern has its peak, emphasis/goal patterns first; favourites and fixed load items (EMOM, base
     blocks: they count in volSets, never cut) take part. s.pkx[p] names the floor that stopped a peak (60 min, 2 sets,
     legs + hinge 10, leg session 6, band floor) – the only accepted reason for a peak over the limit. */
  var hotP=VPAT.filter(function(p){return vHot(p);}).concat(VPAT.filter(function(p){return !vHot(p);}));
  var vis=function(it){return !it.gone&&curVar(it,loc)>=0;},why="";
  var lb=s.blocks.filter(function(b){return b.lowb;})[0];
  function okFl0(v,v0){if(VPAT.some(function(q){return v[q]<v0[q]&&u[q]+v[q]<bandLo(q,accNow())&&v[q]<Math.round(bandLo(q,accNow())/cap._n[q]);})){why="band floor";return false;}
    if(u.legs+u.hinge+v.legs+v.hinge<10&&v.legs+v.hinge<v0.legs+v0.hinge){why="legs + hinge 10";return false;}return true;}
  /* a session that has to stay a leg session keeps it with a leg exercise of the emphasis list (legs with room) instead of the hinge work */
  var legAdd=null;
  function okFloors(v,v0){legAdd=null;if(!okFl0(v,v0))return false;if(!legKeep(id,lg0)||legSets(s,c,id)>=6)return true;
    why="leg session 6";if(!lb||!lb.more)return false;var need=6-legSets(s,c,id),r=rounds(lb,c,id),j=-1;if(need>Math.min(r,4))return false;var n=Math.max(2,need);
    lb.more.some(function(m,q){if(itPat(m)==="legs"&&curVar(m,loc)>=0&&!sesHas(s,m)&&u.legs+v.legs+n<=(vHot("legs")?pkLim("legs"):vBand("legs")[1])){j=q;return true;}});if(j<0)return false;
    var m=lb.more.splice(j,1)[0],t0=m.ts;m.ts=Math.min(r,n);lb.items.push(m);legAdd=function(){lb.items.pop();if(t0==null)delete m.ts;else m.ts=t0;lb.more.splice(j,0,m);};
    if(legSets(s,c,id)<6||!okFl0(volSets(s,c,id),v0)){legAdd();legAdd=null;return false;}return true;}
  function fits(v,v0){return VPAT.every(function(q){return v[q]<=v0[q]||u[q]+v[q]<=pkLim(q);});}
  /* fill the time with work of patterns that have room; each step kept only if it stays ≤ 90 min and inside the peak */
  function refill(){var steps=[
      function(){if(s.ab&&s.ab.mini&&(id!=="CH"||!D.skills.mu)){var a={r:s.ab.rounds,m:s.ab.mini};s.ab.rounds=8;s.ab.mini=false;return function(){s.ab.rounds=a.r;s.ab.mini=a.m;};}},
      function(){var b=s.blocks.filter(function(x){if(!x.rounds||x.lowb||x.warm||x.cool||x.acc||x.gx||x.skill||x.trial||x.mu||x.hsb||x.lng||x.add)return false;var r=rounds(x,c,id);if(r>=3)return false;var v=volSets(s,c,id);
        return x.items.filter(vis).every(function(it){var p=itPat(it);return !p||v[p]+1<=Math.max(cap[p],0)||(!vHot(p)&&u[p]+v[p]+1<=vBand(p)[1]);});})[0];if(!b)return;var r0=b.rounds,t0=b.tr,r=rounds(b,c,id)+1;b.rounds=[r,r];delete b.tr;return function(){b.rounds=r0;if(t0!=null)b.tr=t0;};},
      function(){if(!lb||!lb.more||lb.items.filter(vis).length>=4)return;var v=volSets(s,c,id),j=-1;lb.more.some(function(m,q){var p=itPat(m);if(curVar(m,loc)>=0&&!sesHas(s,m)&&(!p||(!vHot(p)&&u[p]+v[p]+2<=vBand(p)[1])||(vHot(p)&&u[p]+v[p]+2<=pkLim(p)))){j=q;return true;}});if(j<0)return;
        var m=lb.more.splice(j,1)[0];m.ts=2;lb.items.push(m);return function(){lb.items.pop();delete m.ts;lb.more.splice(j,0,m);};},
      /* one set more for an emphasis companion of a pattern with room (or none), up to the block's rounds and 4 */
      function(){if(!lb)return;var r=rounds(lb,c,id),v=volSets(s,c,id),x=lb.items.filter(function(it){var p=itPat(it);if(!vis(it)||it.anc||it.gx||setsOf(it,lb,c,id)>=Math.min(r,4))return false;return !p||(!vHot(p)&&(id==="KC"||(p!=="legs"&&p!=="hinge"))&&u[p]+v[p]+1<=vBand(p)[1]);})[0];
        if(!x)return;var t0=x.ts;x.ts=setsOf(x,lb,c,id)+1;return function(){if(t0==null)delete x.ts;else x.ts=t0;};},
      /* one round more for a pure accessory or shoulder block (no pattern), up to 3 */
      /* one set more for a pure accessory or shoulder exercise (no pattern), up to 3 */
      function(){var x=null;s.blocks.some(function(b){if(!(b.acc||b.sh)||b.rounds)return false;return b.items.some(function(it){if(vis(it)&&!itPat(it)&&setsOf(it,b,c,id)<3){x={b:b,it:it};return true;}});});if(!x)return;
        var t0=x.it.ts;x.it.ts=setsOf(x.it,x.b,c,id)+1;return function(){if(t0==null)delete x.it.ts;else x.it.ts=t0;};},
      function(){var b=s.blocks.filter(function(x){return (x.acc||x.sh)&&x.rounds&&rounds(x,c,id)<3&&x.items.filter(vis).length&&x.items.filter(vis).every(function(it){return !itPat(it);});})[0];if(!b)return;
        var r0=b.rounds,t0=b.tr,r=rounds(b,c,id)+1;b.rounds=[r,r];delete b.tr;return function(){b.rounds=r0;if(t0!=null)b.tr=t0;};},
      function(){var b=s.blocks.filter(function(x){return x.fav&&x.more&&x.more.length&&x.items.length<6;})[0];if(!b)return;var v=volSets(s,c,id),j=-1;b.more.some(function(m,q){var p=itPat(m);if(!sesHas(s,m)&&(!p||u[p]+v[p]+3<=(vHot(p)?pkLim(p):vBand(p)[1]))){j=q;return true;}});if(j<0)return;
        var m=b.more.splice(j,1)[0];b.items.push(m);return function(){b.items.pop();b.more.splice(j,0,m);};}].concat(LOC()==="g"?fillSteps(s,c,id,cap):[]);/* A-093: then the base fill */
    for(var g=0;g<6&&est()<lo;g++){var any=false;for(var j=0;j<steps.length&&est()<lo;j++){var vb=volSets(s,c,id),un=steps[j]();if(!un)continue;if(est()>DURMAX||!fits(volSets(s,c,id),vb))un();else any=true;}if(!any)break;}
    return est()>=lo;}
  /* look ahead (A-061, I-49): every leg session of the week plan k days on (k = 1–6) keeps its floor of legs and hinge –
     KCRES 4 sets, + 2 for a leg goal, at most what it plans of that pattern – inside the 7 days that will end on it:
     logs 1 … 6−k days old + today + that floor. No planned leg session in reach: no reserve. The week preview keeps the
     old fixed look-ahead (legPlan(), a leg day 2 days on). */
  var AH=s._lka||(WK.sim&&legPlan()?[{k:2,vs:null}]:[]),ub=[];for(var x0=0;x0<6;x0++)ub.push(vsZero());
  D.logs.forEach(function(l){if(!(STR[l.id]||l.vs)||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>5)return;var w=logVs(l);if(w)VPAT.forEach(function(q){ub[x][q]+=w[q]||0;});});
  var flr=function(q){return KCRES+(goalPat()===q?2:0);};
  AH.forEach(function(a){a.u=vsZero();for(var x=1;x<=6-a.k;x++)VPAT.forEach(function(q){a.u[q]+=ub[x][q];});a.r=function(q){return a.vs?Math.min(flr(q),a.vs[q]||0):flr(q);};});
  /* A-093: the reserve of the planned sessions holds for every pattern (sessions of the week plan with their planned sets); the
     fixed look-ahead of the week preview and the cap + 2 stay with the emphasis/goal legs and hinge */
  function over(q,v){if(u[q]+v[q]>pkLim(q))return true;var lh=vHot(q)&&(q==="legs"||q==="hinge");if(lh&&v[q]>cap[q]+2)return true;
    return AH.some(function(a){if(!a.vs&&!lh)return false;var r=0;AH.forEach(function(b){if(b.k<=a.k&&(b.vs||lh))r+=b.r(q);});return a.r(q)>0&&a.u[q]+v[q]+r>pkLim(q);});}
  /* A-093: what the refill brings keeps a session after Legs & full body (KC) under the leg day's legs + hinge (kcCeil, A-032) */
  var kcc=kcCeil(id);
  fits=function(v,v0){return VPAT.every(function(q){return v[q]<=v0[q]||!over(q,v);})&&(!kcc||v.legs+v.hinge<=Math.max(kcc,v0.legs+v0.hinge));};
  var stuck={};
  for(var g=0;g<40;g++){var v=volSets(s,c,id),p=hotP.filter(function(q){return !stuck[q]&&over(q,v);})[0];if(!p)break;why="";
    var tryIt=function(apply,undo){var v0=volSets(s,c,id),e0=est();apply();var v1=volSets(s,c,id);if(!okFloors(v1,v0)){undo();return false;}var la=legAdd;
      if(est()>DURMAX||((est()<lo&&est()<e0)&&!refill())){why=est()>DURMAX?"90 min":"60 min";if(la)la();undo();return false;}return true;};
    var done=false;
    /* A-093: core first gives its Core Blitz: full → compact → none */
    if(p==="core"&&s.ab){var ab0=s.ab,ar=ab0.rounds,am=ab0.mini;done=tryIt(function(){if(am)s.ab=null;else{ab0.rounds=4;ab0.mini=true;}},function(){s.ab=ab0;ab0.rounds=ar;ab0.mini=am;});}
    /* the companions of p, emphasis block first, then single exercises of the other blocks (circuits keep their rounds) */
    var C=[];s.blocks.forEach(function(b,bi){if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||(D.short&&b.p>1))return;var cir=b.rounds&&!b.lowb,fv=-1;b.items.forEach(function(x,q){if(fv<0&&vis(x))fv=q;});
      /* A-093: favourites give sets too (floor 2), last; in their own block they may take turns: swap or leave out for a day with room */
      b.items.forEach(function(it,ii){var fv0=isFavIt(it);if(!vis(it)||itPat(it)!==p||(it.anc&&!it.gan)||it.gx||it.add||it.f||it.iso||it.test)return;if(cir&&!b.fav&&!b.acc&&(ii===fv||BASEK.test(it.k||"")||b.items.filter(vis).length<3))return;C.push({b:b,it:it,pr:fv0?3:(b.lowb?0:(cir?2:1)),i:bi,cir:cir&&!b.fav,fav:fv0});});});
    C.sort(function(a,b){return a.pr-b.pr||setsOf(b.it,b.b,c,id)-setsOf(a.it,a.b,c,id)||b.i-a.i;});
    /* A-088 (D-10): favourites never leave: the other exercises and circuits of p give first, a favourite only gives sets down
       to 2 (after the anchor's extra set); if that is not enough the peak stays with the note "favourite" */
    for(var j=0;j<C.length&&!done;j++){var x=C[j],n0=setsOf(x.it,x.b,c,id),t0=x.it.ts;if(x.fav)continue;
      /* 1 one set less (floor 2) */
      if(!x.cir&&n0>2&&tryIt(function(){x.it.ts=n0-1;},function(){if(t0==null)delete x.it.ts;else x.it.ts=t0;})){done=true;break;}
      /* 2 swap for an emphasis exercise of a pattern with room, else a pattern-free one */
      if((x.b.lowb&&!x.fav||x.b.fav)&&x.b.more){var nx=null;/* a favourite swaps only for another favourite (they take turns) */[1,0].some(function(pp){return x.b.more.some(function(m){var q=itPat(m);if(curVar(m,loc)>=0&&!sesHas(s,m,x.it)&&(pp?(q&&q!==p&&u[q]+v[q]+n0<=(vHot(q)?pkLim(q):vBand(q)[1])):!q)){nx=m;return true;}});});
        if(nx){var its0=x.b.items,more0=x.b.more,tn=nx.ts;if(tryIt(function(){nx.ts=n0;x.b.items=its0.map(function(it){return it===x.it?nx:it;});x.b.more=more0.filter(function(m){return m!==nx;}).concat([x.it]);nx.sw=1;nx.sx=x.it.opts[curVar(x.it,loc)].n;nx.sxr="w";},
          function(){x.b.items=its0;x.b.more=more0;if(tn==null)delete nx.ts;else nx.ts=tn;delete nx.sw;delete nx.sx;delete nx.sxr;})){done=true;break;}}}
      /* 3 it goes (the block keeps another exercise) */
      if((x.b.items.filter(vis).length>=2||(x.fav&&x.b.fav))&&!grpLast(s,x.it)&&tryIt(function(){x.it.gone=1;x.it.pkd=1;},function(){delete x.it.gone;delete x.it.pkd;})){done=true;break;}}
    /* A-093: a circuit that holds p gives a round (floor 2) when its items could not give */
    if(!done)s.blocks.some(function(b){if(!b.rounds||b.lowb||b.fav||b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||(D.short&&b.p>1))return false;
      if(!b.items.some(function(it){return vis(it)&&itPat(it)===p;}))return false;var r=rounds(b,c,id),t0=b.tr;if(r<=2)return false;
      return (done=tryIt(function(){b.tr=r-1;},function(){if(t0==null)delete b.tr;else b.tr=t0;}));});
    /* last: the emphasis anchor stays, but gives an extra set back (never under 3; the goal anchor is never cut) */
    if(!done&&lb){var an=lb.items.filter(function(it){return vis(it)&&it.anc&&!it.gan&&!it.gx&&itPat(it)===p&&setsOf(it,lb,c,id)>3;})[0];
      if(an){var x={it:an},a0=an.ts,na=setsOf(an,lb,c,id),v0=volSets(s,c,id),e0=est();an.ts=na-1;var okA=okFloors(volSets(s,c,id),v0),la=legAdd;if(!okA||((est()<lo&&est()<e0)&&!refill())){if(okA&&la)la();if(a0==null)delete an.ts;else an.ts=a0;}else done=true;}}
    if(!done)C.some(function(x){if(!x.fav||x.cir)return false;var n0=setsOf(x.it,x.b,c,id),t0=x.it.ts,f0=x.it.pkf;if(n0<=2)return false;
      return (done=tryIt(function(){x.it.ts=n0-1;x.it.pkf=1;},function(){if(t0==null)delete x.it.ts;else x.it.ts=t0;if(f0)x.it.pkf=f0;else delete x.it.pkf;}));});
    if(!done&&!why&&s.blocks.some(function(b){return b.items.some(function(it){return vis(it)&&isFavIt(it)&&itPat(it)===p;});}))why="favourite";
    if(!done){stuck[p]=why||"2 sets";continue;}ch=true;}
  var sk=Object.keys(stuck).filter(function(q){return over(q,volSets(s,c,id));});if(sk.length){s.pkx={};sk.forEach(function(q){s.pkx[q]=stuck[q];});}else delete s.pkx;
  return ch;}
function legLog(l){return l.lg!=null?!!l.lg:(l.id==="KC"||l.id==="HO");}
function ago(n){return n===Infinity?"still to do":(n===1?"was yesterday":"last done "+n+" days ago");}
function cap(n){return n===Infinity?21:Math.min(n,21);}
function isRun(l){return l.id==="RE"||l.id==="RH"||l.id==="RI";}
function skPick(h,why){return {btn:"train",id:"SK",why:why+" Today technique: "+selSk().map(function(k){return SKN[k];}).join(", ")+"."};}
var SKN={hs:"Handstand",mu:"Muscle-Up",ls:"L-Sit",fl:"Front Lever",pl:"Planche"};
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
function recAll0(s,noKick,noPause){
  if(!noPause&&pauseOn(s))return {btn:"pause",id:"RS",pause:1,why:D.pause.why==="ill"?"Training paused: get well first. No plan until you resume or log a session.":"Training paused. No plan until you resume or log a session."};
  var h=hist(s),c=ctx(s),td=onDay(s),F=D.focus,kickT=isKick(addD(s,1)),cb=cbInfo(s);
  var gd=goalDay(s,td);if(gd)return gd;
  if(isKick(s)&&!noKick&&!td.some(function(l){return l.id==="KI";})) return painU("kick")?{btn:"kick",id:"KI",pain:1,why:"Kickboxing day, but knee or ankle is on the pain list. Better skip it today (one tap below), or only train what stays pain-free."}:{btn:"kick",id:"KI",why:"Today is kickboxing day."};
  /* A-035: once today's strength session is logged, the day stays a strength day: no run is recommended any more (an extra
     easy run stays possible via "+ Easy run"). */
  if(h.strToday) return {btn:"train",id:"RS",done:1,why:"Strength is done for today. An easy run stays optional."};
  if(D.opt&&D.opt.rest&&restDue(s)&&!td.some(function(l){return actLog(l);})) return {btn:"train",id:"RS",why:"Weekly rest day: "+(isKick(addD(s,1))?"kickboxing tomorrow after five active days":"six active days in a row")+". Today light mobility or nothing at all."};
  if(h.rhY) return easyPick(h,"Yesterday was a hard run.");
  if(h.limitY) return easyPick(h,"Yesterday was at the limit.");
  if(h.lim7>=3&&h.RS>=3) return {btn:"train",id:"RS",why:"Three hard sessions at the limit in 7 days: today is a rest day with light mobility. Progress happens while you recover."};
  if(h.hardRun>=3) return easyPick(h,"Three hard days in a row.");
  var strOK=!h.strY&&!h.strToday&&(F!=="run"||h.str7<2);
  /* P-7: a comeback week stands in for a deload week (it is light already and has no tests). */
  if(c.cyc===6&&!gNear(s)&&!cb.on){
    if(strOK&&h.DL>=6&&h.TE>=6) return {btn:"train",id:"DL",why:"Week "+c.week+" is a deload week."};
    var teOK=strOK&&h.TE>=6&&h.DL>=2&&!cb.noTest&&!painU("test"),gte=teOK&&gymTestAll("TE")?gymTest("TE").replace(/ today without the .*? – /," waits: "):"";/* A-092: only a Test session with no test left waits */
    if(teOK&&!gte) return {btn:"train",id:"TE",why:"Deload done, now test your bests."+(gymTest("TE")?" "+gymTest("TE"):"")};
    if((F!=="str"||gRun())&&h.RE>=2&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:(gte?gte+" ":"")+"Deload week: easy running only."};
    return easyPick(h,(gte?gte+" ":"")+"Deload week.");
  }
  var C=[],W={bal:{KA:10,KB:9,C:8,RH:7,RE:6,RI:0},str:{KA:10,KB:9,C:9,RH:0,RE:0,RI:0},run:{KA:7,KB:6,C:7,RH:8,RE:9,RI:8}}[F]||{},mS=F==="str"?4:6;
  var em0=emph();
  if(em0==="lower"||em0==="glutes"){W={KA:W.KA-1,KB:W.KB-1,C:(W.C||8)+3,RH:W.RH,RE:W.RE,RI:W.RI};}
  else if(em0==="upper"){W={KA:W.KA+1,KB:W.KB+1,C:Math.max(1,(W.C||8)-2),RH:W.RH,RE:W.RE,RI:W.RI};}
  /* Run goal (P-2): at least 2 runs a week, one of them long, also with the strength focus; time goals add one fast run. */
  var gr=gRun();if(gr){W={KA:W.KA,KB:W.KB,C:W.C,RH:Math.max(W.RH||0,7),RE:Math.max(W.RE||0,6),RI:GOALS[gr].g==="t"?Math.max(W.RI||0,6):W.RI};}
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
  C.sort(function(a,b){return b.sc-a.sc;});
  if(C.length){var w=C[0];return i80w&&w.id==="KC"?{btn:w.btn,id:w.id,why:w.why,i80:1}:{btn:w.btn,id:w.id,why:w.why};}
  if(h.skN<h.skT&&!gymSkOff()) return skPick(h,"Weekly goals are met. Skill training only "+h.skN+"× in 7 days, the goal is "+h.skT+".");
  if(F!=="str"&&h.runs7<3&&h.run>=2&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:"Third run of the week, easy."};
  return {btn:"train",id:"RS",why:"All weekly goals are met. Today mobility."};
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
function absFor(id){
  var i=D.abs%ABS.length; if((id==="KA"||id==="SK"||id==="HK")&&i===1) i=2; if(id==="KC"&&i===2) i=3;
  var mini=id==="CH"||id==="TE"||id==="DL"||D.short;
  /* A-027: with a pain region the Blitz takes the next group whose two exercises have a pain-free variant, else none. */
  if(painAny()){var j=0;for(;j<ABS.length;j++){var q=(i+j)%ABS.length;if(ABS[q].items.every(function(it){return painOK(it);})){i=q;break;}}if(j===ABS.length)return null;}
  return {i:i,rounds:mini?4:8,mini:mini};
}
function COOLS_KICK(){return COOLS.kick.items.map(function(x){return F(x[1],x[2],[x[0]]);});}
