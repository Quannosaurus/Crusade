/* ================= Rendering ================= */
var app=document.getElementById("app"), rendering=false, TB=null;
var TABS=[["start","Today"],["verlauf","Chronicle"],["stand","Status"],["mehr","More"]];
function tabs(){return TABS.map(function(t){return t[0]==="verlauf"?[t[0],W("chron")]:t;});}
function back(){return '<button type="button" class="lnk bk" data-tab="start">← Today</button>';}
/* A-029 (U2): the hero shows name and length; the "last done …" part of a reason is not repeated. */
function whyX(w){return String(w||"").replace(/\s*[^.]*\b(still to do|last done \d+ days ago|was yesterday)\.\s*$/,"").trim();}
function rpeHTML(f){return '<p class="q" id="rpeq">'+W("battle")+'</p><div class="seg" role="group" aria-labelledby="rpeq">'+[[4,"Easy"],[6,"Fine"],[8,"Hard"],[10,"At the limit"]].map(function(x){return '<button type="button" class="b'+(f.rpe===x[0]?" on":"")+'" data-a="rpe" data-v="'+x[0]+'" aria-pressed="'+(f.rpe===x[0])+'">'+x[1]+'</button>';}).join("")+'</div>';}
/* P-7: a knee or ankle on the pain list: no run is suggested (every run path reads hist().kmOK). */
function painRun(){var p=D.pain||{};return !!(p.k||p.a);}
function painHit(name){var p=D.pain||{};return Object.keys(PAINRX).some(function(k){return p[k]&&painRx(k,name);});}
function setBoxes(id,n,inp,ph,isS,rest,last,pw){
  var s=inp.s||[],h='';
  for(var i=0;i<n;i++) h+='<label>'+(n>1?(i+1)+'.':(isS?"Sec.":"reps"))+'<input type="number" inputmode="numeric" data-set="'+i+'" data-id="'+id+'" data-rest="'+rest+'" data-last="'+(last?1:0)+'" data-n="'+n+'" value="'+esc(s[i])+'" placeholder="'+ph+'" aria-label="Set '+(i+1)+(isS?" seconds":" reps")+'">'+
    (pw?'<input type="number" step="0.5" min="0" inputmode="decimal" class="psw" data-psw="'+i+'" data-pk="'+pw.k+'" data-id="'+id+'" data-pv="'+esc(pw.m)+'" value="'+esc(pw.v[i])+'" aria-label="Set '+(i+1)+(pw.k==="wa"?" added kg":" kg")+'">':'')+'</label>';
  return h;
}
function holdBtn(dose){var m=String(dose).match(/^(\d+)\s*s( each side| each)?$/);if(!m)return "";var sec=+m[1],sides=m[2]?2:1;
  return '<button type="button" class="lnk hold" data-a="hold" data-s="'+sec+'" data-sides="'+sides+'">▶ Hold '+sec+' s'+(sides>1?' × 2':'')+'</button>';}
