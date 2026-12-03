/* A-104: one replacement search for every filter (Never, pain, gym profile, additions, Train together, plan duplicates).
   repCat(cat,g,loc,o): the catalogue exercise that stands in – same muscle group g (kitGroup of the catalogue variant), available at
   loc, pain-free, no fixed/hold/test item; in catalogue order the first one, or with o.rank(nm,x) the lowest rank (0 ends the search).
   The differences between the callers are options, none is levelled:
     o.used   names already in the session (Never, pain, gym; additions: today's additions) – Train together and plan duplicates
              check the whole session themselves in o.ok (sesHas / clash)
     o.never  false = do not check the Never list (additions with pain never did)
     o.skip   one more reason to pass a candidate over (Train together: a skill not switched on)
     o.rank   gym profile: same movement 0, same pattern 1, else 2
     o.ok     last word on a candidate (builds its copy and checks the session); false = go on
   repPool(it,g,loc,used,o): the stand-in from the Field kit pool of the group as a copy of the item with key "mx_"+key – the first
   free, allowed, pain-free form, the group's own pattern first; o.tk = the movement that ranks before the pattern, o.core = fall
   back on the core pool, o.key = always give a key (gym profile: holds and fixed drills too). Field kit itself (kitApply: no Never or
   pain check, a used form as the last resort, a default instead of a fixed form) and the pool step of Train together (the
   dictionary's template) stay their own code. repTake(x) = a copy of the catalogue item fixed on its variant. */
function repCat(cat,g,loc,o){o=o||{};var pick=null,best=9,used=o.used,nv=o.never!==false;
  Object.keys(cat).some(function(nm){var x=cat[nm];
    if((nv&&isNever(nm))||painHit(nm)||(used&&used[nm])||x.it.f||x.it.iso||x.it.test||!can(x.it.opts[x.v],loc)||kitGroup(x.it,x.v)!==g||(o.skip&&o.skip(x,nm)))return false;
    var r=o.rank?o.rank(nm,x):0;if(r>=best)return false;if(o.ok&&!o.ok(x,nm))return false;best=r;pick=x;return best===0;});
  return pick;}
function repTake(x){var n=gymCp(x.it);n.fx=x.v;return n;}
function repPool(it,g,loc,used,o){o=o||{};var n=gymCp(it);n.opts=(o.core?(KPOOL[g]||KPOOL.core):KPOOL[g]).map(O);
  var k0=n.k||(o.key?(it.iso||("g_"+g)):"");if(k0)n.k="mx_"+String(k0).replace(/^(mx_)+/,"");
  var a=avail(n,loc).filter(function(i){var nm=n.opts[i].n;return !used[nm]&&!isNever(nm)&&!painHit(nm);});if(!a.length)return null;
  var tk=o.tk||"",pr=function(i){return (tk&&gymTok(n.opts[i].n)===tk?0:2)+(poolPat(g,n.opts[i].n)===GRPP[g]?0:1);};
  a.sort(function(x,y){return pr(x)-pr(y);});n.fx=a[0];n.kx=g;return n;}
/* Never suggest: an item whose every fitting variant is excluded gets an equivalent from the same muscle group (kitGroup):
   first an exercise from the catalogue (its own key and variant, so progression is shared), else the Field kit pool. */
function neverApply(s){if(!nev().length)return;var loc=LOC(),used={},cat=null;
  s.blocks.forEach(function(b){b.items.forEach(function(it){var v=curVar(it,loc);if(v>=0)used[it.opts[v].n]=1;});});
  s.blocks.forEach(function(b){if(b.warm){warmNever(b,loc,used);return;}if(b.cool)return;b.items=b.items.map(function(it){if(it.f||it.test||it.iso||it.add)return it;var v=curVar(it,loc);if(v<0||!isNever(it.opts[v].n))return it;
    if(it.gx){it.nh=1;return it;}
    var g=kitGroup(it),n,pick;cat=cat||favCatalog();
    pick=repCat(cat,g,loc,{used:used});
    if(pick)n=repTake(pick);else{n=repPool(it,g,loc,used);if(!n)return it;}
    delete n.def;delete n.lv;n.nx=it.opts[v].n;if(it.anc)n.anc=it.anc;used[n.opts[n.fx].n]=1;return n;});});}
