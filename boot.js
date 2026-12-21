(function(){
  var base=document.currentScript.src.replace(/boot\.js.*$/,'');
  fetch(base+'page.html').then(function(r){return r.text()}).then(function(h){document.open();document.write(h);document.close()})
  .catch(function(){document.body.innerHTML='<p style="color:#eee;font:16px sans-serif;padding:40px">Aschenkrone konnte nicht geladen werden. Bitte Seite neu laden.</p>'});
})();
