// A-093/A-111: shared run for t42, t96 and t103: the A-087 profiles (plus Partner glutes, A-111), every day follows recAll
// (tests/fixtures/longsim.js, progress course), in the studio (a gym profile that misses nothing). run() records every session
// as planned (estimate, flags) and the limits of the day at plan time (band per pattern, emphasis/goal, volume block).
// peaks() checks every 7-day sum of the logged sets (l.vs, not bl) that ends on a day with such a log against the one upper
// limit of D-16 (A-111), computed here and not with the app's pkLim: core = its upper limit, emphasis/goal patterns + 2 (the
// volume block's +2 left out), the others + 4 (A-026). Since A-111 there are no floor notes: every sum over it is reported.
const {longSim,addD}=require('./longsim.js');
const V=['pull','push','legs','hinge','core'];
const S0P={pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,pike:0,tuck:5,lsit:0,hang:15};
const PROF={
  Captain:{n:'Captain',prof:{pull:10,dips:15,push:25,expl:5,mu:0,hsw:30,hsf:0,tuck:30,lsit:10,hang:45,pike:8},focus:'str',emph:'bal',skills:{mu:true},kick:[2,4]},
  Partner:{n:'Partner',prof:{pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,tuck:5,lsit:0,hang:15,pike:0},focus:'bal',emph:'lower',skills:{},kick:[],fav:['Barbell hip thrust','Cable kickbacks']},
  Runner:{n:'Runner',prof:{pull:6,dips:10,push:20,expl:2,mu:0,hsw:10,hsf:0,tuck:15,lsit:0,hang:30,pike:5},focus:'run',emph:'bal',skills:{hs:true},kick:[]},
  Beginner:{n:'Beginner',prof:S0P,startP:'s0',focus:'bal',emph:'bal',skills:{},kick:[]},
  PartnerG:{n:'PartnerG',prof:{pull:0,dips:0,push:5,expl:0,mu:0,hsw:0,hsf:0,tuck:5,lsit:0,hang:15,pike:0},focus:'bal',emph:'glutes',skills:{},kick:[],fav:['Barbell hip thrust','Cable kickbacks']}};
const STRU=['KA','KB','KC','CH','HO'];
function setup(k,p,start){const D=k.D();if(p.startP)D.startP=p.startP;Object.assign(D.profile,p.prof);D.focus=p.focus;D.emph=p.emph;
  D.skills=Object.assign({hs:false,mu:false,ls:false,fl:false,pl:false},p.skills);
  Object.assign(D,{kickDays:p.kick.slice(),loc:'g',onb:true,seenFocus:true,seenFav:true,logs:[],ex:{},start,short:false,fav:(p.fav||[]).slice(),never:[],gyms:[{n:'Studio',m:[]}],gymSel:0});
  k.today(start);return D;}
function limits(k){const o={hi:{},lo:{},hot:{}};V.forEach(q=>{o.hi[q]=k.vBand(q)[1];o.lo[q]=k.vBand(q)[0];o.hot[q]=!!k.vHot(q);});return o;}
/* why a session is no plain planned unit: Limited time, Tired, Hold, deload, comeback, taper (Express has its own id) */
function flags(k,d,id){const D=k.D(),c=k.ctx(d),dy=k.day();return [D.short?'short':'',dy.ready===3?'tired':'',k.hold('str')?'hold':'',k.dlWk(d,c)?'deload':'',(k.cbInfo(d)||{}).low?'comeback':'',k.gTaper(d)?'taper':''].filter(Boolean).join(',');}
function run(k,p,start,days,seed){const D=setup(k,p,start),ses=[],lim={};
  longSim(k,days,start,'prog',seed||7,ev=>{
    if(ev.type==='session'){lim[ev.d]=limits(k);ses.push({d:ev.d,id:ev.id,i:ev.i,min:ev.s.min,flags:flags(k,ev.d,ev.id),fav:favOut(k,ev.s,ev.d,ev.id),favs:(k.D().fav||[]).filter(n=>ev.s.blocks.some(b=>b.items.some(it=>!it.gone&&k.curVar(it,k.LOC())>=0&&it.opts[k.curVar(it,k.LOC())].n===n))),s:ev.s});}
    else if(ev.type==='day'&&!lim[ev.d])lim[ev.d]=limits(k);});
  return {D,ses,lim};}
/* A-111, D-17 (A-113): every favourite in the session is in – none left out; over the limit it may give down to 1 set */
function favOut(k,s,d,id){const c=k.ctx(d),loc=k.LOC(),out=[];s.blocks.forEach(b=>b.items.forEach(it=>{if(!k.isFavIt(it))return;const v=k.curVar(it,loc);if(v<0)return;
  if(it.gone)out.push(it.opts[v].n+' left out');else if(!it.gone&&!it.f&&!it.iso&&!it.test&&k.setsOf(it,b,c,id)<1)out.push(it.opts[v].n+' '+k.setsOf(it,b,c,id)+' set');}));return out;}
/* A-113: the band no longer shifts in a volume block (A-112), so the limit is the band upper limit + tolerance in every block */
function limOf(x,q){const hi=x.hi[q];return q==='core'?hi:hi+(x.hot[q]?2:4);}
function peaks(r,start){const D=r.D,day=d=>Math.round((Date.parse(d)-Date.parse(start))/864e5),L=D.logs.filter(l=>l.vs&&!l.bl),out=[];
  const ends=[...new Set(L.map(l=>l.d))].sort();
  ends.forEach(d=>{const i=day(d),w=L.filter(l=>{const x=day(l.d);return x>i-7&&x<=i;}),x=r.lim[d];if(!x)return;
    V.forEach(q=>{const sum=w.reduce((a,l)=>a+(l.vs[q]||0),0),lm=limOf(x,q);if(sum<=lm)return;
      out.push({d,q,sum,lim:lm,parts:w.filter(l=>l.vs[q]).map(l=>l.d.slice(5)+' '+l.id+' '+l.vs[q]).join(', ')});});});
  return out;}
module.exports={PROF,STRU,V,setup,run,peaks,limOf,addD,favOut};
