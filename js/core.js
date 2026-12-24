/* TNPSC AE Electrical Study Hub - core: helpers, store, data, stats, router */
(function(){
'use strict';
var App=window.App={pages:{},cleanups:[]};

/* ---------- tiny DOM helper ---------- */
App.h=function h(tag,props){
  var el=document.createElement(tag);
  if(props){for(var k in props){var v=props[k];if(v==null||v===false)continue;
    if(k==='class')el.className=v;
    else if(k==='style')el.setAttribute('style',v);
    else if(k.slice(0,2)==='on'&&typeof v==='function')el.addEventListener(k.slice(2),v);
    else if(k==='value'||k==='checked'||k==='selected'||k==='disabled'||k==='open')el[k]=v;
    else el.setAttribute(k,v===true?'':v);}}
  for(var i=2;i<arguments.length;i++)add(el,arguments[i]);
  return el;
};
function add(el,c){
  if(c==null||c===false)return;
  if(Array.isArray(c)){c.forEach(function(x){add(el,x)});return;}
  el.appendChild(c.nodeType?c:document.createTextNode(String(c)));
}
var h=App.h;
App.$=function(s,r){return (r||document).querySelector(s)};
App.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
App.esc=function(s){return String(s)};
App.clear=function(el){while(el.firstChild)el.removeChild(el.firstChild);return el};

/* ---------- dates ---------- */
function iso(d){var m=d.getMonth()+1,dd=d.getDate();return d.getFullYear()+'-'+(m<10?'0':'')+m+'-'+(dd<10?'0':'')+dd}
App.todayISO=function(){return iso(new Date())};
App.dayDiff=function(a,b){return Math.round((new Date(b+'T00:00:00')-new Date(a+'T00:00:00'))/86400000)};
App.fmtDate=function(s){var d=new Date(s+'T00:00:00');return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})};
App.fmtShort=function(s){var d=new Date(s+'T00:00:00');return d.toLocaleDateString('en-IN',{day:'numeric',month:'short'})};
App.wd=function(s){return new Date(s+'T00:00:00').toLocaleDateString('en-IN',{weekday:'short'})};
App.mmss=function(sec){sec=Math.max(0,Math.round(sec));var hh=Math.floor(sec/3600),mm=Math.floor(sec%3600/60),ss=sec%60;
  return (hh?hh+':':'')+(hh&&mm<10?'0':'')+mm+':'+(ss<10?'0':'')+ss};
App.pct=function(a,b){return b?Math.round(a/b*1000)/10:0};

/* ---------- store ---------- */
var KEY='tnpscae.v1';
function defaults(){return {v:1,plan:{},topics:{},vid:{},att:{},hist:[],tests:[],bm:{},mist:{},custom:[],notes:{},fc:{},session:null,ts:{att:{},read:{},sess:null,adhoc:{}},
  settings:{start:'2026-12-15',end:'2027-03-14',neg:0,theme:'auto'}}}
var S=App.state=defaults();
try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);for(var k in p)S[k]=p[k];
  var d0=defaults();for(var k2 in d0)if(S[k2]==null)S[k2]=d0[k2];for(var k3 in d0.settings)if(S.settings[k3]==null)S.settings[k3]=d0.settings[k3];}}catch(e){console.warn('load failed',e)}
var tmr=null;
App.save=function(){clearTimeout(tmr);tmr=setTimeout(App.saveNow,150)};
App.saveNow=function(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){App.toast('Could not save: browser storage full or blocked.')}};
window.addEventListener('beforeunload',App.saveNow);

/* ---------- plan scheduling: shift every plan date from a chosen start date ---------- */
(function(){
  var ORIG='2026-12-15';
  function addDays(iso,n){var d=new Date(iso+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)}
  App.addDays=addDays;
  if(S.settings.planv!==2){S.settings.start='2026-12-25';S.settings.end=addDays('2026-12-25',89);S.settings.planv=2;App.saveNow()}
  var off=Math.round((new Date(S.settings.start+'T00:00:00Z')-new Date(ORIG+'T00:00:00Z'))/864e5);
  var SI=window.SITE;
  SI.plan.forEach(function(p,i){if(!p.d0)p.d0=p.date;p.date=addDays(p.d0,off)});
  SI.mocks.forEach(function(m){if(!m.d0)m.d0=m.date;m.date=addDays(m.d0,off)});
  App.reschedule=function(newStart){S.settings.start=newStart;S.settings.end=addDays(newStart,89);App.saveNow();location.reload()};
  App.rescheduleToToday=function(){
    var idx=0;for(var i=0;i<SI.plan.length;i++){var s=S.plan[SI.plan[i].day];if(s!=='Done'&&s!=='Revised'){idx=i;break}idx=i+1}
    if(idx>=SI.plan.length)idx=SI.plan.length-1;
    App.reschedule(addDays(App.todayISO(),-idx));
  };
})();

