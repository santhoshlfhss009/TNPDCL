/* Exam page: start screen, timed runner, results and review */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state,T=TS.store;
var LET=['A','B','C','D'];
var app=document.getElementById('app'),hdr=document.getElementById('hdr'),qs=TS.qs();
TS.mount('tests');
var Q=App.qIndex();
function showHdr(on){hdr.style.display=on?'':'none'}
function isTa(s){return /[\u0B80-\u0BFF]/.test(s)}

/* ---------- question view (shared by runner and review) ---------- */
function qView(q,perm,sel,mode,onPick){
  // mode: 'run' | 'review'
  var box=h('div'),ops=h('div',{class:'ops'});
  box.appendChild(h('div',{class:'qt',lang:isTa(q.q)?'ta':null},q.q));
  perm.forEach(function(orig,pos){
    var cls='op';
    if(mode==='review'){cls+=orig===q.a?' right':(sel===orig?' wrong':' dim')}
    else if(sel===orig)cls+=' sel';
    var el=h(mode==='run'?'button':'div',{class:cls,type:mode==='run'?'button':null,onclick:mode==='run'?function(){onPick(orig)}:null},h('span',{class:'ol'},LET[pos]),h('span',null,q.o[orig]));
    ops.appendChild(el)});
  box.appendChild(ops);return box;
}

/* ---------- start screen ---------- */
function startScreen(test){
  showHdr(true);App.clear(app);
  var best=TS.best(test.id),att=TS.attempts(test.id);
  var neg=h('select',{class:'inp',style:'min-width:0',onchange:function(){S.settings.neg=+neg.value;App.save()}},
    [[0,'Off'],[0.25,'¼ mark per wrong answer'],[0.33,'⅓ mark per wrong answer']].map(function(o){return h('option',{value:o[0],selected:Math.abs((S.settings.neg||0)-o[0])<0.01},o[1])}));
  var units=test.units||(test.u?[test.u]:[]);
  var card=h('div',{class:'card start'},
    h('div',{class:'muted small'},({chapter:'Chapter test',subject:'Subject test',combined:'Combined test',full:'Full mock',retry:'Practice'})[test.level]||'Test'),
    h('h1',null,test.title),h('p',{class:'muted'},test.sub),
    h('div',{class:'kv'},[[test.n,'Questions'],[TS.fmtDur(test.dur),'Time'],[test.n,'Marks (1 each)']].map(function(x){return h('div',null,h('b',null,String(x[0])),h('span',null,x[1]))}).concat([h('div',null,h('b',null,best==null?'–':Math.round(best)+'%'),h('span',null,att.length?'Best of '+att.length+' attempt'+(att.length>1?'s':''):'Not attempted'))])),
    h('div',{class:'row',style:'display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0'},h('b',null,'Negative marking'),neg),
    h('h3',{style:'margin-top:14px'},'Instructions'),
    h('ul',{class:'inst'},h('li',null,'The timer starts when you press Start and keeps running if you refresh the page.'),
      h('li',null,'Pick A to D, or E (Answer not known) when you want to skip without risk.'),
      h('li',null,'Use Mark for review to come back later. Green means answered, red not answered, purple marked.'),
      h('li',null,'When time ends, the test submits itself. Explanations appear after you submit.')),
    h('div',{style:'display:flex;gap:10px;flex-wrap:wrap;margin-top:16px'},
      h('button',{class:'btn pri big',onclick:function(){
        if(T.sess&&T.sess.tid!==test.id&&!confirm('You have another unfinished test ("'+T.sess.title+'"). Starting this one will discard it. Continue?'))return;
        TS.start(test);run()}},'Start test'),
      h('a',{class:'btn big',href:'tests.html'},'Back to tests')));
  app.appendChild(h('div',{class:'wrap'},card));
  if(att.length){var rows=att.slice(0,5).map(function(a){return h('tr',null,h('td',null,new Date(a.ts).toLocaleDateString('en-IN',{day:'numeric',month:'short'})),h('td',null,a.ok+' / '+a.n),h('td',null,Math.round(a.pct)+'%'),h('td',null,App.mmss(a.used)),h('td',null,h('a',{href:'exam.html?r='+a.id},'Review')))});
    app.firstChild.appendChild(h('div',{class:'card start',style:'margin-top:0'},h('h3',null,'Previous attempts'),h('table',{class:'tb'},h('thead',null,h('tr',null,['Date','Score','%','Time',''].map(function(x){return h('th',null,x)}))),h('tbody',null,rows))))}
}

