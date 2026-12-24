/* Pages part 1: dashboard, plan, day, units, topic, syllabus, formulas, videos */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state,SITE=window.SITE;
var ROM=['I','II','III','IV','V','VI','VII','VIII','IX','X'];

/* which units does a plan day cover? */
App.planUnits=function(e){
  var T=e.topic,u=e.unit,out=[];
  if(ROM.indexOf(u)>=0)return [ROM.indexOf(u)+1];
  if(u==='Basics')return [1,2];
  if(u==='Weekly'){ // previous six plan days
    var i=SITE.plan.indexOf(e),set={};for(var k=Math.max(0,i-6);k<i;k++){App.planUnits(SITE.plan[k]).forEach(function(x){if(SITE.plan[k].unit!=='Weekly')set[x]=1})}
    out=Object.keys(set).map(Number);return out.length?out:[1,2,3,4,5,6,7,8,9,10];
  }
  var m=T.match(/Units?\s+([IVX]+)(?:\s+and\s+([IVX]+))?/);
  if(m){out=[ROM.indexOf(m[1])+1];if(m[2])out.push(ROM.indexOf(m[2])+1);return out}
  var map=[['Circuits',1],['Fields',2],['Measurements',3],['Control',4],['Machines',5],['Power Systems',6],['Electronics',7],['Power Electronics',8],['Micro',9],['Renewable',10]];
  map.forEach(function(x){if(T.indexOf(x[0])>=0&&out.indexOf(x[1])<0)out.push(x[1])});
  return out.length?out.sort(function(a,b){return a-b}):[1,2,3,4,5,6,7,8,9,10];
};
function dayPractice(e,n){
  var us=App.planUnits(e);
  var qids=App.pick({units:us,n:n||e.mcq||20});
  App.practice(qids,'Day '+e.day+' · '+e.topic);
}
App.dayPractice=dayPractice;
function dayTitleUnit(e){return /^[IVX]+$/.test(e.unit)?'Unit '+e.unit:e.unit}

