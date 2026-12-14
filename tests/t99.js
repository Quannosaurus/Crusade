// @name snapdiff-tool
// @longrun
// A-099: the refactoring proof tools/snapdiff.js measures what it claims. On a small history (3 profiles, 8 weeks, 1 day per
// situation, every situation and unit, recommendations and week preview over 14 days):
// a) the same build twice: 0 differences, 0 runtime errors (the builds are deterministic), every situation changes ≥ 30 % of
//    its units against the plain situation (else it would measure nothing)
// b) three mutated copies of the build must each show differences: a replacement search (Never takes a stand-in from any muscle
//    group), a band limit (upper limit of the other patterns 14 → 13), a recommender rule (no easy day after
//    a hard run)
//    – each run only in the part of the tool its change acts in (Never situations, plain situation, recommendations)
// c) a mutation whose anchor is missing counts as an issue (the build changed, the test must follow)
const TB=require('./boot');
const fs=require('fs'),path=require('path');
const SD=require('../tools/snapdiff.js');
const html=TB.html();
const P=[];const issue=m=>P.push(m);
const opt={days:1};
(async()=>{
const states=await SD.makeStates(html,8);
const A=await SD.snap(html,states,opt),B=await SD.snap(html,states,opt);
const c=SD.compare(A.out,B.out),cov=SD.coverage(A.out);
if(c.n<500)issue('a: only '+c.n+' comparisons');
if(c.diffs.length)issue('a: same build differs ('+c.diffs.length+'), e.g. '+c.diffs[0].key+' '+c.diffs[0].where);
if(A.errs+B.errs)issue('a: '+(A.errs+B.errs)+' runtime errors in the builds');
const thin=Object.keys(cov).filter(s=>cov[s][0]/cov[s][1]<0.3);if(thin.length)issue('a: situations that measure too little: '+thin.map(s=>s+' '+cov[s].join('/')).join(', '));
if(Object.keys(SD.SIT).length-1!==Object.keys(cov).length)issue('a: not every situation was compared ('+Object.keys(cov).length+')');
const MUT=[
  /* A-104: the group check stands once, in the shared search repCat (Never, pain, gym, additions, together, plan duplicates) */
  ['b replacement: Never takes a stand-in from any muscle group','!can(x.it.opts[x.v],loc)||kitGroup(x.it,x.v)!==g||(o.skip&&o.skip(x,nm)))return false;','!can(x.it.opts[x.v],loc)||(o.skip&&o.skip(x,nm)))return false;',{sits:['never','never_wide'],noRec:true}],
  ['b band: upper limit 14 → 13','return vHot(p)?[12,20]:[8,14];','return vHot(p)?[12,20]:[8,13];',{sits:['base'],noRec:true}],
  ['b recommender: no easy day after a hard run','if(h.rhY) return easyPick(h,"Yesterday was a hard run.");','',{sits:[]}],
];
const res=[];
/* I-96: each mutated build runs only the part of the tool its change acts in – the Never situations for the replacement search,
   the plain situation for the band, the recommendations and week preview for the recommender. The other situations only
   repeated the same proof (every situation goes through the same snapshot and compare code); part a still compares every
   situation and both parts of the tool. */
for(const [n,a,b,o] of MUT){if(!html.includes(a)){issue(n+': code not found');continue;}const m=await SD.snap(html.replace(a,b),states,Object.assign({days:1},o));const d=SD.compare(new Map(Array.from(A.out).filter(e=>m.out.has(e[0]))),m.out);
  res.push(n+': '+d.diffs.length);if(!d.diffs.length)issue(n+': no difference reported');}
console.log('snapdiff-tool: '+c.n+' comparisons, '+states.length+' profiles · '+res.join(' · '));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
if(P.length)process.exitCode=1;
})().catch(e=>{console.log('=== AUFFÄLLIGKEITEN (1) ===');console.log(' - crashed: '+(e&&e.stack||e));process.exitCode=1;});
