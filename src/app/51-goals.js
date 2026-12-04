/* ================= Goals (P-1) =================
   Exactly one active goal (D.goal); a reached or ended goal goes to the archive D.goalsDone. One tap on a catalogue chip sets
   a complete goal (target from GOALS, value and date only via "Adjust"). Progress is read from values that exist anyway:
   profile (tests, holds, stages), exercise history D.ex / records D.pr (kg) and run records, so it needs no extra tap.
   D.goal = {k:key, v:target, b:value when set, s:date set, d:optional date, h:[[date,value]] check values, st:steps done}. */
var GOALS={
  mu:{n:"Muscle-Up",g:"s",u:"reps",p:"mu",sk:"mu"},
  hs:{n:"Freestanding handstand",g:"s",u:"s",p:"hsf",sk:"hs"},
  fl:{n:"Front lever",g:"s",u:"stage",p:"flSt",sk:"fl"},
  pl:{n:"Planche",g:"s",u:"stage",p:"plSt",sk:"pl"},
  ls:{n:"L-sit",g:"s",u:"s",p:"lsit",sk:"ls"},
  pull:{n:"Pull-ups",g:"r",u:"reps",p:"pull"},
  dips:{n:"Dips",g:"r",u:"reps",p:"dips"},
  push:{n:"Push-ups",g:"r",u:"reps",p:"push"},
  sq:{n:"Back squat",g:"k",u:"kg",rx:/^Barbell back squat$/i},
  ht:{n:"Hip thrust",g:"k",u:"kg",rx:/^Barbell hip thrust$/i},
  rdl:{n:"Romanian deadlift",g:"k",u:"kg",rx:/^Romanian deadlift$/i},
  d5:{n:"Run 5 km",g:"d",u:"km",km:5},d10:{n:"Run 10 km",g:"d",u:"km",km:10},d21:{n:"Run 21 km",g:"d",u:"km",km:21},
  d25:{n:"Run 25 km",g:"d",u:"km",km:25},d30:{n:"Run 30 km",g:"d",u:"km",km:30},d42:{n:"Run 42 km",g:"d",u:"km",km:42},
  t5:{n:"5 km under",g:"t",u:"min",km:5},t10:{n:"10 km under",g:"t",u:"min",km:10}};
var GOALQ=[["mu","Muscle-Up"],["hs","Handstand"],["fl","Front lever"],["pull","Pull-ups"],["legs","Strong legs"],["d5","Run 5 km"],["d10","Run 10 km"]];
var GOALG=[["Skills",["mu","hs","fl","pl","ls"]],["Strength",["pull","dips","push","sq","ht","rdl"]],["Running",["d5","d10","d21","d25","d30","d42","t5","t10"]]];
/* ===== A-040 next goal (L7, part 1): after a reached goal the Today page offers two goals and "No goal" in one tap: the next
   stage of the same goal and a related goal (D.goalNext = [{k,v},{k,v}], cleared by the choice). Run distances form a chain
   5 → 10 → 21 → 25 → 30 → 42 km, then time goals. A goal that would already be met is never offered. */
var GCHAIN={d5:"d10",d10:"d21",d21:"d25",d25:"d30",d30:"d42",d42:"t10"};
var GREL={mu:"fl",fl:"pl",pl:"hs",hs:"ls",ls:"mu",pull:"dips",dips:"pull",push:"dips",sq:"rdl",ht:"sq",rdl:"ht",d5:"t5",d10:"t10",d21:"t10",d25:"t10",d30:"t10",d42:"t5",t5:"d10",t10:"d21"};
function gUp(k,v){var G=GOALS[k];if(!G)return null;
  if(own(GCHAIN,k))return {k:GCHAIN[k],v:goalDef(GCHAIN[k])};
  if(k==="mu")return {k:k,v:v<3?3:v+2};if(k==="hs")return {k:k,v:v+10};if(k==="ls")return {k:k,v:v+5};
  if(G.u==="stage")return v>=4?null:{k:k,v:v+1};if(k==="pull"||k==="dips")return {k:k,v:v+5};if(k==="push")return {k:k,v:v+10};
  if(G.g==="k")return {k:k,v:Math.max(r25(v*1.1),v+2.5)};if(G.g==="t")return {k:k,v:Math.max(1,Math.floor(v*0.95*2)/2)};return null;}
function gOpen(x){return x&&GOALS[x.k]&&!goalMet(x);}
function goalNextOf(g){var out=[],a=gUp(g.k,g.v),i=0;
  while(a&&!gOpen(a)&&i++<12)a=a.k===g.k||own(GCHAIN,a.k)?gUp(a.k,a.v):null;if(gOpen(a))out.push(a);
  var r=GREL[g.k],j=0;while(r&&j++<6){var b={k:r,v:goalDef(r)};if(gOpen(b)&&!out.some(function(x){return x.k===b.k;})){out.push(b);break;}r=GREL[r];}
  return out.slice(0,2);}