App.exportData=function(){return JSON.stringify(S,null,1)};
App.importData=function(txt){var p=JSON.parse(txt);if(!p||typeof p!=='object'||!p.settings)throw new Error('Not a valid backup file');
  var d0=defaults();Object.keys(S).forEach(function(k){delete S[k]});for(var k in d0)S[k]=p[k]!=null?p[k]:d0[k];App.saveNow()};
App.resetData=function(){var d0=defaults();Object.keys(S).forEach(function(k){delete S[k]});for(var k in d0)S[k]=d0[k];App.saveNow()};

App.toast=function(msg){var t=h('div',{class:'toast'},msg);document.body.appendChild(t);
  setTimeout(function(){t.classList.add('show')},10);setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove()},300)},2600)};

/* ---------- data ---------- */
var SITE=window.SITE;
var GS=[
 {n:11,roman:'GS-1',name:'Aptitude & Mental Ability',topics:['Simplification','Percentage and profit/loss','LCM and HCF','Ratio and proportion','Simple and compound interest','Time and work','Time, speed and distance','Number series','Areas and volumes','Reasoning, dice and puzzles']},
 {n:12,roman:'GS-2',name:'General Science',topics:['Universe and solar system','Physics basics','Chemistry basics','Biology and human body','Agriculture and nutrition','Environment and ecology','Health, diseases and Indian science']},
 {n:13,roman:'GS-3',name:'Indian Polity',topics:['Historical background (Acts)','Preamble and salient features','Fundamental Rights, DPSP, Duties','Union executive and Parliament','Judiciary and federalism','Local government and bodies']},
 {n:14,roman:'GS-4',name:'History and Indian National Movement',topics:['Ancient India','Medieval India','Modern India and British rule','Freedom struggle (INC, Gandhian era)','Freedom struggle in Tamil Nadu']},
 {n:15,roman:'GS-5',name:'TN History, Culture and Socio-Political Movements',topics:['Sangam age and literature','Thirukkural','Dynasties, art and architecture','Social reform movements']},
 {n:16,roman:'GS-6',name:'Indian Economy',topics:['Nature and scope of economics','Economic planning','Land reforms and agriculture','Banking and monetary policy','Fiscal policy and GST','Trade, population and poverty']},
 {n:17,roman:'GS-7',name:'Development Administration in Tamil Nadu',topics:['Human development indicators','Impact of social reform on development','Administration and local bodies']},
 {n:18,roman:'GS-8',name:'General Tamil (பொதுத்தமிழ்)',topics:['இலக்கணம்','இலக்கியம்','பொருள் தருக (எதிர்ச்சொல், ஒத்தசொல்)','திருக்குறள்','சங்க இலக்கியம், திணைகள்','தமிழ் அறிஞர்கள், சிறப்புப் பெயர்கள்']}
];
GS.forEach(function(g){g.kind='gs';g.topics=g.topics.map(function(t,i){return {n:i+1,name:t,formulas:[],videos:[],cover:'',pri:'',gs:true}})});
SITE.units.forEach(function(u){u.kind='tech'});
App.UNITS=SITE.units.concat(GS);
App.TECH=SITE.units;App.GS=GS;
App.unit=function(n){return App.UNITS[n-1]};
App.topic=function(u,t){var U=App.unit(u);return U&&U.topics[t-1]};
App.topicName=function(u,t){var T=App.topic(u,t);return T?T.name:'Topic '+t};
App.romanToN=function(r){var u=SITE.units.filter(function(x){return x.roman===r})[0];return u?u.n:null};

