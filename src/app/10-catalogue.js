/* ================= Building blocks ================= */
/* Variant "Name|need|w" · need at home: g gym machine, k bar, b band, d dumbbells, s chairs, p parallettes, w free wall, r rings · w = with weight */
var EQ={k:"Pull-up bar",b:"Resistance band",d:"Dumbbells or kettlebell",s:"Two sturdy chairs",p:"Parallettes",w:"Free wall",r:"Rings / suspension trainer"};
/* Field kit (A-019): a day switch for days with little or no equipment. The kit location "m" checks every variant against
   today's kit (D.kit: k bar, b bands, d dumbbells/kettlebell, s bench/chair, r rings; [] = nothing). Gym-only gear never
   counts, parallettes count as two chairs, a free wall is always there. Items without any fitting variant are replaced by
   an equivalent from the same muscle group (key "mx_"+original key, so progression and records stay per variant). */
var KITS=[["n","Nothing"],["k","Pull-up bar"],["b","Bands"],["d","Dumbbells/Kettlebell"],["s","Bench/Chair"],["r","Rings"]];
function kitOn(){return !WK.sim&&!!(D.days[TODAY]&&D.days[TODAY].kit);}
function LOC(){return kitOn()?"m":D.loc;}
function kitReq(o){var n=o.n.toLowerCase(),r=o.req.replace(/w/g,"");
  if(/cable|machine|smith|barbell|\bsz\b|ez-bar|pulldown|leg press|t-bar|landmine|butterfly|chest-supported|medicine ball|jump rope|hyperextension bench|back extension bench|45° back extension|reverse hyperextension|ab wheel|leg curl|abductor/.test(n))r+="g";
  if(/bar\/rings|bodyweight rows|explosive rows|l-rows/.test(n))r+="x";
  else if(/\bring/.test(n))r+="r";
  else if(/pull-ups?\b|chin-ups?\b|muscle-ups?\b|hanging|\bhang\b|false grip|front lever|back lever|bar curls|frenchie|high bar/.test(n))r+="k";
  if(/\bdips?\b/.test(n)&&!/chair|\bring/.test(n))r+="p";
  if(/parallettes/.test(n))r+="p";
  if(o.w||/dumbbell|kettlebell|goblet|weighted|vest/.test(n))r+="d";
  if(/band/.test(n))r+="b";
  if(/chair|\bbox\b|bench|step-ups?|on a step|sofa|table|bulgarian|copenhagen|dragon flag|nordic/.test(n)&&!/reverse nordic/.test(n))r+="s";
  return r;}
function kitCan(o){var r=kitReq(o),k=D.kit||[];for(var i=0;i<r.length;i++){var ch=r[i];
    if(ch==="g")return false;if(ch==="p"){if(k.indexOf("s")<0)return false;continue;}if(ch==="x"){if(k.indexOf("k")<0&&k.indexOf("r")<0)return false;continue;}
    if(k.indexOf(ch)<0)return false;}return true;}
/* ===== A-086 Gym profiles (doctrine of the Captain, 01.12.2026): per studio the missing equipment is switched off.
   GYMEQ = the studio equipment in display order. gymReq(o) derives what a form needs from its name, its weight type and its
   home flags (like kitReq): a list of clauses, each "a/b+c" = at least one alternative whose ids are all there. Bodyweight and
   band forms need no studio equipment. D.gyms = [{n (≤ 30 chars), m: [missing ids]}] (≤ GYMMAX), D.gymSel = index of the active
   profile. Without a profile everything is there and the plan is byte-identical. Field kit has precedence (LOC() "m").
   The filter lives in can(o,"g"), so avail(), Swap, "I can do this already", every replacement step and Express only see what
   the studio has; gymApply() replaces what has no form left (same group, "Instead of …"). */
var GYMEQ=[["pu","Pull-up bar"],["dip","Dip bars"],["ring","Rings"],["cab","Cable station"],["smi","Smith machine"],["lp","Leg press"],["mac","Machines"],["bb","Barbell & rack"],["ben","Bench"],["db","Dumbbells"],["kb","Kettlebells"],["lm","Landmine"],["tb","Trap bar"],["bex","Back extension"],["box","Plyo box"]];
var GYMQ={};GYMEQ.forEach(function(x){GYMQ[x[0]]=x[1];});var GYMMAX=6,GYMNM=30,GRC={};
function gymReq(o){if(typeof o==="string")o=O(o);var ck=o.n+"|"+o.req+"|"+(o.w?1:0),c=GRC[ck];if(c)return c;
  var n=o.n.toLowerCase(),q=o.req||"",r=[],has=function(id){return r.some(function(x){return x.split("/").some(function(a){return a.split("+").indexOf(id)>=0;});});},add=function(x){if(r.indexOf(x)<0)r.push(x);};
  var band=/\bband/.test(n);
  if(/smith/.test(n))add("smi");
  if(/leg press/.test(n))add("lp");
  if(/landmine/.test(n))add("lm");
  if(/t-bar/.test(n))add("lm/mac");
  if(/trap bar/.test(n))add("tb");
  if(/kettlebell/.test(n))add("kb");
  if(/dumbbell/.test(n))add("db");
  if(/goblet|suitcase|farmer|weighted russian/.test(n)&&!has("db")&&!has("kb"))add("db/kb");
  if(!band&&/cable|pulldown|pull-down|pushdown/.test(n)&&!/on the floor/.test(n))add("cab");
  if(/rowing machine|high row|machine crunch|assisted pull-up machine|hack squat|leg extension|leg curl|abductor|adductor machine|reverse fly machine|chest press machine|chest fly|shoulder press machine|lateral raises|seated machine row|hip thrust machine|kickback machine|hip extension/.test(n)&&/machine|hack squat|leg extension|leg curl|abductor/.test(n)&&!has("smi")&&!has("lp"))add("mac");
  if(/seated calf raises|standing calf raises/.test(n))add("mac/db");
  if(/chest-supported row/.test(n))add("mac/ben+db");
  if(/barbell|\bsz\b|ez-bar|back squat|front squat|bench press|seal row|good mornings/.test(n)&&!/hands behind head|sumo good|dumbbell/.test(n)&&!has("smi")&&!has("db"))add("bb");
  if(/^romanian deadlift|^seated good mornings|^rack pull/.test(n))add("bb");
  /* A-089 */
  if(/^upright row/.test(n))add("cab/bb/db");
  if(/arnold press|concentration curls|spider curls|dumbbell chest fly/.test(n)&&!has("db"))add("db");
  if(/spider curls|dumbbell chest fly/.test(n))add("ben");
  if(/glute-ham/.test(n))add("bex");
  if(/hip thrust/.test(n)&&!/dumbbell|machine|smith|single-leg|barbell/.test(n))add("bb");
  if(/back extension|hyperextension bench|45°/.test(n))add("bex");
  else if(/reverse hyperextension/.test(n))add("bex/ben");
  if(/box jumps?/.test(n))add("box");
  else if(/box squat|step-ups?|on a step|feet on a chair|on a chair|incline push-ups on a chair|feet elevated|feet-elevated|bulgarian/.test(n)&&!/shoulders on a chair|row on a chair|hip thrust on a chair|lateral raises/.test(n))add("box/ben");
  if(/bench|chairs?\b|sofa|\bbed\b|decline sit-ups|preacher|incline dumbbell|seal row|hip thrust|copenhagen|adductor plank|dragon flag|nordic|pullover|seated dumbbell/.test(n)&&r.indexOf("box/ben")<0&&!/or door|back extension|hyperextension|b-stance hip hinge|hip thrust machine|bench press machine|reverse nordic/.test(n)&&!/on a chair\b.*squat/.test(n))add("ben");
  if(/preacher/.test(n))add("bb/db");
  if(/\bring/.test(n)&&!/bar\/rings/.test(n))add("ring");
  else if(/bar\/rings|bodyweight rows|explosive rows|l-rows|table rows|under a table|bodyweight bar curls/.test(n))add("smi/ring/pu");
  else if(/pull-ups?\b|chin-ups?\b|muscle-ups?\b|hanging|\bhang\b|false grip|front lever|back lever|frenchie|high bar|slow pull-up/.test(n)&&!/machine|smith/.test(n))add("pu");
  if(/straight bar dips/.test(n)&&!has("smi"))add("smi");
  else if(/parallel bars?|dip-station|\bdips?\b/.test(n)&&!/chairs?\b|\bring|smith|straight bar|side plank|bench dips|parallettes/.test(n))add("dip");
  if(/weighted (dips|pull-ups|chin-ups)|weighted tibialis/.test(n)&&!has("db"))add("db");
  /* home flags: bar, rings, chairs, weights */
  if(q.indexOf("k")>=0&&!has("pu")&&!has("ring"))add("pu");
  if(q.indexOf("r")>=0&&!has("ring"))add("ring");
  if(q.indexOf("s")>=0&&!has("ben")&&!has("box"))add("box/ben");
  if(/^shrugs$/.test(n))add("db/bb");
  else if((o.w||q.indexOf("d")>=0)&&!r.length&&!/machine|medicine ball|sled/.test(n))add("db/kb");
  GRC[ck]=r;return r;}
function gymSet(){return Array.isArray(D.gyms)?D.gyms:[];}
function gymAct(){var g=gymSet();if(!g.length)return null;if(g.length===1)return g[0];var i=D.gymSel;return g[typeof i==="number"&&i>=0&&i<g.length?i:0];}
function gymMiss(){var a=gymAct();return a&&Array.isArray(a.m)?a.m:[];}
function gymOn(){return gymMiss().length>0;}
function gymKey(){var a=gymAct();return a?a.n+":"+gymMiss().join(","):"";}
function gymOK(o){var m=gymMiss();if(!m.length)return true;return gymReq(o).every(function(cl){return cl.split("/").some(function(alt){return alt.split("+").every(function(id){return m.indexOf(id)<0;});});});}
/* the gear one form misses here (clauses with no alternative left), in GYMEQ names */
function gymLack(o){var m=gymMiss();return gymReq(o).filter(function(cl){return !cl.split("/").some(function(alt){return alt.split("+").every(function(id){return m.indexOf(id)<0;});});});}
function gymClName(cl){return cl.split("/").map(function(alt){return alt.split("+").map(function(id){return GYMQ[id];}).join(" + ");}).join(" or ");}
function gymName(){var a=gymAct();return a?a.n:"";}
/* A-064: adductor forms are their own group "hipad" (by the variant shown, or the catalogue variant v); everything else as before. */
var ADDRX=/adduct|copenhagen/i;
function kitGroup(it,v){if(it.kg)return it.kg;var q=v!=null?v:(it.opts?curVar(it,D.loc==="h"?"h":"g"):-1);if(q>=0&&it.opts[q]&&ADDRX.test(it.opts[q].n))return "hipad";
  var p=it.k?itPat(it,curVar(it,D.loc==="h"?"h":"g")):"";if(!p&&it.k){var k0=patKey(it.k);p=own(PATK,k0)&&!/^(u_cur)$/.test(k0)?PATK[k0]:"";}if(p)return PGRP[p];return kitName(it);}
