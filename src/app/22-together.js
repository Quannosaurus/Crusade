/* ===== A-063 Train together (Extra, off by default). No network: the session travels as a short text code.
   Phone 1 shares the ordered list of its strength session (warm-up, main blocks, cool-down) as item key + variant – no doses,
   no personal data. Phone 2 reads it and trains the same exercises, each dosed by its own state exactly as if it stood in its
   own plan (target(), rounds() band, Tired/Hold cut, pain/Never/skill/equipment filters with the existing replacement logic).
   Code: "CTB" + Crockford Base32 payload + check symbol (Crockford mod 37). Payload bits: format version 3 · catalogue
   check 12 (hash over every item identity and block template this app version can put into a code) · day 11 (days since
   TGD0, read as the nearest such date) · unit 3 · day choice 2 (gym/home/Field kit) · Core Blitz 1 · warm-up count 4 ·
   cool-down count 3 · cool-down kind 3 · main blocks 4 · per main block: block template + item count 3 (≤ 7, longer blocks split) · the items as
   indices into three sorted dictionaries (warm-up, cool-down, main). The dictionaries come from tgReg(): a sandbox sweep of
   the session builders on a fresh state, so both phones of one app version build the same ones. */
var TGU=null,TGIDL=["KA","KB","KC","HO","CH","SK"],TGLOC=["g","h","m"],TGV=1,TGD0="2025-01-01",TGMAX=160,TGR=null,
  TGA="0123456789ABCDEFGHJKMNPQRSTVWXYZ",TGCK=TGA+"*~$=U",
  REPK={pull:"c_pu",push:"b_pu",knee:"l_sq",hip:"g_ht",core:"x_pal",calf:"c_calf",hipab:"g_ab",hipad:"kp_cop",shoulder:"sh_fp",fore:"fa_wc",arms:"u_cur"};
function tgOn(){return !!(D.opt&&D.opt.tg);}
function tgKey(it,v){if(!it||!it.opts||!it.opts[v])return "";var n=it.opts[v].n;
  if(it.kx&&!it.k&&KPOOL[it.kx]){var j=KPOOL[it.kx].map(function(x){return O(x).n;}).indexOf(n);if(j>=0)return "x:"+it.kx+"#"+j;}
  if(it.f)return "f:"+n;if(it.iso)return "i:"+it.iso+"#"+n;if(it.test)return "t:"+it.test+"#"+n;
  if(it.k&&/^mx_/.test(it.k)&&it.kx&&KPOOL[it.kx]){var i=KPOOL[it.kx].map(function(x){return O(x).n;}).indexOf(n);return i>=0?"x:"+it.kx+"#"+i:"";}
  if(it.k&&it.k!=="add_x")return "k:"+patKey(it.k)+"#"+n;return "";}
