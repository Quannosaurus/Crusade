// Shared boot helper for the JSDOM tests (A-102). One place for what every test did on its own line:
// read the single-file build, open a JSDOM window, put it on the test day (tests/clock.js), run the app script.
//   const TB=require('./boot');
//   const html=TB.html();                          // .build/index.html without <link> tags (pass {links:true} to keep them)
//   const w=TB.window(html,CLK,{url,siv,ls});      // window on the test day, script NOT yet run
//   TB.run(w,html);                                // runs the app script in the window → w.__kz
//   const {w,k,d,errs}=TB.open(html,CLK,o);       // both in one step, with an error collector
//   const p=await TB.page(browser,CLK,errs);      // Playwright page 390×844 on the test day, page errors into errs
// The test day is required: TB.window / TB.open throw without a valid YYYY-MM-DD (the clock helper checks it), so no boot can
// start on the real calendar by accident (t91 test-clock-guard counts TB.window / TB.open as clocked boots).
// Options: url (default https://x.test/), siv (stub scrollIntoView), ls ({key:text} put into localStorage before the script runs),
// errs (true = collect window errors in the returned errs list).
// Order inside window(): window → clock → scrollTo stub → [scrollIntoView stub] → [error collector] → [localStorage] – as every
// test did it by hand. mutate(src,from,to) is the one place for "text mutation of the build": the changed text, or null when
// `from` is not in it (the caller reports that).
'use strict';
const fs=require('fs'),path=require('path');
const clock=require('./clock');/* domguard loads lazily (JSDOM windows only), so Playwright tests do not gain its result line */
const ROOT=path.resolve(__dirname,'..');
const SCRIPT=/<script>([\s\S]*)<\/script>/;
function html(o){const h=fs.readFileSync(path.join(ROOT,'.build/index.html'),'utf8');return o&&o.links?h:h.replace(/<link[^>]*>/g,'');}
function script(h){return h.match(SCRIPT)[1];}
function errs(w){const list=[];w.addEventListener('error',e=>list.push(e.message));return list;}
function window(h,td,o){o=o||{};
  const {JSDOM}=require('./domguard');const dom=new JSDOM(h,{runScripts:'outside-only',url:o.url||'https://x.test/'});const w=dom.window;
  clock.jsdom(w,td);w.scrollTo=()=>{};
  if(o.siv)w.HTMLElement.prototype.scrollIntoView=function(){};
  w.__errs=o.errs?errs(w):null;
  if(o.ls)Object.keys(o.ls).forEach(q=>w.localStorage.setItem(q,o.ls[q]));
  return w;}
function run(w,h){w.eval(script(h));return w.__kz;}
function open(h,td,o){const w=window(h,td,Object.assign({errs:true},o||{}));const k=run(w,h);return {w,k,d:w.document,errs:w.__errs};}
/* Playwright: a 390×844 page on the test day (clock.page before any load, so reloads stay on it) that collects page errors in errs;
   o.viewport / o.label change the size / prefix the messages. Network guards (tests/netguard.js) stay the caller's line. */
async function page(b,td,errs,o){o=o||{};const p=await b.newPage({viewport:o.viewport||{width:390,height:844}});await clock.page(p,td);
  p.on('pageerror',e=>errs.push((o.label||'')+e.message));return p;}
function mutate(src,from,to){if(typeof from==='function'){const r=from(src);return r===src?null:r;}return src.includes(from)?src.replace(from,to):null;}
module.exports={html,script,errs,window,run,open,page,mutate,ROOT};
