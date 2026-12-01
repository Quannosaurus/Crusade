// A-093: shared run for t42 (7-day peaks over 48 weeks) and t96 (duration and peaks): the four profiles of the A-087 probe,
// every day follows recAll (tests/fixtures/longsim.js, progress course), in the studio (a gym profile that misses nothing).
// run() records every session as planned (estimate, flags, the floor note s.pkx of peakGuard) and the limits of the day
// at plan time (band upper limit per pattern, emphasis/goal, volume block). peaks() checks every 7-day sum of the logged
// sets (l.vs, not bl) that ends on a day with such a log against the limit of the control station, computed here and not
// with the app's pkLim: core = its upper limit, emphasis/goal patterns + 2 (the volume block's +2 left out), the others + 4
// (A-026 word for word, decision 01.12.2026). A sum over it passes only with a floor note of a session in the window.
const {longSim,addD}=require('./longsim.js');
const V=['pull','push','legs','hinge','core'];
const S0P={pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,pike:0,tuck:5,lsit:0,hang:15};
const PROF={
  Captain:{n:'Captain',prof:{pull:10,dips:15,push:25,expl:5,mu:0,hsw:30,hsf:0,tuck:30,lsit:10,hang:45,pike:8},focus:'str',emph:'bal',skills:{mu:true},kick:[2,4]},
  Partner:{n:'Partner',prof:{pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,tuck:5,lsit:0,hang:15,pike:0},focus:'bal',emph:'lower',skills:{},kick:[],fav:['Barbell hip thrust','Cable kickbacks']},
  Runner:{n:'Runner',prof:{pull:6,dips:10,push:20,expl:2,mu:0,hsw:10,hsf:0,tuck:15,lsit:0,hang:30,pike:5},focus:'run',emph:'bal',skills:{hs:true},kick:[]},
  Beginner:{n:'Beginner',prof:S0P,startP:'s0',focus:'bal',emph:'bal',skills:{},kick:[]}};
/* the floors that rank above the band upper limit (A-026 tolerance rule): the only accepted reasons for a peak over it */
const FLOORS=['60 min','2 sets','legs + hinge 10','leg session 6'];
const STRU=['KA','KB','KC','CH','HO'];
function setup(k,p,start){const D=k.D();if(p.startP)D.startP=p.startP;Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;
  D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:p.kick.slice(),loc:'g',onb:true,seenFocus:true,seenFav:true,logs:[],ex:{},start,short:false,fav:(p.fav||[]).slice(),never:[],gyms:[{n:'Studio',m:[]}],gymSel:0});
  k.today(start);return D;}
function limits(k){const o={hi:{},hot:{},vol:k.accNow()==='vol'};V.forEach(q=>{o.hi[q]=k.vBand(q)[1];o.hot[q]=!!k.vHot(q);});return o;}
/* why a session is no planned 60–90 min unit: Limited time, Tired, Hold, deload, comeback, taper (Express has its own id) */
function flags(k,d,id){const D=k.D(),c=k.ctx(d),dy=k.day();return [D.short?'short':'',dy.ready===3?'tired':'',k.hold('str')?'hold':'',k.dlWk(d,c)?'deload':'',(k.cbInfo(d)||{}).low?'comeback':'',k.gTaper(d)?'taper':''].filter(Boolean).join(',');}
function run(k,p,start,days,seed){const D=setup(k,p,start),ses=[],lim={};
  longSim(k,days,start,'prog',seed||7,ev=>{
    if(ev.type==='session'){lim[ev.d]=limits(k);ses.push({d:ev.d,id:ev.id,i:ev.i,min:ev.s.min,flags:flags(k,ev.d,ev.id),pkx:ev.s.pkx||null,pkbad:claim(k,ev.s,ev.d,ev.id),s:ev.s});}
    else if(ev.type==='day'&&!lim[ev.d])lim[ev.d]=limits(k);});
  return {D,ses,lim};}
/* a note "2 sets" must be true: no single exercise (outside circuits, anchors, goal anchor, tests, fixed and protected
   blocks) of that pattern keeps more than 2 sets, and no favourite of it stays in while its group has another exercise –
   favourites give sets or move to a day with room (A-093) */
function claim(k,s,d,id){const o={};if(!s.pkx)return o;const c=k.ctx(d),loc=k.LOC();Object.keys(s.pkx).forEach(q=>{if(s.pkx[q]!=='2 sets')return;const bad=[];
  s.blocks.forEach(b=>{if(b.warm||b.cool||b.add||b.trial||b.gx||b.skill||b.mu||b.hsb||b.lng||(b.rounds&&!b.lowb&&!b.fav))return;b.items.forEach(it=>{if(it.gone||it.f||it.iso||it.test||it.gx||(it.anc&&!it.gan))return;const v=k.curVar(it,loc);
    if(v<0||k.itPat(it,v)!==q)return;const n=k.setsOf(it,b,c,id);if(n>2)bad.push(it.opts[v].n+' '+n);else if(k.isFavIt(it)&&!k.grpLast(s,it))bad.push('favourite '+it.opts[v].n+' still in');});});if(bad.length)o[q]=bad;});return o;}
function limOf(x,q){const hi=x.hi[q]-(x.hot[q]&&x.vol?2:0);return q==='core'?hi:hi+(x.hot[q]?2:4);}
function peaks(r,start){const D=r.D,day=d=>Math.round((Date.parse(d)-Date.parse(start))/864e5),L=D.logs.filter(l=>l.vs&&!l.bl),out=[];
  const ends=[...new Set(L.map(l=>l.d))].sort();
  ends.forEach(d=>{const i=day(d),w=L.filter(l=>{const x=day(l.d);return x>i-7&&x<=i;}),x=r.lim[d];if(!x)return;
    V.forEach(q=>{const sum=w.reduce((a,l)=>a+(l.vs[q]||0),0),lm=limOf(x,q);if(sum<=lm)return;
      const fl=r.ses.filter(e=>{const y=day(e.d);return y>i-7&&y<=i&&e.pkx&&FLOORS.includes(e.pkx[q])&&!(e.pkbad&&e.pkbad[q]);}).map(e=>e.d.slice(5)+' '+e.id+' '+e.pkx[q]);
      out.push({d,q,sum,lim:lm,floor:fl,parts:w.filter(l=>l.vs[q]).map(l=>l.d.slice(5)+' '+l.id+' '+l.vs[q]+(r.ses.find(e=>e.d===l.d&&e.id===l.id&&e.pkx&&e.pkx[q])?'('+r.ses.find(e=>e.d===l.d&&e.id===l.id).pkx[q]+')':'')).join(', ')});});});
  return out;}
module.exports={PROF,FLOORS,STRU,V,setup,run,peaks,limOf,addD};
