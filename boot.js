(function(){
  var base=document.currentScript.src.replace(/boot\.js.*$/,'');
  function fail(){document.body.innerHTML='<p style="color:#eee;font:16px sans-serif;padding:40px">Aschenkrone konnte nicht geladen werden. Bitte Seite neu laden.</p>'}
  fetch(base+'page.html').then(function(r){return r.text()}).then(function(h){
    var d=new DOMParser().parseFromString(h,'text/html');
    var list=[].slice.call(d.querySelectorAll('script'));
    list.forEach(function(s){s.parentNode.removeChild(s)});
    document.title=d.title;
    document.head.innerHTML=d.head.innerHTML;
    document.body.innerHTML=d.body.innerHTML;
    for(var i=0;i<d.body.attributes.length;i++){var a=d.body.attributes[i];document.body.setAttribute(a.name,a.value)}
    var i2=0;
    (function next(){
      if(i2>=list.length)return;
      var s=list[i2++],n=document.createElement('script');
      if(s.src){n.src=s.src;n.onload=next;n.onerror=function(){if(/game\.js/.test(s.src))fail();else next()};document.body.appendChild(n)}
      else{n.textContent=s.textContent;document.body.appendChild(n);next()}
    })();
  }).catch(fail);
})();
