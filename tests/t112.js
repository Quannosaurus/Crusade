// @name skill-forms
// A-120. Properties:
// a) every form a skill block can offer (all levels, handstand stages and lever stages, KA/KB/CH/SK/HO/HK) is in the Own
//    workout picker and logs there with its value; the picker group "Skills" stands whatever the level and the chosen skills.
// b) the new forms (independent table below): pattern, replacement group, own "How?" note, home gear, studio gear, pain
//    regions; none of them comes into a generated session by itself and none stands in for another exercise; starred they come.
// c) holds: seconds survive saving, the entry edit, the template, backup and restore, and the Chronicle shows them in s; a hold
//    the plan knows lands in the plan's store (iso:<key>), dynamic forms count in the week's sets of their pattern, holds do not.
// d) Own workout never lowers a skill value; a band form, a negative or a substitute never raises the free form; an older entry
//    never changes a value a newer entry measured.
// e) search: "muscle up", "muscle-up", "muscleup" and "MUSCLE UP" give the same hits in all three lists, drawn and while typing;
//    without a hit the hint stands, with hits it does not.
// f) deload week: a skill session (gym and home, every version) has fewer sets than the same one in a normal week, same forms.
// g) the Skill Trial is open from CHDUE days on, also the day before kickboxing.
// One mutation per point must turn it red.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* test day (tests/clock.js) */
const {sim,addD}=require('./fixtures/sim.js');
const HTML=TB.html(),TD='2026-12-01';
const P=[];const issue=m=>P.push(m);const rep=[];
const ALL={hs:true,mu:true,ls:true,fl:true,pl:true},NONE={hs:false,mu:false,ls:false,fl:false,pl:false};
function boot(html,o){const z=TB.open(html,CLK,{siv:1}),k=z.k,D=k.D();
  Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',kickDays:[],focus:'bal',emph:'bal',never:[],fav:[],logs:[],ex:{},pr:{},start:'2026-11-02',skills:Object.assign({},NONE)},o||{});
  Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(TD);return Object.assign(z,{D});}
const nm=s=>String(s).split('|')[0];
const btn=(d,a,f)=>[...d.querySelectorAll('[data-a="'+a+'"]')].find(f||(()=>true));
/* one Own workout through the form: rows [name, [sets], kg], day d */
function log(z,rows,d,opt){const {k,D}=z,o=Object.assign(k.owNew(),{d:d||TD,rpe:6},opt||{});o.ex=rows.map(([n,s,w])=>({n,s:s.map(String),w:w?String(w):''}));D._ow=o;const ok=k.owSave();return ok?D.logs.filter(l=>l.id==='OW'&&l.d===(d||TD)).pop():null;}

// new forms: name, pattern, group, home flags, studio gear, pain regions, unit s = seconds
const NEW=[
 ['Band-assisted front lever','','pull','kb','pu','','s'],['Band-assisted dips','push','push','pb','dip','wse',''],['Ring support hold','','push','r','ring','se','s'],
 ['Skin the cat','pull','pull','k','pu','s',''],['Tuck Back Lever','','pull','k','pu','se','s'],['Back lever','','pull','k','pu','se','s'],
 ['Dragon flag','core','core','s','ben','b',''],['Pistol squat','legs','knee','','','ka',''],['Typewriter pull-ups','pull','pull','k','pu','e',''],
 ['Tuck human flag','','core','k','pu','ws','s'],['Straddle human flag','','core','k','pu','ws','s'],['Human flag','','core','k','pu','ws','s'],
 ['Band-assisted one-arm pull-ups','pull','pull','kb','pu','e',''],['One-arm pull-up negatives','pull','pull','k','pu','e',''],['One-arm pull-ups','pull','pull','k','pu','e',''],
 ['One-arm push-ups','push','push','','','w',''],['V-sit hold','','core','','','w','s'],['German hang','','shoulder','k','pu','s','s'],['False grip hang','','pull','k','pu','e','s'],
 ['Scapula pull-ups','','shoulder','k','pu','e',''],['Ring flyes','push','push','r','ring','s',''],['Shrimp squats','legs','knee','','','k','']];
