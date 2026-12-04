// @name floors-over-limit
// A-113 (D-17, decision of the Captain 04.12.2026): over the upper limit every single exercise of an over pattern gives down to
// 1 set – anchors and favourites too – in the order normal → favourites → anchor, and stays in the session; skill/muscle-up/
// handstand/long skill blocks are never cut; a leg session keeps its 6 leg sets. Partner glutes (favourites Barbell hip thrust
// + Cable kickbacks, glute anchor) and Partner legs with 0–24 hinge sets in the last days and the Captain (muscle-up and front
// lever skill) with 0–20 pull sets, KA/KB/KC/CH each: (a) an anchor at 1 set only when no favourite and no normal single exercise of its pattern is still above 1
// (unless the leg minimum holds it), a favourite at 1 set only when no normal single exercise of its pattern is above 1; every
// anchor and favourite stays in; (b) the skill blocks carry the same sets as in a build without bandFit; (c) a session with ≥ 6
// leg sets without bandFit keeps ≥ 6 where legKeep asks for it. Mutations must turn red: anchors before favourites, favourites
// before the normal exercises, skill blocks cut, leg minimum off.
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=TB.html();
const PK=require('./fixtures/peaks.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const NOBAND=h=>TB.mutate(h,'function bandFit(s,c,id,cap,est){','function bandFit(s,c,id,cap,est){return false;');
const SKB=b=>b.skill||b.mu||b.hsb||b.lng;
function boot(html){const w=TB.window(html,CLK),errs=TB.errs(w);TB.run(w,html);return {k:w.__kz,errs};}
function cases(prof,q,max,step,ids){const out=[];for(let x=0;x<=max;x+=step)ids.forEach(id=>out.push({prof,q,x,id}));return out;}
const CASES=[].concat(cases('PartnerG','hinge',24,1,['KA','KB','KC','CH']),cases('Partner','hinge',24,2,['KA','KB','KC']),cases('Captain','pull',20,2,['KA','KB','CH']));
function build(k,cs){PK.setup(k,PK.PROF[cs.prof],'2026-08-01');const D=k.D();if(cs.prof==='Captain')D.skills.fl=true;/* the front lever block carries pull work */const TD='2026-09-01',half=Math.floor(cs.x/2),v=(n)=>{const o={pull:0,push:0,legs:0,hinge:0,core:0};o[cs.q]=n;return o;};
  D.logs=[{d:'2026-08-10',id:'KB',t:'KB',rpe:6,vs:{pull:4,push:4,legs:2,hinge:4,core:0}},{d:'2026-08-30',id:'KB',t:'KB',rpe:6,vs:v(half)},{d:'2026-08-31',id:'KA',t:'KA',rpe:6,vs:v(cs.x-half)}];
  k.today(TD);const c=k.ctx(TD);return {s:k.S(cs.id,c),c};}
function run(html){const A=boot(html),B=boot(NOBAND(html)),out=[];let n1={anc:0,fav:0,nrm:0};
  CASES.forEach(cs=>{const k=A.k,{s,c}=build(k,cs),{s:s0,c:c0}=build(B.k,cs),loc=k.LOC(),tag=cs.prof+' '+cs.id+' '+cs.q+' '+cs.x;
    const lg=k.legSets(s,c,cs.id),lg0=B.k.legSets(s0,c0,cs.id);
    /* single exercises with a pattern (outside warm-up, cool-down, skill, trial, goal anchor and circuits) */
    const S=[];s.blocks.forEach(b=>{if(b.warm||b.cool||b.add||b.trial||b.gx||SKB(b))return;const cir=b.rounds&&!b.lowb;b.items.forEach(it=>{const v=k.curVar(it,loc);if(v<0||it.gx)return;const p=k.itPat(it,v);if(!p)return;
      const kind=it.anc?'anc':(b.fav||k.isFavIt(it)?'fav':'nrm');
      if((kind!=='nrm')&&it.gone)out.push(tag+': '+kind+' '+it.opts[v].n+' left out');if(cir||it.gone||it.f||it.iso||it.test)return;
      S.push({kind,p,n:k.setsOf(it,b,c,cs.id),nm:it.opts[v].n});});});
    const legHeld=p=>(p==='legs'||p==='hinge')&&lg-1<6&&k.legKeep(cs.id,lg0);
    S.forEach(x=>{if(x.n!==1)return;n1[x.kind]++;const before=x.kind==='anc'?['fav','nrm']:x.kind==='fav'?['nrm']:[];
      S.forEach(y=>{if(before.indexOf(y.kind)>=0&&y.p===x.p&&y.n>1&&!legHeld(y.p))out.push(tag+': '+x.kind+' '+x.nm+' at 1 set while '+y.kind+' '+y.nm+' has '+y.n);});});
    /* (b) skill blocks as without bandFit */
    const sk=(ss,cc,kk)=>ss.blocks.filter(SKB).map(b=>b.name+':'+b.items.map(it=>kk.curVar(it,kk.LOC())<0?'-':kk.setsOf(it,b,cc,cs.id)).join(',')).join(' | ');
    const a=sk(s,c,k),b=sk(s0,c0,B.k);if(a!==b)out.push(tag+': skill blocks '+a+' ≠ '+b);
    /* (c) leg minimum */
    if(lg0>=6&&lg<6&&k.legKeep(cs.id,lg0))out.push(tag+': leg sets '+lg+' < 6 (without bandFit '+lg0+')');});
  if(A.errs.length)out.push('JS errors '+A.errs.join('; '));out.n1=n1;return out;}
const base=run(HTML);base.forEach(issue);
rep.push(CASES.length+' sessions; single exercises at 1 set: normal '+base.n1.nrm+', favourites '+base.n1.fav+', anchors '+base.n1.anc);
if(!base.n1.anc||!base.n1.fav||!base.n1.nrm)issue('the floor of 1 set was not reached for every kind: '+JSON.stringify(base.n1));
const M=[
  ['anchors before favourites','var k=x.its[0].anc?3:(x.b.fav||isFavIt(x.its[0])?2:1);','var k=x.its[0].anc?2:(x.b.fav||isFavIt(x.its[0])?3:1);'],
  ['favourites before the normal exercises','var k=x.its[0].anc?3:(x.b.fav||isFavIt(x.its[0])?2:1);','var k=x.its[0].anc?3:(x.b.fav||isFavIt(x.its[0])?1:2);'],
  ['skill blocks cut','if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng)return;\n    var its=b.items.filter(function(it){return itPat(it)','if(b.warm||b.cool||b.add||b.trial||b.gx)return;\n    var its=b.items.filter(function(it){return itPat(it)'],
  ['leg minimum off','function legOK(){return !(legKeep(id,lg0)&&legSets(s,c,id)<6);}','function legOK(){return true;}']];
M.forEach(([tag,a,b])=>{if(!HTML.includes(a)){issue('mutation '+tag+': code not found');return;}const r=run(HTML.split(a).join(b));
  rep.push('mutation "'+tag+'": '+(r.length?'red ('+r[0]+')':'GREEN'));if(!r.length)issue('mutation "'+tag+'" stays green');});
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