function goalNextHTML(){var a=D.goal?[]:(D.goalNext||[]).filter(gOpen);if(!a.length)return "";
  return '<div class="sec gnext" role="group" aria-label="Next goal"><p class="eyebrow">'+esc(W("gdone"))+' · Next '+esc(W("goal").toLowerCase())+'?</p><div class="chips">'+a.map(function(x,i){return '<button type="button" class="chip" data-a="gnext" data-k="'+i+'">'+esc(goalName(x))+'</button>';}).join("")+'<button type="button" class="chip" data-a="gnext" data-k="none">No goal</button></div></div>';}
/* ===== A-040 standstill without a goal: the same answer as with a goal (plateau doctrine A-035), per exercise. A check is a
   strength log of the exercise (not past-day, comeback or simulated logs), at most one per training week; 3 checks without
   beating the best so far and at least 21 days since the last progress (paused days not counted) → one measure: high load →
   easy week, else +2 sets a week for its movement pattern (while the checks stay without progress, about 3 weeks); 6 checks
   and 42 days → swap the variation. A bodyweight exercise at the top of its range is the ladder's job (A-039), not a plateau.
   Computed from the logs (no field), kept per day and entries. */
var NGC={k:"",D:null,r:null},HIK=null;
function hiOf(k){if(!HIK){HIK={};var c=favCatalog();Object.keys(c).forEach(function(n){var it=c[n].it;if(it.k&&it.hi!=null&&!own(HIK,it.k))HIK[it.k]=it.hi;});}return own(HIK,k)?HIK[k]:null;}
function plNoGoal(){if(D.goal||holdOn("str"))return null;var L=D.logs,ln=L.length,ky=TODAY+"|"+ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");if(NGC.k===ky&&NGC.D===D)return NGC.r;
  var from=addD(TODAY,-180),i0=ln;while(i0>0&&L[i0-1].d>=from)i0--;var per={};
  for(var i=i0;i<ln;i++){var l=L[i];if(!STR[l.id]||l.bl||l.cb||l.sim||!l.ex||l.d>TODAY)continue;var wk=blkStart(l.d);
    for(var q in l.ex){if(!own(l.ex,q))continue;var e=l.ex[q],pk=patKey(q.split("#")[0]);if(!own(PATK,pk)||!Array.isArray(e))continue;var sc=(+e[1]||0)*1000+(+e[0]||0),a=per[q]||(per[q]=[]),z=a[a.length-1];
      if(z&&z.wk===wk){if(sc>z.sc)z.sc=sc;}else a.push({wk:wk,d:l.d,sc:sc,bk:blkNo(l.d)});}}
  var best=null;Object.keys(per).forEach(function(q){var a=per[q];if(a.length<4||diff(a[a.length-1].d,TODAY)>21)return;
    var st=D.ex[q],k0=q.split("#")[0],hi=hiOf(k0);if(st&&!(st.w>0)&&hi!=null&&st.r>=hi)return;
    /* A-051 (M-1): after an accent change (new block) or a real pause (gap ≥ 14 days) the comparison starts anew: a value
       lowered on purpose there (new range, step back) becomes the new mark and is no standstill check. */
    var b=a[0].sc,lp=a[0].d,np=0,fr=0;for(var j=1;j<a.length;j++){var nw=a[j].bk!==a[j-1].bk||gapDays(a[j-1].d,a[j].d)>=14;
      if(a[j].sc>b){b=a[j].sc;lp=a[j].d;np=0;fr=0;}else if(a[j].sc<b&&(nw||fr)){b=a[j].sc;fr=nw?1:0;}else{np++;fr=0;}}
    var age=diff(lp,TODAY)-pausedIn(lp,TODAY);if(np<3||age<21)return;
    if(!best||np>best.np||(np===best.np&&lp<best.lp))best={q:q,n:st&&st.n||q,p:PATK[patKey(k0)],np:np,lp:lp,age:age};});
  if(best)best.pm=best.np>=6&&best.age>=42?"v":(loadHigh()?"e":"s");
  NGC={k:ky,D:D,r:best};return best;}
function goalKg(rx){var m=0;[D.ex,D.pr].forEach(function(o){Object.keys(o||{}).forEach(function(k){var e=o[k];if(e&&e.n&&rx.test(e.n)&&+e.w>m)m=+e.w;});});return m;}
function goalCur(k){var G=GOALS[k];if(!G)return 0;
  if(G.p)return +D.profile[G.p]||0;
  if(G.g==="k")return goalKg(G.rx);
  if(G.g==="d")return +((D.pr["run:long"]||{}).km)||0;
  return +((D.pr["run:t"+G.km]||{}).min)||0;}
function goalDef(k){var G=GOALS[k],c=goalCur(k);if(!G)return 0;
  if(k==="mu")return c>=1?c+1:1;
  if(k==="hs")return c>=10?c+10:10;
  if(k==="ls")return c>=10?c+5:10;
  if(k==="fl")return Math.min(4,Math.max(1,c+1));
  if(k==="pl")return Math.min(4,Math.max(1,c+1));
  if(k==="pull")return c<1?1:c+5;
  if(k==="dips")return c<1?5:c+5;
  if(k==="push")return c+10;
  if(G.g==="k")return c?Math.max(r25(c*1.1),c+2.5):20;
  if(G.g==="d")return G.km;
  return c?Math.floor(c*0.95):(G.km===5?30:60);}
