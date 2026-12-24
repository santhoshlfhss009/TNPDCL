/* Test-series library: catalog of tests built from the question bank, attempts store, shared header */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state;
var TS=window.TS={};
var T=S.ts;['att','read','adhoc'].forEach(function(k){if(!T[k])T[k]={}});
TS.store=T;

function hnum(s){var x=5381;for(var i=0;i<s.length;i++)x=((x<<5)+x+s.charCodeAt(i))|0;return x>>>0}
function ranked(arr,seed){return arr.map(function(q){return [hnum(seed+q.id),q]}).sort(function(a,b){return a[0]-b[0]}).map(function(x){return x[1]})}
var Q=App.questions().filter(function(q){return !q.custom});
TS.Q=Q;
var byU={};Q.forEach(function(q){(byU[q.u]=byU[q.u]||[]).push(q)});
TS.uLabel=function(U){return U.kind==='tech'?'Unit '+U.roman:U.roman};
TS.unitQs=function(n){return byU[n]||[]};
var SEC=54; // seconds per question: 200 questions in 3 hours
TS.SEC=SEC;

/* ---------- catalog ---------- */
var tests=[],byId={},order=0;
function add(t){t.qids=t.qids.map(function(q){return q.id});t.n=t.qids.length;t.dur=Math.round(t.n*SEC);t.order=order++;byId[t.id]=t;tests.push(t)}
var GS_W={11:20,12:20,13:15,14:10,15:10,16:12,17:5,18:8};
function wt(U){return U.kind==='tech'?U.q:GS_W[U.n]}

/* chapter-wise: about 30 questions each */
App.UNITS.forEach(function(U){U.topics.forEach(function(Tp){
  var pool=ranked(Q.filter(function(q){return q.u===U.n&&q.t===Tp.n}),'ch'+U.n+'-'+Tp.n);
  if(pool.length<8)return;
  var ns=Math.min(5,Math.max(1,Math.round(pool.length/30))),sz=Math.ceil(pool.length/ns);
  for(var s=0;s<ns;s++){var ids=pool.slice(s*sz,(s+1)*sz);if(ids.length<8)continue;
    add({id:'c'+U.n+'-'+Tp.n+'-'+(s+1),level:'chapter',part:U.kind,u:U.n,t:Tp.n,set:s+1,sets:ns,title:Tp.name+(ns>1?' · Set '+(s+1):''),sub:TS.uLabel(U)+' · '+U.name,qids:ids})}
})});
/* subject-wise: 50 questions each */
App.UNITS.forEach(function(U){
  var pool=ranked(byU[U.n]||[],'sub'+U.n),ns=Math.min(6,Math.floor(pool.length/50));
  for(var s=0;s<ns;s++)add({id:'s'+U.n+'-'+(s+1),level:'subject',part:U.kind,u:U.n,set:s+1,sets:ns,title:U.name+' · Test '+(s+1),sub:TS.uLabel(U),qids:pool.slice(s*50,(s+1)*50)})});
/* combined subjects */
TS.GROUPS=[
 {id:'g1',part:'tech',units:[1,2,3],name:'Circuits, Fields & Measurements',N:100,sets:3},
 {id:'g2',part:'tech',units:[4,5],name:'Control Systems & Electrical Machines',N:100,sets:3},
 {id:'g3',part:'tech',units:[6,10],name:'Power Systems & Renewable Energy',N:100,sets:3},
 {id:'g4',part:'tech',units:[7,8,9],name:'Electronics, Power Electronics & Processors',N:100,sets:3},
 {id:'g5',part:'gs',units:[11,12],name:'Aptitude & General Science',N:50,sets:2},
 {id:'g6',part:'gs',units:[13,14,15],name:'Polity, History & Tamil Nadu Culture',N:50,sets:2},
 {id:'g7',part:'gs',units:[16,17,18],name:'Economy, Development Administration & Tamil',N:50,sets:2}];
