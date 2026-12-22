/* Copying the backup text by hand counts as a backup too. */
document.addEventListener("copy",function(e){var t=e.target;if(t&&t.id==="bk"&&D._bk&&t.value===D._bk)markBk();});
/* A-103: the click actions as a table, name: [finish, step]. finish: "sr" = save() and render() after the step, unless it
   returned true (finished early); "kr" = the step ends with keepRender(); "own" = the step finishes itself (render with a
   scroll, a hand-off, or nothing); "pre" = a storage card, tried before the tab links. Names that share a branch share one
   step function ac_<first name> with the branches in their old order; bodies are the old branches word for word. */
function ac_impok(t,dy,a){if(a==="impok"||a==="impx"||a==="impdone"){impAct(a,t);return true;}}
function ac_owopen(t,dy,a){if(a==="owopen"||a==="owpick"||a==="owshut"||a==="owx"||a==="owset"||a==="owsetrm"||a==="owrm"||a==="owrpe"||a==="owsave"||a==="owcancel"||a==="owtpl"||a==="owtdel"||a==="owpw"||a==="owon"){owAct(a,t);return true;}}
function ac_gyopen(t,dy,a){if(a==="gyopen"||a==="gysel"||a==="gyadd"||a==="gyren"||a==="gydel"||a==="gyeq"||a==="nothere"){gymAct2(a,t);return true;}}
function ac_obnext(t,dy,a){if(a==="obnext"||a==="obback"){D._msg="";D.obStep=Math.max(0,Math.min(3,(D.obStep||0)+(a==="obnext"?1:-1)));save();render();window.scrollTo(0,0);var hd=document.getElementById("dlgt");if(hd)hd.focus({preventScroll:true});return true;}}
function ac_tgshare(t,dy,a){if(a==="tgshare"||a==="tgjoin"||a==="tgx"||a==="tgread"||a==="tgstart"||a==="tgend"||a==="tgcopy"||a==="tgsend"){if(tgAct(a))save();render();return true;}}
function ac_unlock(t,dy,a){if(a==="unlock"||a==="lovekey"){var ci=document.getElementById(a==="lovekey"?"love_code":t.dataset.pre+"_code"),pr=loveUnlock(ci?ci.value:"");if(a==="unlock")D.wantLove=true;keepRender();
    pr.then(function(ok){if(ok){D.theme="love";D.wantLove=false;D._toast=D.onb?"Secret theme unlocked. Hello, love.":"";save();}keepRender();});return true;}}
function ac_favkeep(t,dy,a){if(a==="favkeep"||a==="favnot"){var fq=(D.favQ||[]).shift();if(a==="favkeep"&&fq){D.fav=D.fav||[];if(D.fav.indexOf(fq)<0)D.fav.push(fq);D._toast="★ "+fq+" joins your strength sessions.";}}}
function ac_goalfoc(t,dy,a){if(a==="goalfoc"||a==="goalfh"){if(D.goal)D.goal.fh=1;if(a==="goalfoc")D.focus="run";}}
function ac_imp(t,dy,a){if((a==="imp"||a==="obimp")&&((document.getElementById(a==="imp"?"bk":"obbk")||{}).value||"").length>MAXBK){D._msg="This backup is too large (over 10 MB). Nothing was changed.";}
    else if(a==="imp"){if(restoreText(document.getElementById("bk").value,"mehr"))return true;D._msg="This text is not a valid backup.";}
    else if(a==="obimp"){var ta=document.getElementById("obbk");if(ta&&restoreText(ta.value,"start"))return true;D._msg="This text is not a valid backup.";}}
