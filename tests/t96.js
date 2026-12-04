// @name duration-and-limit
// A-111 (D-16, rewritten from A-093): a session lasts as long as its content and bandFit is the one upper limit. Units:
// (1) pkLim = band upper limit + tolerance (core 0, emphasis/goal + 2, the others + 4; the volume block's + 2 left out) and
// bandCaps = pkLim − every logged set of the last 6 days; (2) nothing fills a short session up: a bare Pull & push of the
// Beginner (A-087 case, 52 min before the base fill) keeps its content – no fill block (81–84), no extra rounds; (3) Partner
// (favourites Barbell hip thrust + Cable kickbacks) with 0–24 hinge sets in the last days: every favourite stays (D-17,
// A-113: over the limit down to 1 set), and today's hinge passes its cap only when nothing is left to cut (single exercises at
// 1 set – anchors and favourites too –, circuits at 2 rounds);
// (4) Captain with 0–20 pull sets yesterday: the same for pull, fixed load items count (EMOM, skill blocks never cut).
// Mutations must turn red: "bandFit off", "favourites keep 2 sets", "anchors keep 2 sets", "core + 4", "Core Blitz not cut", "fill block back".
const TB=require('./boot');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML=TB.html();
const PK=require('./fixtures/peaks.js');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(html){const w=TB.window(html||HTML,CLK);const errs=TB.errs(w);TB.run(w,html||HTML);return {w,k:w.__kz,errs};}
const NOCUT=b=>b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng;
/* what bandFit could still cut of pattern q under its rules: single exercises above 1 set (D-17: anchors and favourites too), circuits above 2 rounds; a circuit with a pattern that has
   room only while that pattern keeps its band floor over the 7 days (bandLo); a leg session keeps 6 leg sets */
function left(k,s,c,id,q){const loc=k.LOC(),out=[],cap=k.bandCaps(id),v=k.volSets(s,c,id),lg=k.legSets(s,c,id);
  s.blocks.forEach(b=>{if(NOCUT(b))return;const cir=b.rounds&&!b.lowb,its=b.items.filter(it=>!it.gone&&!it.gx&&!it.f&&!it.iso&&!it.test&&k.curVar(it,loc)>=0&&k.itPat(it,k.curVar(it,loc)));
    its.forEach(it=>{const p=k.itPat(it,k.curVar(it,loc));if(p!==q)return;const n=cir?k.rounds(b,c,id):k.setsOf(it,b,c,id);if(n<=(cir?2:1))return;
      if(cir){const cnt={};its.forEach(x=>{const y=k.itPat(x,k.curVar(x,loc));cnt[y]=(cnt[y]||0)+1;});if(Object.keys(cnt).some(y=>v[y]<=cap[y]&&cap._u[y]+v[y]-cnt[y]<k.bandLo(y,k.accNow())))return;
        if(lg>=6&&lg-(cnt.legs||0)-(cnt.hinge||0)<6&&(cnt.legs||cnt.hinge))return;}
      else if((p==='legs'||p==='hinge')&&lg>=6&&lg-1<6)return;
      out.push(it.opts[k.curVar(it,loc)].n+' '+n);});});
  if(q==='core'&&s.ab)out.push('Core Blitz '+s.ab.rounds);return out;}
function favLow(k,s,c,id){const loc=k.LOC(),out=[];s.blocks.forEach(b=>b.items.forEach(it=>{if(!k.isFavIt(it))return;const v=k.curVar(it,loc);if(v<0)return;
  if(it.gone)out.push(it.opts[v].n+' left out');else if(!it.f&&!it.iso&&!it.test&&k.setsOf(it,b,c,id)<1)out.push(it.opts[v].n+' '+k.setsOf(it,b,c,id)+' set');}));return out;}