/* the name rules for pattern-free items (A-062: also the picker groups them) */
function kitName(it){var n=it.opts.map(function(o){return o.n;}).join(" ").toLowerCase();
  if(/wrist|reverse curl/.test(n))return "fore";
  if(/face pull|external rotation|y-raise|y-t-w|reverse fl|rear delt|shrug|lateral raise|front raise|upright row|battle rope|serratus|scapula|pull-apart|t-raise/.test(n))return "shoulder";
  if(/calf|tibialis/.test(n))return "calf";
  if(/copenhagen|adductor/.test(n))return "hipad";
  if(/abduct|band walk|hydrant|side-lying leg raise/.test(n))return "hipab";
  if(/hyperext|back extension|good morning|deadlift|leg curl|nordic|hip thrust|bridge|swing|kickback|frog pump|pull-through|hip extension/.test(n))return "hip";
  if(/squat|lunge|leg press|step-up|pistol|box jump|jumping/.test(n))return "knee";
  if(/woodchop|pallof|rotation|plank|leg raise|knee raise|dead bug|ab wheel|rollout|walkout|leg lower|dragon|neck|superman|bird dog/.test(n))return "core";
  if(/curl/.test(n))return "arms";
  if(/triceps|french|pushdown/.test(n))return "push";
  if(/pull|chin|row|lat |pulldown|pullover|muscle|transition|lever|hang/.test(n))return "pull";
  if(/dip|push|press|pike|hspu|wall walk|planche/.test(n))return "push";
  return "core";}
var KPOOL={pull:["Pull-ups|k","Ring rows|r","Band rows|b","One-arm dumbbell row|d|w","Inverted rows under a table|s","Towel rows on a door frame","Prone pull-downs on the floor","Reverse snow angels","Door-frame isometric pulls"],
  push:["Ring push-ups|r","Dips between two chairs|s","Archer push-ups","Push-ups","Knee push-ups"],
  knee:["Bulgarian split squat, foot on a chair|s","Goblet squat|d|w","Assisted pistol squat","Cossack squats","Bodyweight squats"],
  hip:["Nordic curls, feet under the sofa|s","Single-leg Romanian deadlift|d|w","Single-leg hip thrust, shoulders on a chair|s","Single-leg glute bridge","Glute bridge"],
  calf:["Single-leg calf raises on a step|s","Single-leg calf raises"],
  hipab:["Banded hip abduction|b","Side-lying leg raises","Fire hydrants"],
  hipad:["Copenhagen Plank|s","Short-lever adductor plank|s","Side-lying adductor raises"],
  core:["Hanging knee raises|k","Band Pallof press|b","Side plank with reach","Lying leg raises","Dead bug"],
  shoulder:["Band face pulls|b","Side-lying dumbbell external rotation|d|w","Prone Y-T-W","Side-lying external rotation, no weight"],
  fore:["Band wrist curls|b","Dumbbell wrist curls|d|w","Towel wringing, both directions","Knuckle plank holds"],
  arms:["Chin-up negatives|k","Band curls|b","Dumbbell curls|d|w","Towel curls, one foot in the towel"]};
function kitApply(s){var used={};
  s.blocks.forEach(function(b){b.items.forEach(function(it){var v=curVar(it,"m");if(v>=0)used[it.opts[v].n]=1;});});
  s.blocks.forEach(function(b){if(b.warm||b.cool)return;b.items=b.items.map(function(it){if(it.test||it.iso||curVar(it,"m")>=0)return it;
    var g=kitGroup(it),n={};Object.keys(it).forEach(function(k){n[k]=it[k];});n.opts=KPOOL[g].map(O);delete n.lv;delete n.def;n.kx=g;if(n.k)n.k="mx_"+it.k;
    var a=avail(n,"m"),fr=a.filter(function(i){return !used[n.opts[i].n];}),pick=fr.filter(function(i){return poolPat(g,n.opts[i].n)===GRPP[g];})[0];if(pick==null)pick=fr[0];if(pick==null)pick=a[0];
    if(pick!=null){used[n.opts[pick].n]=1;n.def=(function(v){return function(){return v;};})(pick);}
    if(!n.f&&/^(reps|each side)$/.test(n.unit||"")){n.lo=Math.max(n.lo,8);n.hi=Math.max(n.hi,15);n.up="slower or a harder variation";}
    if(it.c&&!n.f)n.c="";return n;});});}
/* Pause rule per movement pattern on kit days: a kit session of the pattern (any variant, also a same-group replacement
   "mx_"+key) counts as training for the gym variant, so two weeks with only kit days do not step it back. */
var PKC={};function patKey(k){var v=PKC[k];if(v===undefined){v=String(k||"").replace(/^(mx_|fav_)+/,"");if(typeof k==="string")PKC[k]=v;}return v;}
/* P-5: one pause rule for every exercise, by movement pattern (patKey), never by name: the last session of the pattern is
   the newest of every variant of it (gym, home, Field kit "mx_"+key, favourite copies) and of kitD (kit days, logged past days). */
/* A-051: the pause rule measures the movement pattern (PATK), not the single exercise: patGrp() = "@<pattern>", items
   without a pattern belong to "@all" (any training), so only a real pause of the whole pattern steps back. */
var PGC={};function patGrp(k){var v=PGC[k];if(v===undefined){var pk=patKey(k);v=own(PATK,pk)?"@"+PATK[pk]:"@all";if(typeof k==="string")PGC[k]=v;}return v;}
function grpHas(p,k){return p==="@all"||patKey(k)===p||patGrp(k)===p;}
function patLast(k,d,key){var p=key?patKey(k):patGrp(k),kd=D.kitD||{};for(var x in kd)if(own(kd,x)&&typeof kd[x]==="string"&&kd[x]>d&&grpHas(p,x))d=kd[x];
  for(var q in D.ex){var e=D.ex[q],i=q.indexOf("#");if(e&&e.d&&e.d>d&&i>0&&grpHas(p,q.slice(0,i)))d=e.d;}return d;}
function kitLabel(){var k=D.kit||[];return k.length?KITS.filter(function(x){return k.indexOf(x[0])>=0;}).map(function(x){return x[1];}).join(", "):"Nothing";}
function isKick(s){return D.kickDays.indexOf(pd(s).getDay())>=0;}
function O(s){var p=s.split("|");return {n:p[0],req:p[1]||"",w:p[2]==="w"};}
/* P: exercise with progression · lv=[start variant basic, start variant advanced] */
function P(k,lo,hi,unit,cue,opts,up,sets,lv){return {k:k,lo:lo,hi:hi,unit:unit,c:cue||"",opts:opts.map(O),up:up||"",sets:sets||0,lv:lv||null};}
function F(dose,cue,opts){return {f:dose,c:cue||"",opts:opts.map(O)};}
/* A-027: a fixed item with real load counts for its pattern with fv sets (volume only; never cut by the set band). */
function FL(it,p,n){it.fp=p;it.fv=n;return it;}
/* I: hold, times from your maximum, adjusts the maximum itself */
function I(key,cue,opts){return {iso:key,c:cue||"",opts:opts.map(O)};}
/* T: test value, writes straight into your profile */
function T(key,unit,opts){return {test:key,unit:unit,opts:opts.map(O)};}
function lvl(){var p=D.profile;if(p.pull<5||p.dips<8)return 0;if(p.mu>=3)return 2;return 1;}
/* A-112: one level (lvl() 0–2) chooses variations, blocks and the round count; the second axis (A-041) is retired. */
var LVN=["Basic","Intermediate","Advanced"];
var SKVC={L:null,n:0,c:{}};
function skVer(id){var L=D.logs,ln=L.length;if(SKVC.L!==L||SKVC.D!==D||SKVC.n>ln||(SKVC.n&&L[SKVC.n-1]!==SKVC.last))SKVC={L:L,D:D,n:0,c:{},last:null};
  for(var i=SKVC.n;i<ln;i++){var l=L[i];if(l&&!l.sim&&(l.id==="SK"||l.id==="HK"))SKVC.c[l.id]=(SKVC.c[l.id]||0)+1;}SKVC.n=ln;SKVC.last=L[ln-1];
  var n=SKVC.c[id]||0;for(var j=ln-1;j>=0&&L[j].d>=TODAY;j--)if(L[j].id===id&&!L[j].sim)n--;return n%3;}
function can(o,loc){if(loc==="g")return gymOK(o);if(loc==="m")return kitCan(o);for(var i=0;i<o.req.length;i++){var ch=o.req[i];if(ch==="g"||!D.home[ch])return false;}return true;}
function avail(it,loc){var a=[];it.opts.forEach(function(o,i){if((it.gyf&&loc==="g")||can(o,loc))a.push(i);});
  if(it.gone)return [];if(it.fx!=null)return a.indexOf(it.fx)>=0?[it.fx]:[];
  if(!it.add&&nev().length){var b=a.filter(function(i){return !isNever(it.opts[i].n);});if(b.length)a=b;}
  if(painAny()){var pf=a.filter(function(i){return !painHit(it.opts[i].n);});if(pf.length)a=pf;}
  return a;}
/* Never suggest (A-021): excluded exercise names, kept for good until brought back under More. A variant on the list drops out
   of every choice while the item has another variant; an item with nothing else left is replaced by neverApply(). Additions
   of the day ("it.add") and fixed picks ("it.fx") are not filtered. */
function nev(){return D.never||[];}
function isNever(n){return nev().indexOf(n)>=0;}
function vkey(it){return it.k||it.iso||it.test||("f:"+it.opts[0].n);}
function curVar(it,loc){var a=avail(it,loc);if(!a.length)return -1;var v=D.vr[loc+"|"+vkey(it)];if(a.indexOf(v)>=0)return v;
  if(loc==="m"){v=D.vr[D.loc+"|"+vkey(it)];if(a.indexOf(v)>=0)return v;}
  if(it.def){var dd=it.def();if(a.indexOf(dd)>=0)return dd;}
  if(it.lv){var L=lvl(),d=L===0?it.lv[0]:(L===2?it.lv[1]:0);if(a.indexOf(d)>=0)return d;}return a[0];}
function isoP(m){m=Math.round(m||0);
  if(m<11)return {n:5,h:Math.max(3,Math.round(m*0.6)),lev:-1};
  if(m<15)return {n:10,h:6,lev:0}; if(m<19)return {n:6,h:10,lev:0}; if(m<23)return {n:5,h:12,lev:0}; if(m<29)return {n:4,h:15,lev:0}; if(m<32)return {n:3,h:20,lev:0}; if(m<34)return {n:4,h:16,lev:0};
  return {n:3,h:20,lev:1};}
/* A-056 a (N-11): the handstand ladder goes on past stage 3. Stage 4 from a 10 s free hold – the line between less skilled
   (4–6 s) and more skilled (> 10 s) handstands [Q65]; stage 5 once the free hold reaches the iso top of 3 × 20 s (profile
   34 s, isoP, A-039 [Q8]). Stage 4 adds kick-up practice, wrist balance drills [Q66][Q67] and a wall line hold; stage 5
   adds shape changes. Past the top there is no freeze and no harder form: the free hold keeps open targets (isoQ). */
