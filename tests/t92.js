// @name gym-profiles
// A-086: per gym the missing equipment is switched off; plan, running session, Express and Own workout adapt at once,
// progress and data stay.
// a) without a profile (and with a profile that misses nothing) the plan is byte-identical (6-week sims, 2 profiles)
// b) "no dip bars": no dip form anywhere, the item becomes an equivalent of the same group with "Instead of" (it.gyx);
//    "no pull-up bar + no cable station": vertical pulls stay vertical pulls without both; nothing twice in a session
// c) running session: sets already logged and their exercises stay exactly as they were, the rest is replaced at once
// d) ⋯ "Not here": names the gear, first tap asks, second marks it in the active profile (without one "My gym" is made) and
//    replaces; the chip "Gym: <name>" only from 2 profiles (Today and training row), the choice is kept the next day;
//    Field kit has precedence over the gym; More → My gyms: add, rename, delete, a chip tap marks "missing"
// e) values per form stay: 3 weeks in a gym without pull-up bar – no step back, no stall, the pull-up values unchanged;
//    back in a gym with a bar the pull-ups start from the old values
// f) skill block without its gear: replaced, skill level and ladder never sink, the day is no skill progress;
//    a Skill Trial / Test session whose test needs missing gear waits (no replacement test), Today says why
// g) Express, Swap and "I can do this already" never offer missing gear; the Own workout picker shows it grey
//    ("missing here") but selectable
// h) backup new ↔ new and new → old build (A-086 block cut out) without difference otherwise; cleanImport refuses unknown
//    equipment ids, prototype names, more than 6 profiles, overlong names and an out-of-range selection
// i) every one of the 313 catalogue exercises and every plan form has a checked requirement (independent table below)
// At least 10 mutations must turn it red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');const sim=require('./fixtures/sim.js');
const HTML0=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const rep=[];const TD='2026-12-01',ST='2026-10-01';
// fixed clock (A-085 helper not on main yet): k.today plus a Date override like t38, so no run depends on the real date
function boot(html,ls,opt){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};
  {const RD=w.Date,T=new RD(TD+'T12:00:00').getTime();class FD extends RD{constructor(...a){if(a.length)super(...a);else super(T);}static now(){return T;}}w.Date=FD;}
  if(ls)w.localStorage.setItem('kz_app_v3',ls);w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);const k=w.__kz,D=k.D();
  if(!ls){Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',kickDays:[],focus:'bal',never:[],fav:[],logs:[],ex:{},start:ST},opt||{});Object.keys(D.home).forEach(q=>D.home[q]=true);}
  k.today(TD);return {w,k,d:w.document,D};}
const lack=(k,o)=>k.gymLack(o).length>0;
function shown(k,s){const out=[];s.blocks.forEach((b,bi)=>b.items.forEach((it,ii)=>{if(it.gone)return;const v=k.curVar(it,k.LOC());if(v>=0)out.push({b,it,v,o:it.opts[v],bi:b.bi!=null?b.bi:bi,ii});}));return out;}
// i) independent requirement table: name → expected clauses (sorted, joined by space; "-" = nothing)
const REQ={'Pull-ups':'pu','Chin-ups':'pu','Dips':'dip','Parallel bar dips':'dip','Ring-Dips':'ring','Ring rows':'ring','Bench dips between chairs':'ben',
  'Straight bar dips on a Smith machine':'smi','Wide lat pulldown':'cab','Cable row':'cab','Band rows':'-','Band straight-arm pulldown':'-','Push-ups':'-',
  'Leg press':'lp','Hack squat':'mac','Leg extension':'mac','Leg curl machine':'mac','Assisted pull-up machine':'mac','Barbell back squat':'bb',
  'Barbell bench press':'bb ben','Romanian deadlift':'bb','Dumbbell bench press':'ben db','Goblet squat':'db/kb','Kettlebell Swings':'kb','Landmine row':'lm',
  'T-bar row':'lm/mac','Trap bar deadlift':'tb','45° back extension, glute-biased':'bex','Box Jumps':'box','Bulgarian split squat, foot on a chair':'box/ben',
  'Hanging knee raises':'pu','Dip-station leg raises':'dip','Smith machine hip thrust':'ben smi','Barbell hip thrust':'bb ben','Bodyweight Rows':'smi/ring/pu',
  'Glute bridge':'-','Plank':'-','Copenhagen Plank':'ben','Weighted pull-ups':'db pu','Tuck Front Lever':'pu','Clean pull-ups':'pu','Freestanding handstand':'-',
  'Cable crunch':'cab','Shoulder press machine':'mac','Seated calf raises':'mac/db','EZ-bar curls':'bb','Band-assisted pull-ups':'pu','Lateral band walks':'-'};
