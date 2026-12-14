/* ================= Sessions ================= */
/* A-062: display names say what the session holds, no letters (internal IDs unchanged): KA Muscle-up day / Pull & push,
   KB Volume day, KC Legs & full body, HO Home · upper body first / Home · legs first (same muscles, legs lead). Old log
   titles move to these names on load and import (migTitles). */
var NAMES={EX:"Express · 30 min",KA:"Muscle-up day",KB:"Volume day",KC:"Legs & full body",CH:"Skill Trial",SK:"Skill session",RS:"Recovery & kick mobility",DL:"Deload",TE:"Test",HO:"Home · upper body first",HK:"Home skills",RE:"Easy run",RH:"Hard run",RI:"Interval run",KI:"Kickboxing",MO:"Morning routine",OA:"Other activity",OW:"Own workout"};
/* Total load (P-4): every log has minutes (logged, or this estimate for old logs and entries without a time; never written
   back), load = how hard (4/6/8/10) × minutes. A hard other activity (hard, or ≥ 150 min at a fine effort) keeps the next day
   free of Legs & full body (KC) and hard runs. */
var MINEST={EX:30,KI:90,KA:75,KB:75,KC:75,CH:45,HO:50,SK:40,HK:40,RS:16,MO:12,RE:35,RI:40,DL:40,TE:45,OA:60,OW:60};
function logMin(l){if(l.min>0)return l.min;if(l.id==="RH")return l.km>0?Math.round(l.km*6.5):45;return MINEST[l.id]||45;}
/* D-23: session-RPE load = effort × minutes [Q72]; measured watch minutes (im) stand above logged or estimated ones. */
function loadMin(l){return l.im>0?l.im:logMin(l);}
function logLoad(l){return (l.rpe||(l.id==="MO"?3:6))*loadMin(l);}
function oaHard(l){return l.id==="OA"&&((l.rpe||0)>=8||((l.rpe||0)>=6&&logMin(l)>=150));}
function weekLoad(ws){var z=addD(ws,7);return D.logs.reduce(function(a,l){return l.d>=ws&&l.d<z?a+logLoad(l):a;},0);}
/* This week so far against the average of the last 4 weeks with training (weeks without any training do not count). */
function loadStat(){var ws=weekKey(TODAY),cur=weekLoad(ws),prev=[];
  for(var i=1;i<=12&&prev.length<4;i++){var w=addD(ws,-7*i),z=addD(w,7);if(pausedIn(w,z))continue;if(D.logs.some(function(l){return l.d>=w&&l.d<z&&isTrain(l);}))prev.push(weekLoad(w));}
  var avg=prev.length?prev.reduce(function(a,x){return a+x;},0)/prev.length:0,lim=D.logs.filter(function(l){return l.d>=ws&&l.d<=TODAY&&(l.rpe||0)>=10&&l.id!=="MO";}).length;
  return {cur:Math.round(cur),avg:Math.round(avg),n:prev.length,lim:lim};}