/* ============ DASHBOARD ============ */
App.route('/',function(){
  var P=SITE.plan,pt=App.planToday(),e=pt.entry,root=h('div',null);
  var left=App.dayDiff(App.todayISO(),S.settings.end);
  var done=P.filter(function(p){return ['Done','Revised'].indexOf(App.planStatus(p.day))>=0}).length;
  var ov=App.overall(),pr=App.projection();
  var mistN=Object.keys(S.mist).length;
  root.appendChild(h('div',{class:'hero'},
    h('div',null,h('div',{class:'eyebrow'},'TNPSC · Combined Technical Services (Non-Interview) II · Paper code 400'),
      h('h1',null,'Assistant Engineer (Electrical) · TNPDCL'),
      h('p',null,'வாழ்த்துகள்! Your plan: ',h('b',null,App.fmtDate(S.settings.start)+' → '+App.fmtDate(S.settings.end)),' · target ',h('b',null,'150+ / 200'),'.')),
    h('div',{class:'count'},h('div',{class:'cn'},left>0?left:0),h('div',null,left>0?'days left in your plan':'plan window over'))));
  var stats=h('div',{class:'stats'},
    App.stat('Plan progress',done+' / '+P.length,'days done',''),
    App.stat('Questions answered',ov.answered,'of '+ov.total+' in bank'),
    App.stat('Current accuracy',ov.acc!=null?Math.round(ov.acc*100)+'%':'–','latest answer per question'),
    App.stat('Projected score',pr.scaled!=null?Math.round(pr.scaled)+' / 200':'–',pr.coveredUnits+' of 10 units measured',pr.scaled!=null&&pr.scaled>=150?'ok':''));

  /* today card */
  var tcard=h('section',{class:'card today'});
  var lab=pt.state==='today'?"Today · Day "+e.day:(pt.state==='before'?'Starts '+App.fmtShort(e.date)+' · Day '+e.day:'Last plan day · Day '+e.day);
  tcard.appendChild(h('div',{class:'row between'},h('h3',null,'📅 '+lab),App.statusSelect(App.planStatus(e.day),function(v){S.plan[e.day]=v;App.save()})));
  tcard.appendChild(h('div',{class:'today-t'},h('span',{class:'badge unit'},dayTitleUnit(e)),' ',e.topic));
  tcard.appendChild(h('div',{class:'two'},
    h('div',{class:'slot'},h('div',{class:'slot-h'},'🌅 Morning 6:30–7:30'),h('p',null,e.am)),
    h('div',{class:'slot'},h('div',{class:'slot-h'},'🌙 Night 9:30–11:00'),h('p',null,e.pm))));
  if(e.videos.length){tcard.appendChild(h('div',{class:'vlist'},e.videos.map(App.videoRow)))}
  tcard.appendChild(h('div',{class:'row'},
    h('button',{class:'btn primary',onclick:function(){dayPractice(e,e.mcq)}},'Start today\'s '+e.mcq+' MCQs'),
    h('a',{class:'btn',href:'#/day/'+e.day},'Open day details'),
    /^[IVX]+$/.test(e.unit)?h('a',{class:'btn',href:'#/unit/'+App.romanToN(e.unit)},'Unit '+e.unit+' topics'):null));
  root.appendChild(tcard);

  /* progress rings */
  function ring(pct,title,sub){pct=Math.max(0,Math.min(100,Math.round(pct||0)));var r=h('div',{class:'ring'});r.style.setProperty('--p',pct);r.appendChild(h('b',null,pct+'%'));return h('div',{class:'rcard'},r,h('div',null,h('h4',null,title),h('p',null,sub)))}
  var tAll=0,tDone=0;App.TECH.forEach(function(u){u.topics.forEach(function(t){tAll++;var s=App.topicState(u.n,t.n).status;if(s==='Done'||s==='Revised')tDone++})});
  root.appendChild(h('div',{class:'dashrow'},
    ring(done/P.length*100,'Plan progress',done+' of '+P.length+' days done'),
    ring(tAll?tDone/tAll*100:0,'Syllabus covered',tDone+' of '+tAll+' technical topics'),
    ring(ov.acc!=null?ov.acc*100:0,'Accuracy',ov.answered+' questions answered')));
  root.appendChild(stats);

  /* quick actions */
  root.appendChild(h('div',{class:'quick'},
    quick('📝','Mock test','Timed tests, 40 to 200 questions','#/tests'),
    quick('🧠','Mistakes ('+mistN+')','Re-attempt what you got wrong','#/mistakes'),
    quick('🎯','Question bank',App.questions().length+' questions with explanations','#/bank'),
    quick('📈','Analysis','Weak topics and projected score','#/analysis'),
    quick('🎬','Videos','Your Tamil channels, mapped to topics','#/videos'),
    quick('📚','My PDFs','Open your textbooks inside the site','#/library')));

  /* unit progress */
  var rows=App.TECH.map(function(u){
    var s=App.unitStats(u.n),tp=u.topics.filter(function(t){var st=App.topicState(u.n,t.n).status;return st==='Done'||st==='Revised'}).length;
    return h('a',{class:'urow',href:'#/unit/'+u.n},
      h('div',{class:'un'},h('b',null,'Unit '+u.roman),h('span',{class:'muted small'},' '+u.name)),
      h('div',{class:'ubar'},App.progress(tp/u.topics.length)),
      h('div',{class:'muted small ut'},tp+'/'+u.topics.length+' topics'),
      h('div',{class:'ua'},s.acc!=null?Math.round(s.acc*100)+'%':'–'),
      h('div',{class:'muted small ut'},'target '+u.target+'/'+u.q));
  });
  root.appendChild(App.card('Units at a glance',h('div',{class:'ulist'},rows)));

  /* upcoming mocks */
  var td=App.todayISO(),next=SITE.mocks.filter(function(m){return m.date>=td}).slice(0,4);
  if(next.length)root.appendChild(App.card('Upcoming tests in your plan',h('div',{class:'tbl'},next.map(function(m){
    return h('div',{class:'trow'},h('div',null,h('b',null,App.fmtShort(m.date)),' · '+App.wd(m.date)+' · '+m.type+' ('+m.q+' Q)'),
      h('button',{class:'btn sm primary',onclick:function(){App.startPlanTest(m)}},'Start now'))}))));
  return root;
},'home');
function quick(ic,t,s,href){return h('a',{class:'qk',href:href},h('div',{class:'qi'},ic),h('div',null,h('b',null,t),h('div',{class:'muted small'},s)))}

