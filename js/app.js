/* The page around the island: live wind, questions, details, list. Texts are in textos.js, data in beaches/neighborhoods/gems.js. */
(() => {
  'use strict';
  const H = document.documentElement, l = H.lang.startsWith('en') ? 'en' : 'pt', T = TXT[l], P = PARTES, $ = id => document.getElementById(id), palco = $('palco'), painel = $('painel'), pe = $('pe'), nomes = $('nomes');
  const f = (s, o) => P.fill(s, o), nm = x => P.nome(x.name, l), cap = s => s[0].toUpperCase() + s.slice(1), esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const D = { praia: beaches, ficar: neighborhoods, segredo: gems }, NAV = { praia: 'index.html', ficar: 'where-to-stay.html', segredo: 'hidden-gems.html' };
  const IMA = 'https://balneabilidade.ima.sc.gov.br/', LAGOS = ['lagoa-da-conceicao', 'costa-da-lagoa', 'lagoa-do-peri'];
  const parado = matchMedia('(prefers-reduced-motion: reduce)').matches, toque = matchMedia('(pointer: coarse)').matches, estreito = () => innerWidth <= 760;
  const ev = (n, o) => { try { window.gtag && gtag('event', n, o); } catch (e) {} };
  const guardar = { ler: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, por: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
  D.praia.forEach((b, i) => { b.cor = P.CORES[i % 6]; b.grupo = 'praia'; b.ll = LUGARES.praias[b.id]; });
  D.ficar.forEach((b, i) => { b.cor = P.CORES[i % 6]; b.grupo = 'ficar'; b.ll = LUGARES.bairros[b.id]; });
  D.segredo.forEach(b => { b.cor = '#EFFF8A'; b.grupo = 'segredo'; b.ll = b.coords; });
  const S = { modo: H.dataset.modo, tela: null, item: null, passo: 0, resp: {}, filtro: null, dia: 0, de: 45, kmh: 18, fonte: 'nada', vivo: null, vistos: new Set(guardar.ler('floripa-vistos', [])), sobre: null };
  let I = null, grade = null, volta = null;
  D.segredo.forEach(b => { b.visto = S.vistos.has(b.id); });

  /* wind */
  const ventoNome = d => T.ventos[Math.round(d / 45) % 8];
  function medirTodas() { if (grade) for (const b of D.praia) b.st = Vento.estado(b, S.de, S.kmh); }
  function frase(b) { const s = b.st, v = ventoNome(S.de); if (!s) return ''; if (s.tipo === 'fraco') return T.st.fraco; if (s.tipo === 'morro') return f(T.st.morro, { v }); return f(T.st[s.tipo + s.nivel], { v }); }
  function porVento(de, kmh, fonte, leve) {
    S.de = ((de % 360) + 360) % 360; S.kmh = kmh; S.fonte = fonte; medirTodas(); if (I) I.vento(S.de, S.kmh); aplicar(); desenharPe(); clearTimeout(porVento.t);
    porVento.t = setTimeout(() => { if (S.modo === 'praia') desenharLista(); if (S.tela === 'item' && S.modo === 'praia') { const e = painel.querySelector('.estado'); if (e) e.innerHTML = estadoHtml(S.item); } }, leve ? 260 : 0);
  }
  async function vivo() {
    const pega = u => { const a = new AbortController(), t = setTimeout(() => a.abort(), 7000); return fetch(u, { signal: a.signal }).then(r => r.ok ? r.json() : Promise.reject()).finally(() => clearTimeout(t)); };
    try {
      let d = null; try { d = JSON.parse(sessionStorage.getItem('floripa-vento')); } catch (e) {}
      if (!d || Date.now() - d.t > 6e5) {
        const [a, m] = await Promise.all([pega('https://api.open-meteo.com/v1/forecast?latitude=-27.6&longitude=-48.46&current=temperature_2m,wind_speed_10m,wind_direction_10m&hourly=wind_speed_10m,wind_direction_10m&timezone=America%2FSao_Paulo&forecast_days=5'),
          pega('https://marine-api.open-meteo.com/v1/marine?latitude=-27.6&longitude=-48.35&current=wave_height&timezone=America%2FSao_Paulo').catch(() => null)]);
        const dias = [{ de: a.current.wind_direction_10m, kmh: a.current.wind_speed_10m }], por = {};
        a.hourly.time.forEach((t, i) => { const [dia, h] = t.split('T'), hr = +h.slice(0, 2); if (hr >= 10 && hr <= 16) (por[dia] = por[dia] || []).push([a.hourly.wind_direction_10m[i], a.hourly.wind_speed_10m[i]]); });
        const hoje = a.current.time.split('T')[0];
        Object.keys(por).sort().filter(k => k > hoje).slice(0, 4).forEach(k => { let x = 0, y = 0, s = 0; for (const [g, v] of por[k]) { x += Math.sin(g * Math.PI / 180) * v; y += Math.cos(g * Math.PI / 180) * v; s += v; } dias.push({ data: k, de: (Math.atan2(x, y) * 180 / Math.PI + 360) % 360, kmh: s / por[k].length }); });
        d = { t: Date.now(), dias, ar: a.current.temperature_2m, onda: m && m.current.wave_height };
        try { sessionStorage.setItem('floripa-vento', JSON.stringify(d)); } catch (e) {}
      }
      S.vivo = d; if (S.fonte === 'nada') porVento(d.dias[0].de, d.dias[0].kmh, 'vivo'); else desenharPe();
    } catch (e) { if (S.fonte === 'nada') { S.fonte = 'falhou'; desenharPe(); } }
  }
  const diaNome = (d, i) => i === 0 ? T.hoje : i === 1 ? T.amanha : cap(new Date(d.data + 'T12:00').toLocaleDateString(l === 'pt' ? 'pt-BR' : 'en-US', { weekday: 'long' }).replace('-feira', ''));

  /* who matches the answers */
  const SEM_BANHO = ['ribeirao-da-ilha', 'santo-antonio-de-lisboa', 'lagoa-da-conceicao']; // calm water, but people go there to eat and look, not to swim
  const COMBINA = {
    praia: {
      vibe: (b, v) => ({ surf: b.vibe === 'surf' || b.waves >= 4, family: b.family, relaxation: b.vibe === 'relaxation' || b.waves <= 2 && b.crowds <= 3.5, party: b.vibe === 'party' || b.crowds >= 4.5, hidden: b.vibe === 'hidden' || b.crowds <= 1.5 })[v],
      effort: (b, v) => ({ drive: b.effort === 'drive', walk: b.effort !== 'hike', hike: b.effort !== 'drive' })[v],
      priority: (b, v) => ({ calm: b.waves <= 2 && !SEM_BANHO.includes(b.id), waves: b.waves >= 2.5, restaurants: b.priority === 'restaurants' || b.infrastructure >= 4, nature: b.infrastructure <= 2.5 || b.priority === 'nature', sunset: b.priority === 'sunset' || b.olha > 195 && b.olha < 345 })[v]
    },
    ficar: { trips: (b, v) => b.trips.includes(v), budget: (b, v) => b.budget.includes(v), nights: (b, v) => b.nights.includes(v) }
  };
  const serve = (m, r) => D[m].filter(b => Object.keys(r).every(k => COMBINA[m][k](b, r[k])));
  function ordenar(m, lista, r) {
    const p = b => m === 'praia' ? (b.st ? b.st.nivel * 3 - b.st.sente * .04 : 0) + (b.vibe === r.vibe ? 3 : 0) + (b.effort === r.effort ? 1.5 : 0) + (b.priority === r.priority ? 2 : 0)
      : 6 - b.trips.indexOf(r.trips) * 1.6 - b.nights.indexOf(r.nights) * .8 - b.budget.length * .3 - Math.abs(b.budget.indexOf(r.budget)) * .2;
    return lista.map(b => [p(b), b]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  }

  /* island state */
  function aplicar() {
    const fil = S.filtro;
    for (const b of D[S.modo]) { if (!b.t) continue; b.t.v = !fil || fil.has(b) || S.item === b ? 1 : 0; b.t.o = S.modo === 'praia' ? (b.st ? b.st.aberto : 1) : 1; }
    if (I) I.suja(); etiquetas();
  }
  let vis = []; const tags = new Map();
  function etiquetas() {
    let q; const n = estreito() ? 5 : 8;
    if (S.modo === 'praia') q = (S.filtro ? [...S.filtro] : D.praia.filter(b => b.st && b.st.nivel === 2)).sort((a, b) => (a.st ? a.st.sente : 0) - (b.st ? b.st.sente : 0)).slice(0, S.filtro ? 9 : n);
    else if (S.modo === 'ficar') q = S.filtro ? [...S.filtro] : D.ficar.slice(); else q = [];
    if (S.tela === 'item') q = S.modo === 'segredo' ? [] : D[S.modo].filter(b => b !== S.item && b.x != null && Math.hypot(b.x - S.item.x, b.z - S.item.z) < 9);
    vis = [...new Set([S.item, S.sobre, ...q].filter(Boolean))];
    for (const [b, e] of tags) if (!vis.includes(b)) e.className = '';
    for (const b of vis) if (!tags.has(b)) { const e = document.createElement('span'); e.textContent = nm(b); nomes.appendChild(e); tags.set(b, e); b.lw = e.offsetWidth; b.lh = e.offsetHeight; }
  }
  const letras = []; let ultK = 0;
  function porQuadro(t) {
    const caixas = [], W = palco.clientWidth, A = palco.clientHeight, pp = S.modo === 'praia' && pipa && !S.tela ? I.pipa() : null; if (pp) { pipa.style.transform = `translate(${pp[0].toFixed(1)}px,${pp[1].toFixed(1)}px)`; caixas.push([pp[0] - 42, pp[1] - 52, 84, 100]); if (!pipa.classList.contains('usada')) caixas.push([pp[0] - 68, pp[1] + 50, 136, 32]); }
    if (I.E.tampa && S.tela !== 'item') caixas.push([0, 0, I.E.tampa.x - (W < 761 ? 34 : 62), I.E.tampa.y - (W < 761 ? 34 : 62) + 4]);
    for (const b of vis) {
      const e = tags.get(b), [x, y, w] = I.topo(b), eu = b === S.item || b === S.sobre, lw = eu ? b.lw * 1.15 : b.lw, X = Math.min(W - lw - 6, Math.max(6, x - lw / 2)), Y = y - b.lh - 9;
      const ok = w > 0 && x > 0 && x < W && Y > 0 && Y < A && (eu || !caixas.some(c => X < c[0] + c[2] + 4 && X + lw + 4 > c[0] && Y < c[1] + c[3] + 3 && Y + b.lh + 3 > c[1]));
      if (ok) { caixas.push([X, Y, lw, eu ? b.lh * 1.15 : b.lh]); e.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; } e.className = ok ? eu ? 'on eu' : 'on' : '';
    }
    if (t - ultK > .03 || parado) { ultK = t; const k = S.modo === 'praia' ? -I.lado() * Math.min(16, I.E.kmhA * .5) : 0, r = S.modo === 'praia' && !parado ? Math.min(3, I.E.kmhA * .07) : 0; letras.forEach((e, i) => e.style.setProperty('--k', (k + Math.sin(t * 3.4 - i * .55) * r).toFixed(1) + 'deg')); }
  }
  function titulo(s) { const h = $('titulo'); h.setAttribute('aria-label', s); letras.length = 0; h.innerHTML = '<span aria-hidden="true">' + s.split(' ').map(p => '<span class="p">' + [...p].map(c => '<span class="l">' + c + '</span>').join('') + '</span>').join(' ') + '</span>'; letras.push(...h.querySelectorAll('.l')); }
  function margens() {
    const W = palco.clientWidth, A = palco.clientHeight, p = palco.getBoundingClientRect(), hb = $('titulo').getBoundingClientRect().bottom - p.top, nar = estreito();
    if (S.tela) return nar ? { l: 14, r: 14, t: S.tela === 'item' ? 96 : 122, b: A - painel.offsetTop + 6 } : { l: 40, r: W - painel.offsetLeft + 24, t: S.tela === 'quiz' ? Math.min(hb, A * .34) : 90, b: 40 };
    const pb = A - (pe.getBoundingClientRect().top - p.top); return nar ? { l: 20, r: 20, t: hb + (S.modo === 'praia' ? 44 : 22), b: pb + 46 } : { l: 70, r: 70, t: A < 560 ? hb + 14 : Math.max(hb * .8, A * .2), b: pb + (W < A ? 92 : 22) };
  }
  function tampa() { const h = $('titulo'), r = document.createRange(); r.selectNodeContents(h); const b = r.getBoundingClientRect(), p = palco.getBoundingClientRect(), g = estreito() ? 34 : 62; I.E.tampa = { x: p.height < 560 && !estreito() ? 1e4 : b.right - p.left + g, y: b.bottom - p.top + g }; }
  const arrumar = () => { if (!I) return; I.tamanho(); tampa(); I.enquadrar(margens()); if (S.item && S.tela === 'item') I.escolher(S.item); };

  /* bottom of the stage */
  const lista2 = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + T.e + a[a.length - 1];
  function desenharPe() {
    let h = ''; const foco = pe.contains(document.activeElement) ? document.activeElement.dataset.a + (document.activeElement.dataset.i || '') : null;
    if (S.modo === 'praia') {
      const v = ventoNome(S.de), V = cap(v), k = Math.round(S.kmh), d = S.vivo && S.vivo.dias[S.dia];
      const fr = S.fonte === 'mexe' ? f(T.simula, { v }) : S.fonte === 'dia' ? f(T.dia, { d: diaNome(d, S.dia), v, k }) : S.fonte === 'vivo' ? k < 6 ? T.agoraFraco : f(T.agora, { v, V, k }) : f(T.semVento, { v, V });
      const ab = D.praia.filter(b => b.st && b.st.nivel === 2).sort((a, b) => a.st.sente - b.st.sente);
      const sb = !D.praia[0].st ? '' : k < 9 || ab.length > 28 ? T.tanto : !ab.length ? T.nenhuma : ab.length <= 3 ? f(T.abrigadas, { l: lista2(ab.map(nm)) }) : f(T.abrigadasMais, { l: ab.slice(0, 2).map(nm).join(', '), n: ab.length - 2 });
      const cl = S.fonte === 'vivo' && S.vivo.onda != null ? ` <span class="clima">${f(T.clima, { a: Math.round(S.vivo.ar), o: String(S.vivo.onda.toFixed(1)).replace('.', l === 'pt' ? ',' : '.') })}</span>` : S.fonte === 'mexe' ? ` <span class="clima">${f(T.simulaSub, { k })}</span>` : S.fonte === 'falhou' ? ` <span class="clima">${T.semVentoSub}</span>` : '';
      h = `<div><p class="frase" role="status">${fr}</p><p class="sub">${sb}${cl}</p><div class="dias" role="group" aria-label="${T.quando}">${S.vivo ? S.vivo.dias.map((x, i) => `<button data-a="dia" data-i="${i}" aria-pressed="${S.fonte !== 'mexe' && S.dia === i}">${diaNome(x, i)}</button>`).join('') : ''}${S.fonte === 'mexe' ? S.vivo ? '' : '' : `<button class="texto" data-a="sul">${T.sul}</button>`}</div></div><div class="acoes"><button class="bt" data-a="quiz">${T.ajuda}</button></div>`;
    } else if (S.modo === 'ficar') h = `<div><p class="frase">${T.ficarFrase}</p><p class="sub">${T.ficarSub}</p></div><div class="acoes"><button class="bt" data-a="quiz">${T.ajuda}</button></div>`;
    else { const n = gems.length, k = S.vistos.size; h = `<div><p class="frase">${f(T.segredoFrase, { n })}</p><p class="sub">${k >= n ? T.achouTodos : T.segredoSub + (k ? ' ' + f(T.achou, { k, n }) : '')}</p></div><div class="acoes"><button class="bt" data-a="bruxa">${T.bruxa}</button></div>`; }
    if (pe.dataset.h !== h) {
      // swap only the parts that changed: a button replaced while a finger is on it would lose the tap
      const a0 = pe.offsetHeight, novo = document.createElement('div'); novo.innerHTML = h;
      if (pe.children.length !== novo.children.length) pe.replaceChildren(...novo.children); else [...novo.children].forEach((n, i) => { if (pe.children[i].outerHTML !== n.outerHTML) pe.children[i].replaceWith(n); });
      if (I && !S.tela && Math.abs(pe.offsetHeight - a0) > 4) requestAnimationFrame(() => { if (!S.tela) I.enquadrar(margens()); }); pe.dataset.h = h; if (foco) { const e = [...pe.querySelectorAll('[data-a]')].find(e => e.dataset.a + (e.dataset.i || '') === foco) || pe.querySelector('[data-a]'); e && e.focus({ preventScroll: true }); } }
  }

  /* panel */
  const barra = (e, d) => `<div class="barra"><span>${e}</span><button data-a="${d || 'fechar'}">${d ? T.voltarQ : T.fechar}</button></div>`;
  const bab = '<div class="babado" aria-hidden="true"></div>', nivelHtml = (n, v) => `<div><dt>${n}</dt><dd><span role="img" aria-label="${f(T.de, { a: String(v).replace('.', l === 'pt' ? ',' : '.'), b: 5 })}">${[1, 2, 3, 4, 5].map(i => `<i class="${v >= i - .5 ? 'on' : ''}"></i>`).join('')}</span></dd></div>`;
  const fato = (n, v, c) => v ? `<div${c ? ' class="todo"' : ''}><dt>${n}</dt><dd>${v}</dd></div>` : '';
  const estadoHtml = b => P.guarda(b.cor, b.st ? b.st.nivel : 2) + `<span>${frase(b)}</span>`;
  const mapa = b => `<a class="bt" href="https://www.google.com/maps/search/?api=1&query=${b.grupo === 'segredo' ? b.ll.join(',') : encodeURIComponent(b.name + ', Florianópolis')}" target="_blank" rel="noopener">${T.mapa}<span class="so-leitor"> (${T.nova})</span></a>`;
  function envio(b) { const u = location.origin === 'null' || location.protocol === 'file:' ? 'https://vamosfloripa.com/' : location.href, m = b.grupo === 'praia' ? f(T.msgPraia, { n: nm(b), s: frase(b) }) : f(b.grupo === 'ficar' ? T.msgFicar : T.msgSegredo, { n: nm(b) }); return `<a class="bt leve" data-a="mandar" href="https://wa.me/?text=${encodeURIComponent(m + ' ' + u)}" target="_blank" rel="noopener">${T.mandar}</a>`; }
  function itemHtml(b) {
    const tb = S.filtro ? ordenar(S.modo, [...S.filtro], S.resp).filter(x => x !== b).slice(0, 3) : [], pre = S.filtro && S.tops && S.tops[0] === b ? S.modo === 'praia' ? T.resultado : T.resultadoF : b.region ? P.nome(b.region, l) : P.nome(b.category, l), F = T.f, g = k => b[k] && b[k][l];
    let h = barra(S.filtro ? '' : '', '') + `<p class="pre">${pre}</p><h2 tabindex="-1">${nm(b)}</h2>`;
    if (S.modo === 'praia') h += `<div class="estado">${estadoHtml(b)}</div><p>${g('description')}</p><dl class="niveis">${nivelHtml(F.ondas, b.waves)}${nivelHtml(F.gente, b.crowds)}${nivelHtml(F.estrutura, b.infrastructure)}</dl><p class="recado"><strong>${F.dica}</strong>${g('proTip')}</p><dl class="fatos">${fato(F.chegar, g('access'))}${fato(F.parar, g('parking'))}${fato(F.comer, g('food'))}${fato(F.agua, g('water'))}${fato(F.hora, g('bestTime'))}${fato(F.ruim, g('notIdealFor'))}</dl><div class="botoes">${mapa(b)}${envio(b)}</div><a class="ligacao" href="${IMA}" target="_blank" rel="noopener">${T.qualidade}<span class="so-leitor"> (${T.nova})</span></a>`;
    else if (S.modo === 'ficar') h += `<p style="margin-top:.7rem">${g('description')}</p><dl class="fatos dois">${fato(F.baixa, g('shortTermLow'))}${fato(F.alta, g('shortTermHigh'))}${fato(F.mes, g('longTerm'), 1)}${fato(F.bom, g('bestFor'), 1)}${fato(F.ruim, g('notIdealFor'), 1)}${fato(F.perto, (b.nearbyBeaches || []).map(x => P.nome(x, l)).join(', '), 1)}${b.trips.includes('remote') ? fato(F.trabalho, g('coworking'), 1) : ''}</dl><p class="recado"><strong>${F.dica}</strong>${g('proTip')}</p><div class="botoes">${mapa(b)}${envio(b)}</div>`;
    else h += `<p class="apelido">${g('nickname')}</p><p>${g('description')}</p><p class="recado"><strong>${F.segredo}</strong>${g('theSecret')}</p><dl class="fatos">${fato(F.esforco, [g('effort'), g('effortDetail')].filter(Boolean).join('. '))}${fato(F.quando, [g('bestTime'), g('season')].filter(Boolean).join('. '))}${fato(F.atencao, g('warning'))}</dl><div class="botoes"><button class="bt" data-a="bruxa">${T.outra}</button>${mapa(b).replace('class="bt"', 'class="bt leve"')}</div><p class="ligacao" style="font-weight:400">${f(T.achou, { k: S.vistos.size, n: gems.length })}</p>`;
    if (tb.length) h += `<div class="tambem"><h3>${T.combinam}</h3>${tb.map(x => `<button data-a="ir" data-id="${x.id}">${S.modo === 'praia' ? P.guarda(x.cor, x.st ? x.st.nivel : 2) : P.casa(x.cor)}${nm(x)}</button>`).join('')}</div>`;
    if (S.filtro) h += `<button class="texto" data-a="refazer" style="text-shadow:none">${T.recomecar}</button>`;
    return h;
  }
  function quizHtml() {
    const Q = T.q[S.modo], q = Q[S.passo], r = { ...S.resp };
    return barra(f(T.de, { a: S.passo + 1, b: Q.length }), S.passo ? 'antes' : '') + `<h2 tabindex="-1">${q.p}</h2><div class="opcoes">${Object.keys(q.o).map(k => { const n = serve(S.modo, { ...r, [q.k]: k }).length; return `<button data-a="resp" data-v="${k}"${n ? '' : ' disabled'}><span>${q.o[k]}</span><b>${n || T.nada}</b></button>`; }).join('')}</div>`;
  }
  function abrir(tela, item, op = {}) {
    if (!S.tela) volta = document.activeElement; S.tela = tela; S.item = item || null; S.sobre = null;
    painel.style.setProperty('--cor', item ? item.grupo === 'segredo' ? '#FF4FA0' : item.cor : S.modo === 'ficar' ? '#FF7A59' : '#FF4A2B');
    painel.className = 'painel' + (tela === 'quiz' ? ' pergunta' : ''); painel.innerHTML = bab + `<div class="dentro">${tela === 'quiz' ? quizHtml() : itemHtml(item)}</div>`; painel.hidden = false; painel.style.animation = 'none'; if (!op.quieto) { void painel.offsetWidth; painel.style.animation = ''; }
    palco.classList.add('com-painel'); palco.classList.toggle('quiz', tela === 'quiz'); const t = painel.querySelector('h2'); painel.setAttribute('aria-label', t.textContent); if (!op.semFoco) t.focus({ preventScroll: true });
    if (item) { if (item.grupo === 'segredo' && !item.visto) { item.visto = true; S.vistos.add(item.id); guardar.por('floripa-vistos', [...S.vistos]); const p = painel.querySelector('p.ligacao'); if (p) p.textContent = f(T.achou, { k: S.vistos.size, n: gems.length }); } ev('abrir_' + S.modo, { item_id: item.id }); if (!op.semUrl) endereco(item); }
    aplicar(); if (I) { if (tela === 'quiz') I.escolher(null); I.enquadrar(margens()); if (item && item.x != null) I.escolher(item); }
  }
  function fechar(op = {}) {
    if (!S.tela) return; const eraItem = S.item; S.tela = null; S.item = null; S.filtro = null; S.resp = {}; S.passo = 0; S.tops = null; painel.hidden = true; painel.innerHTML = ''; palco.classList.remove('com-painel', 'quiz'); if (I) { I.bruxa.alvo = null; I.escolher(null); }
    desenharPe(); aplicar(); if (I) I.enquadrar(margens()); if (eraItem && !op.semUrl) endereco(null); const v = volta && document.contains(volta) && volta !== document.body ? volta : pe.querySelector('.bt'); if (v && !op.semFoco) v.focus({ preventScroll: true });
  }
  function iniciarQuiz(op) { S.resp = {}; S.passo = 0; S.filtro = null; S.tops = null; ev('perguntas_inicio', { parte: S.modo }); abrir('quiz', null, op); }
  function responder(v) {
    const Q = T.q[S.modo]; S.resp[Q[S.passo].k] = v; const c = serve(S.modo, S.resp); S.filtro = new Set(c); S.passo++;
    if (S.passo < Q.length) return abrir('quiz', null, { quieto: true }); S.tops = ordenar(S.modo, c, S.resp); ev('perguntas_fim', { parte: S.modo, resultado: S.tops[0].id, ...S.resp }); abrir('item', S.tops[0]);
  }
  function bruxa() {
    let c = gems.filter(g => !g.visto && g !== S.item); if (!c.length) c = gems.filter(g => g !== S.item); const g = c[Math.floor(Math.random() * c.length)]; ev('bruxa', { item_id: g.id });
    if (!I || parado) return abrir('item', g); if (S.tela) { painel.hidden = true; } I.bruxa.alvo = g; I.escolher(g); clearTimeout(bruxa.t); bruxa.t = setTimeout(() => abrir('item', g), 1150);
  }

  /* list under the island */
  function desenharLista() {
    const c = $('lista-c'); $('lista-h').textContent = T.listaH[S.modo]; $('lista-p').textContent = T.listaSub[S.modo];
    if (S.modo === 'segredo') { c.innerHTML = `<div class="historias">${gems.map(g => P.historia(g, l, T)).join('')}</div>`; gems.forEach(g => g.visto && pintar(g)); }
    else if (S.modo === 'ficar' || !D.praia[0].st) c.innerHTML = `<ul class="linhas">${D[S.modo].map(b => P.linha(S.modo, b, l, NAV[S.modo])).join('')}</ul>`;
    else c.innerHTML = [2, 1, 0].map(n => { const g = D.praia.filter(b => b.st.nivel === n).sort((a, b) => a.st.sente - b.st.sente); return g.length ? `<h3>${T.grupos[n]}</h3><ul class="linhas">${g.map(b => P.linha('praia', b, l, NAV.praia).replace(P.guarda(b.cor, 2), P.guarda(b.cor, n))).join('')}</ul>` : ''; }).join('');
  }
  const pintar = g => { const e = $('s-' + g.id); if (e) e.querySelector('.ic').outerHTML = P.luz(true); };

  /* addresses: every item can be opened and shared by link */
  const arquivo = m => { const p = H.dataset.pagina; return m === 'praia' && p === 'quiz' && S.modo === 'praia' ? 'find-your-beach.html' : NAV[m]; };
  function endereco(it) { const u = arquivo(S.modo) + (it ? `?${P.PARAM[S.modo]}=${it.id}` : ''); try { history.pushState({ m: S.modo }, '', u); } catch (e) {} idiomas(); }
  function idiomas() { const q = location.search; document.querySelectorAll('.lingua a').forEach(a => { const en = a.lang === 'en', a1 = arquivo(S.modo), aqui = (en ? 'en' : 'pt') === l; a.href = (aqui ? '' : l === 'en' ? '../' : 'en/') + a1 + q; }); }
  function trocar(m, op = {}) {
    if (S.tela) fechar({ semUrl: true, semFoco: true }); S.modo = m; S.sobre = null; H.dataset.modo = m; if (!op.manter) H.dataset.pagina = m; const pg = T.paginas[H.dataset.pagina === 'quiz' && m === 'praia' ? 'quiz' : m];
    document.title = f(pg.titulo, { n: D[m].length }); titulo(pg.h1); document.querySelectorAll('[data-ir]').forEach(a => a.dataset.ir === m ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')); for (const [, e] of tags) e.className = '';
    const c = document.querySelector('meta[name=theme-color]'); if (c) c.content = { praia: '#FFD23F', ficar: '#FF7A59', segredo: '#1A1450' }[m]; if (pipa) pipa.hidden = m !== 'praia';
    if (I) { const ord = D[m].slice().sort((a, b) => a.z - b.z), agora = performance.now() / 1000; ord.forEach((b, i) => { b.a.s = 0; b.a.vs = 0; }); I.modo(m); tampa(); } aplicar(); desenharPe(); desenharLista(); if (I) I.enquadrar(margens()); if (!op.semUrl) { endereco(null); ev('page_view', { page_title: document.title, page_location: location.href }); }
  }
  function doEndereco(op) { const q = new URLSearchParams(location.search), id = q.get(P.PARAM[S.modo]), it = id && D[S.modo].find(b => b.id === id); if (it) abrir('item', it, { semUrl: true, ...op }); return !!it; }

  /* events */
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-a],[data-ir],.linhas a'); if (!a || e.metaKey || e.ctrlKey) return;
    if (a.dataset.ir) { e.preventDefault(); if (a.dataset.ir !== S.modo) trocar(a.dataset.ir); else fechar(); return; }
    if (a.matches('.linhas a')) { e.preventDefault(); const b = D[S.modo].find(b => b.id === a.parentNode.dataset.id); scrollTo({ top: 0, behavior: parado ? 'auto' : 'smooth' }); S.filtro = null; abrir('item', b); volta = null; return; }
    const o = a.dataset.a;
    if (o === 'quiz') iniciarQuiz(); else if (o === 'fechar') fechar(); else if (o === 'resp') responder(a.dataset.v); else if (o === 'refazer') { endereco(null); iniciarQuiz(); } else if (o === 'bruxa') bruxa();
    else if (o === 'antes') { S.passo--; delete S.resp[T.q[S.modo][S.passo].k]; S.filtro = S.passo ? new Set(serve(S.modo, S.resp)) : null; abrir('quiz', null, { quieto: true }); }
    else if (o === 'ir') abrir('item', D[S.modo].find(b => b.id === a.dataset.id), { quieto: true });
    else if (o === 'dia') { S.dia = +a.dataset.i; const d = S.vivo.dias[S.dia]; porVento(d.de, d.kmh, S.dia ? 'dia' : 'vivo'); ev('vento_dia', { dia: S.dia }); }
    else if (o === 'sul') { porVento(180, Math.max(28, S.kmh), 'mexe'); if (pipa) pipa.classList.add('usada'); ev('vento_sul'); }
    else if (o === 'ver') { const g = gems.find(g => g.id === a.dataset.id); scrollTo({ top: 0, behavior: parado ? 'auto' : 'smooth' }); abrir('item', g); volta = null; }
    else if (o === 'mandar') { ev('mandar', { item_id: S.item && S.item.id }); if (toque && navigator.share && location.protocol !== 'file:') { e.preventDefault(); navigator.share({ text: decodeURIComponent(a.href.split('text=')[1]) }).catch(() => {}); } }
  });
  document.addEventListener('toggle', e => { const d = e.target; if (!d.matches || !d.matches('.historias details') || !d.open) return; const g = gems.find(g => g.id === d.dataset.id); g.visto = true; S.vistos.add(g.id); guardar.por('floripa-vistos', [...S.vistos]); pintar(g); if (!d.querySelector('[data-a=ver]')) d.querySelector('.hist').insertAdjacentHTML('beforeend', `<button class="texto" data-a="ver" data-id="${g.id}">${T.verMapa}</button>`); if (!S.tela) desenharPe(); }, true);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.tela) fechar(); });
  addEventListener('popstate', () => { const f0 = location.pathname.split('/').pop() || 'index.html', m = Object.keys(NAV).find(k => NAV[k] === f0) || 'praia'; if (m !== S.modo) trocar(m, { semUrl: true }); else if (S.tela) fechar({ semUrl: true }); doEndereco(); idiomas(); });

  /* the island */
  let pipa = null;
  function ligarPipa() {
    pipa = document.createElement('button'); pipa.className = 'pipa'; pipa.id = 'pipa'; pipa.type = 'button'; pipa.setAttribute('role', 'slider'); pipa.setAttribute('aria-label', T.pipa); pipa.setAttribute('aria-valuemin', 0); pipa.setAttribute('aria-valuemax', 359); pipa.innerHTML = `<span class="dica">${T.pipaDica}</span>`; pipa.hidden = S.modo !== 'praia'; palco.insertBefore(pipa, pe);
    const diz = () => { pipa.setAttribute('aria-valuenow', Math.round(S.de)); pipa.setAttribute('aria-valuetext', f(T.agora, { v: ventoNome(S.de), V: cap(ventoNome(S.de)), k: Math.round(S.kmh) })); }; diz(); let on = false;
    const mexer = (de, k) => { porVento(de, Math.max(k || S.kmh, 16), 'mexe', true); pipa.classList.add('usada'); diz(); };
    pipa.addEventListener('pointerdown', e => { on = true; pipa.setPointerCapture(e.pointerId); e.preventDefault(); pipa.focus({ preventScroll: true }); });
    pipa.addEventListener('pointermove', e => { if (!on) return; const r = palco.getBoundingClientRect(), [x, z] = I.chao(e.clientX - r.left, e.clientY - r.top, 4.4), dx = x - .4; if (Math.hypot(dx, z) > 2) mexer(Math.atan2(-dx, z) * 180 / Math.PI); });
    const fim = () => { if (on) { on = false; ev('pandorga', { vento: ventoNome(S.de) }); } }; pipa.addEventListener('pointerup', fim); pipa.addEventListener('pointercancel', fim);
    pipa.addEventListener('keydown', e => { const d = { ArrowRight: 15, ArrowUp: 15, ArrowLeft: -15, ArrowDown: -15, PageUp: 45, PageDown: -45 }[e.key]; if (d) { e.preventDefault(); mexer(S.de + d); } });
  }
  function ligarMapa() {
    const cv = $('ilha'); let p0 = null, g0 = 0;
    const achar = (x, y, r) => { let m = null, md = r; for (const b of D[S.modo]) { if (b.x == null) continue; const a = I.topo(b), c = I.pe(b); if (a[2] < 0) continue; const cy = (a[1] + c[1]) / 2 + 2, d = Math.hypot(a[0] - x, cy - y) - (S.filtro && S.filtro.has(b) ? 6 : 0); if (d < md) { md = d; m = b; } } return m; };
    cv.addEventListener('pointerdown', e => { p0 = [e.clientX, e.clientY]; g0 = I.E.giro; });
    cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); if (p0 && e.buttons) { const dx = e.clientX - p0[0]; if (Math.abs(dx) > 7 && S.tela !== 'item') I.girar(g0 + dx * .22); return; } if (e.pointerType === 'mouse') { const b = achar(e.clientX - r.left, e.clientY - r.top, 30); if (b !== S.sobre) { if (S.sobre) S.sobre.sobre = false; S.sobre = b; if (b) b.sobre = true; cv.classList.toggle('pega', !!b); etiquetas(); } } });
    cv.addEventListener('pointerleave', () => { if (S.sobre) { S.sobre.sobre = false; S.sobre = null; etiquetas(); } });
    cv.addEventListener('click', e => { if (p0 && Math.hypot(e.clientX - p0[0], e.clientY - p0[1]) > 7) return; const r = cv.getBoundingClientRect(), b = achar(e.clientX - r.left, e.clientY - r.top, toque ? 40 : 32); if (b) { if (S.tela === 'quiz') { S.filtro = null; S.tops = null; } if (b !== S.item) abrir('item', b); } else if (S.tela === 'item') fechar(); });
  }
  async function comecar() {
    titulo($('titulo').textContent); desenharPe();
    try {
      grade = await Vento.carregar(); for (const b of D.praia) Object.assign(b, Vento.praia(b.ll[0], b.ll[1], LAGOS.includes(b.id)));
      for (const m of ['ficar', 'segredo']) for (const b of D[m]) [b.x, b.z] = Vento.mundo(...b.ll);
      medirTodas(); await Promise.race([document.fonts.load('40px "Bagel Fat One"'), new Promise(r => setTimeout(r, 1500))]).catch(() => {});
      I = /[?&]sem3d/.test(location.search) ? null : Ilha.criar($('ilha'), { grade, leve: toque || estreito(), parado, aoPerder: () => $('ilha').classList.remove('vivo') });
    } catch (e) { console.error(e); I = null; }
    if (I) {
      const ord = [...D.praia].sort((a, b) => b.z - a.z); for (const m in D) I.grupo(m, D[m]); if (!parado) ord.forEach((b, i) => { b.atraso = .55 + i * .045; }); I.letras(T.letras); I.modo(S.modo); I.E.noiteA = I.E.noite; I.vento(S.de, S.kmh); I.E.deA = S.de; ligarPipa(); ligarMapa(); I.aoQuadro(porQuadro);
      I.tamanho(); tampa(); I.enquadrar(margens()); Object.assign(I.cam, { az: I.E.base.az - (parado ? 0 : 16), inc: I.E.base.inc + (parado ? 0 : 7), dist: I.E.base.dist * (parado ? 1 : 1.22), alvo: I.E.base.alvo.slice() }); I.E.offA = I.E.base.off.slice(); $('ilha').classList.add('vivo'); I.tocar(); new ResizeObserver(arrumar).observe(palco);
    } else { $('ilha').remove(); palco.classList.add('sem3d'); palco.insertAdjacentHTML('beforeend', `<p class="aviso">${T.semGl}</p>`); }
    aplicar(); desenharPe(); desenharLista(); idiomas(); const q = { semFoco: true, semUrl: true }; if (!doEndereco(q) && H.dataset.pagina === 'quiz') iniciarQuiz(q); vivo(); H.dataset.pronto = 1;
  }
  window.VF = { S, D, serve, ordenar, get I() { return I; } };
  comecar();
})();
