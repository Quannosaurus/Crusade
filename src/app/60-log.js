/* ================= Actions ================= */
function findItem(id){
  var p=id.split("-"),c=ctx(TODAY);
  if(p[0]==="abs") return ABS[+p[1]].items[+p[2]];
  if(p[0]==="KI") return [KM_PRE,KMPOST()][+p[1]].items[+p[2]];
  var bi=+p[1]; if(bi===ADDBI){var ab=S(p[0],c).blocks.filter(function(b){return b.add;})[0];return ab?ab.items[+p[2]]:null;}
  if(bi>=90){var ks=Object.keys(REHAB);return REHAB[ks[bi-90]].items[+p[2]];}
  return S(p[0],c).blocks[bi].items[+p[2]];
}
function addLog(o){if(D.pause&&!WK.sim&&!o.sim&&!o.bl&&isTrain(o))pauseEnd(o.d>TODAY?o.d:TODAY);var L=D.logs,z=L.length?L[L.length-1].d:"";L.push(o);
  /* A-038: an entry at or after the newest one keeps the list sorted (same order as the stable sort), only others sort. */
  if(o.d<z)L.sort(function(a,b){return a.d<b.d?-1:(a.d>b.d?1:0);});}
/* keep (A-021): logging a run or kickboxing keeps today's training progress and additions, so both can be done on one day. */
function finish(dy,keep){LV.fin=thKey()==="love"?TODAY:"";var tl=TH().toast;D._toast=D._toastX||(thKey()==='love'?tl[D.logs.length%tl.length]:pickNR(tl,D.logs.length,thKey().length+7));D._toastX="";dy.fin={};dy.run=null;delete dy.xr;
  if(keep){var rx=/^(rc|KI)-/;Object.keys(dy.done).forEach(function(k){if(rx.test(k))delete dy.done[k];});["inp","skip"].forEach(function(f){Object.keys(dy[f]).forEach(function(k){if(rx.test(k))delete dy[f][k];});});}
  else{dy.open={};dy.pick=null;delete dy.add;Object.keys(dy.done).forEach(function(k){if(k.indexOf("m-")!==0)delete dy.done[k];});dy.inp={};dy.skip={};}
  D.tab="start";save();render();window.scrollTo(0,0);}
function needRpe(dy){if(!dy.fin.rpe){dy.fin.err="Please choose how hard it was.";save();render();return true;}dy.fin.err="";return false;}
var PATP={"Clean pull-ups":"pull","Pull-ups":"pull","Parallel bar dips":"dips","Dips":"dips","Push-ups":"push","Explosive chest-to-bar pull-ups":"expl","Clean muscle-ups":"mu"};
/* I-43: per-set values (reps or seconds), at most 12 sets, 0–999, one decimal. */
function setsArr(a){return Array.isArray(a)?a.slice(0,12).map(function(x){return typeof x==="number"||(typeof x==="string"&&x.trim()!=="")?+x:NaN;}).filter(function(x){return isFinite(x)&&x>=0&&x<=999;}).map(function(x){return Math.round(x*10)/10;}):[];}
/* "last: 6 · 6 · 5 reps × 20 kg" when the sets are known, else the weakest set as before ("6 reps × 20 kg").
   Holds read their seconds from the newest log that carries them. */
function lastTxt(it,v,lx){var kg=function(w){return w?" × "+fmtKg(w)+" kg":"";};
  if(it.iso&&!it.test){for(var i=D.logs.length-1,i0=Math.max(0,i-200);i>=i0;i--){var e=D.logs[i].exs;if(e&&own(e,"iso:"+it.iso)&&e["iso:"+it.iso].length)return e["iso:"+it.iso].join(" · ")+" s";}return "";}
  if(!lx||!lx.r)return "";
  return (lx.s&&lx.s.length>1?lx.s.join(" · "):lx.r)+" "+it.unit+kg(lx.w);}
/* A-105: saveTrain in named steps. X carries what the steps share: the arrays and objects the old function filled
   (wts, exl, tv, prs, addN, vsA, exs, wsL, isoDone) are the same objects as before, the two counters are fields (nSets, lgN).
   The steps run in the order of the old function. */