App.startPlanTest=function(m){
  var q={};
  if(m.q>=200){App.TECH.forEach(function(u){q[u.n]=u.q});
    App.startSession({kind:'test',title:'Full mock · '+m.q+' Q',qids:App.pick({quota:q}),dur:Math.round(200*0.9*60),neg:S.settings.neg,ref:{mock:m.no}});return}
  var us=App.TECH.map(function(u){return u.n});
  if(m.type==='Weekly test'){var e=SITE.plan.filter(function(p){return p.date>=m.date})[0]||SITE.plan[SITE.plan.length-1];us=App.planUnits(e)}
  App.startSession({kind:'test',title:m.type+' · '+m.q+' Q',qids:App.pick({units:us,n:m.q}),dur:Math.round(m.q*0.9*60),neg:S.settings.neg,ref:{mock:m.no}});
};

/* ============ PLAN ============ */
App.route('/plan',function(){
  var root=h('div',null),phase='All',unitF='All',statusF='All';
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'90-day study plan'),h('span',{class:'muted'},'Mark each day as you finish it. Click a day for videos and tasks.')));
  var phases=['All'].concat(SITE.plan.map(function(p){return p.phase}).filter(function(x,i,a){return a.indexOf(x)===i}));
  var bar=h('div',{class:'filters'});
  var selPh=h('select',{class:'sel',onchange:function(){phase=selPh.value;draw()}},phases.map(function(p){return h('option',{value:p},p)}));
  var selSt=h('select',{class:'sel',onchange:function(){statusF=selSt.value;draw()}},['All'].concat(App.STATUSES).map(function(p){return h('option',{value:p},p==='All'?'Any status':p)}));
  var jump=h('button',{class:'btn',onclick:function(){var t=App.$('tr.today-row');if(t)t.scrollIntoView({behavior:'smooth',block:'center'});else App.toast('Today is outside the plan window.')}},'Jump to today');
  bar.appendChild(selPh);bar.appendChild(selSt);bar.appendChild(jump);root.appendChild(bar);
  var wrap=h('div',{class:'tablewrap'});root.appendChild(wrap);
  function draw(){App.clear(wrap);var tb=h('tbody'),td=App.todayISO();
    SITE.plan.forEach(function(p){
      if(phase!=='All'&&p.phase!==phase)return;var st=App.planStatus(p.day);if(statusF!=='All'&&st!==statusF)return;
      var tr=h('tr',{class:(p.date===td?'today-row ':'')+(p.unit==='Weekly'||p.unit==='Mock'?'wk':'')},
        h('td',null,h('a',{href:'#/day/'+p.day},'Day '+p.day)),
        h('td',{class:'nowrap'},App.fmtShort(p.date)+' '+App.wd(p.date)),
        h('td',null,App.badge(/^[IVX]+$/.test(p.unit)?'Unit '+p.unit:p.unit,'unit')),
        h('td',null,h('a',{href:'#/day/'+p.day,class:'plain'},p.topic)),
        h('td',{class:'muted small'},p.videos.length?p.videos.length+' video'+(p.videos.length>1?'s':''):'–'),
        h('td',null,App.statusSelect(st,function(v){S.plan[p.day]=v;App.save()})));
      tb.appendChild(tr)});
    wrap.appendChild(h('table',{class:'tbl2'},h('thead',null,h('tr',null,['Day','Date','Unit','Topic','Videos','Status'].map(function(x){return h('th',null,x)}))),tb));
  }
  draw();return root;
},'plan');

App.route('/day/:n',function(n){
  n=+n;var e=SITE.plan[n-1];if(!e)return h('div',{class:'card'},'No such day');
  var root=h('div',null);
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Day '+e.day+' · '+App.fmtDate(e.date)),h('span',{class:'muted'},App.wd(e.date)+' · '+e.phase)));
  var c=h('section',{class:'card today'});
  c.appendChild(h('div',{class:'row between'},h('div',{class:'today-t'},h('span',{class:'badge unit'},dayTitleUnit(e)),' ',e.topic),App.statusSelect(App.planStatus(e.day),function(v){S.plan[e.day]=v;App.save()})));
  c.appendChild(h('div',{class:'two'},h('div',{class:'slot'},h('div',{class:'slot-h'},'🌅 Morning 6:30–7:30'),h('p',null,e.am)),h('div',{class:'slot'},h('div',{class:'slot-h'},'🌙 Night 9:30–11:00'),h('p',null,e.pm))));
  if(e.videos.length){c.appendChild(h('h4',null,'Videos for today'));c.appendChild(h('div',{class:'vlist'},e.videos.map(App.videoRow)))}
  else c.appendChild(h('p',{class:'muted'},'No new video today: this is a test or revision day.'));
  var us=App.planUnits(e);
  c.appendChild(h('div',{class:'row'},
    h('button',{class:'btn primary',onclick:function(){dayPractice(e,e.mcq)}},'Start '+e.mcq+' MCQs'),
    h('button',{class:'btn',onclick:function(){App.startSession({kind:'test',title:'Day '+e.day+' timed test',qids:App.pick({units:us,n:e.mcq}),dur:e.mcq*54,neg:S.settings.neg})}},'Timed test'),
    us.length<10?us.map(function(u){return h('a',{class:'btn',href:'#/unit/'+u},'Unit '+App.unit(u).roman+' topics')}):null));
  root.appendChild(c);
  var key='day'+e.day,ta=h('textarea',{class:'notes',rows:5,placeholder:'Key points in Tamil/English, formulas to remember, doubts…',oninput:function(){S.notes[key]=ta.value;App.save()}});ta.value=S.notes[key]||'';
  root.appendChild(App.card('My notes for this day',ta));
  root.appendChild(h('div',{class:'row between'},
    n>1?h('a',{class:'btn',href:'#/day/'+(n-1)},'← Day '+(n-1)):h('span'),n<SITE.plan.length?h('a',{class:'btn',href:'#/day/'+(n+1)},'Day '+(n+1)+' →'):h('span')));
  return root;
},'plan');

