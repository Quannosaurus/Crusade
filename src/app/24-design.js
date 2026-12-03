function blockSec(b,c,id){if(b.warm)return (b.min||8)*60;if(b.cool)return 300;
  var its=b.items.filter(function(it){return curVar(it,LOC())>=0;});if(!its.length)return 0;var wu=0,inf=String(b.info||"");
  its.forEach(function(it){var x=wuSets(it,curVar(it,LOC()));if(x)wu+=x.length*60;});
  var m=inf.match(/^(\d+) min/)||inf.match(/for (\d+) minutes/);if(m)return +m[1]*60+wu;
  /* A-035: anchor set by set with full rest, the companions after it back to back (rest after each round). */
  if(b.ser){var ts=0,cp=0,cr=0;its.forEach(function(it){var n=setsOf(it,b,c,id);if(it.anc){ts+=n*(40+(b.ancR||ANCREST));return;}cp+=n*45;cr=Math.max(cr,n);});return ts+cp+cr*(b.rest||0)+wu;}
  if(b.rounds){var R=rounds(b,c,id);return R*its.length*45+R*(b.rest||0)+wu;}
  var t=0;its.forEach(function(it){if(it.iso){var q=isoQ(it.iso,D.profile[it.iso]);t+=q.n*(q.h+(b.rest||60));return;}if(it.test){t+=180;return;}
    var n=it.f?fSets(it.f):setsOf(it,b,c,id);t+=n*(40+(b.rest||0));});
  return t+wu;}
function estMin(s,c,id){var t=0;s.blocks.forEach(function(b){if(D.short&&b.p>1)return;t+=blockSec(b,c,id);});if(s.ab)t+=(s.ab.rounds/2+1)*60;return Math.round(t/60);}
/* Session design (A-013): every session is put together so that its estimate lands in the 60–90 min band. Nothing is
   trimmed afterwards and no trim list is shown. Precedence when shaping: warm-up, cool-down, anchor and a needed leg block
   > favourites and shoulder prevention > pure accessory work. Over 90 min pure accessory gives way first (fewer rounds,
   compact form), then circuit rounds, Core Blitz, emphasis extras, favourites down to 2; then the compact accessory goes,
   the long skill block takes its standard form, Shoulder stability its compact form, and finally secondary blocks. Under 60 min it adds sensible extras (favourites, emphasis, Core Blitz) but never filler.
   Limited time, deload, test and non-strength sessions are only kept under 90 min, never filled up. */
var DURMAX=90,DURLO=60,DURMIN=45,BANDIDS={KA:1,KB:1,KC:1,CH:1,HO:1};
function isFavIt(it){var v=curVar(it,LOC());return v>=0&&(D.fav||[]).indexOf(it.opts[v].n)>=0;}
function shMini(b){if(b.shm)return false;b.shm=1;b.sh0={items:b.items,info:b.info};/* A-093: the full form, for the base fill */b.items=b.items.slice(0,2);b.rounds=[2,2];b.name="Shoulder stability";b.info="Compact · 2 exercises back to back · 60 s rest after the round";return true;}
/* Limited time keeps a needed leg block (week < 2 leg sessions or Legs & full body (KC) over 7 days ago). One upper-body round goes instead. */
function shortLegs(s,c){var lb=s.blocks.filter(function(b){return b.legs;})[0];if(!lb||!c.legB)return;lb.p=1;
  s.blocks.some(function(b){if(b.p===1&&b.rounds&&!b.legs&&!b.lowb&&!b.warm&&!b.cool&&b.rounds[0]>2){b.rounds=[b.rounds[0]-1,b.rounds[0]-1];return true;}});}
/* A-047: a tired day is designed as the normal session first (same fill, band and rounds, frozen in b.tr), then tiredCut()
   takes about a third of the session's working sets away. A taper session keeps its taper. */
function design(s,id,c){if((rdDay()!==3&&!holdOn("str"))||!BANDIDS[id])return design0(s,id,c);
  RD2=true;try{s=design0(s,id,c);s.blocks.forEach(function(b){if(b.rounds&&b.tr==null&&!b.warm&&!b.cool)b.tr=rounds(b,c,id);});}finally{RD2=false;}
  if(!NOCUT&&!s.taper&&tiredCut(s,c,id,function(){return estMin(s,c,id);}))s.min=estMin(s,c,id);return s;}
/* A-097: test switch (only through the test hook): the session a Tired or Hold day is cut from, without the cut */
var NOCUT=false;
/* A-106: design0 in named steps. What the steps share travels in one object X: the session s, the context c, the unit id, the
   estimate est() (estMin of s), the band caps cap (null outside the band units; set after the goal anchor step) and the time
   floor flo of the fill. Order and conditions are the old ones: dzTrims (the list of dzTrimList while over 90 min),
   dzGoalAnchor (M-3), bandFit, dzTaper (ends the design), the fill (dzFillList with dzNextMore, run by dzRunFill, strict first),
   bandFit, dzBack (band leave-outs come back), dzEmphExtra, peakGuard, baseFill, dzKcRound (the leg day's floor), dzFocusFloor. */
