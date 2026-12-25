/* Wind and shelter. Reads the baked relief (mapa.js) and answers one question:
   with wind from this direction, at this speed, is this beach sheltered?
   For each beach it walks 4.2 km upwind over the real terrain and keeps the steepest angle to
   any hill on the way (the "maximum upwind slope" idea used in snow and wind studies). */
window.Vento = (() => {
  'use strict';
  const M = window.MAPA, [S, N, O, L] = M.bbox, w = M.w, h = M.h, KX = M.km[0], KZ = M.km[1], px = KX / w;
  const LAT0 = -27.61, LON0 = -48.485, U0 = (LON0 - O) / (L - O), V0 = (N - LAT0) / (N - S);
  let alt, costa, ilha, agua, areia, urbano;
  const ss = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

  async function carregar() {
    const im = new Image(); im.src = M.img; await im.decode();
    const c = document.createElement('canvas'); c.width = w * 2; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, w * 2, h).data, n = w * h;
    alt = new Float32Array(n); costa = new Float32Array(n); ilha = new Float32Array(n);
    agua = new Float32Array(n); areia = new Float32Array(n); urbano = new Float32Array(n);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      const k = j * w + i, a = (j * w * 2 + i) * 4, b = a + w * 4;
      alt[k] = d[a] / 255; costa[k] = (d[a + 1] - 128) / 127 * 2; ilha[k] = d[a + 2] / 255;
      areia[k] = d[b] / 255; agua[k] = (d[b + 1] - 128) / 127 * .8; urbano[k] = d[b + 2] / 255;
    }
    // the file stores height in 8 bits; a light blur hides the steps
    for (let r = 0; r < 2; r++) {
      const s = alt.slice();
      for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
        const k = j * w + i;
        alt[k] = (s[k] * 4 + (s[k - 1] + s[k + 1] + s[k - w] + s[k + w]) * 2 + s[k - w - 1] + s[k - w + 1] + s[k + w - 1] + s[k + w + 1]) / 16;
      }
    }
    for (let k = 0; k < n; k++) alt[k] *= alt[k]; // now in km
    return { w, h, KX, KZ, U0, V0, alt, costa, ilha, agua, areia, urbano };
  }
  // world: 1 unit = 1 km, x to the east, z to the south
  const mundo = (lat, lng) => [((lng - O) / (L - O) - U0) * KX, ((N - lat) / (N - S) - V0) * KZ];
  function ler(a, x, z) {
    let i = (x / KX + U0) * w - .5, j = (z / KZ + V0) * h - .5;
    i = Math.min(w - 1.001, Math.max(0, i)); j = Math.min(h - 1.001, Math.max(0, j));
    const i0 = i | 0, j0 = j | 0, f = i - i0, g = j - j0, k = j0 * w + i0;
    return (a[k] * (1 - f) + a[k + 1] * f) * (1 - g) + (a[k + w] * (1 - f) + a[k + w + 1] * f) * g;
  }
  const altura = (x, z) => ler(alt, x, z), dist = (x, z) => ler(costa, x, z);
  // put a point exactly on the shoreline and find which way the beach looks
  // (lago: true for the lagoons, which have their own shoreline)
  function praia(lat, lng, lago) {
    let [x, z] = mundo(lat, lng); const e = .22, dist = (x, z) => ler(lago ? agua : costa, x, z) * (lago ? -1 : 1);
    for (let i = 0; i < 80; i++) {
      const v = dist(x, z) - .03; if (Math.abs(v) < .008) break;
      const a = dist(x + e, z) - dist(x - e, z), b = dist(x, z + e) - dist(x, z - e), n = Math.hypot(a, b) + 1e-6;
      x -= a / n * v * .6; z -= b / n * v * .6;
    }
    let a = 0, b = 0;
    for (let k = 0; k < 24; k++) { const t = k / 24 * 6.2832, r = .7; const v = dist(x + Math.cos(t) * r, z + Math.sin(t) * r); a += Math.cos(t) * v; b += Math.sin(t) * v; }
    return { x, z, olha: (Math.atan2(-a, b) * 180 / Math.PI + 360) % 360 };
  }
  function medir(p, de) {
    const r = de * Math.PI / 180, ux = Math.sin(r), uz = -Math.cos(r); let ang = 0, terra = 0, n = 0;
    for (let d = .12; d < 4.2; d += .06) {
      const x = p.x + ux * d, z = p.z + uz * d;
      ang = Math.max(ang, Math.atan2(altura(x, z) - .003, d) * 57.2958);
      if (d < 1.6) { n++; if (dist(x, z) > .02 && ler(agua, x, z) < 0) terra++; }
    }
    return [ang, terra / n];
  }
  function estado(p, de, kmh) {
    let a = 0, t = 0; for (const o of [-12, 0, 12]) { const m = medir(p, de + o); a += m[0] / 3; t += m[1] / 3; }
    const morro = ss(2.5, 7, a), terra = ss(.45, .8, t), sente = kmh * (1 - .7 * Math.max(morro, terra * .5));
    const nivel = sente <= 14.5 ? 2 : sente <= 20.5 ? 1 : 0;
    return { nivel, sente, aberto: 1 - ss(12.5, 23, sente), tipo: kmh < 9 ? 'fraco' : morro > .5 ? 'morro' : terra > .5 ? 'terra' : 'mar' };
  }
  return { carregar, mundo, altura, dist, praia, estado, ss };
})();
