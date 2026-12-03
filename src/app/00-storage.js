(function(){
"use strict";
/* ================= Embedding guard ================= */
/* Inside a foreign frame (clickjacking) nothing is rendered or stored; only a short note with a link to the real app. */
var CANON="https://quannosaurus.github.io/Crusade/",framed=true;
try{framed=window.top!==window.self;}catch(x){}
if(framed){document.body.textContent="";var fp=document.createElement("p");fp.className="framed";fp.id="framed";
  fp.appendChild(document.createTextNode("This app does not run inside another page. Open it directly: "));
  var fl=document.createElement("a");fl.href=CANON;fl.target="_top";fl.rel="noopener noreferrer";fl.textContent=CANON;fp.appendChild(fl);
  document.body.appendChild(fp);return;}
/* ================= Storage ================= */
var KEY="kz_app_v3", PREVK="kz_app_v3_prev", memOnly=false;
function pad(n){return String(n).padStart(2,"0");}
function ds(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());}
function pd(s){var p=s.split("-");return new Date(+p[0],+p[1]-1,+p[2],12);}
/* A-038: results kept per date and offset (ADC, emptied at 20,000 entries). */
var ADC={},ADN=0;function addD(s,n){var k=s+"|"+n,v=ADC[k];if(v!==undefined)return v;var d=pd(s);d.setDate(d.getDate()+n);v=ds(d);if(++ADN>20000){ADC={};ADN=0;}ADC[k]=v;return v;}
/* A-038: day numbers are kept per date string (DNC), so long histories do not parse the same dates again and again. */
var DNC={};function dnum(s){var v=DNC[s];if(v===undefined){v=pd(s).getTime();if(typeof s==="string"&&s.length===10)DNC[s]=v;}return v;}
function diff(a,b){return Math.round((dnum(b)-dnum(a))/864e5);}
/* A-031: lookups only by own keys (a prototype name such as "constructor" or "__proto__" is never a table entry),
   real calendar dates, and sane limits for distance and minutes. */
function own(o,k){return o!=null&&typeof k==="string"&&Object.prototype.hasOwnProperty.call(o,k);}
function okKey(k){return typeof k==="string"&&!(k in Object.prototype)&&k!=="prototype";}
function dOK(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&ds(pd(s))===s;}
var DSOK={test:dOK},KMMAX=300,MINMAX=1440,TRKMAX=20*1024*1024;
function lim(v,hi){v=typeof v==="number"?v:num(v);return v!=null&&isFinite(v)&&v>0?Math.min(hi,v):null;}
var TODAY=ds(new Date());
function fresh(){return {v:3,onb:false,start:TODAY,profile:{pull:5,dips:8,push:15,expl:2,negmu:3,mu:0,hang:30,tuck:15,lsit:0,hollow:45,hsw:20,hsf:0,pike:6,flSt:0,plSt:0},ex:{},vr:{},logs:[],days:{},abs:0,runKm:6,tab:"start",mlen:"n",loc:"g",short:false,kickDays:[],focus:"bal",startP:"s1",pr:{},theme:"plain",skills:{hs:false,mu:false,ls:false,fl:false,pl:false},runI:4,obStep:0,seenFocus:true,pain:{w:false,s:false,e:false,k:false,b:false,a:false,h:false},pause:null,pauseH:[],bkAt:0,goal:null,goalsDone:[],goalNext:[],opt:{ready:false,rest:false,oa:false,tg:false},hold:{str:false,run:false,sk:false},easy:"",home:{b:true,s:true,k:false,d:false,p:false,w:false,r:false}};}
/* A-084: old exercise spellings → kept name (used by migNames(), which runs on load, so it stands before load()) */
var MIGN=[[/^Band Pull-[A]parts$/,"Band pull-aparts"],[/^Diamond Push-[U]ps$/,"Diamond push-ups"],[/^Pike Push-[U]ps$/,"Pike push-ups"],
  [/^Reverse [H]yperextension$/,"Reverse hyperextension"],[/^Band ro[w]$/,"Band rows"],[/^Single-leg glute bridge[s]$/,"Single-leg glute bridge"],
  [/^Reverse [B]utterfly$/,"Reverse fly machine"],[/^Chin-[U]ps$/,"Chin-ups"],[/^Push-[U]ps$/,"Push-ups"],[/^Hollow [B]ody [H]old$/,"Hollow body hold"]];
var MIGS=MIGN.map(function(x){return [new RegExp("(^|, )"+x[0].source.slice(1,-1)+"(?= \\d)","g"),x[1]];});
/* A-095 (finding H-1 of the code review A-091): storage robustness.
   BAD: the stored state could not be read (damaged text, or a shape the app cannot run on). The app then shows the page
   badPage() and writes nothing: the stored text stays exactly as it is until the user repairs it, restores a backup or
   starts again; on that step the damaged text moves to BADK (kept 30 days).
   SAVEF: the last save() failed (storage full or blocked); a note with the backup button stands on every page until a save works. */
var BAD=null,BADK="kz_app_v3_bad",SAVEF=false;
function shapeOK(v){var o=function(x){return x==null||(typeof x==="object"&&!Array.isArray(x));};
  return !!v&&typeof v==="object"&&!Array.isArray(v)&&!!v.profile&&typeof v.profile==="object"&&!Array.isArray(v.profile)&&
    (v.logs==null||(Array.isArray(v.logs)&&v.logs.every(function(l){return !!l&&typeof l==="object";})))&&o(v.days)&&o(v.ex)&&o(v.pr)&&o(v.vr);}
function load(){var raw=null,v=null;
  try{raw=localStorage.getItem(KEY);}catch(e){memOnly=true;return fresh();}
  try{v=raw==null?null:JSON.parse(raw);}catch(e){BAD={raw:raw,v:null};return fresh();}
  if(v&&v.profile){if(!shapeOK(v)){BAD={raw:raw,v:v};return fresh();}
    if(v.theme==null)v.theme="templar";/* A-078: a stored state from before Plain keeps templar */if(!Array.isArray(v.kickDays)){v.kickDays=(v.kickDay==null||v.kickDay===2)?[2,5]:(v.kickDay>=0?[v.kickDay]:[]);delete v.kickDay;}return v;}
  try{
    var o=JSON.parse(localStorage.getItem("kz_app_v2"))||JSON.parse(localStorage.getItem("kz_app_v1"));
    if(o&&o.profile){var f=fresh();["profile","logs","start","runKm","home","loc","mlen","abs"].forEach(function(k){if(o[k]!=null)f[k]=o[k];});f.onb=true;f.theme="templar";return f;}
  }catch(e){}
  if(v&&typeof v==="object"&&Object.keys(v).length)BAD={raw:raw,v:null};/* data is stored, but it is no state (an empty object or a bare value counts as nothing) */
  return fresh();}
/* a start step that fails on the stored state (migrations) puts it aside the same way instead of leaving an empty page */
function bootBad(){if(!BAD){var raw=null,v=null;try{raw=localStorage.getItem(KEY);v=JSON.parse(raw);}catch(x){}BAD={raw:raw,v:v&&typeof v==="object"?v:null};}D=fresh();}
function badKeep(){if(!BAD||typeof BAD.raw!=="string")return false;try{localStorage.setItem(BADK,JSON.stringify({at:Date.now(),raw:BAD.raw}));return true;}catch(x){return false;}}
var D=load();
(function(){try{var q=new URLSearchParams(location.search).get("theme");if(q&&!D.onb&&!D.logs.length&&/^[a-z]+$/.test(q))D.pendingTheme=q;}catch(x){}})();
(function(){delete D.loveOK;var f=fresh();if(D.skills==null&&D.onb)D.skills={hs:true,mu:true,ls:true,fl:false,pl:false};Object.keys(f).forEach(function(k){if(D[k]==null){D[k]=f[k];if(k==="focus")D.seenFocus=false;}});Object.keys(f.profile).forEach(function(k){if(D.profile[k]==null)D.profile[k]=f.profile[k];});Object.keys(f.skills).forEach(function(k){if(D.skills[k]==null)D.skills[k]=f.skills[k];});})();
/* A-094: tables of migKeys (below); declared here because the start runs the migrations before the rest is set up */
var MIGK={c_sq:{k:"l_sq",n:["Barbell back squat","Dumbbell Bulgarian split squat","Leg press","Assisted pistol squat"],alt:[1,0,2,3],std:{KC:1}},
  sh_er:{k:"s_er",n:["Band external rotation","Side-lying dumbbell external rotation","Side-lying external rotation, no weight","Cable external rotation"],alt:[3,0,1],std:{HO:1}}},
  MIGKX=/^(mx_|fav_)?(c_sq|sh_er)#(\d+)$/;
(function(){try{if(migTitles(D.logs))save();}catch(e){bootBad();}})();
(function(){try{if(migNames(D))save();}catch(e){bootBad();}})();
(function(){try{if(migKeys(D))save();}catch(e){bootBad();}})();
(function(){try{var p=JSON.parse(localStorage.getItem(BADK));if(p&&!(typeof p.at==="number"&&Date.now()-p.at<30*864e5))localStorage.removeItem(BADK);}catch(x){try{localStorage.removeItem(BADK);}catch(y){}}})();
(function(){try{if(localStorage.getItem(PREVK)&&!prevSt())localStorage.removeItem(PREVK);}catch(x){}})();
(function(){var cut=addD(TODAY,-14);Object.keys(D.days||{}).forEach(function(k){if(k<cut)delete D.days[k];});})();
var holdSave=false;
function save(){if(holdSave||BAD)return;try{localStorage.setItem(KEY,JSON.stringify(D));SAVEF=false;memOnly=false;}catch(e){SAVEF=true;}svMark();}
/* A-095: the note of a failed save, on every page (render0) and at once on the open page (svMark) */
function svHTML(){return SAVEF||memOnly?'<div class="warn" id="svwarn" role="alert">Not saved on this device: the storage is full or blocked. Your latest changes live only in this open page. <button type="button" class="b" data-a="bkfile">Save backup file</button></div>':"";}
function svMark(){try{var a=document.getElementById("app"),w=document.getElementById("svwarn"),on=SAVEF||memOnly;if(on&&!w&&a&&a.firstChild&&!rendering)a.insertAdjacentHTML("afterbegin",svHTML());else if(!on&&w)w.parentNode.removeChild(w);}catch(x){}}
function day(s){s=s||TODAY;if(!D.days[s])D.days[s]={done:{},inp:{},skip:{},pick:null,run:null,fin:{},noKick:false};var d=D.days[s];d.skip=d.skip||{};return d;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c];});}
function num(v){var x=parseFloat(String(v==null?"":v).replace(",","."));return isNaN(x)?null:x;}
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
/* Backup import: keep only known fields with the expected types, so a foreign backup cannot inject markup or odd values. */
/* A-038: up to LOGMAX entries are kept (was 2000); cleanImport.cut tells how many the last import would leave out. */
var LOGMAX=20000;
/* A-105: cleanImport in named steps. Each takes the backup n (read only) and the new state b (filled); they run in the
   order of the old function. The two small readers are the old local helpers, now named. */