function dzBlk(s,f){return s.blocks.filter(f)[0];}
function dzDrop(s,f){for(var j=s.blocks.length-1;j>=0;j--){if(f(s.blocks[j])){s.blocks.splice(j,1);return true;}}return false;}
function dzFree(b){return !b.warm&&!b.cool&&!b.legs&&!b.lowb&&!b.fav&&!b.sh&&!b.acc&&!b.gx;}
function dzTrimList(X){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;
  var trim=[
    /* P-5: an extra round from the set band only fits inside 90 min, so it is the first thing to give way. */
    function(){var ch=false;s.blocks.forEach(function(b){if(b.rounds&&!b.vb0&&b.tr==null&&volBias(b)>0&&!legLow(b)){var r1=rounds(b,c,id);b.vb0=1;if(rounds(b,c,id)<r1)ch=true;}});return ch;},
    function(){var ch=false;s.blocks.forEach(function(b){if(b.acc&&b.rounds&&b.rounds[1]>b.rounds[0]){b.rounds=[b.rounds[0],b.rounds[0]];ch=true;}});return ch;},
    function(){var b=dzBlk(s,function(x){return x.acc&&!x.accm&&/Kickboxing|Power/.test(x.name);});if(!b)return false;var k=b.items.filter(function(it){return patKey(it.k||"")==="kp_cop"||/Neck/.test(it.opts[0].n);});/* A-064: also the Field kit copy mx_kp_cop */if(!k.length||k.length===b.items.length)return false;b.items=k;b.accm=1;b.info="Compact · tendons, adductors and neck · 60 s rest";return true;},
    function(){var b=dzBlk(s,function(x){return x.acc&&!x.accm&&x.name==="Forearms & elbows";});if(!b)return false;b.items=b.items.slice(0,1);b.accm=1;b.info=D.skills.mu?"Compact · protects the tendons for false grip and muscle-ups":"Compact · protects elbows and wrists for pulling";return true;},
    function(){var ch=false;s.blocks.forEach(function(b){if(b.p>1&&b.rounds&&!b.lowb&&!b.legs&&b.rounds[1]>b.rounds[0]){b.rounds=[b.rounds[0],b.rounds[0]];ch=true;}});return ch;},
    function(){var ch=false;s.blocks.forEach(function(b){if(b.rounds&&!b.lowb&&!b.legs&&b.rounds[1]>b.rounds[0]){b.rounds=[b.rounds[0],b.rounds[0]];ch=true;}});return ch;},
    function(){if(s.ab&&!s.ab.mini){s.ab.rounds=4;s.ab.mini=true;return true;}},
    function(){if(s.ab){s.ab=null;return true;}},
    function(){var b=dzBlk(s,function(x){return x.lowb;});if(b&&b.rounds&&b.rounds[1]>2){b.rounds=[2,2];return true;}},
    function(){var b=dzBlk(s,function(x){return x.lowb;});if(b&&b.items.length>1){var a=b.items.filter(function(it,i){return it.anc||isFavIt(it)||(i===0&&!b.items.some(function(x){return x.anc;}));});if(a.length<b.items.length){b.items=a;return true;}}},
    function(){var b=dzBlk(s,function(x){return x.fav;});if(b&&b.items.length>2){b.items=b.items.slice(0,2);b.info="2 today, they take turns · 60–90 s rest";return true;}},
    function(){return dzDrop(s,function(b){return b.acc&&b.name==="Forearms & elbows";});},
    function(){return dzDrop(s,function(b){return b.acc;});},
    function(){var j=-1;s.blocks.forEach(function(b,x){if(b.lng&&!b.gx&&j<0)j=x;});if(j<0)return false;var o=s.blocks[j],nb=SKB(o.lng[0],false,o.lng[1]);if(FAVIDS[id])favDef(nb);s.blocks[j]=nb;painFix(s);return true;},
    function(){var b=dzBlk(s,function(x){return x.sh;});return b?shMini(b):false;}];
  for(var r=0;r<8;r++)trim.push(function(){return dzDrop(s,function(b){return b.p>=2&&dzFree(b);});});
  /* Goal skill (P-2, D1): ranks above favourites, so its long form goes only now, before favourites drop below 2. */
  trim.push(function(){var j=-1;s.blocks.forEach(function(b,x){if(b.lng&&b.gx&&j<0)j=x;});if(j<0)return false;var o=s.blocks[j],nb=SKB(o.lng[0],false,o.lng[1]);nb.gx=1;if(FAVIDS[id])favDef(nb);s.blocks[j]=nb;painFix(s);return true;});
  /* Last resort, only once all pure accessory work is gone: one favourite today. */
  trim.push(function(){var b=dzBlk(s,function(x){return x.fav;});if(b&&b.items.length>1&&!dzBlk(s,function(x){return x.acc;})){b.items=b.items.slice(0,1);b.info="1 today, they take turns · 60–90 s rest";return true;}});
  /* With a goal block only: a secondary main block gives way rather than the goal (keeps every session within 90 min). */
  if(dzBlk(s,function(x){return x.gx;}))for(var g2=0;g2<4;g2++)trim.push(function(){return dzDrop(s,function(b){return dzFree(b)&&!b.skill&&!b.mu&&!b.hsb;});});
  /* A-042: the strength block's extra round / set gives way last, so the accent never breaks 90 min */
  trim.push(function(){var ch=false;s.blocks.forEach(function(b){if(b.accP&&b.rounds){b.rounds=[b.rounds[0]-1,b.rounds[1]-1];b.accP=0;ch=true;}b.items.forEach(function(it){if(it.accP&&it.ts==null){it.sets=Math.max(2,parseInt(String(it.sets),10)-1);it.accP=0;ch=true;}});});return ch;});
  return trim;}