function goalLow(k){return GOALS[k]&&GOALS[k].g==="t";}
function goalMet(g){var c=goalCur(g.k);return goalLow(g.k)?(c>0&&c<=g.v):c>=g.v;}
function goalName(g){var G=GOALS[g.k];if(!G)return "";if(G.g==="t")return G.n+" "+fmtKg(g.v)+" min";if(G.g==="d")return G.n;
  if(G.g==="r")return G.n+" × "+g.v;if(G.g==="k")return G.n+" "+fmtKg(g.v)+" kg";if(G.u==="stage")return G.n+": "+(G.p==="flSt"?FLN:PLN)[g.v];
  if(G.u==="s")return G.n+" "+g.v+" s";return G.n+(g.v>1?" × "+g.v:"");}
/* Milestones: skills follow their own ladder, numbers rise in even steps from the value when the goal was set. */
function goalSteps(g){var G=GOALS[g.k],p=D.profile,out=[];if(!G)return out;
  function st(c,v,l,lo){out.push({c:c,v:v,l:l,lo:!!lo,ok:lo?(c>0&&c<=v):c>=v});}
  if(g.k==="mu"){st(p.pull,8,"pull-ups");st(p.expl,5,"explosive pull-ups");st(p.negmu,3,"negative muscle-ups");st(p.mu,g.v,g.v>1?"muscle-ups":"muscle-up");}
  else if(g.k==="hs"){st(p.hsw,30,"s chest-to-wall");st(p.hsw,60,"s chest-to-wall");if(g.v>5)st(p.hsf,5,"s freestanding");st(p.hsf,g.v,"s freestanding");}
  else if(g.k==="ls"){st(p.tuck,15,"s tuck L-sit");if(g.v>5)st(p.lsit,5,"s L-sit");st(p.lsit,g.v,"s L-sit");}
  else if(G.u==="stage"){var N=G.p==="flSt"?FLN:PLN;for(var i=1;i<=g.v;i++)out.push({c:p[G.p]||0,v:i,l:N[i],ok:(p[G.p]||0)>=i,stage:1});}
  else{var c=goalCur(g.k),b=+g.b||0,lo=goalLow(g.k),n=G.g==="d"?5:4,seen={};
    for(var j=1;j<=n;j++){var v=G.g==="d"?Math.round(G.km*j/n*10)/10:(lo?(b?b-(b-g.v)*j/n:g.v):b+(g.v-b)*j/n);
      v=G.g==="k"?r25(v):(G.g==="t"?Math.round(v*2)/2:(G.g==="d"?v:Math.round(v)));if(j===n)v=g.v;
      if(seen[v]||(!lo&&G.g!=="d"&&v<=b&&j<n))continue;seen[v]=1;st(c,v,G.u==="reps"?G.n.toLowerCase():G.u,lo);}}
  return out;}
function goalPos(g){var s=goalSteps(g),i=0;while(i<s.length&&s[i].ok)i++;return {s:s,done:i,cur:s[Math.min(i,s.length-1)]};}
function goalVal(x){return x.stage?(x.ok?"done":"next "+x.l):(x.lo?(x.c?fmtKg(x.c):"–")+" / "+fmtKg(x.v)+" min":fmtKg(Math.round(x.c*10)/10)+"/"+fmtKg(x.v)+" "+x.l);}
function goalLine(){var g=D.goal;if(!g||!GOALS[g.k])return "";var q=goalPos(g),n=q.s.length,c=q.cur;
  var tail=c.stage?(c.ok?"stage reached":"next "+c.l):goalVal(c);
  var tr=gTrend();return esc(W("goal"))+': '+esc(goalName(g))+' · step '+Math.min(n,q.done+1)+' of '+n+' · '+esc(tail)+(tr?' · '+tr:'');}
function setGoal(k){D._gmsg="";D.goalNext=[];if(k==="none"||!k){D.goal=null;return;}
  if(k==="legs")k=emph()==="glutes"?"ht":"sq";if(!GOALS[k])return;
  var G=GOALS[k],c=goalCur(k);D.goal={k:k,v:goalDef(k),b:c,s:TODAY,h:[[TODAY,c]]};if(G.g==="k"&&!c)D.goal.nb=1;D.goal.st=goalPos(D.goal).done;D.goal.s0=D.goal.st;
  if(G.sk&&!D.skills[G.sk]){D.skills[G.sk]=true;D._gmsg=SKN[G.sk]+" was added to your skills.";}}
/* After every log: record a new check value, toast a new milestone, archive a reached goal (passive, no extra tap). */
/* P-5 plateau at the goal value, A-035 (H-2) definition: a check is only a session in which the goal value is measurable:
   the Skill Trial or the test day (skill and rep goals), the goal anchor logged at the top of its range (rep and kg goals),
   for run goals a run as before. Logged past days (bl), comeback sessions and other logs are no check; at most 1 check per
   training week (weeks from D.start, g.cw). 3 checks without beating the best value so far, and at the earliest 3 weeks
   after the goal was set or last moved (g.lp, paused days not counted) → exactly one measure: load high → easy week; load
   normal → +2 sets per week for the goal pattern for 3 weeks; progress inside that boost extends it once, to at most 6 weeks
   in all (pk), never for good. The swap advice comes at 6 checks and at the earliest 6 weeks without progress. Passive: one
   line on the Today page. */