var ACT={
  "rsok":["pre",function(t,dy,a){if(a==="rsok"&&RSP){applyState(RSP.b,RSP.where,rsToast(RSP.b),true);return true;}}],
  "badfile":["pre",function(t,dy,a){if(a==="badfile"&&BAD){badFile();return true;}}],
  "badfix":["pre",function(t,dy,a){if(a==="badfix"&&BAD){badFix();return true;}}],
  "badnew":["pre",function(t,dy,a){if(a==="badnew"&&BAD){if(BAD.c){badKeep();BAD=null;D=fresh();save();}else BAD.c=1;render();return true;}}],
  "rsno":["pre",function(t,dy,a){if(a==="rsno"){RSP=null;D._msg="Restore cancelled. Nothing was changed.";render();return true;}}],
  "rsundo":["pre",function(t,dy,a){if(a==="rsundo"){if(!undoRestore()){D._msg="Nothing to undo.";render();}return true;}}],
  "impok":["own",ac_impok],
  "impx":["own",ac_impok],
  "impdone":["own",ac_impok],
  "owopen":["own",ac_owopen],
  "owpick":["own",ac_owopen],
  "owshut":["own",ac_owopen],
  "owx":["own",ac_owopen],
  "owset":["own",ac_owopen],
  "owsetrm":["own",ac_owopen],
  "owrm":["own",ac_owopen],
  "owrpe":["own",ac_owopen],
  "owsave":["own",ac_owopen],
  "owcancel":["own",ac_owopen],
  "owtpl":["own",ac_owopen],
  "owtdel":["own",ac_owopen],
  "owpw":["own",ac_owopen],
  "owon":["own",ac_owopen],
  "gyopen":["own",ac_gyopen],
  "gysel":["own",ac_gyopen],
  "gyadd":["own",ac_gyopen],
  "gyren":["own",ac_gyopen],
  "gydel":["own",ac_gyopen],
  "gyeq":["own",ac_gyopen],
  "nothere":["own",ac_gyopen],
  "rpe":["sr",function(t,dy,a){dy.fin.rpe=+t.dataset.v;}],
  "onb":["sr",function(t,dy,a){askPersist();D.onb=true;D.tab=D.logs.length?"start":"guide";D.obStep=0;D.seenFocus=true;D.seenFav=true;if(!D.logs.length)D.start=TODAY;if(D.startP==="s0"&&longMode()&&!D.rs&&!D.logs.some(isRun))rsSet("n",true);/* A-121: "Just starting" without an answer starts like "I don't run yet" */D._toast=W("ready");}],
  "reonb":["sr",function(t,dy,a){D.onb=false;D.obStep=0;}],
  "obnext":["own",ac_obnext],
  "obback":["own",ac_obnext],
  "wkday":["kr",function(t,dy,a){var wi=+t.dataset.v;WK.sel=WK.sel===wi?-1:wi;keepRender();return true;}],
  "nokick":["sr",function(t,dy,a){dy.noKick=!dy.noKick;}],
  "kickday":["sr",function(t,dy,a){var v=+t.dataset.v,i=D.kickDays.indexOf(v);if(i>=0)D.kickDays.splice(i,1);else D.kickDays.push(v);}],
  "loc":["sr",function(t,dy,a){D.loc=t.dataset.v;dy.pick=null;}],
  "fosel":["sr",function(t,dy,a){var fv=t.dataset.v;dy.pick=null;if(own(FOV,fv))dy.fo=fv;else delete dy.fo;D._foOpen=true;WK.key="";}],
  "foend":["sr",function(t,dy,a){delete dy.fo;dy.pick=null;D._foOpen=false;WK.key="";}],
  "kit":["sr",function(t,dy,a){if(kitOn()){dy.kit=false;D._kitAsk=false;}else{D._kitAsk=!D._kitAsk;D._kitSel=(D.kit||[]).slice();}}],
  "kitsel":["kr",function(t,dy,a){var kk=t.dataset.k,ks=D._kitSel||[];if(kk==="n")ks=[];else{var ki=ks.indexOf(kk);if(ki>=0)ks.splice(ki,1);else ks.push(kk);}D._kitSel=ks;keepRender();return true;}],
  "kitok":["sr",function(t,dy,a){D.kit=(D._kitSel||[]).filter(function(x){return "kbdsr".indexOf(x)>=0;});dy.kit=true;D._kitAsk=false;delete D._kitSel;}],
  "kitno":["sr",function(t,dy,a){D._kitAsk=false;delete D._kitSel;}],
  "exopen":["sr",function(t,dy,a){D._exAsk=!D._exAsk;}],
  "exsel":["sr",function(t,dy,a){if(own(EXA,t.dataset.v)){dy.ex=t.dataset.v;D._exAsk=false;D.tab="train";save();render();window.scrollTo(0,0);return true;}}],
  "exno":["sr",function(t,dy,a){D._exAsk=false;}],
  "exend":["sr",function(t,dy,a){delete dy.ex;D._exAsk=false;}],
  "skip":["sr",function(t,dy,a){var sid=t.dataset.id;if(dy.skip[sid])delete dy.skip[sid];else{dy.skip[sid]=1;delete dy.done[sid];autoNext(sid);}}],
  "psw":["kr",function(t,dy,a){var pi0=dy.inp[t.dataset.id]||(dy.inp[t.dataset.id]={});if(pi0.pw){delete pi0.pw;delete pi0.ws;delete pi0.wa;}else pi0.pw=1;save();keepRender();return true;}],
  "lad":["sr",function(t,dy,a){var ix=findItem(t.dataset.id);if(ix&&ladTake(ix,+t.dataset.v))delete dy.inp[t.dataset.id];}],
  "isoup":["sr",function(t,dy,a){if(t.dataset.k==="tuck"&&D.profile.lsit<11){D.profile.lsit=11;}}],
  "harder":["sr",function(t,dy,a){var lh=D.tab==="kick"?"h":LOC(),ih=findItem(t.dataset.id),hv=+t.dataset.v,hk=t.dataset.id+"|"+hv;
    /* two taps: the first asks, the second takes the harder form (kept per place like a Swap choice) */
    if(D._hvc!==hk){D._hvc=hk;keepRender();return true;}D._hvc="";if(ih&&avail(ih,lh).indexOf(hv)>=0){D.vr[lh+"|"+vkey(ih)]=hv;delete dy.inp[t.dataset.id];}}],
  "nxv":["sr",function(t,dy,a){var lx=D.tab==="kick"?"h":LOC(),ix=findItem(t.dataset.id),nv=+t.dataset.v;if(ix&&avail(ix,lx).indexOf(nv)>=0){D.vr[lx+"|"+vkey(ix)]=nv;delete dy.inp[t.dataset.id];}}],
  "chg":["sr",function(t,dy,a){var lc=D.tab==="kick"?"h":LOC(),it=findItem(t.dataset.id),av=it.swa||avail(it,lc),cur=curVar(it,lc);D.vr[lc+"|"+vkey(it)]=av[(av.indexOf(cur)+1)%av.length];delete dy.inp[t.dataset.id];}],
  "runtype":["sr",function(t,dy,a){dy.run=t.dataset.v;}],
  "tbgo":["sr",function(t,dy,a){var A2=ABS[+t.dataset.i],lc2=LOC();audio();TB={start:Date.now(),rounds:+t.dataset.r,names:A2.items.map(function(it){return it.opts[curVar(it,lc2)].n;}),last:""};if(!tbIv)tbIv=setInterval(tbTick,200);}],
  "tbstop":["sr",function(t,dy,a){TB=null;}],
  "tbdone":["sr",function(t,dy,a){dy.done["abs-T"]=1;}],
  "savetr":["own",function(t,dy,a){if(dy.fin.rpe&&!dy.fin.eok&&!setLogged()){dy.fin.eask=1;save();render();var eb=document.getElementById("eask");if(eb&&eb.scrollIntoView)eb.scrollIntoView();return true;}saveTrain();return true;}],
  "saveany":["own",function(t,dy,a){dy.fin.eok=1;delete dy.fin.eask;saveTrain();return true;}],
  "saveno":["sr",function(t,dy,a){delete dy.fin.eask;}],
  "saverun":["own",function(t,dy,a){saveRun();return true;}],
  "saveoa":["own",function(t,dy,a){saveOther();return true;}],
  "oaname":["sr",function(t,dy,a){dy.fin.oan=t.dataset.v;}],
  "per":["sr",function(t,dy,a){var pv=t.dataset.v;D.per=pv==="1y"||pv==="all"?pv:"12w";save();}],
  "chmore":["sr",function(t,dy,a){D._chn=(D._chn||0)+50;}],
  "holdm":["sr",function(t,dy,a){var on=!holdOn();D.hold={str:on,run:on,sk:on};if(on)delete D.holdR;else D.holdR=TODAY;WK.key="";}],
  "opt":["sr",function(t,dy,a){var ok=t.dataset.k;if(["oa","tg"].indexOf(ok)>=0){D.opt=D.opt||{};D.opt[ok]=!D.opt[ok];if(ok==="tg"&&!D.opt.tg)TGU=null;WK.key="";}}],
  "tgshare":["own",ac_tgshare],
  "tgjoin":["own",ac_tgshare],
  "tgx":["own",ac_tgshare],
  "tgread":["own",ac_tgshare],
  "tgstart":["own",ac_tgshare],
  "tgend":["own",ac_tgshare],
  "tgcopy":["own",ac_tgshare],
  "tgsend":["own",ac_tgshare],
  "easy":["sr",function(t,dy,a){if(!easyOpen()&&ctx(TODAY).cyc!==6){D.easyP=D.easy||"";D.easy=easyNext();WK.key="";D._msg="";}}],
  "tired":["sr",function(t,dy,a){if(dy.ready===3)delete dy.ready;else dy.ready=3;WK.key="";}],
  "pause":["sr",function(t,dy,a){pauseStart();}],
  "resume":["sr",function(t,dy,a){if(D.pause){if(D.pause.from>=TODAY)D.pause=null;else pauseEnd(TODAY);WK.key="";}}],
  "pausewhy":["sr",function(t,dy,a){if(D.pause&&(t.dataset.k==="ill"||t.dataset.k==="pause"))D.pause.why=t.dataset.k;}],
  "healed":["sr",function(t,dy,a){if(D.pain&&PAINN[t.dataset.k])D.pain[t.dataset.k]=false;WK.key="";}],
  "easyx":["sr",function(t,dy,a){if(easyOpen()){if(D.easyP)D.easy=D.easyP;else D.easy="";delete D.easyP;WK.key="";}}],
  "savekick":["own",function(t,dy,a){if(needRpe(dy))return true;var rk0=rankOf(xpTotal());addLog({d:TODAY,id:"KI",t:NAMES.KI,rpe:dy.fin.rpe,min:durOf(dy.fin.dur,90),note:(dy.fin.note||"").slice(0,300)});afterLog(rk0,[]);finish(dy,true);return true;}],
  "savemo":["sr",function(t,dy,a){var mm=morning(TODAY),rk0=rankOf(xpTotal());addLog({d:TODAY,id:"MO",t:NAMES.MO,m:[mm.top].concat(D.mlen==="k"?[]:[mm.sec])});D.tab="start";afterLog(rk0,[]);D._toast=D._toastX||"Morning routine logged. Let the day come.";D._toastX="";}],
  "mlen":["sr",function(t,dy,a){D.mlen=t.dataset.v;}],
  "unlock":["own",ac_unlock],
  "lovekey":["own",ac_unlock],
  "fav":["kr",function(t,dy,a){var fn=t.dataset.n;D.fav=D.fav||[];var fi=D.fav.indexOf(fn);if(fi>=0)D.fav.splice(fi,1);else D.fav.push(fn);save();keepRender();return true;}],
  "hold":["own",function(t,dy,a){startHold(+t.dataset.s,+t.dataset.sides);return true;}],
  "addopen":["own",function(t,dy,a){D._addOpen=true;D._addq="";render();var ap=document.getElementById("addp");if(ap&&ap.scrollIntoView)ap.scrollIntoView();var aq=document.getElementById("addq");if(aq)aq.focus({preventScroll:true});return true;}],
  "addclose":["sr",function(t,dy,a){D._addOpen=false;D._addq="";}],
  "addx":["kr",function(t,dy,a){var an=t.dataset.n;dy.add=dy.add||[];if(dy.add.indexOf(an)<0&&dy.add.length<12)dy.add.push(an);D._addOpen=false;D._addq="";(dy.open||(dy.open={}))[trainId(dy).id+"-"+ADDBI]=true;save();keepRender();return true;}],
  "addrm":["kr",function(t,dy,a){var ap2=t.dataset.id.split("-"),aj=+ap2[2],pre=ap2[0]+"-"+ADDBI+"-";if(dy.add&&aj>=0&&aj<dy.add.length){dy.add.splice(aj,1);if(!dy.add.length)delete dy.add;
      ["done","inp","skip"].forEach(function(f){var o=dy[f],nw={};Object.keys(o).forEach(function(k){if(k.indexOf(pre)!==0){nw[k]=o[k];return;}var j=+k.slice(pre.length);if(j<aj)nw[k]=o[k];else if(j>aj)nw[pre+(j-1)]=o[k];});dy[f]=nw;});}
    save();keepRender();return true;}],
  "never":["kr",function(t,dy,a){var nn=t.dataset.n;D.never=nev().slice();if(D.never.indexOf(nn)<0)D.never.push(nn);D._nvMsg=D.tab==="train"?nn:"";save();keepRender();return true;}],
  "unnever":["kr",function(t,dy,a){var un=t.dataset.n;D.never=nev().filter(function(x){return x!==un;});save();keepRender();return true;}],
  "favkeep":["sr",ac_favkeep],
  "favnot":["sr",ac_favkeep],
  "goal":["kr",function(t,dy,a){setGoal(t.dataset.k);D.goalNext=[];save();keepRender();return true;}],
  "gnext":["kr",function(t,dy,a){var gx=(D.goalNext||[]).filter(gOpen)[+t.dataset.k];D.goalNext=[];if(gx){setGoal(gx.k);if(D.goal){D.goal.v=gx.v;D.goal.st=goalPos(D.goal).done;D.goal.s0=D.goal.st;}}save();keepRender();return true;}],
  "goalx":["sr",function(t,dy,a){setGoal("none");D._gadj=false;D._gp=null;}],
  "gpopen":["sr",function(t,dy,a){D._gp={};D._gadj=false;D._gmsg="";}],
  "gpx":["sr",function(t,dy,a){D._gp=null;}],
  "gpback":["sr",function(t,dy,a){D._gp={};}],
  "gpc":["sr",function(t,dy,a){var gc=+t.dataset.k;if(gc>=0&&gc<GOALG.length)D._gp={c:gc};}],
  "gpk":["sr",function(t,dy,a){var gk=t.dataset.k;if(D._gp&&own(GOALS,gk))D._gp={c:D._gp.c,k:gk,v:goalDef(gk)};}],
  "gpsave":["sr",function(t,dy,a){gpSave();}],
  "gadj":["sr",function(t,dy,a){D._gadj=!D._gadj;}],
  "tvedit":["sr",function(t,dy,a){D._tvEdit=!D._tvEdit;}],
  "goalfoc":["sr",ac_goalfoc],
  "goalfh":["sr",ac_goalfoc],
  "xrun":["own",function(t,dy,a){dy.run="RE";dy.xr=true;dy.fin={};D.tab="run";save();render();window.scrollTo(0,0);return true;}],
  "blopen":["sr",function(t,dy,a){D._bl=!D._bl;D._blErr="";if(D.tab!=="verlauf"){D.tab="verlauf";D._bl=true;save();render();window.scrollTo(0,0);var bf=document.getElementById("blf");if(bf&&bf.scrollIntoView)bf.scrollIntoView();return true;}}],
  "blsave":["sr",function(t,dy,a){if(saveBacklog())return true;}],
  "edit":["sr",function(t,dy,a){D._edit=D._edit===+t.dataset.i?null:+t.dataset.i;D._del=null;}],
  "editsave":["sr",function(t,dy,a){var ei=D._edit,L=D.logs[ei];if(L){var g=function(id){var e=document.getElementById(id);return e?e.value:null;};
      var nd=g("e_d");if(/^\d{4}-\d{2}-\d{2}$/.test(nd)&&!isNaN(pd(nd))&&nd<=TODAY)L.d=nd;
      var nt=g("e_id");if(own(NAMES,nt)&&!(nt===L.id&&(nt==="OW"||nt==="EX"))){L.id=nt;L.t=NAMES[nt];if(nt!=="EX")delete L.xa;}
      var rp=+g("e_rpe");if([0,4,6,8,10].indexOf(rp)>=0){if(rp)L.rpe=rp;else delete L.rpe;}
      if(isRun(L)){var km=lim(g("e_km"),KMMAX),mn=lim(msIn(g("e_min"),g("e_sec")),MINMAX);L.km=km?Math.round(km*100)/100:0;L.min=mn?Math.round(mn*1000)/1000:0;}
      L.note=(g("e_note")||"").slice(0,300);
      D.logs.sort(function(a,b){return a.d<b.d?-1:(a.d>b.d?1:0);});CWC.k=RHC.k=HSC.k=ODC.k=IDI.k=TDI.k="";D._edit=null;D._toast="Entry updated.";}}],
  "fitrm":["sr",function(t,dy,a){var FL=D.logs[D._edit];if(FL)["hr","hm","kc","asc","im","fi"].forEach(function(k){delete FL[k];});}],
  "del":["sr",function(t,dy,a){var i=+t.dataset.i; if(D._del===i){D.logs.splice(i,1);CWC.k=RHC.k=HSC.k=ODC.k=IDI.k=TDI.k="";D._del=null;} else D._del=i;}],
  "exp":["sr",function(t,dy,a){D._bk=bkJSON();D._msg="Backup created. Copy it now and store it, e.g. in a note.";}],
  "copy":["sr",function(t,dy,a){var tx=document.getElementById("bk").value;try{navigator.clipboard.writeText(tx).then(function(){if(D._bk&&tx===D._bk)markBk();D._msg="Copied.";render();},function(){D._msg="Copying is not allowed. Please select the text by hand.";render();});}catch(x){D._msg="Copying is not allowed. Please select the text by hand.";}}],
  "imp":["sr",ac_imp],
  "obimp":["sr",ac_imp],
  "bkfile":["own",function(t,dy,a){saveBackupFile();return true;}],
  "reset":["sr",function(t,dy,a){if(D._rs){D=fresh();RSP=null;try{localStorage.removeItem(PREVK);localStorage.removeItem(BADK);}catch(x){}if(RSK){try{localStorage.removeItem(LOVEKK);}catch(x){}}RSK=false;}else{D._rs=true;RSK=false;}}],
  "rsk":["sr",function(t,dy,a){RSK=t.dataset.k==="1";}]
};
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-a],[data-tab]"); if(!t||t.tagName==="SELECT"||t.tagName==="INPUT") return;
  var dy,a=t.dataset.a;try{dy=day();}catch(x){dy={done:{},inp:{},skip:{},fin:{}};}
  var f=own(ACT,a)?ACT[a]:null;
  /* the storage cards come before the tab links; their guards may let the tap go on */
  if(f&&f[0]==="pre"&&f[1](t,dy,a))return;
  if(t.dataset.tab){TB=null;if(t.dataset.tab==="favs")D._favFrom=t.dataset.from||D.tab;D.tab=t.dataset.tab;D._del=null;D._kitAsk=false;D._gmsg="";D._rs=false;D._msg="";dy.fin={};save();render();window.scrollTo(0,0);var h2=app.querySelector("h2");if(h2&&t.closest(".nav,.bk,.big")){h2.tabIndex=-1;h2.focus({preventScroll:true});}return;}
  if(f&&f[0]!=="pre"&&(f[1](t,dy,a)||f[0]!=="sr"))return;
  save(); render();
});
/* A-029 (U8): a finished block closes and the next unfinished one opens. */
function autoNext(iid){var p=String(iid).split("-");if(p.length!==3||!STR[p[0]]&&!(p[0]in NAMES))return;var sid=p[0],bi=+p[1];if(isNaN(bi)||bi>=ADDBI)return;
  try{var dy=day(),c=ctx(TODAY),s=S(sid,c),loc=LOC(),o=[];s.blocks.forEach(function(b,x){o.push({b:b,bi:b.bi!=null?b.bi:x});});
    var fin=function(e){return e.b.items.every(function(it,ii){var v=curVar(it,loc),q=sid+"-"+e.bi+"-"+ii;return v<0||dy.done[q]||dy.skip[q]||painHit(it.opts[v].n);});};
    var k=-1;o.forEach(function(e,j){if(e.bi===bi)k=j;});if(k<0||!fin(o[k]))return;dy.open=dy.open||{};dy.open[sid+"-"+bi]=false;
    for(var j=k+1;j<o.length;j++)if(!fin(o[j])){dy.open[sid+"-"+o[j].bi]=true;break;}}catch(x){}}
