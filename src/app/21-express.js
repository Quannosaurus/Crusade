/* ===== A-081 Express · 30 min (doctrine D-02 of the Captain, 30.11.2026): the one exception to the 45-min floor.
   A fixed button every day (Today and the training chip row) opens a quick question Upper body · Lower body · Full body;
   the choice holds for today only (day().ex) and "Back to plan" brings the planned session back unchanged.
   Build [Q71]: warm-up only exercise-specific (≈ 4 min: ramp-up sets of the first main lift, plus LEGWARM on lower/full),
   ≈ 21 min of supersets of opposing compound lifts (2 pairs × 3 rounds, 2 min rest after each round – supersets roughly halve
   the time at the same volume), 2–3 sets per exercise in its own rep range, then the usual 5 min cool-down; estimate 27–33 min.
   Exercises come from the own plan (same item keys, so targets, records and the bar weight are shared); the emphasis anchor or
   the goal anchor leads when its pattern fits the area. Field kit, Never, pain, "nothing twice", Swap and "I can do this
   already" work as in every session; Limited time, Tired and Hold do not shorten it (it already is the short format), the
   45-min floor and the 60–90 design do not apply, and nothing is made up on later days. */
var EXA={u:"Upper body",l:"Lower body",f:"Full body"},EXMIN=27,EXMAX=33,
  EXK={ph:["b_pu","b2_dp","h_pu","ch_push"],pv:["b_pk","a_pike","c_dip","h_dip","a2_dtp"],rh:["a2_row","a_row","b2_lr","ch_row","h_pull"],rv:["c_pu","a2_wpu","b2_sw","h_pull"],
    sq:["l_sq","h_sq","g_bss","c_lu"],sq2:["c_lu","g_bss","h_sq","l_sq"],hg:["g_ht","c_rdl","b_gl","h_ham"],hg2:["c_rdl","h_ham","b_gl","g_ht"],calf:["c_calf"],core:["x_pal","kp_pal","x_be"]},
  /* pairs per area (opposing movements back to back) and the extras that may fill the time */
  EXP={u:[["ph","rh"],["pv","rv"]],l:[["sq","hg"],["sq2","hg2"]],f:[["sq","ph"],["hg","rh"]]},
  EXX={u:["core","ph","rh"],l:["calf","core","hg2","sq2"],f:["core","calf"]},
  EXPN={ph:"push",pv:"overhead push",rh:"row",rv:"vertical pull",sq:"squat",sq2:"lunge",hg:"hip extension",hg2:"hinge",calf:"calves",core:"core"},
  EXGS={pull:"rv",dips:"pv",push:"ph",sq:"sq",ht:"hg",rdl:"hg"};
function exPool(){var m={};function add(it){if(it&&it.k&&!it.f&&!it.iso&&!it.test&&!m[it.k])m[it.k]=it;}
  GLUTES().concat(GLUTEX(),COREX()).forEach(add);
  ["KA","KB","KC","HO","CH"].forEach(function(id){[1,2].forEach(function(ph){try{S0(id,{phase:ph,week:2,cyc:2,lowFreq:false,legB:true}).blocks.forEach(function(b){if(b.warm||b.cool)return;b.items.concat(b.more||[]).forEach(add);});}catch(x){}});});
  return m;}