// 1 the limit and the caps
function unitLim(html){const {k}=boot(html),D=PK.setup(k,PK.PROF.Partner,'2026-08-01'),out=[];k.today('2026-09-01');
  PK.V.forEach(q=>{const hi=k.vBand(q)[1],hot=k.vHot(q),want=q==='core'?hi:hi+(hot?2:4);if(k.pkLim(q)!==want)out.push('pkLim '+q+' '+k.pkLim(q)+' (expected '+want+')');});
  D.logs=[{d:'2026-08-25',id:'KA',t:'KA',rpe:6,vs:{pull:90,push:0,legs:0,hinge:0,core:0}},{d:'2026-08-31',id:'KB',t:'KB',rpe:6,vs:{pull:3,push:4,legs:2,hinge:5,core:1}},{d:'2026-09-01',id:'KC',t:'KC',rpe:6,vs:{pull:50,push:50,legs:50,hinge:50,core:50}}];
  const cap=k.bandCaps('KA'),u={pull:3,push:4,legs:2,hinge:5,core:1};PK.V.forEach(q=>{const want=Math.max(0,k.pkLim(q)-u[q]);if(cap[q]!==want)out.push('cap '+q+' '+cap[q]+' (expected '+want+')');});
  if(k.vBand('legs')[0]!==12||k.vBand('pull')[0]!==8)out.push('bands '+JSON.stringify([k.vBand('legs'),k.vBand('pull')]));
  return out;}
{const u=unitLim();u.forEach(m=>issue('limit: '+m));rep.push('limit and caps: '+(u.length?u.length+' issue(s)':'pkLim and bandCaps as the doctrine says'));}

// 2 no fill: the bare Beginner Pull & push keeps its content
function unitKA(html){const {k,errs}=boot(html),D=PK.setup(k,PK.PROF.Beginner,'2026-08-10');k.today('2026-09-01');
  D.logs=[{d:'2026-08-20',id:'KA',t:'KA',rpe:6,vs:{pull:0,push:0,legs:0,hinge:0,core:0}},{d:'2026-08-27',id:'KB',t:'KB',rpe:6,vs:{pull:6,push:9,legs:8,hinge:11,core:10}},{d:'2026-08-29',id:'KC',t:'KC',rpe:6,vs:{pull:3,push:3,legs:8,hinge:6,core:8}}];
  const s=k.S('KA',k.ctx('2026-09-01')),fil=s.blocks.filter(b=>b.fil||[81,82,83,84].includes(b.bi)).map(b=>b.name);if(errs.length)fil.push('JS errors '+errs.join('; '));return {min:s.min,fil,names:s.blocks.map(b=>b.name).join(' · ')};}
{const u=unitKA();rep.push('Beginner Pull & push (A-087 case): '+u.min+' min – '+u.names);if(u.fil.length)issue('fill blocks: '+u.fil.join(', '));if(u.min>90)issue('Beginner KA '+u.min+' min > 90');}

// 3 Partner: favourites and the hinge limit
function unitFav(html){const {k,errs}=boot(html),D=PK.setup(k,PK.PROF.Partner,'2026-08-01'),TD='2026-09-01',out=[],notes=[];let favs=0;
  for(let x=0;x<=24;x+=3)for(const id of ['KA','KB','KC']){D.logs=[{d:'2026-08-10',id:'KB',t:'KB',rpe:6,vs:{pull:4,push:4,legs:2,hinge:4,core:0}},{d:'2026-08-30',id:'KC',t:'KC',rpe:6,vs:{pull:0,push:0,legs:4,hinge:Math.floor(x/2),core:0}},{d:'2026-08-31',id:'KA',t:'KA',rpe:6,vs:{pull:0,push:0,legs:0,hinge:Math.ceil(x/2),core:0}}];
    k.today(TD);const c=k.ctx(TD),s=k.S(id,c),own=k.volSets(s,c,id).hinge,lim=k.pkLim('hinge');
    s.blocks.forEach(b=>b.items.forEach(it=>{if(k.isFavIt(it)&&!it.gone&&k.curVar(it,k.LOC())>=0)favs++;}));
    favLow(k,s,c,id).forEach(f=>out.push(id+' hinge '+x+': favourite '+f));
    if(x+own>lim){const l=left(k,s,c,id,'hinge');if(l.length)out.push(id+' yesterday '+x+' + today '+own+' > '+lim+', still cuttable: '+l.join(', '));else notes.push(id+' '+x+'+'+own);}}
  if(!favs)out.push('no favourite in the units');if(errs.length)out.push('JS errors '+errs.join('; '));out.notes=notes;return out;}
{const u=unitFav();u.forEach(m=>issue('favourites/hinge: '+m));rep.push('Partner KA/KB/KC × 0–24 hinge sets: '+(u.length?u.length+' issue(s)':'every favourite in (D-17: over the limit down to 1 set), over the limit only at the floors')+(u.notes.length?' (at the floors: '+u.notes.join(', ')+')':''));}