function itemHTML(it,id,dy,loc,b,c,sid,last){
  var v=curVar(it,loc); if(v<0) return "";
  var o=it.opts[v], a=avail(it,loc), on=!!dy.done[id], sk=!!dy.skip[id], inp=dy.inp[id]||{}, rest=b&&b.ser&&it.anc?(b.ancR||ANCREST):(b&&b.rest||0), tg, g=null, n=1, isS=false, extra="", pain=!(b&&b.rehab)&&painHit(o.n);
  if(pain) sk=true;
  if(it.f) tg=it.f;
  else if(it.iso){var m=D.profile[it.iso],q=isoQ(it.iso,m);n=q.n;isS=true;tg=q.n+" × "+q.h+" s";g={r:q.h};
    if(q.lev<0) extra='<div class="c gold">Max under 11 s: pick an easier variation via “Swap”.</div>';
    if(q.lev>0) extra='<div class="c gold">3 × 20 s reached: the harder form is the next step, not more seconds'+(it.iso==="hsw"?'. Hands closer to the wall, only the toes touch':(it.iso==="lsit"?'. Lift the legs higher, toward a V':(it.iso==="hsf"?'. Hold longer only once the line is clean':'')))+'.</div>'+(it.iso==="tuck"?'<div class="c"><button type="button" class="lnk nxv isoup" data-a="isoup" data-k="tuck">→ Harder form: L-Sit, legs straight</button></div>':'');
    extra+='<div class="c">Your max: '+Math.round(m)+' s.'+(q.lev>0?'':' Complete all sets and it goes up automatically.')+'</div>'+(q.open?'<div class="c gold hsopen">Open goal: a free hold of '+(Math.round(m)+q.open)+' s.</div>':'');}
  else if(it.test&&it.tvo){n=1;isS=it.unit==="s";var lt=lastTv(it.test);tg="Max "+(isS?"s":"reps")+(it.lw?" · "+fmtKg(it.lw)+" kg":"")+(lt!=null?" · last trial "+lt+(isS?" s":""):" · first trial");g={r:""};}
  else if(it.test){n=1;isS=it.unit==="s";tg=(D.profile[it.test]||0)>0?"Max · so far "+D.profile[it.test]+" "+it.unit:"Max "+it.unit+" · first trial";g={r:""};}
  else {g=target(it,v);n=setsOf(it,b,c,sid);isS=it.unit.indexOf("s")===0;tg=n+" × "+g.r+" "+it.unit+(wOn(it,v)&&g.w?" · "+fmtKg(g.w)+" kg":"");}
  var pc=picFor(o.n);
  var h='<div class="ex'+(pc?" pose":"")+(on?" done":"")+(sk?" skip":"")+'"><input type="checkbox" id="c'+id+'" data-a="done" data-id="'+id+'"'+(on?" checked":"")+(sk?" disabled":"")+' aria-label="'+esc(o.n)+' done">'+(pc?'<div class="pw">'+pc+'</div>':'')+'<div class="exb">';
  h+='<label class="n" for="c'+id+'">'+((D.fav||[]).indexOf(o.n)>=0?'<span class="fvs" aria-label="favourite">★ </span>':'')+esc(o.n)+'</label>';
  if(it.nh) h+='<div class="c muted nxn">On your never list, but it is your goal exercise and has no equivalent here. Change the goal under More to drop it.</div>';
  if(it.nx) h+='<div class="c muted nxn">Instead of '+esc(it.nx)+' · '+esc(W("never")).toLowerCase()+'</div>';
  if(it.bx) h+='<div class="c muted nxn">Instead of '+esc(it.bx)+' · enough of these sets this week</div>';
  if(it.px) h+='<div class="c muted nxn">Instead of '+esc(it.px)+' · pain-free choice</div>';
  if(it.tgx) h+='<div class="c muted nxn ddn">Instead of '+esc(it.tgx)+' (partner\'s plan)</div>';
  if(it.gyx) h+='<div class="c muted nxn gyn">Instead of '+esc(it.gyx)+' · not in '+esc(gymName()||"this gym")+'</div>';
  if(it.ddv||it.ddx) h+='<div class="c muted nxn ddn">Instead of '+esc(it.ddv||it.ddx)+' · already in this session</div>';
  if(it.pkf) h+='<div class="c muted nxn pkf">'+esc(W("fopk"))+'</div>';/* A-088 (D-10): a favourite shortened at its 7-day peak */
  if(it.sx&&!it.bx) h+='<div class="c muted nxn ddn">Instead of '+esc(it.sx)+' · '+(it.sxr==="v"?"your vow takes these sets":"enough of these sets this week")+'</div>';
  if(sk) return h+'<div class="c">'+(pain?(it.add?"Hidden today: your pain filter is on.":"Skipped because of pain."):"Skipped today.")+(pain?'':' <button type="button" class="lnk" data-a="skip" data-id="'+id+'">Undo</button>')+'</div></div></div>';
  h+='<div class="tg">'+esc(tg)+'</div>';
  var wu=wuSets(it,v); if(wu&&typeof wu[0][0]==="string"&&wu[0][0]) h+='<div class="c gold kgfirst">Pick a weight you could lift about 12 times. Warm up with 2 lighter sets first.</div>';
  else if(wu) h+='<div class="wus"><span class="wub">'+esc(W("wsets"))+'</span> '+esc(wuText(wu))+' <span class="muted">· not counted</span></div>';
  else if(o.w&&g&&!g.w&&!it.f&&!it.iso&&!it.test) h+='<div class="c gold kgfirst">Pick a weight you could lift about 12 times.</div>';
  var lx=!it.f&&!it.iso&&!it.test&&D.ex[it.k+"#"+v],lt=lastTxt(it,v,lx);if(lt) h+='<div class="c muted lastv">last: '+esc(lt)+'</div>';
  if(it.anc) h+='<div class="anc"><span class="ancb">⚓ '+esc(W("anchor"))+'</span> Same every week, so it keeps growing.</div>';
  if(it.c) h+='<div class="c">'+esc(tempoTxt(it.c))+'</div>';
  var tn=termNote(o.n+" "+tg+" "+(it.c||"")),hw=((pc?"":howto(o.n))+(tn?" "+tn:"")).trim(); if(hw) h+='<details class="how"><summary>How?</summary><p>'+esc(hw)+'</p></details>';
  if(g&&g.note) h+='<div class="c gold">'+esc(g.note)+'</div>';
  if(g&&g.ladC) h+='<div class="c gold ladc">'+esc(g.ladC)+'</div>';
  if(g&&g.lad) h+='<div class="c"><button type="button" class="lnk nxv lad" data-a="lad" data-id="'+id+'" data-v="'+v+'">→ Next step: '+esc(LADN[g.lad])+'</button></div>';
  if(g&&g.top&&!wOn(it,v)){var nv=nextVar(it,v,loc);if(nv>=0)h+='<div class="c"><button type="button" class="lnk nxv" data-a="nxv" data-id="'+id+'" data-v="'+nv+'">→ Next variation: '+esc(it.opts[nv].n)+'</button></div>';}
  h+=extra;
  if(!it.f){ h+='<div class="inp">';
    if(barEx(it,v)){var bw=barW(o.n),bi=num(inp.bar);if(bi!==null&&bi>=0)bw=bi;h+='<div class="barp"><label>Bar kg<input type="number" step="0.5" min="0" inputmode="decimal" data-inp="bar" data-id="'+id+'" value="'+esc(inp.bar!=null?inp.bar:bw)+'"></label><label>Added kg<input type="number" step="0.5" min="0" inputmode="decimal" data-inp="add" data-id="'+id+'" data-tw="'+(g.w||"")+'" data-bd="'+barW(o.n)+'" value="'+esc(inp.add!=null?inp.add:"")+'" placeholder="'+addPh(g.w,bw)+'"></label></div>';}
    else if(wOn(it,v)&&!it.iso&&!it.test) h+='<label>kg<input type="number" step="0.5" inputmode="decimal" data-inp="w" data-id="'+id+'" value="'+esc(inp.w)+'" placeholder="'+(g.w||"")+'"></label>';
    /* A-090: optional weight per set */
    var psk=!it.iso&&!it.test&&wOn(it,v),pson=psk&&!!inp.pw,isB=psk&&barEx(it,v),pwv=null;
    if(pson){var mv=isB?(inp.add!=null&&inp.add!==""?inp.add:addPh(g.w,(function(){var q=num(inp.bar);return q!==null&&q>=0?q:barW(o.n);})())):(inp.w!=null&&inp.w!==""?inp.w:(g.w||"")),pk2=isB?"wa":"ws",E=inp[pk2]||[];
      pwv={k:pk2,m:String(mv),v:[]};for(var pi=0;pi<n;pi++)pwv.v.push(E[pi]!=null&&E[pi]!==""?String(E[pi]):String(mv));}
    h+=setBoxes(id,n,inp,g.r,isS,rest,last,pwv)+'</div>';
    if(psk) h+='<div class="psl">'+(pson?'<span class="muted">Each set: reps, then '+(isB?'added kg':'kg')+' · </span><button type="button" class="lnk psk on" data-a="psw" data-id="'+id+'">Same kg for all</button>':'<button type="button" class="lnk psk" data-a="psw" data-id="'+id+'">kg per set</button>')+'</div>'; }
  var isFav=(D.fav||[]).indexOf(o.n)>=0,pl=!it.f&&!it.test&&!it.iso;
  var hv=b&&(b.warm||b.cool||b.rehab)?-1:harderVar(it,v,loc),hvq=D._hvc===id+"|"+hv,
    hvb=hv>=0&&!(g&&g.top&&!wOn(it,v)&&nextVar(it,v,loc)===hv)?'<button type="button" class="lnk hv'+(hvq?" on":"")+'" data-a="harder" data-id="'+id+'" data-v="'+hv+'">'+(hvq?"Sure? Tap again: ":"↑ I can do this already · ")+esc(it.opts[hv].n)+'</button>':'';
  var mn=hvb+(pl&&!it.kx?'<button type="button" class="lnk fv'+(isFav?" on":"")+'" data-a="fav" data-n="'+esc(o.n)+'" aria-pressed="'+isFav+'">'+(isFav?"★ Favourite":"☆ Favourite")+'</button>':'')+
    (it.add?'<button type="button" class="lnk" data-a="addrm" data-id="'+id+'">✕ Remove</button>':'<button type="button" class="lnk" data-a="skip" data-id="'+id+'">Skip</button>'+((pl&&!(b&&(b.rehab||b.warm||b.cool)))||(b&&b.warm&&warmNv(it,v,loc))?'<button type="button" class="lnk nv" data-a="never" data-n="'+esc(o.n)+'">⊘ Never suggest</button>':''))+gymNH(it,o,id,loc);
  h+='<div class="acts">'+(it.f?holdBtn(tg):'')+((it.swa||a).length>1?'<button type="button" class="lnk" data-a="chg" data-id="'+id+'">⇄ Swap</button>':'')+'<details class="mnu"><summary aria-label="More actions for '+esc(o.n)+'">⋯</summary><div class="mnub">'+mn+'</div></details></div>';
  return h+'</div></div>';
}
function blockHTML(b,bi,id,dy,loc,c,first){
  var vis=[];b.items.forEach(function(it,ii){if(curVar(it,loc)>=0)vis.push(ii);});
  if(!vis.length) return "";
  var n=0,dn=0,rows=vis.map(function(ii,k){var iid=id+"-"+bi+"-"+ii;var r=itemHTML(b.items[ii],iid,dy,loc,b,c,id,k===vis.length-1);if(r){n++;if(dy.done[iid]||dy.skip[iid]||(!b.rehab&&painHit(b.items[ii].opts[curVar(b.items[ii],loc)].n)))dn++;}return r;}).join("");
  var key=id+"-"+bi, op=dy.open&&dy.open[key]!=null?dy.open[key]:first;
  /* A-025: emphasis exercises may carry fewer sets than the block (it.ts), then the tag shows the range. */
  var rr=b.rounds?b.items.filter(function(it){return curVar(it,loc)>=0;}).map(function(it){return setsOf(it,b,c,id);}):[],rlo=rr.length?Math.min.apply(null,rr):0,rhi=rr.length?Math.max.apply(null,rr):0;
  var ser=b.ser&&b.items.some(function(it){return it.anc;});
  var kind=ser?'<span class="kind">Anchor set by set · '+(rlo&&rlo<rhi?rlo+"–"+rhi:(rhi||rounds(b,c,id)))+' sets</span>':b.rounds?'<span class="kind z">'+(b.sup?'Superset':'Circuit')+' · '+(rlo&&rlo<rhi?rlo+"–"+rhi:(rhi||rounds(b,c,id)))+' rounds</span>':(b.rest?'<span class="kind">Set by set</span>':'');
  return '<details class="blk'+(dn===n?" fin":"")+'" data-blk="'+key+'"'+(op?" open":"")+'><summary><span class="bn">'+esc(b.name)+'</span><span class="bc">'+(dn===n?"✓":dn+"/"+n)+'</span><span class="bi">'+kind+esc(tempoTxt(b.info||""))+'</span><span class="bx">'+esc(vis.map(function(ii){var it=b.items[ii];return it.opts[curVar(it,loc)].n;}).join(" · "))+'</span></summary>'+(termNote(b.name+" "+(b.info||""))?'<p class="hint">'+esc(termNote(b.name+" "+(b.info||"")))+'</p>':'')+(ser?'<p class="hint">Anchor first: all its sets, full rest after each. Then the other exercises once back to back, rest, repeat. Enter each set in the boxes.</p>':'')+(b.rounds&&!ser?'<p class="hint">Do all exercises once back to back, then rest. That is one round. Enter each round in the boxes.</p>':'')+rows+'</details>';
}
function absHTML(ab,dy,loc,first){
  var A=ABS[ab.i],on=!!dy.done["abs-T"],run=TB!==null;
  var h='<details class="blk'+(on?" fin":"")+'" data-blk="abs" '+((dy.open&&dy.open.abs!=null?dy.open.abs:!!first)||run?"open":"")+'><summary><span class="bn">Core Blitz · '+esc(D.kickDays.length?A.n:A.n.replace(/ \(kickboxing\)/,""))+'</span><span class="bc">'+(on?"✓":"")+'</span><span class="bi"><span class="kind z">Blitz</span>'+ab.rounds+' × 20 s work, 10 s rest · '+(ab.rounds/2)+' min · two exercises alternating</span><span class="bx">'+esc(A.items.map(function(it){return it.opts[curVar(it,loc)].n;}).join(" · "))+'</span></summary>';
  A.items.forEach(function(it,ii){var v=curVar(it,loc),a=avail(it,loc);
    h+='<div class="ex"><span class="num">'+(ii?"B":"A")+'</span><div class="exb"><div class="tgrow"><span class="n">'+esc(it.opts[v].n)+'</span>'+(a.length>1?'<button type="button" class="lnk" data-a="chg" data-id="abs-'+ab.i+'-'+ii+'">⇄ Swap</button>':'')+'</div><div class="c">'+esc(tempoTxt(it.c))+'</div>'+(howto(it.opts[v].n)?'<details class="how"><summary>How?</summary><p>'+esc(howto(it.opts[v].n))+'</p></details>':'')+'</div></div>';});
  h+='<div class="tb"><div class="tbbox" id="tbbox"'+(run?'':' hidden')+'><span class="eyebrow" id="tbp">Ready</span><span class="tbt" id="tbt">5</span><span class="muted" id="tbn"></span></div>'+
     (run?'<button type="button" class="b wide" data-a="tbstop">Cancel</button>':'<button type="button" class="b red wide" data-a="tbgo" data-r="'+ab.rounds+'" data-i="'+ab.i+'">'+(on?"Start again":"Start Blitz")+'</button>'+(on?'':'<button type="button" class="lnk" data-a="tbdone">Mark as done without the timer</button>'))+'</div>';
  return h+'</details>';
}
/* A-038: last entry of a session id, scanned from the end (rounds() runs for every item). */
function lastOf(id){for(var i=D.logs.length-1;i>=0;i--)if(D.logs[i].id===id)return D.logs[i];return undefined;}
function rounds(b,c,id){
  if(!b.rounds) return 0;
  var last=lastOf(id);
  if(b.tr!=null) return b.tr;
  /* Limited time and a session at the limit last time stay hard limits; level and cycle week give way to the band (P-5). */
  /* A-041: the stand of the block's own axis (upper or lower), not one overall level. */
  var st=bStand(b),rd=rdDay(),lim=D.short||(last&&(last.rpe||0)>=10)||cbInfo(TODAY).low,base=(c.cyc<=2||lim||st===0)?b.rounds[0]:b.rounds[1];
  if(lim||b.rounds[0]===b.rounds[1]||b.vb0)return base;
  /* A-025 (concept 5.3): at stand 0 the band may only lower, never raise. */
  var vb=volBias(b);if(rd===1&&st>0&&vb>=0)return b.rounds[1];if(rd===3)return base;
  /* A-042: in the skill block the band stays at its lower edge – low count unless the legs + hinge floor needs a round */
  if(accNow()==="skill")return vb>0&&st>0&&legLow(b)?b.rounds[1]:b.rounds[0];
  return vb>0&&st>0?b.rounds[1]:(vb<0?b.rounds[0]:base);
}
/* A-079: run times are entered as minutes + seconds and shown as m:ss; stored as decimal minutes (l.min) as before. */
function mss(m){var t=Math.round((+m||0)*60);return Math.floor(t/60)+":"+pad(t%60);}
function msIn(mn,sc){var a=num(mn),b=num(sc);if(a===null&&b===null)return null;a=a===null?0:a;b=b===null?0:b;if(a<0||b<0)return null;return Math.round((a+b/60)*1000)/1000;}
function msPair(m){var t=Math.round((+m||0)*60);return m>0?[String(Math.floor(t/60)),String(t%60)]:["",""];}
function msHTML(idm,ids,m,attr){var p=msPair(m);return '<label for="'+idm+'">Time</label><span class="ms"><input type="number" id="'+idm+'" step="1" min="0" inputmode="numeric" aria-label="Minutes" placeholder="min" value="'+esc(p[0])+'"'+(attr?attr("mm"):"")+'><span>:</span><input type="number" id="'+ids+'" step="1" min="0" max="59" inputmode="numeric" aria-label="Seconds" placeholder="s" value="'+esc(p[1])+'"'+(attr?attr("ss"):"")+'></span>';}
function pace(l){return mss(l.min/l.km)+"/km";}
/* A-088 (focus choice, Captain 01./02.12.2026): at the gym the session list becomes the quick question Recommended · Legs ·
   Upper body · Full body (today only, day().fo = l/u/f). Every choice is a normal unit built by S(id) – same pipeline
   (design, base fill, band, peakGuard, legAhead) and the same unit id in the log (KA/KB/KC), so rhythm, cycle and chGap stay
   right; the log carries fo. Legs = Legs & full body (KC) without upper-body work (legs, hinge, calves, ab-/adductors, core);
   Upper body = the more due of KA/KB (rule of chAB) without hinge work and without the leg block, unless the week still
   needs its leg sessions (then the short leg block stays, with a hint); Full body = KC as it is. Sources: split and full-body
   training are equal at equal volume (Ramos-Campo et al., J Strength Cond Res 2024); every muscle group ≥ 2× a week
   (Schoenfeld et al., Sports Med 2016). A warning is a hint only, never a block. */
