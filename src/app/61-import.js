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