// 4 Captain: pull with fixed load items, core with the Core Blitz
function unitPull(html){const {k,errs}=boot(html),D=PK.setup(k,PK.PROF.Captain,'2026-08-01'),TD='2026-09-01',out=[],notes=[];
  for(let x=0;x<=20;x+=2)for(const id of ['KA','KB','CH']){D.logs=[{d:'2026-08-10',id:'KB',t:'KB',rpe:6,vs:{pull:4,push:4,legs:0,hinge:0,core:0}},{d:'2026-08-31',id:'KB',t:'KB',rpe:6,vs:{pull:x,push:0,legs:0,hinge:0,core:x}}];
    k.today(TD);const c=k.ctx(TD),s=k.S(id,c),v=k.volSets(s,c,id);
    ['pull','core'].forEach(q=>{const lim=k.pkLim(q);if(x+v[q]>lim){const l=left(k,s,c,id,q);if(l.length)out.push(id+' '+q+' yesterday '+x+' + today '+v[q]+' > '+lim+', still cuttable: '+l.join(', '));else notes.push(id+' '+q+' '+x+'+'+v[q]);}});}
  if(errs.length)out.push('JS errors '+errs.join('; '));out.notes=notes;return out;}
{const u=unitPull();u.forEach(m=>issue('pull/core: '+m));rep.push('Captain KA/KB/CH × 0–20 pull and core sets: '+(u.length?u.length+' issue(s)':'over the limit only at the floors')+(u.notes.length?' ('+u.notes.length+' at the floors)':''));}

// 5 mutations: each must turn a unit red
const M=[
  ['bandFit off','var v=volSets(s,c,id),over=VPAT.filter(function(p){return v[p]>cap[p];});','var v=volSets(s,c,id),over=[];',[unitFav,unitPull]],
  ['favourites keep 2 sets over the limit (D-17)','var k=x.its[0].anc?3:(x.b.fav||isFavIt(x.its[0])?2:1);','var k=x.its[0].anc?3:(x.b.fav||isFavIt(x.its[0])?9:1);',[unitFav]],
  ['anchors keep 2 sets over the limit (D-17)','var k=x.its[0].anc?3:(x.b.fav||isFavIt(x.its[0])?2:1);','var k=x.its[0].anc?9:(x.b.fav||isFavIt(x.its[0])?2:1);',[unitFav]],
  ['core + 4','return p==="core"?hi:hi+(hot?2:4);','return hi+(hot?2:4);',[unitLim]],
  ['Core Blitz not cut','if(!best&&over.indexOf("core")>=0&&s.ab){','if(false){',[unitPull]],
  ['fill block back','  dzEmphExtra(X);\n  return s;}','  dzEmphExtra(X);s.blocks.splice(s.blocks.length-1,0,{fil:"arm",bi:82,name:"Arms & shoulders",items:[]});\n  return s;}',[unitKA]]];
M.forEach(([tag,a,b,units])=>{if(!HTML.includes(a)){issue('mutation '+tag+': code not found');return;}const h=HTML.replace(a,b);let red='';
  for(const f of units){const u=f(h);if(Array.isArray(u)?u.length:u.fil.length){red=Array.isArray(u)?u[0]:u.fil[0];break;}}
  rep.push('mutation "'+tag+'": '+(red?'red ('+red+')':'GREEN'));if(!red)issue('mutation "'+tag+'" stays green');});

rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exit(P.length?1:0);