function goalBest(g){var v=(g.h||[]).map(function(x){return x[1];}).concat([g.b||0]);
  if(goalLow(g.k)){v=v.filter(function(x){return x>0;});return v.length?Math.min.apply(null,v):Infinity;}return Math.max.apply(null,v);}
/* A-056 b: a run goal is checked only where its value is measurable: the long run for a distance goal, a run at least as
   long as the goal distance for a time goal. Hold running (no check at all) and the hold season (distance lowered on
   purpose, A-044) are no checks, like a planned lower target (A-051). */
function runCheck(g,lg){if(!isRun(lg)||runPh(lg.d||TODAY)==="hold")return false;var G=GOALS[g.k];return G.g==="d"?lg.id==="RH":(+lg.km||0)>=G.km;}
function goalIsCheck(g,lg){if(!lg||lg.bl||lg.sim||lg.cb)return false;var t=GOALS[g.k].g;if("srk".indexOf(t)<0)return runCheck(g,lg);
  if(t!=="k"&&(lg.id==="CH"||lg.id==="TE"))return true;if(t==="s"||!GANCH[g.k])return false;
  var a=GANCH[g.k](),hit=false;Object.keys(lg.ex||{}).forEach(function(q){var e=lg.ex[q];if(patKey(q.split("#")[0])===a.k&&Array.isArray(e)&&+e[0]>=a.hi)hit=true;});return hit;}
/* Plateau age: days since the goal was set or last moved forward, paused days not counted. */
/* A-045 (L7 part 2): hold mode per area (strength, running, skills), off by default under Extras. About a third fewer sets
   or kilometres with the same load and intensity: a third to a ninth of the building volume kept strength and size over
   32 weeks [Q56]; volume may drop when intensity is kept [Q57]. No standstill step back, no plateau line, no ladder offers,
   no level-up toast. */
function holdOn(a){return !!(D.hold&&D.hold[a]===true);}
function goalArea(){return gRun()?"run":gSkill()?"sk":"str";}
function holdSk(s){if(!holdOn("sk"))return;s.blocks.forEach(function(b){if(!(b.skill||b.hsb))return;if(b.rounds)b.rounds=[Math.max(2,Math.round(b.rounds[0]*2/3)),Math.max(2,Math.round(b.rounds[1]*2/3))];
  b.items=b.items.map(function(it){var n=parseInt(String(it.sets),10);if(it.f||it.iso||it.test||isNaN(n)||n<=2)return it;var x=Object.assign({},it);x.sets=Math.max(2,Math.round(n*2/3));return x;});b.hold=1;});}
function plAge(g){var d=g.lp&&g.lp>g.s?g.lp:g.s;return diff(d,TODAY)-pausedIn(d,TODAY);}
function loadHigh(){var ls=loadStat();return (ls.n>=2&&ls.avg>0&&ls.cur>1.5*ls.avg)||hist(addD(TODAY,1)).lim7>=2;}
function plStep(g,c,best){/* progress is measured against the value at the last check (g.ck), so a value that moved up through training logs
     in between still counts as progress at the next check */var ref=g.ck!=null?g.ck:(+g.b||0),up=goalLow(g.k)?(c>0&&(!ref||c<ref)):c>ref;
  if(c>0||!goalLow(g.k))g.ck=goalLow(g.k)?(ref?Math.min(ref,c):c):Math.max(ref,c);
  if(up){if(g.pz&&pzAge(g)<21)g.pk=1;g.np=0;g.lp=TODAY;delete g.pm;return;}
  g.np=Math.min(99,(g.np||0)+1);
  if(!g.pm&&g.np>=3&&plAge(g)>=21){if(loadHigh())g.pm="e";else{g.pm="s";g.pz=TODAY;delete g.pk;}}
  else if(g.pm&&g.pm!=="v"&&g.np>=6&&plAge(g)>=42)g.pm="v";}
function platHTML(){var g=D.goal;if(g?holdOn(goalArea()):holdOn("str"))return "";if(!g){var ng=plNoGoal();if(!ng)return "";
    var tn=ng.pm==="e"?"Take an easy week first: More → "+W("easy")+".":(ng.pm==="s"?"Keep its weekly sets for 3 more weeks with clean reps; if it still stands, the variation changes.":"Swap the variation of "+ng.n+" for a while.");
    return '<p class="gplat" role="status"><b>'+esc(W("plat"))+'</b> · '+esc(ng.n)+': '+ng.np+' checks without progress. '+esc(tn)+'</p>';}
  if(!GOALS[g.k]||!(g.np>=3)||!g.pm)return "";
  var t=g.pm==="e"?"Take an easy week first: More → "+W("easy")+".":(g.pm==="s"?(goalPat()?"Keep your goal exercise's weekly sets for 3 more weeks with clean reps; if it still stands, the variation changes.":(gRun()?"Your easy runs grow by about 10 % for the next 3 weeks, within your weekly limit.":"Add one more easy run a week for the next 3 weeks.")):(gRun()?"Change of form: your interval runs switch between short fast reps and longer brisk efforts for a while.":"Swap the variation of your goal exercise for a while."));
  return '<p class="gplat" role="status"><b>'+esc(W("plat"))+'</b> · '+g.np+' checks without progress. '+esc(t)+'</p>';}