function dzTrims(X){var s=X.s,est=X.est,trim=dzTrimList(X);
  s.min=est();
  for(var i=0;i<trim.length&&s.min>DURMAX;i++){if(trim[i]())s.min=est();}}
/* A-025: the set band also works through the sets of single exercises (blocks without a round range had nothing to cut). */
/* A-032 (M-3): the goal anchor counts into the cap like any exercise; when it trains the same pattern as the emphasis,
     the emphasis gives sets: each of its exercises of that pattern one set less (floor 2). */
function dzGoalAnchor(X){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;
  var gxi=null;s.blocks.forEach(function(b){if(b.gx)b.items.forEach(function(it){if(it.gx&&curVar(it,LOC())>=0)gxi=it;});});
  var gpx=gxi?itPat(gxi):"",lbg=dzBlk(s,function(x){return x.lowb;});
  /* The goal anchor then is the session's anchor: the emphasis anchor of the same pattern becomes a companion. */
  if(gpx&&lbg&&(EMPAT[emph()]||[]).indexOf(gpx)>=0){var rep1=false,lgb=legSets(s,c,id),snap=lbg.items.map(function(it){return [it,it.ts,it.anc];}),more0=lbg.more&&lbg.more.slice();lbg.items=lbg.items.map(function(it){if(itPat(it)!==gpx||curVar(it,LOC())<0)return it;if(it.anc){it.gan=1;delete it.anc;}
      /* one exercise of the goal pattern makes way for a pattern-free emphasis exercise (e.g. abduction), the others give a set */
      if(!it.gan&&!rep1&&lbg.more){var j=-1;lbg.more.some(function(m,q){if(!itPat(m)&&curVar(m,LOC())>=0&&!sesHas(s,m,it)){j=q;return true;}});if(j>=0){var m=lbg.more.splice(j,1)[0];lbg.more.push(it);m.ts=setsOf(it,lbg,c,id);m.gsw=1;m.sx=it.opts[curVar(it,LOC())].n;m.sxr="v";rep1=true;return m;}}
      var n=setsOf(it,lbg,c,id);if(n>2){it.ts=n-1;it.gcut=1;}return it;});
    /* a session that has to stay a leg session (A-009) keeps what the emphasis would have given */
    if(legKeep(id,lgb)&&legSets(s,c,id)<6){(more0||[]).forEach(function(x){delete x.sx;delete x.sxr;});lbg.items=snap.map(function(x){var it=x[0];if(x[1]==null)delete it.ts;else it.ts=x[1];if(x[2])it.anc=x[2];delete it.gan;delete it.gcut;return it;});lbg.more=more0;}
    s.min=est();}}
/* Taper week before a goal date (P-2): same exercises and loads, about half the working sets (taken evenly, from the end
     of the session first; every exercise keeps at least 1 set). Frequency stays, nothing is filled up. */
function dzTaper(X){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;
    var U=[];s.blocks.forEach(function(b){if(b.warm||b.cool)return;var its=b.items.filter(function(it){return it.k&&!it.f&&!it.iso&&!it.test&&curVar(it,LOC())>=0;});if(!its.length)return;
      if(b.rounds)U.push({b:b,n:its.length,r:1});else its.forEach(function(it){U.push({b:b,it:it,n:1});});});
    var cur=function(u){return u.r?rounds(u.b,c,id):setsOf(u.it,u.b,c,id);},tot=0;U.forEach(function(u){tot+=cur(u)*u.n;});
    var tg=Math.round(tot*0.5),fl=Math.ceil(tot*0.4),ch=true;
    while(tot>tg&&ch){ch=false;for(var q=U.length-1;q>=0&&tot>tg;q--){var u=U[q],v=cur(u);if(v>1&&tot-u.n>=fl){if(u.r)u.b.tr=v-1;else u.it.ts=v-1;tot-=u.n;ch=true;}}}
    s.taper=1;s.min=est();}
/* Under 60 min: sensible extras only, each kept only if the session stays within 90 min. */
function dzFillList(X){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;
  var fill=[
    function(){var b=dzBlk(s,function(x){return x.fav;});if(b&&b.more&&b.more.length&&b.items.length<6){var j=-1;b.more.some(function(m,q){if(!sesHas(s,m)){j=q;return true;}});if(j<0)return false;b.items.push(b.more.splice(j,1)[0]);return true;}},
    function(){var b=dzBlk(s,function(x){return x.lowb;});if(b&&b.more&&b.more.length&&b.items.length<3){var m=dzNextMore(X,b);if(!m)return false;b.items.push(m);return true;}},
    function(){if(s.ab&&s.ab.mini&&(id!=="CH"||!D.skills.mu)){s.ab.rounds=8;s.ab.mini=false;return true;}},
    function(){var b=dzBlk(s,function(x){return x.lowb;});if(b&&b.rounds&&b.rounds[0]<4){b.rounds=[4,4];return true;}},
    function(){var b=dzBlk(s,function(x){return x.lowb;});if(b&&b.more&&b.more.length&&b.items.length<4){var m=dzNextMore(X,b);if(!m)return false;b.items.push(m);return true;}}];
  for(var k=0;k<4;k++)fill.push(fill[0]);
  /* A-027: on a pain day the filter may leave a session short; then a main circuit gets one round back (up to 3), so the 60 min floor holds. */
  if(painAny())for(var k2=0;k2<2;k2++)fill.push(function(){var b=dzBlk(s,function(x){return x.rounds&&!x.lowb&&!x.warm&&!x.cool&&!x.acc&&x.tr==null&&rounds(x,c,id)<3&&x.items.some(function(it){return curVar(it,LOC())>=0;});});if(!b)return false;var r=rounds(b,c,id)+1;b.rounds=[r,r];return true;});
  return fill;}