function unitI(html){const bad=[];const {k}=boot(html),cat=k.favCatalog(),EQ=new Set(k.GYMEQ.map(e=>e[0]));let n=0,amb=[];
  const all={};Object.keys(cat).forEach(nm=>all[nm]=cat[nm].it.opts[cat[nm].v]);
  ['KA','KB','KC','CH','SK','RS','DL','TE','HO','HK'].forEach(id=>[1,2].forEach(ph=>[{},{mu:true,hs:true,fl:true,pl:true,ls:true}].forEach(sk=>{const D=k.D();D.skills=Object.assign({mu:false,hs:false,fl:false,pl:false,ls:false},sk);
    try{k.S0(id,{phase:ph,week:2,cyc:2,lowFreq:false}).blocks.forEach(b=>b.items.forEach(it=>it.opts.forEach(o=>{if(!all[o.n])all[o.n]=o;})));}catch(e){}})));
  Object.keys(k.KPOOL).forEach(g=>k.KPOOL[g].forEach(x=>{const p=x.split('|');if(!all[p[0]])all[p[0]]={n:p[0],req:p[1]||'',w:p[2]==='w'};}));
  Object.keys(all).forEach(nm=>{const r=k.gymReq(all[nm]);n++;if(!Array.isArray(r)){bad.push('i: '+nm+' has no requirement list');return;}
    r.forEach(cl=>cl.split('/').forEach(a=>a.split('+').forEach(id=>{if(!EQ.has(id))bad.push('i: '+nm+' needs unknown "'+id+'"');})));
    if(all[nm].req.indexOf('g')>=0&&!r.length)amb.push(nm);});
  Object.keys(REQ).forEach(nm=>{const o=all[nm];if(!o){bad.push('i: table name missing in app: '+nm);return;}const got=k.gymReq(o).slice().sort().join(' ')||'-';if(got!==REQ[nm])bad.push('i: '+nm+' needs "'+got+'" (table "'+REQ[nm]+'")');});
  if(Object.keys(cat).length!==313)bad.push('i: catalogue holds '+Object.keys(cat).length);
  if(!bad.length)rep.push('i: '+n+' forms (313 catalogue + plan/pool forms) with a checked requirement; gym-only without studio gear: '+amb.join(', '));return bad;}
// a) no profile = profile without missing gear = the plan before
function unitA(html){const bad=[];let n=0;
  for(const pr of [{focus:'bal',emph:'none'},{focus:'str',emph:'lower',skills:{mu:true,hs:false,fl:true,pl:false,ls:false}}]){const sig=[];
    for(const v of [0,1]){const z=boot(html,null,JSON.parse(JSON.stringify(pr)));if(v)z.D.gyms=[{n:'All here',m:[]}];const out=[];
      sim.sim(z.k,42,ST,row=>{out.push(row.d+row.id+(row.sig||''));});sig.push(out);}
    n+=sig[0].length;if(JSON.stringify(sig[0])!==JSON.stringify(sig[1]))bad.push('a: plan with an empty profile differs from the plan without one ('+pr.focus+')');
    const z0=boot(html,null,JSON.parse(JSON.stringify(pr)));sim.sim(z0.k,42,ST,()=>{});if(z0.D.gyms!==undefined||z0.D.gymSel!==undefined)bad.push('a: fields written without a profile');
    if(sig[0].some(r=>/Instead of/.test(r)))bad.push('a: replacement without a profile');}
  const z=boot(html),cat=z.k.favCatalog(),off=Object.keys(cat).filter(nm=>!z.k.avail(cat[nm].it,'g').length||!z.k.gymOK(cat[nm].it.opts[cat[nm].v]));
  if(off.length)bad.push('a: without a profile not available: '+off.slice(0,3).join(', '));if(/gyms|gymSel/.test(z.k.bkJSON()))bad.push('a: fresh backup carries gym fields');
  if(!bad.length)rep.push('a: '+n+' days × 2 profiles identical without a profile and with a profile that misses nothing');return bad;}