function stBegin(dy){
  var loc=LOC(),kit=loc==="m",cbk=cbInfo(TODAY).low,c=ctx(TODAY),id=trainId(dy).id,s=S(id,c),f=dy.fin,wts=[],hold=f.rpe>=10,isoDone={},exl={},tv={},prs=[];
  var addN=[],vsA=vsZero(),nSets=0,exs={},wsL={},lgN=0,tgL=!!((s.tg&&dy.tg)||(dy.tgs&&dy.tgs===id&&tgOn()));
  return {dy:dy,loc:loc,kit:kit,cbk:cbk,c:c,id:id,s:s,f:f,wts:wts,hold:hold,isoDone:isoDone,exl:exl,tv:tv,prs:prs,addN:addN,vsA:vsA,nSets:nSets,exs:exs,wsL:wsL,lgN:lgN,tgL:tgL};
}
function stRec(X,key,r,w,nm){var exl=X.exl,prs=X.prs;exl[key]=[r,w||0];var sc=(w||0)*1000+r,b=D.pr[key];if(b&&sc>b.sc)prs.push(nm+": "+r+(w?" × "+fmtKg(w)+" kg":""));if(!b||sc>b.sc)D.pr[key]={sc:sc,r:r,w:w||0,d:TODAY,n:nm};}
function stBlocks(X){X.s.blocks.forEach(function(b,bi0){ if(D.short&&b.p>1) return; var bi=b.bi!=null?b.bi:bi0; b.items.forEach(function(it,ii){ stItem(X,b,bi,it,ii); });});}
/* one item of the session: skipped, a hold, a test, a fixed item or a lift */
function stItem(X,b,bi,it,ii){var dy=X.dy,id=X.id,loc=X.loc,c=X.c;
    var iid=id+"-"+bi+"-"+ii, v=curVar(it,loc); if(v<0||dy.skip[iid]||painHit(it.opts[v].n)) return;
    if(it.add&&(dy.done[iid]||((dy.inp[iid]||{}).s||[]).some(function(x){return num(x)!==null;})))X.addN.push(it.opts[v].n);
    var inp=dy.inp[iid]||{}, sets=(inp.s||[]).map(num).filter(function(x){return x!==null&&x>=0;});
    if(!it.f)X.nSets+=sets.length||(dy.done[iid]&&!it.iso&&!it.test?setsOf(it,b,c,id):0);
    if(it.iso){ stIso(X,it,v,iid,sets); return; }
    if(it.test){ stTest(X,it,sets); return; }
    if(it.f){ if(fPat(it)&&dy.done[iid]) X.vsA[it.fp]=Math.min(60,X.vsA[it.fp]+(it.fv||1)); return; }
    stLift(X,b,iid,it,v,inp,sets);
}
function stIso(X,it,v,iid,sets){var dy=X.dy,hold=X.hold,isoDone=X.isoDone,exs=X.exs;
    if(isoDone[it.iso]) return; var cur=D.profile[it.iso],q=isoQ(it.iso,cur);
      if(sets.length){ isoDone[it.iso]=1; exs["iso:"+it.iso]=setsArr(sets); var mn=Math.min.apply(null,sets),mx=Math.max.apply(null,sets);
        if(sets.length>=q.n&&mn>=q.h) D.profile[it.iso]=Math.min(it.iso==="hsf"?300:120,Math.max(cur,mx)+2);
        else if(mn<q.h*0.75) D.profile[it.iso]=Math.max(Math.round(mx),Math.max(3,cur-2));
        if(mx>D.profile[it.iso]) D.profile[it.iso]=mx; stRec(X,"iso:"+it.iso,mx,0,it.opts[v].n+" (s)"); }
      else if(dy.done[iid]&&!hold){ isoDone[it.iso]=1; D.profile[it.iso]=cur+1; }
}
function stTest(X,it,sets){var tv=X.tv; if(sets.length){ if(!it.tvo)D.profile[it.test]=sets[0]; tv[it.test]=sets[0]; stRec(X,"test:"+it.test,sets[0],it.lw||0,it.opts[0].n); }}
/* a lift with progression: weights per set, stall, store, log fields */
function stLift(X,b,iid,it,v,inp,sets){var dy=X.dy,id=X.id,c=X.c,kit=X.kit,cbk=X.cbk,hold=X.hold,exs=X.exs,wsL=X.wsL,vsA=X.vsA,wts=X.wts,tv=X.tv;
    var g=target(it,v), r, w=num(inp.w), all=sets;
    if(barEx(it,v)){var bt=barTot(inp,it.opts[v].n);if(bt!==null)w=bt;var bb=num(inp.bar);if(bb!==null&&bb>=0&&bb<=60){D.bar=D.bar||{};D.bar[it.opts[v].n]=bb;}}
    /* A-090: weight per set – one weight per entered set (aligned with sets); only mixed weights go into l.ws */
    var psA=null,psL=null;if(inp.pw&&wOn(it,v)){psA=[];psL=[];(inp.s||[]).forEach(function(x,i){x=num(x);if(x!==null&&x>=0){var wi=psSetW(it,v,inp,g,i);psA.push(wi);if(x<=999)psL.push(wi);}});if(!psA.length)psA=psL=null;}
    var psMix=!!(psL&&psL.length&&!psSame(psL)),psW=psA;
    /* A-061 (I-50): with a merged trial, set 1 is the test; progression, best set, record and goal check use the working sets */
    if(it.tsv&&sets.length>1){sets=sets.slice(1);if(psA)psW=psA.slice(1);}
    if(psW&&psW.length===sets.length){if(psSame(psW))w=psW[0];else{var pwk=psWork(sets,psW);w=pwk.w;sets=pwk.ix.map(function(i){return sets[i];});}}
    if(sets.length) r=Math.min.apply(null,sets); else if(dy.done[iid]) r=g.r; else return;
    if(w===null) w=g.w||0;
    var pv=D.ex[it.k+"#"+v],stall=(pv&&!pv.hold&&r<=pv.r&&(w||0)<=(pv.w||0))?(pv.stall||0)+1:0;if(holdOn("str"))stall=pv?(pv.stall||0):0;
    /* P-5: after three stalls the target steps back (10 % or 2 reps); that session starts the rebuild. */
    if(pv&&(pv.stall||0)>=3)stall=0;
    /* A-051: a planned lower target (return after a rest, new block range, pause step back) is no stall. */
    if(g.ret||g.rng||g.back)stall=pv?(pv.stall||0):0;
    /* The top of a bodyweight range is no stall: the next step is a harder variation, not a smaller target. */
    if(r>=it.hi&&!(wOn(it,v)&&w))stall=0;
    var ptn=itPat(it,v);if(ptn)vsA[ptn]=Math.min(60,vsA[ptn]+(all.length||setsOf(it,b,c,id)));if(ptn==="legs"||ptn==="hinge")X.lgN+=all.length||setsOf(it,b,c,id);
    /* A-086: a studio replacement (it.gyx) counts like a Field kit day for the pattern of the replaced exercise too */
    var kx=kit||!!it.gyx;if(kx){D.kitD=D.kitD||{};D.kitD[patKey(it.k)]=TODAY;if(it.gyk&&/^[a-z0-9_]{1,40}$/.test(patKey(it.gyk)))D.kitD[patKey(it.gyk)]=TODAY;}
    /* Field kit days never downgrade a shared variant and never count towards a stall (A-019 addendum). */
    if(kx&&pv&&((w||0)<(pv.w||0)||((w||0)===(pv.w||0)&&r<=pv.r))) {D.ex[it.k+"#"+v]={r:pv.r,w:pv.w,d:TODAY,hold:false,n:it.opts[v].n,stall:pv.stall||0};if(pv.s)D.ex[it.k+"#"+v].s=pv.s;if(pv.lad)D.ex[it.k+"#"+v].lad=pv.lad;}
    else {D.ex[it.k+"#"+v]={r:r,w:w,d:TODAY,hold:hold,n:it.opts[v].n,stall:kx||cbk?(pv&&pv.stall||0):stall};if(sets.length)D.ex[it.k+"#"+v].s=setsArr(sets);if(pv&&pv.lad)D.ex[it.k+"#"+v].lad=pv.lad;}
    /* I-43: every set's reps/seconds go into the log additively (l.exs[key]); progression and stall still use the weakest set. */
    if(all.length)exs[it.k+"#"+v]=setsArr(all);if(psMix&&all.length)wsL[it.k+"#"+v]=psL;
    if((it.k==="fl_h"||it.k==="pl_h")&&v<=4&&r>=it.lo){var pk=it.k==="fl_h"?"flSt":"plSt";if(v>D.profile[pk])D.profile[pk]=v;}
    /* Re-rating from logs (P-3): a clean set of a pattern variant above the status raises it, never lowers it. */
    var pk=PATP[it.opts[v].n];if(pk&&!(w>0)&&all.length){var mxs=Math.max.apply(null,all);if(mxs>(D.profile[pk]||0))D.profile[pk]=mxs;}
    if(wOn(it,v)&&w) wts.push(it.opts[v].n+" "+(psMix?psTxt(psL):fmtKg(w)+" kg")+" × "+r);
    if(sets.length) stRec(X,it.k+"#"+v,Math.max.apply(null,sets),w,it.opts[v].n);
    /* A-060: a test merged into this slot (planDedup) takes set 1 as the trial value; it counts for test and goal. */
    if(it.tsv&&all.length){var t1=it.tsv.t;if(!it.tsv.tvo)D.profile[t1]=all[0];tv[t1]=all[0];stRec(X,"test:"+t1,all[0],((isLb(t1)||t1==="lbx")&&w)||0,it.tsv.n+(t1==="lbx"?" (trial set)":""));}
}
/* the Core Blitz of the session: the next group, and its sets for the core pattern; returns whether it was done */
function stAbs(X){var dy=X.dy,id=X.id,s=X.s,vsA=X.vsA;
  var absDone=!!dy.done["abs-T"],abf=absFor(id); if(absDone&&abf) D.abs=(abf.i+1)%ABS.length; if(absDone&&s.ab) vsA.core=Math.min(60,vsA.core+blitzSets(s.ab));
  return absDone;
}
/* the skills the session trained (a skill block replaced for the studio counts for nothing) */
function stSkills(X){var s=X.s;
  var skl=[];s.blocks.forEach(function(b){if(D.short&&b.p>1)return;if(b.items.some(function(it){return it.gsk||it.gyt;}))return;/* A-086: a skill block replaced for the studio is no skill progress */if(b.skill&&skl.indexOf(b.skill)<0)skl.push(b.skill);if(b.mu&&skl.indexOf("mu")<0)skl.push("mu");});
  return skl;
}
/* the log entry: what was done, skills, tests that waited for gear, focus, Express area, readiness; returns the entry */
function stEntry(X,absDone,skl){var dy=X.dy,id=X.id,s=X.s,c=X.c,f=X.f,vsA=X.vsA,wts=X.wts,exl=X.exl,tv=X.tv,prs=X.prs,exs=X.exs,wsL=X.wsL,lgN=X.lgN,cbk=X.cbk,tgL=X.tgL;
  var lgo={d:TODAY,id:id,t:NAMES[id],min:s.min||0,vs:vsA,vm:VMAP,lg:(s.tg?lgN:legSets(s,c,id))>=6?1:0,rpe:f.rpe,note:(f.note||"").slice(0,300),abs:absDone?1:0,sum:wts.slice(0,4).join(", "),sk:skl,ex:exl,tv:tv,pr:prs.length};if(Object.keys(exs).length)lgo.exs=exs;if(Object.keys(wsL).length)lgo.ws=wsL;if(cbk)lgo.cb=1;if(tgL)lgo.tg=1;if(id==="CH"||id==="TE"){var gw=[];s.blocks.forEach(function(b){if(D.short&&b.p>1)return;b.items.forEach(function(it){if(it.gyt){var f=tFam(it.test);if(gw.indexOf(f)<0)gw.push(f);}});});if(gw.length)lgo.gw=gw;}/* A-092: the tests that waited for their gear */var fo1=trainId(dy).fo;if(fo1){lgo.fo=fo1;delete dy.fo;}/* A-088: the focus of an own choice */if(id==="EX"&&own(EXA,dy.ex)){lgo.xa=dy.ex;lgo.lg=dy.ex!=="u"?1:0;}/* A-081: lower and full count as a leg session, upper not */var rd0=rdDay();if(rd0&&id!=="EX")lgo.rd=rd0;addLog(lgo);if(id==="EX")delete dy.ex;
  return lgo;
}
/* Keep as favourite? Asked once per added exercise, on the Today page after logging. */
function stFavAsk(X){var addN=X.addN;
  var fa=D.favAsk||[];addN.forEach(function(n){if((D.fav||[]).indexOf(n)<0&&fa.indexOf(n)<0){fa.push(n);(D.favQ=D.favQ||[]).push(n);}});if(addN.length)D.favAsk=fa.slice(-200);
}
function saveTrain(){
  var dy=day(); if(needRpe(dy)) return; var L0=[lvUp(),lvLo()];
  var X=stBegin(dy),id=X.id,s=X.s,prs=X.prs;
  stBlocks(X);
  var absDone=stAbs(X),skl=stSkills(X);
  var rk0=rankOf(xpTotal());
  var lgo=stEntry(X,absDone,skl);
  stFavAsk(X);
  D._fin={n:NAMES[id],min:s.min||0,sets:X.nSets,pr:prs.slice(0,2)};
  afterLog(rk0,prs,lgo); var L1=[lvUp(),lvLo()],lu=[];if(L1[0]>L0[0])lu.push("Upper "+LVN[L1[0]]);if(L1[1]>L0[1])lu.push("Lower "+LVN[L1[1]]);if(lu.length&&!holdOn("str"))D._toastX=(D._toastX?D._toastX+" ":"")+"Level up: "+lu.join(" · ")+"."; finish(dy);
}
/* Log a past day (A-021): a training, run or kickboxing for one of the last 14 days ("bl":1, no exercise values).
   A training gets its leg flag and skills from the session as planned for that day (simulated like the week preview,
   without kit or additions); its movement patterns count for the pause rule via kitD, records and targets stay as they
   are. A run updates run records. Stats, leg frequency and recommendations read the log, so they follow at once. */
