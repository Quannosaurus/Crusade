/* ================= Pose pictograms ================= */
/* Each pose: P = pelvis [x,y]; t = torso angle (pelvis -> neck); a1/a2 = arm [upper, fore]; l1/l2 = leg [thigh, shin].
   Angles in degrees, 0 = right, 90 = down, -90 = up. Index 1 = near limb, 2 = far limb (drawn dimmer).
   Extras: ring = [[x,y,r]], box = [x,y,w,h], wall = x, bar = y, nf = no floor, arrow = [[x1,y1,x2,y2]]. */
var PL={t:14,h:4.3,u:8,f:7.5,th:10.5,sh:10.5};
var STAND={P:[32,23],t:-90,a1:[100,95],a2:[80,85],l1:[93,90],l2:[87,90]};
var SUP={P:[38,41.5],t:180,a1:[5,0],a2:[0,-5],l1:[-55,55],l2:[-60,50]};
var QUAD={P:[42,33],t:198,a1:[90,90],a2:[88,92],l1:[90,0],l2:[92,2]};
var HK={P:[30,33.5],t:-93,a1:[60,30],a2:[70,40],l1:[0,90],l2:[110,180]};
var PRONE={P:[38,41.5],t:180,a1:[175,180],a2:[178,182],l1:[0,0],l2:[2,2]};
function pz(base,o){var r={};for(var k in base)r[k]=base[k];for(var k2 in o)r[k2]=o[k2];return r;}
var POSES={
 "Supine belly breathing":pz(SUP,{a1:[20,-10],a2:[15,-15]}),
 "Pelvic tilts":pz(SUP,{arrow:[[40,36,40,30]]}),
 "Glute bridge":{P:[36,33],t:146,a1:[8,0],a2:[6,-2],l1:[-11,76],l2:[-14,72]},
 "March in place with arm swings":pz(STAND,{l1:[5,90],a1:[130,110],a2:[45,10]}),
 "Arm circles":pz(STAND,{a1:[-55,-55],a2:[-125,-125],ring:[[32,9,10]],vb:"-6 -14 76 62"}),
 "Hip hinge, hands on hips":{P:[28,24],t:-35,a1:[150,119],a2:[145,115],l1:[82,100],l2:[86,96]},
 "Neck CARs":pz(STAND,{ring:[[32,4,5.5]]}),
 "Shoulder CARs":pz(STAND,{a1:[-95,-95],ring:[[32,9,9]],vb:"-6 -14 76 62"}),
 "Hip CARs on all fours":pz(QUAD,{l1:[30,100],ring:[[42,33,7]]}),
 "Wrist and ankle circles":pz(STAND,{a1:[60,0],ring:[[44,17,3.5],[32,44,3.5]]}),
 "Sphinx":{P:[40,41.5],t:-153,a1:[90,180],a2:[92,182],l1:[0,0],l2:[2,2]},
 "Quadruped T-spine rotation":pz(QUAD,{a1:[-100,160],arrow:[[24,18,32,14]],vb:"-6 -14 76 62"}),
 "Open book":pz(SUP,{a1:[-100,-120],a2:[10,5],arrow:[[30,26,20,30]]}),
 "Prone Y raises":pz(PRONE,{t:-175,a1:[-172,-172],a2:[-170,-170]}),
 "Chin tucks lying":pz(SUP,{ring:[[19,41,4.5]]}),
 "Floor angels":pz(SUP,{a1:[180,180],a2:[200,160]}),
 "Half-kneeling hip flexor stretch":HK,
 "90/90 windshield wipers":{P:[30,42],t:-90,a1:[130,100],a2:[125,95],l1:[-40,50],l2:[-30,60],arrow:[[38,30,46,30]]},
 "World's greatest stretch":{P:[30,31],t:-20,a1:[-80,-85],a2:[95,90],l1:[15,90],l2:[148,150],vb:"-6 -14 76 62"},
 "Adductor rock-back":pz(QUAD,{l1:[0,0],arrow:[[50,26,40,26]]}),
 "Cossack squat":{P:[32,30],t:-90,a1:[60,-30],a2:[120,-150],l1:[150,100],l2:[42,42]},
 "Wrist prep on all fours":pz(QUAD,{ring:[[28,44,4]]}),
 "Scapular push-ups":{P:[30.5,34.7],t:-153.7,a1:[90,90],a2:[92,90],l1:[26.3,26.3],l2:[27,27],arrow:[[18,22,18,16]]},
 "Thread the needle":pz(QUAD,{P:[42,32],t:165,a1:[70,10],a2:[100,85],arrow:[[26,40,36,40]]}),
 "Puppy pose":{P:[40,33],t:152,a1:[172,178],a2:[175,180],l1:[90,0],l2:[92,2]},
 "Half-kneeling ankle rocks":pz(HK,{l1:[10,70],t:-80,arrow:[[44,36,48,36]]}),
 "Downward dog calf pedals":{P:[34,25.5],t:140,a1:[140,140],a2:[138,138],l1:[56,56],l2:[50,100]},
 "Heel and toe walks":pz(STAND,{l1:[80,100],a1:[110,100],a2:[70,80]}),
 "Deep squat hold":{P:[32,38],t:-80,a1:[60,-20],a2:[55,-25],l1:[-38,105],l2:[-34,108]},
 "Legs-up breathing":pz(SUP,{l1:[-85,-88],l2:[-88,-92],a1:[0,0],a2:[3,3]}),
 "Supine figure-4 stretch":pz(SUP,{a1:[-30,-60],a2:[-25,-55],l1:[-75,0],l2:[-30,-120]}),
 "Gentle supine twist":pz(SUP,{a1:[-90,-90],a2:[-95,-95],l1:[-15,70],l2:[-10,75],arrow:[[46,30,52,36]]}),
 "Overhead reach":pz(STAND,{t:-93,a1:[-72,-78],a2:[-108,-102],vb:"-6 -14 76 62"}),
 "Passive hang":{P:[32,28],t:-90,a1:[-82,-88],a2:[-98,-92],l1:[100,120],l2:[95,115],bar:-2,nf:1},
 "Doorway chest stretch":pz(STAND,{t:-85,a1:[180,-90],wall:22}),
 "Kneeling lat stretch on a bench":{P:[42,33],t:160,a1:[175,180],a2:[178,182],l1:[90,0],l2:[92,2],box:[6,33,14,11]},
 "Wrist flexor stretch":{P:[38,33],t:-150,a1:[100,95],a2:[95,92],l1:[90,0],l2:[92,2]},
 "Overhead triceps stretch":pz(STAND,{a1:[-100,100],a2:[-60,-140],vb:"-6 -14 76 62"}),
 "Child's pose":{P:[44,38],t:167,a1:[180,180],a2:[182,182],l1:[145.5,0],l2:[147,2]},
 "Couch stretch":pz(HK,{l2:[115,-95],box:[16,30,8,14]}),
 "Pigeon pose":{P:[34,40],t:-85,a1:[100,90],a2:[95,88],l1:[10,180],l2:[175,180]},
 "Supine hamstring stretch":pz(SUP,{l1:[-85,-85],l2:[0,0],a1:[-25,-70],a2:[-20,-65]}),
 "Standing calf stretch":{P:[30,24],t:-60,a1:[-10,-5],a2:[-5,0],l1:[70,95],l2:[117,117],wall:52},
 "Standing quad stretch":pz(STAND,{l1:[110,-125],a1:[130,110]}),
 "Butterfly stretch":{P:[30,42],t:-75,a1:[80,100],a2:[85,105],l1:[-15,160],l2:[-20,165]},
 "Frog stretch":{P:[40,33],t:176,a1:[95,180],a2:[97,182],l1:[90,0],l2:[92,2]},
 "Seated straddle reach":{P:[32,41],t:-60,a1:[20,10],a2:[30,20],l1:[10,10],l2:[170,170]},
 "Low lunge with side bend":pz(HK,{a1:[-120,-140],a2:[-110,-130],t:-100,vb:"-6 -14 76 62"}),
};
var PALIAS={"Passive dead hang":"Passive hang","Bent-knee calf stretch":"Standing calf stretch","Quadruped thoracic rotation":"Quadruped T-spine rotation"};
function picFor(name){var k=POSES[name]?name:(PALIAS[name]||null);if(!k){for(var n in POSES){if(name.indexOf(n)===0){k=n;break;}}}return k?pic(POSES[k]):"";}
function pic(p){
  function pt(o,a,l){return [o[0]+l*Math.cos(a*Math.PI/180),o[1]+l*Math.sin(a*Math.PI/180)];}
  var P=p.P,N=pt(P,p.t,PL.t),H=pt(N,p.t,PL.h),f=function(v){return Math.round(v*10)/10;};
  function limb(o,ang,l1,l2,cls){var a=pt(o,ang[0],l1),b=pt(a,ang[1],l2);return '<polyline class="'+cls+'" points="'+f(o[0])+','+f(o[1])+' '+f(a[0])+','+f(a[1])+' '+f(b[0])+','+f(b[1])+'"/>';}
  var s='<svg class="pic" viewBox="'+(p.vb||"0 -4 64 52")+'" aria-hidden="true" focusable="false">';
  if(!p.nf) s+='<line class="fl" x1="2" y1="45" x2="62" y2="45"/>';
  if(p.wall!=null) s+='<line class="fl" x1="'+p.wall+'" y1="-2" x2="'+p.wall+'" y2="45"/>';
  if(p.bar!=null) s+='<line class="fl" x1="18" y1="'+p.bar+'" x2="46" y2="'+p.bar+'"/>';
  if(p.box) s+='<rect class="bx" x="'+p.box[0]+'" y="'+p.box[1]+'" width="'+p.box[2]+'" height="'+p.box[3]+'" rx="1"/>';
  s+=limb(N,p.a2,PL.u,PL.f,"lb2")+limb(P,p.l2,PL.th,PL.sh,"lb2");
  s+='<line class="lb" x1="'+f(P[0])+'" y1="'+f(P[1])+'" x2="'+f(N[0])+'" y2="'+f(N[1])+'"/>';
  s+=limb(P,p.l1,PL.th,PL.sh,"lb")+limb(N,p.a1,PL.u,PL.f,"lb");
  s+='<circle class="hd" cx="'+f(H[0])+'" cy="'+f(H[1])+'" r="3.4"/>';
  (p.ring||[]).forEach(function(r){s+='<circle class="rg" cx="'+r[0]+'" cy="'+r[1]+'" r="'+r[2]+'"/>';});
  (p.arrow||[]).forEach(function(a){var ang=Math.atan2(a[3]-a[1],a[2]-a[0]),h1=[a[2]-2.6*Math.cos(ang-0.5),a[3]-2.6*Math.sin(ang-0.5)],h2=[a[2]-2.6*Math.cos(ang+0.5),a[3]-2.6*Math.sin(ang+0.5)];
    s+='<path class="ar" d="M'+a[0]+' '+a[1]+'L'+a[2]+' '+a[3]+'M'+f(h1[0])+' '+f(h1[1])+'L'+a[2]+' '+a[3]+'L'+f(h2[0])+' '+f(h2[1])+'"/>';});
  return s+'</svg>';
}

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

/* ================= Building blocks ================= */
/* Variant "Name|need|w" · need at home: g gym machine, k bar, b band, d dumbbells, s chairs, p parallettes, w free wall, r rings · w = with weight */
var EQ={k:"Pull-up bar",b:"Resistance band",d:"Dumbbells or kettlebell",s:"Two sturdy chairs",p:"Parallettes",w:"Free wall",r:"Rings / suspension trainer"};
/* Field kit (A-019): a day switch for days with little or no equipment. The kit location "m" checks every variant against
   today's kit (D.kit: k bar, b bands, d dumbbells/kettlebell, s bench/chair, r rings; [] = nothing). Gym-only gear never
   counts, parallettes count as two chairs, a free wall is always there. Items without any fitting variant are replaced by
   an equivalent from the same muscle group (key "mx_"+original key, so progression and records stay per variant). */
var KITS=[["n","Nothing"],["k","Pull-up bar"],["b","Bands"],["d","Dumbbells/Kettlebell"],["s","Bench/Chair"],["r","Rings"]];
function kitOn(){return !WK.sim&&!!(D.days[TODAY]&&D.days[TODAY].kit);}
function LOC(){return kitOn()?"m":D.loc;}
function kitReq(o){var n=o.n.toLowerCase(),r=o.req.replace(/w/g,"");
  if(/cable|machine|smith|barbell|\bsz\b|ez-bar|pulldown|leg press|t-bar|landmine|butterfly|chest-supported|medicine ball|jump rope|hyperextension bench|back extension bench|45° back extension|reverse hyperextension|ab wheel|leg curl|abductor/.test(n))r+="g";
  if(/bar\/rings|bodyweight rows|explosive rows|l-rows/.test(n))r+="x";
  else if(/\bring/.test(n))r+="r";
  else if(/pull-ups?\b|chin-ups?\b|muscle-ups?\b|hanging|\bhang\b|false grip|front lever|back lever|bar curls|frenchie|high bar/.test(n))r+="k";
  if(/\bdips?\b/.test(n)&&!/chair|\bring/.test(n))r+="p";
  if(/parallettes/.test(n))r+="p";
  if(o.w||/dumbbell|kettlebell|goblet|weighted|vest/.test(n))r+="d";
  if(/band/.test(n))r+="b";
  if(/chair|\bbox\b|bench|step-ups?|on a step|sofa|table|bulgarian|copenhagen|dragon flag|nordic/.test(n)&&!/reverse nordic/.test(n))r+="s";
  return r;}
function kitCan(o){var r=kitReq(o),k=D.kit||[];for(var i=0;i<r.length;i++){var ch=r[i];
    if(ch==="g")return false;if(ch==="p"){if(k.indexOf("s")<0)return false;continue;}if(ch==="x"){if(k.indexOf("k")<0&&k.indexOf("r")<0)return false;continue;}
    if(k.indexOf(ch)<0)return false;}return true;}
/* ===== A-086 Gym profiles (doctrine of the Captain, 01.12.2026): per studio the missing equipment is switched off.
   GYMEQ = the studio equipment in display order. gymReq(o) derives what a form needs from its name, its weight type and its
   home flags (like kitReq): a list of clauses, each "a/b+c" = at least one alternative whose ids are all there. Bodyweight and
   band forms need no studio equipment. D.gyms = [{n (≤ 30 chars), m: [missing ids]}] (≤ GYMMAX), D.gymSel = index of the active
   profile. Without a profile everything is there and the plan is byte-identical. Field kit has precedence (LOC() "m").
   The filter lives in can(o,"g"), so avail(), Swap, "I can do this already", every replacement step and Express only see what
   the studio has; gymApply() replaces what has no form left (same group, "Instead of …"). */
var GYMEQ=[["pu","Pull-up bar"],["dip","Dip bars"],["ring","Rings"],["cab","Cable station"],["smi","Smith machine"],["lp","Leg press"],["mac","Machines"],["bb","Barbell & rack"],["ben","Bench"],["db","Dumbbells"],["kb","Kettlebells"],["lm","Landmine"],["tb","Trap bar"],["bex","Back extension"],["box","Plyo box"]];
var GYMQ={};GYMEQ.forEach(function(x){GYMQ[x[0]]=x[1];});var GYMMAX=6,GYMNM=30,GRC={};
function gymReq(o){if(typeof o==="string")o=O(o);var ck=o.n+"|"+o.req+"|"+(o.w?1:0),c=GRC[ck];if(c)return c;
  var n=o.n.toLowerCase(),q=o.req||"",r=[],has=function(id){return r.some(function(x){return x.split("/").some(function(a){return a.split("+").indexOf(id)>=0;});});},add=function(x){if(r.indexOf(x)<0)r.push(x);};
  var band=/\bband/.test(n);
  if(/smith/.test(n))add("smi");
  if(/leg press/.test(n))add("lp");
  if(/landmine/.test(n))add("lm");
  if(/t-bar/.test(n))add("lm/mac");
  if(/trap bar/.test(n))add("tb");
  if(/kettlebell/.test(n))add("kb");
  if(/dumbbell/.test(n))add("db");
  if(/goblet|suitcase|farmer|weighted russian/.test(n)&&!has("db")&&!has("kb"))add("db/kb");
  if(!band&&/cable|pulldown|pull-down|pushdown/.test(n)&&!/on the floor/.test(n))add("cab");
  if(/rowing machine|high row|machine crunch|assisted pull-up machine|hack squat|leg extension|leg curl|abductor|adductor machine|reverse fly machine|chest press machine|chest fly|shoulder press machine|lateral raises|seated machine row|hip thrust machine|kickback machine|hip extension/.test(n)&&/machine|hack squat|leg extension|leg curl|abductor/.test(n)&&!has("smi")&&!has("lp"))add("mac");
  if(/seated calf raises|standing calf raises/.test(n))add("mac/db");
  if(/chest-supported row/.test(n))add("mac/ben+db");
  if(/barbell|\bsz\b|ez-bar|back squat|front squat|bench press|seal row|good mornings/.test(n)&&!/hands behind head|sumo good|dumbbell/.test(n)&&!has("smi")&&!has("db"))add("bb");
  if(/^romanian deadlift|^seated good mornings|^rack pull/.test(n))add("bb");
  /* A-089 */
  if(/^upright row/.test(n))add("cab/bb/db");
  if(/arnold press|concentration curls|spider curls|dumbbell chest fly/.test(n)&&!has("db"))add("db");
  if(/spider curls|dumbbell chest fly/.test(n))add("ben");
  if(/glute-ham/.test(n))add("bex");
  if(/hip thrust/.test(n)&&!/dumbbell|machine|smith|single-leg|barbell/.test(n))add("bb");
  if(/back extension|hyperextension bench|45°/.test(n))add("bex");
  else if(/reverse hyperextension/.test(n))add("bex/ben");
  if(/box jumps?/.test(n))add("box");
  else if(/box squat|step-ups?|on a step|feet on a chair|on a chair|incline push-ups on a chair|feet elevated|feet-elevated|bulgarian/.test(n)&&!/shoulders on a chair|row on a chair|hip thrust on a chair|lateral raises/.test(n))add("box/ben");
  if(/bench|chairs?\b|sofa|\bbed\b|decline sit-ups|preacher|incline dumbbell|seal row|hip thrust|copenhagen|adductor plank|dragon flag|nordic|pullover|seated dumbbell/.test(n)&&r.indexOf("box/ben")<0&&!/or door|back extension|hyperextension|b-stance hip hinge|hip thrust machine|bench press machine|reverse nordic/.test(n)&&!/on a chair\b.*squat/.test(n))add("ben");
  if(/preacher/.test(n))add("bb/db");
  if(/\bring/.test(n)&&!/bar\/rings/.test(n))add("ring");
  else if(/bar\/rings|bodyweight rows|explosive rows|l-rows|table rows|under a table|bodyweight bar curls/.test(n))add("smi/ring/pu");
  else if(/pull-ups?\b|chin-ups?\b|muscle-ups?\b|hanging|\bhang\b|false grip|front lever|back lever|frenchie|high bar|slow pull-up/.test(n)&&!/machine|smith/.test(n))add("pu");
  if(/straight bar dips/.test(n)&&!has("smi"))add("smi");
  else if(/parallel bars?|dip-station|\bdips?\b/.test(n)&&!/chairs?\b|\bring|smith|straight bar|side plank|bench dips|parallettes/.test(n))add("dip");
  if(/weighted (dips|pull-ups|chin-ups)|weighted tibialis/.test(n)&&!has("db"))add("db");
  /* home flags: bar, rings, chairs, weights */
  if(q.indexOf("k")>=0&&!has("pu")&&!has("ring"))add("pu");
  if(q.indexOf("r")>=0&&!has("ring"))add("ring");
  if(q.indexOf("s")>=0&&!has("ben")&&!has("box"))add("box/ben");
  if(/^shrugs$/.test(n))add("db/bb");
  else if((o.w||q.indexOf("d")>=0)&&!r.length&&!/machine|medicine ball|sled/.test(n))add("db/kb");
  GRC[ck]=r;return r;}
function gymSet(){return Array.isArray(D.gyms)?D.gyms:[];}
function gymAct(){var g=gymSet();if(!g.length)return null;if(g.length===1)return g[0];var i=D.gymSel;return g[typeof i==="number"&&i>=0&&i<g.length?i:0];}
var GYMO=null;/* frozen missing list while rebuilding a started session (gymFz) */
function gymMiss(){if(GYMO)return GYMO;var a=gymAct();return a&&Array.isArray(a.m)?a.m:[];}
function gymOn(){return gymMiss().length>0;}
function gymKey(){var a=gymAct();return a?a.n+":"+gymMiss().join(","):"";}
function gymOK(o){var m=gymMiss();if(!m.length)return true;return gymReq(o).every(function(cl){return cl.split("/").some(function(alt){return alt.split("+").every(function(id){return m.indexOf(id)<0;});});});}
/* the gear one form misses here (clauses with no alternative left), in GYMEQ names */
function gymLack(o){var m=gymMiss();return gymReq(o).filter(function(cl){return !cl.split("/").some(function(alt){return alt.split("+").every(function(id){return m.indexOf(id)<0;});});});}
function gymClName(cl){return cl.split("/").map(function(alt){return alt.split("+").map(function(id){return GYMQ[id];}).join(" + ");}).join(" or ");}
function gymName(){var a=gymAct();return a?a.n:"";}
/* A-064: adductor forms are their own group "hipad" (by the variant shown, or the catalogue variant v); everything else as before. */
var ADDRX=/adduct|copenhagen/i;
function kitGroup(it,v){var q=v!=null?v:(it.opts?curVar(it,D.loc==="h"?"h":"g"):-1);if(q>=0&&it.opts[q]&&ADDRX.test(it.opts[q].n))return "hipad";
  var p=it.k?itPat(it,curVar(it,D.loc==="h"?"h":"g")):"";if(!p&&it.k){var k0=patKey(it.k);p=own(PATK,k0)&&!/^(u_cur)$/.test(k0)?PATK[k0]:"";}if(p)return PGRP[p];return kitName(it);}
/* the name rules for pattern-free items (A-062: also the picker groups them) */
function kitName(it){var n=it.opts.map(function(o){return o.n;}).join(" ").toLowerCase();
  if(/wrist|reverse curl/.test(n))return "fore";
  if(/face pull|external rotation|y-raise|y-t-w|reverse fl|rear delt|shrug|lateral raise|front raise|upright row|battle rope|serratus|scapula|pull-apart|t-raise/.test(n))return "shoulder";
  if(/calf|tibialis/.test(n))return "calf";
  if(/copenhagen|adductor/.test(n))return "hipad";
  if(/abduct|band walk|hydrant|side-lying leg raise/.test(n))return "hipab";
  if(/hyperext|back extension|good morning|deadlift|leg curl|nordic|hip thrust|bridge|swing|kickback|frog pump|pull-through|hip extension/.test(n))return "hip";
  if(/squat|lunge|leg press|step-up|pistol|box jump|jumping/.test(n))return "knee";
  if(/woodchop|pallof|rotation|plank|leg raise|knee raise|dead bug|ab wheel|rollout|walkout|leg lower|dragon|neck|superman|bird dog/.test(n))return "core";
  if(/curl/.test(n))return "arms";
  if(/triceps|french|pushdown/.test(n))return "push";
  if(/pull|chin|row|lat |pulldown|pullover|muscle|transition|lever|hang/.test(n))return "pull";
  if(/dip|push|press|pike|hspu|wall walk|planche/.test(n))return "push";
  return "core";}
var KPOOL={pull:["Pull-ups|k","Ring rows|r","Band rows|b","One-arm dumbbell row|d|w","Inverted rows under a table|s","Towel rows on a door frame","Prone pull-downs on the floor","Reverse snow angels","Door-frame isometric pulls"],
  push:["Ring push-ups|r","Dips between two chairs|s","Archer push-ups","Push-ups","Knee push-ups"],
  knee:["Bulgarian split squat, foot on a chair|s","Goblet squat|d|w","Assisted pistol squat","Cossack squats","Bodyweight squats"],
  hip:["Nordic curls, feet under the sofa|s","Single-leg Romanian deadlift|d|w","Single-leg hip thrust, shoulders on a chair|s","Single-leg glute bridge","Glute bridge"],
  calf:["Single-leg calf raises on a step|s","Single-leg calf raises"],
  hipab:["Banded hip abduction|b","Side-lying leg raises","Fire hydrants"],
  hipad:["Copenhagen Plank|s","Short-lever adductor plank|s","Side-lying adductor raises"],
  core:["Hanging knee raises|k","Band Pallof press|b","Side plank with reach","Lying leg raises","Dead bug"],
  shoulder:["Band face pulls|b","Side-lying dumbbell external rotation|d|w","Prone Y-T-W","Side-lying external rotation, no weight"],
  fore:["Band wrist curls|b","Dumbbell wrist curls|d|w","Towel wringing, both directions","Knuckle plank holds"],
  arms:["Chin-up negatives|k","Band curls|b","Dumbbell curls|d|w","Towel curls, one foot in the towel"]};
function kitApply(s){var used={};
  s.blocks.forEach(function(b){b.items.forEach(function(it){var v=curVar(it,"m");if(v>=0)used[it.opts[v].n]=1;});});
  s.blocks.forEach(function(b){if(b.warm||b.cool)return;b.items=b.items.map(function(it){if(it.test||it.iso||curVar(it,"m")>=0)return it;
    var g=kitGroup(it),n={};Object.keys(it).forEach(function(k){n[k]=it[k];});n.opts=KPOOL[g].map(O);delete n.lv;delete n.def;n.kx=g;if(n.k)n.k="mx_"+it.k;
    var a=avail(n,"m"),fr=a.filter(function(i){return !used[n.opts[i].n];}),pick=fr.filter(function(i){return poolPat(g,n.opts[i].n)===GRPP[g];})[0];if(pick==null)pick=fr[0];if(pick==null)pick=a[0];
    if(pick!=null){used[n.opts[pick].n]=1;n.def=(function(v){return function(){return v;};})(pick);}
    if(!n.f&&/^(reps|each side)$/.test(n.unit||"")){n.lo=Math.max(n.lo,8);n.hi=Math.max(n.hi,15);n.up="slower or a harder variation";}
    if(it.c&&!n.f)n.c="";return n;});});}
/* Pause rule per movement pattern on kit days: a kit session of the pattern (any variant, also a same-group replacement
   "mx_"+key) counts as training for the gym variant, so two weeks with only kit days do not step it back. */
var PKC={};function patKey(k){var v=PKC[k];if(v===undefined){v=String(k||"").replace(/^(mx_|fav_)+/,"");if(typeof k==="string")PKC[k]=v;}return v;}
/* P-5: one pause rule for every exercise, by movement pattern (patKey), never by name: the last session of the pattern is
   the newest of every variant of it (gym, home, Field kit "mx_"+key, favourite copies) and of kitD (kit days, logged past days). */
/* A-051: the pause rule measures the movement pattern (PATK), not the single exercise: patGrp() = "@<pattern>", items
   without a pattern belong to "@all" (any training), so only a real pause of the whole pattern steps back. */
var PGC={};function patGrp(k){var v=PGC[k];if(v===undefined){var pk=patKey(k);v=own(PATK,pk)?"@"+PATK[pk]:"@all";if(typeof k==="string")PGC[k]=v;}return v;}
function grpHas(p,k){return p==="@all"||patKey(k)===p||patGrp(k)===p;}
function patLast(k,d,key){var p=key?patKey(k):patGrp(k),kd=D.kitD||{};for(var x in kd)if(own(kd,x)&&typeof kd[x]==="string"&&kd[x]>d&&grpHas(p,x))d=kd[x];
  for(var q in D.ex){var e=D.ex[q],i=q.indexOf("#");if(e&&e.d&&e.d>d&&i>0&&grpHas(p,q.slice(0,i)))d=e.d;}return d;}
function kitLabel(){var k=D.kit||[];return k.length?KITS.filter(function(x){return k.indexOf(x[0])>=0;}).map(function(x){return x[1];}).join(", "):"Nothing";}
function isKick(s){return D.kickDays.indexOf(pd(s).getDay())>=0;}
function O(s){var p=s.split("|");return {n:p[0],req:p[1]||"",w:p[2]==="w"};}
/* P: exercise with progression · lv=[start variant basic, start variant advanced] */
function P(k,lo,hi,unit,cue,opts,up,sets,lv){return {k:k,lo:lo,hi:hi,unit:unit,c:cue||"",opts:opts.map(O),up:up||"",sets:sets||0,lv:lv||null};}
function F(dose,cue,opts){return {f:dose,c:cue||"",opts:opts.map(O)};}
/* A-027: a fixed item with real load counts for its pattern with fv sets (volume only; never cut by the set band). */
function FL(it,p,n){it.fp=p;it.fv=n;return it;}
/* I: hold, times from your maximum, adjusts the maximum itself */
function I(key,cue,opts){return {iso:key,c:cue||"",opts:opts.map(O)};}
/* T: test value, writes straight into your profile */
function T(key,unit,opts){return {test:key,unit:unit,opts:opts.map(O)};}
function lvl(){var p=D.profile;if(p.pull<5||p.dips<8)return 0;if(p.mu>=3)return 2;return 1;}
/* A-041 (L3): the level on two axes, computed only (no field). lvl() keeps choosing variations and blocks (it.lv, MUB);
   rounds() and vBand() follow the stand of a block's / pattern's own axis: lvUp() for pulling, pushing and core, lvLo() for
   legs and hinge. Lower stand = the leg anchor (hip thrust or squat, LANK): best logged weight against the first logged
   weight of the same variant, and the weeks since that first log. Upper stand = stage 1 as before (5 pull-ups, 8 dips),
   stage 2 also with 3 muscle-ups; the ratio counts pull-ups (from at least 5) against the first trial value. Both axes have a
   fourth stage, reached without a muscle-up. LVQ [ratio, weeks]: [Q3] novice → intermediate after about 6 months of
   training, advanced after years; [Q58] strength gains shrink from about 40 % (untrained) over 20 % to about 10 %
   (advanced), so the stages ask +25 %/12 weeks, +50 %/26 weeks, +75 %/104 weeks (A-049: [Q3] places "advanced" only after years of
   training, so the fourth stage also needs 104 weeks since the first value). Training status is about training
   experience [Q3]: whoever is past Basic in the upper body or started as "Experienced" (s2) is no novice, lower ≥ 1. */
var LVN=["Basic","Intermediate","Advanced","Veteran"],LVQ=[[1.25,12],[1.5,26],[1.75,104]],LANK=/^(g_ht|gl_ht|l_sq|gl_sq)#/;
var LVW=typeof WeakMap!=="undefined"?new WeakMap():null,LVLAST=null;
function lvClr(){LVLAST=null;if(LVW)LVW=new WeakMap();}
function lvStep(r,w){var s=0;LVQ.forEach(function(q,i){if(r>=q[0]-1e-9&&w>=q[1])s=i+1;});return s;}
/* One pass over the entries per entries array, extended when entries are appended (week preview copies start from the
   real state's pass): first and best weight per anchor variant, first pull-up trial value, first strength day. */
/* A-054 (N-3): the start value of an anchor variant is its best weight of the first 4 training weeks (a light first set does
   not make the ratio), and time counts training weeks (weeks with a training entry, c.wl), not calendar weeks. */
var LVWK=4;function lvWk(d){return Math.floor(diff("2000-01-03",d)/7);}
/* training weeks since the week of w0 (that week not counted), like elapsed weeks for someone who trains every week */
function lvTw(c,w0){var a=c.wl,i=lbIdx(a,w0);return Math.max(0,a.length-i-1);}
var SKVC={L:null,n:0,c:{}};
function skVer(id){var L=D.logs,ln=L.length;if(SKVC.L!==L||SKVC.D!==D||SKVC.n>ln||(SKVC.n&&L[SKVC.n-1]!==SKVC.last))SKVC={L:L,D:D,n:0,c:{},last:null};
  for(var i=SKVC.n;i<ln;i++){var l=L[i];if(l&&!l.sim&&(l.id==="SK"||l.id==="HK"))SKVC.c[l.id]=(SKVC.c[l.id]||0)+1;}SKVC.n=ln;SKVC.last=L[ln-1];
  var n=SKVC.c[id]||0;for(var j=ln-1;j>=0&&L[j].d>=TODAY;j--)if(L[j].id===id&&!L[j].sim)n--;return n%3;}
function lvScan(){var L=D.logs,c=LVW&&LVW.get(L);
  if(c&&(c.n>L.length||(c.n&&L[c.n-1]!==c.last)))c=null;
  if(!c){var o=LVLAST;c={n:0,last:null,f:{},p0:null,d0:null,w0:null,wl:[]};
    if(o&&o.n<=L.length&&o.n&&L[o.n-1]===o.last){c.n=o.n;c.last=o.last;c.p0=o.p0;c.d0=o.d0;c.w0=o.w0;c.wl=o.wl.slice();Object.keys(o.f).forEach(function(k){var x=o.f[k];c.f[k]={d:x.d,w:x.w,b:x.b,k0:x.k0};});}
    if(LVW)LVW.set(L,c);}
  for(var i=c.n;i<L.length;i++){var l=L[i];if(!l||l.sim)continue;var wi=lvWk(l.d);
    if(isTrain(l)&&(!c.wl.length||c.wl[c.wl.length-1]<wi))c.wl.push(wi);
    if(l.ex&&typeof l.ex==="object"){if(!c.d0&&(l.vs||Object.keys(l.ex).length)){c.d0=l.d;c.w0=wi;}
      for(var k in l.ex){if(!own(l.ex,k)||!LANK.test(k))continue;var a=l.ex[k],w=a&&+a[1];if(!(w>0))continue;var f=c.f[k];
        if(!f)c.f[k]={d:l.d,w:w,b:w,k0:wi};else{if(w>f.b)f.b=w;if(w>f.w&&lvTw(c,f.k0)<LVWK)f.w=w;}}}
    if(c.p0==null&&l.tv&&typeof l.tv.pull==="number")c.p0=l.tv.pull;}
  c.n=L.length;c.last=L[L.length-1]||null;LVLAST=c;return c;}
function lvLo(){var c=lvScan(),s=0;Object.keys(c.f).forEach(function(k){var f=c.f[k];s=Math.max(s,lvStep(f.b/f.w,f.k0!=null?lvTw(c,f.k0):diff(f.d,TODAY)/7));});
  return D.startP==="s2"||lvl()>0?Math.max(s,1):s;}
/* start value of the pull-ups: the first trial value, else today's value (the start preset is no measurement) */
function lvP0(){var c=lvScan();return Math.max(5,c.p0!=null?c.p0:(D.profile.pull||0));}
function lvUp(){var L=lvl();if(L===0)return 0;var c=lvScan(),s=Math.max(1,lvStep((D.profile.pull||0)/lvP0(),c.w0!=null?lvTw(c,c.w0):0));return L===2?Math.max(s,2):s;}
/* the stand of a block: its leg/hinge exercises against the others (core counts with the upper body, as before) */
function bStand(b){var lo=0,up=0;(b.items||[]).forEach(function(it){var p=itPat(it);if(p==="legs"||p==="hinge")lo++;else if(p)up++;});return lo&&lo>=up?lvLo():lvUp();}
function pStand(p){return p==="legs"||p==="hinge"?lvLo():lvUp();}
function lvHint(){var a=[lvNext("up"),lvNext("lo")].filter(Boolean);return a.length?'<p class="muted lvnx">'+a.join('<br>')+'.</p>':'';}
function lvTxt(){return "Upper: "+LVN[lvUp()]+" · Lower: "+LVN[lvLo()];}
/* what the next stage asks, in plain words (Status) */
function lvNext(ax){var s=ax==="lo"?lvLo():lvUp();if(s>=3)return "";var q=LVQ[s];
  if(ax==="up"&&s===0)return "Upper: next stage at 5 pull-ups and 8 dips";
  var pc=Math.round((q[0]-1)*100);return (ax==="lo"?"Lower: next stage at +"+pc+" % on your hip thrust or squat":"Upper: next stage at +"+pc+" % pull-ups")+" over your start and "+q[1]+" weeks of training";}
function can(o,loc){if(loc==="g")return gymOK(o);if(loc==="m")return kitCan(o);for(var i=0;i<o.req.length;i++){var ch=o.req[i];if(ch==="g"||!D.home[ch])return false;}return true;}
function avail(it,loc){var a=[];it.opts.forEach(function(o,i){if((it.gyf&&loc==="g")||can(o,loc))a.push(i);});
  if(it.gone)return [];if(it.fx!=null)return a.indexOf(it.fx)>=0?[it.fx]:[];
  if(!it.add&&nev().length){var b=a.filter(function(i){return !isNever(it.opts[i].n);});if(b.length)a=b;}
  if(painAny()){var pf=a.filter(function(i){return !painHit(it.opts[i].n);});if(pf.length)a=pf;}
  return a;}
/* Never suggest (A-021): excluded exercise names, kept for good until brought back under More. A variant on the list drops out
   of every choice while the item has another variant; an item with nothing else left is replaced by neverApply(). Additions
   of the day ("it.add") and fixed picks ("it.fx") are not filtered. */
function nev(){return D.never||[];}
function isNever(n){return nev().indexOf(n)>=0;}
function vkey(it){return it.k||it.iso||it.test||("f:"+it.opts[0].n);}
function curVar(it,loc){var a=avail(it,loc);if(!a.length)return -1;var v=D.vr[loc+"|"+vkey(it)];if(a.indexOf(v)>=0)return v;
  if(loc==="m"){v=D.vr[D.loc+"|"+vkey(it)];if(a.indexOf(v)>=0)return v;}
  if(it.def){var dd=it.def();if(a.indexOf(dd)>=0)return dd;}
  if(it.lv){var L=lvl(),d=L===0?it.lv[0]:(L===2?it.lv[1]:0);if(a.indexOf(d)>=0)return d;}return a[0];}
function isoP(m){m=Math.round(m||0);
  if(m<11)return {n:5,h:Math.max(3,Math.round(m*0.6)),lev:-1};
  if(m<15)return {n:10,h:6,lev:0}; if(m<19)return {n:6,h:10,lev:0}; if(m<23)return {n:5,h:12,lev:0}; if(m<29)return {n:4,h:15,lev:0}; if(m<32)return {n:3,h:20,lev:0}; if(m<34)return {n:4,h:16,lev:0};
  return {n:3,h:20,lev:1};}
/* A-056 a (N-11): the handstand ladder goes on past stage 3. Stage 4 from a 10 s free hold – the line between less skilled
   (4–6 s) and more skilled (> 10 s) handstands [Q65]; stage 5 once the free hold reaches the iso top of 3 × 20 s (profile
   34 s, isoP, A-039 [Q8]). Stage 4 adds kick-up practice, wrist balance drills [Q66][Q67] and a wall line hold; stage 5
   adds shape changes. Past the top there is no freeze and no harder form: the free hold keeps open targets (isoQ). */
function hsStage(){var p=D.profile;return p.hsf>=34?5:(p.hsf>=10?4:(p.hsf>=5?3:(p.hsw>=45?2:1)));}
/* Hold target per iso key: isoP for every hold; the free handstand from 3 × 20 s on gets an open target instead of
   "harder form" – about 60 % of the max per set (the isoP ratio), so every logged max raises it, plus the next goal
   (max + 10 %, at least 2 s [Q3]). From 10 s it never points to an easier form. */
function isoQ(k,m){var q=isoP(m);if(k!=="hsf")return q;m=Math.round(m||0);
  if(m>=34)return {n:3,h:Math.max(20,Math.round(m*0.6)),lev:0,open:Math.max(2,Math.round(m*0.1))};
  if(m>=10&&q.lev<0)return {n:5,h:6,lev:0};return q;}
function lsKey(){return D.profile.lsit>=11?"lsit":"tuck";}

function WARM(){return {name:"Warm-up",info:"approx. 8 min",p:1,rest:0,warm:1,min:8,items:[
  F("3 min","Just get warm",["Rowing machine|g","Jump rope","Jumping Jacks, High Knees"]),
  F("60 s","Circle, then load with fingers forward, sideways, backward",["Wrist prep"]),
  F("15","Arms long, chest proud",["Band pull-aparts|b","Light cable face pulls|g","Prone Y-T-W"]),
  F("8–12 + 10 s","Press the shoulders down, hold at the top",["Dip shrugs on parallel bars|p","Shrugs between two chairs|s","Scapula Push-Ups"]),
  F("5–10 + 10 s","From a hang, pull the shoulders down",["Active-passive hang|k","Band straight-arm pulldown|b"]),
  F("3 × 20 s","Heel of the hand over the bar: the base for the muscle-up",["False grip hang|k","False grip ring rows|r"])
]};}
function HSB(longer,p){var pr=D.profile,st=hsStage(),it=[
  F("3 × 3","Hands as close to the wall as you can do cleanly",pr.hsw<10?["Pike Walk-Ins","Wall Walks|w"]:["Wall Walks|w","Pike Walk-Ins"])];
  if(st===1) it.push(I("hsw","Shoulders to ears, ribs in, glutes tight",pr.hsw<10?["Pike handstand, feet on a box|s","Wall plank, feet on the wall|w","Pike handstand, feet on the floor"]:["Chest-to-wall hold|w","Back-to-wall hold (easier)|w","Pike handstand, feet on a chair|s","Pike handstand, feet on the floor"]));
  if(st===1)it.push(F("3 × 8","Only the shoulders move up and down",pr.hsw<10?["Pike shrugs","Overhead barbell shrugs|g"]:["Wall handstand shrugs|w","Pike shrugs","Overhead barbell shrugs|g"]));
  if(st>=2&&st<=3)it.push(F("3 × 6–10","Shift your weight, hips stay still",["Wall shoulder taps|w","Pike shoulder taps"]),F("3 × 5 per leg","Pull one heel off the wall, balance with the fingers",["Heel Pulls|w"]),
    I("hsf","Kick up, then hold free as long as you can",["Freestanding handstand: attempts","Frog stand hold (substitute)"]));
  if(st>=4)it.push(F("5 attempts","Kick up to a free hold; count the ones that stand 5 s or more",["Kick-ups to a free hold"]),
    F("3 × 5 per leg","Pull one heel off the wall, balance with the fingers",["Heel Pulls|w"]),
    F("3 × 5 per leg","Back to the wall: lift the toes off, catch the balance with the heels of the hands",["Toe Pulls, back to the wall|w"]),
    I("hsf","Free hold: one straight line, push the floor away",["Freestanding handstand: hold"]));
  if(st>=4&&longer)it.push(F("3 × 20 s","Chest to the wall, ribs in, shoulders fully open: the line you want free",["Chest-to-wall line hold|w"]));
  if(st>=5)it.push(F("3 × 3","From straddle to a straight line and back, hips stay over the shoulders",["Straddle-to-straight shape changes"]));
  if(st===1&&longer)it.push(F("3 × 20 s","Learn to balance on your hands",["Frogstand / Crow"]));
  if(pr.hsw>=20) it.push(F("3 each side","Required before you kick up freely",["Bail practice (cartwheel out)|w"]));
  return {name:"Handstand",info:(longer?"20 min":"10 min")+" · stage "+st,p:p||1,rest:60,items:it,hsb:1,lg:!!longer};}
var FLN=["Tuck","Advanced Tuck","One leg","Straddle","Full"], PLN=["Planche Lean","Tuck","Advanced Tuck","Straddle","Full"];
function FLB(longer,p){var st=D.profile.flSt||0,it=[
  P("fl_h",6,15,"s","Arms straight, shoulder blades down, body rigid like a shield",["Tuck Front Lever|k","Advanced Tuck Front Lever|k","One-leg front lever|k","Straddle Front Lever|k","Full front lever|k","Tuck front lever on rings|r"],"next stage via “Swap”","4"),
  P("fl_pull",4,8,"reps","Pull into the hold with straight arms, lower slowly",["Front lever raises (same stage as the hold)|k","Tuck Front Lever Rows|k","Heavy straight-arm pulldown|g|w","Band Straight-Arm Pulldown|b"],"Extend the legs further","3")];
  it[0].def=function(){return Math.min(4,D.profile.flSt||0);};
  if(longer) it.push(F("3 × 5","Lower slowly for 5 s, back stays rounded",["Negative Dragon Flags","Hollow body hold, arms overhead"]));
  return {name:"Front Lever",info:(longer?"15 min":"10 min")+" · stage "+FLN[Math.min(4,st)]+" · 2 min rest",p:p||1,rest:120,skill:"fl",items:it};}
function PLB(longer,p){var st=D.profile.plSt||0,it=[
  P("pl_h",6,15,"s","Arms straight, shoulders far in front of the hands, upper back rounded",["Planche Lean","Tuck planche on parallettes|p","Advanced tuck planche on parallettes|p","Straddle Planche|p","Full planche|p","Tuck planche on the floor"],"next stage via “Swap”","4"),
  P("pl_pu",5,10,"reps","Shoulders stay in front of the hands, elbows tight",["Pseudo-Planche Push-Ups","Tuck Planche Push-Ups|p","Leaning ring push-ups|r"],"Move the hands further toward the hips","3")];
  it[0].def=function(){return Math.min(4,D.profile.plSt||0);};
  if(longer) it.push(F("2 × 10 + 10 s","Push the shoulder blades wide apart, then hold",["Scapula Push-Ups Plus","Planche lean with protraction"]));
  return {name:"Planche",info:(longer?"15 min":"10 min")+" · stage "+PLN[Math.min(4,st)]+" · 2 min rest",p:p||1,rest:120,skill:"pl",items:it};}
function selSk(){return ["hs","fl","pl"].filter(function(k){return D.skills[k];});}
function hasSk(l,k){if(l.sk)return l.sk.indexOf(k)>=0;return k==="hs"&&!!HASHS[l.id];}
function skLast(k,s){for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.d<s&&hasSk(l,k))return diff(l.d,s);}return 99;}
function skillPlan(id,s){var rot=selSk(),n={KA:D.skills.mu?1:2,KB:1,KC:1,SK:3}[id]||0;if(!n||!rot.length)return [];
  if(rot.length===1)return rot.slice();
  var gs=gSkill();if(gs&&rot.indexOf(gs)>=0){var oth=rot.filter(function(k){return k!==gs;}).map(function(k,i){return {k:k,sc:skLast(k,s)+(k==="hs"?1:0)-i*0.01};}).sort(function(a,b){return b.sc-a.sc;}).map(function(x){return x.k;});return [gs].concat(oth).slice(0,n);}
  return rot.map(function(k,i){return {k:k,sc:skLast(k,s)+(k==="hs"?1:0)-i*0.01};}).sort(function(a,b){return b.sc-a.sc;}).slice(0,n).map(function(x){return x.k;});}
function SKB(k,longer,p){var b=k==="hs"?HSB(longer,p):(k==="fl"?FLB(longer,p):PLB(longer,p));b.skill=k;return b;}
function skBlocks(id,longer,p){var pl=skillPlan(id,TODAY),one=selSk().length===1,gs=gSkill();return pl.map(function(k){var lg=(longer||one||k===gs||accNow()==="skill")&&!D.short&&!holdOn("sk"),b=SKB(k,lg,p);if(lg)b.lng=[k,p];if(k===gs)b.gx=1;return b;});}
function LSIT(){var full=D.profile.lsit>=11,n=full?"L-Sit":"Tuck L-Sit";return I(lsKey(),full?"Legs straight, shoulders down":"Knees to chest, shoulders down. Then 3 short attempts with straight legs",[n+" on parallel bars|p",n+" between chairs|s",n+" on the floor","Hanging "+n+"|k"]);}
function MUB(){var L=lvl(),mu=D.profile.mu;
  if(L===0) return {name:"Pulling base",info:"2 min rest · the base before muscle-ups make sense",p:1,rest:120,items:[
    P("mu_neg",3,5,"reps","Start at the top, lower slowly for 5 s",["Negative pull-ups","Band-assisted negative pull-ups|b"],"8 s lowering","3"),
    F("3 × 20 s","Shoulder blades down and together",["Flexed arm hang at the top|k"])]};
  if(L===2) return {mu:1,name:"Muscle-Up",info:"fresh, 2–3 min rest · clean reps only",p:1,rest:150,items:[
    P("mu_pro",Math.max(2,Math.round(mu*0.5)),Math.max(4,mu),"reps","Strict, no kipping, deep dip at the top",["Strict muscle-ups (high bar, e.g. park)|k","Ring-Muscle-Ups|r","Weighted vest muscle-ups|k|w","Weighted explosive pull-ups (gym substitute)|g|w"],"add a vest","4")]};
  return {mu:1,name:"Muscle-Up-Skill",info:"fresh, 2–3 min rest · stop when technique gets sloppy",p:1,rest:150,items:[
    FL(F(mu>=1?"EMOM 10 × 1–2":"5 × 1–2","Pull explosively to the hips, elbows fast forward",["Transition on a Smith machine, low bar, feet on floor|g","Explosive chest-to-bar pull-ups|k","Band-assisted muscle-up on a high bar|kb","Ring muscle-up with foot assist|r"]),"pull",mu>=1?2:1)]};}
/* A-094: the external rotation has one list of names for the studio block and the home session (store s_er); the studio block
   starts with the cable form where there is one (def). */
function SERGYM(){var it=P("s_er",10,15,"each side","Rotator cuff, elbow at your side",["Band external rotation|b","Side-lying dumbbell external rotation|d|w","Side-lying external rotation, no weight","Cable external rotation|g|w"],"more weight","2");it.def=function(){return 3;};return it;}
function SHOULDER(p,rot){return {sh:1,name:"Shoulder stability",info:"Back to back · 60 s rest after the round",p:p||3,rest:60,rounds:[2,2],items:[
  rot?P("sh_y",12,15,"reps","Lower traps, thumbs up",["Prone Y-Raises","Cable Y-raises|g|w","Reverse fly machine|g|w"],"add weight","2"):P("sh_fp",10,15,"reps","Elbows high, hands next to the head",["Cable face pulls|g|w","Band face pulls|b","Reverse fly machine|g|w"],"more weight","2"),
  SERGYM(),
  P("sh_sa",8,12,"reps","Serratus: at the top, push the shoulders far forward",["Scapula Push-Ups Plus","Serratus Wall Slides|w","Landmine Serratus Press|g|w"],"slower or add weight","2")]};}
function FOREARM(){return {acc:1,name:"Forearms & elbows",info:D.skills.mu?"Back to back · protects the tendons for false grip and muscle-ups":"Back to back · protects elbows and wrists for pulling",p:3,rest:45,rounds:[2,2],items:[
  P("fa_rc",12,20,"reps","Lower slowly, elbows still",["EZ-bar reverse curls|g|w","Band reverse curls|b","Dumbbell reverse curls|d|w"],"more weight","2"),
  P("fa_wc",15,20,"reps","Alternate wrist flexors and extensors",["Dumbbell wrist curls|g|w","Band wrist curls|b"],"more weight","2")]};}
/* A-094: one key, one list of names. The compact leg block and the leg day share the store l_sq, so both carry the names in
   the same order (indices are stored data); the compact block still starts with the split squat (def), the basic level with
   the assisted pistol squat. */
function LSQMINI(){var it=P("l_sq",6,10,"reps","",["Barbell back squat|g|w","Dumbbell Bulgarian split squat|g|w","Leg press|g|w","Assisted pistol squat"],"more weight","3",[3,1]);it.def=function(){return lvl()===0?3:1;};return it;}
function LEGMINI(why){return {legs:1,name:"Compact legs",info:(why==="week"?"Second leg day this week":why==="ch"?"Legs on trial day too":"Leg day was a while ago")+" · 3 sets · 90 s rest",p:2,rest:90,items:[
  LSQMINI(),
  P("c_rdl",8,12,"reps","Hips back, back straight",["Romanian deadlift|g|w","Leg curl machine|g|w","Nordic Curls","Seated leg curl|g|w","Lying leg curl|g|w"],"more weight","3")]};}
/* Lower-body emphasis: glute- and leg-focused exercises, rotated two per session. */
function GLUTES(){return [
  P("g_ht",8,12,"reps","Chin tucked, ribs down, squeeze the glutes 2 s at the top",["Barbell hip thrust|g|w","Hip thrust machine|g|w","Single-leg glute bridge","Dumbbell hip thrust on a chair|sd|w"],"more weight","3"),
  P("g_kb",10,15,"each side","Hips square, kick back and up, squeeze at the end",["Cable kickbacks|g|w","Glute kickback machine|g|w","Band kickbacks|b","Donkey kickbacks"],"more weight or slower","3"),
  P("g_bss",8,12,"each side","Lean slightly forward, the front glute does the work",["Dumbbell Bulgarian split squat|g|w","Bulgarian split squat, foot on a chair|s","Reverse lunges"],"more weight","3"),
  P("g_ab",12,20,"reps","Sit tall or lean slightly forward, push the knees out",["Abductor machine|g|w","Banded hip abduction|b","Side-lying leg raises","Fire hydrants"],"more weight or band","3"),
  P("g_rdl",8,12,"reps","Hips back, back long, feel the hamstrings",["Romanian deadlift|g|w","Single-leg Romanian deadlift|d|w","Good mornings, hands behind head"],"more weight","3"),
  P("g_su",8,12,"each side","Whole foot on the box, drive up through the heel",["Dumbbell step-ups|g|w","Step-ups on a chair|s","Sumo squats"],"more weight","3")];}
var EMPH=[["bal","Balanced","Upper and lower body evenly. The standard plan."],
  ["lower","Legs & glutes","An extra leg and glute block in every strength session, a bit less upper-body volume, leg day more often."],
  ["glutes","Glutes","Like legs & glutes, but glute-dominant: hip thrusts, kickbacks, abduction, bridges. Less squatting."],
  ["upper","Upper body","An extra arm and shoulder block: lateral raises, curls, triceps, rows. Leg day a bit less often."],
  ["core","Core & posture","An extra core and back block: anti-rotation, side planks, leg raises, back extensions. Good for kickboxing and desk days."]];
function emph(){var e=D.emph||"bal";return EMPH.some(function(x){return x[0]===e;})?e:"bal";}
function GLUTEX(){var g=GLUTES();return [g[0],g[1],g[3],
  P("g_fp",15,25,"reps","Soles together, knees out, squeeze hard at the top",["Cable pull-through|g|w","Frog pumps","Banded glute bridge|b"],"more reps or weight","3"),
  P("g_45",10,15,"reps","Round the upper back slightly, push the hips into the pad with the glutes",["45° back extension, glute-biased|g|w","Reverse hyperextension|g","Hip extension on the floor (superman)"],"hold a plate","3"),
  g[5]];}
function UPPERX(){return [
  P("u_lat",10,15,"reps","Lead with the elbows, stop at shoulder height",["Cable lateral raises|g|w","Dumbbell lateral raises|d|w","Band lateral raises|b"],"more weight or slower","3"),
  P("u_cur",8,12,"reps","Elbows fixed at your sides",["EZ-bar curls|g|w","Dumbbell curls|d|w","Band curls|b","Chin-up negatives|k","Cable curls|g|w"],"more weight","3"),
  P("u_tri",10,15,"reps","Elbows stay still, full lockout",["Cable triceps pushdown|g|w","Overhead dumbbell extension|d|w","Diamond push-ups","Bench dips between chairs|s","Rope pushdown|g|w"],"more weight or reps","3"),
  P("u_row",8,12,"reps","Pull the elbow to the hip, pause 1 s",["Chest-supported row|g|w","One-arm dumbbell row|d|w","Band rows|b","Inverted rows under a table"],"more weight","3"),
  P("u_rd",12,20,"reps","Thumbs up, squeeze the shoulder blades",["Reverse fly machine|g|w","Bent-over dumbbell reverse fly|d|w","Band pull-aparts|b","Prone T-raises"],"more weight","3"),
  P("u_sh",8,12,"reps","Ribs down, press straight up",["Seated dumbbell shoulder press|g|w","Dumbbell shoulder press|d|w","Pike push-ups"],"more weight","3")];}
/* A-069: gym forms from the Captain's 4-day split that the plans do not hold – catalogue only (picker, favourites,
   additions, Own workout, Never/pain replacements of their group); no base plan, rotation or generator uses them. Each new
   form leads its item, the alternatives are existing forms of the same function (Swap). */
function GYMX(){return [
  P("y_sip",8,12,"reps","Bench at about 30°, bar to the upper chest, elbows slightly in",["Smith machine incline press|g|w","Dumbbell bench press|g|w","Chest press machine|g|w"],"more weight","3"),
  P("y_fly",10,15,"reps","Soft elbows, open wide, squeeze the chest together",["Machine chest fly|g|w","Chest press machine|g|w"],"more weight","3"),
  P("y_dl",5,8,"reps","Bar close to the shins, flat back, push the floor away",["Barbell deadlift|g|w","Romanian deadlift|g|w","Kettlebell deadlift|g|w"],"more weight","3"),
  P("y_hs",8,12,"reps","Feet shoulder-wide on the plate, knees track over the toes, go as deep as you control",["Hack squat|g|w","Leg press|g|w","Barbell back squat|g|w"],"more weight","3"),
  P("y_le",10,15,"reps","Pause 1 s at the top, lower slowly",["Leg extension|g|w"],"more weight","3"),
  P("y_jk",8,12,"each side","Elbow towards the opposite knee, lower under control",["Diagonal jackknife","Dead bug"],"slower or more reps","3")];}
/* A-084: catalogue gap closure (Leitstand check 01.12.2026, 3 gym walks). Standard gym forms the plans do not hold –
   catalogue only like GYMX (picker, favourites, additions, Own workout, Never/pain replacements of their group, never in a
   generated plan). Each new form leads its own item; the alternatives are forms of the same function already in the catalogue
   (Swap). Patterns follow the doctrine (A-064): presses push, rows/pull-ups pull, squats/lunges/leg press legs, hinge and hip
   thrusts hinge, adduction pattern-free in the adductor group, curls/shrugs/raises/rear-delt work pattern-free, triceps push,
   carry and holds core. Cable curls join the plan curls as their last option (u_cur, b2_cu: catalogue entry
   u_cur, shared progression). Chin-ups, Hollow body hold and Plank stood in the plans only as fixed or test items (no key), so they get
   an item here; Push-ups and Goblet squat are plan forms (goal anchors) and join the catalogue with their own key (CATPLAN). */
function GYMX2(){return [
  P("y_bp",5,8,"reps","Shoulder blades pulled back, feet planted, bar to the lower chest, elbows about 45°",["Barbell bench press|g|w","Dumbbell bench press|g|w","Chest press machine|g|w"],"more weight","3"),
  P("y_cgb",6,10,"reps","Hands shoulder-wide, elbows close to the body, bar to the lower chest",["Close-grip bench press|g|w","Cable triceps pushdown|g|w","Close-grip triceps push-ups"],"more weight","3"),
  P("y_ohp",5,8,"reps","Glutes and belly tight, press straight up, head through at the top",["Barbell overhead press|g|w","Seated dumbbell shoulder press|g|w","Shoulder press machine|g|w","Dumbbell shoulder press|d|w"],"more weight","3"),
  P("y_idp",8,12,"reps","Bench at 30–45°, dumbbells to the upper chest, press up and slightly in",["Incline dumbbell press|g|w","Smith machine incline press|g|w","Dumbbell bench press|g|w"],"more weight","3"),
  P("y_cfly",10,15,"reps","Soft elbows, wide arc, hands meet in front of the chest",["Cable chest fly|g|w","Machine chest fly|g|w"],"more weight","3"),
  P("y_fepu",8,15,"reps","Feet on a chair or bench, body in one line, chest to the floor",["Feet-elevated push-ups|s","Archer Push-Ups","Ring-Push-Ups|r"],"higher feet, then slower","3"),
  P("y_bor",6,10,"reps","Hinge to about 45°, flat back, pull the bar to the lower ribs",["Barbell bent-over row|g|w","Chest-supported row|g|w","T-bar row|g|w","One-arm dumbbell row|d|w"],"more weight","3"),
  P("y_smr",8,12,"reps","Chest against the pad, pull the elbows back, squeeze 1 s",["Seated machine row|g|w","Cable row|g|w","Chest-supported row|g|w"],"more weight","3"),
  P("y_apm",6,12,"reps","Knees on the pad, full hang, chin over the bar; less assistance is the progression",["Assisted pull-up machine|g|w","Band-assisted pull-ups|b","Negative pull-ups|k"],"less assistance","3"),
  P("y_wch",4,8,"reps","Underhand grip, weight on a belt or vest, chin over the bar",["Weighted chin-ups|k|w","Weighted pull-ups|k|w","Chin-ups|k"],"more weight","3"),
  P("y_chu",5,10,"reps","Underhand grip shoulder-wide, full hang, chin over the bar",["Chin-ups|k","Band-assisted pull-ups|b","Negative pull-ups|k"],"more reps, then add weight","3"),
  P("y_shr",10,15,"reps","Arms long, lift the shoulders straight up to the ears, hold 1 s",["Shrugs|d|w"],"more weight","3"),
  P("y_mlr",12,15,"reps","Lead with the elbows, stop at shoulder height",["Machine lateral raises|g|w","Cable lateral raises|g|w","Dumbbell lateral raises|d|w"],"more weight or slower","3"),
  P("y_crd",12,20,"reps","Cables crossed at shoulder height, arms almost straight, open wide",["Cable rear delt fly|g|w","Reverse fly machine|g|w","Bent-over dumbbell reverse fly|d|w"],"more weight","3"),
  P("y_fsq",5,8,"reps","Elbows high, bar on the front of the shoulders, torso upright",["Front squat|g|w","Barbell back squat|g|w","Goblet squat|d|w"],"more weight","3"),
  P("y_tbd",5,8,"reps","Stand in the middle, grip the handles, flat back, push the floor away",["Trap bar deadlift|g|w","Barbell deadlift|g|w","Kettlebell deadlift|g|w"],"more weight","3"),
  P("y_drd",8,12,"reps","Dumbbells close to the legs, hips back, back long",["Dumbbell Romanian deadlift|d|w","Romanian deadlift|g|w","Single-leg Romanian deadlift|d|w"],"more weight","3"),
  P("y_slp",10,15,"each side","One foot in the middle of the plate, knee tracks over the toes",["Single-leg leg press|g|w","Leg press|g|w"],"more weight","3"),
  P("y_sss",8,12,"each side","Long stance, back knee straight down, front shin almost vertical",["Smith machine split squat|g|w","Dumbbell Bulgarian split squat|g|w","Split squat"],"more weight","3"),
  P("y_brl",8,12,"each side","Bar on the upper back, step back, back knee lightly to the floor",["Barbell reverse lunges|g|w","Dumbbell reverse lunges|d|w","Reverse lunges"],"more weight","3"),
  P("y_cad",12,20,"each side","Cuff on the inner leg, pull it across the standing leg, slow back",["Cable hip adduction|g|w","Adductor machine|g|w","Copenhagen Plank"],"more weight","3"),
  P("y_bht",8,12,"each side","Front foot does the work, back heel only for balance, squeeze at the top",["B-stance hip thrust|g|w","Barbell hip thrust|g|w","Dumbbell hip thrust on a chair|sd|w"],"more weight","3"),
  P("y_slht",10,15,"each side","Shoulders on a bench, one foot down, hips up until the body is straight",["Single-leg hip thrust|s","Single-leg glute bridge","B-stance hip thrust|g|w"],"slower, then add weight","3"),
  P("y_smht",8,12,"reps","Shoulders on the bench, bar over the hips, chin tucked, squeeze 2 s at the top",["Smith machine hip thrust|g|w","Barbell hip thrust|g|w","Hip thrust machine|g|w"],"more weight","3"),
  P("y_crh",10,15,"reps","Thumbs up on the rope, elbows still, pull the rope apart at the top",["Cable rope hammer curls|g|w","Hammer Curls|g|w"],"more weight","3"),
  P("y_sac",10,15,"each side","One handle, elbow at your side, turn the palm up as you curl",["Single-arm cable curls|g|w","Cable curls|g|w","Dumbbell curls|d|w"],"more weight","3"),
  P("y_idc",8,12,"reps","Bench at about 45°, arms hang behind the body, curl without moving the elbows",["Incline dumbbell curls|g|w","Dumbbell curls|d|w"],"more weight","3"),
  P("y_prc",8,12,"reps","Upper arms flat on the pad, lower until the arms are almost straight",["Preacher curls|g|w","EZ-bar curls|g|w"],"more weight","3"),
  P("y_cot",10,15,"reps","Back to the cable, elbows by the head, stretch deep, straighten fully",["Cable overhead triceps extension|g|w","Overhead dumbbell extension|d|w","Cable triceps pushdown|g|w"],"more weight","3"),
  P("y_fc",30,60,"s","Heavy weight in each hand, tall posture, short quick steps",["Farmer's carry|d|w","Suitcase hold|d|w","Suitcase march|d|w"],"more weight","3"),
  P("y_hb",20,40,"s","Lower back on the floor, ribs down, arms and legs long",["Hollow body hold","Dead bug"],"longer, then arms overhead","3"),
  P("y_pl",30,60,"s","Forearms under the shoulders, body in one line, glutes tight",["Plank","Plank shoulder taps"],"longer, then a harder variation","3")];}
/* A-084: plan forms that join the catalogue with the key of their plan item (shared progression): [factory, variant]. */
function CATPLAN(){return [[GANCH.push(),0],[GANCH.sq(),1]];}
/* A-089: catalogue part 3 (forms from the comparison with common training apps) – catalogue only like GYMX/GYMX2 (picker,
   favourites, additions, Own workout, Swap, Never/pain replacements of their group, never in a generated plan). Each new form
   leads its own item, the alternatives are catalogue forms of the same function. Patterns by the doctrine (A-064): presses and
   triceps push, rows pull, squats/lunges/knee extension/sled legs, hinge, knee flexion and hip extension hinge, curls, raises,
   upright rows, calves and battle ropes pattern-free, crunches/twists/slams/get-up core. Two forms join an existing item as its
   last options (stored order kept, CAT89): Rope pushdown (u_tri, beside Cable triceps pushdown) and Seated / Lying leg curl
   (c_rdl of the compact leg block, beside Leg curl machine; values stay per form, Leg curl machine keeps its name and store).
   Gear without a studio item (sled, battle ropes, medicine ball) needs none; the glute-ham raise needs the back extension (bex). */
function GYMX3(){return [
  P("z_ibp",6,10,"reps","Bench at 30–45°, bar to the upper chest, elbows about 45°",["Incline barbell bench press|g|w","Smith machine incline press|g|w","Incline dumbbell press|g|w"],"more weight","3"),
  P("z_dfl",10,15,"reps","Soft elbows, open wide until the chest stretches, bring the dumbbells together",["Dumbbell chest fly|sd|w","Cable chest fly|g|w","Machine chest fly|g|w"],"more weight","3"),
  P("z_lhf",10,15,"reps","Pulleys low, sweep the handles up to chin height, soft elbows",["Low-to-high cable fly|g|w","Cable chest fly|g|w"],"more weight","3"),
  P("z_arn",8,12,"reps","Palms face you at the bottom, turn them out as you press up",["Arnold press|d|w","Seated dumbbell shoulder press|g|w","Dumbbell shoulder press|d|w"],"more weight","3"),
  P("z_frr",10,15,"reps","Arms almost straight, lift to shoulder height, lower slowly",["Dumbbell front raises|d|w","Cable front raises|g|w"],"more weight or slower","3"),
  P("z_tkb",10,15,"each side","Upper arm along the body, straighten the elbow fully, squeeze 1 s",["Dumbbell triceps kickbacks|d|w","Cable triceps pushdown|g|w","Overhead dumbbell extension|d|w"],"more weight","3"),
  P("z_mhr",8,12,"reps","Chest against the pad, pull the elbows down and back",["Machine high row|g|w","Seated machine row|g|w","Chest-supported row|g|w"],"more weight","3"),
  P("z_rkp",3,6,"reps","Bar just below the knees in the rack, flat back, stand tall",["Rack pull|g|w","Barbell deadlift|g|w","Trap bar deadlift|g|w"],"more weight","3"),
  P("z_upr",10,15,"reps","Wide grip, elbows lead, stop at chest height",["Upright row|g|w","Machine lateral raises|g|w","Dumbbell lateral raises|d|w"],"more weight or slower","3"),
  P("z_bcu",6,10,"reps","Elbows at your sides, curl without swinging",["Barbell curls|g|w","EZ-bar curls|g|w","Dumbbell curls|d|w"],"more weight","3"),
  P("z_ccu",10,15,"each side","Seated, elbow against the inner thigh, curl slowly",["Concentration curls|d|w","Dumbbell curls|d|w","Preacher curls|g|w"],"more weight","3"),
  P("z_spc",10,15,"reps","Chest on the incline bench, arms hang straight down, curl to the top",["Spider curls|g|w","Preacher curls|g|w","Incline dumbbell curls|g|w"],"more weight","3"),
  P("z_bbc",10,15,"each side","Back to the cable, arm long behind the body, curl without moving the elbow forward",["Behind-the-body cable curls|g|w","Incline dumbbell curls|g|w","Cable curls|g|w"],"more weight","3"),
  P("z_smq",6,10,"reps","Feet a little in front of the bar, sit down between the heels",["Smith machine squat|g|w","Barbell back squat|g|w","Hack squat|g|w","Goblet squat|d|w"],"more weight","3"),
  P("z_ssd",4,8,"reps","Wide stance, toes out, hands inside the knees, push the knees out",["Barbell sumo deadlift|g|w","Kettlebell sumo deadlift|g|w","Barbell deadlift|g|w","Trap bar deadlift|g|w"],"more weight","3"),
  P("z_ghr",5,10,"reps","Knees behind the pad, body straight, lower slowly and pull back with the hamstrings",["Glute-ham raise|g","Nordic Curls","Leg curl machine|g|w"],"slower, then more reps","3"),
  P("z_rnd",6,12,"reps","Kneel tall, hips straight, lean back only as far as you control",["Reverse Nordic","Leg extension|g|w","Split squat"],"further back, then slower","3"),
  P("z_srl",8,12,"each side","Bar on the upper back, step back, back knee lightly to the floor",["Smith machine reverse lunges|g|w","Barbell reverse lunges|g|w","Dumbbell reverse lunges|d|w"],"more weight","3"),
  P("z_scr",12,20,"reps","Balls of the feet on a plate, full stretch at the bottom, pause at the top",["Smith machine calf raises|g|w","Standing calf raises|g|w","Leg press calf raises|g|w"],"more weight","3"),
  P("z_cru",15,25,"reps","Lower back on the floor, curl the ribs towards the pelvis",["Crunches","Reverse crunches","Cable crunch|g|w"],"slower, then hold a plate","3"),
  P("z_mcr",10,15,"reps","Round the spine, pull the ribs down, slow back",["Machine crunch|g|w","Cable crunch|g|w","Crunches"],"more weight","3"),
  P("z_rtw",10,20,"each side","Sit tall leaning back, turn the shoulders, not just the arms",["Russian twists","Cable Woodchopper|g|w","Band Pallof press|b"],"feet up, then hold a weight","3"),
  P("z_mbs",8,15,"reps","Reach high, slam the ball down with the whole body, squat to pick it up",["Medicine ball slams|g|w","Medicine ball rotational throw|g|w"],"heavier ball or more reps","3"),
  P("z_sld",20,40,"s","Arms long, body leaning in, short powerful steps",["Sled push|g|w","Leg press|g|w","Dumbbell walking lunges|d|w"],"more weight","3"),
  P("z_btr",20,40,"s","Soft knees, brace, fast waves from the shoulders",["Battle ropes|g"],"longer or faster waves","3"),
  P("z_kcp",5,8,"each side","Clean the bell to the shoulder, then press it straight up",["Kettlebell clean and press|d|w","Dumbbell shoulder press|d|w","Landmine Press|g|w"],"more weight","3"),
  P("z_tgu",2,4,"each side","Eyes on the bell, arm locked, one step at a time",["Turkish get-up|d|w","Farmer's carry|d|w"],"more weight","3")];}
/* A-089: forms that join an existing item as its last options: [factory of the item, its key] (catalogue entries u_tri#4,
   c_rdl#3, c_rdl#4). */
function CAT89(){var a=[];UPPERX().forEach(function(it){if(it.k==="u_tri")a.push(it);});LEGMINI("week").items.forEach(function(it){if(it.k==="c_rdl")a.push(it);});return a;}
function COREX(){return [
  P("x_db",8,12,"each side","Lower back stays on the floor, exhale fully",["Dead bug with a weight|g|w","Dead bug"],"slower or add weight","3"),
  P("x_pal",10,12,"each side","Press out, resist the turn, hips square",["Cable Pallof press|g|w","Band Pallof press|b","Side plank with reach"],"step further out","3"),
  P("x_sp",20,40,"s each side","Straight line from head to heels",["Side plank, top leg raised","Side plank","Side plank on knees"],"longer or raise the leg","3"),
  P("x_lr",8,15,"reps","No swinging, roll the pelvis up",["Hanging knee or leg raises|g","Hanging knee raises|k","Lying leg raises"],"straighter legs","3"),
  P("x_be",10,15,"reps","Long spine, squeeze the glutes at the top",["Back extension bench|g","Superman holds","Bird dog"],"hold a plate","3"),
  P("x_aw",6,12,"reps","Ribs down, only roll as far as you can hold",["Ab wheel rollouts|g","Plank walkouts","Plank shoulder taps"],"further out","3")];}
/* Anchor (lower/glutes emphasis): one fixed exercise per session type that stays the same week after week, so it can
   progress (repeated exposure is what progressive overload needs), plus one rotating exercise. First match that is not
   already in the session wins; Hip thrust is shared by KA and KC, so it is trained twice a week on one progression. */
var ANCH={lower:{KA:["g_ht","g_bss"],KB:["g_rdl","g_bss"],KC:["g_ht","g_su"],HO:["g_su","g_ab"],CH:["g_rdl","g_bss"]},glutes:{KA:["g_ht","g_45"],KB:["g_45","g_su"],KC:["g_ht","g_45"],HO:["g_su","g_fp"],CH:["g_45","g_su"]}};
function EMB(id,pres){var e=emph();var cfg={lower:[GLUTES,"Lower body focus","Glutes & legs"],glutes:[GLUTEX,"Glute focus","Glutes"],upper:[UPPERX,"Upper body focus","Arms & shoulders"],core:[COREX,"Core focus","Core & back"]}[e];if(!cfg)return null;
  pres=pres||[];var all=cfg[0]().filter(function(it){return !it.opts.some(function(o){return pres.indexOf(o.n)>=0;});});
  var big=(e==="lower"||e==="glutes")?id==="KC":(e==="upper"&&(id==="KA"||id==="KB"));
  var cnt=D.logs.filter(function(l){return l.id===id;}).length,n=Math.min(big?3:2,all.length),out=[];
  if(ANCH[e]&&all.length){var anc=null;(ANCH[e][id]||[]).some(function(k){anc=all.filter(function(it){return it.k===k;})[0]||null;return !!anc;});if(!anc)anc=all[0];
    anc.anc=1;out.push(anc);var rest=all.filter(function(it){return it!==anc;});
    /* A-027: the second exercise takes its turn among the emphasis patterns with the most room in the 7-day band (e.g. legs once
       calf raises no longer count); pattern-free accessory comes when the emphasis patterns are full. */
    if(rest.length){var rot=rest.slice(cnt%rest.length).concat(rest.slice(0,cnt%rest.length)),t7=vs7(TODAY),sc=function(it){var p=itPat(it);if(!t7.on)return 0;if(!p)return 1.5;if((EMPAT[e]||[]).indexOf(p)<0)return 1.8;var hi=vBand(p)[1];return t7[p]+3<=hi?t7[p]/hi:2;},bi=0;
      rot.forEach(function(it,q){if(sc(it)<sc(rot[bi]))bi=q;});out.push(rot[bi]);}}
  else for(var i=0;i<n;i++)out.push(all[(cnt*n+i)%all.length]);
  var more=all.filter(function(it){return out.indexOf(it)<0;});more=more.slice(cnt%(more.length||1)).concat(more.slice(0,cnt%(more.length||1)));
  /* A-035 (T1): with an anchor the anchor is no circuit: it comes first, set by set with full rest (2–3 min); the companion
     exercises follow it back to back. postBlocks puts the block right after the warm-up and the skill blocks. */
  if(out.some(function(it){return it.anc;}))return {name:cfg[1],info:cfg[2]+" · your emphasis · anchor first, set by set with 2–3 min rest, then the others back to back, 60–90 s rest",p:1,rest:75,rounds:[3,3],lowb:1,ser:1,items:out,more:more};
  return out.length?{name:cfg[1],info:cfg[2]+" · your emphasis · 60–90 s rest",p:1,rest:75,rounds:[3,3],lowb:1,items:out,more:more}:null;}
var ANCREST=120;
/* Where an anchored emphasis block goes: right after the warm-up, the goal anchor and the skill blocks at the start. */
function leadEnd(out){var i=0;while(i<out.length&&(out[i].warm||out[i].gx||out[i].skill||out[i].hsb||out[i].mu||out[i].trial))i++;return i;}
/* Favourite exercises: always included in strength sessions. */
var FAVIDS={KA:1,KB:1,KC:1,CH:1,HO:1};
/* A-043 (L5): planned rotation of the secondary exercises. A rotating exercise has 3 equal sets A/B/C: A is the item
   itself, B and C are own items with own keys (progress stays per variant, like Field kit); the set follows the block
   (blkNo % 3), so it changes per block, not per session [Q54] – varied selection keeps the gains and raises motivation
   [Q55]. Anchors, goal anchors, favourites, "Never suggest" and the pain filter keep precedence. Spec:
   [key, lo, hi, unit, cue, options]; options keep their order (stored variant indices). */
var ROT={
  c_lu:[["r_lu1",8,12,"reps","Front shin stays vertical, back knee lightly to the floor",["Dumbbell reverse lunges||w","Reverse lunges, slow lowering","Deficit reverse lunges on a step"]],
        ["r_lu2",8,12,"reps","Sit back into the hip, the other leg stays long",["Dumbbell lateral lunges||w","Lateral lunges","Slider lateral lunges"]]],
  g_bss:[["r_bs1",8,12,"reps","Front foot on a plate, sink deep",["Dumbbell front-foot elevated split squat|g|w","Split squat","Front-foot elevated split squat"]],
         ["r_bs2",8,12,"reps","Step behind and across, hips stay square",["Dumbbell curtsy lunges|g|w","Curtsy lunges","Goblet curtsy lunges|d|w"]]],
  g_su:[["r_su1",8,12,"reps","Push through the heel on the box",["Dumbbell lateral step-ups|g|w","Lateral step-ups on a chair|s","Skater squats"]],
        ["r_su2",8,12,"reps","Sit back to the box, stand up without rocking",["Goblet box squat|g|w","Box squat to a chair|s","Heels-elevated squats"]]],
  g_rdl:[["r_rd1",8,12,"reps","Back foot only for balance, hinge at the hip",["Dumbbell B-stance Romanian deadlift|g|w","B-stance hip hinge, hands on hips","Single-leg reaching hinge"]],
         ["r_rd2",8,12,"reps","Flat back, push the hips back",["Kettlebell deadlift|g|w","Dumbbell deadlift|d|w","Hip hinge with a long reach"]]],
  g_kb:[["r_kb1",10,15,"reps","Hips square, squeeze at the top",["Cable standing hip extension|g|w","Band standing hip extension|b","Quadruped hip extension"]],
        ["r_kb2",10,15,"reps","Knee bent, lift from the glute",["Machine hip extension|g|w","Banded donkey kicks|b","Prone bent-knee hip extension"]]],
  g_fp:[["r_fp1",15,25,"reps","Ribs down, squeeze 1 s at the top",["Dumbbell glute bridge|g|w","Glute bridge, 1 s squeeze","Glute bridge, feet elevated"]],
        ["r_fp2",15,25,"reps","Shins vertical at the top",["Barbell glute bridge|g|w","Glute bridge with a 3 s hold","Single-leg glute bridge, short lever"]]],
  g_45:[["r_45a",10,15,"reps","Push the hips back, soft knees",["Kettlebell sumo deadlift|g|w","Sumo good mornings","Sumo good mornings, slow lowering"]],
        ["r_45b",10,15,"reps","Long spine, the hips do the work",["Seated good mornings|g|w","Prone hip extension off a bed","Kneeling hip hinge"]]],
  c_calf:[["r_ca1",12,15,"reps","Knees bent, full stretch at the bottom",["Seated calf raises|g|w","Bent-knee calf raises on a step","Bent-knee calf raises"]],
          ["r_ca2",12,15,"reps","Quick and springy, stay on the balls of the feet",["Leg press calf raises|g|w","Pogo hops","Single-leg pogo hops"]]],
  c_gm:[["r_gm1",12,20,"reps","Knees open, pelvis still",["Cable hip abduction|g|w","Banded clamshells|b","Clamshells with a pause"]],
        ["r_gm2",12,20,"reps","Slow out, slower back",["Seated band abduction|b","Side plank clamshells","Standing hip abduction"]]],
  x_db:[["r_db1",8,12,"reps","Low back stays down, slow",["Cable crunch|g|w","Reverse crunches","Reverse crunches, slow lowering"]],
        ["r_db2",8,12,"reps","Lower only as far as the back stays flat",["Decline sit-ups|g|w","Dead bug with leg lowering","Hollow leg lowers"]]],
  x_pal:[["r_pa1",10,12,"reps","Chop across, hips stay still",["Cable half-kneeling chop|g|w","Band half-kneeling chop|b","Plank with arm reach"]],
         ["r_pa2",10,12,"reps","Do not lean, ribs stacked over the hips",["Suitcase march|d|w","Bird dog with a 3 s hold","Bear plank shoulder taps"]]],
  x_sp:[["r_sp1",20,40,"s","Body in one line, hips high",["Side plank, feet on a bench|g","Side plank on the forearm, feet staggered","Side plank with a reach-through hold"]],
        ["r_sp2",20,40,"s","Stand tall, do not lean to the weight",["Suitcase hold|d|w","Side-lying lateral leg hold","Short-lever adductor plank|s"]]],
  x_lr:[["r_lr1",8,15,"reps","No swinging, curl the pelvis to the side",["Hanging oblique knee raises|g","Hanging oblique knee raises at the bar|k","Lying windshield wipers"]],
        ["r_lr2",8,15,"reps","Slow up, slower down",["Dip-station leg raises|g","Lying toe touches","Lying leg raises with a hip lift"]]],
  x_aw:[["r_aw1",6,12,"reps","Ribs down, hips do not sag",["Barbell rollouts|g","Long-lever plank walkouts","Bear crawl"]],
        ["r_aw2",6,12,"reps","Rock from the shoulders, body stays rigid",["Body saw on a cable machine|g","Plank reaches","Body saw on the floor"]]],
  u_row:[["r_ur1",8,12,"reps","Chest stays on the bench",["Seal row|g|w","Prone dumbbell row on a chair|sd|w","Towel rows on a door"]],
         ["r_ur2",8,12,"reps","Pull the elbow to the hip",["Landmine row|g|w","Single-arm band row|b","Table rows, feet elevated"]]]};
var ROTK={};Object.keys(ROT).forEach(function(k){ROTK[k]=k;ROT[k].forEach(function(x){ROTK[x[0]]=k;});});
function rotSet(s){return blkNo(s||TODAY)%3;}
function rotItem(it,set){var f=ROT[it.k];if(!f){if(ROTK[it.k])it.rot=ROTK[it.k];return it;}
  if(!set){var a=Object.assign({},it);a.rot=it.k;return a;}
  var x=f[set-1],n=P(x[0],x[1],x[2],x[3],x[4],x[5],"more weight or the next variation");
  if(n.opts.every(function(o){return isNever(o.n);}))return it;
  var r=Object.assign({},it);delete r.def;delete r.lv;delete r.up;Object.keys(n).forEach(function(q){r[q]=n[q];});r.sets=it.sets;r.rot=it.k;if(it.ts!=null)r.ts=it.ts;return r;}
/* in S() right after postBlocks(): blocks that hold user choices or fixed content keep their items */
function rotApply(s,id,c){var set=c&&c.blk?(c.blk-1)%3:rotSet();s.rset=set;
  s.blocks.forEach(function(b){if(b.warm||b.cool||b.skill||b.hsb||b.trial||b.jump||b.add||b.rehab||b.gx||b.fav)return;
    var m=function(it){return it.anc||it.gx||it.f||it.iso||it.test||!it.k||isFavIt(it)?it:rotItem(it,set);};
    b.items=b.items.map(m);if(b.more)b.more=b.more.map(m);});}
function favCatalog(){var cat={};function add(it,v){var n=it.opts[v].n;if(!cat[n])cat[n]={it:it,v:v};}
  GLUTES().concat(GLUTEX(),UPPERX(),COREX(),GYMX()).forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});
  Object.keys(ROT).forEach(function(k){ROT[k].forEach(function(x){var it=P(x[0],x[1],x[2],x[3],x[4],x[5],"more weight or the next variation");it.opts.forEach(function(o,v){add(it,v);});});});
  ["KA","KB","KC","HO"].forEach(function(id){[1,2].forEach(function(ph){var s=S0(id,{phase:ph,week:2,cyc:2,lowFreq:false});s.blocks.forEach(function(b){b.items.forEach(function(it){if(it.f||it.test||it.iso)return;it.opts.forEach(function(o,v){add(it,v);});});});});});
  /* A-084: after every older entry, so no existing name changes its item: plan forms first, then each new form as the lead of its item */
  CATPLAN().forEach(function(x){add(x[0],x[1]);});var gx=GYMX2();gx.forEach(function(it){add(it,0);});gx.forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});
  /* A-089: after every older entry again (no old name changes its item): the new options of existing items, each new lead, its alternatives */
  CAT89().forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});var g3=GYMX3();g3.forEach(function(it){add(it,0);});g3.forEach(function(it){it.opts.forEach(function(o,v){add(it,v);});});
  return cat;}
function FAVB(id,present){var fav=(D.fav||[]).filter(function(n){return present.indexOf(n)<0&&!isNever(n);});if(!fav.length)return null;var cat=favCatalog(),items=[];
  var off=fav.length>4?(D.logs.filter(function(l){return STR[l.id];}).length*4)%fav.length:0;fav=fav.slice(off).concat(fav.slice(0,off));
  var more=[];fav.forEach(function(n,i){var c=cat[n];if(!c)return;var it={};Object.keys(c.it).forEach(function(k){it[k]=c.it[k];});it.k="fav_"+c.it.k;it.def=(function(v){return function(){return v;};})(c.v);it.sets=it.sets||"3";(items.length<4?items:more).push(it);});
  return items.length?{name:"★ Your favourites",info:((D.fav||[]).length>4?"Up to 4 per session, they take turns":"Always in your plan")+" · 60–90 s rest",p:1,rest:75,fav:1,items:items,more:more}:null;}
function KPOW(){return {acc:1,name:"Kickboxing power",info:"60 s rest",p:3,rest:60,rounds:[2,3],items:[
  P("kp_rot",6,10,"each side","Rotate from the hips",["Cable Woodchopper|g|w","Medicine ball rotational throw|g|w","Landmine rotation|g|w","Band Woodchopper|b"],"more weight"),
  P("kp_pal",8,12,"each side","The torso does not rotate",["Cable Pallof press|g|w","Band Pallof press|b"],"more weight"),
  P("kp_cop",20,40,"s each side","Adductors, stabilises the standing leg",["Copenhagen Plank","Adductor machine|g|w"],"Leg straight"),
  F("10 s each direction","Neck isometrics: press your hand against forehead, back of head and sides. Helps you take hits",["Neck isometrics"])]};}
var KM_PRE={name:"Before kickboxing",info:"8 min · dynamic",p:1,rest:0,items:[
  F("10 each side","Swing loosely, go higher each time",["Leg swings front to back"]),F("10 each side","",["Lateral leg swings"]),
  F("6 each side","",["Cossack Squats"]),F("5 each way","Knee high, big circle",["Standing hip circles"]),
  F("6 each side","Rotation for punches",["Open Books","Thread the Needle"]),F("60 s","",["Wrist prep"]),F("30 s","",["Ankle hops / jump rope"])]};
function KM_ACT(){return {name:D.kickDays.length?"Kick mobility":"Mobility",info:"15 min · active",p:1,rest:30,items:[
  P("km_front",5,8,"× 5 s each side","Hold the straight leg up in front, no swinging",["Active front leg raise"],"hold higher"),
  P("km_side",5,8,"× 5 s each side","Slowly hold a side kick at the end position",["Side kick hold at a chair or door"],"hold higher"),
  P("km_horse",30,60,"s","Deep, back straight",["Horse Stance"],"deeper","3"),
  F("2 × 45 s","Straddle, chest forward",["Pancake / straddle fold"]),
  F("2 × 60 s","Stand wide, sink slowly",["Side split progression","Frog Pose"])]};}
var REHAB={
  w:{name:"Wrist rehab",items:[F("2 min","Gentle, pain-free",["Circle the wrists, open and close the fingers"]),F("3 × 15","Rubber band around the fingers, open",["Finger extensions with a rubber band"]),F("3 × 20 s","Fist against the other hand, no movement",["Wrist isometrics in 4 directions"])]},
  s:{name:"Shoulder rehab",items:[F("3 × 15","Light band, pain-free",["Band external rotation"]),F("3 × 10","Shoulder blades back and down, hold 3 s",["Scapula Setting"]),F("2 × 10","Lying down, only as far as it feels good",["Floor Angels"])]},
  e:{name:"Elbow rehab",items:[F("3 × 15","Lower slowly for 3 s, light weight",["Eccentric wrist curls"]),F("3 × 15","Light, slow",["Light reverse curls"]),F("2 × 30 s","",["Forearm stretch, both sides"])]},
  k:{name:"Knee rehab",items:[F("3 × 30 s","Lying, leg straight, press the back of the knee down",["Quad sets"]),F("3 × 10","Lying on your back, other knee bent, slow",["Straight-leg raises"]),F("3 × 30 s","Back on the wall, only as deep as it stays pain-free",["Shallow wall sit"])]},
  b:{name:"Lower back rehab",items:[F("2 × 10","Slow, only the pain-free range",["Cat-cow"]),F("2 × 8 each side","Back stays flat, reach long",["Bird dog"]),F("3 × 20 s each side","On the forearm, hips high",["Side plank on knees"])]},
  a:{name:"Ankle rehab",items:[F("2 × 10 each way","Seated, slow circles",["Ankle circles"]),F("3 × 15","Band around the forefoot, push and pull",["Band ankle pumps"]),F("3 × 30 s","Hold on to a wall, only if pain-free",["Single-leg balance"])]},
  h:{name:"Hip rehab",items:[F("3 × 10","Lying on the side, small range, pelvis still",["Clamshells"]),F("3 × 10 s","Lying, knees bent, squeeze a pillow between them",["Pillow squeeze"]),F("2 × 30 s each side","Gentle, no pinch at the front of the hip",["Supine figure-four stretch"])]}
};
var PAINN={w:"Wrist",s:"Shoulder",e:"Elbow",k:"Knee",b:"Lower back",a:"Ankle",h:"Hip"};
/* A-027 (N-2): word boundaries, so a name only hits its own region: Woodchopper is no hop, external rotation and
   march in place are no loaded back rotation/swing, Frogstand/Crow no hip opener, side plank dips no dips. */
var PAINRX={w:/\b(?:handstands?|(?:chest|back)-to-wall|push-ups?|shoulder taps|bail|frog ?stand|wall walks?|pike|crow|planche|dips|l-sit|heel pulls|toe pulls|kick-ups?|shape changes|line hold|victorian|wrist (?:prep|curls?|flexor|rocks)|hspu|front squats?)\b/i,
  s:/\b(?:german hang|(?:chest|back)-to-wall|shoulder press|overhead|shoulder taps|bail|dips|handstands?|wall walks?|skin the cat|dislocates|muscle-ups?|transitions?|pike|landmine press|hspu|heel pulls|toe pulls|kick-ups?|shape changes|line hold|arnold press|upright rows?|battle ropes|slams?|clean and press|get-ups?)\b/i,
  k:/\b(?:hops?|hopping|squats?|lunges?|step-ups?|pistol|leg press|box jumps?|jumping|jump rope|skipping|cossack|leg curls?|nordic|wall sit|horse stance|leg extensions?|sumo|glute-ham raises?|sled)\b/i,
  b:/\b(?:deadlifts?|good mornings?|kettlebell swings?|back extensions?|hyperextensions?|superman|pull-through|bent-over|t-bar|woodchoppers?|chops?|hip extension off a bed|(?:hip|reaching) hinge|windshield wipers?|toe touches|rotational|landmine rotation|leg raises|knee raises|barbell back squat|rowing machine|jefferson|rack pulls?|russian twists?|slams?)\b/i,
  a:/\b(?:jumps?|jumping|skipping|hops?|hopping|calf raises?|pistol|lunges?|step-ups?|sprints?|tibialis|cossack|sled)\b/i,
  h:/\b(?:hip extensions?|donkey kicks?|clamshells?|hip thrusts?|glute bridges?|kickbacks?|abduction|abductor|hydrants?|side-lying leg raises|copenhagen|adductors?|adduction|cossack|split squats?|lunges?|sumo|frog(?! ?stand)|hip flexor|leg raises|horse stance|90\/90|pigeon)\b/i,
  e:/\b(?:muscle-ups?|pull-ups?|pulldowns?|curls?|triceps|chin-ups?|transitions?|false-grip|explosive|frenchie|dips|french press|close-grip bench press|pushdowns?)\b/i};
/* A-052: exceptions per region instead of lookbehind (older iOS Safari has none): these names are cut before the test. */
var PAINEX={w:/\bplank dips\b/gi,s:/\bplank dips\b/gi,e:/\bplank dips\b|\b(?:nordic|leg) curls?\b/gi,b:/\bside-lying leg raises\b/gi,h:/\btriceps kickbacks?\b/gi};
function painRx(k,name){var n=String(name||"");if(own(PAINEX,k))n=n.replace(PAINEX[k]," ");return PAINRX[k].test(n);}
/* A-027: the pain filter works on whole sessions too. Knee, ankle or hip: no Legs & full body (KC), no leg block on upper-body days,
   no run goal day; shoulder, elbow or wrist: no Skill Trial or test (postponed); knee or ankle: kickboxing only with a hint. */
var PAINU={k:{kc:1,leg:1,rgoal:1,kick:1},a:{kc:1,leg:1,rgoal:1,kick:1},h:{kc:1,leg:1,rgoal:1},s:{test:1},e:{test:1},w:{test:1}};
function painU(f){var p=D.pain||{};return Object.keys(PAINU).some(function(k){return p[k]===true&&PAINU[k][f];});}
function painAny(){var p=D.pain||{};return Object.keys(PAINRX).some(function(k){return p[k]===true;});}
/* Central check for every list the app suggests: an item (some fitting variant is pain-free) or a name. */
function painOK(x,loc){if(typeof x==="string")return !painHit(x);if(!x||!x.opts)return true;var v=curVar(x,loc||LOC());return v<0||!painHit(x.opts[v].n);}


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
  repCat(cat,g,loc,{skip:function(x){return tgLock(x.it,x.v);},ok:function(x){
    var t=tgCp(x.it);t.fx=x.v;delete t.def;delete t.lv;delete t.anc;delete t.gx;if(sesHas(s,t,it))return false;pick=t;return true;}});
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
/* A-104: one replacement search for every filter (Never, pain, gym profile, additions, Train together, plan duplicates).
   repCat(cat,g,loc,o): the catalogue exercise that stands in – same muscle group g (kitGroup of the catalogue variant), available at
   loc, pain-free, not on the Never list (D-14: for every caller), no fixed/hold/test item; in catalogue order the first one, or with o.rank(nm,x) the lowest rank (0 ends the search).
   The differences between the callers are options, none is levelled:
     o.used   names already in the session (Never, pain, gym; additions: today's additions) – Train together and plan duplicates
              check the whole session themselves in o.ok (sesHas / clash)
     o.skip   one more reason to pass a candidate over (Train together: a skill not switched on)
     o.rank   gym profile: same movement 0, same pattern 1, else 2
     o.ok     last word on a candidate (builds its copy and checks the session); false = go on
   repPool(it,g,loc,used,o): the stand-in from the Field kit pool of the group as a copy of the item with key "mx_"+key – the first
   free, allowed, pain-free form, the group's own pattern first; o.tk = the movement that ranks before the pattern, o.core = fall
   back on the core pool, o.key = always give a key (gym profile: holds and fixed drills too). Field kit itself (kitApply: no Never or
   pain check, a used form as the last resort, a default instead of a fixed form) and the pool step of Train together (the
   dictionary's template) stay their own code. repTake(x) = a copy of the catalogue item fixed on its variant. */
function repCat(cat,g,loc,o){o=o||{};var pick=null,best=9,used=o.used;
  Object.keys(cat).some(function(nm){var x=cat[nm];
    if(isNever(nm)||painHit(nm)||(used&&used[nm])||x.it.f||x.it.iso||x.it.test||!can(x.it.opts[x.v],loc)||kitGroup(x.it,x.v)!==g||(o.skip&&o.skip(x,nm)))return false;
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
  var pool=function(){return repPool(it,g,loc,used,{core:1,key:1,tk:tk});};
  var tk=gymTok(old),pt=it.k?itPat(it,v0):"",rk=function(nm,x){return tk&&gymTok(nm)===tk?0:(pt&&x&&itPat(x.it,x.v)===pt?1:2);};
  var catp=function(){var pick=repCat(cat,g,loc,{used:used,rank:rk});
    if(!pick)return null;var m=repTake(pick);if(it.sets&&!m.sets)m.sets=it.sets;return m;};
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
      var g=kitGroup(it),n,pick;cat=cat||favCatalog();
      pick=repCat(cat,g,loc,{used:used});
      if(pick)n=repTake(pick);else{n=repPool(it,g,loc,used);if(!n)return null;}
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
  var g=kitGroup(it),used={};(D.days[TODAY].add||[]).forEach(function(n){used[n]=1;});
  var pick=repCat(cat,g,loc,{used:used});/* D-14 (A-109): the stand-in respects the Never list like every other search */
  if(pick){var n=repTake(pick);delete n.def;delete n.lv;delete n.anc;n.add=1;n.sets=n.sets||"3";n.px=old;return n;}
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
function S0(id,c){
  var ph=c.phase,L=lvl(),lf=c.legB!=null?!!c.legB:(c.lowFreq&&c.kcGap>=10),pr=D.profile,b;
  switch(id){
  case "KA":
    if(ph===1) b=[WARM(),HSB(),MUB(),
      {name:L===0?"Base strength":"Explosive strength",info:L===0?"Exercises back to back · 2 min rest after the round · 1–2 reps in reserve":"Exercises back to back · 2–3 min rest after the round · stop as soon as it slows down",p:1,rest:L===0?120:150,rounds:[3,4],items:[
        P("a_expu",3,6,"reps","Goal: chest over the bar",["Explosive pull-ups","Weighted vest explosive pull-ups||w","Explosive lat pulldown||w","Band-assisted pull-ups|b"],"vest or pull higher","",[3,1]),
        P("a_sbd",4,8,"reps","Lock out fully at the top",["Straight bar dips on a Smith machine","Weighted dips||w","Parallel bar dips|p","Ring-Dips|r","Negative parallel bar dips|p"],"add weight or go more explosive","",[4,1]),
        LSIT()]},
      {name:"Strength",info:"Exercises back to back · 90 s rest after the round",p:2,rest:90,rounds:[3,4],items:[
        P("a_pike",6,8,"reps","Head in front of the hands, feet elevated",["Deep Pike Push-Ups","Wall HSPU|w","Dumbbell shoulder press||w","Shoulder press machine||w","Pike push-ups, feet on the floor"],"feet higher or add weight","",[4,1]),
        P("a_row",6,12,"reps","Chest to the bar, body straight",["Underhand rows on bar/rings","Single-arm dumbbell row||w","Cable row||w"],"lower angle or more weight"),
        P("a_lat",10,12,"reps","Arms stay straight",["Cable straight-arm pulldown||w","Dumbbell pullover||w"],"more weight"),
        P("a_hyp",8,12,"reps","Tempo 2-0-1-2",["Hyperextension bench","Romanian deadlift||w","Reverse hyperextension"],"add weight"),
        F("1 × 10/10/10 s","10 s down, 10 s hold, 10 s up",["Slow Push-Up"])]},
      SHOULDER(3,true)];
    else b=[WARM(),HSB(),MUB(),
      {name:"Strength",info:"Exercises back to back · 90 s rest after the round",p:1,rest:90,rounds:[3,4],items:[
        P("a2_dtp",6,12,"reps","Briefly lift the feet at the top",["Dips to tuck planche","Weighted dips||w","Parallel bar dips|p","Negative parallel bar dips|p"],"hold longer or more weight","",[3,1]),
        P("a2_wpu",6,12,"reps","",["Wide pull-ups","Weighted pull-ups||w","Wide lat pulldown||w","Band-assisted pull-ups|b"],"add weight","",[3,1]),
        P("a2_fl",8,15,"reps","Shoulders in front of the bar",["Straight bar dips on a Smith machine, leaning forward","Ring-Dips|r","Parallel bar dips, leaning forward|p"],"lean further forward"),
        P("a2_row",8,15,"reps","Tempo 2-0-1-2",["Bodyweight Rows","Cable row||w","T-bar row||w"],"lower angle or more weight")]},
      {name:"Transitions",info:"Exercises back to back · 90 s rest",p:2,rest:90,rounds:[3,4],items:[
        F(L===0?"3/2/1, hands elevated":"3/2/1 → 6/5/4/3/2/1","From L-sit into a push-up and back",["L-sit to push-up"]),
        P("a2_com",6,12,"reps","",["Commando Pull-Ups","Archer Pull-Ups","Single-arm cable lat pulldown||w","Band-assisted pull-ups|b"],"add weight","",[3,1]),
        P("a2_ww",pr.pike>=15?2:4,pr.pike>=15?8:6,"reps","Pause briefly at the top",pr.pike>=15?["Wall HSPU|w","Wall Walks|w"]:["Wall Walks|w","Negative wall HSPU|w","Pike Walk-Ins"],"hold longer at the top"),
        P("a_hyp",8,12,"reps","Back extensors, tempo 2-0-1-2",["Hyperextension bench","Romanian deadlift||w","Reverse hyperextension"],"add weight")]},
      SHOULDER(3,true)];
    if(lf) b.splice(b.length-1,0,LEGMINI(c.legWhy));
    return {goal:L===0?"Build pulling and support strength so pull-ups, dips and later muscle-ups are solid.":(L===2?"Consolidate muscle-ups and add weight, plus overhead pressing strength.":(ph===1?"Explosiveness and transition for the first clean muscle-up, plus overhead pressing strength.":"Transitions and support strength: dip to tuck planche, L-sit to push-up.")),blocks:b};
  case "KB":
    if(ph===1) b=[WARM(),HSB(false,2),
      {name:"Muscle-up transition",info:"2 min rest",p:1,rest:120,items:[
        P("b_neg",4,8,"reps","Support at the top, lower as slowly as possible",["Transition negatives on a Smith machine, feet assist","5 s negative pull-ups alternating with straight bar dips","Negative Ring-Muscle-Ups|r","Negative pull-ups|k"],"less foot assist","3",[3,0])]},
      {name:"Circuit",info:"Exercises back to back · 90 s rest after the round",p:1,rest:90,rounds:[3,5],items:[
        P("b_fr",2,5,"reps","Pauses at the top, 90° and 120°, 5 s each",["Frenchie Chin-Ups","Underhand lat pulldown with pauses||w","Band-assisted chin-ups, hold at the top|b"],"longer pauses","",[1,0]),
        P("b_pu",8,15,"reps","",["Dumbbell bench press||w","Chest press machine||w","Ring-Push-Ups|r","Diamond push-ups"],"more weight"),
        P("b_jump",10,15,"reps","",["Kettlebell Swings||w","Box Jumps","Jumping Squats"],"heavier or higher"),
        P("b_er",10,15,"reps","",["Explosive cable row||w","Explosive Rows","Explosive band row|b"],"more weight"),
        P("b_pk",8,15,"reps","",["Landmine Press||w","Shoulder press machine||w","Pike push-ups"],"more weight"),
        P("b_gl",8,15,"reps","Tempo 4-0-2-2",["Barbell hip thrust||w","Hip thrust machine||w","Single-leg glute bridge"],"more weight")]},
      SHOULDER(2,false),FOREARM()];
    else b=[WARM(),HSB(false,2),
      {name:"Pull",info:"Exercises back to back · 90 s rest",p:1,rest:90,rounds:[3,4],items:[
        P("b2_sw",6,12,"reps","",["Pull-ups with grip changes","Weighted pull-ups||w","Close-grip lat pulldown||w","Band-assisted pull-ups|b"],"add weight","",[3,1]),
        P("b2_lr",6,12,"reps","Chest to the bar",["Cable row||w","L-Rows","T-bar row||w"],"more weight"),
        P("b2_cu",8,15,"reps","",["Dumbbell curls||w","Hammer Curls||w","Bodyweight Bar Curls","Cable curls|g|w"],"more weight"),
        F("1 × 5/5/5 → 30/30/30 s","Down, hold, up",["Slow Pull-Up","Slow lat pulldown"])]},
      {name:"Push",info:"Exercises back to back · 90 s rest",p:1,rest:90,rounds:[3,4],items:[
        P("b2_dl",6,10,"reps","",["Weighted dips||w","Dips to L-sit","Parallel bar dips|p","Negative parallel bar dips|p"],"more weight","",[3,0]),
        P("b2_dp",8,15,"reps","",["Dumbbell bench press||w","Chest press machine||w","Deep Push-Ups"],"more weight"),
        P("b2_tr",8,15,"reps","",["Cable triceps pushdown||w","SZ French Press||w","Bodyweight triceps extensions"],"more weight"),
        P("b2_am",20,60,"reps total","As many clean reps as possible in 10 min",["Push-Ups AMRAP 10 min","Ring-Push-Ups AMRAP 10 min|r"],"rings or feet elevated","1")]},
      SHOULDER(2,false),FOREARM(),KPOW()];
    if(lf) b.splice(b.length-1,0,LEGMINI(c.legWhy));
    return {goal:ph===1?"Learn the muscle-up transition from the top down and build strength endurance in a circuit.":"Lots of clean pulling and pushing volume as the base for multiple muscle-ups.",blocks:b};
  case "KC": return {goal:D.kickDays.length?"Legs for running and kicks, plus slow upper-body strength endurance and kickboxing power.":"Legs and full body, plus slow upper-body strength endurance and power.",blocks:[WARM(),HSB(true),
    {name:"Legs",info:"Exercises back to back · 90 s rest",p:1,rest:90,rounds:[3,4],items:[
      P("l_sq",6,10,"reps","",["Barbell back squat||w","Dumbbell Bulgarian split squat||w","Leg press||w","Assisted pistol squat"],"more weight","",[2,0]),
      P("c_rdl",8,12,"reps","Hips back, back straight",["Romanian deadlift||w","Leg curl machine||w","Nordic Curls"],"more weight"),
      P("c_lu",8,12,"each side",D.kickDays.length?"Explosive for kicks":"Explosive, land softly",["Dumbbell walking lunges||w","Box Jumps","Switching Lunges"],"more weight"),
      P("c_calf",12,15,"reps","",["Standing calf raises||w","Single-leg calf raises on a step"],"more weight")]},
    {name:"Running prehab",info:"2 sets · 45 s rest",p:2,rest:45,items:[
      P("c_gm",12,20,"each side","Hip abductors: stabilise the knee when running",["Abductor machine||w","Lateral band walks|b","Side-lying leg raises"],"stronger band or add weight","2"),
      P("c_tib",15,25,"reps","Shin muscle: back against a wall, pull the toes up",["Wall tibialis raises","Weighted tibialis raises||w"],"heels further from the wall","2")]},
    {name:"Upper body, slow",info:"Tempo 4-1-2-1 · 90 s rest",p:2,rest:90,rounds:[3,3],items:[
      P("c_pu",8,12,"reps","Hold 5 s at the top",["Pull-ups + hold at the top","Weighted pull-ups||w","Lat pulldown with holds||w","Band-assisted pull-ups|b"],"add weight","",[3,1]),
      P("c_dip",8,15,"reps","",["Dips","Weighted dips||w","Negative parallel bar dips|p"],"add weight","",[2,1]),
      P("c_rf",8,12,"reps","Anti-hunchback",["Reverse fly machine||w","Dumbbell reverse flyes||w","Ring reverse flyes|r"],"more weight")]},
    KPOW()]};
  case "CH": b={goal:"A check-in every two weeks: test what you train for, then practise. Values you enter become your new status.",blocks:[WARM(),
    {name:"Trial",info:"2–3 min rest between tests · only clean reps count",p:1,rest:150,trial:1,items:trialItems()},
    {name:"Muscle-Up EMOM",info:"2 attempts every minute for 10 minutes",p:1,rest:0,items:[FL(F("10 × 2",L===0?"Basic: 2 negative pull-ups each":"Sloppy? Switch to transitions",L===0?["Negative pull-ups"]:["Explosive chest-to-bar pull-ups","Transition on a Smith machine","Strict muscle-ups (high bar)","Ring muscle-up with foot assist"]),"pull",2)]},
    ].concat(trialBlocks(L))};
    if(!D.skills.mu)b.blocks.splice(2,0,{name:"Pull & push",info:"Exercises back to back · 60 s rest after the round",p:1,rest:60,rounds:[3,3],items:[
      P("ch_row",8,12,"reps","Chest to the bar, shoulders down",["Bodyweight Rows","Cable row||w","Band rows|b","Inverted rows under a table|s"],"feet higher or more weight","",[0,0]),
      P("ch_push",6,15,"reps","Body in one line",["Push-ups","Knee push-ups","Incline push-ups on a chair|s"],"harder variation","",[1,0])]});
    if(D.skills.fl)b.blocks.splice(2,0,FLB(false,1));
    /* A-024: the trial takes a Pull & push / Volume day (KA/KB) slot, so without a lower/glute emphasis it always brings the compact leg block
       (it keeps the leg contact that slot would have had). */
    var lowT=emph()==="lower"||emph()==="glutes";
    if((lf||!lowT)&&!painU("leg")) b.blocks.push(LEGMINI(lf?c.legWhy:"ch"));
    return b;
  /* A-054 (N-11): Skill session and Home skills come in 3 versions in turn (by the number of earlier sessions of the kind);
     the skill ladder anchors (handstand block, L-sit, progressions) stay, the supporting drills change. */
  case "SK": var skv=skVer("SK");return {goal:"Calm technique session. Everything clean, nothing to failure.",skv:skv,blocks:[WARM(),HSB(true),
    [{name:"L-sit & grip",info:"10 min",p:1,rest:60,items:[LSIT(),F("3 × 20–30 s","",["False grip hang","Active Hang"]),P("s_hang",30,60,"s","Shoulders active",["Active Hang"],"start single-arm","2")]},
     {name:"L-sit & scapula",info:"10 min",p:1,rest:60,items:[LSIT(),F("3 × 6","Slow, shoulders move without bending the arms",["Scapula pull-ups","Scapula push-ups"]),P("s_hang",30,60,"s","Shoulders active",["Active Hang"],"start single-arm","2")]},
     {name:"L-sit & body line",info:"10 min",p:1,rest:60,items:[LSIT(),F("3 × 20 s","Lower back on the floor",["Hollow body hold","Tuck hollow hold"]),P("s_hang",30,60,"s","Shoulders active",["Active Hang"],"start single-arm","2")]}][skv],
    SHOULDER(2,true)]};
  case "RS": return {goal:D.kickDays.length?"Active recovery. Costs little energy and gives higher kicks.":"Active recovery. Costs little energy and keeps hips and legs mobile.",blocks:[KM_ACT()]};
  case "HO": return {goal:"Strength at home. Exercises match what you have at home.",blocks:[WARM(),
    {name:"Handstand foundations",info:"10 min",p:1,rest:60,items:[
      I("hsw","Hips over the shoulders",["Chest-to-wall hold|w","Pike handstand, feet on a chair|s","Pike handstand, feet on the floor"]),
      F("3 × 20 s","Balance on your hands",["Frogstand / Crow"]),
      P("h_pike",6,12,"reps","Head in front of the hands",["Pike push-ups, feet on a chair|s","Pike push-ups","Dumbbell shoulder press|d|w"],"feet higher","3")]},
    {name:"Circuit",info:"Exercises back to back · 60 s rest after the round",p:1,rest:60,rounds:[3,4],items:[
      P("h_pull",4,10,"reps","",["Pull-ups|k","Band rows|b","Table rows","Dumbbell row|d|w"],"slower or a vest"),
      P("h_pu",8,20,"reps","",["Archer Push-Ups","Diamond push-ups","Pseudo-Planche Push-Ups","Push-ups on parallettes|p","Knee push-ups"],"harder variation","",[4,2]),
      P("h_sq",6,12,"each side","",["Bulgarian split squat, foot on a chair|s","Goblet Split Squat|d|w","Cossack Squats","Pistol squat holding a door"],"slower or add weight"),
      P("h_dip",6,15,"reps","",["Dips between two chairs|s","Dips on parallettes|p","Close-grip triceps push-ups"],"feet elevated"),
      P("h_ham",8,15,"reps","",["Single-leg glute bridge","Romanian deadlift|d|w","Nordic curls, feet under the sofa"],"slower")]},
    {name:"Shoulder stability",info:"2 sets",p:2,rest:45,items:[P("h_fp",10,20,"reps","",["Band pull-aparts|b","Prone Y-T-W"],"stronger band","2"),P("s_er",10,15,"each side","Elbow at your side",["Band external rotation|b","Side-lying dumbbell external rotation|d|w","Side-lying external rotation, no weight","Cable external rotation|g|w"],"stronger band","2"),P("sh_sa",8,12,"reps","Shoulders far forward at the top",["Scapula Push-Ups Plus"],"slower","2")]}]};
  case "HK": var hkv=skVer("HK"),hkA=[[F("3 × 3","",["Wall Walks|w","Pike Walk-Ins"]),F("3 × 8","",["Wall handstand shrugs|w","Pike shrugs"])],
      [F("3 × 20 s","Hips over the shoulders",["Back-to-wall handstand|w","Pike handstand hold"]),F("3 × 6 each side","Hips still",["Wall handstand shoulder taps|w","Pike shoulder taps"])],
      [F("3 × 5","Slow, kick only as high as you control",["Wall kick-ups|w","Pike walk-ins, slow"]),F("3 × 20 s","Lower back on the floor",["Hollow body hold","Tuck hollow hold"])]][hkv],
      hkB=[F("3 × 20 s","Lower back on the floor",["Hollow body hold","Tuck hollow hold"]),F("3 × 6","Slow, arms stay straight",["Scapula push-ups"]),F("3 × 10 s","Hands under the shoulders, hips up",["Bent-arm support hold on two chairs|s","Support hold on the floor, knees bent"])][hkv];
    return {goal:"Technique at home: your skills, support and shoulders.",skv:hkv,blocks:[WARM(),
    {name:"Handstand",info:"15 min",p:1,rest:60,items:[
      hkA[0],
      I("hsw","Shoulders to the ears",["Chest-to-wall hold|w","Pike handstand, feet on a chair|s","Pike handstand, feet on the floor"]),
      hkA[1],
      F("5 × 15 s","",["Frogstand / Crow"])]},
    {name:"L-sit & support",info:"10 min",p:1,rest:60,items:[LSIT(),P("hk_pl",15,40,"s","Lean the shoulders in front of the hands",["Planche Lean"],"lean further forward","3"),P("sh_sa",8,12,"reps","",["Scapula Push-Ups Plus"],"slower","2"),hkB]}]};
  /* A-043: deload and test come in 3 versions in turn (blkNo % 3), same dose and purpose */
  case "DL": var dv=c.blk?(c.blk-1)%3:rotSet();return {goal:"Deload week: train light so the test is honest. Nothing to the limit.",dv:dv,blocks:[WARM()].concat([
    [{name:"Resistance Deload",info:"3 rounds, all easy · 60–90 s rest",p:1,rest:75,items:[F("6–10","",["Chin-ups","Underhand lat pulldown","Band-assisted pull-ups"]),F("8–15","",["Dips","Straight bar dips on a Smith machine","Band-assisted dips"]),F("5–10","",["Bodyweight Rows","Cable row"]),F("5 each side","",["Bulgarian Split Squat"]),F("15/15/15 s","",["Slow Push-Up"]),F("15 s","",["L-Sit","Tuck L-Sit"])]},
     {name:"Easy handstand",info:"",p:2,rest:60,items:[F("3 × 15 s","",["Chest-to-wall hold","Pike handstand"])]}],
    [{name:"Easy full body",info:"3 rounds, all easy · 60–90 s rest",p:1,rest:75,items:[F("6–10","",["Neutral-grip pull-ups","Neutral-grip lat pulldown","Band-assisted pull-ups"]),F("8–12","",["Push-ups, slow","Knee push-ups"]),F("8–12","",["Chest-supported dumbbell row","Bodyweight Rows"]),F("6 each side","",["Reverse lunges, slow lowering"]),F("12","",["Glute bridge, 1 s squeeze"]),F("20 s","",["Hollow body hold","Dead bug"])]},
     {name:"Easy mobility",info:"",p:2,rest:30,items:[F("2 × 30 s","",["Deep squat hold"]),F("5 each side","",["World's greatest stretch"])]}],
    [{name:"Light circuit",info:"3 rounds, all easy · 60–90 s rest",p:1,rest:75,items:[F("5–8","",["Scapula pull-ups","Band lat pulldown"]),F("6–10","",["Bench dips, feet on the floor","Band-assisted dips"]),F("8–12","",["Inverted rows under a table","Cable row"]),F("6 each side","",["Step-ups, slow"]),F("8 each side","",["Bird dog with a 3 s hold"]),F("20 s each side","",["Side plank on the forearm, feet staggered"])]},
     {name:"Easy balance",info:"",p:2,rest:30,items:[F("3 × 20 s","",["Single-leg stand, eyes closed"])]}]][dv])};
  case "TE": var tv=c.blk?(c.blk-1)%3:rotSet(),TT={pull:T("pull","reps",["Clean pull-ups"]),dips:T("dips","reps",["Dips"]),expl:T("expl","reps",["Explosive chest-to-bar pull-ups"]),mu:T("mu","reps",["Clean muscle-ups"]),
      tuck:T("tuck","s",["Tuck L-sit hold"]),lsit:T("lsit","s",["Straight-leg L-sit hold"]),hsw:T("hsw","s",["Chest-to-wall handstand"]),hsf:T("hsf","s",["Freestanding handstand"]),pike:T("pike","reps",["Pike push-ups"]),hang:T("hang","s",["Active Hang"])},
      TO=[["pull","dips","expl","mu","tuck","lsit","hsw","hsf","pike","hang"],["hsw","hsf","tuck","lsit","pull","expl","mu","dips","pike","hang"],["dips","pike","pull","expl","mu","tuck","lsit","hsw","hsf","hang"]][tv],
      TF=[null,{name:"Flush",info:"Easy, nose breathing",p:2,rest:0,items:[F("5 min","",["Easy cycling","Easy rowing"])]},{name:"Flush",info:"Easy, nose breathing",p:2,rest:0,items:[F("5 min","",["Easy walk"])]}][tv];
    return {goal:"Test all values. What you enter becomes your new status right away.",tv:tv,blocks:[WARM(),
    {name:"Test",info:["2–3 min rest between tests · only clean reps count","Skills first while fresh · 2–3 min rest between tests · only clean reps count","Pushing first · 2–3 min rest between tests · only clean reps count"][tv],p:1,rest:150,items:TO.map(function(q){return TT[q];})}].concat(TF?[TF]:[])};
  }
}
var ABS=[
 {n:"Anti-Extension",items:[F("20 s","Low back stays on the floor",["Hollow Rocks","Hollow body hold","Fast dead bugs"]),F("20 s","Glutes tight, do not sag",["Plank with shoulder taps","Body Saw","Slow mountain climbers","Ab Wheel Rollouts|g"])]},
 {n:"Compression",items:[F("20 s","Raise the straight legs, hands next to the knees",["Seated Pike Compressions","Tuck-Ups"]),F("20 s","No swinging",["Lying leg raises","V-Ups","Hanging Knee Raises|k"])]},
 {n:"Rotation (kickboxing)",items:[F("20 s","The ribcage rotates, not just the arms",["Russian Twists","Weighted Russian twists|d"]),F("20 s","Elbow to opposite knee, extend fully",["Bicycle Crunches","Windshield wipers, knees bent","Side plank dips, switch sides each round"])]},
 {n:"Posterior chain",items:[F("20 s","Arms and legs long, eyes to the floor",["Arch Body Rocks","Superman pulses","Swimmers"]),F("20 s","Hips up, pelvis still",["Glute bridge march","Fast bird dogs","Reverse hyperextension|g"])]}
];

/* ================= Targets from the latest entries ================= */
/* P-5 progression: weight steps of about 5 % (at least 0.5 kg, rounded to 0.5 / 1 / 2.5 kg by load), three logs without
   progress (stall) take 10 % off the weight or 2 reps off and build up again, the top of a bodyweight range offers the next
   variation in one tap. The pause is measured per movement pattern (patLast). */
function kgUnit(w){return w<20?0.5:(w<50?1:2.5);}
function kgStep(w){var u=kgUnit(w);return Math.max(u,Math.round(Math.max(0.5,w*0.05)/u)*u);}
function kgRnd(x,w){var u=kgUnit(w);return Math.max(0,Math.round(x/u)*u);}
/* Only where the option list is a known progression: stage lists ("next stage") run upward, items with start variants
   (lv = [base, advanced]) run toward the advanced one. Gym-only weighted options and easier forms are never "next". */
var EASYV=/assist|negative|knee|incline|easier|between (two )?chairs|bench dips|wall push/i;
/* ===== A-039 step ladder (L2). Options stay in their stored order (variant indices are saved data); ORD lists the
   bodyweight forms of an item from easy to hard, so "Next variation" also works where the list mixes equipment.
   After the variations, every bodyweight progression gets fixed rungs (D.ex[key].lad 0–5): slow lowering 3 s, 5 s, a 2 s
   pause at the hardest point, 15 s less rest between sets, then a load (vest, backpack, plate) with normal weight steps.
   Holds in seconds skip the tempo rungs. A rung is offered after the top of the range twice in a row; the range starts
   again at the bottom. Source: [Q8] (repetitions, tempo and rest are valid overload where load is not possible). */
/* A-071: ladders for "I can do this already": b_neg (muscle-up transition, easy → hard) and the muscle-up skill drill (fixed
   item, keyed by vkey). */
var ORD={b_neg:[3,1,0,2],"f:Transition on a Smith machine, low bar, feet on floor":[1,0,2,3],x_sp:[2,1,0],x_lr:[2,1,0],x_aw:[2,1,0],x_be:[2,1,0],g_45:[2,1,0],h_dip:[2,0,1],a2_ww:[2,0,1],h_sq:[0,2,3],g_bss:[2,1,0],g_su:[2,1],
  c_calf:[0,1],h_ham:[0,2],g_ht:[2,3],h_pike:[1,0],c_lu:[2,0],ch_row:[3,0],a2_row:[0],u_row:[3],h_pull:[2,0],b_pu:[3,2],b2_dp:[2],g_fp:[2,1],x_db:[1,0],
  /* A-043 rotation sets: bodyweight forms easy → hard */
  r_lu1:[1,2],r_lu2:[1,2],r_bs1:[1,2],r_bs2:[1],r_su1:[1,2],r_su2:[1,2],r_rd1:[1,2],r_rd2:[2],r_kb1:[2],r_kb2:[2],r_fp1:[1,2],r_fp2:[1,2],r_45a:[1,2],r_45b:[2,1],
  r_ca1:[2,1],r_ca2:[1,2],r_gm1:[2],r_gm2:[2,1],r_db1:[1,2],r_db2:[1,2],r_pa1:[2],r_pa2:[1,2],r_sp1:[1,2],r_sp2:[1,2],r_lr1:[2,1],r_lr2:[1,2],r_aw1:[1,2],r_aw2:[1,2],r_ur1:[2],r_ur2:[2]};
var LADN=["","Slow lowering, 3 s","Slow lowering, 5 s","2 s pause at the hardest point","15 s less rest between sets","Add a load (vest, backpack or plate)"];
var LADC=["","Lower for 3 s on every rep.","Lower for 5 s on every rep.","Hold 2 s at the hardest point of every rep.","Rest 15 s less between sets than the block says.","Add a light load: about 2.5–5 kg to start, then the weight goes up."];
var LADMAX=5;
function ladOf(it,v){var st=it&&it.k&&D.ex[it.k+"#"+v];return st&&st.lad?st.lad:0;}
/* weight entry: the option has one, or the load rung of the ladder is reached */
function wOn(it,v){return !!(it.opts[v]&&it.opts[v].w)||(!it.f&&!it.iso&&!it.test&&ladOf(it,v)>=LADMAX);}
function ladNext(it,v){var l=ladOf(it,v),isS=it.unit.indexOf("s")===0;if(l>=LADMAX)return 0;var n=l+1;if(isS&&n<4)n=4;return n;}
/* top of the range twice in a row: the stored weakest set now and the previous log of the same variant */
/* one tap: the next rung, the range starts at the bottom (shown as "New step" until the next log) */
function ladTake(it,v){if(!it||!it.k)return false;var e=D.ex[it.k+"#"+v],nl=e&&ladNext(it,v);if(!nl)return false;e.lad=nl;e.r=it.lo;e.hold=true;e.stall=0;return true;}
function topTwice(it,v){var K=it.k+"#"+v,st=D.ex[K];if(!st||st.r<it.hi)return false;var L=D.logs,n=0;
  for(var i=L.length-1,i0=Math.max(0,L.length-400);i>=i0;i--){var l=L[i];if(l.bl||!l.ex||!own(l.ex,K))continue;var x=l.exs&&own(l.exs,K)?Math.min.apply(null,l.exs[K]):l.ex[K][0];if(x>=it.hi)n++;else break;if(n>=2)return true;}
  return false;}
/* A-071 "I can do this already": the next harder form any time (not only at the top of the range) – the ladder of ORD (also
   for fixed drills by vkey), else nextVar's direction; never a form Swap would refuse (it.swa: no duplicate in the session). */
function harderVar(it,v,loc){if(it.kx||it.test||it.iso||it.add||it.gx||it.anc)return -1;var key=vkey(it),a=avail(it,loc),ok=function(j){return a.indexOf(j)>=0&&(!it.swa||it.swa.indexOf(j)>=0);};
  if(own(ORD,key)&&(it.f||!/next stage/.test(it.up||"")&&!(it.lv&&it.lv[0]!==it.lv[1]))){var od=ORD[key],p=od.indexOf(v);if(p<0)return -1;for(var q=p+1;q<od.length;q++)if(ok(od[q]))return od[q];return -1;}
  /* I-67: ladders for "I can do this already" only (planning and "Next variation" keep nextVar): bodyweight top form → its weighted form */
  if(own(HLAD,key)&&!it.fx){var hl=HLAD[key],hp=hl.indexOf(v);if(hp>=0){for(var hq=hp+1;hq<hl.length;hq++)if(ok(hl[hq]))return hl[hq];return -1;}}
  if(it.f||it.fx)return -1;var nv=nextVar(it,v,loc);return nv>=0&&ok(nv)?nv:-1;}
var HLAD={c_pu:[3,2,0,1],a2_wpu:[3,2,0,1],a2_com:[3,2,0,1],b2_sw:[3,2,0,1],c_dip:[2,0,1],c_tib:[0,1]};
function nextVar(it,v,loc){if(it.kx||it.fx||it.test||it.iso||it.f)return -1;
  if(own(ORD,it.k)&&!/next stage/.test(it.up||"")&&!(it.lv&&it.lv[0]!==it.lv[1])){var od=ORD[it.k],p=od.indexOf(v),a0=avail(it,loc);if(p<0)return -1;
    for(var q=p+1;q<od.length;q++)if(a0.indexOf(od[q])>=0)return od[q];return -1;}
  var dir=/next stage/.test(it.up||"")?1:(it.lv&&it.lv[0]!==it.lv[1]?(it.lv[1]>it.lv[0]?1:-1):0);if(!dir)return -1;var a=avail(it,loc);
  /* A-037: a stage ladder ends at its highest stage ("Full …"); nothing after it is offered as the next step. */
  var top=-1;it.opts.forEach(function(o,i){if(top<0&&/^Full /i.test(o.n))top=i;});if(top>=0&&dir>0&&v>=top)return -1;
  for(var j=v+dir;j>=0&&j<it.opts.length&&!(top>=0&&dir>0&&j>top);j+=dir){var o=it.opts[j];if(a.indexOf(j)>=0&&o.req.indexOf("g")<0&&!EASYV.test(o.n))return j;}return -1;}
/* A-037 pause rule by rhythm (L1): the gap of an exercise is measured against the usual rhythm of its movement pattern
   (patKey), the median of its last 4 gaps. One step back only at ≥ 14 days and ≥ 1.5 × the rhythm, two steps at > 28 days
   and ≥ 2 × the rhythm; never twice in a row unless the stepped-back target was reached in between; never under the lower
   end of the range (unless the last value already was). With fewer than 2 known gaps the old rule holds (14 / 28 days).
   Paused days (P-7) count for no gap. Dates per pattern come from the logs (l.ex keys), the kit days (kitD) and D.ex;
   computed once per day and number of entries (RHC). No new data fields. */
var RHC={k:"",L:null,m:null},RHN=40,VPK={pull:1,push:1,legs:1,hinge:1,core:1};
function patDates(p){var L=D.logs,ln=L.length,ky=ln+"|"+(ln?L[ln-1].d:"")+"|"+(D.pause?D.pause.from+D.pause.to:"")+"|"+(D.pauseH||[]).length+"|"+Object.keys(D.kitD||{}).length;
  if(RHC.k!==ky||RHC.L!==L||RHC.D!==D||RHC.last!==L[ln-1]){var lm,i0=0,dp=0;if(grown(RHC,L)&&RHC.dp<8){lm=Object.create(RHC.lm);dp=RHC.dp+1;i0=RHC.n;}else lm={};
    /* A-051: per key (patKey), per pattern group ("@pull" …, from the logged keys and from l.vs, so the Core Blitz, holds and
       loaded fixed items count) and "@all"; each a short ascending list of the newest dates (copied on growth, never shared). */
    var put=function(pk,d){var a=lm[pk];if(!a){a=lm[pk]=[];}else if(i0&&!own(lm,pk)){a=lm[pk]=a.slice(-RHN);}if(a[a.length-1]!==d){a.push(d);if(a.length>2*RHN)lm[pk]=a.slice(-RHN);}};
    /* the entry that was newest last time is read again: saveTrain adds its l.vs after the entry is stored */
    for(var j=i0?i0-1:0;j<ln;j++){var l=L[j],ex=l.ex,vs=l.vs,any=0;if(ex)for(var q in ex){var i=q.indexOf("#");if(i>0){var k0=q.slice(0,i),g=patGrp(k0);put(patKey(k0),l.d);if(g!=="@all")put(g,l.d);any=1;}}
      if(vs&&typeof vs==="object")for(var pp in vs)if(own(vs,pp)&&vs[pp]>0&&own(VPK,pp)){put("@"+pp,l.d);any=1;}if(any)put("@all",l.d);}
    RHC={k:ky,L:L,D:D,lm:lm,n:ln,last:L[ln-1],m:{},dp:dp};}
  /* Per pattern: the newest dates of the logs plus kitD and D.ex, sorted once per state. */
  var r=RHC.m[p];if(r)return r;var m={},a=RHC.lm[p];if(a)for(var x0=Math.max(0,a.length-RHN);x0<a.length;x0++)m[a[x0]]=1;var kd=D.kitD||{};for(var x in kd)if(own(kd,x)&&typeof kd[x]==="string"&&grpHas(p,x))m[kd[x]]=1;
  for(var q in D.ex){var e=D.ex[q],i=q.indexOf("#");if(e&&e.d&&i>0&&grpHas(p,q.slice(0,i)))m[e.d]=1;}
  return RHC.m[p]=Object.keys(m).sort();}
/* A-051: deload and test weeks (cycle week 6) count for no gap, like paused days. */
var DLW={m:{}};
function dlDay(d){if(!D.start||d<D.start)return false;var w=Math.floor(diff(D.start,d)/7),L=D.logs,ln=L.length,e=D.easy||"";
  /* past weeks keep their answer while entries are only appended after them (week preview, a new log) */
  if(DLW.D!==D||DLW.st!==D.start||DLW.e!==e||DLW.L!==L)DLW={D:D,st:D.start,e:e,L:L,n:ln,last:L[ln-1],m:{}};
  else if(DLW.n!==ln||DLW.last!==L[ln-1]){if(grown(DLW,L)){var w0=Math.floor(diff(D.start,L[DLW.n].d)/7);for(var q in DLW.m)if(+q>=w0)delete DLW.m[q];}else DLW.m={};DLW.n=ln;DLW.last=L[ln-1];}
  var r=DLW.m[w];if(r===undefined)r=DLW.m[w]=(cycWk(d).ef-1)%6===5;return r;}
/* newest logged date of a pattern group up to t (logged keys and l.vs; kitD and D.ex come live through patLast) */
function grpLogLast(p,t){patDates(p);var a=RHC.lm[p];if(!a||!a.length)return "";var i=lbIdx(a,addD(t,1))-1;return i>=0?a[i]:"";}
function gapDays(a,z){var n=diff(a,z),o=0;if(n<=0)return 0;var p=D.pause||(D.pauseH&&D.pauseH.length);for(var d=a,i=0;d<z&&i<400;d=addD(d,1),i++)if(dlDay(d)||(p&&pausedDay(d)))o++;return Math.max(0,n-o);}
/* Usual rhythm of a pattern up to date d (median of the last 4 gaps up to d), null with fewer than 2 gaps. */
function rhythm(p,d){var a=patDates(p),g=[],e=lbIdx(a,d);if(e<a.length&&a[e]===d)e++;for(var i=e-1;i>0&&g.length<4;i--)g.push(gapDays(a[i-1],a[i]));
  if(g.length<2)return null;g.sort(function(x,y){return x-y;});var n=g.length;return n%2?g[(n-1)/2]:(g[n/2-1]+g[n/2])/2;}
function backSteps(gap,rh){if(rh==null)return gap>=14?(gap>28?2:1):0;return gap>28&&gap>=2*rh?2:(gap>=14&&gap>=1.5*rh?1:0);}
/* Was the last session of this variant itself a step back whose target was not reached? Then no second step back. */
function backTwice(it,v,step){var K=it.k+"#"+v,p=patGrp(it.k),h=[];D.logs.forEach(function(l){if(l.ex&&l.ex[K]&&l.d<TODAY)h.push([l.d,l.ex[K]]);});
  if(!h.length)return false;var last=h[h.length-1],dl=last[0],a=patDates(p),ai=lbIdx(a,dl);if(!ai)return false;
  var pg=a[ai-1],bl=backSteps(gapDays(pg,dl),rhythm(p,pg));if(!bl)return false;var prev=h.length>1?h[h.length-2][1]:null;if(!prev)return false;
  var rT=Math.max(Math.min(it.lo,prev[0]),Math.min(it.hi,prev[0])-bl*step),wT=prev[1]?kgRnd(prev[1]-bl*kgStep(prev[1]),prev[1]):0;
  return !(last[1][0]>=rT&&(last[1][1]||0)>=wT);}
function target(it,v){
  var o=it.opts[v], st=D.ex[it.k+"#"+v], isS=it.unit.indexOf("s")===0, step=isS?(it.hi-it.lo>=20?5:2):1, w=null, ow=wOn(it,v);
  if(!st) return {r:it.lo,w:null,note:"",first:true};
  /* A-081: Express in a deload week: the loads of the week, no step up */
  if(it.exdl) return {r:Math.max(1,Math.min(it.hi,st.r)),w:st.w||null,note:"Deload week: same load as last time, no step up."};
  var g=target0(it,v,o,st,isS,step,ow),lad=st.lad||0;if(lad){g.ladC=LADC[lad];if(lad>=LADMAX)g.wl=true;}
  if(g.top&&!ow&&!holdOn("str")&&nextVar(it,v,LOC())<0&&topTwice(it,v)){var nl=ladNext(it,v);if(nl){g.lad=nl;g.note="Top of the range twice: next step “"+LADN[nl]+"”.";}}
  return g;}
function target0(it,v,o,st,isS,step,ow){var w=null;
  w=st.w||null; var gp=patGrp(it.k), p0=patLast(it.k,st.d), pl=grpLogLast(gp,TODAY);if(pl>p0)p0=pl;var gap=gapDays(p0,TODAY), inc=w?kgStep(w):0, rh=rhythm(gp,p0), back=backSteps(gap,rh);
  if(back&&backTwice(it,v,step)) back=0;
  /* A-051: the exercise rested (rotation, phase change) while its pattern kept training: no weight step back, at most one rep
     less for getting used to the technique again. Only a real pause of the whole pattern steps back (below). */
  var gk=0;if(!back){var k0=patLast(it.k,st.d,1);gk=gapDays(k0,TODAY);if(!(gk>28&&backSteps(gk,rhythm(patKey(it.k),k0))))gk=0;}
  /* A-043: a rotation set that returns after a block pause steps back once, never twice (L5) */
  if(back>1&&it.rot) back=1;
  if(back){var fl=Math.max(1,Math.min(it.lo,st.r)), r0=Math.max(fl,Math.min(it.hi,st.r)-back*step), w0=(ow&&w)?kgRnd(w-back*inc,w):w;
    return {r:r0,w:w0,back:back,note:"Last entry "+gap+" days"+(rh?" (usual rhythm about "+Math.round(rh)+" days)":"")+": "+(back===2?"two steps":"one step")+" back."};}
  if(cbInfo(TODAY).low) return {r:Math.min(it.hi,Math.max(st.r,1)),w:w,note:"Comeback after a break: same target as last time, no step up yet."};
  if(st.hold&&st.lad&&st.r===it.lo) return {r:it.lo,w:w,note:"New step: "+LADN[st.lad]+". Start at the bottom of the range."};
  if(st.hold) return {r:Math.min(it.hi,Math.max(st.r,1)),w:w,note:"At the limit last time: same target."};
  if((st.stall||0)>=3&&!holdOn("str")){
    if(ow&&w){var w1=kgRnd(w*0.9,w);if(w1>=w)w1=kgRnd(w-kgUnit(w),w);
      return {r:Math.min(it.hi,Math.max(st.r,it.lo)),w:w1,note:"Three times without progress: 10 % lighter, then build back up.",low:true,reset:true};}
    var rr=Math.max(Math.max(1,Math.min(it.lo,st.r)),Math.min(it.hi,st.r)-2*step),dd=Math.min(it.hi,st.r)-rr;
    return {r:rr,w:w,note:"Three times without progress: "+(dd>0?dd+" "+(isS?"s":"reps")+" fewer":"hold at the bottom of the range")+", then build back up.",low:true,reset:true};}
  /* A-051: return after a rest of the exercise (rotation, phase change, > 28 days) while the pattern trained: at most one rep
     less, weight holds (a new block range that moved its bottom above the last value aims for its bottom, below). */
  if(gk&&!(ow&&w&&st.r<it.lo)){var flr=Math.max(1,Math.min(it.lo,st.r)),rb=Math.max(flr,Math.min(it.hi,st.r)-(isS?step:1));
    return {r:rb,w:w,ret:true,note:"Back after "+gk+" days (the movement pattern kept training): "+(rb<Math.min(it.hi,st.r)?"one "+(isS?"step":"rep")+" less":"same target")+(ow&&w?", same weight":"")+"."};}
  if(st.r>=it.hi){ if(ow&&w) return {r:it.lo,w:w+inc,note:"Last time "+st.r+" at "+fmtKg(w)+" kg: weight up.",top:true};
    return {r:it.hi,w:w,note:"Top of the range reached"+(it.up?". Next step: "+it.up:"")+". If it stays easy, "+(nextVar(it,v,LOC())>=0?"take the next variation.":"swap the variation."),top:true}; }
  /* A-051 (N-12): the block's range moved its bottom above a value that was inside the normal range: no failure, the weight
     holds and the target is the new bottom. */
  if(st.r<it.lo&&ow&&w&&it.lo0!=null&&st.r>=it.lo0) return {r:it.lo,w:w,rng:true,note:"New range this block ("+it.lo+"–"+it.hi+"): same weight, aim for "+it.lo+"."};
  if(st.r<it.lo){ if(ow&&w) return {r:it.lo,w:kgRnd(w-inc,w),note:"Last time only "+st.r+": weight down.",low:true};
    return {r:Math.max(1,st.r+1),w:w,note:"Below the range. Easier variation or band via “Swap” until "+it.lo+" are clean.",low:true}; }
  return {r:Math.min(it.hi,st.r+step),w:w,note:"Last time "+st.r+(ow&&w?" at "+fmtKg(w)+" kg":"")+"."};
}
function setsOf(it,b,c,id){ if(b&&b.rounds){var r=rounds(b,c,id);return b.lowb&&it.ts!=null?Math.min(it.ts,r):r;} var n=parseInt(String(it.sets),10); if(it.ts!=null) return it.ts; return isNaN(n)?1:n; }

/* ================= Recommendation ================= */
/* A-038: entries per date, indexed once per state and number of entries (ODC). */
var ODC={k:"",D:null,L:null,m:null};
/* Shared rule for the history caches: when the same list only got new entries at its end (the week preview and a new log
   append the newest entry), only those are added; anything else rebuilds. */
function grown(C,L){return C.L===L&&C.D===D&&C.n>0&&L.length>C.n&&L[C.n-1]===C.last;}
function onDay(s){var L=D.logs,ln=L.length,ky=ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");
  if(ODC.k!==ky||ODC.D!==D||ODC.L!==L||ODC.last!==L[ln-1]){var m,i0=0;var dp=0;if(grown(ODC,L)&&ODC.dp<8){m=Object.create(ODC.m);dp=ODC.dp+1;i0=ODC.n;}else m={};
    for(var i=i0;i<ln;i++){var l=L[i];if(i0)m[l.d]=(m[l.d]||[]).concat([l]);else (m[l.d]=m[l.d]||[]).push(l);}ODC={k:ky,D:D,L:L,m:m,n:ln,last:L[ln-1],dp:dp};}
  var a=ODC.m[s];return a?a.slice():[];}
function since(id,s){var b="";D.logs.forEach(function(l){if(l.id===id&&l.d<s&&l.d>b)b=l.d;});return b?diff(b,s):Infinity;}
function isTrain(l){return l.id!=="MO"&&l.id!=="OA";}
/* Training weeks from D.start (weeks without training do not count). "Easy week now" (P-4, D.easy = start of that week)
   shifts the count so that week becomes the deload week (part 6); later cycles follow from there. */
/* A-038: the weeks with training are collected once per state, day and number of entries (CWC, like cbInfo), and every
   result is kept per date; before, every call went through all weeks × all entries. */
var CWC={k:"",D:null,L:null,tw:null,r:null};
function cycWk(s){var L=D.logs,ln=L.length,ky=D.start+"|"+(D.easy||"")+"|"+ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");
  if(CWC.k!==ky||CWC.D!==D||CWC.L!==L||CWC.last!==L[ln-1]){var tw,i0=0;var dp=0;if(grown(CWC,L)&&CWC.st===D.start&&CWC.dp<8){tw=Object.create(CWC.tw);dp=CWC.dp+1;i0=CWC.n;}else tw={};
    for(var i=i0;i<ln;i++){var l=L[i];if(isTrain(l)&&l.d>=D.start)tw[Math.floor(diff(D.start,l.d)/7)]=1;}CWC={k:ky,D:D,L:L,tw:tw,r:{},n:ln,last:L[ln-1],st:D.start,dp:dp};}
  var hit=CWC.r[s];if(hit)return {wk:hit.wk,ef:hit.ef};
  var n=Math.floor(Math.max(0,diff(D.start,s))/7),wk=0,sh=0,e=D.easy&&D.easy>=D.start?Math.floor(diff(D.start,D.easy)/7):-1;
  for(var w=0;w<=n;w++){if(w===n||CWC.tw[w])wk++;if(w===e)sh=(6-wk%6)%6;}
  var r={wk:wk,ef:Math.max(1,wk+sh)};CWC.r[s]=r;return {wk:r.wk,ef:r.ef};}
function ctx(s){
  var cw=cycWk(s),wk=cw.wk,we=cw.ef;
  var h=hist(s);
  var lowE=emph()==="lower"||emph()==="glutes",kcOld=h.KC>7,legB=!lowE&&(kcOld||h.legW<2)&&!painU("leg");
  return {week:wk,cyc:(we-1)%6+1,phase:((we-1)%12)<6?1:2,lowFreq:h.lowFreq,kcGap:Math.min(h.KC,h.CH),legB:legB,legWhy:kcOld?"kc":"week",blk:blkNo(s)+1,acc:accOf(s)};
}
/* A-042 (L4): blocks of 6 training weeks (5 work, 1 deload with test, as before) with four accents in turn: base →
   strength → volume → skill & tempo [Q53] (periodised plans bring more maximal strength, variation of the stimulus is
   essential). The block comes from the training week (cycWk().ef), no new field; the running cycle carries on without a
   break (weeks 1–6 = block 1). An active goal co-decides: a kg/rep goal turns the skill block into a strength block, a
   skill goal turns the volume block into a skill block. The accent changes ranges, sets and rests only, never the
   60–90 min, warm-up or cool-down; deload week and goal taper have no accent. Rests [Q3]: 2–3 min for heavy multi-joint
   sets in strength work, 1–2 min for hypertrophy work. */
var ACCK=["base","str","vol","skill"],
    ACCW={templar:["Foundation","Wrath","Endurance","Precision"],sanguine:["Foundation","Fury","Thirst","Grace"],sisters:["Devotion","Zeal","Endurance","Grace"],
      slaanesh:["Prelude","Power","Excess","Finesse"],nurgle:["Rooting","Might","Abundance","Cunning"],plain:["Base","Strength","Volume","Skill"],love:["Basics","Strength","Volume","Skills"]};
function blkNo(s){return Math.floor((cycWk(s).ef-1)/6);}
function accOf(s){var a=ACCK[blkNo(s)%4];if(a==="skill"&&gStr())a="str";else if(a==="vol"&&gSkill())a="skill";return a;}
/* the accent that acts today: none in the deload week of the block and in the goal taper */
function accNow(s){s=s||TODAY;if(ctxCyc(s)>5||gTaper(s))return "base";return accOf(s);}
function accWord(a){var t=ACCW[thKey()]||ACCW.templar;return t[ACCK.indexOf(a)]||"";}
function accLeg(b){return !!b.legs||b.items.some(function(it){var p=itPat(it);return p==="legs"||p==="hinge";});}
function accMain(b){return b.tgr?b.tgr==="m":!b.warm&&!b.cool&&!b.trial&&!b.jump&&!b.add&&!b.skill&&!b.hsb&&!b.acc&&!b.sh&&!b.fav&&!b.rehab&&!b.ser&&(b.p||1)===1;}
function accSide(b){return b.tgr?b.tgr==="s":!b.warm&&!b.cool&&!b.trial&&!b.jump&&!b.add&&!b.skill&&!b.hsb&&!b.fav&&!b.rehab&&!b.ser&&!b.gx&&(b.acc||b.sh||(b.p||1)>1);}
function accRange(it,a){var v=curVar(it,LOC());if(v<0||!wOn(it,v)||it.hi-it.lo<2)return it;var mid=it.lo+Math.floor((it.hi-it.lo)/2),n=Object.assign({},it);
  n.lo0=it.lo;if(a==="str")n.hi=Math.max(it.lo+1,mid);else n.lo=Math.min(it.hi-1,mid);return n;}
function accSets(it,d){if(it.f||it.iso||it.test||it.ts!=null)return it;var n=parseInt(String(it.sets),10);if(isNaN(n)||n<=0)return it;var x=Object.assign({},it);x.sets=Math.max(2,n+d);if(d>0)x.accP=1;return x;}
/* applied in S() after the filters and before design(): design() and the band then keep 60–90 min and the caps */
function accApply(s,id,c){var a=c&&c.acc;if(!a||a==="base"||!BANDIDS[id]||c.cyc>5||gTaper(TODAY))return;s.acc=a;
  s.blocks.forEach(function(b){
    if(a==="str"){
      /* emphasis block: anchor heavier with 3 min rest; the extra anchor set only on Legs & full body (KC) (the leg day stays the
         richest leg session of its week, A-032), companions keep their sets */
      if(b.ser){b.ancR=180;var r0=b.rounds&&b.rounds[0];if(id==="KC"&&b.rounds&&!D.short){b.rounds=[b.rounds[0]+1,b.rounds[1]+1];b.accP=1;}
        b.items=b.items.map(function(it){if(it.anc)return accRange(it,a);if(!b.accP||it.ts!=null)return it;var x=Object.assign({},it);x.ts=r0;return x;});b.info+=" · strength block: anchor heavier with 3 min rest";return;}
      if(b.gx&&!b.skill){b.items=b.items.map(function(it){return accRange(it,a);});return;}
      /* Limited time stays a hard limit (ranges only); the legs + hinge floor ranks above the accent: blocks with leg or
         hinge work keep their sets */
      if(accMain(b)){b.items=b.items.map(function(it){return D.short?accRange(it,a):accSets(accRange(it,a),1);});if(!D.short){if(b.rounds){b.rounds=[b.rounds[0]+1,b.rounds[1]+1];b.accP=1;}if(b.rest)b.rest+=30;b.info+=" · strength block: heavier, 30 s more rest";}return;}
      if(accSide(b)&&!accLeg(b)){b.items=b.items.map(function(it){return accSets(it,-1);});if(b.rounds)b.rounds=[Math.max(2,b.rounds[0]-1),Math.max(2,b.rounds[1]-1)];}
      return;}
    if(a==="vol"){
      if(b.ser){b.ancR=90;b.items=b.items.map(function(it){return it.anc?accRange(it,a):it;});b.info+=" · volume block: anchor in the upper range with 90 s rest";return;}
      if(b.gx&&!b.skill){b.items=b.items.map(function(it){return accRange(it,a);});return;}
      if(accMain(b)||accSide(b)){b.items=b.items.map(function(it){return accRange(it,a);});if(b.rest)b.rest=Math.max(45,b.rest-15);if(accMain(b))b.info+=" · volume block: upper range, 15 s less rest";}
      return;}
    if(a==="skill"&&accMain(b))b.info+=" · skill block: lift fast, lower under control";});}
/* ===== P-8 daily readiness (off by default, D.opt.ready): one tap before training, day().ready 1 good, 2 normal, 3 tired.
   Tired: the low round count, one set fewer per exercise and no extra favourites or emphasis exercises, never under the floors
   (60 min, 2 working sets, legs + hinge ≥ 10, a leg session keeps 6 leg sets). Good: the high round count where every
   pattern of the block has room in the week (bandFit still holds the caps); level 0 is never raised. Off or no tap:
   nothing changes. The log keeps rd for a passive line in the stats. ===== */
var RD2=false;
function rdDay(){if(!D.opt||!D.opt.ready||WK.sim)return 0;if(RD2)return 2;var d=D.days&&D.days[TODAY];var r=d&&d.ready;return r===1||r===2||r===3?r:0;}
/* ===== P-7 pause and comeback =====
   D.pause = {from, to ("" = open), why: "pause"|"ill"} while training is paused (More → Pause training, 1 tap; end date and
   reason optional). It ends with "Resume", with the next training log or after its end date; the paused days go to
   D.pauseH ({f,t}, ≤ 30). Paused days: no recommendation, no streak loss, they do not count for the plateau boost or the
   Skill Trial gap, and paused weeks stay out of the load average. The cycle only counts weeks with training anyway. */
function pauseOn(s){var p=D.pause;return !!(p&&p.from&&s>=p.from&&(!p.to||s<=p.to));}
function pausedDay(d){return pauseOn(d)||(D.pauseH||[]).some(function(x){return d>=x.f&&d<=x.t;});}
function pausedIn(a,z){if(!D.pause&&!(D.pauseH&&D.pauseH.length))return 0;var n=0;for(var d=a;d<z&&n<400;d=addD(d,1))if(pausedDay(d))n++;return n;}
function pauseEnd(day){var p=D.pause;if(!p)return;var t=addD(day,-1);if(p.to&&p.to<t)t=p.to;if(t>=p.from){(D.pauseH=D.pauseH||[]).push({f:p.from,t:t});if(D.pauseH.length>30)D.pauseH.splice(0,D.pauseH.length-30);}D.pause=null;WK.key="";}
function pauseTick(){var p=D.pause;if(p&&p.to&&p.to<TODAY&&!WK.sim)pauseEnd(addD(p.to,1));}
function pauseStart(){if(D.pause)return;D.pause={from:TODAY,to:"",why:"pause"};WK.key="";}
/* Comeback (≥ 10 days without any training, paused or not, after a rhythm of ≥ 3 training days in the 4 weeks before): the first 2 strength sessions (within 14 days) keep the low round count, add no
   extras and no target steps up (targets of exercises not done for 14+ days step back as always); no tests (Skill Trial,
   test day) in the first 7 days and no hard runs in the first 3. These sessions never count towards a stall or the plateau. */
var CBC={};
/* Index of the first element ≥ s in a sorted list (= number of elements < s). */
function lbIdx(a,s){var lo=0,hi=a.length;while(lo<hi){var md=(lo+hi)>>1;if(a[md]<s)lo=md+1;else hi=md;}return lo;}
/* Training days (sorted, distinct), rh[i] = ≥ 3 training days in the 28 days up to ds[i], q = days that end a break of
   ≥ 10 days after a rhythm (cbInfo). */
var TDI={k:"",D:null,L:null};
function trDays(){var L=D.logs,ln=L.length,ky=ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");
  if(TDI.k===ky&&TDI.D===D&&TDI.L===L&&TDI.last===L[ln-1])return TDI;
  var ds=[],rh=[],q=[],i0=0;if(grown(TDI,L)){var ok=true;for(var j=TDI.n;j<ln;j++)if(isTrain(L[j])&&TDI.ds.length&&L[j].d<TDI.ds[TDI.ds.length-1])ok=false;if(ok){ds=TDI.ds.slice();rh=TDI.rh.slice();q=TDI.q.slice();i0=TDI.n;}}
  if(!i0){var st={};L.forEach(function(l){if(isTrain(l))st[l.d]=1;});ds=Object.keys(st).sort();rh=[];q=[];var from=0;}
  else{var from=ds.length;for(var j2=i0;j2<ln;j2++){var l=L[j2];if(isTrain(l)&&ds[ds.length-1]!==l.d)ds.push(l.d);}}
  for(var i=from;i<ds.length;i++){var n=0;for(var x=i;x>=0&&diff(ds[x],ds[i])<28;x--)n++;rh[i]=n>=3;if(i>0&&diff(ds[i-1],ds[i])>=10&&rh[i-1])q.push(ds[i]);}
  TDI={k:ky,D:D,L:L,ds:ds,rh:rh,q:q,n:ln,last:L[ln-1]};return TDI;}
function cbInfo(s){var lk=D.logs.length+"|"+(D.logs.length?D.logs[D.logs.length-1].d:"")+"|"+(D.pause?1:0)+(D.pauseH||[]).length,k=s+"|"+lk;
  /* A-038: kept per date for the same entries (the week preview asks for several dates in turn). */
  if(CBC.L!==D.logs||CBC.lk!==lk||CBC.last!==D.logs[D.logs.length-1])CBC={L:D.logs,lk:lk,m:{},last:D.logs[D.logs.length-1]};if(CBC.m[s])return CBC.m[s];
  /* A-038: the training days and their qualifying breaks come from a list kept per state (TDI, appended entries are added),
     so a date only needs a binary search; same rules as before. */
  var T=trDays(),ds=T.ds,n=lbIdx(ds,s),R="",gap=0;
  /* A comeback needs a rhythm to come back to: ≥ 3 training days in the 4 weeks before the break. */
  if(n&&diff(ds[n-1],s)>=10&&T.rh[n-1]){R=s;gap=diff(ds[n-1],s);}
  else{var qi=lbIdx(T.q,ds[n-1]||"");/* last qualifying break that ends on or before the last training day < s */
    var qn=qi<T.q.length&&T.q[qi]===ds[n-1]?qi+1:qi;if(qn>0){var e=T.q[qn-1],j=lbIdx(ds,e);R=e;gap=diff(ds[j-1],e);}}
  var v={on:false,low:false,noHard:false,noTest:false,R:R,gap:gap};
  if(R){var dd=diff(R,s),str=0;if(dd<14){for(var q=0;q<dd;q++)onDay(addD(R,q)).forEach(function(l){if(STR[l.id]&&!l.bl)str++;});}
    else{for(var q2=0;q2<dd&&str<2;q2++)onDay(addD(R,q2)).forEach(function(l){if(STR[l.id]&&!l.bl)str++;});}/* A-054: past 14 days only "≥ 2" matters, no scan of the whole history */v.on=dd<7;v.low=dd<14&&str<2;v.noHard=dd<3;v.noTest=v.on;v.n=str;}
  CBC.m[s]=v;return v;}
/* A-035 (T2): "Just starting" runs easy only in the first 4 training weeks, at most 2 runs per training week; hard runs and
   intervals come after that. */
function begRun(s){return D.startP==="s0"&&cycWk(s).wk<=4;}
function begRuns(s){var w0=blkStart(s);return D.logs.filter(function(l){return isRun(l)&&l.d>=w0&&l.d<s;}).length;}
/* A-038: hist(s) scans the whole history many times per page and per simulated day; it is kept per date, state and
   number of entries (HSC) and handed out as a copy. */
var HSC={k:"",D:null,L:null,r:null};
function hist(s){var L=D.logs,ln=L.length,g=D.goal,ky=TODAY+"|"+ln+"|"+(ln?L[ln-1].d+L[ln-1].id+(L[ln-1].rpe||0):"")+"|"+JSON.stringify([D.skills,g?[g.k,g.v,g.d]:0,D.pain,D.pause,(D.pauseH||[]).length,D.focus,D.emph,D.startP,D.start,D.easy,D.kickDays]);
  if(HSC.k!==ky||HSC.D!==D||HSC.L!==L||HSC.last!==L[ln-1])HSC={k:ky,D:D,L:L,r:{},last:L[ln-1]};var c=HSC.r[s];if(!c)c=HSC.r[s]=hist0(s);var h={};for(var q in c)h[q]=c[q];return h;}
/* A-038: per session id the sorted dates of its entries and the first training date, kept like the day index (IDI). */
var IDI={k:"",D:null,L:null};
function idIdx(){var L=D.logs,ln=L.length,ky=ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");
  if(IDI.k!==ky||IDI.D!==D||IDI.L!==L||IDI.last!==L[ln-1]){var m,f,i0=0,srt=false;var dp=0;if(grown(IDI,L)&&IDI.dp<8){m=Object.create(IDI.m);dp=IDI.dp+1;f=IDI.first;i0=IDI.n;}else{m={};f=null;srt=true;}
    for(var i=i0;i<ln;i++){var l=L[i],a=m[l.id]||[];if(!srt&&a.length&&a[a.length-1]>l.d)srt=true;if(i0)m[l.id]=a.concat([l.d]);else{a.push(l.d);m[l.id]=a;}if(isTrain(l)&&(!f||l.d<f))f=l.d;}
    if(srt)Object.keys(m).forEach(function(q){m[q].sort();});IDI={k:ky,D:D,L:L,m:m,first:f,n:ln,last:L[ln-1],dp:dp};}
  return IDI;}
function lastBefore(a,s){var lo=0,hi=a?a.length:0;while(lo<hi){var md=(lo+hi)>>1;if(a[md]<s)lo=md+1;else hi=md;}return lo>0?a[lo-1]:"";}
function hist0(s){
  var h={},y=onDay(addD(s,-1)),IDS=["KA","KB","KC","CH","RE","RH","RI","DL","TE","HO","SK","KI","RS"],X=idIdx();
  var w0=addD(D.start,7*Math.floor(Math.max(0,diff(D.start,s))/7)),days={};
  h.hsN=0;h.runs7=0;h.str7=0;h.lim7=0;h.skN=0;h.legW=0;
  /* A-038: the windows (≤ 14 days) are read through the day index instead of scanning the whole history; same rules. */
  for(var q=14;q>=0;q--){var d=addD(s,-q);onDay(d).forEach(function(l){
    if(q<=6){if(HASHS[l.id])h.hsN++;if(l.sk?l.sk.length>0:!!HASHS[l.id])h.skN++;}
    if(q>=1&&q<=7){if(isRun(l))h.runs7++;if((l.rpe||0)>=10&&HARD[l.id])h.lim7++;}
    /* A-035 (N-5): the light deload session does not use up one of the run focus' two strength slots. */
    if(q>=1&&q<=6&&STR[l.id]&&l.id!=="DL")h.str7++;
    if(q>=1&&isTrain(l))days[d]=1;if(q>=1&&d>=w0&&legLog(l))h.legW++;});}
  IDS.forEach(function(k){var b=lastBefore(X.m[k],s);h[k]=b?diff(b,s):Infinity;});
  h.C=Math.min(h.KC,h.CH);
  h.strY=y.some(function(l){return STR[l.id];}); h.kcY=y.some(function(l){return l.id==="KC";});
  h.rhY=y.some(function(l){return l.id==="RH"||l.id==="RI";}); h.limitY=y.some(function(l){return (HARD[l.id]||l.id==="OA")&&(l.rpe||0)>=10;});h.oaY=y.some(oaHard);
  h.hardRun=0; for(var i=1;i<=4;i++){if(onDay(addD(s,-i)).some(function(l){return HARD[l.id]&&(l.rpe||6)>=6;}))h.hardRun++;else break;}
  h.skT=selSk().length?(gSkill()?5:4):0; h.hardR=Math.min(h.RH,h.RI);
  h.run=Math.min(h.RE,h.RH,h.RI);h.beg=begRun(s);h.kmOK=kmRoom(s)>=2&&!painRun()&&!(h.beg&&begRuns(s)>=2);
  var td=onDay(s); h.ranToday=td.some(isRun); h.strToday=td.some(function(l){return STR[l.id];});
  h.lowFreq=!!X.first&&diff(X.first,s)>=14&&Object.keys(days).length<=7;
  return h;
}
/* Leg sessions (V1, A-009): legs at least twice per training week (weeks count from D.start, like ctx()). Pull & push / Volume day (KA/KB) (and the
   challenge, which stands in for Legs & full body (KC)) get the compact leg block while Legs & full body (KC) is more than 7 days old or the week has fewer than 2 leg sessions so far. A session counts when it holds ≥ 6 direct lower-body working sets
   (Legs & full body (KC), home strength, a compact leg block or a lower/glute emphasis block). Old logs without "lg": KC and HO count. */
function legSets(s,c,id){var n=0;s.blocks.forEach(function(b){if(D.short&&b.p>1)return;b.items.forEach(function(it){var q=curVar(it,LOC()),p=itPat(it,q);if((p!=="legs"&&p!=="hinge")||q<0||painHit(it.opts[q].n))return;n+=setsOf(it,b,c,id);});});return n;}
function easyPick(h,why){
  var F=D.focus;
  if(gRun()&&F==="str"&&h.runs7<2&&h.run>=1&&!h.rhY&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:why+" Today an easy run for your goal."};
  if(F==="run"&&h.runs7<5&&h.run>=1&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:why+" Today just an easy run, very relaxed."};
  if(F==="bal"&&h.runs7<2&&h.run>=1&&!h.rhY&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:why+" Today just an easy run."};
  if(h.skN<h.skT&&!gymSkOff()) return skPick(h,why);
  if(F!=="str"&&h.runs7<3&&h.run>=2&&!h.rhY&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:why+" Today just an easy run."};
  return {btn:"train",id:"RS",why:why+" Today recovery and mobility."};
}
/* Skill Trial due (A-024): 13 days since the last one (deload days not counted) and 2 weeks of strength history. */
function chGap(s,h){if(!D.logs.some(function(l){return STR[l.id]&&diff(l.d,s)>=13;}))return 0;if(h.CH===Infinity){var f=null;for(var i=0;i<D.logs.length;i++){var l=D.logs[i];if(STR[l.id]&&l.d<s){f=l;break;}}return f?Math.max(13,diff(f.d,s)-1):0;}/* A-054: the first strength entry, found without scanning the whole history */
  var g=h.CH;if(g<13)return g;for(var q=1;q<h.CH&&q<60;q++)if(ctxCyc(addD(s,-q))===6||pausedDay(addD(s,-q)))g--;return g;}
/* A-035 (N-5): the run focus has only 2 strength slots a week, so its trial may take one from day 12 (14 − 2) on. */
function chDue(s,h){return chGap(s,h)>=(D.focus==="run"?12:13);}
/* A-035 (N-4): a deload cycle week that a comeback stands in for is no deload week: its sessions are designed like any
   other (filled up to 60 min unless the comeback keeps them low) and the header shows no "Deload". */
function dlWk(s,c){return (c||ctx(s)).cyc===6&&!gNear(s)&&!cbInfo(s).on;}
function ctxCyc(s){return (cycWk(s).ef-1)%6+1;}
/* Easy week now (P-4): the current training week if it has no training yet, else the next one. Undo while it has not begun. */
function blkStart(s){return addD(D.start,7*Math.floor(Math.max(0,diff(D.start,s))/7));}
function easyNext(){var b=blkStart(TODAY);return D.logs.some(function(l){return isTrain(l)&&l.d>=b&&l.d<=TODAY;})?addD(b,7):b;}
function easyOpen(){return !!D.easy&&D.easy>=blkStart(TODAY)&&!D.logs.some(function(l){return isTrain(l)&&l.d>=D.easy;});}
/* Weekly rest day (P-4, Extras, default off): at most 6 active days in 7. Active = any log but morning routine and recovery. */
function actLog(l){return l.id!=="MO"&&l.id!=="RS";}
function restDue(s){function act(k){var d=addD(s,-k);return D.logs.some(function(l){return l.d===d&&actLog(l);});}
  var n=isKick(addD(s,1))?5:6;for(var k=1;k<=n;k++)if(!act(k))return false;return true;}
/* A-047: with "Tired" chosen for today, Today follows the training page: a due Skill Trial waits for a fresher day
   (a Skill Trial picked by hand stays allowed). */
function recAll(s,noKick,noPause){var r=recAll0(s,noKick,noPause);
  if(r&&r.btn==="train"&&r.id==="CH"&&s===TODAY&&D.loc==="g"&&rdDay()===3){var h=hist(s),ab2=cap(h.KA)>=cap(h.KB)?"KA":"KB";return {btn:"train",id:ab2,why:"Tired today: the Skill Trial waits for a fresher day. "+NAMES[ab2]+" "+ago(h[ab2])+".",tired:1};}
  return r;}
/* A-088 (I-80): both upper-body days of this training week done – KA and KB, a Skill Trial counting as the KA/KB day whose slot
   it took (P-3) –, KC still missing and possible today: 1 = KA and KB, 2 = with a Skill Trial. With a due trial the caller
   defers it only on its first due day; without one the leg day goes first only when a trial took one of the two slots. */
/* recAll0 has its own W (weights): its words come through gW */
function gW(k){return W(k);}
function i80(s,h,kickT,cb,mS){if(!(h.KC>=mS)||kickT||h.oaY||painU("kc")||h.strY||h.strToday)return false;
  var w0=blkStart(s),up={},kc=false;for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.d<w0)break;if(l.d>=s||l.bl)continue;if(l.id==="KA"||l.id==="KB"||l.id==="CH")up[l.id]=1;if(l.id==="KC")kc=true;}
  return !kc&&(up.KA?1:0)+(up.KB?1:0)+(up.CH?1:0)>=2?(up.CH?2:1):0;}
/* A-088 (I-80): a due trial may take the week's second upper-body day also the day before kickboxing (trialDay() then leaves
   out the jumps and keeps Romanian deadlifts ≤ 2 sets, as for the 16-day fallback) while KC is still missing, so it does not
   end up on the leg day's slot */
function i80Pend(s,h){var w0=blkStart(s),up=false,kc=false;for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.d<w0)break;if(l.d>=s||l.bl)continue;if(l.id==="KA"||l.id==="KB")up=true;if(l.id==="KC")kc=true;}
  return up&&!kc&&!painU("kc");}
/* A-105: recAll0 in named steps. Q carries what the steps share (the day's facts, then the weights, the candidates and what the
   guards need); the steps run in the order of the old function and the early returns are the old ones. */
function recAll0(s,noKick,noPause){
  if(!noPause&&pauseOn(s))return {btn:"pause",id:"RS",pause:1,why:D.pause.why==="ill"?"Training paused: get well first. No plan until you resume or log a session.":"Training paused. No plan until you resume or log a session."};
  var h=hist(s),c=ctx(s),td=onDay(s),F=D.focus,kickT=isKick(addD(s,1)),cb=cbInfo(s);
  var gd=goalDay(s,td);if(gd)return gd;
  var Q={s:s,h:h,c:c,td:td,F:F,kickT:kickT,cb:cb};
  var r0=raStop(Q,noKick);if(r0)return r0;
  var strOK=!h.strY&&!h.strToday&&(F!=="run"||h.str7<2);
  /* P-7: a comeback week stands in for a deload week (it is light already and has no tests). */
  Q.strOK=strOK;
  r0=raDeload(Q);if(r0)return r0;
  raWeights(Q);raCands(Q);raGuards(Q);
  var C=Q.C,i80w=Q.i80w;
  C.sort(function(a,b){return b.sc-a.sc;});
  if(C.length){var w=C[0];return i80w&&w.id==="KC"?{btn:w.btn,id:w.id,why:w.why,i80:1}:{btn:w.btn,id:w.id,why:w.why};}
  if(h.skN<h.skT&&!gymSkOff()) return skPick(h,"Weekly goals are met. Skill training only "+h.skN+"× in 7 days, the goal is "+h.skT+".");
  if(F!=="str"&&h.runs7<3&&h.run>=2&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:"Third run of the week, easy."};
  return {btn:"train",id:"RS",why:"All weekly goals are met. Today mobility."};
}
/* the days that stand before every weighing: kickboxing, strength done today, rest day, hard days behind us */
function raStop(Q,noKick){var s=Q.s,h=Q.h,td=Q.td;
  if(isKick(s)&&!noKick&&!td.some(function(l){return l.id==="KI";})) return painU("kick")?{btn:"kick",id:"KI",pain:1,why:"Kickboxing day, but knee or ankle is on the pain list. Better skip it today (one tap below), or only train what stays pain-free."}:{btn:"kick",id:"KI",why:"Today is kickboxing day."};
  /* A-035: once today's strength session is logged, the day stays a strength day: no run is recommended any more (an extra
     easy run stays possible via "+ Easy run"). */
  if(h.strToday) return {btn:"train",id:"RS",done:1,why:"Strength is done for today. An easy run stays optional."};
  if(D.opt&&D.opt.rest&&restDue(s)&&!td.some(function(l){return actLog(l);})) return {btn:"train",id:"RS",why:"Weekly rest day: "+(isKick(addD(s,1))?"kickboxing tomorrow after five active days":"six active days in a row")+". Today light mobility or nothing at all."};
  if(h.rhY) return easyPick(h,"Yesterday was a hard run.");
  if(h.limitY) return easyPick(h,"Yesterday was at the limit.");
  if(h.lim7>=3&&h.RS>=3) return {btn:"train",id:"RS",why:"Three hard sessions at the limit in 7 days: today is a rest day with light mobility. Progress happens while you recover."};
  if(h.hardRun>=3) return easyPick(h,"Three hard days in a row.");
  return null;
}
/* deload week (a comeback week stands in for it): its own plan */
function raDeload(Q){var s=Q.s,h=Q.h,c=Q.c,F=Q.F,cb=Q.cb,strOK=Q.strOK;
  if(c.cyc===6&&!gNear(s)&&!cb.on){
    if(strOK&&h.DL>=6&&h.TE>=6) return {btn:"train",id:"DL",why:"Week "+c.week+" is a deload week."};
    var teOK=strOK&&h.TE>=6&&h.DL>=2&&!cb.noTest&&!painU("test"),gte=teOK&&gymTestAll("TE")?gymTest("TE").replace(/ today without the .*? – /," waits: "):"";/* A-092: only a Test session with no test left waits */
    if(teOK&&!gte) return {btn:"train",id:"TE",why:"Deload done, now test your bests."+(gymTest("TE")?" "+gymTest("TE"):"")};
    if((F!=="str"||gRun())&&h.RE>=2&&!h.ranToday&&h.kmOK) return {btn:"run",id:"RE",why:(gte?gte+" ":"")+"Deload week: easy running only."};
    return easyPick(h,(gte?gte+" ":"")+"Deload week.");
  }
  return null;
}
/* weights per focus, emphasis and run goal; the candidate list starts empty */
function raWeights(Q){var F=Q.F;
  var W={bal:{KA:10,KB:9,C:8,RH:7,RE:6,RI:0},str:{KA:10,KB:9,C:9,RH:0,RE:0,RI:0},run:{KA:7,KB:6,C:7,RH:8,RE:9,RI:8}}[F]||{},mS=F==="str"?4:6;
  var em0=emph();
  if(em0==="lower"||em0==="glutes"){W={KA:W.KA-1,KB:W.KB-1,C:(W.C||8)+3,RH:W.RH,RE:W.RE,RI:W.RI};}
  else if(em0==="upper"){W={KA:W.KA+1,KB:W.KB+1,C:Math.max(1,(W.C||8)-2),RH:W.RH,RE:W.RE,RI:W.RI};}
  /* Run goal (P-2): at least 2 runs a week, one of them long, also with the strength focus; time goals add one fast run. */
  var gr=gRun();if(gr){W={KA:W.KA,KB:W.KB,C:W.C,RH:Math.max(W.RH||0,7),RE:Math.max(W.RE||0,6),RI:GOALS[gr].g==="t"?Math.max(W.RI||0,6):W.RI};}
  Q.W=W;Q.mS=mS;Q.em0=em0;Q.gr=gr;Q.C=[];
}
/* the candidates: strength sessions (with the Skill Trial and the leg day before it), runs */
function raCands(Q){var s=Q.s,h=Q.h,c=Q.c,F=Q.F,cb=Q.cb,kickT=Q.kickT,strOK=Q.strOK,W=Q.W,mS=Q.mS,em0=Q.em0,gr=Q.gr,C=Q.C;
  function add(id,btn,wt,since,ok,why,min){ if(wt&&ok&&since>=(min||6)) C.push({id:id,btn:btn,sc:wt*cap(since)/7,why:why}); }
  var hardOK=!h.kcY&&!h.ranToday&&!kickT&&!h.oaY&&!cb.noHard&&!h.beg;
  /* Skill Trial every 14 ± 2 days for every emphasis (P-3, A-024): it takes the slot of the more due of Pull & push / Volume day (KA/KB), never
     Legs & full body (KC); the leg block of KA/KB comes along via ctx().legB;, not the day before kickboxing (unless it is 16 days old, so
     plans with kickboxing on alternate days still get it); it needs 2 weeks of strength
     history first. Deload weeks keep their own plan (returned above). */
  var lowE=em0==="lower"||em0==="glutes",chAB=chDue(s,h)&&!cb.noTest&&!painU("test")&&!h.oaY&&(!kickT||chGap(s,h)>=16||i80Pend(s,h))?(cap(h.KA)>=cap(h.KB)?"KA":"KB"):"",chG=chAB?gymTest("CH"):"",chW=chG||"The skill trial has been due for 2 weeks.";/* A-092: due as without a gym profile, only the test without its gear drops out (Today says which) */
  /* A due trial counts as a week-old session from its due day on and grows more urgent each day (A-024), so a recent
     Pull & push / Volume day (KA/KB) does not hold it back past 14 ± 2 days. */
  var chS=chAB?7+chGap(s,h)-13:0;
  /* A-088 (I-80): a real leg day before a due Skill Trial – once Pull & push / Volume day (KA/KB) of the training week are done
     and Legs & full body (KC) is missing, KC goes first; the trial takes the next KA/KB day. With a due trial only on its first
     due day (chGap ≤ 13, so the next upper-body day keeps 14 ± 2); later the trial goes first (P-3 in spirit). */
  var i80w="",i8=i80(s,h,kickT,cb,mS);if(i8){if(!chAB){if(i8===2&&!lowE)i80w=gW("legwk");}/* Legs & glutes has its own leg-day guard (week guard, A-032) */else if(chGap(s,h)<=13){chAB="";chS=0;i80w=gW("i80");}}
  add(chAB==="KA"?"CH":"KA","train",W.KA,chAB==="KA"?Math.max(h.KA,chS):h.KA,strOK&&!h.ranToday,chAB==="KA"?chW:NAMES.KA+" "+ago(h.KA)+".",mS);
  add(chAB==="KB"?"CH":"KB","train",W.KB,chAB==="KB"?Math.max(h.KB,chS):h.KB,strOK,chAB==="KB"?chW:NAMES.KB+" "+ago(h.KB)+".",mS);
  add("KC","train",W.C,h.KC,strOK&&!kickT&&!h.oaY&&!painU("kc")&&(!!i80w||!(F==="run"&&h.hardR<=1)),i80w||"Legs and full body "+ago(h.KC)+".",mS);
  var h3=hard3OK(s),lm=longMode(),kmOK=h.kmOK;if(!kmOK)hardOK=false;
  add("RH","run",W.RH,h.RH,hardOK&&(lm||h3),(lm?"Long run ":"Hard run ")+ago(h.RH)+".");
  add("RI","run",W.RI,h.RI,hardOK&&h.RH>=2&&h3,"Intervals "+ago(h.RI)+".",5);
  add("RE","run",W.RE,h.RE,kmOK&&!h.ranToday&&h.runs7<(F==="run"?5:3),"Easy run "+ago(h.RE)+".",F==="run"?2:3);
  if(gr&&h.kmOK&&h.runs7<2&&!h.ranToday&&h.run>=2&&!C.some(function(x){return x.btn==="run";})&&!strOK) C.push({id:"RE",btn:"run",sc:0.1,why:"Your goal needs 2 runs a week. Today an easy one."});
  Q.lowE=lowE;Q.chAB=chAB;Q.i80w=i80w;Q.lm=lm;
}
/* week guards and the order of the trial and the leg day: they change the scores of the candidates */
function raGuards(Q){var s=Q.s,h=Q.h,c=Q.c,F=Q.F,lowE=Q.lowE,chAB=Q.chAB,i80w=Q.i80w,lm=Q.lm,C=Q.C;
  /* Week guard (P-6): run steering may push strength out at the end of a training week. On its last 2 days a still
     missing leg session (≥ 2 per week) or, with lower/glutes, a missing Legs & full body (KC) gets priority over a run; in long-run
     mode a missing long run gets priority too. */
  var dLeft=6-Math.floor(Math.max(0,diff(D.start,s)))%7,w0=blkStart(s),wkL=[];for(var wi=D.logs.length-1;wi>=0;wi--){var wl=D.logs[wi];if(wl.d<w0)break;if(wl.d<s)wkL.push(wl);}/* A-054: this training week only, read from the end */
  var kcW=wkL.some(function(l){return l.id==="KC";});
  var rhW=wkL.some(function(l){return l.id==="RH";});
  /* A-035: the run focus promises strength twice a week (one of them with legs): on the last 3 days of a training week a
     missing second strength session gets priority too (a day earlier than the long run, so both fit). */
  var strW=wkL.filter(function(l){return STR[l.id];}).length;
  if(dLeft<=2&&!(c.cyc===6)&&F==="run")C.forEach(function(x){if(x.id==="RH"&&!rhW&&!lowE&&dLeft===2)x.sc*=1.6;});
  if(dLeft<=1&&!(c.cyc===6))C.forEach(function(x){if(x.id==="RH"&&longMode()&&!rhW&&!lowE)x.sc*=1.6;if(x.btn!=="train")return;if((lowE&&x.id==="KC"&&!kcW)||(!lowE&&h.legW<2&&{KA:1,KB:1,CH:1,KC:1}[x.id]))x.sc*=1.5;});
  /* A-053: a hard run on the second-last day would block a still missing Legs & full body (KC) on the last day (no strength after a
     hard run); with fewer hard runs it can land there, so it waits. */
  if(dLeft===1&&!(c.cyc===6)&&lowE&&!kcW&&!painU("kc"))C=C.filter(function(x){return !(x.id==="RI"||(x.id==="RH"&&!lm));});
  if(dLeft<=2&&!(c.cyc===6)&&F==="run"&&strW<2)C.forEach(function(x){if(x.btn==="train"&&{KA:1,KB:1,CH:1,KC:1}[x.id])x.sc*=1.6;});
  /* A-035 (N-5): from 14 days (deload days not counted) no run pushes a trial whose slot is open further out, so the gap
     holds 14 ± 2 with the run focus too. */
  /* With the run focus a due trial also goes before the other strength sessions (it brings the compact leg block). */
  if(chAB&&(chGap(s,h)>=14||F==="run")){var rmx=0;C.forEach(function(x){if(x.btn==="run"?chGap(s,h)>=14:(F==="run"&&x.id!=="CH"))rmx=Math.max(rmx,x.sc);});C.forEach(function(x){if(x.id==="CH"&&x.sc<=rmx)x.sc=rmx+0.01;});}
  /* A-088 (I-80): the leg day goes first */
  if(i80w){var kcx=C.filter(function(x){return x.id==="KC";})[0];if(kcx){var mx=0;C.forEach(function(x){if(x!==kcx)mx=Math.max(mx,x.sc);});kcx.sc=Math.max(kcx.sc,mx+0.01);}}
  Q.C=C;
}
function recTrain(s,loc,noKick){
  var r=recAll(s,noKick,true),h=hist(s),c=ctx(s),strOK=!h.strY&&!h.strToday&&!h.rhY&&!h.limitY&&h.hardRun<3;
  if(r.btn==="train"&&r.id==="CH"&&loc==="g"&&rdDay()===3){var ab2=cap(h.KA)>=cap(h.KB)?"KA":"KB";return {id:ab2,why:"Tired today: the Skill Trial waits for a fresher day. "+NAMES[ab2]+" "+ago(h[ab2])+"."};}
  if(r.btn==="train"&&r.id!=="RS"){
    if(loc==="g") return r;
    if(STR[r.id]) return {id:"HO",why:"Today without the gym: "+r.why};
    return {id:"HK",why:r.why};
  }
  if(loc==="h") return strOK&&Math.min(h.KA,h.KB,h.HO)>=3&&c.cyc!==6?{id:"HO",why:"Strength "+ago(Math.min(h.KA,h.KB,h.HO))+"."}:{id:"HK",why:"Today only technique at home."};
  if(r.id==="RS") return r;
  if(!strOK||c.cyc===6) return {id:h.skN<h.skT&&!gymSkOff()?"SK":"RS",why:"No heavy strength training today."};
  var best=[["KA",h.KA],["KB",h.KB],["KC",h.C]].filter(function(x){return !(x[0]==="KA"&&h.ranToday)&&!(x[0]==="KC"&&(h.oaY||painU("kc")));}).sort(function(a,b){return cap(b[1])-cap(a[1]);})[0];
  if(best&&best[1]>=3) return {id:best[0],why:(h.ranToday&&best[0]!=="KA"?"Already ran today, so no "+NAMES.KA+" today. ":"")+NAMES[best[0]]+" "+ago(best[1])+"."};
  return {id:selSk().length?"SK":"RS",why:"Strength sessions were done recently. Today "+(selSk().length?"technique.":"mobility.")};
}
/* ===== P-5 volume: direct working sets per movement pattern (l.vs) and a set band per pattern and 7 days. =====
   Same counting as legSets (F/T/I items never count). Old logs without vs use an estimate per session type; logged past
   days (bl) carry no exercise values and never count. rounds() takes the high count when every pattern of the block is
   under its band and the low one when one is over it; else the old rule. design() keeps the 60–90 min frame. */
var VPAT=["pull","push","legs","hinge","core"];
var VSEST={KA:{pull:8,push:8,core:3},KB:{pull:8,push:8,core:3},KC:{legs:9,hinge:3,pull:6,core:3},CH:{pull:6,push:4,legs:4},HO:{pull:6,push:6,legs:6,core:3},DL:{pull:4,push:4},TE:{pull:2,push:2}};
/* Pattern per item key (patKey, so gym, home, Field kit "mx_" and favourite "fav_" copies share it). Arms, shoulder care,
   forearms, mobility and skill holds count for no pattern. Leg keys match LEGK. */
/* A-026: hip abduction (abductor machine, banded abduction, side-lying leg raises, fire hydrants: key g_ab) is leg
   accessory and counts for no pattern, like the running prehab abduction c_gm; it is no hip hinge. Logs written since
   carry vm = VMAP; for older logs logVs() reads their sets by the new mapping (the logs themselves stay as they are). */
/* A-027 mapping (doctrine): hip extension = hinge (x_be bench, a_hyp); knee flexion (leg curl, Nordic curl) = legs (A-064: hinge);
   by variant: b_jump (swing hinge, jumps legs), x_be (home variants superman holds and bird dog core), u_cur (only chin-up
   negatives pull), u_tri push. Calf raises (c_calf) and hip abduction (g_ab) are leg accessory without a pattern and do not
   count for legs + hinge ≥ 10 or the 6 leg sets of a leg session. The Core Blitz counts for core (rounds / 2 sets), fixed
   items with real load by their pattern (it.fp, it.fv sets: one set per started 10 reps of the dose).
   Logs written since carry vm = VMAP (3 since A-035); older logs are read through logVs() by this mapping, the logs stay unchanged. */
/* A-035: triceps work of Volume day (KB) (b2_tr) counts as pressing too (VMAP 3); logs before carry it under no pattern. */
var VMAP=4,V1P={c_calf:"legs",x_be:"core",u_tri:"",u_cur:"",b_jump:"hinge",c_rdl:"hinge",h_ham:"hinge",b2_tr:""};
var PATK=(function(){var m={},t={pull:"a2_com a2_row a2_wpu a_expu a_lat a_row b2_lr b2_sw b_er b_fr b_neg c_pu ch_row fl_pull gl_pull h_pull mu_neg mu_pro u_row r_ur1 r_ur2 y_bor y_smr y_apm y_wch y_chu z_mhr",
  push:"z_ibp z_dfl z_lhf z_arn z_tkb z_kcp y_bp y_cgb y_ohp y_idp y_cfly y_fepu y_cot y_sip y_fly a2_dtp a2_fl a2_ww a_pike a_sbd b2_am b2_dl b2_dp b2_tr b_pk b_pu c_dip ch_push gl_dip gl_push h_dip h_pike h_pu pl_pu u_sh u_tri",
  legs:"z_smq z_rnd z_srl z_sld y_fsq y_slp y_sss y_brl y_hs y_le l_sq c_lu g_bss g_su gl_sq h_sq r_lu1 r_lu2 r_bs1 r_bs2 r_su1 r_su2",hinge:"z_rkp z_ssd z_ghr y_tbd y_drd y_bht y_slht y_smht y_dl c_rdl g_ht g_kb g_rdl g_fp g_45 h_ham b_gl b_jump a_hyp gl_ht gl_rdl x_be r_rd1 r_rd2 r_kb1 r_kb2 r_fp1 r_fp2 r_45a r_45b",
  core:"z_cru z_mcr z_rtw z_mbs z_tgu y_fc y_hb y_pl y_jk x_aw x_db x_lr x_pal x_sp kp_pal kp_rot r_db1 r_db2 r_pa1 r_pa2 r_sp1 r_sp2 r_lr1 r_lr2 r_aw1 r_aw2"};Object.keys(t).forEach(function(p){t[p].split(" ").forEach(function(k){m[k]=p;});});return m;})();
/* Variant names that move to another pattern than their item key (knee flexion, jumps, home back-extension forms, chin-up negatives).
   A-064 (doctrine of the Captain): knee flexion trains the hamstrings and counts to the posterior chain (hinge) [Q68][Q69];
   adductor forms are their own pattern-free group (kitGroup "hipad") [Q70], also the adductor form of the side-plank rotation. */
var PATN={"Leg curl machine":"hinge","Seated leg curl":"hinge","Lying leg curl":"hinge","Nordic Curls":"hinge","Nordic curls, feet under the sofa":"hinge","Short-lever adductor plank":"","Box Jumps":"legs","Jumping Squats":"legs","Kettlebell Swings":"hinge",
  "Superman holds":"core","Bird dog":"core","Back extension bench":"hinge","Chin-up negatives":"pull"};
var EMPAT={lower:["legs","hinge"],glutes:["hinge"],upper:["pull","push"],core:["core"]};
var GPAT={pull:"pull",dips:"push",push:"push",sq:"legs",ht:"hinge",rdl:"hinge",mu:"pull",fl:"pull",hs:"push",pl:"push",ls:"core"};
function itPat(it,v){if(!it||it.f||it.iso||it.test||!it.k)return "";var k=patKey(it.k);if(v==null)v=it.opts?curVar(it,LOC()):-1;var n=v>=0&&it.opts[v]?it.opts[v].n:"";
  if(own(PATN,n))return PATN[n];return own(PATK,k)?PATK[k]:"";}
/* Leg keys (legs + hinge) derived from PATK; legSets() counts by the pattern of the shown variant. */
var LEGK=(function(){var m={};Object.keys(PATK).forEach(function(k){if(PATK[k]==="legs"||PATK[k]==="hinge")m[k]=1;});return {keys:m,test:function(k){return own(m,patKey(k));}};})();
/* Muscle group for Field kit and Never replacements (M-2): from the pattern; the name rules only for pattern-free items. */
var PGRP={pull:"pull",push:"push",legs:"knee",hinge:"hip",core:"core"},GRPP={pull:"pull",push:"push",knee:"legs",hip:"hinge",core:"core"};
function poolPat(g,n){return own(PATN,n)?PATN[n]:(GRPP[g]||"");}
function fPat(it){return it&&it.f&&it.fp?it.fp:"";}
function blitzSets(ab){return ab?Math.round(ab.rounds/2):0;}
function vsZero(){return {pull:0,push:0,legs:0,hinge:0,core:0};}
/* Sets per pattern of a strength log by today's mapping. A log from before A-026 (no vm) still counts the sets of a
   remapped exercise under its old pattern; they are taken off it (its default 3 sets, as the log keeps no set count). */
/* Old logs by today's mapping: an exercise whose pattern changed has its sets (its default 3, the log keeps no set count)
   moved from the old pattern to the new one; a done Core Blitz adds its core sets. Field kit copies ("mx_") keep their key. */
var KEYV=null;function keyVar(k,i){if(!KEYV){KEYV={c_rdl:["Romanian deadlift","Leg curl machine","Nordic Curls","Seated leg curl","Lying leg curl"]};var cat=favCatalog();Object.keys(cat).forEach(function(n){var it=cat[n].it;if(it.k&&!KEYV[it.k])KEYV[it.k]=it.opts.map(function(o){return o.n;});});}var a=KEYV[k];return a&&a[i]||"";}
function oldPat(k,vm){if(k==="g_ab")return vm<1?"hinge":"";if(own(V1P,k))return V1P[k];return own(PATK,k)?PATK[k]:"";}
/* A-064: patterns of variants before VMAP 4 (knee flexion counted for legs, the adductor plank for core). */
var V4N={"Leg curl machine":"legs","Nordic Curls":"legs","Nordic curls, feet under the sofa":"legs","Short-lever adductor plank":"core"};
function oldPat4(q,b){var h=q.split("#");if(/^mx_/.test(h[0]))return b;var n=keyVar(patKey(h[0]),+h[1]);return own(V4N,n)?V4N[n]:b;}
function newPat(q){var h=q.split("#"),k=patKey(h[0]),n=/^mx_/.test(h[0])?"":keyVar(k,+h[1]);return own(PATN,n)?PATN[n]:(own(PATK,k)?PATK[k]:"");}
function logVs(l){var v=l.vs;if(!v)return VSEST[l.id]||null;var vm=l.vm||0;if(vm>=VMAP)return v;var o={pull:v.pull||0,push:v.push||0,legs:v.legs||0,hinge:v.hinge||0,core:v.core||0},ch=false;
  if(l.ex)Object.keys(l.ex).forEach(function(q){var k=patKey(q.split("#")[0]),b=/^mx_/.test(q)?(own(PATK,k)?PATK[k]:""):newPat(q),a=vm>=2?(k==="b2_tr"&&vm<3?"":oldPat4(q,b)):oldPat(k,vm);if(a===b)return;ch=true;if(a)o[a]=Math.max(0,o[a]-3);if(b)o[b]=Math.min(60,o[b]+3);});
  if(l.abs&&vm<2){o.core=Math.min(60,o.core+({CH:1,TE:1,DL:1}[l.id]?2:4));ch=true;}
  return ch?o:v;}
function volSets(s,c,id){var t=vsZero();s.blocks.forEach(function(b){if(D.short&&b.p>1)return;b.items.forEach(function(it){var q=curVar(it,LOC()),p=itPat(it,q),fp=fPat(it);if(q<0||painHit(it.opts[q].n))return;if(fp){t[fp]+=it.fv||1;return;}if(!p)return;t[p]+=setsOf(it,b,c,id);});});
  t.core+=blitzSets(s.ab);
  VPAT.forEach(function(p){t[p]=Math.min(60,t[p]);});return t;}
var VSC={};
function vs7(s){var n=D.logs.length,key=s+"|"+n+"|"+(n?D.logs[n-1].d+D.logs[n-1].id:"");if(VSC.L===D.logs&&VSC.k===key)return VSC.v;
  var t=vsZero(),first="";D.logs.forEach(function(l){if(!STR[l.id]||l.bl)return;if(!first||l.d<first)first=l.d;var x=diff(l.d,s);if(x<0||x>6)return;var v=logVs(l);if(v)VPAT.forEach(function(p){t[p]+=v[p]||0;});});
  t.on=!!first&&diff(first,s)>=7;VSC={L:D.logs,k:key,v:t};return t;}
function goalPat(){var g=D.goal;return g&&GOALS[g.k]?(GPAT[g.k]||""):"";}
function pzAge(g){return diff(g.pz,TODAY)-pausedIn(g.pz,TODAY);}
function plBoost(){var g=D.goal;if(!(g&&g.pz&&goalPat()))return false;var a=pzAge(g);return a<21||(!!g.pk&&a<42);}
/* A-056 c (N-6, doctrine): in the strength and skill accent blocks a pattern outside the emphasis and goal may sit at ⅔ of
   its lower band limit (8 → 6 sets a week) while its intensity stays: a third of the building volume keeps strength and size
   [Q56][Q57], and an accent block shifts the weight on purpose [Q53]. The design is unchanged; t42 measures each block
   against this floor. */
function bandLo(p,acc){var lo=vBand(p)[0];return !vHot(p)&&(acc==="str"||acc==="skill")?Math.ceil(lo*2/3):lo;}
function vHot(p){return goalPat()===p||(EMPAT[emph()]||[]).indexOf(p)>=0;}
/* A-032/A-035: the band of the other patterns follows the strength sessions per week of the focus (strength & skills: up to
   4), so the floors of 4 sessions (2 sets, 2 circuit rounds) do not push it over by design: + 2 per session over 3. */
var UNITS={str:4,bal:3,run:2};
function vUnits(){return UNITS[D.focus]||3;}
/* A-041: at the fourth stand of its axis the pattern's upper limit rises by 2 sets: the dose-response of weekly sets keeps
   paying off in trained lifters, with smaller gains per set [Q2][Q4]. */
function vBand(p){var gp=goalPat(),hot=vHot(p),b=hot?[12,20]:[8,14+2*Math.max(0,vUnits()-3)];if(pStand(p)>=3)b=[b[0],b[1]+2];
  /* A-042: volume block +2 on the upper limit of the emphasis/goal pattern; skill block keeps the band at its lower edge */
  var ac=accNow();if(ac==="vol"&&hot)b=[b[0],b[1]+2];else if(ac==="skill")b=[b[0],Math.max(b[0]+4,b[1]-2)];
  if(gp===p&&plBoost())b=[b[0]+2,b[1]+2];else if(!D.goal){var ng=plNoGoal();if(ng&&ng.pm==="s"&&ng.p===p)b=[b[0]+2,b[1]+2];}return b;}
function legLow(b){var t=vs7(TODAY);return t.on&&t.legs+t.hinge<10&&b.items.some(function(it){var p=itPat(it);return (p==="legs"||p==="hinge")&&curVar(it,LOC())>=0;});}
function volBias(b){var P={};b.items.forEach(function(it){var p=itPat(it);if(p&&curVar(it,LOC())>=0)P[p]=1;});var ps=Object.keys(P);if(!ps.length)return 0;
  var t=vs7(TODAY);if(!t.on)return 0;
  if(ps.some(function(p){return t[p]>vBand(p)[1];}))return -1;
  /* Legs always ≥ 10 sets per 7 days (legs and hinge together, V1/A-009). */
  if(ps.every(function(p){return t[p]<vBand(p)[0]||((p==="legs"||p==="hinge")&&t.legs+t.hinge<10);}))return 1;return 0;}
/* A-025: band per session. cap[p] = what today's session may add to pattern p: the room left in the band over the last
   6 days (today's own logs excluded, so a logged session does not shrink afterwards) and a fair share of the band upper
   limit per session with that pattern (its sessions in the window incl. today; for a goal/emphasis pattern, which rides
   on every strength session, at least NDEF per focus and half its sessions of the last 14 days; NDEF for every pattern
   while the history is short). bandFit() then cuts single sets
   until every pattern fits: pure accessory first, then secondary blocks, main blocks, favourites, the leg block and the
   emphasis block last; a unit is only cut while every pattern it trains is over its cap and keeps its band lower limit
   (bandLoOK), never below 2 sets/rounds, and
   legs + hinge stay ≥ 10 per 7 days. Warm-up, cool-down, skill blocks, tests, the goal anchor and the user's additions are
   never cut. Last step: the emphasis block keeps only its anchor (and favourites). It only ever lowers, never below
   60 min (outside Limited time) and never below 6 leg sets in a session that is a leg session. */
var NDEF={str:3,bal:3,run:2};
/* A-032: legs and hinge: Legs & full body (KC) (the leg day) takes the bigger share of the per-session cap (weight KCW), the other
   sessions the smaller one, so the leg day is not the thinnest leg dose of the week. */
var KCW=1.6;
function bandCaps(id){var t=vsZero(),n=vsZero(),f=vsZero(),cap={};
  D.logs.forEach(function(l){if(!STR[l.id]||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>14)return;var v=logVs(l);if(!v)return;VPAT.forEach(function(p){if(v[p]){f[p]++;if(x<7){t[p]+=v[p];n[p]++;}}});});
  /* a second Legs & full body (KC) within 6 days takes the normal share: the bigger one belongs to one leg day per 7 days */
  var kc6=D.logs.some(function(l){var x=diff(l.d,TODAY);return l.id==="KC"&&!l.bl&&x>=1&&x<=6;});
  var on=vs7(TODAY).on;cap._n={};VPAT.forEach(function(p){var hi=vBand(p)[1],nw=on&&!vHot(p)?n[p]+1:Math.max(n[p]+1,NDEF[D.focus]||3,Math.ceil(f[p]/2),vUnits()),sh=hi/nw;
    if((p==="legs"||p==="hinge")&&nw>1&&legPlan())sh=hi*(id==="KC"&&!kc6?KCW:1)/(nw-1+KCW);
    cap[p]=Math.max(0,Math.min(hi-t[p],Math.floor(sh)));cap._n[p]=nw;});
  cap._u=t;return cap;}
/* Profiles whose week has a leg day (Legs & full body (KC)): every one but the upper-body emphasis and a knee/ankle/hip pain week. */
function legPlan(){return emph()!=="upper"&&!painU("kc");}
/* A cut keeps a pattern at its band lower limit: over the 7 days, or at least its share of it per session. */
function bandLoOK(cap,v,p,k){var lo=vBand(p)[0];return cap._u[p]+v[p]-k>=lo||v[p]-k>=Math.round(lo/cap._n[p]);}
/* A-029 Tired doctrine (control station after research: Bell et al. 2023, Sports Medicine – Open 9:87; Spiering et al. 2021,
   J Legs & full body (KC)ond Res 35(5)): a tired day is a volume deload for one day. About a third fewer working sets (3 → 2, 4 → 3,
   at least 2 per exercise), circuits one round less, load and variation unchanged; every set ends 3–4 reps before failure,
   no tests and no max attempts. Accessory and circuits give way first; anchor and skill stay, only shorter. The duration
   follows from that, never under 45 min (DURMIN); warm-up and cool-down stay complete. Each step is undone if it takes the
   session under 45 min, a leg session under 6 leg sets or legs + hinge of the 7 days under 10. */
/* A-047 Tired doctrine (control station): measured on the whole session. Target about a third fewer working sets of the
   session (T = ⅔ of the normal count, ± 1). Order: first whole accessory and circuit exercises go (D1 rank from the bottom:
   pure accessory, shoulder stability, secondary circuits, the emphasis/leg block's companions), then one set less per
   exercise (floor 2) and circuits one round less (floor 2), the anchor and goal anchor last; they always stay. Load and
   variation unchanged, 3–4 reps in reserve, no tests, never under 45 min (DURMIN), warm-up and cool-down complete. The weekly
   floor legs + hinge ≥ 10 holds over the week, not on the tired day: a leg session may go down to its anchor + 1 exercise
   (≥ 4 leg sets). Sources: Bell et al. 2023; Spiering et al. 2021. */
function tWork(s,c,id){var n=0;s.blocks.forEach(function(b){if(b.warm||b.cool||(D.short&&b.p>1))return;/* A-052 (M-3): blocks hidden by Limited time do not count */b.items.forEach(function(it){if(!it.k||it.f||it.iso||it.test||curVar(it,LOC())<0)return;n+=setsOf(it,b,c,id);});});return n;}
function tiredCut(s,c,id,est){var ch=false,lg0=legSets(s,c,id),W=tWork(s,c,id),T=Math.round(W*2/3);
  function ok(){return (D.short||est()>=DURMIN)&&!(lg0>=4&&legSets(s,c,id)<Math.min(4,lg0));}
  function live(b){return !(b.warm||b.cool||b.add||b.trial||b.rehab||(D.short&&b.p>1));}
  function anc(it){return !!(it&&(it.anc||it.gx||it.gan));}
  function work(it){return it.k&&!it.f&&!it.iso&&!it.test&&curVar(it,LOC())>=0;}
  function core(b){return b.gx||b.skill||b.mu||b.hsb||b.lng||b.jump;}
  function left(b){return b.items.filter(work).length;}
  /* 1 whole exercises */
  function drop(b,keep){for(var i=b.items.length-1;i>=0&&W>T;i--){var it=b.items[i];if(!work(it)||anc(it)||it.add||left(b)<=keep)continue;var n=setsOf(it,b,c,id);if(W-n<T-1)continue;
      it.gone=1;it.tdrop=1;if(ok()){W=tWork(s,c,id);ch=true;}else{delete it.gone;delete it.tdrop;}}}
  var bl=s.blocks.filter(live),rv=bl.slice().reverse();
  rv.forEach(function(b){if(b.acc)drop(b,0);});
  rv.forEach(function(b){if(b.sh)drop(b,1);});
  rv.forEach(function(b){if(!b.acc&&!b.sh&&!b.fav&&!core(b)&&!b.lowb&&!b.legs&&b.rounds)drop(b,1);});
  rv.forEach(function(b){if((b.lowb||b.legs)&&!core(b))drop(b,b.items.some(anc)?2:1);});
  /* 2 one set / one round less (floor 2): accessory, circuits, single exercises, then anchor and goal anchor */
  function cutR(b){if(W<=T)return;var r=rounds(b,c,id),k=b.items.filter(work).length;if(r<=2||!k||W-k<T-1)return;var o=b.tr;b.tr=r-1;if(ok()){b.rdc=1;W=tWork(s,c,id);ch=true;}else b.tr=o;}
  function cutI(b,it){if(W<=T||!work(it))return;var n=setsOf(it,b,c,id);if(n<=2)return;var o=it.ts;it.ts=n-1;if(ok()){it.rdc=1;W=tWork(s,c,id);ch=true;}else if(o==null)delete it.ts;else it.ts=o;}
  function circ(b){return b.rounds&&!b.lowb;}
  bl.forEach(function(b){if(b.acc){if(circ(b))cutR(b);else b.items.forEach(function(it){cutI(b,it);});}});
  bl.forEach(function(b){if(!b.acc&&!core(b)&&circ(b))cutR(b);});
  bl.forEach(function(b){if(!b.acc&&!circ(b))b.items.forEach(function(it){if(!anc(it))cutI(b,it);});});
  bl.forEach(function(b){if(core(b)&&circ(b))cutR(b);});
  bl.forEach(function(b){if(!circ(b))b.items.forEach(function(it){if(anc(it))cutI(b,it);});});
  /* 3 a long skill block to its standard form */
  s.blocks.forEach(function(b,x){if(W<=T||!b.lng||!live(b))return;var nb=SKB(b.lng[0],false,b.lng[1]);if(b.gx)nb.gx=1;if(FAVIDS[id])favDef(nb);s.blocks[x]=nb;painFix(s);if(ok()){W=tWork(s,c,id);ch=true;}else s.blocks[x]=b;});
  return ch;}
/* A-029: three tired days within 7 days → a passive hint toward the existing easy week (the user decides). */
function tired3(){if(!D.opt||!D.opt.ready||easyOpen()||ctx(TODAY).cyc===6)return false;var n=D.logs.filter(function(l){var x=diff(l.d,TODAY);return l.rd===3&&x>=0&&x<7;}).length;
  var d=D.days&&D.days[TODAY];if(d&&d.ready===3&&!onDay(TODAY).some(function(l){return l.rd===3;}))n++;return n>=3;}
/* A-035: a band swap never takes away the last exercise of a muscle group (kitGroup) in the session. */
function grpLast(s,it){var g=kitGroup(it),n=0;s.blocks.forEach(function(b){if(b.warm||b.cool)return;b.items.forEach(function(x){if(x!==it&&x.k&&!x.f&&curVar(x,LOC())>=0&&kitGroup(x)===g)n++;});});return n===0;}
/* A-032: under the band a leg session stays one (≥ 6 leg sets, A-009). With lower/glutes only where it is needed: Legs & full body (KC),
   or a training week that still needs a second leg session besides Legs & full body (KC) (a goal anchor alone does not lock it). */
function legKeep(id,lg0){if(lg0<6)return false;var e=emph();if(id==="KC"||(e!=="lower"&&e!=="glutes")||painU("kc"))return true;
  /* with lower/glutes Legs & full body (KC) comes every training week and every session carries leg work, so a session only has to
     stay a leg session while the week still needs it besides Legs & full body (KC) */
  var w0=blkStart(TODAY),kc=!D.logs.some(function(l){return l.id==="KC"&&l.d>=w0&&l.d<=TODAY;});return hist(TODAY).legW+(kc?1:0)<2;}
/* A-032: the leg day is not the thinnest leg dose of its training week. Legs & full body (KC) keeps at least the legs + hinge sets of
   every other strength session of the week so far (kcLow, a floor above the band); a session after Legs & full body (KC) in the same
   week counts as over its leg/hinge share once it would pass Legs & full body (KC) (kcCeil). Profiles with a leg day only (legPlan). */
function wkLh(f){var w0=blkStart(TODAY),m=0;D.logs.forEach(function(l){if(!STR[l.id]||l.bl||l.d<w0||l.d>=TODAY||!f(l))return;var v=logVs(l);if(v)m=Math.max(m,(v.legs||0)+(v.hinge||0));});return m;}
var KCF=0;
/* Set at the start of bandFit: the floor for today's Legs & full body (KC), or 0. The band tolerance ranks first: the floor holds only
   while it fits into the room legs and hinge have left over the 7 days up to their tolerance (upper limit + 2 for an
   emphasis/goal pattern, + 4 for the others). */
function kcFloor(s,c,id){if(id!=="KC"||!legPlan())return 0;var f=wkLh(function(l){return l.id!=="KC";});if(!f)return 0;var u=vs7(TODAY),tl=function(p){return vBand(p)[1]+(vHot(p)?2:4);};
  return f<=tl("legs")-u.legs+tl("hinge")-u.hinge?f:0;}
function kcLow(s,c,id,v0){if(!KCF||id!=="KC")return false;var v=volSets(s,c,id);if(v.legs+v.hinge>=KCF)return false;
  /* a cut that brings legs or hinge back into the tolerance is never undone for the floor */
  if(v0){var u=vs7(TODAY);if(["legs","hinge"].some(function(p){return v[p]<v0[p]&&u[p]+v0[p]>vBand(p)[1]+(vHot(p)?2:4);}))return false;}return true;}
function kcCeil(id){if(id==="KC"||!legPlan())return 0;return wkLh(function(l){return l.id==="KC";});}
/* The time floor of the band steps: 60 min, 45 min on a tired day (explicit user wish, A-035). */
function bfLo(){return rdDay()===3?DURMIN:DURLO;}
function bandFit(s,c,id,cap,est){var u=cap._u,U=[],ch=false,lb=null,lg0=legSets(s,c,id);
  s.blocks.forEach(function(b,bi){if(b.lowb)lb=b;
    if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||(D.short&&b.p>1))return;
    var its=b.items.filter(function(it){return itPat(it)&&!it.gx&&curVar(it,LOC())>=0;});if(!its.length)return;
    var pr=b.acc?0:(b.lowb?5:(b.legs?4:(b.fav?3:(b.p>1?1:2))));
    /* The emphasis block is not a circuit: its exercises are cut one by one (it.ts, read by setsOf), the anchor last (an
       anchor whose pattern the goal anchor already trains ranks like the other emphasis exercises, M-3). */
    if(b.lowb)its.forEach(function(it){U.push({b:b,its:[it],pr:it.anc&&!it.gan?6:5,i:bi});});
    else if(b.rounds)U.push({b:b,its:its,r:1,pr:pr,i:bi});else its.forEach(function(it){U.push({b:b,its:[it],pr:pr,i:bi});});});
  function cur(x){return x.r?rounds(x.b,c,id):setsOf(x.its[0],x.b,c,id);}
  var kcc=kcCeil(id);KCF=kcFloor(s,c,id);
  for(var g=0;g<200;g++){var v=volSets(s,c,id),over=VPAT.filter(function(p){return v[p]>cap[p]||((p==="legs"||p==="hinge")&&kcc&&v[p]>0&&v.legs+v.hinge>kcc);});if(!over.length)break;
    var best=null;U.forEach(function(x){if(x.no)return;var ps={};x.its.forEach(function(it){var p=itPat(it);ps[p]=(ps[p]||0)+1;});
      if(!Object.keys(ps).every(function(p){return over.indexOf(p)>=0&&bandLoOK(cap,v,p,ps[p]);})||cur(x)<=2)return;
      var lh=(ps.legs||0)+(ps.hinge||0);if(lh&&u.legs+u.hinge+v.legs+v.hinge-lh<10)return;
      if(!best||x.pr<best.pr||(x.pr===best.pr&&x.i>best.i))best=x;});
    if(best){var o=best.r?best.b.tr:best.its[0].ts,n=cur(best)-1;if(best.r)best.b.tr=n;else best.its[0].ts=n;
      /* The 60–90 min frame stays the hard limit (concept 5.3) and a leg session stays one (≥ 6 leg sets, A-009). */
      if((!D.short&&est()<bfLo())||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){if(best.r)best.b.tr=o;else best.its[0].ts=o;best.no=1;}else ch=true;continue;}
    /* A-026: an exercise of a full pattern outside the emphasis block (circuits mix patterns, so their rounds cannot be cut
       for one of them) swaps for a pattern-free one of the same body area and the same sets: rear delts for a pull,
       lateral raises for a push, hip abduction, adductors or shins for legs and hinge. Same order as the cuts. Only for a
       real surplus: the 7 days with today's session would go over the band upper limit, not just over the fair share. */
    if(bandSwap(s,c,id,cap,v,over,est,lg0)||bandDrop(s,c,id,cap,v,over,est,lg0)){ch=true;continue;}
    /* Before dropping: an emphasis exercise of a full pattern swaps for one whose pattern has room (same time, fewer sets
       of the full pattern), e.g. a split squat for a kickback once hinge is full. */
    var sw=lb?lb.items.filter(function(it){var p=itPat(it);return !(it.anc&&!it.gan)&&!isFavIt(it)&&!it.sw&&p&&over.indexOf(p)>=0&&!grpLast(s,it);}).pop():null;
    if(sw&&lb.more){var r3=setsOf(sw,lb,c,id),nx=null;/* A-027: an exercise of a pattern with room goes before a pattern-free one. */[1,0].some(function(pp){return lb.more.some(function(m){var p=itPat(m);if(curVar(m,LOC())>=0&&!sesHas(s,m,sw)&&(pp?(p&&over.indexOf(p)<0&&v[p]+r3<=cap[p]):!p)){nx=m;return true;}});});
      var lh3=nx&&(itPat(sw)==="legs"||itPat(sw)==="hinge")&&!(itPat(nx)==="legs"||itPat(nx)==="hinge")?r3:0;
      if(nx&&bandLoOK(cap,v,itPat(sw),r3)&&(!lh3||u.legs+u.hinge+v.legs+v.hinge-lh3>=10)){
        var its0=lb.items,more0=lb.more,tsS=sw.ts,tsN=nx.ts,e0=est();nx.ts=sw.ts;delete sw.ts;
        lb.items=lb.items.map(function(it){return it===sw?nx:it;});lb.more=lb.more.filter(function(m){return m!==nx;}).concat([sw]);
        /* a swap of the same sets only fails the time floor when it makes the session shorter */
        if((!D.short&&est()<bfLo()&&est()<e0)||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){lb.items=its0;lb.more=more0;sw.ts=tsS;nx.ts=tsN;}else{nx.sw=1;nx.sx=sw.opts[curVar(sw,LOC())].n;nx.sxr="w";ch=true;}
        sw.sw=1;continue;}}
    var drop=lb?lb.items.filter(function(it){var p=itPat(it);return !(it.anc&&!it.gan)&&!isFavIt(it)&&p&&over.indexOf(p)>=0;}).pop():null;
    if(drop&&lb.items.length>1){var r2=rounds(lb,c,id),lh2=(itPat(drop)==="legs"||itPat(drop)==="hinge")?r2:0;if((lh2&&u.legs+u.hinge+v.legs+v.hinge-lh2<10)||!bandLoOK(cap,v,itPat(drop),r2))break;
      var keep=lb.items;lb.items=lb.items.filter(function(it){return it!==drop;});
      if((!D.short&&est()<bfLo())||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){lb.items=keep;break;}
      lb.more=[drop].concat(lb.more||[]);lb.vcut=1;ch=true;continue;}
    break;}
  return ch;}
var BSWAP={pull:["Reverse fly machine","Cable face pulls","Bent-over dumbbell reverse fly","Band face pulls","Band pull-aparts","Prone T-raises","Prone Y-Raises"],
  push:["Cable lateral raises","Dumbbell lateral raises","Band lateral raises","Scapula Push-Ups Plus"],
  legs:["Abductor machine","Lateral band walks","Copenhagen Plank","Wall tibialis raises","Side-lying leg raises"],
  hinge:["Abductor machine","Banded hip abduction","Lateral band walks","Copenhagen Plank","Fire hydrants"],core:[]};
/* A-032 (M-4): at most 1 band swap per session, never the first exercise of a main block, never a basic exercise of a stage
   (BASEK), sets are cut first (bandFit), and the swap brings no function the session already has (e.g. abduction twice). */
var BASEK=/^(fav_|mx_)?(mu_neg|a_expu|a2_wpu|b2_sw|c_pu|c_dip|l_sq|c_rdl|g_ht|g_rdl|b_gl|a_sbd|a2_dtp|b2_dl|h_pull|h_pu|h_sq)$/;
var FUNX=[["abd",/abduct|band walks?|fire hydrants?|side-lying leg raises|clamshells?/i],["add",/adduct|copenhagen/i],["rear",/reverse fl|rear delt|pull-aparts?|t-raises?/i],["fp",/face pulls?/i],["lat",/lateral raises?/i],["tib",/tibialis|shin/i],["sa",/serratus|scapula push-ups plus/i]];
function funOf(n){for(var i=0;i<FUNX.length;i++)if(FUNX[i][1].test(n))return FUNX[i][0];return "";}
/* A-059: no exercise and no function twice in a session (outside warm-up/cool-down): every step that brings an exercise in
   (band swap, emphasis swap, the under-60 fill, the emphasis extra, the goal swap) asks sesHas first; skip = the item it
   replaces. Without a valid replacement the step does not happen. */
function sesHas(s,m,skip){var loc=LOC(),q=curVar(m,loc);if(q<0)return false;var n=m.opts[q].n,f=funOf(n),pk=m.k?patKey(m.k):"";
  return s.blocks.some(function(b){if(b.warm||b.cool)return false;return b.items.some(function(it){if(it===m||it===skip||it.gone)return false;var v=curVar(it,loc);if(v<0)return false;var nn=it.opts[v].n;
    return nn===n||(f&&funOf(nn)===f)||(pk&&it.k&&patKey(it.k)===pk);});});}
/* A-060: no duplicate out of the base plan itself. planDedup(s) runs in S() after the filters and before design() (so the
   design measures and fills the cleaned session) and once more after it, over every slot outside warm-up/cool-down:
   same name, same function or same patKey counts as a duplicate (like sesHas).
   - A test whose exercise is already a training slot (goal anchor "Barbell hip thrust" + lower-body test, "Clean pull-ups"
     goal + pull test …) merges into that slot: its first set is the trial (it.tsv), the value counts for test and goal,
     the test item goes (it.tsg). A fixed or hold slot cannot carry a test: there the other slot gives way.
   - Otherwise the later slot gives way (an anchor, goal anchor, favourite or test never does; then the other one): another
     form of the same item nearest in its list (it.fx, it.ddv, progression stays at its own key), else for a progression
     item a catalogue exercise of the same group (it.ddx), else it goes (it.gone, it.ddg) and design() fills the time. */
function dupWhy(a,b,loc){var va=curVar(a,loc),vb=curVar(b,loc);if(va<0||vb<0)return "";var na=a.opts[va].n,nb=b.opts[vb].n;if(na===nb)return "name";
  var f=funOf(na);if(f&&f===funOf(nb))return "fun";if(a.k&&b.k&&patKey(a.k)===patKey(b.k))return "key";return "";}
function ddFix(it,b){return !!(it.anc||it.gx||it.test||it.add||b.fav||isFavIt(it));}
/* A-061 (I-50): the lower-body trial measures max clean reps at one exercise's working weight; that is its unit. Merged
   into a slot with another weight store (the goal anchor gl_ht carries its own weight, the Legs & full body (KC) anchor g_ht another),
   the value is a different measurement: it goes into its own series "lbx" (tv.lbx, record and progress test:lbx), so the
   lb series, its last-trial line and its record compare only like with like. No conversion between weights (a rep-max
   formula would add a model error). Merged into the anchor of the same store, it stays "lb". */
function lbKey(t,it,loc){return isLb(t.test)&&t.lk!==it.k+"#"+curVar(it,loc)?"lbx":t.test;}
function planDedup(s){var loc=LOC(),L=[],cat=null,n0=0;
  s.blocks.forEach(function(b){if(b.warm||b.cool||b.add||(D.short&&b.p>1))return;b.items.forEach(function(it,ii){L.push({it:it,b:b,ii:ii});});});
  function live(x){return !x.it.gone&&curVar(x.it,loc)>=0;}
  function clash(it,self){for(var i=0;i<L.length;i++){var y=L[i];if(y.it===self||y.it===it||!live(y))continue;if(dupWhy(it,y.it,loc))return y;}return null;}
  function cp(it){var t={};Object.keys(it).forEach(function(k){t[k]=it[k];});return t;}
  function swapIn(x,n){x.b.items[x.ii]=n;x.it=n;}
  function drop(x,m){var t=cp(x.it);t.gone=1;t[m]=1;swapIn(x,t);}
  function yieldIt(x){var it=x.it,v=curVar(it,loc),a=avail(it,loc).filter(function(q){return q!==v;});
    a.sort(function(p,q){return Math.abs(p-v)-Math.abs(q-v)||p-q;});
    for(var i=0;i<a.length;i++){var t=cp(it);t.fx=a[i];if(!clash(t,it)){delete t.def;t.ddv=it.opts[v].n;swapIn(x,t);return;}}
    if(it.k&&!it.f&&!it.iso){var g=kitGroup(it);cat=cat||favCatalog();var pick=null;
      repCat(cat,g,loc,{ok:function(c0){var t=cp(c0.it);t.fx=c0.v;if(clash(t,it))return false;pick=t;return true;}});
      if(pick){delete pick.def;delete pick.lv;["ts","nx","px","pxk"].forEach(function(f){if(it[f]!=null)pick[f]=it[f];});pick.ddx=it.opts[v].n;swapIn(x,pick);return;}}
    drop(x,"ddg");}
  for(var i=0;i<L.length;i++){var x=L[i];if(!live(x))continue;
    for(var j=0;j<i;j++){var y=L[j];if(!live(y)||!live(x))continue;if(!dupWhy(y.it,x.it,loc))continue;n0++;
      var tst=x.it.test?x:(y.it.test?y:null),oth=tst===x?y:x;
      if(tst&&!oth.it.test&&oth.it.k&&!oth.it.f&&!oth.it.iso&&!oth.it.tsv){var t0=tst.it,m=cp(oth.it),tk=lbKey(t0,oth.it,loc),lt=lastTv(tk);
        m.tsv={t:tk,tvo:t0.tvo?1:0,n:t0.opts[0].n};m.c="Set 1 is your trial: max clean reps, it counts for trial and goal"+(lt!=null?" (last trial "+lt+")":"")+"."+(m.c?" · "+m.c:"");swapIn(oth,m);drop(tst,"tsg");continue;}
      var lose=ddFix(x.it,x.b)?(ddFix(y.it,y.b)?null:y):x;if(lose)yieldIt(lose);}}
  return n0;}
/* A-061 (I-51): where planDedup (it.ddv, it.ddx) or a sesHas step (band swap it.bx, emphasis/goal swaps it.sx) replaced
   an exercise, the item says "Instead of <name>" and Swap is back: it.swa = the forms Swap may offer – available, the
   same pattern as the shown form and none that would bring an exercise, function or form in twice (sesHas). A Swap
   choice (D.vr) of a replaced item counts when it is in that list. Every other item's Swap skips doubling forms too;
   with no other valid form the button stays away. Not in the week preview (WK.sim). */
function swapOpts(s){var loc=LOC(),ch=false;
  function cp(it,f){var t={};Object.keys(it).forEach(function(k){t[k]=it[k];});if(f===undefined)delete t.fx;else t.fx=f;return t;}
  s.blocks.forEach(function(b){if(b.warm||b.cool||b.add||b.rehab||(D.short&&b.p>1))return;b.items.forEach(function(it){if(it.gone||it.test||it.kx)return;var cur=curVar(it,loc);if(cur<0)return;
    if(it.sx&&s.blocks.some(function(x){return x.items.some(function(y){return y!==it&&!y.gone&&curVar(y,loc)>=0&&y.opts[curVar(y,loc)].n===it.sx;});})){delete it.sx;delete it.sxr;}
    var rp=it.ddv||it.ddx||it.bx,base=it.fx==null?avail(it,loc):(rp?avail(cp(it),loc):null);if(!base)return;
    var pt=itPat(it,cur),ok=base.filter(function(i){return i===cur||(itPat(it,i)===pt&&!sesHas(s,cp(it,i),it));});
    if(it.fx!=null){var pf=D.vr[loc+"|"+vkey(it)];if(pf!==cur&&ok.indexOf(pf)>=0){it.fx=pf;ch=true;}}
    it.swa=ok;});});
  return ch;}
function bandSwap(s,c,id,cap,v,over,est,lg0){var u=cap._u,loc=LOC(),used={},keys={},fun={},C=[],cat=null,nsw=0;
  s.blocks.forEach(function(b){b.items.forEach(function(it){var q=curVar(it,loc);if(q>=0){used[it.opts[q].n]=1;if(!b.warm&&!b.cool){var f=funOf(it.opts[q].n);if(f)fun[f]=1;}}if(it.k)keys[patKey(it.k)]=1;if(it.bx)nsw++;});});
  if(nsw>=1)return false;
  s.blocks.forEach(function(b,bi){if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.lowb||(D.short&&b.p>1))return;
    var pr=b.acc?0:(b.legs?4:(b.fav?3:(b.p>1?1:2))),main=!b.acc&&!b.sh&&!b.fav,first=-1;b.items.forEach(function(x,q){if(first<0&&curVar(x,loc)>=0)first=q;});
    b.items.forEach(function(it,ii){var p=itPat(it);if(!p||over.indexOf(p)<0||u[p]+v[p]<=vBand(p)[1]||it.anc||it.gx||it.add||it.bx||isFavIt(it)||curVar(it,loc)<0)return;
      if((main&&ii===first)||BASEK.test(it.k||""))return;C.push({b:b,it:it,ii:ii,p:p,pr:pr,i:bi});});});
  /* the one swap goes to the pattern with the biggest surplus over its band upper limit, then by the cut order */
  var sur=function(p){return u[p]+v[p]-vBand(p)[1];};
  C.sort(function(a,b){return sur(b.p)-sur(a.p)||a.pr-b.pr||b.i-a.i||b.ii-a.ii;});
  for(var j=0;j<C.length;j++){var x=C[j],n0=setsOf(x.it,x.b,c,id),lh=(x.p==="legs"||x.p==="hinge")?n0:0;
    if(!bandLoOK(cap,v,x.p,n0)||(lh&&u.legs+u.hinge+v.legs+v.hinge-lh<10))continue;
    cat=cat||favCatalog();var pick=null;
    BSWAP[x.p].some(function(nm){var y=cat[nm];if(!y||used[nm]||keys[patKey(y.it.k)]||(funOf(nm)&&fun[funOf(nm)])||isNever(nm)||painHit(nm)||y.it.f||y.it.iso||y.it.test||itPat(y.it)||!can(y.it.opts[y.v],loc))return false;pick=y;return true;});
    if(!pick)continue;var n={};Object.keys(pick.it).forEach(function(k){n[k]=pick.it[k];});delete n.def;delete n.lv;delete n.up;n.fx=pick.v;n.bx=x.it.opts[curVar(x.it,loc)].n;n.bxk=x.it.k||"";n.bxf=x.ii===0;
    if(!x.b.rounds)n.ts=n0;var old=x.b.items,e0=est();x.b.items=old.map(function(it){return it===x.it?n:it;});
    if((!D.short&&est()<bfLo()&&est()<e0)||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){x.b.items=old;continue;}
    return true;}
  return false;}
/* A-032: once the session's one swap is used, a real surplus (the 7 days with today over the band upper limit) leaves out
   the last fitting exercise of the full pattern in a block outside the emphasis block (same rules as the swap: never the
   first exercise of a main block, a basic exercise, anchor, goal anchor, favourite or addition; the block keeps 2
   exercises; 60 min, leg session and the Legs & full body (KC) floor hold). It keeps its place (it.gone, it.bd = name for the hint). */
function bandDrop(s,c,id,cap,v,over,est,lg0){var u=cap._u,loc=LOC(),C=[];
  s.blocks.forEach(function(b,bi){if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||b.lowb||(D.short&&b.p>1))return;
    var vis=b.items.filter(function(x){return curVar(x,loc)>=0;});if(vis.length<3)return;var main=!b.acc&&!b.sh&&!b.fav,first=b.items.indexOf(vis[0]);
    b.items.forEach(function(it,ii){var p=itPat(it);if(!p||over.indexOf(p)<0||u[p]+v[p]<=vBand(p)[1]||it.anc||it.gx||it.add||it.bx||isFavIt(it)||curVar(it,loc)<0)return;
      if((main&&ii===first)||BASEK.test(it.k||""))return;C.push({b:b,it:it,ii:ii,p:p,pr:b.acc?0:(b.legs?4:(b.fav?3:(b.p>1?1:2))),i:bi});});});
  C.sort(function(a,b){return a.pr-b.pr||b.i-a.i||b.ii-a.ii;});
  for(var j=0;j<C.length;j++){var x=C[j],n0=setsOf(x.it,x.b,c,id),lh=(x.p==="legs"||x.p==="hinge")?n0:0;
    if(!bandLoOK(cap,v,x.p,n0)||(lh&&u.legs+u.hinge+v.legs+v.hinge-lh<10))continue;
    var nm=x.it.opts[curVar(x.it,loc)].n;x.it.gone=1;
    /* a leave-out may take the session a little under 60 min: the under-60 fill then adds what fits the band */
    if((!D.short&&est()<bfLo()-(rdDay()===3?0:4))||(legKeep(id,lg0)&&legSets(s,c,id)<6)||kcLow(s,c,id,v)){delete x.it.gone;continue;}
    x.it.bd=nm;return true;}
  return false;}
/* A-059 (control station): the 7-day peak of an emphasis/goal pattern stays at the band upper limit + 2 (tolerance rule
   A-026) also in the volume block, whose +2 raises the weekly band, not the peak. Design, not trimming: the goal anchor
   and the emphasis anchor stay; the companions of the pattern give way – one set at a time down to 2, then they swap for
   an emphasis exercise of a pattern with room or a pattern-free one (never an exercise or function the session already
   has), else they go. The time they leave is filled with work of patterns that have room (a circuit round, the full Core
   Blitz, an emphasis exercise or favourite of another pattern); 60–90 min, legs + hinge ≥ 10, the leg session and the
   floors of the other patterns (⅔ in the strength and skill blocks, bandLo) hold, else the step is undone. Legs and hinge
   also look ahead: the session leaves every leg session of the week plan its floor (KCRES 4 sets, + 2 for a leg goal,
   at most what it plans; A-061) inside the 7 days that will end on it, and it takes at most its share (cap) + 2. */
var KCRES=4;
/* A-061 (I-49): the look-ahead comes from the real week plan: every planned leg session (leg flag or Legs & full body (KC) with
   legs/hinge planned) in the next 6 days, with the day it falls on and its planned sets. Without one in reach: no reserve.
   Called at the start of S() (outside the week preview: the preview itself keeps the old fixed look-ahead, legPlan()
   and a leg day 2 days on, so it never calls itself). */
function legAhead(){var P=weekPlan(),out=[];for(var k=1;k<P.length&&k<=6;k++){var e=P[k];if(!e||e.pause||e.done||!(e.leg||e.id==="KC"||STR[e.id]||e.vs))continue;/* A-093: every planned session with sets (strength, deload/test, skill) keeps its floor (favourites, anchor), not only the leg sessions */var vs=e.vs||{};
  if(VPAT.some(function(q){return (vs[q]||0)>0;}))out.push({k:k,vs:vs});}return out;}
/* A-093 (control station 01.12.2026, A-026 word for word): core may reach only its upper limit, the others + 2 (emphasis/goal)
   or + 4. */
/* A-093: the 7-day peak counts every logged set of the last 6 days, also of sessions outside the band design (Skill session) */
function pgU(t){var u={};VPAT.forEach(function(q){u[q]=t[q];});D.logs.forEach(function(l){if(STR[l.id]||!l.vs||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>6)return;var w=logVs(l);VPAT.forEach(function(q){u[q]+=w[q]||0;});});return u;}
function pkLim(p){var hot=vHot(p),hi=vBand(p)[1]-(hot&&accNow()==="vol"?2:0);return p==="core"?hi:hi+(hot?2:4);}
/* A-106: peakGuard in named steps. What the steps share travels in one object G: the session and its frame (s, c, id, cap, est),
   the sets of the last 6 days (u), the place (loc), the leg sets at the start (lg0), the time floor (lo), the patterns in their
   order (hotP), the emphasis block (lb), the look-ahead (AH), the leg day's ceiling (kcc) and what the steps write: why (the floor
   that stopped a step), legAdd (the undo of the leg exercise okFloors brought), stuck (patterns that could not come down) and ch.
   Order and conditions are the old ones: per pattern over its peak pgBlitz (core), pgCands, pgItems (a set less, swap, leave
   out), pgRound, pgAnchor, pgFavSet; pgTry runs one step with its floors (pgOkFloors, pgOkFl0) and the refill (pgRefill with
   pgRefillSteps, kept by pgFits); pgAhead builds the look-ahead, pgOver says whether a pattern is over. */
function pgVis(it,loc){return !it.gone&&curVar(it,loc)>=0;}
function pgOkFl0(G,v,v0){var u=G.u,cap=G.cap;if(VPAT.some(function(q){return v[q]<v0[q]&&u[q]+v[q]<bandLo(q,accNow())&&v[q]<Math.round(bandLo(q,accNow())/cap._n[q]);})){G.why="band floor";return false;}
    if(u.legs+u.hinge+v.legs+v.hinge<10&&v.legs+v.hinge<v0.legs+v0.hinge){G.why="legs + hinge 10";return false;}return true;}
/* a session that has to stay a leg session keeps it with a leg exercise of the emphasis list (legs with room) instead of the hinge work */
function pgOkFloors(G,v,v0){var s=G.s,c=G.c,id=G.id,u=G.u,loc=G.loc,lb=G.lb;G.legAdd=null;if(!pgOkFl0(G,v,v0))return false;if(!legKeep(id,G.lg0)||legSets(s,c,id)>=6)return true;
    G.why="leg session 6";if(!lb||!lb.more)return false;var need=6-legSets(s,c,id),r=rounds(lb,c,id),j=-1;if(need>Math.min(r,4))return false;var n=Math.max(2,need);
    lb.more.some(function(m,q){if(itPat(m)==="legs"&&curVar(m,loc)>=0&&!sesHas(s,m)&&u.legs+v.legs+n<=(vHot("legs")?pkLim("legs"):vBand("legs")[1])){j=q;return true;}});if(j<0)return false;
    var m=lb.more.splice(j,1)[0],t0=m.ts;m.ts=Math.min(r,n);lb.items.push(m);G.legAdd=function(){lb.items.pop();if(t0==null)delete m.ts;else m.ts=t0;lb.more.splice(j,0,m);};
    if(legSets(s,c,id)<6||!pgOkFl0(G,volSets(s,c,id),v0)){G.legAdd();G.legAdd=null;return false;}return true;}
/* look ahead (A-061, I-49): every leg session of the week plan k days on (k = 1–6) keeps its floor of legs and hinge –
     KCRES 4 sets, + 2 for a leg goal, at most what it plans of that pattern – inside the 7 days that will end on it:
     logs 1 … 6−k days old + today + that floor. No planned leg session in reach: no reserve. The week preview keeps the
     old fixed look-ahead (legPlan(), a leg day 2 days on). */
function pgAhead(G){var s=G.s;var AH=s._lka||(WK.sim&&legPlan()?[{k:2,vs:null}]:[]),ub=[];for(var x0=0;x0<6;x0++)ub.push(vsZero());
  D.logs.forEach(function(l){if(!(STR[l.id]||l.vs)||l.bl)return;var x=diff(l.d,TODAY);if(x<1||x>5)return;var w=logVs(l);if(w)VPAT.forEach(function(q){ub[x][q]+=w[q]||0;});});
  var flr=function(q){return KCRES+(goalPat()===q?2:0);};
  AH.forEach(function(a){a.u=vsZero();for(var x=1;x<=6-a.k;x++)VPAT.forEach(function(q){a.u[q]+=ub[x][q];});a.r=function(q){return a.vs?Math.min(flr(q),a.vs[q]||0):flr(q);};});
  return AH;}
/* A-093: the reserve of the planned sessions holds for every pattern (sessions of the week plan with their planned sets); the
     fixed look-ahead of the week preview and the cap + 2 stay with the emphasis/goal legs and hinge */
function pgOver(G,q,v){var u=G.u,cap=G.cap,AH=G.AH;if(u[q]+v[q]>pkLim(q))return true;var lh=vHot(q)&&(q==="legs"||q==="hinge");if(lh&&v[q]>cap[q]+2)return true;
    return AH.some(function(a){if(!a.vs&&!lh)return false;var r=0;AH.forEach(function(b){if(b.k<=a.k&&(b.vs||lh))r+=b.r(q);});return a.r(q)>0&&a.u[q]+v[q]+r>pkLim(q);});}
/* A-093: what the refill brings keeps a session after Legs & full body (KC) under the leg day's legs + hinge (kcCeil, A-032) */
function pgFits(G,v,v0){var kcc=G.kcc;return VPAT.every(function(q){return v[q]<=v0[q]||!pgOver(G,q,v);})&&(!kcc||v.legs+v.hinge<=Math.max(kcc,v0.legs+v0.hinge));}
/* fill the time with work of patterns that have room; each step kept only if it stays ≤ 90 min and inside the peak */
function pgRefillSteps(G){var s=G.s,c=G.c,id=G.id,cap=G.cap,est=G.est,u=G.u,loc=G.loc,lo=G.lo,lb=G.lb,vis=G.vis;
  return [
      function(){if(s.ab&&s.ab.mini&&(id!=="CH"||!D.skills.mu)){var a={r:s.ab.rounds,m:s.ab.mini};s.ab.rounds=8;s.ab.mini=false;return function(){s.ab.rounds=a.r;s.ab.mini=a.m;};}},
      function(){var b=s.blocks.filter(function(x){if(!x.rounds||x.lowb||x.warm||x.cool||x.acc||x.gx||x.skill||x.trial||x.mu||x.hsb||x.lng||x.add)return false;var r=rounds(x,c,id);if(r>=3)return false;var v=volSets(s,c,id);
        return x.items.filter(vis).every(function(it){var p=itPat(it);return !p||v[p]+1<=Math.max(cap[p],0)||(!vHot(p)&&u[p]+v[p]+1<=vBand(p)[1]);});})[0];if(!b)return;var r0=b.rounds,t0=b.tr,r=rounds(b,c,id)+1;b.rounds=[r,r];delete b.tr;return function(){b.rounds=r0;if(t0!=null)b.tr=t0;};},
      function(){if(!lb||!lb.more||lb.items.filter(vis).length>=4)return;var v=volSets(s,c,id),j=-1;lb.more.some(function(m,q){var p=itPat(m);if(curVar(m,loc)>=0&&!sesHas(s,m)&&(!p||(!vHot(p)&&u[p]+v[p]+2<=vBand(p)[1])||(vHot(p)&&u[p]+v[p]+2<=pkLim(p)))){j=q;return true;}});if(j<0)return;
        var m=lb.more.splice(j,1)[0];m.ts=2;lb.items.push(m);return function(){lb.items.pop();delete m.ts;lb.more.splice(j,0,m);};},
      /* one set more for an emphasis companion of a pattern with room (or none), up to the block's rounds and 4 */
      function(){if(!lb)return;var r=rounds(lb,c,id),v=volSets(s,c,id),x=lb.items.filter(function(it){var p=itPat(it);if(!vis(it)||it.anc||it.gx||setsOf(it,lb,c,id)>=Math.min(r,4))return false;return !p||(!vHot(p)&&(id==="KC"||(p!=="legs"&&p!=="hinge"))&&u[p]+v[p]+1<=vBand(p)[1]);})[0];
        if(!x)return;var t0=x.ts;x.ts=setsOf(x,lb,c,id)+1;return function(){if(t0==null)delete x.ts;else x.ts=t0;};},
      /* one round more for a pure accessory or shoulder block (no pattern), up to 3 */
      /* one set more for a pure accessory or shoulder exercise (no pattern), up to 3 */
      function(){var x=null;s.blocks.some(function(b){if(!(b.acc||b.sh)||b.rounds)return false;return b.items.some(function(it){if(vis(it)&&!itPat(it)&&setsOf(it,b,c,id)<3){x={b:b,it:it};return true;}});});if(!x)return;
        var t0=x.it.ts;x.it.ts=setsOf(x.it,x.b,c,id)+1;return function(){if(t0==null)delete x.it.ts;else x.it.ts=t0;};},
      function(){var b=s.blocks.filter(function(x){return (x.acc||x.sh)&&x.rounds&&rounds(x,c,id)<3&&x.items.filter(vis).length&&x.items.filter(vis).every(function(it){return !itPat(it);});})[0];if(!b)return;
        var r0=b.rounds,t0=b.tr,r=rounds(b,c,id)+1;b.rounds=[r,r];delete b.tr;return function(){b.rounds=r0;if(t0!=null)b.tr=t0;};},
      function(){var b=s.blocks.filter(function(x){return x.fav&&x.more&&x.more.length&&x.items.length<6;})[0];if(!b)return;var v=volSets(s,c,id),j=-1;b.more.some(function(m,q){var p=itPat(m);if(!sesHas(s,m)&&(!p||u[p]+v[p]+3<=(vHot(p)?pkLim(p):vBand(p)[1]))){j=q;return true;}});if(j<0)return;
        var m=b.more.splice(j,1)[0];b.items.push(m);return function(){b.items.pop();b.more.splice(j,0,m);};}].concat(LOC()==="g"?fillSteps(s,c,id,cap):[]);/* A-093: then the base fill */}
function pgRefill(G){var s=G.s,c=G.c,id=G.id,est=G.est,lo=G.lo,steps=pgRefillSteps(G);
    for(var g=0;g<6&&est()<lo;g++){var any=false;for(var j=0;j<steps.length&&est()<lo;j++){var vb=volSets(s,c,id),un=steps[j]();if(!un)continue;if(est()>DURMAX||!pgFits(G,volSets(s,c,id),vb))un();else any=true;}if(!any)break;}
    return est()>=lo;}
/* one step of the peak: applied, then the floors and the time frame decide; undone when one of them breaks */
function pgTry(G,apply,undo){var s=G.s,c=G.c,id=G.id,est=G.est,lo=G.lo;var v0=volSets(s,c,id),e0=est();apply();var v1=volSets(s,c,id);if(!pgOkFloors(G,v1,v0)){undo();return false;}var la=G.legAdd;
      if(est()>DURMAX||((est()<lo&&est()<e0)&&!pgRefill(G))){G.why=est()>DURMAX?"90 min":"60 min";if(la)la();undo();return false;}return true;}
/* A-093: core first gives its Core Blitz: full → compact → none */
function pgBlitz(G){var s=G.s;var ab0=s.ab,ar=ab0.rounds,am=ab0.mini;return pgTry(G,function(){if(am)s.ab=null;else{ab0.rounds=4;ab0.mini=true;}},function(){s.ab=ab0;ab0.rounds=ar;ab0.mini=am;});}
/* the companions of p, emphasis block first, then single exercises of the other blocks (circuits keep their rounds) */
function pgCands(G,p){var s=G.s,c=G.c,id=G.id,cap=G.cap,est=G.est,u=G.u,loc=G.loc,lo=G.lo,lb=G.lb,vis=G.vis;
    var C=[];s.blocks.forEach(function(b,bi){if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||(D.short&&b.p>1))return;var cir=b.rounds&&!b.lowb,fv=-1;b.items.forEach(function(x,q){if(fv<0&&vis(x))fv=q;});
      /* A-093: favourites give sets too (floor 2), last; in their own block they may take turns: swap or leave out for a day with room */
      b.items.forEach(function(it,ii){var fv0=isFavIt(it);if(!vis(it)||itPat(it)!==p||(it.anc&&!it.gan)||it.gx||it.add||it.f||it.iso||it.test)return;if(cir&&!b.fav&&!b.acc&&(ii===fv||BASEK.test(it.k||"")||b.items.filter(vis).length<3))return;C.push({b:b,it:it,pr:fv0?3:(b.lowb?0:(cir?2:1)),i:bi,cir:cir&&!b.fav,fav:fv0});});});
    C.sort(function(a,b){return a.pr-b.pr||setsOf(b.it,b.b,c,id)-setsOf(a.it,a.b,c,id)||b.i-a.i;});
    return C;}
/* A-088 (D-10): favourites never leave: the other exercises and circuits of p give first, a favourite only gives sets down
       to 2 (after the anchor's extra set); if that is not enough the peak stays with the note "favourite" */
function pgItems(G,p,v,C){var s=G.s,c=G.c,id=G.id,cap=G.cap,est=G.est,u=G.u,loc=G.loc,lo=G.lo,lb=G.lb,vis=G.vis;
    for(var j=0;j<C.length;j++){var x=C[j],n0=setsOf(x.it,x.b,c,id),t0=x.it.ts;if(x.fav)continue;
      /* 1 one set less (floor 2) */
      if(!x.cir&&n0>2&&pgTry(G,function(){x.it.ts=n0-1;},function(){if(t0==null)delete x.it.ts;else x.it.ts=t0;}))return true;
      /* 2 swap for an emphasis exercise of a pattern with room, else a pattern-free one */
      if((x.b.lowb&&!x.fav||x.b.fav)&&x.b.more){var nx=null;/* a favourite swaps only for another favourite (they take turns) */[1,0].some(function(pp){return x.b.more.some(function(m){var q=itPat(m);if(curVar(m,loc)>=0&&!sesHas(s,m,x.it)&&(pp?(q&&q!==p&&u[q]+v[q]+n0<=(vHot(q)?pkLim(q):vBand(q)[1])):!q)){nx=m;return true;}});});
        if(nx){var its0=x.b.items,more0=x.b.more,tn=nx.ts;if(pgTry(G,function(){nx.ts=n0;x.b.items=its0.map(function(it){return it===x.it?nx:it;});x.b.more=more0.filter(function(m){return m!==nx;}).concat([x.it]);nx.sw=1;nx.sx=x.it.opts[curVar(x.it,loc)].n;nx.sxr="w";},
          function(){x.b.items=its0;x.b.more=more0;if(tn==null)delete nx.ts;else nx.ts=tn;delete nx.sw;delete nx.sx;delete nx.sxr;}))return true;}}
      /* 3 it goes (the block keeps another exercise) */
      if((x.b.items.filter(vis).length>=2||(x.fav&&x.b.fav))&&!grpLast(s,x.it)&&pgTry(G,function(){x.it.gone=1;x.it.pkd=1;},function(){delete x.it.gone;delete x.it.pkd;}))return true;}
    return false;}
/* A-093: a circuit that holds p gives a round (floor 2) when its items could not give */
function pgRound(G,p){var s=G.s,c=G.c,id=G.id,cap=G.cap,est=G.est,u=G.u,loc=G.loc,lo=G.lo,lb=G.lb,vis=G.vis;
    return s.blocks.some(function(b){if(!b.rounds||b.lowb||b.fav||b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||(D.short&&b.p>1))return false;
      if(!b.items.some(function(it){return vis(it)&&itPat(it)===p;}))return false;var r=rounds(b,c,id),t0=b.tr;if(r<=2)return false;
      return pgTry(G,function(){b.tr=r-1;},function(){if(t0==null)delete b.tr;else b.tr=t0;});});}
/* last: the emphasis anchor stays, but gives an extra set back (never under 3; the goal anchor is never cut) */
function pgAnchor(G,p){var s=G.s,c=G.c,id=G.id,cap=G.cap,est=G.est,u=G.u,loc=G.loc,lo=G.lo,lb=G.lb,vis=G.vis;
    var an=lb.items.filter(function(it){return vis(it)&&it.anc&&!it.gan&&!it.gx&&itPat(it)===p&&setsOf(it,lb,c,id)>3;})[0];
      if(an){var x={it:an},a0=an.ts,na=setsOf(an,lb,c,id),v0=volSets(s,c,id),e0=est();an.ts=na-1;var okA=pgOkFloors(G,volSets(s,c,id),v0),la=G.legAdd;if(!okA||((est()<lo&&est()<e0)&&!pgRefill(G))){if(okA&&la)la();if(a0==null)delete an.ts;else an.ts=a0;}else return true;}
    return false;}
/* a favourite gives sets down to 2 (it.pkf), after everything else */
function pgFavSet(G,C){var s=G.s,c=G.c,id=G.id;
    return C.some(function(x){if(!x.fav||x.cir)return false;var n0=setsOf(x.it,x.b,c,id),t0=x.it.ts,f0=x.it.pkf;if(n0<=2)return false;
      return pgTry(G,function(){x.it.ts=n0-1;x.it.pkf=1;},function(){if(t0==null)delete x.it.ts;else x.it.ts=t0;if(f0)x.it.pkf=f0;else delete x.it.pkf;});});}
function peakGuard(s,c,id,cap,est){var loc=LOC(),G={s:s,c:c,id:id,cap:cap,est:est,u:pgU(cap._u),loc:loc,lg0:legSets(s,c,id),ch:false,lo:D.short?0:bfLo(),why:"",legAdd:null,stuck:{}};
  /* A-093 (F-2): every pattern has its peak, emphasis/goal patterns first; favourites and fixed load items (EMOM, base
     blocks: they count in volSets, never cut) take part. s.pkx[p] names the floor that stopped a peak (60 min, 2 sets,
     legs + hinge 10, leg session 6, band floor) – the only accepted reason for a peak over the limit. */
  G.hotP=VPAT.filter(function(p){return vHot(p);}).concat(VPAT.filter(function(p){return !vHot(p);}));
  G.vis=function(it){return pgVis(it,loc);};
  G.lb=s.blocks.filter(function(b){return b.lowb;})[0];
  G.AH=pgAhead(G);G.kcc=kcCeil(id);
  for(var g=0;g<40;g++){var v=volSets(s,c,id),p=G.hotP.filter(function(q){return !G.stuck[q]&&pgOver(G,q,v);})[0];if(!p)break;G.why="";
    var done=false;
    if(p==="core"&&s.ab)done=pgBlitz(G);
    var C=pgCands(G,p);
    if(!done)done=pgItems(G,p,v,C);
    if(!done)done=pgRound(G,p);
    if(!done&&G.lb)done=pgAnchor(G,p);
    if(!done)done=pgFavSet(G,C);
    if(!done&&!G.why&&s.blocks.some(function(b){return b.items.some(function(it){return G.vis(it)&&isFavIt(it)&&itPat(it)===p;});}))G.why="favourite";
    if(!done){G.stuck[p]=G.why||"2 sets";continue;}G.ch=true;}
  var sk=Object.keys(G.stuck).filter(function(q){return pgOver(G,q,volSets(s,c,id));});if(sk.length){s.pkx={};sk.forEach(function(q){s.pkx[q]=G.stuck[q];});}else delete s.pkx;
  return G.ch;}
function legLog(l){return l.lg!=null?!!l.lg:(l.id==="KC"||l.id==="HO");}
function ago(n){return n===Infinity?"still to do":(n===1?"was yesterday":"last done "+n+" days ago");}
function cap(n){return n===Infinity?21:Math.min(n,21);}
function isRun(l){return l.id==="RE"||l.id==="RH"||l.id==="RI";}
function skPick(h,why){return {btn:"train",id:"SK",why:why+" Today technique: "+selSk().map(function(k){return SKN[k];}).join(", ")+"."};}
var SKN={hs:"Handstand",mu:"Muscle-Up",ls:"L-Sit",fl:"Front Lever",pl:"Planche"};
function absFor(id){
  var i=D.abs%ABS.length; if((id==="KA"||id==="SK"||id==="HK")&&i===1) i=2; if(id==="KC"&&i===2) i=3;
  var mini=id==="CH"||id==="TE"||id==="DL"||D.short;
  /* A-027: with a pain region the Blitz takes the next group whose two exercises have a pain-free variant, else none. */
  if(painAny()){var j=0;for(;j<ABS.length;j++){var q=(i+j)%ABS.length;if(ABS[q].items.every(function(it){return painOK(it);})){i=q;break;}}if(j===ABS.length)return null;}
  return {i:i,rounds:mini?4:8,mini:mini};
}
function COOLS_KICK(){return COOLS.kick.items.map(function(x){return F(x[1],x[2],[x[0]]);});}
/* A-100: the week preview simulation (A-015) – its state WK and the strip words WKSYM/WKS/WDN stay with the views in 52-views.js. */
function wkKey(){var l=D.logs[D.logs.length-1],dy=D.days[TODAY]||{};return [TODAY,D.logs.length,l?l.d+l.id+(l.rpe||0):"",D.focus,D.emph,D.loc,D.short,D.start,D.kickDays.join(),JSON.stringify(D.skills),(D.fav||[]).join(),nev().join(),JSON.stringify(D.home),gymKey(),!!dy.noKick,lvl(),JSON.stringify(D.pause),JSON.stringify(D.pain),JSON.stringify(D.opt),dy.ready||0,dy.ex||"",dy.fo||""].join("|");}
function wkLog(id,s,c){var o={d:TODAY,id:id,t:NAMES[id],rpe:id==="RS"?4:6,sim:1};
  if(c&&!isRun(o)&&id!=="KI"){var ss=S(id,c),sk=[];ss.blocks.forEach(function(b){if(D.short&&b.p>1)return;if(b.skill&&sk.indexOf(b.skill)<0)sk.push(b.skill);if(b.mu&&sk.indexOf("mu")<0)sk.push("mu");});o.lg=legSets(ss,c,id)>=6?1:0;o.vs=volSets(ss,c,id);o.sk=sk;o._min=ss.min;o._goal=ss.goal;}
  if(isRun(o)){o.km=runPlan(id).km;o.min=Math.round(o.km*6.5);}
  return o;}
function weekPlan(){var k=wkKey();if(WK.plan&&WK.key===k)return WK.plan;
  var D0=D,T0=TODAY,out=[];
  onDay(T0);cycWk(T0);patDates("");idIdx();trDays();/* A-038: the real state's history caches are current before they serve the copy */
  WK.sim=true;try{/* A-038: the entries are shared read-only (the simulation only adds its own), the rest is a deep copy. */
    var lg0=D0.logs,SH={ex:D0.ex,pr:D0.pr,days:D0.days},rd={},d14=addD(T0,-14);Object.keys(D0.days||{}).forEach(function(q){if(q>=d14)rd[q]=D0.days[q];});
    D0.logs=[];D0.ex={};D0.pr={};D0.days=rd;try{D=JSON.parse(JSON.stringify(D0));}finally{D0.logs=lg0;D0.ex=SH.ex;D0.pr=SH.pr;D0.days=SH.days;}D.logs=lg0.slice();D.ex=SH.ex;D.pr=SH.pr;
    /* progress (ex) and records (pr) are only read by the simulation and shared like the entries, day progress is
       copied for the last 14 days only;
       the history caches of the real state serve the copy (they only extend without changing the originals) */
    var SV=[ODC,CWC,RHC,IDI,TDI],fk=function(C){return C&&C.L===lg0&&C.D===D0&&C.n===lg0.length&&C.last===lg0[lg0.length-1]?Object.assign({},C,{L:D.logs,D:D}):C;};
    ODC=fk(ODC);CWC=fk(CWC);RHC=fk(RHC);IDI=fk(IDI);TDI=fk(TDI);if(CWC!==SV[1])CWC.r={};if(RHC!==SV[2])RHC.m={};
    for(var i=0;i<7;i++){var s=addD(T0,i);TODAY=s;updNames();var dy=day(s),c=ctx(s),td=onDay(s).filter(isTrain),e;
      if(i===0&&td.length){var l=td[td.length-1];e={id:l.id,done:1,leg:legLog(l)};if(isRun(l)&&l.km>0)e.km=l.km;}
      else if(pauseOn(s)){e={id:"RS",pause:1,why:"Training paused."};}
      else if(i===0&&dy.ex&&own(EXA,dy.ex)){var xl=wkLog("EX",s,c);xl.lg=dy.ex!=="u"?1:0;xl.xa=dy.ex;addLog(xl);e={id:"EX",why:"",leg:!!xl.lg,min:xl._min,goal:xl._goal,vs:xl.vs};delete xl._min;delete xl._goal;}
      else if(i===0&&foDay(dy)){var fid=foId(dy.fo,s),fl=wkLog(fid,s,c);addLog(fl);e={id:fid,why:"",fo:dy.fo,leg:legLog(fl),min:fl._min,goal:fl._goal,vs:fl.vs};delete fl._min;delete fl._goal;}/* A-088: today's own focus choice */
      else{var r=recAll(s,i===0&&dy.noKick),id=r.id;
        if(r.btn==="train"&&id!=="RS")id=recTrain(s,D.loc,i===0&&dy.noKick).id;
        else if(r.btn==="train"&&D.loc==="h")id=recTrain(s,"h",i===0&&dy.noKick).id;
        var lg=wkLog(id,s,c);addLog(lg);
        e={id:id,why:r.why,leg:legLog(lg),min:lg._min,goal:lg._goal,vs:lg.vs};if(isRun(lg))e.km=lg.km;delete lg._min;delete lg._goal;}/* A-109 (I-91): the run distance planned for that day */
      e.d=s;e.name=e.pause?W("paused"):NAMES[e.id];e.kick=isKick(s);e.dl=dlWk(s,c);e.run=e.id==="RE"||e.id==="RH"||e.id==="RI";e.rest=e.id==="RS";out.push(e);}
  }finally{D=D0;TODAY=T0;WK.sim=false;if(typeof SV!=="undefined"&&SV){ODC=SV[0];CWC=SV[1];RHC=SV[2];IDI=SV[3];TDI=SV[4];}updNames();}
  WK.key=k;WK.plan=out;return out;}
/* A-107 (M-1 of A-091): the week preview shows the kind of session only, no minutes. Its builds may differ from the
   training page's by a few minutes (fixed leg reserve instead of the look-ahead), so only Today's card and the training
   page name a length. Planning is untouched: weekPlan keeps e.min, only this display text drops it. */
var WKMRX=/\d\s*(?:min|minutes?)\b|≈/i;
function wkNoMin(t){t=String(t||"").replace(/^\s*\d+(?:[–-]\d+)?\s*(?:min|minutes?)\b\s*:\s*/i,"");if(t)t=t.charAt(0).toUpperCase()+t.slice(1);
  var p=t.split(". "),o=[];p.forEach(function(x,i){var y=i<p.length-1?x+".":x;if(y&&!WKMRX.test(y))o.push(y);});return o.join(" ");}
function wkFirst(t){var g=wkNoMin(t).split(". ")[0];return g?(/[.!?]$/.test(g)?g:g+"."):"";}
function wkInfo(e){var nm=String(e.name||"").replace(/\s*·\s*\d+\s*min\b.*$/,"");
  if(e.run){var ri=runInfo(e.id),h=ri.h,kd=e.id==="RE"?"easy":e.id==="RI"?"intervals":(longMode()?"long run":"hard");
    /* A-109 (I-91): the distance comes from this day's plan entry (e.km, planned in the simulation on that day), never from today's runPlan */
    if(e.km>0)h=fmtKg(e.km)+" km "+kd;else if(WKMRX.test(h))h=kd.charAt(0).toUpperCase()+kd.slice(1);return {name:nm,goal:wkFirst(ri.p),dur:h};}
  if(e.id==="KI")return {name:nm,goal:"Your class, with mobility before and after.",dur:"class + mobility"};
  return {name:nm,goal:wkNoMin(e.goal),dur:""};}
/* ================= Morning routine (home, mat, right after waking) =================
   Built on: gentle start without deep loaded spinal flexion in the first hour (discs are fully hydrated after sleep),
   RAMP order (raise, activate, mobilise), daily CARs for joint health, then one focus module by need. */
var MPH={
 wake:{n:"Wake up",info:"lying on the mat",items:[["Supine belly breathing","5 slow breaths","Hands on belly, breathe into them, long exhale"],["Pelvic tilts","10","Small and slow: flatten the low back, then arch gently"],["Glute bridge","10 × 2 s","Squeeze the glutes at the top, ribs stay down"]]},
 raise:{n:"Raise",info:"get warm",items:[["March in place with arm swings","60 s","Knees to hip height, swing the arms"],["Arm circles","10 each way","Big, relaxed circles"],["Hip hinge, hands on hips","10","Push the hips back, back stays long"]]},
 cars:{n:"Joint circles",info:"CARs · slow and controlled",items:[["Neck CARs","3 each way","Slow circle, the rest of the body stays still"],["Shoulder CARs","3 each side","Biggest circle you can, ribs do not move"],["Hip CARs on all fours","3 each side","The knee draws a big circle, back stays flat"],["Wrist and ankle circles","10 each way",""]]},
 fin:{n:"Finish",info:"stand tall",items:[["Overhead reach","3 breaths","Reach high, ribs down, feel tall"]]}
};
var MMOD={
 desk:{n:"Desk antidote",why:"Daily: upper back, neck and shoulders against hours at the desk.",items:[["Sphinx","5 × 3 breaths","Pull the chest forward, shoulders away from the ears"],["Quadruped T-spine rotation","6 each side","Hand behind the head, open the elbow to the ceiling"],["Open book","6 each side","Knees stay together, follow the hand with your eyes"],["Prone Y raises","3 × 5 breaths","Thumbs up, eyes to the floor"],["Chin tucks lying","10 × 5 s","Slide the chin straight back, make a double chin"],["Floor angels","8","Back of the hands slide along the floor"]]},
 hips:{n:"Hips",why:"",items:[["Half-kneeling hip flexor stretch","45 s each side","Squeeze the back glute, tuck the pelvis"],["90/90 windshield wipers","8 each side","Knees fall side to side, chest stays tall"],["World's greatest stretch","4 each side","Lunge, hand down, then rotate the other arm up"],["Adductor rock-back","8 each side","One leg out to the side, rock the hips back"],["Cossack squat","5 each side","Heel down, straight leg toes up"]]},
 shoulders:{n:"Shoulders & wrists",why:"",items:[["Wrist prep on all fours","60 s","Fingers forward, sideways, backward. Lean gently"],["Scapular push-ups","10","Arms straight, only the shoulder blades move"],["Thread the needle","5 each side","Slide the arm under, shoulder to the mat"],["Puppy pose","45 s","Hips over knees, chest sinks to the floor"]]},
 ankles:{n:"Ankles & calves",why:"",items:[["Half-kneeling ankle rocks","10 each side","Knee travels over the toes, heel stays down"],["Downward dog calf pedals","45 s","Press one heel down, then the other"],["Heel and toe walks","30 s each","Tall posture, small steps"]]},
 rec:{n:"Easy recovery",why:"",items:[["Legs-up breathing","60 s","Legs up, long slow exhales"],["Supine figure-4 stretch","40 s each side","Pull the thigh in, keep the head down"],["Gentle supine twist","30 s each side","Let the knees fall, shoulders stay on the mat"]]}
};
var MNEED={RE:["ankles","hips"],RH:["ankles","hips"],RI:["ankles","hips"],KC:["hips","ankles"],KI:["hips"],KA:["shoulders"],KB:["shoulders"],SK:["shoulders"],HO:["shoulders"],HK:["shoulders"],CH:["shoulders","hips"],TE:["shoulders","hips"],DL:["shoulders"]};
function mLast(k,s){for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(l.id==="MO"&&l.d<s&&l.m&&l.m.indexOf(k)>=0)return diff(l.d,s);}return 9;}
function morning(s){
  var r=recAll(s,day(s).noKick),y=onDay(addD(s,-1)),sc={hips:0,shoulders:0,ankles:0,rec:0},why=[];
  (MNEED[r.id]||[]).forEach(function(k,i){sc[k]+=i?1.5:3;});
  y.forEach(function(l){(MNEED[l.id]||[]).forEach(function(k,i){sc[k]+=i?1:2;});if(l.id==="RH"||l.id==="RI"||(l.rpe||0)>=10)sc.rec+=4;});
  Object.keys(sc).forEach(function(k){sc[k]+=Math.min(mLast(k,s),5)*0.4;});
  var order=Object.keys(sc).sort(function(a,b){return sc[b]-sc[a];}),top=order[0],sec=order[1];
  var lab={RE:"an easy run",RH:"a hard run",RI:"intervals",KC:"legs",KI:"kickboxing",KA:"pulling and handstand",KB:"pushing and handstand",SK:"skill work",HO:"strength at home",HK:"skills at home",CH:"the Skill Trial",TE:"test day",DL:"deload",RS:"recovery"};
  if(sc.rec>=4&&top==="rec") why.push("Yesterday was hard, so today starts with recovery.");
  else if(lab[r.id]) why.push("Today: "+lab[r.id]+". Focus: "+MMOD[top].n.toLowerCase()+".");
  var yl=y.filter(function(l){return lab[l.id];})[0]; if(yl&&top!=="rec") why.push("Yesterday: "+lab[yl.id]+".");
  var doy=Math.floor(pd(s).getTime()/864e5),dk=MMOD.desk.items,desk=[0,1,2].map(function(i){return dk[(doy+i*2)%dk.length];});
  return {r:r,top:top,sec:sec,why:why,desk:desk};
}
function mSections(m,short){var L=mSections0(m,short);
  /* A-027: pain-hit poses leave the morning routine (a section left empty goes too). */
  if(painAny())L=L.map(function(x){var o={};Object.keys(x).forEach(function(k){o[k]=x[k];});o.items=x.items.filter(function(y){return !painHit(y[0]);});return o;}).filter(function(x){return x.items.length;});
  return L;}
function mSections0(m,short){
  var L=[];
  L.push({k:"wake",n:MPH.wake.n,info:MPH.wake.info,items:short?[MPH.wake.items[0],MPH.wake.items[2]]:MPH.wake.items});
  L.push({k:"raise",n:MPH.raise.n,info:MPH.raise.info,items:short?[MPH.raise.items[0]]:MPH.raise.items});
  L.push({k:"cars",n:MPH.cars.n,info:MPH.cars.info,items:short?MPH.cars.items.slice(1,3):MPH.cars.items});
  L.push({k:"desk",n:MMOD.desk.n,info:"anti-hunchback",items:short?m.desk.slice(0,2):m.desk});
  var t=MMOD[m.top];L.push({k:m.top,n:t.n,info:"focus today",items:short?t.items.slice(0,2):t.items});
  if(!short&&m.sec&&m.sec!==m.top){var s2=MMOD[m.sec];L.push({k:m.sec,n:s2.n,info:"short extra",items:s2.items.slice(0,1)});}
  L.push({k:"fin",n:MPH.fin.n,info:MPH.fin.info,items:MPH.fin.items});
  return L;
}
function poseRow(x,id2,dy){var on=!!dy.done[id2],pc=picFor(x[0]);
  return '<div class="ex pose'+(on?" done":"")+'"><input type="checkbox" id="c'+id2+'" data-a="done" data-id="'+id2+'"'+(on?" checked":"")+' aria-label="'+esc(x[0])+' done">'+(pc?'<div class="pw">'+pc+'</div>':'')+'<div class="exb"><label class="n" for="c'+id2+'">'+esc(x[0])+'</label><div class="tg">'+esc(x[1])+'</div>'+(x[2]?'<div class="c">'+esc(x[2])+'</div>':'')+(holdBtn(x[1])?'<div class="acts">'+holdBtn(x[1])+'</div>':'')+'</div></div>';}

/* ================= Cool-down: 5 min static stretching after every session =================
   About 30–45 s per stretch on warm muscles. Static stretching improves flexibility; gains level off around
   4 min per muscle group per session and 10 min per week, so a daily 5-minute cool-down adds up. */
var COOLS={
 up:{n:"after upper-body work",items:[["Passive dead hang","30 s","Relax the shoulders, let the body hang","g"],["Doorway chest stretch","30 s each side","Elbow at shoulder height, step through",""],["Kneeling lat stretch on a bench","45 s","Sink the chest, arms long","g"],["Wrist flexor stretch","30 s","Fingers point to the knees, lean back gently",""],["Overhead triceps stretch","30 s each side","Elbow up, other hand pulls gently",""],["Child's pose","45 s","Arms long, breathe into the back",""],["Puppy pose","45 s","Hips over knees, chest sinks",""]]},
 legs:{n:"after leg work",items:[["Couch stretch","45 s each side","Back knee down, squeeze that glute",""],["Pigeon pose","45 s each side","Hips square, chest tall",""],["Supine hamstring stretch","40 s each side","Leg straight, pull gently",""],["Standing calf stretch","30 s each side","Back heel down, knee straight","g"],["Butterfly stretch","45 s","Soles together, knees fall out",""],["Deep squat hold","45 s","Heels down, elbows push the knees out",""]]},
 run:{n:"after running",items:[["Standing calf stretch","30 s each side","Hands on a wall, tree or fence. Back knee straight, heel down",""],["Bent-knee calf stretch","30 s each side","Same stance, bend the back knee",""],["Half-kneeling hip flexor stretch","40 s each side","Squeeze the back glute",""],["Standing quad stretch","30 s each side","Knees together, hips forward",""],["Supine figure-4 stretch","40 s each side","Pull the thigh in",""],["Supine hamstring stretch","40 s each side","Leg straight, pull gently",""]]},
 kick:{n:"after kickboxing",items:[["Frog stretch","60 s","Knees wide, rock the hips back",""],["Pigeon pose","45 s each side","Hips square",""],["Half-kneeling hip flexor stretch","40 s each side","Squeeze the back glute",""],["Seated straddle reach","45 s","Long spine, reach to each foot",""],["Gentle supine twist","30 s each side","Shoulders stay down",""]]}
};
function coolItems(kind,loc,s){var c=COOLS[kind],doy=Math.floor(pd(s||TODAY).getTime()/864e5),it=c.items.filter(function(x){return !(x[3]==="g"&&(loc==="h"||loc==="m"))&&!painHit(x[0]);}),out=[];
  for(var i=0;i<Math.min(5,it.length);i++) out.push(it[(doy+i)%it.length]);
  return out.filter(function(x,i,a){return a.indexOf(x)===i;});}
function COOL(kind){return {name:"Cool-down",info:"5 min · "+COOLS[kind].n+" · hold, breathe slowly",p:1,rest:0,cool:kind,items:coolItems(kind,LOC()).map(function(x){return F(x[1],x[2],[x[0]]);})};}
/* A-035 (A-027 rest): the kickboxing cool-down goes through the pain filter like every other list. */
function KMPOST(){return {name:"Cool-down",info:"5 min · after kickboxing · hold, breathe slowly",p:1,rest:0,cool:"kick",items:COOLS_KICK().filter(function(it){return painOK(it,"h");})};}
var COOLK={KA:"up",KB:"up",SK:"up",HO:"up",HK:"up",CH:"legs",TE:"up",DL:"legs",KC:"legs"};

/* A-084: one technique note per new catalogue form; they come first, so the generic family notes below do not catch them. */
var HOW84=[
 [/close-grip bench press/i,"Hands about shoulder-wide, elbows close to the body. Lower the bar to the lower chest, press up with the triceps; the shoulder blades stay pulled back."],
 [/barbell bench press/i,"Eyes under the bar, shoulder blades pulled back and down, feet planted. Lower to the lower chest with the elbows about 45°, press up and slightly back."],
 [/barbell overhead press/i,"Bar on the front of the shoulders, grip just outside them. Squeeze glutes and belly, press straight up, move the head back and then through the arms at the top."],
 [/incline dumbbell press/i,"Bench at 30–45°. Lower the dumbbells to the upper chest with the elbows a little in, press up and slightly together. No bouncing at the bottom."],
 [/cable chest fly/i,"Pulleys at shoulder height or a bit higher, one step forward. Soft elbows, bring the handles together in a wide arc in front of the chest, open slowly."],
 [/feet-elevated push-ups/i,"Feet on a chair or bench, hands under the shoulders, body like a plank. Lower the chest to the floor, press up. Higher feet put more load on the shoulders."],
 [/barbell bent-over row/i,"Hinge to about 45° with a flat back, bar hanging under the shoulders. Pull it to the lower ribs, squeeze the shoulder blades, lower under control. The torso stays still."],
 [/seated machine row/i,"Chest against the pad, arms long. Pull the elbows back past the body, squeeze the shoulder blades for 1 s, let the weight go forward slowly."],
 [/assisted pull-up machine/i,"Knees or feet on the pad, full hang. Pull until the chin clears the bar, lower slowly. Choose less assistance as you get stronger."],
 [/weighted chin-ups/i,"Weight on a belt or vest, underhand grip shoulder-wide. From a full hang pull until the chin clears the bar, lower under control, no swinging."],
 [/^chin-ups$/i,"Underhand grip shoulder-wide, full hang. Pull the shoulder blades down first, then pull until the chin clears the bar. Lower slowly."],
 [/^shrugs$/i,"Stand tall, weights at your sides, arms long. Lift the shoulders straight up towards the ears, hold 1 s, lower slowly. No rolling."],
 [/machine lateral raises/i,"Pads on the outside of the upper arms. Lift with the elbows to shoulder height, lower slowly. Do not shrug."],
 [/cable rear delt fly/i,"Stand between two pulleys at shoulder height, cables crossed. Arms almost straight, open them wide and back, squeeze the back of the shoulders, return slowly."],
 [/front squat/i,"Bar on the front of the shoulders, elbows high. Sit down between the heels with an upright torso, knees over the toes, stand up through the whole foot."],
 [/trap bar deadlift/i,"Stand in the middle of the bar, grip the handles. Hips back, flat back, chest up, then push the floor away and stand tall. Lower the same way."],
 [/dumbbell romanian deadlift/i,"Dumbbells in front of the thighs, soft knees. Push the hips back with a long back until you feel the hamstrings, then drive the hips forward."],
 [/single-leg leg press/i,"One foot in the middle of the plate, the other on the floor or the frame. Lower until the knee is about 90°, knee over the toes, push through the whole foot."],
 [/smith machine split squat/i,"Long stance under the bar, back heel up. Lower the back knee straight down until it almost touches the floor, front shin nearly vertical, push up through the front foot."],
 [/barbell reverse lunges/i,"Bar on the upper back. Step back, lower the back knee lightly to the floor, push through the front heel to return. Torso stays tall."],
 [/cable hip adduction/i,"Cuff on the ankle of the leg near the cable, stand sideways. Pull the leg across in front of the standing leg, slowly back. Hips stay level."],
 [/b-stance hip thrust/i,"Shoulders on the bench, front foot flat, back foot on the heel a little forward for balance. The front leg lifts the hips, squeeze the glute at the top."],
 [/^single-leg hip thrust$/i,"Shoulders on a bench, one foot flat, the other leg in the air. Lift the hips until the body is straight from knee to shoulder, squeeze, lower slowly."],
 [/smith machine hip thrust/i,"Shoulders on the bench, Smith bar over the hip crease with a pad. Chin tucked, ribs down, drive the hips up and squeeze 2 s, lower under control."],
 [/single-arm cable curls/i,"One handle low, elbow at your side. Curl and turn the palm up, lower slowly to a full stretch. Train both sides the same."],
 [/cable rope hammer curls/i,"Rope on a low pulley, thumbs up. Curl with the elbows fixed, pull the rope ends apart at the top, lower slowly."],
 [/^cable curls$/i,"Bar or handle on a low pulley, elbows fixed at your sides. Curl up, lower slowly to a full stretch; the cable keeps tension the whole way."],
 [/incline dumbbell curls/i,"Bench at about 45°, arms hang straight behind the body. Curl without moving the elbows forward, lower to a full stretch."],
 [/preacher curls/i,"Upper arms flat on the pad. Curl up, lower slowly until the arms are almost straight; do not drop into the bottom."],
 [/cable overhead triceps extension/i,"Back to the cable, rope behind the head, elbows by the ears. Straighten the arms fully forward and up, bend back to a deep stretch. Elbows stay still."],
 [/farmer's carry/i,"Heavy weight in each hand, stand tall, shoulders down. Walk with short quick steps for the time, do not lean. Set the weights down with a flat back."],
 [/^hollow body hold$/i,"Lie on your back, lower back pressed into the floor. Lift shoulders and legs a little, arms long; hold. Bend the knees if the back lifts."],
 [/^plank$/i,"Forearms under the shoulders, body in one line from head to heels. Glutes and belly tight, breathe calmly; stop when the hips sag."]];
/* A-089: one technique note per form of catalogue part 3; they come first, so older notes (e.g. "barbell bench press") do not catch them. */
var HOW89=[
 [/incline barbell bench press/i,"Bench at 30–45°, eyes under the bar, shoulder blades pulled back. Lower the bar to the upper chest with the elbows about 45°, press up over the shoulders."],
 [/dumbbell chest fly/i,"Lie on a flat bench, dumbbells over the chest, palms facing. Open the arms in a wide arc with soft elbows until the chest stretches, bring them back together over the chest."],
 [/low-to-high cable fly/i,"Pulleys at the lowest setting, one step forward. Sweep the handles up and together to about chin height, soft elbows, lower slowly back down."],
 [/arnold press/i,"Sit or stand tall, dumbbells in front of the shoulders, palms facing you. Press up and turn the palms forward on the way, reverse it on the way down."],
 [/dumbbell front raises/i,"Stand tall, dumbbells in front of the thighs. Lift with almost straight arms to shoulder height, lower slowly. No swinging from the back."],
 [/cable front raises/i,"Back to a low pulley, handle between the legs. Lift with an almost straight arm to shoulder height, lower slowly against the cable."],
 [/rope pushdown/i,"Rope on a high pulley, elbows pinned to your sides. Push down and pull the rope ends apart at the bottom, let it come up slowly to about 90°."],
 [/dumbbell triceps kickbacks/i,"Hinge forward with a flat back, upper arm along the body. Straighten the elbow until the arm is in one line, squeeze 1 s, bend slowly. The upper arm stays still."],
 [/machine high row/i,"Chest against the pad, handles above shoulder height. Pull the elbows down and back towards the hips, squeeze the shoulder blades, let the arms go up slowly."],
 [/^rack pull$/i,"Bar on the rack pins just below the knees. Flat back, hips back, push the floor away and stand tall with the bar along the thighs; lower to the pins under control."],
 [/^upright row$/i,"Bar, dumbbells or cable handle in front of the thighs, grip wider than the shoulders. Lift with the elbows leading up to chest height, lower slowly. Stop lower if the shoulder pinches."],
 [/^barbell curls$/i,"Straight bar, hands shoulder-wide, elbows at your sides. Curl up without swinging the hips, lower slowly to straight arms."],
 [/concentration curls/i,"Sit on a bench, elbow against the inside of the thigh. Curl the dumbbell up to the shoulder, squeeze, lower slowly to a full stretch."],
 [/spider curls/i,"Chest on an incline bench, arms hang straight down with the dumbbells. Curl up without moving the elbows back, lower to straight arms."],
 [/behind-the-body cable curls/i,"Stand with your back to a low pulley, handle in one hand, arm stretched back behind the body. Curl forward and up without moving the elbow forward, return slowly to the stretch."],
 [/smith machine squat/i,"Bar on the upper back, feet a little in front of the bar and shoulder-wide. Sit down between the heels, knees over the toes, stand up through the whole foot."],
 [/barbell sumo deadlift/i,"Wide stance, toes turned out, shins close to the bar, hands inside the knees. Push the knees out, flat back, push the floor away and stand tall."],
 [/seated leg curl/i,"Knee joint in line with the pivot, pad above the heels, thigh pad tight. Pull the heels under the seat, pause, let them up slowly."],
 [/lying leg curl/i,"Lie face down, knees just past the bench, pad above the heels. Curl the heels to the glutes with the hips pressed down, lower slowly."],
 [/glute-ham raise/i,"Knees just behind the pad, feet locked. Lower the straight body forward slowly, then pull yourself back up with the hamstrings, hips stay straight."],
 [/reverse nordic/i,"Kneel tall on a mat, feet anchored or free, hips straight. Lean back from the knees in one line as far as you control, then come back up with the thighs."],
 [/smith machine reverse lunges/i,"Bar on the upper back under the Smith bar. Step back, lower the back knee lightly to the floor, push through the front foot to stand up."],
 [/smith machine calf raises/i,"Bar on the upper back, balls of the feet on a plate or step. Lower the heels to a full stretch, rise as high as you can, pause at the top."],
 [/^crunches$/i,"Lie on your back, knees bent, hands by the head. Curl the ribs towards the pelvis until the shoulder blades leave the floor, lower slowly. Do not pull on the neck."],
 [/machine crunch/i,"Sit in the machine, hold the handles or pads. Round the spine and pull the ribs down towards the hips, pause, let the weight back slowly."],
 [/russian twists/i,"Sit, lean back with a long spine, feet on the floor or up. Turn the shoulders from side to side, the hands follow; move slowly and breathe."],
 [/medicine ball slams/i,"Ball overhead, rise onto the toes, then slam it down hard in front of you with the whole body. Squat with a flat back to pick it up."],
 [/sled push/i,"Hands on the poles, arms long, body leaning in at about 45°. Drive with short powerful steps, push through the balls of the feet, keep the back flat."],
 [/battle ropes/i,"Rope ends in the hands, soft knees, hips back, belly tight. Make fast even waves with the arms from the shoulders for the time; breathe."],
 [/kettlebell clean and press/i,"Swing the bell between the legs, pull it up close to the body into the rack at the shoulder, then press it straight up. Lower to the rack, then down."],
 [/turkish get-up/i,"Lie on your back, bell locked out over the shoulder. Stand up step by step (elbow, hand, bridge, knee, stand) with the eyes on the bell, then reverse it slowly."]];
/* Short technique notes: first matching pattern wins. Families share one note. */
var HOWTO=HOW89.concat(HOW84,[
 /* A-069: gym catalogue forms */
 [/smith machine incline press/i,"Set the bench to about 30°. Lower the bar to the upper chest with the elbows a little in, press up without locking out hard. The shoulder blades stay pulled back."],
 [/machine chest fly/i,"Elbows slightly bent and fixed. Open until you feel a stretch across the chest, then bring the handles together and squeeze for a moment. No bouncing at the back."],
 [/barbell deadlift/i,"Bar over the middle of the foot, shins close to it. Brace, flat back, push the floor away and stand tall; lower the bar along the legs the same way."],
 [/hack squat/i,"Back and hips against the pad, feet shoulder-wide. Lower under control as deep as your back stays on the pad, knees over the toes, then push through the whole foot."],
 [/leg extension/i,"Knee joint in line with the machine's pivot. Straighten the legs, hold 1 s at the top, lower slowly. Stay seated, no swinging."],
 [/diagonal jackknife/i,"Lie on your back, arms overhead. Lift one straight leg and the opposite arm, reach the hand towards the foot so the trunk rolls up diagonally, lower slowly and switch sides."],
 /* A-056 a: handstand stages 4 and 5 */
 [/kick-ups to a free hold/i,"Kick up with a straight push leg, bring the second leg to it, then balance from the fingers and the heels of the hands. Come down calmly, count only the holds of 5 s or more."],
 [/toe pulls/i,"Back to the wall, toes touching it. Lift the toes off by pressing the heels of the hands into the floor, hold the balance, touch back down."],
 [/line hold/i,"Chest to the wall, hands close to it. Ribs in, glutes tight, shoulders pushed up to the ears: one straight line from hands to toes."],
 [/shape changes/i,"In a free handstand open the legs to a straddle and close them again slowly. The hips stay over the shoulders, the fingers keep the balance."],
 /* A-043: how-to for the rotation sets (first match wins, so the specific forms come first) */
 [/calf raises|pogo hops/i,"Full range on the balls of the feet: deep stretch, short pause at the top. Pogo hops: short, springy contacts, knees almost straight."],
 [/clamshell|abduction/i,"Hips level, slow and controlled. Feel the side of the hip, not the lower back."],
 [/step-ups|skater squat/i,"Whole foot on the box or floor, push through the heel, stand tall at the top and lower slowly."],
 [/good mornings|hinge|deadlift|hip extension|donkey kicks|glute bridge/i,"Hinge at the hips with a long back. Drive the hips forward and squeeze the glutes at the top, no arching of the lower back."],
 [/crunch|sit-ups|leg lowers|leg lowering|toe touches|windshield/i,"Low back stays in control, move slowly and breathe out as you curl or lower."],
 [/^(?!side-lying).*(leg raises|knee raises)/i,"No swinging: curl the pelvis up, lower slowly, the lower back stays in control."],
 [/chop/i,"Power comes from the hips and trunk. Arms stay long, the core controls the rotation."],
 [/suitcase|side plank|adductor plank|lateral leg hold/i,"Hold tall and square, do not lean: ribs stacked over the hips, breathe calmly."],
 [/rollouts|body saw|walkouts|bear crawl|plank reaches|bear plank|arm reach|bird dog with/i,"Ribs down, glutes tight: the hips neither sag nor pike. Move only as far as the back stays flat."],
 [/bail|cartwheel/i,"From the handstand, turn one hand and step down sideways like a cartwheel. Practise it near the wall until it is automatic."],
 [/hollow|plank|dead bug|mountain climber|bird dog|superman|swimmer|windshield|russian twist|v-up|sit-up|crunch|leg lower|leg raise|rocks/i,"Brace as if someone is about to poke your belly. Low back stays controlled, move slowly and breathe out on the effort."],
 [/muscle-up/i,"From a dead hang, pull explosively to the hips, lean the chest over the bar and push to straight arms. Control the way down. Only clean reps count."],
 [/transition/i,"Low bar, feet on the floor. Practise rolling the chest over the bar from pull to dip, slowly, with the feet helping."],
 [/explosive.*pull|chest-to-bar/i,"Pull as fast and high as you can, aim the chest or belly at the bar. Stop the set when the height drops."],
 [/negative pull|negative.*chin/i,"Jump or step to the top, chin over the bar, then lower as slowly as you can. Shoulders stay active down to the hang."],
 [/archer pull|commando|wide pull|pull-ups|chin-up|pull-up/i,"Hang with straight arms, pull the shoulder blades down first, then pull until the chin clears the bar. Lower under control, no swinging."],
 [/lat pulldown|straight-arm pulldown|pullover/i,"Chest up, pull the elbows down toward your hips. Shoulders stay away from the ears. Slow on the way up."],
 [/row/i,"Body or torso straight, pull the elbows back until the hands reach the ribs. Squeeze the shoulder blades, lower slowly."],
 [/front lever/i,"Hang with straight arms, press the bar down toward the hips and lift the body to horizontal. Ribs in, shoulder blades down. Tuck the knees as much as you need."],
 [/planche lean|pseudo-planche/i,"Hands turned out slightly, arms straight, lean the shoulders forward past the hands. Push the floor away, upper back round."],
 [/planche/i,"Hands on floor or parallettes, arms locked, lean forward until the feet lift. Push the floor away, round the upper back, knees as tucked as needed."],
 [/hspu|pike push|shoulder press|landmine press/i,"Press overhead: head moves forward through the arms at the top, elbows slightly in front. Lower under control."],
 [/chest-to-wall|handstand|wall walk|pike handstand|pike walk/i,"Hands shoulder-width, fingers spread, push tall through the shoulders. Ribs in, glutes tight, body in one line. Come down by stepping or cartwheeling out."],
 [/l-sit|tuck l-sit|l-rows/i,"Hands next to the hips, arms locked, push the shoulders down hard and lift the legs. Tuck the knees until you can straighten them."],
 [/dips to|ring-dips|dips/i,"Start at the top with straight arms, shoulders down. Lower until the shoulders are just below the elbows, chest slightly forward, then press up."],
 [/archer push|diamond push|deep push|push-ups|push-up|knee push/i,"Hands under the shoulders, body like a plank. Lower the chest to the floor with elbows about 45° from the body, press up. Knees on the floor if needed."],
 [/bench press|chest press/i,"Shoulder blades pulled back, feet planted. Lower to mid-chest, elbows about 45°, press up."],
 [/triceps|french press/i,"Elbows stay in place, only the forearms move. Full stretch at the bottom, lock out at the top."],
 [/curl/i,"Elbows at your sides, curl without swinging. Lower slowly, the way down builds the tendons."],
 [/face pull|reverse fly|pull-apart|y-raise|y-t-w/i,"Light weight. Pull back and slightly up, thumbs out, squeeze between the shoulder blades. No shrugging."],
 [/external rotation/i,"Elbow fixed at your side (or on your hip when lying). Rotate the forearm out slowly, back slowly. Light weight, no pain."],
 [/serratus|scapula push/i,"Arms straight, push the shoulder blades apart at the end, as if pushing the floor or wall away. Small but deliberate."],
 [/squat|lunge|leg press|split/i,"Knee follows the toes, heel stays down, chest up. Go as deep as you can with a neutral back, drive up through the whole foot."],
 [/romanian deadlift|hip thrust|glute bridge|hyperext|swing|nordic|leg curl/i,"Hinge at the hips with a long back. Drive the hips forward and squeeze the glutes at the top. Nordics: lower as slowly as possible."],
 [/calf raise|tibialis/i,"Full range: deep stretch at the bottom, pause at the top. Slow on the way down."],
 [/abductor|adductor|copenhagen|band walk|side-lying leg/i,"Hips level, slow and controlled. Feel the side or inside of the hip, not the lower back."],
 [/pallof|woodchop|rotation|medicine ball|landmine/i,"Power comes from the hips and trunk. Arms stay long, the core controls the rotation."],
 [/box jump|jumping|switching lunges/i,"Land softly with bent knees, step down from the box. Quality over count: stop when jumps get lower."],
 [/horse stance|side kick hold|leg raise/i,"Stand tall, hips square. Hold the position actively without leaning back."],
 [/active hang|hang/i,"Hang from the bar, pull the shoulders down away from the ears, arms straight. Breathe."]
]);
function howto(name){for(var i=0;i<HOWTO.length;i++)if(HOWTO[i][0].test(name))return HOWTO[i][1];return "";}
/* A-015: EMOM and AMRAP stay as terms, but every place that uses them explains them briefly. */
/* A-073: numbers in plain words. A tempo "a-b-c-d" is spelled out where it stands (seconds lowering · pause at the bottom ·
   lifting · pause at the top); TERMS explain the short forms in "How?". */
function tempoTxt(t){return String(t||"").replace(/\b(\d)-(\d)-(\d)-(\d)\b(?! \()/g,function(m,a,b,c,d){
  return m+" ("+"lower "+a+" s · "+(b==="0"?"no pause":"pause "+b+" s")+" · lift "+c+" s · "+(d==="0"?"no hold":"hold "+d+" s")+")";});}
var TERMS=[[/\bEMOM\b/,"EMOM = every minute on the minute: one set at the start of each minute, rest for the remainder."],[/\bAMRAP\b/,"AMRAP = as many reps as possible in the time."],
  [/\b\d-\d-\d-\d\b/,"Tempo a-b-c-d = seconds per rep: lowering, pause at the bottom, lifting, pause at the top."],
  [/(\d+) × (\d+)(?:–(\d+))?(?![\d–\/])(?! s\b)(?! min)(?! breaths?\b)(?! ?→)/,function(m){return m[1]+" × "+m[2]+(m[3]?"–"+m[3]:"")+" = "+m[1]+(m[1]==="1"?" set of ":" sets of ")+(m[3]?m[2]+" to "+m[3]:m[2])+(m[2]==="1"&&!m[3]?" rep":" reps")+(m[3]?"; stop each set with 1–2 good reps left":"")+".";}],
  [/reps? in reserve/,"Reps in reserve = how many more clean reps you could still do when you stop the set."],
  [/\beach side\b|\bper (?:leg|side|arm)\b/,"Each side / per leg = the number counts for one side; do it on both."]];
function termNote(t){t=t||"";return TERMS.filter(function(x){return x[0].test(t);}).map(function(x){return typeof x[1]==="function"?x[1](t.match(x[0])):x[1];}).join(" ");}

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
/* ================= Goals (P-1) =================
   Exactly one active goal (D.goal); a reached or ended goal goes to the archive D.goalsDone. One tap on a catalogue chip sets
   a complete goal (target from GOALS, value and date only via "Adjust"). Progress is read from values that exist anyway:
   profile (tests, holds, stages), exercise history D.ex / records D.pr (kg) and run records, so it needs no extra tap.
   D.goal = {k:key, v:target, b:value when set, s:date set, d:optional date, h:[[date,value]] check values, st:steps done}. */
var GOALS={
  mu:{n:"Muscle-Up",g:"s",u:"reps",p:"mu",sk:"mu"},
  hs:{n:"Freestanding handstand",g:"s",u:"s",p:"hsf",sk:"hs"},
  fl:{n:"Front lever",g:"s",u:"stage",p:"flSt",sk:"fl"},
  pl:{n:"Planche",g:"s",u:"stage",p:"plSt",sk:"pl"},
  ls:{n:"L-sit",g:"s",u:"s",p:"lsit",sk:"ls"},
  pull:{n:"Pull-ups",g:"r",u:"reps",p:"pull"},
  dips:{n:"Dips",g:"r",u:"reps",p:"dips"},
  push:{n:"Push-ups",g:"r",u:"reps",p:"push"},
  sq:{n:"Back squat",g:"k",u:"kg",rx:/^Barbell back squat$/i},
  ht:{n:"Hip thrust",g:"k",u:"kg",rx:/^Barbell hip thrust$/i},
  rdl:{n:"Romanian deadlift",g:"k",u:"kg",rx:/^Romanian deadlift$/i},
  d5:{n:"Run 5 km",g:"d",u:"km",km:5},d10:{n:"Run 10 km",g:"d",u:"km",km:10},d21:{n:"Run 21 km",g:"d",u:"km",km:21},
  d25:{n:"Run 25 km",g:"d",u:"km",km:25},d30:{n:"Run 30 km",g:"d",u:"km",km:30},d42:{n:"Run 42 km",g:"d",u:"km",km:42},
  t5:{n:"5 km under",g:"t",u:"min",km:5},t10:{n:"10 km under",g:"t",u:"min",km:10}};
var GOALQ=[["mu","Muscle-Up"],["hs","Handstand"],["fl","Front lever"],["pull","Pull-ups"],["legs","Strong legs"],["d5","Run 5 km"],["d10","Run 10 km"]];
var GOALG=[["Skills",["mu","hs","fl","pl","ls"]],["Strength",["pull","dips","push","sq","ht","rdl"]],["Running",["d5","d10","d21","d25","d30","d42","t5","t10"]]];
/* ===== A-040 next goal (L7, part 1): after a reached goal the Today page offers two goals and "No goal" in one tap: the next
   stage of the same goal and a related goal (D.goalNext = [{k,v},{k,v}], cleared by the choice). Run distances form a chain
   5 → 10 → 21 → 25 → 30 → 42 km, then time goals. A goal that would already be met is never offered. */
var GCHAIN={d5:"d10",d10:"d21",d21:"d25",d25:"d30",d30:"d42",d42:"t10"};
var GREL={mu:"fl",fl:"pl",pl:"hs",hs:"ls",ls:"mu",pull:"dips",dips:"pull",push:"dips",sq:"rdl",ht:"sq",rdl:"ht",d5:"t5",d10:"t10",d21:"t10",d25:"t10",d30:"t10",d42:"t5",t5:"d10",t10:"d21"};
function gUp(k,v){var G=GOALS[k];if(!G)return null;
  if(own(GCHAIN,k))return {k:GCHAIN[k],v:goalDef(GCHAIN[k])};
  if(k==="mu")return {k:k,v:v<3?3:v+2};if(k==="hs")return {k:k,v:v+10};if(k==="ls")return {k:k,v:v+5};
  if(G.u==="stage")return v>=4?null:{k:k,v:v+1};if(k==="pull"||k==="dips")return {k:k,v:v+5};if(k==="push")return {k:k,v:v+10};
  if(G.g==="k")return {k:k,v:Math.max(r25(v*1.1),v+2.5)};if(G.g==="t")return {k:k,v:Math.max(1,Math.floor(v*0.95*2)/2)};return null;}
function gOpen(x){return x&&GOALS[x.k]&&!goalMet(x);}
function goalNextOf(g){var out=[],a=gUp(g.k,g.v),i=0;
  while(a&&!gOpen(a)&&i++<12)a=a.k===g.k||own(GCHAIN,a.k)?gUp(a.k,a.v):null;if(gOpen(a))out.push(a);
  var r=GREL[g.k],j=0;while(r&&j++<6){var b={k:r,v:goalDef(r)};if(gOpen(b)&&!out.some(function(x){return x.k===b.k;})){out.push(b);break;}r=GREL[r];}
  return out.slice(0,2);}
function goalNextHTML(){var a=D.goal?[]:(D.goalNext||[]).filter(gOpen);if(!a.length)return "";
  return '<div class="sec gnext" role="group" aria-label="Next goal"><p class="eyebrow">'+esc(W("gdone"))+' · Next '+esc(W("goal").toLowerCase())+'?</p><div class="chips">'+a.map(function(x,i){return '<button type="button" class="chip" data-a="gnext" data-k="'+i+'">'+esc(goalName(x))+'</button>';}).join("")+'<button type="button" class="chip" data-a="gnext" data-k="none">No goal</button></div></div>';}
/* ===== A-040 standstill without a goal: the same answer as with a goal (plateau doctrine A-035), per exercise. A check is a
   strength log of the exercise (not past-day, comeback or simulated logs), at most one per training week; 3 checks without
   beating the best so far and at least 21 days since the last progress (paused days not counted) → one measure: high load →
   easy week, else +2 sets a week for its movement pattern (while the checks stay without progress, about 3 weeks); 6 checks
   and 42 days → swap the variation. A bodyweight exercise at the top of its range is the ladder's job (A-039), not a plateau.
   Computed from the logs (no field), kept per day and entries. */
var NGC={k:"",D:null,r:null},HIK=null;
function hiOf(k){if(!HIK){HIK={};var c=favCatalog();Object.keys(c).forEach(function(n){var it=c[n].it;if(it.k&&it.hi!=null&&!own(HIK,it.k))HIK[it.k]=it.hi;});}return own(HIK,k)?HIK[k]:null;}
function plNoGoal(){if(D.goal||holdOn("str"))return null;var L=D.logs,ln=L.length,ky=TODAY+"|"+ln+"|"+(ln?L[ln-1].d+L[ln-1].id:"");if(NGC.k===ky&&NGC.D===D)return NGC.r;
  var from=addD(TODAY,-180),i0=ln;while(i0>0&&L[i0-1].d>=from)i0--;var per={};
  for(var i=i0;i<ln;i++){var l=L[i];if(!STR[l.id]||l.bl||l.cb||l.sim||!l.ex||l.d>TODAY)continue;var wk=blkStart(l.d);
    for(var q in l.ex){if(!own(l.ex,q))continue;var e=l.ex[q],pk=patKey(q.split("#")[0]);if(!own(PATK,pk)||!Array.isArray(e))continue;var sc=(+e[1]||0)*1000+(+e[0]||0),a=per[q]||(per[q]=[]),z=a[a.length-1];
      if(z&&z.wk===wk){if(sc>z.sc)z.sc=sc;}else a.push({wk:wk,d:l.d,sc:sc,bk:blkNo(l.d)});}}
  var best=null;Object.keys(per).forEach(function(q){var a=per[q];if(a.length<4||diff(a[a.length-1].d,TODAY)>21)return;
    var st=D.ex[q],k0=q.split("#")[0],hi=hiOf(k0);if(st&&!(st.w>0)&&hi!=null&&st.r>=hi)return;
    /* A-051 (M-1): after an accent change (new block) or a real pause (gap ≥ 14 days) the comparison starts anew: a value
       lowered on purpose there (new range, step back) becomes the new mark and is no standstill check. */
    var b=a[0].sc,lp=a[0].d,np=0,fr=0;for(var j=1;j<a.length;j++){var nw=a[j].bk!==a[j-1].bk||gapDays(a[j-1].d,a[j].d)>=14;
      if(a[j].sc>b){b=a[j].sc;lp=a[j].d;np=0;fr=0;}else if(a[j].sc<b&&(nw||fr)){b=a[j].sc;fr=nw?1:0;}else{np++;fr=0;}}
    var age=diff(lp,TODAY)-pausedIn(lp,TODAY);if(np<3||age<21)return;
    if(!best||np>best.np||(np===best.np&&lp<best.lp))best={q:q,n:st&&st.n||q,p:PATK[patKey(k0)],np:np,lp:lp,age:age};});
  if(best)best.pm=best.np>=6&&best.age>=42?"v":(loadHigh()?"e":"s");
  NGC={k:ky,D:D,r:best};return best;}
function goalKg(rx){var m=0;[D.ex,D.pr].forEach(function(o){Object.keys(o||{}).forEach(function(k){var e=o[k];if(e&&e.n&&rx.test(e.n)&&+e.w>m)m=+e.w;});});return m;}
function goalCur(k){var G=GOALS[k];if(!G)return 0;
  if(G.p)return +D.profile[G.p]||0;
  if(G.g==="k")return goalKg(G.rx);
  if(G.g==="d")return +((D.pr["run:long"]||{}).km)||0;
  return +((D.pr["run:t"+G.km]||{}).min)||0;}
function goalDef(k){var G=GOALS[k],c=goalCur(k);if(!G)return 0;
  if(k==="mu")return c>=1?c+1:1;
  if(k==="hs")return c>=10?c+10:10;
  if(k==="ls")return c>=10?c+5:10;
  if(k==="fl")return Math.min(4,Math.max(1,c+1));
  if(k==="pl")return Math.min(4,Math.max(1,c+1));
  if(k==="pull")return c<1?1:c+5;
  if(k==="dips")return c<1?5:c+5;
  if(k==="push")return c+10;
  if(G.g==="k")return c?Math.max(r25(c*1.1),c+2.5):20;
  if(G.g==="d")return G.km;
  return c?Math.floor(c*0.95):(G.km===5?30:60);}
function goalLow(k){return GOALS[k]&&GOALS[k].g==="t";}
function goalMet(g){var c=goalCur(g.k);return goalLow(g.k)?(c>0&&c<=g.v):c>=g.v;}
function goalName(g){var G=GOALS[g.k];if(!G)return "";if(G.g==="t")return G.n+" "+fmtKg(g.v)+" min";if(G.g==="d")return G.n;
  if(G.g==="r")return G.n+" × "+g.v;if(G.g==="k")return G.n+" "+fmtKg(g.v)+" kg";if(G.u==="stage")return G.n+": "+(G.p==="flSt"?FLN:PLN)[g.v];
  if(G.u==="s")return G.n+" "+g.v+" s";return G.n+(g.v>1?" × "+g.v:"");}
/* Milestones: skills follow their own ladder, numbers rise in even steps from the value when the goal was set. */
function goalSteps(g){var G=GOALS[g.k],p=D.profile,out=[];if(!G)return out;
  function st(c,v,l,lo){out.push({c:c,v:v,l:l,lo:!!lo,ok:lo?(c>0&&c<=v):c>=v});}
  if(g.k==="mu"){st(p.pull,8,"pull-ups");st(p.expl,5,"explosive pull-ups");st(p.negmu,3,"negative muscle-ups");st(p.mu,g.v,g.v>1?"muscle-ups":"muscle-up");}
  else if(g.k==="hs"){st(p.hsw,30,"s chest-to-wall");st(p.hsw,60,"s chest-to-wall");if(g.v>5)st(p.hsf,5,"s freestanding");st(p.hsf,g.v,"s freestanding");}
  else if(g.k==="ls"){st(p.tuck,15,"s tuck L-sit");if(g.v>5)st(p.lsit,5,"s L-sit");st(p.lsit,g.v,"s L-sit");}
  else if(G.u==="stage"){var N=G.p==="flSt"?FLN:PLN;for(var i=1;i<=g.v;i++)out.push({c:p[G.p]||0,v:i,l:N[i],ok:(p[G.p]||0)>=i,stage:1});}
  else{var c=goalCur(g.k),b=+g.b||0,lo=goalLow(g.k),n=G.g==="d"?5:4,seen={};
    for(var j=1;j<=n;j++){var v=G.g==="d"?Math.round(G.km*j/n*10)/10:(lo?(b?b-(b-g.v)*j/n:g.v):b+(g.v-b)*j/n);
      v=G.g==="k"?r25(v):(G.g==="t"?Math.round(v*2)/2:(G.g==="d"?v:Math.round(v)));if(j===n)v=g.v;
      if(seen[v]||(!lo&&G.g!=="d"&&v<=b&&j<n))continue;seen[v]=1;st(c,v,G.u==="reps"?G.n.toLowerCase():G.u,lo);}}
  return out;}
function goalPos(g){var s=goalSteps(g),i=0;while(i<s.length&&s[i].ok)i++;return {s:s,done:i,cur:s[Math.min(i,s.length-1)]};}
function goalVal(x){return x.stage?(x.ok?"done":"next "+x.l):(x.lo?(x.c?fmtKg(x.c):"–")+" / "+fmtKg(x.v)+" min":fmtKg(Math.round(x.c*10)/10)+"/"+fmtKg(x.v)+" "+x.l);}
function goalLine(){var g=D.goal;if(!g||!GOALS[g.k])return "";var q=goalPos(g),n=q.s.length,c=q.cur;
  var tail=c.stage?(c.ok?"stage reached":"next "+c.l):goalVal(c);
  var tr=gTrend();return esc(W("goal"))+': '+esc(goalName(g))+' · step '+Math.min(n,q.done+1)+' of '+n+' · '+esc(tail)+(tr?' · '+tr:'');}
function setGoal(k){D._gmsg="";D.goalNext=[];if(k==="none"||!k){D.goal=null;return;}
  if(k==="legs")k=emph()==="glutes"?"ht":"sq";if(!GOALS[k])return;
  var G=GOALS[k],c=goalCur(k);D.goal={k:k,v:goalDef(k),b:c,s:TODAY,h:[[TODAY,c]]};if(G.g==="k"&&!c)D.goal.nb=1;D.goal.st=goalPos(D.goal).done;D.goal.s0=D.goal.st;
  if(G.sk&&!D.skills[G.sk]){D.skills[G.sk]=true;D._gmsg=SKN[G.sk]+" was added to your skills.";}}
/* After every log: record a new check value, toast a new milestone, archive a reached goal (passive, no extra tap). */
/* P-5 plateau at the goal value, A-035 (H-2) definition: a check is only a session in which the goal value is measurable:
   the Skill Trial or the test day (skill and rep goals), the goal anchor logged at the top of its range (rep and kg goals),
   for run goals a run as before. Logged past days (bl), comeback sessions and other logs are no check; at most 1 check per
   training week (weeks from D.start, g.cw). 3 checks without beating the best value so far, and at the earliest 3 weeks
   after the goal was set or last moved (g.lp, paused days not counted) → exactly one measure: load high → easy week; load
   normal → +2 sets per week for the goal pattern for 3 weeks; progress inside that boost extends it once, to at most 6 weeks
   in all (pk), never for good. The swap advice comes at 6 checks and at the earliest 6 weeks without progress. Passive: one
   line on the Today page. */
function goalBest(g){var v=(g.h||[]).map(function(x){return x[1];}).concat([g.b||0]);
  if(goalLow(g.k)){v=v.filter(function(x){return x>0;});return v.length?Math.min.apply(null,v):Infinity;}return Math.max.apply(null,v);}
/* A-056 b: a run goal is checked only where its value is measurable: the long run for a distance goal, a run at least as
   long as the goal distance for a time goal. Hold running (no check at all) and the hold season (distance lowered on
   purpose, A-044) are no checks, like a planned lower target (A-051). */
function runCheck(g,lg){if(!isRun(lg)||runPh(lg.d||TODAY)==="hold")return false;var G=GOALS[g.k];return G.g==="d"?lg.id==="RH":(+lg.km||0)>=G.km;}
function goalIsCheck(g,lg){if(!lg||lg.bl||lg.sim||lg.cb)return false;var t=GOALS[g.k].g;if("srk".indexOf(t)<0)return runCheck(g,lg);
  if(t!=="k"&&(lg.id==="CH"||lg.id==="TE"))return true;if(t==="s"||!GANCH[g.k])return false;
  var a=GANCH[g.k](),hit=false;Object.keys(lg.ex||{}).forEach(function(q){var e=lg.ex[q];if(patKey(q.split("#")[0])===a.k&&Array.isArray(e)&&+e[0]>=a.hi)hit=true;});return hit;}
/* Plateau age: days since the goal was set or last moved forward, paused days not counted. */
/* A-045 (L7 part 2): hold mode per area (strength, running, skills), off by default under Extras. About a third fewer sets
   or kilometres with the same load and intensity: a third to a ninth of the building volume kept strength and size over
   32 weeks [Q56]; volume may drop when intensity is kept [Q57]. No standstill step back, no plateau line, no ladder offers,
   no level-up toast. */
function holdOn(a){return !!(D.hold&&D.hold[a]===true);}
function goalArea(){return gRun()?"run":gSkill()?"sk":"str";}
function holdSk(s){if(!holdOn("sk"))return;s.blocks.forEach(function(b){if(!(b.skill||b.hsb))return;if(b.rounds)b.rounds=[Math.max(2,Math.round(b.rounds[0]*2/3)),Math.max(2,Math.round(b.rounds[1]*2/3))];
  b.items=b.items.map(function(it){var n=parseInt(String(it.sets),10);if(it.f||it.iso||it.test||isNaN(n)||n<=2)return it;var x=Object.assign({},it);x.sets=Math.max(2,Math.round(n*2/3));return x;});b.hold=1;});}
function plAge(g){var d=g.lp&&g.lp>g.s?g.lp:g.s;return diff(d,TODAY)-pausedIn(d,TODAY);}
function loadHigh(){var ls=loadStat();return (ls.n>=2&&ls.avg>0&&ls.cur>1.5*ls.avg)||hist(addD(TODAY,1)).lim7>=2;}
function plStep(g,c,best){/* progress is measured against the value at the last check (g.ck), so a value that moved up through training logs
     in between still counts as progress at the next check */var ref=g.ck!=null?g.ck:(+g.b||0),up=goalLow(g.k)?(c>0&&(!ref||c<ref)):c>ref;
  if(c>0||!goalLow(g.k))g.ck=goalLow(g.k)?(ref?Math.min(ref,c):c):Math.max(ref,c);
  if(up){if(g.pz&&pzAge(g)<21)g.pk=1;g.np=0;g.lp=TODAY;delete g.pm;return;}
  g.np=Math.min(99,(g.np||0)+1);
  if(!g.pm&&g.np>=3&&plAge(g)>=21){if(loadHigh())g.pm="e";else{g.pm="s";g.pz=TODAY;delete g.pk;}}
  else if(g.pm&&g.pm!=="v"&&g.np>=6&&plAge(g)>=42)g.pm="v";}
function platHTML(){var g=D.goal;if(g?holdOn(goalArea()):holdOn("str"))return "";if(!g){var ng=plNoGoal();if(!ng)return "";
    var tn=ng.pm==="e"?"Take an easy week first: More → "+W("easy")+".":(ng.pm==="s"?"Its movement gets 2 extra sets a week for the next 3 weeks.":"Swap the variation of "+ng.n+" for a while.");
    return '<p class="gplat" role="status"><b>'+esc(W("plat"))+'</b> · '+esc(ng.n)+': '+ng.np+' checks without progress. '+esc(tn)+'</p>';}
  if(!GOALS[g.k]||!(g.np>=3)||!g.pm)return "";
  var t=g.pm==="e"?"Take an easy week first: More → "+W("easy")+".":(g.pm==="s"?(goalPat()?"Your goal exercise gets 2 extra sets a week for 3 weeks.":(gRun()?"Your easy runs grow by about 10 % for the next 3 weeks, within your weekly limit.":"Add one more easy run a week for the next 3 weeks.")):(gRun()?"Change of form: your interval runs switch between short fast reps and longer brisk efforts for a while.":"Swap the variation of your goal exercise for a while."));
  return '<p class="gplat" role="status"><b>'+esc(W("plat"))+'</b> · '+g.np+' checks without progress. '+esc(t)+'</p>';}
function goalCheck(lg){var g=D.goal;if(!g||!GOALS[g.k])return "";var c=goalCur(g.k),h=g.h||(g.h=[]),m="",best=goalBest(g);
  /* A-035 (N-11): a kg goal set without any history takes its start value from the first logs, so the first log can never
     meet it at once; a target at or under that start moves up like a fresh goal would. */
  if(g.nb){if(!(c>0))return "";delete g.nb;g.b=c;g.ck=c;g.h=[[TODAY,c]];if(g.v<=c)g.v=Math.max(r25(c*1.1),c+2.5);g.st=goalPos(g).done;return "";}
  if(goalIsCheck(g,lg)&&!holdOn(goalArea())){var wk=blkStart(lg.d||TODAY);if(g.cw!==wk){g.cw=wk;plStep(g,c,best);}}
  if(!h.length||h[h.length-1][1]!==c){if(h.length&&h[h.length-1][0]===TODAY)h[h.length-1][1]=c;else h.push([TODAY,c]);if(h.length>12)h.splice(0,h.length-12);}
  if(goalMet(g)){(D.goalsDone=D.goalsDone||[]).push({k:g.k,v:g.v,d:TODAY,r:"f"});if(D.goalsDone.length>30)D.goalsDone.splice(0,D.goalsDone.length-30);D.goal=null;
    D.goalNext=goalNextOf(g);return W("gdone")+": "+goalName(g)+"."+(D.goalNext.length?" Your next goal is one tap on Today.":" Choose your next goal under More.");}
  var q=goalPos(g);if(q.done>(g.st||0)){m=W("gstep")+" "+q.done+" of "+q.s.length+": "+(q.s[q.done-1].stage?q.s[q.done-1].l:goalVal(q.s[q.done-1]))+".";}
  g.st=q.done;return m;}
function goalChips(list){var cur=D.goal?D.goal.k:"";return '<div class="chips">'+list.map(function(x){var k=x[0],on=k==="none"?!D.goal:(k==="legs"?(cur==="sq"||cur==="ht"):cur===k);
  return '<button type="button" class="chip'+(on?" on":"")+'" data-a="goal" data-k="'+k+'" aria-pressed="'+on+'">'+esc(x[1])+'</button>';}).join("")+'</div>';}
function goalInp(pre,k,v,d,attr){var G=GOALS[k],lab=G.u==="stage"?"Target stage":(G.g==="t"?"Target time (min)":"Target ("+G.u+")"),h='';
  if(G.g!=="d")h+='<label for="'+pre+'_gv">'+lab+'</label>'+(G.u==="stage"?'<select id="'+pre+'_gv"'+attr+'>'+(G.p==="flSt"?FLN:PLN).map(function(n,i){return i?'<option value="'+i+'"'+(v===i?" selected":"")+'>'+n+'</option>':'';}).join("")+'</select>'
    :'<input type="number" id="'+pre+'_gv" inputmode="decimal" min="0" step="'+(G.g==="k"?"2.5":(G.g==="r"||G.u==="reps"?"1":"0.5"))+'"'+attr+' value="'+v+'">');
  return '<div class="grid2">'+h+'<label for="'+pre+'_gd">Date (optional)</label><input type="date" id="'+pre+'_gd"'+attr.replace('"v"','"d"')+' min="'+addD(TODAY,1)+'" value="'+(d||"")+'"></div>';}
function goalAdjust(pre){var g=D.goal;if(!g||!GOALS[g.k])return "";return '<div class="gadj">'+goalInp(pre,g.k,g.v,g.d,' data-goal="v"')+'</div>';}
/* Onboarding step 2 keeps its one tap; More uses the goal card (goalMore). */
function goalHTML(pre){var g=D.goal,h=goalChips(GOALQ.concat([["none","No goal yet"]]));
  if(g&&GOALS[g.k])h+='<p class="muted" role="status">'+esc(goalName(g))+(g.d?' · by '+dLab(g.d):'')+'. '+(D._gmsg?esc(D._gmsg)+' ':'')+'</p><details class="tv"><summary>Adjust number or date</summary>'+goalAdjust(pre)+'</details>';
  return h;}
/* A-028: the goal as a card. Current step in plain words, progress of that step and one dot per step. */
var GPN=["Skill","Strength","Running"];
function gpLab(k){var G=GOALS[k];return G.g==="t"?G.km+" km time":G.n;}
function gStepTxt(x){return x.stage?x.l:fmtKg(x.v)+" "+(x.lo?"min":x.l);}
function gFrac(x){return x.stage?(x.ok?1:0):(x.lo?(x.c?Math.max(0,Math.min(1,x.v/x.c)):0):Math.max(0,Math.min(1,x.v?x.c/x.v:0)));}
function gNow(x){return x.stage?(x.ok?"✓":"next"):(x.lo&&!x.c?"–":fmtKg(Math.round((+x.c||0)*10)/10))+"/"+fmtKg(x.v)+(x.lo?" min":"");}
function gBar(f){return '<svg class="bt" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><rect class="b0" x="0" y="0" width="100" height="12" rx="6"/><rect class="b1" x="0" y="0" width="'+(Math.round(f*1000)/10)+'" height="12" rx="6"/></svg>';}
function gDots(q){return '<span class="gdots" aria-hidden="true">'+q.s.map(function(x,i){return '<i class="'+(x.ok?"ok":(i===q.done?"now":""))+'"></i>';}).join("")+'</span>';}
function goalSum(g){var q=goalPos(g),n=q.s.length,i=Math.min(n,q.done+1);return {q:q,n:n,c:q.cur,txt:"Step "+i+" of "+n+" · "+gStepTxt(q.cur)};}
function goalBody(g){var z=goalSum(g),tr=gTrend();
  return '<span class="gnow">'+esc(z.txt)+'</span><span class="gprog">'+gBar(gFrac(z.c))+'<b>'+esc(gNow(z.c))+'</b></span>'+gDots(z.q)+(g.d||tr?'<span class="muted gby">'+(g.d?'By '+dLab(g.d):'')+(g.d&&tr?' · ':'')+esc(tr)+'</span>':'');}
function goalCard(){var g=D.goal;if(!g||!GOALS[g.k])return "";
  return '<button type="button" class="gcard gline" data-tab="stand"><span class="gtop"><span class="eyebrow">'+esc(W("goal"))+'</span><span class="muted">Details →</span></span><b class="gname">'+esc(goalName(g))+'</b>'+goalBody(g)+'</button>';}
function goalPick(gp){var h='<div class="gpick" role="group" aria-label="Choose a goal">';
  if(gp.c==null){h+='<p class="lab">Step 1 of 2 · What kind of goal?</p><div class="chips">'+GPN.map(function(n,i){return '<button type="button" class="chip" data-a="gpc" data-k="'+i+'">'+n+'</button>';}).join("")+'</div><div class="row"><button type="button" class="b" data-a="gpx">Cancel</button></div>';}
  else{h+='<p class="lab">Step 2 of 2 · '+GPN[gp.c]+' <button type="button" class="lnk" data-a="gpback">Change kind</button></p><div class="chips">'+GOALG[gp.c][1].map(function(k){var on=gp.k===k;return '<button type="button" class="chip'+(on?" on":"")+'" data-a="gpk" data-k="'+k+'" aria-pressed="'+on+'">'+esc(gpLab(k))+'</button>';}).join("")+'</div>';
    if(gp.k)h+='<p class="muted">'+esc(goalName({k:gp.k,v:gp.v}))+'</p>'+goalInp("gp",gp.k,gp.v,"","");
    h+='<div class="row"><button type="button" class="b red" data-a="gpsave"'+(gp.k?'':' disabled')+'>Save</button><button type="button" class="b" data-a="gpx">Cancel</button></div>';}
  return h+'</div>';}
function goalMore(){var g=D.goal,gp=D._gp,h='<div class="sec gsec"><h3>'+esc(W("goal"))+'</h3>',a=D.goalsDone||[];
  if(gp)h+=goalPick(gp);
  else if(g&&GOALS[g.k]){var op=!!D._gadj;h+='<div class="gcard gm"><b class="gname">'+esc(goalName(g))+'</b>'+goalBody(g)+'</div>'+(D._gmsg?'<p class="muted" role="status">'+esc(D._gmsg)+'</p>':'')+
    '<div class="row gact"><button type="button" class="b sm" data-a="gadj" aria-expanded="'+op+'">Adjust</button><button type="button" class="b sm" data-a="gpopen">Change goal</button><button type="button" class="b sm" data-a="goalx">Remove goal</button></div>'+(op?goalAdjust("m"):'');}
  else h+='<div class="gempty"><p>Optional: set a goal and the plan works toward it.</p><button type="button" class="b red" data-a="gpopen">'+esc(W("gset"))+'</button></div>';
  if(a.length)h+='<details class="tv garchd"><summary>Past goals ('+a.length+')</summary>'+goalArch()+'</details>';
  return h+'</div>';}
function gpSave(){var gp=D._gp;if(!gp||!gp.k||!GOALS[gp.k])return;var G=GOALS[gp.k],ve=document.getElementById("gp_gv"),de=document.getElementById("gp_gd");
  setGoal(gp.k);var g=D.goal;if(!g)return;
  var v=ve?num(ve.value):null;if(v!==null&&v>0)g.v=G.u==="stage"?Math.max(1,Math.min(4,Math.round(v))):Math.min(999,v);
  var d=de?de.value:"";if(/^\d{4}-\d{2}-\d{2}$/.test(d)&&dOK(d)&&d>TODAY)g.d=d;
  g.st=goalPos(g).done;g.s0=g.st;D._gp=null;D._gadj=false;}
function goalArch(){var a=D.goalsDone||[];if(!a.length)return "";
  return '<ul class="garch">'+a.slice().reverse().slice(0,8).map(function(x){return '<li><b>'+esc(x.r==="f"?W("gdone"):"Ended")+'</b> · '+esc(goalName(x))+' · '+dLabY(x.d)+'</li>';}).join("")+'</ul>';}
/* ===== Goals II (P-2): the active goal steers selection, content and the date. Everything is gated on D.goal, so
   without a goal the plan is exactly the same as before. ===== */
function gKey(t){var g=D.goal;return g&&GOALS[g.k]&&(!t||t.indexOf(GOALS[g.k].g)>=0)?g.k:"";}
function gSkill(){return gKey("s");}
function gStr(){return gKey("rk");}
function gRun(){return gKey("dt");}
function gDays(s){var g=D.goal;return g&&g.d&&GOALS[g.k]?diff(s||TODAY,g.d):null;}
/* Taper: the last 7 days before the goal date (volume about −40–60 %, same intensity); the date itself is the test day. */
function gTaper(s){var x=gDays(s);return x!==null&&x>=1&&x<=7;}
/* A deload week within the last 10 days before the date is replaced by the taper. */
function gNear(s){var x=gDays(s);return x!==null&&x>=0&&x<=10;}
/* Feasibility (passive): the trend of the last 3 check values, carried forward to the date. */
function gTrend(){var g=D.goal;if(!g||!g.d||!g.h||g.h.length<3||goalMet(g))return "";var h=g.h.slice(-3),d0=h[0][0],t=diff(d0,h[2][0]);if(t<=0)return "";
  var sl=(h[2][1]-h[0][1])/t,pr=h[2][1]+sl*Math.max(0,diff(h[2][0],g.d));return (goalLow(g.k)?pr<=g.v:pr>=g.v)?"on course":"tight";}
/* Goal anchor for strength goals: early in the session (fresh), never trimmed by design(); upper-body goals ride on Pull & push / Volume
   day (KA/KB) and home strength, leg goals on Legs & full body (KC), home strength and every session that carries a leg block. */
var GANCH={
  pull:function(){return P("gl_pull",3,8,"reps","Full hang, chin over the bar, 1–2 reps in reserve",["Clean pull-ups|k","Band-assisted pull-ups|bk","Negative pull-ups, 5 s down|k"],"more reps, then a weight vest","4",[1,0]);},
  dips:function(){return P("gl_dip",4,10,"reps","Shoulders down, chest up, 1–2 reps in reserve",["Parallel bar dips","Dips between two chairs|s","Bench dips, feet on the floor|s"],"more reps, then a weight belt","4",[2,0]);},
  push:function(){return P("gl_push",8,20,"reps","Body in one line, chest to the floor",["Push-ups","Incline push-ups on a chair|s","Knee push-ups"],"more reps, then slower","4",[1,0]);},
  sq:function(){return P("gl_sq",5,8,"reps","Full depth, neutral back, 1–2 reps in reserve",["Barbell back squat|g|w","Goblet squat|d|w","Bulgarian split squat, foot on a chair|s"],"more weight","4");},
  ht:function(){return P("gl_ht",6,10,"reps","Chin tucked, squeeze the glutes 2 s at the top",["Barbell hip thrust|g|w","Single-leg hip thrust, shoulders on a chair|s","Single-leg glute bridge"],"more weight","4");},
  rdl:function(){return P("gl_rdl",6,10,"reps","Hips back, back long, bar close to the legs",["Romanian deadlift|g|w","Single-leg Romanian deadlift|d|w","Good mornings, hands behind head"],"more weight","4");}};
var GUP={pull:1,dips:1,push:1};
/* A-061 (I-52): the test session (TE) never carries a goal anchor – upper-body goals ride on KA/KB/HO/CH (KC), leg goals on
   KC/HO/CH and sessions with a leg or emphasis block, and TE has none (warm-up, tests, flush, cool-down only). So goal
   anchor and test cannot meet there; should they ever, planDedup merges them like in the Skill Trial (t70 c). */
/* Upper-body sessions so far in this training week (weeks from D.start, like hist().legW). A-024: the Skill Trial no longer
   stands in for Legs & full body (KC), so an upper-body goal also rides on Legs & full body (KC) while the week has fewer than 2 of them. */
function upWeek(s){var w0=addD(D.start,7*Math.floor(Math.max(0,diff(D.start,s))/7));return D.logs.filter(function(l){return l.d>=w0&&l.d<s&&{KA:1,KB:1,HO:1,CH:1}[l.id];}).length;}
function goalBlock(id,out){var k=gStr();if(!k)return;var up=GUP[k],ok=up?({KA:1,KB:1,HO:1,CH:1}[id]||(id==="KC"&&upWeek(TODAY)<2)):({KC:1,HO:1,CH:1}[id]||out.some(function(b){return b.legs||b.lowb;}));if(!ok)return;
  var it=GANCH[k]();it.gx=1;var v=curVar(it,LOC()),nm=v>=0?it.opts[v].n:"";
  /* A-032: a leg goal anchor rides on every session with leg work; Legs & full body (KC) (the leg day) keeps its 4 sets, the others 3. */
  if(!up&&id!=="KC")it.sets="3";
  out.forEach(function(b){if(b.warm||b.cool)return;b.items=b.items.filter(function(x){if(x.f||x.test||x.iso)return true;var w=curVar(x,LOC());return !(w>=0&&x.opts[w].n===nm);});});
  /* A leg goal is leg work itself: the compact leg block gives up its exercise for the same movement (the block still counts). */
  /* A-032 (M-3): also the main leg block of Legs & full body (KC), so the goal anchor is not doubled by a second exercise of its pattern. */
  if(!up){var gg=kitGroup(it);out.forEach(function(b){if(!(b.legs||(id==="KC"&&b.name==="Legs"))||b.items.length<2)return;var j=-1;b.items.forEach(function(x,i){if(j<0&&!x.f&&kitGroup(x)===gg)j=i;});if(j>=0)b.items.splice(j,1);});}
  for(var j=out.length-1;j>=0;j--)if(!out[j].items.length)out.splice(j,1);
  var at=out.length&&out[0].warm?1:0;out.splice(at,0,{name:W("goal")+": "+GOALS[k].n,info:"Fresh and early in the session · 2–3 min rest",p:1,rest:150,gx:1,items:[it]});}
/* On the goal date: the test. Runs: the run itself; skills and strength: the Skill Trial (home: home strength). */
/* A-027: a goal test the pain table or a comeback week blocks is postponed (goalTick moves the date to tomorrow). */
function goalBlocked(s){if(cbInfo(s).noTest)return true;return gRun()?(painU("rgoal")||painRun()):(painU("test")||gymGoalT());}
/* A-092: only the goal whose own test lacks its gear waits (a pull-up goal without a bar); every other goal is checked */
var GOALTF={mu:"mu",hs:"hs",ls:"ls",pull:"pull",dips:"dips",push:"push"};
function gymGoalT(){var g=D.goal,f=g&&own(GOALTF,g.k)?GOALTF[g.k]:"";return !!f&&gymTestT("CH").indexOf(f)>=0;}
function goalDay(s,td){var g=D.goal;if(!g||g.d!==s||!GOALS[g.k]||goalBlocked(s))return null;
  if(gRun()){if(td.some(isRun))return null;return {btn:"run",id:"RH",why:"Goal day: "+goalName(g)+". Today is the test."};}
  if(td.some(function(l){return STR[l.id];}))return null;return {btn:"train",id:"CH",why:"Goal day: "+goalName(g)+". Today is the test."};}
/* After the date without reaching it: archived as "ended", no penalty, the next goal is suggested once. */
function goalTick(){var g=D.goal;if(!g||!g.d||WK.sim)return;if(g.d<=TODAY&&goalBlocked(TODAY)){g.d=addD(TODAY,1);save();return;}if(g.d>=TODAY)return;(D.goalsDone=D.goalsDone||[]).push({k:g.k,v:g.v,d:TODAY,r:"e"});if(D.goalsDone.length>30)D.goalsDone.splice(0,D.goalsDone.length-30);
  D.goal=null;D._toast=goalName(g)+": the date has passed. Your progress stays. Choose your next goal under More.";save();}
/* One-time focus hint: a run goal with the strength focus (one tap to Runner), a skill goal with the runner focus (note). */
function goalFocusHTML(){var g=D.goal;if(!g||g.fh)return "";
  if(gRun()&&D.focus==="str")return '<div class="favask" role="group" aria-label="Focus"><p>Your goal is a run, but your focus has no running. Switch focus to Runner? Without switching, the plan still keeps 2 runs a week.</p><div class="row"><button type="button" class="b red" data-a="goalfoc">Switch to Runner</button><button type="button" class="b" data-a="goalfh">Keep my focus</button></div></div>';
  if(gSkill()&&D.focus==="run")return '<div class="favask" role="group" aria-label="Focus"><p>Your goal is a skill and your focus is running. Skill work stays short and frequent; running keeps its priority.</p><div class="row"><button type="button" class="b" data-a="goalfh">Understood</button></div></div>';
  return "";}
/* Status page: milestone ladder as SVG bars (CSP-safe) and the check values as a line. */
function goalLadder(){var g=D.goal;if(!g||!GOALS[g.k])return "";var q=goalPos(g),G=GOALS[g.k],s0=g.s0!=null?g.s0:(G.u==="stage"?Math.max(0,+g.b||0):0),h='';
  h+='<div class="sec"><h3>'+esc(W("goal"))+': '+esc(goalName(g))+'</h3>'+(g.d?'<p class="muted">By '+dLab(g.d)+(gTrend()?' · '+gTrend():'')+(gTaper()?' · lighter week before the date':'')+'</p>':'')+'<ol class="gl">';
  q.s.forEach(function(x,i){var now=!x.ok&&i===q.done,pre=x.ok&&i<s0;
    h+='<li class="'+(x.ok?"ok":(now?"now":"next"))+'"><i class="gn" aria-hidden="true">'+(i+1)+'</i><span>'+(x.ok?"✓ ":"")+esc(gStepTxt(x))+(pre?' <em class="gpre">already reached</em>':'')+(now?' <em class="gpre">current step</em>':'')+'</span>'+gBar(gFrac(x))+'<b>'+esc(x.stage?(x.ok?"✓":""):(x.c?fmtKg(Math.round(x.c*10)/10):"–"))+'</b><span class="vh">'+(x.ok?"done":(now?"current":"later"))+'</span></li>';});
  h+='</ol>';var pts=(g.h||[]).map(function(p){return {y:p[1],l:dLab(p[0]),t:dLab(p[0])+": "+fmtKg(p[1])};});
  if(pts.length>=2)h+=lineChart(pts,"",W("goal")+" check values",goalLow(g.k));
  return h+'</div>';}
function vOnb(){
  var st=D.obStep||0,T=["Welcome","Choose your path","Your numbers","Equipment & training days"],h='',sk=D.skills;
  h+='<section class="dlg" role="dialog" aria-modal="true" aria-labelledby="dlgt"><div class="dlgh"><span class="eyebrow">'+W("oath")+' · step '+(st+1)+' of 4</span><h2 id="dlgt" tabindex="-1">'+T[st]+'</h2><div class="steps" aria-hidden="true">'+[0,1,2,3].map(function(i){return '<i class="'+(i<=st?"on":"")+'"></i>';}).join("")+'</div></div><div class="dlgb">';
  if(st===0){
    h+='<p>'+esc(W("welcome"))+'</p>'+themeHTML("o")+
      '<fieldset class="fs"><legend>Have a backup?</legend><p class="muted">Coming from another phone or browser? Restore your backup and you are done. New here? Just tap Next.</p><label class="b filebtn2" for="bkin">Restore from backup file</label><input type="file" id="bkin" class="vh" accept=".json,application/json" data-a="bkin"><details class="tv"><summary>Paste backup text instead</summary><textarea id="obbk" aria-label="Backup text" placeholder="Paste your backup text here"></textarea><button type="button" class="b" data-a="obimp">Restore from text</button></details>'+(D._msg?'<p class="warn" role="alert">'+esc(D._msg)+'</p>':'')+'</fieldset>';
  }
  if(st===1){
    h+='<p>'+esc(W("obhi"))+' First: where do you start, and what do you want to work on? Everything can be changed later under “More”.</p>';
    h+='<fieldset class="fs"><legend>Where do you start?</legend>'+Object.keys(STARTP).map(function(k){var x=STARTP[k];return '<label class="optc"><input type="radio" name="o_start" value="'+k+'" data-a="startp"'+(D.startP===k?" checked":"")+'><span><b>'+x[0]+'</b><span class="muted">'+x[1]+'</span></span></label>';}).join("")+'</fieldset>';
    h+='<fieldset class="fs"><legend>Your goal (optional)</legend><p class="muted">One tap is enough. The plan shows your progress; number and date can be adjusted, nothing has to be.</p>'+goalHTML("o",false)+'</fieldset>';
    h+=focusHTML("o",1)+emphHTML("o")+'<details class="tv obsk"'+(selSk().length?" open":"")+'><summary>Skills <span class="muted">· optional</span></summary>'+skillsHTML("o")+'</details><p class="muted">Favourite exercises: star them later under More → Emphasis & favourites, or with ☆ during training.</p>';
  }
  if(st===2){
    var rep=[["push","Push-ups (knees count too)"],["pull","Clean pull-ups"],["dips","Dips"]],hold=[["hang","Hanging from a bar (seconds)"]];
    if(sk.mu){rep.push(["expl","Explosive chest-to-bar pull-ups"]);rep.push(["mu","Clean muscle-ups"]);}
    if(sk.hs){rep.push(["pike","Pike push-ups"]);hold.push(["hsw","Handstand, chest to wall"]);hold.push(["hsf","Freestanding handstand"]);}
    if(sk.ls){hold.push(["tuck","Tuck L-sit"]);hold.push(["lsit","Straight-leg L-sit"]);}
    h+='<p>Rough numbers are fine. Your starting point already filled them in, adjust if you know better. Can’t do something yet? Leave it at 0: that is where most people begin, and the app picks easier variations for you.</p>'+
      '<h3>Reps</h3>'+profGrid(rep,"o_")+'<h3>Holds · seconds</h3>'+profGrid(hold,"o_")+
      '<p class="muted" id="lvlnote" role="status">'+lvlNote()+'</p>';
  }
  if(st===3) h+='<p>Almost done. Do you have a fixed kickboxing class, and what do you have at home?</p><h3>Kickboxing days</h3>'+kickSel("o_kick")+
    '<h3>At home</h3><p class="muted">The yoga mat is always there.</p>'+Object.keys(EQ).map(function(k){return '<label class="chk"><input type="checkbox" data-a="eq" data-k="'+k+'"'+(D.home[k]?" checked":"")+'>'+EQ[k]+'</label>';}).join("")+
    '<div class="sum"><b>'+W("crusade")+'</b><span>'+FOC.filter(function(x){return x[0]===D.focus;})[0][1]+' · emphasis '+EMPH.filter(function(x){return x[0]===emph();})[0][1]+(selSk().length?' · '+["hs","mu","ls","fl","pl"].filter(function(k){return D.skills[k];}).map(function(k){return SKN[k];}).join(", "):'')+(D.goal&&GOALS[D.goal.k]?' · '+esc(goalName(D.goal)):'')+'</span></div>';
  h+='</div><div class="dlgf">'+(st>0?'<button type="button" class="b" data-a="obback">Back</button>':'<span></span>')+(st<3?'<button type="button" class="b red" data-a="obnext">Next</button>':'<button type="button" class="b red" data-a="onb">'+W("begin")+'</button>')+'</div></section>';
  return h;
}
function vStart(){
  var dy=day(),r=recAll(TODAY,dy.noKick),td=onDay(TODAY),h="";
  function was(f){return td.some(f);}
  var dn={morgen:was(function(l){return l.id==="MO";}),train:was(function(l){return GYM.indexOf(l.id)>=0||HOME.indexOf(l.id)>=0||l.id==="EX";}),run:was(isRun),kick:was(function(l){return l.id==="KI";})};
  goalTick();pauseTick();
  if(D.pause){var pz=D.pause;h+=pauseOn(TODAY)?'<div class="pausecard" role="group" aria-label="'+esc(W("paused"))+'"><p><b>'+esc(W("paused"))+'</b> <span class="muted">since '+WDN[pd(pz.from).getDay()]+' '+dLabY(pz.from)+(pz.to?' · until '+WDN[pd(pz.to).getDay()]+' '+dLabY(pz.to):'')+(pz.why==="ill"?' · ill':'')+'</span></p><p class="muted">No plan and no lost streak while it lasts; the cycle waits. Your next logged session ends it too.</p><button type="button" class="b red" data-a="resume">'+esc(W("resume"))+'</button></div>'
    :'<p class="note">'+esc(W("paused"))+' from '+WDN[pd(pz.from).getDay()]+' '+dLabY(pz.from)+'. <button type="button" class="lnk" data-a="resume">Cancel</button></p>';}
  if(D._fin){var fz=D._fin;h+='<div class="fincard" role="status"><span class="eyebrow">Logged</span><b>'+esc(fz.n)+'</b><span>'+(fz.min?'≈ '+fz.min+' min · ':'')+fz.sets+' set'+(fz.sets===1?'':'s')+'</span>'+(fz.pr&&fz.pr.length&&String(D._toast||"").indexOf(W("newrec"))<0?'<span class="gold">'+esc(W("newrec")+fz.pr.join(" · "))+'</span>':'')+'</div>';D._fin=null;}
  if(D._toast){h+='<div class="toast" role="status">'+esc(D._toast)+'</div>';D._toast="";}
  h+=goalFocusHTML();
  if(tired3())h+='<div class="favask tired3" role="group" aria-label="'+esc(W("easy"))+'"><p>Tired three times in 7 days. An easy week could help: lighter sessions, then a test. Your call.</p><div class="row"><button type="button" class="b" data-a="easy">'+esc(W("easy"))+'</button></div></div>';
  h+=loveFinHTML();
  if(D.favQ&&D.favQ.length){var fq=D.favQ[0];h+='<div class="favask" role="group" aria-label="Keep as favourite"><p>You added <b>'+esc(fq)+'</b> today. Keep it as a favourite? Then it joins every strength session.</p><div class="row"><button type="button" class="b red" data-a="favkeep">★ Keep as favourite</button><button type="button" class="b" data-a="favnot">No, today only</button></div></div>';}
  if(!D.seenFav&&D.logs.length) h+='<button type="button" class="warn wbtn" data-tab="favs" data-from="start">New: pick a strength emphasis (legs & glutes, glutes, upper body, core) and star your favourite exercises →</button>';
  else if(!D.seenFocus) h+='<button type="button" class="warn wbtn" data-tab="mehr">New: choose your doctrine. Focus on running, strength or balanced, plus your skills →</button>';

  var bd=bkDue();
  if(bd) h+='<button type="button" class="bkrem" data-a="bkfile" id="bkrem"><b>'+esc(W("bkrem"))+'</b><span class="muted">'+(bd.none?'No backup yet · '+bd.n+' entries live only on this device.':'Last backup '+(bd.d===0?'today':(bd.d===1?'yesterday':bd.d+' days ago'))+(bd.n?' · '+bd.n+' new entr'+(bd.n===1?'y':'ies'):'')+'.')+' Tap to save a backup file.</span></button>';
  function big(tab,title,sub){var rec=r.btn===tab&&!dn[tab],nid=tab=="train"&&r.id!=="RS"?trainId(dy).id:r.id;
    return '<button type="button" class="big'+(dn[tab]?" done":(rec?" rec":""))+'" data-tab="'+tab+'"><span class="bt"><b>'+title+'</b>'+(dn[tab]?'<i class="tag ok">Done</i>':(rec?'<i class="tag">Recommended</i>':''))+'</span><span>'+(dn[tab]?esc(doneSub(tab)):(rec?'<span class="rn">'+esc(shortN(nid))+'</span>'+esc(recDur(nid)):esc(sub)))+'</span></button>';}
  h+=goalCard();h+=goalNextHTML();h+=platHTML();
  if(D.logs.length){var xp0=xpTotal(),st0=streaks();h+='<button type="button" class="rkline lnk" data-tab="stand"><span><b>'+esc(rankLabel(xp0))+'</b> · '+xp0+' XP</span><span>'+(st0.day.now>1?st0.day.now+'-day streak · ':'')+'Stats →</span></button>';}/* A-054 (N-1/N-2): the rank with its stage, the line wraps at 390 px */
  h+=loveCard();
  if(TH().notes){var nt=TH().notes;h+='<p class="quote"><span aria-hidden="true">'+({templar:"✠",sanguine:"✦",sisters:"⚜",slaanesh:"✧",nurgle:"☣",love:"♥",plain:"•"}[thKey()]||"•")+'</span> '+esc((thKey()==='love'?nt[Math.floor(pd(TODAY).getTime()/864e5)%nt.length]:pickNR(nt,Math.floor(pd(TODAY).getTime()/864e5),thKey().length)))+'</p>';}
  h+='<h2 class="q">'+W("orders")+'</h2>';
  h+=big("morgen","Morning routine","Home, on the mat · 7 or 15 min");
  h+=big("train","Training","Gym or home");
  if(r.i80&&!dn.train&&r.btn==="train")h+='<p class="muted i80n">'+esc(r.why)+'</p>';/* A-088 (I-80): the reason for the leg day on Today */
  h+=exBtn(dy);var gyc=gymChip();if(gyc)h+='<div class="chips gyrow">'+gyc+'</div>'+gymPick();
  h+=tgHTML(dy);
  var rro=!dn.run&&r.btn!=="run"&&runRec().opt;
  if(rro) h+='<button type="button" class="big also" data-a="xrun"><span class="bt"><b>Running</b><i class="tag dim">Also possible</i></span><span>Easy run, optional · '+(dn.train?'after your training':'strength day')+'</span></button>';
  else h+=big("run","Running",D.focus==="str"?"Not in the plan · log it anyway":"Easy, intervals or hard "+fmtKg(D.runKm)+" km");
  if(!rro&&!dn.run&&!(r.btn==="run"&&r.id==="RE")) h+='<button type="button" class="lnk ctr xrun" data-a="xrun">'+esc(W("xrun"))+' <span class="muted">· extra and relaxed, '+(dn.train?'after your training':'also on a training day')+'</span></button>';
  /* A-047: the class link speaks of kickboxing only with kickboxing days (then the kickboxing card stands here); without them
     it asks for another class or activity and needs "Other activity" switched on (it replaces the "+ Other activity" link). */
  var oaL=D.opt&&D.opt.oa,kdy=D.kickDays.length||dn.kick;
  if(kdy) h+=big("kick","Kickboxing","Log it, with mobility before and after");
  else if(oaL) h+='<p class="ctr"><button type="button" class="lnk oalnk" data-tab="other">Did another class or activity? Log it →</button></p>';
  if(r.btn==="kick"&&!dn.kick){var alt=recAll(TODAY,true);h+='<button type="button" class="'+(r.pain?'b wide':'lnk ctr')+'" data-a="nokick">'+(r.pain?'Skip kickboxing today. Instead: ':'No kickboxing today? Then: ')+esc(NAMES[alt.id])+'</button>';}
  if(dy.noKick&&isKick(TODAY)&&!dn.kick) h+='<button type="button" class="lnk ctr" data-a="nokick">Kickboxing after all</button>';
  if(oaL&&kdy) h+='<p class="ctr"><button type="button" class="lnk oalnk" data-tab="other">+ '+esc(W("oa"))+' <span class="muted">· hiking, dancing, cycling …</span></button></p>';
  if(D.logs.length) h+='<p class="ctr"><button type="button" class="lnk" data-a="blopen">Missed logging a day? '+esc(W("backlog"))+' →</button></p>';
  h+=weekHTML();
  return h;
}
/* A-029 (U2/U19): cards name the session and its length once; a done card says what was done. */
function shortN(id){return String(NAMES[id]||id).split(":")[0];}
function recDur(id){var m=0;try{if(STR[id]||id==="SK"||id==="HK"||id==="RS"||id==="DL"||id==="TE"){m=S(id,ctx(TODAY)).min;}else if(id==="RE"||id==="RH"||id==="RI")return " · "+runInfo(id).h;}catch(x){m=0;}return m?" · ≈ "+m+" min":"";}
function doneSub(tab){var f={morgen:function(l){return l.id==="MO";},train:function(l){return GYM.indexOf(l.id)>=0||HOME.indexOf(l.id)>=0||l.id==="EX";},run:isRun,kick:function(l){return l.id==="KI";}}[tab],l=onDay(TODAY).filter(f).pop();if(!l)return "";
  if(tab==="morgen")return shortN(l.id)+(l.m&&l.m.length>1?" · full":" · short");
  if(tab==="run")return shortN(l.id)+(l.km?" · "+fmtKg(l.km)+" km":"")+(l.min?" · "+mss(l.min):"");
  return shortN(l.id)+" · "+Math.round(logMin(l))+" min";}
/* Week preview (A-015): a forecast of the next 7 days, assuming every recommended session is done as planned.
   It runs on a deep copy of the state (D and TODAY are swapped and always restored); nothing is saved or logged. */
var WK={sel:-1,key:"",plan:null,sim:false};
var WKSYM={KA:"⚔",KB:"⚔",KC:"⚔",CH:"⚔",HO:"⚔",SK:"✦",HK:"✦",RS:"☾",DL:"▽",TE:"◎",RE:"➶",RH:"➶",RI:"➶",KI:"✊",OW:"⚔",EX:"⚔"};
var WKS={KA:"Pull & push",KB:"Volume",KC:"Legs",CH:"Trial",HO:"Home",SK:"Skill",HK:"Skill",RS:"Rest",DL:"Deload",TE:"Test",RE:"Easy run",RH:"Hard run",RI:"Intervals",KI:"Kick",OW:"Own",EX:"Express"};
var WDN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
function weekHTML(){var P=weekPlan(),legs=P.filter(function(e){return e.leg;}).length,runs=P.filter(function(e){return e.run;}).length,dl=P.some(function(e){return e.dl;});
  var h='<section class="wk" aria-label="'+esc(W("week"))+'"><h2 class="q">'+esc(W("week"))+'</h2><div class="wkr" role="group">';
  P.forEach(function(e,i){var on=WK.sel===i,cls="wkd"+(i===0?" now":"")+(e.done?" done":"")+(e.rest?" rest":"")+(e.dl?" dl":"")+(on?" on":"");
    h+='<button type="button" class="'+cls+'" data-a="wkday" data-v="'+i+'" aria-pressed="'+on+'" aria-label="'+esc((i===0?"Today":WDN[pd(e.d).getDay()])+": "+e.name+(e.done?", done":"")+(e.leg?", legs":"")+(e.kick&&e.id!=="KI"?", kickboxing day":""))+'">'+
      '<span class="wkw">'+(i===0?"Today":WDN[pd(e.d).getDay()])+'</span><span class="wks" aria-hidden="true">'+(e.done?"✓":(e.pause?"‖":(WKSYM[e.id]||"•")))+'</span><span class="wkn">'+esc(e.pause?"Paused":(WKS[e.id]||e.id))+'</span>'+
      '<span class="wkm" aria-hidden="true">'+(e.leg?'<i class="lg">L</i>':'')+(e.kick&&e.id!=="KI"?'<i class="kk">K</i>':'')+'</span></button>';});
  h+='</div>';
  if(WK.sel>=0&&P[WK.sel]){var e=P[WK.sel],inf=wkInfo(e);h+='<div class="wkx" role="status"><b>'+esc(inf.name)+'</b>'+(e.done?' <span class="tag ok">Done</span>':'')+(inf.dur?' <span class="muted">· '+esc(inf.dur)+'</span>':'')+(inf.goal?'<p>'+esc(inf.goal)+'</p>':'')+(e.dl?'<p class="muted">Deload/test week: lighter, then test your bests.</p>':'')+'</div>';}
  h+='<p class="muted wkf">Legs '+legs+'× · runs '+runs+'×'+(dl?' · deload/test week':'')+' · L = legs'+(D.kickDays.length?', K = kickboxing day':'')+'. Adapts to what you actually train.</p></section>';
  return h;}
function vMorgen(){
  var dy=day(),m=morning(TODAY),short=D.mlen==="k",L=mSections(m,short);
  var h=back()+'<div class="seg" role="group" aria-label="Length"><button type="button" class="b'+(!short?" on":"")+'" data-a="mlen" data-v="n" aria-pressed="'+(!short)+'">Normal · 15 min</button><button type="button" class="b'+(short?" on":"")+'" data-a="mlen" data-v="k" aria-pressed="'+short+'">Short · 7 min</button></div><div class="hero"><span class="eyebrow">'+esc(TH().morns?TH().morns[Math.floor(pd(TODAY).getTime()/864e5)%TH().morns.length]:TH().morn)+' · home, on the mat</span><h2>Morning routine</h2><p>'+esc(m.why.join(" "))+'</p><p class="muted">Gentle start: no deep forward bends in the first hour after waking.</p></div>';
  L.forEach(function(sec,si){
    h+='<details class="blk" open><summary><span class="bn">'+esc(sec.n)+'</span><span class="bi">'+esc(sec.info)+'</span></summary>';
    sec.items.forEach(function(x,ii){h+=poseRow(x,"m-"+sec.k+"-"+ii,dy);});
    h+='</details>';});
  var dM=onDay(TODAY).some(function(l){return l.id==="MO";});
  h+=(dM?'<p class="ctr"><span class="pill ok">Done today</span></p>':'<button type="button" class="b red wide" data-a="savemo">Morning routine done</button>');
  return h;
}
function kitHTML(kon){
  var h='';
  if(!D._kitAsk) return h;var sel=D._kitSel||[];
  h+='<div class="kitq" role="group" aria-labelledby="kitqh"><p class="q" id="kitqh">What do you have today?</p><div class="chips">'+KITS.map(function(x){var on=x[0]==="n"?!sel.length:sel.indexOf(x[0])>=0;
    return '<button type="button" class="chip'+(on?" on":"")+'" data-a="kitsel" data-k="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join("")+'</div>'+
    '<button type="button" class="b red wide" data-a="kitok">Confirm</button><button type="button" class="lnk ctr" data-a="kitno">Cancel</button></div>';
  return h;}
/* "+ Add exercise" at the end of a strength or skill session: tap, then tap the exercise (search narrows the list). */
function addHTML(s,loc){
  if(!D._addOpen) return '<button type="button" class="b wide addb" data-a="addopen">'+esc(W("addex"))+' <span class="muted">· today only</span></button>';
  var pres={},q=(D._addq||"").toLowerCase();s.blocks.forEach(function(b){b.items.forEach(function(it){var v=curVar(it,loc);if(v>=0)pres[it.opts[v].n]=1;});});
  var h='<div class="card addp" id="addp"><div class="sec"><h3>'+esc(W("addex").replace(/^\+ /,""))+'</h3><p class="muted">Joins today\'s session before the cool-down. Tomorrow the plan is as before.</p><label class="lab" for="addq">Search</label><input type="search" id="addq" placeholder="e.g. kickback, curl, plank" value="'+esc(D._addq||"")+'" autocomplete="off">';
  addRows(loc).forEach(function(g,gi){var vis=g[1].filter(function(o){return !q||o.n.toLowerCase().indexOf(q)>=0;}).length;
    h+='<details class="fvg adg'+(vis?'':' hid')+'"'+(gi<1||q?" open":"")+'><summary>'+esc(g[0])+' <span class="muted fvc">'+vis+'</span></summary><div class="fvlist">'+g[1].map(function(o){var inS=!!pres[o.n],hid=q&&o.n.toLowerCase().indexOf(q)<0;
      return '<button type="button" class="fvrow adr'+(hid?" hid":"")+'" data-a="addx" data-n="'+esc(o.n)+'"'+(inS?' disabled':'')+'><span class="st" aria-hidden="true">+</span><span class="fn">'+esc(o.n)+'</span>'+(inS?'<span class="gt">In session</span>':'')+(isNever(o.n)?'<span class="gt">'+esc(W("never"))+'</span>':'')+(painHit(o.n)?'<span class="gt">Pain</span>':'')+'</button>';}).join("")+'</div></details>';});
  return h+'<button type="button" class="lnk ctr" data-a="addclose">Cancel</button></div></div>';}
/* A-088: the quick question at the gym – Recommended (with its name and reason) · Legs · Upper body · Full body; "All sessions"
   opens the old list (Skill Trial, Skill session, Recovery, Deload, Test stay reachable). Today only; the hero says the rest. */
function foHTML(dy,Tt,id,list){var fo=Tt.fo||"",r=recTrain(TODAY,"g",dy.noKick),rn=NAMES[r.id]||r.id,rw=whyX(r.why)||r.why||"",own0=!!(fo||(dy.pick&&list.indexOf(dy.pick)>=0)),cur=fo?FOV[fo]:(own0?NAMES[id]:"Recommended");
  var ch=function(v,t,on){return '<button type="button" class="chip'+(on?" on":"")+'" data-a="fosel" data-v="'+v+'" aria-pressed="'+on+'">'+t+'</button>';};
  var h='<details class="opt foq"'+(own0||D._foOpen?" open":"")+'><summary>Session focus <span class="muted">· '+esc(cur)+'</span></summary><div class="chips" role="group" aria-label="Session focus">'+ch("r","Recommended ("+esc(rn)+")",!own0)+ch("l","Legs",fo==="l")+ch("u","Upper body",fo==="u")+ch("f","Full body",fo==="f")+'</div>';
  h+='<p class="muted fowhy"><b>Recommended: '+esc(rn)+'</b>'+(rw?' – '+esc(rw):'')+'</p>';
  if(fo)h+=foWarn(fo).map(function(w){return '<p class="c gold fow" role="note">⚠ '+esc(w)+'</p>';}).join("");
  h+='<details class="foall"'+(dy.pick&&!fo?" open":"")+'><summary>All sessions</summary><label class="lab" for="pick">Session</label><select id="pick" data-a="pick">'+list.map(function(k){return '<option value="'+k+'"'+(k===id?" selected":"")+'>'+NAMES[k]+'</option>';}).join("")+'</select></details>';
  return h;}
function vTrain(){
  var dy=day(),loc=LOC(),c=ctx(TODAY),Tt=trainId(dy),id=Tt.id,s=S(id,c),ab=s.ab,f=dy.fin,list=D.loc==="g"?GYM:HOME,pn=D.pain||{},kon=kitOn();
  var ch=function(a,v,on,t){return '<button type="button" class="chip'+(on?" on":"")+'" data-a="'+a+'"'+(v?' data-v="'+v+'"':'')+' aria-pressed="'+on+'">'+t+'</button>';};
  var h=back()+'<div class="chips trow" role="group" aria-label="Today\'s setup">'+ch("loc","g",D.loc==="g","Gym")+ch("loc","h",D.loc==="h","Home")+ch("short","",!!D.short,"Limited time")+ch("kit","",kon,esc(W("kit"))+(kon?" · "+esc(kitLabel()):""))+'<button type="button" class="chip'+(id==="EX"?" on":"")+'" data-a="exopen" aria-expanded="'+!!D._exAsk+'">'+esc(NAMES.EX)+'</button>'+gymChip()+'</div>'+kitHTML(kon)+gymPick()+exHTML(dy);
  var pnK=Object.keys(PAINN).filter(function(k){return pn[k];}),pnL=pnK.map(function(k){return PAINN[k];}),cbk=cbInfo(TODAY);
  h+='<div class="hero"><span class="eyebrow">Week '+c.week+(dlWk(TODAY,c)?' · Deload':' · Block '+c.blk+' · '+accWord(accNow()))+(D.short?' · shortened':'')+(kon?' · '+esc(W("kit")):'')+(s.tg?' · Together':'')+'</span><h2>'+esc(NAMES[id])+'</h2>'+(id==="EX"?'<p class="exa"><b>'+esc(EXA[dy.ex])+'</b> · supersets of compound lifts, warm-up first, 5 min cool-down. <button type="button" class="lnk" data-a="exend">Back to plan</button></p>':'')+(Tt.fo?'<p class="exa foa"><b>'+esc(FOV[Tt.fo])+'</b> · your choice for today. <button type="button" class="lnk" data-a="foend">Back to plan</button></p>'+foWarn(Tt.fo).map(function(w){return '<p class="c gold fow" role="note">⚠ '+esc(w)+'</p>';}).join("")+(s.foLeg?'<p class="muted foleg">'+esc(W("foleg"))+'</p>':'')+(s.min<DURLO&&!D.short?'<p class="muted foshort">'+esc(W("foshort").replace("%",FOV[Tt.fo]))+'</p>':''):'')+'<p class="dur">⏱ ≈ '+s.min+' min'+(s.addMin?' <span class="muted">· with your additions</span>':'')+'</p>'+(s.min<DURMIN&&STR[id]&&id!=="EX"?'<p class="muted">A short one today. Nothing gets padded: shorter is fine.</p>':'')+(s.tg?'<p class="muted tgnote">Training your partner\'s session. <button type="button" class="lnk" data-a="tgend">Back to my plan</button></p>':'')+'<p>'+esc(s.goal)+'</p>'+(Tt.rec&&whyX(Tt.rec.why[0])?'<p class="muted">'+esc(whyX(Tt.rec.why[0]))+'</p>':'')+(STR[id]&&cbk.low?'<p class="c gold">'+esc(W("comeback"))+': fewer rounds, targets hold for now · session '+((cbk.n||0)+1)+' of 2</p>':'')+(pnL.length?'<p class="c gold">Rehab active: '+pnL.join(", ")+'</p><div class="chips">'+pnK.map(function(k){return '<button type="button" class="chip" data-a="healed" data-k="'+k+'">'+esc(W("healed"))+': '+PAINN[k]+'</button>';}).join("")+'</div>'+(painRun()?'<p class="muted">No runs are planned while the knee or ankle is on the list.</p>':''):'')+'</div>';
  h+=readyHTML(id);
  if(D._nhMsg){h+='<p class="note" role="status">'+esc(D._nhMsg+" An equivalent for the same muscles takes its place; what you logged stays. Undo under More → My gyms.")+'</p>';D._nhMsg="";}
  if(D._nvMsg){h+='<p class="note" role="status">'+esc("“"+D._nvMsg+"” will not be suggested again. An equivalent for the same muscles takes its place. Bring it back under More.")+'</p>';D._nvMsg="";}
  if(FAVIDS[id]&&!D.favP){D.favP=true;save();var nf=(D.fav||[]).length,emn=EMPH.filter(function(x){return x[0]===emph();})[0][1];h+='<button type="button" class="favcard" data-tab="favs" data-from="train"><span class="fvi" aria-hidden="true">★</span><span><b>'+(nf?nf+' favourite'+(nf>1?"s":"")+' in your plan':'Add your favourite exercises')+'</b><span class="muted">Emphasis: '+emn+(nf?'':' · starred exercises join every strength session')+'</span></span><span class="go">Edit →</span></button>';}
  h+='<div class="optrow">'+(D.loc==="g"?foHTML(dy,Tt,id,list):'<details class="opt"><summary>Other session'+(D.loc==="h"?' · equipment':'')+'</summary><label class="lab" for="pick">Session</label><select id="pick" data-a="pick">'+list.map(function(k){return '<option value="'+k+'"'+(k===id?" selected":"")+'>'+NAMES[k]+'</option>';}).join("")+'</select>')+
     (D.loc==="h"?'<p class="muted">What do you have at home? The mat is always there.</p>'+Object.keys(EQ).map(function(k){return '<label class="chk"><input type="checkbox" data-a="eq" data-k="'+k+'"'+(D.home[k]?" checked":"")+'>'+EQ[k]+'</label>';}).join(""):'')+'</details>'+
     '<details class="opt pain"'+(pnK.length?" open":"")+'><summary>Something hurts?'+(pnK.length?' <span class="muted">· '+esc(pnL.join(", "))+'</span>':'')+'</summary><p class="muted">Pain? Affected exercises are skipped and a rehab block is added. The region stays on until you tap “'+esc(W("healed"))+'”.</p>'+Object.keys(PAINN).map(function(k){return '<label class="chk"><input type="checkbox" data-a="pain" data-k="'+k+'"'+(pn[k]?" checked":"")+'>'+PAINN[k]+'</label>';}).join("")+
     '<p class="muted painrule">Pain rule: up to 5 of 10 during the exercise is fine if it is back to normal the next morning. If it lasts or gets worse, see a doctor.</p></details></div>';
  var first=true,extraDone=false;
  function extras(){ if(extraDone) return; extraDone=true;
    Object.keys(REHAB).forEach(function(k,ki){ if(pn[k]) h+=blockHTML({name:REHAB[k].name,info:"light and pain-free",items:REHAB[k].items,rest:0,rehab:true},90+ki,id,dy,loc,c,false); });
    if(ab){var ao=first&&!dy.done["abs-T"]; h+=absHTML(ab,dy,loc,ao); if(ao) first=false;} }
  s.blocks.forEach(function(b,bi0){ if(D.short&&b.p>1) return; var bi=b.bi!=null?b.bi:bi0;
    if(b.cool||b.add) extras();
    var all=b.items.every(function(it,ii){var v=curVar(it,loc);return v<0||dy.done[id+"-"+bi+"-"+ii]||dy.skip[id+"-"+bi+"-"+ii]||painHit(it.opts[v].n);});
    var x=blockHTML(b,bi,id,dy,loc,c,first&&!all); if(x&&first&&!all) first=false; h+=x; });
  extras();
  s.blocks.forEach(function(b){if(b.add)b.items.forEach(function(it){if(it.pgone)h+='<p class="note" role="status">'+esc(it.pgone)+': removed today · no pain-free choice. It comes back once you tap “'+esc(W("healed"))+'”.</p>';});});
  if(ADDIDS[id]) h+=addHTML(s,loc);
  h+='<div class="card"><div class="sec">'+rpeHTML(f)+'<label class="lab" for="f_note">Note (optional)</label><textarea id="f_note" data-fin="note">'+esc(f.note)+'</textarea>'+(f.eask?'<div class="favask" id="eask" role="alert"><p>Nothing logged – log anyway?</p><div class="row"><button type="button" class="b red" data-a="saveany">Log anyway</button><button type="button" class="b" data-a="saveno">Back</button></div></div>':'<button type="button" class="b red wide" data-a="savetr">Log training</button>')+(f.err?'<p class="warn" role="alert">'+esc(f.err)+'</p>':'')+'</div></div>';
  return h;
}
function runRec(){var h0=hist(TODAY),a=recAll(TODAY,true,true);if(a.btn==="run")return a;
  if(painRun())return {id:"RE",why:"Knee or ankle on the pain list: no run is planned. If you run anyway, keep it short and easy."};
  /* A-035: Today follows the week preview. On a strength day (planned or already logged) a run is at most an optional
     easy one, never a recommended hard run. */
  if(h0.strToday||(a.btn==="train"&&STR[a.id]))return {id:"RE",opt:1,why:"Strength day: a run is optional today, easy only."};
  var hardOK=!h0.beg&&!cbInfo(TODAY).noHard&&!h0.kcY&&!h0.rhY&&!h0.oaY&&!isKick(addD(TODAY,1))&&!(isKick(TODAY)&&!day().noKick);
  var h3=hard3OK(TODAY);
  if(hardOK&&h3&&D.focus==="run"&&h0.RI>=5&&h0.RH>=2&&cap(h0.RI)>=cap(h0.RH)) return {id:"RI",why:"Intervals "+ago(h0.RI)+"."};
  return (hardOK&&(h3||longMode())&&cap(h0.RH)>=cap(h0.RE)&&h0.RH>=6)?{id:"RH",why:NAMES.RH+" "+ago(h0.RH)+"."}:{id:"RE",why:"Easy run "+ago(h0.RE)+"."};}
var RUNT={RE:"Easy",RI:"Intervals",RH:"Hard"};
/* Run steering (P-6). Long-run mode (focus run or a run goal): the hard run becomes a true long run, easy, +10 % after an
   easy rating. Hard = intervals, and the hard run outside long-run mode; at most every 3rd run is hard (hard3OK). Planned
   distance (runPlan): base per type, half in the goal taper (gTaper, the 7 days before the date), and capped so the week's km
   stay ≤ 130 % of the 4-week average (weeks with runs only). Extra easy runs and logged past runs count via their km. */
function longMode(){return D.focus==="run"||!!gRun();}
function hardRunL(l){return l.id==="RI"||(l.id==="RH"&&!longMode());}
/* A-053: a hard run only when the last 2 runs were easy and at most 1 of 3 of the runs actually run in the last 14 days
   (this one included) is hard; so a run that is the only one of its week is easy or brisk. */
function hard3OK(s){var r=[],n=0,h=0,lo=addD(s,-14);for(var i=D.logs.length-1;i>=0;i--){var l=D.logs[i];if(!isRun(l)||l.d>s)continue;if(l.d<lo&&r.length>=2)break;if(r.length<2)r.unshift(l);if(l.d>=lo){n++;if(hardRunL(l))h++;}}
  return !r.some(hardRunL)&&(h+1)*3<=n+1;}
/* A-038: summed from the entries per date (onDay index) instead of a scan of the whole history. */
function weekKm(ws){var a=0;for(var i=0;i<7;i++)onDay(addD(ws,i)).forEach(function(l){a+=l.km||0;});return a;}
function kmStat(s){s=s||TODAY;var ws=weekKey(s),cur=weekKm(ws),prev=[];
  for(var i=1;i<=12&&prev.length<4;i++){var w=addD(ws,-7*i),ran=false;for(var q=0;q<7&&!ran;q++)ran=onDay(addD(w,q)).some(isRun);if(ran)prev.push(weekKm(w));}
  return {cur:Math.round(cur*10)/10,avg:prev.length?Math.round(prev.reduce(function(a,x){return a+x;},0)/prev.length*10)/10:0,n:prev.length};}
/* A-044 (L6): run seasons in step with the accent blocks (blkNo % 4, goals do not shift them): base (the easy share grows the
   weekly volume), build (the long run grows), tempo (the interval forms take turns), hold (every run −20 %: volume down,
   intensity kept, [Q57]). The easy run is a share of the 4-week mean instead of fixed km (80/20: most kilometres easy,
   [Q44][Q18]); the long run may grow up to 30 % of the 4-week mean (A-053, was 35 %) ([Q61]; growth per session ≤ 10 %, [Q62]); the 130 % week
   guard stays. Interval forms [Q60]: 3 min fast, 1 min fast / 1 min jog, 6–8 min brisk, strides. */
var RUNPH=["base","build","tempo","hold"];
function runPh(s){return RUNPH[blkNo(s||TODAY)%4];}
function r2(x){return Math.round(x*2)/2;}
function easyKm(s,old){var st=kmStat(s);if(!(st.n>=2&&st.avg>0))return old;var R=D.focus==="run",E=runPh(s)==="base"&&!transWk(s)?0.3:0.25;/* A-053: the base share starts after the transition week */
  return Math.max(old,Math.min(R?12:8,r2(st.avg*E)));}
function longCap(s){var st=kmStat(s),c=Math.max(6,r2(LONGQ*(st.n>=2?st.avg:0)));if(gRun())c=Math.max(c,Math.min(24,GOALS[gRun()].km+2));return c;}
/* A-053: long run ≤ 30 % of the 4-week mean [Q61] (25–30 % of the weekly volume), at least the easy run + 1 km; the first
   training week after the hold season or after hold running ends runs at × 0.9 [Q62] (≤ 10 % over the longest recent run);
   Balanced: the hard run stays ≤ 8 km and grows through brisk parts. */
var LONGQ=0.3,HARDMAX=8;
function transWk(s){if(holdOn("run"))return false;if(D.holdR&&D.holdR<=s&&diff(D.holdR,s)<7)return true;return runPh(s)==="base"&&blkNo(s)>0&&ctxCyc(s)===1;}
/* A-056 b: plateau answers for a run goal, like a strength goal (3 checks in ≥ 21 days: easy week [Q9] when the load is high,
   else a run measure for 21 days; 6 checks in ≥ 42 days: another form). Run measure: the easy runs about 10 % longer – more
   volume at low intensity [Q18][Q44] – still capped by the 130 % guard (kmRoom [Q16][Q17]) and the 30 % long-run cap.
   Another form: the interval run switches between short fast reps and longer brisk efforts [Q60]; the hard-run limit
   (at most 1 of 3) is untouched because only the form changes. */
function runPm(){var g=D.goal;if(!gRun()||!g||!g.pm||holdOn("run"))return "";if(g.pm==="s")return g.pz&&pzAge(g)<21?"s":"";return g.pm;}
function riForm0(s){var ph=runPh(s),n=0;for(var i=0;i<D.logs.length;i++){var l=D.logs[i];if(l.id==="RI"&&l.d<s)n++;}
  return ph==="tempo"?["i3","i1","i6","str"][n%4]:ph==="build"?(n%2?"i6":"i3"):"i3";}
function riForm(s){var f=riForm0(s);if(runPm()==="v"&&runPh(s)!=="hold")return f==="i6"?"i3":"i6";return f;}
/* build season: the planned long run rises 5 % per training week of the block (up to the cap), on top of the stored length */
function runBase(id,s){s=s||TODAY;var R=D.focus==="run",km;if(id==="RH"){km=D.runKm;if(longMode()){var lc=longCap(s);if(runPh(s)==="build"){var cy=ctxCyc(s);if(cy<=5)km=Math.max(km,Math.min(lc,r2(km*(1+0.05*(cy-1)))));}
      km=Math.max(km,Math.min(lc,easyKm(s,R?6:(D.runKm<6?4:5))+1));}else km=Math.min(km,HARDMAX);}else if(id==="RI")km=Math.round((4+D.runI*0.8)*2)/2;else km=easyKm(s,R?6:(D.runKm<6?4:5));
  if(id==="RE"&&runPm()==="s"&&runPh(s)!=="hold")km=r2(km*1.1);
  if(runPh(s)==="hold")km=Math.max(2,r2(km*0.8));else if(transWk(s))km=Math.max(2,r2(km*0.9));if(holdOn("run"))km=Math.max(2,r2(km*2/3));return km;}
/* tempo hint from the own best times (text only): easy about 60–90 s/km slower than the best 5 km pace [Q61] */
/* A-075: the pace guide reads only runs that were a real effort (rated Hard or At the limit, rpe ≥ 8, ≥ 5 km, last 365 days)
   as the 5 km reference (a 10 km effort counts as its pace − 9 s/km). The fastest run alone may be an easy one: adding a
   minute to it made the easy guide too slow. Without such a run the easy guide follows the recent easy runs. [Q61] */
function effPace(){var lim=addD(TODAY,-365),best=0;D.logs.forEach(function(l){if(!isRun(l)||!(l.km>=5)||!(l.min>0)||!(l.rpe>=8)||l.d<lim)return;
  var p=l.min/l.km-(l.km>=10?0.15:0);if(p>2&&(!best||p<best))best=p;});return best;}
function easyPace(){var r=D.logs.filter(function(l){return l.id==="RE"&&l.km>0&&l.min>0;}).slice(-5).map(function(l){return l.min/l.km;}).sort(function(x,y){return x-y;});
  return r.length>=2?r[Math.floor((r.length-1)/2)]:0;}
function paceHint(kind){var p=effPace(),pk=function(x){return fmtPace(x)+"/km";};if(!p){var ep=kind==="easy"?easyPace():0;return ep?" Pace guide: easy like your recent easy runs, about "+pk(ep)+".":"";}var r="your best hard run "+pk(p)+" (5 km pace)";
  var t=kind==="easy"?"easy from about "+pk(p+1):kind==="i3"?"fast reps about "+pk(p):kind==="i1"?"fast minutes about "+pk(p-0.1):kind==="i6"?"brisk about "+pk(p+0.3):"";
  return t?" Pace guide: "+r+", today "+t+".":"";}
function kmRoom(s){var st=kmStat(s);return st.n>=2&&st.avg>0&&!(gRun()&&D.goal.d===s)?Math.floor((1.3*st.avg-st.cur)*2)/2:Infinity;}
function runPlan(id,s){s=s||TODAY;var km=runBase(id,s),why="";
  if(gRun()&&gTaper(s)&&D.goal.d!==s){km=Math.max(2,Math.round(km*0.5*2)/2);why="taper";}
  var room=kmRoom(s);if(km>room){km=Math.max(Math.min(km,2),room);why=why||"cap";}
  return {km:km,why:why};}
function runInfo(id){var R=D.focus==="run",rp=runPlan(id),tx=rp.why==="taper"?" Taper week: about half the distance, keep it easy and stay fresh.":(rp.why==="cap"?" Shorter today: your weekly kilometres stay within 30 % of the last weeks.":"");
  var ri=runInfo0(id,R,rp);if(tx&&!(id==="RH"&&gRun()&&D.goal.d===TODAY))ri={h:ri.h,p:ri.p+tx};
  var ph=runPh(TODAY),sx={base:" Season: base – the easy share grows your weekly volume.",build:longMode()?" Season: build – the long run grows.":" Season: build – steady distance, more brisk minutes in the hard run.",tempo:" Season: tempo – the interval form changes each time.",hold:" Season: hold – about 20 % less, same effort."}[ph];
  if(D.focus!=="str"||gRun())ri={h:ri.h,p:ri.p+sx};return ri;}
function runInfo0(id,R,rp){
  if(id==="RH"&&gRun()&&D.goal.d===TODAY) return {h:"Goal day: "+goalName(D.goal),p:"Your test. Warm up with 10 min easy jogging, start calmly and find your pace after the first kilometre. Drink, eat lightly 2–3 h before."};
  if(rp.why&&id!=="RI") return id==="RE"||longMode()?{h:fmtKg(rp.km)+" km "+(id==="RH"?"long, easy":"easy"),p:"Easy enough that you can speak in full sentences."}:{h:fmtKg(rp.km)+" km steady",p:"Steady, not to the limit. 5 min warm-up jog, no strength training afterwards."};
  if(id==="RH"&&longMode()){var ph0=runPh(TODAY);return {h:fmtKg(rp.km)+" km long run",p:"Your long run: easy all the way, you can talk in full sentences. Walk briefly to drink. "+(ph0==="build"?"Rated easy, the next one is 10 % longer":ph0==="base"?"Rated easy, the next one is 0.5 km longer":"It holds its length this season")+" (up to "+fmtKg(longCap(TODAY))+" km, 30 % of your weekly average). No strength training afterwards."+paceHint("easy")};}
  if(id==="RE"&&D.runKm<6&&!R) return {h:"20–30 min easy",p:"Easy enough to talk. Walking breaks are completely fine: e.g. 3 min jog, 1 min walk. Strength training today as well? Then strength first, or keep 3 hours apart."};
  if(id==="RE"){var ek=rp.km;return {h:fmtKg(ek)+" km easy",p:"About "+Math.round(ek*6.5)+" min. Easy enough that you can speak in full sentences."+(R?" At the end 4–6 strides of 20 s: build speed smoothly, walk back.":"")+" Strength training today as well? Then strength first, or keep 3 hours apart."+paceHint("easy")};}
  if(id==="RI"){var fm=riForm(TODAY),n=runPh(TODAY)==="hold"?Math.max(3,Math.round(D.runI*0.8)):D.runI,end=" 10 min cool-down jog. No strength training afterwards.";
    if(fm==="i1")return {h:(2*n)+" × 1 min fast",p:"10 min warm-up jog. Then "+(2*n)+" × 1 min fast, 1 min easy jog in between. Fast means: only single words possible, every minute equally quick."+end+paceHint("i1")};
    if(fm==="i6")return {h:(n>=6?3:2)+" × 6–8 min brisk",p:"10 min warm-up jog. Then "+(n>=6?3:2)+" × 6–8 min brisk with 2 min jogging in between. Brisk means: comfortably hard, short sentences still possible."+end+paceHint("i6")};
    if(fm==="str")return {h:fmtKg(rp.km)+" km easy + strides",p:"Easy run, then 6–8 strides of 20 s: build speed smoothly to fast, walk or jog back fully. Relaxed and tall, never sprinting to the limit."+end};
    return {h:n+" × 3 min fast",p:"10 min warm-up jog. Then "+n+" × 3 min fast with 2 min jogging in between. Fast means: only single words possible, but every rep equally quick."+end+paceHint("i3")};}
  var hk=rp&&rp.km?rp.km:Math.min(D.runKm,HARDMAX);
  return {h:fmtKg(hk)+" km "+(hk<6?"steady":"hard"),p:(hk<6?"Faster than your easy runs, but steady the whole way.":hardPace())+(D.runKm>=HARDMAX?" It stays at "+HARDMAX+" km: when it feels easy, run more of it brisk instead of further.":"")+" 5 min warm-up jog, no strength training afterwards."};}
/* A-029 (U23): the hard-run pace follows the profile: about 45 s/km faster than the recent easy runs, else by feel. */
function hardPace(){var r=D.logs.filter(function(l){return l.id==="RE"&&l.km>0&&l.min>0&&!l.bl;}).slice(-5);if(r.length<2)return "Comfortably hard: only short sentences possible.";
  var p=r.reduce(function(a,l){return a+l.min/l.km;},0)/r.length-0.75;p=Math.max(3,p);return "About "+Math.floor(p)+":"+pad(Math.round((p%1)*60)%60)+"/km, about 45 s per km faster than your easy runs.";}
function vRun(){
  var dy=day(),rr=runRec(),id=dy.run||rr.id,f=dy.fin,ri=runInfo(id);
  var h=back()+'<div class="seg" role="group" aria-label="Run type">'+["RE","RI","RH"].map(function(k){return '<button type="button" class="b'+(id===k?" on":"")+'" data-a="runtype" data-v="'+k+'" aria-pressed="'+(id===k)+'">'+RUNT[k]+'</button>';}).join("")+'</div>';
  var xr=dy.xr&&id==="RE";
  h+='<div class="hero"><span class="eyebrow">'+(xr?"Extra easy run":(id===rr.id?"Recommended":"Your choice"))+'</span><h2>'+esc(ri.h)+'</h2><p>'+esc(ri.p)+'</p>'+(xr?'<p class="c gold xrh">Order: best after your strength training, or a few hours apart from it. Keep it truly easy.</p>':(whyX(rr.why)?'<p class="muted">'+esc(whyX(rr.why))+'</p>':''))+'</div>';
  h+='<details class="blk"><summary><span class="bn">Cool-down</span><span class="bi">5 min after the run · hold each stretch, breathe slowly</span></summary>'+coolItems("run","h").map(function(x,i){return poseRow(x,"rc-"+i,dy);}).join("")+'</details>';
  h+='<div class="card"><div class="sec"><p class="q">After the run</p><div class="inp two"><label>Distance km<input type="number" id="f_km" step="0.01" inputmode="decimal" data-fin="km" value="'+esc(f.km)+'"></label><label>Time<span class="ms"><input type="number" id="f_min" step="1" min="0" inputmode="numeric" aria-label="Minutes" placeholder="min" data-fin="mm" value="'+esc(f.mm!=null?f.mm:msPair(num(f.min))[0])+'"><span>:</span><input type="number" id="f_sec" step="1" min="0" max="59" inputmode="numeric" aria-label="Seconds" placeholder="s" data-fin="ss" value="'+esc(f.ss!=null?f.ss:msPair(num(f.min))[1])+'"></span></label></div>'+
     (num(f.km)>0&&num(f.min)>0?'<p class="tg">Pace '+pace({km:num(f.km),min:num(f.min)})+'</p>':'')+
     ''+impFileBtn("gfile","Import activity file (FIT/ZIP/GPX/TCX)")+''+(f.gmsg?'<p class="muted" role="status">'+esc(f.gmsg)+'</p>':'')+'</div>'+
     '<div class="sec">'+rpeHTML(f)+'<label class="lab" for="f_note">Note (optional)</label><textarea id="f_note" data-fin="note">'+esc(f.note)+'</textarea><button type="button" class="b red wide" data-a="saverun">Log run</button>'+(f.err?'<p class="warn" role="alert">'+esc(f.err)+'</p>':'')+'</div></div>';
  return h;
}
function durOf(v,def){var n=num(v);return n!==null&&n>=5&&n<=900?Math.round(n):def;}
function durHTML(f,def){return '<label class="lab" for="f_dur">Duration min</label><input type="number" id="f_dur" class="dur" inputmode="numeric" step="5" min="5" max="900" data-fin="dur" value="'+esc(f.dur!=null&&f.dur!==""?f.dur:def)+'">';}
/* Other activity (P-4, Extras): hiking, dancing, cycling … with minutes and how hard; counts for the weekly load and the next day. */
function vOther(){var dy=day(),f=dy.fin,nm=f.oan||"";
  return back()+'<div class="hero"><span class="eyebrow">'+esc(W("oa"))+'</span><h2>'+esc(nm||"What did you do?")+'</h2><p>Counts for your weekly load. After a hard one the next day stays free of leg day and hard runs.</p></div>'+
    '<div class="card"><div class="sec"><div class="chips">'+OAS.map(function(x){return '<button type="button" class="chip'+(nm===x?" on":"")+'" data-a="oaname" data-v="'+esc(x)+'" aria-pressed="'+(nm===x)+'">'+esc(x)+'</button>';}).join("")+'</div>'+
    '<label class="lab" for="f_oan">Activity</label><input type="text" id="f_oan" maxlength="40" data-fin="oan" value="'+esc(nm)+'" placeholder="e.g. Climbing">'+durHTML(f,60)+'</div>'+
    '<div class="sec">'+rpeHTML(f)+'<label class="lab" for="f_note">Note (optional)</label><textarea id="f_note" data-fin="note">'+esc(f.note)+'</textarea><button type="button" class="b red wide" data-a="saveoa">Log activity</button>'+(f.err?'<p class="warn" role="alert">'+esc(f.err)+'</p>':'')+'</div></div>';}
function saveOther(){var dy=day();if(needRpe(dy))return;var f=dy.fin,nm=String(f.oan||"").trim().slice(0,40)||NAMES.OA,rk0=rankOf(xpTotal());
  addLog({d:TODAY,id:"OA",t:nm,rpe:f.rpe,min:durOf(f.dur,60),note:(f.note||"").slice(0,300)});afterLog(rk0,[]);finish(dy,true);}
/* A-066: "+ Log own workout" – a session put together freely from catalogue exercises with its sets, for today or a past
   day (never the future). Log id "OW", title = own name or "Own workout", a strength entry (STR/HARD): the plan reads it like
   any planned session (set band and 7-day peaks via l.vs, pause rule via l.ex, leg sessions via l.lg from the logged leg and
   hinge sets ≥ 6, strength yesterday/today, load, records, level, goals, honours, stats). Progression uses the same stores as
   saveTrain (D.ex per <key>#<variant>, D.pr, profile re-rating), with two limits of the doctrine: clean sets raise a stored
   value, a weaker entry never lowers it (no stall either), and a past entry never overwrites a newer stored value
   (D.ex[..].d is the date of the newest value, so "last" means newest by date, not by time of logging). Only catalogue
   exercises (favCatalog); "Other activity" stays the place for sport without exercises. */
var OWMAX=12,OWSMAX=12;
/* A-072: bar exercises take the bar and the added plates in two fields. The stored weight stays the total (progression,
   records, goals, old entries and backups unchanged); the bar weight is kept per exercise name in D.bar (default 20 kg,
   EZ/SZ bar 10 kg). */
var BARX=/barbell|smith|landmine|ez-bar|\bsz\b|t-bar|trap bar/i;
/* barbell lifts whose name does not say "barbell" (Romanian deadlift, good mornings, seal row …), unless the name names other gear */
var BARN=/romanian deadlift|good mornings?|seal row|back squat|front squat|bench press|overhead press|military press|bent-over row|hip thrust|rack pull/i,NOBAR=/dumbbell|kettlebell|single-leg|cable|machine|band|goblet|one-arm/i;
function barEx(it,v){if(!(v>=0&&!!it.opts[v]&&wOn(it,v)&&!it.iso&&!it.test))return false;var n=it.opts[v].n;return BARX.test(n)||(BARN.test(n)&&!NOBAR.test(n));}
function barW(n){var b=D.bar&&own(D.bar,n)?D.bar[n]:null;return typeof b==="number"&&b>=0?b:(/ez-bar|\bsz\b/i.test(n)?10:/trap bar/i.test(n)?25:20);}
/* A-077: "only Bar" means training with the bar alone: the bar is the total (Training and Own workout alike);
   no input at all keeps the target total. The Added placeholder shows target − bar, never below 0. */
function addPh(tw,bw){return tw>0?Math.max(0,tw-(bw||0)):"";}
function barTot(inp,n){var b=num(inp.bar),a=num(inp.add);if(b===null&&a===null)return null;return Math.max(0,(b===null?barW(n):b)+(a===null?0:a));}
/* A-090: weight per set (optional, doctrine proposal of the Captain's wish 01.12.2026). A small link "kg per set" next to
   the kg field gives each set its own kg field, prefilled with the main weight; a set left at (or set back to) the main
   weight follows it, "Same kg for all" switches back. Bar lifts keep one shared bar, each set varies "Added". Saved as
   l.ws[key] (parallel to l.exs[key]) only when the weights differ. w = working weight = the heaviest weight of a set
   actually done (reps > 0); progression (target, stall, records, goal check) reads only the sets at that weight, the
   lighter sets count for the set band. Warm-up sets stay display only. */
var PSMAX=999;
function psNum(x){var v=num(x);return v!==null&&v>=0&&v<=PSMAX?Math.round(v*10)/10:null;}
function psSame(a){return a.every(function(x){return x===a[0];});}
function psWork(reps,ws){var hi=-1,ix=[];reps.forEach(function(r,i){if(r>0&&ws[i]>hi)hi=ws[i];});if(hi<0)hi=Math.max.apply(null,ws);ws.forEach(function(w,i){if(w===hi)ix.push(i);});return {w:hi,ix:ix};}
function psTxt(ws){return ws.map(fmtKg).join("/")+" kg";}
function psMainT(it,v,inp,g){var m;if(barEx(it,v)){m=barTot(inp,it.opts[v].n);if(m===null)m=g.w||0;}else{m=num(inp.w);if(m===null)m=g.w||0;}return Math.round(Math.max(0,Math.min(PSMAX,m))*10)/10;}
function psSetW(it,v,inp,g,i){var m=psMainT(it,v,inp,g);if(barEx(it,v)){var a=psNum((inp.wa||[])[i]);if(a===null)return m;var b=num(inp.bar);return Math.round(Math.min(PSMAX,(b!==null&&b>=0?b:barW(it.opts[v].n))+a)*10)/10;}var e=psNum((inp.ws||[])[i]);return e===null?m:e;}
/* the main weight just changed: every set field not changed on its own follows it */
function psSync(id){var e=(day().inp||{})[id]||{};if(!e.pw)return;var wi=document.querySelector('[data-inp="w"][data-id="'+id+'"]')||document.querySelector('[data-inp="add"][data-id="'+id+'"]');if(!wi)return;var m=wi.value!==""?wi.value:wi.placeholder;
  document.querySelectorAll('[data-psw][data-id="'+id+'"]').forEach(function(x){var A=e[x.dataset.pk]||[],sv=A[+x.dataset.psw];if(sv==null||sv==="")x.value=m;x.dataset.pv=m;});}
function owPsSync(){var o=D._ow;if(!o||!Array.isArray(o.ex))return;document.querySelectorAll("#owf [data-owpw]").forEach(function(e){var i=+e.dataset.owi,x=o.ex[i];if(!x||!x.pw)return;var ad=document.querySelector('#owf [data-owadd][data-owi="'+i+'"]'),m=ad?ad.value:String(x.w||""),A=x[e.dataset.pk]||[],sv=A[+e.dataset.owpw];if(sv==null||sv==="")e.value=m;e.dataset.pv=m;});}
function psEdit(l){if(!l.ws||typeof l.ws!=="object"||!l.exs)return "";var h="";Object.keys(l.ws).forEach(function(k){var w=l.ws[k],s=own(l.exs,k)?l.exs[k]:null;if(!Array.isArray(w)||!Array.isArray(s)||w.length!==s.length)return;
  var n=(own(D.ex,k)&&D.ex[k].n)||(own(D.pr,k)&&D.pr[k].n)||k;h+='<li>'+esc(n)+': '+esc(s.map(function(r,i){return r+" × "+fmtKg(w[i])+" kg";}).join(" · "))+'</li>';});
  return h?'<div class="psed"><p class="lab">Weight per set</p><ul class="gd">'+h+'</ul></div>':'';}
/* A-070: saved Own workout templates (D.owT, ≤ OWTMAX: {nm, ex:[catalogue names]}); a chip opens the form with those
   exercises, each row prefilled from its newest stored value. */
var OWTMAX=12;function owTpls(){return Array.isArray(D.owT)?D.owT:[];}
function owBtn(){var T=owTpls();return '<button type="button" class="b wide owb" data-a="owopen">+ Log own workout</button>'+
  (T.length?'<div class="chips owt" role="group" aria-label="Your templates">'+T.map(function(t,i){return '<button type="button" class="chip" data-a="owtpl" data-i="'+i+'">↻ '+esc(t.nm)+'</button>';}).join("")+'</div>':'')+(D._owOk?'<p class="muted" role="status">'+esc(D._owOk)+'</p>':'');}
function owNew(){return {d:TODAY,nm:"",ex:[],min:"",rpe:0,note:"",pick:false,err:"",at:-1,tpl:false,tk:-1};}
function owSt(){var o=D._ow;if(!o||typeof o!=="object"||!Array.isArray(o.ex))o=D._ow=owNew();return o;}
/* a new row starts from the newest stored value of that exercise: its sets (else the weakest set per planned set) and weight */
function owRow(n,cat){var c=cat[n],it=c.it,v=c.v,pv=own(D.ex,it.k+"#"+v)?D.ex[it.k+"#"+v]:null,k=Math.max(1,Math.min(5,parseInt(String(it.sets),10)||3)),s=[],i;
  if(pv&&pv.s&&pv.s.length)s=pv.s.slice(0,OWSMAX).map(String);else for(i=0;i<k;i++)s.push(pv&&pv.r?String(pv.r):"");
  return {n:n,s:s,w:pv&&pv.w&&wOn(it,v)?String(pv.w):""};}
function owRead(){var o=D._ow;if(!o||!Array.isArray(o.ex)||!document.getElementById("owf"))return;var g=function(id){var e=document.getElementById(id);return e?e.value:null;},v;
  v=g("ow_d");if(v!=null)o.d=v;v=g("ow_nm");if(v!=null)o.nm=v.slice(0,40);v=g("ow_min");if(v!=null)o.min=v;v=g("ow_note");if(v!=null)o.note=v.slice(0,300);var tc=document.getElementById("ow_tpl");if(tc)o.tpl=!!tc.checked;
  document.querySelectorAll("#owf [data-owpw]").forEach(function(e){var x=o.ex[+e.dataset.owi],k=e.dataset.pk;if(!x||(k!=="ws"&&k!=="wa"))return;var A=x[k]||(x[k]=[]),j=+e.dataset.owpw;if(j>=0&&j<20)A[j]=e.value===e.dataset.pv?"":e.value;});
  document.querySelectorAll("#owf [data-ows]").forEach(function(e){var x=o.ex[+e.dataset.owi];if(x&&+e.dataset.ows<x.s.length)x.s[+e.dataset.ows]=e.value;});
  document.querySelectorAll("#owf [data-oww]").forEach(function(e){var x=o.ex[+e.dataset.owi];if(x)x.w=e.value;});
  document.querySelectorAll("#owf [data-owbar]").forEach(function(e){var i=+e.dataset.owi,x=o.ex[i],ad=document.querySelector('#owf [data-owadd][data-owi="'+i+'"]');if(!x)return;
    x.bar=e.value;var t=barTot({bar:e.value,add:ad?ad.value:""},x.n);x.w=t===null?"":String(t);});}
/* the rows that carry at least one set, each with its catalogue item */
function owParse(o,cat){var out=[];(o.ex||[]).forEach(function(x){if(!x||typeof x.n!=="string"||!own(cat,x.n))return;var c=cat[x.n],wo=wOn(c.it,c.v),w=wo?num(x.w):null;w=w!==null&&w>0&&w<=999?Math.round(w*10)/10:0;
  /* A-090: one weight per kept set; a set field left empty (or at the main weight) follows the main weight */
  var s=[],ws=[],isB=barEx(c.it,c.v),bq=num(x.bar),bw=bq!==null&&bq>=0?bq:barW(x.n);(Array.isArray(x.s)?x.s:[]).slice(0,12).forEach(function(sv,j){var a=setsArr([sv]);if(!a.length)return;s.push(a[0]);
    var e=x.pw&&wo?psNum((x[isB?"wa":"ws"]||[])[j]):null;ws.push(e===null?w:Math.round(Math.min(PSMAX,isB?bw+e:e)*10)/10);});if(!s.length)return;
  out.push({c:c,n:x.n,s:s,w:w,bar:x.bar,ws:x.pw&&wo?ws:null});});return out;}
function owSave(){var o=owSt(),cat=favCatalog(),d=String(o.d||"");
  if(!dOK(d)){o.err="Please pick a day.";return false;}
  if(d>TODAY){o.err="That day lies in the future. Pick today or a past day.";return false;}
  var X=owParse(o,cat);if(!X.length){o.err="Log at least one set first.";return false;}
  if([4,6,8,10].indexOf(o.rpe)<0){o.err="Please choose how hard it was.";return false;}
  var rk0=rankOf(xpTotal()),L0=[lvUp(),lvLo()],exl={},exs={},wsO={},vsA=vsZero(),lgN=0,prs=[],wts=[],hold=o.rpe>=10;
  X.forEach(function(x){var it=x.c.it,v=x.c.v,K=it.k+"#"+v,s=x.s,w=x.w,sw=s,mix=!!(x.ws&&!psSame(x.ws));
    /* A-090: mixed weights → working weight = heaviest done; only its sets drive progression and the record */
    if(x.ws&&x.ws.length===s.length){if(mix){var pwk=psWork(s,x.ws);w=pwk.w;sw=pwk.ix.map(function(i){return s[i];});}else w=x.ws[0];}
    var r=Math.min.apply(null,sw),mx=Math.max.apply(null,sw),pv=own(D.ex,K)?D.ex[K]:null;
    /* newest by date wins; clean sets raise (more weight, or more reps at the same weight), never lower */
    if(!(pv&&pv.d&&pv.d>d)&&(!pv||w>(pv.w||0)||(w===(pv.w||0)&&r>(pv.r||0)))){var e={r:r,w:w,d:d,hold:hold,n:x.n,stall:0,s:sw.slice()};if(pv&&pv.lad)e.lad=pv.lad;D.ex[K]=e;}
    exs[K]=s.slice();if(mix)wsO[K]=x.ws.slice();exl[K]=[mx,w];if(barEx(it,v)){var xb=num(x.bar);if(xb!==null&&xb>=0&&xb<=60){D.bar=D.bar||{};D.bar[x.n]=xb;}}
    var sc=w*1000+mx,b=D.pr[K];if(b&&sc>b.sc)prs.push(x.n+": "+mx+(w?" × "+fmtKg(w)+" kg":""));if(!b||sc>b.sc)D.pr[K]={sc:sc,r:mx,w:w,d:d,n:x.n};
    var ptn=itPat(it,v);if(ptn)vsA[ptn]=Math.min(60,vsA[ptn]+s.length);if(ptn==="legs"||ptn==="hinge")lgN+=s.length;
    if((it.k==="fl_h"||it.k==="pl_h")&&v<=4&&r>=it.lo){var sk=it.k==="fl_h"?"flSt":"plSt";if(v>D.profile[sk])D.profile[sk]=v;}
    var pk=PATP[x.n];if(pk&&!(w>0)&&mx>(D.profile[pk]||0))D.profile[pk]=mx;
    if(wOn(it,v)&&w)wts.push(x.n+" "+(mix?psTxt(x.ws):fmtKg(w)+" kg")+" × "+r);});
  var nm=String(o.nm||"").trim().slice(0,40)||NAMES.OW,z=D.logs.length?D.logs[D.logs.length-1].d:"";
  var lg={d:d,id:"OW",t:nm,min:durOf(o.min,MINEST.OW),vs:vsA,vm:VMAP,lg:lgN>=6?1:0,rpe:o.rpe,note:String(o.note||"").slice(0,300),sum:wts.slice(0,4).join(", "),sk:[],ex:exl,exs:exs,pr:prs.length};if(Object.keys(wsO).length)lg.ws=wsO;
  if(o.tpl){var T=owTpls().slice(),tn={nm:nm,ex:X.map(function(x){return x.n;}).slice(0,OWMAX)},ti=-1;T.forEach(function(t,q){if(t.nm===nm)ti=q;});
    if(ti>=0)T[ti]=tn;else T.push(tn);D.owT=T.slice(-OWTMAX);}
  addLog(lg);if(d<z){CWC.k=RHC.k=HSC.k=ODC.k=IDI.k=TDI.k="";lvClr();}WK.key="";
  afterLog(rk0,prs,lg);var L1=[lvUp(),lvLo()],lu=[];if(L1[0]>L0[0])lu.push("Upper "+LVN[L1[0]]);if(L1[1]>L0[1])lu.push("Lower "+LVN[L1[1]]);if(lu.length&&!holdOn("str"))D._toastX=(D._toastX?D._toastX+" ":"")+"Level up: "+lu.join(" · ")+".";
  D._owOk="Logged for "+dLab(d)+": "+nm+"."+(D._toastX?" "+D._toastX:"");D._toastX="";D._ow=null;D._addq="";D.tab="verlauf";return true;}
function owAct(a,t){
  if(a==="owopen"){D._ow=owNew();D._owOk="";D._addq="";D.tab="own";save();render();window.scrollTo(0,0);return;}
  if(a==="owtpl"){var T0=owTpls(),tp=T0[+t.dataset.i];if(!tp)return;var ct=favCatalog(),o0=owNew();o0.nm=tp.nm;o0.tk=+t.dataset.i;o0.tpl=true;
    tp.ex.forEach(function(n){if(own(ct,n)&&o0.ex.length<OWMAX)o0.ex.push(owRow(n,ct));});D._ow=o0;D._owOk="";D._addq="";D.tab="own";save();render();window.scrollTo(0,0);return;}
  if(a==="owtdel"){var o1=owSt(),T1=owTpls().slice();if(o1.tk>=0&&o1.tk<T1.length){T1.splice(o1.tk,1);D.owT=T1;}o1.tk=-1;o1.tpl=false;save();render();return;}
  var o=owSt(),i=+t.dataset.i,x=o.ex[i];owRead();o.err="";o.at=-1;
  if(a==="owpick"){o.pick=true;D._addq="";}
  else if(a==="owshut"){o.pick=false;D._addq="";}
  else if(a==="owx"){var n=t.dataset.n,cat=favCatalog(),j=-1;o.ex.forEach(function(y,q){if(y.n===n)j=q;});
    /* each exercise once: a second add jumps to its row */
    if(j<0&&own(cat,n)&&o.ex.length<OWMAX){o.ex.push(owRow(n,cat));j=o.ex.length-1;}o.pick=false;D._addq="";o.at=j;}
  else if(a==="owset"){if(x&&x.s.length<OWSMAX)x.s.push(x.s.length?x.s[x.s.length-1]:"");o.at=i;}
  else if(a==="owsetrm"){if(x&&x.s.length>1)x.s.pop();o.at=i;}
  else if(a==="owpw"){if(x){if(x.pw){delete x.pw;delete x.ws;delete x.wa;}else x.pw=1;}o.at=i;}
  else if(a==="owrm"){if(x)o.ex.splice(i,1);}
  else if(a==="owrpe"){o.rpe=+t.dataset.v;}
  else if(a==="owcancel"){D._ow=null;D._addq="";D.tab="verlauf";save();render();window.scrollTo(0,0);return;}
  else if(a==="owsave"){if(owSave()){save();render();window.scrollTo(0,0);return;}}
  save();render();
  var r=o.at>=0?document.getElementById("owr-"+o.at):(a==="owpick"?document.getElementById("addp"):(a==="owsave"?document.getElementById("owerr"):null));if(r&&r.scrollIntoView)r.scrollIntoView({block:"center"});
  if(a==="owpick"){var qe=document.getElementById("addq");if(qe)qe.focus({preventScroll:true});}}
/* the picker: groups, search and favourites, every catalogue exercise (whatever was done, at the gym or at home) */
function owPick(o){var gmh=D.loc==="g"&&!kitOn()&&gymOn(),q=(D._addq||"").toLowerCase(),inW={},cat=favCatalog(),G=favGroups(),fv=(D.fav||[]).filter(function(n){return own(cat,n);}).sort();
  o.ex.forEach(function(x){inW[x.n]=1;});if(fv.length)G=[["★ Favourites",fv.map(function(n){return cat[n].it.opts[cat[n].v];})]].concat(G);
  var h='<div class="card addp" id="addp"><div class="sec"><h3>Add exercise</h3><p class="muted">From the catalogue. Each exercise once: picking it again jumps to its row.</p><label class="lab" for="addq">Search</label><input type="search" id="addq" placeholder="e.g. squat, row, plank" value="'+esc(D._addq||"")+'" autocomplete="off">';
  G.forEach(function(g,gi){var vis=g[1].filter(function(x){return !q||x.n.toLowerCase().indexOf(q)>=0;}).length;
    h+='<details class="fvg adg'+(vis?'':' hid')+'"'+(gi<1||q?" open":"")+'><summary>'+esc(g[0])+' <span class="muted fvc">'+vis+'</span></summary><div class="fvlist">'+g[1].map(function(x){var hid=q&&x.n.toLowerCase().indexOf(q)<0,gm=gmh&&!gymOK(x);/* A-086: missing here = grey, still selectable (logged from another gym) */
      return '<button type="button" class="fvrow adr'+(hid?" hid":"")+(inW[x.n]?" on":"")+(gm?" gymiss":"")+'" data-a="owx" data-n="'+esc(x.n)+'"><span class="st" aria-hidden="true">'+(inW[x.n]?"✓":"+")+'</span><span class="fn">'+esc(x.n)+'</span>'+(inW[x.n]?'<span class="gt">In workout</span>':'')+(gm?'<span class="gt">missing here</span>':'')+'</button>';}).join("")+'</div></details>';});
  return h+'<button type="button" class="lnk ctr" data-a="owshut">Close</button></div></div>';}
/* A-074: "Getting started" – one page with everything a new user needs: what the app does, where the data lives, the
   settings, the Extras, what to tap during training, logging and how progress works. Opens once right after the first
   onboarding of a new user (no entries yet) and any time under More. Plain words, no theme wording. */
function vGuide(){var sec=function(t,b){return '<div class="sec"><h3>'+t+'</h3>'+b+'</div>';},ul=function(a){return '<ul class="gd">'+a.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>';};
  var h='<button type="button" class="lnk bk" data-tab="start">← Today</button><div class="hero"><span class="eyebrow">Getting started</span><h2>How this app works</h2><p>Read it once, change anything later under More. You can open this page again from there.</p></div><div class="card guide">';
  h+=sec("1 · What it does",ul(["Every day it suggests one session of about 60–90 min: warm-up first, 5 min of cool-down at the end.","It plans from what you logged: your values, your week, your goal. Log your sets and it adapts.","Today shows the suggestion and your week; tap a day in the week strip to see what is planned."]));
  h+=sec("2 · Your data",ul(["Everything stays on this phone, in this browser. Nothing is sent anywhere.","So make a backup now and then (More → Data). Installed from the home screen? Use only that icon, the browser tab keeps its own data."])+'<button type="button" class="b" data-a="bkfile">Make a backup now</button>');
  h+=sec("3 · Settings",ul(["Focus, emphasis, skills and an optional goal decide what your sessions hold.","Gym or home, your equipment and fixed class days (e.g. kickboxing) shape the plan.","My gyms (More → Training): mark what a studio does not have, and every session uses only what is there.","The theme only changes looks and words."])+themeHTML("g")+'<button type="button" class="b" data-tab="mehr">Open all settings</button>');
  h+=sec("4 · Extras (off unless you switch them on)",ul(["Daily readiness check: tell the app you are tired and the session gets about a third fewer sets.","Weekly rest day, Other activity (classes, hikes), Easy week now.","Train together: share today's session as a text code; your partner gets the same exercises at their own level.","Hold: keep your level with less volume during busy weeks."]));
  h+=sec("5 · During training",ul(["Swap: another form of the same exercise. ⋯ menu: favourite, skip, never suggest, and “I can do this already” for a harder form.","Something hurts? Pick the area and the plan leaves those exercises out.","Limited time keeps the essentials; Field kit plans with what you have with you.","At the gym “Session focus” on the training page asks: Recommended, Legs, Upper body or Full body – your choice holds for today, the reason for the recommendation stands next to it and a hint says when the choice collides with yesterday or tomorrow.","Short on time? “"+esc(NAMES.EX)+"” under Training on Today builds a 30-minute session for upper body, lower body or full body, for today only; “Back to plan” undoes it.","Numbers: “3 × 8–12” = 3 sets of 8 to 12 reps; a tempo like 4-0-2-2 is spelled out; “How?” explains every exercise.","Bar exercises take the bar and the added weight in two fields."]));
  h+=sec("6 · Logging",ul(["Log your sets as you go; the last values are filled in.","+ Log own workout (Chronicle): your own session from the catalogue, today or a past day. Save it as a template to repeat it with one tap.","Other activity: sport without single exercises.","From your watch: in the watch app open the activity, export the original file (.fit, or the .zip it comes in) and open it under More → Watch import or on the run screen. You confirm each entry first; nothing leaves this phone."]));
  h+=sec("7 · Progress",ul(["Reach the top of the range in every set and the weight or the form goes up.","Blocks of 6 training weeks change the accent; the 6th week is lighter with a test.","A step back only comes after a real break of a movement, not when one exercise rests while others train the same muscles.","Levels on two axes, upper and lower body, grow with your training weeks."]));
  return h+'<button type="button" class="b red wide" data-tab="start">Start</button></div>';}
function vOwn(){var o=owSt(),cat=favCatalog(),h='<button type="button" class="lnk bk" data-tab="verlauf">← '+esc(W("chron"))+'</button>';
  h+='<div class="hero"><span class="eyebrow">Own workout</span><h2>'+esc(String(o.nm||"").trim()||"Log own workout")+'</h2><p>Put it together from the catalogue and log your sets. It counts like a planned session: targets, records, level and the plan ahead. Sport without exercises goes to Other activity.</p></div>';
  h+='<div id="owf"><div class="card"><div class="sec"><div class="grid2"><label for="ow_d">Day</label><input type="date" id="ow_d" data-ow="d" max="'+TODAY+'" value="'+esc(o.d||TODAY)+'">'+
    '<label for="ow_nm">Name (optional)</label><input type="text" id="ow_nm" data-ow="nm" maxlength="40" placeholder="'+esc(NAMES.OW)+'" value="'+esc(o.nm||"")+'"></div><label class="chk owtc"><input type="checkbox" id="ow_tpl" data-ow="tpl"'+(o.tpl?' checked':'')+'> Save as template (repeat it later with one tap)</label>'+(o.tk>=0?'<button type="button" class="lnk" data-a="owtdel">✕ Delete this template</button>':'')+'</div>';
  h+='<div class="sec"><h3>Exercises</h3>'+(o.ex.length?'':'<p class="muted">No exercise yet.</p>');
  o.ex.forEach(function(x,i){var c=own(cat,x.n)?cat[x.n]:null;if(!c){h+='<div class="owx" id="owr-'+i+'"><b>'+esc(x.n)+'</b><p class="muted">Not in the catalogue of this version.</p><button type="button" class="lnk" data-a="owrm" data-i="'+i+'">✕ Remove</button></div>';return;}
    var it=c.it,v=c.v,isS=it.unit==="s"||/^s\b/.test(it.unit||""),pv=own(D.ex,it.k+"#"+v)?D.ex[it.k+"#"+v]:null,lt=lastTxt(it,v,pv);
    h+='<div class="owx'+(o.at===i?" on":"")+'" id="owr-'+i+'"><b>'+esc(x.n)+'</b><span class="muted"> · '+esc(it.lo+"–"+it.hi+" "+it.unit)+(lt?' · last: '+esc(lt):'')+'</span><div class="inp">';
    if(barEx(it,v)){var ob=x.bar!=null&&x.bar!==""?x.bar:barW(x.n),ow=num(x.w),oa=ow===null?"":Math.max(0,ow-(num(ob)||0));
      h+='<div class="barp"><label>Bar kg<input type="number" step="0.5" min="0" inputmode="decimal" data-ow="bar" data-owi="'+i+'" data-owbar="1" value="'+esc(ob)+'"></label><label>Added kg<input type="number" step="0.5" min="0" inputmode="decimal" data-ow="add" data-owi="'+i+'" data-owadd="1" value="'+esc(oa)+'"></label></div>';}
    else if(wOn(it,v))h+='<label>kg<input type="number" step="0.5" inputmode="decimal" data-ow="w" data-owi="'+i+'" data-oww="1" value="'+esc(x.w)+'"></label>';
    var opk=wOn(it,v),opw=opk&&!!x.pw,obk=barEx(it,v)?"wa":"ws",om=opw?String(obk==="wa"?oa:(x.w||"")):"";
    x.s.forEach(function(sv,j){var pe=opw?(x[obk]||[])[j]:null;h+='<label>'+(j+1)+'.<input type="number" inputmode="numeric" data-ow="s" data-owi="'+i+'" data-ows="'+j+'" value="'+esc(sv)+'" placeholder="'+esc(String(it.lo))+'" aria-label="'+esc(x.n)+' set '+(j+1)+(isS?" seconds":" "+it.unit)+'">'+
      (opw?'<input type="number" step="0.5" min="0" inputmode="decimal" class="psw" data-ow="pw" data-owi="'+i+'" data-owpw="'+j+'" data-pk="'+obk+'" data-pv="'+esc(om)+'" value="'+esc(pe!=null&&pe!==""?pe:om)+'" aria-label="'+esc(x.n)+' set '+(j+1)+(obk==="wa"?" added kg":" kg")+'">':'')+'</label>';});
    h+='</div>'+(opw?'<p class="muted psl">Each set: reps, then '+(obk==="wa"?'added kg':'kg')+'</p>':'')+'<div class="row owr"><button type="button" class="lnk" data-a="owset" data-i="'+i+'">+ Set</button>'+(opk?'<button type="button" class="lnk psk'+(opw?' on':'')+'" data-a="owpw" data-i="'+i+'">'+(opw?'Same kg for all':'kg per set')+'</button>':'')+(x.s.length>1?'<button type="button" class="lnk" data-a="owsetrm" data-i="'+i+'">− Set</button>':'')+'<button type="button" class="lnk" data-a="owrm" data-i="'+i+'">✕ Remove</button></div></div>';});
  h+=(o.pick?'':(o.ex.length<OWMAX?'<button type="button" class="b wide addb" data-a="owpick">+ Add exercise</button>':'<p class="muted">At most '+OWMAX+' exercises.</p>'))+'</div></div>'+(o.pick?owPick(o):'');
  h+='<div class="card"><div class="sec"><label class="lab" for="ow_min">Duration min</label><input type="number" id="ow_min" class="dur" inputmode="numeric" step="5" min="5" max="900" data-ow="min" value="'+esc(o.min)+'" placeholder="'+MINEST.OW+'">'+
    '<p class="q" id="owrq">'+W("battle")+'</p><div class="seg" role="group" aria-labelledby="owrq">'+[[4,"Easy"],[6,"Fine"],[8,"Hard"],[10,"At the limit"]].map(function(r){return '<button type="button" class="b'+(o.rpe===r[0]?" on":"")+'" data-a="owrpe" data-v="'+r[0]+'" aria-pressed="'+(o.rpe===r[0])+'">'+r[1]+'</button>';}).join("")+'</div>'+
    '<label class="lab" for="ow_note">Note (optional)</label><textarea id="ow_note" data-ow="note" maxlength="300">'+esc(o.note||"")+'</textarea>'+
    '<button type="button" class="b red wide" data-a="owsave">Log own workout</button>'+(o.err?'<p class="warn" id="owerr" role="alert">'+esc(o.err)+'</p>':'')+'<button type="button" class="lnk ctr" data-a="owcancel">Cancel</button></div></div></div>';
  return h;}
function vKick(){
  var dy=day(),f=dy.fin,c=ctx(TODAY);
  return back()+'<div class="hero"><span class="eyebrow">'+esc(W("kday"))+'</span><h2>Kickboxing</h2><p>No handstand today, wrists and shoulders get enough work.</p></div>'+blockHTML(KM_PRE,0,"KI",dy,"h",c,true)+blockHTML(KMPOST(),1,"KI",dy,"h",c,false)+
    '<div class="card"><div class="sec">'+durHTML(f,90)+'</div><div class="sec">'+rpeHTML(f)+'<label class="lab" for="f_note">Note (optional)</label><textarea id="f_note" data-fin="note">'+esc(f.note)+'</textarea><button type="button" class="b red wide" data-a="savekick">Log kickboxing</button>'+(f.err?'<p class="warn" role="alert">'+esc(f.err)+'</p>':'')+'</div></div>';
}
var THEMES={
 templar:{n:"Black Templars",sw:["#0c0c0d","#ece5d3","#c0141f"],emb:'<rect x="2" y="2" width="96" height="96" rx="12" fill="#ece5d3" stroke="#c0141f" stroke-width="4"/><g fill="#0c0c0d"><g transform="rotate(0 50 50)"><path d="M43 50Q45 27 27 9H73Q55 27 57 50Z"/></g><g transform="rotate(90 50 50)"><path d="M43 50Q45 27 27 9H73Q55 27 57 50Z"/></g><g transform="rotate(180 50 50)"><path d="M43 50Q45 27 27 9H73Q55 27 57 50Z"/></g><g transform="rotate(270 50 50)"><path d="M43 50Q45 27 27 9H73Q55 27 57 50Z"/></g><circle cx="50" cy="50" r="9"/></g>',
   ranks:["Aspirant","Neophyte","Initiate","Crusader","Veteran Crusader","Sword Brother","Castellan","Marshal","Emperor's Champion"],
   toast:["Logged. The Emperor sees your toil.","Logged. Another step in the crusade.","Logged. The blade grows sharper.","Logged. Honour to the diligent."],up:"The Emperor marks your ascent.",morn:"Morning litany"},
 sanguine:{n:"Sanguinius",sw:["#110909","#e8c06a","#a3111c"],emb:'<rect x="2" y="2" width="96" height="96" rx="12" fill="#3a0a0f" stroke="#e8c06a" stroke-width="4"/><g fill="#e8c06a"><path d="M47 60C36 42 22 34 6 34C16 40 20 46 22 52C14 50 8 52 4 56C14 58 20 62 24 68C32 64 42 63 47 66Z"/><path transform="translate(100 0) scale(-1 1)" d="M47 60C36 42 22 34 6 34C16 40 20 46 22 52C14 50 8 52 4 56C14 58 20 62 24 68C32 64 42 63 47 66Z"/><rect x="47" y="22" width="6" height="58" rx="2"/><rect x="38" y="30" width="24" height="5" rx="2"/></g>',
   ranks:["Aspirant","Neophyte","Initiate","Battle Angel","Veteran Angel","Sanguinary Guard","Captain","Chapter Master","Herald of Sanguinius"],
   toast:["Logged. The Angel would be proud.","Logged. Wings of gold, will of iron.","Logged. Nobility in every rep.","Logged. Rise, and rise again."],up:"Your wings grow stronger.",morn:"Morning devotion"},
 sisters:{n:"Sisters of Battle",sw:["#0a0a0b","#f2ebe0","#9b0f1a"],emb:'<rect x="2" y="2" width="96" height="96" rx="12" fill="#141316" stroke="#9b0f1a" stroke-width="4"/><g fill="#f2ebe0"><path d="M50 12C42 26 41 42 50 58C59 42 58 26 50 12Z"/><path d="M47 56C30 54 18 40 26 28C30 26 34 28 34 32C32 38 36 46 47 50Z"/><path d="M53 56C70 54 82 40 74 28C70 26 66 28 66 32C68 38 64 46 53 50Z"/><rect x="32" y="56" width="36" height="7" rx="2"/><path d="M45 63L50 86L55 63Z"/><path d="M40 63C34 70 30 76 26 78C34 79 40 74 44 66Z"/><path d="M60 63C66 70 70 76 74 78C66 79 60 74 56 66Z"/></g>',
   ranks:["Postulant","Novitiate","Sister Militant","Sister Superior","Veteran Superior","Palatine","Canoness","Canoness Superior","Living Saint"],
   toast:["Logged. Faith is your armour.","Logged. The Emperor protects, Sister.","Logged. Another prayer answered in sweat.","Logged. Your devotion burns bright."],up:"Your faith is rewarded.",morn:"Morning prayer"},
 slaanesh:{n:"Slaanesh",sw:["#100914","#f39ce4","#a8248f"],emb:'<rect x="2" y="2" width="96" height="96" rx="12" fill="#2a1030" stroke="#f07ad8" stroke-width="4"/><g fill="#f39ce4"><path transform="rotate(-70 50 70)" d="M50 24C41 42 41 58 50 70C59 58 59 42 50 24Z"/><path transform="rotate(-35 50 70)" d="M50 24C41 42 41 58 50 70C59 58 59 42 50 24Z"/><path transform="rotate(0 50 70)" d="M50 24C41 42 41 58 50 70C59 58 59 42 50 24Z"/><path transform="rotate(35 50 70)" d="M50 24C41 42 41 58 50 70C59 58 59 42 50 24Z"/><path transform="rotate(70 50 70)" d="M50 24C41 42 41 58 50 70C59 58 59 42 50 24Z"/></g><circle cx="50" cy="66" r="6" fill="#2a1030"/>',
   ranks:["Seeker","Devotee","Hedonist","Bliss-Bringer","Exalted","Champion of Excess","Herald","Daemon Prince","Chosen of the Prince"],
   toast:["Logged. Exquisite. More!","Logged. Perfection is a habit.","Logged. Delicious burn.","Logged. Nothing in moderation."],up:"Such perfection. The Prince is pleased.",morn:"Morning indulgence"},
 love:{n:"Love of my life",sw:["#140c10","#ffd6e4","#c2185b"],emb:'<rect x="2" y="2" width="96" height="96" rx="12" fill="#ffe3ec" stroke="#c2185b" stroke-width="4"/><g fill="#c2185b"><path d="M50 82C24 64 12 50 12 34C12 22 21 14 32 14C40 14 46 19 50 26C54 19 60 14 68 14C79 14 88 22 88 34C88 50 76 64 50 82Z"/></g><path d="M30 34C30 27 35 23 40 24" stroke="#ffe3ec" stroke-width="4" fill="none" stroke-linecap="round"/>',
   ranks:["Spark","Sweetheart","Darling","Heartbeat","Sunshine","Shining Star","Queen of the Gym","Legend of my Heart","Love of my Life"],
   toast:["Logged. I'm so proud of you, every single time.","Logged. You're the best girlfriend in the world, and now an even stronger one.","Logged. Strong, beautiful and all mine.","Logged. You light up every room, and every rep.","Logged. Watching you grow stronger is my favourite thing.","Logged. I'd choose you in every lifetime, and every gym.","Logged. You did that. I'm grinning like an idiot.","Logged. My heart does a little happy dance for you.","Logged. You're even more amazing than yesterday.","Logged. Somewhere, I'm bragging about you right now.","Logged. You make hard things look beautiful.","Logged. Proud of you. Always. No matter what.","Logged. You are my favourite person, and today you proved why again.","Logged. Go get a hug, you earned it. From me. Lots of them.","Logged. You + discipline = my heart melting.","Logged. Thank you for being you. I love you."],
   ups:["","Sweetheart already. Of course you are.","Darling! I knew it from the first day.","Heartbeat: you make mine faster, you know that?","Sunshine! You brighten my days and now your stats too.","Shining Star. I'm the luckiest person alive.","Queen of the Gym. Crown well deserved, my queen.","Legend of my Heart. You always were.","Love of my Life. The highest rank there is, and you've had it with me since the beginning."],
   up:"Look at you go, love. I'm so proud.",
   morns:["Good morning, beautiful","Morning, sunshine","Rise and shine, my love","Good morning, my favourite person","Morning, gorgeous","Hello, sleepyhead. I love you"],
   notes:["Reminder: I love you more than rest days.","You're stronger than you think, and loved more than you know.","Every rep you do, I'm cheering for you.","You don't have to be perfect. You're already perfect to me.","Hard day? Then an easy session counts double. Love you.","I'm proud of you for showing up. Every time.","You make my world better just by being in it.","Small steps, big love.","Fun fact: you're my favourite notification.","Whatever today brings, you've got this. And you've got me.","I fall for you a little more every day.","Drink some water, stretch a bit, and remember I adore you.","You're the best part of my day.","Strong body, kind heart, beautiful soul. That's you.","If you skip today, I still love you. If you train, I love you too. Win-win.","You and me, always."],
   hon:{first:"First Kiss",dawn:"Morning Sunshine",week:"Seven Days of You",unbroken:"Unstoppable Heart",pilgrim:"Marathon of Love",march:"100 km of Proud",zealot:"Core of Steel, Heart of Gold",trial:"Brave Heart",records:"Record Queen",centurion:"100 Reasons to Be Proud",ascend:"Sky High",inverted:"Head Over Heels",lever:"Gravity-Defying Love"},
   morn:"Good morning, beautiful"},
 nurgle:{n:"Nurgle",sw:["#0f110a","#c5d86d","#566616"],emb:'<rect x="2" y="2" width="96" height="96" rx="12" fill="#212518" stroke="#8a9a3a" stroke-width="4"/><g fill="#c5d86d"><ellipse cx="50" cy="58" rx="13" ry="20"/><circle cx="50" cy="34" r="9"/><ellipse cx="32" cy="44" rx="16" ry="9" transform="rotate(-30 32 44)" opacity=".55"/><ellipse cx="68" cy="44" rx="16" ry="9" transform="rotate(30 68 44)" opacity=".55"/><path d="M38 56L24 62M38 64L24 74M62 56L76 62M62 64L76 74M44 74L36 86M56 74L64 86" stroke="#c5d86d" stroke-width="3" stroke-linecap="round"/></g><circle cx="46" cy="32" r="2.5" fill="#212518"/><circle cx="54" cy="32" r="2.5" fill="#212518"/>',
   ranks:["Blighted","Rotling","Plague Acolyte","Plaguebearer","Blightbringer","Rotting Champion","Lord of Decay","Herald of Grandfather","Chosen of Grandfather"],
   toast:["Logged."],up:"Grandfather is pleased.",morn:"Good morning, rotling"},
 plain:{n:"Plain",sw:["#0e1013","#e8ebf0","#2f6fd8"],emb:'<rect x="2" y="2" width="96" height="96" rx="12" fill="#e8ebf0"/><g fill="#2f6fd8"><rect x="16" y="34" width="12" height="32" rx="3"/><rect x="72" y="34" width="12" height="32" rx="3"/><rect x="8" y="40" width="8" height="20" rx="2"/><rect x="84" y="40" width="8" height="20" rx="2"/><rect x="28" y="46" width="44" height="8" rx="3"/></g>',
   ranks:["Starter","Regular","Committed","Athlete","Strong","Advanced","Expert","Elite","Legend"],
   toast:["Logged. Nice work.","Logged. Consistency wins.","Logged. One more in the bank.","Logged. Keep it up."],up:"Level up!",morn:"Morning routine"}
};
/* Extra flavour per theme: messages, daily notes, rank-up lines, badge names and UI words. */
var THX={
 templar:{
  toast:["Logged. The Emperor sees your toil.","Logged. Another step in the crusade.","Logged. The blade grows sharper.","Logged. Honour to the diligent.","Logged. Weakness purged, one rep at a time.","Logged. Your oath holds, brother.","Logged. Iron in the arms, faith in the heart.","Logged. The Marshal would nod in approval.","Logged. No pity, no remorse, no skipped sets.","Logged. Your armour fits a little better today.","Logged. Sigismund himself trained like this.","Logged. The crusade marches on, and so do you.","Logged. Sweat is the prayer of the faithful.","Logged. Another heretic named Laziness falls.","Logged. Steel your body as you steel your will.","Logged. Rest now. Tomorrow, the crusade continues."],
  ups:["","Neophyte. You have taken the first oath.","Initiate. The Chapter sees potential in you.","Crusader. You fight among the faithful now.","Veteran Crusader. Scars and strength in equal measure.","Sword Brother. Few earn this blade.","Castellan. Others look to you for strength.","Marshal. The crusade follows your lead.","Emperor's Champion. None stand above you in faith or deed."],
  morns:["Rise, brother. The crusade awaits","Dawn breaks over the crusade","Morning litany: steel your body","The Emperor does not sleep. Rise","A new day, a new oath"],
  notes:["Suffer not the rest day to become a rest week.","Faith without effort is merely hope.","The strongest armour is forged in repetition.","Even a single clean rep is a victory over weakness.","Discipline is a weapon. Keep it sharp.","The crusade is long. Pace yourself, never stop.","A tired body still obeys a determined mind.","Purity of form before weight of iron.","Recovery is not weakness. It is preparation for war.","Your will is the blade. Training is the whetstone.","Every morning routine is a small vow kept.","The enemy you fight today is yesterday's limit.","Stand tall. Shoulders back. A Templar does not slouch.","Rest well, for the Emperor needs you strong.","No crusade was won in a single day.","Doubt is the first heresy. Begin anyway."],
  hon:{first:"First Oath",dawn:"Dawn Vigil",week:"Iron Week",unbroken:"Unbroken",pilgrim:"Pilgrim",march:"Long March",zealot:"Zealot of the Blitz",trial:"Trial of Strength",records:"Record Breaker",centurion:"Centurion",ascend:"Ascension",inverted:"World Upside Down",lever:"Lever of Faith"},
  ui:{exp:"Deep strike",bkrem:"Secure the archives",orders:"Your orders for today",battle:"How hard was the battle?",wsets:"Whetting sets",anchor:"Oath lift",oath:"Oath of induction",begin:"Begin the crusade",chron:"Chronicle",crusade:"Your crusade",focus:"Where to focus",honours:"Honours",records:"Personal records",rank:"Rank",title:"Crusade Training Book",sub:"Induction of a new recruit",ready:"The crusade begins. The Emperor watches over you.",welcome:"Your personal training book: it plans each day from what you did before. Everything stays on this phone.",newrec:"New record! ",newhon:"Honour earned: "}},
 sanguine:{
  toast:["Logged. The Angel would be proud.","Logged. Wings of gold, will of iron.","Logged. Nobility in every rep.","Logged. Rise, and rise again.","Logged. The red thirst is quenched by effort.","Logged. Grace and strength, as the Angel taught.","Logged. Your form is a work of art.","Logged. The Sanguinary Guard takes note.","Logged. Beauty is forged in discipline.","Logged. Another golden feather for your wings.","Logged. Baal's sun shines on your progress.","Logged. Strength worthy of a son of the Angel.","Logged. The Black Rage has nothing on your focus.","Logged. Noble work, brother.","Logged. Your sacrifice today is your glory tomorrow.","Logged. Fly higher tomorrow."],
  ups:["","Neophyte. The Angel's blood stirs in you.","Initiate. Your wings begin to form.","Battle Angel. You take to the sky.","Veteran Angel. Grace earned in many battles.","Sanguinary Guard. Gold suits you.","Captain. Lead with the Angel's nobility.","Chapter Master. Baal stands behind you.","Herald of Sanguinius. You embody the Angel's light."],
  morns:["Morning devotion under Baal's sun","Rise, angel","Golden light, golden effort","The Angel's sons rise early","A noble morning begins"],
  notes:["Grace is strength under control.","Beauty in form, power in purpose.","Nobility is shown in what you do when no one watches.","Sanguinius fell so that others could rise. Rise.","Control the thirst. Channel it into effort.","A clean rep is a beautiful rep.","Spread your wings: mobility is freedom.","The Angel valued art. Make your training art.","Your blood is gold. Treat your body accordingly.","Rest is part of glory. Even angels land.","Each morning is a chance to be noble.","Strength without grace is merely force.","Fly high, land soft.","Sacrifice a little comfort for a lot of strength.","The best warriors are also the most graceful.","Shine, son of the Angel."],
  hon:{first:"First Feather",dawn:"Dawn over Baal",week:"Seven Golden Days",unbroken:"Unbroken Wings",pilgrim:"Pilgrim of Baal",march:"Long Flight",zealot:"Core of Gold",trial:"Trial of the Angel",records:"Golden Records",centurion:"Hundred Feathers",ascend:"Ascension of the Angel",inverted:"Angelic Inversion",lever:"Wings of Lever"},
  ui:{exp:"Angel's strike",gset:"Swear a blood oath",bkrem:"Preserve the annals",orders:"Your duty for today",wsets:"Rising sets",anchor:"Angel's lift",battle:"How fierce was the fight?",oath:"Blood oath",begin:"Spread your wings",chron:"Annals",crusade:"Your ascent",focus:"Counsel of the Angel",honours:"Golden honours",records:"Golden records",rank:"Rank",title:"Angel's Training Book",sub:"A new son of the Angel",ready:"Your ascent begins. The Angel watches over you.",welcome:"Your personal training book: it plans each day from what you did before. Everything stays on this phone.",newrec:"New golden record! ",newhon:"Golden honour earned: "}},
 sisters:{
  toast:["Logged. Faith is your armour.","Logged. The Emperor protects, Sister.","Logged. Another prayer answered in sweat.","Logged. Your devotion burns bright.","Logged. The flame of faith grows stronger.","Logged. Saint Celestine would be proud.","Logged. Purity of body, purity of soul.","Logged. Your litanies are spoken in reps.","Logged. Righteous effort, righteous rewards.","Logged. The Ecclesiarchy records your devotion.","Logged. Your faith is your strength, Sister.","Logged. Each rep a bead on your rosarius.","Logged. The heretic called Weakness burns.","Logged. Sing the litany of strength once more.","Logged. Your order is proud of you.","Logged. Rest, Sister. Faith renews in sleep."],
  ups:["","Novitiate. Your training in faith begins.","Sister Militant. You bear arms for the Emperor.","Sister Superior. You lead your squad with devotion.","Veteran Superior. Your faith has been tested and holds.","Palatine. Your order looks to you.","Canoness. You lead an order of the faithful.","Canoness Superior. Your devotion is legend.","Living Saint. The Emperor's light shines through you."],
  morns:["Morning prayer, Sister","Rise in faith","The flame burns at dawn","Matins of strength","A blessed morning, Sister"],
  notes:["Faith is a muscle. Train it daily.","The Emperor protects those who protect their bodies.","Devotion is not a feeling. It is a practice.","Light the flame: one small session counts.","A Sister's strength is her discipline.","Purity of form before speed of rep.","Celestine rose again. So can you, after any break.","Prayer and training share one secret: consistency.","Rest is holy. Even saints sleep.","Hymns are sung in breaths. Breathe through the effort.","Your armour is faith. Your shield is routine.","The Emperor asks for devotion, not perfection.","Burn doubt with action.","Every morning routine is a small act of devotion.","Stand straight. Faith deserves good posture.","Strength in faith, faith in strength."],
  hon:{first:"First Prayer",dawn:"Matins Kept",week:"Seven Days of Devotion",unbroken:"Unbroken Faith",pilgrim:"Pilgrimage",march:"Long Pilgrimage",zealot:"Core of Faith",trial:"Trial of Faith",records:"Blessed Records",centurion:"Hundred Prayers",ascend:"Ascension",inverted:"Miracle of Balance",lever:"Lever of Devotion"},
  ui:{exp:"Swift penance",gset:"Take a vow",bkrem:"Copy the sacred records",orders:"Your devotions for today",wsets:"Prayer sets",anchor:"Vow lift",battle:"How hard was the trial?",oath:"Vows of the order",begin:"Take the vows",chron:"Chronicle of faith",crusade:"Your path of faith",focus:"Counsel of the Canoness",honours:"Blessings",records:"Blessed records",rank:"Rank",title:"Book of Devotion",sub:"A new Sister of the order",ready:"Your vows are taken. The Emperor protects, Sister.",welcome:"Your personal training book: it plans each day from what you did before. Everything stays on this phone.",newrec:"A blessed record! ",newhon:"Blessing received: "}},
 slaanesh:{
  toast:["Logged. Exquisite. More!","Logged. Perfection is a habit.","Logged. Delicious burn.","Logged. Nothing in moderation.","Logged. Every rep a sensation.","Logged. The pursuit of perfection continues.","Logged. Feel that? That's progress.","Logged. Excess suits you.","Logged. The Prince adores your dedication.","Logged. Indulge in another set tomorrow.","Logged. Beautiful form. Divine burn.","Logged. Pain is merely intense sensation.","Logged. You crave improvement. Good.","Logged. Your reflection approves.","Logged. Rest, then indulge again.","Logged. Flawless. Almost. Again tomorrow."],
  ups:["","Devotee. You have tasted progress.","Hedonist. You crave more.","Bliss-Bringer. Your effort is intoxicating.","Exalted. Perfection draws near.","Champion of Excess. Nothing is enough.","Herald. Your devotion sings.","Daemon Prince. Ascension achieved.","Chosen of the Prince. Perfection, embodied."],
  morns:["Morning indulgence","Wake to sensation","A perfect morning awaits","Stretch, and savour it","Rise, devotee"],
  notes:["Perfection is not a goal. It is a habit.","Savour the burn.","Moderation is for those who fear greatness.","Treat your stretches like a luxury.","Excess in effort, moderation in nothing but rest.","The mirror is your judge. Impress it.","Every sensation is information.","Beauty demands discipline.","A perfect rep is better than ten sloppy ones.","Rest is an indulgence. Enjoy it fully.","Crave progress, not approval.","Your body is your masterpiece.","Pleasure in effort is the secret of champions.","Try the harder variation. You know you want to.","Elegance is strength made visible.","Never enough. Always more."],
  hon:{first:"First Taste",dawn:"Morning Indulgence",week:"Seven Days of Excess",unbroken:"Insatiable",pilgrim:"Marathon of Sensation",march:"Hundred Kilometres of Bliss",zealot:"Core of Desire",trial:"Trial of Perfection",records:"Perfectionist",centurion:"Hundred Indulgences",ascend:"Ascension",inverted:"Delightfully Upside Down",lever:"Exquisite Lever"},
  ui:{exp:"Quick indulgence",gset:"Name your desire",bkrem:"Treasure every moment",orders:"Today's indulgence",wsets:"Teaser sets",anchor:"Signature lift",battle:"How intense was it?",oath:"Pact of perfection",begin:"Begin the pursuit",chron:"Indulgences",crusade:"Your pursuit",focus:"Whispers of the Prince",honours:"Indulgences",records:"Perfect records",rank:"Rank",title:"Book of Perfection",sub:"A new devotee",ready:"The pursuit of perfection begins.",welcome:"Your personal training book: it plans each day from what you did before. Everything stays on this phone.",newrec:"Exquisite new record! ",newhon:"Indulgence earned: "}},
 nurgle:{
  toast:["Logged. Grandfather is pleased with your perseverance.","Logged. Endure, and endure again.","Logged. Rot cannot stop the persistent.","Logged. Your resilience grows like a fine mould.","Logged. Sweat is merely a gift shared.","Logged. Slow and steady, like decay.","Logged. Nothing lasts, except your stubbornness.","Logged. Grandfather chuckles warmly.","Logged. The flies buzz in approval.","Logged. Toughness, the true blessing.","Logged. Another day, another layer of resilience.","Logged. Pain fades. Persistence remains.","Logged. You are pleasingly unkillable.","Logged. Share the joy: tell someone about your workout.","Logged. Grandfather's garden blooms with your effort.","Logged. Rest now, my little rotling. Grow strong."],
  ups:["","Rotling. Grandfather notices you.","Plague Acolyte. You endure where others quit.","Plaguebearer. Count your reps like blessings.","Blightbringer. Your resilience spreads.","Rotting Champion. Nothing stops you.","Lord of Decay. Unbreakable, unbothered.","Herald of Grandfather. Jovial and relentless.","Chosen of Grandfather. Eternal endurance."],
  morns:["Good morning, my little rotling","Rise from the compost","Another glorious, damp morning","Stretch those creaking joints","Grandfather wakes you gently"],
  notes:["Endurance is the greatest gift.","Everything decays. Your habits don't have to.","Slow progress is still progress. Ask any mould.","Toughness is built, not born.","Grandfather loves you, especially on hard days.","A cold is no excuse. Well, sometimes it is. Rest.","Persistence beats talent when talent skips leg day.","Share your strength, like a generous cough.","Embrace the burn. It means you're alive.","Rot is patient. Be patient.","Creaky joints? Morning routine. Grandfather insists.","The garden grows one rep at a time.","Resilience is just stubbornness with good manners.","Nothing is permanent except your consistency.","Laugh at fatigue. Grandfather does.","Endure today, flourish tomorrow."],
  hon:{first:"First Spore",dawn:"Damp Dawns",week:"Week of Persistence",unbroken:"Unkillable",pilgrim:"Marathon of Rot",march:"Hundred Kilometres of Endurance",zealot:"Core of Iron Mould",trial:"Trial of Endurance",records:"Blossoming Records",centurion:"Hundred Blessings",ascend:"Rising from the Mire",inverted:"Upside-Down Fly",lever:"Lever of Patience"},
  ui:{exp:"Brief blight",gset:"Make a promise",bkrem:"Preserve the garden",orders:"Today's blessings",wsets:"Easing-in sets",anchor:"Steadfast lift",battle:"How much did you endure?",oath:"Grandfather's welcome",begin:"Begin enduring",chron:"The tally",crusade:"Your endurance",focus:"Grandfather's advice",honours:"Blessings",records:"Blossoming records",rank:"Rank",title:"Book of Endurance",sub:"A new rotling joins the garden",ready:"Welcome to the garden. Grandfather is delighted.",welcome:"Your personal training book: it plans each day from what you did before. Everything stays on this phone.",newrec:"New record, blossoming beautifully! ",newhon:"Blessing received: "}},
 love:{ui:{exp:"Express",holdx:"Keep it steady, love",obhi:"Welcome, love.",kday:"Class day, love",rdx:"Daily readiness check",rdq:"How do you feel today, love?",pause:"Take a break, love",resume:"Back to it, love",paused:"On a break",healed:"All better",comeback:"Gentle return",plat:"A quiet stretch, love",goal:"Your dream",gset:"Name your dream",gdone:"Dream come true",gstep:"Closer to your dream",bkrem:"Keep our memories safe",orders:"Your plan for today, love",wsets:"Gentle warm-up sets",anchor:"Your steady lift",battle:"How did it feel, love?",oath:"Made with love, just for you",begin:"Let's start, love",chron:"Memories",crusade:"Your journey",focus:"Little tips from me",honours:"Your badges",records:"Your records (I'm so proud)",rank:"Your rank in my heart",title:"Your Training Book ♥",sub:"For the love of my life",ready:"All set. You're going to be amazing, love.",welcome:"Hello, love of my life. I made this for you: a training book that plans each day from what you did before. Everything stays on your phone.",newrec:"New record, my champion! ",newhon:"New badge, love (I'm so proud): "}},
 plain:{
  toast:["Logged. Nice work.","Logged. Consistency wins.","Logged. One more in the bank.","Logged. Keep it up.","Logged. Solid session.","Logged. Progress is progress.","Logged. Future you says thanks.","Logged. Well done.","Logged. That counts.","Logged. Good job showing up.","Logged. Strong work today.","Logged. Another brick in the wall.","Logged. You're building a habit.","Logged. Great effort.","Logged. On track.","Logged. Rest well."],
  ups:["","Regular. You're building a habit.","Committed. Consistency is paying off.","Athlete. You train like one now.","Strong. Visible progress.","Advanced. Few get this far.","Expert. You know what you're doing.","Elite. Top level consistency.","Legend. Seriously impressive."],
  morns:["Good morning","Morning routine","Start the day moving","Wake up and stretch","Good morning, let's move"],
  notes:["Consistency beats intensity.","A short session is better than none.","Sleep is part of training.","Form first, then load.","Small steps add up.","Rest days are training days for recovery.","Drink water.","Progress is rarely linear. Keep going.","Move a little every day.","Your future self will thank you.","Showing up is half the work.","Easy days make hard days possible.","Track it, then improve it.","Don't compare, just improve.","Stretching counts.","Keep it simple."],
  hon:{first:"First entry",dawn:"Morning habit",week:"7-day streak",unbroken:"Four strong weeks",pilgrim:"Marathon distance",march:"100 km",zealot:"Blitz Master",trial:"Skill Trial done",records:"Record breaker",centurion:"100 sessions",ascend:"First muscle-up",inverted:"Freestanding handstand",lever:"Front lever"},
  ui:{exp:"Express",holdx:"Hold",obhi:"Welcome.",kday:"Class day",rdx:"Daily readiness check",rdq:"How do you feel today?",pause:"Pause training",resume:"Resume training",paused:"Training paused",healed:"Healed",comeback:"Comeback",plat:"Plateau",goal:"Goal",gset:"Set a goal",gdone:"Goal reached",gstep:"Goal step",orders:"Today's plan",battle:"How hard was it?",oath:"Setup",begin:"Let's go",chron:"Log",crusade:"Your plan",wsets:"Warm-up sets",anchor:"Anchor",focus:"Where to focus",honours:"Badges",records:"Personal records",rank:"Level",title:"Training Book",sub:"Set up your training",ready:"All set. Your first plan is ready.",welcome:"Your personal training book: it plans each day from what you did before. Everything stays on this phone.",newrec:"New record! ",newhon:"Badge earned: "}}
};
Object.keys(THX).forEach(function(k){if(own(THEMES,k))Object.keys(THX[k]).forEach(function(f){THEMES[k][f]=THX[k][f];});});
/* A-046 (L8): more daily lines and finish messages per theme (16 → 60 each), picked without repetition within a pass;
   the love theme is left out (decision of the captain, its notes stay encrypted). */
var TXX={
 templar:{notes:["The blade is sharpened in silence, not in battle.","Every set is a vow kept.","Rest is part of the crusade, not a retreat.","Doubt is a heretic. Train it out.","Discipline outlasts motivation.","Armour is forged one blow at a time.","The crusade is long. Pace yourself and march.","A clean rep honours the cause more than a fast one.","Your weakness is the Xenos at the gate.","Hold the line today, advance tomorrow.","Faith without effort is idle prayer.","Straight back, firm stance, pure intent.","Sleep is the armourer's hour.","Victory is forged in the quiet hours.","Scars of training are marks of devotion.","The chapter grows stronger when you show up.","The bar does not lie. Neither should your form.","Breathe, brace, strike.","Small victories daily build an empire.","The march is won by the feet that keep moving.","Eat well. Even crusaders need supply lines.","Your body is the temple, your training the liturgy.","Leave the bar only when the rep is done.","Patience is a weapon few carry.","Today's sweat is tomorrow's armour.","Every warm-up is a prayer before battle.","The cool-down closes the rite.","Steel bends before it breaks. You will not break.","Train for the long war, not the parade.","A tired warrior who still shows up is a true warrior.","Honour the deload. The blade needs its whetstone.","Count your progress in months, not days.","The oath stands whether the sun shines or not.","Your mind falters before your muscles do.","One more clean set. Then glory.","Drink, brother. Even the faithful thirst.","The heretic skips the leg day.","Endurance is faith made visible.","Advance slowly, never fall back.","Fear the easy path. It leads nowhere.","Your grip holds the banner. Keep it strong.","Victory belongs to the steadfast.","Rise, train, recover, repeat. That is the creed.","The crusade does not ask for perfection, only for presence."],
  toast:["Logged. Another stone in the fortress.","Logged. The vow holds.","Logged. Your blade grows keener.","Logged. The crusade advances.","Logged. The heresy of sloth is denied.","Logged. Iron obeys the faithful.","Logged. The chapter is stronger today.","Logged. Purity through effort.","Logged. Your armour thickens.","Logged. A battle won, the war goes on.","Logged. Ave Imperator.","Logged. The banner rises higher.","Logged. Doubt has been purged.","Logged. Another rite completed.","Logged. Your march does not falter.","Logged. The Xenos of weakness retreats.","Logged. Zeal rewarded.","Logged. Steel tempered once more.","Logged. Honour earned in sweat.","Logged. The relic of discipline shines.","Logged. Your oath is kept.","Logged. Faith made flesh.","Logged. The litany of iron is sung.","Logged. Forward, crusader.","Logged. One more step towards glory.","Logged. Your brothers salute you.","Logged. Weakness burned away.","Logged. The fortress holds.","Logged. Victory recorded in the annals.","Logged. The Emperor protects the diligent.","Logged. Strength sanctified.","Logged. Your resolve is unbroken.","Logged. The sword arm grows stronger.","Logged. No retreat, no surrender.","Logged. The crusade remembers.","Logged. Hammer and anvil, both are you.","Logged. Your devotion is noted.","Logged. Rest now, warrior.","Logged. Tomorrow, the next battle.","Logged. Iron sharpens iron.","Logged. The flame of purpose burns.","Logged. Sloth is the true heresy.","Logged. Well fought.","Logged. The vigil is kept."]},
 sanguine:{notes:["Grace is strength that does not need to shout.","Master the thirst. Channel it into the work.","Wings are earned feather by feather.","Beauty in motion is control, not luck.","A noble heart trains even when no one watches.","The red thirst fades before steady discipline.","Rise like the dawn over Baal.","Every clean rep is a brushstroke of a masterpiece.","Hold your form as you would hold your honour.","Fury without control is wasted blood.","The angel within needs a strong body.","Patience is the most golden virtue.","Sorrow is lighter for a body that is strong.","Let your movement be a song, not a scream.","Rest well. Even angels fold their wings.","Strength and grace are twin blades.","Nobility is repeated, not inherited.","The fall is temporary. The rise is chosen.","Train the body, calm the mind, keep the heart.","Gold is forged in fire, not in comfort.","Keep the thirst for progress, never for pain.","A steady breath tames the wildest set.","Your lineage is the work you do today.","Glide through the warm-up, strike in the set.","The chalice is filled one drop at a time.","Elegance is efficiency perfected.","Pride in form, humility in load.","Even the swiftest hunter rests between the hunts.","The blood remembers every honest effort.","Strength is a gift. Discipline is the frame.","Soar steadily. Rushing ends in a fall.","Every session adds a line to your legend.","Hold the line, keep the grace.","Clean technique outlives raw power.","Calm hands, fierce heart.","Light steps, heavy resolve.","Feed the body well. Angels need fuel too.","A moment of rest is part of the dance.","Rage is fuel. Control is the engine.","The golden armour shines brightest after the storm.","Precision is a form of devotion.","Your wings grow in silence.","Climb, breathe, climb again.","Tomorrow you will fly a little higher."],
  toast:["Logged. Grace and fury, perfectly balanced.","Logged. Your wings grow stronger.","Logged. A golden effort.","Logged. The thirst is mastered.","Logged. Noble work.","Logged. The angel rises.","Logged. Beauty in every rep.","Logged. The chalice fills.","Logged. Your legend grows.","Logged. Control over chaos.","Logged. Flawless resolve.","Logged. The blood is honoured.","Logged. Another feather earned.","Logged. Strength with grace.","Logged. The dawn salutes you.","Logged. Fury well channelled.","Logged. Elegant and fierce.","Logged. Your lineage is proud.","Logged. The golden path continues.","Logged. Soaring higher.","Logged. Calm hands, strong heart.","Logged. The masterpiece takes shape.","Logged. Your form shines.","Logged. Another step towards perfection.","Logged. The red thirst is quiet.","Logged. Rest now, angel.","Logged. Wings folded, work done.","Logged. Strength sanctified in grace.","Logged. A noble victory.","Logged. Light steps, heavy resolve.","Logged. The hunt was good.","Logged. Your armour gleams.","Logged. Precision rewarded.","Logged. The song of iron rings true.","Logged. Rise again tomorrow.","Logged. The sorrow lifts a little.","Logged. Golden discipline.","Logged. A worthy offering.","Logged. Flight is earned.","Logged. Honour in every breath.","Logged. Composure under load.","Logged. Your heart stays steady.","Logged. Another drop in the chalice.","Logged. Magnificent."]},
 sisters:{notes:["Faith moves the bar when the arms waver.","Every rep is a verse of devotion.","The flame does not ask whether it is tired.","Prayer and practice walk together.","Kneel in reverence, stand in strength.","Discipline is a vow renewed every morning.","The faithful do not skip the warm-up.","A pure heart deserves a strong body.","Silence the doubt with steady work.","Penance is not punishment, it is progress.","The candle burns steady, not wild.","Every drop of sweat is an offering.","Your devotion is measured in consistency.","Trust the rite: warm-up, work, cool-down.","The sanctuary is wherever you train.","Mercy for the body, firmness for the will.","Faith grows where effort is planted.","Hold the hymn in your breath.","The armour of faith fits the strong.","Rest is a sacrament too.","A steady pace honours the long pilgrimage.","Let zeal fuel you, not consume you.","Every clean form is a prayer answered.","The choir sings for those who persevere.","Hope rises with every completed set.","Humility in the warm-up, fervour in the work.","Grace is the reward of patience.","The pilgrim's road is walked one step at a time.","Your vows are kept in small daily acts.","Light the candle of purpose before each set.","The relic of strength is earned, not found.","Kneel to rest, rise to fight.","The flame grows when it is fed.","Lean on faith when the body leans on the bar.","Order in training brings peace in the mind.","Gentle with the body, fierce with the will.","Every morning is a fresh litany.","A sister never trains alone. Her faith walks with her.","Fervour without form is a sin against the joints.","Bless the cool-down. It mends.","The sacred fire burns in steady breaths.","Endure today. Rejoice tomorrow.","Your devotion is visible in your stride.","Walk in faith, train in truth."],
  toast:["Logged. The flame burns bright.","Logged. A verse of devotion completed.","Logged. Faith rewarded.","Logged. Your vow is kept.","Logged. The choir sings.","Logged. Another offering made.","Logged. Zeal well spent.","Logged. The sanctuary is blessed.","Logged. Strength through faith.","Logged. The rite is complete.","Logged. Doubt is silenced.","Logged. Grace earned in sweat.","Logged. The pilgrimage continues.","Logged. A candle lit.","Logged. Your devotion shines.","Logged. The hymn of iron rings.","Logged. Penance turned to progress.","Logged. Faith made strong.","Logged. The sacred flame grows.","Logged. Kneel and rest now.","Logged. The relic of discipline gleams.","Logged. Another prayer answered.","Logged. The order of the day is kept.","Logged. Hope rises.","Logged. Fervour and form, united.","Logged. The litany is sung.","Logged. Blessed effort.","Logged. Your armour of faith holds.","Logged. Mercy for the body, rest now.","Logged. The sisterhood salutes you.","Logged. Steady as a candle.","Logged. Another step on the road.","Logged. Devotion recorded.","Logged. The will stands firm.","Logged. Rejoice in the work.","Logged. Holy persistence.","Logged. The fire is fed.","Logged. Faith walks with you.","Logged. Strength sanctified.","Logged. Peace after the battle.","Logged. Pure resolve.","Logged. The vows hold.","Logged. Amen to that set.","Logged. Well endured."]},
 slaanesh:{notes:["Perfection is a habit, not an accident.","Indulge in the burn. You have earned it.","Every rep can be more beautiful than the last.","Excess in effort, restraint in form.","Savour the moment the set gets hard.","Elegance is the reward of discipline.","Desire progress like you desire pleasure.","A flawless rep is its own delight.","Feel every muscle. Waste no sensation.","Beauty demands repetition.","Chase the sensation of strength.","Your body is a work of art in progress.","Refine. Then refine again.","Pleasure in effort, pride in form.","The mirror smiles at the consistent.","Make the warm-up a ritual of luxury.","Rest is the finest indulgence.","Every movement deserves your full attention.","The extraordinary is built from ordinary days.","Grace under load is the ultimate seduction.","Pursue the perfect set, forgive the imperfect one.","Excellence is a craving worth feeding.","Feel the stretch like silk.","Delight in the small improvements.","A sculpted body begins with a patient mind.","Rhythm is pleasure in motion.","Never settle for a sloppy rep.","Hydrate. Even beauty needs water.","Savour the cool-down like dessert.","The pursuit is the prize.","Elegance and power, in the same breath.","Train with passion, recover with pleasure.","Your progress is an exquisite secret.","Dare to be magnificent today.","Polish your form like a jewel.","Every session is a performance for yourself.","Intensity is a sensation to be mastered.","Indulge the body with good sleep.","Precision is the purest pleasure.","The finest things take time.","Seek the sublime in every set.","Desire, discipline, delight.","Your best rep is still ahead.","Be obsessed with getting better."],
  toast:["Logged. Exquisite.","Logged. A flawless indulgence.","Logged. Perfection draws closer.","Logged. Delicious effort.","Logged. Beauty in every rep.","Logged. Savour this feeling.","Logged. Magnificent work.","Logged. Your masterpiece grows.","Logged. Sensational.","Logged. Excess well spent.","Logged. Pure elegance.","Logged. The burn was divine.","Logged. Another layer of perfection.","Logged. You were stunning.","Logged. Desire fulfilled.","Logged. Refined and radiant.","Logged. The mirror approves.","Logged. A sublime session.","Logged. Indulge in your rest now.","Logged. Grace under load.","Logged. Polished to a shine.","Logged. Every sensation earned.","Logged. Breathtaking resolve.","Logged. Luxurious effort.","Logged. Your art evolves.","Logged. Rhythm and pleasure, united.","Logged. Exceptional.","Logged. Craving satisfied.","Logged. Nothing less than excellent.","Logged. The pursuit continues.","Logged. Simply gorgeous.","Logged. A delight to witness.","Logged. Splendid form.","Logged. You outdid yourself.","Logged. Treat yourself to recovery.","Logged. Flawless finish.","Logged. Passion rewarded.","Logged. Your sculpture takes shape.","Logged. Lavish effort.","Logged. Divine discipline.","Logged. Another jewel polished.","Logged. Sheer brilliance.","Logged. More beautiful than yesterday.","Logged. Utterly perfect."]},
 nurgle:{notes:["Slow and steady outlasts fast and fragile.","Every rep is a little gift from Grandfather.","Endure. Then endure a bit more.","Like a good mould, progress spreads quietly.","Sore muscles are just blessings settling in.","The garden grows even when you cannot see it.","Patience is the sweetest rot.","A sniffle is no excuse. A fever is.","Persistence is contagious. Spread it.","Grandfather loves a steady routine.","Decay comes for all. Strength makes it wait.","Stay hydrated, my little one. Swamps need water.","Every session is compost for tomorrow.","Resilience grows best in damp, dark weeks.","Laugh at the hard sets. Grandfather does.","Small steps, like spores, travel far.","The cool-down is a warm bath for the soul.","Rest well. Even flies need sleep.","Consistency is the most stubborn infection.","Your toughness is ripening nicely.","Grandfather is proud of every rep.","Stagnant water breeds. Stagnant training does not.","Embrace the plateau. It is just fermenting.","Rot is slow. So is real strength.","Hearty soup, hearty sets.","Keep going. The garden is patient.","Unkillable is a habit.","Your blisters are badges of devotion.","Shrug off the doubt like a winter cold.","Grandfather sees you train even in the rain.","Warm-ups keep the joints from creaking.","Every week adds a new layer, like moss.","Endurance is love made visible.","Slow growth is still growth.","Count reps like Grandfather counts his blessings.","Be the cockroach of consistency.","Your resilience blooms like a fine fungus.","The swamp rewards those who keep wading.","Steady breaths, steady reps, steady rot.","Good sleep is the best ointment.","Nothing stops the patient ones.","Shared sweat is a gift. Give generously.","Grandfather's garden needs your strong legs.","Tomorrow you will be a little tougher."],
  toast:["Logged. Grandfather is delighted.","Logged. Another blessing ripens.","Logged. Endurance blooms.","Logged. The garden grows.","Logged. Tough as old leather.","Logged. Persistence spreads.","Logged. A lovely, sweaty gift.","Logged. Unkillable once more.","Logged. The rot cannot stop you.","Logged. Resilience fermenting nicely.","Logged. Grandfather claps his hands.","Logged. A hearty effort.","Logged. Spores of progress released.","Logged. Slow, steady, unstoppable.","Logged. Your toughness thickens.","Logged. Compost for tomorrow.","Logged. The flies cheer.","Logged. Another layer of moss.","Logged. Stubborn as a cold.","Logged. Rest now, little rotling.","Logged. The swamp approves.","Logged. Endured with a smile.","Logged. Blisters well earned.","Logged. Grandfather beams.","Logged. Patience rewarded.","Logged. A ripe session.","Logged. Your garden flourishes.","Logged. Persistence is beautiful.","Logged. The plateau ferments.","Logged. Hardy and happy.","Logged. Nothing stops you.","Logged. A generous gift of sweat.","Logged. Tougher than yesterday.","Logged. The blessings multiply.","Logged. Steady as decay.","Logged. Grandfather tucks you in.","Logged. Resilient to the core.","Logged. The mould of greatness grows.","Logged. Waded through the swamp.","Logged. Strength that lasts.","Logged. Bloom, little one.","Logged. Shrugged it off.","Logged. A truly enduring effort.","Logged. Grandfather loves you."]},
 plain:{notes:["Show up. The rest follows.","Progress hides in boring weeks.","Good form is the best insurance.","Sleep well, train better.","A plan you follow beats a perfect plan you skip.","Warm up like you mean it.","Small wins add up faster than you think.","Recovery is where the gains happen.","Drink some water before you start.","Strength is built over months, not days.","Easy runs should feel easy.","One clean rep beats three sloppy ones.","Breathe out on the hard part.","Rest days are part of the plan.","What gets written down gets better.","Consistency is a skill. Practise it.","You do not need motivation, just a start.","Leave one or two reps in the tank.","Keep the long view.","A short session still counts.","Protein helps, sleep helps more.","Stretch gently after training.","Stay curious about your own progress.","Patience is a training tool.","Hard days and easy days both matter.","Your future self is watching.","Plateaus are normal. Keep going.","Stand up and stretch between long sits.","Fuel the work, do not fear food.","Technique first, load second.","A deload week is training too.","Celebrate the streak, forgive the miss.","Walk more. It all counts.","Train for how you want to feel.","Steady effort beats heroic bursts.","Keep your shoulders happy.","Strong legs carry you further.","Done is better than perfect.","Your best workout is the one you finish.","Listen to your body, not your excuses.","Little by little, a lot.","Good habits compound like interest.","Make it simple, make it regular.","Today counts."],
  toast:["Logged. Effort counted.","Logged. Another one done.","Logged. Building momentum.","Logged. Proud of you.","Logged. Steady progress.","Logged. That was solid.","Logged. Habit strengthened.","Logged. Nicely done.","Logged. You showed up.","Logged. Rest well now.","Logged. Strong work.","Logged. Good form today.","Logged. Keep the streak going.","Logged. Well earned.","Logged. One step closer.","Logged. Excellent.","Logged. That adds up.","Logged. Way to go.","Logged. Getting stronger.","Logged. Consistency pays.","Logged. Good choice.","Logged. Training complete.","Logged. Success.","Logged. Right on schedule.","Logged. Foundation laid.","Logged. Effort recorded.","Logged. Respect.","Logged. Keep it rolling.","Logged. Great session.","Logged. Done and dusted.","Logged. You earned your rest.","Logged. Nice consistency.","Logged. Small win, big deal.","Logged. Strong finish.","Logged. That was the hard part.","Logged. See you next time.","Logged. Progress made.","Logged. Well paced.","Logged. Good to go.","Logged. Your future self thanks you.","Logged. Another good day.","Logged. Mission accomplished.","Logged. Brilliant.","Logged. Onwards."]}};
Object.keys(TXX).forEach(function(k){if(!own(THEMES,k))return;["notes","toast"].forEach(function(f){THEMES[k][f]=(THEMES[k][f]||[]).concat(TXX[k][f]);});});
/* pick without repetition inside a pass: a seeded shuffle per pass of the list */
function pickNR(list,n,salt){var L=list.length;if(!L)return "";var pass=Math.floor(n/L),pos=((n%L)+L)%L,idx=[];for(var i=0;i<L;i++)idx.push(i);
  var x=(pass*2654435761+salt*97+L)>>>0||1;for(var j=L-1;j>0;j--){x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;var r=x%(j+1),t=idx[j];idx[j]=idx[r];idx[r]=t;}return list[idx[pos]];}
function TH(){if(D.pendingTheme){if(D.pendingTheme==="love"&&!loveOn())D.wantLove=true;else if(own(THEMES,D.pendingTheme))D.theme=D.pendingTheme;delete D.pendingTheme;}
  return THEMES[thKey()];}
// Effective theme: a chosen but locked love theme (e.g. an old device before the new code is entered) stays in D.theme, but renders as templar.
function thKey(){var k=own(THEMES,D.theme)?D.theme:"templar";return k==="love"&&!loveOn()?"templar":k;}
var UIW={exp:"Deep strike",holdx:"Hold the line",obhi:"Welcome to the crusade.",kday:"Battle day",rdx:"Daily readiness check",rdq:"How fares the warrior today?",pause:"Stand down",resume:"Return to the crusade",paused:"Standing down",healed:"Wounds closed",comeback:"Return to arms",plat:"The vow stands still",goal:"Your vow",gset:"Swear a vow",gdone:"Vow fulfilled",gstep:"Vow milestone",orders:"Your orders for today",battle:"How hard was the battle?",oath:"Oath of induction",begin:"Begin the crusade",chron:"Chronicle",crusade:"Your crusade"};
var UIX={i80:"Leg day first – Skill Trial on your next upper-body day.",legwk:"Both upper-body days of the week are done – today the leg day.",fwl:"Legs were trained hard yesterday – Upper body fits better today.",fwu:"Upper body was trained hard yesterday – Legs fit better today.",fwr:"A hard run yesterday – Upper body fits better today.",fwo:"A hard activity yesterday – Upper body fits better today.",fwk:"Kickboxing tomorrow – Upper body fits better today.",foleg:"Legs still due this week – a short leg block stays in.",fopk:"Shorter today – this pattern is near its weekly limit.",foshort:"% has had most of its sets this week – a shorter session today.",exp:"Express",holdx:"Hold",obhi:"Welcome.",kday:"Class day",rdx:"Daily readiness check",rdq:"How do you feel today?",pause:"Pause training",resume:"Resume training",paused:"Training paused",healed:"Healed",comeback:"Comeback",plat:"Plateau",goal:"Goal",gset:"Set a goal",gdone:"Goal reached",gstep:"Goal step",kit:"Field kit",adds:"Your additions",addex:"+ Add exercise",xrun:"+ Easy run",oa:"Other activity",extras:"Extras",easy:"Easy week now",rest:"Weekly rest day",load:"Weekly load",never:"Never suggested",backlog:"Log a past day",week:"The week ahead",bkrem:"Time for a backup",wsets:"Warm-up sets",anchor:"Anchor",focus:"Where to focus",honours:"Honours",records:"Personal records",rank:"Rank"};
function W(k){var u=TH().ui||{};return u[k]||UIW[k]||UIX[k]||"";}
function rankName(i){return TH().ranks[i]||RANKS[i][1];}
function applyTheme(){var t=TH(),h1=document.querySelector("header h1");if(h1)h1.textContent=W("title")||"Crusade Training Book";document.body.setAttribute("data-theme",thKey());loveLoad();var e=document.getElementById("emblem");if(e)e.innerHTML='<svg width="38" height="38" viewBox="0 0 100 100" aria-hidden="true">'+t.emb+'</svg>';var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t.sw[0]);}
// Love lock + daily notes (A-008). No hash of the code ships anywhere. tools/encrypt_love.py writes src/love.enc.json (v2): a random salt, the PBKDF2
// iteration count, the notes as AES-GCM ciphertext and a verifier (AES-GCM ciphertext of LOVEVER); tools/build.py embeds it as LOVEENC.
// A code counts only if its PBKDF2-SHA256 key decrypts the verifier. Without LOVEENC the love theme stays locked.
// The derived key is kept on this device only (localStorage kz_love_k as "2:<salt>:<key>", never in D or backups); keys for another salt are void.
var LOVEVER="crusade-love-verifier-v2",LOVEIT=600000,LOVEMIN=12,LOVEKK="kz_love_k";
var LOVEENC={"v":2,"salt":"7k+quMz2QaOLmU1KbEnDOQ==","it":600000,"iv":"dCG3DZQwC6pD0wNT","ct":"u+S6g+Ep2vOwNiOoCbn6GSLndT+hddmjjpWDVOXhwqkLpgNAVtHg7ZNQHfL4dlEMb3iRDDCkll5Hy+nbL62AWRT7ELttIobgo5sD/HH+SuM7QHs4p7nCnmKR1NPYcjnsz/OxUjpNuR+3ngDD4Xs5DXk9RS0Fx46T8/3PRNUtomkNKcjuD7V63/u0CBRp7mBzyhOlrfj54eDcV3uOBP7RYJC0BGthb8vZ3bwDYZBJ2a4UfkJMxttlE7k+J+nxiXkgjIL3GHeyepZDoaap+oZvXGLUgGIOGJzXSk8Kt56ToFC0Rh234sxZl9wRzFtIne+o1qMRFMi2gr95wxCLzkgPYF1CgwjdPgVi0gQ6d2iJh+4Sn5oDh4w5puG1/DWmtM/Jz+D+R/hnT1Ow2FuwGdLeEojdGWrqEpnbpxe7/VZSLEnrqQZvkQUF4QhcHX8ZTYF8+Sp7VgNkm4EYhhgpyJ4ph7Turmxl/kjeQcCEbOCIxnNHeSBfXYRAl9s2ihHaHJUWXM9ww5RP6UIkBP1fjZBHv4CMHSnKPQHeraVqvRjUBTHinxbQzDmFBH8UdW+8eND1gMSDDYN6cuuhiJnzglUViNZvgzC+7XEcqzbzyXNu/BM4YLSN2m7OMI+0XcOH++WmU6o2OaRTy5JnDhmnEGJNhz+SYoSXSVXUThqFO2p6hxbWquTLnULxICuhqmVzTILDkMOi3In4IrisOQhfmdN8u6n2JLfstliheeG0j7YQJX/xYUufAhJxuWIgzvjq49Yb7ONeYv4P0X+OnV2/9hnq1aCXhoQBPvK3KJMPmZW2/ADipyzyrurXhHxRUQQuX6WNmvK9HVpYnoCZZWMKq2zWaE7hDB+U2OVg5hPua05DrU5qyR4VO+k3tcO+6spfrOvBFeChzJ4NmXm9f1ZLTHoNgEFZs//sBLyd6WyV2i4mEys06QJVqWlqCp/evZDhRvus/gG2hU5fxE+HtODwDhVMxLtu5q4lm7jDw/aygp86kYNj0a0Qze8JuGQJFicoPT4qygwJiI4pLUS++hg40tZkhD5UNgCfebL7VPy5/Sq6Y4elk1E5ul+P/8xp2dGFzjutoOIFIciQ+BED/BQIwk+gz8APqGQRiLcyjJBvD3V2TBGqfZHzhJFeaCtTWCGB/HOYNjvzyNZIhI6sGQbmWbWICAqB2KD/KmuZiM2oDswPGgdPEbG8Pk3hYcf3UyrR6Au7CQKqTnSo0saEzOsJARWhcYVj1p4akm1W887YLUacZtgyyuLVcv9Q6ruuCB411HqGi1ll+kMdNycyc4IXyB8slTp9+XCJKMqMlDwLodIJhJQeCTuH7jbLZz+cF3cEZfAhHD+GOqmsbwgMxgPVLMAuhe+esPgrxUHR3kyyvbKi+IVuKedAYiu9es/nW59YPBEwvgjfwZmKofP7rFIEVNA8iMVpndHEcgkGXpzWwStm3xNwGtLD4T5mtCGjF4szSe8fzhTrlcPiSm0yKjv5UMLlSFpUN7PjUrto5KLkRTPp7nMToWs2wkvXItc6nNgYkM9g03Y3NYoK/oSKGUOca5q2Z6W7bNx5bBe04gsyMyCXq6sAo3CVxffOxZdbqnCwQx6nedsLXRrwlCmNue9PVfbTsqzRNWdD/+0AzlEUk7yVyss86GkiYtPAp0LWsrD0AHzLklD32zowag4wH9isfoLJwXTTksH9sEP8hs0O8zV+fWSQr2eK8Y7zNaE1PttUuNwqw9iuaVPsrxRHlG4swEMTLAUOeuTq0HscfytyZw0hkDXsFWJLGvKXhS9LspSrws/8gh0QPJYy0Ce8gy8cqYRdhKXxuwE3c1UFFBFKdJ6XBIP1hFKJ3USGpUdH2/QZf5RLGbjawczOwraeBsw8OjN2sCZtYVhJFF3bKedz","viv":"YDcTQSmn2UGPsMcT","vct":"/BYaXVp3h72uZdkKiNVfyAt7dkGJzP8ult67ARt8P2ULnEaB/yU9dQ=="};
var LV={msgs:null,busy:false,keyBad:false,mem:null,msg:"",fin:""};
function b64e(u){var s="";u=new Uint8Array(u);for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s);}
function b64d(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u;}
function loveOK(e){return !!(e&&e.v===2&&["salt","iv","ct","viv","vct"].every(function(f){return typeof e[f]==="string"&&e[f].length>0;}));}
function loveEnc(){return loveOK(LOVEENC)?LOVEENC:null;}
function loveIt(e){var n=+e.it;return n>=100000&&n<=10000000?Math.floor(n):LOVEIT;}
function loveKeyRaw(){try{return localStorage.getItem(LOVEKK)||LV.mem;}catch(e){return LV.mem;}}
function loveKeyGet(){var e=loveEnc(),k=loveKeyRaw();if(!e||typeof k!=="string")return null;var p="2:"+e.salt+":";return k.indexOf(p)===0&&k.length>p.length?k.slice(p.length):null;}
function loveKeySet(kb){LV.mem="2:"+loveEnc().salt+":"+kb;try{localStorage.setItem(LOVEKK,LV.mem);}catch(e){}}
function loveKeyDrop(){LV.mem=null;try{localStorage.removeItem(LOVEKK);}catch(e){}}
// Old devices (A-006) hold a bare key from the retired code: drop it quietly, the new code is asked once.
(function(){var k=loveKeyRaw();if(typeof k==="string"&&k.indexOf("2:")!==0)loveKeyDrop();})();
function loveOn(){return !!loveKeyGet()&&!LV.keyBad;}
function loveDerive(code,enc){enc=enc||loveEnc();if(!loveOK(enc))return Promise.resolve(null);var te=new TextEncoder(),cs=crypto.subtle;
  return cs.importKey("raw",te.encode(String(code).trim()),"PBKDF2",false,["deriveBits"]).then(function(k){
    return cs.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:b64d(enc.salt),iterations:loveIt(enc)},k,256);}).then(b64e);}
// Key + file -> notes array if the verifier decrypts to LOVEVER, else null.
function loveOpen(kb64,enc){try{if(!kb64||!loveOK(enc))return Promise.resolve(null);var cs=crypto.subtle,td=new TextDecoder();
  return cs.importKey("raw",b64d(kb64),"AES-GCM",false,["decrypt"]).then(function(k){
    return cs.decrypt({name:"AES-GCM",iv:b64d(enc.viv)},k,b64d(enc.vct)).then(function(v){if(td.decode(v)!==LOVEVER)throw 0;
      return cs.decrypt({name:"AES-GCM",iv:b64d(enc.iv)},k,b64d(enc.ct));});})
    .then(function(pt){var a=JSON.parse(td.decode(pt));return Array.isArray(a)?a.filter(function(x){return typeof x==="string"&&x;}).map(function(x){return x.slice(0,400);}):null;})
    .catch(function(){return null;});}catch(e){return Promise.resolve(null);}}
// Day dn -> index into n notes: a fresh seeded shuffle per cycle of n days, so no note repeats before all were shown (and none twice across a cycle edge).
function loveRng(a){return function(){a=(a+0x6D2B79F5)|0;var t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
function lovePerm(n,c){var r=loveRng((c*2654435761)^(n*40503)),p=[];for(var i=0;i<n;i++)p.push(i);for(i=n-1;i>0;i--){var j=Math.floor(r()*(i+1)),x=p[i];p[i]=p[j];p[j]=x;}return p;}
function lovePick(n,dn){if(n<1)return -1;if(n===2)return dn%2;var c=Math.floor(dn/n),p=lovePerm(n,c);if(n>1&&c>0){var q=lovePerm(n,c-1);if(p[0]===q[n-1]){var x=p[0];p[0]=p[1];p[1]=x;}}return p[dn-c*n];}
/* A-020: one short sentence after a finished workout in the unlocked love theme. It comes from the same encrypted notes,
   a different one from today's daily note, fixed per day. Only a day stamp is kept in memory; no plaintext in D or storage. */
function loveFinIdx(n,dn){if(n<2)return -1;var t=lovePick(n,dn);return (t+1+((dn*7919)>>>0)%(n-1))%n;}
function loveFinHTML(){if(LV.fin!==TODAY||thKey()!=="love")return "";loveLoad();if(!LV.msgs||!LV.msgs.length)return "";
  var i=loveFinIdx(LV.msgs.length,loveDay());LV.fin="";if(i<0)return "";return '<p class="lovefin" role="status"><span aria-hidden="true">♥</span> '+esc(LV.msgs[i])+'</p>';}
function loveDay(){return Math.floor(pd(TODAY).getTime()/864e5);}
// Stored key: check it once per start (theme shows at once, falls back if the key is void).
function loveLoad(){if(LV.msgs||LV.busy||LV.keyBad)return;var k=loveKeyGet();if(!k)return;LV.busy=true;
  loveOpen(k,loveEnc()).then(function(m){LV.busy=false;if(m)LV.msgs=m;else{LV.keyBad=true;loveKeyDrop();}if(!m||D.tab==="start")keepRender();});}
function loveUnlock(code){var e=loveEnc();code=String(code==null?"":code).trim();
  if(!e){LV.msg="The secret theme isn't set up on this build yet.";return Promise.resolve(false);}
  if(code.length<LOVEMIN){LV.msg="The code has at least "+LOVEMIN+" characters.";return Promise.resolve(false);}
  if(LV.busy)return Promise.resolve(false);LV.busy=true;LV.msg="";
  return loveDerive(code,e).then(function(k){return loveOpen(k,e).then(function(m){LV.busy=false;
    if(m){loveKeySet(k);LV.msgs=m;LV.keyBad=false;return true;}LV.msg="That's not the code.";return false;});})
    .catch(function(){LV.busy=false;LV.msg="That's not the code.";return false;});}
function loveField(id,label,act,pre){var e=loveEnc();
  return '<div class="row"><input type="password" id="'+id+'" autocomplete="off" autocapitalize="off" spellcheck="false" minlength="'+LOVEMIN+'" maxlength="200" aria-label="'+label+'" placeholder="'+(e?"Code (min. "+LOVEMIN+")":"Not set up yet")+'"'+(e?"":" disabled")+'><button type="button" class="b" data-a="'+act+'"'+(pre?' data-pre="'+pre+'"':"")+(e&&!LV.busy?"":" disabled")+'>Unlock</button></div>'+
    (!e?'<p class="lvw">The secret theme isn\'t set up on this build yet.</p>':LV.busy?'<p class="lvw" role="status">Checking your code…</p>':LV.msg?'<p class="warn" role="alert">'+esc(LV.msg)+'</p>':'');}
function loveCard(){if(D.theme!=="love")return "";loveLoad();
  var h='<section class="lovecard" aria-label="Today\'s note"><h3><span aria-hidden="true">♥</span> A note for today</h3>';
  if(loveOn()){if(!LV.msgs||!LV.msgs.length)return "";h+='<p>'+esc(LV.msgs[lovePick(LV.msgs.length,loveDay())])+'</p>';}
  else{if(LV.busy&&!LV.msg&&loveKeyGet())return "";h+='<p class="lvw">Enter your code once on this phone to open your theme and a new note every day.</p>'+loveField("love_code","Code for your theme and daily note","lovekey");}
  return h+'</section>';}
function themeHTML(pre){return '<fieldset class="fs"><legend>Theme</legend><div class="thc">'+Object.keys(THEMES).filter(function(k){return k!=="love"||loveOn();}).map(function(k){var t=THEMES[k];return '<label><input type="radio" name="'+pre+'_theme" value="'+k+'" data-a="theme"'+(thKey()===k?" checked":"")+'><span class="sw4 sw-'+k+'" aria-hidden="true"><i></i><i></i><i></i></span>'+t.n+'</label>';}).join("")+
  (loveOn()?'':'<details class="lock"'+(D.wantLove||LV.msg||LV.busy?" open":"")+'><summary><span aria-hidden="true">🔒</span> Secret theme</summary>'+loveField(pre+"_code","Code for the secret theme","unlock",pre)+'</details>')+'</div></fieldset>';}
/* ================= Ranks, honours and statistics ================= */
var XPB={EX:30,OW:40,KA:40,KB:40,KC:40,CH:45,TE:45,SK:30,HO:30,HK:20,RS:15,DL:20,KI:35,RE:20,RH:30,RI:35,MO:10};
function xpOf(l){var x=XPB[l.id]||15;if(l.km)x+=Math.round(l.km*(l.id==="RH"?3:2));if(l.abs)x+=5;if(l.pr)x+=15*l.pr;return x;}
function xpTotal(){return D.logs.reduce(function(a,l){return a+xpOf(l);},0);}
var RANKS=[[0,"Aspirant"],[200,"Neophyte"],[600,"Initiate"],[1400,"Crusader"],[2800,"Veteran Crusader"],[4800,"Sword of the Crusade"],[7500,"Castellan"],[11000,"Marshal"],[16000,"Emperor's Champion"]];
function rankOf(xp){var i=0;RANKS.forEach(function(r,j){if(xp>=r[0])i=j;});return i;}
/* A-046: after the highest rank a further stage every 8,000 XP, own name per theme plus a number (passive) */
var RKSTEP=8000,RKX={templar:"Hero of the Crusade",sanguine:"Angel of the Host",sisters:"Living Saint",slaanesh:"Exalted One",nurgle:"Grandfather's Chosen",plain:"Legend",love:"Forever Strong"};
function rankExt(xp){var top=RANKS[RANKS.length-1][0];return xp>=top+RKSTEP?Math.floor((xp-top)/RKSTEP):0;}
function rankLabel(xp){var e=rankExt(xp);return e?(RKX[thKey()]||RKX.templar)+" "+e:rankName(rankOf(xp));}
function afterLog(rk0,prs,lg){var xp=xpTotal(),rk=rankOf(xp),m="",xe=rankExt(xp);
  if(rk>rk0) m="Rank up: "+rankName(rk)+"! "+((TH().ups&&TH().ups[rk])||TH().up);
  else if(xe){var ll=D.logs[D.logs.length-1];if(xe>rankExt(xp-(ll?xpOf(ll):0)))m="Rank up: "+rankLabel(xp)+"! "+TH().up;}
  else if(prs&&prs.length) m=W("newrec")+prs.slice(0,2).join(" · ");
  D.honSeen=D.honSeen||[];var nh=honours().filter(function(h){return h.got&&D.honSeen.indexOf(h.k)<0;});
  if(nh.length){nh.forEach(function(h){D.honSeen.push(h.k);});m=(m?m+" ":"")+W("newhon")+nh.map(function(h){return h.n;}).join(", ")+".";}
  var nt=[];honTiers().forEach(function(t){for(var i=1;i<=t.tier;i++){var kk=t.k+i;if(D.honSeen.indexOf(kk)<0){D.honSeen.push(kk);if(i===t.tier)nt.push(t.n);}}});if(nt.length)m=(m?m+" ":"")+W("newhon")+nt.join(", ")+".";
  var gm=goalCheck(lg);if(gm)m=(m?m+" ":"")+gm;
  D._toastX=m;
}
function weekKey(s){var d=pd(s),wd=(d.getDay()+6)%7;return addD(s,-wd);}
function streaks(){
  var days={},mo={};D.logs.forEach(function(l){days[l.d]=1;if(l.id==="MO")mo[l.d]=1;});
  /* P-7: paused days bridge a streak (no loss, no gain). */
  function run(set){var n=0,best=0,cur=0,dd=addD(TODAY,set[TODAY]?0:-1);for(var g=0;g<800&&(set[dd]||pausedDay(dd));g++){if(set[dd])n++;dd=addD(dd,-1);}
    Object.keys(set).sort().forEach(function(k,i,a){cur=(i&&(diff(a[i-1],k)===1||pausedIn(addD(a[i-1],1),k)===diff(a[i-1],k)-1))?cur+1:1;best=Math.max(best,cur);});return {now:n,best:best};}
  var wk={};D.logs.forEach(function(l){if(l.id!=="MO"){var k=weekKey(l.d);wk[k]=(wk[k]||0)+1;}});
  var w=0,ww=weekKey(TODAY);if((wk[ww]||0)<3)ww=addD(ww,-7);for(var g2=0;g2<200;g2++){if((wk[ww]||0)>=3)w++;else if(!pausedIn(ww,addD(ww,7)))break;ww=addD(ww,-7);}
  return {day:run(days),mo:run(mo),weeks:w};
}
function honours(){
  var L=D.logs,km=L.reduce(function(a,l){return a+(l.km||0);},0),tb=L.filter(function(l){return l.abs;}).length,prn=L.reduce(function(a,l){return a+(l.pr||0);},0),st=streaks(),p=D.profile;
  var hn=TH().hon||{};function H(k,n,d,got,prog){return {k:k,n:hn[k]||n,d:d,got:!!got,prog:prog||""};}
  return [H("first","First Oath","Log your first entry",L.length>=1),
    H("dawn","Dawn Vigil","Morning routine 7 days in a row",st.mo.best>=7,Math.min(st.mo.best,7)+"/7"),
    H("week","Iron Week","An entry every day for 7 days",st.day.best>=7,Math.min(st.day.best,7)+"/7"),
    H("unbroken","Unbroken","4 weeks in a row with 3+ sessions",st.weeks>=4,Math.min(st.weeks,4)+"/4"),
    H("pilgrim","Pilgrim","Run a marathon distance in total",km>=42.2,Math.min(Math.round(km),42)+"/42 km"),
    H("march","Long March","Run 100 km in total",km>=100,Math.min(Math.round(km),100)+"/100 km"),
    H("zealot","Blitz Master","25 Core Blitzes",tb>=25,Math.min(tb,25)+"/25"),
    H("trial","Trial of Strength","Complete a test day",L.some(function(l){return l.id==="TE";})),
    H("records","Record Breaker","Set 10 personal records",prn>=10,Math.min(prn,10)+"/10"),
    H("centurion","Centurion","100 entries",L.length>=100,Math.min(L.length,100)+"/100"),
    H("ascend","Ascension","Your first clean muscle-up",p.mu>=1),
    H("inverted","World Upside Down","Freestanding handstand for 10 s",p.hsf>=10,Math.min(p.hsf||0,10)+"/10 s"),
    H("lever","Lever of Faith","Front lever or planche: advanced tuck",(p.flSt||0)>=2||(p.plSt||0)>=2)];
}
/* A-046: six tiered honours (passive), seen tiers in honSeen as "<key><tier>"; a tier once reached stays */
var HTIER=[["t_ent","Chronicler","Logbook","entries",[100,500,1000,2000]],["t_km","Pilgrim's Road","Distance","km",[100,500,1000,2000]],["t_wks","Steadfast","Consistency","weeks with 3+ sessions in a row",[4,26,52,104]],
  ["t_yrs","Veteran of Years","Years","years of training",[1,2,3]],["t_rec","Record Keeper","Records","records",[10,50,100]],["t_blz","Blitz Zealot","Core Blitz","Core Blitzes",[25,100,250]]],ROMAN=["","I","II","III","IV"];
function honTiers(){var L=D.logs,st=streaks(),pl=thKey()==="plain"||thKey()==="love",seen=D.honSeen||[];
  var first=L.length?L[0].d:TODAY,v={t_ent:L.length,t_km:Math.round(L.reduce(function(a,l){return a+(l.km||0);},0)),t_wks:st.weeks,t_yrs:Math.floor(diff(first,TODAY)/365),t_rec:L.reduce(function(a,l){return a+(l.pr||0);},0),t_blz:L.filter(function(l){return l.abs;}).length};
  return HTIER.map(function(t){var tier=0;t[4].forEach(function(x,i){if(v[t[0]]>=x||seen.indexOf(t[0]+(i+1))>=0)tier=i+1;});var nx=t[4][tier];
    return {k:t[0],n:(pl?t[2]:t[1])+(tier?" "+ROMAN[tier]:""),tier:tier,max:t[4].length,v:v[t[0]],next:nx||0,u:t[3],d:nx?"Next: "+nx+" "+t[3]+" ("+Math.min(v[t[0]],nx)+"/"+nx+")":"Highest tier reached"};});}
/* areas trained per session type: used for balance and focus advice */
var AREA={KA:{pull:1,push:1,skill:1},KB:{pull:1,push:1,skill:1},KC:{legs:1,pull:1,core:1},CH:{pull:1,push:1,legs:1},SK:{skill:1},HO:{push:1,pull:1,legs:1},HK:{skill:1,mob:1},RS:{mob:1},MO:{mob:1},RE:{run:1},RH:{run:1},RI:{run:1},KI:{kick:1,legs:1},DL:{pull:1,push:1},TE:{pull:1,push:1}};
var AREAN={pull:"Pull",push:"Push",legs:"Legs",core:"Core",skill:"Skills",mob:"Mobility",run:"Running",kick:"Kickboxing"};
function areaTargets(){var F=D.focus,sk=selSk().length>0,k=D.kickDays.length*4;
  var t={pull:12,push:12,legs:4,core:20,skill:sk?16:0,mob:28,run:10,kick:k};
  if(F==="str"){t.pull=14;t.push=14;t.legs=6;t.run=0;}
  if(F==="run"){t.pull=8;t.push=8;t.legs=6;t.run=16;}
  return t;}
function areaCounts(days){var c={pull:0,push:0,legs:0,core:0,skill:0,mob:0,run:0,kick:0};
  D.logs.forEach(function(l){var x=diff(l.d,TODAY);if(x<0||x>=days)return;var a=AREA[l.id]||{};Object.keys(a).forEach(function(k){c[k]++;});if(l.abs)c.core++;if(l.sk&&l.sk.length&&!a.skill)c.skill++;});
  return c;}
function insights(){
  var out=[],t=areaTargets(),c=areaCounts(28),act=D.logs.filter(function(l){return diff(l.d,TODAY)<28;}).length;
  if(act<3){out.push(["info","Log a few more sessions and this page starts showing where to focus."]);return out;}
  var gaps=Object.keys(t).filter(function(k){return t[k]>0;}).map(function(k){return [k,c[k]/t[k]];}).sort(function(a,b){return a[1]-b[1];});
  gaps.slice(0,2).forEach(function(g){if(g[1]<0.6)out.push(["focus",AREAN[g[0]]+" falls behind: "+c[g[0]]+" of about "+t[g[0]]+" in 4 weeks. Give it priority next."]);});
  selSk().concat(D.skills.mu?["mu"]:[]).forEach(function(k){var d=skLast(k,addD(TODAY,1));if(d>=8&&d<99)out.push(["focus",SKN[k]+" has rested for "+d+" days. Skills fade fast, keep the sessions short and frequent."]);});
  var st=Object.keys(D.ex).map(function(k){return D.ex[k];}).filter(function(e){return (e.stall||0)>=2;});
  st.slice(0,2).forEach(function(e){out.push(["warn",e.n+": no progress "+e.stall+" times. Swap the variation or take a lighter week."]);});
  var lim=D.logs.filter(function(l){return diff(l.d,TODAY)<14&&(l.rpe||0)>=10;}).length;
  if(lim>=4)out.push(["warn",lim+" sessions at the limit in 2 weeks. Sleep, food and an easy day bring more progress than another hard one."]);
  var ks=kmStat();if(ks.n>=2&&ks.avg>0&&ks.cur>1.3*ks.avg)out.push(["info","Running "+fmtKg(ks.cur)+" km this week, more than 30 % above your 4-week average of "+fmtKg(ks.avg)+" km. Keep the next runs easy."]);
  var rl=D.logs.filter(function(l){return l.rd&&diff(l.d,TODAY)<28;});if(rl.length>=3){var rc=[0,0,0,0];rl.forEach(function(l){rc[l.rd]++;});out.push([rc[3]>=3?"warn":"info","Readiness over 4 weeks: good "+rc[1]+" · normal "+rc[2]+" · tired "+rc[3]+"."+(rc[3]>=3?" Tired often: sleep and an easier week bring more than pushing through.":"")]);}
  var ls=loadStat();if(ls.n>=2&&ls.avg>0&&ls.cur>1.5*ls.avg)out.push([ls.lim>=2?"warn":"info","Load this week "+ls.cur+", "+(Math.round(ls.cur/ls.avg*10)/10)+"× your 4-week average"+(ls.lim>=2?", with "+ls.lim+" sessions at the limit":"")+". Plan an easy day before the next hard one."]);
  var mo=D.logs.filter(function(l){return l.id==="MO"&&diff(l.d,TODAY)<7;}).length;
  if(mo<4)out.push(["focus","Morning routine "+mo+" of 7 days this week. Even the short 7-minute version counts."]);
  var prs=D.logs.filter(function(l){return diff(l.d,TODAY)<28;}).reduce(function(a,l){return a+(l.pr||0);},0);
  if(prs)out.push(["good",prs+" new personal record"+(prs>1?"s":"")+" in the last 4 weeks. The method works."]);
  var ok=gaps.filter(function(g){return g[1]>=1;}).map(function(g){return AREAN[g[0]];});
  if(ok.length)out.push(["good","On target: "+ok.join(", ")+"."]);
  return out;}
/* ---- small SVG charts (no libraries) ---- */
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function dLab(s){var d=pd(s);return d.getDate()+" "+MON[d.getMonth()];}
/* A-038: date with the year once it is not in the current year (Chronicle, records, goal archive, pause dates). */
function dLabY(s){var d=pd(s);return dLab(s)+(d.getFullYear()!==pd(TODAY).getFullYear()?" "+d.getFullYear():"");}
function heatmap(){
  var start=addD(weekKey(TODAY),-11*7),cells="",cnt={};
  D.logs.forEach(function(l){cnt[l.d]=cnt[l.d]||{n:0,mo:0,hard:0};if(l.id==="MO")cnt[l.d].mo=1;else{cnt[l.d].n++;if((l.rpe||0)>=8)cnt[l.d].hard=1;}});
  for(var w=0;w<12;w++)for(var d=0;d<7;d++){var s=addD(start,w*7+d);if(s>TODAY)continue;var c=cnt[s],lv=!c?0:(c.n===0?1:(c.n>=2||c.hard?3:2));
    var tip=dLab(s)+": "+(!c?"rest":(c.n?c.n+" session"+(c.n>1?"s":""):"")+(c.mo?(c.n?" + ":"")+"morning routine":""));
    cells+='<rect class="hm l'+lv+'" x="'+(w*25+2)+'" y="'+(d*25+2)+'" width="21" height="21" rx="4"><title>'+esc(tip)+'</title></rect>';}
  var lab=["Mon","","Wed","","Fri","","Sun"].map(function(t,i){return t?'<text class="ax" x="304" y="'+(i*25+17)+'">'+t+'</text>':'';}).join("");
  return '<svg class="chart" viewBox="0 0 330 178" role="img" aria-label="Training calendar of the last 12 weeks">'+cells+lab+'</svg>'+
    '<div class="lg"><span><i class="hm l1"></i>Morning only</span><span><i class="hm l2"></i>Session</span><span><i class="hm l3"></i>Hard or 2+</span></div>';
}
function barChart(vals,labs,unit,aria,ref){
  var W=320,H=150,pl=8,pb=22,mx=Math.max.apply(null,vals.concat([1,ref||0])),bw=(W-pl*2)/vals.length,h='';
  [0.5,1].forEach(function(f){var y=H-pb-(H-pb-14)*f;h+='<line class="gr" x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'"/><text class="ax" x="'+W+'" y="'+(y-3)+'" text-anchor="end">'+Math.round(mx*f*10)/10+'</text>';});
  vals.forEach(function(v,i){var bh=(H-pb-14)*v/mx,x=pl+i*bw+2;h+='<path class="br'+(i===vals.length-1?" cur":"")+'" d="'+rbar(x,H-pb-bh,bw-4,bh)+'"><title>'+esc(labs[i]+": "+(Math.round(v*10)/10)+" "+unit)+'</title></path>';
    if(i%3===2||i===vals.length-1)h+='<text class="ax" x="'+(x+(bw-4)/2)+'" y="'+(H-6)+'" text-anchor="middle">'+labs[i]+'</text>';});
  if(ref>0){var ry=H-pb-(H-pb-14)*ref/mx;h+='<line class="rf" x1="0" x2="'+W+'" y1="'+ry+'" y2="'+ry+'"><title>'+esc("Average: "+Math.round(ref)+" "+unit)+'</title></line>';}
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(aria)+'"><line class="bl" x1="0" x2="'+W+'" y1="'+(H-pb)+'" y2="'+(H-pb)+'"/>'+h+'</svg>';
}
function rbar(x,y,w,h){if(h<=0)return "M"+x+" "+y+"h"+w;var r=Math.min(4,h,w/2);return "M"+x+" "+(y+h)+"V"+(y+r)+"Q"+x+" "+y+" "+(x+r)+" "+y+"H"+(x+w-r)+"Q"+(x+w)+" "+y+" "+(x+w)+" "+(y+r)+"V"+(y+h)+"Z";}
function lineChart(pts,unit,aria,lowBetter){
  var W=320,H=160,pl=34,pr=10,pt=12,pb=24,ys=pts.map(function(p){return p.y;}),mn=Math.min.apply(null,ys),mx=Math.max.apply(null,ys);if(mn===mx){mn-=1;mx+=1;}
  var pad=(mx-mn)*0.15;mn-=pad;mx+=pad;var n=pts.length;
  function X(i){return pl+(n===1?0:(W-pl-pr)*i/(n-1));}function Y(v){var f=(v-mn)/(mx-mn);if(lowBetter)f=1-f;return H-pb-(H-pb-pt)*f;}
  var h='';[0,0.5,1].forEach(function(f){var v=lowBetter?mx-(mx-mn)*f:mn+(mx-mn)*f,y=H-pb-(H-pb-pt)*f;h+='<line class="gr" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'"/><text class="ax" x="'+(pl-4)+'" y="'+(y+3)+'" text-anchor="end">'+(unit==="pace"?fmtPace(v):Math.round(v*10)/10)+'</text>';});
  h+='<polyline class="ln" points="'+pts.map(function(p,i){return X(i).toFixed(1)+","+Y(p.y).toFixed(1);}).join(" ")+'"/>';
  pts.forEach(function(p,i){h+='<circle class="pt'+(i===n-1?" cur":"")+'" cx="'+X(i).toFixed(1)+'" cy="'+Y(p.y).toFixed(1)+'" r="4.5"><title>'+esc(p.t)+'</title></circle>';});
  h+='<text class="ax" x="'+pl+'" y="'+(H-6)+'">'+esc(pts[0].l)+'</text><text class="ax" x="'+(W-pr)+'" y="'+(H-6)+'" text-anchor="end">'+esc(pts[n-1].l)+'</text>';
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(aria)+'">'+h+'</svg>';
}
function fmtPace(p){return Math.floor(p)+":"+pad(Math.round((p%1)*60)%60);}
function tableView(head,rows){return '<details class="tv"><summary>Show as table</summary><table><thead><tr>'+head.map(function(x){return '<th>'+esc(x)+'</th>';}).join("")+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+esc(x)+'</td>';}).join("")+'</tr>';}).join("")+'</tbody></table></details>';}
function exSeries(){var S={};D.logs.forEach(function(l){if(!l.ex)return;Object.keys(l.ex).forEach(function(k){(S[k]=S[k]||[]).push({d:l.d,r:l.ex[k][0],w:l.ex[k][1]});});});return S;}
function exName(k){return (D.pr[k]&&D.pr[k].n)||(D.ex[k]&&D.ex[k].n)||k;}
function rankHTML(){var xp=xpTotal(),rk=rankOf(xp),nx=RANKS[rk+1],st=streaks(),h='',top=RANKS[RANKS.length-1][0],xe=rankExt(xp),nxx=top+(xe+1)*RKSTEP,b0=xe?top+xe*RKSTEP:top;
  var prog=nx?Math.round(100*(xp-RANKS[rk][0])/(nx[0]-RANKS[rk][0])):Math.round(100*(xp-b0)/(nxx-b0));
  h+='<div class="sec"><div class="rank"><div class="rk-ic" aria-hidden="true"><svg viewBox="0 0 100 100" width="52" height="52">'+TH().emb+'</svg></div><div class="rk-b"><span class="eyebrow">'+W("rank")+'</span><b>'+esc(rankLabel(xp))+'</b><svg class="pbar" viewBox="0 0 100 8" preserveAspectRatio="none" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+prog+'" aria-label="Progress to next rank"><rect class="p0" width="100" height="8" rx="4"/><rect class="p1" width="'+prog+'" height="8" rx="4"/></svg><span class="muted">'+xp+' XP'+(nx?' · '+(nx[0]-xp)+' XP to '+rankName(rk+1):' · '+(nxx-xp)+' XP to '+esc((RKX[thKey()]||RKX.templar)+" "+(xe+1)))+'</span></div></div>'+
    '<div class="tally"><div class="t"><b>'+st.day.now+(st.day.now===1?' day':' days')+'</b>Current streak</div><div class="t"><b>'+st.weeks+(st.weeks===1?' week':' weeks')+'</b>Weeks with 3+ sessions</div><div class="t"><b>'+st.mo.now+'</b>Morning streak</div></div></div>';
  return h;}
/* A-046: period for calendar, load and kilometres: 12 weeks (weekly), 1 year or everything (monthly values) */
var MONN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
/* A-055 b: the period choice is kept in D.per, so it travels with the backup (cleanImport: 12w, 1y, all; missing = 12w). */
function perNow(){return D.per==="1y"||D.per==="all"?D.per:"12w";}
function perName(){return {"12w":"12 weeks","1y":"1 year",all:"everything"}[perNow()];}
function monLab(m){return MONN[+m.slice(5,7)-1]+" "+m.slice(2,4);}
function perHTML(){return '<div class="chips per" role="group" aria-label="Period">'+[["12w","12 weeks"],["1y","1 year"],["all","All"]].map(function(x){var on=perNow()===x[0];return '<button type="button" class="b sm'+(on?" on":"")+'" data-a="per" data-v="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join("")+'</div>';}
function perMonths(){var cur=TODAY.slice(0,7),first=D.logs.length?D.logs[0].d.slice(0,7):cur,ms=[],y=+cur.slice(0,4),mo=+cur.slice(5,7);
  var n=perNow()==="1y"?12:Math.max(1,(y-+first.slice(0,4))*12+mo-+first.slice(5,7)+1);for(var i=n-1;i>=0;i--){var t=(y*12+mo-1)-i;ms.push(Math.floor(t/12)+"-"+pad(t%12+1));}
  var ix={};ms.forEach(function(m,i){ix[m]=i;});var r={l:ms.map(monLab),m:ms,n:ms.map(function(){return 0;}),km:ms.map(function(){return 0;}),ld:ms.map(function(){return 0;})};
  D.logs.forEach(function(l){var i=ix[l.d.slice(0,7)];if(i==null||l.d>TODAY)return;if(l.id!=="MO")r.n[i]++;r.km[i]+=l.km||0;r.ld[i]+=logLoad(l);});r.km=r.km.map(function(x){return Math.round(x*10)/10;});r.ld=r.ld.map(Math.round);return r;}
/* A-046: year review card under Status – by itself after 52 weeks (the last 12 months) and in January (the year before) */
function yearRev(){var L=D.logs;if(!L.length)return null;var y=+TODAY.slice(0,4),f,t,lab;
  if(TODAY.slice(5,7)==="01"&&L.some(function(l){return l.d.slice(0,4)===String(y-1);})){f=(y-1)+"-01-01";t=(y-1)+"-12-31";lab="Your year "+(y-1);}
  else if(diff(L[0].d,TODAY)>=364){f=addD(TODAY,-364);t=TODAY;lab="Your last 12 months";}else return null;
  var P=L.filter(function(l){return l.d>=f&&l.d<=t;}),days={};P.forEach(function(l){days[l.d]=1;});var best=0,cur=0,prev=null;Object.keys(days).sort().forEach(function(d){cur=prev&&diff(prev,d)===1?cur+1:1;best=Math.max(best,cur);prev=d;});
  return {lab:lab,ses:P.filter(function(l){return l.id!=="MO";}).length,km:Math.round(P.reduce(function(a,l){return a+(l.km||0);},0)),rec:P.reduce(function(a,l){return a+(l.pr||0);},0),goals:(D.goalsDone||[]).filter(function(g){return g.r==="f"&&g.d>=f&&g.d<=t;}).length,streak:best,f:f,t:t};}
function yearHTML(){var r=yearRev();if(!r)return "";return '<div class="sec yrev"><h3>'+esc(r.lab)+'</h3><div class="tally"><div class="t"><b>'+r.ses+'</b>Sessions</div><div class="t"><b>'+r.km+' km</b>Running</div><div class="t"><b>'+r.rec+'</b>Records</div><div class="t"><b>'+r.goals+'</b>Goals reached</div><div class="t"><b>'+r.streak+(r.streak===1?' day':' days')+'</b>Longest streak</div></div></div>';}
function tierHTML(){var T=honTiers();return '<div class="sec"><h3>'+esc(W("honours"))+' · tiers</h3><div class="hon tiers">'+T.map(function(x){return '<div class="hn'+(x.tier?" got":"")+'"><span class="hi" aria-hidden="true">'+(x.tier?ROMAN[x.tier]:"○")+'</span><b>'+esc(x.n)+'</b><span>'+esc(x.d)+'</span></div>';}).join("")+'</div></div>';}
function statsHTML(){var h='';
  var ins=insights();
  h+='<div class="sec"><h3>'+W("focus")+'</h3>'+ins.map(function(x){return '<p class="ins '+x[0]+'"><span class="ii" aria-hidden="true">'+({focus:"➜",warn:"!",good:"✓",info:"i"}[x[0]])+'</span><span>'+esc(x[1])+'</span></p>';}).join("")+'</div>';
  var t=areaTargets(),c=areaCounts(28);
  h+='<div class="sec"><h3>Balance · last 4 weeks</h3><p class="muted">Sessions per area against the target for your focus. The tick marks the target.</p>'+
    Object.keys(t).filter(function(k){return t[k]>0;}).map(function(k){var f=Math.min(1.25,c[k]/t[k]);return '<div class="bal"><span>'+AREAN[k]+'</span><svg class="bt" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><rect class="b0" width="100" height="12" rx="6"/><rect class="b1" width="'+Math.round(f/1.25*100)+'" height="12" rx="6"/><rect class="tk" x="79.5" y="0" width="1.4" height="12"/></svg><b>'+c[k]+'/'+t[k]+'</b></div>';}).join("")+'</div>';
  var mon=perNow()!=="12w",pm=mon?perMonths():null;
  var wk=[],wl=[],km=[];for(var i=11;i>=0;i--){var ws=addD(weekKey(TODAY),-i*7);wl.push(dLab(ws));wk.push(D.logs.filter(function(l){return l.id!=="MO"&&l.d>=ws&&l.d<addD(ws,7);}).length);km.push(D.logs.filter(function(l){return l.d>=ws&&l.d<addD(ws,7);}).reduce(function(a,l){return a+(l.km||0);},0));}
  if(mon){wk=pm.n;wl=pm.l;km=pm.km;}
  h+='<div class="sec"><h3>'+(mon?'Sessions per month':'Sessions per week')+'</h3>'+perHTML()+barChart(wk,wl,"sessions",mon?"Training sessions per month, "+perName():"Training sessions per week, last 12 weeks")+tableView([mon?"Month":"Week of","Sessions"],wl.map(function(x,i){return [x,wk[i]];}))+'</div>';
  var ld=[];for(var j=11;j>=0;j--)ld.push(Math.round(weekLoad(addD(weekKey(TODAY),-j*7))));var lst=loadStat();if(mon)ld=pm.ld;
  h+='<div class="sec"><h3>'+esc(W("load"))+'</h3><p class="muted">How hard × minutes, every session, run, class and activity. This week '+lst.cur+(mon?' · chart: '+perName()+' in monthly sums':(lst.n?' · 4-week average '+lst.avg+' (dashed line)':''))+'. Weeks without training do not count for the average.</p>'+barChart(ld,wl,"load",mon?"Load per month, "+perName():"Weekly load, last 12 weeks",mon?null:lst.avg)+tableView([mon?"Month":"Week of","Load"],wl.map(function(x,i){return [x,ld[i]];}))+'</div>';
  var S=exSeries(),keys=Object.keys(S).filter(function(k){return S[k].length>=2;}).sort(function(a,b){return S[b].length-S[a].length;});
  h+='<div class="sec"><h3>Exercise progress</h3>';
  if(!keys.length) h+='<p class="muted">Appears once an exercise has been logged twice.</p>';
  else{var sel=keys.indexOf(D.statEx)>=0?D.statEx:keys[0],ser=S[sel],useW=ser.some(function(p){return p.w>0;});
    h+='<label class="lab" for="statex">Exercise</label><select id="statex" data-a="statex">'+keys.map(function(k){return '<option value="'+esc(k)+'"'+(k===sel?" selected":"")+'>'+esc(exName(k))+'</option>';}).join("")+'</select>';
    var pts=ser.map(function(p){return {y:useW?p.w:p.r,l:dLab(p.d),t:dLab(p.d)+": "+p.r+(p.w?" × "+fmtKg(p.w)+" kg":"")};});
    /* A-046: from 40 points the chart shows the best value per month */
    var mb=pts.length>=40;if(mb){var MB={},MO=[];ser.forEach(function(p,i){var m=p.d.slice(0,7);if(!MB[m]){MB[m]=pts[i];MO.push(m);}else if(pts[i].y>MB[m].y)MB[m]=pts[i];});pts=MO.map(function(m){var x=MB[m];return {y:x.y,l:monLab(m),t:monLab(m)+" best: "+x.t.replace(/^[^:]*: /,"")};});}
    var first=pts[0].y,last=pts[pts.length-1].y,dv=Math.round((last-first)*10)/10;
    h+='<p class="muted">'+(useW?"Weight in kg":"Best set")+' · '+(dv>0?'+'+dv+' since '+pts[0].l:(dv<0?dv+' since '+pts[0].l:'level since '+pts[0].l))+'</p>'+(mb?'<p class="muted mbest">Best value per month</p>':'')+lineChart(pts,"",exName(sel)+" progress")+tableView(["Date","Best set"],ser.map(function(p){return [dLabY(p.d),p.r+(p.w?" × "+fmtKg(p.w)+" kg":"")];}));}
  h+='</div>';
  if(D.focus!=="str"||D.logs.some(function(l){return l.km;})){
    var runs=D.logs.filter(function(l){return l.km>0&&l.min>0;}).slice(-15);
    var kst=kmStat(),r28=D.logs.filter(function(l){return isRun(l)&&diff(l.d,TODAY)<28&&diff(l.d,TODAY)>=0;}),ez=r28.filter(function(l){return !hardRunL(l);}).length;
    h+='<div class="sec"><h3>Running</h3><p class="muted">This week '+fmtKg(kst.cur)+' km'+(mon?' · chart: '+perName()+' in monthly sums':(kst.n?' · 4-week average '+fmtKg(kst.avg)+' km (dashed line)':''))+(r28.length?' · easy share '+Math.round(100*ez/r28.length)+' % of '+r28.length+' runs in 4 weeks':'')+'.</p>'+barChart(km,wl,"km",mon?"Kilometres per month, "+perName():"Kilometres per week, last 12 weeks",mon?null:kst.avg);
    if(runs.length>=2){h+='<p class="muted">Pace per run (higher is faster)</p>'+lineChart(runs.map(function(l){return {y:l.min/l.km,l:dLab(l.d),t:dLab(l.d)+": "+fmtKg(l.km)+" km in "+pace(l)};}),"pace","Running pace per run",true);}
    h+=tableView(["Week of","km"],wl.map(function(x,i){return [x,Math.round(km[i]*10)/10];}))+'</div>';}
  var H=honours();
  h+='<div class="sec"><h3>'+W("honours")+' · '+H.filter(function(x){return x.got;}).length+' of '+H.length+'</h3><div class="hon">'+H.map(function(x){return '<div class="hn'+(x.got?" got":"")+'"><span class="hi" aria-hidden="true">'+(x.got?"✠":"○")+'</span><b>'+esc(x.n)+'</b><span>'+esc(x.d)+(x.got?"":(x.prog?" · "+x.prog:""))+'</span><span class="vh">'+(x.got?"earned":"not yet")+'</span></div>';}).join("")+'</div></div>';
  h+=tierHTML();
  var prl=Object.keys(D.pr).filter(function(k){return D.pr[k].n;}).map(function(k){return D.pr[k];}).sort(function(a,b){return a.d<b.d?1:-1;}).slice(0,8);
  if(prl.length)h+='<div class="sec"><h3>'+W("records")+'</h3>'+prl.map(function(e){return '<div class="log"><span>'+esc(e.n)+'</span><b>'+e.r+(e.w?" × "+fmtKg(e.w)+" kg":"")+'</b><span class="muted">'+dLabY(e.d)+'</span></div>';}).join("")+'</div>';
  return h;
}
function weekTally(){
  var w=D.logs.filter(function(l){var x=diff(l.d,TODAY);return x>=0&&x<=6;});
  function n(f){return w.filter(f).length;}
  var sk=selSk().length?4:0,F=D.focus,T2=F==="run"?[["Strength sessions",n(function(l){return STR[l.id];}),2],["Easy run",n(function(l){return l.id==="RE";}),3],["Intervals",n(function(l){return l.id==="RI";}),1],["Long run",n(function(l){return l.id==="RH";}),1],["Skill training",n(function(l){return l.sk?l.sk.length>0:HASHS[l.id];}),sk?2:0]]:
    [[NAMES.KA,n(function(l){return l.id==="KA";}),1],[NAMES.KB,n(function(l){return l.id==="KB";}),1],[NAMES.KC+" / Skill Trial",n(function(l){return l.id==="KC"||l.id==="CH";}),1],["Skill training",n(function(l){return l.sk?l.sk.length>0:HASHS[l.id];}),sk],["Easy run",n(function(l){return l.id==="RE";}),F==="str"?0:1],["Hard run",n(function(l){return l.id==="RH"||l.id==="RI";}),F==="str"?0:1]];
  T2=T2.concat([["Kickboxing",n(function(l){return l.id==="KI";}),D.kickDays.length],["Core Blitz",n(function(l){return l.abs;}),5],["Morning routine",n(function(l){return l.id==="MO";}),7]]);
  return '<div class="sec"><h3>This week</h3><div class="tally">'+T2.filter(function(t){return t[2]>0;}).map(function(t){return '<div class="t'+(t[1]>=t[2]?' met':'')+'"><b>'+t[1]+' / '+t[2]+(t[1]>=t[2]?' ✓':'')+'</b>'+t[0]+'</div>';}).join("")+'</div></div>';
}
function latestHTML(){var h='';
  var ex=Object.keys(D.ex).map(function(k){return D.ex[k];}).filter(function(e){return e.n;}).sort(function(a,b){return a.d<b.d?1:-1;}).slice(0,10);
  if(ex.length) h+='<div class="sec"><h3>Latest values</h3>'+ex.map(function(e){return '<div class="log"><span>'+esc(e.n)+'</span><b>'+e.r+(e.w?' × '+fmtKg(e.w)+' kg':'')+'</b></div>';}).join("")+'</div>';
  return h;}
function vVerlauf(){var mon=perNow()!=="12w",pm=mon?perMonths():null;var h='<div class="card"><div class="sec"><h2>'+esc(W("chron"))+'</h2>'+(D.logs.length?(mon?'<h3>Training calendar · '+perName()+'</h3>'+perHTML()+barChart(pm.n,pm.l,"sessions","Training sessions per month, "+perName()):'<h3>Training calendar · 12 weeks</h3>'+perHTML()+heatmap()):'<p class="muted empty">Nothing logged yet. Every session, run and class you log appears here, with a calendar of your training days.</p>')+'</div>';
  h+='<div class="sec"><h3>All entries</h3>'+owBtn()+blHTML();
  /* A-046: older entries are built only on request, 50 at a time */
  var nl=D.logs.length,shown=Math.min(nl,20+(D._chn||0)),rev=D.logs.slice(nl-shown).reverse();rev.forEach(function(l,ri){var i=nl-1-ri;
    h+='<div class="log"><b>'+esc(l.t)+(l.tg?' <i class="tag tgm">Together</i>':'')+(l.id==="EX"&&own(EXA,l.xa)?' <i class="tag exm">'+esc(W("exp")+" · "+EXA[l.xa])+'</i>':'')+'</b><span class="muted">'+dLabY(l.d)+'</span><span class="muted">'+(l.rpe?({4:"Easy",6:"Fine",8:"Hard",10:"At the limit"}[l.rpe]||""):'')+(l.km?' · '+fmtKg(l.km)+' km'+(l.min?' in '+mss(l.min)+' · '+pace(l):''):'')+fitTxt(l)+(l.sum?' · '+esc(l.sum):'')+(l.note?' · '+esc(l.note):'')+'</span><span class="lacts"><button type="button" class="b sm" data-a="edit" data-i="'+i+'" aria-expanded="'+(D._edit===i)+'">Edit</button><button type="button" class="b sm" data-a="del" data-i="'+i+'">'+(D._del===i?'Really delete':'Delete')+'</button></span></div>'+(D._edit===i?editForm(l):'');});
  if(nl>shown)h+='<button type="button" class="b sm chmore" data-a="chmore">Show older entries ('+(nl-shown)+' more)</button>';
  return h+'</div></div>';
}
function editForm(l){var ids=Object.keys(NAMES).filter(function(k){return (k!=="MO"&&k!=="OW"&&k!=="EX")||l.id===k;});
  return '<div class="edit"><div class="grid2"><label for="e_d">Date</label><input type="text" id="e_d" inputmode="numeric" value="'+esc(l.d)+'">'+
    '<label for="e_id">Session</label><select id="e_id">'+ids.map(function(k){return '<option value="'+k+'"'+(k===l.id?" selected":"")+'>'+esc(NAMES[k])+'</option>';}).join("")+'</select>'+
    '<label for="e_rpe">How hard</label><select id="e_rpe">'+[[0,"–"],[4,"Easy"],[6,"Fine"],[8,"Hard"],[10,"At the limit"]].map(function(x){return '<option value="'+x[0]+'"'+((l.rpe||0)===x[0]?" selected":"")+'>'+x[1]+'</option>';}).join("")+'</select>'+
    (isRun(l)?'<label for="e_km">Distance km</label><input type="number" id="e_km" step="0.01" inputmode="decimal" value="'+esc(l.km||"")+'">'+msHTML("e_min","e_sec",l.min)+'':'')+
    '</div>'+fitEdit(l)+psEdit(l)+'<label class="lab" for="e_note">Note</label><textarea id="e_note">'+esc(l.note||"")+'</textarea><div class="row"><button type="button" class="b" data-a="edit" data-i="'+D.logs.indexOf(l)+'">Cancel</button><button type="button" class="b red" data-a="editsave">Save changes</button></div><p class="muted">Date format YYYY-MM-DD.</p></div>';}
/* A-055 a: the hard-run tile follows the week preview (the same source as Today). It shows the hard run as current only
   when the next 7 days plan one (RI, or RH outside long-run mode); otherwise the next run the plan actually holds,
   and with no run planned the hard run is marked as not unlocked yet. */
function hardTile(){var P=weekPlan(),hr=null,nx=null;
  P.forEach(function(e,i){if(e.done||e.pause)return;if(!hr&&(e.id==="RI"||(e.id==="RH"&&!longMode())))hr=e;if(!nx&&e.run)nx={e:e,i:i};});
  var hv=fmtKg(D.runKm)+' km · '+D.runI+' × 3 min';
  if(hr)return '<div class="t hrt"><b>'+hv+'</b>Hard run · intervals</div>';
  if(nx){var rp=runPlan(nx.e.id,nx.e.d);return '<div class="t hrt nx"><b>'+fmtKg(rp.km)+' km · '+esc(NAMES[nx.e.id])+'</b>Next run · '+(nx.i===0?"today":WDN[pd(nx.e.d).getDay()])+'</div>';}
  return '<div class="t hrt lk"><b>'+hv+'</b>Next hard run · once unlocked</div>';}
function vStand(){
  var p=D.profile,c=ctx(TODAY),L=lvl(),F2=[["pull","Clean pull-ups"],["dips","Dips"],["push","Push-ups"],["expl","Explosive chest-to-bar pull-ups"],["negmu","Negative Muscle-Ups (5 s)"],["mu","Clean muscle-ups"],["hang","Active Hang (s)"],["tuck","Tuck L-Sit (s)"],["lsit","Straight-leg L-sit (s)"],["hollow","Hollow Body (s)"],["hsw","Chest-to-wall handstand (s)"],["hsf","Freestanding handstand (s)"],["pike","Pike push-ups"]];
  var mu=L===0?"Basic: build pull-ups and dips":(p.mu>=3?"Advanced: build muscle-ups":(p.mu>=1?"Consolidate the muscle-up":(p.pull>=10&&p.expl>=5?"Free muscle-up attempts":"Build explosive strength")));
  var hq=isoP(p.hsw),lq=isoP(p[lsKey()]);
  var tv=D._tvEdit;
  var h='<div class="card">'+(D.logs.length?'<div class="sec"><h2>Your status</h2></div>'+rankHTML()+yearHTML():'<div class="sec"><h2>Your status</h2></div>')+goalLadder();
  h+='<div class="sec"><h3>Where you stand</h3>'+'<div class="tally"><div class="t"><b>'+LVN[lvUp()]+'</b>Upper body</div><div class="t"><b>'+LVN[lvLo()]+'</b>Lower body</div><div class="t"><b>'+FOC.filter(function(x){return x[0]===D.focus;})[0][1]+'</b>Focus</div>'+(D.skills.mu?'<div class="t"><b>'+mu+'</b>Muscle-Up</div>':'')+(D.skills.hs?'<div class="t"><b>Stage '+hsStage()+' · '+(hsStage()>=3?(function(q){return q.n+' × '+q.h+' s free';})(isoQ('hsf',p.hsf)):hq.n+' × '+hq.h+' s')+'</b>Handstand</div>':'')+(D.skills.ls?'<div class="t"><b>'+(lsKey()==="lsit"?"L-Sit ":"Tuck ")+lq.n+' × '+lq.h+' s</b>L-Sit</div>':'')+(D.skills.fl?'<div class="t"><b>'+FLN[D.profile.flSt||0]+'</b>Front Lever</div>':'')+(D.skills.pl?'<div class="t"><b>'+PLN[D.profile.plSt||0]+'</b>Planche</div>':'')+'<div class="t"><b>Week '+c.week+(dlWk(TODAY,c)?' · Deload':'')+'</b>Block '+c.blk+' · '+accWord(c.acc)+'</div>'+(D.focus!=="str"?hardTile():'')+''+'</div>'+lvHint()+'</div>';
  if(D.logs.length<3)h+='<div class="sec"><p class="muted empty">Your charts, balance and honours fill in after your first 3 entries'+(D.logs.length?' ('+D.logs.length+' so far)':'')+'. Log a session and come back.</p></div>';
  else h+=weekTally()+statsHTML()+latestHTML();
  h+='<div class="sec"><div class="tvh"><h3>Test values</h3><button type="button" class="b sm" data-a="tvedit" aria-expanded="'+!!tv+'">'+(tv?'Done':'Edit')+'</button></div>'+
    (tv?'<div class="grid2">'+F2.map(function(x){return '<label for="p_'+x[0]+'">'+x[1]+'</label><input type="number" id="p_'+x[0]+'" inputmode="numeric" data-prof="'+x[0]+'" value="'+Math.round(p[x[0]]*10)/10+'">';}).join("")+'</div>'
       :'<div class="tvl">'+F2.map(function(x){return '<div class="log"><span>'+x[1]+'</span><b>'+(Math.round(p[x[0]]*10)/10)+'</b></div>';}).join("")+'</div>')+'</div>';
  h+='<div class="sec"><details class="tv"><summary>Cycle · started '+dLab(D.start)+'</summary><p class="muted">Blocks of 6 training weeks, the 6th is a deload with a test. The accent changes from block to block: base, then strength (heavier, more rest), volume (more reps, less rest), skill and tempo (long skill work, fewer sets). Weeks without training do not count.</p><div class="row"><label class="lab" for="p_start">Start date</label><input type="date" id="p_start" data-start="1" value="'+esc(D.start)+'" max="'+TODAY+'"></div></details></div>';
  h+='<div class="sec"><details class="tv"><summary>How the app learns</summary><p class="muted">Hold times adapt after every session, targets follow your last entry, front lever and planche stages rise once you manage the next variation, run length and intervals follow how hard it felt. Rep maxes are measured by the Skill Trial every 2 weeks and the test every 6 training weeks; clean sets in training can raise them, never lower them.</p></details></div>';
  return h+'</div>';
}
/* A-062: the picker by movement and muscle, from the pattern data (itPat of the catalogue variant, PGRP), pattern-free
   exercises by kitGroup: arms/shoulder/forearms → Arms & shoulders, hip abduction → Glutes & hamstrings. Every exercise in
   exactly one group, empty groups hidden, no rest group, A–Z inside a group. */
var FAVG=[["pull","Pull"],["push","Push"],["arms","Arms & shoulders"],["knee","Squat & lunge"],["hip","Glutes & hamstrings"],["hipad","Adductors"],["calf","Calves"],["core","Core"]],
  FAVF={fore:"arms",shoulder:"arms",hipab:"hip"};
function favGrp(e){if(ADDRX.test(e.it.opts[e.v].n))return "hipad";var p=itPat(e.it,e.v),g=p?PGRP[p]:kitName(e.it);return own(FAVF,g)?FAVF[g]:g;}
function favGroups(){var cat=favCatalog(),by={};Object.keys(cat).forEach(function(n){var g=favGrp(cat[n]);(by[g]=by[g]||[]).push(cat[n].it.opts[cat[n].v]);});
  return FAVG.filter(function(g){return by[g[0]]&&by[g[0]].length;}).map(function(g){return [g[1],by[g[0]].sort(function(a,b){return a.n.toLowerCase().localeCompare(b.n.toLowerCase(),"en");})];});}
function favRow(o){var on=(D.fav||[]).indexOf(o.n)>=0,q=(D._favq||"").toLowerCase(),hid=q&&o.n.toLowerCase().indexOf(q)<0,nv=isNever(o.n);
  return '<div class="fvr'+(hid?" hid":"")+'" data-n="'+esc(o.n)+'"><button type="button" class="fvrow'+(on?" on":"")+(hid?" hid":"")+'" data-a="fav" data-n="'+esc(o.n)+'" aria-pressed="'+on+'"><span class="st" aria-hidden="true">'+(on?"★":"☆")+'</span><span class="fn">'+esc(o.n)+'</span>'+(nv?'<span class="gt">'+esc(W("never"))+'</span>':'')+(can(o,"h")?'':'<span class="gt">Gym</span>')+'</button>'+
    '<button type="button" class="fvx'+(nv?" on":"")+'" data-a="'+(nv?"unnever":"never")+'" data-n="'+esc(o.n)+'" aria-pressed="'+nv+'" aria-label="'+esc((nv?"Bring back ":"Never suggest ")+o.n)+'" title="'+(nv?"Bring back":"Never suggest")+'">⊘</button></div>';}
function emphHTML(pre){return '<fieldset class="fs"><legend>Strength emphasis</legend><p class="muted">Adds an extra block to every strength session ('+esc(NAMES.KA)+', Volume day, Legs & full body, Home). Running and skills stay as they are.</p><p class="muted">Legs & glutes and Glutes: legs at least twice a week, and each session keeps one fixed main exercise (⚓ '+esc(W("anchor"))+') so it can grow.</p>'+EMPH.map(function(x){return '<label class="optc"><input type="radio" name="'+pre+'_emph" value="'+x[0]+'" data-a="emph"'+(emph()===x[0]?" checked":"")+'><span><b>'+x[1]+'</b><span class="muted">'+(D.kickDays.length?x[2]:x[2].replace("Good for kickboxing and desk days.","Good for posture and desk days."))+'</span></span></label>';}).join("")+'</fieldset>';}
function vFavs(){
  var first=!D.seenFav||!(D.fav||[]).length;if(!D.seenFav){D.seenFav=true;save();}
  var favs=D.fav||[],cat=favCatalog(),from={train:"train",start:"start"}[D._favFrom]||"mehr";
  var h='<button type="button" class="lnk bk" data-tab="'+from+'">← '+({train:"Back to training",start:"Today"}[from]||"More")+'</button>';
  h+='<div class="card"><div class="sec"><h2>Make the plan yours</h2>'+
    '<details class="howit"'+(first?" open":"")+'><summary>How it works</summary><ol class="why">'+
      '<li><b>Emphasis</b> adds an extra block to every strength session, for the area you want to grow.</li>'+
      '<li><b>⚓ '+esc(W("anchor"))+'</b> (Legs & glutes, Glutes): each session keeps one fixed main exercise week after week, so its weight and reps can climb. The second exercise rotates.</li>'+
      '<li><b>Tap an exercise to star it ★.</b> Starred exercises are in every strength session, in the block “★ Your favourites”.</li>'+
      '<li>Already in today\'s session? Then your starred variant is used there, nothing doubles up.</li>'+
      '<li>More than 4 stars? Each session takes 4 and they take turns.</li>'+
      '<li>At home only what works with your equipment shows up. Exercises marked <span class="gt">Gym</span> wait for the gym.</li>'+
      '<li>During training you can also star any exercise with “☆ Favourite”. Tap a star again to remove it.</li></ol></details></div>'+
    '<div class="sec">'+emphHTML("f")+'</div>'+
    '<div class="sec"><h3>★ Your favourites <span class="muted">('+favs.length+')</span></h3>'+
      (favs.length?'<div class="fvlist">'+favs.map(function(n){var c=cat[n];return favRow(c?c.it.opts[c.v]:{n:n,req:""});}).join("")+'</div>':'<p class="muted">Nothing starred yet. Pick below, for example kickbacks or hip thrusts.</p>')+'</div>'+
    '<div class="sec"><h3>Pick exercises</h3><label class="lab" for="favq">Search</label><input type="search" id="favq" placeholder="e.g. kickback, curl, plank" value="'+esc(D._favq||"")+'" autocomplete="off">'+
      favGroups().map(function(g,gi){var q=(D._favq||"").toLowerCase(),rows=g[1].filter(function(o){return favs.indexOf(o.n)<0;});if(!rows.length)return "";var vis=rows.filter(function(o){return !q||o.n.toLowerCase().indexOf(q)>=0;}).length;if(!vis)return '<details class="fvg hid"><summary>'+esc(g[0])+'</summary><div class="fvlist">'+rows.map(favRow).join("")+'</div></details>';return '<details class="fvg"'+(gi<1||D._favq?" open":"")+'><summary>'+esc(g[0])+' <span class="muted fvc">'+vis+'</span></summary><div class="fvlist">'+rows.map(favRow).join("")+'</div></details>';}).join("")+
    '</div></div>';
  return h;}
/* Extras (P-4): everything off by default, one line of explanation each. */
/* P-8: the readiness bar on the training page (strength sessions only, Extras switch on). */
function readyHTML(id){if(!D.opt||!D.opt.ready||!BANDIDS[id])return "";var r=rdDay();
  return '<div class="rdbar" role="group" aria-label="'+esc(W("rdq"))+'"><span class="muted">'+esc(W("rdq"))+'</span><div class="chips">'+[[1,"Good"],[2,"Normal"],[3,"Tired"]].map(function(x){var on=r===x[0];return '<button type="button" class="chip'+(on?" on":"")+'" data-a="ready" data-v="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join("")+'</div>'+
    (r===3?'<p class="c gold">Tired today: about a third fewer sets, same weights. Stop every set 3–4 reps before failure, no tests or max attempts.</p>':(r===1?'<p class="muted">Good day: full rounds where the week has room. Still stop 1–2 reps before failure.</p>':''))+'</div>';}
/* P-7: one tap pauses from today; end date and reason are optional (folded). */
function pauseHTML(){var p=D.pause;
  if(!p)return '<div class="sec"><h3>'+esc(W("pause"))+'</h3><p class="muted">Holiday, illness or a busy stretch: no plan meanwhile, no lost streak, the cycle waits. After 10 days or more the first sessions come back lighter.</p><button type="button" class="b" data-a="pause">'+esc(W("pause"))+'</button></div>';
  return '<div class="sec"><h3>'+esc(W("paused"))+'</h3><p class="muted">Since '+WDN[pd(p.from).getDay()]+' '+dLabY(p.from)+'. Ends with your next logged session'+(p.to?' or after '+dLabY(p.to):'')+'.</p>'+
    '<details class="tv"><summary>End date and reason</summary><div class="grid2"><label for="pz_to">Until (optional)</label><input type="date" id="pz_to" data-a="pauseto" min="'+p.from+'" value="'+esc(p.to||"")+'"></div>'+
    '<div class="chips">'+[["pause","Break"],["ill","Ill"]].map(function(x){var on=p.why===x[0];return '<button type="button" class="chip'+(on?" on":"")+'" data-a="pausewhy" data-k="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join("")+'</div></details>'+
    '<button type="button" class="b red" data-a="resume">'+esc(W("resume"))+'</button></div>';}
function extrasHTML(){var o=D.opt||{},c=ctx(TODAY),row=function(k,t,x){var on=!!o[k];return '<div class="xrow"><div><b>'+esc(t)+'</b><p class="muted">'+esc(x)+'</p></div><button type="button" class="b sm'+(on?" on":"")+'" data-a="opt" data-k="'+k+'" aria-pressed="'+on+'">'+(on?"On":"Off")+'</button></div>';};
  var ez;if(easyOpen())ez='<div class="xrow"><div><b>'+esc(W("easy"))+'</b><p class="muted">Easy week from '+WDN[pd(D.easy).getDay()]+' '+dLab(D.easy)+': deload, then test. Cycle, tests and Skill Trial follow.</p></div><button type="button" class="b sm" data-a="easyx">Undo</button></div>';
  else if(c.cyc===6)ez='<p class="muted">This is an easy week already.</p>';
  else{var en=easyNext();ez='<div class="xrow"><div><b>'+esc(W("easy"))+'</b><p class="muted">Tired or a busy week ahead? Brings the deload week forward'+(en>TODAY?' to '+WDN[pd(en).getDay()]+' '+dLab(en):' to this week')+'. The cycle, tests and Skill Trial move with it.</p></div><button type="button" class="b sm" data-a="easy">Start</button></div>';}
  return '<div class="sec"><h3>'+esc(W("extras"))+'</h3>'+row("ready",W("rdx"),"One tap before training: good, normal or tired. Tired means fewer rounds and sets, good uses room left in the week. Without a tap nothing changes.")+row("rest",W("rest"),"At most 6 active days in 7: the plan sets a rest day after six in a row.")+row("oa",W("oa"),"Log hiking, dancing, cycling and more with minutes and effort. Counts for the weekly load and the next day.")+row("tg","Train together","Train your partner's session from a short text code, with your own weights, reps and log on each phone.")+ez+holdHTML()+'</div>';}
function holdHTML(){var h=D.hold||{},row=function(k,t){var on=h[k]===true;return '<button type="button" class="b sm'+(on?" on":"")+'" data-a="holdm" data-k="'+k+'" aria-pressed="'+on+'">'+t+'</button>';};
  return '<div class="xrow hold"><div><b>'+esc(W("holdx"))+'</b><p class="muted">Keep what you have built with about a third less volume: fewer sets or kilometres, same weights and pace. No step backs for standstill, no plateau line, no new steps offered.</p><div class="chips">'+row("str","Strength")+row("run","Running")+row("sk","Skills")+'</div></div></div>';}
function bkHTML(){return '<div class="sec"><h3>Backup</h3><p class="muted">Your data lives only in this browser on this device.'+(dOK(D.bkDate)?' Last backup: '+dLab(D.bkDate)+'.':' No backup yet.')+'</p><div class="row"><button type="button" class="b red" data-a="bkfile">Save backup file</button><label class="b filebtn2" for="bkin">Restore from file</label><input type="file" id="bkin" class="vh" accept=".json,application/json" data-a="bkin">'+(prevSt()?'<button type="button" class="b" data-a="rsundo">Undo restore</button>':'')+'</div><details class="tv"><summary>Backup as text instead</summary><button type="button" class="b" data-a="exp">Create backup text</button><textarea id="bk" aria-label="Backup text" placeholder="The backup appears here. Paste text here to restore. Only restore backups you made yourself.">'+esc(D._bk)+'</textarea><div class="row"><button type="button" class="b" data-a="copy">Copy</button><button type="button" class="b" data-a="imp">Restore from text</button></div></details>'+(D._msg?'<p class="muted" role="status">'+esc(D._msg)+'</p>':'')+'</div>';}
function resetHTML(){var lk=false;try{lk=!!localStorage.getItem(LOVEKK);}catch(x){}
  return '<div class="sec"><h3>Reset</h3><button type="button" class="b" data-a="reset">'+(D._rs?'Really delete everything':'Delete all data')+'</button>'+
    (lk&&D._rs?'<p class="q">Also forget the secret theme code?</p><div class="chips"><button type="button" class="chip'+(RSK?' on':'')+'" data-a="rsk" data-k="1" aria-pressed="'+RSK+'">Forget it too</button><button type="button" class="chip'+(RSK?'':' on')+'" data-a="rsk" data-k="0" aria-pressed="'+!RSK+'">Keep it</button></div>':'')+'</div>';}
/* A-054 (N-9): "Delete all data" also removes the copy before the last restore; the theme code only after its own question */
var RSK=false;
/* A-031: if saved data cannot be shown, the app still starts with Backup and Reset (nothing is changed or saved). */
function rescue(err){try{app.setAttribute("data-rescue","1");window.dispatchEvent(new CustomEvent("kzrescue",{detail:String(err&&err.message||err||"render failed")}));}catch(x){}
  try{document.body.className="";document.body.setAttribute("data-theme","templar");document.getElementById("nav").innerHTML="";}catch(x){}
  var h='<div class="card"><div class="sec"><h2>Saved data needs attention</h2><p class="muted">Part of the saved data could not be shown. Save a backup first, then restore a backup or delete all data.</p></div>';
  try{h+=rsHTML()+bkHTML();}catch(x){h+='<div class="sec"><h3>Backup</h3><button type="button" class="b red" data-a="bkfile">Save backup file</button><label class="b filebtn2" for="bkin">Restore from file</label><input type="file" id="bkin" class="vh" accept=".json,application/json" data-a="bkin"></div>';}
  app.innerHTML=h+resetHTML()+'</div>';}
/* ===== A-086 Gym profiles – UI: More → Training → "My gyms" (create, rename, delete; equipment as chips, a tap marks it
   missing), the chip "Gym: <name>" in the chip rows from two profiles on (the choice is kept), "Not here" in the ⋯ menu. */
function gymMore(){var G=gymSet(),act=gymAct();var h='<div class="sec gyms"><h3>My gyms</h3><p class="muted">Tap what a studio does not have. The plan, a running session, Express and the exercise lists then use only what is there; logged sets and your progress stay.</p>';
  G.forEach(function(g,i){var on=G.length>1&&g===act,dq=D._gydq===i;
    h+='<div class="gyp'+(on?" on":"")+'"><div class="gyh"><input type="text" id="gyn'+i+'" maxlength="'+GYMNM+'" value="'+esc(g.n)+'" aria-label="Name of gym '+(i+1)+'"><button type="button" class="lnk" data-a="gyren" data-i="'+i+'">Rename</button><button type="button" class="lnk'+(dq?" on":"")+'" data-a="gydel" data-i="'+i+'">'+(dq?"Sure? Tap again to delete":"Delete")+'</button></div>'+(on?'<p class="muted gyact">Active today</p>':'')+
      '<div class="chips gyeq" role="group" aria-label="Equipment in '+esc(g.n)+'">'+GYMEQ.map(function(e){var ms=g.m.indexOf(e[0])>=0;return '<button type="button" class="chip'+(ms?" miss":" on")+'" data-a="gyeq" data-i="'+i+'" data-e="'+e[0]+'" aria-pressed="'+!ms+'">'+esc(e[1])+(ms?' · missing':'')+'</button>';}).join("")+'</div></div>';});
  if(G.length<GYMMAX)h+='<button type="button" class="b" data-a="gyadd">+ Add a gym</button>';
  return h+'</div>';}
function gymChip(){var G=gymSet();if(G.length<2||D.loc!=="g")return "";return '<button type="button" class="chip gyc'+(D._gyAsk?" on":"")+'" data-a="gyopen" aria-expanded="'+!!D._gyAsk+'">Gym: '+esc(gymName())+'</button>';}
function gymPick(){var G=gymSet();if(!D._gyAsk||G.length<2||D.loc!=="g")return "";var act=gymAct();
  return '<div class="kitq gyq" role="group" aria-labelledby="gyqh"><p class="q" id="gyqh">Which gym today?</p><div class="chips">'+G.map(function(g,i){var on=g===act;return '<button type="button" class="chip'+(on?" on":"")+'" data-a="gysel" data-i="'+i+'" aria-pressed="'+on+'">'+esc(g.n)+'</button>';}).join("")+'</div>'+(kitOn()?'<p class="muted">'+esc(W("kit"))+' is on today: its equipment counts, not the gym.</p>':'')+'</div>';}
/* the ⋯ menu: one "Not here" per piece of equipment of the form shown (a clause with alternatives marks them all) */
function gymNH(it,o,id,loc){if(loc!=="g"||it.gyf)return "";return gymReq(o).map(function(cl){var ids=[];cl.split("/").forEach(function(a){a.split("+").forEach(function(x){if(ids.indexOf(x)<0)ids.push(x);});});var q=id+"|"+ids.join(","),on=D._nhq===q;
  return '<button type="button" class="lnk nh'+(on?" on":"")+'" data-a="nothere" data-id="'+id+'" data-e="'+ids.join(",")+'">'+(on?"Sure? Mark "+esc(gymClName(cl))+" as missing in "+esc(gymName()||"My gym")+" · tap again":"✕ Not here · "+esc(gymClName(cl)))+'</button>';}).join("");}
function gymAct2(a,t){var G=gymSet().map(function(g){return {n:g.n,m:g.m.slice()};}),i=+t.dataset.i,ord=function(m){return GYMEQ.map(function(e){return e[0];}).filter(function(x){return m.indexOf(x)>=0;});};
  if(a==="gyopen"){D._gyAsk=!D._gyAsk;keepRender();return;}
  if(a==="gysel"){if(G[i]){gymFz();D.gymSel=i;}D._gyAsk=false;save();keepRender();return;}
  if(a==="gyadd"){if(G.length<GYMMAX){gymFz();var k=G.length+1,nm=G.length?"Gym "+k:"My gym";while(G.some(function(g){return g.n===nm;}))nm="Gym "+(++k);G.push({n:nm,m:[]});D.gyms=G;if(G.length===2&&typeof D.gymSel!=="number")D.gymSel=0;}D._gydq=-1;save();keepRender();return;}
  if(a==="gyren"){var el=document.getElementById("gyn"+i),nn=el?String(el.value||"").replace(/\s+/g," ").trim().slice(0,GYMNM):"";if(G[i]&&nn&&!G.some(function(g,j){return j!==i&&g.n===nn;})){G[i].n=nn;D.gyms=G;D._msg="Saved: "+nn+".";}save();keepRender();return;}
  if(a==="gydel"){if(!G[i])return;if(D._gydq!==i){D._gydq=i;keepRender();return;}gymFz();D._gydq=-1;G.splice(i,1);var sl=typeof D.gymSel==="number"?D.gymSel:0;if(sl===i)sl=0;else if(sl>i)sl--;
    if(G.length){D.gyms=G;D.gymSel=Math.min(sl,G.length-1);}else{delete D.gyms;delete D.gymSel;}save();keepRender();return;}
  if(a==="gyeq"){var e=t.dataset.e;if(G[i]&&own(GYMQ,e)){gymFz();var m=G[i].m,j=m.indexOf(e);if(j>=0)m.splice(j,1);else m.push(e);G[i].m=ord(m);D.gyms=G;}save();keepRender();return;}
  if(a==="nothere"){var ids=String(t.dataset.e||"").split(",").filter(function(x){return own(GYMQ,x);}),q=t.dataset.id+"|"+ids.join(",");if(!ids.length)return;
    if(D._nhq!==q){D._nhq=q;keepRender();return;}delete D._nhq;gymFz();if(!G.length){G=[{n:"My gym",m:[]}];D.gymSel=0;}var g=G.length===1?G[0]:G[typeof D.gymSel==="number"&&D.gymSel<G.length?D.gymSel:0];
    g.m=ord(g.m.concat(ids));D.gyms=G;D._nhMsg=ids.map(function(x){return GYMQ[x];}).join(", ")+" marked as missing in "+g.n+".";save();keepRender();return;}}
function vMehr(){
  var R=["Session focus (gym): Legs is the leg day without upper-body work, Upper body the more due upper-body day without hinge work (a short leg block stays while the week still needs its leg sessions), Full body the leg and full-body day; a leg day comes before a due Skill Trial once both upper-body days of the week are done, and favourites near their weekly limit get fewer sets but never drop out.","My gyms: what a studio does not have is left out at once – in the plan, a running session (logged sets stay), Express and the lists. Another form of the same exercise comes first, else an exercise for the same muscles; your values stay with each form and wait for the equipment to return. A test that needs missing equipment is left out of the test day; it comes back as one test set in your next fitting session once the equipment is there.","“"+NAMES.EX+"” is the one short format: warm-up for the first lift, two supersets of compound lifts with 2–3 sets each, 5 min cool-down, about 30 minutes. It counts as a strength session; nothing is made up on other days.","Strength and running on the same day: strength first, then run, or at least 3 hours apart. No running before "+NAMES.KA+".","Strength sets end 1–2 reps before failure. Explosive sets end as soon as the movement slows down.","Rest: 2–3 min for muscle-ups and explosive work, 1–2 min in circuits. The timer starts after every logged set.","Targets build on your weakest set. Top of the range reached: more weight or a harder variation. Below it: easier.","Targets step back only after a real break of the movement: while other exercises keep training the same muscles (pull-ups go on while the lat pulldown rests), nothing steps back. After a real break the usual rhythm decides: one step after 14 days off or more and 1.5 × its usual gap, two steps after more than 4 weeks and twice its usual gap. Never twice in a row without reaching the target in between, never below the range. Paused days and the easy week do not count. An exercise that comes back after a rest starts with one rep less at the same weight.","Blocks: every 6 training weeks the accent changes – base, strength (heavier, fewer reps, longer rests), volume (more reps, shorter rests), skill and tempo. Some secondary exercises rotate with the block and come back two blocks later.","Running follows seasons with the blocks: base (more easy distance), build (the long run grows), tempo (the interval form changes), hold (about 20 % less). The week after hold runs at about 90 %. The long run stays at up to 30 % of your weekly distance; at most one in three runs is hard.","Hold (under Extras): keeps strength, running or skills with about a third less work, same effort. Level: upper and lower body each rise by your own progress over training weeks, measured from your best value of the first 4 weeks.","Skills often and short rather than rarely and long. Several skills take turns, whatever rested longest comes first. The free handstand has no last stage: past 3 × 20 s the hold target keeps growing with your best time.","Running: mostly easy, only one or two hard runs per week. Never hard runs on two days in a row.","Three times without progress on an exercise: 10 % lighter or 2 reps fewer (never below the range), then build back up. A goal that stands still for 3 checks over 3 weeks gets one measure: an easy week or 2 more sets for 3 weeks; after 6 checks and 6 weeks, swap the variation. A run goal counts only runs that measure it (the long run, or a run as long as the goal distance): its measure is longer easy runs for 3 weeks, later another interval form. Three times at the limit in a week: a recovery day.","No exercise, movement or form twice in one session. Where one gives way you see “Instead of …”, and Swap offers only forms the session does not have yet.","Stay with a variation for 3–4 weeks. Each variation has its own history.","No strength training after a hard run. After three hard days comes recovery.","Pain: tick it in the session. Affected exercises drop out and a rehab block is added. If it persists, see a doctor."];R.push("Train together (Extras, off by default): share today's strength session as a short text code. Your partner pastes it and trains the same exercises in the same order, with their own weights, reps, filters and log. What their phone cannot do (pain, a skill not switched on, missing gear) becomes a form of the same group, never a doubling. No network: the code travels by copy and paste.","Log own workout (Chronicle, always there): put a session together yourself from the catalogue exercises and log its sets, for today or a past day. It counts like a planned session: targets rise by the same rules (clean sets raise, a weaker day never lowers), records, level, goals and the plan ahead (sets per movement, leg days, rest gaps) take it in. An older entry never overwrites newer values. Other activity stays for sport without exercises: hiking, a class, a match.");
  if(!D.seenFocus){D.seenFocus=true;save();}
  var grp=function(t){return '<h2 class="grp">'+t+'</h2>';};
  return '<div class="card mgrp">'+grp("Training")+goalMore()+
    '<div class="sec"><h3>Focus & skills</h3>'+focusHTML("m")+'</div>'+
    '<div class="sec"><h3>Emphasis & favourites</h3><p class="muted">Emphasis: <b>'+EMPH.filter(function(x){return x[0]===emph();})[0][1]+'</b> · '+(D.fav||[]).length+' favourite exercises ★</p><button type="button" class="b red" data-tab="favs" data-from="mehr">Choose emphasis & favourites</button></div>'+
    (nev().length?'<div class="sec"><h3>'+esc(W("never"))+'</h3><p class="muted">The plan uses an equivalent for the same muscles instead. Tap to bring one back.</p><div class="fvlist">'+nev().map(function(n){return '<button type="button" class="fvrow" data-a="unnever" data-n="'+esc(n)+'"><span class="st" aria-hidden="true">⊘</span><span class="fn">'+esc(n)+'</span><span class="gt">Bring back</span></button>';}).join("")+'</div></div>':'')+
    gymMore()+
    '<div class="sec"><h3>Kickboxing days</h3>'+kickSel("m_kick")+'</div>'+
    pauseHTML()+extrasHTML()+
    '<div class="sec"><h3>Basics</h3><p class="muted">Re-enter values, focus and equipment in three steps.</p><button type="button" class="b" data-a="reonb">Re-enter basics</button></div>'+
    '<div class="sec"><h3>Getting started</h3><p class="muted">Everything the app does, in plain words, with the settings that matter.</p><button type="button" class="b" data-tab="guide">Open the guide</button></div>'+
    '<div class="sec howit"><h3>How it works</h3><ol class="why">'+R.map(function(r){return "<li>"+esc(r)+"</li>";}).join("")+'</ol></div>'+
    grp("App")+'<div class="sec">'+themeHTML("m")+'</div>'+
    grp("Data")+'<div class="sec"><h3>Watch import</h3><p class="muted">In your watch app, open an activity and export the original file (a .fit file, often packed in a .zip). Open it here: runs become runs, a strength or cardio recording adds duration and heart rate to the session you logged that day, anything else becomes an Other activity. You check every entry before it is saved. All of it happens on this phone; only totals are kept, never the route. GPX or TCX still fill in a run on the run screen. Values like sleep or recovery scores need a connection outside this file.</p>'+impFileBtn("gfile2","Import activity file (FIT/ZIP)")+'</div>'+
    bkHTML()+
    resetHTML()+'</div>';
}
function render(){if(BAD&&!RSP){badPage();return;}try{app.removeAttribute("data-rescue");app.removeAttribute("data-bad");render0();}catch(e){rendering=false;rescue(e);}}
/* A-095: the stored state could not be read. Nothing is written while this page stands (save() is quiet). */
function badPage(){try{app.setAttribute("data-bad","1");app.removeAttribute("data-rescue");document.body.className="";document.getElementById("nav").innerHTML="";}catch(x){}
  var n=typeof BAD.raw==="string"?BAD.raw.length:0;
  app.innerHTML='<div class="card"><div class="sec"><h2>Saved data is damaged</h2><p class="muted">The data stored on this device could not be read ('+n+' characters). Nothing has been changed or overwritten. Save the damaged data as a file first, then choose how to go on.</p>'+
    (D._msg?'<p class="warn">'+esc(D._msg)+'</p>':'')+'<div class="row"><button type="button" class="b red" data-a="badfile">Save the damaged data as a file</button></div></div>'+
    (BAD.v?'<div class="sec"><h3>Repair</h3><p class="muted">Keeps everything that can still be read and drops the rest.</p><button type="button" class="b" data-a="badfix">Repair and continue</button></div>':'')+
    '<div class="sec"><h3>Restore a backup</h3><div class="row"><label class="b filebtn2" for="bkin">Restore from file</label><input type="file" id="bkin" class="vh" accept=".json,application/json" data-a="bkin"></div></div>'+
    '<div class="sec"><h3>Start again</h3><button type="button" class="b" data-a="badnew">'+(BAD.c?'Really start with empty data':'Start with empty data')+'</button><p class="muted">The damaged data stays on this device for 30 days.</p></div></div>';}
function badFile(){var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([String(BAD.raw)],{type:"text/plain"}));a.download="crusade-damaged-"+TODAY+".txt";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},1000);
  D._msg="Damaged data saved to your downloads.";render();}
function badFix(){var b=null;try{b=cleanImport(BAD.v);}catch(x){}if(!b){D._msg="Nothing could be read from this data.";render();return;}b.onb=true;applyState(b,"start","Repaired: "+b.logs.length+" "+(b.logs.length===1?"entry":"entries")+" kept.",false);}
function render0(){
  updNames(); applyTheme(); setTimeout(wake,0);
  var c=ctx(TODAY),d=pd(TODAY);/* A-109 (I-78): the header date is the app day (TODAY), not the system clock */
  document.getElementById("subline").textContent=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][d.getDay()]+" "+d.getDate()+" "+["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][d.getMonth()]+" · Week "+c.week+" · "+accWord(c.acc);
  var top={morgen:"start",train:"start",run:"start",kick:"start",other:"start",own:"verlauf",favs:D._favFrom==="mehr"?"mehr":"start"}[D.tab]||D.tab;
  document.getElementById("nav").innerHTML=D.onb?tabs().map(function(t){return '<button type="button" data-tab="'+t[0]+'" class="'+(top===t[0]?"on":"")+'"'+(top===t[0]?' aria-current="page"':'')+'>'+t[1]+'</button>';}).join(""):"";
  document.body.className=D.onb?(["train","morgen","run","kick","other"].indexOf(D.tab)>=0?"train":""):"ob";if(D.onb&&(iv||(D.tab==="train"&&setLogged())))document.body.classList.add("tmr");
  if(!D.onb) document.getElementById("subline").textContent=W("sub");
  /* A-106: the switch comes back whatever the page building does */
  rendering=true;
  try{app.innerHTML=svHTML()+rsHTML()+(D.onb?(({start:vStart,morgen:vMorgen,train:vTrain,run:vRun,kick:vKick,other:vOther,imp:vImp,own:vOwn,guide:vGuide,verlauf:vVerlauf,stand:vStand,mehr:vMehr,favs:vFavs}[D.tab]||vStart)()):vOnb());}
  finally{rendering=false;}
}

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
/* A-080: activity file import (FIT, also inside the ZIP of an "export original"). Everything happens on the device:
   own decoder, no library, no request. Only the totals of each session message are read (sport, start, timer time,
   distance, heart rate, calories, ascent); record messages and with them every GPS point are skipped unread.
   Runs become runs, strength/training/cardio adds duration and heart rate to the session logged that day, the rest
   becomes an Other activity. Nothing is stored before the user confirms it in the preview (tab "imp", state IMP outside D).
   New optional log fields: hr (avg bpm), hm (max bpm), kc (kcal), asc (ascent m), im (measured minutes of a strength
   session, display only) and fi (import mark = start time in FIT seconds). No training rule reads them. */
var FITMAX=TRKMAX,FITT0=631065600,IMPN=40,IMP=null;
function fitCrc(b,a,z){var c=0,i,j;for(i=a;i<z;i++){c^=b[i];for(j=0;j<8;j++)c=c&1?(c>>>1)^0xA001:c>>>1;}return c;}
var FITF={2:["st",4],253:["ts",4],5:["sport",1],6:["sub",1],7:["el",4],8:["tm",4],9:["dist",4],11:["kc",2],16:["hr",1],17:["hm",1],22:["asc",2]};
function fitSession(b,q,d){var r={},o=q;
  d.f.forEach(function(f){var s=FITF[f[0]];if(s&&f[1]===s[1]){var v=0,ff=true,i,x;for(i=0;i<s[1];i++){x=b[d.be?o+i:o+s[1]-1-i];if(x!==255)ff=false;v=v*256+x;}if(!ff)r[s[0]]=v;}o+=f[1];});
  return r;}
/* → {acts:[…]} or {err:"nofit"|"cut"|"crc"|"bad"|"noact"}; chained files and several sessions give several activities */
function fitParse(b){var n=b.length,p=0,raw=[],files=0;
  try{while(p<n){
    if(n-p<12)throw files?"cut":"nofit";
    var hs=b[p];if((hs!==12&&hs!==14)||b[p+8]!==46||b[p+9]!==70||b[p+10]!==73||b[p+11]!==84)throw files?"bad":"nofit";
    var dsz=(b[p+4]|b[p+5]<<8|b[p+6]<<16|b[p+7]<<24)>>>0,end=p+hs+dsz;
    if(end+2>n)throw "cut";
    if(hs===14){var hc=b[p+12]|b[p+13]<<8;if(hc&&hc!==fitCrc(b,p,p+12))throw "crc";}
    if((b[end]|b[end+1]<<8)!==fitCrc(b,p,end))throw "crc";
    var defs={},q=p+hs;
    while(q<end){var h=b[q++],lt;
      if(h&0x80)lt=(h>>5)&3;/* compressed timestamp header: local type in bits 5–6, always a data message */
      else{lt=h&15;
        if(h&0x40){if(q+5>end)throw "cut";var be=b[q+1]===1,g=be?(b[q+2]<<8|b[q+3]):(b[q+2]|b[q+3]<<8),nf=b[q+4],fl=[],sz=0,k;q+=5;
          if(q+nf*3>end)throw "cut";
          for(k=0;k<nf;k++){fl.push([b[q],b[q+1]]);sz+=b[q+1];q+=3;}
          if(h&0x20){if(q+1>end)throw "cut";var nd=b[q++];if(q+nd*3>end)throw "cut";for(k=0;k<nd;k++){sz+=b[q+1];q+=3;}}/* developer fields: only their size counts */
          defs[lt]={g:g,be:be,f:fl,sz:sz};continue;}}
      var d=defs[lt];if(!d)throw "bad";if(q+d.sz>end)throw "cut";
      if(d.g===18)raw.push(fitSession(b,q,d));
      q+=d.sz;}
    p=end+2;files++;}
  }catch(x){return {err:typeof x==="string"?x:"bad"};}
  var acts=[];raw.forEach(function(r){var ms=r.tm!=null?r.tm:r.el,st=r.st!=null?r.st:(r.ts!=null?r.ts-Math.round((r.el||0)/1000):null);if(st==null||!(st>0))return;
    var dt=new Date((st+FITT0)*1000);if(isNaN(dt))return;
    acts.push({ts:st,d:ds(dt),sport:r.sport!=null?r.sport:0,sub:r.sub!=null?r.sub:null,min:ms?Math.round(ms/60)/1000:0,km:r.dist?Math.round(r.dist/1000)/100:0,hr:impHr(r.hr),hm:impHr(r.hm),kc:r.kc>0&&r.kc<=20000?r.kc:0,asc:r.asc>0&&r.asc<=20000?r.asc:0});});
  return acts.length?{acts:acts}:{err:"noact"};}
function impHr(v){return typeof v==="number"&&v===Math.floor(v)&&v>=30&&v<=240?v:0;}
/* ZIP: central directory → entries; stored (0) and deflate (8) only, no ZIP64, no encryption */
function zipList(b){var n=b.length,i,e=-1,u16=function(o){return b[o]|b[o+1]<<8;},u32=function(o){return (b[o]|b[o+1]<<8|b[o+2]<<16|b[o+3]<<24)>>>0;};
  for(i=n-22;i>=0&&i>=n-65557;i--)if(b[i]===80&&b[i+1]===75&&b[i+2]===5&&b[i+3]===6){e=i;break;}
  if(e<0)return null;var cnt=u16(e+10),p=u32(e+16),out=[];
  for(i=0;i<cnt&&i<2000;i++){if(p+46>n||u32(p)!==0x02014b50)return null;var nl=u16(p+28),nm="",j;if(p+46+nl>n)return null;
    for(j=0;j<nl&&j<200;j++)nm+=String.fromCharCode(b[p+46+j]);
    var lo=u32(p+42),ok=lo+30<=n&&u32(lo)===0x04034b50,s=ok?lo+30+u16(lo+26)+u16(lo+28):0,cs=u32(p+20);
    out.push({n:nm,m:u16(p+10),enc:u16(p+8)&1,us:u32(p+24),a:s,z:s+cs,ok:ok&&s+cs<=n});p+=46+nl+u16(p+30)+u16(p+32);}
  return out;}
function inflateRaw(u8,max){return new Promise(function(res,rej){var s;
  try{if(typeof DecompressionStream==="undefined")throw 0;s=new DecompressionStream("deflate-raw");}catch(x){rej("nods");return;}
  var w=s.writable.getWriter(),r=s.readable.getReader(),parts=[],len=0,no=function(){};
  w.write(u8).catch(no);w.close().catch(no);
  (function pump(){r.read().then(function(x){if(x.done){var out=new Uint8Array(len),o=0;parts.forEach(function(p){out.set(p,o);o+=p.length;});res(out);return;}
    len+=x.value.length;if(len>max){r.cancel().catch(no);rej("big");return;}parts.push(x.value);pump();},function(){rej("bad");});})();});}
/* → Promise of [{n:name, b:bytes} | {n:name, err:code}] for the .fit entries of a ZIP */
function zipFit(b){var L=zipList(b);if(!L)return Promise.resolve([{n:"",err:"zip"}]);
  var E=L.filter(function(e){return /\.fit$/i.test(e.n);}).slice(0,IMPN),out=[];if(!E.length)return Promise.resolve([{n:"",err:"zipnone"}]);
  return E.reduce(function(pr,e){return pr.then(function(){var nm=e.n.replace(/^.*[\/\\]/,"").slice(0,60);
    if(!e.ok||e.enc||(e.m!==0&&e.m!==8)){out.push({n:nm,err:"zip"});return;}
    if(e.us>FITMAX||e.z-e.a>FITMAX){out.push({n:nm,err:"big"});return;}
    var raw=b.subarray(e.a,e.z);if(e.m===0){out.push({n:nm,b:raw});return;}
    return inflateRaw(raw,FITMAX).then(function(u){out.push({n:nm,b:u});},function(c){out.push({n:nm,err:c});});});},Promise.resolve()).then(function(){return out;});}
var IMPERR={nofit:"not an activity file (FIT). Nothing was imported.",cut:"the file is cut off. Nothing was imported.",crc:"the file is damaged (checksum does not match). Nothing was imported.",bad:"the file could not be read. Nothing was imported.",noact:"no activity found in this file.",big:"too large (over 20 MB). Nothing was imported.",zip:"this ZIP could not be read. Unzip the file first and open the .fit file.",zipnone:"no activity file (.fit) inside this ZIP.",nods:"Unzip the file first, then open the .fit file. This browser cannot unpack it.",open:"the file could not be opened.",trk:"GPX and TCX files fill in a run: open them on the run screen."};
/* sport → what it becomes and its English name (own words, sport numbers of the FIT profile) */
var IMPSP={0:"Activity",1:"Run",2:"Cycling",4:"Gym cardio",5:"Swimming",6:"Basketball",7:"Football",8:"Tennis",10:"Training",11:"Walking",12:"Cross-country skiing",13:"Skiing",14:"Snowboarding",15:"Rowing",16:"Mountaineering",17:"Hiking",18:"Multisport",19:"Paddling",21:"E-bike ride",25:"Golf",27:"Horse riding",30:"Inline skating",31:"Climbing",32:"Sailing",33:"Ice skating",35:"Snowshoeing",37:"Stand-up paddling",38:"Surfing",41:"Kayaking",43:"Windsurfing",44:"Kitesurfing",47:"Boxing",80:"Mixed martial arts",48:"Stair climbing",53:"Diving",62:"Interval training"},
    IMPSUB={14:"Indoor rowing",15:"Elliptical",16:"Stair climbing",19:"Stretching",20:"Strength training",26:"Cardio",43:"Yoga",44:"Pilates"};
/* A-082: combat sports of the FIT profile (sport 47 boxing, 80 mixed martial arts) attach to the kickboxing session (KI) of that day */
var FITCOMBAT=[47,80];
function impKind(a){if(a.sport===1)return "run";if(FITCOMBAT.indexOf(a.sport)>=0)return "ki";if(a.sport===62||((a.sport===10||a.sport===4)&&(a.sub==null||a.sub===0||a.sub===20||a.sub===26)))return "str";return "oa";}
function impName(a){return (a.sport!==1&&own(IMPSUB,String(a.sub))?IMPSUB[a.sub]:own(IMPSP,String(a.sport))?IMPSP[a.sport]:"Activity").slice(0,40);}
function impDup(ts){return D.logs.some(function(l){return l.fi===ts;});}
function impRunCand(a){var r=-1;if(a.km>0)D.logs.forEach(function(l,i){if(r<0&&l.d===a.d&&isRun(l)&&!l.fi&&l.km>0&&Math.abs(l.km-a.km)<=0.3001)r=i;});return r;}
function impStrCands(a,k){var r=[];D.logs.forEach(function(l,i){if(l.d===a.d&&(k==="ki"?l.id==="KI":own(STR,l.id))&&!l.fi)r.push(i);});return r;}
/* what the item becomes right now: a strength activity without a logged session that day is an Other activity */
function impEff(it){return (it.k==="str"||it.k==="ki")&&!impStrCands(it.a,it.k).length?"oa":it.k;}
function impAdd(acts,src,st){acts.forEach(function(a){var it={a:a,src:String(src||"").slice(0,60),k:impKind(a),st:"",rpe:0,rid:"RE",to:-1};
  if(!dOK(a.d)||a.d>TODAY)it.st="fut";else if(impDup(a.ts)||st.items.some(function(x){return x.a.ts===a.ts;}))it.st="dup";
  if(st.items.length<IMPN)st.items.push(it);});}
function impBytes(u8,name,st){/* one file: FIT or ZIP by its first bytes → Promise */
  var msg=function(n,c){st.msgs.push((n?n+": ":"")+IMPERR[c]);};
  if(u8.length>3&&u8[0]===80&&u8[1]===75&&u8[2]===3&&u8[3]===4)return zipFit(u8).then(function(L){L.forEach(function(e){var nm=e.n?name+" › "+e.n:name;if(e.err){msg(nm,e.err);return;}var r=fitParse(e.b);if(r.err)msg(nm,r.err);else impAdd(r.acts,e.n||name,st);});});
  var r=fitParse(u8);if(r.err)msg(name,r.err);else impAdd(r.acts,name,st);return Promise.resolve();}
function impPick(t,dy){var fs=[].slice.call(t.files,0,IMPN),trk=null,bin=[],from=D.tab==="imp"&&IMP?IMP.from:D.tab;
  fs.forEach(function(f){if(/\.(gpx|tcx)$/i.test(f.name||"")){if(!trk)trk=f;}else bin.push(f);});
  if(trk&&D.tab==="run"){
    if(trk.size>TRKMAX){dy.fin.gmsg="This run file is too large (over 20 MB). Nothing was imported.";save();if(!bin.length){t.value="";render();}}
    else{var fr=new FileReader(),name=trk.name;
      fr.onload=function(){var r=null;try{r=parseTrack(String(fr.result));}catch(x){}
        if(r){dy.fin.km=r.km;if(r.min>0){dy.fin.min=r.min;delete dy.fin.mm;delete dy.fin.ss;}dy.fin.gmsg="Imported from "+name+": "+fmtKg(r.km)+" km"+(r.min>0?" in "+mss(r.min)+".":". Please enter the time by hand.");}
        else dy.fin.gmsg="The file could not be read. Please export GPX, TCX or FIT.";
        save();render();};
      fr.onerror=function(){dy.fin.gmsg="The file could not be opened.";save();render();};
      fr.readAsText(trk);}}
  if(!bin.length&&!(trk&&D.tab!=="run"))return;
  var st={items:[],msgs:[],from:from==="imp"?"start":from},i=0;if(trk&&D.tab!=="run")st.msgs.push(IMPERR.trk);
  var done=function(){IMP=st;D.tab="imp";save();render();};
  (function next(){if(i>=bin.length){done();return;}var f=bin[i++],nm=String(f.name||"file").slice(0,60);
    if(f.size>FITMAX){st.msgs.push(nm+": "+IMPERR.big);next();return;}
    var r=new FileReader();r.onerror=function(){st.msgs.push(nm+": "+IMPERR.open);next();};
    r.onload=function(){var p;try{p=impBytes(new Uint8Array(r.result),nm,st);}catch(x){st.msgs.push(nm+": "+IMPERR.bad);p=Promise.resolve();}p.then(next,function(){st.msgs.push(nm+": "+IMPERR.bad);next();});};
    r.readAsArrayBuffer(f);})();}
function impVals(o,a,run){o.fi=a.ts;if(a.hr)o.hr=a.hr;if(a.hm)o.hm=a.hm;if(a.kc)o.kc=a.kc;if(run&&a.asc)o.asc=a.asc;}
function impRead(){if(!IMP)return;IMP.items.forEach(function(it,i){var g=function(id){var e=document.getElementById(id+i);return e?e.value:null;},v;
  v=g("im_rpe");if(v!=null)it.rpe=+v||0;v=g("im_id");if(v!=null&&own(RUNT,v))it.rid=v;v=g("im_to");if(v!=null)it.to=+v;});}
function impOk(i,mode){var it=IMP.items[i];if(!it||it.st)return;var a=it.a,k=impEff(it),rk0=rankOf(xpTotal()),prs=[],o,L,mn=lim(a.min,MINMAX)||0,km=lim(a.km,KMMAX)||0;it.err="";
  if(impDup(a.ts)){it.st="dup";return;}
  if(k==="run"&&mode==="merge"){L=D.logs[impRunCand(a)];if(!L)return;impVals(L,a,true);if(!L.min&&mn)L.min=mn;it.st="ok";it.msg="Values added to your logged run. Your own entries stay as they are.";}
  else if(k==="str"||k==="ki"){var c=impStrCands(a,k);L=D.logs[c.indexOf(it.to)>=0?it.to:c[0]];if(!L)return;impVals(L,a,false);if(mn>=1)L.im=Math.round(mn);it.st="ok";it.msg="Added to "+L.t+"."+(k==="ki"?" Duration, effort and note stay as you logged them.":" Sets and targets are untouched.");}
  else{if([4,6,8,10].indexOf(it.rpe)<0){it.err="Please choose how hard it was.";return;}
    if(k==="run"){o={d:a.d,id:it.rid,t:NAMES[it.rid],rpe:it.rpe,note:"",km:km,min:mn};
      if(km&&mn){runTimes(km,mn,a.d);var pc=mn/km,b=D.pr["run:pace5"],bl=D.pr["run:long"];if(km>=5&&(!b||pc<b.p)){if(b)prs.push("Fastest 5 km+ pace: "+pace(o));D.pr["run:pace5"]={p:pc,d:a.d};}
        if(!bl||km>bl.km){if(bl)prs.push("Longest run: "+fmtKg(Math.round(km*10)/10)+" km");D.pr["run:long"]={km:km,d:a.d};}}
      if(prs.length)o.pr=prs.length;}
    else o={d:a.d,id:"OA",t:impName(a),rpe:it.rpe,min:Math.max(1,Math.round(mn))||60,note:""};
    if(a.d<TODAY)o.bl=1;impVals(o,a,k==="run");addLog(o);afterLog(rk0,prs,o.bl?undefined:o);
    it.st="ok";it.msg="Logged for "+dLab(a.d)+": "+o.t+"."+(D._toastX?" "+D._toastX:"");D._toastX="";}
  CWC.k=RHC.k=HSC.k=ODC.k=IDI.k=TDI.k="";lvClr();}
function impAct(a,t){impRead();var i=+t.dataset.i;
  if(a==="impok")impOk(i,t.dataset.m||"");
  else if(a==="impx"){if(IMP&&IMP.items[i]&&!IMP.items[i].st)IMP.items[i].st="x";}
  else if(a==="impdone"){D.tab=IMP&&IMP.from&&IMP.from!=="imp"?IMP.from:"start";IMP=null;}
  save();render();}
function impLine(a,k){var p=[];if(k==="run"){if(a.km)p.push(fmtKg(a.km)+" km"+(a.min?" in "+mss(a.min):""));else if(a.min)p.push(mss(a.min));if(a.km&&a.min)p.push(pace(a));}else if(a.min)p.push(Math.round(a.min)+" min");
  if(a.hr)p.push("avg "+a.hr+" bpm");if(a.hm)p.push("max "+a.hm+" bpm");if(a.kc)p.push(a.kc+" kcal");if(k==="run"&&a.asc)p.push("↑ "+a.asc+" m");return p.join(" · ");}
function impFileBtn(id,txt){return '<label class="filebtn" for="'+id+'">'+txt+'</label><input type="file" id="'+id+'" class="vh" multiple data-a="gfile">';}
function vImp(){var st=IMP||{items:[],msgs:[],from:"start"},RP=[[0,"Choose"],[4,"Easy"],[6,"Fine"],[8,"Hard"],[10,"At the limit"]],opt=function(v,t,sel){return '<option value="'+v+'"'+(sel?" selected":"")+'>'+esc(t)+'</option>';};
  var h='<button type="button" class="lnk bk" data-a="impdone">← Back</button><div class="hero"><span class="eyebrow">Watch import</span><h2>Check before saving</h2><p>Nothing is saved until you confirm it. Only the totals are kept, never the route.</p></div>';
  if(st.msgs.length)h+='<div class="card impm" role="status">'+st.msgs.map(function(m){return '<p class="warn">'+esc(m)+'</p>';}).join("")+'</div>';
  if(!st.items.length&&!st.msgs.length)h+='<div class="card"><p class="muted empty">No activity is waiting. Pick a file to start.</p></div>';
  st.items.forEach(function(it,i){var a=it.a,k=impEff(it),nm=k==="run"?"Run":impName(a),rpe=function(){return '<label for="im_rpe'+i+'">How hard</label><select id="im_rpe'+i+'">'+RP.map(function(x){return opt(x[0],x[1],it.rpe===x[0]);}).join("")+'</select>';};
    h+='<div class="card imp'+(it.st?" off":"")+'"><div class="sec"><div class="log"><b>'+esc(nm)+'</b><span class="muted">'+dLabY(a.d)+'</span><span class="muted">'+esc(impLine(a,k))+'</span></div><p class="muted impsrc">'+esc(it.src)+'</p>';
    if(it.st==="ok")h+='<p class="gold" role="status">✓ '+esc(it.msg)+'</p>';
    else if(it.st==="x")h+='<p class="muted">Discarded. Nothing was saved.</p>';
    else if(it.st==="dup")h+='<p class="muted">Already imported. Nothing was saved.</p>';
    else if(it.st==="fut")h+='<p class="muted">This activity is dated in the future. Nothing was saved.</p>';
    else{var ok=function(txt,m,red){return '<button type="button" class="b'+(red?" red":"")+'" data-a="impok" data-i="'+i+'"'+(m?' data-m="'+m+'"':'')+'>'+txt+'</button>';},x='<button type="button" class="b" data-a="impx" data-i="'+i+'">Discard</button>';
      if(k==="run"){var rc=impRunCand(a);
        h+='<p>Becomes a run in your '+esc(W("chron"))+'.</p><div class="grid2"><label for="im_id'+i+'">Run type</label><select id="im_id'+i+'">'+Object.keys(RUNT).map(function(r){return opt(r,NAMES[r],it.rid===r);}).join("")+'</select>'+rpe()+'</div>';
        if(rc>=0)h+='<p class="impc">You already logged a run that day ('+esc(fmtKg(D.logs[rc].km))+' km). Add the watch values to it instead of a second run?</p><div class="row">'+ok("Add to my run","merge",1)+ok("Log as new run","new")+x+'</div>';
        else h+='<div class="row">'+x+ok("Log run","",1)+'</div>';}
      else if(k==="str"||k==="ki"){var c=impStrCands(a,k);
        h+=(k==="ki"?'<p>Adds measured duration and heart rate to your class of that day. Your logged duration, effort and note stay as they are.</p>':'<p>Adds duration and heart rate to your session of that day. Sets, targets and records stay untouched.</p>')+(c.length>1?'<div class="grid2"><label for="im_to'+i+'">Session</label><select id="im_to'+i+'">'+c.map(function(j){return opt(j,D.logs[j].t,it.to===j);}).join("")+'</select></div>':'<p class="impc">'+esc(D.logs[c[0]].t)+'</p>')+'<div class="row">'+x+ok("Add to session","",1)+'</div>';}
      else h+='<p>Becomes an '+esc(NAMES.OA)+': '+esc(nm)+', '+Math.max(1,Math.round(a.min||0))+' min.</p><div class="grid2">'+rpe()+'</div><div class="row">'+x+ok("Log activity","",1)+'</div>';
      if(it.err)h+='<p class="warn" role="alert">'+esc(it.err)+'</p>';}
    h+='</div></div>';});
  return h+'<div class="card"><div class="sec">'+impFileBtn("gfile",st.items.length?"Import more files":"Import activity file (FIT/ZIP)")+'<button type="button" class="b wide" data-a="impdone">Done</button></div></div>';}
/* Chronicle and edit form: the watch values of an entry (display only) */
function fitTxt(l){return (l.im?' · '+(+l.im)+' min measured':'')+(l.hr?' · avg '+(+l.hr)+' bpm':'')+(isRun(l)&&l.asc?' · ↑ '+(+l.asc)+' m':'');}
function fitEdit(l){if(!(l.fi||l.hr||l.hm||l.kc||l.asc||l.im))return "";var p=[];if(l.im)p.push((+l.im)+" min measured");if(l.hr)p.push("avg "+(+l.hr)+" bpm");if(l.hm)p.push("max "+(+l.hm)+" bpm");if(l.kc)p.push((+l.kc)+" kcal");if(l.asc)p.push("↑ "+(+l.asc)+" m");
  return '<p class="muted fitv">From your watch: '+(p.length?p.join(" · "):"imported")+'</p><button type="button" class="b sm" data-a="fitrm">Remove watch values</button>';}
/* Copying the backup text by hand counts as a backup too. */
document.addEventListener("copy",function(e){var t=e.target;if(t&&t.id==="bk"&&D._bk&&t.value===D._bk)markBk();});
/* A-103: the click actions as a table, name: [finish, step]. finish: "sr" = save() and render() after the step, unless it
   returned true (finished early); "kr" = the step ends with keepRender(); "own" = the step finishes itself (render with a
   scroll, a hand-off, or nothing); "pre" = a storage card, tried before the tab links. Names that share a branch share one
   step function ac_<first name> with the branches in their old order; bodies are the old branches word for word. */
function ac_impok(t,dy,a){if(a==="impok"||a==="impx"||a==="impdone"){impAct(a,t);return true;}}
function ac_owopen(t,dy,a){if(a==="owopen"||a==="owpick"||a==="owshut"||a==="owx"||a==="owset"||a==="owsetrm"||a==="owrm"||a==="owrpe"||a==="owsave"||a==="owcancel"||a==="owtpl"||a==="owtdel"||a==="owpw"){owAct(a,t);return true;}}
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
  "gyopen":["own",ac_gyopen],
  "gysel":["own",ac_gyopen],
  "gyadd":["own",ac_gyopen],
  "gyren":["own",ac_gyopen],
  "gydel":["own",ac_gyopen],
  "gyeq":["own",ac_gyopen],
  "nothere":["own",ac_gyopen],
  "rpe":["sr",function(t,dy,a){dy.fin.rpe=+t.dataset.v;}],
  "onb":["sr",function(t,dy,a){askPersist();D.onb=true;D.tab=D.logs.length?"start":"guide";D.obStep=0;D.seenFocus=true;D.seenFav=true;if(!D.logs.length)D.start=TODAY;D._toast=W("ready");}],
  "reonb":["sr",function(t,dy,a){D.onb=false;D.obStep=0;}],
  "obnext":["own",ac_obnext],
  "obback":["own",ac_obnext],
  "wkday":["kr",function(t,dy,a){var wi=+t.dataset.v;WK.sel=WK.sel===wi?-1:wi;keepRender();return true;}],
  "nokick":["sr",function(t,dy,a){dy.noKick=!dy.noKick;}],
  "kickday":["sr",function(t,dy,a){var v=+t.dataset.v,i=D.kickDays.indexOf(v);if(i>=0)D.kickDays.splice(i,1);else D.kickDays.push(v);}],
  "loc":["sr",function(t,dy,a){D.loc=t.dataset.v;dy.pick=null;}],
  "fosel":["sr",function(t,dy,a){var fv=t.dataset.v;dy.pick=null;if(own(FOV,fv))dy.fo=fv;else delete dy.fo;D._foOpen=true;WK.key="";}],
  "foend":["sr",function(t,dy,a){delete dy.fo;dy.pick=null;D._foOpen=false;WK.key="";}],
  "short":["sr",function(t,dy,a){D.short=!D.short;}],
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
  "holdm":["sr",function(t,dy,a){var hk=t.dataset.k;if(["str","run","sk"].indexOf(hk)>=0){D.hold=D.hold||{str:false,run:false,sk:false};D.hold[hk]=!(D.hold[hk]===true);if(hk==="run"){if(D.hold.run)delete D.holdR;else D.holdR=TODAY;}WK.key="";}}],
  "opt":["sr",function(t,dy,a){var ok=t.dataset.k;if(["rest","oa","ready","tg"].indexOf(ok)>=0){D.opt=D.opt||{};D.opt[ok]=!D.opt[ok];if(ok==="tg"&&!D.opt.tg)TGU=null;WK.key="";}}],
  "tgshare":["own",ac_tgshare],
  "tgjoin":["own",ac_tgshare],
  "tgx":["own",ac_tgshare],
  "tgread":["own",ac_tgshare],
  "tgstart":["own",ac_tgshare],
  "tgend":["own",ac_tgshare],
  "tgcopy":["own",ac_tgshare],
  "tgsend":["own",ac_tgshare],
  "easy":["sr",function(t,dy,a){if(!easyOpen()&&ctx(TODAY).cyc!==6){D.easyP=D.easy||"";D.easy=easyNext();WK.key="";D._msg="";}}],
  "ready":["sr",function(t,dy,a){var rv=+t.dataset.v;if(rv===1||rv===2||rv===3){dy.ready=dy.ready===rv?0:rv;if(!dy.ready)delete dy.ready;WK.key="";}}],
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
      D.logs.sort(function(a,b){return a.d<b.d?-1:(a.d>b.d?1:0);});CWC.k=RHC.k=HSC.k=ODC.k=IDI.k=TDI.k="";lvClr();D._edit=null;D._toast="Entry updated.";}}],
  "fitrm":["sr",function(t,dy,a){var FL=D.logs[D._edit];if(FL)["hr","hm","kc","asc","im","fi"].forEach(function(k){delete FL[k];});}],
  "del":["sr",function(t,dy,a){var i=+t.dataset.i; if(D._del===i){D.logs.splice(i,1);CWC.k=RHC.k=HSC.k=ODC.k=IDI.k=TDI.k="";lvClr();D._del=null;} else D._del=i;}],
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
  try{var dy=day(),c=ctx(TODAY),s=S(sid,c),loc=LOC(),o=[];s.blocks.forEach(function(b,x){if(D.short&&b.p>1)return;o.push({b:b,bi:b.bi!=null?b.bi:x});});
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
document.addEventListener("input",function(e){if(e.target.id!=="addq")return;var q=e.target.value.trim().toLowerCase();D._addq=q;
  app.querySelectorAll(".adg").forEach(function(g){var n=0;g.querySelectorAll(".adr").forEach(function(b){var hit=!q||b.dataset.n.toLowerCase().indexOf(q)>=0;b.classList.toggle("hid",!hit);if(hit)n++;});g.classList.toggle("hid",!n);if(q&&n)g.open=true;var c=g.querySelector(".fvc");if(c)c.textContent=n;});});
document.addEventListener("input",function(e){if(e.target.id!=="favq")return;var q=e.target.value.trim().toLowerCase();D._favq=q;
  app.querySelectorAll(".fvg:not(.adg)").forEach(function(g){var any=false;g.querySelectorAll(".fvr").forEach(function(b){var hit=!q||b.dataset.n.toLowerCase().indexOf(q)>=0;b.classList.toggle("hid",!hit);var fr=b.querySelector(".fvrow");if(fr)fr.classList.toggle("hid",!hit);if(hit)any=true;});g.classList.toggle("hid",!any);if(q&&any)g.open=true;var c=g.querySelector(".fvc");if(c)c.textContent=g.querySelectorAll(".fvr:not(.hid)").length;});});
document.addEventListener("change",function(e){
  var t=e.target,dy,q=t.dataset;try{dy=day();}catch(x){dy={done:{},inp:{},skip:{},fin:{}};}
  if(q.a==="done"){ if(t.checked){dy.done[q.id]=1;autoNext(q.id);} else delete dy.done[q.id]; save(); render(); }
  else if(q.a==="eq"){ D.home[q.k]=t.checked; save(); keepRender(); }
  else if(q.a==="focus"){ D.focus=t.value; save(); keepRender(); }
  else if(q.a==="emph"){ D.emph=t.value; save(); keepRender(); }
  else if(q.a==="theme"&&own(THEMES,t.value)){ D.theme=t.value; save(); keepRender(); }
  else if(q.a==="statex"){ D.statEx=t.value; save(); keepRender(); }
  else if(q.a==="startp"&&own(STARTP,t.value)){ D.startP=t.value; D.runKm={s0:4,s1:6,s2:7}[t.value]||7; var pp=STARTP[t.value][2]; Object.keys(pp).forEach(function(k){D.profile[k]=pp[k];}); save(); keepRender(); }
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

/* ================= Core Blitz timer (20 s work / 10 s rest) ================= */
var actx=null,tbIv=null;
function audio(){try{if(!actx){var AC=window.AudioContext||window.webkitAudioContext;if(AC)actx=new AC();}if(actx&&actx.state==="suspended")actx.resume();}catch(e){}}
function tone(f,n){try{if(!actx)return;for(var i=0;i<n;i++){var o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+i*0.22;o.frequency.value=f;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(0.22,t);g.gain.exponentialRampToValueAtTime(0.001,t+0.18);o.start(t);o.stop(t+0.18);}}catch(e){}}
function tbTick(){
  if(!TB){clearInterval(tbIv);tbIv=null;return;}
  var el=(Date.now()-TB.start)/1000-5,box=document.getElementById("tbbox"),ph,left,txt="",key;
  if(el>=TB.rounds*30-10){TB=null;day().done["abs-T"]=1;save();tone(660,3);render();return;}
  if(el<0){ph="Ready";left=-el;txt="Next: "+TB.names[0];key="p";}
  else{var r=Math.floor(el/30),w=el-r*30;
    if(w<20){ph="Work";left=20-w;txt="Round "+(r+1)+" of "+TB.rounds+" · "+TB.names[r%2];key="w"+r;}
    else{ph="Rest";left=30-w;txt="Next: "+TB.names[(r+1)%2];key="r"+r;}}
  if(key!==TB.last){ if(TB.last!=="") tone(ph==="Work"?880:440,ph==="Work"?2:1); TB.last=key; }
  if(box){box.hidden=false;box.className="tbbox "+(ph==="Work"?"work":"");document.getElementById("tbp").textContent=ph;document.getElementById("tbt").textContent=Math.ceil(left);document.getElementById("tbn").textContent=txt;}
}

/* ================= Pausen-Timer ================= */
var clock=document.getElementById("clock"),iv=null;
function fmt(s){return Math.floor(s/60)+":"+pad(s%60);}
function stop(){clearInterval(iv);iv=null;clock.classList.remove("run");}
function setLogged(){var dy=day(),pre=trainId(dy).id+"-";return Object.keys(dy.inp||{}).some(function(k){return k.indexOf(pre)===0&&((dy.inp[k].s||[]).some(function(x){return num(x)!==null;}));})||Object.keys(dy.done||{}).some(function(k){return k.indexOf(pre)===0;});}
function startRest(sec){document.body.classList.add("tmr");audio();stop();var end=Date.now()+sec*1000;clock.classList.add("run");
  function tick(){var left=Math.ceil((end-Date.now())/1000);clock.textContent=fmt(Math.max(left,0));if(left<=0){stop();tone(880,3);try{navigator.vibrate&&navigator.vibrate([250,120,250]);}catch(x){}clock.textContent="Go!";var lv=document.getElementById("live");if(lv)lv.textContent="Rest over, next set.";}}
  tick();iv=setInterval(tick,250);}
function startHold(sec,sides){document.body.classList.add("tmr");audio();stop();var side=1,end=Date.now()+sec*1000,lv=document.getElementById("live");clock.classList.add("run");
  function tick(){var left=Math.ceil((end-Date.now())/1000);clock.textContent=(sides>1?(side===1?"L ":"R "):"")+fmt(Math.max(left,0));
    if(left<=0){if(side<sides){side++;tone(660,2);try{navigator.vibrate&&navigator.vibrate(200);}catch(x){}if(lv)lv.textContent="Switch sides.";end=Date.now()+(sec+3)*1000;return;}
      stop();tone(880,3);try{navigator.vibrate&&navigator.vibrate([250,120,250]);}catch(x){}clock.textContent="Done";if(lv)lv.textContent="Hold done.";}}
  tick();iv=setInterval(tick,250);}
document.querySelectorAll(".timer [data-t]").forEach(function(b){b.addEventListener("click",function(){startRest(parseInt(b.dataset.t,10));});});
document.getElementById("tstop").addEventListener("click",function(){stop();clock.textContent="0:00";});
render();
/* A-054 (N-12): the test hook only outside the live site (file:, localhost, *.test) */
var TESTENV=(function(){try{var h=location.hostname||"";return location.protocol==="file:"||h==="localhost"||h==="127.0.0.1"||/\.test$/.test(h);}catch(e){return false;}})();
if(TESTENV)window.__kz={/* A-098: one key per line, so parallel orders add their own line */
  isTrain:isTrain,
  i80Pend:i80Pend,
  foWarn:foWarn,
  foId:foId,
  foDay:foDay,
  foCur:foCur,
  foCls:foCls,
  foApply:foApply,
  foLegNeed:foLegNeed,
  i80:i80,
  FOV:FOV,
  legAhead:legAhead,
  grpLast:grpLast,
  isFavIt:isFavIt,
  vHot:vHot,
  baseFill:baseFill,
  fillSteps:fillSteps,
  gymReq:gymReq,
  gymOK:gymOK,
  gymLack:gymLack,
  gymAct:gymAct,
  gymMiss:gymMiss,
  gymKey:gymKey,
  gymApply:gymApply,
  gymTest:gymTest,
  gymTestT:gymTestT,
  gymTestAll:gymTestAll,
  gymOpen:gymOpen,
  gymCatch:gymCatch,
  tFam:tFam,
  gymFz:gymFz,
  gymTok:gymTok,
  GYMEQ:GYMEQ,
  GYMQ:GYMQ,
  gymMore:gymMore,
  gymChip:gymChip,
  gymNH:gymNH,
  S0:S0,
  migNames:migNames,
  migKeys:migKeys,
  esc:esc,
  noCut:function(v){NOCUT=!!v;},
  save:save,
  bad:function(){return BAD?{n:typeof BAD.raw==="string"?BAD.raw.length:0,v:!!BAD.v}:null;},
  saveFail:function(){return SAVEF;},
  migName:migName,
  HOW84:HOW84,
  HOW89:HOW89,
  GYMX3:GYMX3,
  painRx:painRx,
  CAT89:CAT89,
  howto:howto,
  GYMX2:GYMX2,
  CATPLAN:CATPLAN,
  fitParse:fitParse,
  fitCrc:fitCrc,
  zipFit:zipFit,
  impUI:function(v){if(v!==undefined)IMP=v;return IMP;},
  impKind:impKind,
  impName:impName,
  effPace:effPace,
  easyPace:easyPace,
  tempoTxt:tempoTxt,
  barEx:barEx,
  barW:barW,
  harderVar:harderVar,
  owSave:owSave,
  owNew:owNew,
  owRow:owRow,
  owParse:owParse,
  tgReg:tgReg,
  tgUI:function(v){if(v!==undefined)TGU=v;return TGU;},
  tgMake:tgMake,
  tgParse:tgParse,
  tgS:tgS,
  tgShow:tgShow,
  tgHTML:tgHTML,
  tgAct:tgAct,
  tgKey:tgKey,
  tgDay:tgDay,
  tgClean:tgClean,
  tgLock:tgLock,
  TGIDL:TGIDL,
  favGroups:favGroups,
  favGrp:favGrp,
  FAVG:FAVG,
  migTitles:migTitles,
  updNames:updNames,
  WKS:WKS,
  parseBk:parseBk,
  lbKey:lbKey,
  planDedup:planDedup,
  dupWhy:dupWhy,
  sesHas:sesHas,
  pkLim:pkLim,
  funOf:funOf,
  bandLo:bandLo,
  runPm:runPm,
  runCheck:runCheck,
  riForm0:riForm0,
  hsStage:hsStage,
  isoQ:isoQ,
  HSB:HSB,
  hardTile:hardTile,
  warmNv:warmNv,
  warmRep:warmRep,
  WALT:WALT,
  KITS:KITS,
  perNow:perNow,
  transWk:transWk,
  patGrp:patGrp,
  dlDay:dlDay,
  TH:TH,
  THEMES:THEMES,
  honTiers:honTiers,
  rankLabel:rankLabel,
  rankExt:rankExt,
  RKSTEP:RKSTEP,
  yearRev:yearRev,
  perMonths:perMonths,
  pickNR:pickNR,
  TXX:TXX,
  hold:holdOn,
  holdHTML:holdHTML,
  runPh:runPh,
  riForm:riForm,
  easyKm:easyKm,
  longCap:longCap,
  paceHint:paceHint,
  runBase:runBase,
  ROT:ROT,
  ROTK:ROTK,
  rotApply:rotApply,
  PATK:PATK,
  P:P,
  blkNo:blkNo,
  accOf:accOf,
  accNow:accNow,
  accWord:accWord,
  accApply:accApply,
  ACCK:ACCK,
  ACCW:ACCW,
  lvUp:lvUp,
  lvLo:lvLo,
  lvTxt:lvTxt,
  lvNext:lvNext,
  bStand:bStand,
  pStand:pStand,
  LVQ:LVQ,
  LVN:LVN,
  lvScan:lvScan,
  goalNextOf:goalNextOf,
  plNoGoal:plNoGoal,
  gUp:gUp,
  GCHAIN:GCHAIN,
  goalNextHTML:goalNextHTML,
  ladTake:ladTake,
  ladNext:ladNext,
  topTwice:topTwice,
  wOn:wOn,
  ORD:ORD,
  LADN:LADN,
  restoreText:restoreText,
  rsp:function(){return RSP;},
  cycWk:cycWk,
  dLabY:dLabY,
  LOGMAX:LOGMAX,
  rhythm:rhythm,
  backSteps:backSteps,
  patDates:patDates,
  gapDays:gapDays,
  patKey:patKey,
  shortN:shortN,
  FOREARM:FOREARM,
  trainId:trainId,
  tired3:tired3,
  applyState:applyState,
  plAge:plAge,
  dlWk:dlWk,
  begRun:begRun,
  chGap:chGap,
  goalIsCheck:goalIsCheck,
  KMPOST:KMPOST,
  ADDB:ADDB,
  logVs:logVs,
  FOC:FOC,
  vUnits:vUnits,
  avail:avail,
  LEGK:LEGK,
  PATN:PATN,
  painApply:painApply,
  painOK:painOK,
  painU:painU,
  goalBlocked:goalBlocked,
  goalDay:goalDay,
  absFor:absFor,
  coolItems:coolItems,
  PAINRX:PAINRX,
  ABS:ABS,
  prevSt:prevSt,
  PREVK:PREVK,
  own:own,
  dOK:dOK,
  lim:lim,
  pauseOn:pauseOn,
  pausedDay:pausedDay,
  pauseEnd:pauseEnd,
  pauseTick:pauseTick,
  cbInfo:cbInfo,
  painRun:painRun,
  painHit:painHit,
  PAINN:PAINN,
  REHAB:REHAB,
  streaks:streaks,
  bandCaps:bandCaps,
  bandFit:bandFit,
  itPat:itPat,
  volSets:volSets,
  vs7:vs7,
  vBand:vBand,
  volBias:volBias,
  plBoost:plBoost,
  goalPat:goalPat,
  platHTML:platHTML,
  kgStep:kgStep,
  nextVar:nextVar,
  runPlan:runPlan,
  hard3OK:hard3OK,
  longMode:longMode,
  kmStat:kmStat,
  weekKm:weekKm,
  hardRunL:hardRunL,
  runInfo:runInfo,
  logMin:logMin,
  logLoad:logLoad,
  weekLoad:weekLoad,
  loadStat:loadStat,
  restDue:restDue,
  easyNext:easyNext,
  easyOpen:easyOpen,
  trialItems:trialItems,
  lastTv:lastTv,
  gTaper:gTaper,
  gTrend:gTrend,
  goalTick:goalTick,
  setsOf:setsOf,
  design:design,
  GOALS:GOALS,
  goalCur:goalCur,
  goalDef:goalDef,
  goalPos:goalPos,
  goalLine:goalLine,
  goalCheck:goalCheck,
  setGoal:setGoal,
  saveRun:saveRun,
  xpTotal:xpTotal,
  favCatalog:favCatalog,
  blDays:blDays,
  ADDBI:ADDBI,
  loveFinIdx:loveFinIdx,
  patLast:patLast,
  kitOn:kitOn,
  kitGroup:kitGroup,
  kitReq:kitReq,
  kitCan:kitCan,
  KPOOL:KPOOL,
  LOC:LOC,
  cleanImport:cleanImport,
  weekPlan:weekPlan,
  wkInfo:wkInfo,/* A-107 */
  WK:WK,
  termNote:termNote,
  weekHTML:weekHTML,
  blockSec:blockSec,
  bkJSON:bkJSON,
  bkDue:bkDue,
  MAXBK:MAXBK,
  tb:function(){return TB;},
  honours:function(){return honours();},
  estMin:estMin,
  wuSets:wuSets,
  legDay:legDay,
  DURMAX:DURMAX,
  legSets:legSets,
  legLog:legLog,
  hist:hist,
  today:function(s){if(s)TODAY=s;return TODAY;},
  day:day,
  saveTrain:saveTrain,
  recAll:recAll,
  recTrain:recTrain,
  S:S,
  NAMES:NAMES,
  D:function(){return D;},
  setD:function(x){D=x;},
  parseTrack:parseTrack,
  target:target,
  GYM:GYM,
  HOME:HOME,
  lvl:lvl,
  ctx:ctx,
  isoP:isoP,
  render:render,
  startRest:startRest,
  isKick:isKick,
  skillPlan:skillPlan,
  runRec:runRec,
  rounds:rounds,
  curVar:curVar,
  morning:morning,
  mSections:mSections,
  COOLS:COOLS,
  MMOD:MMOD,
  restore:function(t,w){var r=restoreText(t,w);if(r&&RSP)applyState(RSP.b,RSP.where,rsToast(RSP.b),true);return r;},
  love:{derive:loveDerive,open:loveOpen,pick:lovePick,unlock:loveUnlock,day:loveDay,on:loveOn,LV:LV,KK:LOVEKK,MIN:LOVEMIN}
};
})();

if("serviceWorker" in navigator&&window.top===window.self){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){});});}
