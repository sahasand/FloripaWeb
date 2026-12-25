/* The live part of a beach page: wind now and in the next days, for this beach and the ones nearby. */
(function () {
  'use strict';
  var H = document.documentElement, l = H.lang.slice(0, 2) === 'en' ? 'en' : 'pt', T = TXT[l], P = PARTES, $ = function (id) { return document.getElementById(id); }, id = H.dataset.praia, cor = getComputedStyle(document.body).getPropertyValue('--cor').trim();
  var ev = function (n, o) { try { window.gtag && gtag('event', n, o); } catch (e) {} };
  var nome = function (d) { return T.ventos[Math.round(d / 45) % 8]; }, cap = function (s) { return s[0].toUpperCase() + s.slice(1); };
  var estado = function (b, d) { var n = TEMPO.ler(ABRIGO.praias[b].v, d.de); return TEMPO.estado(n[0], n[1], d.kmh); };
  var dias, h1 = document.querySelector('h1').textContent, giro = null;
  function mostrar(i) {
    var d = dias[i], s = estado(id, d), v = nome(d.de), k = Math.round(d.kmh), f = TEMPO.frase(s, v, T), seta = $('agora');
    $('vento').textContent = (i ? P.fill(T.dia, { d: TEMPO.dia(d, i, l, T), v: v, k: k }) : P.fill(T.agora, { v: v, V: cap(v), k: k }));
    $('estado').innerHTML = P.guarda(cor, s.nivel) + '<span>' + f + '</span>';
    giro = giro == null ? d.de : giro + ((d.de - giro) % 360 + 540) % 360 - 180; seta.removeAttribute('hidden'); seta.style.transform = 'rotate(' + giro + 'deg)'; seta.firstChild.style.transform = 'scale(' + (.6 + .5 * Math.min(1, d.kmh / 25)).toFixed(2) + ')';
    document.querySelectorAll('#prev button').forEach(function (b, j) { b.setAttribute('aria-pressed', i === j); });
    document.querySelectorAll('#outras li').forEach(function (e) { e.querySelector('.ic').outerHTML = P.guarda(e.querySelector('.ic path + path').getAttribute('fill'), estado(e.dataset.id, d).nivel); });
    if (!i) $('mandar').href = 'https://wa.me/?text=' + encodeURIComponent(h1 + ': ' + f + ' ' + document.querySelector('link[rel=canonical]').href);
  }
  TEMPO.buscar().then(function (r) {
    dias = r.dias;
    $('prev').innerHTML = dias.map(function (d, i) { return '<button type="button" data-i="' + i + '">' + P.guarda(cor, estado(id, d).nivel) + '<b>' + TEMPO.dia(d, i, l, T) + '</b><span>' + nome(d.de) + '</span><span>' + Math.round(d.kmh) + ' km/h</span></button>'; }).join('');
    $('prev').hidden = false; mostrar(0); H.dataset.pronto = 1;
  }).catch(function () { $('vento').textContent = T.pr.falhou; H.dataset.pronto = 'sem-vento'; });
  $('prev').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { mostrar(+b.dataset.i); ev('vento_dia', { dia: +b.dataset.i, item_id: id }); } });
  $('mandar').addEventListener('click', function (e) { ev('mandar', { item_id: id }); if (matchMedia('(pointer: coarse)').matches && navigator.share && location.protocol !== 'file:') { e.preventDefault(); navigator.share({ text: decodeURIComponent(this.href.split('text=')[1]) }).catch(function () {}); } });
})();
