/* One page per beach and language: praias/<id>.html and en/beaches/<id>.html. Used by gerar.js (pages) and cartoes.js (link previews). */
const path = require('path'), J = f => path.join(__dirname, '..', 'js', f), P = require(J('partes.js')), T = require(J('textos.js')), A = require(J('abrigo.js')), TEMPO = require(J('tempo.js')), L = require(J('lugares.js'));
const SEM_BANHO = ['ribeirao-da-ilha', 'santo-antonio-de-lisboa', 'lagoa-da-conceicao', 'costa-da-lagoa'], AREIA_NAO = [...SEM_BANHO, 'lagoa-do-peri', 'ilha-do-campeche', 'novo-campeche'];
const h = s => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const nivel = (id, de) => TEMPO.estado(...TEMPO.ler(A.praias[id].v, de), 25).nivel, dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), xy = id => [A.praias[id].x, A.praias[id].y];
const lista = (a, l, liga) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + (liga || T[l].e) + a[a.length - 1];

/* The umbrella seen from above: striped where hills block the wind, open (with arrows) where it gets in. */
function anel(b, l, up, vizinhas) {
  const [cx, cy] = xy(b.id), p = (r, g) => { const a = g * Math.PI / 180; return [cx + r * Math.sin(a), cy - r * Math.cos(a)].map(v => +v.toFixed(1)); }, n = [...Array(36)].map((_, k) => nivel(b.id, k * 10 + 5));
  let s = ''; n.forEach((v, k) => { if (!v) return; const r0 = 408, r1 = v === 2 ? 470 : 430, a = k * 10, z = a + 10, q = (r1 * Math.sin(Math.PI / 36)).toFixed(1); s += `<path d="M${p(r0, a)}L${p(r1, a)}A${q} ${q} 0 0 1 ${p(r1, z)}L${p(r0, z)}A${r0} ${r0} 0 0 0 ${p(r0, a)}Z" fill="${k % 2 ? '#fff' : b.cor}"/>`; });
  let setas = ''; const zero = n.findIndex((v, k) => v && !n[(k + 1) % 36]);
  for (let i = 0, k = zero < 0 ? 0 : zero + 1; i < 36;) { let c = 0; while (c < 36 - i && !n[(k + c) % 36]) c++; if (c) { const q = Math.max(1, Math.round(c / 2)); for (let j = 0; j < q; j++) { const g = (k + (j + .5) * c / q) * 10; setas += `M${p(515, g)}L${p(425, g)}M${p(452, g - 3.2)}L${p(422, g)}L${p(452, g + 3.2)}`; } } i += c || 1; k += c || 1; }
  const caixas = [[cx - 60, cy - 60, 120, 120]], dentro = (x, y) => Math.hypot(x - cx, y - cy) < 396; let nomes = '';
  for (const v of vizinhas) {
    const [x, y] = xy(v.id); if (!dentro(x, y) || dist([x, y], [cx, cy]) < 40) continue; const nome = P.nome(v.name, l), w = nome.length * 18.5 + 16, alt = 44;
    const o = [[x + 20, y - 22], [x - 20 - w, y - 22], [x - w / 2, y - 66], [x - w / 2, y + 20]].find(([X, Y]) => [[X, Y], [X + w, Y], [X, Y + alt], [X + w, Y + alt]].every(c => dentro(...c)) && !caixas.some(c => X < c[0] + c[2] && X + w > c[0] && Y < c[1] + c[3] && Y + alt > c[1]));
    nomes += `<circle cx="${x}" cy="${y}" r="12" fill="#fff" stroke="#07303F" stroke-width="6"/>`; if (!o) continue; caixas.push([...o, w, alt]);
    nomes += `<a href="${v.id}.html"><rect x="${o[0].toFixed(0)}" y="${o[1].toFixed(0)}" width="${w.toFixed(0)}" height="${alt}" rx="8"/><text x="${(o[0] + w / 2).toFixed(0)}" y="${(o[1] + 32).toFixed(0)}">${nome}</text></a>`;
  }
  const letras = [...T[l].letras].map((c, i) => { const [x, y] = p(562, i * 90); return `<text class="card" x="${x}" y="${y + 17}">${c}</text>`; }).join('');
  return `<svg class="anel" viewBox="${cx - 600} ${cy - 600} 1200 1200" role="group" aria-label="${h(P.fill(T[l].pr.anel, { n: P.nome(b.name, l) }))}"><image href="${up}images/mapa.svg" x="-5000" y="-6000" width="10000" height="12000"/><circle cx="${cx}" cy="${cy}" r="408" fill="#fff" opacity=".14"/>${s}<path d="${setas}" class="s0"/><path d="${setas}" class="s1"/><g id="agora" hidden style="transform-origin:${cx}px ${cy}px"><path style="transform-origin:${cx}px ${cy - 396}px" d="M${cx - 25} ${cy - 396}h50v104h44l-69 104-69-104h44z"/></g><g class="viz">${nomes}</g>${letras}<circle cx="${cx}" cy="${cy}" r="30" fill="${b.cor}" stroke="#fff" stroke-width="14"/></svg>`;
}

