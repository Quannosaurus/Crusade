// @name naming-doctrine
// A-011: the app uses its own names. No terms from foreign programmes, brands or authors in sources or build;
// internal IDs stay, old backups load, honours and stats keep counting.
const {JSDOM}=require('./domguard');const fs=require('fs');const path=require('path');
const clock=require('./clock'),CLK='2026-11-16';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const R=p=>path.resolve(__dirname,'..',p);
const P=[];const issue=m=>P.push(m);
// Forbidden display terms (case-insensitive). Extend this list when the Captain bans another name.
// A-057 d: programme, brand and author names from fitness and running (whole words, case-insensitive). Research authors cited
// in source comments are citations, not display names, and are not listed.
const BAN=['venus','tabata','garmin','body battery',
  // programmes and protocols
  'crossfit','wod','starting strength','stronglifts','5/3/1','couch to 5k','c25k','p90x','insanity workout','les mills','bodypump','orangetheory','f45','freeletics','hyrox','spartan race','tough mudder','parkrun','convict conditioning','overcoming gravity','gymnastic bodies','recommended routine','madcow','gzclp','phul','phat','german volume training','maffetone','yasso','hansons',
  // brands, devices and apps
  'strava','zwift','fitbit','polar','suunto','coros','whoop','oura','peloton','apple watch','apple health','google fit','nike','adidas','asics','hoka','under armour','reebok','rogue','technogym','concept2','theragun','myfitnesspal','runna',
  // programme authors and coaches
  'wendler','rippetoe','galloway','higdon','pfitzinger','daniels','lydiard','athlean','nippard','israetel','renaissance periodization','thenx','barstarzz','calisthenicmovement','sommer',
  // A-065: old session names with letters and the old catch-all picker group (A-062 renamed them; no letter labels anywhere)
  'strength a','strength b','strength c','home strength a','home strength b','str a','str b','str c','from your plan','gym a','gym b'];
// A-065: the only place that still has to recognise the old titles is migTitles(). Its pattern is written with character classes
// ("Strength [ABC]", "Home strength(?: [AB])?"), so no banned literal appears there either and there is no allowlist: the ban
// holds for every byte of src/ and the build. t71 (b) proves that migTitles still recognises every old form.
const OLDN=['strength a','strength b','strength c','home strength a','home strength b','str a','str b','str c','from your plan','gym a','gym b'];
const BANRX=BAN.map(b=>[b,new RegExp('(^|[^a-z0-9])'+b.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'(?![a-z0-9])','i')]);
// The encrypted love notes are ciphertext and not display text: cut them out before scanning.
let enc='';try{enc=JSON.stringify(JSON.parse(fs.readFileSync(R('src/love.enc.json'),'utf8')));}catch(e){}
// A-065: every text file under src/ (themes, help texts, pictograms, icons as SVG …); binaries (fonts, PNG) are skipped.
const srcFiles=(function walk(d){return fs.readdirSync(R(d),{withFileTypes:true}).flatMap(e=>{const p=d+'/'+e.name;return e.isDirectory()?walk(p):(/\.(png|woff2?|ico|jpe?g|gif|webp)$/i.test(e.name)?[]:[p]);});})('src').sort();
require('./appsrc').files().concat(['src/head.html','src/pics.js']).forEach(f=>{if(srcFiles.indexOf(f)<0)issue('src scan misses '+f);});if(require('./appsrc').files().length<2)issue('src scan: the app parts are missing');
const files=srcFiles.concat(['index.html','app.js','app.css','sw.js','manifest.webmanifest','.build/index.html']);
files.forEach(f=>{if(!fs.existsSync(R(f))){issue('missing '+f);return;}let t=fs.readFileSync(R(f),'utf8');if(enc)t=t.split(enc).join('');
  BANRX.forEach(([b,rx])=>{const x=rx.exec(t);if(x){const m=x.index;issue(f+': forbidden term "'+b+'" near "'+t.slice(Math.max(0,m-30),m+30).replace(/\s+/g,' ')+'"');}});});
