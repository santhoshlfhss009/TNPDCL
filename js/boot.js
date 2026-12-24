/* Loads data + core in order, then runs the page code. Shared by the test-series pages. */
(function(){
'use strict';
var FILES=['data/site_data.js','js/core.js'].concat(["data/qb_1.js", "data/qb_2.js", "data/qb_3.js", "data/qb_4.js", "data/qb_5.js", "data/qb_6.js", "data/qb_7.js", "data/qb_u1_gen.js", "data/qb_basics.js", "data/notes_0.js", "data/qb_u5_gen.js", "data/qb_u5_concept.js", "data/notes_1.js", "data/notes_5.js", "data/qb_u6_gen.js", "data/qb_u6_concept.js", "data/notes_6.js", "data/qb_u4_gen.js", "data/qb_u4_concept.js", "data/notes_4.js", "data/qb_u3_gen.js", "data/qb_u3_concept.js", "data/notes_3.js", "data/qb_u2_gen.js", "data/qb_u2_concept.js", "data/notes_2.js", "data/qb_u7_gen.js", "data/qb_u7_concept.js", "data/notes_7.js", "data/qb_u8_gen.js", "data/qb_u8_concept.js", "data/notes_8.js", "data/qb_u9_gen.js", "data/qb_u9_concept.js", "data/notes_9.js", "data/qb_u10_gen.js", "data/qb_u10_concept.js", "data/notes_10.js", "data/qb_u11_gen.js", "data/qb_u12_gen.js", "data/qb_u13_gen.js", "data/qb_u14_gen.js", "data/qb_u15_gen.js", "data/qb_u16_gen.js", "data/qb_u17_gen.js", "data/notes_12.js", "data/qb_u18_gen.js", "data/notes_18.js", "data/figs.js", "data/deep_0.js", "data/deep_1.js", "data/deep_gs1.js", "data/deep_gs2.js", "data/deep_apt.js", "data/deep_1b.js", "data/deep_5.js", "data/deep_6.js", "data/deep_234.js", "data/deep_78.js", "data/deep_910.js", "data/notes_gs_shim.js"],['js/engine.js','js/ts.js','js/ts-'+(window.TS_PAGE||'home')+'.js']);
var q=[],ready=false,cbs=[];
window.TSBoot={then:function(f){ready?f():cbs.push(f)}};
function done(){ready=true;var l=document.getElementById('boot');if(l)l.style.display='none';cbs.splice(0).forEach(function(f){f()})}
var n=0,total=FILES.length;
function bar(){var b=document.getElementById('bootbar');if(b)b.style.width=Math.round(n/total*100)+'%'}
FILES.forEach(function(f){var s=document.createElement('script');s.src=f;s.async=false;
  s.onload=function(){n++;bar();if(n===total)done()};
  s.onerror=function(){var l=document.getElementById('boot');if(l)l.innerHTML='<p style="padding:24px">Could not load <b>'+f+'</b>. Upload every file (css, data, js folders) and hard-refresh with Ctrl+Shift+R.</p>'};
  document.head.appendChild(s)});
})();