/* these stand in the plan as fixed drills or tests already (warm-up, skill session, deload, trial) */
const FIXED=['False grip hang','Scapula pull-ups','Band-assisted dips','Tuck Back Lever'];
/* the Skill Trial's EMOM names two catalogue forms in short */
const SHORT={'Strict muscle-ups (high bar)':'Strict muscle-ups (high bar, e.g. park)','Transition on a Smith machine':'Transition on a Smith machine, low bar, feet on floor'};
const SKB=b=>!!(b.skill||b.hsb||b.mu||/^(Handstand|Muscle-up transition|Muscle-Up EMOM|Pulling base|L-sit)/i.test(b.name||''));
function offered(k,D){const out=new Set();
  const T=[{pull:0,dips:0,mu:0,hsw:0,hsf:0,lsit:0},{pull:8,dips:12,mu:0,hsw:25,hsf:0,lsit:5,flSt:1,plSt:1},{pull:10,dips:15,mu:1,hsw:50,hsf:0,lsit:12,flSt:2,plSt:2},{pull:12,dips:15,mu:5,hsw:50,hsf:6,lsit:12,flSt:3,plSt:3},{pull:14,dips:18,mu:6,hsw:55,hsf:12,lsit:15,flSt:4,plSt:4},{pull:18,dips:25,mu:10,hsw:60,hsf:70,lsit:25,flSt:4,plSt:4}];
  const p0=Object.assign({},D.profile),s0=D.skills,l0=D.logs;D.skills=Object.assign({},ALL);k.noBudget(true);
  T.forEach(t=>{Object.assign(D.profile,p0,t);[0,1,2].forEach(n=>{['g','h'].forEach(loc=>{D.loc=loc;D.logs=[];for(let j=0;j<n;j++)['SK','HK'].forEach(x=>D.logs.push({d:addD(TD,-9-j),id:x,t:x}));
    ['KA','KB','KC','CH','SK','HO','HK'].forEach(id=>[1,2].forEach(ph=>{const c=Object.assign(k.ctx(TD),{phase:ph});[k.S(id,c),k.S0(id,c)].forEach(s=>s.blocks.forEach(b=>{if(b.warm||b.cool||!SKB(b))return;b.items.forEach(it=>{if(!it.test)it.opts.forEach(o=>out.add(o.n));});}));}));});});});
  k.noBudget(false);Object.assign(D.profile,p0);D.skills=s0;D.logs=l0;D.loc='g';return out;}
function a(html){const bad=[];const z=boot(html),{k,D,d}=z,names=[...offered(k,D)].map(n=>SHORT[n]||n);
  if(names.length<60)bad.push('a: only '+names.length+' forms found in the skill blocks');
  [{},{pull:15,dips:20,mu:5}].forEach((pr,i)=>[NONE,ALL].forEach(sk=>{Object.assign(D.profile,pr);D.skills=Object.assign({},sk);const g=k.favGroups().find(x=>x[0]==='Skills');if(!g||g[1].length<60)bad.push('a: group Skills missing or small at level '+i);}));
  D.skills=Object.assign({},NONE);D.tab='own';D._ow=Object.assign(k.owNew(),{pick:true});k.render();const inP=new Set([...d.querySelectorAll('[data-a="owx"]')].map(b=>b.dataset.n));
  names.forEach(n=>{if(!inP.has(n))bad.push('a: not in the picker: '+n);});
  const cat=k.favCatalog();names.filter(n=>cat[n]).forEach(n=>{D.logs=[];const l=log(z,[[n,[7,6]]]);if(!l||!Object.keys(l.exs||{}).some(q=>l.exs[q].join()==='7,6'))bad.push('a: not logged: '+n);});
  if(z.errs.length)bad.push('a: JS '+z.errs[0]);if(!bad.length)rep.push('a: '+names.length+' forms of the skill blocks in the picker and logged');return bad;}