/* A-025: an emphasis extra takes the first exercise whose pattern still has room in the band (e.g. a split squat when
     hinge is full), else the one that goes over it least. */
function dzNextMore(X,b){var s=X.s,c=X.c,id=X.id,cap=X.cap;var j=-1;if(cap){var v=volSets(s,c,id),r=rounds(b,c,id),bx=Infinity;for(var q=0;q<b.more.length;q++){if(sesHas(s,b.more[q]))continue;var p=itPat(b.more[q]),x=p?v[p]+r-cap[p]:-99;if(x<=0){j=q;break;}if(x<bx){bx=x;j=q;}}}else b.more.some(function(m,q){if(!sesHas(s,m)){j=q;return true;}});return j<0?null:b.more.splice(j,1)[0];}
/* A-025: first only extras that keep every pattern inside its band; the 60 min frame stays the hard limit (concept 5.3),
     so if the session is still short, a second pass may go over the band. */
function dzRunFill(X,fill,strict){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;var flo=X.flo;for(var j=0;j<fill.length&&s.min<flo;j++){var keep=s.blocks.map(function(b){return b.items.slice();}),ab0=s.ab&&{i:s.ab.i,rounds:s.ab.rounds,mini:s.ab.mini},rd=s.blocks.map(function(b){return b.rounds;});
    var v0=strict&&volSets(s,c,id);if(!fill[j]())continue;var m=est(),v1=strict&&volSets(s,c,id);
    if(m>DURMAX||(strict&&VPAT.some(function(p){return v1[p]>v0[p]&&v1[p]>cap[p];}))){s.blocks.forEach(function(b,x){var add=b.items.slice(keep[x].length);if(add.length&&b.more)b.more=add.concat(b.more);b.items=keep[x];b.rounds=rd[x];});s.ab=ab0;}else s.min=m;}}
/* A-032: a leave-out that the fill could not make up for comes back: 60 min stays the floor. */
function dzBack(X){var s=X.s,est=X.est,flo=X.flo;
  if(!D.short&&s.min<flo){var bdl=[];s.blocks.forEach(function(b){b.items.forEach(function(it){if(it.bd)bdl.push(it);});});while(bdl.length&&s.min<flo){var r0=bdl.pop();delete r0.gone;delete r0.bd;s.min=est();}}}
/* A-035: the anchor set by set takes longer, so the emphasis block brings fewer extras through the under-60 fill. An
     emphasis pattern still under its band lower limit (7 days with today, and under its share per session) gets one more
     emphasis exercise of that pattern when it fits the caps and 90 min. */
function dzEmphExtra(X){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;
  if(cap&&rdDay()!==3){var lbx=dzBlk(s,function(x){return x.lowb&&x.more&&x.more.length;});if(lbx){var vv=volSets(s,c,id);(EMPAT[emph()]||[]).some(function(p){var lo=vBand(p)[0];
      if(cap._u[p]+vv[p]>=lo||vv[p]>=Math.round(lo/cap._n[p]))return false;var j=-1;lbx.more.some(function(m,q){if(itPat(m)===p&&curVar(m,LOC())>=0&&!sesHas(s,m)){j=q;return true;}});if(j<0)return false;
      var m0=lbx.more[j];lbx.items.push(m0);lbx.more.splice(j,1);var m1=est(),v1=volSets(s,c,id);if(m1>DURMAX||v1[p]>cap[p]){lbx.items.pop();lbx.more.splice(j,0,m0);return false;}s.min=m1;return true;});}}}
/* A-088 (with I-80 the leg day often closes the week): Legs & full body (KC) is not the thinnest leg dose of its week
     (A-032) – under the week's biggest legs + hinge of another unit it takes a round more in its leg circuit, while that stays
     ≤ 90 min and inside the 7-day peak (pkLim) – after peakGuard, so nothing cuts it again */
function dzKcRound(X){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;
  if(cap&&id==="KC"&&KCF){s.min=est();var vk=volSets(s,c,id);if(vk.legs+vk.hinge<KCF){var lb2=dzBlk(s,function(x){return x.rounds&&!x.lowb&&!x.warm&&!x.cool&&!x.acc&&x.items.some(function(it){var p=itPat(it);return (p==="legs"||p==="hinge")&&curVar(it,LOC())>=0&&!it.gone;});});
    if(lb2){var r0=lb2.rounds,t0=lb2.tr,rr=rounds(lb2,c,id);if(rr<Math.max(lb2.rounds[1],4)){lb2.rounds=[rr+1,rr+1];delete lb2.tr;var v2=volSets(s,c,id),pu2=pgU(cap._u),okT=["legs","hinge"].every(function(p){return v2[p]<=vk[p]||pu2[p]+v2[p]<=pkLim(p);});
        if(est()>DURMAX||!okT){lb2.rounds=r0;if(t0!=null)lb2.tr=t0;}else s.min=est();}}}}}