function goalCheck(lg){var g=D.goal;if(!g||!GOALS[g.k])return "";var c=goalCur(g.k),h=g.h||(g.h=[]),m="",best=goalBest(g);
  /* A-035 (N-11): a kg goal set without any history takes its start value from the first logs, so the first log can never
     meet it at once; a target at or under that start moves up like a fresh goal would. */
  if(g.nb){if(!(c>0))return "";delete g.nb;g.b=c;g.ck=c;g.h=[[TODAY,c]];if(g.v<=c)g.v=Math.max(r25(c*1.1),c+2.5);g.st=goalPos(g).done;return "";}
  if(goalIsCheck(g,lg)&&!holdOn(goalArea())){var wk=blkStart(lg.d||TODAY);if(g.cw!==wk){g.cw=wk;plStep(g,c,best);}}
  if(!h.length||h[h.length-1][1]!==c){if(h.length&&h[h.length-1][0]===TODAY)h[h.length-1][1]=c;else h.push([TODAY,c]);if(h.length>12)h.splice(0,h.length-12);}
  if(goalMet(g)){(D.goalsDone=D.goalsDone||[]).push({k:g.k,v:g.v,d:TODAY,r:"f"});if(D.goalsDone.length>30)D.goalsDone.splice(0,D.goalsDone.length-30);D.goal=null;
    D.goalNext=goalNextOf(g);return W("gdone")+": "+goalName(g)+"."+(D.goalNext.length?" Your next goal is one tap on Today.":" Choose your next goal under More.");}
  var q=goalPos(g);if(q.done>(g.st||0)){m=W("gstep")+" "+q.done+" of "+q.s.length+": "+(q.s[q.done-1].stage?q.s[q.done-1].l:goalVal(q.s[q.done-1]))+".";}
  g.st=q.done;return m;}
function goalChips(list){var cur=D.goal?D.goal.k:"";return '<div class="chips">'+list.map(function(x){var k=x[0],on=k==="none"?!D.goal:(k==="legs"?(cur==="sq"||cur==="ht"):cur===k);
  return '<button type="button" class="chip'+(on?" on":"")+'" data-a="goal" data-k="'+k+'" aria-pressed="'+on+'">'+esc(x[1])+'</button>';}).join("")+'</div>';}
function goalInp(pre,k,v,d,attr){var G=GOALS[k],lab=G.u==="stage"?"Target stage":(G.g==="t"?"Target time (min)":"Target ("+G.u+")"),h='';
  if(G.g!=="d")h+='<label for="'+pre+'_gv">'+lab+'</label>'+(G.u==="stage"?'<select id="'+pre+'_gv"'+attr+'>'+(G.p==="flSt"?FLN:PLN).map(function(n,i){return i?'<option value="'+i+'"'+(v===i?" selected":"")+'>'+n+'</option>':'';}).join("")+'</select>'
    :'<input type="number" id="'+pre+'_gv" inputmode="decimal" min="0" step="'+(G.g==="k"?"2.5":(G.g==="r"||G.u==="reps"?"1":"0.5"))+'"'+attr+' value="'+v+'">');
  return '<div class="grid2">'+h+'<label for="'+pre+'_gd">Date (optional)</label><input type="date" id="'+pre+'_gd"'+attr.replace('"v"','"d"')+' min="'+addD(TODAY,1)+'" value="'+(d||"")+'"></div>';}
function goalAdjust(pre){var g=D.goal;if(!g||!GOALS[g.k])return "";return '<div class="gadj">'+goalInp(pre,g.k,g.v,g.d,' data-goal="v"')+'</div>';}
/* Onboarding step 2 keeps its one tap; More uses the goal card (goalMore). */
function goalHTML(pre){var g=D.goal,h=goalChips(GOALQ.concat([["none","No goal yet"]]));
  if(g&&GOALS[g.k])h+='<p class="muted" role="status">'+esc(goalName(g))+(g.d?' · by '+dLab(g.d):'')+'. '+(D._gmsg?esc(D._gmsg)+' ':'')+'</p><details class="tv"><summary>Adjust number or date</summary>'+goalAdjust(pre)+'</details>';
  return h;}
/* A-028: the goal as a card. Current step in plain words, progress of that step and one dot per step. */
var GPN=["Skill","Strength","Running"];
function gpLab(k){var G=GOALS[k];return G.g==="t"?G.km+" km time":G.n;}
function gStepTxt(x){return x.stage?x.l:fmtKg(x.v)+" "+(x.lo?"min":x.l);}
function gFrac(x){return x.stage?(x.ok?1:0):(x.lo?(x.c?Math.max(0,Math.min(1,x.v/x.c)):0):Math.max(0,Math.min(1,x.v?x.c/x.v:0)));}
function gNow(x){return x.stage?(x.ok?"✓":"next"):(x.lo&&!x.c?"–":fmtKg(Math.round((+x.c||0)*10)/10))+"/"+fmtKg(x.v)+(x.lo?" min":"");}
function gBar(f){return '<svg class="bt" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><rect class="b0" x="0" y="0" width="100" height="12" rx="6"/><rect class="b1" x="0" y="0" width="'+(Math.round(f*1000)/10)+'" height="12" rx="6"/></svg>';}
function gDots(q){return '<span class="gdots" aria-hidden="true">'+q.s.map(function(x,i){return '<i class="'+(x.ok?"ok":(i===q.done?"now":""))+'"></i>';}).join("")+'</span>';}
function goalSum(g){var q=goalPos(g),n=q.s.length,i=Math.min(n,q.done+1);return {q:q,n:n,c:q.cur,txt:"Step "+i+" of "+n+" · "+gStepTxt(q.cur)};}
function goalBody(g){var z=goalSum(g),tr=gTrend();
  return '<span class="gnow">'+esc(z.txt)+'</span><span class="gprog">'+gBar(gFrac(z.c))+'<b>'+esc(gNow(z.c))+'</b></span>'+gDots(z.q)+(g.d||tr?'<span class="muted gby">'+(g.d?'By '+dLab(g.d):'')+(g.d&&tr?' · ':'')+esc(tr)+'</span>':'');}