function hsStage(){var p=D.profile;return p.hsf>=34?5:(p.hsf>=10?4:(p.hsf>=5?3:(p.hsw>=45?2:1)));}
/* Hold target per iso key: isoP for every hold; the free handstand from 3 × 20 s on gets an open target instead of
   "harder form" – about 60 % of the max per set (the isoP ratio), so every logged max raises it, plus the next goal
   (max + 10 %, at least 2 s [Q3]). From 10 s it never points to an easier form. */
/* dl: the deload share of the sets (dlSkill) */
function isoQ(k,m,dl){if(dl){var z=isoQ(k,m);z.n=dlN(z.n);return z;}var q=isoP(m);if(k!=="hsf")return q;m=Math.round(m||0);
  if(m>=34)return {n:3,h:Math.max(20,Math.round(m*0.6)),lev:0,open:Math.max(2,Math.round(m*0.1))};
  if(m>=10&&q.lev<0)return {n:5,h:6,lev:0};return q;}
function lsKey(){return D.profile.lsit>=11?"lsit":"tuck";}

function WARM(){return {name:"Warm-up",info:"approx. 8 min",p:1,rest:0,warm:1,min:8,items:[
  F("3 min","Just get warm",["Rowing machine|g","Jump rope","Jumping Jacks, High Knees"]),
  F("60 s","Circle, then load with fingers forward, sideways, backward",["Wrist prep"]),
  F("15","Arms long, chest proud",["Band pull-aparts|b","Light cable face pulls|g","Prone Y-T-W"]),
  F("8–12 + 10 s","Press the shoulders down, hold at the top",["Dip shrugs on parallel bars|p","Shrugs between two chairs|s","Scapula Push-Ups"]),
  F("5–10 + 10 s","From a hang, pull the shoulders down",["Active-passive hang|k","Band straight-arm pulldown|b"]),
  F("3 × 20 s","Heel of the hand over the bar: the base for the muscle-up",["False grip hang|k","False grip ring rows|r"])
]};}
function HSB(longer,p){var pr=D.profile,st=hsStage(),it=[
  F("3 × 3","Hands as close to the wall as you can do cleanly",pr.hsw<10?["Pike Walk-Ins","Wall Walks|w"]:["Wall Walks|w","Pike Walk-Ins"])];
  if(st===1) it.push(I("hsw","Shoulders to ears, ribs in, glutes tight",pr.hsw<10?["Pike handstand, feet on a box|s","Wall plank, feet on the wall|w","Pike handstand, feet on the floor"]:["Chest-to-wall hold|w","Back-to-wall hold (easier)|w","Pike handstand, feet on a chair|s","Pike handstand, feet on the floor"]));
  if(st===1)it.push(F("3 × 8","Only the shoulders move up and down",pr.hsw<10?["Pike shrugs","Overhead barbell shrugs|g"]:["Wall handstand shrugs|w","Pike shrugs","Overhead barbell shrugs|g"]));
  if(st>=2&&st<=3)it.push(F("3 × 6–10","Shift your weight, hips stay still",["Wall shoulder taps|w","Pike shoulder taps"]),F("3 × 5 per leg","Pull one heel off the wall, balance with the fingers",["Heel Pulls|w"]),
    I("hsf","Kick up, then hold free as long as you can",["Freestanding handstand: attempts","Frog stand hold (substitute)"]));
  if(st>=4)it.push(F("5 attempts","Kick up to a free hold; count the ones that stand 5 s or more",["Kick-ups to a free hold"]),
    F("3 × 5 per leg","Pull one heel off the wall, balance with the fingers",["Heel Pulls|w"]),
    F("3 × 5 per leg","Back to the wall: lift the toes off, catch the balance with the heels of the hands",["Toe Pulls, back to the wall|w"]),
    I("hsf","Free hold: one straight line, push the floor away",["Freestanding handstand: hold"]));
  if(st>=4&&longer)it.push(F("3 × 20 s","Chest to the wall, ribs in, shoulders fully open: the line you want free",["Chest-to-wall line hold|w"]));
  if(st>=5)it.push(F("3 × 3","From straddle to a straight line and back, hips stay over the shoulders",["Straddle-to-straight shape changes"]));
  if(st===1&&longer)it.push(F("3 × 20 s","Learn to balance on your hands",["Frogstand / Crow"]));
  if(pr.hsw>=20) it.push(F("3 each side","Required before you kick up freely",["Bail practice (cartwheel out)|w"]));
  return {name:"Handstand",info:(longer?"20 min":"10 min")+" · stage "+st,p:p||1,rest:60,items:it,hsb:1,lg:!!longer};}
var FLN=["Tuck","Advanced Tuck","One leg","Straddle","Full"], PLN=["Planche Lean","Tuck","Advanced Tuck","Straddle","Full"];
function FLB(longer,p){var st=D.profile.flSt||0,it=[
  P("fl_h",6,15,"s","Arms straight, shoulder blades down, body rigid like a shield",["Tuck Front Lever|k","Advanced Tuck Front Lever|k","One-leg front lever|k","Straddle Front Lever|k","Full front lever|k","Tuck front lever on rings|r"],"next stage via “Swap”","4"),
  P("fl_pull",4,8,"reps","Pull into the hold with straight arms, lower slowly",["Front lever raises (same stage as the hold)|k","Tuck Front Lever Rows|k","Heavy straight-arm pulldown|g|w","Band Straight-Arm Pulldown|b"],"Extend the legs further","3")];
  it[0].def=function(){return Math.min(4,D.profile.flSt||0);};
  if(longer) it.push(F("3 × 5","Lower slowly for 5 s, back stays rounded",["Negative Dragon Flags","Hollow body hold, arms overhead"]));
  return {name:"Front Lever",info:(longer?"15 min":"10 min")+" · stage "+FLN[Math.min(4,st)]+" · 2 min rest",p:p||1,rest:120,skill:"fl",items:it};}
function PLB(longer,p){var st=D.profile.plSt||0,it=[
  P("pl_h",6,15,"s","Arms straight, shoulders far in front of the hands, upper back rounded",["Planche Lean","Tuck planche on parallettes|p","Advanced tuck planche on parallettes|p","Straddle Planche|p","Full planche|p","Tuck planche on the floor"],"next stage via “Swap”","4"),
  P("pl_pu",5,10,"reps","Shoulders stay in front of the hands, elbows tight",["Pseudo-Planche Push-Ups","Tuck Planche Push-Ups|p","Leaning ring push-ups|r"],"Move the hands further toward the hips","3")];
  it[0].def=function(){return Math.min(4,D.profile.plSt||0);};
  if(longer) it.push(F("2 × 10 + 10 s","Push the shoulder blades wide apart, then hold",["Scapula Push-Ups Plus","Planche lean with protraction"]));
  return {name:"Planche",info:(longer?"15 min":"10 min")+" · stage "+PLN[Math.min(4,st)]+" · 2 min rest",p:p||1,rest:120,skill:"pl",items:it};}
function selSk(){return ["hs","fl","pl"].filter(function(k){return D.skills[k];});}
function hasSk(l,k){if(l.sk)return l.sk.indexOf(k)>=0;return k==="hs"&&!!HASHS[l.id];}
function skLast(k,s){for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.d<s&&hasSk(l,k))return diff(l.d,s);}return 99;}
function skillPlan(id,s){var rot=selSk(),n={KA:D.skills.mu?1:2,KB:1,KC:1,SK:3}[id]||0;if(!n||!rot.length)return [];
  if(rot.length===1)return rot.slice();
  var gs=gSkill();if(gs&&rot.indexOf(gs)>=0){var oth=rot.filter(function(k){return k!==gs;}).map(function(k,i){return {k:k,sc:skLast(k,s)+(k==="hs"?1:0)-i*0.01};}).sort(function(a,b){return b.sc-a.sc;}).map(function(x){return x.k;});return [gs].concat(oth).slice(0,n);}
  return rot.map(function(k,i){return {k:k,sc:skLast(k,s)+(k==="hs"?1:0)-i*0.01};}).sort(function(a,b){return b.sc-a.sc;}).slice(0,n).map(function(x){return x.k;});}
function SKB(k,longer,p){var b=k==="hs"?HSB(longer,p):(k==="fl"?FLB(longer,p):PLB(longer,p));b.skill=k;return b;}
function skBlocks(id,longer,p){var pl=skillPlan(id,TODAY),one=selSk().length===1,gs=gSkill();return pl.map(function(k){var lg=(longer||one||k===gs)&&!holdOn("sk"),b=SKB(k,lg,p);if(lg)b.lng=[k,p];if(k===gs)b.gx=1;return b;});}
function LSIT(){var full=D.profile.lsit>=11,n=full?"L-Sit":"Tuck L-Sit";return I(lsKey(),full?"Legs straight, shoulders down":"Knees to chest, shoulders down. Then 3 short attempts with straight legs",[n+" on parallel bars|p",n+" between chairs|s",n+" on the floor","Hanging "+n+"|k"]);}
function MUB(){var L=lvl(),mu=D.profile.mu;
  if(L===0) return {name:"Pulling base",info:"2 min rest · the base before muscle-ups make sense",p:1,rest:120,items:[
    MUNEG(),
    F("3 × 20 s","Shoulder blades down and together",["Flexed arm hang at the top|k"])]};
  if(L===2) return {mu:1,name:"Muscle-Up",info:"fresh, 2–3 min rest · clean reps only",p:1,rest:150,items:[
    MUPRO()]};
  return {mu:1,name:"Muscle-Up-Skill",info:"fresh, 2–3 min rest · stop when technique gets sloppy",p:1,rest:150,items:[
    FL(F(mu>=1?"EMOM 10 × 1–2":"5 × 1–2","Pull explosively to the hips, elbows fast forward",MUDR),"pull",mu>=1?2:1)]};}
/* A-094: the external rotation has one list of names for the studio block and the home session (store s_er); the studio block
   starts with the cable form where there is one (def). */
function SERGYM(){var it=P("s_er",10,15,"each side","Rotator cuff, elbow at your side",["Band external rotation|b","Side-lying dumbbell external rotation|d|w","Side-lying external rotation, no weight","Cable external rotation|g|w"],"more weight","2");it.def=function(){return 3;};return it;}
function SHOULDER(p,rot){return {sh:1,name:"Shoulder stability",info:"Back to back · 60 s rest after the round",p:p||3,rest:60,rounds:[2,2],items:[
  rot?P("sh_y",12,15,"reps","Lower traps, thumbs up",["Prone Y-Raises","Cable Y-raises|g|w","Reverse fly machine|g|w"],"add weight","2"):P("sh_fp",10,15,"reps","Elbows high, hands next to the head",["Cable face pulls|g|w","Band face pulls|b","Reverse fly machine|g|w"],"more weight","2"),
  SERGYM(),
  P("sh_sa",8,12,"reps","Serratus: at the top, push the shoulders far forward",["Scapula Push-Ups Plus","Serratus Wall Slides|w","Landmine Serratus Press|g|w"],"slower or add weight","2")]};}