/* question bank */
var BASE=[];
function hash(s){var x=5381;for(var i=0;i<s.length;i++)x=((x<<5)+x+s.charCodeAt(i))|0;return (x>>>0).toString(36)}
App.hasNote=function(u,t){return !!(window.NOTES&&window.NOTES[u+'-'+t])};
window.QB_ADD=function(u,t,d,q,o,a,e){BASE.push({id:'q'+hash(q+'|'+o.join('|')),u:u,t:t,d:d,q:q,o:o,a:a,e:e})};
App.questions=function(){var out=BASE.slice();S.custom.forEach(function(c){out.push(c)});return out};
App.qIndex=function(){var m={};App.questions().forEach(function(q){m[q.id]=q});return m};
App.addCustom=function(q){q.id='c'+hash(q.q+Date.now());q.custom=true;S.custom.push(q);App.save();return q};
App.DIFF={E:'Easy',M:'Medium',H:'Hard'};

/* ---------- attempts & stats ---------- */
/* S.att[qid]={n:attempts,c:correct,last:0/1,streak:consecutive correct,ts} */
App.record=function(qid,ok,secs){
  var a=S.att[qid]||(S.att[qid]={n:0,c:0,last:0,streak:0,ts:0,secs:0});
  a.n++;if(ok)a.c++;a.last=ok?1:0;a.streak=ok?a.streak+1:0;a.ts=Date.now();a.secs=(a.secs||0)+(secs||0);
  if(!ok){S.mist[qid]={ts:Date.now()}}
  else if(a.streak>=2&&S.mist[qid]){delete S.mist[qid]}
  var day=App.todayISO();S.hist.push([day,ok?1:0]);if(S.hist.length>30000)S.hist.splice(0,S.hist.length-30000);
  App.save();
};
App.stats=function(filter){
  var qs=App.questions(),tot=0,ans=0,ok=0;
  qs.forEach(function(q){if(filter&&!filter(q))return;tot++;var a=S.att[q.id];if(a&&a.n){ans++;if(a.last)ok++}});
  return {total:tot,answered:ans,correct:ok,acc:ans?ok/ans:null};
};
App.unitStats=function(n){return App.stats(function(q){return q.u===n})};
App.topicStats=function(u,t){return App.stats(function(q){return q.u===u&&q.t===t})};
App.overall=function(){return App.stats(function(q){return q.u<=10})};
/* projected score for the 200-mark technical paper */
App.projection=function(){
  var tot=0,covered=0,cq=0,rows=[];
  App.TECH.forEach(function(u){var s=App.unitStats(u.n);var ok=s.answered>=5;
    var exp=ok?s.acc*u.q:null;rows.push({u:u,s:s,ok:ok,exp:exp});if(ok){tot+=exp;covered+=1;cq+=u.q}});
  return {rows:rows,score:tot,coveredUnits:covered,coveredQ:cq,scaled:cq?tot/cq*200:null};
};
App.planStatus=function(day){return S.plan[day]||'To do'};
App.topicState=function(u,t){return S.topics[u+'-'+t]||(S.topics[u+'-'+t]={status:'To do',note:''})};
App.STATUSES=['To do','In progress','Done','Revised','Missed'];

/* ---------- plan helpers ---------- */
App.planToday=function(){
  var P=SITE.plan,t=App.todayISO(),i;
  for(i=0;i<P.length;i++)if(P[i].date===t)return {entry:P[i],state:'today'};
  if(t<P[0].date)return {entry:P[0],state:'before'};
  for(i=P.length-1;i>=0;i--)if(P[i].date<t)return {entry:P[i],state:'after'};
  return {entry:P[0],state:'before'};
};