function b(html){const bad=[];const {k,D}=boot(html),cat=k.favCatalog(),txt={};
  NEW.forEach(([n,pt,gr,req,gym,pain,u])=>{const c=cat[n];if(!c){bad.push('b: missing '+n);return;}const o=c.it.opts[c.v];
    if(k.itPat(c.it,c.v)!==pt)bad.push('b: '+n+' pattern '+k.itPat(c.it,c.v));if(k.kitGroup(c.it,c.v)!==gr)bad.push('b: '+n+' group '+k.kitGroup(c.it,c.v));
    if(o.req!==req)bad.push('b: '+n+' home gear "'+o.req+'"');if(k.gymReq(o).join(' ')!==gym)bad.push('b: '+n+' studio gear "'+k.gymReq(o).join(' ')+'"');
    const got=['w','s','e','k','b','a','h'].filter(r=>{D.pain={[r]:true};return k.painHit(n);}).join('');D.pain={};if(got!==pain)bad.push('b: '+n+' pain "'+got+'" (table "'+pain+'")');
    if((/^s\b/.test(c.it.unit)?'s':'')!==u)bad.push('b: '+n+' unit '+c.it.unit);
    const h=k.howto(n);if(!h||txt[h]||!k.HOW120.some(x=>x[1]===h))bad.push('b: '+n+' has no own How? note');txt[h]=n;});
  const only=new Set(NEW.map(x=>x[0]).filter(n=>FIXED.indexOf(n)<0)),keys=new Set(k.SKILLX().map(it=>it.k).filter(q=>/^o_/.test(q)));let n=0;
  const look=(s,k2,w)=>{n++;s.blocks.forEach(x=>x.items.concat(x.more||[]).forEach(it=>{const v=k2.curVar(it,k2.LOC());if(it.gone||v<0)return;if(only.has(it.opts[v].n)||keys.has(String(it.k||'').replace(/^(mx_|fav_)+/,'')))bad.push('b: '+it.opts[v].n+' came by itself: '+w);}));};
  [['g','bal'],['g','upper'],['h','bal']].forEach(([loc,em])=>{const z=boot(html,{loc,emph:em,start:'2026-09-01',skills:Object.assign({},ALL)});sim(z.k,42,'2026-09-01',r=>{if(r.s)look(r.s,z.k,loc+' '+em);});});
  /* replacements: long Never lists, pain, bare studio */
  [D2=>{D2.never=['Pull-ups','Weighted pull-ups','Dips','Weighted dips','Push-ups','Barbell back squat','Leg press'];},(D2,k2)=>{const ct=k2.favCatalog();D2.never=Object.keys(ct).filter(q=>!/^o_/.test(ct[q].it.k));}/* every other exercise excluded: the pool, not a skill form, stands in */,D2=>{D2.pain={k:true,b:true};},D2=>{D2.pain={e:true};},D2=>{D2.gyms=[{n:'Bare',m:['cab','smi','lp','mac','bb','ben','db','kb','dip']}];D2.gymSel=0;}].forEach((f,i)=>{const z=boot(html,{skills:Object.assign({},ALL)});f(z.D,z.k);['KA','KB','KC','CH','SK'].forEach(id=>look(z.k.S(id,z.k.ctx(TD)),z.k,'replacement '+i+' '+id));});
  {const z=boot(html,{fav:['Back lever','Pistol squat']}),s=z.k.S('KA',z.k.ctx(TD)),f=s.blocks.find(x=>x.fav),got=f?f.items.map(it=>it.opts[z.k.curVar(it,'g')].n).join():'';if(got!=='Back lever,Pistol squat')bad.push('b: starred forms in the session: '+got);}
  if(!bad.length)rep.push('b: '+NEW.length+' new forms as in the table, '+n+' generated sessions without one by itself, starred they come');return [...new Set(bad)];}