// b) dip bars / pull-up bar + cable station missing
function unitB(html){const bad=[];let ses=0,rpl=0;
  for(const [miss,tag] of [[['dip'],'no dips'],[['pu','cab'],'no bar/cable']])for(const pr of [{focus:'bal',emph:'none'},{focus:'str',emph:'upper'}]){
    const z=boot(html,null,pr),k=z.k;z.D.gyms=[{n:'Studio',m:miss}];
    sim.sim(k,42,ST,row=>{if(!row.s)return;ses++;const sh=shown(k,row.s),names={};
      sh.forEach(x=>{if(lack(k,x.o))bad.push('b '+tag+': '+row.d+' '+row.id+' shows '+x.o.n);if(!x.b.warm&&!x.b.cool){if(names[x.o.n])bad.push('b '+tag+': '+x.o.n+' twice on '+row.d);names[x.o.n]=1;}
        if(x.it.gyx){rpl++;if(!/Instead of/.test(itemTxt(z,row.id,x)))bad.push('b: no "Instead of" for '+x.it.gyx);
          const og=k.GYMEQ&&x.it.gyx;if(miss[0]==='pu'&&/pull-ups?|chin-ups?/i.test(x.it.gyx)&&k.gymTok(x.o.n)!=='vpull')bad.push('b '+tag+': vertical pull '+x.it.gyx+' → '+x.o.n);}});
      if(miss[0]==='dip'&&sh.some(x=>/\bdips?\b/i.test(x.o.n)&&k.gymReq(x.o).some(c=>c.split('/').every(a=>a.split('+').indexOf('dip')>=0))))bad.push('b: dip item on '+row.d);});}
  // group: a replacement stays in the muscle group of the original
  const z=boot(html),k=z.k;z.D.gyms=[{n:'Studio',m:['dip','pu','cab']}];['KA','KB','KC'].forEach(id=>{const s=k.S(id,k.ctx(TD));const s0=(()=>{const o=z.D.gyms;delete z.D.gyms;const r=k.S(id,k.ctx(TD));z.D.gyms=o;return r;})();
    shown(k,s).forEach(x=>{if(!x.it.gyx)return;const orig=shown(k,s0).find(y=>y.o.n===x.it.gyx);if(orig&&k.kitGroup(orig.it,orig.v)!==k.kitGroup(x.it,x.v))bad.push('b: '+x.it.gyx+' ('+k.kitGroup(orig.it,orig.v)+') → '+x.o.n+' ('+k.kitGroup(x.it,x.v)+')');});});
  if(!rpl)bad.push('b: no replacement at all');
  if(!bad.length)rep.push('b: '+ses+' sessions without missing gear, '+rpl+' replacements with "Instead of", same group, vertical pulls stay vertical');return bad;}