function keepRender(){var y=window.scrollY,ae=document.activeElement,sel=ae&&ae.id?"#"+ae.id:(ae&&ae.dataset&&ae.dataset.a?'[data-a="'+ae.dataset.a+'"]'+(ae.dataset.k?'[data-k="'+ae.dataset.k+'"]':'')+(ae.value&&ae.type==="radio"?'[value="'+ae.value+'"]':''):null);render();window.scrollTo(0,y);if(sel){var n=app.querySelector(sel);if(n)n.focus({preventScroll:true});}}
/* One tap per set: an empty set box takes the previous set's value (or the target) when tapped; leaving it commits. */
document.addEventListener("focusin",function(e){var t=e.target;if(!t.dataset||t.dataset.set==null||t.value!=="")return;
  var i=+t.dataset.set,prev=i>0?document.querySelector('input[data-set="'+(i-1)+'"][data-id="'+t.dataset.id+'"]'):null,v=(prev&&prev.value)||t.placeholder;
  if(/^\d+(\.\d+)?$/.test(v)){t.value=v;t.dataset.pre="1";try{t.select();}catch(x){}}});
document.addEventListener("focusout",function(e){var t=e.target;if(!t.dataset||t.dataset.pre!=="1")return;t.dataset.pre="";
  var dy=day(),cur=((dy.inp[t.dataset.id]||{}).s||[])[+t.dataset.set];if(t.value!==""&&String(cur||"")!==t.value)t.dispatchEvent(new Event("change",{bubbles:true}));});
