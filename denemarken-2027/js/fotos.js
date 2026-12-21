// Laadt vrij gelicentieerde foto's van Wikimedia Commons, met maker en licentie
(function(){
  function strip(h){var d=new DOMParser().parseFromString(h||'','text/html');return (d.body.textContent||'').replace(/\s+/g,' ').trim();}
  document.querySelectorAll('section.fotos').forEach(function(s){s.classList.add('wait');});
  var figs=[].slice.call(document.querySelectorAll('figure.wp'));
  function show(fig, ii){
    var img=fig.querySelector('img'), m=ii.extmetadata||{}, tried=false;
    img.onload=function(){fig.classList.add('ok');var s=fig.closest('section.fotos');if(s)s.classList.remove('wait');};
    img.onerror=function(){if(!tried){tried=true;img.src=ii.url;}};
    img.src=ii.thumburl||ii.url;
    var who=strip(m.Artist&&m.Artist.value).slice(0,80), lic=strip(m.LicenseShortName&&m.LicenseShortName.value), cr=fig.querySelector('.credit');
    cr.textContent='Foto: '+(who?who+', ':'')+(lic?lic+', ':'');
    var a=document.createElement('a'); a.href=ii.descriptionurl; a.textContent='Wikimedia Commons'; cr.appendChild(a);
  }
  function load(part, retry){
    var names=part.map(function(f){return 'File:'+f.dataset.file;}).filter(function(x,i,l){return l.indexOf(x)===i;});
    fetch('https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url%7Cextmetadata&iiextmetadatafilter=Artist%7CLicenseShortName&iiurlwidth=960&format=json&formatversion=2&origin=*&titles='+encodeURIComponent(names.join('|')))
    .then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(q){
      var by={}; q.query.pages.forEach(function(p){if(p.imageinfo)by[p.title]=p.imageinfo[0];});
      part.forEach(function(f){var ii=by['File:'+f.dataset.file]; if(ii)show(f,ii);});
    }).catch(function(){if(retry)setTimeout(function(){load(part,false);},3000);});
  }
  for(var i=0;i<figs.length;i+=40)load(figs.slice(i,i+40),true);
})();
