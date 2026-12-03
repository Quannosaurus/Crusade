// @name test-net
// A-057: the parts of the test net that belong to no other test. e) I-44 one fixed Chromium: Playwright pinned to an exact
// version (package.json and lock agree), tests/run.sh and tests/longterm.sh load tests/browser.js and report the browser
// once, the fallback to an installed Chrome only takes effect when the pinned build is missing and passes its path, CLAUDE.md
// names the version and both ways. Wiring of the new check stones: t49 marks the A-057 stones (wkh, mix) sharp, t42 measures
// the band per accent block with the N-6 floor, t24 holds a ban list of sensible length and scans Plain, t48 checks the rank
// line in the extreme case in every theme.
const fs=require('fs'),path=require('path');const R=p=>path.resolve(__dirname,'..',p);const rd=p=>fs.readFileSync(R(p),'utf8');
const P=[];const issue=m=>P.push(m);const rep=[];
// e) exact pin
const pkg=JSON.parse(rd('package.json')),lock=JSON.parse(rd('package-lock.json'));const pin=(pkg.devDependencies||{}).playwright||'';
if(!/^\d+\.\d+\.\d+$/.test(pin))issue('playwright not pinned to an exact version: "'+pin+'"');
const lk=((lock.packages||{})['node_modules/playwright']||{}).version,lr=(((lock.packages||{})['']||{}).devDependencies||{}).playwright;
if(lk!==pin)issue('package-lock playwright '+lk+' ≠ package.json '+pin);if(lr!==pin)issue('package-lock root spec '+lr+' ≠ '+pin);
let inst='';try{inst=require('playwright/package.json').version;}catch(e){}if(inst&&inst!==pin)issue('installed playwright '+inst+' ≠ pin '+pin+' (run npm ci)');
rep.push('playwright pin '+pin+', installed '+(inst||'–'));
// runners load the launcher and report once
['tests/run.sh','tests/longterm.sh'].forEach(f=>{const t=rd(f);if(!/NODE_OPTIONS="--require [^"]*tests\/browser\.js/.test(t))issue(f+' does not load tests/browser.js');if(!/browser\.js'\)\.report\(\)/.test(t))issue(f+' does not report the browser');
  const iB=t.indexOf('browser.js'),iL=t.search(/\bpool_run "/);if(iL>=0&&iB>iL)issue(f+': browser set up after the test loop starts');});
// launcher: pinned first, fallback only when the pinned build is missing, with its path
{const pw=require('playwright'),C=pw.chromium,orig=C.launch;const B=require('./browser.js');
  if(C.launch===orig&&!/executablePath/.test(String(C.launch)))issue('browser.js does not wrap chromium.launch');
  let seen=null;const inner=C.launch;
  // stub the real launch underneath: reload browser.js against a fake chromium
  const fake={executablePath:()=>'/nonexistent/chrome-for-testing',launch:o=>{seen=o;return Promise.resolve('ok');}};
  const Mod=require('module'),key=require.resolve('./browser.js'),pkey=require.resolve('playwright');const savedP=require.cache[pkey],savedB=require.cache[key];
  require.cache[pkey]={id:pkey,filename:pkey,loaded:true,exports:{chromium:fake}};delete require.cache[key];process.env.KZ_QUIET='1';
  const F=require('./browser.js');fake.launch({headless:true});const fb=F.fallback();
  if(fb){if(!seen||seen.executablePath!==fb)issue('pinned build missing: the fallback path is not passed ('+JSON.stringify(seen)+')');}else rep.push('no installed Chrome on this machine (fallback not testable)');
  seen=null;fake.executablePath=()=>process.execPath;/* an existing file stands for the pinned build */fake.launch({});if(seen&&seen.executablePath)issue('pinned build present but the fallback still takes over');
  seen=null;fake.executablePath=()=>'/nonexistent';fake.launch({executablePath:'/own/chrome'});if(!seen||seen.executablePath!=='/own/chrome')issue('an explicit executablePath is overridden');
  require.cache[pkey]=savedP;if(savedB)require.cache[key]=savedB;else delete require.cache[key];
  rep.push('pinned build '+(B.pinned()?'installed':'missing')+' · fallback '+(fb||'none'));}
// CLAUDE.md documents version and ways
{const cm=rd('CLAUDE.md');if(!cm.includes('Playwright '+pin))issue('CLAUDE.md does not name Playwright '+pin);if(!/tests\/browser\.js/.test(cm))issue('CLAUDE.md does not name tests/browser.js');
  if(!/npx playwright install chromium/.test(cm))issue('CLAUDE.md lacks the install way');if(!/offline|installed Chrome/i.test(cm))issue('CLAUDE.md lacks the offline fallback way');}
// wiring of the new stones
{const t49=rd('tests/t49.js');if(!/ACTIVE=\[[^\]]*'A-057'/.test(t49))issue('t49: A-057 stones not active');['wkh','mix'].forEach(x=>{if(!new RegExp(x+":'A-057'").test(t49))issue('t49: stone '+x+' not mapped to A-057');});
  if(!/hold\.sk=/.test(t49))issue('t49 mixed course without skill hold');if(!/pauseEnd\(/.test(t49))issue('t49 pause does not end like the app (pauseEnd)');
  const t42=rd('tests/t42.js');if(!/accOf\(/.test(t42)||!/Math\.ceil\(lo\*2\/3\)/.test(t42))issue('t42 does not measure the band per accent block with the ⅔ floor');
  const t24=rd('tests/t24.js'),m=t24.match(/const BAN=\[([\s\S]*?)\];/);const n=m?(m[1].match(/'[^']+'/g)||[]).length:0;if(n<60)issue('t24 ban list '+n+' terms (< 60)');rep.push('t24 ban list '+n+' terms');
  if(!/theme:'plain'/.test(t24))issue('t24 does not scan the Plain theme');
  const t48=rd('tests/t48.js');if(!/400/.test(t48)||!/THEMES/.test(t48)||!/rankline/.test(t48))issue('t48 lacks the extreme rank line check');}
// A-108: the runners run tests side by side (tests/pool.sh). Static wiring, the lists both scripts run (their --list mode,
// read from the script text, so a mutant needs no file), and the pool itself in a scratch folder with stand-in tests:
// output in number order whatever the finish order, the time on every result line, JOBS / -j1, the solo test alone,
// an own TMPDIR per test, a failing test in the summary. Each mutation of a pool or runner text must be seen (else red).
{const cp=require('child_process'),os=require('os');const LONG=['49','99','100'];
  const run=rd('tests/run.sh'),lt=rd('tests/longterm.sh'),pool=rd('tests/pool.sh');
  [['tests/run.sh',run],['tests/longterm.sh',lt]].forEach(([f,t])=>{if(!/^\. tests\/pool\.sh$/m.test(t))issue(f+' does not load tests/pool.sh');
    if(!/pool_jobs "\$J"; J=\$POOL_J/.test(t))issue(f+' does not take the JOBS rule (pool_jobs)');if(!/-j\*\) J=\$\{1#-j\}/.test(t))issue(f+' does not read -jN');
    const iB=t.indexOf('browser.js'),iP=t.indexOf('pool_run "');if(iP<0)issue(f+' does not start the pool');else if(iB>iP)issue(f+': browser set up after the pool starts');});
  if(!/timeout 300 node/.test(run))issue('run.sh lost the 300 s limit per test');if(!/pool_run "\$ids" "61"/.test(run))issue('run.sh does not run t61 (rebuilds the build) alone');
  if(!/\bJOBS\b/.test(pool)||!/-gt 6/.test(pool)||!/-lt 1/.test(pool))issue('pool.sh lacks the JOBS rule 1 … 6');
  // the lists: --list prints what a script would run
  const files=fs.readdirSync(__dirname).filter(f=>/^t\d+\.js$/.test(f)).map(f=>f.slice(1,-3));
  const isLong=n=>/^\/\/ @longrun/.test(fs.readFileSync(path.join(__dirname,'t'+n+'.js'),'utf8').split('\n')[1]||'');
  const want={long:files.filter(isLong).sort((a,b)=>a-b),norm:files.filter(n=>!isLong(n)).sort((a,b)=>a-b)};
  LONG.forEach(n=>{if(!want.long.includes(n))issue('t'+n+' lacks "// @longrun" in line 2');});
  const list=(txt,name)=>{const r=cp.spawnSync('sh',['-c',txt,name,'--list'],{cwd:R(''),encoding:'utf8',timeout:20000});return (r.stdout||'').trim().split(/\s+/).filter(Boolean);};
  const lists=(rt,ltt)=>{const o=[];const a=list(rt,'tests/run.sh'),b=list(ltt,'tests/longterm.sh');
    if(a.join(' ')!==want.norm.join(' '))o.push('run.sh --list ≠ every test without @longrun in number order ('+a.length+' vs '+want.norm.length+')');
    if(b.join(' ')!==want.long.join(' '))o.push('longterm.sh --list "'+b.join(' ')+'" ≠ every @longrun test "'+want.long.join(' ')+'"');
    if(a.some(n=>LONG.includes(n)))o.push('run.sh runs a long run');return o;};
  lists(run,lt).forEach(issue);rep.push('run.sh '+want.norm.length+' tests · longterm.sh t'+want.long.join(', t'));
  // the pool in a scratch folder: stand-in tests t1 t2 t3 t5 (normal) and t4 (@longrun); .build/test-times makes 5 3 2 1 the launch order
  const poolCheck=src=>{const o=[];const D=fs.mkdtempSync(path.join(os.tmpdir(),'t67-pool-'));
    try{fs.mkdirSync(D+'/tests');fs.mkdirSync(D+'/.build');fs.writeFileSync(D+'/tests/pool.sh',src);
      [1,2,3,4,5].forEach(n=>fs.writeFileSync(D+'/tests/t'+n+'.js','// @name s'+n+'\n'+(n===4?'// @longrun\n':'')));
      const sh=(body,env)=>cp.spawnSync('sh',['-c',body],{cwd:D,encoding:'utf8',timeout:60000,env:Object.assign({},process.env,{TMPDIR:D,JOBS:''},env||{})});
      const ONE='LK='+D+'/lk; mkdir -p $LK; one() { echo $1 >> $LK/start; mkdir $LK/run.$1; ls $LK | grep -c "^run" >> $LK/conc; echo "$1 $TMPDIR" >> $LK/tmp; [ -d "$TMPDIR" ] || echo "$1" >> $LK/notmp;'+
        ' case $1 in 1) sleep 1.5;; 2) sleep 1.2;; 3) sleep 0.9;; *) sleep 0.3;; esac; rmdir $LK/run.$1; [ "$1" = "${FAILID:-x}" ] && { echo "FAIL $(pool_id $1) s$1 – broken"; return 1; }; echo "PASS $(pool_id $1) s$1"; }; ';
      const lk=f=>{try{return fs.readFileSync(D+'/lk/'+f,'utf8').trim().split('\n').filter(Boolean);}catch(e){return [];}};
      const go=(ids,solo,j,env)=>{fs.rmSync(D+'/lk',{recursive:true,force:true});fs.writeFileSync(D+'/.build/test-times','1 1\n2 2\n3 3\n5 5\n');const r=sh('. tests/pool.sh; '+ONE+'pool_run "'+ids+'" "'+solo+'" '+j,env);
        const lines=(r.stdout||'').trim().split('\n');return {r,lines,res:lines.slice(0,-1),sum:lines[lines.length-1],start:lk('start'),conc:lk('conc').map(Number),tmp:lk('tmp'),notmp:lk('notmp')};};
      const lj=sh('. tests/pool.sh; pool_list normal | tr "\\n" " "; echo; pool_list longrun');const [ln,ll]=(lj.stdout||'').split('\n');
      if((ln||'').trim()!=='1 2 3 5'||(ll||'').trim()!=='4')o.push('pool_list: normal "'+(ln||'').trim()+'", longrun "'+(ll||'').trim()+'"');
      const jb=(a,env)=>(sh('. tests/pool.sh; pool_jobs '+a+'; echo "$POOL_J"',env).stdout||'').trim();
      if(jb('',{JOBS:'9'})!=='6')o.push('JOBS=9 gives '+jb('',{JOBS:'9'})+', not 6');if(jb('',{JOBS:'4'})!=='4')o.push('JOBS=4 gives '+jb('',{JOBS:'4'}));
      if(jb('',{JOBS:'0'})!=='1')o.push('JOBS=0 gives '+jb('',{JOBS:'0'})+', not 1');if(jb('1',{JOBS:'5'})!=='1')o.push('-j1 does not beat JOBS');
      const au=+jb('');if(!(au>=1&&au<=6))o.push('automatic JOBS '+au+' outside 1 … 6');
      // parallel: 3 at once, printed in number order with times, own TMPDIR each
      const p=go('1 2 3 5','',3);const ord=p.res.map(l=>l.split(' ')[1]).join(' ');
      if(ord!=='t01 t02 t03 t05')o.push('parallel output not in number order: '+ord);
      if(p.start.slice(0,3).sort().join(' ')!=='2 3 5'||p.start[3]!=='1')o.push('launch order not longest first: '+p.start.join(' '));
      if(!p.res.every(l=>/^PASS t\d\d s\d · \d+ s$/.test(l)))o.push('result line without its time: '+p.res.find(l=>!/ · \d+ s$/.test(l)));
      if(p.sum!=='4 passed, 0 failed (0)'||p.r.status!==0)o.push('parallel summary "'+p.sum+'", exit '+p.r.status);
      const tt=fs.readFileSync(D+'/.build/test-times','utf8').trim().split('\n');if(tt.length!==4||!tt.every(l=>/^[1235] \d+$/.test(l))||!/^1 [1-9]/.test(tt[0]))o.push('measured times not kept in .build/test-times: '+tt.join(' | '));
      const mx=Math.max(0,...p.conc);if(mx<2||mx>3)o.push('JOBS 3 ran '+mx+' at once');
      const td=p.tmp.map(l=>l.split(' ')[1]);if(new Set(td).size!==4||td.some(t=>!/kz-pool/.test(t)||t===D))o.push('no own TMPDIR per test: '+td.join(' '));if(p.notmp.length)o.push('TMPDIR missing for t'+p.notmp.join(', t'));
      if(td.some(t=>fs.existsSync(t)))o.push('a test TMPDIR is left behind');
      // one after another: 1 job, number order, never two at once
      const s=go('1 2 3 5','',1);if(s.start.join(' ')!=='1 2 3 5'||Math.max(0,...s.conc)!==1)o.push('-j1 not one after another in number order: start '+s.start.join(' ')+', at once '+Math.max(0,...s.conc));
      if(s.res.map(l=>l.split(' ')[1]).join(' ')!=='t01 t02 t03 t05'||s.sum!=='4 passed, 0 failed (0)')o.push('-j1 output "'+s.lines.join(' | ')+'"');
      // the solo test runs alone, after the others
      const so=go('1 2 3 5','2',3);if(so.start[so.start.length-1]!=='2'||so.conc[so.start.length-1]!==1)o.push('solo test not alone at the end: start '+so.start.join(' ')+', at once '+so.conc.join(' '));
      if(so.res.map(l=>l.split(' ')[1]).join(' ')!=='t01 t02 t03 t05')o.push('solo run output not in number order');
      // a failing test: its line with the reason, the count, exit ≠ 0
      const f=go('1 2 3 5','',3,{FAILID:'3'});if(!f.res.some(l=>/^FAIL t03 s3 – broken · \d+ s$/.test(l))||f.sum!=='3 passed, 1 failed (1)'||f.r.status===0)o.push('failing test not reported: "'+f.lines.join(' | ')+'", exit '+f.r.status);
    }finally{fs.rmSync(D,{recursive:true,force:true});}return o;};
  const pc=poolCheck(pool);pc.forEach(m=>issue('pool: '+m));
  // mutations: each must be seen
  const MUT=[['pool prints in launch order (ignores the sorting)',()=>[poolCheck(pool.replace('for n in $ids; do\n    while','for n in $ord; do\n    while'))]],
    ['pool ignores JOBS',()=>[poolCheck(pool.replace('j=${1:-${JOBS:-}}','j=${1:-}'))]],
    ['pool without a job limit',()=>[poolCheck(pool.replace('read -r _ <&3;',':;'))]],
    ['pool runs -j1 longest first',()=>[poolCheck(pool.replace('if [ "$jobs" -le 1 ]; then','if false; then'))]],
    ['pool without own TMPDIR',()=>[poolCheck(pool.replace('export TMPDIR="$d"','true'))]],
    ['longterm.sh leaves t99 out',()=>[lists(run,lt.replace('$(pool_list longrun)',"$(pool_list longrun | grep -v '^99$')"))]],
    ['run.sh runs the long runs too',()=>[lists(run.replace('$(pool_list normal)','$(pool_list normal; pool_list longrun)'),lt)]]];
  let seen=0;MUT.forEach(([nm,f])=>{let ok=false;try{const r=f();ok=r.some(x=>x.length>0);}catch(e){ok=true;}
    if(ok)seen++;else issue('mutation not seen: '+nm);});
  rep.push('pool: '+(pc.length?pc.length+' finding(s)':'order, times, JOBS, -j1, solo, TMPDIR, failure ok')+' · mutations seen '+seen+'/'+MUT.length);}
rep.forEach(r=>console.log('  '+r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
