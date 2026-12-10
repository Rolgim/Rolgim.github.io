/* Parcours pédagogique (frise et fiches) : langue, thème et en-tête communs à toutes les pages de parcours/.
   Langue : #fr / #en dans le lien, puis choix mémorisé (même clé que la page d'accueil), sinon anglais.
   Le texte des deux langues est dans la page : les blocs [data-l="fr"] et [data-l="en"] ; parcours.css cache l'autre langue.
   Titre et description de la page : attributs data-title-fr, data-title-en, data-desc-fr, data-desc-en de <body>.
   Liens vers les sites et entre pages : attribut data-href avec {l} (remplacé par la langue) ; ex. https://rolgim.github.io/Launchers/#{l}-saturnv.
   Événement « parcours:lang » envoyé à chaque changement de langue (la frise s'y redessine). */
(function(){
  var d = document.documentElement, b = document.body, L = d.lang === 'fr' ? 'fr' : 'en';
  var A = {
    en:{ lang:['FR', 'Lire en français', 'fr'], dark:'Dark theme', light:'Light theme', home:'Views from space: home page' },
    fr:{ lang:['EN', 'Read in English', 'en'], dark:'Thème sombre', light:'Thème clair', home:'Regards depuis l’espace : page d’accueil' }
  };
  function dark(){ var a = d.getAttribute('data-theme'); return a ? a === 'dark' : !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches); }
  function apply(){
    var a = A[L];
    d.lang = L;
    document.title = b.getAttribute('data-title-' + L) || document.title;
    var m = document.querySelector('meta[name="description"]'); if (m && b.getAttribute('data-desc-' + L)) m.setAttribute('content', b.getAttribute('data-desc-' + L));
    var ls = document.querySelectorAll('[data-href]');
    for (var i = 0; i < ls.length; i++) ls[i].href = ls[i].getAttribute('data-href').replace(/\{l\}/g, L);
    var bl = document.getElementById('b-lang'); bl.textContent = a.lang[0]; bl.setAttribute('aria-label', a.lang[1]); bl.lang = a.lang[2];
    document.getElementById('b-theme').setAttribute('aria-label', dark() ? a.light : a.dark);
    var mk = document.querySelector('.mark'); if (mk) mk.setAttribute('aria-label', a.home);
    var ev; try { ev = new CustomEvent('parcours:lang', { detail:L }); } catch(e){ ev = document.createEvent('CustomEvent'); ev.initCustomEvent('parcours:lang', false, false, L); }
    document.dispatchEvent(ev);
  }
  document.getElementById('b-lang').addEventListener('click', function(){
    L = L === 'fr' ? 'en' : 'fr';
    try { localStorage.setItem('home-lang', L); } catch(e){}
    history.replaceState(null, '', '#' + L);
    apply();
  });
  document.getElementById('b-theme').addEventListener('click', function(){
    var t = dark() ? 'light' : 'dark';
    d.setAttribute('data-theme', t);
    try { localStorage.setItem('home-theme', t); } catch(e){}
    apply();
  });
  var pr = document.getElementById('b-print'); if (pr) pr.addEventListener('click', function(){ window.print(); });
  window.addEventListener('hashchange', function(){ var m = /^#(en|fr)\b/.exec(location.hash); if (m && m[1] !== L){ L = m[1]; apply(); } });
  window.PARCOURS = { lang:function(){ return L; } };
  apply();
})();