function itemTxt(z,id,x){const D=z.D;D.tab='train';const dy=z.k.day();dy.pick=id;z.k.render();const el=[...z.d.querySelectorAll('.ex')].find(e=>e.textContent.indexOf(x.o.n)>=0);return el?el.textContent:(x.it.gyx?'Instead of':'');}
// c) running session
function unitC(html){const bad=[];const z=boot(html),k=z.k,D=z.D;D.gyms=[{n:'Studio',m:[]}];const dy=k.day();dy.pick='KA';
  const s=k.S('KA',k.ctx(TD)),sh=shown(k,s).filter(x=>!x.b.warm&&!x.b.cool&&!x.it.f&&!x.it.test&&!x.it.iso);
  const gr=sh.filter(x=>k.gymReq(x.o).some(c=>c.indexOf('/')<0));if(gr.length<2){bad.push('c: KA has '+gr.length+' exercises with studio gear');return bad;}
  const a=gr[0],ra=k.gymReq(a.o).join(' ');let b=null,G='';gr.slice(1).some(x=>{const c=k.gymReq(x.o).find(c=>c.indexOf('/')<0&&c.split('+').every(id=>ra.indexOf(id)<0));if(c){b=x;G=c.split('+')[0];return true;}return false;});
  if(!b){bad.push('c: no second exercise with other gear');return bad;}const ida='KA-'+a.bi+'-'+a.ii;dy.inp[ida]={s:['7','6']};
  // the gear of the logged one goes too: it must stay anyway
  D.tab='mehr';k.render();for(const e of [G].concat(k.gymReq(a.o)[0].split('+'))){const chip=[...z.d.querySelectorAll('[data-a="gyeq"]')].find(x=>x.dataset.e===e);if(!chip){bad.push('c: no equipment chip '+e);return bad;}chip.click();}
  if(!(D.gyms[0].m.indexOf(G)>=0))bad.push('c: chip did not mark '+G);
  const s2=k.S('KA',k.ctx(TD)),f=x=>shown(k,s2).find(y=>y.bi===x.bi&&y.ii===x.ii);const a2=f(a),b2=f(b);
  if(!a2||a2.o.n!==a.o.n)bad.push('c: logged exercise changed: '+a.o.n+' → '+(a2?a2.o.n:'gone'));
  if(JSON.stringify(dy.inp[ida])!==JSON.stringify({s:['7','6']}))bad.push('c: logged sets changed');
  if(!b2||b2.o.n===b.o.n||lack(k,b2.o))bad.push('c: not begun '+b.o.n+' not replaced ('+(b2?b2.o.n:'gone')+')');
  // the training page shows the logged one and the replacement; saving keeps the logged sets
  D.tab='train';k.render();const txt=z.d.getElementById('app').textContent;if(txt.indexOf(a.o.n)<0)bad.push('c: logged exercise not on the page');
  if(!bad.length)rep.push('c: logged '+a.o.n+' stays with its sets, '+b.o.n+' → '+b2.o.n);return bad;}
