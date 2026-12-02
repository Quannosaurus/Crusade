/* ================= Ranks, honours and statistics ================= */
var XPB={EX:30,OW:40,KA:40,KB:40,KC:40,CH:45,TE:45,SK:30,HO:30,HK:20,RS:15,DL:20,KI:35,RE:20,RH:30,RI:35,MO:10};
function xpOf(l){var x=XPB[l.id]||15;if(l.km)x+=Math.round(l.km*(l.id==="RH"?3:2));if(l.abs)x+=5;if(l.pr)x+=15*l.pr;return x;}
function xpTotal(){return D.logs.reduce(function(a,l){return a+xpOf(l);},0);}
var RANKS=[[0,"Aspirant"],[200,"Neophyte"],[600,"Initiate"],[1400,"Crusader"],[2800,"Veteran Crusader"],[4800,"Sword of the Crusade"],[7500,"Castellan"],[11000,"Marshal"],[16000,"Emperor's Champion"]];
function rankOf(xp){var i=0;RANKS.forEach(function(r,j){if(xp>=r[0])i=j;});return i;}
/* A-046: after the highest rank a further stage every 8,000 XP, own name per theme plus a number (passive) */
var RKSTEP=8000,RKX={templar:"Hero of the Crusade",sanguine:"Angel of the Host",sisters:"Living Saint",slaanesh:"Exalted One",nurgle:"Grandfather's Chosen",plain:"Legend",love:"Forever Strong"};
function rankExt(xp){var top=RANKS[RANKS.length-1][0];return xp>=top+RKSTEP?Math.floor((xp-top)/RKSTEP):0;}
function rankLabel(xp){var e=rankExt(xp);return e?(RKX[thKey()]||RKX.templar)+" "+e:rankName(rankOf(xp));}
function afterLog(rk0,prs,lg){var xp=xpTotal(),rk=rankOf(xp),m="",xe=rankExt(xp);
  if(rk>rk0) m="Rank up: "+rankName(rk)+"! "+((TH().ups&&TH().ups[rk])||TH().up);
  else if(xe){var ll=D.logs[D.logs.length-1];if(xe>rankExt(xp-(ll?xpOf(ll):0)))m="Rank up: "+rankLabel(xp)+"! "+TH().up;}
  else if(prs&&prs.length) m=W("newrec")+prs.slice(0,2).join(" · ");
  D.honSeen=D.honSeen||[];var nh=honours().filter(function(h){return h.got&&D.honSeen.indexOf(h.k)<0;});
  if(nh.length){nh.forEach(function(h){D.honSeen.push(h.k);});m=(m?m+" ":"")+W("newhon")+nh.map(function(h){return h.n;}).join(", ")+".";}
  var nt=[];honTiers().forEach(function(t){for(var i=1;i<=t.tier;i++){var kk=t.k+i;if(D.honSeen.indexOf(kk)<0){D.honSeen.push(kk);if(i===t.tier)nt.push(t.n);}}});if(nt.length)m=(m?m+" ":"")+W("newhon")+nt.join(", ")+".";
  var gm=goalCheck(lg);if(gm)m=(m?m+" ":"")+gm;
  D._toastX=m;
}
function weekKey(s){var d=pd(s),wd=(d.getDay()+6)%7;return addD(s,-wd);}
function streaks(){
  var days={},mo={};D.logs.forEach(function(l){days[l.d]=1;if(l.id==="MO")mo[l.d]=1;});
  /* P-7: paused days bridge a streak (no loss, no gain). */
  function run(set){var n=0,best=0,cur=0,dd=addD(TODAY,set[TODAY]?0:-1);for(var g=0;g<800&&(set[dd]||pausedDay(dd));g++){if(set[dd])n++;dd=addD(dd,-1);}
    Object.keys(set).sort().forEach(function(k,i,a){cur=(i&&(diff(a[i-1],k)===1||pausedIn(addD(a[i-1],1),k)===diff(a[i-1],k)-1))?cur+1:1;best=Math.max(best,cur);});return {now:n,best:best};}
  var wk={};D.logs.forEach(function(l){if(l.id!=="MO"){var k=weekKey(l.d);wk[k]=(wk[k]||0)+1;}});
  var w=0,ww=weekKey(TODAY);if((wk[ww]||0)<3)ww=addD(ww,-7);for(var g2=0;g2<200;g2++){if((wk[ww]||0)>=3)w++;else if(!pausedIn(ww,addD(ww,7)))break;ww=addD(ww,-7);}
  return {day:run(days),mo:run(mo),weeks:w};
}
function honours(){
  var L=D.logs,km=L.reduce(function(a,l){return a+(l.km||0);},0),tb=L.filter(function(l){return l.abs;}).length,prn=L.reduce(function(a,l){return a+(l.pr||0);},0),st=streaks(),p=D.profile;
  var hn=TH().hon||{};function H(k,n,d,got,prog){return {k:k,n:hn[k]||n,d:d,got:!!got,prog:prog||""};}
  return [H("first","First Oath","Log your first entry",L.length>=1),
    H("dawn","Dawn Vigil","Morning routine 7 days in a row",st.mo.best>=7,Math.min(st.mo.best,7)+"/7"),
    H("week","Iron Week","An entry every day for 7 days",st.day.best>=7,Math.min(st.day.best,7)+"/7"),
    H("unbroken","Unbroken","4 weeks in a row with 3+ sessions",st.weeks>=4,Math.min(st.weeks,4)+"/4"),
    H("pilgrim","Pilgrim","Run a marathon distance in total",km>=42.2,Math.min(Math.round(km),42)+"/42 km"),
    H("march","Long March","Run 100 km in total",km>=100,Math.min(Math.round(km),100)+"/100 km"),
    H("zealot","Blitz Master","25 Core Blitzes",tb>=25,Math.min(tb,25)+"/25"),
    H("trial","Trial of Strength","Complete a test day",L.some(function(l){return l.id==="TE";})),
    H("records","Record Breaker","Set 10 personal records",prn>=10,Math.min(prn,10)+"/10"),
    H("centurion","Centurion","100 entries",L.length>=100,Math.min(L.length,100)+"/100"),
    H("ascend","Ascension","Your first clean muscle-up",p.mu>=1),
    H("inverted","World Upside Down","Freestanding handstand for 10 s",p.hsf>=10,Math.min(p.hsf||0,10)+"/10 s"),
    H("lever","Lever of Faith","Front lever or planche: advanced tuck",(p.flSt||0)>=2||(p.plSt||0)>=2)];
}
/* A-046: six tiered honours (passive), seen tiers in honSeen as "<key><tier>"; a tier once reached stays */
var HTIER=[["t_ent","Chronicler","Logbook","entries",[100,500,1000,2000]],["t_km","Pilgrim's Road","Distance","km",[100,500,1000,2000]],["t_wks","Steadfast","Consistency","weeks with 3+ sessions in a row",[4,26,52,104]],
  ["t_yrs","Veteran of Years","Years","years of training",[1,2,3]],["t_rec","Record Keeper","Records","records",[10,50,100]],["t_blz","Blitz Zealot","Core Blitz","Core Blitzes",[25,100,250]]],ROMAN=["","I","II","III","IV"];