var FOV={l:"Legs",u:"Upper body",f:"Full body"},FOC="",FOFL=false,FOPAT={l:["legs","hinge"],u:["pull","push"],f:["legs","hinge","pull","push"]};
function foId(fo,s){if(fo!=="u")return "KC";var h=hist(s||TODAY);return cap(h.KA)>=cap(h.KB)?"KA":"KB";}
function foDay(dy){dy=dy||day();return D.loc==="g"&&typeof dy.fo==="string"&&own(FOV,dy.fo)&&!(dy.ex&&own(EXA,dy.ex))&&!(dy.tg&&tgOn())?dy.fo:"";}
/* the focus that acts on a build of id today (the week preview sees it for today only: later days have no choice) */
function foCur(id){if(id==="EX"||!BANDIDS[id])return "";var f=foDay(day(TODAY));return f&&foId(f)===id?f:"";}
/* lower / upper / core / neutral by pattern, then by group (fixed load items by their load) */
function foCls(it){var q=it.opts?curVar(it,LOC()):-1;if(q<0)q=0;var p=it.fp||(it.k?itPat(it,q):"");
  if(p==="legs"||p==="hinge")return "lo";if(p==="pull"||p==="push")return "up";if(p==="core")return "co";if(!it.opts)return "";
  var g=kitGroup(it,q);if(/^(calf|hipad|hipab|hip|knee)$/.test(g))return "lo";if(/^(shoulder|fore|arms|pull|push)$/.test(g))return "up";return g==="core"?"co":"";}
