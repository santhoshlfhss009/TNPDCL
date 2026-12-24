/* Tests page: chapter / subject / combined / full */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state,T=TS.store;
TS.mount('tests');
var app=document.getElementById('app');
var qs=TS.qs();
var st={part:qs.get('part')==='gs'?'gs':'tech',level:qs.get('level')||'all',q:'',list:false,unit:+qs.get('unit')||0};
if(st.unit){st.part=App.unit(st.unit).kind==='gs'?'gs':'tech'}
var LV=[['all','All levels','Everything below'],['chapter','Chapter-wise','About 30 Q, one topic'],['subject','Subject-wise','50 Q, one unit'],['combined','Combined','Related units together'],['full','Full mocks','Exam length']];
var wrap=h('div',{class:'wrap'}),out=h('div');
app.appendChild(wrap);

function testCard(t,isNext){
  var b=TS.best(t.id),n=TS.attempts(t.id).length;
  var card=h('a',{class:'tc'+(isNext?' next':''),href:'exam.html?t='+encodeURIComponent(t.id)},
    h('div',{class:'t'},t.title),
    h('div',{class:'m'},h('span',null,t.n+' questions'),h('span',null,TS.fmtDur(t.dur)),b!=null?h('span',null,'Best '+Math.round(b)+'%'):null,n>1?h('span',null,n+' attempts'):null),
    h('div',{class:'bt'},isNext&&TS.state(t.id)==='new'?h('span',{class:'sb next'},'Suggested next'):TS.statusBadge(t.id),TS.starsEl(b)));
  return card;
}
function matches(t){
  if(t.part!==st.part)return false;
  if(st.level!=='all'&&t.level!==st.level)return false;
  if(st.unit&&!(t.u===st.unit||(t.units&&t.units.indexOf(st.unit)>=0)))return false;
  if(st.q){var s=(t.title+' '+t.sub).toLowerCase();if(s.indexOf(st.q.toLowerCase())<0)return false}
  return true;
}
function ringEl(list){var done=list.filter(function(t){return TS.best(t.id)>=60}).length,p=list.length?Math.round(done/list.length*100):0;
  var r=h('div',{class:'ring',title:done+' of '+list.length+' completed (60%+)'},h('span',null,p+'%'));r.style.setProperty('--p',p);return r}

function draw(){
  App.clear(out);
  var all=TS.tests.filter(matches);
  if(!all.length){out.appendChild(h('div',{class:'card muted'},'No tests match. Clear the search or change the level.'));return}
  var nx=TS.nextTest(st.part);
  if(st.list){
    var box=h('div',{class:'card list-all'});
    all.forEach(function(t){var b=TS.best(t.id);box.appendChild(h('div',{class:'row2'},h('div',null,h('a',{href:'exam.html?t='+t.id},h('b',null,t.title)),h('div',{class:'muted small'},t.sub)),h('span',{class:'muted small'},t.n+' Q'),TS.statusBadge(t.id),h('span',{class:'small'},b==null?'–':Math.round(b)+'%')))});
    out.appendChild(box);return;
  }
  function section(title,sub,node){out.appendChild(h('div',{style:'margin:26px 0 10px'},h('h2',{style:'font-size:1.4rem'},title),h('p',{class:'muted',style:'margin:0'},sub)));out.appendChild(node)}
  var showC=st.level==='all'||st.level==='chapter',showS=st.level==='all'||st.level==='subject',showM=st.level==='all'||st.level==='combined',showF=st.level==='all'||st.level==='full';
  if(showC){
    var wrapC=h('div'),ch=all.filter(function(t){return t.level==='chapter'});
    App.UNITS.filter(function(U){return U.kind===(st.part==='gs'?'gs':'tech')}).forEach(function(U){
      var list=ch.filter(function(t){return t.u===U.n});if(!list.length)return;
      var open=(st.unit===U.n)||(nx&&nx.u===U.n&&nx.level==='chapter')||st.level==='chapter'&&st.unit===U.n;
      var d=h('details',{class:'card ucard',open:open||!!st.q},h('summary',{style:'list-style:none;cursor:pointer'},h('div',{class:'uh'},h('h3',null,TS.uLabel(U)+' · '+U.name),h('span',{class:'muted small'},list.length+' tests'),ringEl(list))));
      d.appendChild(h('div',{class:'tgrid',style:'margin-top:10px'},list.map(function(t){return testCard(t,nx&&nx.id===t.id)})));
      wrapC.appendChild(d)});
    if(wrapC.firstChild)section('Chapter-wise tests','Start here. One topic at a time, about 30 questions each.',wrapC);
  }
  if(showS){var sl=all.filter(function(t){return t.level==='subject'});
    if(sl.length)section('Subject-wise tests','Fifty questions drawn from a whole unit.',h('div',{class:'tgrid'},sl.map(function(t){return testCard(t,nx&&nx.id===t.id)})))}
  if(showM){var ml=all.filter(function(t){return t.level==='combined'});
    if(ml.length)section('Combined subject tests','Related units together, weighted like the syllabus.',h('div',{class:'tgrid'},ml.map(function(t){return testCard(t,nx&&nx.id===t.id)})))}
  if(showF){var fl=all.filter(function(t){return t.level==='full'});
    if(fl.length)section(st.part==='tech'?'Full mock tests · technical paper':'Full mock tests · General Studies',st.part==='tech'?'200 questions in 3 hours, the length of the real paper. Unit quotas follow the syllabus weightage.':'100 questions in 90 minutes. A practice pattern across the eight GS units.',h('div',{class:'fullrow'},fl.map(function(t){return testCard(t,nx&&nx.id===t.id)})))}
}