function honTiers(){var L=D.logs,st=streaks(),pl=thKey()==="plain"||thKey()==="love",seen=D.honSeen||[];
  var first=L.length?L[0].d:TODAY,v={t_ent:L.length,t_km:Math.round(L.reduce(function(a,l){return a+(l.km||0);},0)),t_wks:st.weeks,t_yrs:Math.floor(diff(first,TODAY)/365),t_rec:L.reduce(function(a,l){return a+(l.pr||0);},0),t_blz:L.filter(function(l){return l.abs;}).length};
  return HTIER.map(function(t){var tier=0;t[4].forEach(function(x,i){if(v[t[0]]>=x||seen.indexOf(t[0]+(i+1))>=0)tier=i+1;});var nx=t[4][tier];
    return {k:t[0],n:(pl?t[2]:t[1])+(tier?" "+ROMAN[tier]:""),tier:tier,max:t[4].length,v:v[t[0]],next:nx||0,u:t[3],d:nx?"Next: "+nx+" "+t[3]+" ("+Math.min(v[t[0]],nx)+"/"+nx+")":"Highest tier reached"};});}
/* areas trained per session type: used for balance and focus advice */
var AREA={KA:{pull:1,push:1,skill:1},KB:{pull:1,push:1,skill:1},KC:{legs:1,pull:1,core:1},CH:{pull:1,push:1,legs:1},SK:{skill:1},HO:{push:1,pull:1,legs:1},HK:{skill:1,mob:1},RS:{mob:1},MO:{mob:1},RE:{run:1},RH:{run:1},RI:{run:1},KI:{kick:1,legs:1},DL:{pull:1,push:1},TE:{pull:1,push:1}};
var AREAN={pull:"Pull",push:"Push",legs:"Legs",core:"Core",skill:"Skills",mob:"Mobility",run:"Running",kick:"Kickboxing"};
function areaTargets(){var F=D.focus,sk=selSk().length>0,k=D.kickDays.length*4;
  var t={pull:12,push:12,legs:4,core:20,skill:sk?16:0,mob:28,run:10,kick:k};
  if(F==="str"){t.pull=14;t.push=14;t.legs=6;t.run=0;}
  if(F==="run"){t.pull=8;t.push=8;t.legs=6;t.run=16;}
  return t;}
function areaCounts(days){var c={pull:0,push:0,legs:0,core:0,skill:0,mob:0,run:0,kick:0};
  D.logs.forEach(function(l){var x=diff(l.d,TODAY);if(x<0||x>=days)return;var a=AREA[l.id]||{};Object.keys(a).forEach(function(k){c[k]++;});if(l.abs)c.core++;if(l.sk&&l.sk.length&&!a.skill)c.skill++;});
  return c;}
function insights(){
  var out=[],t=areaTargets(),c=areaCounts(28),act=D.logs.filter(function(l){return diff(l.d,TODAY)<28;}).length;
  if(act<3){out.push(["info","Log a few more sessions and this page starts showing where to focus."]);return out;}
  var gaps=Object.keys(t).filter(function(k){return t[k]>0;}).map(function(k){return [k,c[k]/t[k]];}).sort(function(a,b){return a[1]-b[1];});
  gaps.slice(0,2).forEach(function(g){if(g[1]<0.6)out.push(["focus",AREAN[g[0]]+" falls behind: "+c[g[0]]+" of about "+t[g[0]]+" in 4 weeks. Give it priority next."]);});
  selSk().concat(D.skills.mu?["mu"]:[]).forEach(function(k){var d=skLast(k,addD(TODAY,1));if(d>=8&&d<99)out.push(["focus",SKN[k]+" has rested for "+d+" days. Skills fade fast, keep the sessions short and frequent."]);});
  var st=Object.keys(D.ex).map(function(k){return D.ex[k];}).filter(function(e){return (e.stall||0)>=2;});
  st.slice(0,2).forEach(function(e){out.push(["warn",e.n+": no progress "+e.stall+" times. Swap the variation or take a lighter week."]);});
  var lim=D.logs.filter(function(l){return diff(l.d,TODAY)<14&&(l.rpe||0)>=10;}).length;
  if(lim>=4)out.push(["warn",lim+" sessions at the limit in 2 weeks. Sleep, food and an easy day bring more progress than another hard one."]);
  var ks=kmStat();if(ks.n>=2&&ks.avg>0&&ks.cur>1.3*ks.avg)out.push(["info","Running "+fmtKg(ks.cur)+" km this week, more than 30 % above your 4-week average of "+fmtKg(ks.avg)+" km. Keep the next runs easy."]);
  var rl=D.logs.filter(function(l){return l.rd&&diff(l.d,TODAY)<28;});if(rl.length>=3){var rc=[0,0,0,0];rl.forEach(function(l){rc[l.rd]++;});out.push([rc[3]>=3?"warn":"info","Readiness over 4 weeks: good "+rc[1]+" · normal "+rc[2]+" · tired "+rc[3]+"."+(rc[3]>=3?" Tired often: sleep and an easier week bring more than pushing through.":"")]);}
  var ls=loadStat();if(ls.n>=2&&ls.avg>0&&ls.cur>1.5*ls.avg)out.push([ls.lim>=2?"warn":"info","Load this week "+ls.cur+", "+(Math.round(ls.cur/ls.avg*10)/10)+"× your 4-week average"+(ls.lim>=2?", with "+ls.lim+" sessions at the limit":"")+". Plan an easy day before the next hard one."]);
  var mo=D.logs.filter(function(l){return l.id==="MO"&&diff(l.d,TODAY)<7;}).length;
  if(mo<4)out.push(["focus","Morning routine "+mo+" of 7 days this week. Even the short 7-minute version counts."]);
  var prs=D.logs.filter(function(l){return diff(l.d,TODAY)<28;}).reduce(function(a,l){return a+(l.pr||0);},0);
  if(prs)out.push(["good",prs+" new personal record"+(prs>1?"s":"")+" in the last 4 weeks. The method works."]);
  var ok=gaps.filter(function(g){return g[1]>=1;}).map(function(g){return AREAN[g[0]];});
  if(ok.length)out.push(["good","On target: "+ok.join(", ")+"."]);
  return out;}