function c(html){const bad=[];const z=boot(html),{k,D,d}=z;
  D.tab='verlauf';k.render();btn(d,'owopen').click();
  const R=[['L-Sit on the floor',[14,12,11],'iso:lsit'],['Back lever',[9,8],'o_bl#1'],['Tuck Front Lever',[12,10],'fl_h#0'],['Pistol squat',[5,5,4],'o_pis#0']];
  R.forEach(([n])=>{btn(d,'owpick').click();const r=btn(d,'owx',q=>q.dataset.n===n);if(r)r.click();else bad.push('c: picker has no '+n);});
  if(bad.length)return bad;
  R.slice(0,3).forEach(([n],i)=>[...d.querySelectorAll('[data-owi="'+i+'"][data-ows]')].forEach(e=>{if(!/seconds$/.test(e.getAttribute('aria-label')))bad.push('c: '+n+' field not in seconds');}));
  R.forEach(([,s],i)=>{while(D._ow.ex[i].s.length<s.length)btn(d,'owset',q=>+q.dataset.i===i).click();while(D._ow.ex[i].s.length>s.length)btn(d,'owsetrm',q=>+q.dataset.i===i).click();[...d.querySelectorAll('[data-owi="'+i+'"][data-ows]')].forEach((e,j)=>{e.value=s[j];});});
  d.getElementById('ow_nm').value='Holds';d.getElementById('ow_tpl').checked=true;btn(d,'owrpe',q=>+q.dataset.v===6).click();btn(d,'owsave').click();
  const l=D.logs[D.logs.length-1],chk=(x,w)=>R.forEach(([n,s,q])=>{if(!x||!x.exs||!x.exs[q]||x.exs[q].join()!==s.join())bad.push('c: '+n+' '+w+': '+JSON.stringify(x&&x.exs));});chk(l,'after saving');
  if(l&&(l.vs.legs!==3||l.vs.pull||l.vs.core||l.vs.push))bad.push('c: week sets '+JSON.stringify(l.vs)+' (only the pistol squat counts, 3 legs)');
  const row=()=>[...d.querySelectorAll('.log')].find(x=>/Holds/.test(x.textContent)),t=row()?row().textContent:'';if(!/L-Sit on the floor 14 · 12 · 11 s/.test(t)||!/Back lever 9 · 8 s/.test(t))bad.push('c: Chronicle without seconds: '+t.slice(0,140));
  const e=btn(d,'edit',q=>row()&&row().contains(q));if(e){e.click();const r=d.getElementById('e_rpe');if(r)r.value='8';btn(d,'editsave').click();}chk(D.logs[D.logs.length-1],'after the edit');if(D.logs[D.logs.length-1].rpe!==8)bad.push('c: the edit did not save');
  const y=boot(html);if(!y.k.restore(k.bkJSON()))bad.push('c: backup refused');else{const E=y.k.D();chk(E.logs[E.logs.length-1],'after backup and restore');if(!E.owT||E.owT[0].ex.join()!==R.map(x=>x[0]).join())bad.push('c: template after the backup '+JSON.stringify(E.owT));
    E.tab='verlauf';y.k.render();btn(y.d,'owtpl').click();const o=E._ow;R.slice(0,3).forEach(([n,s],i)=>{if(!o||!o.ex[i]||o.ex[i].n!==n||o.ex[i].s.join()!==s.join())bad.push('c: template row '+n+' '+JSON.stringify(o&&o.ex[i]));});}
  if(z.errs.length||y.errs.length)bad.push('c: JS '+z.errs.concat(y.errs)[0]);if(!bad.length)rep.push('c: 3 holds and 1 dynamic form through form, Chronicle, edit, template, backup');return bad;}
function dd(html){const bad=[];const V={mu:4,lsit:20,tuck:30,hsw:40,hsf:12,flSt:2,plSt:2,hang:50,pull:12,dips:15,push:30,expl:5};
  const z=boot(html),{k,D}=z;let n=0;
  const reset=()=>{Object.assign(D.profile,V);D.logs=[];D.ex={};D.pr={};};
  Object.keys(k.favCatalog()).filter(x=>k.favGrp(k.favCatalog()[x])==='skill').forEach(x=>{n++;reset();log(z,[[x,[1,1]]]);Object.keys(V).forEach(q=>{if(D.profile[q]<V[q])bad.push('d: '+x+' lowered '+q+' to '+D.profile[q]);});
    /* an assisted form, a negative or a substitute raises nothing, however long */
    if(/band|negative|substitute|assist|easier|pike|feet on|frogstand|transition/i.test(x)){reset();log(z,[[x,[90,90]]]);Object.keys(V).forEach(q=>{if(D.profile[q]>V[q])bad.push('d: '+x+' raised '+q);});if(Object.keys(D.pr).some(q=>/^iso:/.test(q)))bad.push('d: '+x+' wrote a record of the free hold');}});
  /* the free form raises */
  [['L-Sit between chairs','lsit',25],['Tuck L-Sit on the floor','tuck',40],['Chest-to-wall hold','hsw',55],['Freestanding handstand: hold','hsf',20],['Ring-Muscle-Ups','mu',6]].forEach(([x,q,v])=>{reset();log(z,[[x,[v,v]]]);if(D.profile[q]!==v)bad.push('d: '+x+' '+v+' did not raise '+q+' ('+D.profile[q]+')');});
  reset();log(z,[['Straddle Front Lever',[8,7]]]);if(D.profile.flSt!==3)bad.push('d: straddle hold did not raise the lever stage');
  reset();log(z,[['Band-assisted front lever',[40,40]]]);if(D.profile.flSt!==2||Object.keys(D.ex).some(q=>/^fl_h/.test(q)))bad.push('d: the band lever touched the free lever');
  /* an older entry after a newer measured one: values, store and record date stay */
  reset();D.logs=[{d:'2026-11-28',id:'CH',t:'CH',rpe:8,tv:{lsit:18,mu:3,pull:10}}];Object.assign(D.profile,{lsit:18,mu:3,pull:10});log(z,[['L-Sit on the floor',[30]],['Ring-Muscle-Ups',[9]],['Pull-ups',[16]]],'2026-11-20');
  [['lsit',18],['mu',3],['pull',10]].forEach(([q,v])=>{if(D.profile[q]!==v)bad.push('d: a past entry changed '+q+' measured later to '+D.profile[q]);});
  reset();log(z,[['Back lever',[8]]],'2026-11-28');log(z,[['Back lever',[20]]],'2026-11-20');if(!D.ex['o_bl#1']||D.ex['o_bl#1'].r!==8)bad.push('d: a past entry overwrote the newer store '+JSON.stringify(D.ex['o_bl#1']));
  if(!bad.length)rep.push('d: '+n+' skill forms never lower, assisted forms never raise, free forms raise, past entries leave newer values');return [...new Set(bad)];}
