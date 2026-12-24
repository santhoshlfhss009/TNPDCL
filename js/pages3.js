/* Learn pages: concept notes */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state;
App.hasNote=function(u,t){return !!(window.NOTES&&window.NOTES[u+'-'+t])};
App.route('/learn',function(){
  var root=h('div',null);
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Learn: concepts'),h('span',{class:'muted'},'Read, then solve the practice questions')));
  var fl=[1,2,3,4,5,6,7,8].filter(function(i){return App.hasNote(0,i)});
  if(fl.length)root.appendChild(h('section',{class:'card'},h('div',{class:'row between'},h('h3',null,'Start here: Basics from zero'),h('span',{class:'badge ok'},fl.length+' lessons')),
    h('p',{class:'muted small'},'Electricity, Ohm\u2019s law, power, magnetism, AC and the maths you need. Read these first, then Unit I.'),
    h('div',{class:'chips'},fl.map(function(i){return h('a',{class:'chip',href:'#/learn/0/'+i},i+'. '+window.NOTES['0-'+i].title.split(':')[0])}))));
  App.UNITS.forEach(function(u){
    var topics=u.topics.filter(function(t){return App.hasNote(u.n,t.n)});
    if(u.kind==='gs'&&!topics.length)return;
    root.appendChild(h('section',{class:'card'},h('div',{class:'row between'},h('h3',null,'Unit '+u.roman+' · '+u.name),topics.length?h('span',{class:'badge ok'},topics.length+' lessons'):h('span',{class:'badge soft'},'coming soon')),
      topics.length?h('div',{class:'chips'},topics.map(function(t){return h('a',{class:'chip',href:'#/learn/'+u.n+'/'+t.n},t.n+'. '+t.name)})):h('p',{class:'muted small'},'Concept notes for this unit are being added.')));
  });
  return root;
},'learn');
App.route('/learn/:u/:t',function(u,t){
  u=+u;t=+t;var N=window.NOTES&&window.NOTES[u+'-'+t],U=u===0?{roman:'Basics',n:0}:App.unit(u),T=u===0?null:App.topic(u,t);
  if(!N||!U)return h('div',{class:'card'},h('h3',null,'No notes here yet'),h('a',{class:'btn',href:'#/learn'},'Back'));
  var root=h('div',null),key='read-'+u+'-'+t;
  root.appendChild(h('div',{class:'page-h'},h('div',null,h('span',{class:'badge unit'},'Unit '+U.roman),' ',h('h2',{style:'display:inline'},N.title)),
    h('div',{class:'row'},prev(u,t),next(u,t))));
  root.appendChild(h('section',{class:'card'},h('p',{class:'lead'},N.intro)));
  function HT(c,x,l){var d=h('div',{class:c});if(l)d.setAttribute('lang',l);d.innerHTML=x;return d}
  var D=window.DEEP&&window.DEEP[u+'-'+t];
  if(D){var lang=(function(){try{return localStorage.getItem('deeplang')||'both'}catch(e){return 'both'}})();
    var box=h('div',{class:'deep'});
    function paint(){box.innerHTML='';
      D.forEach(function(sec){var c=h('section',{class:'card deepsec'});
        c.appendChild(h('h3',null,lang==='ta'?sec.h[1]:(lang==='en'?sec.h[0]:sec.h[0]+' · '+sec.h[1])));
        if(lang!=='ta')c.appendChild(HT('en',sec.en));
        if(sec.fig&&window.FIG&&window.FIG[sec.fig]){var f=h('div',{class:'figbox'});f.innerHTML=window.FIG[sec.fig]();c.appendChild(f)}
        if(sec.eq)c.appendChild(h('div',{class:'eqs'},sec.eq.map(function(e){return h('div',{class:'eq'},e)})));
        if(lang!=='en')c.appendChild(HT('ta',sec.ta,'ta'));
        box.appendChild(c)})}
    var tg=h('div',{class:'row langbar'},h('b',null,'Language / மொழி: '),
      [['en','English'],['ta','தமிழ்'],['both','Both / இரண்டும்']].map(function(x){return h('button',{class:'btn sm'+(lang===x[0]?' primary':''),onclick:function(ev){lang=x[0];try{localStorage.setItem('deeplang',lang)}catch(e){}
        Array.prototype.forEach.call(tg.querySelectorAll('button'),function(b){b.classList.remove('primary')});ev.target.classList.add('primary');paint()}},x[1])}));
    root.appendChild(h('section',{class:'card'},h('h3',null,'Detailed explanation · விரிவான விளக்கம்'),tg));
    paint();root.appendChild(box)}
  root.appendChild(h('section',{class:'card'},h('h3',null,'Key ideas'),h('ul',null,N.points.map(function(p){return h('li',null,p)}))));
  if(N.formulas.length)root.appendChild(h('section',{class:'card formulas'},h('h3',null,'Formulas to remember'),h('ul',null,N.formulas.map(function(f){return h('li',null,f)}))));
  if(N.worked.length)N.worked.forEach(function(w){
    var ans=h('div',{class:'fc-back'},h('ol',null,w.steps.map(function(s){return h('li',null,s)})),h('b',null,'Answer: '+w.a));
    root.appendChild(h('section',{class:'card'},h('h3',null,'Worked problem'),h('p',null,w.q),h('button',{class:'btn sm',onclick:function(){ans.classList.toggle('on')}},'Show solution'),ans))});
  if(N.traps.length)root.appendChild(h('section',{class:'card note'},h('h3',null,'Exam traps'),h('ul',null,N.traps.map(function(x){return h('li',null,x)}))));
  if(N.tamil)root.appendChild(h('section',{class:'card',lang:'ta'},h('b',null,'தமிழில் நினைவில் வைக்க: '),N.tamil));
  if(T&&T.videos&&T.videos.length)root.appendChild(App.card('Watch (your channels)',h('div',{class:'vlist'},T.videos.map(App.videoRow))));
  if(u===0){root.appendChild(App.card('Practice',h('div',null,h('p',{class:'muted'},'Basic questions for these lessons are in Unit I, topics 1 and 4.'),h('div',{class:'row'},h('button',{class:'btn primary',onclick:function(){App.practice(App.pick({topics:[{u:1,t:1},{u:1,t:4}],n:20}),'Basics practice')}},'Practice 20 basic questions')))));return root}
  var qn=App.questions().filter(function(q){return q.u===u&&q.t===t}).length,st=App.topicStats(u,t);
  root.appendChild(App.card('Practice this topic',h('div',null,h('p',{class:'muted'},qn+' questions in this topic'+(st.answered?' · you have answered '+st.answered+' ('+Math.round(st.acc*100)+'% correct)':'')+'.'),
    h('div',{class:'row'},h('button',{class:'btn primary',onclick:function(){App.practice(App.pick({topics:[{u:u,t:t}],n:20}),'Topic: '+N.title)}},'Practice 20'),
      h('button',{class:'btn',onclick:function(){App.startSession({kind:'test',title:N.title+' · timed',qids:App.pick({topics:[{u:u,t:t}],n:25}),dur:25*54,neg:S.settings.neg})}},'Timed test (25)'),
      h('button',{class:'btn ok',onclick:function(){var st2=App.topicState(u,t);st2.status='Done';App.save();App.toast('Topic marked done')}},'Mark topic done')))));
  return root;
},'learn');
function link(u,t,txt){return App.hasNote(u,t)?h('a',{class:'btn sm',href:'#/learn/'+u+'/'+t},txt):null}
function prev(u,t){return t>1?link(u,t-1,'← Previous'):null}
function next(u,t){return link(u,t+1,'Next →')}
})();