function FOREARM(){return {acc:1,name:"Forearms & elbows",info:D.skills.mu?"Back to back · protects the tendons for false grip and muscle-ups":"Back to back · protects elbows and wrists for pulling",p:3,rest:45,rounds:[2,2],items:[
  P("fa_rc",12,20,"reps","Lower slowly, elbows still",["EZ-bar reverse curls|g|w","Band reverse curls|b","Dumbbell reverse curls|d|w"],"more weight","2"),
  P("fa_wc",15,20,"reps","Alternate wrist flexors and extensors",["Dumbbell wrist curls|g|w","Band wrist curls|b"],"more weight","2")]};}
/* A-094: one key, one list of names. The compact leg block and the leg day share the store l_sq, so both carry the names in
   the same order (indices are stored data); the compact block still starts with the split squat (def), the basic level with
   the assisted pistol squat. */
function LSQMINI(){var it=P("l_sq",6,10,"reps","",["Barbell back squat|g|w","Dumbbell Bulgarian split squat|g|w","Leg press|g|w","Assisted pistol squat"],"more weight","3",[3,1]);it.def=function(){return lvl()===0?3:1;};return it;}
function LEGMINI(why){return {legs:1,name:"Compact legs",info:(why==="week"?"Second leg day this week":why==="ch"?"Legs on trial day too":"Leg day was a while ago")+" · 3 sets · 90 s rest",p:2,rest:90,items:[
  LSQMINI(),
  P("c_rdl",8,12,"reps","Hips back, back straight",["Romanian deadlift|g|w","Leg curl machine|g|w","Nordic Curls","Seated leg curl|g|w","Lying leg curl|g|w"],"more weight","3")]};}
/* Lower-body emphasis: glute- and leg-focused exercises, rotated two per session. */
function GLUTES(){return [
  P("g_ht",8,12,"reps","Chin tucked, ribs down, squeeze the glutes 2 s at the top",["Barbell hip thrust|g|w","Hip thrust machine|g|w","Single-leg glute bridge","Dumbbell hip thrust on a chair|sd|w"],"more weight","3"),
  P("g_kb",10,15,"each side","Hips square, kick back and up, squeeze at the end",["Cable kickbacks|g|w","Glute kickback machine|g|w","Band kickbacks|b","Donkey kickbacks"],"more weight or slower","3"),
  P("g_bss",8,12,"each side","Lean slightly forward, the front glute does the work",["Dumbbell Bulgarian split squat|g|w","Bulgarian split squat, foot on a chair|s","Reverse lunges"],"more weight","3"),
  P("g_ab",12,20,"reps","Sit tall or lean slightly forward, push the knees out",["Abductor machine|g|w","Banded hip abduction|b","Side-lying leg raises","Fire hydrants"],"more weight or band","3"),
  P("g_rdl",8,12,"reps","Hips back, back long, feel the hamstrings",["Romanian deadlift|g|w","Single-leg Romanian deadlift|d|w","Good mornings, hands behind head"],"more weight","3"),
  P("g_su",8,12,"each side","Whole foot on the box, drive up through the heel",["Dumbbell step-ups|g|w","Step-ups on a chair|s","Sumo squats"],"more weight","3")];}
var EMPH=[["bal","Balanced","Upper and lower body evenly. The standard plan."],
  ["lower","Legs & glutes","An extra leg and glute block in every strength session, a bit less upper-body volume, leg day more often."],
  ["glutes","Glutes","Like legs & glutes, but glute-dominant: hip thrusts, kickbacks, abduction, bridges. Less squatting."],
  ["upper","Upper body","An extra arm and shoulder block: lateral raises, curls, triceps, rows. Leg day a bit less often."],
  ["core","Core & posture","An extra core and back block: anti-rotation, side planks, leg raises, back extensions. Good for kickboxing and desk days."]];
function emph(){var e=D.emph||"bal";return EMPH.some(function(x){return x[0]===e;})?e:"bal";}
function GLUTEX(){var g=GLUTES();return [g[0],g[1],g[3],
  P("g_fp",15,25,"reps","Soles together, knees out, squeeze hard at the top",["Cable pull-through|g|w","Frog pumps","Banded glute bridge|b"],"more reps or weight","3"),
  P("g_45",10,15,"reps","Round the upper back slightly, push the hips into the pad with the glutes",["45° back extension, glute-biased|g|w","Reverse hyperextension|g","Hip extension on the floor (superman)"],"hold a plate","3"),
  g[5]];}
function UPPERX(){return [
  P("u_lat",10,15,"reps","Lead with the elbows, stop at shoulder height",["Cable lateral raises|g|w","Dumbbell lateral raises|d|w","Band lateral raises|b"],"more weight or slower","3"),
  P("u_cur",8,12,"reps","Elbows fixed at your sides",["EZ-bar curls|g|w","Dumbbell curls|d|w","Band curls|b","Chin-up negatives|k","Cable curls|g|w"],"more weight","3"),
  P("u_tri",10,15,"reps","Elbows stay still, full lockout",["Cable triceps pushdown|g|w","Overhead dumbbell extension|d|w","Diamond push-ups","Bench dips between chairs|s","Rope pushdown|g|w"],"more weight or reps","3"),
  P("u_row",8,12,"reps","Pull the elbow to the hip, pause 1 s",["Chest-supported row|g|w","One-arm dumbbell row|d|w","Band rows|b","Inverted rows under a table"],"more weight","3"),
  P("u_rd",12,20,"reps","Thumbs up, squeeze the shoulder blades",["Reverse fly machine|g|w","Bent-over dumbbell reverse fly|d|w","Band pull-aparts|b","Prone T-raises"],"more weight","3"),
  P("u_sh",8,12,"reps","Ribs down, press straight up",["Seated dumbbell shoulder press|g|w","Dumbbell shoulder press|d|w","Pike push-ups"],"more weight","3")];}
/* A-069: gym forms from the Captain's 4-day split that the plans do not hold – catalogue only (picker, favourites,
   additions, Own workout, Never/pain replacements of their group); no base plan, rotation or generator uses them. Each new
   form leads its item, the alternatives are existing forms of the same function (Swap). */
function GYMX(){return [
  P("y_sip",8,12,"reps","Bench at about 30°, bar to the upper chest, elbows slightly in",["Smith machine incline press|g|w","Dumbbell bench press|g|w","Chest press machine|g|w"],"more weight","3"),
  P("y_fly",10,15,"reps","Soft elbows, open wide, squeeze the chest together",["Machine chest fly|g|w","Chest press machine|g|w"],"more weight","3"),
  P("y_dl",5,8,"reps","Bar close to the shins, flat back, push the floor away",["Barbell deadlift|g|w","Romanian deadlift|g|w","Kettlebell deadlift|g|w"],"more weight","3"),
  P("y_hs",8,12,"reps","Feet shoulder-wide on the plate, knees track over the toes, go as deep as you control",["Hack squat|g|w","Leg press|g|w","Barbell back squat|g|w"],"more weight","3"),
  P("y_le",10,15,"reps","Pause 1 s at the top, lower slowly",["Leg extension|g|w"],"more weight","3"),
  P("y_jk",8,12,"each side","Elbow towards the opposite knee, lower under control",["Diagonal jackknife","Dead bug"],"slower or more reps","3")];}
/* A-084: catalogue gap closure (Leitstand check 01.12.2026, 3 gym walks). Standard gym forms the plans do not hold –
   catalogue only like GYMX (picker, favourites, additions, Own workout, Never/pain replacements of their group, never in a
   generated plan). Each new form leads its own item; the alternatives are forms of the same function already in the catalogue
   (Swap). Patterns follow the doctrine (A-064): presses push, rows/pull-ups pull, squats/lunges/leg press legs, hinge and hip
   thrusts hinge, adduction pattern-free in the adductor group, curls/shrugs/raises/rear-delt work pattern-free, triceps push,
   carry and holds core. Cable curls join the plan curls as their last option (u_cur, b2_cu: catalogue entry
   u_cur, shared progression). Chin-ups, Hollow body hold and Plank stood in the plans only as fixed or test items (no key), so they get
   an item here; Push-ups and Goblet squat are plan forms (goal anchors) and join the catalogue with their own key (CATPLAN). */