function e(html){const bad=[];const z=boot(html),{k,D,d}=z,Q=['muscle up','muscle-up','muscleup','MUSCLE UP'];
  const fire=(id,q)=>{const el=d.getElementById(id);el.value=q;el.dispatchEvent(new z.w.Event('input',{bubbles:true}));};
  const L=[['Own workout','addq','.adr',q=>{D.tab='own';D._ow=Object.assign(k.owNew(),{pick:true});D._addq=q;k.render();}],['Add exercise','addq','.adr',q=>{D.tab='train';k.day().pick='KA';D._addOpen=true;D._addq=q;k.render();}],['Always include','favq','.fvr',q=>{D.tab='favs';D._favq=q;k.render();}]];
  L.forEach(([w,id,sel,draw])=>{const hits=()=>[...d.querySelectorAll(sel+':not(.hid)')].filter(x=>!x.closest('.fvg.hid')&&x.closest('.fvg')).map(x=>x.dataset.n).sort().join('|');const none=()=>{const x=d.querySelector('.exnone');return !!x&&!x.classList.contains('hid')&&/No match/.test(x.textContent);};
    let ref=null;Q.forEach(q=>{draw(q);const h=hits();if(none())bad.push('e: '+w+' hint although "'+q+'" has hits');draw('');fire(id,q);const t=hits();if(ref===null){ref=h;if(h.split('|').length<5||!/Band-assisted muscle-up/.test(h))bad.push('e: '+w+' "'+q+'" finds '+(h||'nothing'));}
      if(h!==ref)bad.push('e: '+w+' "'+q+'" drawn gives other hits');if(t!==ref)bad.push('e: '+w+' "'+q+'" typed gives other hits');});
    draw('zzzz');if(!none())bad.push('e: '+w+' no hint without a hit (drawn)');draw('');if(none())bad.push('e: '+w+' hint without a search');fire(id,'zzzz');if(!none())bad.push('e: '+w+' no hint without a hit (typed)');fire(id,'pull');if(none())bad.push('e: '+w+' the hint stays');});
  D._addOpen=false;if(z.errs.length)bad.push('e: JS '+z.errs[0]);if(!bad.length)rep.push('e: four spellings, three lists, drawn and typed: the same hits; hint only without a hit');return [...new Set(bad)];}
