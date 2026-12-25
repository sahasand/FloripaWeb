/* Live wind and the shelter rule, shared by the island (app.js, vento.js) and the beach pages (praia.js). */
var TEMPO = (function () {
  'use strict';
  // morro: how much hills block this wind (0 to 1). terra: how much land it crosses (0 to 1).
  function estado(morro, terra, kmh) {
    var sente = kmh * (1 - .7 * Math.max(morro, terra * .5));
    return { nivel: sente <= 14.5 ? 2 : sente <= 20.5 ? 1 : 0, sente: sente, tipo: kmh < 9 ? 'fraco' : morro > .5 ? 'morro' : terra > .5 ? 'terra' : 'mar' };
  }
  // reads a beach from abrigo.js at any direction
  function ler(v, de) {
    var p = ((de % 360) + 360) % 360 / 5, i = Math.floor(p), f = p - i, q = function (k, o) { return +v.substr((k % 72) * 4 + o, 2) / 99; };
    return [q(i, 0) * (1 - f) + q(i + 1, 0) * f, q(i, 2) * (1 - f) + q(i + 1, 2) * f];
  }
  function frase(s, vento, T) {
    var t = s.tipo === 'fraco' ? T.st.fraco : s.tipo === 'morro' ? T.st.morro : T.st[s.tipo + s.nivel];
    return t.replace('{v}', vento);
  }
  function pega(u) {
    var a = new AbortController(), t = setTimeout(function () { a.abort(); }, 7000);
    return fetch(u, { signal: a.signal }).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).finally(function () { clearTimeout(t); });
  }
  // now plus the next four days (10 am to 4 pm), kept for ten minutes
  async function buscar() {
    var d = null; try { d = JSON.parse(sessionStorage.getItem('floripa-vento')); } catch (e) {}
    if (d && Date.now() - d.t <= 6e5) return d;
    var r = await Promise.all([pega('https://api.open-meteo.com/v1/forecast?latitude=-27.6&longitude=-48.46&current=temperature_2m,wind_speed_10m,wind_direction_10m&hourly=wind_speed_10m,wind_direction_10m&timezone=America%2FSao_Paulo&forecast_days=5'),
      pega('https://marine-api.open-meteo.com/v1/marine?latitude=-27.6&longitude=-48.35&current=wave_height&timezone=America%2FSao_Paulo').catch(function () { return null; })]), a = r[0], m = r[1];
    var dias = [{ de: a.current.wind_direction_10m, kmh: a.current.wind_speed_10m }], por = {};
    a.hourly.time.forEach(function (t, i) { var p = t.split('T'), h = +p[1].slice(0, 2); if (h >= 10 && h <= 16) (por[p[0]] = por[p[0]] || []).push([a.hourly.wind_direction_10m[i], a.hourly.wind_speed_10m[i]]); });
    var hoje = a.current.time.split('T')[0];
    Object.keys(por).sort().filter(function (k) { return k > hoje; }).slice(0, 4).forEach(function (k) {
      var x = 0, y = 0, s = 0; por[k].forEach(function (g) { x += Math.sin(g[0] * Math.PI / 180) * g[1]; y += Math.cos(g[0] * Math.PI / 180) * g[1]; s += g[1]; });
      dias.push({ data: k, de: (Math.atan2(x, y) * 180 / Math.PI + 360) % 360, kmh: s / por[k].length });
    });
    d = { t: Date.now(), dias: dias, ar: a.current.temperature_2m, onda: m && m.current.wave_height };
    try { sessionStorage.setItem('floripa-vento', JSON.stringify(d)); } catch (e) {}
    return d;
  }
  function dia(d, i, l, T) { if (i < 2) return i ? T.amanha : T.hoje; var s = new Date(d.data + 'T12:00').toLocaleDateString(l === 'pt' ? 'pt-BR' : 'en-US', { weekday: 'long' }).replace('-feira', ''); return s[0].toUpperCase() + s.slice(1); }
  return { estado: estado, ler: ler, frase: frase, buscar: buscar, dia: dia };
})();
if (typeof module !== 'undefined') module.exports = TEMPO;