/* ---------- video helpers ---------- */
App.ytEmbed=function(url){
  var m=url.match(/[?&]list=([\w-]+)/);var v=url.match(/[?&]v=([\w-]{6,})/);
  if(v)return 'https://www.youtube-nocookie.com/embed/'+v[1]+(m?'?list='+m[1]:'');
  if(m)return 'https://www.youtube-nocookie.com/embed/videoseries?list='+m[1];
  return null;
};
App.player=function(title,url){
  var src=App.ytEmbed(url);
  var close=function(){ov.remove();document.body.classList.remove('noscroll')};
  var ov=h('div',{class:'overlay',onclick:function(e){if(e.target===ov)close()}},
    h('div',{class:'modal player'},
      h('div',{class:'modal-h'},h('b',null,title),h('div',{class:'spacer'}),
        h('a',{class:'btn sm',href:url,target:'_blank',rel:'noopener'},'Open on YouTube ↗'),h('button',{class:'btn sm',onclick:close},'Close ✕')),
      src?h('div',{class:'ratio'},h('iframe',{src:src,allowfullscreen:true,allow:'accelerometer; encrypted-media; picture-in-picture',referrerpolicy:'strict-origin-when-cross-origin',title:title})):
          h('p',{class:'muted pad'},'This link cannot be embedded. Use "Open on YouTube".'),
      h('p',{class:'muted pad small'},'If the video says it is unavailable here, the owner has blocked embedding: use "Open on YouTube ↗".')));
  document.body.appendChild(ov);document.body.classList.add('noscroll');
};
App.videoRow=function(v){
  var done=!!S.vid[v.u];
  var cb=h('input',{type:'checkbox',checked:done,onchange:function(){if(cb.checked)S.vid[v.u]=1;else delete S.vid[v.u];App.save();row.classList.toggle('watched',cb.checked)}});
  var isPl=/playlist\?/.test(v.u),isSearch=v.search||/results\?search_query/.test(v.u);
  var row=h('div',{class:'vrow'+(done?' watched':'')},
    h('label',{class:'chk',title:'Mark watched'},cb),
    h('div',{class:'vt'},h('div',{class:'vtitle'},v.t),h('div',{class:'muted small'},isSearch?'No direct link: opens a YouTube search':(isPl?'Playlist':'Video')+(v.ch?' · '+v.ch:''))),
    (!isSearch)?h('button',{class:'btn sm',onclick:function(){App.player(v.t,v.u)}},'▶ Watch here'):null,
    h('a',{class:'btn sm ghost',href:v.u,target:'_blank',rel:'noopener'},isSearch?'Search ↗':'YouTube ↗'));
  return row;
};

/* ---------- UI primitives ---------- */
App.badge=function(text,cls){return h('span',{class:'badge '+(cls||'')},text)};
App.progress=function(frac,cls){return h('div',{class:'bar '+(cls||'')},h('i',{style:'width:'+Math.max(0,Math.min(100,frac*100))+'%'}))};
App.statusSelect=function(val,fn){
  var sel=h('select',{class:'sel st-'+val.replace(' ','').toLowerCase(),onchange:function(){sel.className='sel st-'+sel.value.replace(' ','').toLowerCase();fn(sel.value)}});
  App.STATUSES.forEach(function(s){sel.appendChild(h('option',{value:s,selected:s===val},s))});return sel;
};
App.card=function(title,body,cls){return h('section',{class:'card '+(cls||'')},title?h('h3',null,title):null,body)};
App.stat=function(label,value,sub,cls){return h('div',{class:'stat '+(cls||'')},h('div',{class:'sv'},value),h('div',{class:'sl'},label),sub?h('div',{class:'ss'},sub):null)};