function quotas(units,N){var us=units.map(App.unit),sum=us.reduce(function(a,u){return a+wt(u)},0);
  return us.map(function(u){return {u:u.n,k:Math.max(3,Math.round(N*wt(u)/sum))}})}
function slice(q,pool,s){return pool.slice(s*q.k,(s+1)*q.k)}
function maxSets(qt,seedPools,cap){var m=cap;qt.forEach(function(q,i){m=Math.min(m,Math.floor(seedPools[i].length/q.k))});return m}
TS.GROUPS.forEach(function(G){
  var qt=quotas(G.units,G.N),pools=qt.map(function(q){return ranked(byU[q.u]||[],'cmb'+G.id)}),ns=maxSets(qt,pools,G.sets);
  for(var s=0;s<ns;s++){var ids=[];qt.forEach(function(q,i){ids=ids.concat(slice(q,pools[i],s))});
    add({id:'m'+G.id+'-'+(s+1),level:'combined',part:G.part,units:G.units,gid:G.id,set:s+1,sets:ns,title:G.name+' · Test '+(s+1),sub:G.units.map(function(n){return TS.uLabel(App.unit(n))}).join(' + '),qids:ids})}
});
/* full mocks */
[{id:'f',part:'tech',units:[1,2,3,4,5,6,7,8,9,10],cap:10,name:'Full Mock · Technical paper'},{id:'g',part:'gs',units:[11,12,13,14,15,16,17,18],cap:5,name:'Full Mock · General Studies'}].forEach(function(F){
  var qt=F.units.map(function(n){var U=App.unit(n);return {u:n,k:wt(U)}}),pools=qt.map(function(q){return ranked(byU[q.u]||[],'full'+F.id)}),ns=maxSets(qt,pools,F.cap);
  for(var s=0;s<ns;s++){var ids=[];qt.forEach(function(q,i){ids=ids.concat(slice(q,pools[i],s))});
    add({id:F.id+(s+1),level:'full',part:F.part,units:F.units,set:s+1,sets:ns,title:F.name+' '+(s+1),sub:ids.length+' questions · '+App.mmss(ids.length*SEC)+' h',qids:ids})}
});
TS.tests=tests;TS.byId=byId;
TS.get=function(id){return byId[id]||T.adhoc[id]||null};
TS.byLevel=function(l,part){return tests.filter(function(t){return t.level===l&&(!part||t.part===part)})};

/* ---------- attempts and status ---------- */
TS.attempts=function(id){return T.att[id]||[]};
TS.best=function(id){var a=TS.attempts(id);return a.length?Math.max(0,Math.max.apply(null,a.map(function(x){return x.pct}))):null};
TS.stars=function(p){return p==null?0:p>=80?3:p>=60?2:p>=40?1:0};
TS.state=function(id){var s=T.sess;if(s&&s.tid===id)return 'progress';var b=TS.best(id);return b==null?'new':b>=60?'done':'weak'};
TS.nextTest=function(part){for(var i=0;i<tests.length;i++){var t=tests[i];if((!part||t.part===part)&&TS.best(t.id)==null&&!(T.sess&&T.sess.tid===t.id))return t}return null};
TS.totals=function(){var done=0,att=0;tests.forEach(function(t){var b=TS.best(t.id);if(b!=null){att++;if(b>=60)done++}});return {tests:tests.length,attempted:att,done:done}};
TS.fmtDur=function(sec){var m=Math.round(sec/60);return m>=60?Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' min':''):m+' min'};
TS.statusBadge=function(id){var st=TS.state(id),b=TS.best(id);
  var map={new:['','Not tried'],progress:['prog','In progress'],done:['done','Completed'],weak:['weak','Needs practice']};
  var el=h('span',{class:'sb '+map[st][0]},map[st][1]);return el};
TS.starsEl=function(p){var n=TS.stars(p),el=h('span',{class:'stars',title:p==null?'Not attempted':'Best score '+Math.round(p)+'%'});for(var i=1;i<=3;i++)el.appendChild(h('i',{class:i<=n?'on':''},'★'));return el};

