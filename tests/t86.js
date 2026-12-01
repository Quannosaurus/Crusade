// @name fit-decoder
// A-080: the app's own FIT decoder and ZIP reader, fed with synthetic files built in the test (tests/fixtures/fitgen.js).
// a) little endian, 14-byte header: sport, start, timer time, distance, heart rate, calories, ascent of the session
// b) big endian and a 12-byte header give the same values
// c) records with compressed timestamp headers before the session do not shift the read
// d) developer fields on the session are skipped
// e) invalid values (0xFF…) count as missing; a pulse outside 30–240 is dropped; timer time missing → elapsed time
// f) wrong file CRC, cut-off file, foreign file, file without a session → a clear error code, no activity
// g) two sessions in one file → two activities
// h) ZIP: stored and deflate entries are unpacked, only .fit entries are read; without DecompressionStream a deflate
//    entry answers "nods" (message "Unzip the file first") while a stored one still works
// One mutation per point must turn it red.
const {JSDOM}=require('./domguard');const fs=require('fs'),path=require('path');const G=require('./fixtures/fitgen.js');
const clock=require('./clock'),CLK='2026-12-01';/* A-085: test day of this test, k.today and Date (tests/clock.js) */
const HTML0=fs.readFileSync(path.resolve(__dirname,'../.build/index.html'),'utf8').replace(/<link[^>]*>/g,'');
const P=[];const issue=m=>P.push(m);const rep=[];
function boot(html,nods){const dom=new JSDOM(html,{runScripts:'outside-only',url:'https://x.test/'});const w=dom.window;clock.jsdom(w,CLK);w.scrollTo=()=>{};
  if(!nods)w.DecompressionStream=DecompressionStream;
  w.eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);return {w,k:w.__kz};}
const ST=G.fitTime(2026,11,20,7,30);
const S1={st:ST,min:27.2,km:5.2,sport:1,sub:0,hr:152,hm:171,kc:410,asc:85};
const same=(a,tag,bad,exp)=>{exp=exp||{ts:ST,d:'2026-11-20',sport:1,sub:0,min:27.2,km:5.2,hr:152,hm:171,kc:410,asc:85};
  if(!a){bad.push(tag+': no activity');return;}Object.keys(exp).forEach(k=>{if(a[k]!==exp[k])bad.push(tag+': '+k+' '+a[k]+' (expected '+exp[k]+')');});};