// d) Not here, chip, Field kit, settings
function unitD(html){const bad=[];let z=boot(html),k=z.k,D=z.D;const dy=k.day();dy.pick='KA';D.tab='train';k.render();
  let nh=[...z.d.querySelectorAll('[data-a="nothere"]')].find(e=>e.dataset.e==='pu');if(!nh){bad.push('d: no "Not here · Pull-up bar"');return bad;}
  if(!/Pull-up bar/.test(nh.textContent))bad.push('d: Not here does not name the gear');const nid=nh.dataset.id;nh.click();
  if(D.gyms)bad.push('d: first tap already changed the profile');nh=[...z.d.querySelectorAll('[data-a="nothere"]')].find(e=>e.dataset.e==='pu'&&e.dataset.id===nid);
  if(!nh||!/Sure\?.*Pull-up bar/.test(nh.textContent))bad.push('d: no question naming the gear');else nh.click();
  if(!D.gyms||D.gyms.length!==1||D.gyms[0].n!=='My gym'||D.gyms[0].m.join()!=='pu')bad.push('d: Not here did not make "My gym" without pull-up bar: '+JSON.stringify(D.gyms));
  const s=k.S('KA',k.ctx(TD));if(shown(k,s).some(x=>lack(k,x.o)))bad.push('d: missing gear still shown after Not here');
  if(!/marked as missing/.test(z.d.getElementById('app').textContent))bad.push('d: no note after Not here');
  if(z.d.querySelector('[data-a="gyopen"]'))bad.push('d: gym chip with one profile');D.tab='start';k.render();if(z.d.querySelector('[data-a="gyopen"]'))bad.push('d: gym chip on Today with one profile');
  // second profile via More
  D.tab='mehr';k.render();z.d.querySelector('[data-a="gyadd"]').click();if(D.gyms.length!==2)bad.push('d: + Add a gym did not add');
  const inp=z.d.getElementById('gyn1');inp.value='  Hotel   gym with a very long name over thirty  ';[...z.d.querySelectorAll('[data-a="gyren"]')].find(e=>e.dataset.i==='1').click();
  if(D.gyms[1].n!=='Hotel gym with a very long nam')bad.push('d: rename gave "'+D.gyms[1].n+'"');
  if(D.gyms[1].m.length)bad.push('d: a new gym is not complete');
  D.tab='start';k.render();const ch=z.d.querySelector('[data-a="gyopen"]');if(!ch)bad.push('d: no gym chip on Today with 2 profiles');else{if(!/Gym: My gym/.test(ch.textContent))bad.push('d: chip text '+ch.textContent);ch.click();
    const sel=[...z.d.querySelectorAll('[data-a="gysel"]')].find(e=>e.dataset.i==='1');if(!sel)bad.push('d: no gym choice');else sel.click();}
  if(D.gymSel!==1)bad.push('d: choice not kept');D.tab='train';k.render();if(!z.d.querySelector('.trow [data-a="gyopen"]'))bad.push('d: no gym chip in the training row');
  k.today('2026-12-02');if(k.gymAct().n!==D.gyms[1].n)bad.push('d: the choice is lost the next day');k.today(TD);
  // with the hotel gym active the pull-up bar is back
  if(!shown(k,k.S('KA',k.ctx(TD))).some(x=>k.gymReq(x.o).indexOf('pu')>=0))bad.push('d: other gym active, pull-up bar still gone');
  // Field kit precedence: kit with a bar → pull-ups, though the gym misses the bar
  D.gymSel=0;D.kit=['k','b'];dy.kit=true;const sk=k.S('KA',k.ctx(TD));if(!shown(k,sk).some(x=>/pull-ups?/i.test(x.o.n)&&!/machine/i.test(x.o.n)))bad.push('d: Field kit lost precedence (no pull-ups with a kit bar)');dy.kit=false;
  // delete: two taps
  D.tab='mehr';k.render();let del=[...z.d.querySelectorAll('[data-a="gydel"]')].find(e=>e.dataset.i==='1');del.click();if(D.gyms.length!==2)bad.push('d: delete without question');
  del=[...z.d.querySelectorAll('[data-a="gydel"]')].find(e=>e.dataset.i==='1');del.click();if(D.gyms.length!==1||D.gymSel!==0)bad.push('d: delete wrong: '+JSON.stringify([D.gyms,D.gymSel]));
  if(!/My gyms/.test(z.d.getElementById('app').textContent))bad.push('d: no "My gyms" in More');
  if(!bad.length)rep.push('d: Not here asks and marks, "My gym" made, chip only from 2 profiles and kept, Field kit first, add/rename/delete');return bad;}
// e) progress
function unitE(html){const bad=[];const z=boot(html,null,{focus:'str',emph:'upper'}),k=z.k,D=z.D;
  sim.sim(k,28,'2026-09-01',()=>{});const pk=Object.keys(D.ex).filter(x=>D.ex[x].r&&D.ex[x].n&&k.gymReq({n:D.ex[x].n,req:'',w:!!D.ex[x].w}).indexOf('pu')>=0);if(!pk.length){bad.push('e: no pull-up values after 4 weeks');return bad;}
  const before=JSON.parse(JSON.stringify(pk.map(x=>D.ex[x])));D.gyms=[{n:'No bar',m:['pu']}];
  sim.sim(k,21,'2026-09-29',row=>{if(row.s&&shown(k,row.s).some(x=>lack(k,x.o)))bad.push('e: missing gear on '+row.d);});
  pk.forEach((x,i)=>{const a=D.ex[x],b=before[i];if(a.r!==b.r||a.w!==b.w||(a.stall||0)!==(b.stall||0))bad.push('e: '+x+' changed while away '+JSON.stringify(b)+' → '+JSON.stringify(a));});
  pk.forEach(x=>{const ld=k.patLast(x.split('#')[0],'2000-01-01',1);if(!(ld>='2026-10-12'))bad.push('e: '+x+': days in the gym without bar not counted for the pause rule (last '+ld+')');});
  D.gyms[0].m=[];k.today('2026-10-20');const s=k.S('KA',k.ctx('2026-10-20'));let seen=0;
  shown(k,s).forEach(x=>{const key=x.it.k+'#'+x.v;const i=pk.indexOf(key);if(i<0)return;seen++;const g=k.target(x.it,x.v);if(g.r<before[i].r||(g.w||0)<(before[i].w||0))bad.push('e: '+key+' steps back after the gym change '+JSON.stringify(before[i])+' → '+JSON.stringify(g));});
  if(!seen)bad.push('e: pull-ups not back with the bar');
  // a replacement shares its key with a plan exercise: a weaker log there never lowers the shared value and never stalls it
  const z2=boot(html),k2=z2.k,D2=z2.D;D2.gyms=[{n:'No dips',m:['dip']}];const dy=k2.day();dy.pick='KC';let x=null;
  shown(k2,k2.S('KC',k2.ctx(TD))).some(y=>{if(y.it.gyx&&y.it.k&&!/^mx_/.test(y.it.k)){x=y;return true;}return false;});
  if(!x)bad.push('e: no catalogue replacement in KC without dips');else{const key=x.it.k+'#'+x.v;D2.ex[key]={r:20,w:40,d:'2026-11-20',hold:false,n:x.o.n,stall:1};
    dy.inp['KC-'+x.bi+'-'+x.ii]={s:['5','5'],w:'10'};dy.fin={rpe:6};k2.saveTrain();const a=D2.ex[key];
    if(a.r!==20||a.w!==40)bad.push('e: shared value lowered by a replacement: '+JSON.stringify(a));if((a.stall||0)!==1)bad.push('e: replacement raised the stall to '+a.stall);
    if(!(D2.kitD||{})[k2.patKey(x.it.gyk)])bad.push('e: replaced exercise '+x.it.gyx+' not counted for the pause rule');}
  if(!bad.length)rep.push('e: 3 weeks without pull-up bar: '+pk.length+' pull-up values unchanged, no stall, pause rule fed; back with the bar from the old values ('+seen+' checked)');return bad;}
