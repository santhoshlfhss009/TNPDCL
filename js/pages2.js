/* Pages part 2: bank, practice, tests, analysis, mistakes, library, settings */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state,SITE=window.SITE;
function download(name,text,type){var b=new Blob([text],{type:type||'application/json'});var a=h('a',{href:URL.createObjectURL(b),download:name});document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500)}
function unitOptions(sel){return App.UNITS.map(function(u){return h('option',{value:u.n,selected:sel===u.n},(u.kind==='tech'?'Unit '+u.roman+' · ':'')+u.name)})}

/* ============ QUESTION BANK ============ */
App.route('/bank',function(){
  var Qy=App.query,root=h('div',null);
  var f={u:+Qy.u||0,t:0,d:'',q:'',st:''},page=0,PER=20,state={};
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Question bank'),h('span',{class:'muted',id:'bcount'})));
  var selU=h('select',{class:'sel',onchange:function(){f.u=+selU.value;f.t=0;fillT();page=0;draw()}},h('option',{value:0},'All units'),unitOptions(f.u));
  var selT=h('select',{class:'sel',onchange:function(){f.t=+selT.value;page=0;draw()}});
  function fillT(){App.clear(selT);selT.appendChild(h('option',{value:0},'All topics'));if(f.u)App.unit(f.u).topics.forEach(function(t){selT.appendChild(h('option',{value:t.n},t.n+'. '+t.name))})}
  fillT();
  var selD=h('select',{class:'sel',onchange:function(){f.d=selD.value;page=0;draw()}},h('option',{value:''},'Any difficulty'),h('option',{value:'E'},'Easy'),h('option',{value:'M'},'Medium'),h('option',{value:'H'},'Hard'));
  var selS=h('select',{class:'sel',onchange:function(){f.st=selS.value;page=0;draw()}},[['','Any status'],['unseen','Not attempted'],['wrong','Wrong / in mistakes'],['right','Answered correctly'],['bm','Bookmarked'],['mine','My questions']].map(function(x){return h('option',{value:x[0]},x[1])}));
  var inp=h('input',{class:'inp',type:'search',placeholder:'Search text…',oninput:function(){f.q=inp.value.toLowerCase();page=0;draw()}});
  root.appendChild(h('div',{class:'filters'},selU,selT,selD,selS,inp));
  var list=h('div',null),pager=h('div',{class:'row'}),actions=h('div',{class:'row'});
  root.appendChild(actions);root.appendChild(list);root.appendChild(pager);
  function filtered(){return App.questions().filter(function(q){
    if(f.u&&q.u!==f.u)return false;if(f.t&&q.t!==f.t)return false;if(f.d&&q.d!==f.d)return false;
    if(f.q&&(q.q+' '+q.o.join(' ')).toLowerCase().indexOf(f.q)<0)return false;
    var a=S.att[q.id];
    if(f.st==='unseen'&&a&&a.n)return false;if(f.st==='wrong'&&!S.mist[q.id])return false;if(f.st==='right'&&!(a&&a.last))return false;
    if(f.st==='bm'&&!S.bm[q.id])return false;if(f.st==='mine'&&!q.custom)return false;return true})}
  function draw(){
    var qs=filtered();App.clear(list);App.clear(pager);App.clear(actions);
    var c=App.$('#bcount');if(c)c.textContent=qs.length+' question'+(qs.length===1?'':'s');
    actions.appendChild(h('button',{class:'btn primary',disabled:!qs.length,onclick:function(){App.practice(App.pick({units:f.u?[f.u]:null,topics:f.t?[{u:f.u,t:f.t}]:null,diff:f.d?[f.d]:null,n:30,filter:f.st==='unseen'?'unseen':f.st==='wrong'?'wrong':f.st==='bm'?'bookmarked':null}),'Question bank practice')}},'Practice these (up to 30)'));
    actions.appendChild(h('button',{class:'btn',onclick:function(){addForm()}},'＋ Add my own question'));
    actions.appendChild(h('button',{class:'btn',onclick:function(){importForm()}},'Import / export'));
    qs.slice(page*PER,(page+1)*PER).forEach(function(q){list.appendChild(qCard(q))});
    if(!qs.length)list.appendChild(h('p',{class:'muted'},'No questions match these filters.'));
    var pages=Math.ceil(qs.length/PER);
    if(pages>1){pager.appendChild(h('button',{class:'btn',disabled:page===0,onclick:function(){page--;draw();window.scrollTo(0,0)}},'← Prev'));
      pager.appendChild(h('span',{class:'muted'},'Page '+(page+1)+' of '+pages));
      pager.appendChild(h('button',{class:'btn',disabled:page>=pages-1,onclick:function(){page++;draw();window.scrollTo(0,0)}},'Next →'))}
  }
  function qCard(q){
    var st=state[q.id]||(state[q.id]={});var box=h('section',{class:'card'});
    (function paint(){App.clear(box);
      box.appendChild(App.qBlock(q,{selected:st.sel,reveal:!!st.rev,lock:true,perm:st.perm||(st.perm=[0,1,2,3]),onSelect:function(o){if(st.rev)return;st.sel=o;st.rev=true;App.record(q.id,o===q.a,0);paint()}}));
      box.appendChild(h('div',{class:'row'},
        !st.rev?h('button',{class:'btn sm',onclick:function(){st.rev=true;paint()}},'Show answer'):null,
        h('button',{class:'btn sm ghost',onclick:function(){if(S.bm[q.id])delete S.bm[q.id];else S.bm[q.id]=1;App.save();paint()}},S.bm[q.id]?'★ Bookmarked':'☆ Bookmark'),
        q.custom?h('button',{class:'btn sm ghost',onclick:function(){if(confirm('Delete this question?')){S.custom=S.custom.filter(function(x){return x.id!==q.id});App.save();draw()}}},'Delete'):null,
        S.att[q.id]?h('span',{class:'muted small'},'Seen '+S.att[q.id].n+'× · last '+(S.att[q.id].last?'correct':'wrong')):null));
    })();return box;
  }
  function addForm(){
    var close=function(){ov.remove()};var uSel=h('select',{class:'sel'},unitOptions(f.u||1)),tSel=h('select',{class:'sel'});
    var fill=function(){App.clear(tSel);App.unit(+uSel.value).topics.forEach(function(t){tSel.appendChild(h('option',{value:t.n},t.n+'. '+t.name))})};uSel.onchange=fill;fill();
    var dSel=h('select',{class:'sel'},h('option',{value:'E'},'Easy'),h('option',{value:'M',selected:true},'Medium'),h('option',{value:'H'},'Hard'));
    var qt=h('textarea',{class:'notes',rows:3,placeholder:'Question'}),opts=[0,1,2,3].map(function(i){return h('input',{class:'inp',placeholder:'Option '+'ABCD'[i]})});
    var ans=h('select',{class:'sel'},['A','B','C','D'].map(function(x,i){return h('option',{value:i},'Correct: '+x)}));
    var ex=h('textarea',{class:'notes',rows:2,placeholder:'Explanation (optional)'});
    var ov=h('div',{class:'overlay'},h('div',{class:'modal'},h('div',{class:'modal-h'},h('b',null,'Add a question'),h('div',{class:'spacer'}),h('button',{class:'btn sm',onclick:close},'Close ✕')),
      h('div',{class:'pad'},h('div',{class:'filters'},uSel,tSel,dSel),qt,opts,h('div',{class:'row'},ans),ex,
        h('button',{class:'btn primary',onclick:function(){
          var o=opts.map(function(x){return x.value.trim()});if(!qt.value.trim()||o.some(function(x){return !x})||new Set(o).size<4){App.toast('Fill the question and four different options.');return}
          App.addCustom({u:+uSel.value,t:+tSel.value,d:dSel.value,q:qt.value.trim(),o:o,a:+ans.value,e:ex.value.trim()||'(no explanation added)'});App.toast('Question added');close();draw()}},'Save question'))));
    document.body.appendChild(ov);
  }
  function importForm(){
    var close=function(){ov.remove()};
    var ta=h('textarea',{class:'notes',rows:8,placeholder:'Paste a JSON array: [{"u":1,"t":1,"d":"M","q":"…","o":["a","b","c","d"],"a":0,"e":"…"}]'});
    var ov=h('div',{class:'overlay'},h('div',{class:'modal'},h('div',{class:'modal-h'},h('b',null,'Import / export your own questions'),h('div',{class:'spacer'}),h('button',{class:'btn sm',onclick:close},'Close ✕')),
      h('div',{class:'pad'},h('p',{class:'muted small'},'u = unit number (1–10 technical, 11–18 GS), t = topic number, d = E/M/H, a = index of the correct option (0–3).'),ta,
        h('div',{class:'row'},h('button',{class:'btn primary',onclick:function(){
          try{var arr=JSON.parse(ta.value);if(!Array.isArray(arr))throw new Error('Expected an array');var n=0;
            arr.forEach(function(x){if(!x||!x.q||!Array.isArray(x.o)||x.o.length!==4||!(x.a>=0&&x.a<=3)||!App.unit(x.u))throw new Error('Bad question: '+JSON.stringify(x).slice(0,80));
              App.addCustom({u:+x.u,t:+x.t||1,d:x.d||'M',q:x.q,o:x.o,a:+x.a,e:x.e||'(no explanation)'});n++});App.toast(n+' questions imported');close();draw()}catch(e){alert('Import failed: '+e.message)}}},'Import'),
          h('button',{class:'btn',onclick:function(){download('my-questions.json',JSON.stringify(S.custom.map(function(x){return {u:x.u,t:x.t,d:x.d,q:x.q,o:x.o,a:x.a,e:x.e}}),null,1))}},'Export my questions ('+S.custom.length+')')))));
    document.body.appendChild(ov);
  }
  draw();return root;
},'bank');

