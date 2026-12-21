/* sidebar drawer for small screens */
(function(){
  var side=document.getElementById('side'),scrim=document.getElementById('scrim'),btn=document.getElementById('menuBtn');
  function set(o){document.body.classList.toggle('drawer',o)}
  if(btn)btn.addEventListener('click',function(){set(!document.body.classList.contains('drawer'))});
  if(scrim)scrim.addEventListener('click',function(){set(false)});
  window.addEventListener('hashchange',function(){set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
})();