/* A-088: a focus day still under 60 min (its patterns spent this week): the 60 min floor ranks above the band and the peak
     (A-026), so the same fill steps run once more without the room check; a peak this passes is noted "60 min" (s.pkx) */
function dzFocusFloor(X){var s=X.s,c=X.c,id=X.id,est=X.est,cap=X.cap;var flo=X.flo;
  if(FOC&&cap&&s.min<flo&&LOC()==="g"){FOFL=true;try{var pkl=[];s.blocks.forEach(function(b){b.items.forEach(function(it){if(it.pkd)pkl.push(it);});});while(pkl.length&&s.min<flo){var r1=pkl.shift();delete r1.gone;delete r1.pkd;s.min=est();if(s.min>DURMAX){r1.gone=1;r1.pkd=1;s.min=est();}}
      if(s.min<flo&&baseFill(s,c,id,cap,flo))s.min=est();}finally{FOFL=false;}var pu=pgU(cap._u),vf=volSets(s,c,id);VPAT.forEach(function(q){if(pu[q]+vf[q]>pkLim(q)&&!(s.pkx&&s.pkx[q])){s.pkx=s.pkx||{};s.pkx[q]="60 min";}});}}
function design0(s,id,c){s.ab=absFor(id);
  var X={s:s,c:c,id:id,est:function(){return estMin(s,c,id);},cap:null,flo:0},est=X.est;
  /* A-106: bandFit sets KCF (the leg day's floor) for the rest of this design – kcLow and dzKcRound read it; it goes back here */
  var kcf0=KCF;try{
  dzTrims(X);
  dzGoalAnchor(X);
  var cap=X.cap=BANDIDS[id]?bandCaps(id):null;if(cap&&bandFit(s,c,id,cap,est))s.min=est();
  if(gTaper()){dzTaper(X);return s;}
  if(D.short||!BANDIDS[id]||dlWk(TODAY,c)||cbInfo(TODAY).low)return s;
  /* P-8: on a tired day no extras are added, unless the session would be under 60 min (the floor ranks first). */
  if(rdDay()===3&&s.min>=DURMIN)return s;
  var fill=dzFillList(X);
  var flo=X.flo=rdDay()===3?DURMIN:DURLO;
  dzRunFill(X,fill,!!cap);if(cap)dzRunFill(X,fill,false);
  /* A-025: what the fill made room for (now over 60 min) can now give way to the band too. */
  if(cap&&bandFit(s,c,id,cap,est))s.min=est();
  dzBack(X);
  dzEmphExtra(X);
  if(cap&&peakGuard(s,c,id,cap,est))s.min=est();
  /* A-093 (F-1): still under 60 min in the studio – the base fill in a fixed order that needs no favourites and no emphasis */
  if(cap&&s.min<flo&&LOC()==="g"&&baseFill(s,c,id,cap,flo))s.min=est();/*@basefill*/
  dzKcRound(X);
  if(FOC&&cap&&LOC()==="g")s.min=est();/* the estimate after peakGuard's refill (it can add work without reporting a cut) */
  dzFocusFloor(X);
  return s;}finally{KCF=kcf0;}}
/* A-093 (F-1, doctrine "60–90 min by design"): the base fill. Without favourites and without an emphasis block the under-60
   fill had nothing to add (Beginner Pull & push 52 min, Skill Trial 56 min). Fixed order, each step kept only if the session
   stays ≤ 90 min, every pattern keeps its band room over the 7 days (so its 7-day peak too) and nothing comes in twice
   (sesHas): 1 a round more in a main circuit whose patterns all have band room (up to its upper count), 2 the full Core
   Blitz while core has room, 3 Shoulder stability full (the compact form back, a round more up to 3, or the block itself),
   4 an arm and shoulder block of pattern-free work (lateral raises, curls, rear delts), 5 a round more for pure accessory
   work (up to 3). Nothing is trimmed afterwards, no note. Studio only: home sessions with little equipment may stay
   under 60 (A-013). peakGuard's refill uses the same steps. */