function sets(k,s,id,c){let n=0;s.blocks.forEach(b=>{if(b.warm||b.cool)return;b.items.forEach(it=>{if(k.curVar(it,k.LOC())<0)return;if(it.f){const m=String(it.f).match(/^(\d+)(?: ×| attempts)/);n+=m?+m[1]:1;}else if(it.iso)n+=k.isoQ(it.iso,k.D().profile[it.iso],it.dlc).n;else n+=k.setsOf(it,b,c,id);});});return n+(s.ab?s.ab.rounds/2:0);}
function f(html){const bad=[];const out=[];
  [['g','SK'],['h','HK']].forEach(([loc,id])=>[0,1,2].forEach(v=>{const one=dl=>{const z=boot(html,{loc,focus:'str',skills:Object.assign({},ALL),start:'2026-10-26'}),{k,D}=z;Object.assign(D.profile,{hsw:50,hsf:6,lsit:12,flSt:1,plSt:1,pull:10,dips:12});
      /* five training weeks lie behind: the test day is in week 6; "normal" is the same state one week earlier in the cycle */
      const wk=dl?5:4;D.start=addD(TD,-wk*7-1);D.logs=[];for(let w=0;w<wk;w++)[1,3,5].forEach(q=>D.logs.push({d:addD(D.start,w*7+q),id:'KB',t:'KB',rpe:6}));for(let j=0;j<v;j++)D.logs.push({d:addD(D.start,8+j),id,t:id,rpe:6});D.logs.sort((x,y)=>x.d<y.d?-1:1);
      const c=k.ctx(TD),s=k.S(id,c);return {dl:k.dlWk(TD,c),n:sets(k,s,id,c),min:s.min,names:s.blocks.map(b=>b.items.map(it=>it.opts[Math.max(0,k.curVar(it,loc))].n).join()).slice(1).join('/'),hold:s.blocks.map(b=>b.items.filter(it=>it.iso).map(it=>k.isoQ(it.iso,D.profile[it.iso]).h).join()).join()};};
    const N=one(false),L=one(true);if(N.dl||!L.dl)bad.push('f: weeks not as set up');if(!(L.n<N.n)||!(L.min<N.min))bad.push('f: '+id+' version '+v+' in the deload week '+L.n+' sets / '+L.min+' min, normal '+N.n+' / '+N.min);if(L.names!==N.names||L.hold!==N.hold)bad.push('f: '+id+' version '+v+': other forms in the deload week');out.push(id+v+' '+N.n+'→'+L.n+' sets, '+N.min+'→'+L.min+' min');}));
  if(!bad.length)rep.push('f: '+out.join(' · '));return bad;}
function g(html){const bad=[];const z=boot(html,{start:'2026-10-26'}),{k,D}=z,due=k.chDays().due;
  [[],[3]].forEach(kd=>{for(let x=due-2;x<=due+3;x++){D.kickDays=kd;/* the test day is a Tuesday: kickboxing on Wednesday */D.logs=[{d:addD(TD,-40),id:'KB',t:'KB',rpe:6},{d:addD(TD,-x),id:'CH',t:'CH',rpe:6}];for(let q=1;q<=x;q+=3)D.logs.push({d:addD(TD,-q),id:'KC',t:'KC',rpe:6});D.logs.sort((p,q)=>p.d<q.d?-1:1);
    const h=k.hist(TD),gp=k.chGap(TD,h);if(k.chOpen(TD,h)!==(gp>=due))bad.push('g: gap '+gp+(kd.length?' the day before kickboxing':'')+': open '+k.chOpen(TD,h));}});
  if(!k.isKick(addD(TD,1)))bad.push('g: no kickboxing tomorrow');if(!bad.length)rep.push('g: open from '+due+' days on, also the day before kickboxing');return bad;}
const U={a,b,c,d:dd,e,f,g};
Object.keys(U).forEach(u=>U[u](HTML).forEach(issue));
const MUT=[['a','a(p[0],"push","pl");',''],['a','["calf","Calves"],["core","Core"],["skill","Skills"]]','["calf","Calves"],["core","Core"]]'],
  ['b','if(x.it.sg||isNever(nm)','if(isNever(nm)'],['b','|back lever|human flag|ring support|ring flyes|','|'],
  ['c','else if(isS)wts.push(','else if(false)wts.push('],['c','P("o_bl",5,15,"s"','P("o_bl",5,15,"reps"'],
  ['d','(/^Freestanding/.test(n)?"hsf":"")','"hsf"'],['d','&&!newerVal(pk,d))',')'],['d','mx>(D.profile[pk]||0)&&!newerVal','mx!==(D.profile[pk]||0)&&!newerVal'],
  ['e','.replace(/[\\s\\-\\u2010-\\u2014]+/g,"")',''],['e','exNoneT(any);});',' });'],
  ['f','else{dlSkill(s,id,c);s.min=est();}','else s.min=est();'],['g','&&!h.oaY;}','&&!h.oaY&&!isKick(addD(s,1));}']];
MUT.forEach(([u,x,y])=>{const h=TB.mutate(HTML,x,y);if(h===null){issue('mutation '+u+': code not found ('+x.slice(0,50)+')');return;}let r;try{r=U[u](h);}catch(er){r=['crash '+er.message];}
  rep.push('mutation '+u+' "'+x.slice(0,40)+'": '+(r.length?'red ('+r[0].slice(0,110)+')':'GREEN'));if(!r.length)issue('mutation '+u+' stays green ('+x.slice(0,50)+')');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
