// @name per-set-weight
// A-090: weight per set, only on request through a small link "kg per set"; default stays one weight for all sets.
// a) without the link the log and the stored values are byte-identical to the link on with all sets at the main weight;
//    no `ws`, the day progress carries no new field
// b) equal weights (all sets changed to 45) store no `ws`, w = 45; mixed 40/45/50 store `ws` and w = the heaviest done set;
//    a heavier set with 0 reps is no working weight; the Chronicle sum reads "40/45/50 kg"
// c) progression reads only the sets at the working weight (a lighter back-off set raises no stall, sets the weakest
//    set of nothing); the record is the best single set (weight, then reps); the set band counts every set
// d) bar lifts: one shared bar, each set varies Added; the totals go into `ws`
// e) the main weight follows into every set not changed on its own (DOM), "Same kg for all" switches back
// f) Own workout: per-set fields, main weight follows, `ws` + w = heaviest; "a past entry raises, never lowers" holds
// g) the edit dialog shows the set weights
// h) cleanImport drops a faulty `ws` (wrong length, out of range, no numbers) and keeps the entry; backup old ↔ new
// i) layout: without the link the input row holds exactly the kg field and the set fields; 390 px has no overflow
//    with and without per-set fields (Playwright)
// Mutations listed at the end must each turn their section red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-11-23';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const FILE=path.resolve(__dirname,'../.build/index.html');
const HTML0=fs.readFileSync(FILE,'utf8').replace(/<link[^>]*>/g,'');
const P=[];const issue=m=>P.push(m);const rep=[];const TD='2026-11-23';const KG='Machine chest fly',BAR='Barbell deadlift';
function boot(html){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=function(){};
  w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);const k=w.__kz,D=k.D();
  Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',logs:[],ex:{},pr:{},start:'2026-09-21',fav:[KG,BAR],never:[],kickDays:[],focus:'bal',emph:'balanced',theme:'plain'});
  Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(TD);return {w,k,d:w.document,D};}
const btn=(d,a,f)=>[...d.querySelectorAll('[data-a="'+a+'"]')].find(f||(()=>true));
const ch=(w,e)=>e.dispatchEvent(new w.Event('change',{bubbles:true}));
function find(k,name){for(const id of ['KA','KB','KC']){const s=k.S(id,k.ctx(TD));let r=null;s.blocks.forEach((b,bi)=>b.items.forEach((it,ii)=>{const v=k.curVar(it,'g');if(!r&&!it.gone&&v>=0&&it.opts[v].n===name)r={it,b,v,sid:id,id:id+'-'+(b.bi!=null?b.bi:bi)+'-'+ii};}));if(r)return r;}return null;}
/* one logged session of the item; inp = the day progress of the item */
function train(html,name,inp,pv){const z=boot(html),{k,D}=z;const x=find(k,name);if(!x)return {err:'no '+name+' in KA/KB/KC'};const key=x.it.k+'#'+x.v;
  D.ex[key]=pv||{r:6,w:40,d:'2026-11-16',hold:false,n:name,s:[6,6,6]};const dy=k.day();dy.pick=x.sid;dy.inp[x.id]=JSON.parse(JSON.stringify(inp));dy.done[x.id]=1;dy.fin={rpe:6};k.saveTrain();
  const l=D.logs[D.logs.length-1];return {z,x,key,l,ex:D.ex[key],pr:D.pr[key],bar:D.bar&&D.bar[name],D};}