var FILBI={sh:81,arm:82};
function fillSteps(s,c,id,cap){var u=cap._u,loc=LOC();
  var vis=function(it){return !it.gone&&curVar(it,loc)>=0;};
  function room(p,n){var v=volSets(s,c,id);return FOFL||u[p]+v[p]+n<=(FOC?pkLim(p):vBand(p)[1]);}/* A-088: a focus day may fill up to the 7-day peak (A-026: the 60 min floor ranks above the band upper limit) */
  function put(b){var ci=-1;s.blocks.forEach(function(x,i){if(x.cool&&ci<0)ci=i;});if(ci<0)s.blocks.push(b);else s.blocks.splice(ci,0,b);return function(){var i=s.blocks.indexOf(b);if(i>=0)s.blocks.splice(i,1);};}
  /* pattern-free, available here (gym profile, Never, pain), nothing the session has, and no two of one function */
  function pick(list,n){var out=[];list.forEach(function(it){if(out.length>=n)return;var q=curVar(it,loc);if(q<0||itPat(it,q)||isNever(it.opts[q].n)||painHit(it.opts[q].n)||sesHas(s,it))return;
    var nm=it.opts[q].n,f=funOf(nm),pk=patKey(it.k||"");if(out.some(function(x){var y=x.opts[curVar(x,loc)].n;return y===nm||(f&&funOf(y)===f)||patKey(x.k||"")===pk;}))return;out.push(it);});return out;}
  return [
    function(){var b=s.blocks.filter(function(x){if(!x.rounds||x.lowb||x.legs||x.warm||x.cool||x.acc||x.sh||x.gx||x.skill||x.trial||x.mu||x.hsb||x.lng||x.add||x.fav||x.fil)return false;
        var its=x.items.filter(vis),n={};if(!its.length||rounds(x,c,id)>=(FOFL?Math.max(x.rounds[1],4):x.rounds[1]))return false;its.forEach(function(it){var p=itPat(it,curVar(it,loc));if(p)n[p]=(n[p]||0)+1;});
        var ps=Object.keys(n);return ps.length&&ps.every(function(p){return room(p,n[p]);});})[0];if(!b)return;
      var r0=b.rounds,t0=b.tr,r=rounds(b,c,id)+1;b.rounds=[r,r];delete b.tr;return function(){b.rounds=r0;if(t0!=null)b.tr=t0;else delete b.tr;};},
    function(){if(!s.ab||!s.ab.mini||(id==="CH"&&D.skills.mu)||!room("core",blitzSets({rounds:8})-blitzSets(s.ab)))return;var a={r:s.ab.rounds,m:s.ab.mini};s.ab.rounds=8;s.ab.mini=false;return function(){s.ab.rounds=a.r;s.ab.mini=a.m;};},
    function(){if(FOC==="l")return;var b=s.blocks.filter(function(x){return x.sh;})[0];
      if(b&&b.sh0){var o={i:b.items,r:b.rounds,n:b.info,f:b.sh0};if(b.sh0.items.some(function(it){return b.items.indexOf(it)<0&&vis(it)&&sesHas(s,it);}))return;b.items=o.f.items;b.info=o.f.info;b.rounds=[2,2];delete b.shm;delete b.sh0;
        return function(){b.items=o.i;b.rounds=o.r;b.info=o.n;b.shm=1;b.sh0=o.f;};}
      if(b){if(b.tr!=null||rounds(b,c,id)>=3||!b.items.some(vis))return;var r0=b.rounds,r=rounds(b,c,id)+1;b.rounds=[r,r];return function(){b.rounds=r0;};}
      var its=pick(SHOULDER(3,false).items.concat(SHOULDER(3,true).items.slice(0,1)),3);if(its.length<2)return;
      var nb=SHOULDER(3,false);nb.items=its;nb.fil="sh";nb.bi=FILBI.sh;return put(nb);},
    function(){if(FOC==="l")return;if(s.blocks.some(function(x){return x.fil==="arm"||x.name==="Arms & shoulders";}))return;var its=pick(UPPERX().filter(function(it){return /^(u_lat|u_cur|u_rd)$/.test(it.k);}),2);if(its.length<2)return;
      return put({acc:1,fil:"arm",bi:FILBI.arm,name:"Arms & shoulders",info:"Back to back · 60 s rest after the round",p:3,rest:60,rounds:[2,2],items:its});},
    function(){var b=s.blocks.filter(function(x){if(!(x.acc||x.sh)||!x.rounds||x.tr!=null||rounds(x,c,id)>=3)return false;var its=x.items.filter(vis);return its.length&&its.every(function(it){return !itPat(it,curVar(it,loc));});})[0];if(!b)return;
      var r0=b.rounds,r=rounds(b,c,id)+1;b.rounds=[r,r];return function(){b.rounds=r0;};}].concat(FOC==="l"?foLegSteps(s,c,id,cap,pick,put,room):[],FOC?foSteps(s,c,id,cap,room):[]);}
/* A-088: with a focus a few more steps of the same kind (each only while ≤ 90 min, patterns with band room): a round more for
   an accessory block (up to 3), one set more for a pattern-free single exercise (up to 3), a third exercise for the arm block
   (Upper body) */
function foSteps(s,c,id,cap,room){var loc=LOC(),vis=function(it){return !it.gone&&curVar(it,loc)>=0;};return [
  function(){var b=s.blocks.filter(function(x){if(!x.acc||!x.rounds||x.tr!=null||rounds(x,c,id)>=(FOFL?4:3))return false;var its=x.items.filter(vis),n={};if(!its.length)return false;its.forEach(function(it){var p=itPat(it,curVar(it,loc));if(p)n[p]=(n[p]||0)+1;});
      return Object.keys(n).every(function(p){return room(p,n[p]);});})[0];if(!b)return;var r0=b.rounds,r=rounds(b,c,id)+1;b.rounds=[r,r];return function(){b.rounds=r0;};},
  function(){var x=null;s.blocks.some(function(b){if(b.warm||b.cool||b.add||b.rounds||b.trial||b.skill||b.gx)return false;return b.items.some(function(it){if(vis(it)&&!it.f&&!it.iso&&!it.test&&!itPat(it,curVar(it,loc))&&setsOf(it,b,c,id)<3){x={b:b,it:it};return true;}});});if(!x)return;
    var t0=x.it.ts;x.it.ts=setsOf(x.it,x.b,c,id)+1;return function(){if(t0==null)delete x.it.ts;else x.it.ts=t0;};},
  function(){if(FOC!=="u")return;var b=s.blocks.filter(function(x){return x.fil==="arm";})[0];if(!b||b.items.length>=3)return;var add=UPPERX().filter(function(it){var q=curVar(it,loc);return it.k==="u_rd"&&q>=0&&!itPat(it,q)&&!isNever(it.opts[q].n)&&!painHit(it.opts[q].n)&&!sesHas(s,it);})[0];if(!add)return;
    b.items.push(add);return function(){var i=b.items.indexOf(add);if(i>=0)b.items.splice(i,1);};}];}
