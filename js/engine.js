/* Practice + mock-test engine */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state;
var LET=['A','B','C','D'];

function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
App.shuffle=shuffle;

/* ---- pick questions ---- */
App.pick=function(o){
  var qs=App.questions().filter(function(q){
    if(o.units&&o.units.length&&o.units.indexOf(q.u)<0)return false;
    if(o.topics&&o.topics.length&&!o.topics.some(function(x){return x.u===q.u&&x.t===q.t}))return false;
    if(o.diff&&o.diff.length&&o.diff.indexOf(q.d)<0)return false;
    var a=S.att[q.id];
    if(o.filter==='unseen'&&a&&a.n)return false;
    if(o.filter==='wrong'&&!(S.mist[q.id]))return false;
    if(o.filter==='bookmarked'&&!S.bm[q.id])return false;
    return true;
  });
  if(o.quota){ // {unitN: count}
    var out=[];Object.keys(o.quota).forEach(function(k){var u=+k;var pool=smart(qs.filter(function(q){return q.u===u}));out=out.concat(pool.slice(0,o.quota[k]))});
    return shuffle(out).map(function(q){return q.id});
  }
  var sorted=o.filter==='smart'||!o.filter?smart(qs):shuffle(qs);
  return sorted.slice(0,o.n||qs.length).map(function(q){return q.id});
};
/* smart: unseen first, then previously wrong, then least-streak; random tie-break */
function smart(qs){
  function score(q){var a=S.att[q.id];if(!a||!a.n)return 0+Math.random()*0.9;if(!a.last)return 1+Math.random()*0.9;return 2+Math.min(a.streak,5)+Math.random()*0.9}
  return qs.map(function(q){return [score(q),q]}).sort(function(a,b){return a[0]-b[0]}).map(function(x){return x[1]});
}

/* ---- session creation ---- */
App.startSession=function(o){
  if(!o.qids||!o.qids.length){App.toast('No questions match these filters.');return false}
  var perm={};o.qids.forEach(function(id){perm[id]=shuffle([0,1,2,3])});
  S.session={kind:o.kind,title:o.title,qids:o.qids,perm:perm,ans:{},flag:{},idx:0,t0:Date.now(),dur:o.dur||0,neg:o.neg||0,secs:{},revealed:{},qs:Date.now(),done:false,ref:o.ref||null};
  App.saveNow();App.go('/run');return true;
};
App.practice=function(qids,title){return App.startSession({kind:'practice',title:title||'Practice',qids:qids})};

/* ---- question block ---- */
App.qBlock=function(q,o){
  // o:{perm, selected(orig idx|undefined), reveal(bool), onSelect(fn(origIdx))}
  var perm=o.perm||[0,1,2,3],box=h('div',{class:'qblock'});
  box.appendChild(h('div',{class:'qmeta'},
    App.badge('Unit '+App.unit(q.u).roman,'unit'),App.badge(App.topicName(q.u,q.t),'soft'),App.badge(App.DIFF[q.d]||q.d,'d'+q.d),q.custom?App.badge('Mine','soft'):null));
  box.appendChild(h('div',{class:'qtext',lang:/[஀-௿]/.test(q.q)?'ta':null},q.q));
  var list=h('div',{class:'opts'});
  perm.forEach(function(orig,pos){
    var cls='opt';
    if(o.reveal){if(orig===q.a)cls+=' right';else if(o.selected===orig)cls+=' wrong';else cls+=' dim'}
    else if(o.selected===orig)cls+=' sel';
    var b=h('button',{class:cls,type:'button',disabled:o.reveal&&o.lock,onclick:function(){if(o.onSelect)o.onSelect(orig)}},
      h('span',{class:'ol'},LET[pos]),h('span',{class:'ot'},q.o[orig]));
    list.appendChild(b);
  });
  box.appendChild(list);
  if(o.reveal){
    var ok=o.selected===q.a;
    box.appendChild(h('div',{class:'expl '+(o.selected==null?'skip':ok?'ok':'bad')},
      h('b',null,o.selected==null?'Not answered. ':ok?'Correct. ':'Incorrect. '),
      'Answer: '+LET[perm.indexOf(q.a)]+') '+q.o[q.a]+'. ',q.e));
  }
  return box;
};