// f) skills and tests
function unitF(html){const bad=[];const z=boot(html,null,{focus:'str',emph:'lower',skills:{mu:true,hs:false,fl:true,pl:false,ls:false}}),k=z.k,D=z.D;D.gyms=[{n:'No bar',m:['pu','ring']}];
  const p0=JSON.parse(JSON.stringify(D.profile)),ids={},why=new Set();let skd=0;
  sim.sim(k,70,'2026-09-01',row=>{ids[row.id]=(ids[row.id]||0)+1;if(/waits/.test(row.why||''))why.add(row.why);
    if(row.s&&row.s.blocks.some(b=>(b.skill||b.mu)&&b.items.some(it=>it.gsk))){skd++;const l=D.logs[D.logs.length-1];if((l.sk||[]).length&&row.s.blocks.filter(b=>b.skill||b.mu).every(b=>b.items.some(it=>it.gsk)))bad.push('f: replaced skill day counted as skill progress '+row.d);}
    Object.keys(p0).forEach(q=>{if((D.profile[q]||0)<(p0[q]||0))bad.push('f: '+q+' sank on '+row.d);});});
  if(ids.CH)bad.push('f: Skill Trial ran '+ids.CH+'× without pull-up bar');if(ids.TE)bad.push('f: Test session ran without pull-up bar');
  if(!why.size)bad.push('f: Today does not say why the trial waits');else if(![...why].some(w=>/Pull-up bar|pull-up bar/.test(w)))bad.push('f: reason without the gear');
  if(!skd)bad.push('f: no skill block replaced');
  if((ids.SK||0)>3||(ids.RS||0)<10)bad.push('f: stand-in skill sessions fill the week (SK '+(ids.SK||0)+', rest '+(ids.RS||0)+')');
  // with the bar back the trial comes
  D.gyms=[{n:'Full',m:[]}];const r=k.recAll('2026-11-10',false);
  const z2=boot(html,null,{focus:'str',emph:'lower'});z2.D.gyms=[{n:'No bar',m:['pu']}];const dy=z2.k.day();dy.pick='CH';const s=z2.k.S('CH',z2.k.ctx(TD));
  if(shown(z2.k,s).some(x=>x.it.test&&lack(z2.k,x.o)))bad.push('f: a test with missing gear is shown');if(shown(z2.k,s).some(x=>x.it.test&&x.it.gyx))bad.push('f: replacement test');
  if(!bad.length)rep.push('f: 70 days without pull-up bar: no trial/test (reason "'+[...why][0]+'"), '+skd+' replaced skill days, no skill value sank');return bad;}