function ciStr(v,m){return typeof v==="string"?v.slice(0,m||300):"";}
function ciNum(v){v=+v;return isFinite(v)?v:0;}
function cleanImport(n){var b=fresh();
  ciBasics(n,b);ciLogs(n,b);ciStores(n,b);ciGyms(n,b);ciLists(n,b);
  migKeys(b);/* A-094 */
  migNames(b);
  return b;}
/* basics: dates, profile, switches, pause, pain, days, place */
function ciBasics(n,b){var DS=DSOK,str=ciStr,numv=ciNum;
  if(typeof n.start==="string"&&DS.test(n.start))b.start=n.start;
  Object.keys(b.profile).forEach(function(k){if(n.profile&&n.profile[k]!=null)b.profile[k]=Math.max(0,Math.min(999,numv(n.profile[k])));});
  ["onb","seenFocus","short"].forEach(function(k){if(typeof n[k]==="boolean")b[k]=n[k];});
  if(["bal","str","run"].indexOf(n.focus)>=0)b.focus=n.focus;
  if(n.skills&&typeof n.skills==="object")Object.keys(b.skills).forEach(function(k){if(typeof n.skills[k]==="boolean")b.skills[k]=n.skills[k];});
  if(n.home&&typeof n.home==="object")Object.keys(EQ).forEach(function(k){b.home[k]=n.home[k]===true;});
  if(Array.isArray(n.kickDays))b.kickDays=n.kickDays.map(Number).filter(function(x,i,a){return x>=0&&x<=6&&x===Math.floor(x)&&a.indexOf(x)===i;}).slice(0,7);
  else if(own(n,"kickDay")){var kd=n.kickDay;b.kickDays=(kd==null||kd===2)?[2,5]:(typeof kd==="number"&&kd>=0&&kd<=6&&kd===Math.floor(kd)?[kd]:[]);}
  ["runKm","runI"].forEach(function(k){if(n[k]!=null&&n[k]!==""&&isFinite(+n[k]))b[k]=Math.max(0,Math.min(99,+n[k]));});
  if(n.opt&&typeof n.opt==="object")["ready","rest","oa","tg"].forEach(function(k){b.opt[k]=n.opt[k]===true;});
  if(n.hold&&typeof n.hold==="object"&&!Array.isArray(n.hold))["str","run","sk"].forEach(function(k){b.hold[k]=own(n.hold,k)&&n.hold[k]===true;});
  if(n.per==="12w"||n.per==="1y"||n.per==="all")b.per=n.per;/* A-055 b: stats period, allowed values only */
  ["easy","easyP","holdR"].forEach(function(k){if(typeof n[k]==="string"&&DS.test(n[k]))b[k]=n[k];});
  /* P-7: pause mode and the ended pauses (for streaks, plateau boost and the Skill Trial gap). */
  if(n.pause&&typeof n.pause==="object"&&DS.test(n.pause.from))b.pause={from:n.pause.from,to:typeof n.pause.to==="string"&&DS.test(n.pause.to)&&n.pause.to>=n.pause.from?n.pause.to:"",why:n.pause.why==="ill"?"ill":"pause"};
  if(Array.isArray(n.pauseH))b.pauseH=n.pauseH.filter(function(x){return x&&DS.test(x.f)&&DS.test(x.t)&&x.t>=x.f;}).slice(-30).map(function(x){return {f:x.f,t:x.t};});
  if(n.bkAt!=null)b.bkAt=Math.max(0,Math.min(1e5,Math.floor(numv(n.bkAt))));
  if(typeof n.bkDate==="string"&&DS.test(n.bkDate))b.bkDate=n.bkDate;
  if(n.bkTs!=null&&numv(n.bkTs)>0)b.bkTs=Math.floor(numv(n.bkTs));
  if(n.abs!=null)b.abs=Math.max(0,Math.min(ABS.length-1,Math.floor(numv(n.abs))));
  /* Only the regions the backup holds (an old one has wrist/shoulder/elbow only; missing regions count as off). */
  if(n.pain&&typeof n.pain==="object"){b.pain={};Object.keys(PAINN).forEach(function(k){if(Object.prototype.hasOwnProperty.call(n.pain,k))b.pain[k]=n.pain[k]===true;});}
  if(own(STARTP,n.startP))b.startP=n.startP;
  b.days=cleanDays(n.days);
  if(n.loc==="h"||n.loc==="g")b.loc=n.loc; if(n.mlen==="k"||n.mlen==="n")b.mlen=n.mlen;
}
/* the entries: filter, sort, cut at LOGMAX, one clean entry each, titles */
function ciLogs(n,b){var DS=DSOK,str=ciStr,numv=ciNum;
  var lv=(Array.isArray(n.logs)?n.logs:[]).filter(function(l){return l&&typeof l==="object"&&DS.test(l.d)&&typeof l.id==="string"&&/^[A-Z]{2}$/.test(l.id);});cleanImport.cut=Math.max(0,lv.length-LOGMAX);
  /* A-054 (N-7): sorted by date (stable), so a cut keeps the newest entries even in a file edited by hand */
  lv=lv.map(function(l,i){return [l,i];}).sort(function(x,y){return x[0].d<y[0].d?-1:x[0].d>y[0].d?1:x[1]-y[1];}).map(function(x){return x[0];});
  b.logs=lv.slice(-LOGMAX).map(function(l){return ciLog(l);});
  migTitles(b.logs);
}
/* one entry of a backup, field by field (the markers keep the fields of their order) */
function ciLog(l){var DS=DSOK,str=ciStr,numv=ciNum;
    var o={d:l.d,id:l.id,t:str(l.t,60)};if(l.rpe!=null)o.rpe=Math.max(0,Math.min(10,numv(l.rpe)));if(l.note!=null)o.note=str(l.note);if(l.sum!=null)o.sum=str(l.sum);if(l.abs!=null)o.abs=l.abs?1:0;
    if(l.km!=null)o.km=lim(numv(l.km),KMMAX)||0;if(l.cb!=null)o.cb=l.cb?1:0;if(l.rd===1||l.rd===2||l.rd===3)o.rd=l.rd;if(l.min!=null)o.min=lim(numv(l.min),MINMAX)||0;if(l.lg!=null)o.lg=l.lg?1:0;if(l.bl!=null)o.bl=l.bl?1:0;if(l.tg===1||l.tg===true)o.tg=1;
    /*A-081>*/if(l.id==="EX"&&typeof l.xa==="string"&&own(EXA,l.xa))o.xa=l.xa;/*<A-081*/
    /*A-088>*/if((l.id==="KA"||l.id==="KB"||l.id==="KC")&&typeof l.fo==="string"&&own(FOV,l.fo))o.fo=l.fo;/*<A-088*/
    /*A-092>*/if((l.id==="CH"||l.id==="TE")&&Array.isArray(l.gw)){var gw=[];l.gw.forEach(function(f){if(typeof f==="string"&&okKey(f)&&own(TFN,f)&&gw.indexOf(f)<0&&gw.length<10)gw.push(f);});if(gw.length)o.gw=gw;}/*<A-092*/
    /*A-080>*/[["hr",30,240],["hm",30,240],["kc",1,20000],["asc",1,20000],["im",1,MINMAX],["fi",1,4294967294]].forEach(function(x){var v=l[x[0]];if(typeof v==="number"&&v===Math.floor(v)&&v>=x[1]&&v<=x[2])o[x[0]]=v;});/*<A-080*/
    if(l.vs&&typeof l.vs==="object"&&!o.bl){o.vs=vsZero();VPAT.forEach(function(p){o.vs[p]=Math.max(0,Math.min(60,Math.floor(numv(l.vs[p]))));});}if(o.vs&&l.vm!=null)o.vm=Math.max(0,Math.min(VMAP,Math.floor(numv(l.vm))));
    if(Array.isArray(l.sk))o.sk=l.sk.filter(function(x){return ["hs","mu","ls","fl","pl"].indexOf(x)>=0;});
    if(Array.isArray(l.m))o.m=l.m.filter(function(x){return own(MMOD,x);});
    if(l.pr!=null)o.pr=Math.max(0,Math.min(20,Math.floor(numv(l.pr))));
    if(l.ex&&typeof l.ex==="object"){o.ex={};Object.keys(l.ex).slice(0,60).forEach(function(k){var v=l.ex[k];if(/^[a-z0-9_:#]+$/.test(k)&&okKey(k)&&Array.isArray(v))o.ex[k]=[numv(v[0]),numv(v[1])];});}
    if(l.exs&&typeof l.exs==="object"&&!Array.isArray(l.exs)){var xs={};Object.keys(l.exs).slice(0,60).forEach(function(k){var v=l.exs[k];if(/^[a-z0-9_:#]+$/.test(k)&&okKey(k)&&Array.isArray(v)){var a=setsArr(v);if(a.length)xs[k]=a;}});if(Object.keys(xs).length)o.exs=xs;}
    /*A-090>*/if(o.exs&&l.ws&&typeof l.ws==="object"&&!Array.isArray(l.ws)){var wq={};Object.keys(l.ws).slice(0,60).forEach(function(k){var a=l.ws[k];if(!own(o.exs,k)||!Array.isArray(a)||a.length!==o.exs[k].length)return;if(a.every(function(x){return typeof x==="number"&&isFinite(x)&&x>=0&&x<=999;}))wq[k]=a.map(function(x){return Math.round(x*10)/10;});});if(Object.keys(wq).length)o.ws=wq;}/*<A-090*/
    if(l.tv&&typeof l.tv==="object"){o.tv={};Object.keys(l.tv).forEach(function(k){if(/^[a-z]+$/.test(k)&&okKey(k))o.tv[k]=numv(l.tv[k]);});}
    return o;}
/* stores and choices: variants, records, kit, bar */
function ciStores(n,b){var DS=DSOK,str=ciStr,numv=ciNum;
  if(n.ex&&typeof n.ex==="object")Object.keys(n.ex).slice(0,500).forEach(function(k){var e=n.ex[k];if(/^[a-z0-9_]+#\d+$/.test(k)&&okKey(k)&&e&&typeof e==="object"){var x=b.ex[k]={r:numv(e.r),w:numv(e.w),d:DS.test(e.d)?e.d:"",hold:!!e.hold,n:str(e.n,80)};if(e.stall!=null)x.stall=numv(e.stall);if(Array.isArray(e.s)){var sa=setsArr(e.s);if(sa.length)x.s=sa;}if(e.lad!=null){var ld=Math.round(numv(e.lad));if(ld>=1&&ld<=5)x.lad=ld;}}});
  if(n.pr&&typeof n.pr==="object")Object.keys(n.pr).slice(0,500).forEach(function(k){var e=n.pr[k];if(/^[a-z0-9_:#]+$/.test(k)&&okKey(k)&&e&&typeof e==="object"){var x=b.pr[k]={sc:numv(e.sc),r:numv(e.r),w:numv(e.w),d:DS.test(e.d)?e.d:"",n:str(e.n,80)};if(e.p!=null)x.p=numv(e.p);if(e.km!=null)x.km=lim(numv(e.km),KMMAX)||0;if(e.min!=null)x.min=lim(numv(e.min),MINMAX)||0;}});
  if(typeof n.emph==="string"&&EMPH.some(function(x){return x[0]===n.emph;}))b.emph=n.emph; if(typeof n.seenFav==="boolean")b.seenFav=n.seenFav; if(typeof n.favP==="boolean")b.favP=n.favP; if(Array.isArray(n.fav))b.fav=n.fav.filter(function(x){return typeof x==="string"&&x.length<90&&okKey(x);}).slice(0,20); if(own(THEMES,n.theme))b.theme=n.theme;else b.theme="templar";/* A-078: a backup without a valid theme keeps the look it had (templar); only fresh() starts in Plain */ if(Array.isArray(n.honSeen))b.honSeen=n.honSeen.filter(function(x){return typeof x==="string"&&x.length<40&&okKey(x);}).slice(0,50);
  if(n.kitD&&typeof n.kitD==="object")Object.keys(n.kitD).slice(0,500).forEach(function(k){if(/^[a-z0-9_]{1,40}$/.test(k)&&okKey(k)&&typeof n.kitD[k]==="string"&&DS.test(n.kitD[k]))(b.kitD=b.kitD||{})[k]=n.kitD[k];});
  if(n.bar&&typeof n.bar==="object"){b.bar={};Object.keys(n.bar).slice(0,200).forEach(function(k){var x=n.bar[k];if(okKey(k)&&k.length<90&&typeof x==="number"&&isFinite(x)&&x>=0&&x<=60)b.bar[k]=Math.round(x*2)/2;});}
  if(Array.isArray(n.kit))b.kit=n.kit.filter(function(x){return typeof x==="string"&&"kbdsr".indexOf(x)>=0&&x.length===1;}).filter(function(x,i,a){return a.indexOf(x)===i;});
}
/* gym profiles (A-086) */
function ciGyms(n,b){var DS=DSOK,str=ciStr,numv=ciNum;
  /*A-086>*/if(Array.isArray(n.gyms)){var gl=[];n.gyms.forEach(function(g){if(gl.length>=GYMMAX||!g||typeof g!=="object"||Array.isArray(g)||!own(g,"n")||typeof g.n!=="string")return;var nm=g.n.replace(/\s+/g," ").trim().slice(0,GYMNM);if(!nm||gl.some(function(x){return x.n===nm;}))return;
    var m=own(g,"m")&&Array.isArray(g.m)?g.m.filter(function(x,i,a){return typeof x==="string"&&okKey(x)&&own(GYMQ,x)&&a.indexOf(x)===i;}):[];var gi=function(x){var r=-1;GYMEQ.forEach(function(e,i){if(e[0]===x)r=i;});return r;};gl.push({n:nm,m:m.sort(function(x,y){return gi(x)-gi(y);})});});
    if(gl.length){b.gyms=gl;var gs=n.gymSel;if(typeof gs==="number"&&gs%1===0&&gs>=0&&gs<gl.length)b.gymSel=gs;}}/*<A-086*/
}
/* lists and goals: templates, never, favourites asked, goal, next goals, goals done, variant choices */
function ciLists(n,b){var DS=DSOK,str=ciStr,numv=ciNum;
  if(Array.isArray(n.owT))b.owT=n.owT.filter(function(t){return t&&typeof t==="object"&&typeof t.nm==="string"&&t.nm.trim()&&Array.isArray(t.ex);}).slice(-OWTMAX).map(function(t){
    return {nm:t.nm.trim().slice(0,40),ex:t.ex.filter(function(x,i,arr){return typeof x==="string"&&x.length>0&&x.length<90&&okKey(x)&&arr.indexOf(x)===i;}).slice(0,OWMAX)};}).filter(function(t){return t.ex.length;});
  ["never","favAsk","favQ"].forEach(function(k){if(Array.isArray(n[k])){var a=n[k].filter(function(x,i,arr){return typeof x==="string"&&x.length>0&&x.length<90&&okKey(x)&&arr.indexOf(x)===i;}).slice(-200);if(k==="never")a=a.slice(-100);if(k==="favQ")a=a.slice(-20);b[k]=a;}});
  b.goal=cleanGoal(n.goal,DS);
  if(Array.isArray(n.goalNext))b.goalNext=n.goalNext.filter(function(x){return x&&typeof x==="object"&&typeof x.k==="string"&&own(GOALS,x.k)&&okKey(x.k)&&isFinite(+x.v)&&+x.v>0&&+x.v<=100000;}).slice(0,2).map(function(x){return {k:x.k,v:Math.round(+x.v*100)/100};});
  if(Array.isArray(n.goalsDone))b.goalsDone=n.goalsDone.map(function(x){var g=cleanGoal(x,DS);return g&&DS.test(x.d)?{k:g.k,v:g.v,d:x.d,r:x.r==="e"?"e":"f"}:null;}).filter(Boolean).slice(-30);
  if(n.vr&&typeof n.vr==="object")Object.keys(n.vr).slice(0,300).forEach(function(k){if(vrKeyOK(k))b.vr[k]=Math.max(0,Math.min(20,Math.floor(numv(n.vr[k]))));});
}
/* Goal from a backup: known catalogue key, numbers in range, dates checked, check values capped (P-1). */
function cleanGoal(g,DS){if(!g||typeof g!=="object"||typeof g.k!=="string"||!Object.prototype.hasOwnProperty.call(GOALS,g.k))return null;
  var nv=function(v){v=+v;return isFinite(v)?Math.max(0,Math.min(999,v)):0;},o={k:g.k,v:nv(g.v),b:nv(g.b),s:DS.test(g.s)?g.s:TODAY};
  if(GOALS[g.k].u==="stage")o.v=Math.max(1,Math.min(4,Math.round(o.v)));if(!o.v)o.v=1;
  if(typeof g.d==="string"&&DS.test(g.d))o.d=g.d;if(g.st!=null)o.st=Math.max(0,Math.min(9,Math.floor(nv(g.st))));if(typeof g.s0==="number"&&isFinite(g.s0))o.s0=Math.max(0,Math.min(9,Math.floor(nv(g.s0))));if(g.fh)o.fh=1;
  if(g.np!=null)o.np=Math.max(0,Math.min(99,Math.floor(nv(g.np))));if(["e","s","v"].indexOf(g.pm)>=0)o.pm=g.pm;if(typeof g.pz==="string"&&DS.test(g.pz))o.pz=g.pz;if(g.pk)o.pk=1;if(typeof g.lp==="string"&&DS.test(g.lp))o.lp=g.lp;if(typeof g.cw==="string"&&DS.test(g.cw))o.cw=g.cw;if(g.ck!=null&&isFinite(+g.ck))o.ck=nv(g.ck);if(g.nb&&GOALS[g.k].g==="k")o.nb=1;
  o.h=(Array.isArray(g.h)?g.h:[]).filter(function(x){return Array.isArray(x)&&DS.test(x[0]);}).slice(-12).map(function(x){return [x[0],nv(x[1])];});
  return o;}
/* Variant choice keys (A-022): "<loc>|<key>" with loc g gym, h home, m Field kit and key = vkey(it): an item key
   (also mx_/fav_ prefixed), an iso/test key, or "f:"+name of a fixed item. Bare keys of the old form stay accepted.
   Prototype names are refused in any part. */
var VRK=/^(?:[ghm]\|)?(?:[a-z0-9_]{1,60}|f:[A-Za-z0-9 '\u2019(),.\/:+&\u00b0\u00d7\u2013-]{1,90})$/;
function vrKeyOK(k){return typeof k==="string"&&VRK.test(k)&&!/(^|[|:])(__proto__|constructor|prototype)$/.test(k)&&k.indexOf("__proto__")<0;}
/* Day progress (A-014): today's ticks, entries and choices, last 14 days, every value type-checked. */
function cleanDays(n){var out={},DS=DSOK,K=/^[A-Za-z0-9_:#-]{1,40}$/,cut=addD(TODAY,-14);if(!n||typeof n!=="object")return out;
  function sv(v,m){return typeof v==="string"?v.slice(0,m):(typeof v==="number"&&isFinite(v)?v:"");}
  function flags(o){var r={};if(o&&typeof o==="object")Object.keys(o).slice(0,400).forEach(function(k){if(K.test(k)&&okKey(k)&&o[k])r[k]=true;});return r;}
  Object.keys(n).filter(function(k){return DS.test(k)&&k>=cut;}).slice(0,20).forEach(function(k){var d=n[k];if(!d||typeof d!=="object")return;
    var o={done:flags(d.done),inp:{},skip:flags(d.skip),pick:typeof d.pick==="string"&&/^[A-Z]{2}$/.test(d.pick)?d.pick:null,run:own(RUNT,d.run)?d.run:null,fin:{},noKick:d.noKick===true};if(d.kit===true)o.kit=true;if(d.xr===true)o.xr=true;if(typeof d.ex==="string"&&own(EXA,d.ex))o.ex=d.ex;if(typeof d.fo==="string"&&own(FOV,d.fo))o.fo=d.fo;if(d.tg){var tgc=tgClean(d.tg);if(tgc)o.tg=tgc;}if(typeof d.tgs==="string"&&TGIDL.indexOf(d.tgs)>=0)o.tgs=d.tgs;if(d.ready===1||d.ready===2||d.ready===3)o.ready=d.ready;
    if(Array.isArray(d.add)){var ad=d.add.filter(function(x,i,arr){return typeof x==="string"&&x.length>0&&x.length<90&&okKey(x)&&arr.indexOf(x)===i;}).slice(0,12);if(ad.length)o.add=ad;}
    if(d.open&&typeof d.open==="object")o.open=flags(d.open);
    if(d.inp&&typeof d.inp==="object")Object.keys(d.inp).slice(0,400).forEach(function(q){var e=d.inp[q];if(!K.test(q)||!okKey(q)||!e||typeof e!=="object")return;var r={};
      if(Array.isArray(e.s))r.s=e.s.slice(0,20).map(function(x){return x==null?null:String(sv(x,12));});if(e.w!=null)r.w=String(sv(e.w,12));if(e.bar!=null)r.bar=String(sv(e.bar,12));if(e.add!=null)r.add=String(sv(e.add,12));if(e.pw===1||e.pw===true)r.pw=1;["ws","wa"].forEach(function(z){if(Array.isArray(e[z]))r[z]=e[z].slice(0,20).map(function(x){return x==null?"":String(sv(x,12));});});o.inp[q]=r;});
    var f=d.fin;if(f&&typeof f==="object"){if(f.rpe!=null&&isFinite(+f.rpe))o.fin.rpe=Math.max(0,Math.min(10,+f.rpe));if(typeof f.note==="string")o.fin.note=f.note.slice(0,300);
      ["km","min","dur"].forEach(function(x){if(f[x]!=null)o.fin[x]=sv(f[x],12);});if(typeof f.oan==="string")o.fin.oan=f.oan.slice(0,40);if(typeof f.gmsg==="string")o.fin.gmsg=f.gmsg.slice(0,200);}
    out[k]=o;});
  return out;}
/* Backup = the full user state including day progress. Left out on purpose: transient UI state and the love key
   (kz_love_k lives outside D). bkTs marks when this backup was made, so a restore counts as backed up. */
var BKSKIP=["tab","obStep","pendingTheme","wantLove","statEx","loveOK"],MAXBK=10*1024*1024;
function bkJSON(){var o=JSON.parse(JSON.stringify(D));Object.keys(o).forEach(function(k){if(k.charAt(0)==="_"||BKSKIP.indexOf(k)>=0)delete o[k];});o.bkTs=Date.now();return JSON.stringify(o);}
function markBk(){D.bkTs=Date.now();D.bkAt=D.logs.length;D.bkDate=TODAY;save();}
/* Passive reminder on the start page: last backup over 7 days ago or 5+ new entries since; without any backup from the 3rd entry. */
function bkDue(){var n=D.logs.length,last=D.bkTs?ds(new Date(D.bkTs)):(D.bkDate||"");
  if(!last)return n>=3?{none:1,n:n}:null;var dd=diff(last,TODAY),nn=n-(D.bkAt||0);return (dd>7||nn>=5)?{d:dd,n:Math.max(0,nn)}:null;}
function bkName(){return "crusade-backup-"+TODAY+".json";}
function saveBackupFile(){var txt=bkJSON(),f=null;try{f=new File([txt],bkName(),{type:"application/json"});}catch(x){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:"Crusade backup"}).then(function(){markBk();D._msg="Backup shared. Keep it somewhere safe, e.g. Google Drive.";render();}).catch(function(){});return;}
  markBk();
  var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"application/json"}));a.download=bkName();document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);
  D._msg="Backup file saved to your downloads.";render();}
/* A-031: a restore is checked and rendered in memory first; only when that works is it saved. The replaced state is kept
   one generation under PREVK ("Undo restore" for 1 day). Replacing a state that holds entries asks first with a preview line. */
var RSP=null;
function parseBk(txt){if(typeof txt!=="string"||txt.length>MAXBK)return null;try{var n=JSON.parse(txt);if(!n||typeof n!=="object"||!n.profile||!n.logs)return null;var b=cleanImport(n);parseBk.cut=cleanImport.cut||0;b.onb=true;if(b.bkTs){b.bkAt=b.logs.length;b.bkDate=ds(new Date(b.bkTs));}return b;}catch(x){return null;}}
function restoreText(txt,where){var b=parseBk(txt);if(!b)return false;var cut=parseBk.cut||0;
  /* A-038: a backup that would be cut always goes through the preview card with a hint, never silently. */
  if((D.logs&&D.logs.length)||cut){RSP={b:b,where:where||"start",cut:cut};D._msg="";render();window.scrollTo(0,0);var rq=document.getElementById("rsqt");if(rq){rq.tabIndex=-1;rq.focus({preventScroll:true});}return true;}
  return applyState(b,where,rsToast(b),true);}
function rsToast(b){return "Restored: "+b.logs.length+" entries. Welcome back.";}
function bkLine(b){var n=b.logs.length,l=n?b.logs.reduce(function(m,x){return x.d>m?x.d:m;},""):"";return n+(n===1?" entry":" entries")+(l?", last "+dLab(l):"");}
function rsHTML(){if(!RSP)return "";var cur=(D.logs||[]).length;
  return '<div class="card rsq" role="alertdialog" aria-labelledby="rsqt"><div class="sec"><h2 id="rsqt">Restore this backup?</h2><p class="q">Backup: '+esc(bkLine(RSP.b))+'</p>'+(RSP.cut?'<p class="warn rscut">This backup holds '+(RSP.b.logs.length+RSP.cut)+' entries. The app keeps the newest '+LOGMAX.toLocaleString("en")+', so the oldest '+RSP.cut+(RSP.cut===1?' entry':' entries')+' would be left out. Keep the file: nothing is deleted from it.</p>':'')+'<p class="muted">It replaces your current data ('+cur+(cur===1?' entry':' entries')+'). You can undo this for one day.</p><div class="row"><button type="button" class="b red" data-a="rsok">Replace with backup</button><button type="button" class="b" data-a="rsno">Cancel</button></div></div></div>';}
function keepPrev(o){try{var c={};Object.keys(o).forEach(function(k){if(k.charAt(0)!=="_")c[k]=o[k];});localStorage.setItem(PREVK,JSON.stringify({at:Date.now(),s:c}));}catch(x){}}
function prevSt(){try{var p=JSON.parse(localStorage.getItem(PREVK));if(p&&typeof p.at==="number"&&p.s&&typeof p.s==="object"&&p.s.profile&&Array.isArray(p.s.logs)&&Date.now()-p.at<864e5&&Date.now()>=p.at)return p;}catch(x){}return null;}
function applyState(b,where,toast,prev){var old=D,bad=false;RSP=null;D=b;D.tab=where||"start";D._toast=toast;
  /* A-106: save() stays quiet only while the new state is drawn; the switch comes back in finally */
  holdSave=true;try{render0();}catch(e){bad=true;}finally{holdSave=false;}
  if(bad){rendering=false;D=old;D._msg="This backup could not be shown, so nothing was changed.";render();return true;}
  if(BAD){badKeep();BAD=null;prev=false;app.removeAttribute("data-bad");}/* A-095: leaving the damaged-data page; the damaged text is kept apart */if(prev)keepPrev(old);else{try{localStorage.removeItem(PREVK);}catch(x){}}save();window.scrollTo(0,0);return true;}
function undoRestore(){var p=prevSt();if(!p)return false;var b=p.s;b.onb=true;applyState(b,"mehr","Restore undone. Your earlier data is back.",false);return true;}
function askPersist(){try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(function(p){if(!p)navigator.storage.persist();});}catch(x){}}
function fmtKg(w){return String(w);}

