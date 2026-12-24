/* Cloud sync card (shown in Settings only when the Render backend is present) */
(function(){
  var S=App.state,KEY='sync.v1',cfg={pin:'',auto:false,last:0};
  try{cfg=Object.assign(cfg,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(cfg))}catch(e){}}
  var avail=null;
  function health(){return avail||(avail=fetch('api/health',{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){return j&&j.ok&&j.sync?j:null}).catch(function(){return null}))}
  function api(method,body){return fetch('api/state',{method:method,headers:{'x-sync-pin':cfg.pin,'content-type':'application/json'},body:body?JSON.stringify(body):undefined}).then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||('HTTP '+r.status));return j})})}
  function push(){return api('PUT',{state:App.exportData()}).then(function(j){cfg.last=j.updatedAt;save();return j})}
  function pull(){return api('GET').then(function(j){if(!j.state)throw new Error('Nothing saved in the cloud yet');App.importData(j.state);cfg.last=j.updatedAt;save();return j})}
  /* auto-push after local saves */
  var tm=null,orig=App.saveNow;
  App.saveNow=function(){orig.apply(this,arguments);if(cfg.auto&&cfg.pin){clearTimeout(tm);tm=setTimeout(function(){push().catch(function(){})},4000)}};
  /* on start: offer newer cloud progress */
  health().then(function(h){if(!h||!cfg.auto||!cfg.pin)return;return api('GET').then(function(j){if(j.state&&j.updatedAt>cfg.last+1000&&confirm('Your cloud copy is newer than this device. Load the cloud progress?')){App.importData(j.state);cfg.last=j.updatedAt;save();location.reload()}})}).catch(function(){});
  function card(){
    var h=App.h||window.h;
    var box=document.createElement('section');box.className='card';box.id='synccard';
    box.innerHTML='<h3>☁️ Cloud sync (Render server)</h3><p class="muted">Keeps your progress safe and the same on phone and laptop. Type the <b>SYNC_PIN</b> you set in Render.</p>'+
      '<div class="form"><label>Sync PIN<input class="inp" type="password" id="syncpin" autocomplete="off"></label>'+
      '<label class="chk"><input type="checkbox" id="syncauto"> Save to cloud automatically after changes</label>'+
      '<div class="row"><button class="btn primary" id="syncpush">Save to cloud</button><button class="btn" id="syncpull">Load from cloud</button></div><p class="small muted" id="syncmsg"></p></div>';
    var pin=box.querySelector('#syncpin'),auto=box.querySelector('#syncauto'),msg=box.querySelector('#syncmsg');
    pin.value=cfg.pin;auto.checked=!!cfg.auto;
    function say(t,bad){msg.textContent=t;msg.style.color=bad?'var(--bad)':'var(--ok)'}
    pin.onchange=function(){cfg.pin=pin.value;save()};auto.onchange=function(){cfg.auto=auto.checked;cfg.pin=pin.value;save()};
    box.querySelector('#syncpush').onclick=function(){cfg.pin=pin.value;save();say('Saving…');push().then(function(){say('Saved to cloud ✓')}).catch(function(e){say(e.message,1)})};
    box.querySelector('#syncpull').onclick=function(){cfg.pin=pin.value;save();if(!confirm('Replace the progress on this device with the cloud copy?'))return;pull().then(function(){say('Loaded ✓ reloading…');setTimeout(function(){location.reload()},600)}).catch(function(e){say(e.message,1)})};
    return box;
  }
  function inject(){
    if((location.hash||'').split('?')[0]!=='#/settings')return;
    health().then(function(h){if(!h||document.getElementById('synccard'))return;var app=document.getElementById('app');if(app&&(location.hash.split('?')[0]==='#/settings'))app.insertBefore(card(),app.children[2]||null)});
  }
  window.addEventListener('hashchange',function(){setTimeout(inject,30)});
  setTimeout(inject,200);
})();