/* ============ PRACTICE ============ */
App.route('/practice',function(){
  var root=h('div',null),chosen={};
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Practice'),h('span',{class:'muted'},'Instant feedback after every answer. Progress feeds your analysis.')));
  if(S.session&&!S.session.done)root.appendChild(h('div',{class:'card note'},'You have an unfinished ',S.session.kind,' "',S.session.title,'". ',h('a',{class:'btn sm primary',href:'#/run'},'Resume'),' ',h('button',{class:'btn sm',onclick:function(){if(confirm('Discard it?')){S.session=null;App.saveNow();App.render()}}},'Discard')));
  var mist=Object.keys(S.mist).length,bm=Object.keys(S.bm).length;
  root.appendChild(h('div',{class:'quick'},
    qk('⚡','Quick 20','Smart mix across all technical units',function(){App.practice(App.pick({units:App.TECH.map(function(u){return u.n}),n:20}),'Quick 20')}),
    qk('🧠','Mistakes ('+mist+')','Retry the questions you got wrong',function(){App.practice(App.pick({filter:'wrong',n:30}),'Mistake notebook')},!mist),
    qk('★','Bookmarked ('+bm+')','Questions you starred',function(){App.practice(App.pick({filter:'bookmarked',n:30}),'Bookmarked')},!bm),
    qk('🎯','Weakest topics','Auto-picks your 3 lowest-accuracy topics',function(){var w=weakTopics(3);if(!w.length){App.toast('Answer more questions first (3+ per topic).');return}App.practice(App.pick({topics:w.map(function(x){return {u:x.u,t:x.t}}),n:25}),'Weak topics')}),
    qk('🆕','Unseen only','Questions you have not tried',function(){App.practice(App.pick({filter:'unseen',units:App.TECH.map(function(u){return u.n}),n:25}),'Unseen questions')})));
  var checks=App.UNITS.map(function(u){var cb=h('input',{type:'checkbox',onchange:function(){if(cb.checked)chosen[u.n]=1;else delete chosen[u.n]}});
    return h('label',{class:'chk-l'},cb,h('span',null,(u.kind==='tech'?'Unit '+u.roman+' · ':'')+u.name),h('span',{class:'muted small'},' ('+App.unitStats(u.n).total+')'))});
  var nSel=h('select',{class:'sel'},[10,20,30,50,100].map(function(n){return h('option',{value:n,selected:n===20},n+' questions')}));
  var dSel=h('select',{class:'sel'},h('option',{value:''},'Any difficulty'),h('option',{value:'E'},'Easy'),h('option',{value:'M'},'Medium'),h('option',{value:'H'},'Hard'));
  var fSel=h('select',{class:'sel'},h('option',{value:'smart'},'Smart (unseen & wrong first)'),h('option',{value:'any'},'Random'),h('option',{value:'unseen'},'Unseen only'),h('option',{value:'wrong'},'Mistakes only'));
  root.appendChild(App.card('Custom practice',h('div',null,h('div',{class:'checks'},checks),h('div',{class:'filters'},nSel,dSel,fSel),
    h('button',{class:'btn primary',onclick:function(){var us=Object.keys(chosen).map(Number);
      App.practice(App.pick({units:us,diff:dSel.value?[dSel.value]:null,filter:fSel.value==='any'?'random':fSel.value,n:+nSel.value}),us.length?'Custom practice':'Mixed practice')}},'Start practice'))));
  return root;
},'practice');
function qk(ic,t,s,fn,dis){var b=h('button',{class:'qk',onclick:fn,disabled:dis},h('div',{class:'qi'},ic),h('div',{style:'text-align:left'},h('b',null,t),h('div',{class:'muted small'},s)));return b}
function weakTopics(n){
  var rows=[];App.TECH.forEach(function(u){u.topics.forEach(function(t){var s=App.topicStats(u.n,t.n);if(s.answered>=3)rows.push({u:u.n,t:t.n,acc:s.acc,n:s.answered})})});
  rows.sort(function(a,b){return a.acc-b.acc||b.n-a.n});return rows.slice(0,n);
}