/* ============ UNITS ============ */
App.route('/units',function(){
  var root=h('div',null);
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Syllabus & topics'),h('span',{class:'muted'},'Technical paper (200 Q) and General Studies')));
  function card(u){
    var s=App.unitStats(u.n),tp=u.topics.filter(function(t){var st=App.topicState(u.n,t.n).status;return st==='Done'||st==='Revised'}).length;
    return h('a',{class:'ucard',href:'#/unit/'+u.n},
      h('div',{class:'row between'},h('span',{class:'badge unit'},u.kind==='tech'?'Unit '+u.roman:u.roman),u.kind==='tech'?h('span',{class:'muted small'},u.q+' Q · target '+u.target):null),
      h('h4',null,u.name),App.progress(tp/u.topics.length),
      h('div',{class:'muted small'},tp+'/'+u.topics.length+' topics · '+s.total+' questions · '+(s.acc!=null?Math.round(s.acc*100)+'% accuracy':'not attempted')));
  }
  root.appendChild(h('div',{class:'ugrid'},App.TECH.map(card)));
  root.appendChild(h('h3',{class:'sec'},'General Studies, Aptitude & Tamil'));
  root.appendChild(h('p',{class:'muted'},'Practice sets here are original questions on the same topics as your TN Group-4 PDFs. Use the PDF shelf for the full text.'));
  root.appendChild(h('div',{class:'ugrid'},App.GS.map(card)));
  return root;
},'units');