function foKeep(fo,it){var x=foCls(it);return fo==="l"?x!=="up":(fo==="u"?x!=="lo":true);}
/* Upper body keeps the leg block only while the week still needs its 2 leg sessions: done this training week + planned on the
   days left (week plan; in the preview itself the block's own rule, ctx().legB, so it never calls itself) */
function foLegNeed(c){var h=hist(TODAY),lowE=emph()==="lower"||emph()==="glutes";if(painU("leg"))return false;
  if(WK.sim)return lowE?h.legW<2:!!c.legB;
  var dl=6-Math.floor(Math.max(0,diff(D.start,TODAY)))%7,P=weekPlan(),n=0;for(var k=1;k<=dl&&k<P.length;k++){var e=P[k];if(e&&!e.pause&&!e.done&&e.leg)n++;}
  return h.legW+n<2;}
function foApply(s,id,c,fo){if(!fo||fo==="f")return;var keepL=fo==="u"&&foLegNeed(c);s.fo=fo;
  s.goal=fo==="l"?"Legs, hips and core today – squats, hinges, lunges and calves, no upper-body work.":"Upper body today – pulling, pushing and shoulders, no hinge or leg work"+(keepL?" apart from the short leg block.":".");
  var pass=function(it){return foKeep(fo,it);},out=[];
  s.blocks.forEach(function(b){if(b.warm||b.cool||b.add){out.push(b);return;}
    if(fo==="l"&&(b.skill||b.mu||b.hsb||b.lng||b.sh||b.trial))return;
    if(fo==="u"&&(b.legs||b.lowb)){if(keepL){s.foLeg=1;out.push(b);}return;}
    b.items=b.items.filter(pass);if(b.more)b.more=b.more.filter(pass);if(b.items.length)out.push(b);});
  s.blocks=out;}