function head(){
  App.clear(wrap);
  wrap.appendChild(h('div',{class:'ph'},h('h1',{style:'font-size:clamp(1.8rem,4vw,2.6rem)'},'Test series'),
    h('p',null,'Chapter tests, subject tests, combined tests and full mocks, all built from the question bank. Every test has worked explanations after you submit.')));
  var sess=T.sess;
  if(sess)wrap.appendChild(h('div',{class:'card',style:'display:flex;gap:12px;align-items:center;flex-wrap:wrap;border-color:var(--accent);margin-bottom:12px'},
    h('div',null,h('b',null,'Unfinished: '),sess.title),h('div',{class:'spacer'}),
    h('a',{class:'btn acc sm',href:'exam.html?t='+encodeURIComponent(sess.tid)},'Resume'),
    h('button',{class:'btn sm ghost bad',onclick:function(){if(confirm('Discard this unfinished test?')){T.sess=null;App.saveNow();head();draw()}}},'Discard')));
  var seg=h('div',{class:'seg'},[['tech','Technical (Part A)'],['gs','General Studies (Part B)']].map(function(x){return h('button',{class:st.part===x[0]?'on':'',onclick:function(){st.part=x[0];st.unit=0;head();draw()}},x[1])}));
  var inp=h('input',{class:'inp',type:'search',placeholder:'Search a topic, e.g. transformer',value:st.q,oninput:function(){st.q=inp.value;draw()}});
  var tg=h('button',{class:'btn sm',onclick:function(){st.list=!st.list;head();draw()}},st.list?'Show grouped':'Show all tests');
  var nx=TS.nextTest(st.part);
  wrap.appendChild(h('div',{class:'toolbar'},seg,inp,tg,st.unit?h('button',{class:'btn sm ghost',onclick:function(){st.unit=0;head();draw()}},'Clear unit filter ✕'):null,h('div',{class:'spacer'}),nx?h('a',{class:'btn pri sm',href:'exam.html?t='+nx.id},'Suggested next test →'):null));
  wrap.appendChild(h('div',{class:'lvl'},LV.map(function(l){var n=l[0]==='all'?TS.tests.filter(function(t){return t.part===st.part}).length:TS.tests.filter(function(t){return t.part===st.part&&t.level===l[0]}).length;
    return h('button',{class:'lv'+(st.level===l[0]?' on':''),onclick:function(){st.level=l[0];head();draw()}},h('b',null,l[1]+' ('+n+')'),h('span',null,l[2]))})));
  wrap.appendChild(h('div',{class:'legend'},h('span',null,h('span',{class:'sb done'},'Completed'),' 60% or more'),h('span',null,h('span',{class:'sb weak'},'Needs practice'),' tried, under 60%'),h('span',null,h('span',{class:'sb prog'},'In progress')),h('span',null,h('span',{class:'sb next'},'Suggested next')),h('span',null,TS.starsEl(85),' stars at 40, 60 and 80%')));
  wrap.appendChild(out);
}
head();draw();
})();