/* Keep the screen on while training, running or doing the morning routine. */
var wl=null;function wake(){var want=D.onb&&["train","run","morgen","kick"].indexOf(D.tab)>=0;
  try{if(want&&!wl&&navigator.wakeLock){navigator.wakeLock.request("screen").then(function(x){wl=x;wl.addEventListener("release",function(){wl=null;});}).catch(function(){});}
  else if(!want&&wl){wl.release();wl=null;}}catch(x){}}
document.addEventListener("visibilitychange",function(){if(document.visibilityState==="visible")wake();});
document.addEventListener("toggle",function(e){var t=e.target;if(rendering||!t.dataset||!t.dataset.blk)return;var dy=day();(dy.open||(dy.open={}))[t.dataset.blk]=t.open;save();},true);
document.addEventListener("input",function(e){if(e.target.id!=="addq")return;var q=e.target.value.trim(),any=false;D._addq=q;
  app.querySelectorAll(".adg").forEach(function(g){var n=0;g.querySelectorAll(".adr").forEach(function(b){var hit=exHit(b.dataset.n,q);b.classList.toggle("hid",!hit);if(hit)n++;});g.classList.toggle("hid",!n);if(n)any=true;if(q&&n)g.open=true;var c=g.querySelector(".fvc");if(c)c.textContent=n;});exNoneT(any);});