function tgSk(b){return b.skill&&/^(hs|mu|ls|fl|pl)$/.test(b.skill)?b.skill:(b.mu||b.name==="Muscle-up transition"||b.name==="Muscle-Up EMOM"?"mu":(/^Handstand/.test(b.name||"")?"hs":""));}
/* role of a main block for the accent rules: m main (accMain), s secondary (accSide, dropped by Limited time), x other */
function tgBT(b){if(b.tgb)return b.tgb;return (b.rounds?b.rounds.join("-"):"s")+"|"+(b.rest||0)+"|"+(b.ser?1:0)+"|"+tgSk(b)+"|"+(b.tgr||(accMain(b)?"m":(accSide(b)?"s":"x")));}
function tgHash(s){var h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return (h^(h>>>16))&4095;}
function tgReg(){if(TGR)return TGR;var R={w:{},c:{},m:{},bt:{}},sD=D,sT=TODAY,sW=WK.sim;
  function add(p,it){if(!it||!it.opts||it.gone)return;it.opts.forEach(function(o,v){var q=tgKey(it,v);if(q&&!own(R[p],q))R[p][q]=it;});}
  function addB(b){if(b.warm){b.items.forEach(function(it){add("w",it);});return;}if(b.cool){b.items.forEach(function(it){add("c",it);});return;}
    b.items.forEach(function(it){add("m",it);});(b.more||[]).forEach(function(it){add("m",it);});R.bt[tgBT(b)]=1;}
  var hs0=holdSave;holdSave=true;
  /* profile tiers: level, handstand ladder, lever/planche stages change which items the builders choose */
  /* handstand stages of hsStage(): hsw < 45 → 1, ≥ 45 → 2, hsf ≥ 5 → 3, ≥ 10 → 4, ≥ 34 → 5; pullTest: no pull-up → dead hang */
  var TIER=[{pull:0,dips:0,mu:0,hang:15},{pull:3,dips:3,mu:0},{pull:8,dips:12,mu:0,hsw:25,hsf:0,flSt:1,plSt:1,lsit:5,tuck:20},{pull:10,dips:15,mu:0,hsw:50,hsf:0,flSt:2,plSt:2,lsit:8,tuck:25},
    {pull:12,dips:15,mu:5,hsw:50,hsf:6,flSt:3,plSt:3,lsit:12,tuck:30},{pull:14,dips:18,mu:6,hsw:55,hsf:12,flSt:4,plSt:4,lsit:15,tuck:30},{pull:18,dips:25,mu:10,hsw:60,hsf:70,flSt:5,plSt:5,lsit:25,tuck:35}];
  function prep(all,em,lc,ti){D=fresh();D.onb=true;D.emph=em;D.loc=lc;D.skills={hs:all,mu:all,ls:all,fl:all,pl:all};D.kickDays=all?[2,5]:[];Object.assign(D.profile,TIER[ti==null?(all?4:1):ti]);
    Object.keys(D.home).forEach(function(k){D.home[k]=true;});}
  function sweep(ids,phs){ids.forEach(function(id){phs.forEach(function(ph){try{var c=ctx(TODAY);c.phase=ph;c.legB=true;var s=S0(id,c);s.blocks=postBlocks(id,s.blocks);
    if(legDay(id))s.blocks.forEach(function(b){if(b.warm)b.items=b.items.concat(LEGWARM());});s.blocks.forEach(addB);}catch(e){}});});}
  try{WK.sim=true;
    [false,true].forEach(function(all){["g","h"].forEach(function(lc){
      ["bal","lower","glutes","upper","core"].forEach(function(em){(all?[2,3,4,5,6]:[0,1]).forEach(function(ti){prep(all,em,lc,ti);var cat=favCatalog();Object.keys(cat).forEach(function(n){add("m",cat[n].it);});sweep(TGIDL,[1,2]);});});
      /* partial skill sets change the trial and skill blocks (e.g. without the lever skill) */
      if(all)[{hs:true,mu:true},{hs:true},{mu:true},{ls:true},{fl:true},{pl:true}].forEach(function(sk){[2,4,6].forEach(function(ti){prep(true,"bal",lc,ti);D.skills={hs:!!sk.hs,mu:!!sk.mu,ls:!!sk.ls,fl:!!sk.fl,pl:!!sk.pl};sweep(["CH","SK","HO","KA","KB"],[1,2]);});});
      [1,2].forEach(function(nv){prep(all,"bal",lc);for(var j=0;j<nv;j++)["SK","HK"].forEach(function(x){D.logs.push({d:addD(TODAY,-3-j),id:x,t:x});});sweep(["SK"],[1,2]);});
      if(lc==="g")["pull","dips","push","sq","ht","rdl"].forEach(function(gk){prep(all,all?"glutes":"bal",lc);try{setGoal(gk);}catch(e){}sweep(["KA","KC","CH","HO"],[1]);});});});
    D=fresh();R.bt[tgBT({name:"x",p:1,rest:75,add:1,items:[]})]=1;Object.keys(COOLS).forEach(function(k){COOLS[k].items.forEach(function(x){add("c",F(x[1],x[2],[x[0]]));});});
    var wt=WARM().items.concat(LEGWARM());wt.forEach(function(it){add("w",it);var L=own(WALT,it.opts[0].n)?WALT[it.opts[0].n]:[];L.forEach(function(x){add("w",F(it.f,it.c,[x]));});});
    Object.keys(KPOOL).forEach(function(g){var b=null,bk=REPK[g];Object.keys(R.m).some(function(q){var t=R.m[q];if(t.k===bk){b=t;return true;}});
      var t={k:"mx_"+bk,kx:g,opts:KPOOL[g].map(O),lo:b?b.lo:8,hi:b?b.hi:15,unit:b?b.unit:"reps",c:"",up:"slower or a harder variation",sets:b?b.sets:"3"};
      if(/^(reps|each side)$/.test(t.unit||"")){t.lo=Math.max(t.lo,8);t.hi=Math.max(t.hi,15);}add("m",t);});
  }finally{D=sD;TODAY=sT;WK.sim=sW;holdSave=hs0;}
  var L=function(o){return Object.keys(o).sort();};R.wl=L(R.w);R.cl=L(R.c);R.ml=L(R.m);R.btl=L(R.bt);R.ck=Object.keys(COOLS).sort();
  R.h=tgHash("v"+TGV+"|"+R.wl.join(",")+"|"+R.cl.join(",")+"|"+R.ml.join(",")+"|"+R.btl.join(",")+"|"+R.ck.join(","));TGR=R;return R;}