/* ============ TESTS ============ */
App.route('/tests',function(){
  var root=h('div',null),chosen={};
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Mock tests'),h('span',{class:'muted'},'Timed, exam-style, with analysis. The real paper has 200 questions in 3 hours.')));
  if(S.session&&!S.session.done)root.appendChild(h('div',{class:'card note'},'Unfinished ',S.session.kind,' "',S.session.title,'". ',h('a',{class:'btn sm primary',href:'#/run'},'Resume'),' ',h('button',{class:'btn sm',onclick:function(){if(confirm('Discard it?')){S.session=null;App.saveNow();App.render()}}},'Discard')));
  var neg=S.settings.neg;
  function allQ(){return App.TECH.map(function(u){return u.n})}
  var fullQ={};App.TECH.forEach(function(u){fullQ[u.n]=u.q});
  root.appendChild(h('div',{class:'quick'},
    qk('🏁','Full mock · 200 Q','3 hours, unit-wise exam weightage',function(){App.startSession({kind:'test',title:'Full mock · 200 Q',qids:App.pick({quota:fullQ}),dur:10800,neg:S.settings.neg})}),
    qk('📋','Mixed test · 60 Q','54 minutes, all units',function(){App.startSession({kind:'test',title:'Mixed test · 60 Q',qids:App.pick({units:allQ(),n:60}),dur:3240,neg:S.settings.neg})}),
    qk('🗓','Weekly test · 40 Q','36 minutes, mixed',function(){App.startSession({kind:'test',title:'Weekly test · 40 Q',qids:App.pick({units:allQ(),n:40}),dur:2160,neg:S.settings.neg})}),
    qk('⏱','Speed round · 20 Q','18 minutes',function(){App.startSession({kind:'test',title:'Speed round · 20 Q',qids:App.pick({units:allQ(),n:20}),dur:1080,neg:S.settings.neg})})));
  // custom
  var checks=App.UNITS.map(function(u){var cb=h('input',{type:'checkbox',onchange:function(){if(cb.checked)chosen[u.n]=1;else delete chosen[u.n]}});
    return h('label',{class:'chk-l'},cb,h('span',null,(u.kind==='tech'?'Unit '+u.roman+' · ':'')+u.name))});
  var nIn=h('input',{class:'inp narrow',type:'number',min:5,max:200,value:30}),mIn=h('input',{class:'inp narrow',type:'number',min:5,max:240,value:27});
  nIn.oninput=function(){mIn.value=Math.round(nIn.value*0.9)};
  var gSel=h('select',{class:'sel'},[[0,'No negative marking'],[0.25,'−0.25 per wrong'],[0.33,'−1/3 per wrong'],[0.5,'−0.5 per wrong'],[1,'−1 per wrong']].map(function(x){return h('option',{value:x[0],selected:x[0]===neg},x[1])}));
  var dSel=h('select',{class:'sel'},h('option',{value:''},'Any difficulty'),h('option',{value:'E'},'Easy'),h('option',{value:'M'},'Medium'),h('option',{value:'H'},'Hard'));
  var fSel=h('select',{class:'sel'},h('option',{value:'smart'},'Smart (unseen & wrong first)'),h('option',{value:'random'},'Random'),h('option',{value:'unseen'},'Unseen only'));
  root.appendChild(App.card('Build your own test',h('div',null,h('div',{class:'checks'},checks),
    h('div',{class:'filters'},h('label',null,'Questions ',nIn),h('label',null,'Minutes ',mIn),gSel,dSel,fSel),
    h('button',{class:'btn primary',onclick:function(){var us=Object.keys(chosen).map(Number);if(!us.length)us=allQ();
      App.startSession({kind:'test',title:'Custom test · '+nIn.value+' Q',qids:App.pick({units:us,diff:dSel.value?[dSel.value]:null,filter:fSel.value,n:+nIn.value}),dur:Math.round(+mIn.value*60),neg:+gSel.value})}},'Start test'))));
  // plan schedule
  var td=App.todayISO();
  root.appendChild(App.card('Tests scheduled in your plan',h('div',{class:'tbl'},SITE.mocks.map(function(m){var done=S.plan['mock'+m.no]==='Done';
    return h('div',{class:'trow'},h('div',null,h('b',null,'#'+m.no+' · '+App.fmtShort(m.date)+' '+App.wd(m.date)),' · '+m.type+' · '+m.q+' Q',m.date===td?h('span',{class:'badge'},'today'):null,done?h('span',{class:'badge ok'},'done'):null),
      h('button',{class:'btn sm'+(done?'':' primary'),onclick:function(){App.startPlanTest(m)}},done?'Retake':'Start'))}))));
  // history
  if(S.tests.length){root.appendChild(App.card('Your test history',h('div',{class:'tbl'},S.tests.slice(0,30).map(function(t){
    return h('div',{class:'trow'},h('div',null,h('b',null,t.title),h('div',{class:'muted small'},App.fmtDate(t.date)+' · score '+t.score+'/'+t.n+' · '+App.pct(t.ok,t.ok+t.wr)+'% accuracy · '+App.mmss(t.used))),
      h('div',{class:'row'},h('a',{class:'btn sm',href:'#/result/'+t.id},'Review'),h('button',{class:'btn sm ghost',onclick:function(){if(confirm('Delete this result?')){S.tests=S.tests.filter(function(x){return x.id!==t.id});App.save();App.render()}}},'✕')))}))))}
  return root;
},'tests');

