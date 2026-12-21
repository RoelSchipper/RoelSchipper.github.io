// Laadt foto's van Wikimedia Commons via de Wikipedia-API (alleen vrij gelicentieerde Commons-bestanden)
(function(){
  function strip(h){var d=document.createElement('div');d.innerHTML=h||'';return (d.textContent||'').trim();}
  document.querySelectorAll('figure.wp').forEach(function(fig){
    var t=fig.dataset.wp, lang=fig.dataset.lang||'en';
    fetch('https://'+lang+'.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(t.replace(/ /g,'_')))
    .then(function(r){return r.ok?r.json():null;}).then(function(j){
      if(!j||!j.thumbnail||!j.originalimage) return;
      var orig=j.originalimage.source;
      if(orig.indexOf('/wikipedia/commons/')<0) return;   // alleen Commons
      var file=decodeURIComponent(orig.split('/').pop());
      var src=j.thumbnail.source.replace(/\/\d+px-/,'/1000px-');
      if(j.originalimage.width && j.originalimage.width<=1000) src=orig;
      var img=fig.querySelector('img'); img.src=src; img.loading='lazy';
      img.onload=function(){fig.classList.add('ok');};
      var page='https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(file);
      var cr=fig.querySelector('.credit');
      cr.innerHTML='Foto: <a href="'+page+'">Wikimedia Commons</a>';
      fetch('https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=extmetadata&format=json&origin=*&titles=File:'+encodeURIComponent(file))
      .then(function(r){return r.json();}).then(function(q){
        var p=q.query.pages[Object.keys(q.query.pages)[0]];
        var m=(p.imageinfo&&p.imageinfo[0].extmetadata)||{};
        var who=strip(m.Artist&&m.Artist.value), lic=strip(m.LicenseShortName&&m.LicenseShortName.value);
        cr.innerHTML='Foto: '+(who?who+', ':'')+(lic?lic+', ':'')+'<a href="'+page+'">Wikimedia Commons</a>';
      }).catch(function(){});
    }).catch(function(){});
  });
})();
