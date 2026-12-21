// Laadt vrij gelicentieerde foto's van Wikimedia Commons, met maker en licentie
(function(){
  function strip(h){var d=document.createElement('div');d.innerHTML=h||'';return (d.textContent||'').trim();}
  function clean(u){return (u||'').split('?')[0];}
  function sec(fig){return fig.closest('section.fotos');}
  document.querySelectorAll('section.fotos').forEach(function(s){s.classList.add('wait');});
  function show(fig, src, file, fallback){
    var img=fig.querySelector('img');
    img.onload=function(){fig.classList.add('ok');var s=sec(fig);if(s){s.classList.remove('wait');}};
    img.onerror=function(){if(fallback&&img.src!==fallback){img.src=fallback;}};
    img.src=src;
    var page='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file);
    var cr=fig.querySelector('.credit');
    cr.innerHTML='Foto: <a href="'+page+'">Wikimedia Commons</a>';
    return function(m){
      var who=strip(m.Artist&&m.Artist.value), lic=strip(m.LicenseShortName&&m.LicenseShortName.value);
      cr.innerHTML='Foto: '+(who?who+', ':'')+(lic?lic+', ':'')+'<a href="'+page+'">Wikimedia Commons</a>';
    };
  }
  function commons(file, width){
    return fetch('https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth='+width+'&format=json&origin=*&titles=File:'+encodeURIComponent(file))
      .then(function(r){return r.json();}).then(function(q){
        var p=q.query.pages[Object.keys(q.query.pages)[0]]; return p.imageinfo?p.imageinfo[0]:null;});
  }
  document.querySelectorAll('figure.wp').forEach(function(fig){
    var f=fig.dataset.file;
    if(f){
      commons(f,960).then(function(ii){
        if(!ii) return;
        var lic=ii.extmetadata||{};
        show(fig, ii.thumburl||ii.url, f, ii.url)(lic);
      }).catch(function(){});
      return;
    }
    var t=fig.dataset.wp, lang=fig.dataset.lang||'en';
    fetch('https://'+lang+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t.replace(/ /g,'_')))
    .then(function(r){return r.ok?r.json():null;}).then(function(j){
      if(!j||!j.thumbnail||!j.originalimage) return;
      var orig=clean(j.originalimage.source), thumb=clean(j.thumbnail.source);
      if(orig.indexOf('/wikipedia/commons/')<0) return;   // alleen Commons
      var parts=orig.split('/'); var file=decodeURIComponent(orig.indexOf('/thumb/')>=0?parts[parts.length-2]:parts[parts.length-1]);
      var big=thumb.replace(/\/\d+px-/,'/960px-');
      if(j.originalimage.width && j.originalimage.width<=960) big=orig;
      var upd=show(fig, big, file, thumb);
      commons(file,330).then(function(ii){ if(ii) upd(ii.extmetadata||{}); }).catch(function(){});
    }).catch(function(){});
  });
})();