var BLMAX=14;
function blDays(){var a=[];for(var i=1;i<=BLMAX;i++)a.push(addD(TODAY,-i));return a;}
var BLIDS=["KA","KB","KC","CH","SK","HO","HK","RS","DL","TE"];
function saveBacklog(){var g=function(x){var e=document.getElementById(x);return e?e.value:"";};
  var d=g("bl_d"),id=g("bl_id"),rp=+g("bl_rpe"),o,prs=[],rk0=rankOf(xpTotal());
  if(blDays().indexOf(d)<0||!(BLIDS.indexOf(id)>=0||own(RUNT,id)||id==="KI"||(id==="OA"&&D.opt&&D.opt.oa))){D._blErr="Please pick a day and what you did.";return false;}
  if([4,6,8,10].indexOf(rp)<0){D._blErr="Please choose how hard it was.";return false;}
  o={d:d,id:id,t:NAMES[id],rpe:rp,note:(g("bl_note")||"").slice(0,300),bl:1};
  if(id==="KI"||id==="OA"){o.min=durOf(g("bl_min"),MINEST[id]);if(id==="OA")o.t=String(g("bl_oa")||"").trim().slice(0,40)||NAMES.OA;}
  else if(isRun(o)){var km=lim(g("bl_km"),KMMAX),mn=lim(msIn(g("bl_min"),g("bl_sec")),MINMAX);o.km=km?Math.round(km*100)/100:0;o.min=mn?Math.round(mn*1000)/1000:0;
    if(o.km&&o.min){runTimes(o.km,o.min,d);var pc=o.min/o.km,b=D.pr["run:pace5"],bl=D.pr["run:long"];if(o.km>=5&&(!b||pc<b.p)){if(b)prs.push("Fastest 5 km+ pace: "+pace(o));D.pr["run:pace5"]={p:pc,d:d};}
      if(!bl||o.km>bl.km){if(bl)prs.push("Longest run: "+fmtKg(Math.round(o.km*10)/10)+" km");D.pr["run:long"]={km:o.km,d:d};}}}
  else if(id!=="KI"){var T0=TODAY,sim=WK.sim;
    try{TODAY=d;WK.sim=true;updNames();o.t=NAMES[id];var c=ctx(d),ss=S(id,c),sk=[];D.kitD=D.kitD||{};
      ss.blocks.forEach(function(bk){if(D.short&&bk.p>1)return;if(bk.skill&&sk.indexOf(bk.skill)<0)sk.push(bk.skill);if(bk.mu&&sk.indexOf("mu")<0)sk.push("mu");
        if(bk.warm||bk.cool)return;bk.items.forEach(function(it){if(it.f||it.iso||it.test||!it.k||curVar(it,D.loc)<0)return;var pk=patKey(it.k);if(!D.kitD[pk]||D.kitD[pk]<d)D.kitD[pk]=d;});});
      o.lg=legSets(ss,c,id)>=6?1:0;o.sk=sk;}
    finally{TODAY=T0;WK.sim=sim;updNames();}}
  addLog(o);afterLog(rk0,prs);D._bl=false;D._blErr="";D._blOk="Logged for "+dLab(d)+": "+o.t+"."+(D._toastX?" "+D._toastX:"");D._toastX="";save();render();return true;}