/* ---------- session start / submit ---------- */
TS.start=function(test){
  var perm={};test.qids.forEach(function(id){perm[id]=App.shuffle([0,1,2,3])});
  T.sess={tid:test.id,title:test.title,sub:test.sub,qids:test.qids.slice(),perm:perm,ans:{},dk:{},flag:{},vis:{},idx:0,t0:Date.now(),dur:test.dur,neg:S.settings.neg||0,secs:{},qs:Date.now()};
  T.sess.vis[test.qids[0]]=1;App.saveNow();
};
TS.submit=function(se){
  var o={kind:'test',title:se.title,qids:se.qids,perm:se.perm,ans:se.ans,flag:se.flag,secs:se.secs,neg:se.neg,t0:se.t0,dur:se.dur,ref:{ts:se.tid}};
  App.gradeTest(o);var rec=S.tests[0];
  var pct=Math.max(0,Math.round(rec.score/rec.n*1000)/10);
  var a=T.att[se.tid]||(T.att[se.tid]=[]);a.unshift({id:rec.id,ts:rec.ts,pct:pct,score:rec.score,n:rec.n,ok:rec.ok,wr:rec.wr,sk:rec.sk,used:rec.used,title:se.title});
  if(a.length>20)a.length=20;
  rec.tid=se.tid;
  if(S.tests.length>100)S.tests.length=100;
  T.sess=null;App.saveNow();return rec.id;
};
TS.recent=function(n){var all=[];Object.keys(T.att).forEach(function(id){T.att[id].forEach(function(x){all.push({tid:id,a:x})})});
  all.sort(function(x,y){return y.a.ts-x.a.ts});return all.slice(0,n)};

/* ---------- shared header / footer ---------- */
TS.header=function(active,landing){
  var nav=h('nav',{class:'tsnav-links',id:'tsl'});
  var L=[['tests','Tests','tests.html'],['notes','Notes','notes.html']];
  if(landing)L=L.concat([['feat','Features','#features'],['how','Study plan','#how'],['hist','My attempts','#history']]);
  L.forEach(function(x){nav.appendChild(h('a',{href:x[2],class:x[0]===active?'on':'',onclick:function(){nav.classList.remove('open')}},x[1]))});
  nav.appendChild(h('a',{href:'hub.html',class:'hubl'},'Study hub ↗'));
  var th=h('button',{class:'icon',title:'Light / dark',onclick:function(){var d=document.documentElement.getAttribute('data-theme')==='dark';S.settings.theme=d?'light':'dark';App.applyTheme();App.save()}},'🌓');
  var el=h('header',{class:'tsnav'},h('div',{class:'wrap tsnav-in'},
    h('a',{class:'logo',href:'index.html'},h('span',{class:'lg'},'⚡'),h('span',null,'AE Test Series',h('small',null,'TNPSC · Electrical'))),
    nav,th,h('a',{class:'btn pri cta',href:'tests.html'},'Start free'),
    h('button',{class:'icon burger',onclick:function(){nav.classList.toggle('open')},'aria-label':'Menu'},'☰')));
  return el;
};
TS.footer=function(){return h('footer',{class:'tsfoot'},h('div',{class:'wrap'},
  h('p',null,h('b',null,'AE Test Series'),' · original practice questions and notes for the TNPSC Assistant Engineer (Electrical) paper. Not affiliated with TNPSC or TNPDCL.'),
  h('p',{class:'muted'},'Always check the official notification for the current syllabus and exam pattern. Facts in the General Studies tests should be verified against your textbooks. Your attempts are saved in this browser only.')))};
TS.mount=function(active,landing){var hd=document.getElementById('hdr');if(hd){hd.appendChild(TS.header(active,landing))}
  var ft=document.getElementById('ftr');if(ft)ft.appendChild(TS.footer());App.applyTheme()};
TS.qs=function(o){var q=new URLSearchParams(location.search);return o?q.get(o):q};
})();