/* ============ ANALYSIS ============ */
App.route('/analysis',function(){
  var root=h('div',null),pr=App.projection(),ov=App.overall();
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Analysis'),h('span',{class:'muted'},'Built from your latest answer to each question')));
  var proj=pr.scaled;
  root.appendChild(h('div',{class:'stats'},
    App.stat('Projected score',proj!=null?Math.round(proj)+' / 200':'–',pr.coveredUnits+' of 10 units have 5+ answers',proj!=null?(proj>=150?'ok':'bad'):'','big'),
    App.stat('Gap to 150',proj!=null?(proj>=150?'+'+Math.round(proj-150):Math.round(proj-150)):'–','marks'),
    App.stat('Gap to 160',proj!=null?(proj>=160?'+'+Math.round(proj-160):Math.round(proj-160)):'–','stretch goal'),
    App.stat('Questions seen',ov.answered+' / '+ov.total,Math.round(ov.answered/ov.total*100)+'% of bank'),
    App.stat('Mock tests taken',S.tests.length)));
  if(proj==null)root.appendChild(h('div',{class:'card note'},'Answer at least 5 questions in a unit (practice or tests) to see its accuracy and your projected score. ',h('a',{class:'btn sm primary',href:'#/practice'},'Start practice')));
  // chart
  var items=pr.rows.map(function(r){return {label:'Unit '+r.u.roman+' '+r.u.name.slice(0,20),value:r.s.answered>=5?r.s.acc:null,target:r.u.target/r.u.q}});
  root.appendChild(App.card('Unit accuracy vs target',h('div',null,App.barChart(items,{label:'Unit accuracy vs target'}),h('p',{class:'muted small'},'Green = on target, amber = within 15 points, red = needs work. Vertical line = target accuracy (target marks ÷ questions).'))));
  // table
  var tb=h('tbody');
  pr.rows.forEach(function(r){var u=r.u,gap=r.ok?r.exp-u.target:null;
    tb.appendChild(h('tr',null,h('td',null,h('a',{href:'#/unit/'+u.n},'Unit '+u.roman),' ',u.name),h('td',null,u.q),h('td',null,u.target),
      h('td',null,r.s.answered+'/'+r.s.total),h('td',null,r.s.answered>=5?Math.round(r.s.acc*100)+'%':(r.s.answered?'few answers':'–')),
      h('td',null,r.ok?r.exp.toFixed(1):'–'),h('td',{class:gap==null?'':(gap>=0?'ok-t':'bad-t')},gap==null?'need data':(gap>=0?'+':'')+gap.toFixed(1)),
      h('td',null,h('button',{class:'btn sm',onclick:function(){App.practice(App.pick({units:[u.n],n:20}),'Unit '+u.roman+' practice')}},'Practice'))))});
  root.appendChild(App.card('Marks forecast by unit',h('div',{class:'tablewrap'},h('table',{class:'tbl2'},h('thead',null,h('tr',null,['Unit','Qs','Target','Seen','Accuracy','Expected','Gap','']. map(function(x){return h('th',null,x)}))),tb))));
  // weak topics
  var weak=[];App.TECH.forEach(function(u){u.topics.forEach(function(t){var s=App.topicStats(u.n,t.n);if(s.answered>=2)weak.push({u:u,t:t,s:s})})});
  weak.sort(function(a,b){return a.s.acc-b.s.acc||b.s.answered-a.s.answered});
  var wk=weak.filter(function(x){return x.s.acc<0.75}).slice(0,10);
  root.appendChild(App.card('Weakest topics (below 75%)',wk.length?h('div',{class:'tbl'},wk.map(function(x){
    return h('div',{class:'trow'},h('div',null,h('b',null,Math.round(x.s.acc*100)+'%'),' ',x.t.name,h('span',{class:'muted small'},' · Unit '+x.u.roman+' · '+x.s.answered+' answered')),
      h('div',{class:'row'},h('a',{class:'btn sm',href:'#/unit/'+x.u.n+'/'+x.t.n},'Study'),h('button',{class:'btn sm primary',onclick:function(){App.practice(App.pick({topics:[{u:x.u.n,t:x.t.n}],n:15}),'Topic: '+x.t.name)}},'Practice')))})):
    h('p',{class:'muted'},weak.length?'No topic below 75%. Keep going!':'Not enough data yet: answer a few questions per topic.')));
  // coverage
  var untouched=[];App.TECH.forEach(function(u){u.topics.forEach(function(t){if(App.questions().some(function(q){return q.u===u.n&&q.t===t.n})&&!App.topicStats(u.n,t.n).answered)untouched.push({u:u,t:t})})});
  root.appendChild(App.card('Topics not attempted yet ('+untouched.length+')',untouched.length?h('div',{class:'chips'},untouched.slice(0,40).map(function(x){return h('a',{class:'chip',href:'#/unit/'+x.u.n+'/'+x.t.n},'U'+x.u.roman+' · '+x.t.name)})):h('p',{class:'muted'},'You have touched every topic that has questions.')));
  // tests trend
  var pts=S.tests.slice(0,12).reverse().map(function(t,i){return {v:t.score/t.n*100,label:t.title,x:'#'+(i+1)}});
  root.appendChild(App.card('Mock test scores (% of marks)',pts.length?App.lineChart(pts,{target:75,label:'Mock test trend'}):h('p',{class:'muted'},'No tests yet. Take the first weekly test on the Tests page.')));
  // consistency
  var P=SITE.plan,td=App.todayISO(),elapsed=P.filter(function(p){return p.date<=td}).length,done=P.filter(function(p){return ['Done','Revised'].indexOf(App.planStatus(p.day))>=0}).length;
  var strip=h('div',{class:'strip'});P.forEach(function(p){var st=App.planStatus(p.day);strip.appendChild(h('a',{href:'#/day/'+p.day,class:'cell st-'+st.replace(' ','').toLowerCase()+(p.date===td?' now':''),title:'Day '+p.day+' · '+App.fmtShort(p.date)+' · '+st}))});
  var days={};S.hist.forEach(function(x){days[x[0]]=(days[x[0]]||0)+1});
  var streak=0,d=new Date();if(!days[App.todayISO()])d.setDate(d.getDate()-1);
  for(;;){var k=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);if(days[k]){streak++;d.setDate(d.getDate()-1)}else break}
  root.appendChild(App.card('Consistency',h('div',null,strip,h('p',null,h('b',null,done),' of ',elapsed,' elapsed plan days done',elapsed?' ('+Math.round(done/elapsed*100)+'%)':'','. Practice streak: ',h('b',null,streak+' day'+(streak===1?'':'s')),'.'),
    h('div',{class:'legend small muted'},[['done','Done'],['revised','Revised'],['inprogress','In progress'],['missed','Missed'],['todo','To do']].map(function(x){return h('span',null,h('i',{class:'cell st-'+x[0]}),' '+x[1]+'  ')})))));
  // advice
  var tips=[];
  if(elapsed-done>=3)tips.push('You are '+(elapsed-done)+' plan days behind. Use the Weekly catch-up days and set missed days to "Missed" so they show up here.');
  var worst=pr.rows.filter(function(r){return r.ok}).sort(function(a,b){return (a.exp-a.u.target)-(b.exp-b.u.target)})[0];
  if(worst&&worst.exp<worst.u.target)tips.push('Biggest gap: Unit '+worst.u.roman+' ('+worst.u.name+'), about '+(worst.u.target-worst.exp).toFixed(1)+' marks below target. Do 20 questions a day there for 3 days.');
  if(Object.keys(S.mist).length>10)tips.push('You have '+Object.keys(S.mist).length+' questions in your mistake notebook. Clear 10 a day: a question leaves the list after 2 correct answers in a row.');
  if(!S.tests.length)tips.push('Take your first timed test this week: reviewing wrong answers teaches more than reading again.');
  if(!tips.length)tips.push('You are on track. Keep the daily 20 MCQs and the weekly test habit.');
  root.appendChild(App.card('What to do next',h('ul',null,tips.map(function(t){return h('li',null,t)}))));
  return root;
},'analysis');