function GYMX2(){return [
  P("y_bp",5,8,"reps","Shoulder blades pulled back, feet planted, bar to the lower chest, elbows about 45°",["Barbell bench press|g|w","Dumbbell bench press|g|w","Chest press machine|g|w"],"more weight","3"),
  P("y_cgb",6,10,"reps","Hands shoulder-wide, elbows close to the body, bar to the lower chest",["Close-grip bench press|g|w","Cable triceps pushdown|g|w","Close-grip triceps push-ups"],"more weight","3"),
  P("y_ohp",5,8,"reps","Glutes and belly tight, press straight up, head through at the top",["Barbell overhead press|g|w","Seated dumbbell shoulder press|g|w","Shoulder press machine|g|w","Dumbbell shoulder press|d|w"],"more weight","3"),
  P("y_idp",8,12,"reps","Bench at 30–45°, dumbbells to the upper chest, press up and slightly in",["Incline dumbbell press|g|w","Smith machine incline press|g|w","Dumbbell bench press|g|w"],"more weight","3"),
  P("y_cfly",10,15,"reps","Soft elbows, wide arc, hands meet in front of the chest",["Cable chest fly|g|w","Machine chest fly|g|w"],"more weight","3"),
  P("y_fepu",8,15,"reps","Feet on a chair or bench, body in one line, chest to the floor",["Feet-elevated push-ups|s","Archer Push-Ups","Ring-Push-Ups|r"],"higher feet, then slower","3"),
  P("y_bor",6,10,"reps","Hinge to about 45°, flat back, pull the bar to the lower ribs",["Barbell bent-over row|g|w","Chest-supported row|g|w","T-bar row|g|w","One-arm dumbbell row|d|w"],"more weight","3"),
  P("y_smr",8,12,"reps","Chest against the pad, pull the elbows back, squeeze 1 s",["Seated machine row|g|w","Cable row|g|w","Chest-supported row|g|w"],"more weight","3"),
  P("y_apm",6,12,"reps","Knees on the pad, full hang, chin over the bar; less assistance is the progression",["Assisted pull-up machine|g|w","Band-assisted pull-ups|b","Negative pull-ups|k"],"less assistance","3"),
  P("y_wch",4,8,"reps","Underhand grip, weight on a belt or vest, chin over the bar",["Weighted chin-ups|k|w","Weighted pull-ups|k|w","Chin-ups|k"],"more weight","3"),
  P("y_chu",5,10,"reps","Underhand grip shoulder-wide, full hang, chin over the bar",["Chin-ups|k","Band-assisted pull-ups|b","Negative pull-ups|k"],"more reps, then add weight","3"),
  P("y_shr",10,15,"reps","Arms long, lift the shoulders straight up to the ears, hold 1 s",["Shrugs|d|w"],"more weight","3"),
  P("y_mlr",12,15,"reps","Lead with the elbows, stop at shoulder height",["Machine lateral raises|g|w","Cable lateral raises|g|w","Dumbbell lateral raises|d|w"],"more weight or slower","3"),
  P("y_crd",12,20,"reps","Cables crossed at shoulder height, arms almost straight, open wide",["Cable rear delt fly|g|w","Reverse fly machine|g|w","Bent-over dumbbell reverse fly|d|w"],"more weight","3"),
  P("y_fsq",5,8,"reps","Elbows high, bar on the front of the shoulders, torso upright",["Front squat|g|w","Barbell back squat|g|w","Goblet squat|d|w"],"more weight","3"),
  P("y_tbd",5,8,"reps","Stand in the middle, grip the handles, flat back, push the floor away",["Trap bar deadlift|g|w","Barbell deadlift|g|w","Kettlebell deadlift|g|w"],"more weight","3"),
  P("y_drd",8,12,"reps","Dumbbells close to the legs, hips back, back long",["Dumbbell Romanian deadlift|d|w","Romanian deadlift|g|w","Single-leg Romanian deadlift|d|w"],"more weight","3"),
  P("y_slp",10,15,"each side","One foot in the middle of the plate, knee tracks over the toes",["Single-leg leg press|g|w","Leg press|g|w"],"more weight","3"),
  P("y_sss",8,12,"each side","Long stance, back knee straight down, front shin almost vertical",["Smith machine split squat|g|w","Dumbbell Bulgarian split squat|g|w","Split squat"],"more weight","3"),
  P("y_brl",8,12,"each side","Bar on the upper back, step back, back knee lightly to the floor",["Barbell reverse lunges|g|w","Dumbbell reverse lunges|d|w","Reverse lunges"],"more weight","3"),
  P("y_cad",12,20,"each side","Cuff on the inner leg, pull it across the standing leg, slow back",["Cable hip adduction|g|w","Adductor machine|g|w","Copenhagen Plank"],"more weight","3"),
  P("y_bht",8,12,"each side","Front foot does the work, back heel only for balance, squeeze at the top",["B-stance hip thrust|g|w","Barbell hip thrust|g|w","Dumbbell hip thrust on a chair|sd|w"],"more weight","3"),
  P("y_slht",10,15,"each side","Shoulders on a bench, one foot down, hips up until the body is straight",["Single-leg hip thrust|s","Single-leg glute bridge","B-stance hip thrust|g|w"],"slower, then add weight","3"),
  P("y_smht",8,12,"reps","Shoulders on the bench, bar over the hips, chin tucked, squeeze 2 s at the top",["Smith machine hip thrust|g|w","Barbell hip thrust|g|w","Hip thrust machine|g|w"],"more weight","3"),
  P("y_crh",10,15,"reps","Thumbs up on the rope, elbows still, pull the rope apart at the top",["Cable rope hammer curls|g|w","Hammer Curls|g|w"],"more weight","3"),
  P("y_sac",10,15,"each side","One handle, elbow at your side, turn the palm up as you curl",["Single-arm cable curls|g|w","Cable curls|g|w","Dumbbell curls|d|w"],"more weight","3"),
  P("y_idc",8,12,"reps","Bench at about 45°, arms hang behind the body, curl without moving the elbows",["Incline dumbbell curls|g|w","Dumbbell curls|d|w"],"more weight","3"),
  P("y_prc",8,12,"reps","Upper arms flat on the pad, lower until the arms are almost straight",["Preacher curls|g|w","EZ-bar curls|g|w"],"more weight","3"),
  P("y_cot",10,15,"reps","Back to the cable, elbows by the head, stretch deep, straighten fully",["Cable overhead triceps extension|g|w","Overhead dumbbell extension|d|w","Cable triceps pushdown|g|w"],"more weight","3"),
  P("y_fc",30,60,"s","Heavy weight in each hand, tall posture, short quick steps",["Farmer's carry|d|w","Suitcase hold|d|w","Suitcase march|d|w"],"more weight","3"),
  P("y_hb",20,40,"s","Lower back on the floor, ribs down, arms and legs long",["Hollow body hold","Dead bug"],"longer, then arms overhead","3"),
  P("y_pl",30,60,"s","Forearms under the shoulders, body in one line, glutes tight",["Plank","Plank shoulder taps"],"longer, then a harder variation","3")];}
/* A-084: plan forms that join the catalogue with the key of their plan item (shared progression): [factory, variant]. */
function CATPLAN(){return [[GANCH.push(),0],[GANCH.sq(),1]];}
/* A-089: catalogue part 3 (forms from the comparison with common training apps) – catalogue only like GYMX/GYMX2 (picker,
   favourites, additions, Own workout, Swap, Never/pain replacements of their group, never in a generated plan). Each new form
   leads its own item, the alternatives are catalogue forms of the same function. Patterns by the doctrine (A-064): presses and
   triceps push, rows pull, squats/lunges/knee extension/sled legs, hinge, knee flexion and hip extension hinge, curls, raises,
   upright rows, calves and battle ropes pattern-free, crunches/twists/slams/get-up core. Two forms join an existing item as its
   last options (stored order kept, CAT89): Rope pushdown (u_tri, beside Cable triceps pushdown) and Seated / Lying leg curl
   (c_rdl of the compact leg block, beside Leg curl machine; values stay per form, Leg curl machine keeps its name and store).
   Gear without a studio item (sled, battle ropes, medicine ball) needs none; the glute-ham raise needs the back extension (bex). */
function GYMX3(){return [
  P("z_ibp",6,10,"reps","Bench at 30–45°, bar to the upper chest, elbows about 45°",["Incline barbell bench press|g|w","Smith machine incline press|g|w","Incline dumbbell press|g|w"],"more weight","3"),
  P("z_dfl",10,15,"reps","Soft elbows, open wide until the chest stretches, bring the dumbbells together",["Dumbbell chest fly|sd|w","Cable chest fly|g|w","Machine chest fly|g|w"],"more weight","3"),
  P("z_lhf",10,15,"reps","Pulleys low, sweep the handles up to chin height, soft elbows",["Low-to-high cable fly|g|w","Cable chest fly|g|w"],"more weight","3"),
  P("z_arn",8,12,"reps","Palms face you at the bottom, turn them out as you press up",["Arnold press|d|w","Seated dumbbell shoulder press|g|w","Dumbbell shoulder press|d|w"],"more weight","3"),
  P("z_frr",10,15,"reps","Arms almost straight, lift to shoulder height, lower slowly",["Dumbbell front raises|d|w","Cable front raises|g|w"],"more weight or slower","3"),
  P("z_tkb",10,15,"each side","Upper arm along the body, straighten the elbow fully, squeeze 1 s",["Dumbbell triceps kickbacks|d|w","Cable triceps pushdown|g|w","Overhead dumbbell extension|d|w"],"more weight","3"),
  P("z_mhr",8,12,"reps","Chest against the pad, pull the elbows down and back",["Machine high row|g|w","Seated machine row|g|w","Chest-supported row|g|w"],"more weight","3"),
  P("z_rkp",3,6,"reps","Bar just below the knees in the rack, flat back, stand tall",["Rack pull|g|w","Barbell deadlift|g|w","Trap bar deadlift|g|w"],"more weight","3"),
  P("z_upr",10,15,"reps","Wide grip, elbows lead, stop at chest height",["Upright row|g|w","Machine lateral raises|g|w","Dumbbell lateral raises|d|w"],"more weight or slower","3"),
  P("z_bcu",6,10,"reps","Elbows at your sides, curl without swinging",["Barbell curls|g|w","EZ-bar curls|g|w","Dumbbell curls|d|w"],"more weight","3"),
  P("z_ccu",10,15,"each side","Seated, elbow against the inner thigh, curl slowly",["Concentration curls|d|w","Dumbbell curls|d|w","Preacher curls|g|w"],"more weight","3"),
  P("z_spc",10,15,"reps","Chest on the incline bench, arms hang straight down, curl to the top",["Spider curls|g|w","Preacher curls|g|w","Incline dumbbell curls|g|w"],"more weight","3"),
  P("z_bbc",10,15,"each side","Back to the cable, arm long behind the body, curl without moving the elbow forward",["Behind-the-body cable curls|g|w","Incline dumbbell curls|g|w","Cable curls|g|w"],"more weight","3"),
  P("z_smq",6,10,"reps","Feet a little in front of the bar, sit down between the heels",["Smith machine squat|g|w","Barbell back squat|g|w","Hack squat|g|w","Goblet squat|d|w"],"more weight","3"),
  P("z_ssd",4,8,"reps","Wide stance, toes out, hands inside the knees, push the knees out",["Barbell sumo deadlift|g|w","Kettlebell sumo deadlift|g|w","Barbell deadlift|g|w","Trap bar deadlift|g|w"],"more weight","3"),
  P("z_ghr",5,10,"reps","Knees behind the pad, body straight, lower slowly and pull back with the hamstrings",["Glute-ham raise|g","Nordic Curls","Leg curl machine|g|w"],"slower, then more reps","3"),
  P("z_rnd",6,12,"reps","Kneel tall, hips straight, lean back only as far as you control",["Reverse Nordic","Leg extension|g|w","Split squat"],"further back, then slower","3"),
  P("z_srl",8,12,"each side","Bar on the upper back, step back, back knee lightly to the floor",["Smith machine reverse lunges|g|w","Barbell reverse lunges|g|w","Dumbbell reverse lunges|d|w"],"more weight","3"),
  P("z_scr",12,20,"reps","Balls of the feet on a plate, full stretch at the bottom, pause at the top",["Smith machine calf raises|g|w","Standing calf raises|g|w","Leg press calf raises|g|w"],"more weight","3"),
  P("z_cru",15,25,"reps","Lower back on the floor, curl the ribs towards the pelvis",["Crunches","Reverse crunches","Cable crunch|g|w"],"slower, then hold a plate","3"),
  P("z_mcr",10,15,"reps","Round the spine, pull the ribs down, slow back",["Machine crunch|g|w","Cable crunch|g|w","Crunches"],"more weight","3"),
  P("z_rtw",10,20,"each side","Sit tall leaning back, turn the shoulders, not just the arms",["Russian twists","Cable Woodchopper|g|w","Band Pallof press|b"],"feet up, then hold a weight","3"),
  P("z_mbs",8,15,"reps","Reach high, slam the ball down with the whole body, squat to pick it up",["Medicine ball slams|g|w","Medicine ball rotational throw|g|w"],"heavier ball or more reps","3"),
  P("z_sld",20,40,"s","Arms long, body leaning in, short powerful steps",["Sled push|g|w","Leg press|g|w","Dumbbell walking lunges|d|w"],"more weight","3"),
  P("z_btr",20,40,"s","Soft knees, brace, fast waves from the shoulders",["Battle ropes|g"],"longer or faster waves","3"),
  P("z_kcp",5,8,"each side","Clean the bell to the shoulder, then press it straight up",["Kettlebell clean and press|d|w","Dumbbell shoulder press|d|w","Landmine Press|g|w"],"more weight","3"),
  P("z_tgu",2,4,"each side","Eyes on the bell, arm locked, one step at a time",["Turkish get-up|d|w","Farmer's carry|d|w"],"more weight","3")];}
