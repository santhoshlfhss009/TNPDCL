/* One-mark revision: question -> tap -> answer + reason */
(function(){
'use strict';
var App=window.App,h=App.h;
var KEY='onemark.v1';
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{known:{}}}catch(e){return {known:{}}}}
function save(s){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
App.route('/onemark',function(){
  var st=load(),root=h('div',null),unitSel=0,topicSel=0,mode='new',deck=[],pos=0,shown=false;
  root.appendChild(h('div',{class:'page-h'},h('h2',null,'One-mark revision'),h('span',{class:'muted'},'Read the question, think, then reveal the answer')));
  var ctrl=h('section',{class:'card'}),stage=h('section',{class:'card'});
  root.appendChild(ctrl);root.appendChild(stage);
  var uSel=h('select',{class:'sel',onchange:function(){unitSel=+uSel.value;topicSel=0;fillTopics();build()}},
    h('option',{value:0},'All units'),
    h('optgroup',{label:'Part A · Technical'},App.TECH.map(function(u){return h('option',{value:u.n},'Unit '+u.roman+' · '+u.name)})),
    h('optgroup',{label:'Part B · General Studies'},App.GS.map(function(u){return h('option',{value:u.n},u.roman+' · '+u.name)})));
  var tSel=h('select',{class:'sel',onchange:function(){topicSel=+tSel.value;build()}});
  var mSel=h('select',{class:'sel',onchange:function(){mode=mSel.value;build()}},
    h('option',{value:'new'},'Not yet marked as known'),h('option',{value:'all'},'All (including known)'),h('option',{value:'known'},'Only known (quick recheck)'));
  function fillTopics(){tSel.innerHTML='';tSel.appendChild(h('option',{value:0},'All topics'));
    if(unitSel){App.unit(unitSel).topics.forEach(function(t){tSel.appendChild(h('option',{value:t.n},t.n+'. '+t.name))})}}
  ctrl.appendChild(h('div',{class:'row',style:'gap:8px;flex-wrap:wrap'},uSel,tSel,mSel));
  fillTopics();
  function build(){
    var qs=App.questions().filter(function(q){
      if(unitSel&&q.u!==unitSel)return false;if(topicSel&&q.t!==topicSel)return false;
      var k=!!st.known[q.id];if(mode==='new'&&k)return false;if(mode==='known'&&!k)return false;return true});
    deck=shuffle(qs);pos=0;shown=false;draw()}
  function draw(){
    stage.innerHTML='';
    if(!deck.length){stage.appendChild(h('p',{class:'muted'},'Nothing in this deck. Change the filter or choose "All".'));return}
    if(pos>=deck.length){stage.appendChild(h('h3',null,'Deck finished 🎉'));stage.appendChild(h('button',{class:'btn primary',onclick:build},'Start again'));return}
    var q=deck[pos],U=App.unit(q.u);
    stage.appendChild(h('div',{class:'row between'},h('span',{class:'badge unit'},(U.kind==='gs'?U.roman:'Unit '+U.roman)+' · '+App.topicName(q.u,q.t)),h('span',{class:'muted small'},(pos+1)+' / '+deck.length+' · known '+Object.keys(st.known).length)));
    stage.appendChild(h('div',{class:'fc-front'},h('p',{class:'lead'},q.q)));
    var ans=h('div',{class:'fc-back'+(shown?' on':'')},h('b',null,'Answer: '+q.o[q.a]),h('p',{class:'muted'},q.e||''));
    stage.appendChild(ans);
    var row=h('div',{class:'row',style:'gap:8px;flex-wrap:wrap'});
    if(!shown)row.appendChild(h('button',{class:'btn primary',onclick:function(){shown=true;draw()}},'Show answer'));
    else{
      row.appendChild(h('button',{class:'btn ok',onclick:function(){st.known[q.id]=1;save(st);pos++;shown=false;draw()}},'✓ I knew it'));
      row.appendChild(h('button',{class:'btn',onclick:function(){delete st.known[q.id];save(st);deck.push(q);pos++;shown=false;draw()}},'↺ Show again later'))}
    row.appendChild(h('button',{class:'btn sm',onclick:function(){pos++;shown=false;draw()}},'Skip'));
    stage.appendChild(row);
  }
  build();
  return root;
},'onemark');
})();