function blHTML(){
  if(!D._bl) return '<button type="button" class="b wide" data-a="blopen">+ '+esc(W("backlog"))+'</button>'+(D._blOk?'<p class="muted" role="status">'+esc(D._blOk)+'</p>':'');
  var opt=function(v,t,sel){return '<option value="'+v+'"'+(sel?" selected":"")+'>'+esc(t)+'</option>';};
  return '<div class="edit" id="blf"><p class="q">'+esc(W("backlog"))+'</p><p class="muted">Up to '+BLMAX+' days back. It counts for your stats, leg days, rest rules and recommendations.</p><div class="grid2">'+
    '<label for="bl_d">Day</label><select id="bl_d">'+blDays().map(function(x,i){return opt(x,WDN[pd(x).getDay()]+" "+dLab(x)+" · "+(i===0?"yesterday":(i+1)+" days ago"),i===0);}).join("")+'</select>'+
    '<label for="bl_id">What</label><select id="bl_id"><optgroup label="Training">'+BLIDS.map(function(k){return opt(k,NAMES[k],k===(D.loc==="h"?"HO":"KA"));}).join("")+'</optgroup><optgroup label="Running">'+["RE","RI","RH"].map(function(k){return opt(k,NAMES[k]);}).join("")+'</optgroup><optgroup label="Class">'+opt("KI",NAMES.KI)+'</optgroup>'+(D.opt&&D.opt.oa?'<optgroup label="Other">'+opt("OA",NAMES.OA)+'</optgroup>':'')+'</select>'+
    '<label for="bl_rpe">How hard</label><select id="bl_rpe">'+[[0,"Choose"],[4,"Easy"],[6,"Fine"],[8,"Hard"],[10,"At the limit"]].map(function(x){return opt(x[0],x[1]);}).join("")+'</select>'+
    '<label for="bl_km">Run: km</label><input type="number" id="bl_km" step="0.01" inputmode="decimal"><label for="bl_min">Time</label><span class="ms"><input type="number" id="bl_min" step="1" min="0" inputmode="numeric" aria-label="Minutes" placeholder="min"><span>:</span><input type="number" id="bl_sec" step="1" min="0" max="59" inputmode="numeric" aria-label="Seconds (run)" placeholder="s"></span>'+(D.opt&&D.opt.oa?'<label for="bl_oa">Activity name</label><input type="text" id="bl_oa" maxlength="40" placeholder="e.g. Hiking">':'')+
    '</div><label class="lab" for="bl_note">Note (optional)</label><textarea id="bl_note"></textarea><div class="row"><button type="button" class="b" data-a="blopen">Cancel</button><button type="button" class="b red" data-a="blsave">Save entry</button></div>'+(D._blErr?'<p class="warn" role="alert">'+esc(D._blErr)+'</p>':'')+'</div>';}