/* ---------- runner ---------- */
function run(){
  var se=T.sess;if(!se)return;
  showHdr(false);App.clear(app);se.qs=Date.now();
  var live=true,tick=null,timerEl=h('span',{class:'timer'}),root=h('div'),body=h('div');
  function lapse(){var id=se.qids[se.idx];se.secs[id]=(se.secs[id]||0)+(Date.now()-se.qs)/1000;se.qs=Date.now()}
  function save(){App.saveNow()}
  function go(i){if(i<0||i>=se.qids.length)return;lapse();se.idx=i;se.vis[se.qids[i]]=1;save();draw()}
  function cur(){return se.qids[se.idx]}
  function isAns(id){return se.ans[id]!=null||!!se.dk[id]}
  function choose(o){var id=cur();se.ans[id]=o;delete se.dk[id];save();draw()}
  function notKnown(){var id=cur();delete se.ans[id];se.dk[id]=1;save();draw()}
  function clearR(){var id=cur();delete se.ans[id];delete se.dk[id];save();draw()}
  function next(){if(se.idx<se.qids.length-1)go(se.idx+1);else summary()}
  function markNext(){se.flag[cur()]=1;save();next()}
  function toggleMark(){var id=cur();if(se.flag[id])delete se.flag[id];else se.flag[id]=1;save();draw()}

  function left(){return se.dur-(Date.now()-se.t0)/1000}
  function upd(){var l=left();timerEl.textContent=App.mmss(l);timerEl.classList.toggle('low',l<300);
    if(l<=0){clearInterval(tick);timesUp()}}
  function counts(){var a=0,na=0,nv=0,mk=0;se.qids.forEach(function(id){if(isAns(id))a++;else if(se.vis[id])na++;else nv++;if(se.flag[id])mk++});return {a:a,na:na,nv:nv,mk:mk}}
  function modal(content){var bg=h('div',{class:'modal-bg'},h('div',{class:'modal'},content));document.body.appendChild(bg);return bg}
  function summary(){
    var c=counts(),bg;
    var close=function(){bg.remove()};
    bg=modal(h('div',null,h('h3',null,'Submit the test?'),
      h('div',{class:'mgrid'},[[c.a,'Answered'],[c.na,'Not answered'],[c.nv,'Not visited'],[c.mk,'Marked for review']].map(function(x){return h('div',null,h('b',null,String(x[0])),x[1])})),
      h('p',{class:'muted small'},'Time left: '+App.mmss(left())+'. You cannot change answers after submitting.'),
      h('div',{style:'display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap'},h('button',{class:'btn',onclick:close},'Go back'),h('button',{class:'btn pri',onclick:function(){close();finish()}},'Submit now'))));
  }
  function timesUp(){var bg=modal(h('div',null,h('h3',null,'Time is up'),h('p',null,'Your answers are being submitted.'),h('button',{class:'btn pri',onclick:function(){bg.remove();finish()}},'See my result')));setTimeout(function(){if(bg.parentNode){bg.remove();finish()}},2500)}
  function finish(){if(!live)return;live=false;clearInterval(tick);document.removeEventListener('keydown',key);lapse();var rid=TS.submit(se);history.replaceState(null,'','exam.html?r='+rid);result(rid)}
  function key(e){
    if(!live||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||document.querySelector('.modal-bg'))return;
    var k=e.key.toLowerCase(),i='abcd'.indexOf(k);if(i<0)i='1234'.indexOf(k);
    if(i>=0&&k.length===1){choose(se.perm[cur()][i]);return}
    if(k==='e'){notKnown();return}if(k==='m'){toggleMark();return}
    if(k==='arrowright'||k==='n'){go(se.idx+1)}else if(k==='arrowleft'||k==='p'){go(se.idx-1)}
  }
  document.addEventListener('keydown',key);

  var head=h('div',{class:'xh'},h('div',{class:'wrap'},h('div',null,h('b',null,se.title),h('div',{class:'sub'},se.sub||'')),h('div',{class:'spacer'}),timerEl,
    h('button',{class:'btn acc',onclick:summary},'Submit test')));
  root.appendChild(head);root.appendChild(h('div',{class:'wrap'},body));app.appendChild(root);

  function draw(){
    App.clear(body);
    var id=cur(),q=Q[id];if(!q){return}
    var sel=se.ans[id],unitNo=q.u,U=App.unit(unitNo);
    var main=h('div',{class:'card xq'});
    main.appendChild(h('div',{class:'xmeta'},h('b',null,'Question '+(se.idx+1)+' of '+se.qids.length),h('span',null,'1 mark'+(se.neg?' · −'+se.neg+' for wrong':'')),h('span',{class:'chip'},TS.uLabel(U)),h('span',{class:'chip '+q.d},App.DIFF[q.d]||q.d),se.flag[id]?h('span',{class:'chip',style:'background:var(--markbg);color:var(--mark)'},'⚑ Marked'):null));
    var v=qView(q,se.perm[id],sel,'run',choose);
    v.querySelector('.ops').appendChild(h('button',{class:'op dk'+(se.dk[id]?' sel':''),type:'button',onclick:notKnown},h('span',{class:'ol'},'E'),h('span',null,'Answer not known')));
    main.appendChild(v);
    main.appendChild(h('div',{class:'xbar'},
      h('button',{class:'btn pri',onclick:next},se.idx<se.qids.length-1?'Save & Next':'Save & Review'),
      h('button',{class:'btn warn',onclick:markNext},'Mark for review & Next'),
      h('button',{class:'btn',onclick:clearR,disabled:!isAns(id)},'Clear response'),
      se.flag[id]?h('button',{class:'btn ghost',onclick:toggleMark},'Unmark'):null,
      h('div',{class:'spacer'}),
      h('button',{class:'btn ghost',disabled:se.idx===0,onclick:function(){go(se.idx-1)}},'← Previous')));
    main.appendChild(h('p',{class:'muted small',style:'margin:10px 0 0'},'Keys: A–D answer · E not known · M mark · ← → move'));
    // palette
    var pal=h('aside',{class:'card xpal'});
    pal.appendChild(h('h4',null,'Question palette'));
    var c=counts();pal.appendChild(h('div',{class:'small muted'},c.a+' answered · '+c.na+' not answered · '+c.nv+' not visited · '+c.mk+' marked'));
    var lastU=null,grid=null,multi=se.qids.some(function(x){return Q[x].u!==Q[se.qids[0]].u});
    se.qids.forEach(function(qid,i){
      var uq=Q[qid].u;
      if(!grid||(multi&&uq!==lastU)){if(multi)pal.appendChild(h('div',{class:'pgroup'},TS.uLabel(App.unit(uq))+' · '+App.unit(uq).name.slice(0,28)));grid=h('div',{class:'pal'});pal.appendChild(grid);lastU=uq}
      var cls='pb',a=isAns(qid);
      if(se.flag[qid])cls+=' m'+(a?' am':'');else if(a)cls+=' a';else if(se.vis[qid])cls+=' n';
      if(i===se.idx)cls+=' cur';
      grid.appendChild(h('button',{class:cls,type:'button',title:'Question '+(i+1),onclick:function(){go(i)}},String(i+1)))});
    pal.appendChild(h('div',{class:'lgd'},h('span',null,h('i'),'Not visited'),h('span',null,h('i',{style:'background:#16a34a'}),'Answered'),h('span',null,h('i',{style:'background:#ef4444'}),'Not answered'),h('span',null,h('i',{style:'background:var(--mark);border-radius:50%'}),'Marked')));
    body.appendChild(h('div',{class:'xbody'},main,pal));
    window.scrollTo(0,0);
  }
  upd();tick=setInterval(upd,1000);se.vis[cur()]=1;draw();
}