function goalCard(){var g=D.goal;if(!g||!GOALS[g.k])return "";
  return '<button type="button" class="gcard gline" data-tab="stand"><span class="gtop"><span class="eyebrow">'+esc(W("goal"))+'</span><span class="muted">Details →</span></span><b class="gname">'+esc(goalName(g))+'</b>'+goalBody(g)+'</button>';}
function goalPick(gp){var h='<div class="gpick" role="group" aria-label="Choose a goal">';
  if(gp.c==null){h+='<p class="lab">Step 1 of 2 · What kind of goal?</p><div class="chips">'+GPN.map(function(n,i){return '<button type="button" class="chip" data-a="gpc" data-k="'+i+'">'+n+'</button>';}).join("")+'</div><div class="row"><button type="button" class="b" data-a="gpx">Cancel</button></div>';}
  else{h+='<p class="lab">Step 2 of 2 · '+GPN[gp.c]+' <button type="button" class="lnk" data-a="gpback">Change kind</button></p><div class="chips">'+GOALG[gp.c][1].map(function(k){var on=gp.k===k;return '<button type="button" class="chip'+(on?" on":"")+'" data-a="gpk" data-k="'+k+'" aria-pressed="'+on+'">'+esc(gpLab(k))+'</button>';}).join("")+'</div>';
    if(gp.k)h+='<p class="muted">'+esc(goalName({k:gp.k,v:gp.v}))+'</p>'+goalInp("gp",gp.k,gp.v,"","");
    h+='<div class="row"><button type="button" class="b red" data-a="gpsave"'+(gp.k?'':' disabled')+'>Save</button><button type="button" class="b" data-a="gpx">Cancel</button></div>';}
  return h+'</div>';}
function goalMore(){var g=D.goal,gp=D._gp,h='<div class="sec gsec"><h3>'+esc(W("goal"))+'</h3>',a=D.goalsDone||[];
  if(gp)h+=goalPick(gp);
  else if(g&&GOALS[g.k]){var op=!!D._gadj;h+='<div class="gcard gm"><b class="gname">'+esc(goalName(g))+'</b>'+goalBody(g)+'</div>'+(D._gmsg?'<p class="muted" role="status">'+esc(D._gmsg)+'</p>':'')+
    '<div class="row gact"><button type="button" class="b sm" data-a="gadj" aria-expanded="'+op+'">Adjust</button><button type="button" class="b sm" data-a="gpopen">Change goal</button><button type="button" class="b sm" data-a="goalx">Remove goal</button></div>'+(op?goalAdjust("m"):'');}
  else h+='<div class="gempty"><p>Optional: set a goal and the plan works toward it.</p><button type="button" class="b red" data-a="gpopen">'+esc(W("gset"))+'</button></div>';
  if(a.length)h+='<details class="tv garchd"><summary>Past goals ('+a.length+')</summary>'+goalArch()+'</details>';
  return h+'</div>';}
function gpSave(){var gp=D._gp;if(!gp||!gp.k||!GOALS[gp.k])return;var G=GOALS[gp.k],ve=document.getElementById("gp_gv"),de=document.getElementById("gp_gd");
  setGoal(gp.k);var g=D.goal;if(!g)return;
  var v=ve?num(ve.value):null;if(v!==null&&v>0)g.v=G.u==="stage"?Math.max(1,Math.min(4,Math.round(v))):Math.min(999,v);
  var d=de?de.value:"";if(/^\d{4}-\d{2}-\d{2}$/.test(d)&&dOK(d)&&d>TODAY)g.d=d;
  g.st=goalPos(g).done;g.s0=g.st;D._gp=null;D._gadj=false;}
function goalArch(){var a=D.goalsDone||[];if(!a.length)return "";
  return '<ul class="garch">'+a.slice().reverse().slice(0,8).map(function(x){return '<li><b>'+esc(x.r==="f"?W("gdone"):"Ended")+'</b> · '+esc(goalName(x))+' · '+dLabY(x.d)+'</li>';}).join("")+'</ul>';}
/* ===== Goals II (P-2): the active goal steers selection, content and the date. Everything is gated on D.goal, so
   without a goal the plan is exactly the same as before. ===== */
