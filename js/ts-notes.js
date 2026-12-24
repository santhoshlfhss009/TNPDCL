/* Notes page: shelf of notebooks + page-by-page flip view */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state,T=TS.store;
TS.mount('notes');
var app=document.getElementById('app'),qs=TS.qs();
var NOTES=window.NOTES||{},DEEP=window.DEEP||{};
function HT(cls,html,lang){var d=document.createElement('div');d.className=cls;if(lang)d.setAttribute('lang',lang);d.innerHTML=html;return d}
var COL=[['#0f766e','#0a4a45'],['#1d4ed8','#1e3a8a'],['#b45309','#78350f'],['#7c3aed','#4c1d95'],['#be123c','#881337'],['#0369a1','#0c4a6e'],['#15803d','#14532d'],['#c2410c','#7c2d12'],['#4d7c0f','#365314'],['#a21caf','#701a75'],['#0e7490','#164e63']];

function meta(n){
  if(n===0){var ts=[];for(var i=1;i<=12;i++)if(NOTES['0-'+i])ts.push({n:i,name:NOTES['0-'+i].title.split(':')[0]});
    return {n:0,roman:'Basics',name:'Basics from zero',kind:'tech',topics:ts}}
  return App.unit(n);
}
function topicsWithNotes(n){return meta(n).topics.filter(function(t){return NOTES[n+'-'+t.n]})}
function uTag(n){return n===0?'Basics':TS.uLabel(meta(n))}
var lang=(function(){try{return localStorage.getItem('deeplang')||'both'}catch(e){return 'both'}})();

/* ---------- shelf ---------- */
function shelf(){
  App.clear(app);
  var w=h('div',{class:'wrap'});app.appendChild(w);
  w.appendChild(h('div',{class:'ph'},h('h1',{style:'font-size:clamp(1.8rem,4vw,2.6rem)'},'Revision notes'),h('p',null,'One notebook per unit. Flip through page by page, switch between English and தமிழ், and the site remembers where you stopped. Read the notes first, then take the chapter tests.')));
  function group(title,ids){
    w.appendChild(h('h2',{style:'font-size:1.35rem;margin-top:24px'},title));
    var sh=h('div',{class:'shelf'});
    ids.forEach(function(n,i){var tp=topicsWithNotes(n);if(!tp.length)return;var U=meta(n),c=COL[n%COL.length];
      var rd=T.read[n],pr=rd&&rd.n?Math.round((rd.p+1)/rd.n*100):0;
      var b=h('a',{class:'cover',href:'notes.html?u='+n,style:'--c1:'+c[0]+';--c2:'+c[1]},
        h('div',null,h('small',null,uTag(n)),h('b',null,U.name)),
        h('div',null,h('div',{class:'pr'},tp.length+' topic'+(tp.length>1?'s':'')+(pr?' · '+pr+'% read':'')),h('div',{class:'pbar'},h('i',{style:'width:'+pr+'%'}))));
      sh.appendChild(b)});
    w.appendChild(sh)}
  group('Technical · Part A',[0,1,2,3,4,5,6,7,8,9,10]);
  group('General Studies · Part B',[11,12,13,14,15,16,17,18]);
}