/* A-086: what has no form in this studio any more (avail()/can() already hide the missing forms while the item keeps another
   one): the nearest equivalent of the same group (kitGroup) – a catalogue exercise without missing gear, else the Field kit
   pool –, never one already in the session; hint "Instead of …" (it.gyx), it.gyk = the original key (pause rule like a Field
   kit day: no step back, no stall, shared values never lowered). Skill items (skill/muscle-up/trial blocks, holds, drills) take
   the floor and band work of the pool first and count for no skill progress (it.gsk). A test without its gear goes (it.gyt):
   no replacement test; since A-092 only that test waits (gymTest, gymOpen, gymCatch). Warm-up/cool-down: an equivalent (WALT) or hidden, the warm-up stays first. */
/* the movement of a name, so a replacement keeps the movement before the muscle group (dips stay dips, vertical pulls vertical) */
var GTOK=[["mu",/muscle-ups?|transition/],["vpull",/pull-ups?|chin-ups?|pulldown|pull-down|front lever|back lever/],["hpull",/\brows?\b|\bhang\b/],["dip",/\bdips?\b/],["vpush",/overhead|shoulder press|pike|handstand|hspu|landmine press/],["hpush",/push-ups?|bench press|chest press|incline.*press|\bfly\b|planche/],["squat",/squat|leg press|hack/],["lunge",/lunge|step-ups?/],["hinge",/deadlift|good mornings?|hip hinge|swing|pull-through/],["hipx",/thrust|bridge|kickback|hip extension|back extension|hyperext/],["knee",/leg curl|nordic|leg extension/],["curl",/curl/],["tri",/triceps|pushdown|french/],["raise",/raises?\b/],["core",/plank|crunch|sit-up|rollout|walkout|dead bug|hollow|l-sit|leg lower|chop|woodchop|pallof/]];
function gymTok(n){n=String(n||"").toLowerCase();for(var i=0;i<GTOK.length;i++)if(GTOK[i][1].test(n))return GTOK[i][0];return "";}
function gymCp(it){var n={};Object.keys(it).forEach(function(k){n[k]=it[k];});return n;}
function gymRep(it,b,used,cat){var loc="g",v0=it.fx!=null&&it.opts[it.fx]?it.fx:0,old=it.opts[v0].n,g=kitGroup(it,v0),sk=!!(b&&(b.skill||b.mu||b.trial))||!!it.iso,n=null;
  var pool=function(){var m=gymCp(it);m.opts=(KPOOL[g]||KPOOL.core).map(O);m.k="mx_"+String(it.k||it.iso||("g_"+g)).replace(/^(mx_)+/,"");
    var a=avail(m,loc).filter(function(i){return !used[m.opts[i].n]&&!isNever(m.opts[i].n)&&!painHit(m.opts[i].n);});if(!a.length)return null;
    var pr=function(i){return (tk&&gymTok(m.opts[i].n)===tk?0:2)+(poolPat(g,m.opts[i].n)===GRPP[g]?0:1);};a.sort(function(x,y){return pr(x)-pr(y);});m.fx=a[0];m.kx=g;return m;};
  var tk=gymTok(old),pt=it.k?itPat(it,v0):"",rk=function(nm,x){return tk&&gymTok(nm)===tk?0:(pt&&x&&itPat(x.it,x.v)===pt?1:2);};
  var catp=function(){var pick=null,best=9;Object.keys(cat).forEach(function(nm){var x=cat[nm];if(best===0||isNever(nm)||painHit(nm)||used[nm]||x.it.f||x.it.iso||x.it.test||!can(x.it.opts[x.v],loc)||kitGroup(x.it,x.v)!==g)return;var r=rk(nm,x);if(r<best){best=r;pick=x;}});
    if(!pick)return null;var m=gymCp(pick.it);m.fx=pick.v;if(it.sets&&!m.sets)m.sets=it.sets;return m;};
  n=sk?(pool()||catp()):(catp()||pool());if(!n)return null;
  if(it.iso||it.f||!n.lo){delete n.iso;delete n.f;delete n.test;delete n.tg;n.lo=n.lo||8;n.hi=n.hi||12;n.unit=n.unit&&n.unit!=="s"?n.unit:"reps";n.c="";n.up="";n.sets=n.sets||it.sets||"3";}
  delete n.def;delete n.lv;delete n.nx;delete n.px;delete n.tsv;n.gyx=old;n.gyk=it.k||it.iso||"";if(sk)n.gsk=1;if(it.anc)n.anc=it.anc;if(it.gx)n.gx=it.gx;used[n.opts[n.fx].n]=1;return n;}