function tgBits(n){var b=1;while((1<<b)<n)b++;return b;}
/* Code from a session (phone 1): miss = items no dictionary knows (left out, said on the card). */
function tgMake(id,s){var R=tgReg(),loc=LOC(),W=[],C=[],M=[],ab=s.ab?1:0,ck=0,miss=0,bmiss=0;
  s.blocks.forEach(function(b){if(D.short&&b.p>1)return;var L=[];b.items.forEach(function(it){if(it.gone)return;var v=curVar(it,loc);if(v<0)return;var q=tgKey(it,v),P=b.warm?R.w:(b.cool?R.c:R.m);if(q&&own(P,q))L.push(q);else miss++;});
    if(b.warm)W=W.concat(L);else if(b.cool){C=C.concat(L);ck=Math.max(0,R.ck.indexOf(b.cool));}
    else if(L.length){var bt=tgBT(b);if(R.btl.indexOf(bt)<0){bt=R.btl[0];bmiss++;}for(var i=0;i<L.length;i+=7)M.push([bt,L.slice(i,i+7)]);}});
  W=W.slice(0,15);C=C.slice(0,7);M=M.slice(0,15);
  var bits=[];function put(v,n){for(var i=n-1;i>=0;i--)bits.push((v>>i)&1);}
  var dd=((diff(TGD0,TODAY)%2048)+2048)%2048;
  put(TGV,3);put(R.h,12);put(dd,11);put(TGIDL.indexOf(id),3);put(TGLOC.indexOf(loc),2);put(ab,1);put(W.length,4);put(C.length,3);put(ck,3);put(M.length,4);
  var bw=tgBits(R.wl.length),bc=tgBits(R.cl.length),bm=tgBits(R.ml.length),bb=tgBits(R.btl.length);
  M.forEach(function(x){put(R.btl.indexOf(x[0]),bb);put(x[1].length,3);});
  W.forEach(function(q){put(R.wl.indexOf(q),bw);});C.forEach(function(q){put(R.cl.indexOf(q),bc);});M.forEach(function(x){x[1].forEach(function(q){put(R.ml.indexOf(q),bm);});});
  while(bits.length%5)bits.push(0);var out="",r=0;for(var i=0;i<bits.length;i+=5){var v=0;for(var j=0;j<5;j++)v=v*2+bits[i+j];out+=TGA.charAt(v);r=(r*32+v)%37;}
  return {code:"CTB"+out+TGCK.charAt(r),id:id,miss:miss,bmiss:bmiss,n:W.length+C.length+M.reduce(function(a,x){return a+x[1].length;},0)};}