/* the hint: what the chosen focus collides with (yesterday's hard sets of its patterns, a hard run or activity, kickboxing tomorrow) */
function foWarn(fo,s){s=s||TODAY;if(!own(FOV,fo))return [];var y=addD(s,-1),v={},out=[],h=hist(s),lo=fo!=="u";
  D.logs.forEach(function(l){if(l.d!==y||l.bl||!STR[l.id])return;var w=logVs(l);if(w)VPAT.forEach(function(q){v[q]=(v[q]||0)+(w[q]||0);});});
  var hard=function(ps){return ps.some(function(q){return (v[q]||0)>=6;});};
  if(lo&&hard(FOPAT.l))out.push(W("fwl"));
  if(fo!=="l"&&hard(FOPAT.u))out.push(W("fwu"));
  if(lo&&h.rhY)out.push(W("fwr"));
  if(lo&&h.oaY)out.push(W("fwo"));
  if(lo&&isKick(addD(s,1)))out.push(W("fwk"));
  return out;}
function trainId(dy){var loc=D.loc,list=loc==="g"?GYM:HOME;
  /* A-081: Express (today only) comes first: the user chose it explicitly */
  if(dy.ex&&own(EXA,dy.ex)) return {id:"EX",rec:null};
  /* A-063: a started together session keeps its unit, whatever the day choice */
  if(dy.tg&&tgOn()&&TGIDL.indexOf(dy.tg.id)>=0) return {id:dy.tg.id,rec:null};
  var fo=foDay(dy);if(fo) return {id:foId(fo),rec:null,fo:fo};
  if(dy.pick&&list.indexOf(dy.pick)>=0) return {id:dy.pick,rec:null};
  var t=recTrain(TODAY,loc,dy.noKick); return {id:t.id,rec:{why:[t.why]}};
}
function kickSel(id){return '<div class="seg wd" id="'+id+'" role="group" aria-label="Kickboxing days">'+[["Mo",1],["Tu",2],["We",3],["Th",4],["Fr",5],["Sa",6],["Su",0]].map(function(x){var on=D.kickDays.indexOf(x[1])>=0;return '<button type="button" class="b'+(on?" on":"")+'" data-a="kickday" data-v="'+x[1]+'" aria-pressed="'+on+'">'+x[0]+'</button>';}).join("")+'</div><p class="hint">Pick several days if you like. None selected = no fixed class.</p>';}
var FOC=[["bal","Balanced","Strength, skills and running in balance. 3 strength sessions, 2–3 runs."],["str","Strength & skills","No running in the plan. Up to 4 strength sessions, skill technique in between."],["run","Runner","3–5 runs with intervals and a long run. Strength twice a week as armour."]];
function focusHTML(pre,only){
  var h='<fieldset class="fs"><legend>Focus</legend>'+FOC.map(function(x){var on=D.focus===x[0];return '<label class="optc"><input type="radio" name="'+pre+'_focus" value="'+x[0]+'" data-a="focus"'+(on?" checked":"")+'><span><b>'+x[1]+'</b><span class="muted">'+x[2]+'</span></span></label>';}).join("")+'</fieldset>';
  return only?h:h+skillsHTML(pre);}
