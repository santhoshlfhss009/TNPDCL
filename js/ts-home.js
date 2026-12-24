/* Landing page */
(function(){
'use strict';
var App=window.App,h=App.h,S=App.state;
function HT(html){var d=document.createElement('div');d.innerHTML=html.trim();return d.firstChild}
TS.mount('home',true);
var app=document.getElementById('app');
var totals=TS.totals(),nQ=TS.Q.length,nT=TS.tests.length;
var lessons=Object.keys(window.DEEP||{}).length;
var byL=function(l){return TS.byLevel(l).length};

/* ---------- hero ---------- */
var FIELD='<svg class="field" viewBox="0 0 400 400" role="img" aria-label="Rotating magnetic field of a three-phase stator">'+
'<circle cx="200" cy="200" r="178" fill="none" stroke="var(--line)" stroke-width="3"/>'+
'<circle cx="200" cy="200" r="132" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="3 7"/>'+
[0,60,120,180,240,300].map(function(a,i){var c=['#ef4444','#f59e0b','#3b82f6'][i%3];return '<g transform="rotate('+a+' 200 200)"><rect x="178" y="14" width="44" height="46" rx="9" fill="'+c+'" opacity=".92"/><rect x="190" y="60" width="20" height="26" rx="4" fill="'+c+'" opacity=".45"/></g>'}).join('')+
'<g class="rot2"><circle cx="200" cy="200" r="104" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="10 8"/><circle cx="200" cy="200" r="84" fill="none" stroke="var(--brand)" stroke-width="1.5" stroke-dasharray="4 8"/></g>'+
'<g class="rot"><path d="M200 130 A70 70 0 0 1 200 270 Z" fill="#ef4444"/><path d="M200 130 A70 70 0 0 0 200 270 Z" fill="#3b82f6"/>'+
'<text x="236" y="207" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">N</text><text x="164" y="207" text-anchor="middle" font-size="26" font-weight="800" fill="#fff">S</text>'+
'<path d="M200 56 L212 86 L188 86 Z" fill="var(--accent)"/></g>'+
'<circle cx="200" cy="200" r="9" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/></svg>';
var hero=h('section',{class:'hero'},h('div',{class:'wrap hero-in'},
  h('div',null,h('span',{class:'eyebrow'},'Free · TNPSC AE (Electrical) · Paper code 400'),
    h('h1',null,'Practise like the real exam. ',HT('<em>Revise from clear notes.</em>')),
    h('p',{class:'lead'},'Chapter tests, subject tests and full 200-question mocks in an exam-style screen, with notes in English and தமிழ், diagrams and worked solutions for every answer.'),
    h('div',{class:'row'},h('a',{class:'btn pri big',href:'tests.html'},'Start preparing →'),h('a',{class:'btn big',href:'notes.html'},'Revision notes'),h('a',{class:'btn ghost big',href:'hub.html'},'Study plan & hub')),
    h('div',{class:'facts'},[[nQ.toLocaleString('en-IN'),'practice questions'],[nT,'ready-made tests'],[lessons,'detailed lessons'],['18','units: technical + GS']].map(function(f){return h('div',null,h('b',null,String(f[0])),h('span',null,f[1]))}))),
  HT(FIELD)));
app.appendChild(hero);

/* ---------- resume banner ---------- */
var sess=TS.store.sess;
if(sess){var t0=TS.get(sess.tid);
  app.appendChild(h('div',{class:'wrap',style:'margin-top:16px'},h('div',{class:'card',style:'display:flex;gap:12px;align-items:center;flex-wrap:wrap;border-color:var(--accent)'},
    h('div',null,h('b',null,'Unfinished test: '),sess.title),h('div',{class:'spacer'}),
    h('a',{class:'btn acc',href:'exam.html?t='+encodeURIComponent(sess.tid)},'Resume test'))))}

/* ---------- exams ---------- */
var ex=[['TNPSC Assistant Engineer (Electrical)','Tests & notes live','TNPDCL · Notification 14/2026 · Combined Technical Services Non-Interview II · paper code 400. Ten technical units, from circuits to renewable energy.','tests.html','Open technical tests',''],
 ['General Studies (Part B)','Tests & notes live','Aptitude, General Science, Polity, History, Tamil Nadu culture, Economy, Development Administration and General Tamil.','tests.html?part=gs','Open GS tests',''],
 ['TNEB / PWD Assistant Engineer','Common core','The core electrical subjects overlap with these exams. Practise the technical tests, then check your own notification for extra topics.','tests.html','Try the core tests','soon'],
 ['TRB Polytechnic / Asst. Professor (EEE)','Common core','Circuits, machines, power systems, electronics and control are shared. Use the notes for revision and verify the syllabus.','notes.html','Read the notes','soon']];
app.appendChild(h('section',{class:'blk'},h('div',{class:'wrap'},h('div',{class:'sec-h'},h('h2',null,'Pick your exam'),h('p',null,'Everything is built around the TNPSC Assistant Engineer (Electrical) syllabus. Other Tamil Nadu electrical exams share a lot of the core.')),
  h('div',{class:'cards3'},ex.map(function(e){return h('div',{class:'card examc'},h('span',{class:'tag '+e[5]},e[1]),h('h3',null,e[0]),h('p',null,e[2]),h('a',{class:'btn sm',href:e[3]},e[4]))})))));

/* ---------- how the series grows ---------- */
var steps=[['Chapter-wise tests','About 30 questions on one topic. Fix one idea at a time.',byL('chapter')+' tests','tests.html?level=chapter'],
 ['Subject-wise tests','50 questions across a whole unit, in new combinations.',byL('subject')+' tests','tests.html?level=subject'],
 ['Combined subjects','Related units in one paper, weighted like the real syllabus.',byL('combined')+' tests','tests.html?level=combined'],
 ['Full mock tests','200 technical questions in 3 hours, exactly the paper length, plus 100-question GS mocks.',byL('full')+' mocks','tests.html?level=full']];
app.appendChild(h('section',{class:'blk',style:'background:var(--soft)'},h('div',{class:'wrap'},h('div',{class:'sec-h'},h('h2',null,'How your test series grows'),h('p',null,'Start small, then widen. Each step builds on the one before.')),
  h('div',{class:'steps'},steps.map(function(s){return h('a',{class:'stp',href:s[3],style:'color:inherit;text-decoration:none'},h('b',null,s[0]),h('p',null,s[1]),h('div',{class:'cnt'},s[2]+' →'))})))));

/* ---------- features ---------- */
var feat=h('section',{class:'blk',id:'features'},h('div',{class:'wrap'}));
var fw=feat.firstChild;
fw.appendChild(h('div',{class:'sec-h'},h('h2',null,'Everything for Paper I in one place'),h('p',null,'Choose a subject, read the notes, then test yourself.')));
/* subject wheel */
var detail=h('div',{class:'wdetail'}),chips=h('div',{class:'wheel'});
function showUnit(n,btn){
  chips.querySelectorAll('.wchip').forEach(function(c){c.classList.remove('on')});btn.classList.add('on');
  var U=App.unit(n),nq=TS.unitQs(n).length,nt=TS.tests.filter(function(t){return t.u===n||(t.units&&t.units.indexOf(n)>=0)}).length,nl=U.topics.filter(function(t){return window.DEEP&&window.DEEP[n+'-'+t.n]}).length;
  App.clear(detail);detail.appendChild(h('b',null,TS.uLabel(U)+' · '+U.name));
  detail.appendChild(h('p',{class:'muted',style:'margin:.3rem 0 .6rem'},U.topics.length+' topics · '+nq+' questions · '+nl+' detailed lessons · in '+nt+' tests'));
  detail.appendChild(h('div',{style:'display:flex;gap:8px;flex-wrap:wrap'},h('a',{class:'btn sm pri',href:'notes.html?u='+n},'Open notes'),h('a',{class:'btn sm',href:'tests.html?unit='+n},'Tests for this unit')));
}
App.TECH.forEach(function(U){var b=h('button',{class:'wchip',type:'button',onclick:function(){showUnit(U.n,b)}},h('i',null,U.roman),h('span',null,U.name));chips.appendChild(b)});
fw.appendChild(h('div',{class:'feat'},h('div',null,h('h3',null,'Pick a subject'),h('p',{class:'muted'},'The ten technical units follow the official syllabus order. Tap one to see what is inside.'),chips,detail),
  h('div',{class:'fv'},HT('<div class="mini-notebook"><div class="pg-h" style="font-size:.7rem;font-weight:800;letter-spacing:.08em;color:var(--brand)">UNIT I · PAGE 4</div><h4>Kirchhoff\u2019s laws</h4><div><span class="hl">KCL:</span> current into a node = current out.</div><div><span class="hl">KVL:</span> voltages around a loop add to zero.</div><div>Series: same current. Parallel: same voltage.</div><div style="font-family:ui-monospace,Menlo,monospace">v = iR &nbsp; v = L di/dt &nbsp; i = C dv/dt</div><div style="color:var(--muted)">கூட்டுத்தொகை பூஜ்ஜியம் → energy is conserved</div></div>'))));
fw.appendChild(h('div',{class:'feat rev'},h('div',null,h('h3',null,'Notes you can flip through'),h('p',{class:'muted'},'Every unit is a notebook. Flip page by page on a phone or computer, switch between English and தமிழ், and the site remembers the page where you stopped. Formulas, diagrams, worked problems and exam traps are all there.'),h('a',{class:'btn pri',href:'notes.html'},'Open the notes')),
  h('div',{class:'fv'},HT('<div class="mini-notebook" style="padding-top:12px"><div style="font-weight:800;color:var(--brand);font-size:.7rem;letter-spacing:.08em">UNIT V · TRANSFORMERS</div><h4>Voltage regulation</h4><div>Lagging pf: regulation is <span class="hl">positive</span>.</div><div>Leading pf: it can go <span class="hl">negative</span>.</div><div style="font-family:ui-monospace,Menlo,monospace">E = 4.44 f N \u03a6m</div><div style="color:var(--muted)">மின்மாற்றி → மாறுதிசை மின்னழுத்தம் மட்டுமே</div></div>'))));
fw.appendChild(h('div',{class:'feat'},h('div',null,h('h3',null,'The real exam interface'),h('p',{class:'muted'},'A countdown timer, a question palette that shows answered, not answered and marked questions, \u201cMark for review\u201d, \u201cSave & Next\u201d and an \u201cAnswer not known\u201d option. After you submit you get section analysis and a worked explanation for every question.')),
  h('div',{class:'fv'},HT('<div class="mini-exam"><div class="mh"><b>Full Mock 1</b><span>\u23f1 2:41:08</span></div><div class="mb"><div class="mq"><div class="muted small">Question 12 of 200 · 1 mark</div><p style="margin:6px 0"><b>The speed of a synchronous motor depends on</b></p><div class="mo">A. Load</div><div class="mo s">B. Supply frequency and poles</div><div class="mo">C. Rotor resistance</div><div class="mo" style="border-style:dashed">E. Answer not known</div></div><div class="mp"><span class="pbm a">1</span><span class="pbm a">2</span><span class="pbm m">3</span><span class="pbm n">4</span><span class="pbm a">5</span><span class="pbm">6</span><span class="pbm">7</span><span class="pbm">8</span></div></div></div>'))));
app.appendChild(feat);

/* ---------- study plan ---------- */
app.appendChild(h('section',{class:'blk',id:'how',style:'background:var(--soft)'},h('div',{class:'wrap'},h('div',{class:'sec-h'},h('h2',null,'A simple study plan'),h('p',null,'Three steps, repeated for each unit.')),
  h('div',{class:'steps'},[['Notes first','Read the unit notes once, slowly. Copy the formulas into your own notebook.','notes.html','Open notes'],['Chapter and subject tests','Take the chapter tests, review every wrong answer, then take the subject test.','tests.html','Open tests'],['Combined and full mocks','Weekly combined tests, then full mocks under exam timing. Review before moving on.','tests.html?level=full','Full mocks']].map(function(s){return h('a',{class:'stp',href:s[2],style:'color:inherit;text-decoration:none'},h('b',null,s[0]),h('p',null,s[1]),h('div',{class:'cnt'},s[3]+' →'))})),
  h('p',{class:'muted',style:'margin-top:16px'},'Want a day-by-day schedule? The ',h('a',{href:'hub.html#/plan'},'study hub'),' has a 90-day plan that you can reschedule from any start date.'))));

/* ---------- my attempts ---------- */
var hist=h('section',{class:'blk',id:'history'},h('div',{class:'wrap'}));
var hw=hist.firstChild;
hw.appendChild(h('div',{class:'sec-h'},h('h2',null,'My attempts'),h('p',null,'Saved in this browser. On the Render version, Settings in the study hub can sync them across devices.')));
var rec=TS.recent(8);
if(!rec.length){hw.appendChild(h('div',{class:'card hist-empty'},'No attempts yet. ',h('a',{href:'tests.html'},'Take your first test'),' and it will show up here.'))}
else{
  hw.appendChild(h('div',{class:'cards3',style:'margin-bottom:14px'},[['Tests attempted',totals.attempted+' of '+totals.tests],['Completed (60%+)',String(totals.done)],['Latest score',Math.round(rec[0].a.pct)+'%']].map(function(x){return h('div',{class:'card'},h('div',{class:'muted small'},x[0]),h('b',{style:'font-size:1.6rem;color:var(--brand)'},x[1]))})));
  var tb=h('table',{class:'tb'},h('thead',null,h('tr',null,['Test','Date','Score','Time',''].map(function(x){return h('th',null,x)}))));
  var body=h('tbody');rec.forEach(function(r){var a=r.a;body.appendChild(h('tr',null,h('td',null,a.title||r.tid),h('td',null,new Date(a.ts).toLocaleDateString('en-IN',{day:'numeric',month:'short'})),h('td',null,a.ok+' / '+a.n+' · '+Math.round(a.pct)+'%'),h('td',null,App.mmss(a.used)),h('td',null,h('a',{href:'exam.html?r='+a.id},'Review'))))});
  tb.appendChild(body);hw.appendChild(h('div',{class:'card scroll-x'},tb));
}
app.appendChild(hist);

/* ---------- final call to action ---------- */
var nx=TS.nextTest('tech');
app.appendChild(h('section',{class:'blk'},h('div',{class:'wrap',style:'text-align:center'},h('h2',null,'Ready for your first test?'),h('p',{class:'muted'},nx?'Suggested start: '+nx.title+' ('+nx.sub+')':'You have tried every technical test. Retake the weak ones.'),
  h('div',{style:'display:flex;gap:10px;justify-content:center;flex-wrap:wrap'},nx?h('a',{class:'btn pri big',href:'exam.html?t='+nx.id},'Start this test'):null,h('a',{class:'btn big',href:'tests.html'},'Browse all tests')))));

/* default selected unit in the wheel */
var first=chips.querySelector('.wchip');if(first)first.click();
if(location.hash)setTimeout(function(){var e=document.querySelector(location.hash);if(e)e.scrollIntoView()},50);
})();