function gymApply(s){if(LOC()!=="g"||!gymOn())return;var loc="g",used={},cat=null;
  s.blocks.forEach(function(b){b.items.forEach(function(it){var v=curVar(it,loc);if(v>=0)used[it.opts[v].n]=1;});});
  s.blocks.forEach(function(b){if(b.rehab)return;if(b.more)b.more=b.more.filter(function(m){return curVar(m,loc)>=0;});
    b.items=b.items.map(function(it){if(it.gone||it.gyf||curVar(it,loc)>=0)return it;var v0=it.fx!=null&&it.opts[it.fx]?it.fx:0;
      if(b.warm||b.cool){var r=warmRep(it,loc,used);if(!r)return it;var w=gymCp(it);w.opts=[O(r)];w.fx=0;delete w.def;w.gyx=it.opts[v0].n;used[w.opts[0].n]=1;return w;}
      if(it.test){var t=gymCp(it);t.gone=1;t.gyt=1;return t;}
      cat=cat||favCatalog();var n=gymRep(it,b,used,cat);if(n)return n;var x=gymCp(it);x.gone=1;x.gyg=it.opts[v0].n;return x;});});}
/* additions (today only) keep their place: another form with the gear here, else the same replacement, else gone for today */
function addGym(it,cat){if(LOC()!=="g"||!gymOn()||it.gone)return it;var v=it.fx;if(v==null||!it.opts[v]||can(it.opts[v],"g"))return it;var old=it.opts[v].n,a=[];
  it.opts.forEach(function(o,i){if(can(o,"g")&&!painHit(o.n))a.push(i);});if(a.length){it.fx=a[0];it.gyx=old;return it;}
  var used={};(D.days[TODAY].add||[]).forEach(function(n){used[n]=1;});var n=gymRep(it,null,used,cat);if(n){n.add=1;n.sets=n.sets||"3";delete n.anc;return n;}
  it.gone=1;it.gyg=old;return it;}
/* A-092 (D-05, doctrine of the Captain, 01.12.2026): a test day no longer waits for the studio. A Skill Trial / Test session is
   due as without a gym profile; only the test exercises whose gear the active profile lacks drop out of it (gymApply: it.gyt,
   no replacement test, no new series). gymTest(id) returns the Today hint ("Skill Trial today without the pull-up test –
   <gym> has no pull-up bar."), gymTestT(id) the missing test series (families), gymTestAll(id) true when no test of the day
   is left (a Test session without any test waits; the Skill Trial keeps its training blocks and runs). The test families:
   one series per measured ability (pull-ups with their beginner forms, muscle-up, handstand, L-sit, lower body …). */