if(BAN.length<60)issue('ban list too short: '+BAN.length);
// A-084: one name per exercise. The old spellings are banned as stand-alone names (a string literal "Name" or "Name|req…"),
// case-sensitive, because the kept name differs only in case or one letter. migNames() writes them in character classes.
const OLDX=['Band Pull-Aparts','Diamond Push-Ups','Pike Push-Ups','Reverse Hyperextension','Band row','Single-leg glute bridges','Reverse Butterfly','Chin-Ups','Push-Ups','Hollow Body Hold'];
const OLDXRX=OLDX.map(b=>[b,new RegExp('"'+b.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')+'[|"]')]);
files.forEach(f=>{if(!fs.existsSync(R(f)))return;let t=fs.readFileSync(R(f),'utf8');OLDXRX.forEach(([b,rx])=>{if(rx.test(t))issue(f+': old exercise name "'+b+'" (A-084)');});});
{const src=require('./appsrc').text(),i=src.indexOf('var MIGN=');if(i<0)issue('A-084: MIGN missing');else{const body=src.slice(i,src.indexOf(';',i));if((body.match(/\[\/\^/g)||[]).length!==OLDX.length)issue('A-084: MIGN does not hold one pattern per old name');}}
OLDN.forEach(n=>{if(BAN.indexOf(n)<0)issue('A-065: old name missing in BAN: '+n);});
// A-065: migTitles keeps its recognition pattern without banned literals (character classes), and stays the only old-name matcher
{const src=require('./appsrc').text(),i=src.indexOf('function migTitles');if(i<0)issue('migTitles missing');
  else{const body=src.slice(i,src.indexOf('\nfunction ',i+10));if(!/Strength \[ABC\]/.test(body)||!/Home strength\(\?: \[AB\]\)\?/.test(body))issue('migTitles pattern changed – keep it in character classes');}}
// CLAUDE.md carries the naming glossary and the rule
const cm=fs.readFileSync(R('CLAUDE.md'),'utf8');if(!/## Naming/.test(cm))issue('CLAUDE.md: Naming glossary missing');
// Old backup: abs sessions, CH sessions, templar theme. Must load unchanged and keep counting.
const html=fs.readFileSync(R('.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
function boot(pre){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};const errs=[];
  w.addEventListener('error',e=>errs.push(e.message));if(pre)w.localStorage.setItem('kz_app_v3',JSON.stringify(pre));
  w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz,d:w.document,errs};}
const addD=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
const a=boot();const B=JSON.parse(JSON.stringify(a.k.D()));
B.onb=true;B.theme='templar';B.start='2026-08-03';B.logs=[];
for(let i=0;i<26;i++)B.logs.push({d:addD('2026-08-03',i*3),id:i%2?'KA':'KB',t:i%2?'KA':'KB',rpe:6,abs:1});
for(let i=0;i<3;i++)B.logs.push({d:addD('2026-08-04',i*14),id:'CH',t:'CH',rpe:7});
const txt=JSON.stringify(B);
const b=boot();b.k.restore(txt,'start');const D=b.k.D();
if(D.logs.length!==B.logs.length)issue('backup: '+D.logs.length+' of '+B.logs.length+' entries loaded');
if(D.logs.filter(l=>l.abs).length!==26)issue('backup: abs flags lost');
if(D.logs.filter(l=>l.id==='CH').length!==3)issue('backup: CH entries lost');
let z=b.k.honours().find(h=>h.k==='zealot');
if(!z)issue('honour zealot (ID) missing');else{if(!z.got)issue('honour zealot not earned with 26 abs sessions');if(z.n!=='Zealot of the Blitz')issue('templar zealot name: '+z.n);}
b.k.today('2026-11-16');D.tab='stand';b.k.render();/* A-029 U10: stats live on Status */let t=b.d.getElementById('app').textContent;
if(!/Core Blitz/.test(t))issue('stats: Core Blitz row missing');if(!/Legs &amp; full body \/ Skill Trial|Legs & full body \/ Skill Trial/.test(t))issue('stats: Skill Trial row missing');
if(!/Zealot of the Blitz/.test(t))issue('honours: themed name not shown');
D.tab='start';b.k.render();t=b.d.getElementById('app').textContent;if(/Venus|Tabata/i.test(t))issue('start page: old term');
if(b.k.NAMES.CH!=='Skill Trial')issue('NAMES.CH: '+b.k.NAMES.CH);
D.tab='mehr';b.k.render();t=b.d.getElementById('app').textContent;D.tab='stand';b.k.render();t+=b.d.getElementById('app').textContent;if(!/Blocks of 6 training weeks/.test(t))issue("settings: cycle text (A-042: blocks with four accents)");if(!/Watch import/.test(t))issue('settings: watch import section');
// Plain theme: no Warhammer word in the honour name
D.theme='plain';z=b.k.honours().find(h=>h.k==='zealot');if(!z||/zealot/i.test(z.n))issue('plain zealot name: '+(z&&z.n));
// A-057 d: Plain keeps free of Warhammer words on every page (the theme chooser lists the other themes by name and is left out)
{const WH=/\b(emperor|imperator|imperium|crusade\w*|templars?|xenos|heretic\w*|heresy|astartes|chapter|sanguin\w*|slaanesh|nurgle|warp|battle-brothers?|litany|zealots?|purge|relics?|reliquary|throne|chaos|daemons?|servitors?|warhammer|vows?|oaths?|holy|sacred|blessed)\b/gi;
  const c=boot(),E=c.k.D();Object.assign(E,{onb:true,theme:'plain',seenFocus:true,favP:true,start:'2026-09-01'});for(let i=0;i<30;i++)E.logs.push({d:addD('2026-10-01',i),id:['KA','KB','KC','RE'][i%4],t:'x',rpe:6,km:5,min:60});c.k.today('2026-11-02');
  const hits=new Set();['start','train','run','stand','verlauf','mehr','favs','morgen','kick','other'].forEach(tab=>{E.tab=tab;if(tab==='train')c.k.day().pick='KA';c.k.render();
    const root=c.d.body.cloneNode(true);root.querySelectorAll('script,style,[data-a=theme]').forEach(e=>e.remove());(root.textContent.match(WH)||[]).forEach(x=>hits.add(tab+': '+x));});
  if(hits.size)issue('Plain shows Warhammer words: '+[...hits].slice(0,8).join(', '));if(c.errs.length)issue('JS errors (Plain scan): '+c.errs.join('; '));}
// Training: the ab block shows the own name and explains the rhythm
D.theme='templar';let blk=null;for(let i=0;i<14&&!blk;i++){b.k.today(addD('2026-11-16',i));D.tab='train';D.days={};b.k.render();blk=b.d.querySelector('[data-blk=abs]');}
if(!blk)issue('no ab block found in 14 days');else{const s=blk.textContent;if(!/Core Blitz/.test(s))issue('ab block name: '+s.slice(0,80));if(!/20 s work, 10 s rest/.test(s))issue('ab block lacks rhythm explanation');}
[a,b].forEach(x=>{if(x.errs.length)issue('JS errors: '+x.errs.join('; '));});
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(p=>console.log(' - '+p));process.exit(0);
