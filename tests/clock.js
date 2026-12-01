// Test clock (A-085, doctrine "Tests do not age"): one helper for every test with a fixed test day.
// A test with a fixed day sets BOTH clocks of the app to that day:
//   - the app clock (TODAY) through k.today(TD), the moment the app exposes window.__kz,
//   - Date / Date.now of the window (TODAY at start, load() dropping day progress older than 14 days, header date,
//     backup stamps), so nothing in the app reads the real calendar.
// The window clock starts at TD 12:00 local time and runs on in real time (rest timers and hold timers still work).
// Call it in EVERY boot, before the app script runs, so a reload (second boot) is on the test day too:
//   JSDOM:      const clock=require('./clock'); ... const w=dom.window; clock.jsdom(w,TD); w.eval(script);
//   Playwright: await clock.page(page,TD) (or a BrowserContext) before page.goto; page.reload keeps it.
//   Node side:  clock.now(TD) = TD 12:00 local in ms (e.g. a bkTs stamp that must lie on the test day).
// tests/t91.js (test-clock-guard) enforces it: a test with a date literal or k.today(...) uses this helper or says
// "// real clock on purpose: <reason>".
'use strict';
const DAY=/^\d{4}-\d{2}-\d{2}$/;
/* install(w,td) is self-contained: it runs in a JSDOM window and, as source text, in the browser (Playwright). */
function install(w,td){
  var RD=w.Date,T0=new RD(td+'T12:00:00').getTime(),R0=RD.now();
  var now=function(){return T0+(RD.now()-R0);};
  class TestDate extends RD{constructor(...a){if(a.length)super(...a);else super(now());}static now(){return now();}}/*@date*/
  w.Date=TestDate;/*@date*/
  var kz;Object.defineProperty(w,'__kz',{configurable:true,enumerable:true,get:function(){return kz;},
    set:function(v){kz=v;if(v&&typeof v.today==='function')v.today(td);/*@today*/}});
  w.__testDay=td;}
function check(td){if(typeof td!=='string'||!DAY.test(td)||isNaN(new Date(td+'T12:00:00')))throw new Error('clock: test day must be YYYY-MM-DD, got '+td);}
/* JSDOM: call right after creating the window, before w.eval of the app script; again in every further boot. */
function jsdom(w,td){check(td);install(w,td);return td;}
/* Playwright: page or BrowserContext; init scripts run before the app on every load and reload. */
async function page(p,td){check(td);await p.addInitScript({content:'('+install.toString()+')(window,'+JSON.stringify(td)+');'});return td;}
function now(td){check(td);return new Date(td+'T12:00:00').getTime();}
module.exports={jsdom,page,now,install};