function gKey(t){var g=D.goal;return g&&GOALS[g.k]&&(!t||t.indexOf(GOALS[g.k].g)>=0)?g.k:"";}
function gSkill(){return gKey("s");}
function gStr(){return gKey("rk");}
function gRun(){return gKey("dt");}
function gDays(s){var g=D.goal;return g&&g.d&&GOALS[g.k]?diff(s||TODAY,g.d):null;}
/* Taper: the last 7 days before the goal date (volume about −40–60 %, same intensity); the date itself is the test day. */
function gTaper(s){var x=gDays(s);return x!==null&&x>=1&&x<=7;}
/* A deload week within the last 10 days before the date is replaced by the taper. */
function gNear(s){var x=gDays(s);return x!==null&&x>=0&&x<=10;}
/* Feasibility (passive): the trend of the last 3 check values, carried forward to the date. */
function gTrend(){var g=D.goal;if(!g||!g.d||!g.h||g.h.length<3||goalMet(g))return "";var h=g.h.slice(-3),d0=h[0][0],t=diff(d0,h[2][0]);if(t<=0)return "";
  var sl=(h[2][1]-h[0][1])/t,pr=h[2][1]+sl*Math.max(0,diff(h[2][0],g.d));return (goalLow(g.k)?pr<=g.v:pr>=g.v)?"on course":"tight";}
/* Goal anchor for strength goals: early in the session (fresh), never trimmed by design(); upper-body goals ride on Pull & push / Volume
   day (KA/KB) and home strength, leg goals on Legs & full body (KC), home strength and every session that carries a leg block. */
var GANCH={
  pull:function(){return P("gl_pull",3,8,"reps","Full hang, chin over the bar, 1–2 reps in reserve",["Clean pull-ups|k","Band-assisted pull-ups|bk","Negative pull-ups, 5 s down|k"],"more reps, then a weight vest","4",[1,0]);},
  dips:function(){return P("gl_dip",4,10,"reps","Shoulders down, chest up, 1–2 reps in reserve",["Parallel bar dips","Dips between two chairs|s","Bench dips, feet on the floor|s"],"more reps, then a weight belt","4",[2,0]);},
  push:function(){return P("gl_push",8,20,"reps","Body in one line, chest to the floor",["Push-ups","Incline push-ups on a chair|s","Knee push-ups"],"more reps, then slower","4",[1,0]);},
  sq:function(){return P("gl_sq",5,8,"reps","Full depth, neutral back, 1–2 reps in reserve",["Barbell back squat|g|w","Goblet squat|d|w","Bulgarian split squat, foot on a chair|s"],"more weight","4");},
  ht:function(){return P("gl_ht",6,10,"reps","Chin tucked, squeeze the glutes 2 s at the top",["Barbell hip thrust|g|w","Single-leg hip thrust, shoulders on a chair|s","Single-leg glute bridge"],"more weight","4");},
  rdl:function(){return P("gl_rdl",6,10,"reps","Hips back, back long, bar close to the legs",["Romanian deadlift|g|w","Single-leg Romanian deadlift|d|w","Good mornings, hands behind head"],"more weight","4");}};
var GUP={pull:1,dips:1,push:1};
/* A-061 (I-52): the test session (TE) never carries a goal anchor – upper-body goals ride on KA/KB/HO/CH (KC), leg goals on
   KC/HO/CH and sessions with a leg or emphasis block, and TE has none (warm-up, tests, flush, cool-down only). So goal
   anchor and test cannot meet there; should they ever, planDedup merges them like in the Skill Trial (t70 c). */
/* Upper-body sessions so far in this training week (weeks from D.start, like hist().legW). A-024: the Skill Trial no longer
   stands in for Legs & full body (KC), so an upper-body goal also rides on Legs & full body (KC) while the week has fewer than 2 of them. */
function upWeek(s){var w0=addD(D.start,7*Math.floor(Math.max(0,diff(D.start,s))/7));return D.logs.filter(function(l){return l.d>=w0&&l.d<s&&{KA:1,KB:1,HO:1,CH:1}[l.id];}).length;}
function goalBlock(id,out){var k=gStr();if(!k)return;var up=GUP[k],ok=up?({KA:1,KB:1,HO:1,CH:1}[id]||(id==="KC"&&upWeek(TODAY)<2)):({KC:1,HO:1,CH:1}[id]||out.some(function(b){return b.legs||b.lowb;}));if(!ok)return;
  var it=GANCH[k]();it.gx=1;var v=curVar(it,LOC()),nm=v>=0?it.opts[v].n:"";
  /* A-032: a leg goal anchor rides on every session with leg work; Legs & full body (KC) (the leg day) keeps its 4 sets, the others 3. */
  if(!up&&id!=="KC")it.sets="3";
  out.forEach(function(b){if(b.warm||b.cool)return;b.items=b.items.filter(function(x){if(x.f||x.test||x.iso)return true;var w=curVar(x,LOC());return !(w>=0&&x.opts[w].n===nm);});});
  /* A leg goal is leg work itself: the compact leg block gives up its exercise for the same movement (the block still counts). */
  /* A-032 (M-3): also the main leg block of Legs & full body (KC), so the goal anchor is not doubled by a second exercise of its pattern. */
  if(!up){var gg=kitGroup(it);out.forEach(function(b){if(!(b.legs||(id==="KC"&&b.name==="Legs"))||b.items.length<2)return;var j=-1;b.items.forEach(function(x,i){if(j<0&&!x.f&&kitGroup(x)===gg)j=i;});if(j>=0)b.items.splice(j,1);});}
  for(var j=out.length-1;j>=0;j--)if(!out[j].items.length)out.splice(j,1);
  var at=out.length&&out[0].warm?1:0;out.splice(at,0,{name:W("goal")+": "+GOALS[k].n,info:"Fresh and early in the session · 2–3 min rest",p:1,rest:150,gx:1,items:[it]});}