/* A-089: forms that join an existing item as its last options: [factory of the item, its key] (catalogue entries u_tri#4,
   c_rdl#3, c_rdl#4). */
function CAT89(){var a=[];UPPERX().forEach(function(it){if(it.k==="u_tri")a.push(it);});LEGMINI("week").items.forEach(function(it){if(it.k==="c_rdl")a.push(it);});return a;}
/* A-120 (I-71): the skill forms of the catalogue – the picker group "Skills". sg = the user's own choice only (Own workout, Always
   include, additions): repCat never picks one, so none comes into a generated plan by itself (sg 2 = listed under its
   muscle group). Forms a skill block already offers keep the key of their plan item (MUPRO, FLB, PLB, s_hang: shared
   progress); holds and drills that stand in the plan without a key get one here. ik = the profile value of a hold (lsit, tuck, hsw,
   hsf): Own workout writes its free forms into the store of the plan (iso:<ik>). kg = replacement group, skl = the skill it trains.
   Band forms, negatives and substitutes have their own store or index and never raise the free form (skFree). Ranges are guide values. */
var MUDR=["Transition on a Smith machine, low bar, feet on floor|g","Explosive chest-to-bar pull-ups|k","Band-assisted muscle-up on a high bar|kb","Ring muscle-up with foot assist|r"];
function MUPRO(){var mu=D.profile.mu;return P("mu_pro",Math.max(2,Math.round(mu*0.5)),Math.max(4,mu),"reps","Strict, no kipping, deep dip at the top",["Strict muscle-ups (high bar, e.g. park)|k","Ring-Muscle-Ups|r","Weighted vest muscle-ups|k|w","Weighted explosive pull-ups (gym substitute)|g|w"],"add a vest","4");}
function MUNEG(){return P("mu_neg",3,5,"reps","Start at the top, lower slowly for 5 s",["Negative pull-ups","Band-assisted negative pull-ups|b"],"8 s lowering","3");}
function SKILLX(){var L=[],f=FLB(true).items,p=PLB(true).items;
  function a(it,kg,skl,o){it.sg=1;it.kg=kg;if(skl)it.skl=skl;if(o)Object.keys(o).forEach(function(q){it[q]=o[q];});L.push(it);}
  a(MUPRO(),"pull","mu");
  a(P("o_mu",1,3,"reps","Pull explosively to the hips, elbows fast forward",MUDR,"less band or foot assist","5"),"pull","mu");
  a(MUNEG(),"pull","",{sg:2});
  a(P("o_fah",10,30,"s","Shoulder blades down and together",["Flexed arm hang at the top|k"],"longer","3"),"pull");
  a(f[0],"pull","fl");a(f[1],"pull","fl");
  a(P("o_bfl",8,20,"s","Arms straight, band under the hips or feet, body in one line",["Band-assisted front lever|kb"],"a lighter band","4"),"pull","fl");
  a(P("o_drf",3,8,"reps","Body rigid from the shoulders to the feet, lower slowly",["Dragon flag|s","Negative Dragon Flags"],"slower lowering","3"),"core","fl");
  a(P("o_hba",15,30,"s","Lower back on the floor",["Hollow body hold, arms overhead","Tuck hollow hold"],"longer","3"),"core");
  a(p[0],"push","pl");a(p[1],"push","pl");
  a(P("o_plp",10,20,"s","Push the shoulder blades wide apart, then hold",["Planche lean with protraction"],"lean further forward","3"),"push","pl");
  a(P("o_hsw",20,45,"s","Shoulders to ears, ribs in, glutes tight",["Chest-to-wall hold|w","Chest-to-wall line hold|w","Back-to-wall hold (easier)|w","Back-to-wall handstand|w","Wall plank, feet on the wall|w","Pike handstand, feet on a box|s","Pike handstand, feet on a chair|s","Pike handstand, feet on the floor","Pike handstand hold"],"longer","4"),"push","hs",{ik:"hsw"});
  a(P("o_hsf",5,20,"s","Kick up, then hold free as long as you can",["Freestanding handstand: hold","Freestanding handstand: attempts","Frog stand hold (substitute)"],"longer","5"),"push","hs",{ik:"hsf"});
  a(P("o_crow",15,30,"s","Learn to balance on your hands",["Frogstand / Crow"],"longer","3"),"push","hs");
  a(P("o_hss",6,10,"reps","Only the shoulders move up and down",["Wall handstand shrugs|w","Pike shrugs","Overhead barbell shrugs|g|w"],"slower","3"),"shoulder","hs");
  a(P("o_tap",6,10,"reps","Shift your weight, hips stay still",["Wall shoulder taps|w","Wall handstand shoulder taps|w","Pike shoulder taps"],"slower","3"),"shoulder","hs");
  a(P("o_bal",3,5,"each side","Lift off the wall, catch the balance with the hands",["Heel Pulls|w","Toe Pulls, back to the wall|w"],"hold the balance longer","3"),"shoulder","hs");
  a(P("o_kup",3,5,"reps","Kick only as high as you control",["Kick-ups to a free hold","Wall kick-ups|w"],"hold longer at the top","3"),"shoulder","hs");
  a(P("o_shc",2,4,"reps","From straddle to a straight line and back",["Straddle-to-straight shape changes"],"slower","3"),"shoulder","hs");
  a(P("o_bail",2,3,"each side","Practise the way out before you kick up freely",["Bail practice (cartwheel out)|w"],"","1"),"shoulder","hs");
  a(P("o_pwi",2,4,"reps","Walk in slowly, shoulders over the hands",["Pike walk-ins, slow"],"closer to the wall","3"),"push","hs");
  a(P("o_ls",8,20,"s","Legs straight, shoulders down",["L-Sit on parallel bars|p","L-Sit between chairs|s","L-Sit on the floor","Hanging L-Sit|k"],"longer","4"),"core","ls",{ik:"lsit"});
  a(P("o_tls",10,30,"s","Knees to chest, shoulders down",["Tuck L-Sit on parallel bars|p","Tuck L-Sit between chairs|s","Tuck L-Sit on the floor","Hanging Tuck L-Sit|k"],"straighten the legs","4"),"core","ls",{ik:"tuck"});
  a(P("o_vs",3,10,"s","Hands behind the hips, legs straight, hips forward and up",["V-sit hold"],"legs higher","4"),"core","ls");
  a(P("s_hang",30,60,"s","Shoulders active",["Active Hang|k"],"start single-arm","2"),"pull");
  a(P("o_fgh",15,30,"s","Heel of the hand over the bar, wrists bent",["False grip hang|k"],"longer, then on rings","3"),"pull");
  a(P("o_gh",10,30,"s","Arms straight, sink only as deep as the shoulders allow",["German hang|k"],"deeper","3"),"shoulder");
  a(P("o_spu",6,10,"reps","Arms straight, only the shoulder blades move",["Scapula pull-ups|k"],"slower, then one arm","3"),"shoulder");
  a(P("o_spp",8,15,"reps","Slow, arms stay straight",["Scapula push-ups"],"slower","3"),"shoulder");
  a(P("o_sup",10,30,"s","Arms locked, shoulders down, hands turned out",["Ring support hold|r","Bent-arm support hold on two chairs|s","Support hold on the floor, knees bent"],"turn the rings out further","3"),"push");
  a(P("o_bdp",6,12,"reps","Band under the knees or feet, shoulders down",["Band-assisted dips|pb"],"a lighter band","3"),"push");
  a(P("o_skc",2,6,"reps","Tuck the knees, roll back slowly, come back the same way",["Skin the cat|k"],"straighter legs","3"),"pull","fl");
  a(P("o_bl",5,15,"s","Arms straight, chest and hips level, glutes tight",["Tuck Back Lever|k","Back lever|k"],"next stage via “Swap”","4"),"pull","fl");
  a(P("o_pis",3,8,"each side","Other leg straight in front, heel stays down",["Pistol squat"],"slower, then hold a weight","3"),"knee");
  a(P("o_tw",2,6,"each side","Chin over the bar, move sideways from hand to hand",["Typewriter pull-ups|k"],"slower","3"),"pull");
  a(P("o_hf",3,10,"s each side","Lower arm pushes, upper arm pulls, hips stacked",["Tuck human flag|k","Straddle human flag|k","Human flag|k"],"next stage via “Swap”","3"),"core");
  a(P("o_oap",1,5,"each side","Shoulder blade down first, body stays quiet",["Band-assisted one-arm pull-ups|kb","One-arm pull-up negatives|k","One-arm pull-ups|k"],"less help, slower lowering","3"),"pull");
  a(P("o_oapu",3,10,"each side","Feet wide, hips square to the floor",["One-arm push-ups"],"feet closer together","3"),"push");
  a(P("o_rfl",6,12,"reps","Soft elbows, open wide, squeeze the rings together",["Ring flyes|r"],"lower rings","3"),"push","",{sg:2});
  a(P("o_shr",4,10,"each side","Hold the back foot, knee lightly to the floor",["Shrimp squats"],"without holding the foot, then a weight","3"),"knee","",{sg:2});
  return L;}
/* the profile value a clean own-workout set of this form may raise: only the free form, never a band form, negative or substitute */
var OWP={"Strict muscle-ups (high bar, e.g. park)":"mu","Ring-Muscle-Ups":"mu","Active Hang":"hang"};
function skFree(it,v){var n=it.opts[v].n;if(it.ik)return it.ik==="hsw"?(/^Chest-to-wall/.test(n)?"hsw":""):it.ik==="hsf"?(/^Freestanding/.test(n)?"hsf":""):it.ik;return own(OWP,n)?OWP[n]:"";}
function COREX(){return [
  P("x_db",8,12,"each side","Lower back stays on the floor, exhale fully",["Dead bug with a weight|g|w","Dead bug"],"slower or add weight","3"),
  P("x_pal",10,12,"each side","Press out, resist the turn, hips square",["Cable Pallof press|g|w","Band Pallof press|b","Side plank with reach"],"step further out","3"),
  P("x_sp",20,40,"s each side","Straight line from head to heels",["Side plank, top leg raised","Side plank","Side plank on knees"],"longer or raise the leg","3"),
  P("x_lr",8,15,"reps","No swinging, roll the pelvis up",["Hanging knee or leg raises|g","Hanging knee raises|k","Lying leg raises"],"straighter legs","3"),
  P("x_be",10,15,"reps","Long spine, squeeze the glutes at the top",["Back extension bench|g","Superman holds","Bird dog"],"hold a plate","3"),
  P("x_aw",6,12,"reps","Ribs down, only roll as far as you can hold",["Ab wheel rollouts|g","Plank walkouts","Plank shoulder taps"],"further out","3")];}