/* ---- small SVG charts (no libraries) ---- */
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function dLab(s){var d=pd(s);return d.getDate()+" "+MON[d.getMonth()];}
/* A-038: date with the year once it is not in the current year (Chronicle, records, goal archive, pause dates). */
function dLabY(s){var d=pd(s);return dLab(s)+(d.getFullYear()!==pd(TODAY).getFullYear()?" "+d.getFullYear():"");}
function heatmap(){
  var start=addD(weekKey(TODAY),-11*7),cells="",cnt={};
  D.logs.forEach(function(l){cnt[l.d]=cnt[l.d]||{n:0,mo:0,hard:0};if(l.id==="MO")cnt[l.d].mo=1;else{cnt[l.d].n++;if((l.rpe||0)>=8)cnt[l.d].hard=1;}});
  for(var w=0;w<12;w++)for(var d=0;d<7;d++){var s=addD(start,w*7+d);if(s>TODAY)continue;var c=cnt[s],lv=!c?0:(c.n===0?1:(c.n>=2||c.hard?3:2));
    var tip=dLab(s)+": "+(!c?"rest":(c.n?c.n+" session"+(c.n>1?"s":""):"")+(c.mo?(c.n?" + ":"")+"morning routine":""));
    cells+='<rect class="hm l'+lv+'" x="'+(w*25+2)+'" y="'+(d*25+2)+'" width="21" height="21" rx="4"><title>'+esc(tip)+'</title></rect>';}
  var lab=["Mon","","Wed","","Fri","","Sun"].map(function(t,i){return t?'<text class="ax" x="304" y="'+(i*25+17)+'">'+t+'</text>':'';}).join("");
  return '<svg class="chart" viewBox="0 0 330 178" role="img" aria-label="Training calendar of the last 12 weeks">'+cells+lab+'</svg>'+
    '<div class="lg"><span><i class="hm l1"></i>Morning only</span><span><i class="hm l2"></i>Session</span><span><i class="hm l3"></i>Hard or 2+</span></div>';
}
function barChart(vals,labs,unit,aria,ref){
  var W=320,H=150,pl=8,pb=22,mx=Math.max.apply(null,vals.concat([1,ref||0])),bw=(W-pl*2)/vals.length,h='';
  [0.5,1].forEach(function(f){var y=H-pb-(H-pb-14)*f;h+='<line class="gr" x1="0" x2="'+W+'" y1="'+y+'" y2="'+y+'"/><text class="ax" x="'+W+'" y="'+(y-3)+'" text-anchor="end">'+Math.round(mx*f*10)/10+'</text>';});
  vals.forEach(function(v,i){var bh=(H-pb-14)*v/mx,x=pl+i*bw+2;h+='<path class="br'+(i===vals.length-1?" cur":"")+'" d="'+rbar(x,H-pb-bh,bw-4,bh)+'"><title>'+esc(labs[i]+": "+(Math.round(v*10)/10)+" "+unit)+'</title></path>';
    if(i%3===2||i===vals.length-1)h+='<text class="ax" x="'+(x+(bw-4)/2)+'" y="'+(H-6)+'" text-anchor="middle">'+labs[i]+'</text>';});
  if(ref>0){var ry=H-pb-(H-pb-14)*ref/mx;h+='<line class="rf" x1="0" x2="'+W+'" y1="'+ry+'" y2="'+ry+'"><title>'+esc("Average: "+Math.round(ref)+" "+unit)+'</title></line>';}
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(aria)+'"><line class="bl" x1="0" x2="'+W+'" y1="'+(H-pb)+'" y2="'+(H-pb)+'"/>'+h+'</svg>';
}
function rbar(x,y,w,h){if(h<=0)return "M"+x+" "+y+"h"+w;var r=Math.min(4,h,w/2);return "M"+x+" "+(y+h)+"V"+(y+r)+"Q"+x+" "+y+" "+(x+r)+" "+y+"H"+(x+w-r)+"Q"+(x+w)+" "+y+" "+(x+w)+" "+(y+r)+"V"+(y+h)+"Z";}
function lineChart(pts,unit,aria,lowBetter){
  var W=320,H=160,pl=34,pr=10,pt=12,pb=24,ys=pts.map(function(p){return p.y;}),mn=Math.min.apply(null,ys),mx=Math.max.apply(null,ys);if(mn===mx){mn-=1;mx+=1;}
  var pad=(mx-mn)*0.15;mn-=pad;mx+=pad;var n=pts.length;
  function X(i){return pl+(n===1?0:(W-pl-pr)*i/(n-1));}function Y(v){var f=(v-mn)/(mx-mn);if(lowBetter)f=1-f;return H-pb-(H-pb-pt)*f;}
  var h='';[0,0.5,1].forEach(function(f){var v=lowBetter?mx-(mx-mn)*f:mn+(mx-mn)*f,y=H-pb-(H-pb-pt)*f;h+='<line class="gr" x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'"/><text class="ax" x="'+(pl-4)+'" y="'+(y+3)+'" text-anchor="end">'+(unit==="pace"?fmtPace(v):Math.round(v*10)/10)+'</text>';});
  h+='<polyline class="ln" points="'+pts.map(function(p,i){return X(i).toFixed(1)+","+Y(p.y).toFixed(1);}).join(" ")+'"/>';
  pts.forEach(function(p,i){h+='<circle class="pt'+(i===n-1?" cur":"")+'" cx="'+X(i).toFixed(1)+'" cy="'+Y(p.y).toFixed(1)+'" r="4.5"><title>'+esc(p.t)+'</title></circle>';});
  h+='<text class="ax" x="'+pl+'" y="'+(H-6)+'">'+esc(pts[0].l)+'</text><text class="ax" x="'+(W-pr)+'" y="'+(H-6)+'" text-anchor="end">'+esc(pts[n-1].l)+'</text>';
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(aria)+'">'+h+'</svg>';
}
function fmtPace(p){return Math.floor(p)+":"+pad(Math.round((p%1)*60)%60);}
function tableView(head,rows){return '<details class="tv"><summary>Show as table</summary><table><thead><tr>'+head.map(function(x){return '<th>'+esc(x)+'</th>';}).join("")+'</tr></thead><tbody>'+rows.map(function(r){return '<tr>'+r.map(function(x){return '<td>'+esc(x)+'</td>';}).join("")+'</tr>';}).join("")+'</tbody></table></details>';}
function exSeries(){var S={};D.logs.forEach(function(l){if(!l.ex)return;Object.keys(l.ex).forEach(function(k){(S[k]=S[k]||[]).push({d:l.d,r:l.ex[k][0],w:l.ex[k][1]});});});return S;}
function exName(k){return (D.pr[k]&&D.pr[k].n)||(D.ex[k]&&D.ex[k].n)||k;}
function rankHTML(){var xp=xpTotal(),rk=rankOf(xp),nx=RANKS[rk+1],st=streaks(),h='',top=RANKS[RANKS.length-1][0],xe=rankExt(xp),nxx=top+(xe+1)*RKSTEP,b0=xe?top+xe*RKSTEP:top;
  var prog=nx?Math.round(100*(xp-RANKS[rk][0])/(nx[0]-RANKS[rk][0])):Math.round(100*(xp-b0)/(nxx-b0));
  h+='<div class="sec"><div class="rank"><div class="rk-ic" aria-hidden="true"><svg viewBox="0 0 100 100" width="52" height="52">'+TH().emb+'</svg></div><div class="rk-b"><span class="eyebrow">'+W("rank")+'</span><b>'+esc(rankLabel(xp))+'</b><svg class="pbar" viewBox="0 0 100 8" preserveAspectRatio="none" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+prog+'" aria-label="Progress to next rank"><rect class="p0" width="100" height="8" rx="4"/><rect class="p1" width="'+prog+'" height="8" rx="4"/></svg><span class="muted">'+xp+' XP'+(nx?' · '+(nx[0]-xp)+' XP to '+rankName(rk+1):' · '+(nxx-xp)+' XP to '+esc((RKX[thKey()]||RKX.templar)+" "+(xe+1)))+'</span></div></div>'+
    '<div class="tally"><div class="t"><b>'+st.day.now+(st.day.now===1?' day':' days')+'</b>Current streak</div><div class="t"><b>'+st.weeks+(st.weeks===1?' week':' weeks')+'</b>Weeks with 3+ sessions</div><div class="t"><b>'+st.mo.now+'</b>Morning streak</div></div></div>';
  return h;}
/* A-046: period for calendar, load and kilometres: 12 weeks (weekly), 1 year or everything (monthly values) */
var MONN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
/* A-055 b: the period choice is kept in D.per, so it travels with the backup (cleanImport: 12w, 1y, all; missing = 12w). */
function perNow(){return D.per==="1y"||D.per==="all"?D.per:"12w";}
function perName(){return {"12w":"12 weeks","1y":"1 year",all:"everything"}[perNow()];}
function monLab(m){return MONN[+m.slice(5,7)-1]+" "+m.slice(2,4);}
function perHTML(){return '<div class="chips per" role="group" aria-label="Period">'+[["12w","12 weeks"],["1y","1 year"],["all","All"]].map(function(x){var on=perNow()===x[0];return '<button type="button" class="b sm'+(on?" on":"")+'" data-a="per" data-v="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join("")+'</div>';}
function perMonths(){var cur=TODAY.slice(0,7),first=D.logs.length?D.logs[0].d.slice(0,7):cur,ms=[],y=+cur.slice(0,4),mo=+cur.slice(5,7);
  var n=perNow()==="1y"?12:Math.max(1,(y-+first.slice(0,4))*12+mo-+first.slice(5,7)+1);for(var i=n-1;i>=0;i--){var t=(y*12+mo-1)-i;ms.push(Math.floor(t/12)+"-"+pad(t%12+1));}
  var ix={};ms.forEach(function(m,i){ix[m]=i;});var r={l:ms.map(monLab),m:ms,n:ms.map(function(){return 0;}),km:ms.map(function(){return 0;}),ld:ms.map(function(){return 0;})};
  D.logs.forEach(function(l){var i=ix[l.d.slice(0,7)];if(i==null||l.d>TODAY)return;if(l.id!=="MO")r.n[i]++;r.km[i]+=l.km||0;r.ld[i]+=logLoad(l);});r.km=r.km.map(function(x){return Math.round(x*10)/10;});r.ld=r.ld.map(Math.round);return r;}
/* A-046: year review card under Status – by itself after 52 weeks (the last 12 months) and in January (the year before) */
function yearRev(){var L=D.logs;if(!L.length)return null;var y=+TODAY.slice(0,4),f,t,lab;
  if(TODAY.slice(5,7)==="01"&&L.some(function(l){return l.d.slice(0,4)===String(y-1);})){f=(y-1)+"-01-01";t=(y-1)+"-12-31";lab="Your year "+(y-1);}
  else if(diff(L[0].d,TODAY)>=364){f=addD(TODAY,-364);t=TODAY;lab="Your last 12 months";}else return null;
  var P=L.filter(function(l){return l.d>=f&&l.d<=t;}),days={};P.forEach(function(l){days[l.d]=1;});var best=0,cur=0,prev=null;Object.keys(days).sort().forEach(function(d){cur=prev&&diff(prev,d)===1?cur+1:1;best=Math.max(best,cur);prev=d;});
  return {lab:lab,ses:P.filter(function(l){return l.id!=="MO";}).length,km:Math.round(P.reduce(function(a,l){return a+(l.km||0);},0)),rec:P.reduce(function(a,l){return a+(l.pr||0);},0),goals:(D.goalsDone||[]).filter(function(g){return g.r==="f"&&g.d>=f&&g.d<=t;}).length,streak:best,f:f,t:t};}
function yearHTML(){var r=yearRev();if(!r)return "";return '<div class="sec yrev"><h3>'+esc(r.lab)+'</h3><div class="tally"><div class="t"><b>'+r.ses+'</b>Sessions</div><div class="t"><b>'+r.km+' km</b>Running</div><div class="t"><b>'+r.rec+'</b>Records</div><div class="t"><b>'+r.goals+'</b>Goals reached</div><div class="t"><b>'+r.streak+(r.streak===1?' day':' days')+'</b>Longest streak</div></div></div>';}
function tierHTML(){var T=honTiers();return '<div class="sec"><h3>'+esc(W("honours"))+' · tiers</h3><div class="hon tiers">'+T.map(function(x){return '<div class="hn'+(x.tier?" got":"")+'"><span class="hi" aria-hidden="true">'+(x.tier?ROMAN[x.tier]:"○")+'</span><b>'+esc(x.n)+'</b><span>'+esc(x.d)+'</span></div>';}).join("")+'</div></div>';}
function statsHTML(){var h='';
  var ins=insights();
  h+='<div class="sec"><h3>'+W("focus")+'</h3>'+ins.map(function(x){return '<p class="ins '+x[0]+'"><span class="ii" aria-hidden="true">'+({focus:"➜",warn:"!",good:"✓",info:"i"}[x[0]])+'</span><span>'+esc(x[1])+'</span></p>';}).join("")+'</div>';
  var t=areaTargets(),c=areaCounts(28);
  h+='<div class="sec"><h3>Balance · last 4 weeks</h3><p class="muted">Sessions per area against the target for your focus. The tick marks the target.</p>'+
    Object.keys(t).filter(function(k){return t[k]>0;}).map(function(k){var f=Math.min(1.25,c[k]/t[k]);return '<div class="bal"><span>'+AREAN[k]+'</span><svg class="bt" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><rect class="b0" width="100" height="12" rx="6"/><rect class="b1" width="'+Math.round(f/1.25*100)+'" height="12" rx="6"/><rect class="tk" x="79.5" y="0" width="1.4" height="12"/></svg><b>'+c[k]+'/'+t[k]+'</b></div>';}).join("")+'</div>';
  var mon=perNow()!=="12w",pm=mon?perMonths():null;
  var wk=[],wl=[],km=[];for(var i=11;i>=0;i--){var ws=addD(weekKey(TODAY),-i*7);wl.push(dLab(ws));wk.push(D.logs.filter(function(l){return l.id!=="MO"&&l.d>=ws&&l.d<addD(ws,7);}).length);km.push(D.logs.filter(function(l){return l.d>=ws&&l.d<addD(ws,7);}).reduce(function(a,l){return a+(l.km||0);},0));}
  if(mon){wk=pm.n;wl=pm.l;km=pm.km;}
  h+='<div class="sec"><h3>'+(mon?'Sessions per month':'Sessions per week')+'</h3>'+perHTML()+barChart(wk,wl,"sessions",mon?"Training sessions per month, "+perName():"Training sessions per week, last 12 weeks")+tableView([mon?"Month":"Week of","Sessions"],wl.map(function(x,i){return [x,wk[i]];}))+'</div>';
  var ld=[];for(var j=11;j>=0;j--)ld.push(Math.round(weekLoad(addD(weekKey(TODAY),-j*7))));var lst=loadStat();if(mon)ld=pm.ld;
  h+='<div class="sec"><h3>'+esc(W("load"))+'</h3><p class="muted">How hard × minutes, every session, run, class and activity. This week '+lst.cur+(mon?' · chart: '+perName()+' in monthly sums':(lst.n?' · 4-week average '+lst.avg+' (dashed line)':''))+'. Weeks without training do not count for the average.</p>'+barChart(ld,wl,"load",mon?"Load per month, "+perName():"Weekly load, last 12 weeks",mon?null:lst.avg)+tableView([mon?"Month":"Week of","Load"],wl.map(function(x,i){return [x,ld[i]];}))+'</div>';
  var S=exSeries(),keys=Object.keys(S).filter(function(k){return S[k].length>=2;}).sort(function(a,b){return S[b].length-S[a].length;});
  h+='<div class="sec"><h3>Exercise progress</h3>';
  if(!keys.length) h+='<p class="muted">Appears once an exercise has been logged twice.</p>';
  else{var sel=keys.indexOf(D.statEx)>=0?D.statEx:keys[0],ser=S[sel],useW=ser.some(function(p){return p.w>0;});
    h+='<label class="lab" for="statex">Exercise</label><select id="statex" data-a="statex">'+keys.map(function(k){return '<option value="'+esc(k)+'"'+(k===sel?" selected":"")+'>'+esc(exName(k))+'</option>';}).join("")+'</select>';
    var pts=ser.map(function(p){return {y:useW?p.w:p.r,l:dLab(p.d),t:dLab(p.d)+": "+p.r+(p.w?" × "+fmtKg(p.w)+" kg":"")};});
    /* A-046: from 40 points the chart shows the best value per month */
    var mb=pts.length>=40;if(mb){var MB={},MO=[];ser.forEach(function(p,i){var m=p.d.slice(0,7);if(!MB[m]){MB[m]=pts[i];MO.push(m);}else if(pts[i].y>MB[m].y)MB[m]=pts[i];});pts=MO.map(function(m){var x=MB[m];return {y:x.y,l:monLab(m),t:monLab(m)+" best: "+x.t.replace(/^[^:]*: /,"")};});}
    var first=pts[0].y,last=pts[pts.length-1].y,dv=Math.round((last-first)*10)/10;
    h+='<p class="muted">'+(useW?"Weight in kg":"Best set")+' · '+(dv>0?'+'+dv+' since '+pts[0].l:(dv<0?dv+' since '+pts[0].l:'level since '+pts[0].l))+'</p>'+(mb?'<p class="muted mbest">Best value per month</p>':'')+lineChart(pts,"",exName(sel)+" progress")+tableView(["Date","Best set"],ser.map(function(p){return [dLabY(p.d),p.r+(p.w?" × "+fmtKg(p.w)+" kg":"")];}));}
  h+='</div>';
  if(D.focus!=="str"||D.logs.some(function(l){return l.km;})){
    var runs=D.logs.filter(function(l){return l.km>0&&l.min>0;}).slice(-15);
    var kst=kmStat(),r28=D.logs.filter(function(l){return isRun(l)&&diff(l.d,TODAY)<28&&diff(l.d,TODAY)>=0;}),ez=r28.filter(function(l){return !hardRunL(l);}).length;
    h+='<div class="sec"><h3>Running</h3><p class="muted">This week '+fmtKg(kst.cur)+' km'+(mon?' · chart: '+perName()+' in monthly sums':(kst.n?' · 4-week average '+fmtKg(kst.avg)+' km (dashed line)':''))+(r28.length?' · easy share '+Math.round(100*ez/r28.length)+' % of '+r28.length+' runs in 4 weeks':'')+'.</p>'+barChart(km,wl,"km",mon?"Kilometres per month, "+perName():"Kilometres per week, last 12 weeks",mon?null:kst.avg);
    if(runs.length>=2){h+='<p class="muted">Pace per run (higher is faster)</p>'+lineChart(runs.map(function(l){return {y:l.min/l.km,l:dLab(l.d),t:dLab(l.d)+": "+fmtKg(l.km)+" km in "+pace(l)};}),"pace","Running pace per run",true);}
    h+=tableView(["Week of","km"],wl.map(function(x,i){return [x,Math.round(km[i]*10)/10];}))+'</div>';}
  var H=honours();
  h+='<div class="sec"><h3>'+W("honours")+' · '+H.filter(function(x){return x.got;}).length+' of '+H.length+'</h3><div class="hon">'+H.map(function(x){return '<div class="hn'+(x.got?" got":"")+'"><span class="hi" aria-hidden="true">'+(x.got?"✠":"○")+'</span><b>'+esc(x.n)+'</b><span>'+esc(x.d)+(x.got?"":(x.prog?" · "+x.prog:""))+'</span><span class="vh">'+(x.got?"earned":"not yet")+'</span></div>';}).join("")+'</div></div>';
  h+=tierHTML();
  var prl=Object.keys(D.pr).filter(function(k){return D.pr[k].n;}).map(function(k){return D.pr[k];}).sort(function(a,b){return a.d<b.d?1:-1;}).slice(0,8);
  if(prl.length)h+='<div class="sec"><h3>'+W("records")+'</h3>'+prl.map(function(e){return '<div class="log"><span>'+esc(e.n)+'</span><b>'+e.r+(e.w?" × "+fmtKg(e.w)+" kg":"")+'</b><span class="muted">'+dLabY(e.d)+'</span></div>';}).join("")+'</div>';
  return h;
}
function weekTally(){
  var w=D.logs.filter(function(l){var x=diff(l.d,TODAY);return x>=0&&x<=6;});
  function n(f){return w.filter(f).length;}
  var sk=selSk().length?4:0,F=D.focus,T2=F==="run"?[["Strength sessions",n(function(l){return STR[l.id];}),2],["Easy run",n(function(l){return l.id==="RE";}),3],["Intervals",n(function(l){return l.id==="RI";}),1],["Long run",n(function(l){return l.id==="RH";}),1],["Skill training",n(function(l){return l.sk?l.sk.length>0:HASHS[l.id];}),sk?2:0]]:
    [[NAMES.KA,n(function(l){return l.id==="KA";}),1],[NAMES.KB,n(function(l){return l.id==="KB";}),1],[NAMES.KC+" / Skill Trial",n(function(l){return l.id==="KC"||l.id==="CH";}),1],["Skill training",n(function(l){return l.sk?l.sk.length>0:HASHS[l.id];}),sk],["Easy run",n(function(l){return l.id==="RE";}),F==="str"?0:1],["Hard run",n(function(l){return l.id==="RH"||l.id==="RI";}),F==="str"?0:1]];
  T2=T2.concat([["Kickboxing",n(function(l){return l.id==="KI";}),D.kickDays.length],["Core Blitz",n(function(l){return l.abs;}),5],["Morning routine",n(function(l){return l.id==="MO";}),7]]);
  return '<div class="sec"><h3>This week</h3><div class="tally">'+T2.filter(function(t){return t[2]>0;}).map(function(t){return '<div class="t'+(t[1]>=t[2]?' met':'')+'"><b>'+t[1]+' / '+t[2]+(t[1]>=t[2]?' ✓':'')+'</b>'+t[0]+'</div>';}).join("")+'</div></div>';
}
function latestHTML(){var h='';
  var ex=Object.keys(D.ex).map(function(k){return D.ex[k];}).filter(function(e){return e.n;}).sort(function(a,b){return a.d<b.d?1:-1;}).slice(0,10);
  if(ex.length) h+='<div class="sec"><h3>Latest values</h3>'+ex.map(function(e){return '<div class="log"><span>'+esc(e.n)+'</span><b>'+e.r+(e.w?' × '+fmtKg(e.w)+' kg':'')+'</b></div>';}).join("")+'</div>';
  return h;}
function vVerlauf(){var mon=perNow()!=="12w",pm=mon?perMonths():null;var h='<div class="card"><div class="sec"><h2>'+esc(W("chron"))+'</h2>'+(D.logs.length?(mon?'<h3>Training calendar · '+perName()+'</h3>'+perHTML()+barChart(pm.n,pm.l,"sessions","Training sessions per month, "+perName()):'<h3>Training calendar · 12 weeks</h3>'+perHTML()+heatmap()):'<p class="muted empty">Nothing logged yet. Every session, run and class you log appears here, with a calendar of your training days.</p>')+'</div>';
  h+='<div class="sec"><h3>All entries</h3>'+owBtn()+blHTML();
  /* A-046: older entries are built only on request, 50 at a time */
  var nl=D.logs.length,shown=Math.min(nl,20+(D._chn||0)),rev=D.logs.slice(nl-shown).reverse();rev.forEach(function(l,ri){var i=nl-1-ri;
    h+='<div class="log"><b>'+esc(l.t)+(l.tg?' <i class="tag tgm">Together</i>':'')+(l.id==="EX"&&own(EXA,l.xa)?' <i class="tag exm">'+esc(W("exp")+" · "+EXA[l.xa])+'</i>':'')+'</b><span class="muted">'+dLabY(l.d)+'</span><span class="muted">'+(l.rpe?({4:"Easy",6:"Fine",8:"Hard",10:"At the limit"}[l.rpe]||""):'')+(l.km?' · '+fmtKg(l.km)+' km'+(l.min?' in '+mss(l.min)+' · '+pace(l):''):'')+fitTxt(l)+(l.sum?' · '+esc(l.sum):'')+(l.note?' · '+esc(l.note):'')+'</span><span class="lacts"><button type="button" class="b sm" data-a="edit" data-i="'+i+'" aria-expanded="'+(D._edit===i)+'">Edit</button><button type="button" class="b sm" data-a="del" data-i="'+i+'">'+(D._del===i?'Really delete':'Delete')+'</button></span></div>'+(D._edit===i?editForm(l):'');});
  if(nl>shown)h+='<button type="button" class="b sm chmore" data-a="chmore">Show older entries ('+(nl-shown)+' more)</button>';
  return h+'</div></div>';
}
function editForm(l){var ids=Object.keys(NAMES).filter(function(k){return (k!=="MO"&&k!=="OW"&&k!=="EX")||l.id===k;});
  return '<div class="edit"><div class="grid2"><label for="e_d">Date</label><input type="text" id="e_d" inputmode="numeric" value="'+esc(l.d)+'">'+
    '<label for="e_id">Session</label><select id="e_id">'+ids.map(function(k){return '<option value="'+k+'"'+(k===l.id?" selected":"")+'>'+esc(NAMES[k])+'</option>';}).join("")+'</select>'+
    '<label for="e_rpe">How hard</label><select id="e_rpe">'+[[0,"–"],[4,"Easy"],[6,"Fine"],[8,"Hard"],[10,"At the limit"]].map(function(x){return '<option value="'+x[0]+'"'+((l.rpe||0)===x[0]?" selected":"")+'>'+x[1]+'</option>';}).join("")+'</select>'+
    (isRun(l)?'<label for="e_km">Distance km</label><input type="number" id="e_km" step="0.01" inputmode="decimal" value="'+esc(l.km||"")+'">'+msHTML("e_min","e_sec",l.min)+'':'')+
    '</div>'+fitEdit(l)+psEdit(l)+'<label class="lab" for="e_note">Note</label><textarea id="e_note">'+esc(l.note||"")+'</textarea><div class="row"><button type="button" class="b" data-a="edit" data-i="'+D.logs.indexOf(l)+'">Cancel</button><button type="button" class="b red" data-a="editsave">Save changes</button></div><p class="muted">Date format YYYY-MM-DD.</p></div>';}
/* A-055 a: the hard-run tile follows the week preview (the same source as Today). It shows the hard run as current only
   when the next 7 days plan one (RI, or RH outside long-run mode); otherwise the next run the plan actually holds,
   and with no run planned the hard run is marked as not unlocked yet. */
function hardTile(){var P=weekPlan(),hr=null,nx=null;
  P.forEach(function(e,i){if(e.done||e.pause)return;if(!hr&&(e.id==="RI"||(e.id==="RH"&&!longMode())))hr=e;if(!nx&&e.run)nx={e:e,i:i};});
  var hv=fmtKg(D.runKm)+' km · '+D.runI+' × 3 min';
  if(hr)return '<div class="t hrt"><b>'+hv+'</b>Hard run · intervals</div>';
  if(nx){var rp=runPlan(nx.e.id,nx.e.d);return '<div class="t hrt nx"><b>'+fmtKg(rp.km)+' km · '+esc(NAMES[nx.e.id])+'</b>Next run · '+(nx.i===0?"today":WDN[pd(nx.e.d).getDay()])+'</div>';}
  return '<div class="t hrt lk"><b>'+hv+'</b>Next hard run · once unlocked</div>';}
function vStand(){
  var p=D.profile,c=ctx(TODAY),L=lvl(),F2=[["pull","Clean pull-ups"],["dips","Dips"],["push","Push-ups"],["expl","Explosive chest-to-bar pull-ups"],["negmu","Negative Muscle-Ups (5 s)"],["mu","Clean muscle-ups"],["hang","Active Hang (s)"],["tuck","Tuck L-Sit (s)"],["lsit","Straight-leg L-sit (s)"],["hollow","Hollow Body (s)"],["hsw","Chest-to-wall handstand (s)"],["hsf","Freestanding handstand (s)"],["pike","Pike push-ups"]];
  var mu=L===0?"Basic: build pull-ups and dips":(p.mu>=3?"Advanced: build muscle-ups":(p.mu>=1?"Consolidate the muscle-up":(p.pull>=10&&p.expl>=5?"Free muscle-up attempts":"Build explosive strength")));
  var hq=isoP(p.hsw),lq=isoP(p[lsKey()]);
  var tv=D._tvEdit;
  var h='<div class="card">'+(D.logs.length?'<div class="sec"><h2>Your status</h2></div>'+rankHTML()+yearHTML():'<div class="sec"><h2>Your status</h2></div>')+goalLadder();
  h+='<div class="sec"><h3>Where you stand</h3>'+'<div class="tally"><div class="t"><b>'+LVN[lvUp()]+'</b>Upper body</div><div class="t"><b>'+LVN[lvLo()]+'</b>Lower body</div><div class="t"><b>'+FOC.filter(function(x){return x[0]===D.focus;})[0][1]+'</b>Focus</div>'+(D.skills.mu?'<div class="t"><b>'+mu+'</b>Muscle-Up</div>':'')+(D.skills.hs?'<div class="t"><b>Stage '+hsStage()+' · '+(hsStage()>=3?(function(q){return q.n+' × '+q.h+' s free';})(isoQ('hsf',p.hsf)):hq.n+' × '+hq.h+' s')+'</b>Handstand</div>':'')+(D.skills.ls?'<div class="t"><b>'+(lsKey()==="lsit"?"L-Sit ":"Tuck ")+lq.n+' × '+lq.h+' s</b>L-Sit</div>':'')+(D.skills.fl?'<div class="t"><b>'+FLN[D.profile.flSt||0]+'</b>Front Lever</div>':'')+(D.skills.pl?'<div class="t"><b>'+PLN[D.profile.plSt||0]+'</b>Planche</div>':'')+'<div class="t"><b>Week '+c.week+(dlWk(TODAY,c)?' · Deload':'')+'</b>Block '+c.blk+' · '+accWord(c.acc)+'</div>'+(D.focus!=="str"?hardTile():'')+''+'</div>'+lvHint()+'</div>';
  if(D.logs.length<3)h+='<div class="sec"><p class="muted empty">Your charts, balance and honours fill in after your first 3 entries'+(D.logs.length?' ('+D.logs.length+' so far)':'')+'. Log a session and come back.</p></div>';
  else h+=weekTally()+statsHTML()+latestHTML();
  h+='<div class="sec"><div class="tvh"><h3>Test values</h3><button type="button" class="b sm" data-a="tvedit" aria-expanded="'+!!tv+'">'+(tv?'Done':'Edit')+'</button></div>'+
    (tv?'<div class="grid2">'+F2.map(function(x){return '<label for="p_'+x[0]+'">'+x[1]+'</label><input type="number" id="p_'+x[0]+'" inputmode="numeric" data-prof="'+x[0]+'" value="'+Math.round(p[x[0]]*10)/10+'">';}).join("")+'</div>'
       :'<div class="tvl">'+F2.map(function(x){return '<div class="log"><span>'+x[1]+'</span><b>'+(Math.round(p[x[0]]*10)/10)+'</b></div>';}).join("")+'</div>')+'</div>';
  h+='<div class="sec"><details class="tv"><summary>Cycle · started '+dLab(D.start)+'</summary><p class="muted">Blocks of 6 training weeks, the 6th is a deload with a test. The accent changes from block to block: base, then strength (heavier, more rest), volume (more reps, less rest), skill and tempo (long skill work, fewer sets). Weeks without training do not count.</p><div class="row"><label class="lab" for="p_start">Start date</label><input type="date" id="p_start" data-start="1" value="'+esc(D.start)+'" max="'+TODAY+'"></div></details></div>';
  h+='<div class="sec"><details class="tv"><summary>How the app learns</summary><p class="muted">Hold times adapt after every session, targets follow your last entry, front lever and planche stages rise once you manage the next variation, run length and intervals follow how hard it felt. Rep maxes are measured by the Skill Trial every 2 weeks and the test every 6 training weeks; clean sets in training can raise them, never lower them.</p></details></div>';
  return h+'</div>';
}
/* A-062: the picker by movement and muscle, from the pattern data (itPat of the catalogue variant, PGRP), pattern-free
   exercises by kitGroup: arms/shoulder/forearms → Arms & shoulders, hip abduction → Glutes & hamstrings. Every exercise in
   exactly one group, empty groups hidden, no rest group, A–Z inside a group. */
var FAVG=[["pull","Pull"],["push","Push"],["arms","Arms & shoulders"],["knee","Squat & lunge"],["hip","Glutes & hamstrings"],["hipad","Adductors"],["calf","Calves"],["core","Core"]],
  FAVF={fore:"arms",shoulder:"arms",hipab:"hip"};
function favGrp(e){if(ADDRX.test(e.it.opts[e.v].n))return "hipad";var p=itPat(e.it,e.v),g=p?PGRP[p]:kitName(e.it);return own(FAVF,g)?FAVF[g]:g;}
function favGroups(){var cat=favCatalog(),by={};Object.keys(cat).forEach(function(n){var g=favGrp(cat[n]);(by[g]=by[g]||[]).push(cat[n].it.opts[cat[n].v]);});
  return FAVG.filter(function(g){return by[g[0]]&&by[g[0]].length;}).map(function(g){return [g[1],by[g[0]].sort(function(a,b){return a.n.toLowerCase().localeCompare(b.n.toLowerCase(),"en");})];});}
function favRow(o){var on=(D.fav||[]).indexOf(o.n)>=0,q=(D._favq||"").toLowerCase(),hid=q&&o.n.toLowerCase().indexOf(q)<0,nv=isNever(o.n);
  return '<div class="fvr'+(hid?" hid":"")+'" data-n="'+esc(o.n)+'"><button type="button" class="fvrow'+(on?" on":"")+(hid?" hid":"")+'" data-a="fav" data-n="'+esc(o.n)+'" aria-pressed="'+on+'"><span class="st" aria-hidden="true">'+(on?"★":"☆")+'</span><span class="fn">'+esc(o.n)+'</span>'+(nv?'<span class="gt">'+esc(W("never"))+'</span>':'')+(can(o,"h")?'':'<span class="gt">Gym</span>')+'</button>'+
    '<button type="button" class="fvx'+(nv?" on":"")+'" data-a="'+(nv?"unnever":"never")+'" data-n="'+esc(o.n)+'" aria-pressed="'+nv+'" aria-label="'+esc((nv?"Bring back ":"Never suggest ")+o.n)+'" title="'+(nv?"Bring back":"Never suggest")+'">⊘</button></div>';}
function emphHTML(pre){return '<fieldset class="fs"><legend>Strength emphasis</legend><p class="muted">Adds an extra block to every strength session ('+esc(NAMES.KA)+', Volume day, Legs & full body, Home). Running and skills stay as they are.</p><p class="muted">Legs & glutes and Glutes: legs at least twice a week, and each session keeps one fixed main exercise (⚓ '+esc(W("anchor"))+') so it can grow.</p>'+EMPH.map(function(x){return '<label class="optc"><input type="radio" name="'+pre+'_emph" value="'+x[0]+'" data-a="emph"'+(emph()===x[0]?" checked":"")+'><span><b>'+x[1]+'</b><span class="muted">'+(D.kickDays.length?x[2]:x[2].replace("Good for kickboxing and desk days.","Good for posture and desk days."))+'</span></span></label>';}).join("")+'</fieldset>';}
function vFavs(){
  var first=!D.seenFav||!(D.fav||[]).length;if(!D.seenFav){D.seenFav=true;save();}
  var favs=D.fav||[],cat=favCatalog(),from={train:"train",start:"start"}[D._favFrom]||"mehr";
  var h='<button type="button" class="lnk bk" data-tab="'+from+'">← '+({train:"Back to training",start:"Today"}[from]||"More")+'</button>';
  h+='<div class="card"><div class="sec"><h2>Make the plan yours</h2>'+
    '<details class="howit"'+(first?" open":"")+'><summary>How it works</summary><ol class="why">'+
      '<li><b>Emphasis</b> adds an extra block to every strength session, for the area you want to grow.</li>'+
      '<li><b>⚓ '+esc(W("anchor"))+'</b> (Legs & glutes, Glutes): each session keeps one fixed main exercise week after week, so its weight and reps can climb. The second exercise rotates.</li>'+
      '<li><b>Tap an exercise to star it ★.</b> Starred exercises are in every strength session, in the block “★ Your favourites”.</li>'+
      '<li>Already in today\'s session? Then your starred variant is used there, nothing doubles up.</li>'+
      '<li>More than 4 stars? Each session takes 4 and they take turns.</li>'+
      '<li>At home only what works with your equipment shows up. Exercises marked <span class="gt">Gym</span> wait for the gym.</li>'+
      '<li>During training you can also star any exercise with “☆ Favourite”. Tap a star again to remove it.</li></ol></details></div>'+
    '<div class="sec">'+emphHTML("f")+'</div>'+
    '<div class="sec"><h3>★ Your favourites <span class="muted">('+favs.length+')</span></h3>'+
      (favs.length?'<div class="fvlist">'+favs.map(function(n){var c=cat[n];return favRow(c?c.it.opts[c.v]:{n:n,req:""});}).join("")+'</div>':'<p class="muted">Nothing starred yet. Pick below, for example kickbacks or hip thrusts.</p>')+'</div>'+
    '<div class="sec"><h3>Pick exercises</h3><label class="lab" for="favq">Search</label><input type="search" id="favq" placeholder="e.g. kickback, curl, plank" value="'+esc(D._favq||"")+'" autocomplete="off">'+
      favGroups().map(function(g,gi){var q=(D._favq||"").toLowerCase(),rows=g[1].filter(function(o){return favs.indexOf(o.n)<0;});if(!rows.length)return "";var vis=rows.filter(function(o){return !q||o.n.toLowerCase().indexOf(q)>=0;}).length;if(!vis)return '<details class="fvg hid"><summary>'+esc(g[0])+'</summary><div class="fvlist">'+rows.map(favRow).join("")+'</div></details>';return '<details class="fvg"'+(gi<1||D._favq?" open":"")+'><summary>'+esc(g[0])+' <span class="muted fvc">'+vis+'</span></summary><div class="fvlist">'+rows.map(favRow).join("")+'</div></details>';}).join("")+
    '</div></div>';
  return h;}
/* Extras (P-4): everything off by default, one line of explanation each. */
/* P-8: the readiness bar on the training page (strength sessions only, Extras switch on). */
function readyHTML(id){if(!D.opt||!D.opt.ready||!BANDIDS[id])return "";var r=rdDay();
  return '<div class="rdbar" role="group" aria-label="'+esc(W("rdq"))+'"><span class="muted">'+esc(W("rdq"))+'</span><div class="chips">'+[[1,"Good"],[2,"Normal"],[3,"Tired"]].map(function(x){var on=r===x[0];return '<button type="button" class="chip'+(on?" on":"")+'" data-a="ready" data-v="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join("")+'</div>'+
    (r===3?'<p class="c gold">Tired today: about a third fewer sets, same weights. Stop every set 3–4 reps before failure, no tests or max attempts.</p>':(r===1?'<p class="muted">Good day: full rounds where the week has room. Still stop 1–2 reps before failure.</p>':''))+'</div>';}
/* P-7: one tap pauses from today; end date and reason are optional (folded). */
function pauseHTML(){var p=D.pause;
  if(!p)return '<div class="sec"><h3>'+esc(W("pause"))+'</h3><p class="muted">Holiday, illness or a busy stretch: no plan meanwhile, no lost streak, the cycle waits. After 10 days or more the first sessions come back lighter.</p><button type="button" class="b" data-a="pause">'+esc(W("pause"))+'</button></div>';
  return '<div class="sec"><h3>'+esc(W("paused"))+'</h3><p class="muted">Since '+WDN[pd(p.from).getDay()]+' '+dLabY(p.from)+'. Ends with your next logged session'+(p.to?' or after '+dLabY(p.to):'')+'.</p>'+
    '<details class="tv"><summary>End date and reason</summary><div class="grid2"><label for="pz_to">Until (optional)</label><input type="date" id="pz_to" data-a="pauseto" min="'+p.from+'" value="'+esc(p.to||"")+'"></div>'+
    '<div class="chips">'+[["pause","Break"],["ill","Ill"]].map(function(x){var on=p.why===x[0];return '<button type="button" class="chip'+(on?" on":"")+'" data-a="pausewhy" data-k="'+x[0]+'" aria-pressed="'+on+'">'+x[1]+'</button>';}).join("")+'</div></details>'+
    '<button type="button" class="b red" data-a="resume">'+esc(W("resume"))+'</button></div>';}
function extrasHTML(){var o=D.opt||{},c=ctx(TODAY),row=function(k,t,x){var on=!!o[k];return '<div class="xrow"><div><b>'+esc(t)+'</b><p class="muted">'+esc(x)+'</p></div><button type="button" class="b sm'+(on?" on":"")+'" data-a="opt" data-k="'+k+'" aria-pressed="'+on+'">'+(on?"On":"Off")+'</button></div>';};
  var ez;if(easyOpen())ez='<div class="xrow"><div><b>'+esc(W("easy"))+'</b><p class="muted">Easy week from '+WDN[pd(D.easy).getDay()]+' '+dLab(D.easy)+': deload, then test. Cycle, tests and Skill Trial follow.</p></div><button type="button" class="b sm" data-a="easyx">Undo</button></div>';
  else if(c.cyc===6)ez='<p class="muted">This is an easy week already.</p>';
  else{var en=easyNext();ez='<div class="xrow"><div><b>'+esc(W("easy"))+'</b><p class="muted">Tired or a busy week ahead? Brings the deload week forward'+(en>TODAY?' to '+WDN[pd(en).getDay()]+' '+dLab(en):' to this week')+'. The cycle, tests and Skill Trial move with it.</p></div><button type="button" class="b sm" data-a="easy">Start</button></div>';}
  return '<div class="sec"><h3>'+esc(W("extras"))+'</h3>'+row("ready",W("rdx"),"One tap before training: good, normal or tired. Tired means fewer rounds and sets, good uses room left in the week. Without a tap nothing changes.")+row("rest",W("rest"),"At most 6 active days in 7: the plan sets a rest day after six in a row.")+row("oa",W("oa"),"Log hiking, dancing, cycling and more with minutes and effort. Counts for the weekly load and the next day.")+row("tg","Train together","Train your partner's session from a short text code, with your own weights, reps and log on each phone.")+ez+holdHTML()+'</div>';}
function holdHTML(){var h=D.hold||{},row=function(k,t){var on=h[k]===true;return '<button type="button" class="b sm'+(on?" on":"")+'" data-a="holdm" data-k="'+k+'" aria-pressed="'+on+'">'+t+'</button>';};
  return '<div class="xrow hold"><div><b>'+esc(W("holdx"))+'</b><p class="muted">Keep what you have built with about a third less volume: fewer sets or kilometres, same weights and pace. No step backs for standstill, no plateau line, no new steps offered.</p><div class="chips">'+row("str","Strength")+row("run","Running")+row("sk","Skills")+'</div></div></div>';}
function bkHTML(){return '<div class="sec"><h3>Backup</h3><p class="muted">Your data lives only in this browser on this device.'+(dOK(D.bkDate)?' Last backup: '+dLab(D.bkDate)+'.':' No backup yet.')+'</p><div class="row"><button type="button" class="b red" data-a="bkfile">Save backup file</button><label class="b filebtn2" for="bkin">Restore from file</label><input type="file" id="bkin" class="vh" accept=".json,application/json" data-a="bkin">'+(prevSt()?'<button type="button" class="b" data-a="rsundo">Undo restore</button>':'')+'</div><details class="tv"><summary>Backup as text instead</summary><button type="button" class="b" data-a="exp">Create backup text</button><textarea id="bk" aria-label="Backup text" placeholder="The backup appears here. Paste text here to restore. Only restore backups you made yourself.">'+esc(D._bk)+'</textarea><div class="row"><button type="button" class="b" data-a="copy">Copy</button><button type="button" class="b" data-a="imp">Restore from text</button></div></details>'+(D._msg?'<p class="muted" role="status">'+esc(D._msg)+'</p>':'')+'</div>';}
function resetHTML(){var lk=false;try{lk=!!localStorage.getItem(LOVEKK);}catch(x){}
  return '<div class="sec"><h3>Reset</h3><button type="button" class="b" data-a="reset">'+(D._rs?'Really delete everything':'Delete all data')+'</button>'+
    (lk&&D._rs?'<p class="q">Also forget the secret theme code?</p><div class="chips"><button type="button" class="chip'+(RSK?' on':'')+'" data-a="rsk" data-k="1" aria-pressed="'+RSK+'">Forget it too</button><button type="button" class="chip'+(RSK?'':' on')+'" data-a="rsk" data-k="0" aria-pressed="'+!RSK+'">Keep it</button></div>':'')+'</div>';}
/* A-054 (N-9): "Delete all data" also removes the copy before the last restore; the theme code only after its own question */
var RSK=false;
/* A-031: if saved data cannot be shown, the app still starts with Backup and Reset (nothing is changed or saved). */
function rescue(err){try{app.setAttribute("data-rescue","1");window.dispatchEvent(new CustomEvent("kzrescue",{detail:String(err&&err.message||err||"render failed")}));}catch(x){}
  try{document.body.className="";document.body.setAttribute("data-theme","templar");document.getElementById("nav").innerHTML="";}catch(x){}
  var h='<div class="card"><div class="sec"><h2>Saved data needs attention</h2><p class="muted">Part of the saved data could not be shown. Save a backup first, then restore a backup or delete all data.</p></div>';
  try{h+=rsHTML()+bkHTML();}catch(x){h+='<div class="sec"><h3>Backup</h3><button type="button" class="b red" data-a="bkfile">Save backup file</button><label class="b filebtn2" for="bkin">Restore from file</label><input type="file" id="bkin" class="vh" accept=".json,application/json" data-a="bkin"></div>';}
  app.innerHTML=h+resetHTML()+'</div>';}