/* ============ MISTAKES ============ */
App.route('/mistakes',function(){
  var root=h('div',null),Q=App.qIndex(),ids=Object.keys(S.mist).filter(function(id){return Q[id]}).sort(function(a,b){return S.mist[b].ts-S.mist[a].ts});
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Mistake notebook'),h('span',{class:'muted'},ids.length+' active · a question leaves after 2 correct answers in a row')));
  root.appendChild(h('div',{class:'row'},h('button',{class:'btn primary',disabled:!ids.length,onclick:function(){App.practice(App.pick({filter:'wrong',n:30}),'Mistake notebook')}},'Retry up to 30'),
    h('button',{class:'btn',disabled:!ids.length,onclick:function(){if(confirm('Clear the whole mistake list?')){S.mist={};App.save();App.render()}}},'Clear list')));
  var by={};ids.forEach(function(id){by[Q[id].u]=(by[Q[id].u]||0)+1});
  if(ids.length)root.appendChild(h('div',{class:'chips'},Object.keys(by).map(function(u){return h('a',{class:'chip',href:'#/bank?u='+u},(App.unit(+u).kind==='tech'?'Unit '+App.unit(+u).roman:App.unit(+u).roman)+': '+by[u])})));
  ids.slice(0,40).forEach(function(id){var q=Q[id],rev=false,box=h('section',{class:'card'});
    (function paint(){App.clear(box);box.appendChild(App.qBlock(q,{perm:[0,1,2,3],selected:rev?q.a:undefined,reveal:rev,lock:true}));
      box.appendChild(h('div',{class:'row'},h('button',{class:'btn sm',onclick:function(){rev=!rev;paint()}},rev?'Hide answer':'Show answer'),
        h('button',{class:'btn sm ghost',onclick:function(){delete S.mist[id];App.save();box.remove()}},'Remove'),h('span',{class:'muted small'},'Wrong '+(S.att[id]?S.att[id].n-S.att[id].c:0)+'×')))})();
    root.appendChild(box)});
  if(!ids.length)root.appendChild(h('div',{class:'card'},h('p',null,'No mistakes recorded yet. Wrong answers in practice and tests land here automatically.')));
  var ta=h('textarea',{class:'notes',rows:6,placeholder:'Formula & mistake notebook: write the correction in your own words (Tamil is fine).',oninput:function(){S.notes.mistakes=ta.value;App.save()}});ta.value=S.notes.mistakes||'';
  root.appendChild(App.card('My formula & mistake notebook',ta));
  return root;
},'mistakes');