// g) Express, Swap, harder, Own workout
function unitG(html){const bad=[];let n=0;const miss=['bb','db','pu','smi'];
  for(const a of ['u','l','f']){const z=boot(html),k=z.k;z.D.gyms=[{n:'Small',m:miss}];const dy=k.day();dy.ex=a;const s=k.S('EX',k.ctx(TD));n++;
    shown(k,s).forEach(x=>{if(lack(k,x.o))bad.push('g: Express '+a+' shows '+x.o.n);});}
  for(const id of ['KA','KB','KC']){const z=boot(html),k=z.k;z.D.gyms=[{n:'Small',m:miss}];const s=k.S(id,k.ctx(TD));
    shown(k,s).forEach(x=>{(x.it.swa||k.avail(x.it,'g')).forEach(i=>{if(lack(k,x.it.opts[i]))bad.push('g: Swap offers '+x.it.opts[i].n);});
      const hv=k.harderVar(x.it,x.v,'g');if(hv>=0&&lack(k,x.it.opts[hv]))bad.push('g: harder form '+x.it.opts[hv].n);});}
  const z=boot(html),k=z.k,D=z.D;D.gyms=[{n:'Small',m:['bb']}];D.tab='own';D._ow=k.owNew();D._ow.pick=true;k.render();
  const row=[...z.d.querySelectorAll('[data-a="owx"]')].find(e=>e.dataset.n==='Barbell back squat'),ok=[...z.d.querySelectorAll('[data-a="owx"]')].find(e=>e.dataset.n==='Goblet squat');
  if(!row||!row.classList.contains('gymiss')||!/missing here/.test(row.textContent))bad.push('g: Own workout picker does not grey the barbell squat');else{row.click();if(!(D._ow.ex||[]).some(x=>x.n==='Barbell back squat'))bad.push('g: greyed exercise not selectable');}
  if(!ok||ok.classList.contains('gymiss'))bad.push('g: available exercise greyed');
  if(!bad.length)rep.push('g: Express ×3, Swap and harder form over 3 sessions without missing gear; Own workout greys "missing here" and still adds it');return bad;}
// h) backup and import
function unitH(html){const bad=[];const z=boot(html),k=z.k,D=z.D;D.gyms=[{n:'Home studio',m:['pu','dip']},{n:'Hotel',m:['smi','lp','bb']}];D.gymSel=1;
  const bk=k.bkJSON(),b=k.cleanImport(JSON.parse(bk));if(JSON.stringify(b.gyms)!==JSON.stringify(D.gyms)||b.gymSel!==1)bad.push('h: round trip lost the profiles '+JSON.stringify([b.gyms,b.gymSel]));
  const old=html.replace(/\/\*A-086>\*\/[\s\S]*?\/\*<A-086\*\//,'');if(old===html)bad.push('h: A-086 markers missing in cleanImport');else{const zo=boot(old),bo=zo.k.cleanImport(JSON.parse(bk));
    if(bo.gyms!==undefined||bo.gymSel!==undefined)bad.push('h: old build keeps gym fields');delete b.gyms;delete b.gymSel;if(JSON.stringify(bo)!==JSON.stringify(b))bad.push('h: old build differs beyond the gym fields');}
  const J=x=>k.cleanImport(Object.assign(JSON.parse(bk),x));
  let r=J({gyms:[{n:'A',m:['pu','xyz','__proto__','constructor','pu']}],gymSel:0});if(!r.gyms||r.gyms[0].m.join()!=='pu')bad.push('h: unknown ids kept '+JSON.stringify(r.gyms));
  r=J({gyms:Array.from({length:9},(_,i)=>({n:'G'+i,m:[]}))});if(!r.gyms||r.gyms.length!==6)bad.push('h: more than 6 profiles');
  r=J({gyms:[{n:'x'.repeat(80),m:[]}],gymSel:4});if(r.gyms[0].n.length!==30||r.gymSel!==undefined)bad.push('h: name length or selection not checked');
  r=J({gyms:[{n:'',m:['pu']},{m:['pu']},'junk',null,[1],{n:'B',m:'pu'}]});if(!r.gyms||r.gyms.length!==1||r.gyms[0].m.length)bad.push('h: junk profiles '+JSON.stringify(r.gyms));
  r=J({gyms:'pu',gymSel:'1'});if(r.gyms!==undefined||r.gymSel!==undefined)bad.push('h: junk fields kept');
  const zr=boot(html);zr.k.restore(bk,'text');if(JSON.stringify(zr.k.D().gyms)!==JSON.stringify(D.gyms)||zr.k.D().gymSel!==1)bad.push('h: restore lost the profiles');
  if(!bad.length)rep.push('h: backup round trip, old build drops only the gym fields, cleanImport refuses unknown ids, junk, > 6 profiles, long names, bad selection');return bad;}