/* ---------- book ---------- */
function build(n){
  var pages=[],U=meta(n),tag=uTag(n);
  topicsWithNotes(n).forEach(function(tp){
    var key=n+'-'+tp.n,N=NOTES[key],D=DEEP[key];
    var first=pages.length;
    pages.push({topic:tp,first:first,paint:function(el){
      el.appendChild(h('div',{class:'pg-h'},tag+' · Topic '+tp.n));
      el.appendChild(h('h2',null,N.title));
      el.appendChild(h('p',null,N.intro));
      if(N.points&&N.points.length){el.appendChild(h('h3',null,'Key ideas'));el.appendChild(h('ul',null,N.points.map(function(p){return h('li',null,p)})))}
    }});
    if(D)D.forEach(function(sec,si){pages.push({topic:tp,first:first,paint:function(el){
      el.appendChild(h('div',{class:'pg-h'},tag+' · '+N.title.slice(0,50)));
      el.appendChild(h('h3',null,lang==='ta'?sec.h[1]:(lang==='en'?sec.h[0]:sec.h[0]+' · '+sec.h[1])));
      if(lang!=='ta')el.appendChild(HT('en',sec.en));
      if(sec.fig&&window.FIG&&window.FIG[sec.fig]){var f=h('div',{class:'figbox'});f.innerHTML=window.FIG[sec.fig]();el.appendChild(f)}
      if(sec.eq&&sec.eq.length)el.appendChild(h('div',{class:'eqs'},sec.eq.map(function(e){return h('span',{class:'eq'},e)})));
      if(lang!=='en')el.appendChild(HT('ta',sec.ta,'ta'));
    }})});
    var hasRev=(N.formulas&&N.formulas.length)||(N.traps&&N.traps.length)||(N.worked&&N.worked.length)||N.tamil;
    if(hasRev)pages.push({topic:tp,first:first,paint:function(el){
      el.appendChild(h('div',{class:'pg-h'},tag+' · '+N.title.slice(0,50)+' · revision'));
      el.appendChild(h('h3',null,'Formulas, traps and worked problems'));
      if(N.formulas&&N.formulas.length){el.appendChild(h('div',{class:'wk'},h('b',null,'Formulas'),h('ul',null,N.formulas.map(function(f){return h('li',null,f)}))))}
      if(N.traps&&N.traps.length){el.appendChild(h('div',{class:'tip'},h('b',null,'Exam traps'),h('ul',null,N.traps.map(function(f){return h('li',null,f)}))))}
      (N.worked||[]).forEach(function(wk){var ans=h('div',{style:'display:none'},h('ol',null,wk.steps.map(function(s){return h('li',null,s)})),h('b',null,'Answer: '+wk.a));
        el.appendChild(h('div',{class:'qa'},h('b',null,'Worked problem. '),wk.q,h('div',null,h('button',{class:'btn sm',onclick:function(e){var s=ans.style.display==='none';ans.style.display=s?'block':'none';e.target.textContent=s?'Hide solution':'Show solution'}},'Show solution')),ans))});
      if(N.tamil)el.appendChild(h('p',{lang:'ta'},h('b',null,'தமிழில் நினைவில் வைக்க: '),N.tamil));
    }});
    var pool=n>0?TS.Q.filter(function(q){return q.u===n&&q.t===tp.n}):[];
    if(pool.length>=5){var pick=pool.map(function(q){var x=5381,s='qc'+q.id;for(var i=0;i<s.length;i++)x=((x<<5)+x+s.charCodeAt(i))|0;return [x>>>0,q]}).sort(function(a,b){return a[0]-b[0]}).slice(0,5).map(function(x){return x[1]});
      pages.push({topic:tp,first:first,paint:function(el){
        el.appendChild(h('div',{class:'pg-h'},tag+' · '+N.title.slice(0,50)+' · quick check'));
        el.appendChild(h('h3',null,'Quick check: 5 one-mark questions'));
        pick.forEach(function(q,i){var ans=h('div',{style:'display:none',class:'tip'},h('b',null,'Answer: '+'ABCD'[q.a]+') '+q.o[q.a]+'. '),q.e);
          el.appendChild(h('div',{class:'qa'},h('b',null,(i+1)+'. '),q.q,h('div',null,q.o.map(function(o,k){return h('div',{style:'padding-left:8px'},'ABCD'[k]+') '+o)})),h('button',{class:'btn sm',onclick:function(e){var s=ans.style.display==='none';ans.style.display=s?'block':'none';e.target.textContent=s?'Hide answer':'Show answer'}},'Show answer'),ans))});
        var ct=TS.byId['c'+n+'-'+tp.n+'-1'];
        el.appendChild(h('div',{style:'display:flex;gap:10px;flex-wrap:wrap;margin-top:8px'},ct?h('a',{class:'btn pri',href:'exam.html?t='+ct.id},'Take the chapter test'):null,h('a',{class:'btn',href:'hub.html#/bank'},'More questions in the hub')))
      }})}
  });
  return pages;
}