App.route('/unit/:n',function(n,tn){return unitPage(+n,tn?+tn:null)},'units');
App.route('/unit/:n/:t',function(n,tn){return unitPage(+n,tn?+tn:null)},'units');
function unitPage(n,focus){
  var U=App.unit(n);if(!U)return h('div',{class:'card'},'Unknown unit');
  var root=h('div',null),s=App.unitStats(n);
  root.appendChild(h('div',{class:'page-h'},h('h2',null,(U.kind==='tech'?'Unit '+U.roman+': ':'')+U.name),
    h('div',{class:'row'},n>1?h('a',{class:'btn sm',href:'#/unit/'+(n-1)},'←'):null,n<App.UNITS.length?h('a',{class:'btn sm',href:'#/unit/'+(n+1)},'→'):null)));
  if(U.syllabus)root.appendChild(h('details',{class:'card syl'},h('summary',null,'Official syllabus text (TNPSC code 400)'),h('p',null,U.syllabus)));
  root.appendChild(h('div',{class:'stats'},
    U.kind==='tech'?App.stat('Questions in exam',U.q,'target '+U.target+' correct'):null,
    App.stat('Bank questions',s.total),App.stat('Answered',s.answered),App.stat('Accuracy',s.acc!=null?Math.round(s.acc*100)+'%':'–')));
  root.appendChild(h('div',{class:'row'},
    h('button',{class:'btn primary',onclick:function(){App.practice(App.pick({units:[n],n:20}),'Unit '+U.roman+' practice')}},'Practice 20 (smart mix)'),
    h('button',{class:'btn',onclick:function(){App.startSession({kind:'test',title:'Unit '+U.roman+' test',qids:App.pick({units:[n],n:30}),dur:30*54,neg:S.settings.neg})}},'Unit test (30 Q)'),
    h('a',{class:'btn',href:'#/bank?u='+n},'Browse questions')));
  var vsel=SITE.videos.filter(function(v){return U.kind==='tech'&&v.unit.split(' ')[0]===U.roman});
  U.topics.forEach(function(t){
    var st=App.topicState(n,t.n),ts=App.topicStats(n,t.n);
    var box=h('section',{class:'card topic'+(focus===t.n?' focus':''),id:'t'+t.n});
    box.appendChild(h('div',{class:'row between'},
      h('h3',null,t.n+'. '+t.name,' ',t.pri?h('span',{class:'badge p-'+t.pri.toLowerCase()},t.pri):null),
      App.statusSelect(st.status,function(v){st.status=v;if(v==='Revised')st.rev=App.todayISO();App.save()})));
    if(t.cover)box.appendChild(h('p',null,h('b',null,'Cover: '),t.cover));
    if(t.formulas.length)box.appendChild(h('div',{class:'formulas'},h('b',null,'Key formulas & facts'),h('ul',null,t.formulas.map(function(f){return h('li',null,f)}))));
    if(t.videos.length)box.appendChild(h('div',{class:'vlist'},t.videos.map(App.videoRow)));
    var ta=h('textarea',{class:'notes',rows:2,placeholder:'My weak points / notes for this topic',oninput:function(){st.note=ta.value;App.save()}});ta.value=st.note||'';
    box.appendChild(ta);
    var qn=App.questions().filter(function(q){return q.u===n&&q.t===t.n}).length;
    box.appendChild(h('div',{class:'row'},
      (App.hasNote&&App.hasNote(n,t.n))?h('a',{class:'btn sm ok',href:'#/learn/'+n+'/'+t.n},'📖 Read concept'):null,
      h('button',{class:'btn sm primary',disabled:!qn,onclick:function(){App.practice(App.pick({topics:[{u:n,t:t.n}],n:15}),'Topic: '+t.name)}},'Practice ('+qn+' Q)'),
      ts.answered?h('span',{class:'muted small'},'Answered '+ts.answered+' · accuracy '+Math.round(ts.acc*100)+'%'):h('span',{class:'muted small'},'Not attempted yet'),
      st.rev?h('span',{class:'muted small'},'Revised '+App.fmtShort(st.rev)):null));
    root.appendChild(box);
  });
  if(focus)setTimeout(function(){var e=document.getElementById('t'+focus);if(e)e.scrollIntoView({block:'start'})},60);
  return root;
}

/* ============ FORMULAS / FLASHCARDS ============ */
App.route('/formulas',function(){
  var root=h('div',null),q='',unitF=0,cardMode=false;
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'Formula sheet & flashcards'),h('span',{class:'muted'},'Everything from your plan, in one place')));
  var inp=h('input',{class:'inp',type:'search',placeholder:'Search formulas (e.g. resonance, slip, Betz)…',oninput:function(){q=inp.value.toLowerCase();draw()}});
  var sel=h('select',{class:'sel',onchange:function(){unitF=+sel.value;draw()}},h('option',{value:0},'All units'),App.TECH.map(function(u){return h('option',{value:u.n},'Unit '+u.roman+' · '+u.name)}));
  var tog=h('button',{class:'btn',onclick:function(){cardMode=!cardMode;tog.textContent=cardMode?'Show list':'Flashcard mode';draw()}},'Flashcard mode');
  root.appendChild(h('div',{class:'filters'},inp,sel,tog,h('button',{class:'btn',onclick:function(){window.print()}},'Print')));
  var out=h('div',null);root.appendChild(out);
  function items(){var a=[];App.TECH.forEach(function(u){if(unitF&&u.n!==unitF)return;u.topics.forEach(function(t){
    var txt=(t.name+' '+t.formulas.join(' ')).toLowerCase();if(q&&txt.indexOf(q)<0)return;if(t.formulas.length)a.push({u:u,t:t})})});return a}
  function draw(){App.clear(out);var list=items();
    if(!list.length){out.appendChild(h('p',{class:'muted'},'No formulas match.'));return}
    if(!cardMode){var cur=0;list.forEach(function(x){
      if(x.u.n!==cur){cur=x.u.n;out.appendChild(h('h3',{class:'sec'},'Unit '+x.u.roman+' · '+x.u.name))}
      out.appendChild(h('section',{class:'card fcard'},h('h4',null,x.t.n+'. '+x.t.name),h('ul',{class:'flist'},x.t.formulas.map(function(f){return h('li',null,f)}))))});return}
    var order=App.shuffle(list),i=0,shown=false;
    var box=h('div',{class:'fc'});out.appendChild(box);
    (function show(){App.clear(box);var x=order[i%order.length],key=x.u.n+'-'+x.t.n;
      box.appendChild(h('div',{class:'muted small'},'Card '+(i%order.length+1)+' of '+order.length+' · Unit '+x.u.roman));
      box.appendChild(h('div',{class:'fc-front'},h('h3',null,x.t.name),h('p',{class:'muted'},'Recall the key formulas and facts, then reveal.')));
      var back=h('div',{class:'fc-back'+(shown?' on':'')},h('ul',{class:'flist'},x.t.formulas.map(function(f){return h('li',null,f)})));
      box.appendChild(back);
      box.appendChild(h('div',{class:'row'},
        h('button',{class:'btn',onclick:function(){shown=!shown;back.classList.toggle('on',shown)}},'Reveal / hide'),
        h('button',{class:'btn ok',onclick:function(){S.fc[key]=(S.fc[key]||0)+1;App.save();i++;shown=false;show()}},'✓ I knew it'),
        h('button',{class:'btn bad',onclick:function(){S.fc[key]=0;App.save();i++;shown=false;show()}},'↻ Again'),
        h('span',{class:'muted small'},S.fc[key]?'Known '+S.fc[key]+'×':'')));
    })();
  }
  draw();return root;
},'formulas');

