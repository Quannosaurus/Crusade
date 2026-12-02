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
function logLoad(l){return (l.rpe||(l.id==="MO"?3:6))*logMin(l);}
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
/* A-062: old titles (letters) → new names by id; HO by its own letter, else by its place in the HO row (homeB alternates by
   count). Only these exact old forms change, so it is idempotent and free titles (OA, notes) stay. */
/* A-084: one name per exercise (spelling, singular/plural, the same machine under two names). Stored names follow: favourites,
   Never, the favourite question, Own workout templates, today's additions, bar weights, Swap choices of fixed items (f:<name>),
   the names kept in D.ex / D.pr and the weight summary of a log. Idempotent; only the name changes, never a value. The old
   spellings are written with character classes (like migTitles), so no old literal ships and t24 can ban them. */
function migName(n){if(typeof n!=="string")return n;for(var i=0;i<MIGN.length;i++)if(MIGN[i][0].test(n))return MIGN[i][1];return n;}
function migNames(st){var c=0;if(!st||typeof st!=="object")return 0;
  var arr=function(a){if(!Array.isArray(a))return a;var o=[];a.forEach(function(x){var y=migName(x);if(y!==x)c++;if(o.indexOf(y)<0)o.push(y);});return o;};
  ["fav","never","favAsk","favQ"].forEach(function(k){if(Array.isArray(st[k]))st[k]=arr(st[k]);});
  if(Array.isArray(st.owT))st.owT.forEach(function(t){if(t&&Array.isArray(t.ex))t.ex=arr(t.ex);});
  if(st.days&&typeof st.days==="object")Object.keys(st.days).forEach(function(d){var y=st.days[d];if(y&&Array.isArray(y.add))y.add=arr(y.add);});
  [["bar",function(k){return migName(k);}],["vr",function(k){var m=/^([ghm]\|f:)(.*)$/.exec(k);return m?m[1]+migName(m[2]):k;}]].forEach(function(z){var o=st[z[0]];if(!o||typeof o!=="object")return;
    Object.keys(o).forEach(function(k){var k2=z[1](k);if(k2===k)return;c++;if(!own(o,k2))o[k2]=o[k];delete o[k];});});
  ["ex","pr"].forEach(function(f){var o=st[f];if(o&&typeof o==="object")Object.keys(o).forEach(function(k){var e=o[k];if(e&&typeof e.n==="string"){var y=migName(e.n);if(y!==e.n){e.n=y;c++;}}});});
  if(Array.isArray(st.logs))st.logs.forEach(function(l){if(l&&typeof l.sum==="string"&&l.sum){var t=l.sum;MIGS.forEach(function(x){t=t.replace(x[0],"$1"+x[1]);});if(t!==l.sum){l.sum=t;c++;}}});
  return c;}
/* A-094: one key, one list of names. Until this order the keys c_sq and sh_er each had two lists in a different order (leg day
   vs compact leg block; studio shoulder block vs home session), so one index – and with it one store for target, weight, stall
   and record – meant two exercises. Both lists now carry the same names under a new key (l_sq, s_er); every stored value under
   an old key moves to the index of the exercise it was logged with. An entry says which list it came from: its weight summary
   when it names the exercise with the same weight, else its session (leg day and home session wrote the list that stayed,
   every other session the other one). The stores go by the exercise name they keep; the exercise that had lost its store to
   the other one gets its newest values back from the entries. A Swap choice whose index was ambiguous is dropped (the default
   form shows again). Only old keys are touched, so it is idempotent, also for entries an older build writes later. */
function migSum(l,M,w){var hit=-1,n=0;if(typeof l.sum!=="string"||!l.sum||!(w>0))return -1;
  M.n.forEach(function(nm,i){var p=l.sum.indexOf(nm+" ");if(p<0)return;var m=/^([0-9.\/]+) kg × /.exec(l.sum.slice(p+nm.length+1));if(!m)return;
    var mx=Math.max.apply(null,m[1].split("/").map(Number));if(mx===w){hit=i;n++;}});return n===1?hit:-1;}
function migKeyOf(q,l){var m=MIGKX.exec(q);if(!m)return null;var M=MIGK[m[2]],i=+m[3],pre=m[1]||"",a=l&&l.ex&&own(l.ex,q)?l.ex[q]:null,w=Array.isArray(a)?+a[1]||0:0,j;
  var alt=function(){return M.alt[i]!=null?M.alt[i]:i;};
  if(pre==="mx_")j=i;
  else if(pre==="fav_"||(l&&l.id==="OW"))j=m[2]==="sh_er"?(i===2&&!w?2:alt()):i;
  else{var e=l?migSum(l,M,w):-1;j=e>=0?e:(l&&own(M.std,l.id)?i:alt());}
  return pre+M.k+"#"+j;}