function tgShow(code){var b=code.slice(3),g=["CTB"];for(var i=0;i<b.length;i+=4)g.push(b.slice(i,i+4));return g.join("-");}
/* Strict parser (phone 2): returns {ok:…} or {err:"…"}; it never changes state. */
function tgParse(txt){var R=tgReg();if(typeof txt!=="string"||!txt.trim())return {err:"Paste or type the code first."};if(txt.length>TGMAX)return {err:"That is not a together code (too long)."};
  var t=txt.toUpperCase().replace(/[\s-]+/g,"").replace(/O/g,"0").replace(/[IL]/g,"1");
  if(t.slice(0,3)!=="CTB")return {err:"That is not a together code: it starts with CTB."};t=t.slice(3);if(t.length<9)return {err:"The code is too short: part of it is missing."};
  var body=t.slice(0,-1),chk=t.slice(-1),r=0,bits=[];
  for(var i=0;i<body.length;i++){var v=TGA.indexOf(body.charAt(i));if(v<0)return {err:"The code has a sign that does not belong in it: "+body.charAt(i)+"."};r=(r*32+v)%37;for(var j=4;j>=0;j--)bits.push((v>>j)&1);}
  if(TGCK.indexOf(chk)<0||TGCK.indexOf(chk)!==r)return {err:"The code does not add up: check it for a typo or a missing part."};
  var p=0;function get(n){if(p+n>bits.length)throw 0;var v=0;for(var i=0;i<n;i++)v=v*2+bits[p++];return v;}
  try{if(get(3)!==TGV||get(12)!==R.h)return {err:"Update the app on both phones: this code comes from another version."};
    var dd=get(11),idi=get(3),li=get(2),ab=get(1),nw=get(4),nc=get(3),ck=get(3),nb=get(4);
    if(idi>=TGIDL.length||li>=TGLOC.length||ck>=R.ck.length)return {err:"That is not a together code."};
    var bw=tgBits(R.wl.length),bc=tgBits(R.cl.length),bm=tgBits(R.ml.length),bb=tgBits(R.btl.length),B=[],w=[],c=[],m=[];
    for(var k=0;k<nb;k++){var bi=get(bb),n=get(3);if(bi>=R.btl.length||!n)return {err:"That is not a together code."};B.push([R.btl[bi],n]);}
    for(k=0;k<nw;k++){var x=get(bw);if(x>=R.wl.length)return {err:"That is not a together code."};w.push(R.wl[x]);}
    for(k=0;k<nc;k++){x=get(bc);if(x>=R.cl.length)return {err:"That is not a together code."};c.push(R.cl[x]);}
    B.forEach(function(e){var L=[];for(var q=0;q<e[1];q++){var y=get(bm);if(y>=R.ml.length)throw 1;L.push(R.ml[y]);}m.push([e[0],L]);});
    if(bits.length-p>=5||bits.slice(p).some(function(z){return z;}))return {err:"The code does not add up: check it for a typo or a missing part."};
    if(!m.length)return {err:"That is not a together code."};
    var d0=addD(TGD0,dd),dn=diff(d0,TODAY),kk=Math.round(dn/2048),d=addD(d0,kk*2048);
    return {ok:{v:TGV,id:TGIDL[idi],d:d,loc:TGLOC[li],ab:ab,ck:R.ck[ck],w:w,c:c,m:m}};
  }catch(e){return {err:"The code is too short: part of it is missing."};}}