async function run(html){const bad=[];const z=boot(html),k=z.k,U=u=>z.w.Uint8Array.from(u);const parse=u=>k.fitParse(U(u));
  if(typeof k.fitParse!=='function')return ['a: no decoder'];
  let r=parse(G.fit({sessions:[S1]}));if(r.err)bad.push('a: error '+r.err);else{if(r.acts.length!==1)bad.push('a: '+r.acts.length+' activities');same(r.acts[0],'a',bad);}
  if(k.fitCrc(U([1,2,3,4,5,250]),0,6)!==G.crc([1,2,3,4,5,250]))bad.push('a: checksum differs from the table form');
  r=parse(G.fit({be:true,hdr:12,sessions:[S1]}));if(r.err)bad.push('b: error '+r.err);else same(r.acts[0],'b',bad);
  r=parse(G.fit({hcrc0:true,sessions:[S1]}));if(r.err)bad.push('b: header CRC 0 refused: '+r.err);
  r=parse(G.fit({comp:true,sessions:[S1]}));if(r.err)bad.push('c: error '+r.err);else same(r.acts[0],'c',bad);
  r=parse(G.fit({comp:true,be:true,sessions:[S1]}));if(r.err)bad.push('c: big endian error '+r.err);else same(r.acts[0],'c',bad);
  r=parse(G.fit({dev:true,sessions:[S1,Object.assign({},S1,{st:ST+7200})]}));if(r.err)bad.push('d: error '+r.err);else{same(r.acts[0],'d',bad);if(!r.acts[1]||r.acts[1].ts!==ST+7200)bad.push('d: second session after developer fields misread');}
  r=parse(G.fit({sessions:[{st:ST,min:30,km:null,sport:10,sub:20,hr:null,hm:250,kc:null,asc:null}]}));
  if(r.err)bad.push('e: error '+r.err);else{const a=r.acts[0];if(a.hr!==0||a.kc!==0||a.asc!==0||a.km!==0)bad.push('e: invalid values kept: '+JSON.stringify(a));if(a.hm!==0)bad.push('e: pulse 250 kept');if(a.sport!==10||a.sub!==20||a.min!==30)bad.push('e: values '+JSON.stringify(a));}
  r=parse(G.fit({sessions:[{st:ST,min:20,noTimer:true,sport:1}]}));if(r.err||r.acts[0].min!==21.5)bad.push('e: elapsed time not used without timer time: '+JSON.stringify(r));
  r=parse(G.fit({badCrc:true,sessions:[S1]}));if(r.err!=='crc')bad.push('f: wrong CRC gives '+JSON.stringify(r));
  const full=G.fit({comp:true,sessions:[S1]});
  for(const n of [0,5,13,40,full.length-30,full.length-1]){r=parse(full.slice(0,n));if(!r.err||r.acts)bad.push('f: file cut at '+n+' gives '+JSON.stringify(r));}
  r=parse(full.slice(0,full.length-1));if(r.err!=='cut')bad.push('f: cut file reports '+r.err);
  r=parse(Buffer.from('<?xml version="1.0"?><gpx></gpx>'));if(r.err!=='nofit')bad.push('f: foreign file gives '+JSON.stringify(r));
  r=parse(G.fit({noSession:true}));if(r.err!=='noact')bad.push('f: file without session gives '+JSON.stringify(r));
  const junk=Buffer.concat([Buffer.from(full),Buffer.from([1,2,3])]);r=parse(junk);if(!r.err)bad.push('f: trailing junk accepted');
  r=parse(G.fit({sessions:[S1,{st:ST+86400,min:45,km:0,sport:17,sub:0,hr:110}]}));if(r.err||r.acts.length!==2)bad.push('g: two sessions give '+JSON.stringify(r));else{same(r.acts[0],'g',bad);if(r.acts[1].d!=='2026-11-21'||r.acts[1].sport!==17||r.acts[1].min!==45)bad.push('g: second session '+JSON.stringify(r.acts[1]));}
  r=parse(Buffer.concat([Buffer.from(G.fit({sessions:[S1]})),Buffer.from(G.fit({sessions:[Object.assign({},S1,{st:ST+3600})]}))]));if(r.err||r.acts.length!==2)bad.push('g: chained files give '+JSON.stringify(r));
  // ZIP
  const f1=G.fit({sessions:[S1]}),f2=G.fit({be:true,sessions:[Object.assign({},S1,{st:ST+3600})]});
  for(const m of [0,8]){const L=await k.zipFit(U(G.zip([{name:'readme.txt',data:Buffer.from('hello'),method:m},{name:'act/1234_ACTIVITY.fit',data:f1,method:m},{name:'B.FIT',data:f2,method:m}])));
    const tag='h: zip '+(m?'deflate':'stored');if(L.length!==2)bad.push(tag+': '+L.length+' entries');else{if(L[0].err||L[1].err)bad.push(tag+': error '+(L[0].err||L[1].err));else{same(parse(L[0].b).acts[0],tag,bad);if(parse(L[1].b).acts[0].ts!==ST+3600)bad.push(tag+': second entry');}
      if(L[0].n!=='1234_ACTIVITY.fit')bad.push(tag+': name '+L[0].n);}}
  let L=await k.zipFit(U(G.zip([{name:'a.txt',data:Buffer.from('x')}])));if(L.length!==1||L[0].err!=='zipnone')bad.push('h: zip without .fit gives '+JSON.stringify(L));
  L=await k.zipFit(U(Buffer.from('PK\u0003\u0004 not a zip at all')));if(L[0].err!=='zip')bad.push('h: broken zip gives '+JSON.stringify(L));
  const z2=boot(html,true),U2=u=>z2.w.Uint8Array.from(u);
  L=await z2.k.zipFit(U2(G.zip([{name:'a.fit',data:f1,method:8}])));if(L[0].err!=='nods')bad.push('h: no DecompressionStream gives '+JSON.stringify(L.map(x=>x.err)));
  L=await z2.k.zipFit(U2(G.zip([{name:'a.fit',data:f1,method:0}])));if(L[0].err)bad.push('h: stored entry needs DecompressionStream');
  return bad;}
(async()=>{
(await run(HTML0)).forEach(issue);
if(!/nods:"Unzip the file first/.test(HTML0))issue('h: message "Unzip the file first" missing');
const MUT=[['a','v=v*256+x;}if(!ff)r[s[0]]=v;','v=v*256+x;}if(!ff)r[s[0]]=v+1;','a'],
  ['b','x=b[d.be?o+i:o+s[1]-1-i]','x=b[o+s[1]-1-i]','b'],
  ['c','if(h&0x80)lt=(h>>5)&3;','if(h&0x80)lt=h&15;','c'],
  ['d','for(k=0;k<nd;k++){sz+=b[q+1];q+=3;}','for(k=0;k<nd;k++){q+=3;}','d'],
  ['e','if(x!==255)ff=false;','ff=false;','e'],
  ['e2','v>=30&&v<=240?v:0;}','v>=30?v:0;}','e'],
  ['f','if((b[end]|b[end+1]<<8)!==fitCrc(b,p,end))throw "crc";','','f'],
  ['f2','if(end+2>n)throw "cut";','','f'],
  ['g','if(d.g===18)raw.push(fitSession(b,q,d));','if(d.g===18&&!raw.length)raw.push(fitSession(b,q,d));','g'],
  ['h','if(e.m===0){out.push({n:nm,b:raw});return;}','if(e.m===0||e.m===8){out.push({n:nm,b:raw});return;}','h'],
  ['h2','/\\.fit$/i.test(e.n)','/./.test(e.n)','h']];
for(const [n,a,b,u] of MUT){const m=HTML0.split(a).join(b);if(m===HTML0){issue('mutation '+n+': code not found');continue;}
  let r;try{r=await run(m);}catch(e){r=['crash '+e.message];}if(!r.some(x=>x.startsWith(u+':')||x.startsWith('crash')))issue('mutation '+n+' stays green');else rep.push('mutation '+n+': red');}
rep.forEach(r=>console.log(r));
console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
process.exitCode=P.length?1:0;
})();