/* A-088: the Legs focus has no arm or shoulder work to fill with: 6 a block of pattern-free leg work (calves, abduction,
   adductors, shins), 7 glute and leg work of the emphasis list whose patterns keep band room (counted per round). */
var FOLBI={acc:83,glu:84};
function foLegSteps(s,c,id,cap,pick,put,room){return [
  function(){if(s.blocks.some(function(x){return x.fil==="leg";}))return;var its=pick(GLUTES().filter(function(it){return it.k==="g_ab";}).concat(KPOW().items.filter(function(it){return it.k==="kp_cop";}),LEGACC()),2);if(its.length<2)return;
    return put({acc:1,fil:"leg",bi:FOLBI.acc,name:"Calves & hips",info:"Back to back · 60 s rest after the round",p:3,rest:60,rounds:[2,2],items:its});},
  function(){if(s.blocks.some(function(x){return x.fil==="glu";}))return;var loc=LOC(),its=[];GLUTES().concat(GLUTEX()).forEach(function(it){if(its.length>=3)return;var q=curVar(it,loc),p=q<0?"":itPat(it,q);
      if(!p||isNever(it.opts[q].n)||painHit(it.opts[q].n)||sesHas(s,it)||its.some(function(x){return patKey(x.k)===patKey(it.k);})||!room(p,3*(1+its.filter(function(x){return itPat(x,curVar(x,loc))===p;}).length)))return;its.push(it);});if(!its.length)return;
    its.forEach(function(it){delete it.anc;});return put({fil:"glu",bi:FOLBI.glu,name:"Glutes & legs",info:"Exercises back to back · 90 s rest after the round",p:2,rest:90,rounds:[3,3],items:its});}];}
function LEGACC(){return [P("c_calf",12,15,"reps","",["Standing calf raises|g|w","Single-leg calf raises on a step"],"more weight","3"),P("c_tib",15,25,"reps","Shin muscle: back against a wall, pull the toes up",["Wall tibialis raises","Weighted tibialis raises||w"],"heels further from the wall","3")];}
function baseFill(s,c,id,cap,flo){var st=fillSteps(s,c,id,cap),ch=false,est=function(){return estMin(s,c,id);};
  for(var g=0;g<6&&est()<flo;g++){var any=false;for(var j=0;j<st.length&&est()<flo;j++){var un=st[j]();if(!un)continue;if(est()>DURMAX)un();else{any=true;ch=true;}}if(!any)break;}
  return ch;}
/* Skill Trial (P-3): test items for the goal and the active skills (values go into the profile and the log's tv), with a
   lower/glute emphasis also a lower-body test: max clean reps of the anchor exercise at its working weight (tv.lb). */
/* Beginners without a pull-up (A-024) test a fitting earlier stage instead of "0 reps": a dead hang in seconds (into the
   profile's hang) while it is under 30 s, then a slow negative pull-up in seconds (only into tv.neg, like the lower-body test). */
function pullTest(){if((D.profile.pull||0)>0)return T("pull","reps",["Clean pull-ups"]);
  if((D.profile.hang||0)<30){var t=T("hang","s",["Dead hang"]);t.c="Hang from the bar, arms straight, shoulders active. Stop when the grip opens.";t.pre=1;return t;}
  return {test:"neg",tvo:1,pre:1,unit:"s",opts:[{n:"Negative pull-ups",req:"",w:false}],c:"Jump to the top, chin over the bar, lower as slowly as you can. Count the seconds until the arms are straight."};}
function trialItems(){var sk=D.skills,g=D.goal&&GOALS[D.goal.k]?D.goal.k:"",out=[pullTest()];
  if(sk.mu||g==="mu"){out.push(T("expl","reps",["Explosive chest-to-bar pull-ups"]));out.push(T("mu","reps",["Clean muscle-ups"]));}
  if(sk.hs||g==="hs"){out.push(T("hsw","s",["Chest-to-wall handstand"]));out.push(T("hsf","s",["Freestanding handstand"]));}
  if(sk.ls||g==="ls"){out.push(lsKey()==="lsit"?T("lsit","s",["Straight-leg L-sit hold"]):T("tuck","s",["Tuck L-sit hold"]));}
  if(g==="dips")out.push(T("dips","reps",["Dips"]));if(g==="push")out.push(T("push","reps",["Push-ups"]));
  var lb=lbTest();if(lb)out.push(lb);return out;}