/* ---- runner ---- */
App.route('/run',function(){
  var se=S.session;if(!se){return h('div',{class:'card'},h('h3',null,'No active session'),h('p',null,'Start a practice set or a test first.'),
    h('div',{class:'row'},h('a',{class:'btn primary',href:'#/practice'},'Practice'),h('a',{class:'btn',href:'#/tests'},'Tests')))}
  if(se.done)return App.sessionSummary(se);
  var Q=App.qIndex(),root=h('div',{class:'runner'}),isTest=se.kind==='test';
  var timerEl=h('span',{class:'timer'});
  var keyH=function(e){
    if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
    var k=e.key.toLowerCase();
    if('1234abcd'.indexOf(k)>=0&&k.length===1){var n='1234'.indexOf(k);if(n<0)n='abcd'.indexOf(k);choose(se.perm[se.qids[se.idx]][n])}
    else if(k==='arrowright'||k==='n')go(se.idx+1);else if(k==='arrowleft'||k==='p')go(se.idx-1);else if(k==='f'&&isTest)flag();
  };
  document.addEventListener('keydown',keyH);App.onleave(function(){document.removeEventListener('keydown',keyH)});
  var tick=null;
  if(isTest&&se.dur){var upd=function(){var left=se.dur-(Date.now()-se.t0)/1000;timerEl.textContent='⏱ '+App.mmss(left);timerEl.classList.toggle('low',left<300);if(left<=0){clearInterval(tick);App.toast('Time is up: submitting.');finish(true)}};
    upd();tick=setInterval(upd,1000);App.onleave(function(){clearInterval(tick)})}
  else{var st0=se.t0;var upd2=function(){timerEl.textContent='⏱ '+App.mmss((Date.now()-st0)/1000)};upd2();tick=setInterval(upd2,1000);App.onleave(function(){clearInterval(tick)})}

  function lapse(){var id=se.qids[se.idx];se.secs[id]=(se.secs[id]||0)+(Date.now()-se.qs)/1000;se.qs=Date.now()}
  function go(i){if(i<0||i>=se.qids.length)return;lapse();se.idx=i;App.saveNow();draw()}
  function flag(){var id=se.qids[se.idx];if(se.flag[id])delete se.flag[id];else se.flag[id]=1;App.saveNow();draw()}
  function choose(orig){
    var id=se.qids[se.idx],q=Q[id];
    if(isTest){se.ans[id]=orig;App.saveNow();draw();return}
    if(se.revealed[id])return;               // practice: lock after first answer
    lapse();se.ans[id]=orig;se.revealed[id]=1;App.record(id,orig===q.a,se.secs[id]);App.saveNow();draw();
  }
  function finish(auto){
    if(!auto){var un=se.qids.filter(function(id){return se.ans[id]==null}).length;
      if(!confirm(isTest?(un?un+' question(s) unanswered. Submit the test now?':'Submit the test now?'):'Finish this practice set?'))return}
    lapse();clearInterval(tick);
    if(isTest){App.gradeTest(se);var rid=se.resultId;S.session=null;App.saveNow();App.go('/result/'+rid);return}
    se.done=true;App.saveNow();App.render();
  }
  function draw(){
    App.clear(root);
    var id=se.qids[se.idx],q=Q[id];if(!q){S.session=null;App.go('/');return}
    var answered=Object.keys(se.ans).length;
    root.appendChild(h('div',{class:'run-top card'},
      h('div',null,h('b',null,se.title),h('div',{class:'muted small'},(isTest?'Test':'Practice')+' · Q '+(se.idx+1)+' of '+se.qids.length+' · answered '+answered)),
      h('div',{class:'spacer'}),timerEl,
      h('button',{class:'btn primary',onclick:function(){finish(false)}},isTest?'Submit test':'Finish')));
    root.appendChild(App.progress((se.idx+1)/se.qids.length));
    var main=h('div',{class:'run-grid'});
    var left=h('div',{class:'card'});
    var reveal=!isTest&&!!se.revealed[id];
    left.appendChild(App.qBlock(q,{perm:se.perm[id],selected:se.ans[id],reveal:reveal,lock:true,onSelect:choose}));
    var bm=!!S.bm[id];
    left.appendChild(h('div',{class:'row nav-row'},
      h('button',{class:'btn',disabled:se.idx===0,onclick:function(){go(se.idx-1)}},'← Prev'),
      isTest?h('button',{class:'btn'+(se.flag[id]?' warn':''),onclick:flag},se.flag[id]?'⚑ Marked':'⚐ Mark for review'):null,
      isTest&&se.ans[id]!=null?h('button',{class:'btn ghost',onclick:function(){delete se.ans[id];App.saveNow();draw()}},'Clear answer'):null,
      h('button',{class:'btn ghost',onclick:function(){if(bm)delete S.bm[id];else S.bm[id]=1;App.save();draw()}},bm?'★ Bookmarked':'☆ Bookmark'),
      h('div',{class:'spacer'}),
      se.idx<se.qids.length-1?h('button',{class:'btn primary',onclick:function(){go(se.idx+1)}},'Next →'):h('button',{class:'btn primary',onclick:function(){finish(false)}},isTest?'Submit':'Finish')));
    left.appendChild(h('p',{class:'muted small'},'Keys: A–D or 1–4 to answer, ← → to move'+(isTest?', F to mark.':'.')));
    main.appendChild(left);
    var pal=h('div',{class:'card pal'},h('h4',null,'Question palette'));
    var grid=h('div',{class:'palgrid'});
    se.qids.forEach(function(qid,i){
      var c='pb';if(se.ans[qid]!=null)c+=(!isTest&&se.revealed[qid]?(se.ans[qid]===Q[qid].a?' ok':' bad'):' ans');if(se.flag[qid])c+=' flg';if(i===se.idx)c+=' cur';
      grid.appendChild(h('button',{class:c,onclick:function(){go(i)},title:'Question '+(i+1)},String(i+1)))});
    pal.appendChild(grid);
    pal.appendChild(h('div',{class:'legend small muted'},h('span',{class:'pb ans'},''),' answered ',h('span',{class:'pb flg'},''),' marked ',h('span',{class:'pb'},''),' open'));
    main.appendChild(pal);root.appendChild(main);
  }
  draw();return root;
},'tests');