function tFam(k){k=String(k||"");return /^(pull|hang|neg)$/.test(k)?"pull":/^(expl|mu)$/.test(k)?"mu":/^(hsw|hsf)$/.test(k)?"hs":/^(tuck|lsit)$/.test(k)?"ls":(isLb(k)||k==="lbx")?"lb":k;}
var TFN={pull:"pull-up",mu:"muscle-up",hs:"handstand",ls:"L-sit",dips:"dip",push:"push-up",pike:"pike push-up",lb:"lower-body"};
var GTC={k:"",v:{}};
function gymTestI(id){if(D.loc!=="g"||kitOn()||!gymOn())return null;var k=gymKey()+"|"+JSON.stringify(D.skills)+"|"+(D.goal?D.goal.k:"")+"|"+lvl()+"|"+emph()+"|"+JSON.stringify([D.profile.pull||0,D.profile.hang||0]);if(GTC.k!==k)GTC={k:k,v:{}};
  if(own(GTC.v,id))return GTC.v[id];var miss=[],seen={},fam=[],n=0,out=0;
  try{var s0=S0(id,{phase:1,week:2,cyc:2,lowFreq:false,blk:1,acc:"base"});s0.blocks.forEach(function(b){b.items.forEach(function(it){if(!it.test)return;n++;
    if(it.opts.some(function(o){return can(o,"g");}))return;out++;var f=tFam(it.test);if(fam.indexOf(f)<0)fam.push(f);gymLack(it.opts[0]).forEach(function(cl){var nm=gymClName(cl);if(!seen[nm]){seen[nm]=1;miss.push(nm);}});});});}catch(e){}
  var r=null;if(out){var nm=fam.map(function(f){return TFN[f]||f;}),tx=nm.length>1?nm.slice(0,-1).join(", ")+" and "+nm[nm.length-1]+" tests":nm[0]+" test";
    r={t:fam,all:out>=n,txt:(id==="TE"?"Test session":NAMES.CH||"Skill Trial")+" today without the "+tx+" – "+gymName()+" has no "+miss.join(", ").toLowerCase()+"."};}
  GTC.v[id]=r;return r;}
function gymTest(id){var r=gymTestI(id);return r?r.txt:"";}
function gymTestT(id){var r=gymTestI(id);return r?r.t:[];}
function gymTestAll(id){var r=gymTestI(id);return !!(r&&r.all);}
/* The waiting test (marker "open since <day>"): a Skill Trial / Test session log keeps the families it went without in gw.
   A family is open from the first such log after its last test value (tv of any key of the family) until a later log tests
   it (regular trial or the catch-up set); derived from the logs, cached per entries. */
var GOC={k:"",v:{}};
function gymOpen(){var L=D.logs,n=L.length,k=n+"|"+(n?L[n-1].d+JSON.stringify(L[n-1].tv||0)+JSON.stringify(L[n-1].gw||0):"");if(GOC.k===k)return GOC.v;var res={},cl={};
  for(var i=n-1;i>=0;i--){var l=L[i];if(l.sim)continue;if(l.gw)l.gw.forEach(function(f){if(!cl[f])res[f]=l.d;});if(l.tv)Object.keys(l.tv).forEach(function(t){cl[tFam(t)]=1;});}
  GOC={k:k,v:res};return res;}
/* As soon as the place has the gear again, the open test comes back in the next fitting session as a single test set (like an
   anchor test): merged into a slot of the same exercise (set 1 is the test, it.tsv), else a small block "Catch-up test" with a
   fixed index (GYCBI, so the ids of the other blocks stay). Upper-body families on Pull & push / Volume day / Home, the
   lower-body test on Legs & full body / Home. Not on a tired day, in a comeback week (noTest), with a pain unit that stops
   tests, or in the week preview. Skill Trial and Test session test the family anyway. */