/* Anchor (lower/glutes emphasis): one fixed exercise per session type that stays the same week after week, so it can
   progress (repeated exposure is what progressive overload needs), plus one rotating exercise. First match that is not
   already in the session wins; Hip thrust is shared by KA and KC, so it is trained twice a week on one progression. */
var ANCH={lower:{KA:["g_ht","g_bss"],KB:["g_rdl","g_bss"],KC:["g_ht","g_su"],HO:["g_su","g_ab"],CH:["g_rdl","g_bss"]},glutes:{KA:["g_ht","g_45"],KB:["g_45","g_su"],KC:["g_ht","g_45"],HO:["g_su","g_fp"],CH:["g_45","g_su"]}};
function EMB(id,pres){var e=emph();var cfg={lower:[GLUTES,"Lower body focus","Glutes & legs"],glutes:[GLUTEX,"Glute focus","Glutes"],upper:[UPPERX,"Upper body focus","Arms & shoulders"],core:[COREX,"Core focus","Core & back"]}[e];if(!cfg)return null;
  pres=pres||[];var all=cfg[0]().filter(function(it){return !it.opts.some(function(o){return pres.indexOf(o.n)>=0;});});
  var big=(e==="lower"||e==="glutes")?id==="KC":(e==="upper"&&(id==="KA"||id==="KB"));
  var cnt=D.logs.filter(function(l){return l.id===id;}).length,n=Math.min(big?3:2,all.length),out=[];
  if(ANCH[e]&&all.length){var anc=null;(ANCH[e][id]||[]).some(function(k){anc=all.filter(function(it){return it.k===k;})[0]||null;return !!anc;});if(!anc)anc=all[0];
    anc.anc=1;out.push(anc);var rest=all.filter(function(it){return it!==anc;});
    /* A-027: the second exercise takes its turn among the emphasis patterns with the most room in the training week's band
       (A-117); pattern-free accessory comes when the emphasis patterns are full. */
    if(rest.length){var rot=rest.slice(cnt%rest.length).concat(rest.slice(0,cnt%rest.length)),tw=wkSets(TODAY),sc=function(it){var p=itPat(it);if(!p)return 1.5;if((EMPAT[e]||[]).indexOf(p)<0)return 1.8;var hi=vBand(p)[1];return tw[p]+3<=hi?tw[p]/hi:2;},bi=0;
      rot.forEach(function(it,q){if(sc(it)<sc(rot[bi]))bi=q;});out.push(rot[bi]);}}
  else for(var i=0;i<n;i++)out.push(all[(cnt*n+i)%all.length]);
  var more=all.filter(function(it){return out.indexOf(it)<0;});more=more.slice(cnt%(more.length||1)).concat(more.slice(0,cnt%(more.length||1)));
  /* A-035 (T1): with an anchor the anchor is no circuit: it comes first, set by set with full rest (2–3 min); the companion
     exercises follow it back to back. postBlocks puts the block right after the warm-up and the skill blocks. */
  if(out.some(function(it){return it.anc;}))return {name:cfg[1],info:cfg[2]+" · your emphasis · anchor first, set by set with 2–3 min rest, then the others back to back, 60–90 s rest",p:1,rest:75,rounds:[3,3],lowb:1,ser:1,items:out,more:more};
  return out.length?{name:cfg[1],info:cfg[2]+" · your emphasis · 60–90 s rest",p:1,rest:75,rounds:[3,3],lowb:1,items:out,more:more}:null;}
var ANCREST=120;
/* Where an anchored emphasis block goes: right after the warm-up, the goal anchor and the skill blocks at the start. */
function leadEnd(out){var i=0;while(i<out.length&&(out[i].warm||out[i].gx||out[i].skill||out[i].hsb||out[i].mu||out[i].trial))i++;return i;}
/* Favourite exercises: always included in strength sessions. */
var FAVIDS={KA:1,KB:1,KC:1,CH:1,HO:1};
/* A-043 (L5): planned rotation of the secondary exercises. A rotating exercise has 3 equal sets A/B/C: A is the item
   itself, B and C are own items with own keys (progress stays per variant, like Field kit); the set follows the block
   (blkNo % 3), so it changes per block, not per session [Q54] – varied selection keeps the gains and raises motivation
   [Q55]. Anchors, goal anchors, favourites, "Never suggest" and the pain filter keep precedence. Spec:
   [key, lo, hi, unit, cue, options]; options keep their order (stored variant indices). */
var ROT={
  c_lu:[["r_lu1",8,12,"reps","Front shin stays vertical, back knee lightly to the floor",["Dumbbell reverse lunges||w","Reverse lunges, slow lowering","Deficit reverse lunges on a step"]],
        ["r_lu2",8,12,"reps","Sit back into the hip, the other leg stays long",["Dumbbell lateral lunges||w","Lateral lunges","Slider lateral lunges"]]],
  g_bss:[["r_bs1",8,12,"reps","Front foot on a plate, sink deep",["Dumbbell front-foot elevated split squat|g|w","Split squat","Front-foot elevated split squat"]],
         ["r_bs2",8,12,"reps","Step behind and across, hips stay square",["Dumbbell curtsy lunges|g|w","Curtsy lunges","Goblet curtsy lunges|d|w"]]],
  g_su:[["r_su1",8,12,"reps","Push through the heel on the box",["Dumbbell lateral step-ups|g|w","Lateral step-ups on a chair|s","Skater squats"]],
        ["r_su2",8,12,"reps","Sit back to the box, stand up without rocking",["Goblet box squat|g|w","Box squat to a chair|s","Heels-elevated squats"]]],
  g_rdl:[["r_rd1",8,12,"reps","Back foot only for balance, hinge at the hip",["Dumbbell B-stance Romanian deadlift|g|w","B-stance hip hinge, hands on hips","Single-leg reaching hinge"]],
         ["r_rd2",8,12,"reps","Flat back, push the hips back",["Kettlebell deadlift|g|w","Dumbbell deadlift|d|w","Hip hinge with a long reach"]]],
  g_kb:[["r_kb1",10,15,"reps","Hips square, squeeze at the top",["Cable standing hip extension|g|w","Band standing hip extension|b","Quadruped hip extension"]],
        ["r_kb2",10,15,"reps","Knee bent, lift from the glute",["Machine hip extension|g|w","Banded donkey kicks|b","Prone bent-knee hip extension"]]],
  g_fp:[["r_fp1",15,25,"reps","Ribs down, squeeze 1 s at the top",["Dumbbell glute bridge|g|w","Glute bridge, 1 s squeeze","Glute bridge, feet elevated"]],
        ["r_fp2",15,25,"reps","Shins vertical at the top",["Barbell glute bridge|g|w","Glute bridge with a 3 s hold","Single-leg glute bridge, short lever"]]],
  g_45:[["r_45a",10,15,"reps","Push the hips back, soft knees",["Kettlebell sumo deadlift|g|w","Sumo good mornings","Sumo good mornings, slow lowering"]],
        ["r_45b",10,15,"reps","Long spine, the hips do the work",["Seated good mornings|g|w","Prone hip extension off a bed","Kneeling hip hinge"]]],
  c_calf:[["r_ca1",12,15,"reps","Knees bent, full stretch at the bottom",["Seated calf raises|g|w","Bent-knee calf raises on a step","Bent-knee calf raises"]],
          ["r_ca2",12,15,"reps","Quick and springy, stay on the balls of the feet",["Leg press calf raises|g|w","Pogo hops","Single-leg pogo hops"]]],
  c_gm:[["r_gm1",12,20,"reps","Knees open, pelvis still",["Cable hip abduction|g|w","Banded clamshells|b","Clamshells with a pause"]],
        ["r_gm2",12,20,"reps","Slow out, slower back",["Seated band abduction|b","Side plank clamshells","Standing hip abduction"]]],
  x_db:[["r_db1",8,12,"reps","Low back stays down, slow",["Cable crunch|g|w","Reverse crunches","Reverse crunches, slow lowering"]],
        ["r_db2",8,12,"reps","Lower only as far as the back stays flat",["Decline sit-ups|g|w","Dead bug with leg lowering","Hollow leg lowers"]]],
  x_pal:[["r_pa1",10,12,"reps","Chop across, hips stay still",["Cable half-kneeling chop|g|w","Band half-kneeling chop|b","Plank with arm reach"]],
         ["r_pa2",10,12,"reps","Do not lean, ribs stacked over the hips",["Suitcase march|d|w","Bird dog with a 3 s hold","Bear plank shoulder taps"]]],
  x_sp:[["r_sp1",20,40,"s","Body in one line, hips high",["Side plank, feet on a bench|g","Side plank on the forearm, feet staggered","Side plank with a reach-through hold"]],
        ["r_sp2",20,40,"s","Stand tall, do not lean to the weight",["Suitcase hold|d|w","Side-lying lateral leg hold","Short-lever adductor plank|s"]]],
  x_lr:[["r_lr1",8,15,"reps","No swinging, curl the pelvis to the side",["Hanging oblique knee raises|g","Hanging oblique knee raises at the bar|k","Lying windshield wipers"]],
        ["r_lr2",8,15,"reps","Slow up, slower down",["Dip-station leg raises|g","Lying toe touches","Lying leg raises with a hip lift"]]],
  x_aw:[["r_aw1",6,12,"reps","Ribs down, hips do not sag",["Barbell rollouts|g","Long-lever plank walkouts","Bear crawl"]],
        ["r_aw2",6,12,"reps","Rock from the shoulders, body stays rigid",["Body saw on a cable machine|g","Plank reaches","Body saw on the floor"]]],
  u_row:[["r_ur1",8,12,"reps","Chest stays on the bench",["Seal row|g|w","Prone dumbbell row on a chair|sd|w","Towel rows on a door"]],
         ["r_ur2",8,12,"reps","Pull the elbow to the hip",["Landmine row|g|w","Single-arm band row|b","Table rows, feet elevated"]]]};
var ROTK={};Object.keys(ROT).forEach(function(k){ROTK[k]=k;ROT[k].forEach(function(x){ROTK[x[0]]=k;});});
function rotSet(s){return blkNo(s||TODAY)%3;}
function rotItem(it,set){var f=ROT[it.k];if(!f){if(ROTK[it.k])it.rot=ROTK[it.k];return it;}
  if(!set){var a=Object.assign({},it);a.rot=it.k;return a;}
  var x=f[set-1],n=P(x[0],x[1],x[2],x[3],x[4],x[5],"more weight or the next variation");
  if(n.opts.every(function(o){return isNever(o.n);}))return it;
  var r=Object.assign({},it);delete r.def;delete r.lv;delete r.up;Object.keys(n).forEach(function(q){r[q]=n[q];});r.sets=it.sets;r.rot=it.k;if(it.ts!=null)r.ts=it.ts;return r;}