/* ---------- results ---------- */
function result(rid){
  showHdr(true);App.clear(app);window.scrollTo(0,0);
  var rec=S.tests.filter(function(x){return x.id===rid})[0];
  if(!rec){app.appendChild(h('div',{class:'wrap'},h('div',{class:'card start'},h('h2',null,'Result not found'),h('p',{class:'muted'},'This attempt is no longer saved in this browser.'),h('a',{class:'btn',href:'tests.html'},'Back to tests'))));return}
  var tid=rec.tid||(rec.ref&&rec.ref.ts),test=tid?TS.get(tid):null;
  var pct=Math.max(0,rec.score/rec.n*100),col=pct>=60?'var(--ok)':pct>=40?'var(--accent)':'var(--bad)';
  var avg=Math.round(rec.used/Math.max(1,rec.n));
  var wrongIds=rec.qids.filter(function(id){return rec.ans[id]!=null&&Q[id]&&rec.ans[id]!==Q[id].a}),skipIds=rec.qids.filter(function(id){return rec.ans[id]==null});
  var msg=pct>=80?'Excellent. Keep the revision going.':pct>=60?'Good. Review the wrong answers and try the next test.':pct>=40?'Getting there. Read the notes for the weak topics below, then retake.':'Needs work. Go through the notes first, then retry this test.';
  var ring=h('div',{class:'bigring'},h('div',null,h('b',null,Math.round(pct)+'%'),h('span',null,'score')));ring.style.setProperty('--p',pct);ring.style.setProperty('--c',col);
  var w=h('div',{class:'wrap',style:'padding-top:22px'});app.appendChild(w);
  w.appendChild(h('div',{class:'card rhero'},ring,h('div',null,h('div',{class:'muted small'},'Result · '+new Date(rec.ts).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})),h('h1',{style:'font-size:1.6rem'},rec.title),h('p',{class:'muted'},msg),
    h('div',{class:'sg'},[['',rec.score+' / '+rec.n,'Marks'+(rec.neg?' (−'+rec.neg+' each wrong)':'')],['g',rec.ok,'Correct'],['r',rec.wr,'Wrong'],['',rec.sk,'Skipped'],['',App.pct(rec.ok,rec.ok+rec.wr)+'%','Accuracy'],['',avg+' s','Per question']].map(function(x){return h('div',{class:x[0]},h('b',null,String(x[1])),h('span',null,x[2]))})))));
  var acts=h('div',{style:'display:flex;gap:10px;flex-wrap:wrap;margin:14px 0'});
  if(test&&test.level!=='retry')acts.appendChild(h('a',{class:'btn',href:'exam.html?t='+encodeURIComponent(test.id)},'Retake this test'));
  if(wrongIds.length+skipIds.length)acts.appendChild(h('button',{class:'btn pri',onclick:function(){
    var ids=wrongIds.concat(skipIds),id='r'+Date.now();T.adhoc[id]={id:id,level:'retry',part:test?test.part:'tech',title:'Retry: wrong and skipped from '+rec.title.slice(0,40),sub:'Practice set',qids:ids,n:ids.length,dur:Math.round(ids.length*TS.SEC)};
    var ks=Object.keys(T.adhoc);if(ks.length>8)delete T.adhoc[ks[0]];App.saveNow();location.href='exam.html?t='+id}},'Retry '+(wrongIds.length+skipIds.length)+' wrong / skipped'));
  var nx=TS.nextTest(test?test.part:'tech');if(nx&&(!test||nx.id!==test.id))acts.appendChild(h('a',{class:'btn acc',href:'exam.html?t='+nx.id},'Next: '+nx.title.slice(0,40)));
  acts.appendChild(h('a',{class:'btn ghost',href:'tests.html'},'All tests'));w.appendChild(acts);
  // unit-wise
  var us=Object.keys(rec.per).map(Number).sort(function(a,b){return a-b});
  if(us.length>1||true){
    var c=h('div',{class:'card',style:'margin-bottom:14px'},h('h3',null,'Section analysis'));
    us.forEach(function(u){var p=rec.per[u],f=p[1]?p[0]/p[1]*100:0,U=App.unit(u);
      c.appendChild(h('div',{class:'brow'},h('span',null,TS.uLabel(U)+' · '+U.name.slice(0,22)),h('div',{class:'btrack'},h('i',{class:f<40?'lo':f<60?'mid':'',style:'width:'+f+'%'})),h('b',null,p[0]+'/'+p[1])))});
    w.appendChild(c)}
  // weak topics
  var weak=Object.keys(rec.top).map(function(k){var p=rec.top[k],s=k.split('-');return {u:+s[0],t:+s[1],ok:p[0],n:p[1]}}).filter(function(x){return x.ok<x.n}).sort(function(a,b){return a.ok/a.n-b.ok/b.n||b.n-a.n}).slice(0,8);
  if(weak.length){var wc=h('div',{class:'card',style:'margin-bottom:14px'},h('h3',null,'Revise these topics'),h('p',{class:'muted small'},'Lowest scoring first. Read the notes, then take the chapter test.'));
    weak.forEach(function(x){var ct=TS.byId['c'+x.u+'-'+x.t+'-1'];
      wc.appendChild(h('div',{style:'display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:8px 0;border-top:1px solid var(--line)'},h('div',{style:'flex:1;min-width:200px'},h('b',null,x.ok+'/'+x.n+' '),App.topicName(x.u,x.t),h('div',{class:'muted small'},TS.uLabel(App.unit(x.u)))),
        h('a',{class:'btn sm',href:'notes.html?u='+x.u+'&t='+x.t},'Read notes'),ct?h('a',{class:'btn sm pri',href:'exam.html?t='+ct.id},'Chapter test'):null))});
    w.appendChild(wc)}
  // attempts
  var att=tid?TS.attempts(tid):[];
  if(att.length>1)w.appendChild(h('div',{class:'card',style:'margin-bottom:14px'},h('h3',null,'Your attempts on this test'),h('div',{style:'display:flex;gap:8px;flex-wrap:wrap'},att.map(function(a,i){return h('a',{class:'btn sm'+(a.id===rid?' pri':''),href:'exam.html?r='+a.id},(i===0?'Latest ':'')+Math.round(a.pct)+'%')}))));
  // review
  var mode='all',list=h('div'),tabs=h('div',{class:'tabs'});
  var marked=rec.qids.filter(function(id){return rec.flag&&rec.flag[id]});
  function paintList(){App.clear(list);var n=0;
    rec.qids.forEach(function(id,i){var q=Q[id];if(!q)return;var a=rec.ans[id],bad=a!=null&&a!==q.a;
      if(mode==='wrong'&&!bad)return;if(mode==='skip'&&a!=null)return;if(mode==='mark'&&!(rec.flag&&rec.flag[id]))return;n++;
      var ok=a===q.a;
      list.appendChild(h('div',{class:'card rv'},h('div',{class:'xmeta'},h('b',null,'Q'+(i+1)),h('span',{class:'chip'},TS.uLabel(App.unit(q.u))),h('span',{class:'chip'},App.topicName(q.u,q.t).slice(0,34)),h('span',null,Math.round(rec.secs[id]||0)+' s'),rec.flag&&rec.flag[id]?h('span',{class:'chip',style:'background:var(--markbg);color:var(--mark)'},'⚑ marked'):null),
        qView(q,rec.perm[id],a,'review'),
        h('div',{class:'expl '+(a==null?'':ok?'ok':'bad')},h('b',null,a==null?'Skipped. ':ok?'Correct. ':'Incorrect. '),'Answer: '+LET[rec.perm[id].indexOf(q.a)]+') '+q.o[q.a]+'. ',q.e),
        h('div',{style:'margin-top:8px'},h('button',{class:'btn sm ghost',onclick:function(e){if(S.bm[id]){delete S.bm[id];e.target.textContent='☆ Bookmark'}else{S.bm[id]=1;e.target.textContent='★ Bookmarked'}App.save()}},S.bm[id]?'★ Bookmarked':'☆ Bookmark'),' ',h('a',{class:'btn sm ghost',href:'notes.html?u='+q.u+'&t='+q.t},'Read notes'))))});
    if(!n)list.appendChild(h('p',{class:'muted'},'Nothing to show here.'))}
  function paintTabs(){App.clear(tabs);[['all','All ('+rec.qids.length+')'],['wrong','Wrong ('+wrongIds.length+')'],['skip','Skipped ('+skipIds.length+')'],['mark','Marked ('+marked.length+')']].forEach(function(x){tabs.appendChild(h('button',{class:'btn sm'+(mode===x[0]?' pri':''),onclick:function(){mode=x[0];paintTabs();paintList()}},x[1]))})}
  w.appendChild(h('h2',{style:'font-size:1.4rem;margin-top:20px'},'Review with solutions'));w.appendChild(tabs);w.appendChild(list);
  paintTabs();paintList();
}

/* ---------- route ---------- */
var rid=qs.get('r'),tid=qs.get('t');
if(rid){result(rid)}
else if(!tid){location.replace('tests.html')}
else{
  var test=TS.get(tid);
  if(!test){showHdr(true);app.appendChild(h('div',{class:'wrap'},h('div',{class:'card start'},h('h2',null,'Test not found'),h('p',{class:'muted'},'The question bank changed, or this link is old.'),h('a',{class:'btn pri',href:'tests.html'},'Browse tests'))))}
  else if(T.sess&&T.sess.tid===tid){run()}
  else startScreen(test);
}
})();