var GYCBI=79,GYCU={KA:1,KB:1,HO:1},GYCL={KC:1,HO:1};
function gymCatch(s,id){if(WK.sim)return;var op=gymOpen(),fs=Object.keys(op);if(!fs.length)return;if(rdDay()===3||cbInfo(TODAY).noTest||painU("test"))return;
  var loc=LOC(),cand=null,items=[];
  fs.forEach(function(f){if(!(f==="lb"?GYCL[id]:GYCU[id]))return;
    if(!cand){cand=[];try{cand=trialItems().concat(S0("TE",{phase:1,week:2,cyc:2,lowFreq:false,blk:1,acc:"base"}).blocks.reduce(function(a,b){return a.concat(b.items.filter(function(x){return x.test;}));},[]));}catch(e){}}
    var m=cand.filter(function(x){return x&&tFam(x.test)===f;}),t=m.filter(function(x){return x.test===f;})[0]||m[0];if(!t)return;
    var ok=t.opts.some(function(o){return can(o,loc)&&!painHit(o.n);});if(!ok)return;
    var gear=(gymReq(t.opts[0])[0]||""),gn=gear?gymClName(gear).toLowerCase():"gear",cue=(TFN[f]?TFN[f].charAt(0).toUpperCase()+TFN[f].slice(1):f)+" test from "+dLabY(op[f])+" – "+(loc==="g"&&gymAct()?"your gym has "+(gear?"a "+gn:"it"):"you have "+(gear?"a "+gn:"it"))+" today";
    var slot=null;s.blocks.forEach(function(b){if(slot||b.warm||b.cool||b.add||b.trial||b.rehab||(D.short&&b.p>1))return;b.items.forEach(function(it,ii){if(slot||it.gone||it.test||it.f||it.iso||it.tsv||!it.k||curVar(it,loc)<0)return;if(dupWhy(t,it,loc))slot={b:b,ii:ii,it:it};});});
    if(slot){var c={};Object.keys(slot.it).forEach(function(q){c[q]=slot.it[q];});var tk=lbKey(t,slot.it,loc),lt=lastTv(tk);c.tsv={t:tk,tvo:t.tvo?1:0,n:t.opts[0].n};c.gyc=op[f];
      c.c=cue+". Set 1 is your test: max clean reps"+(lt!=null?" (last "+lt+")":"")+"."+(slot.it.c?" · "+slot.it.c:"");slot.b.items[slot.ii]=c;return;}
    var x={};Object.keys(t).forEach(function(q){x[q]=t[q];});x.gyc=op[f];x.c=cue+"."+(t.c?" "+t.c:"");items.push(x);});
  if(!items.length)return;var wi=-1;s.blocks.forEach(function(b,i){if(b.warm)wi=i;});
  s.blocks.splice(wi+1,0,{name:"Catch-up test",info:"One max set · only clean reps count · 2–3 min rest after it",p:1,rest:150,trial:1,gyc:1,bi:GYCBI,items:items});}
/* All skills need gear the studio lacks (every skill block of the skill session would be replaced): skill training waits like a
   test, so the weekly skill target does not fill the week with stand-in sessions. */
var GSC={k:"",v:false};
function gymSkOff(){if(D.loc!=="g"||kitOn()||!gymOn()||!selSk().length)return false;var k=gymKey()+"|"+JSON.stringify(D.skills)+"|"+lvl()+"|"+TODAY;if(GSC.k===k)return GSC.v;var v=false;
  try{var sb=postBlocks("SK",S0("SK",ctx(TODAY)).blocks).filter(function(b){return b.skill||b.mu;});
    v=sb.length>0&&sb.every(function(b){return b.items.some(function(it){return !it.opts.some(function(o){return can(o,"g");});});});}catch(e){}
  GSC={k:k,v:v};return v;}
/* A running session (A-086, "dynamic"): before the studio or its gear changes, every exercise already started today is frozen
   as it stands (day().gfz[iid]); S() puts the frozen ones back in their place, so logged sets and exercises never change and
   only the ones not begun are replaced. */
function gymFz(){var dy=D.days[TODAY];if(!dy||WK.sim)return;var st=function(iid){return !!dy.done[iid]||((dy.inp[iid]||{}).s||[]).some(function(x){return num(x)!==null;});};
  var any=Object.keys(dy.inp||{}).some(st)||Object.keys(dy.done||{}).some(function(k){return dy.done[k];});if(!any)return;
  var id=trainId(dy).id;if(!STR[id]&&id!=="SK"&&id!=="HK")return;var s=S(id,ctx(TODAY)),loc=LOC();dy.gfz=dy.gfz||{};
  s.blocks.forEach(function(b,bi0){var bi=b.bi!=null?b.bi:bi0;b.items.forEach(function(it,ii){var iid=id+"-"+bi+"-"+ii;if(dy.gfz[iid]||!st(iid))return;var v=curVar(it,loc);if(v<0)return;
    var j=JSON.parse(JSON.stringify(it));j.fx=v;j.gyf=1;delete j.def;dy.gfz[iid]=j;});});}