function lbTest(){var e=emph();if(e!=="lower"&&e!=="glutes")return null;var key=(ANCH[e].KC||[])[0],src=(e==="lower"?GLUTES():GLUTEX()).filter(function(it){return it.k===key;})[0];if(!src)return null;
  var v=curVar(src,LOC());if(v<0)return null;var o=src.opts[v],st=D.ex[src.k+"#"+v],w=o.w&&st?st.w:0;
  return {test:lbSer(v),tvo:1,unit:"reps",lw:w,lk:src.k+"#"+v,opts:[{n:o.n,req:o.req,w:false}],c:"Max clean reps"+(w?" with your working weight "+fmtKg(w)+" kg":" at your working weight")+". Stop when the form breaks."};}
/* I-53: the lower-body trial is one series per variant of its exercise (its weight store <key>#<v>): variant 0 stays "lb"
   (old entries keep it), variant n is "lb"+LBV[n] (e.g. machine "lbb", home dumbbell "lbd"). A trial at another variant is
   another measurement, so last trial, record and progress compare like with like. Letters only (cleanImport tv keys). */
var LBV="abcdefghij";function lbSer(v){return v>0&&v<LBV.length?"lb"+LBV[v]:"lb";}function isLb(k){return k==="lb"||/^lb[a-j]$/.test(k);}
function lastTv(k){for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.tv&&l.tv[k]!=null)return l.tv[k];}return null;}
/* A-033 (M-5): blocks 2–4 of the Skill Trial follow skills and level. Lever, planche and dragon-flag work only with the front
   lever / planche skill (the back lever goes with the front lever); without any skill the trial brings the "Pull & push"
   circuit plus one core block; at level 0 every item starts with its easy variant (it.lv). */
function trialBlocks(L){var sk=D.skills,fl=!!sk.fl,pl=!!sk.pl,any=["hs","mu","ls","fl","pl"].some(function(k){return sk[k];});
  function ez(it){it.lv=[1,0];return it;}
  /* A-060: a third form, never the default (lv picks 0 or 1), so the core finishers of blocks 2–4 can differ (planDedup). */
  function core(cue){return ez(F("5",cue,fl?["Negative Dragon Flags","Lying leg lowers (easier)","Reverse crunches"]:["Lying leg lowers","Bent-knee leg lowers (easier)","Reverse crunches"]));}
  if(!any)return [{name:"Core",info:"60 s rest between exercises",p:1,rest:60,items:[ez(F("3 × 30 s","Lower back on the floor, ribs down",["Hollow body hold","Dead bug (easier)"])),ez(F("3 × 8 each side","Straight line from head to heels",["Side plank","Side plank on knees (easier)"])),ez(F("3 × 10","5 s lowering, lower back stays down",["Lying leg lowers","Bent-knee leg lowers (easier)"]))]}];
  var b2=[ez(FL(F("30","",["Push-ups","Knee push-ups (easier)"]),"push",3)),core("5 s lowering")],b3=[FL(F("30","",["Bodyweight Rows","Cable row"]),"pull",3),core("")],b4=[ez(FL(F("30","",["Jumping Squats","Bodyweight squats (easier)"]),"legs",3)),core("")];
  b2.unshift(fl?ez(F("60 s accumulated","",["Tuck Front Lever","Straight-arm pulldown hold"])):F("60 s accumulated","Arms straight, pull the bar to the thighs and hold",["Straight-arm pulldown hold","Band straight-arm pulldown hold|b"]));
  b3.unshift(pl?ez(F("60 s accumulated","",["Tuck planche on parallettes","Planche lean (easier)"])):ez(F("60 s accumulated","Lower back on the floor, ribs down",["Hollow body hold","Dead bug (easier)"])));
  b4.unshift(fl?ez(F("60 s accumulated","",["Tuck Back Lever","Reverse hyperextension hold"])):F("60 s accumulated","",["Reverse hyperextension hold","Superman hold"]));
  return [{name:"Block 2",info:"60 s rest between exercises",p:1,rest:60,items:b2},{name:"Block 3",info:"60 s rest",p:2,rest:60,items:b3},{name:"Block 4",info:"60 s rest",p:2,rest:60,jump:1,items:b4}];}
/* A-033 (M-6 and the kick rule): a Skill Trial the day after a hard other activity carries only the emphasis anchor with 2
   sets; after a hard other activity and the day before kickboxing (also the 16-day fallback) it has no jump block, and on the
   day before kickboxing every Romanian deadlift has at most 2 sets. */
function trialDay(s,c){var oa=hist(TODAY).oaY,kt=isKick(addD(TODAY,1));if(!oa&&!kt)return;
  /* the jump block loses its jumps (its hold and core work stay, so the trial keeps its time) */
  if(oa||kt)s.blocks.forEach(function(b){if(b.jump){b.items=b.items.filter(function(it){return it.fp!=="legs";});b.jump=0;b.nojump=1;}});
  if(oa)s.blocks.forEach(function(b){if(!b.lowb)return;var a=b.items.filter(function(it){return it.anc;});if(a.length)b.items=a.slice(0,1);b.items.forEach(function(it){it.ts=2;});b.more=[];b.oa=1;});
  if(kt)s.blocks.forEach(function(b){if(b.warm||b.cool)return;b.items.forEach(function(it){var v=curVar(it,LOC());if(v>=0&&it.k&&/romanian deadlift/i.test(it.opts[v].n)){var n=setsOf(it,b,c,"CH");if(n>2)it.ts=2;}});});}