/* Time goals (P-1): best time over at least 5 / 10 km, scaled to the distance by the run's pace. */
function runTimes(km,mn,d){[5,10].forEach(function(x){if(km>=x&&mn>0){var t=Math.round(mn/km*x*10)/10,b=D.pr["run:t"+x];if(!b||t<b.min)D.pr["run:t"+x]={min:t,d:d};}});}
function saveRun(){
  var dy=day(); if(needRpe(dy)) return; var rk0=rankOf(xpTotal()),nl=D.logs.length;
  var f=dy.fin,id=dy.run||runRec().id,km=lim(f.km,KMMAX),mn=lim(f.min,MINMAX);
  /* A-044: the long run grows in the build season (+10 %) and a little in the base season (+0.5 km), holds in tempo and
     hold; its cap is 30 % of the 4-week mean (longCap, A-053), not a fixed number; an existing longer run is not cut */
  var rph=holdOn("run")?"hold":runPh(TODAY),lc=longCap(TODAY);
  if(id==="RH"&&longMode()&&!(gRun()&&gTaper(TODAY))){if(f.rpe<=4&&(rph==="build"||rph==="base")&&D.runKm<lc)D.runKm=Math.min(lc,rph==="build"?Math.max(D.runKm+0.5,Math.round(D.runKm*1.1*2)/2):D.runKm+0.5);
    else if(f.rpe<=7&&rph==="build"&&D.runKm<lc)D.runKm=Math.min(lc,D.runKm+0.5);/* A-053: "Fine" still grows a little in the build season */
    else if(f.rpe>=10)D.runKm=Math.max(5,D.runKm-0.5);}
  else if(id==="RH"){ if(f.rpe<=4&&rph!=="hold"&&D.runKm<HARDMAX) D.runKm=Math.min(HARDMAX,D.runKm+0.5); else if(f.rpe>=10) D.runKm=Math.max(5,D.runKm-0.5); }
  if(id==="RI"&&riForm(TODAY)==="i3"&&rph!=="hold"){ if(f.rpe<=6) D.runI=Math.min(8,D.runI+1); else if(f.rpe>=10) D.runI=Math.max(3,D.runI-1); }
  var prs=[];if(km&&mn){var pc=mn/km,b=D.pr["run:pace5"];if(km>=5){if(b&&pc<b.p)prs.push("Fastest 5 km+ pace: "+pace({km:km,min:mn}));if(!b||pc<b.p)D.pr["run:pace5"]={p:pc,d:TODAY};}
    runTimes(km,mn,TODAY);var bl=D.pr["run:long"];if(bl&&km>bl.km)prs.push("Longest run: "+fmtKg(Math.round(km*10)/10)+" km");if(!bl||km>bl.km)D.pr["run:long"]={km:km,d:TODAY};}
  var rlo={d:TODAY,id:id,t:NAMES[id],rpe:f.rpe,note:(f.note||"").slice(0,300),km:km===null?0:Math.round(km*100)/100,min:mn===null?0:Math.round(mn*1000)/1000,pr:prs.length};addLog(rlo);/* A-083: to the second like the edit and past-day forms (27:10 → 27.167, shown 27:10) */
  afterLog(rk0,prs,rlo); finish(dy,true);
}
function parseTrack(txt){
  var x=new DOMParser().parseFromString(txt,"application/xml"),m=0,sec=0,i;
  var laps=x.getElementsByTagName("Lap");
  if(laps.length){ for(i=0;i<laps.length;i++){ var ch=laps[i].children; for(var j=0;j<ch.length;j++){ if(ch[j].tagName==="DistanceMeters") m+=parseFloat(ch[j].textContent)||0; if(ch[j].tagName==="TotalTimeSeconds") sec+=parseFloat(ch[j].textContent)||0; } } }
  else { var pts=x.getElementsByTagName("trkpt"),prev=null,t0=null,t1=null;
    for(i=0;i<pts.length;i++){ var la=parseFloat(pts[i].getAttribute("lat"))*Math.PI/180,lo=parseFloat(pts[i].getAttribute("lon"))*Math.PI/180,tm=pts[i].getElementsByTagName("time")[0];
      if(prev){var a=Math.pow(Math.sin((la-prev[0])/2),2)+Math.cos(la)*Math.cos(prev[0])*Math.pow(Math.sin((lo-prev[1])/2),2);m+=2*6371000*Math.asin(Math.sqrt(a));}
      prev=[la,lo]; if(tm){var t=Date.parse(tm.textContent); if(!isNaN(t)){ if(t0===null)t0=t; t1=t; }} }
    if(t0!==null) sec=(t1-t0)/1000; }
  if(!(m>0)) return null;
  /* A-085: the time to the second like every other way in (A-083): decimal minutes with 3 places, 27:10 → 27.167 */
  return {km:Math.round(m/10)/100,min:Math.round(sec/60*1000)/1000};
}