function exCopy(it){var o={};Object.keys(it).forEach(function(k){o[k]=it[k];});delete o.anc;delete o.gx;delete o.ts;delete o.accP;o.nowu=1;return o;}
function exPick(keys,pool,loc,used){for(var i=0;i<keys.length;i++){var it=pool[keys[i]];if(it&&!used[patKey(it.k)]&&curVar(it,loc)>=0){used[patKey(it.k)]=1;return exCopy(it);}}return null;}
function exS(c){var dy=day(),a=own(EXA,dy.ex)?dy.ex:"u",loc0=D.loc==="h"?"h":"g",pool=exPool(),used={},e=emph(),dl=dlWk(TODAY,c);
  var K={};Object.keys(EXK).forEach(function(k){K[k]=EXK[k].slice();});
  /* emphasis anchor (lower/glutes: the leg day's anchor) leads the hip-extension slot; a strength goal's anchor its slot */
  var lead="";if((e==="lower"||e==="glutes")&&a!=="u"){var ak=ANCH[e].KC[0];K.hg.unshift(ak);lead="hg";}
  var gk=gStr(),gsl=gk&&EXGS[gk];if(gsl&&EXP[a].some(function(p){return p.indexOf(gsl)>=0;})){var gi=GANCH[gk]();pool[gi.k]=gi;K[gsl].unshift(gi.k);lead=gsl;}
  var pairs=EXP[a].map(function(p){return p.slice();});
  if(lead){var pi=-1;pairs.forEach(function(p,i){if(pi<0&&p.indexOf(lead)>=0)pi=i;});if(pi>0)pairs.unshift(pairs.splice(pi,1)[0]);var pp=pairs[0];if(pp[0]!==lead)pairs[0]=[lead].concat(pp.filter(function(x){return x!==lead;}));}
  var blocks=[];pairs.forEach(function(p,i){var items=[];p.forEach(function(sl){var it=exPick(K[sl],pool,loc0,used);if(it){it.exs=sl;items.push(it);}});
    if(items.length)blocks.push({name:"Superset "+(i+1)+" · "+p.map(function(x){return EXPN[x];}).join(" + "),info:"A and B back to back, then 2 min rest · 2–3 rounds · stop 1–2 reps before failure",p:1,rest:120,rounds:[3,3],tr:3,sup:1,exb:1,items:items});});
  var s={goal:"30 minutes: "+EXA[a].toLowerCase()+" in supersets of compound lifts. Warm-up first, cool-down last.",blocks:blocks,ex:a};
  if(kitOn())kitApply(s);else gymApply(s);neverApply(s);painApply(s);planDedup(s);
  s.blocks=s.blocks.filter(function(b){return b.items.some(function(it){return !it.gone&&curVar(it,LOC())>=0;});});
  /* after the filters the block says what it holds: a pair is a superset, a lone lift goes set by set (same rest) */
  s.blocks.forEach(function(b,i){var vis=b.items.filter(function(it){return !it.gone&&curVar(it,LOC())>=0;});if(vis.length<2){b.sup=0;b.name=(i?"Second":"First")+" lift · "+(EXPN[vis[0].exs]||"strength");b.info="2–3 sets · 2 min rest after each set · stop 1–2 reps before failure";}});
  /* warm-up: ramp-up sets of the first main lift as it stands after the filters, plus hips/knees/ankles on lower and full */
  var f0=null;s.blocks.some(function(b){return b.items.some(function(it){if(!it.gone&&curVar(it,LOC())>=0){f0=it;return true;}return false;});});
  var wi=[];if(f0){var v0=curVar(f0,LOC()),w0=wuSets(Object.assign({},f0,{nowu:0}),v0);wi.push(F(w0?wuText(w0):"2 × 6–8 light","Ramp up to today's first working set: light, then a little heavier, never to failure",["Ramp-up sets · "+f0.opts[v0].n]));}
  if(a!=="u")wi=wi.concat(LEGWARM().filter(function(x){return painOK(x);}));
  s.blocks.unshift({name:"Warm-up",info:"approx. 4 min · only what the first lift needs"+(a!=="u"?", hips, knees and ankles":""),p:1,rest:0,warm:1,min:4,items:wi});
  s.blocks.push(COOL(a==="u"?"up":"legs"));
  exFit(s,c,a,pool,used,loc0);
  s.blocks.forEach(function(b){b.items.forEach(function(it){if(dl&&it.k)it.exdl=1;});});
  s.min=estMin(s,c,"EX");s.ab=null;
  if(!WK.sim&&swapOpts(s))s.min=estMin(s,c,"EX");
  gymThaw(s,"EX");
  return s;}
/* 27–33 min: rounds 3 → 2 when over, extras of the area (core/calves first) when under; never more than 3 rounds */
function exFit(s,c,a,pool,used,loc0){var est=function(){return estMin(s,c,"EX");},sup=s.blocks.filter(function(b){return b.exb;});
  for(var i=sup.length-1;i>=0&&est()>EXMAX;i--)if(sup[i].tr>2)sup[i].tr=2;
  var fin=null,xs=EXX[a].slice(),guard=0;
  while(est()<EXMIN&&guard++<8){
    var low=sup.filter(function(b){return b.tr<3;})[0];if(low){low.tr=3;continue;}
    var sl=xs.shift();if(!sl)break;var it=exPick(EXK[sl],pool,loc0,used);if(!it)continue;it.exs=sl;
    var ad=fin?null:{name:"Finisher",info:"Back to back · 60 s rest after the round · 2 rounds",p:1,rest:60,rounds:[2,2],tr:2,exb:1,items:[]};
    var tb=fin||ad;tb.items.push(it);if(ad)s.blocks.splice(s.blocks.length-1,0,ad);
    var tmp={blocks:[tb]};if(kitOn())kitApply(tmp);neverApply(tmp);painApply(tmp);
    if(!tmp.blocks.length||tb.items[tb.items.length-1].gone||curVar(tb.items[tb.items.length-1],LOC())<0||sesHas(s,tb.items[tb.items.length-1],tb.items[tb.items.length-1])||est()>EXMAX){tb.items.pop();if(ad&&!ad.items.length)s.blocks.splice(s.blocks.indexOf(ad),1);continue;}
    if(ad)fin=ad;}}
function exHTML(dy){if(!D._exAsk)return "";
  return '<div class="kitq exq" role="group" aria-labelledby="exqh"><p class="q" id="exqh">'+esc(NAMES.EX)+': what do you train today?</p><div class="chips">'+Object.keys(EXA).map(function(k){var on=dy.ex===k;return '<button type="button" class="chip'+(on?" on":"")+'" data-a="exsel" data-v="'+k+'" aria-pressed="'+on+'">'+EXA[k]+'</button>';}).join("")+'</div>'+
    '<p class="muted">Today only. Your plan stays as it is and comes back tomorrow.</p>'+(dy.ex?'<button type="button" class="b wide" data-a="exend">Back to plan</button>':'')+'<button type="button" class="lnk ctr" data-a="exno">Cancel</button></div>';}
function exBtn(dy){var on=own(EXA,dy.ex);return '<button type="button" class="b wide exb'+(on?" on":"")+'" data-a="exopen" aria-expanded="'+!!D._exAsk+'">'+esc(NAMES.EX)+(on?' <span class="muted">· '+esc(EXA[dy.ex])+'</span>':'')+'</button>'+exHTML(dy);}