function gymThaw(s,id){var dy=D.days[TODAY];if(WK.sim||!dy||!dy.gfz)return;s.blocks.forEach(function(b,bi0){var bi=b.bi!=null?b.bi:bi0;b.items.forEach(function(it,ii){var j=dy.gfz[id+"-"+bi+"-"+ii];if(j&&j.opts)b.items[ii]=JSON.parse(JSON.stringify(j));});});}
/* A-027 (M-1): the pain filter acts before design(), so duration, the 60 min floor and the variants are right. An item
   with a pain-free variant already gets it (avail); one without gets an exercise of the same muscle group (pattern from
   PATK, else kitGroup) from the catalogue, else the Field kit pool; with nothing pain-free it goes. Warm-up, cool-down,
   fixed, hold and test items only go. Additions keep their hint; rehab blocks are never filtered. */
/* A block rebuilt inside design() (standard skill form) goes through the same filter. */
function painFix(s){painApply(s);}
function painApply(s){if(!painAny())return;var loc=LOC(),used={},cat=null;
  s.blocks.forEach(function(b){b.items.forEach(function(it){var v=curVar(it,loc);if(v>=0)used[it.opts[v].n]=1;});});
  s.blocks.forEach(function(b){if(b.rehab||b.add)return;if(b.more)b.more=b.more.filter(function(m){return painOK(m,loc);});
    b.items=b.items.map(function(it){var v=curVar(it,loc);if(v<0||!painHit(it.opts[v].n))return it;
      if(b.warm||b.cool||it.f||it.iso||it.test||it.add)return null;
      var g=kitGroup(it),n={},pick=null;cat=cat||favCatalog();
      Object.keys(cat).some(function(nm){var x=cat[nm];if(painHit(nm)||isNever(nm)||used[nm]||x.it.f||x.it.iso||x.it.test||!can(x.it.opts[x.v],loc)||kitGroup(x.it,x.v)!==g)return false;pick=x;return true;});
      if(pick){Object.keys(pick.it).forEach(function(k){n[k]=pick.it[k];});n.fx=pick.v;}
      else{Object.keys(it).forEach(function(k){n[k]=it[k];});n.opts=KPOOL[g].map(O);if(n.k)n.k="mx_"+String(n.k).replace(/^(mx_)+/,"");var a=avail(n,loc).filter(function(i){return !used[n.opts[i].n]&&!painHit(n.opts[i].n)&&!isNever(n.opts[i].n);});if(!a.length)return null;
        a.sort(function(x,y){return (poolPat(g,n.opts[x].n)===GRPP[g]?0:1)-(poolPat(g,n.opts[y].n)===GRPP[g]?0:1);});n.fx=a[0];n.kx=g;}
      delete n.def;delete n.lv;delete n.nx;n.px=it.opts[v].n;n.pxk=it.k||"";if(it.anc)n.anc=it.anc;if(it.gx)n.gx=it.gx;used[n.opts[n.fx].n]=1;return n;}).filter(Boolean);});
  s.blocks=s.blocks.filter(function(b){return b.items.length||b.warm||b.cool||b.rehab||b.add;});}
/* Additions (A-021): "+ Add exercise" puts catalogue exercises into today's session, in the block "Your additions" before the
   cool-down. They live in the day progress (day().add), so they survive a reload and are gone the next day. design() never
   touches them, the header shows the new duration (may exceed 90 min); only the pain filter hides one (with its hint).
   Ids use the fixed block index ADDBI, so removing one does not move another session's inputs. */
var ADDIDS={KA:1,KB:1,KC:1,CH:1,SK:1,DL:1,HO:1,HK:1},ADDBI=80;
function ADDB(){var dy=D.days[TODAY];if(WK.sim||!dy||!dy.add||!dy.add.length)return null;var cat=favCatalog(),items=[];
  dy.add.forEach(function(n){var c=cat[n],it={};if(!c){items.push({k:"add_x",lo:8,hi:12,unit:"reps",c:"",opts:[{n:n,req:"g",w:false}],fx:0,add:1,gone:1});return;}
    Object.keys(c.it).forEach(function(k){it[k]=c.it[k];});delete it.def;delete it.lv;delete it.anc;it.fx=c.v;it.add=1;it.sets=it.sets||"3";items.push(addGym(addPain(it,cat),cat));});
  return {name:W("adds"),info:"Today only · 60–90 s rest",p:1,rest:75,add:1,bi:ADDBI,items:items};}