function run(html){const bad=[];
  // a) without the link = link on with every set at the main weight
  {const r0=train(html,KG,{s:['8','8','8'],w:'50'}),r1=train(html,KG,{s:['8','8','8'],w:'50',pw:1,ws:['','','']}),r2=train(html,KG,{s:['8','8','8'],w:'50',pw:1,ws:['50','','50']});
   if(r0.err)return ['a: '+r0.err];
   const j=r=>JSON.stringify([r.l,r.ex,r.pr]);if(j(r0)!==j(r1))bad.push('a: link on with unchanged sets saves differently');if(j(r0)!==j(r2))bad.push('a: sets typed at the main weight save differently');
   if('ws' in r0.l||'ws' in r1.l)bad.push('a: ws stored without mixed weights');if(r0.ex.w!==50||JSON.stringify(r0.ex.s)!=='[8,8,8]')bad.push('a: stored '+JSON.stringify(r0.ex));
   const cd=r0.z.k.cleanImport(JSON.parse(r0.z.k.bkJSON()));const di=cd.days&&cd.days[TD]&&cd.days[TD].inp&&cd.days[TD].inp[r0.x.id];if(di&&('pw' in di||'ws' in di||'wa' in di))bad.push('a: day progress carries a per-set field without the link');}
  // b) equal / mixed
  {const e=train(html,KG,{s:['8','8','8'],w:'40',pw:1,ws:['45','45','45']});if('ws' in e.l)bad.push('b: equal weights stored ws');if(e.ex.w!==45||e.l.ex[e.key][1]!==45)bad.push('b: equal 45 gave w '+e.ex.w);
   const m=train(html,KG,{s:['8','8','6'],w:'40',pw:1,ws:['','45','50']});const ws=m.l.ws&&m.l.ws[m.key];
   if(JSON.stringify(ws)!=='[40,45,50]')bad.push('b: ws '+JSON.stringify(ws)+' (expected [40,45,50])');if(JSON.stringify(m.l.exs[m.key])!=='[8,8,6]')bad.push('b: exs '+JSON.stringify(m.l.exs[m.key]));
   if(m.ex.w!==50||m.l.ex[m.key][1]!==50)bad.push('b: w = '+m.ex.w+' / log '+JSON.stringify(m.l.ex[m.key])+' (expected the heaviest 50)');
   if(!/40\/45\/50 kg/.test(m.l.sum))bad.push('b: Chronicle sum "'+m.l.sum+'"');
   const z=train(html,KG,{s:['8','8','0'],w:'40',pw:1,ws:['','45','60']});if(z.ex.w!==45)bad.push('b: a 0-rep set at 60 became the working weight ('+z.ex.w+')');
   const zd=m.z;zd.D.tab='verlauf';zd.k.render();const lg=[...zd.d.querySelectorAll('.log')].map(e=>e.textContent).join(' ');if(lg.indexOf('40/45/50 kg')<0)bad.push('b: Chronicle shows no "40/45/50 kg"');
   const pl=train(html,KG,{s:['8','8','8'],w:'50'});pl.z.D.tab='verlauf';pl.z.k.render();const lp=[...pl.z.d.querySelectorAll('.log')].map(e=>e.textContent).join(' ');if(lp.indexOf('50 kg × 8')<0||/\d\/\d+ kg/.test(lp))bad.push('b: Chronicle without mixed weights changed: '+lp.slice(0,120));}
  // c) progression, record, set band
  {const pv={r:6,w:50,d:'2026-11-16',hold:false,n:KG,s:[6,6,6],stall:0};const c=train(html,KG,{s:['8','8','4'],w:'50',pw:1,ws:['','','40']},pv);
   if(c.ex.r!==8||c.ex.stall!==0)bad.push('c: lighter back-off set counted for progression (r '+c.ex.r+', stall '+c.ex.stall+')');if(JSON.stringify(c.ex.s)!=='[8,8]')bad.push('c: stored sets '+JSON.stringify(c.ex.s)+' (expected the working sets [8,8])');
   const pt=c.x.it&&c.z.k.itPat(c.x.it,c.x.v);if(pt&&c.l.vs[pt]!==3)bad.push('c: set band counts '+c.l.vs[pt]+' sets (expected all 3)');
   const s2=train(html,KG,{s:['6','6','6'],w:'50',pw:1,ws:['','','40']},pv);if(s2.ex.stall!==1)bad.push('c: a real stall at the working weight not counted ('+s2.ex.stall+')');
   const r=train(html,KG,{s:['10','8','6'],w:'40',pw:1,ws:['','45','50']},{r:6,w:40,d:'2026-11-16',hold:false,n:KG,s:[6,6,6]});if(!r.pr||r.pr.w!==50||r.pr.r!==6)bad.push('c: record '+JSON.stringify(r.pr)+' (expected the best single set 6 × 50)');
   if(r.l.ex[r.key][0]!==6)bad.push('c: best set in the log '+JSON.stringify(r.l.ex[r.key]));}
  // d) bar lifts
  {const b=train(html,BAR,{s:['6','6','6'],bar:'20',add:'40',pw:1,wa:['','50','']},{r:6,w:60,d:'2026-11-16',hold:false,n:BAR,s:[6,6,6]});if(b.err)bad.push('d: '+b.err);
   else{const ws=b.l.ws&&b.l.ws[b.key];if(JSON.stringify(ws)!=='[60,70,60]')bad.push('d: bar ws '+JSON.stringify(ws)+' (expected totals [60,70,60])');if(b.ex.w!==70)bad.push('d: bar w '+b.ex.w);if(b.bar!==20)bad.push('d: shared bar '+b.bar);}}
  // e) DOM: link, prefill, main follows, switch back
  {const z=boot(html),{k,d,D,w}=z;const x=find(k,KG);const key=x.it.k+'#'+x.v;D.ex[key]={r:6,w:40,d:'2026-11-16',hold:false,n:KG,s:[6,6,6]};const dy=k.day();dy.pick=x.sid;D.tab='train';k.render();
   const l0=btn(d,'psw',b=>b.dataset.id===x.id);if(!l0||l0.textContent!=='kg per set')bad.push('e: no "kg per set" link');else{l0.click();
    let ps=[...d.querySelectorAll('[data-psw][data-id="'+x.id+'"]')];const tw=String(k.target(x.it,x.v).w);if(ps.length<2)bad.push('e: '+ps.length+' per-set fields');else{
     if(ps.some(e=>e.value!==tw))bad.push('e: per-set fields not prefilled with the main weight '+tw+': '+ps.map(e=>e.value));
     ps[1].value='45';ch(w,ps[1]);const wi=d.querySelector('[data-inp="w"][data-id="'+x.id+'"]');wi.value='42';ch(w,wi);ps=[...d.querySelectorAll('[data-psw][data-id="'+x.id+'"]')];
     if(ps[0].value!=='42'||ps[1].value!=='45')bad.push('e: after main 42 the sets read '+ps.map(e=>e.value)+' (expected 42 and the changed 45)');
     k.render();ps=[...d.querySelectorAll('[data-psw][data-id="'+x.id+'"]')];if(ps[0].value!=='42'||ps[1].value!=='45')bad.push('e: after render '+ps.map(e=>e.value));
     d.querySelectorAll('[data-set][data-id="'+x.id+'"]').forEach(e=>{e.value='8';});dy.inp[x.id].s=ps.map(()=> '8');dy.fin={rpe:6};dy.done[x.id]=1;
     const sv=JSON.parse(JSON.stringify(dy.inp[x.id]));k.saveTrain();const l=D.logs[D.logs.length-1],want=JSON.stringify(ps.map((e,i)=>i===1?45:42));if(!l.ws||JSON.stringify(l.ws[key])!==want)bad.push('e: saved ws '+JSON.stringify(l.ws&&l.ws[key])+' (expected '+want+')');
     const z2=boot(html);const x2=find(z2.k,KG);const dy2=z2.k.day();dy2.pick=x2.sid;dy2.inp[x2.id]=sv;z2.D.tab='train';z2.k.render();const b2=btn(z2.d,'psw',b=>b.dataset.id===x2.id);
     if(!b2||b2.textContent!=='Same kg for all')bad.push('e: no "Same kg for all"');else{b2.click();if(z2.d.querySelector('[data-psw][data-id="'+x2.id+'"]')||dy2.inp[x2.id].pw)bad.push('e: "Same kg for all" left per-set fields');}}}}
  // f) Own workout
  {const ow=(pv,main,set3,clickFollow)=>{const z=boot(html),{k,d,D,w}=z;if(pv){const c=k.favCatalog()[KG];D.ex[c.it.k+'#'+c.v]=pv;}D.tab='verlauf';k.render();btn(d,'owopen').click();btn(d,'owpick').click();btn(d,'owx',b=>b.dataset.n===KG).click();
      let wi=d.querySelector('[data-oww][data-owi="0"]');if(!wi)return {err:'no kg field'};wi.value=main;ch(w,wi);while(d.querySelectorAll('[data-ows][data-owi="0"]').length<3)btn(d,'owset').click();while(d.querySelectorAll('[data-ows][data-owi="0"]').length>3)btn(d,'owsetrm').click();
      const lk=btn(d,'owpw');if(!lk)return {err:'no "kg per set" link in Own workout'};lk.click();let ps=[...d.querySelectorAll('[data-owpw][data-owi="0"]')];if(ps.length!==3)return {err:ps.length+' per-set fields'};
      ps[2].value=set3;ch(w,ps[2]);let fol='';if(clickFollow){wi=d.querySelector('[data-oww][data-owi="0"]');wi.value='42';ch(w,wi);ps=[...d.querySelectorAll('[data-owpw][data-owi="0"]')];fol=ps.map(e=>e.value).join(',');}
      [...d.querySelectorAll('[data-ows][data-owi="0"]')].forEach((e,i)=>{e.value=['8','8','6'][i];});d.getElementById('ow_d').value=pv?'2026-11-20':TD;btn(d,'owrpe',b=>+b.dataset.v===6).click();btn(d,'owsave').click();
      const l=D.logs.filter(q=>q.id==='OW').pop(),c=k.favCatalog()[KG];return {l,ex:D.ex[c.it.k+'#'+c.v],key:c.it.k+'#'+c.v,fol};};
   let r=ow(null,'40','50',true);if(r.err)bad.push('f: '+r.err);else{if(r.fol!=='42,42,50')bad.push('f: main 42 did not follow into the unchanged sets: '+r.fol);
     const ws=r.l&&r.l.ws&&r.l.ws[r.key];if(JSON.stringify(ws)!=='[42,42,50]')bad.push('f: OW ws '+JSON.stringify(ws));if(!r.ex||r.ex.w!==50||r.ex.r!==6)bad.push('f: OW stored '+JSON.stringify(r.ex));}
   r=ow({r:10,w:50,d:'2026-11-10',hold:false,n:KG,s:[10,10,10],stall:0},'40','50');if(!r.err&&(r.ex.w!==50||r.ex.r!==10))bad.push('f: a past entry with fewer reps at 50 lowered the stored value: '+JSON.stringify(r.ex));
   r=ow({r:10,w:50,d:'2026-11-10',hold:false,n:KG,s:[10,10,10],stall:0},'40','55');if(!r.err&&(r.ex.w!==55||r.ex.r!==6))bad.push('f: a heavier past set did not raise: '+JSON.stringify(r.ex));}
  // g) edit dialog
  {const m=train(html,KG,{s:['8','8','6'],w:'40',pw:1,ws:['','45','50']});const {k,d,D}=m.z;D.tab='verlauf';D._edit=D.logs.length-1;k.render();const e=d.querySelector('.edit .psed');
   if(!e||e.textContent.indexOf('8 × 40 kg · 8 × 45 kg · 6 × 50 kg')<0)bad.push('g: edit dialog shows no set weights ('+(e?e.textContent:'none')+')');}
  // h) cleanImport, backup old ↔ new
  {const m=train(html,KG,{s:['8','8','6'],w:'40',pw:1,ws:['','45','50']});const {k}=m.z;const B=JSON.parse(k.bkJSON());const li=B.logs.length-1,key=m.key;
   const keep=k.cleanImport(JSON.parse(JSON.stringify(B)));if(JSON.stringify(keep.logs[li].ws)!==JSON.stringify(B.logs[li].ws))bad.push('h: a valid ws did not survive the round trip');
   [['wrong length',[40,45]],['out of range',[40,45,5000]],['no numbers',['40','45','50']],['negative',[40,-1,50]]].forEach(([n,v])=>{const b=JSON.parse(JSON.stringify(B));b.logs[li].ws={[key]:v};const c=k.cleanImport(b);const l=c.logs[li];
     if(!l)bad.push('h: '+n+' dropped the entry');else{if(l.ws)bad.push('h: cleanImport kept a ws with '+n);if(JSON.stringify(l.exs)!==JSON.stringify(B.logs[li].exs)||JSON.stringify(l.ex)!==JSON.stringify(B.logs[li].ex))bad.push('h: '+n+' changed the entry');}});
   const b2=JSON.parse(JSON.stringify(B));b2.logs[li].ws='x';if(k.cleanImport(b2).logs[li].ws)bad.push('h: a ws string survived');
   const old=html.replace(/\/\*A-090>\*\/[\s\S]*?\/\*<A-090\*\//g,'');if(old===html)bad.push('h: no A-090 markers in cleanImport');else{const zo=boot(old);const co=zo.k.cleanImport(JSON.parse(JSON.stringify(B)));const lo=co.logs[li];
     const ln=k.cleanImport(JSON.parse(JSON.stringify(B))).logs[li];delete ln.ws;if(!lo||'ws' in lo||JSON.stringify(lo)!==JSON.stringify(ln))bad.push('h: old build does not take the new backup cleanly');
     const ob=JSON.parse(JSON.stringify(B));delete ob.logs[li].ws;const cn=k.cleanImport(ob);if('ws' in cn.logs[li]||JSON.stringify(cn.logs[li])!==JSON.stringify(co.logs[li]))bad.push('h: new build reads an old backup differently');}}
  // i) layout structure without the link
  {const z=boot(html),{k,d,D}=z;const x=find(k,KG);const dy=k.day();dy.pick=x.sid;D.tab='train';k.render();const n=k.setsOf(x.it,x.b,k.ctx(TD),x.sid);
   const cb=d.getElementById('c'+x.id),ex=cb&&cb.closest('.ex'),ip=ex&&ex.querySelector('.inp');if(!ip)bad.push('i: no input row');else{
    const ins=ip.querySelectorAll('input');if(ins.length!==n+1||ip.querySelector('.psw,.psl,button'))bad.push('i: input row without the link holds '+ins.length+' inputs (expected '+(n+1)+') or extra elements');
    const pl=ex.querySelector('.psl');if(!pl||pl.querySelectorAll('input').length||pl.querySelectorAll('button').length!==1)bad.push('i: link line missing or not a single link');}}
  return bad;}