/* in S() right after postBlocks(): blocks that hold user choices or fixed content keep their items */
function rotApply(s,id,c){var set=c&&c.blk?(c.blk-1)%3:rotSet();s.rset=set;
  s.blocks.forEach(function(b){if(b.warm||b.cool||b.skill||b.hsb||b.trial||b.jump||b.add||b.rehab||b.gx||b.fav)return;
    var m=function(it){return it.anc||it.gx||it.f||it.iso||it.test||!it.k||isFavIt(it)?it:rotItem(it,set);};
    b.items=b.items.map(m);if(b.more)b.more=b.more.map(m);});}
function favCatalog(){var cat={};function add(it,v){var n=it.opts[v].n;if(!cat[n])cat[n]={it:it,v:v};}
  GLUTES().concat(GLUTEX(),UPPERX(),COREX(),GYMX()).forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});
  Object.keys(ROT).forEach(function(k){ROT[k].forEach(function(x){var it=P(x[0],x[1],x[2],x[3],x[4],x[5],"more weight or the next variation");it.opts.forEach(function(o,v){add(it,v);});});});
  ["KA","KB","KC","HO"].forEach(function(id){[1,2].forEach(function(ph){var s=S0(id,{phase:ph,week:2,cyc:2});s.blocks.forEach(function(b){b.items.forEach(function(it){if(it.f||it.test||it.iso)return;it.opts.forEach(function(o,v){add(it,v);});});});});});
  /* A-084: after every older entry, so no existing name changes its item: plan forms first, then each new form as the lead of its item */
  CATPLAN().forEach(function(x){add(x[0],x[1]);});var gx=GYMX2();gx.forEach(function(it){add(it,0);});gx.forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});
  /* A-089: after every older entry again (no old name changes its item): the new options of existing items, each new lead, its alternatives */
  CAT89().forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});var g3=GYMX3();g3.forEach(function(it){add(it,0);});g3.forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});
  /* A-120: the skill forms come last, so no older name changes its item */
  SKILLX().forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});
  return cat;}
function FAVB(id,present){var fav=(D.fav||[]).filter(function(n){return present.indexOf(n)<0&&!isNever(n);});if(!fav.length)return null;var cat=favCatalog(),items=[];
  /* A-117: every starred exercise in every session it fits, no cap (D-20: nothing is cut for the clock) */
  fav.forEach(function(n){var c=cat[n];if(!c)return;var it={};Object.keys(c.it).forEach(function(k){it[k]=c.it[k];});it.k="fav_"+c.it.k;it.def=(function(v){return function(){return v;};})(c.v);it.sets=it.sets||"3";items.push(it);});
  return items.length?{name:"★ Always include",info:"In every strength session · 60–90 s rest",p:1,rest:75,fav:1,items:items,more:[]}:null;}
function KPOW(){return {acc:1,name:"Kickboxing power",info:"60 s rest",p:3,rest:60,rounds:[2,3],items:[
  P("kp_rot",6,10,"each side","Rotate from the hips",["Cable Woodchopper|g|w","Medicine ball rotational throw|g|w","Landmine rotation|g|w","Band Woodchopper|b"],"more weight"),
  P("kp_pal",8,12,"each side","The torso does not rotate",["Cable Pallof press|g|w","Band Pallof press|b"],"more weight"),
  P("kp_cop",20,40,"s each side","Adductors, stabilises the standing leg",["Copenhagen Plank","Adductor machine|g|w"],"Leg straight"),
  F("10 s each direction","Neck isometrics: press your hand against forehead, back of head and sides. Helps you take hits",["Neck isometrics"])]};}
var KM_PRE={name:"Before kickboxing",info:"8 min · dynamic",p:1,rest:0,items:[
  F("10 each side","Swing loosely, go higher each time",["Leg swings front to back"]),F("10 each side","",["Lateral leg swings"]),
  F("6 each side","",["Cossack Squats"]),F("5 each way","Knee high, big circle",["Standing hip circles"]),
  F("6 each side","Rotation for punches",["Open Books","Thread the Needle"]),F("60 s","",["Wrist prep"]),F("30 s","",["Ankle hops / jump rope"])]};
function KM_ACT(){return {name:D.kickDays.length?"Kick mobility":"Mobility",info:"15 min · active",p:1,rest:30,items:[
  P("km_front",5,8,"× 5 s each side","Hold the straight leg up in front, no swinging",["Active front leg raise"],"hold higher"),
  P("km_side",5,8,"× 5 s each side","Slowly hold a side kick at the end position",["Side kick hold at a chair or door"],"hold higher"),
  P("km_horse",30,60,"s","Deep, back straight",["Horse Stance"],"deeper","3"),
  F("2 × 45 s","Straddle, chest forward",["Pancake / straddle fold"]),
  F("2 × 60 s","Stand wide, sink slowly",["Side split progression","Frog Pose"])]};}
var REHAB={
  w:{name:"Wrist rehab",items:[F("2 min","Gentle, pain-free",["Circle the wrists, open and close the fingers"]),F("3 × 15","Rubber band around the fingers, open",["Finger extensions with a rubber band"]),F("3 × 20 s","Fist against the other hand, no movement",["Wrist isometrics in 4 directions"])]},
  s:{name:"Shoulder rehab",items:[F("3 × 15","Light band, pain-free",["Band external rotation"]),F("3 × 10","Shoulder blades back and down, hold 3 s",["Scapula Setting"]),F("2 × 10","Lying down, only as far as it feels good",["Floor Angels"])]},
  e:{name:"Elbow rehab",items:[F("3 × 15","Lower slowly for 3 s, light weight",["Eccentric wrist curls"]),F("3 × 15","Light, slow",["Light reverse curls"]),F("2 × 30 s","",["Forearm stretch, both sides"])]},
  k:{name:"Knee rehab",items:[F("3 × 30 s","Lying, leg straight, press the back of the knee down",["Quad sets"]),F("3 × 10","Lying on your back, other knee bent, slow",["Straight-leg raises"]),F("3 × 30 s","Back on the wall, only as deep as it stays pain-free",["Shallow wall sit"])]},
  b:{name:"Lower back rehab",items:[F("2 × 10","Slow, only the pain-free range",["Cat-cow"]),F("2 × 8 each side","Back stays flat, reach long",["Bird dog"]),F("3 × 20 s each side","On the forearm, hips high",["Side plank on knees"])]},
  a:{name:"Ankle rehab",items:[F("2 × 10 each way","Seated, slow circles",["Ankle circles"]),F("3 × 15","Band around the forefoot, push and pull",["Band ankle pumps"]),F("3 × 30 s","Hold on to a wall, only if pain-free",["Single-leg balance"])]},
  h:{name:"Hip rehab",items:[F("3 × 10","Lying on the side, small range, pelvis still",["Clamshells"]),F("3 × 10 s","Lying, knees bent, squeeze a pillow between them",["Pillow squeeze"]),F("2 × 30 s each side","Gentle, no pinch at the front of the hip",["Supine figure-four stretch"])]}
};
var PAINN={w:"Wrist",s:"Shoulder",e:"Elbow",k:"Knee",b:"Lower back",a:"Ankle",h:"Hip"};
/* A-027 (N-2): word boundaries, so a name only hits its own region: Woodchopper is no hop, external rotation and
   march in place are no loaded back rotation/swing, Frogstand/Crow no hip opener, side plank dips no dips. */
var PAINRX={w:/\b(?:handstands?|(?:chest|back)-to-wall|push-ups?|shoulder taps|bail|frog ?stand|wall walks?|pike|crow|planche|dips|l-sit|heel pulls|toe pulls|kick-ups?|shape changes|line hold|v-sit|human flag|victorian|wrist (?:prep|curls?|flexor|rocks)|hspu|front squats?)\b/i,
  s:/\b(?:german hang|(?:chest|back)-to-wall|shoulder press|overhead|shoulder taps|bail|dips|handstands?|wall walks?|skin the cat|dislocates|muscle-ups?|transitions?|pike|landmine press|hspu|heel pulls|toe pulls|kick-ups?|shape changes|line hold|arnold press|upright rows?|back lever|human flag|ring support|ring flyes|battle ropes|slams?|clean and press|get-ups?)\b/i,
  k:/\b(?:hops?|hopping|squats?|lunges?|step-ups?|pistol|leg press|box jumps?|jumping|jump rope|skipping|cossack|leg curls?|nordic|wall sit|horse stance|leg extensions?|sumo|glute-ham raises?|sled)\b/i,
  b:/\b(?:deadlifts?|good mornings?|kettlebell swings?|back extensions?|hyperextensions?|superman|pull-through|bent-over|t-bar|woodchoppers?|chops?|hip extension off a bed|(?:hip|reaching) hinge|windshield wipers?|toe touches|rotational|landmine rotation|leg raises|knee raises|barbell back squat|rowing machine|jefferson|dragon flag|rack pulls?|russian twists?|slams?)\b/i,
  a:/\b(?:jumps?|jumping|skipping|hops?|hopping|calf raises?|pistol|lunges?|step-ups?|sprints?|tibialis|cossack|sled)\b/i,
  h:/\b(?:hip extensions?|donkey kicks?|clamshells?|hip thrusts?|glute bridges?|kickbacks?|abduction|abductor|hydrants?|side-lying leg raises|copenhagen|adductors?|adduction|cossack|split squats?|lunges?|sumo|frog(?! ?stand)|hip flexor|leg raises|horse stance|90\/90|pigeon)\b/i,
  e:/\b(?:muscle-ups?|pull-ups?|pulldowns?|curls?|triceps|chin-ups?|transitions?|false[- ]grip|back lever|ring support|explosive|frenchie|dips|french press|close-grip bench press|pushdowns?)\b/i};
/* A-052: exceptions per region instead of lookbehind (older iOS Safari has none): these names are cut before the test. */
var PAINEX={w:/\bplank dips\b/gi,s:/\bplank dips\b/gi,e:/\bplank dips\b|\b(?:nordic|leg) curls?\b/gi,b:/\bside-lying leg raises\b/gi,h:/\btriceps kickbacks?\b/gi};
function painRx(k,name){var n=String(name||"");if(own(PAINEX,k))n=n.replace(PAINEX[k]," ");return PAINRX[k].test(n);}
/* A-027: the pain filter works on whole sessions too. Knee, ankle or hip: no Legs & full body (KC), no leg block on upper-body days,
   no run goal day; shoulder, elbow or wrist: no Skill Trial or test (postponed); knee or ankle: kickboxing only with a hint. */
var PAINU={k:{kc:1,leg:1,rgoal:1,kick:1},a:{kc:1,leg:1,rgoal:1,kick:1},h:{kc:1,leg:1,rgoal:1},s:{test:1},e:{test:1},w:{test:1}};
function painU(f){var p=D.pain||{};return Object.keys(PAINU).some(function(k){return p[k]===true&&PAINU[k][f];});}
function painAny(){var p=D.pain||{};return Object.keys(PAINRX).some(function(k){return p[k]===true;});}
/* Central check for every list the app suggests: an item (some fitting variant is pain-free) or a name. */
function painOK(x,loc){if(typeof x==="string")return !painHit(x);if(!x||!x.opts)return true;var v=curVar(x,loc||LOC());return v<0||!painHit(x.opts[v].n);}