/* ============ VIDEOS ============ */
App.route('/videos',function(){
  var root=h('div',null),tab='map',q='';
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'YouTube library'),h('span',{class:'muted'},'Your chosen Tamil channels. Tick a video when you have watched it.')));
  var tabs=h('div',{class:'row tabs'}),body=h('div',null);
  [['map','Topic-wise videos'],['gap','Gap fixes'],['pyq','Previous-year question videos']].forEach(function(x){
    tabs.appendChild(h('button',{class:'btn'+(tab===x[0]?' primary':''),'data-k':x[0],onclick:function(){tab=x[0];App.$$('button',tabs).forEach(function(b){b.className='btn'+(b.getAttribute('data-k')===tab?' primary':'')});draw()}},x[1]))});
  var inp=h('input',{class:'inp',type:'search',placeholder:'Filter by title or topic…',oninput:function(){q=inp.value.toLowerCase();draw()}});
  root.appendChild(tabs);root.appendChild(inp);root.appendChild(body);
  var tot=0,w=0;
  function vr(t,u,ch){return App.videoRow({t:t,u:u,ch:ch})}
  function draw(){App.clear(body);
    if(tab==='map'){SITE.videos.forEach(function(v){var txt=(v.unit+v.topic+v.main.t+v.backup.t).toLowerCase();if(q&&txt.indexOf(q)<0)return;
      body.appendChild(h('section',{class:'card'},h('div',{class:'row between'},h('h4',null,v.topic),App.badge(v.unit,'unit')),
        h('div',{class:'vlist'},vr(v.main.t,v.main.u),v.backup&&v.backup.u?vr('Backup: '+v.backup.t,v.backup.u):null),v.note?h('p',{class:'muted small'},v.note):null))})}
    else if(tab==='gap'){SITE.gaps.forEach(function(g){var txt=(g.unit+g.topic+g.t).toLowerCase();if(q&&txt.indexOf(q)<0)return;
      body.appendChild(h('section',{class:'card'},h('div',{class:'row between'},h('h4',null,g.topic),App.badge(g.unit,'unit')),
        h('div',{class:'vlist'},vr(g.t,g.u,g.ch+' · '+g.lang+' · '+g.len),g.bu?vr('Backup: '+g.bt,g.bu):null),h('p',{class:'muted small'},g.why)))})}
    else{SITE.pyq.forEach(function(p){var txt=(p.use+p.t+p.ch).toLowerCase();if(q&&txt.indexOf(q)<0)return;
      body.appendChild(h('section',{class:'card'},h('div',{class:'row between'},h('h4',null,p.use)),h('div',{class:'vlist'},vr(p.t,p.u,p.ch)),h('p',{class:'muted small'},p.how)))})}
    if(!body.firstChild)body.appendChild(h('p',{class:'muted'},'No videos match.'));
  }
  draw();return root;
},'videos');
})();