/* A-035 (A-027 rest): an addition on the pain list is handled like painApply: first a pain-free variant of the same
   exercise, else a catalogue exercise of the same muscle group (hint "pain-free choice"), else it is removed for today with
   a hint (it keeps its place, so the inputs of the other additions do not move). */
function addPain(it,cat){if(!painAny())return it;var loc=LOC(),v=it.fx;if(v==null||!it.opts[v]||!painHit(it.opts[v].n))return it;var old=it.opts[v].n;
  var a=[];it.opts.forEach(function(o,i){if(can(o,loc)&&!painHit(o.n))a.push(i);});
  if(a.length){it.fx=a[0];it.px=old;return it;}
  var g=kitGroup(it),pick=null,used={};(D.days[TODAY].add||[]).forEach(function(n){used[n]=1;});
  Object.keys(cat).some(function(nm){var x=cat[nm];if(painHit(nm)||used[nm]||x.it.f||x.it.iso||x.it.test||!can(x.it.opts[x.v],loc)||kitGroup(x.it,x.v)!==g)return false;pick=x;return true;});
  if(pick){var n={};Object.keys(pick.it).forEach(function(k){n[k]=pick.it[k];});delete n.def;delete n.lv;delete n.anc;n.fx=pick.v;n.add=1;n.sets=n.sets||"3";n.px=old;return n;}
  it.gone=1;it.pgone=old;return it;}
/* Search list for "+ Add exercise": every catalogue exercise that fits today's location or kit. */
function addRows(loc){var q=(D._addq||"").toLowerCase(),out=[];favGroups().forEach(function(g){var rows=g[1].filter(function(o){return can(o,loc);});if(rows.length)out.push([g[0],rows]);});return out;}
/* V4 (A-010): leg days warm up hips, knees and ankles as well, not only wrists and shoulders. */
function legDay(id){var e=emph();return id==="KC"||((e==="lower"||e==="glutes")&&(id==="KA"||id==="KB"||id==="HO"));}
function LEGWARM(){return [
  F("10 each side","Swing loosely, a little higher each time",["Leg swings, front to back and sideways"]),
  F("5 each side","Low lunge, elbow to the instep, then rotate open",["World's greatest stretch","Deep lunge with rotation"]),
  F("10 each side","Knee travels over the toes, heel stays down",["Ankle rocks, knee to the wall"]),
  F("10","Slow and deep, knees push out",["Bodyweight squats","Glute bridges"])];}
/* V4: warm-up sets before heavy basic lifts, derived from today's working weight. Display only: they have no inputs,
   so they never reach volume, records or XP. */
var HEAVY=/^(fav_)?(l_sq|c_rdl|g_ht|g_rdl|b_gl|a_sbd|a2_dtp|a2_wpu|b2_sw|b2_dl|c_pu|c_dip)$/;
function r25(x){return Math.round(x/2.5)*2.5;}
function wuSets(it,v){if(it.nowu||it.f||it.iso||it.test||!HEAVY.test(it.k)||v<0)return null;var o=it.opts[v],g=target(it,v),w=o.w?(g.w||0):0;
  if(o.w&&w>=20)return [[r25(w*0.5),8],[r25(w*0.7),5],[r25(w*0.85),2]];
  if(o.w&&w>0)return [[r25(w*0.5),8],[r25(w*0.75),4]];
  if(o.w)return [["~50 %",8],["~75 %",4]];
  return [["",5]];}
function wuText(x){if(x.length===1&&x[0][0]==="")return "1 × 5 easier: band, foot assist or half range";
  return x.map(function(y){return (typeof y[0]==="number"?fmtKg(y[0])+" kg":y[0])+" × "+y[1];}).join(" · ");}
/* V3 (A-010): estimated minutes. Circuit: rounds × exercises × 45 s + rounds × rest. Set by set: sets × (40 s + rest).
   Blocks timed in their info ("10 min") count as stated. Warm-up 8–11 min, cool-down 5 min, Core Blitz rounds/2 + 1 min,
   warm-up sets 1 min each. */
function fSets(f){var m=String(f).match(/^(\d+)\s*×/);return m?+m[1]:1;}
