/* Small pieces of HTML used twice: by tools/gerar.js when it writes the pages, and by app.js in the browser. */
var PARTES = (function () {
  'use strict';
  var CORES = ['#FF4A2B', '#1457D9', '#FFC21A', '#FF4FA0', '#0E9F6E', '#8B3FE0'];
  var fill = function (s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o && o[k] != null ? o[k] : ''; }); };
  // umbrella seen from the side: open, half open, folded
  function guarda(cor, nivel) {
    var c = [
      '<path d="M16 4c-2.6 5-3.4 12-2.6 18h5.2C19.4 16 18.600 9 16 4z" fill="' + cor + '"/><path d="M16 4c-.8 5-1 12-.8 18h1.600C17 16 16.800 9 16 4z" fill="#fff"/>',
      '<path d="M16 4C9.500 6 6.500 12.500 6 18.500c3-1.200 4.500-1 6.600.4 2.200-1.300 4.600-1.300 6.800 0 2.100-1.400 3.600-1.600 6.600-.4C25.500 12.500 22.500 6 16 4z" fill="' + cor + '"/><path d="M16 4c-2.600 3.500-3.500 9-3.400 14.900 2.200-1.300 4.600-1.300 6.800 0C19.500 13 18.600 7.500 16 4z" fill="#fff"/>',
      '<path d="M16 4C8 4 2.200 9.500 1.500 16.500c2.700-1.500 5.800-1.500 8.500 0 3.800-1.700 8.200-1.700 12 0 2.700-1.500 5.800-1.500 8.500 0C29.800 9.500 24 4 16 4z" fill="' + cor + '"/><path d="M16 4c-3.500 2.500-5.600 7.300-6 12.500 3.800-1.700 8.200-1.700 12 0C21.600 11.300 19.500 6.500 16 4z" fill="#fff"/>'][nivel];
    return '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.500V30" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/>' + c + '</svg>';
  }
  function casa(cor) { return '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 15h24v13H4z" fill="' + cor + '"/><path d="M1.500 16 7 6h18l5.500 10z" fill="#E1532F"/><path d="M7 19h4.500v5H7zM20.500 19H25v5h-4.500zM13.800 19h4.400v9h-4.400z" fill="#FFE07A"/></svg>'; }
  function luz(visto) { var c = visto ? '#FF5CA8' : '#F4FF9A'; return '<svg class="ic" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="' + c + '" opacity=".28"/><circle cx="16" cy="16" r="8.500" fill="' + c + '" opacity=".5"/><circle cx="16" cy="16" r="4.500" fill="#fff"/></svg>'; }
  var nome = function (x, l) { return typeof x === 'string' ? x : x[l]; };
  var PARAM = { praia: 'praia', ficar: 'bairro', segredo: 'segredo' };
  // each beach has its own page, next to the main ones of its language
  var pagina = function (id, l) { return (l === 'en' ? 'beaches/' : 'praias/') + id + '.html'; };
  function linha(modo, it, l, base) {
    var ic = modo === 'praia' ? guarda(it.cor, 2) : casa(it.cor), href = modo === 'praia' ? pagina(it.id, l) : (base || '') + '?' + PARAM[modo] + '=' + it.id;
    return '<li data-id="' + it.id + '"><a href="' + href + '">' + ic + '<span class="ln"><strong>' + nome(it.name, l) + '</strong> <span class="reg">' + nome(it.region, l) + '</span></span><span class="ld">' + it.description[l] + '</span></a></li>';
  }
  function historia(it, l, T) {
    return '<details data-id="' + it.id + '" id="s-' + it.id + '"><summary>' + luz(false) + '<span>' + nome(it.name, l) + ' <span class="apelido">' + nome(it.nickname, l) + '</span></span></summary><div class="hist"><p>' + it.description[l] + '</p><p class="seg">' + it.theSecret[l] + '</p>' + (it.warning && it.warning[l] ? '<p class="at"><strong>' + T.f.atencao + ':</strong> ' + it.warning[l] + '</p>' : '') + '</div></details>';
  }
  return { CORES: CORES, fill: fill, guarda: guarda, casa: casa, luz: luz, nome: nome, linha: linha, historia: historia, pagina: pagina, PARAM: PARAM };
})();
if (typeof module !== 'undefined') module.exports = PARTES;