/* ============ PDF SHELF ============ */
var DB='tnpscae-pdfs';
function idb(){return new Promise(function(res,rej){var r=indexedDB.open(DB,1);r.onupgradeneeded=function(){r.result.createObjectStore('pdfs',{keyPath:'id'})};r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)}})}
function tx(mode,fn){return idb().then(function(db){return new Promise(function(res,rej){var t=db.transaction('pdfs',mode),st=t.objectStore('pdfs'),rq=fn(st);t.oncomplete=function(){res(rq&&rq.result)};t.onerror=function(){rej(t.error)}})})}
var READ=[
 ['Circuit Theory (U. A. Bakshi, A. V. Bakshi)','I','Unit I Electrical Circuits and the coupled-circuit part of Unit II'],
 ['Control Systems','IV','Unit IV Control Systems'],
 ['Power System Engineering, 2nd ed. (D. P. Kothari, I. J. Nagrath)','VI','Unit VI Power Systems (30 questions, the largest unit)'],
 ['Power Electronics for Renewable Energy Systems, Transportation and Industrial Applications','VIII','Unit VIII Power Electronics and Drives, and Unit X Renewable Energy'],
 ['TN Group-4 e-content: General Tamil, History, Polity, Economy, Science, Aptitude, Development Administration','GS','General Studies practice sets']
];
App.route('/library',function(){
  var root=h('div',null),viewer=h('div',null),list=h('div',null),curUrl=null;
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'My PDF shelf'),h('span',{class:'muted'},'Your textbooks, opened inside this site')));
  root.appendChild(h('div',{class:'card note'},h('b',null,'Private by design. '),'PDFs you add are stored only in this browser (IndexedDB) on this device. They are never uploaded to GitHub or anywhere else, so your public site stays free of copyrighted books. Add them again on each new device.'));
  var up=h('input',{type:'file',accept:'application/pdf,.pdf',multiple:true,class:'inp'}),uSel=h('select',{class:'sel'},h('option',{value:''},'Tag with a unit (optional)'),App.UNITS.map(function(u){return h('option',{value:u.kind==='tech'?'Unit '+u.roman:u.roman},(u.kind==='tech'?'Unit '+u.roman+' · ':'')+u.name)}));
  up.onchange=function(){var fs=Array.prototype.slice.call(up.files);if(!fs.length)return;
    Promise.all(fs.map(function(f){return tx('readwrite',function(st){return st.put({id:'p'+Date.now()+Math.random().toString(36).slice(2,6),name:f.name,size:f.size,unit:uSel.value,added:Date.now(),blob:f})})})).then(function(){App.toast(fs.length+' PDF'+(fs.length>1?'s':'')+' added');up.value='';refresh()}).catch(function(e){alert('Could not store the PDF: '+e)})};
  root.appendChild(App.card('Add PDFs',h('div',{class:'filters'},up,uSel)));
  root.appendChild(App.card('Shelf',list));root.appendChild(viewer);
  root.appendChild(App.card('Suggested reading map',h('div',{class:'tbl'},READ.map(function(r){return h('div',{class:'trow'},h('div',null,h('b',null,r[0]),h('div',{class:'muted small'},'Use for: '+r[2])),r[1]!=='GS'?h('a',{class:'btn sm',href:'#/unit/'+App.romanToN(r[1])},'Unit '+r[1]+' topics'):h('a',{class:'btn sm',href:'#/units'},'GS topics'))}))));
  function refresh(){App.clear(list);
    tx('readonly',function(st){return st.getAll()}).then(function(all){
      if(!all||!all.length){list.appendChild(h('p',{class:'muted'},'Nothing here yet. Add the PDFs from your computer above.'));return}
      all.sort(function(a,b){return a.added-b.added}).forEach(function(p){
        list.appendChild(h('div',{class:'trow'},h('div',null,h('b',null,p.name),h('div',{class:'muted small'},(p.size/1048576).toFixed(1)+' MB'+(p.unit?' · '+p.unit:''))),
          h('div',{class:'row'},h('button',{class:'btn sm primary',onclick:function(){open(p)}},'Open'),
            h('button',{class:'btn sm ghost',onclick:function(){if(confirm('Remove "'+p.name+'" from this browser?'))tx('readwrite',function(st){return st.delete(p.id)}).then(refresh)}},'Remove'))))})
    }).catch(function(){list.appendChild(h('p',{class:'muted'},'This browser blocks local storage for PDFs (private mode?). You can still open a PDF below without saving it.'))});
  }
  function open(p){if(curUrl)URL.revokeObjectURL(curUrl);curUrl=URL.createObjectURL(p.blob);App.clear(viewer);
    viewer.appendChild(h('section',{class:'card'},h('div',{class:'row between'},h('b',null,p.name),h('div',{class:'row'},h('a',{class:'btn sm',href:curUrl,target:'_blank',rel:'noopener'},'Open in new tab ↗'),h('button',{class:'btn sm',onclick:function(){App.clear(viewer)}},'Close'))),
      h('iframe',{class:'pdfv',src:curUrl,title:p.name}),h('p',{class:'muted small'},'If the viewer is blank on your phone, use "Open in new tab".')));
    viewer.scrollIntoView({behavior:'smooth'})}
  App.onleave(function(){if(curUrl)URL.revokeObjectURL(curUrl)});
  refresh();return root;
},'library');