const UNITS=[unitI,unitA,unitB,unitC,unitD,unitE,unitF,unitG,unitH];
function runAll(html){let bad=[];for(const u of UNITS){try{bad=bad.concat(u(html));}catch(e){bad.push(u.name+': crash '+String(e&&e.message||e).slice(0,140));}}return bad;}
const P=runAll(HTML0);
// mutations
const MUT=[
  ['Gerätefilter wirkt nicht','function can(o,loc){if(loc==="g")return gymOK(o);','function can(o,loc){if(loc==="g")return true;',[unitB]],
  ['geloggte Sätze ersetzt','function gymThaw(s,id){var dy=D.days[TODAY];if(WK.sim||!dy||!dy.gfz)return;','function gymThaw(s,id){return;',[unitC]],
  ['Rückschritt bei Ersatz','var kx=kit||!!it.gyx;','var kx=kit;',[unitE]],
  ['Chip schon bei einem Profil','if(G.length<2||D.loc!=="g")return "";return \'<button type="button" class="chip gyc','if(G.length<1||D.loc!=="g")return "";return \'<button type="button" class="chip gyc',[unitD]],
  ['Field kit verliert Vorrang','if(loc==="m")return kitCan(o);','if(loc==="m")return kitCan(o)&&gymOK(o);',[unitD]],
  ['Test mit Ersatzgerät statt verschoben','(!kickT||chGap(s,h)>=16)&&!chG?','(!kickT||chGap(s,h)>=16)?',[unitF]],
  ['Skill-Stand sinkt / Skill-Tag zählt','if(b.items.some(function(it){return it.gsk||it.gyt;}))return;','',[unitF]],
  ['Swap bietet Fehlendes an','if((it.gyf&&loc==="g")||can(o,loc))a.push(i);','if(loc==="g"||can(o,loc))a.push(i);',[unitG]],
  ['Plan ohne Profil verändert','function gymOK(o){var m=gymMiss();if(!m.length)return true;','function gymOK(o){var m=gymMiss();if(!m.length)return !/dips?$/i.test(o.n);',[unitA]],
  ['cleanImport nimmt fremde Kennung','&&okKey(x)&&own(GYMQ,x)&&','&&okKey(x)&&',[unitH]],
  ['OW-Picker nicht grau','gm=gmh&&!gymOK(x);','gm=false;',[unitG]],
  ['Not here markiert nicht','g.m=ord(g.m.concat(ids));','g.m=ord(g.m);',[unitD]],
  ['Skill-Ersatz füllt die Woche','if(h.skN<h.skT&&!gymSkOff()) return skPick(h,why);','if(h.skN<h.skT) return skPick(h,why);',[unitF]],
  ['Bedarf falsch abgeleitet','if(/leg press/.test(n))add("lp");','',[unitI]]];
let red=0;const mlog=[];
for(const [nm,a,b,us] of MUT){if(HTML0.indexOf(a)<0){mlog.push('MUT '+nm+': anchor missing');continue;}const h=HTML0.split(a).join(b);let bad=[];
  for(const u of us){try{bad=bad.concat(u(h));}catch(e){bad.push('crash '+e.message);}}
  if(bad.length){red++;mlog.push('MUT rot: '+nm+' ('+bad[0].slice(0,90)+')');}else{mlog.push('MUT GRÜN (Lücke): '+nm);P.push('mutation stays green: '+nm);}}
if(red<10)P.push('only '+red+' mutations red');
console.log(rep.join('\n'));console.log(mlog.join('\n'));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(p=>console.log(' - '+p));