var OAS=["Hiking","Dancing","Cycling","Swimming","Ball sports"];
function homeB(){return D.logs.filter(function(l){return l.id==="HO";}).length%2===1;}
function hoName(b){return b?"Home · legs first":"Home · upper body first";}
function updNames(){var lm=longMode();NAMES.RH=lm?"Long run":"Hard run";WKS.RH=NAMES.RH;RUNT.RH=lm?"Long":"Hard";NAMES.HO=hoName(homeB());NAMES.KA=D.skills.mu?"Muscle-up day":"Pull & push";WKS.KA=D.skills.mu?"Muscle-up":"Pull & push";NAMES.RS=D.kickDays.length?"Recovery & kick mobility":"Recovery & mobility";NAMES.EX=W("exp")+" · 30 min";WKS.EX=W("exp");}
function favDef(b){b.items.forEach(function(it){if(it.f||it.test||it.iso)return;var a=avail(it,LOC());for(var j=0;j<it.opts.length;j++){if((D.fav||[]).indexOf(it.opts[j].n)>=0&&a.indexOf(j)>=0){it.def=(function(v){return function(){return v;};})(j);break;}}});}
function postBlocks(id,bl){var sk=D.skills,out=[];
  bl.forEach(function(b){
    if(b.hsb){ skBlocks(id,b.lg,b.p).forEach(function(x){out.push(x);}); return; }
    if(!sk.hs&&/^Handstand/.test(b.name)&&!b.skill) return;
    if(!sk.mu&&(b.mu||b.name==="Muscle-up transition"||b.name==="Muscle-Up EMOM")) return;
    var it=b.items.filter(function(x){
      if(!sk.ls&&(x.iso==="tuck"||x.iso==="lsit"||x.test==="tuck"||x.test==="lsit")) return false;
      if(!sk.mu&&(x.test==="mu"||x.test==="expl"||(x.opts[0].n==="False grip hang"&&b.name==="Warm-up"))) return false;
      if(!sk.hs&&(x.test==="hsw"||x.test==="hsf")) return false;
      return true;});
    if(!it.length) return;
    var nb={};Object.keys(b).forEach(function(k){nb[k]=b[k];});nb.items=it;
    if(!sk.ls&&b.name==="L-sit & grip") nb.name="Grip & hang";
    if(/^Handstand/.test(b.name)&&!nb.skill) nb.skill="hs";
    if(b.name==="Kickboxing power"&&!D.kickDays.length){nb.name="Power & core";nb.items=nb.items.filter(function(x){return !/Neck/.test(x.opts[0].n);});}
    if(!sk.ls&&b.name==="L-sit & support") nb.name="Support";
    out.push(nb);});
  if((id==="HO"||id==="HK")){var ex=[];
    if(sk.pl) ex.push(PLB(id==="HK",1));
    if(sk.fl&&D.home.k) ex.push(FLB(id==="HK",1));
    if(id==="HO"&&sk.hs) ex=[];
    var at=out.length&&out[0].name==="Warm-up"?1:0; Array.prototype.splice.apply(out,[at,0].concat(ex.slice(0,id==="HO"?1:2)));}
  var em=emph();
  if(em!=="bal"&&(id==="KA"||id==="KB"||id==="HO"||id==="KC"||(id==="CH"&&(em==="lower"||em==="glutes")))){
    if((em==="lower"||em==="glutes")&&id!=="KC")out.forEach(function(b){if(b.rounds&&!b.lowb&&/Strength|Circuit|Pull|Push|Transitions|Base strength|Explosive/.test(b.name))b.rounds=[Math.max(2,b.rounds[0]-1),Math.max(2,b.rounds[1]-1)];});
    if(em==="upper"&&id==="KC")out.forEach(function(b){if(b.name==="Legs"&&b.items.length>3)b.items=b.items.slice(0,3);});
    var pr0=[];out.forEach(function(b){b.items.forEach(function(it){it.opts.forEach(function(o){pr0.push(o.n);});});});var eb=EMB(id,pr0);if(eb){if(eb.ser)out.splice(leadEnd(out),0,eb);else out.push(eb);}}
  goalBlock(id,out);
  if(FAVIDS[id]&&(D.fav||[]).length)out.forEach(favDef);
  if(FAVIDS[id]){var pres=[];out.forEach(function(b){b.items.forEach(function(it){var v=curVar(it,LOC());if(v>=0)it.opts.forEach(function(o){pres.push(o.n);});});});var fb=FAVB(id,pres);if(fb)out.push(fb);}
  if(COOLK[id]) out.push(COOL(COOLK[id]));
  return out;}
var GYM=["KA","KB","KC","CH","SK","RS","DL","TE"], HOME=["HO","HK","RS"];
var HARD={KA:1,KB:1,KC:1,CH:1,RH:1,RI:1,KI:1,TE:1,HO:1,OW:1,EX:1}, STR={KA:1,KB:1,KC:1,CH:1,DL:1,TE:1,HO:1,OW:1,EX:1}, HASHS={KA:1,KB:1,SK:1,KC:1,HO:1,HK:1};
function S(id,c){var f0=FOC;FOC=foCur(id);try{return S1(id,c);}finally{FOC=f0;}}
function S1(id,c){
  if(id==="EX")return exS(c);
  if(!WK.sim){var tgd=tgDay();if(tgd&&tgd.id===id)return tgS(id,c,tgd);}
  var s=S0(id,c),sk=D.skills;
  if(!sk.mu&&id==="KA") s.goal="Pulling and pushing strength, explosive power"+(selSk().length?" and your skills.":".");
  if(!sk.mu&&id==="KB") s.goal="Lots of clean pulling and pushing volume in a circuit, plus shoulder health.";
  if(id==="HO"&&homeB()){s.goal="Legs first: the same muscles as last time, other variations.";s.blocks.forEach(function(b){if(b.rounds){b.items=b.items.slice(2).concat(b.items.slice(0,2));b.items.forEach(function(it){if(!it.def&&it.opts.length>1)it.def=function(){return 1;};});}});}
  s.blocks=postBlocks(id,s.blocks);
  rotApply(s,id,c);
  s.blocks.forEach(function(b){b.tgb=tgBT(b);});/* A-063: the block template as built, before filters, accent and design */
  foApply(s,id,c,FOC);
  if(legDay(id)&&!(s.fo==="u"&&!s.foLeg)) s.blocks.forEach(function(b){if(b.warm){b.items=b.items.concat(LEGWARM());b.min=11;b.info="approx. 11 min · hips, knees and ankles too";}});
  if(kitOn()) kitApply(s); else gymApply(s);
  neverApply(s);
  painApply(s);
  accApply(s,id,c);
  holdSk(s);
  planDedup(s);
  design(s,id,c);
  if(planDedup(s))s.min=estMin(s,c,id);
  if(!WK.sim&&swapOpts(s))s.min=estMin(s,c,id);
  var adb=ADDIDS[id]&&ADDB();
  if(adb){var ci=-1;s.blocks.forEach(function(b,i){if(b.cool&&ci<0)ci=i;});if(ci<0)s.blocks.push(adb);else s.blocks.splice(ci,0,adb);s.min=estMin(s,c,id);s.addMin=1;}
  gymThaw(s,id);
  return s;
}
