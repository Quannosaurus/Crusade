// @name content-round
// A-056: a) handstand ladder past stage 3 (N-11): stage 4 from a 10 s free hold, stage 5 from 3 × 20 s free; kick-up
// practice, wrist balance drills, line hold, shape changes; past the top open targets (+seconds, no freeze, no "harder
// form"), never an easier form as the next step; sources in docs/longterm-concept.md; wrist/shoulder pain filters the new
// forms. b) A-112: no run plateau (no check, no line, no measure). c) A-112: the ⅔ band floor
// of the accent blocks (N-6) is retired; the floor is the lower band limit.
const TB=require('./boot');const fs=require('fs'),path=require('path');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const html=TB.html();
const doc=fs.readFileSync(path.resolve(__dirname,'../docs/longterm-concept.md'),'utf8');
const addD=(s,n)=>{const d=new Date(s+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(){const w=TB.window(html,CLK);TB.run(w,html);return {w,k:w.__kz,d:w.document};}
function base(k,o){const D=k.D();Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',focus:'bal',emph:'bal',kickDays:[],logs:[],start:'2026-01-05',short:false,goal:null,fav:[],never:[],pr:{},theme:'templar',startP:'s1',hold:{str:false,run:false,sk:false}},o||{});D.days={};D.pain={w:false,s:false,e:false,k:false,b:false,a:false,h:false};return D;}
// a) handstand ladder
{const {k,d}=boot();const D=base(k,{});D.skills=Object.assign({},D.skills,{hs:true});const names=b=>b.items.map(it=>it.opts.map(o=>o.n).join('/'));
  const st=(hsw,hsf)=>{D.profile.hsw=hsw;D.profile.hsf=hsf;return k.hsStage();};
  [[20,0,1],[50,0,2],[50,6,3],[50,9,3],[50,10,4],[60,20,4],[60,33,4],[60,34,5],[60,200,5]].forEach(([w,f,e])=>{const s=st(w,f);if(s!==e)issue('stage for hsw '+w+' / hsf '+f+': '+s+' (expected '+e+')');});
  st(60,12);const b4=k.HSB(true),n4=names(b4).join(' | ');
  ['Kick-ups to a free hold','Toe Pulls','Heel Pulls','Freestanding handstand: hold','line hold'].forEach(x=>{if(!n4.includes(x))issue('stage 4 lacks '+x+': '+n4);});
  const hf=b4.items.filter(it=>it.iso==='hsf')[0];if(!hf)issue('stage 4 has no free hold');else if(hf.opts.some(o=>/frog|substitute|wall/i.test(o.n)))issue('stage 4 free hold offers an easier form: '+hf.opts.map(o=>o.n).join(', '));
  st(60,40);const n5=names(k.HSB(false)).join(' | ');if(!/shape changes/.test(n5))issue('stage 5 lacks shape changes: '+n5);if(/line hold/.test(n5))issue('line hold in the short block');
  rep.push('stage 4: '+n4);
  // open targets past the top: always rising, never lev 1, never an easier form from 10 s on
  let prev=0;for(let m=34;m<=240;m+=6){const q=k.isoQ('hsf',m);if(q.lev>0)issue('hsf '+m+' s: "harder form" at the top');if(!(q.open>=2))issue('hsf '+m+' s: no open goal');if(q.h<prev)issue('hsf target falls at '+m+' s');prev=q.h;}
  for(let m=10;m<34;m++){const q=k.isoQ('hsf',m);if(q.lev<0)issue('hsf '+m+' s points to an easier form');}
  if(k.isoQ('hsw',40).lev!==1)issue('hsw lost its harder form at 3 × 20 s');
  // logging the top keeps raising the max (no freeze, past the old 120 s cap)
  st(60,110);let ok=0;
  for(let i=0;i<8;i++){const dy=k.day();Object.assign(dy,{pick:'SK',done:{},inp:{}});const c=k.ctx(k.today());const s=k.S('SK',c);let found=false;s.blocks.forEach((b,bi)=>{const bix=b.bi!=null?b.bi:bi;b.items.forEach((it,ii)=>{if(it.iso!=='hsf')return;found=true;const q=k.isoQ('hsf',D.profile.hsf);const key='SK-'+bix+'-'+ii;dy.done[key]=true;dy.inp[key]={s:Array(q.n).fill(String(q.h+1))};});});
    if(!found){issue('no free handstand hold in the skill session at stage 5');break;}const m0=D.profile.hsf;dy.fin={rpe:6};k.saveTrain();if(D.profile.hsf>m0)ok++;D.logs=[];k.today(addD(k.today(),2));}
  if(ok<8)issue('free hold max did not rise after every full log at the top ('+ok+'/8, now '+D.profile.hsf+' s)');rep.push('top: max after 8 full logs '+D.profile.hsf+' s, target '+JSON.stringify(k.isoQ('hsf',D.profile.hsf)));
  // render: open goal shown, no easier form hint
  st(60,40);D.logs=[];D.tab='train';Object.assign(k.day(),{pick:'SK',done:{},inp:{}});k.render();const tx=d.getElementById('app').textContent;
  if(!/Open goal: a free hold of \d+ s/.test(tx))issue('training page shows no open goal for the free hold');if(/harder form is the next step[^.]*\. Hold longer/.test(tx))issue('free hold still says "harder form"');
  // pain: wrist and shoulder filter the new forms
  D.pain.w=true;['Kick-ups to a free hold','Toe Pulls, back to the wall','Chest-to-wall line hold','Straddle-to-straight shape changes','Wrist rocks on all fours, palms and backs of the hands'].forEach(n=>{if(!k.painHit(n))issue('wrist pain does not filter '+n);});D.pain.w=false;
  D.pain.s=true;['Kick-ups to a free hold','Toe Pulls, back to the wall','Straddle-to-straight shape changes'].forEach(n=>{if(!k.painHit(n))issue('shoulder pain does not filter '+n);});D.pain.s=false;
  // documentation
  ['[Q65]','[Q66]','[Q67]'].forEach(q=>{if(!doc.includes(q))issue('docs/longterm-concept.md lacks '+q);});if(!/Handstand-Leiter/i.test(doc))issue('docs lack the handstand ladder section');}
// b) run-goal plateau
function runState(k,o){o=o||{};const D=base(k,{focus:'run'});const S0='2026-01-05';
  for(let w=0;w<8;w++){const a=addD(S0,w*7);D.logs.push({d:a,id:'KA',t:'KA',rpe:6,min:70},{d:addD(a,1),id:'RE',t:'RE',rpe:4,km:6,min:36},{d:addD(a,3),id:'RE',t:'RE',rpe:4,km:6,min:36},{d:addD(a,5),id:'RH',t:'RH',rpe:4,km:8,min:52});}
  D.pr={'run:long':{km:8,d:addD(S0,54)}};k.today(addD(S0,56));k.setGoal('d10');D.goal.v=10;return D;}
function week(k,D,i,id,km){const a=addD('2026-03-02',i*7);D.logs.push({d:addD(a,1),id:'RE',t:'RE',rpe:4,km:6,min:36},{d:addD(a,3),id:'RE',t:'RE',rpe:4,km:6,min:36});const lg={d:addD(a,5),id:id||'RH',t:id||'RH',rpe:4,km:km||8,min:52};D.logs.push(lg);k.today(lg.d);k.goalCheck(lg);return lg;}
// b) A-112: the run plateau is retired – long runs are no checks, no plateau line for a run goal, no run measure
{const {k,d}=boot();const D=runState(k);const re0=k.runBase('RE',k.today());
  for(let i=0;i<7;i++)week(k,D,i);
  if((D.goal.np||0)>0)issue('a run counted as a check for a run goal (np '+D.goal.np+')');
  if(D.goal.pm)issue('run goal got a plateau measure: '+D.goal.pm);
  D.tab='start';k.render();if(d.querySelector('.gplat'))issue('plateau line for a run goal');
  if(k.runBase('RE',k.today())!==re0)issue('easy run changed without a rule ('+re0+' → '+k.runBase('RE',k.today())+')');
  rep.push('run goal after 7 flat long runs: np '+(D.goal.np||0)+', no line');}
// c) A-112: the ⅔ band floor (N-6) is retired – the floor is the lower band limit in every block
{const {k}=boot();base(k,{});['hinge','legs','pull','push','core'].forEach(p=>{const lo=k.vBand(p)[0];if(k.bandLo(p,'str')!==lo||k.bandLo(p,'skill')!==lo)issue('band floor of '+p+' not its lower limit');});}
rep.forEach(r=>console.log('  '+r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