function tgDay(){var dy=D.days&&D.days[TODAY];return tgOn()&&dy&&dy.tg&&typeof dy.tg==="object"?dy.tg:null;}
function tgCp(it){var t={};Object.keys(it).forEach(function(k){t[k]=it[k];});if(it.opts)t.opts=it.opts.slice();return t;}
function tgLock(it,v){var sk=D.skills,n=v>=0&&it.opts[v]?it.opts[v].n:"";
  if(!sk.ls&&(it.iso==="tuck"||it.iso==="lsit"||it.test==="tuck"||it.test==="lsit"))return true;
  if(!sk.mu&&(it.test==="mu"||it.test==="expl"||/muscle-up|false grip/i.test(n)))return true;
  if(!sk.hs&&(it.test==="hsw"||it.test==="hsf"||it.iso==="hsw"||it.iso==="hsf"||/handstand/i.test(n)))return true;
  if(!sk.fl&&(/front lever|back lever|dragon flag/i.test(n)||/^(mx_|fav_)*(fl_h|fl_pull)$/.test(it.k||"")))return true;
  var pk=it.k?patKey(it.k):"";if(!sk.pl&&(pk==="pl_h"||pk==="pl_pu"||it.iso==="pl"||it.test==="pl"))return true;return false;}
/* One slot phone 2 cannot train (no fitting variant with its own day choice, pain, a skill it has not switched on): the
   existing replacement logic – a catalogue exercise of the same group (kitGroup), else the Field kit pool – and never a
   form the session already has (sesHas). Without one the slot goes. Hint "Instead of … (partner's plan)". */
function tgRep(s,it,loc,cat){var g=kitGroup(it),pick=null;
  Object.keys(cat).some(function(nm){var x=cat[nm];if(isNever(nm)||painHit(nm)||x.it.f||x.it.iso||x.it.test||!can(x.it.opts[x.v],loc)||kitGroup(x.it,x.v)!==g||tgLock(x.it,x.v))return false;
    var t=tgCp(x.it);t.fx=x.v;delete t.def;delete t.lv;delete t.anc;delete t.gx;if(sesHas(s,t,it))return false;pick=t;return true;});
  if(!pick&&KPOOL[g]){var q=tgReg().m["x:"+g+"#0"];if(q){var n=tgCp(q);for(var i=0;i<n.opts.length&&!pick;i++){var o=n.opts[i];if(!can(o,loc)||painHit(o.n)||isNever(o.n))continue;n.fx=i;if(!sesHas(s,n,it))pick=n;}}}
  if(pick){pick.tgx=it.opts[Math.max(0,curVar(it,loc))].n;if(it.sets&&!pick.sets)pick.sets=it.sets;}return pick;}