function dados(b, l, D) {
  const t = T[l], pr = t.pr, nome = P.nome(b.name, l), eu = xy(b.id), dir = [0, 1, 2, 3, 4, 5, 6, 7].map(i => nivel(b.id, i * 45)), quais = n => t.ventos.filter((_, i) => dir[i] === n);
  const perto = D.praia.filter(x => x !== b).sort((x, y) => dist(xy(x.id), eu) - dist(xy(y.id), eu));
  const resumo = [quais(2).length ? P.fill(pr.morro, { l: lista(quais(2), l) }) : pr.nada, quais(0).length ? P.fill(pr.cara, { l: lista(quais(0), l) }) : ''].filter(Boolean);
  const troca = (i, k) => { if (dir[i]) return ''; const o = perto.filter(x => nivel(x.id, i * 45) === 2 && x.effort !== 'hike' && !SEM_BANHO.includes(x.id) && x.id !== 'ilha-do-campeche').slice(0, 2); return o.length ? `<p>${P.fill(pr[k], { l: lista(o.map(x => `<a href="${x.id}.html">${P.nome(x.name, l)}</a>`), l, pr.ou) })}</p>` : ''; };
  const quem = SEM_BANHO.includes(b.id) ? 2 : b.waves <= 1.5 ? 1 : 0, titulo = P.fill(pr.titulo[quem], { n: nome }); let desc = P.fill(pr.desc, { n: nome });
  for (const f of [...resumo, `${b.water[l]}.`]) if ((desc + ' ' + f).length <= 158) desc += ' ' + f;
  return { t, pr, nome, eu, quais, perto, resumo, troca, quem, titulo, desc };
}