/* ---------- charts (SVG) ---------- */
var NS='http://www.w3.org/2000/svg';
function se(tag,attrs,txt){var e=document.createElementNS(NS,tag);for(var k in attrs)e.setAttribute(k,attrs[k]);if(txt!=null)e.textContent=txt;return e}
App.barChart=function(items,opt){
  opt=opt||{};var W=opt.w||640,rowH=26,H=items.length*rowH+24,L=opt.left||170;
  var svg=se('svg',{viewBox:'0 0 '+W+' '+H,class:'chart',role:'img','aria-label':opt.label||'Bar chart'});
  var plotW=W-L-44;
  [0,25,50,75,100].forEach(function(g){var x=L+plotW*g/100;svg.appendChild(se('line',{x1:x,x2:x,y1:0,y2:H-18,class:'grid'}));svg.appendChild(se('text',{x:x,y:H-4,class:'axis','text-anchor':'middle'},g+'%'))});
  items.forEach(function(it,i){var y=i*rowH+4;
    svg.appendChild(se('text',{x:L-8,y:y+15,class:'lbl','text-anchor':'end'},it.label));
    svg.appendChild(se('rect',{x:L,y:y+3,width:plotW,height:14,rx:4,class:'track'}));
    if(it.value!=null){var w=plotW*Math.max(0,Math.min(1,it.value));
      var cls=it.target!=null?(it.value>=it.target?'good':(it.value>=it.target-0.15?'mid':'low')):'good';
      svg.appendChild(se('rect',{x:L,y:y+3,width:Math.max(2,w),height:14,rx:4,class:'fill '+cls}));
      svg.appendChild(se('text',{x:L+plotW+6,y:y+15,class:'val'},Math.round(it.value*100)+'%'));}
    else svg.appendChild(se('text',{x:L+plotW+6,y:y+15,class:'val muted'},'–'));
    if(it.target!=null){var tx=L+plotW*it.target;svg.appendChild(se('line',{x1:tx,x2:tx,y1:y,y2:y+20,class:'tgt'}))}
  });
  return svg;
};
App.lineChart=function(pts,opt){
  opt=opt||{};var W=opt.w||640,H=opt.h||200,L=34,B=22,T=10,R=10;
  var svg=se('svg',{viewBox:'0 0 '+W+' '+H,class:'chart',role:'img','aria-label':opt.label||'Line chart'});
  [0,25,50,75,100].forEach(function(g){var y=T+(H-T-B)*(1-g/100);svg.appendChild(se('line',{x1:L,x2:W-R,y1:y,y2:y,class:'grid'}));svg.appendChild(se('text',{x:L-4,y:y+3,class:'axis','text-anchor':'end'},g))});
  if(opt.target!=null){var yt=T+(H-T-B)*(1-opt.target/100);svg.appendChild(se('line',{x1:L,x2:W-R,y1:yt,y2:yt,class:'tgt2'}));svg.appendChild(se('text',{x:W-R,y:yt-3,class:'axis','text-anchor':'end'},'target '+opt.target+'%'))}
  if(!pts.length)return svg;
  var n=pts.length,d='';
  pts.forEach(function(p,i){var x=L+(n===1?(W-L-R)/2:(W-L-R)*i/(n-1)),y=T+(H-T-B)*(1-p.v/100);d+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1)});
  svg.appendChild(se('path',{d:d,class:'line'}));
  pts.forEach(function(p,i){var x=L+(n===1?(W-L-R)/2:(W-L-R)*i/(n-1)),y=T+(H-T-B)*(1-p.v/100);
    var c=se('circle',{cx:x,cy:y,r:4,class:'dot'});c.appendChild(se('title',{},p.label+': '+Math.round(p.v)+'%'));svg.appendChild(c);
    if(n<=12)svg.appendChild(se('text',{x:x,y:H-6,class:'axis','text-anchor':'middle'},p.x))});
  return svg;
};

/* ---------- router ---------- */
var routes=[];
App.route=function(pattern,fn,navKey){routes.push({re:new RegExp('^'+pattern.replace(/:\w+/g,'([^/]+)')+'$'),fn:fn,nav:navKey})};
App.go=function(path){if(location.hash==='#'+path)render();else location.hash='#'+path};
function render(){
  App.cleanups.splice(0).forEach(function(f){try{f()}catch(e){}});
  var full=(location.hash||'#/').slice(1)||'/';var path=full.split('?')[0]||'/';App.query={};(full.split('?')[1]||'').split('&').forEach(function(kv){if(kv){var p=kv.split('=');App.query[decodeURIComponent(p[0])]=decodeURIComponent(p[1]||'')}});
  var root=App.$('#app');if(!root)return;App.clear(root);
  for(var i=0;i<routes.length;i++){var m=path.match(routes[i].re);
    if(m){try{var node=routes[i].fn.apply(null,m.slice(1).map(decodeURIComponent));root.appendChild(node)}
      catch(e){console.error(e);root.appendChild(h('div',{class:'card'},h('h3',null,'Something went wrong'),h('pre',null,String(e&&e.stack||e))))}
      App.$$('#nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-k')===routes[i].nav)});
      window.scrollTo(0,0);document.title=(routes[i].nav?routes[i].nav.charAt(0).toUpperCase()+routes[i].nav.slice(1)+' · ':'')+'TNPSC AE Electrical Hub';
      return}}
  root.appendChild(h('div',{class:'card'},h('h3',null,'Page not found'),h('a',{href:'#/',class:'btn'},'Go to dashboard')));
}
App.render=render;
App.onleave=function(f){App.cleanups.push(f)};
window.addEventListener('hashchange',render);

/* theme */
App.applyTheme=function(){var t=S.settings.theme;document.documentElement.setAttribute('data-theme',t==='auto'?(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t)};
App.applyTheme();
})();