function tgS(id,c,tg){var R=tgReg(),loc=LOC(),s={id:id,goal:"The same exercises in the same order as your partner, with your own weights, reps and filters.",blocks:[],tg:1},O2={w:{},c:{},m:{}};
  /* an exercise that stands in phone 2's own plan of this unit keeps that plan's template (range, sets, cue) */
  try{var s0=S0(id,c);s0.blocks=postBlocks(id,s0.blocks);rotApply(s0,id,c);s0.blocks.forEach(function(b){var M=O2[b.warm?"w":(b.cool?"c":"m")];b.items.concat(b.more||[]).forEach(function(it){(it.opts||[]).forEach(function(o,v){var q=tgKey(it,v);if(q&&!own(M,q))M[q]=it;});});});}catch(e){}
  function mk(P,q){if(!own(P,q))return null;var P2=P===R.w?O2.w:(P===R.c?O2.c:O2.m),it=tgCp(own(P2,q)?P2[q]:P[q]),n=q.replace(/^[a-z]:([^#]*#)?/,"");if(/^x:/.test(q))n=it.opts[+q.split("#")[1]].n;var v=-1;it.opts.forEach(function(o,i){if(v<0&&o.n===n)v=i;});
    if(/^k:/.test(q))it.k=q.slice(2,q.indexOf("#"));
    if(v>=0&&can(it.opts[v],loc)&&!painHit(it.opts[v].n)&&!isNever(it.opts[v].n)){it.fx=v;delete it.def;}delete it.lv;delete it.anc;delete it.gx;return it;}
  var wb=WARM(),lw=LEGWARM().map(function(x){return x.opts[0].n;});wb.items=tg.w.map(function(q){return mk(R.w,q);}).filter(Boolean);
  if(wb.items.some(function(it){return lw.indexOf(it.opts[0].n)>=0;})){wb.min=11;wb.info="approx. 11 min · hips, knees and ankles too";}
  if(wb.items.length)s.blocks.push(wb);
  tg.m.forEach(function(e,i){var p=e[0].split("|"),b={name:"Together · block "+(i+1),p:1,rest:+p[1]||0,items:e[1].map(function(q){return mk(R.m,q);}).filter(Boolean)};
    if(p[0]!=="s")b.rounds=p[0].split("-").map(Number);if(p[2]==="1")b.ser=1;if(p[3])b.tgsk=p[3];b.tgr=p[4]||"x";if(b.tgr==="s")b.p=2;b.info=(b.rounds?"Back to back":"Set by set")+(b.rest?" · "+b.rest+" s rest":"");if(b.items.length)s.blocks.push(b);});
  var cb=COOL(own(COOLS,tg.ck)?tg.ck:(COOLK[id]||"up"));cb.items=tg.c.map(function(q){return mk(R.c,q);}).filter(Boolean);if(cb.items.length)s.blocks.push(cb);
  if(kitOn())kitApply(s);
  var cat=favCatalog();s.tgo=[];s.blocks.forEach(function(b){var bl=b.tgsk&&!D.skills[b.tgsk];b.items=b.items.map(function(it){var v=curVar(it,loc),bad=bl||v<0||painHit(it.opts[v].n)||tgLock(it,v);if(!bad)return it;
    /* like the own plan: warm-up/cool-down, holds, tests and fixed drills without a movement pattern only go (painApply,
       postBlocks drops skill blocks without the skill); work with a pattern gets a form of the same group */
    var q=v>=0?v:0;s.tgo.push(tgKey(it,q));if(b.warm||b.cool)return null;if(!(fPat(it)||(!it.f&&!it.iso&&!it.test&&(itPat(it,q)||it.k)))){if(bl||tgLock(it,q))s.tgsk=(s.tgsk||0)+1;return null;}var r=tgRep(s,it,loc,cat);if(r)s.tgo.pop();return r||null;}).filter(Boolean);});
  s.blocks=s.blocks.filter(function(b){return b.items.length;});
  painApply(s);if(BANDIDS[id])accApply(s,id,c);holdSk(s);planDedup(s);var bn=0;s.blocks.forEach(function(b){if(/^Together · block /.test(b.name))b.name="Together · block "+(++bn);});
  s.ab=tg.ab?absFor(id):null;
  if(BANDIDS[id]&&(rdDay()===3||holdOn("str"))){RD2=true;try{s.blocks.forEach(function(b){if(b.rounds&&b.tr==null&&!b.warm&&!b.cool)b.tr=rounds(b,c,id);});}finally{RD2=false;}tiredCut(s,c,id,function(){return estMin(s,c,id);});}
  s.min=estMin(s,c,id);if(swapOpts(s))s.min=estMin(s,c,id);gymThaw(s,id);return s;}
function tgDose(it,b,c,id,loc){var v=curVar(it,loc);if(v<0)return "";if(it.f)return it.f;
  if(it.iso){var q=isoQ(it.iso,D.profile[it.iso]);return q.n+" × "+q.h+" s";}if(it.test)return "max";
  var g=target(it,v),n=setsOf(it,b,c,id),u=it.unit==="s"?" s":"";return n+" × "+g.r+u+(g.w?" × "+fmtKg(g.w)+" kg":"");}
function tgKick(id,s){var tm=pd(addD(TODAY,1)).getDay();return D.kickDays.indexOf(tm)>=0&&(id==="KC"||legSets(s,ctx(TODAY),id)>=6);}
/* Today: the two actions (only with the Extra on) and the open card (share or join). */
function tgHTML(dy){if(!tgOn())return "";var t=TGU,h="",tid=trainId(dy).id,can0=TGIDL.indexOf(tid)>=0;
  if(!t)return '<div class="row tgrow">'+(can0?'<button type="button" class="b sm" data-a="tgshare">Share as together code · '+esc(shortN(tid))+'</button>':'')+'<button type="button" class="b sm" data-a="tgjoin">Join partner\'s session</button></div>';
  if(t.mode==="show"){h='<div class="card tgcard" role="group" aria-label="Together code"><h3>Together code · '+esc(NAMES[t.id])+'</h3><p class="muted">Your partner opens “Join partner\'s session” and pastes or types it. Their phone doses every exercise for them.</p><p class="tgcode" id="tgcode">'+esc(tgShow(t.code))+'</p>'
      +(t.miss?'<p class="c gold">'+t.miss+' exercise'+(t.miss===1?' is':'s are')+' not in the code (unknown to the code list).</p>':'')
      +'<div class="row"><button type="button" class="b red" data-a="tgcopy">Copy</button>'+(navigator.share?'<button type="button" class="b" data-a="tgsend">Share</button>':'')+'<button type="button" class="b" data-a="tgx">Close</button></div>'+(t.msg?'<p class="muted" role="status">'+esc(t.msg)+'</p>':'')+'</div>';return h;}
  h='<div class="card tgcard" role="group" aria-label="Join partner\'s session"><h3>Join partner\'s session</h3><label class="lab" for="tgin">Together code</label><textarea id="tgin" class="tgin" rows="2" maxlength="'+TGMAX+'" autocomplete="off" spellcheck="false">'+esc(t.txt||"")+'</textarea>'
    +(t.err?'<p class="c gold tgerr" role="alert">'+esc(t.err)+'</p>':'')+'<div class="row"><button type="button" class="b red" data-a="tgread">Preview</button><button type="button" class="b" data-a="tgx">Cancel</button></div>';
  if(t.ok){var q=t.ok,loc=LOC(),c=ctx(TODAY),s=tgS(q.id,c,q);h+='<div class="tgprev"><h3>'+esc(NAMES[q.id])+' · ≈ '+s.min+' min</h3>'+(q.d!==TODAY?'<p class="c gold">Planned on '+esc(WDN[pd(q.d).getDay()]+' '+dLabY(q.d))+'. You can still train it today.</p>':'<p class="muted">Planned for today.</p>')
    +(s.tgsk?'<p class="c muted">'+s.tgsk+' skill exercise'+(s.tgsk===1?'':'s')+' left out: '+(s.tgsk===1?'it needs':'they need')+' a skill you have not switched on.</p>':'')+(tgKick(q.id,s)?'<p class="c muted">Kickboxing tomorrow and legs today: your call.</p>':'');
    s.blocks.forEach(function(b){h+='<p class="tgb"><b>'+esc(b.name)+'</b></p><ul class="tgl">'+b.items.map(function(it){if(it.gone)return "";var v=curVar(it,loc);if(v<0)return "";
      return '<li><span>'+esc(it.opts[v].n)+'</span> <span class="muted">'+esc(tgDose(it,b,c,q.id,loc))+'</span>'+(it.tgx?'<span class="c muted nxn ddn">Instead of '+esc(it.tgx)+' (partner\'s plan)</span>':'')+'</li>';}).join("")+'</ul>';});
    h+='<button type="button" class="b red" data-a="tgstart">Start</button></div>';}
  return h+'</div>';}
function tgAct(a){var dy=day(),ch=false;
  if(a==="tgshare"){var id=trainId(dy).id;if(TGIDL.indexOf(id)<0)return;var r=tgMake(id,S(id,ctx(TODAY)));dy.tgs=id;ch=true;TGU={mode:"show",code:r.code,id:id,miss:r.miss};}
  else if(a==="tgjoin")TGU={mode:"join"};
  else if(a==="tgx")TGU=null;
  else if(a==="tgread"){var el=document.getElementById("tgin"),tx=el?String(el.value||""):"";var p=tgParse(tx);TGU={mode:"join",txt:tx.slice(0,TGMAX),err:p.err||"",ok:p.ok||null};}
  else if(a==="tgstart"){var t=TGU;if(t&&t.ok){dy.tg=t.ok;dy.pick=t.ok.id;TGU=null;D.tab="train";WK.key="";ch=true;}}
  else if(a==="tgend"){delete dy.tg;ch=true;}
  else if(a==="tgcopy"&&TGU&&TGU.code){var cd=tgShow(TGU.code);try{navigator.clipboard.writeText(cd).then(function(){if(TGU)TGU.msg="Copied.";render();},function(){if(TGU)TGU.msg="Copying is not allowed. Please select the code by hand.";render();});}catch(x){TGU.msg="Copying is not allowed. Please select the code by hand.";}}
  else if(a==="tgsend"&&TGU&&TGU.code&&navigator.share){try{navigator.share({text:tgShow(TGU.code)}).catch(function(){});}catch(x){}}
  return ch;}
/* cleanDays: a started together session (only its known shape) and the share marker */
function tgClean(t){if(!t||typeof t!=="object"||TGIDL.indexOf(t.id)<0||!DSOK.test(t.d))return null;var K=/^[a-z]:[^<>"&]{1,90}$/,ok=function(a,n){return Array.isArray(a)&&a.length<=n&&a.every(function(q){return typeof q==="string"&&K.test(q)&&okKey(q);});};
  if(!ok(t.w,15)||!ok(t.c,7)||!Array.isArray(t.m)||!t.m.length||t.m.length>15||!t.m.every(function(e){return Array.isArray(e)&&typeof e[0]==="string"&&/^[0-9s-]{1,9}\|\d{1,4}\|[01]\|(hs|mu|ls|fl|pl)?\|[msx]$/.test(e[0])&&ok(e[1],15);}))return null;
  return {v:TGV,id:t.id,d:t.d,loc:TGLOC.indexOf(t.loc)>=0?t.loc:"g",ab:t.ab?1:0,ck:own(COOLS,t.ck)?t.ck:"up",w:t.w.slice(),c:t.c.slice(),m:t.m.map(function(e){return [e[0],e[1].slice()];})};}
/* A-055 d: "Never suggest" in the warm-up. Another form of the item that is not excluded comes first (avail); with none
   left the item takes an equivalent warm-up exercise for the same joint and job (WALT, same gear rules), so the warm-up
   stays complete, first, and on leg days still covers hips, knees and ankles. With no equivalent the item stays and
   "Never suggest" is not offered for it (warmNv). */
var WALT={"Rowing machine":["Marching in place with big arm swings","Light shadow boxing, moving feet"],
  "Wrist prep":["Wrist rocks on all fours, palms and backs of the hands"],
  "Band pull-aparts":["Arm circles, small to big, both directions"],
  "Dip shrugs on parallel bars":["Scapula wall slides|w"],
  "Active-passive hang":["Prone lat pull-downs on the floor"],
  "Leg swings, front to back and sideways":["Standing hip circles, knee lifted"],
  "World's greatest stretch":["Low lunge with reach to the ceiling"],
  "Ankle rocks, knee to the wall":["Ankle circles and slow calf raises"],
  "Bodyweight squats":["Slow reverse lunges"]};
function warmRep(it,loc,used){var L=own(WALT,it.opts[0].n)?WALT[it.opts[0].n]:[];
  for(var i=0;i<L.length;i++){var o=O(L[i]);if(can(o,loc)&&!isNever(o.n)&&!painHit(o.n)&&!(used&&used[o.n]))return L[i];}return null;}
function warmNever(b,loc,used){b.items=b.items.map(function(it){if(it.fx!=null||it.gone)return it;var v=curVar(it,loc);if(v<0||!isNever(it.opts[v].n))return it;
  var r=warmRep(it,loc,used);if(!r)return it;var n={};Object.keys(it).forEach(function(k){n[k]=it[k];});n.opts=[O(r)];n.fx=0;delete n.def;n.nx=it.opts[v].n;used[n.opts[0].n]=1;return n;});}
function warmNv(it,v,loc){if(it.nx||it.fx!=null)return false;var a=avail(it,loc);
  for(var i=0;i<a.length;i++)if(a[i]!==v&&!isNever(it.opts[a[i]].n))return true;return !!warmRep(it,loc,null);}