function exNoneT(any){var x=app.querySelector(".exnone");if(x)x.classList.toggle("hid",any);}
document.addEventListener("input",function(e){if(e.target.id!=="favq")return;var q=e.target.value.trim();D._favq=q;
  app.querySelectorAll(".fvg:not(.adg)").forEach(function(g){var any=false;g.querySelectorAll(".fvr").forEach(function(b){var hit=exHit(b.dataset.n,q);b.classList.toggle("hid",!hit);var fr=b.querySelector(".fvrow");if(fr)fr.classList.toggle("hid",!hit);if(hit)any=true;});g.classList.toggle("hid",!any);if(q&&any)g.open=true;var c=g.querySelector(".fvc");if(c)c.textContent=g.querySelectorAll(".fvr:not(.hid)").length;});exNoneT(Object.keys(favCatalog()).some(function(n){return exHit(n,q);}));});
document.addEventListener("change",function(e){
  var t=e.target,dy,q=t.dataset;try{dy=day();}catch(x){dy={done:{},inp:{},skip:{},fin:{}};}
  if(q.a==="done"){ if(t.checked){dy.done[q.id]=1;autoNext(q.id);} else delete dy.done[q.id]; save(); render(); }
  else if(q.a==="eq"){ D.home[q.k]=t.checked; save(); keepRender(); }
  else if(q.a==="focus"){ D.focus=t.value; save(); keepRender(); }
  else if(q.a==="emph"){ D.emph=t.value; save(); keepRender(); }
  else if(q.a==="theme"&&own(THEMES,t.value)){ D.theme=t.value; save(); keepRender(); }
  else if(q.a==="statex"){ D.statEx=t.value; save(); keepRender(); }
  else if(q.a==="startp"&&own(STARTP,t.value)){ D.startP=t.value; D.runKm=STARTKM[t.value]||7; if(D.rs)rsKm(); var pp=STARTP[t.value][2]; Object.keys(pp).forEach(function(k){D.profile[k]=pp[k];}); save(); keepRender(); }
  else if(q.a==="norun"){ rsSet("n",t.checked); save(); keepRender(); }
  else if(q.rs==="w"||q.rs==="l"){ rsSet(q.rs,num(t.value)); save(); }
  else if(q.a==="skill"){ D.skills[q.k]=t.checked; save(); keepRender(); }
  else if(q.a==="stage"){ D.profile[q.k]=+t.value; save(); keepRender(); }
  else if(q.a==="pain"){ if(PAINN[q.k])D.pain[q.k]=t.checked; WK.key=""; save(); render(); }
  else if(q.a==="pauseto"){ if(D.pause){var pv2=t.value;D.pause.to=/^\d{4}-\d{2}-\d{2}$/.test(pv2)&&pv2>=D.pause.from?pv2:"";WK.key="";} save(); keepRender(); }
  else if(q.a==="pick"){ dy.pick=t.value; delete dy.fo; WK.key=""; save(); render(); }
  else if(q.set!=null){ var e2=dy.inp[q.id]||(dy.inp[q.id]={}),s=e2.s||(e2.s=[]); s[+q.set]=t.value;
    var n=+q.n, filled=0; for(var i=0;i<n;i++) if(num(s[i])!==null) filled++;
    if(filled>=n){dy.done[q.id]=1;autoNext(q.id);}
    save();document.body.classList.add("tmr");
    if(t.value!==""&&+q.rest>0){ var det=t.closest("details"), circuit=!!(det&&det.querySelector(".kind.z")), lastSet=+q.set===n-1;
      if(circuit?q.last==="1":!lastSet) startRest(+q.rest); }
    if(filled>=n){ var y=window.scrollY; render(); window.scrollTo(0,y); } }
  else if(q.psw!=null){ if(q.pk==="ws"||q.pk==="wa"){var e3=dy.inp[q.id]||(dy.inp[q.id]={}),A3=e3[q.pk]||(e3[q.pk]=[]),i3=+q.psw;if(i3>=0&&i3<20)A3[i3]=t.value===q.pv?"":t.value;save();} }
  else if(q.inp){ (dy.inp[q.id]||(dy.inp[q.id]={}))[q.inp]=t.value; save();
    /* A-077: the Added placeholder follows the bar just typed (target total − bar) */
    if(q.inp==="bar"){var ad=document.querySelector('[data-inp="add"][data-id="'+q.id+'"]'),bt=num(t.value);if(ad&&ad.dataset.tw)ad.placeholder=addPh(+ad.dataset.tw,bt!==null&&bt>=0?bt:+ad.dataset.bd);}
    psSync(q.id); }
  else if(q.ow!=null){ owRead(); owPsSync(); save(); }
  else if(q.fin==="mm"||q.fin==="ss"){ /* A-079: minutes + seconds → decimal minutes */ dy.fin[q.fin]=t.value; var fm=document.getElementById("f_min"),fs=document.getElementById("f_sec"),mv=msIn(fm?fm.value:dy.fin.mm,fs?fs.value:dy.fin.ss); dy.fin.min=mv===null?"":String(mv); save(); render(); }
  else if(q.fin){ dy.fin[q.fin]=t.value; save(); if(q.fin==="km"||q.fin==="min") render(); }
  else if(q.prof){ var v=num(t.value); if(v!==null&&v>=0){D.profile[q.prof]=v; save(); var ln=document.getElementById("lvlnote"); if(ln) ln.innerHTML=lvlNote(); if(D.onb) render();} }
  else if(q.goal&&D.goal){ if(q.goal==="d"){if(t.value===""||/^\d{4}-\d{2}-\d{2}$/.test(t.value)&&t.value>TODAY){if(t.value)D.goal.d=t.value;else delete D.goal.d;}}
    else{var gv=num(t.value);if(gv!==null&&gv>0){D.goal.v=GOALS[D.goal.k].u==="stage"?Math.max(1,Math.min(4,Math.round(gv))):Math.min(999,gv);D.goal.st=goalPos(D.goal).done;}}
    save(); keepRender(); }
  else if(q.start){ if(/^\d{4}-\d{2}-\d{2}$/.test(t.value)&&!isNaN(pd(t.value))){D.start=t.value; save(); render();} }
  else if(q.a==="bkin"&&t.files&&t.files[0]&&t.files[0].size>MAXBK){t.value="";D._msg="This file is too large for a backup (over 10 MB). Nothing was changed.";render();}
  else if(q.a==="bkin"&&t.files&&t.files[0]){var frb=new FileReader();frb.onload=function(){if(!restoreText(String(frb.result),D.onb?"mehr":"start")){D._msg="This file is not a valid backup.";render();}};frb.readAsText(t.files[0]);}
  else if(q.a==="gfile"&&t.files&&t.files[0]&&/\.(gpx|tcx)$/i.test(t.files[0].name||"")&&t.files.length===1&&D.tab==="run"&&t.files[0].size>TRKMAX){t.value="";dy.fin.gmsg="This run file is too large (over 20 MB). Nothing was imported.";save();render();}
  else if(q.a==="gfile"&&t.files&&t.files[0]){impPick(t,dy);}/* A-080: FIT, ZIP, GPX and TCX through one button */
});