/* On the goal date: the test. Runs: the run itself; skills and strength: the Skill Trial (home: home strength). */
/* A-027: a goal test the pain table or a comeback week blocks is postponed (goalTick moves the date to tomorrow). */
function goalBlocked(s){if(cbInfo(s).noTest)return true;return gRun()?(painU("rgoal")||painRun()):(painU("test")||gymGoalT());}
/* A-092: only the goal whose own test lacks its gear waits (a pull-up goal without a bar); every other goal is checked */
var GOALTF={mu:"mu",hs:"hs",ls:"ls",pull:"pull",dips:"dips",push:"push"};
function gymGoalT(){var g=D.goal,f=g&&own(GOALTF,g.k)?GOALTF[g.k]:"";return !!f&&gymTestT("CH").indexOf(f)>=0;}
function goalDay(s,td){var g=D.goal;if(!g||g.d!==s||!GOALS[g.k]||goalBlocked(s))return null;
  if(gRun()){if(td.some(isRun))return null;return {btn:"run",id:"RH",why:"Goal day: "+goalName(g)+". Today is the test."};}
  if(td.some(function(l){return STR[l.id];}))return null;return {btn:"train",id:"CH",why:"Goal day: "+goalName(g)+". Today is the test."};}
/* After the date without reaching it: archived as "ended", no penalty, the next goal is suggested once. */
function goalTick(){var g=D.goal;if(!g||!g.d||WK.sim)return;if(g.d<=TODAY&&goalBlocked(TODAY)){g.d=addD(TODAY,1);save();return;}if(g.d>=TODAY)return;(D.goalsDone=D.goalsDone||[]).push({k:g.k,v:g.v,d:TODAY,r:"e"});if(D.goalsDone.length>30)D.goalsDone.splice(0,D.goalsDone.length-30);
  D.goal=null;D._toast=goalName(g)+": the date has passed. Your progress stays. Choose your next goal under More.";save();}
/* One-time focus hint: a run goal with the strength focus (one tap to Runner), a skill goal with the runner focus (note). */
function goalFocusHTML(){var g=D.goal;if(!g||g.fh)return "";
  if(gRun()&&D.focus==="str")return '<div class="favask" role="group" aria-label="Focus"><p>Your goal is a run, but your focus has no running. Switch focus to Runner? Without switching, the plan still keeps 2 runs a week.</p><div class="row"><button type="button" class="b red" data-a="goalfoc">Switch to Runner</button><button type="button" class="b" data-a="goalfh">Keep my focus</button></div></div>';
  if(gSkill()&&D.focus==="run")return '<div class="favask" role="group" aria-label="Focus"><p>Your goal is a skill and your focus is running. Skill work stays short and frequent; running keeps its priority.</p><div class="row"><button type="button" class="b" data-a="goalfh">Understood</button></div></div>';
  return "";}
/* Status page: milestone ladder as SVG bars (CSP-safe) and the check values as a line. */
function goalLadder(){var g=D.goal;if(!g||!GOALS[g.k])return "";var q=goalPos(g),G=GOALS[g.k],s0=g.s0!=null?g.s0:(G.u==="stage"?Math.max(0,+g.b||0):0),h='';
  h+='<div class="sec"><h3>'+esc(W("goal"))+': '+esc(goalName(g))+'</h3>'+(g.d?'<p class="muted">By '+dLab(g.d)+(gTrend()?' · '+gTrend():'')+(gTaper()?' · lighter week before the date':'')+'</p>':'')+'<ol class="gl">';
  q.s.forEach(function(x,i){var now=!x.ok&&i===q.done,pre=x.ok&&i<s0;
    h+='<li class="'+(x.ok?"ok":(now?"now":"next"))+'"><i class="gn" aria-hidden="true">'+(i+1)+'</i><span>'+(x.ok?"✓ ":"")+esc(gStepTxt(x))+(pre?' <em class="gpre">already reached</em>':'')+(now?' <em class="gpre">current step</em>':'')+'</span>'+gBar(gFrac(x))+'<b>'+esc(x.stage?(x.ok?"✓":""):(x.c?fmtKg(Math.round(x.c*10)/10):"–"))+'</b><span class="vh">'+(x.ok?"done":(now?"current":"later"))+'</span></li>';});
  h+='</ol>';var pts=(g.h||[]).map(function(p){return {y:p[1],l:dLab(p[0]),t:dLab(p[0])+": "+fmtKg(p[1])};});
  if(pts.length>=2)h+=lineChart(pts,"",W("goal")+" check values",goalLow(g.k));
  return h+'</div>';}
