(function(){window.NOTES=window.NOTES||{};
Object.keys(window.DEEP||{}).forEach(function(k){
 if(window.NOTES[k])return;var p=k.split('-'),u=+p[0],t=+p[1];
 var U=window.App&&App.unit&&App.unit(u);if(!U)return;
 var name=U.topics[t-1];name=(name&&name.name)||name||('Topic '+t);
 window.NOTES[k]={title:name,intro:'Part B · '+U.name+' — read the lesson in English, Tamil or both (use the language bar), then practise the questions.',points:[],formulas:[],worked:[],traps:[],tamil:''};
});})();