/* ---- grading ---- */
App.gradeTest=function(se){
  var Q=App.qIndex(),per={},top={},ok=0,wr=0,sk=0,secs=0;
  se.qids.forEach(function(id){
    var q=Q[id],a=se.ans[id];per[q.u]=per[q.u]||[0,0];per[q.u][1]++;var tk=q.u+'-'+q.t;top[tk]=top[tk]||[0,0];top[tk][1]++;
    secs+=se.secs[id]||0;
    if(a==null){sk++;return}
    var good=a===q.a;if(good){ok++;per[q.u][0]++;top[tk][0]++}else wr++;
    App.record(id,good,se.secs[id]||0);
  });
  var score=ok-wr*se.neg;
  var t={id:'t'+Date.now(),date:App.todayISO(),ts:Date.now(),title:se.title,n:se.qids.length,ok:ok,wr:wr,sk:sk,neg:se.neg,score:Math.round(score*100)/100,
    used:Math.round((Date.now()-se.t0)/1000),dur:se.dur,per:per,top:top,qids:se.qids,ans:se.ans,flag:se.flag,perm:se.perm,secs:se.secs,ref:se.ref};
  S.tests.unshift(t);se.resultId=t.id;
  if(se.ref&&se.ref.mock){S.plan['mock'+se.ref.mock]='Done'}
};

/* ---- practice summary ---- */
App.sessionSummary=function(se){
  var Q=App.qIndex(),ok=0,wr=0,sk=0;
  se.qids.forEach(function(id){if(se.ans[id]==null)sk++;else if(se.ans[id]===Q[id].a)ok++;else wr++});
  var wrongIds=se.qids.filter(function(id){return se.ans[id]!=null&&se.ans[id]!==Q[id].a});
  var root=h('div',null);
  root.appendChild(App.card('Practice complete: '+se.title,h('div',null,
    h('div',{class:'stats'},App.stat('Correct',ok,null,'ok'),App.stat('Wrong',wr,null,'bad'),App.stat('Skipped',sk),App.stat('Accuracy',App.pct(ok,ok+wr)+'%')),
    h('div',{class:'row'},
      wrongIds.length?h('button',{class:'btn primary',onclick:function(){S.session=null;App.practice(wrongIds,'Retry: wrong answers')}},'Retry '+wrongIds.length+' wrong'):null,
      h('button',{class:'btn',onclick:function(){S.session=null;App.saveNow();App.go('/practice')}},'New practice set'),
      h('a',{class:'btn',href:'#/analysis',onclick:function(){S.session=null;App.saveNow()}},'See analysis')))));
  return root;
};

