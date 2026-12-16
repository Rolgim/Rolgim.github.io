/* Drapeaux des pays et des agences de la frise, dessinés ici en SVG simplifié (3:2, affichés en petit).
   Les drapeaux nationaux et celui de l'Europe sont dans le domaine public ; ces dessins sont propres au site.
   Correspondance agence → pays : AGENCY ; URSS et Russie se départagent par les dates (26 décembre 1991). */
(function(){
  var NAMES = {
    us:['États-Unis', 'United States'], eu:['Europe', 'Europe'], fr:['France', 'France'], it:['Italie', 'Italy'], de:['Allemagne', 'Germany'],
    jp:['Japon', 'Japan'], in:['Inde', 'India'], kr:['Corée du Sud', 'South Korea'], ca:['Canada', 'Canada'], cn:['Chine', 'China'],
    ru:['Russie', 'Russia'], su:['URSS', 'USSR'], gb:['Royaume-Uni', 'United Kingdom']
  };
  /* clés d'agence de data/timeline.json → pays ; l'ESA et EUMETSAT portent le drapeau de l'Europe */
  var AGENCY = { NASA:'us', NOAA:'us', USGS:'us', usaf:'us', SpaceX:'us', Boeing:'us', ULA:'us', ESA:'eu', EUMETSAT:'eu', CNES:'fr', Arianespace:'fr',
    ASI:'it', DLR:'de', JAXA:'jp', ISRO:'in', KARI:'kr', CSA:'ca', china:'cn', UKSA:'gb' };
  var END_SU = '1991-12-26';

  function star(cx, cy, r, rot){
    var p = [];
    for (var k = 0; k < 10; k++){ var a = (rot || 0) - Math.PI / 2 + k * Math.PI / 5, q = k % 2 ? r * .382 : r; p.push((cx + q * Math.cos(a)).toFixed(2) + ',' + (cy + q * Math.sin(a)).toFixed(2)); }
    return '<polygon points="' + p.join(' ') + '"/>';
  }
  function h3(a, b, c){ return '<rect width="30" height="20" fill="' + c + '"/><rect width="30" height="13.34" fill="' + b + '"/><rect width="30" height="6.67" fill="' + a + '"/>'; }
  function v3(a, b, c){ return '<rect width="30" height="20" fill="' + b + '"/><rect width="10" height="20" fill="' + a + '"/><rect x="20" width="10" height="20" fill="' + c + '"/>'; }
  var ART = {
    fr:function(){ return v3('#0055A4', '#fff', '#EF4135'); },
    it:function(){ return v3('#009246', '#fff', '#CE2B37'); },
    de:function(){ return h3('#000', '#DD0000', '#FFCE00'); },
    ru:function(){ return h3('#fff', '#0039A6', '#D52B1E'); },
    jp:function(){ return '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>'; },
    in:function(){ return h3('#FF9933', '#fff', '#138808') + '<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".8"/><circle cx="15" cy="10" r=".7" fill="#000080"/>'; },
    us:function(){
      var s = '<rect width="30" height="20" fill="#fff"/>';
      for (var k = 0; k < 13; k += 2) s += '<rect y="' + (k * 20 / 13).toFixed(2) + '" width="30" height="' + (20 / 13).toFixed(2) + '" fill="#B22234"/>';
      s += '<rect width="12" height="10.77" fill="#3C3B6E"/><g fill="#fff">';
      for (var r = 0; r < 5; r++) for (var c = 0; c < 6; c++) s += '<circle cx="' + (1 + c * 2) + '" cy="' + (1.1 + r * 2.15).toFixed(2) + '" r=".42"/>';
      return s + '</g>';
    },
    eu:function(){
      var s = '<rect width="30" height="20" fill="#003399"/><g fill="#FFCC00">';
      for (var k = 0; k < 12; k++){ var a = k * Math.PI / 6; s += star(15 + 6 * Math.sin(a), 10 - 6 * Math.cos(a), 1.1); }
      return s + '</g>';
    },
    cn:function(){
      var s = '<rect width="30" height="20" fill="#EE1C25"/><g fill="#FFFF00">' + star(5, 5, 3);
      [[10, 2], [12, 4], [12, 7], [10, 9]].forEach(function(p){ s += star(p[0], p[1], 1, Math.atan2(p[1] - 5, p[0] - 5) + Math.PI / 2); });
      return s + '</g>';
    },
    su:function(){
      return '<rect width="30" height="20" fill="#CC0000"/><g fill="#FFD700">' + star(6, 2.2, 1.1) + '</g>' +
        '<g fill="none" stroke="#FFD700" stroke-width="1" stroke-linecap="round"><path d="M4.4,4.6 A3,3 0 1 0 8.6,6.2"/><path d="M3.6,9.6 L7.8,5.4 M6.8,4.4 L8.8,6.4"/></g>';
    },
    ca:function(){
      var L = [[0,-6.2],[1.1,-4],[2.3,-4.6],[1.9,-1.5],[3.7,-3.1],[4.2,-2],[6,-2.4],[5.3,0],[6,.5],[3.1,2.9],[3.5,4],[.4,3.6],[.4,6.2]];
      var pts = L.concat(L.slice().reverse().map(function(p){ return [-p[0], p[1]]; }));
      return '<rect width="30" height="20" fill="#fff"/><rect width="7.5" height="20" fill="#D52B1E"/><rect x="22.5" width="7.5" height="20" fill="#D52B1E"/>' +
        '<polygon fill="#D52B1E" points="' + pts.map(function(p){ return (15 + p[0] * .78).toFixed(2) + ',' + (10 + p[1] * .78).toFixed(2); }).join(' ') + '"/>';
    },
    kr:function(){
      var bars = '<rect x="2.6" y="8.3" width=".75" height="3.4"/><rect x="3.75" y="8.3" width=".75" height="3.4"/><rect x="4.9" y="8.3" width=".75" height="3.4"/>';
      return '<rect width="30" height="20" fill="#fff"/><g transform="rotate(33.7 15 10)"><circle cx="15" cy="10" r="5" fill="#003478"/>' +
        '<path d="M10,10 A5,5 0 0 1 20,10 Z" fill="#C60C30"/><circle cx="12.5" cy="10" r="2.5" fill="#C60C30"/><circle cx="17.5" cy="10" r="2.5" fill="#003478"/></g>' +
        '<g fill="#000">' + [33.7, 213.7, -33.7, 146.3].map(function(a){ return '<g transform="rotate(' + a + ' 15 10)">' + bars + '</g>'; }).join('') + '</g>';
    },
    gb:function(){
      return '<rect width="30" height="20" fill="#012169"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#fff" stroke-width="4"/><path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" stroke-width="1.4"/>' +
        '<path d="M15,0 V20 M0,10 H30" stroke="#fff" stroke-width="6"/><path d="M15,0 V20 M0,10 H30" stroke="#C8102E" stroke-width="3.4"/>';
    }
  };
  var cache = {};
  function svg(code){
    if (!ART[code]) return '';
    return cache[code] || (cache[code] = '<svg class="fl" viewBox="0 0 30 20" width="18" height="12" aria-hidden="true" focusable="false" data-c="' + code + '">' + ART[code]() + '</svg>');
  }
  /* pays d'un élément de la frise, dans l'ordre de ses agences, sans doublon */
  function of(item){
    var out = [];
    function add(c){ if (c && out.indexOf(c) < 0) out.push(c); }
    (item.agencies || []).forEach(function(a){
      if (a === 'russia'){ if (item.start < END_SU) add('su'); if (!item.end || String(item.end) >= END_SU.slice(0, String(item.end).length)) add('ru'); }
      else add(AGENCY[a]);
    });
    return out;
  }
  function name(code, lang){ var n = NAMES[code]; return n ? n[lang === 'fr' ? 0 : 1] : code; }
  window.FLAGS = { svg:svg, of:of, name:name, codes:Object.keys(ART) };
})();