function skillsHTML(pre){var h='';
  h+='<fieldset class="fs"><legend>Skills</legend><p class="muted">One skill gets more time in every session. Several skills take turns: whatever rested longest comes first.</p>'+
    [["hs","Handstand"],["mu","Muscle-Up"],["ls","L-Sit"],["fl","Front Lever"],["pl","Planche"]].map(function(x){return '<label class="chk"><input type="checkbox" data-a="skill" data-k="'+x[0]+'"'+(D.skills[x[0]]?" checked":"")+'>'+x[1]+'</label>'+
      (x[0]==="fl"&&D.skills.fl?stageSel(pre,"flSt","Front lever stage",FLN):"")+(x[0]==="pl"&&D.skills.pl?stageSel(pre,"plSt","Planche stage",PLN):"");}).join("")+'</fieldset>';
  return h;}
function stageSel(pre,k,lab,names){return '<div class="row sub2"><label class="lab" for="'+pre+'_'+k+'">'+lab+'</label><select id="'+pre+'_'+k+'" data-a="stage" data-k="'+k+'">'+names.map(function(n,i){return '<option value="'+i+'"'+((D.profile[k]||0)===i?" selected":"")+'>'+n+(i===0?" (entry)":"")+'</option>';}).join("")+'</select></div>';}
function profGrid(list,pre){var p=D.profile;return '<div class="grid2">'+list.map(function(x){return '<label for="'+pre+x[0]+'">'+x[1]+'</label><input type="number" id="'+pre+x[0]+'" inputmode="numeric" min="0" data-prof="'+x[0]+'" value="'+Math.round(p[x[0]]*10)/10+'">';}).join("")+'</div>';}
function lvlNote(){var L=lvl(),e=emph(),mu=D.skills&&D.skills.mu,t;
  if(e==="glutes")t=L===0?"Glute strength comes first; the upper body starts with easy variations":"Glute strength leads, the upper body keeps building";
  else if(e==="lower")t=L===0?"Legs and glutes come first; the upper body starts with easy variations":"Legs and glutes lead, the upper body keeps building";
  else if(e==="core")t=L===0?"Core strength first, plus the pull-up and dip base":"Core strength leads, pulling and pushing keep building";
  else t=L===0?"Build the pull-up and dip base first":(mu?(L===2?"Muscle-ups get built up":"Building toward the muscle-up"):(L===2?"Advanced pulling and pushing":"Building pulling and pushing strength"));
  return 'Your level: Upper <b>'+LVN[lvUp()]+'</b> · Lower <b>'+LVN[lvLo()]+'</b> · '+t;}
var STARTP={s0:["Just starting","No pull-ups yet, a few push-ups. Totally fine: the app starts gently.",{pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,pike:0,tuck:5,lsit:0,hang:15}],
  s1:["Some training","A few pull-ups and push-ups, some gym experience.",{pull:5,dips:8,push:15,expl:2,mu:0,hsw:20,hsf:0,pike:6,tuck:15,lsit:0,hang:30}],
  s2:["Experienced","Solid pull-ups and dips, working on skills.",{pull:12,dips:20,push:30,expl:6,mu:2,hsw:45,hsf:5,pike:12,tuck:30,lsit:10,hang:60}]};