/* ============ SETTINGS ============ */
App.route('/settings',function(){
  var root=h('div',null);root.appendChild(h('div',{class:'page-h'},h('h2',null,'Settings & backup')));
  var st=h('input',{class:'inp',type:'date',value:S.settings.start,onchange:function(){S.settings.start=st.value;App.save()}}),en=h('input',{class:'inp',type:'date',value:S.settings.end,onchange:function(){S.settings.end=en.value;App.save()}});
  var neg=h('select',{class:'sel',onchange:function(){S.settings.neg=+neg.value;App.save()}},[[0,'None (default)'],[0.25,'−0.25'],[0.33,'−1/3'],[0.5,'−0.5'],[1,'−1']].map(function(x){return h('option',{value:x[0],selected:x[0]===S.settings.neg},x[1])}));
  var th=h('select',{class:'sel',onchange:function(){S.settings.theme=th.value;App.save();App.applyTheme()}},[['auto','Match device'],['light','Light'],['dark','Dark']].map(function(x){return h('option',{value:x[0],selected:x[0]===S.settings.theme},x[1])}));
  var st2=h('input',{class:'inp',type:'date',value:S.settings.start});
  root.appendChild(App.card('Study plan schedule',h('div',{class:'form'},
    h('p',{class:'muted'},'Your 90-day plan currently runs '+App.fmtDate(S.settings.start)+' → '+App.fmtDate(S.settings.end)+'. Statuses you marked stay attached to each day, only the dates move.'),
    h('label',null,'Start the plan on',st2),
    h('div',{class:'row'},
      h('button',{class:'btn primary',onclick:function(){if(!st2.value)return;App.reschedule(st2.value)}},'Reschedule from this date'),
      h('button',{class:'btn',onclick:function(){if(confirm('Move the plan so that TODAY is your first unfinished day?'))App.rescheduleToToday()}},'Catch up: today = next unfinished day')))));
  root.appendChild(App.card('Preferences',h('div',{class:'form'},h('label',null,'Plan end date (for countdown)',en),h('label',null,'Default negative marking in tests',neg),h('label',null,'Theme',th),
    h('p',{class:'muted small'},'The end date is your own plan end, not an official exam date. Check the TNPSC notification for the real exam date. Test the negative-marking rule in the official notification too.'))));
  var file=h('input',{type:'file',accept:'.json,application/json',class:'inp',onchange:function(){var f=file.files[0];if(!f)return;var r=new FileReader();r.onload=function(){try{App.importData(r.result);App.toast('Backup restored');App.applyTheme();App.go('/')}catch(e){alert('Restore failed: '+e.message)}};r.readAsText(f)}});
  root.appendChild(App.card('Backup your progress',h('div',null,h('p',null,'Your progress lives in this browser. Download a backup regularly, and use it to move to another phone or computer.'),
    h('div',{class:'row'},h('button',{class:'btn primary',onclick:function(){download('tnpsc-ae-progress-'+App.todayISO()+'.json',App.exportData())}},'Download backup'),file))));
  root.appendChild(App.card('Reset',h('div',null,h('p',{class:'muted'},'Erases plan status, answers, tests and notes in this browser. Your PDF shelf is kept.'),
    h('button',{class:'btn bad',onclick:function(){if(confirm('Erase ALL progress in this browser? This cannot be undone.')&&confirm('Really erase everything?')){App.resetData();App.go('/');App.render()}}},'Erase all progress'))));
  root.appendChild(App.card('About',h('p',null,'Question bank: '+App.questions().length+' MCQs ('+App.questions().filter(function(q){return q.u<=10}).length+' technical). Questions are original practice items with explanations: check key facts against your textbooks and the official TNPSC syllabus. Add your own on the Question bank page, or edit data/qb_*.js in the repo.')));
  return root;
},'settings');
})();