function pagina(b, l, D, { SITE, IMA, v, ext }) {
  const { t, pr, nome, eu, quais, perto, resumo, troca, quem, titulo, desc } = dados(b, l, D), F = t.f, up = l === 'en' ? '../../' : '../', casa = '../', g = k => b[k] && b[k][l], url = x => `${SITE}/${x === 'en' ? 'en/' : ''}${P.pagina(b.id, x)}`, outro = x => `${up}${x === 'en' ? 'en/' : ''}${P.pagina(b.id, x)}`;
  const fato = (n, x) => x ? `<div><dt>${n}</dt><dd>${x}</dd></div>` : '', num = x => String(x).replace('.', l === 'pt' ? ',' : '.');
  const barra = (n, x) => `<div><dt>${n}</dt><dd><span role="img" aria-label="${P.fill(t.de, { a: num(x), b: 5 })}">${[1, 2, 3, 4, 5].map(i => `<i class="${x >= i - .5 ? 'on' : ''}"></i>`).join('')}</span></dd></div>`;
  const bairros = D.ficar.filter(x => x.id !== 'ribeirao-da-ilha').sort((x, y) => dist(A.bairros[x.id], eu) - dist(A.bairros[y.id], eu)).slice(0, 3);
  const [la, lo] = L.praias[b.id], km = c => Math.hypot((c[0] - la) * 110.9, (c[1] - lo) * 98.5), segredos = D.segredo.filter(x => km(x.coords) < 6 && !D.praia.some(p => p.id.endsWith(x.id))).sort((x, y) => km(x.coords) - km(y.coords)).slice(0, 3);
  const cao = b.id === 'praia-do-campeche' || b.id === 'praia-dos-ingleses' ? pr.caoSim : AREIA_NAO.includes(b.id) ? '' : pr.caoNao;
  const item = (href, ic, n, sub, id) => `<li${id ? ` data-id="${id}"` : ''}><a href="${href}">${ic}<span><strong>${n}</strong> <span>${sub}</span></span></a></li>`;
  const ld = [{ '@context': 'https://schema.org', '@type': quem === 2 || b.id === 'ilha-do-campeche' ? 'TouristAttraction' : b.id === 'lagoa-do-peri' ? 'LakeBodyOfWater' : 'Beach', name: nome, description: g('description'), url: url(l), image: `${SITE}/images/praias/${b.id}.jpg`, geo: { '@type': 'GeoCoordinates', latitude: la, longitude: lo }, containedInPlace: { '@type': 'City', name: 'Florianópolis' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: t.nav.praia, item: `${SITE}/${l === 'en' ? 'en/' : ''}` }, { '@type': 'ListItem', position: 2, name: nome }] }];
  return `<!DOCTYPE html>
<html lang="${l === 'pt' ? 'pt-BR' : 'en'}" data-modo="praia" data-praia="${b.id}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(titulo)}</title>
<meta name="description" content="${h(desc)}">
<link rel="canonical" href="${url(l)}">
<link rel="alternate" hreflang="pt-BR" href="${url('pt')}">
<link rel="alternate" hreflang="en" href="${url('en')}">
<link rel="alternate" hreflang="x-default" href="${url('pt')}">
<meta property="og:site_name" content="Vamos Floripa">
<meta property="og:type" content="article">
<meta property="og:locale" content="${l === 'pt' ? 'pt_BR' : 'en_US'}">
<meta property="og:title" content="${h(titulo.split(' | ')[0])}">
<meta property="og:description" content="${h(desc)}">
<meta property="og:url" content="${url(l)}">
<meta property="og:image" content="${SITE}/images/praias/${b.id}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFD23F">
<link rel="icon" href="${up}images/icone.svg" type="image/svg+xml">
<link rel="preload" href="${up}fonts/bagel-fat-one.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}css/site.css?${v('css/site.css')}">
<link rel="stylesheet" href="${up}css/praia.css?${v('css/praia.css')}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<!-- Page written by tools/gerar.js from tools/praia.js. Edit js/textos.js or js/beaches.js, then run it again. -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YWZ0Z7G7F4"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-YWZ0Z7G7F4');</script>
</head>
<body class="uma" style="--cor:${b.cor}">
<a class="pular" href="#sobre">${t.nav.pular}</a>
<header class="topo">
<a class="marca" href="${casa}index.html">Vamos Floripa</a>
<nav aria-label="${t.nav.rotulo}"><a href="${casa}index.html" aria-current="true">${t.nav.praia}</a><a href="${casa}where-to-stay.html">${t.nav.ficar}</a><a href="${casa}hidden-gems.html">${t.nav.segredo}</a></nav>
<div class="lingua" role="group" aria-label="${t.nav.idioma}"><a href="${outro('pt')}" lang="pt-BR" hreflang="pt-BR" aria-label="PT, português"${l === 'pt' ? ' aria-current="true"' : ''}>PT</a><a href="${outro('en')}" lang="en" hreflang="en" aria-label="EN, English"${l === 'en' ? ' aria-current="true"' : ''}>EN</a></div>
</header>
<main>
<div class="cab"><h1>${nome}</h1><p>${pr.regiao[b.region.pt]}</p></div>
<section class="mar">
<div class="mapa">${anel(b, l, up, perto.slice(0, 8))}</div>
<div class="hoje"><div class="babado" aria-hidden="true"></div><div class="dentro">
<p class="pre" id="vento" role="status">${pr.ventoH}</p>
<div class="estado" id="estado">${P.guarda(b.cor, 2)}<span>${resumo.join(' ')}</span></div>
<div class="prev" id="prev" role="group" aria-label="${pr.dias}" hidden></div>
<p class="leg">${pr.legenda}</p>
<div class="botoes"><a class="bt" href="${casa}index.html?praia=${b.id}">${pr.ver3d}</a><a class="bt leve" id="mandar" href="https://wa.me/?text=${encodeURIComponent(`${nome} ${url(l)}`)}" target="_blank" rel="noopener">${t.mandar}</a></div>
</div></div>
</section>
<div class="divisa"></div>
<article class="corpo" id="sobre">
<div class="abre"><div><p class="gorda">${g('description')}</p><p class="recado"><strong>${F.dica}</strong>${g('proTip')}</p></div>
<dl class="niveis">${barra(F.ondas, b.waves)}${barra(F.gente, b.crowds)}${barra(F.estrutura, b.infrastructure)}</dl></div>
<section><h2>${pr.ventoH}</h2>
<dl class="tres">${[2, 1, 0].map(n => quais(n).length ? `<div><dt>${P.guarda(b.cor, n)}${pr.grupos[n]}</dt><dd>${lista(quais(n), l)}</dd></div>` : '').join('')}</dl>
<div class="troca">${troca(1, 'nordeste')}${troca(4, 'sul')}<p>${pr.conta}</p></div></section>
<section><h2>${pr.antes}</h2>
<dl class="tabela">${fato(F.chegar, g('access'))}${fato(F.parar, g('parking'))}${fato(F.agua, g('water'))}${fato(F.comer, g('food'))}${fato(F.hora, g('bestTime'))}${fato(F.epoca, g('bestSeason'))}${fato(F.bom, g('bestFor'))}${fato(F.ruim, g('notIdealFor'))}${fato(pr.cao, cao)}</dl>
<p class="links"><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent(nome + ', Florianópolis')}" target="_blank" rel="noopener">${t.mapa}<span class="so-leitor"> (${t.nova})</span></a> <a href="${IMA}" target="_blank" rel="noopener">${t.qualidade}<span class="so-leitor"> (${t.nova})</span></a></p></section>
<section><h2>${pr.perto}</h2>
<div class="perto"><div><h3>${pr.praias}</h3><ul id="outras">${perto.slice(0, 4).map(x => item(x.id + '.html', P.guarda(x.cor, 2), P.nome(x.name, l), x.type[l], x.id)).join('')}</ul></div>
<div><h3>${pr.ficar}</h3><ul>${bairros.map(x => item(`${casa}where-to-stay.html?bairro=${x.id}`, P.casa(x.cor), P.nome(x.name, l), `${F.baixa}: ${x.shortTermLow[l]}`)).join('')}</ul></div>${segredos.length ? `
<div><h3>${pr.segredos}</h3><ul>${segredos.map(x => item(`${casa}hidden-gems.html?segredo=${x.id}`, P.luz(true), P.nome(x.name, l), P.nome(x.nickname, l))).join('')}</ul></div>` : ''}</div></section>
</article>
<section class="notas">
${t.notas.slice(0, 2).map(([a, x]) => `<div><h2>${a}</h2><p>${x.replace(/\bIMA\b/, ext(IMA, 'IMA')).replace('Open-Meteo', ext('https://open-meteo.com/', 'Open-Meteo'))}</p></div>`).join('\n')}
</section>
</main>
<footer class="rodape">
<p>${P.fill(t.fontes, { om: ext('https://open-meteo.com/', 'Open-Meteo') + ' (CC BY 4.0)', osm: '© ' + ext('https://www.openstreetmap.org/copyright', 'OpenStreetMap') + ' (ODbL)', tt: ext('https://registry.opendata.aws/terrain-tiles/', 'Terrain Tiles') })}</p>
<p>Vamos Floripa, ${new Date().getFullYear()}</p>
</footer>
${['textos', 'partes', 'abrigo', 'tempo', 'praia'].map(s => `<script defer src="${up}js/${s}.js?${v('js/' + s + '.js')}"></script>`).join('\n')}
</body>
</html>
`;
}
module.exports = { pagina, anel, dados };