function migKeys(st){var c=0,touch={};if(!st||typeof st!=="object")return 0;var L=Array.isArray(st.logs)?st.logs:[],F=["ex","exs","ws"];
  L.forEach(function(l){if(!l||typeof l!=="object")return;var map=null;
    F.forEach(function(f){var o=l[f];if(o&&typeof o==="object")Object.keys(o).forEach(function(q){if(MIGKX.test(q)){map=map||{};if(!own(map,q))map[q]=migKeyOf(q,l);}});});
    if(map)F.forEach(function(f){var o=l[f];if(o&&typeof o==="object")Object.keys(map).forEach(function(q){if(!own(o,q))return;var q2=map[q];if(!own(o,q2))o[q2]=o[q];delete o[q];touch[q2]=1;c++;});});});
  ["ex","pr"].forEach(function(f){var o=st[f];if(!o||typeof o!=="object")return;Object.keys(o).forEach(function(q){var m=MIGKX.exec(q);if(!m)return;
    var e=o[q],M=MIGK[m[2]],pre=m[1]||"",j=pre!=="mx_"&&e&&typeof e.n==="string"?M.n.indexOf(e.n):-1,q2=j>=0?pre+M.k+"#"+j:migKeyOf(q,null),b=own(o,q2)?o[q2]:null;
    delete o[q];c++;touch[q2]=1;if(!b||(f==="pr"?!((b.sc||0)>=((e&&e.sc)||0)):String(b.d||"")<String((e&&e.d)||"")))o[q2]=e;});});
  if(c){var X=st.ex&&typeof st.ex==="object"?st.ex:null,R=st.pr&&typeof st.pr==="object"?st.pr:null;
    L.forEach(function(l){if(!l||typeof l!=="object"||!l.ex||typeof l.ex!=="object"||typeof l.d!=="string")return;Object.keys(l.ex).forEach(function(q){var m=/^(fav_)?(l_sq|s_er)#(\d+)$/.exec(q),a=l.ex[q];if(!m||!own(touch,q)||!Array.isArray(a))return;
      var M=MIGK[m[2]==="l_sq"?"c_sq":"sh_er"],nm=M.n[+m[3]];if(!nm)return;var r=+a[0]||0,w=+a[1]||0,ss=l.exs&&own(l.exs,q)&&Array.isArray(l.exs[q])?l.exs[q]:null,ws=l.ws&&own(l.ws,q)&&Array.isArray(l.ws[q])?l.ws[q]:null;
      if(X&&(!own(X,q)||String(X[q]&&X[q].d||"")<l.d)){var wk=ss&&ws&&ws.length===ss.length?ss.filter(function(x,i){return ws[i]===w;}):ss;
        X[q]={r:wk&&wk.length?Math.min.apply(null,wk):r,w:w,d:l.d,hold:false,n:nm,stall:0};if(wk&&wk.length)X[q].s=wk.slice(0,12);}
      if(R){var sc=w*1000+r,b=own(R,q)?R[q]:null;if(!b||!((b.sc||0)>=sc))R[q]={sc:sc,r:r,w:w,d:l.d,n:nm};}});});}
  var v=st.vr;if(v&&typeof v==="object")Object.keys(v).forEach(function(q){var m=/^([ghm]\|)(mx_|fav_)?(c_sq|sh_er)$/.exec(q);if(!m)return;var val=v[q],pre=m[2]||"";delete v[q];c++;
    if(pre==="mx_"||(m[3]==="c_sq"&&(pre==="fav_"||val>=2))){var q2=m[1]+pre+MIGK[m[3]].k;if(!own(v,q2))v[q2]=val;}});
  var kd=st.kitD;if(kd&&typeof kd==="object")["c_sq","sh_er"].forEach(function(q){if(!own(kd,q))return;var q2=MIGK[q].k;if(!own(kd,q2)||String(kd[q2])<String(kd[q]))kd[q2]=kd[q];delete kd[q];c++;});
  return c;}
function migTitles(L){var OLDT=/^(Strength [ABC](?::.*)?|Home strength(?: [AB])?)$/,ho=0,n=0;(L||[]).forEach(function(l){if(!l||typeof l!=="object")return;var id=l.id,t=l.t,b;if(id==="HO")b=ho++%2===1;
    if(typeof t!=="string"||!OLDT.test(t))return;var v=null;
    if(id==="KA")v=/muscle/i.test(t)?"Muscle-up day":"Pull & push";else if(id==="KB")v="Volume day";else if(id==="KC")v="Legs & full body";
    else if(id==="HO")v=hoName(/ B$/.test(t)?true:/ A$/.test(t)?false:b);
    if(v){l.t=v;n++;}});return n;}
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
  var lka=!WK.sim&&BANDIDS[id]?legAhead():null,s=S0(id,c),sk=D.skills;s._lka=lka;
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
  if(D.short) shortLegs(s,c);
  if(id==="CH") trialDay(s,c);
  accApply(s,id,c);
  holdSk(s);
  gymCatch(s,id);
  planDedup(s);
  design(s,id,c);
  if(planDedup(s))s.min=estMin(s,c,id);
  if(!WK.sim&&swapOpts(s))s.min=estMin(s,c,id);
  var adb=ADDIDS[id]&&ADDB();
  if(adb){var ci=-1;s.blocks.forEach(function(b,i){if(b.cool&&ci<0)ci=i;});if(ci<0)s.blocks.push(adb);else s.blocks.splice(ci,0,adb);s.min=estMin(s,c,id);s.addMin=1;}
  gymThaw(s,id);
  return s;
}
