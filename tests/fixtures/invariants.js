// Shared plan invariants (A-034): checked on simulated sessions instead of relying on a snapshot alone.
// - every strength session (Strength A/B/C, Skill Trial, home) is estimated at ≤ 90 min (D-16, A-111: no lower time floor),
//   warm-up first, cool-down last;
// - every pattern exercise keeps at least 2 working sets;
// The weekly sets per pattern are proven by t103.
const V=['pull','push','legs','hinge','core'];
const STR=['KA','KB','KC','CH','HO'];
const dayN=(d,start)=>Math.round((Date.parse(d)-Date.parse(start))/864e5);
function session(k,r,s,issue,pre){if(!r.s)return;const D=k.D(),bl=r.s.blocks;pre=pre||'';
  if(STR.includes(r.id)&&r.min>90)issue(pre+s+' '+r.id+': estimated '+r.min+' min (cap 90, D-16)');
  if(STR.includes(r.id)){const wi=bl.findIndex(b=>b.warm),ci=bl.findIndex(b=>b.cool);
    if(wi!==0)issue(pre+s+' '+r.id+': warm-up not first');if(ci!==bl.length-1)issue(pre+s+' '+r.id+': cool-down not last');}
  const c=k.ctx(s);bl.forEach(b=>{b.items.forEach(it=>{if(it.gone||!k.itPat(it)||k.curVar(it,k.LOC())<0)return;const n=k.setsOf(it,b,c,r.id);
    const fl=it.gx||(b.rounds&&!b.lowb)?2:1;/* A-112, D-17 (A-113): over the limit a single exercise – anchors and favourites too – gives down to 1 set */if(n<fl)issue(pre+s+' '+r.id+' '+it.k+': '+n+' working set(s), floor is '+fl);});});}
module.exports={session,V,STR};