/* ---- result page ---- */
App.route('/result/:id',function(id){
  var t=S.tests.filter(function(x){return x.id===id})[0];
  if(!t)return h('div',{class:'card'},h('h3',null,'Result not found'),h('a',{class:'btn',href:'#/tests'},'Back to tests'));
  var Q=App.qIndex(),root=h('div',null);
  var acc=App.pct(t.ok,t.ok+t.wr),max=t.n;
  root.appendChild(h('div',{class:'page-h'},h('h2',null,t.title),h('span',{class:'muted'},App.fmtDate(t.date)+' · '+App.mmss(t.used)+' used'+(t.dur?' of '+App.mmss(t.dur):''))));
  root.appendChild(h('div',{class:'stats'},
    App.stat('Score',t.score+' / '+max,t.neg?'with −'+t.neg+' per wrong':'no negative marking','big'),
    App.stat('Correct',t.ok,null,'ok'),App.stat('Wrong',t.wr,null,'bad'),App.stat('Skipped',t.sk),App.stat('Accuracy',acc+'%','of attempted'),
    App.stat('Avg time',Math.round(t.used/Math.max(1,t.n))+' s','per question')));
  if(t.n>=100)root.appendChild(h('div',{class:'card note'},'Scaled to a 200-question paper: ',h('b',null,Math.round(t.score/t.n*200)+' / 200'),'. Your target is 150+.'));
  // per unit
  var items=Object.keys(t.per).sort(function(a,b){return a-b}).map(function(u){var p=t.per[u];var U=App.unit(+u);
    return {label:'Unit '+U.roman+' '+U.name.slice(0,22),value:p[1]?p[0]/p[1]:null,target:U.q?U.target/U.q:0.75}});
  root.appendChild(App.card('Unit-wise performance',h('div',null,App.barChart(items,{label:'Unit-wise accuracy'}),h('p',{class:'muted small'},'Vertical line = your target accuracy for that unit.'))));
  // weak topics
  var weak=Object.keys(t.top).map(function(k){var p=t.top[k],s=k.split('-');return {u:+s[0],t:+s[1],ok:p[0],n:p[1]}}).filter(function(x){return x.ok<x.n}).sort(function(a,b){return a.ok/a.n-b.ok/b.n||b.n-a.n}).slice(0,8);
  if(weak.length)root.appendChild(App.card('Topics to revise (from this test)',h('div',{class:'tbl'},
    weak.map(function(x){return h('div',{class:'trow'},h('div',null,h('b',null,x.ok+'/'+x.n),' ',App.topicName(x.u,x.t),h('span',{class:'muted small'},' · Unit '+App.unit(x.u).roman)),
      h('a',{class:'btn sm',href:'#/unit/'+x.u+'/'+x.t},'Open topic'),
      h('button',{class:'btn sm',onclick:function(){App.practice(App.pick({topics:[{u:x.u,t:x.t}],n:15}),'Topic: '+App.topicName(x.u,x.t))}},'Practice'))}))));
  // review
  var mode='all',list=h('div',null);
  var wrongIds=t.qids.filter(function(id){return t.ans[id]!=null&&t.ans[id]!==Q[id].a});
  var draw=function(){App.clear(list);
    t.qids.forEach(function(id,i){var q=Q[id];if(!q)return;var a=t.ans[id];var bad=a!=null&&a!==q.a;
      if(mode==='wrong'&&!bad)return;if(mode==='skip'&&a!=null)return;
      var c=h('div',{class:'card rv'},h('div',{class:'muted small'},'Q'+(i+1)+(t.flag&&t.flag[id]?' · marked for review':'')+' · '+Math.round(t.secs[id]||0)+' s'),
        App.qBlock(q,{perm:t.perm[id],selected:a,reveal:true,lock:true}),
        h('div',{class:'row'},h('button',{class:'btn sm ghost',onclick:function(e){if(S.bm[id]){delete S.bm[id];e.target.textContent='☆ Bookmark'}else{S.bm[id]=1;e.target.textContent='★ Bookmarked'}App.save()}},S.bm[id]?'★ Bookmarked':'☆ Bookmark')));
      list.appendChild(c)});
    if(!list.firstChild)list.appendChild(h('p',{class:'muted'},'Nothing to show.'))};
  var tabs=h('div',{class:'row tabs'});
  [['all','All questions'],['wrong','Wrong only ('+wrongIds.length+')'],['skip','Skipped ('+t.sk+')']].forEach(function(x){
    var b=h('button',{class:'btn'+(mode===x[0]?' primary':''),onclick:function(){mode=x[0];App.$$('button',tabs).forEach(function(bb,j){bb.className='btn'+(['all','wrong','skip'][j]===mode?' primary':'')});draw()}},x[1]);tabs.appendChild(b)});
  root.appendChild(h('h3',{class:'sec'},'Review'));root.appendChild(tabs);root.appendChild(list);draw();
  root.appendChild(h('div',{class:'row'},wrongIds.length?h('button',{class:'btn primary',onclick:function(){App.practice(wrongIds,'Retry wrong: '+t.title)}},'Practice the '+wrongIds.length+' wrong questions'):null,
    h('a',{class:'btn',href:'#/tests'},'Back to tests'),h('a',{class:'btn',href:'#/analysis'},'Analysis')));
  return root;
},'tests');
})();