run(HTML0).forEach(issue);
const MUT=[
  ['ws always stored','var psMix=!!(psL&&psL.length&&!psSame(psL))','var psMix=!!(psL&&psL.length)','a'],
  ['w = first instead of heaviest set','if(r>0&&ws[i]>hi)hi=ws[i];','if(r>0&&hi<0)hi=ws[i];','b'],
  ['lighter set raises a stall','w=pwk.w;sets=pwk.ix.map(function(i){return sets[i];});','w=pwk.w;','c'],
  ['record from the average','if(sets.length) rec(it.k+"#"+v,Math.max.apply(null,sets),w,it.opts[v].n);','if(sets.length) rec(it.k+"#"+v,Math.max.apply(null,sets),psL?Math.round(psL.reduce(function(a,b){return a+b;},0)/psL.length*10)/10:w,it.opts[v].n);','c'],
  ['main weight overwrites a changed set','if(sv==null||sv==="")x.value=m;x.dataset.pv=m;});}','x.value=m;x.dataset.pv=m;});}','e'],
  ['cleanImport takes a wrong length','a.length!==o.exs[k].length','a.length<1','h'],
  ['layout changed without the link','pson=psk&&!!inp.pw','pson=psk','i'],
  ['bar: added read as total','return Math.round(Math.min(PSMAX,(b!==null&&b>=0?b:barW(it.opts[v].n))+a)*10)/10;','return Math.round(Math.min(PSMAX,a)*10)/10;','d'],
  ['Own workout ignores set weights','ws:x.pw&&wo?ws:null','ws:null','f'],
  ['edit dialog without set weights',"fitEdit(l)+psEdit(l)+","fitEdit(l)+",'g']];
