// @name clickdiff-tool
// A-103: the click proof tools/clickdiff.js measures what it claims. On a small state (Captain after 8 weeks, Today and the
// training page, taps up to 2 deep, one tap per kind of element) it crawls the taps once on the build and replays them:
// a) on the same build: 0 differences, enough taps, the actions of both pages reached
// b) on four mutated copies of the build each with at least one difference: a missing save (extra easy run; on the training page the block toggle saves after every render, so a save missing
//    there is not visible), render instead of
//    keepRender (week strip day), two branches of one shared name swapped (favkeep / favnot), a removed return (the first
//    tap of "I can do this already" asks)
// c) a mutation whose anchor is missing counts as an issue (the build changed, the test must follow)
const TB=require('./boot');
const fs=require('fs'),path=require('path'),os=require('os');
const CD=require('../tools/clickdiff.js');
const P=[];const issue=m=>P.push(m);const rep=[];
const FILE=path.resolve(__dirname,'../.build/index.html');const html=fs.readFileSync(FILE,'utf8');
// [tag, code, mutated code]
const M=[
  ['missing save (extra easy run)','dy.run="RE";dy.xr=true;dy.fin={};D.tab="run";save();render();','dy.run="RE";dy.xr=true;dy.fin={};D.tab="run";render();'],
  ['render instead of keepRender (week strip)','WK.sel=WK.sel===wi?-1:wi;keepRender();return true;}','WK.sel=WK.sel===wi?-1:wi;render();return true;}'],
  ['shared name, branches swapped (favkeep / favnot)','if(a==="favkeep"&&fq)','if(a==="favnot"&&fq)'],
  ['removed return (first tap asks)','if(D._hvc!==hk){D._hvc=hk;keepRender();return true;}','if(D._hvc!==hk){D._hvc=hk;keepRender();}']];
(async()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'t100-'));const files=[FILE];const tags=[];
  M.forEach(([tag,a,b],i)=>{const h=TB.mutate(html,a,b);if(h===null){issue('mutation "'+tag+'": code not found');return;}
    const f=path.join(dir,'m'+i+'.html');fs.writeFileSync(f,h);files.push(f);tags.push(tag);});
  try{const r=await CD.runMany(FILE,files,{weeks:8,only:['captain'],pages:['start','train'],depth:2,per:1});
    const self=r.diffs[0];rep.push('taps '+r.items.length+', same build: '+self.length+' differences');
    if(self.length)issue('same build twice: '+self.length+' differences, first '+self[0].key+' '+self[0].where.slice(0,160));
    if(r.items.length<50)issue('only '+r.items.length+' taps');
    const hit=new Set(r.items.filter(t=>!String(t.res[0]).startsWith('miss')&&!t.res[2]).map(t=>t.name));
    ['xrun','fav','wkday','favkeep','favnot','harder','chg','skip','kit','exopen','fosel'].forEach(n=>{if(!hit.has(n))issue('action '+n+' not reached');});
    tags.forEach((tag,i)=>{const d=r.diffs[i+1];rep.push('mutation "'+tag+'": '+(d.length?'red ('+d.length+', first '+d[0].key+')':'GREEN'));
      if(!d.length)issue('mutation "'+tag+'" stays green');});}
  catch(e){issue('clickdiff crashed: '+(e&&e.stack||e));}
  finally{fs.rmSync(dir,{recursive:true,force:true});}
  rep.forEach(x=>console.log(x));
  console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(x=>console.log(' - '+x));
  process.exitCode=P.length?1:0;})();
