// @name test-clock-guard
// A-085, doctrine "Tests do not age" (Captain 01.12.2026): every test with a fixed test day sets k.today AND Date to that day.
// a) scan: every tests/t*.js with a date literal ('YYYY-MM-DD') or k.today(<something>) uses tests/clock.js – it requires it and
//    calls clock.jsdom(w,…) in EVERY JSDOM boot and clock.page(…) for EVERY Playwright page – or says
//    "// real clock on purpose: <reason>" (a reason is required)
// b) helper, JSDOM: on the test day after the first boot (k.today, new Date(), Date.now, header date) and after the second boot
//    from storage (reload): same clocks, and day progress of the day before survives load()'s 14-day cut
// c) helper, Playwright: test day before and after page.reload (k.today and Date in the page)
// Mutations that must turn it red: (a) t38 without the helper, (b) helper sets only k.today, not Date, (c) a new test with a fixed
// day without the helper, (d) helper does not act on the second boot; plus (e) one of several boots without the helper,
// (f) "real clock on purpose:" without a reason.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path'),os=require('os');
const clock=require('./clock'),CLK='2025-03-10';/* A-085: a test day far from the real date, so every real-clock read shows */
const R=path.resolve(__dirname,'..'),T=path.join(R,'tests');
const html=fs.readFileSync(path.join(R,'.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const P=[];const issue=m=>P.push(m);const rep=[];
const FIXED=/['"`]\d{4}-\d{2}-\d{2}/,TODAYC=/\.today\(\s*[^)\s]/;
/* a) the rule on one file's text → list of problems ([] = fine) */
function scan(name,src){
  const fixed=FIXED.test(src)||TODAYC.test(src);if(!fixed)return [];
  const why=src.match(/^\s*\/\/ real clock on purpose:(.*)$/m);if(why)return why[1].trim().length>=3?[]:[name+': "real clock on purpose" without a reason'];
  const bad=[];if(!/require\(['"]\.\/clock(\.js)?['"]\)/.test(src))return [name+': fixed test day without tests/clock.js (and without "// real clock on purpose: <reason>")'];
  const code=src.split('\n').filter(l=>!/^\s*["'`]/.test(l)&&!/^\s*\/\//.test(l)).join('\n');/* boots written inside strings (child-process code) do not count */
  const nb=(code.match(/\bTB\.(?:window|open)\(/g)||[]).length;/* A-102: tests/boot.js puts every window on the test day itself (and throws without one) */
  if(nb&&!/require\(['"]\.\/boot(\.js)?['"]\)/.test(src))bad.push(name+': uses TB.window/TB.open without requiring tests/boot.js');
  const nj=(code.match(/new JSDOM\(/g)||[]).length+nb,cj=(code.match(/\w\.jsdom\(/g)||[]).length+nb;
  const np=(code.match(/\.newPage\(/g)||[]).length+(code.match(/\bTB\.page\(/g)||[]).length,cp=(code.match(/\w\.page\(/g)||[]).length;
  if(nj+np===0)bad.push(name+': requires tests/clock.js but boots no window');
  if(cj<nj)bad.push(name+': '+nj+' JSDOM boot(s), only '+cj+' with clock.jsdom');
  if(cp<np)bad.push(name+': '+np+' Playwright page(s), only '+cp+' with clock.page');
  return bad;}
const files=fs.readdirSync(T).filter(f=>/^t\d+\.js$/.test(f)).sort((a,b)=>parseInt(a.slice(1))-parseInt(b.slice(1)));
let nFixed=0,nHelp=0,nReal=0;
files.forEach(f=>{const src=fs.readFileSync(path.join(T,f),'utf8');if(FIXED.test(src)||TODAYC.test(src)){nFixed++;if(/^\s*\/\/ real clock on purpose:/m.test(src))nReal++;else nHelp++;}scan(f,src).forEach(issue);});
rep.push('scan: '+files.length+' tests, '+nFixed+' with a fixed day ('+nHelp+' on the helper, '+nReal+' real clock on purpose)');
/* b) helper behaviour in JSDOM */
const addD=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function bootJ(C,ls){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;C.jsdom(w,CLK);w.scrollTo=()=>{};
  if(ls)w.localStorage.setItem('kz_app_v3',ls);w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz};}
function clocksOn(w,k,tag){const bad=[];if(k.today()!==CLK)bad.push(tag+': k.today '+k.today());
  if(ds(new w.Date())!==CLK)bad.push(tag+': new Date() '+ds(new w.Date()));if(ds(new w.Date(w.Date.now()))!==CLK)bad.push(tag+': Date.now '+ds(new w.Date(w.Date.now())));
  if(tag==='first boot'&&k.D().start!==CLK)bad.push(tag+': start day of a fresh state (TODAY at start) '+k.D().start);
  const sub=w.document.getElementById('subline'),st=sub?sub.textContent:'';/* before onboarding the header line greets instead of the date */
  if(k.D().onb&&!/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat) 10 Mar\b/.test(st))bad.push(tag+': header date "'+st+'"');
  return bad;}
function helperJ(C){const bad=[];
  const a=bootJ(C),D=a.k.D();bad.push(...clocksOn(a.w,a.k,'first boot'));Object.assign(D,{onb:true,seenFocus:true,seenFav:true,tab:'start'});a.k.render();
  const y=addD(CLK,-1),blank=()=>({done:{},inp:{},skip:{},pick:null,run:null,fin:{},noKick:false});D.days[y]=Object.assign(blank(),{add:['Cable kickbacks']});
  D.days[CLK]=Object.assign(blank(),{add:['Dumbbell curls']});a.w.localStorage.setItem('kz_app_v3',JSON.stringify(D));
  const b=bootJ(C,a.w.localStorage.getItem('kz_app_v3'));b.k.render();bad.push(...clocksOn(b.w,b.k,'second boot'));
  const dd=b.k.D().days||{};if(!dd[y]||!dd[y].add||dd[y].add[0]!=='Cable kickbacks')bad.push('second boot: day progress of '+y+' dropped by load()');
  if(!dd[CLK]||!dd[CLK].add)bad.push('second boot: day progress of the test day dropped');
  return bad;}
/* mutated copies of the helper (text changes on tests/clock.js, loaded from a temp file) */
const CSRC=fs.readFileSync(path.join(T,'clock.js'),'utf8');let mi=0;
function mutant(name,from,to){const src=typeof from==='function'?from(CSRC):CSRC.split(from).join(to);if(src===CSRC){issue('mutation '+name+': helper code not found');return null;}
  const f=path.join(os.tmpdir(),'kz-clock-mut-'+process.pid+'-'+(mi++)+'.js');fs.writeFileSync(f,src);try{return require(f);}finally{fs.unlinkSync(f);}}
function expectRed(name,res){if(res===null)return;if(!res.length)issue('mutation '+name+' stays green');else rep.push('mutation '+name+': red ('+res[0]+(res.length>1?' … '+res.length:'')+')');}
(async()=>{
/* b2) A-102: tests/boot.js starts every window on the test day, and refuses to start without one */
{const TB=require('./boot');
 ['undefined','"tomorrow"','"2026-13-45"'].forEach(x=>{let threw=false;try{x==='undefined'?TB.window(html):TB.window(html,JSON.parse(x));}catch(e){threw=true;}if(!threw)issue('boot.js: window with test day '+x+' does not throw');});
 const z=TB.open(html,CLK);clocksOn(z.w,z.k,'first boot').forEach(m=>issue('boot.js open: '+m));if(!Array.isArray(z.errs))issue('boot.js open: no error list');
 const y=TB.window(html,CLK,{ls:{kz_probe:'1'},siv:1,url:'https://y.test/'});if(y.localStorage.getItem('kz_probe')!=='1')issue('boot.js: ls option');if(typeof y.HTMLElement.prototype.scrollIntoView!=='function')issue('boot.js: siv option');
 const ds2=TB.mutate('abc','b','X');if(ds2!=='aXc'||TB.mutate('abc','q','X')!==null)issue('boot.js: mutate');}
try{helperJ(clock).forEach(issue);}catch(e){issue('helper JSDOM crashed: '+e.message);}
/* c) helper behaviour in Playwright (reload = second boot) */
async function helperP(C){const bad=[];let chromium;try{({chromium}=require('playwright'));}catch(e){return ['playwright missing'];}
  let b;try{b=await chromium.launch();}catch(e){return ['playwright: '+String(e.message).split('\n')[0]];}try{const errs=[];const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>errs.push(e.message));
    await require('./netguard')(p,errs);await C.page(p,CLK);await p.goto('file://'+path.join(R,'.build/index.html'));
    const look=async tag=>{const r=await p.evaluate(()=>{const z=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return {t:window.__kz.today(),d:z(new Date()),n:z(new Date(Date.now()))};});
      if(r.t!==CLK)bad.push(tag+': k.today '+r.t);if(r.d!==CLK||r.n!==CLK)bad.push(tag+': Date '+r.d+' / '+r.n);};
    await look('page');await p.evaluate(()=>{const D=window.__kz.D();D.onb=true;localStorage.setItem('kz_app_v3',JSON.stringify(D));});await p.reload();await p.waitForTimeout(100);await look('page after reload');
    errs.forEach(e=>bad.push('page: '+e));}finally{await b.close();}
  return bad;}
(await helperP(clock)).forEach(issue);
/* mutations */
const t38=fs.readFileSync(path.join(T,'t38.js'),'utf8');
const t38x=t38.replace(/clock\.jsdom\([^)]*\);/g,'').replace(/await clock\.page\([^)]*\);/g,'').replace(/const clock=require\('\.\/clock'\)/,'const NOclock=0').replace(/\bTB\.(window|open)\(/g,'new '+'JSDOM(');/* A-102: boots through tests/boot.js are clocked by the helper, so the mutation turns them into bare JSDOM boots */
if(t38x===t38)issue('mutation a: t38 has no helper call to remove');else expectRed('a (t38 without helper)',scan('t38.js',t38x));
const mb=mutant('b',s=>s.split('\n').filter(l=>!/\/\*@date\*\//.test(l)).join('\n'));
if(mb){let r=[];try{r=helperJ(mb);}catch(e){r=['crash '+e.message];}r=r.concat(await helperP(mb));expectRed('b (helper sets only k.today, not Date)',r);}
const NEWT="// @name fresh-order\nconst {JSDOM}=require('./domguard');\nfunction boot(){const dom=new JSDOM(html,{runScripts:'outside-only'});const w=dom.window;w.eval(js);return w.__kz;}\nconst k=boot();k.today('2026-12-24');\n";
expectRed('c (new test with a fixed day, no helper)',scan('t99.js',NEWT));
if(scan('t99.js',NEWT.replace("const w=dom.window;","const w=dom.window;clock.jsdom(w,'2026-12-24');").replace("require('./domguard');","require('./domguard');const clock=require('./clock');")).length)issue('scan: the same new test with the helper is flagged');
if(scan('t99.js','// real clock on purpose: checks the start date of a fresh install\n'+NEWT).length)issue('scan: "real clock on purpose: <reason>" is flagged');
const md=mutant('d',"function jsdom(w,td){check(td);install(w,td);return td;}","var once=false;function jsdom(w,td){check(td);if(once)return td;once=true;install(w,td);return td;}");
if(md){let r=[];try{r=helperJ(md);}catch(e){r=['crash '+e.message];}expectRed('d (helper does not act on the second boot)',r);}
const t51=fs.readFileSync(path.join(T,'t51.js'),'utf8'),k3=Math.max(t51.lastIndexOf('TB.window('),t51.lastIndexOf('TB.open('));
if(k3<0)issue('mutation e: t51 has no helper boot');else expectRed('e (one of three boots without the helper)',scan('t51.js',t51.slice(0,k3)+t51.slice(k3).replace(/^TB\.(window|open)\(/,'new '+'JSDOM(')));
expectRed('f (real clock on purpose without a reason)',scan('t99.js','// real clock on purpose:\n'+NEWT));
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exitCode=P.length?1:0;})();
