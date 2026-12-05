// @name own-workout-focus
// A-118: in the Own workout form + Set, − Set and kg per set change only their own exercise; the active exercise (gold
// frame, o.at) and the scroll position stay. Remove of the active exercise leaves none active, the position stays.
// A tap on a card (outside its fields and buttons) makes it the active exercise without scrolling.
// Real taps through the click dispatcher in Chromium (Playwright), 390 × 600 so the form scrolls.
// a) 3 exercises, active 1; + Set at exercise 3 (scrolled into view) → active stays 1, scrollY ± 2 px, exercise 3 one set more
// b) − Set and kg per set at exercise 3: active and scrollY stay
// c) tap on card 2 → active 2, scrollY unchanged; a tap in a set field of card 3 → active 3, the field keeps the focus
// d) Remove of the active exercise → no exercise active, scrollY unchanged
// Mutations listed at the end must each turn their section red.
const fs=require('fs'),path=require('path'),os=require('os');
const clock=require('./clock'),CLK='2026-11-23';/* test day of this test (tests/clock.js) */
const FILE=path.resolve(__dirname,'../.build/index.html');
const HTML0=fs.readFileSync(FILE,'utf8');
const P=[];const issue=m=>P.push(m);const rep=[];
const MUT=[
  ['+ Set moves the focus','x.s.push(x.s.length?x.s[x.s.length-1]:"");}','x.s.push(x.s.length?x.s[x.s.length-1]:"");o.at=i;jump=i;}','a'],
  ['tap on a card does nothing',' data-a="owon" data-i="',' data-i="','c'],
];
async function run(b,html){const bad=[];const f=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'t110-')),'index.html');fs.writeFileSync(f,html);
  const p=await b.newPage({viewport:{width:390,height:600}});await clock.page(p,CLK);const errs=[];p.on('pageerror',e=>errs.push(e.message));
  try{await p.goto('file://'+f);
    const r=await p.evaluate(()=>{const k=window.__kz,D=k.D(),out={};
      Object.assign(D,{onb:true,seenFocus:true,seenFav:true,favP:true,loc:'g',logs:[],start:'2026-09-21',fav:[],never:[],kickDays:[],focus:'bal',emph:'balanced',theme:'plain',tab:'verlauf'});
      Object.keys(D.home).forEach(q=>D.home[q]=true);k.render();
      const tap=(sel,i)=>{const e=document.querySelectorAll(sel)[i||0];if(!e)throw new Error('no '+sel);e.click();};
      const card=i=>document.getElementById('owr-'+i),act=()=>[...document.querySelectorAll('#owf .owx')].map((e,i)=>e.classList.contains('on')?i:-1).filter(i=>i>=0);
      const st=()=>({at:D._ow.at,on:act(),y:Math.round(window.scrollY)});
      const btnIn=(i,a)=>card(i).querySelector('[data-a="'+a+'"]');
      tap('[data-a="owopen"]');
      /* three weighted exercises from the picker (kg per set needs a weight) */
      const names=[];for(let n=0;n<3;n++){tap('[data-a="owpick"]');const all=[...document.querySelectorAll('.adr')].map(e=>e.dataset.n).filter(x=>names.indexOf(x)<0);
        let pick=null;for(const nm of all){tap('[data-a="owx"][data-n="'+nm.replace(/"/g,'\\"')+'"]');const i=D._ow.ex.length-1;if(btnIn(i,'owpw')){pick=nm;break;}tap('[data-a="owrm"]',i);tap('[data-a="owpick"]');}
        if(!pick)return {err:'no weighted exercise in the picker'};names.push(pick);}
      out.n=D._ow.ex.length;
      /* active 1: tap on the title of card 1 */
      card(0).querySelector('b').click();out.s0=st();
      /* a) + Set at exercise 3, scrolled into view */
      card(2).scrollIntoView({block:'end'});const y0=Math.round(window.scrollY);out.y0=y0;const n0=D._ow.ex[2].s.length;
      btnIn(2,'owset').click();out.a=Object.assign(st(),{sets:D._ow.ex[2].s.length-n0});
      /* b) − Set, kg per set */
      btnIn(2,'owsetrm').click();out.b1=st();btnIn(2,'owpw').click();out.b2=Object.assign(st(),{pw:!!D._ow.ex[2].pw});
      /* c) tap on card 2 (its title), then into a set field of card 3 */
      card(1).querySelector('b').click();out.c1=st();
      const inp=card(2).querySelector('input[data-ows]');inp.focus({preventScroll:true});inp.click();out.c2=Object.assign(st(),{focus:document.activeElement===inp});
      /* d) Remove of the active exercise (3) */
      const y1=Math.round(window.scrollY);btnIn(2,'owrm').click();out.d=Object.assign(st(),{y1,n:D._ow.ex.length});
      return out;});
    if(r.err){bad.push('a: '+r.err);return bad;}
    const near=(y,y0)=>Math.abs(y-y0)<=2;
    if(r.n!==3)bad.push('a: '+r.n+' exercises (expected 3)');
    if(r.s0.at!==0||r.s0.on.join()!=='0')bad.push('a: tap on card 1 → active '+r.s0.at+' / frame '+r.s0.on.join());
    if(!(r.y0>0))bad.push('a: the form does not scroll (scrollY '+r.y0+'), the test proves nothing');
    if(r.a.at!==0||r.a.on.join()!=='0')bad.push('a: + Set at exercise 3 moved the active exercise to '+r.a.at+' / frame '+r.a.on.join());
    if(!near(r.a.y,r.y0))bad.push('a: + Set at exercise 3 scrolled '+r.y0+' → '+r.a.y);
    if(r.a.sets!==1)bad.push('a: exercise 3 got '+r.a.sets+' sets more (expected 1)');
    for(const [nm,s] of [['− Set',r.b1],['kg per set',r.b2]]){if(s.at!==0||s.on.join()!=='0')bad.push('b: '+nm+' moved the active exercise to '+s.at);if(!near(s.y,r.y0))bad.push('b: '+nm+' scrolled '+r.y0+' → '+s.y);}
    if(!r.b2.pw)bad.push('b: kg per set did not switch on');
    if(r.c1.at!==1||r.c1.on.join()!=='1')bad.push('c: tap on card 2 → active '+r.c1.at+' / frame '+r.c1.on.join());
    if(!near(r.c1.y,r.y0))bad.push('c: tap on card 2 scrolled '+r.y0+' → '+r.c1.y);
    if(r.c2.at!==2||r.c2.on.join()!=='2')bad.push('c: tap in a field of card 3 → active '+r.c2.at);
    if(!r.c2.focus)bad.push('c: the set field lost the focus');
    if(r.d.n!==2||r.d.at!==-1||r.d.on.length)bad.push('d: Remove of the active exercise → '+r.d.n+' left, active '+r.d.at+' / frame '+r.d.on.join());
    if(!near(r.d.y,r.d.y1))bad.push('d: Remove scrolled '+r.d.y1+' → '+r.d.y);
    errs.forEach(e=>bad.push('a: page error '+e));
  }finally{await p.close();}
  return bad;}
(async()=>{
  let chromium;try{({chromium}=require('playwright'));}catch(e){issue('playwright missing');}
  if(chromium){const b=await chromium.launch();try{
    (await run(b,HTML0)).forEach(issue);
    for(const [n,a,c,u] of MUT){const m=HTML0.split(a).join(c);if(m===HTML0){issue('mutation "'+n+'": code not found');continue;}
      let r;try{r=await run(b,m);}catch(e){r=['crash '+e.message];}
      if(!r.some(x=>x.startsWith(u+':')||x.startsWith('crash')))issue('mutation "'+n+'" stays green');else rep.push('mutation "'+n+'": red ('+u+')');}
  }finally{await b.close();}}
  rep.forEach(r=>console.log(r));
  console.log('=== AUFFÄLLIGKEITEN ('+P.length+') ===');P.forEach(m=>console.log(' - '+m));
  process.exitCode=P.length?1:0;})();