MUT.forEach(([n,a,b,u])=>{const m=HTML0.split(a).join(b);if(m===HTML0){issue('mutation "'+n+'": code not found');return;}
  let r;try{r=run(m);}catch(e){r=['crash '+e.message];}if(!r.some(x=>x.startsWith(u+':')||x.startsWith('crash')))issue('mutation "'+n+'" stays green');else rep.push('mutation "'+n+'": red ('+u+')');});
(async()=>{
  // i) 390 px: no horizontal overflow, with and without per-set fields (Playwright)
  let chromium;try{({chromium}=require('playwright'));}catch(e){issue('i: playwright missing');}
  if(chromium){const b=await chromium.launch();try{const p=await b.newPage({viewport:{width:390,height:844}});await clock.page(p,CLK);const errs=[];p.on('pageerror',e=>errs.push(e.message));
    await p.goto('file://'+FILE);
    const res=await p.evaluate(([td,KG,BAR])=>{const k=window.__kz,D=k.D();Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',logs:[],start:'2026-09-21',fav:[KG,BAR],never:[],kickDays:[],focus:'bal',emph:'balanced',theme:'plain',tab:'train'});
      Object.keys(D.home).forEach(q=>D.home[q]=true);k.today(td);let pick=null;for(const id of ['KA','KB','KC']){const s=k.S(id,k.ctx(td));s.blocks.forEach((bl,bi)=>bl.items.forEach((it,ii)=>{const v=k.curVar(it,'g');if(!pick&&!it.gone&&v>=0&&it.opts[v].n===KG)pick={sid:id,id:id+'-'+(bl.bi!=null?bl.bi:bi)+'-'+ii};}));if(pick)break;}
      if(!pick)return {err:'no item'};const dy=k.day();dy.pick=pick.sid;k.render();document.querySelectorAll('details').forEach(x=>x.open=true);
      const ow=()=>Math.max(document.documentElement.scrollWidth,document.body.scrollWidth),box=()=>{const ip=document.getElementById('c'+pick.id).closest('.ex').querySelector('.inp');return [...ip.querySelectorAll('input[data-set]')].map(e=>{const r=e.getBoundingClientRect();return Math.round(r.left)+'/'+Math.round(r.width);}).join(' ');};
      const w0=ow(),b0=box();dy.inp[pick.id]={pw:1};k.render();document.querySelectorAll('details').forEach(x=>x.open=true);const w1=ow(),b1=box();return {w0,w1,b0,b1};},[TD,KG,BAR]);
    if(res.err)issue('i: '+res.err);else{if(res.w0>390||res.w1>390)issue('i: 390 px overflow (without '+res.w0+', with per-set fields '+res.w1+')');if(res.b0!==res.b1)issue('i: set fields move when per-set fields open: '+res.b0+' → '+res.b1);}
    errs.forEach(e=>issue('i: page error '+e));}finally{await b.close();}}
  rep.forEach(r=>console.log(r));
  console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
  process.exitCode=P.length?1:0;})();