function book(n){
  App.clear(app);
  var U=meta(n),pages=build(n),N=pages.length;
  if(!N){shelf();return}
  var rd=T.read[n],idx=0;
  var tq=+qs.get('t');
  if(tq){var f=pages.filter(function(p){return p.topic.n===tq})[0];if(f)idx=f.first}
  else if(rd&&rd.p<N)idx=rd.p;
  var w=h('div',{class:'wrap'}),pageHost=h('div',{class:'book'}),slider,pgno=h('span',{class:'pgno'}),toc;
  app.appendChild(w);
  var seg=h('div',{class:'seg'},[['en','English'],['ta','தமிழ்'],['both','Both']].map(function(x){return h('button',{class:lang===x[0]?'on':'',onclick:function(){lang=x[0];try{localStorage.setItem('deeplang',lang)}catch(e){}Array.prototype.forEach.call(seg.children,function(b,i){b.className=['en','ta','both'][i]===lang?'on':''});paint(0)}},x[1])}));
  toc=h('select',{class:'inp toc',onchange:function(){go(+toc.value)}},topicsWithNotes(n).map(function(tp){var f=pages.filter(function(p){return p.topic.n===tp.n})[0];return h('option',{value:f.first},tp.n+'. '+tp.name.slice(0,44))}));
  w.appendChild(h('div',{class:'ph',style:'padding-bottom:0'},h('a',{href:'notes.html',class:'small'},'← All notebooks'),h('h1',{style:'font-size:clamp(1.5rem,3.4vw,2.2rem);margin-top:6px'},uTag(n)+' · '+U.name)));
  w.appendChild(h('div',{class:'nb-top'},toc,seg,h('div',{class:'spacer'}),h('button',{class:'btn sm ghost',onclick:function(){window.print()}},'Print this page')));
  w.appendChild(pageHost);
  slider=h('input',{type:'range',min:0,max:N-1,value:idx,'aria-label':'Page',oninput:function(){go(+slider.value)}});
  var prev=h('button',{class:'btn',onclick:function(){go(idx-1)}},'← Prev'),nxt=h('button',{class:'btn pri',onclick:function(){go(idx+1)}},'Next →');
  w.appendChild(h('div',{class:'flipbar'},prev,slider,pgno,nxt));
  function paint(dir){
    var p=pages[idx],el=h('div',{class:'page'+(dir>0?' fn':dir<0?' fp':'')});
    p.paint(el);App.clear(pageHost);pageHost.appendChild(el);
    slider.value=idx;pgno.textContent='Page '+(idx+1)+' / '+N;prev.disabled=idx===0;nxt.disabled=idx===N-1;
    toc.value=p.first;T.read[n]={p:idx,n:N,ts:Date.now()};App.save();
    if(dir)window.scrollTo({top:pageHost.getBoundingClientRect().top+window.scrollY-80,behavior:'smooth'});
  }
  function go(i){if(i<0||i>=N||i===idx)return;var d=i>idx?1:-1;idx=i;paint(d)}
  document.addEventListener('keydown',function(e){if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight')go(idx+1);else if(e.key==='ArrowLeft')go(idx-1)});
  var sx=null;pageHost.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
  pageHost.addEventListener('touchend',function(e){if(sx==null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>70)go(idx+(dx<0?1:-1))},{passive:true});
  paint(0);
  if(!tq&&rd&&rd.p>0&&rd.p<N)App.toast('Resumed at page '+(idx+1)+' of '+N);
}

var u=qs.get('u');
if(u!==null&&u!==''&&!isNaN(+u)&&topicsWithNotes(+u).length)book(+u);else shelf();
})();
