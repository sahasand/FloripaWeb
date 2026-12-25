/* Writes every page from the data and the texts: 4 main ones and one per beach, in Portuguese at the root and in English under /en/.
   Run after changing any text or data:  node tools/gerar.js   (no packages needed) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), J = f => path.join(R, 'js', f);
const T = require(J('textos.js')), P = require(J('partes.js')), PRAIA = require('./praia.js');
const c = {}; vm.createContext(c);
for (const f of ['beaches.js', 'neighborhoods.js', 'gems.js']) vm.runInContext(fs.readFileSync(J(f), 'utf8'), c);
const D = vm.runInContext('({ praia: beaches, ficar: neighborhoods, segredo: gems })', c);
for (const k in D) D[k].forEach((x, i) => { x.cor = P.CORES[i % P.CORES.length]; });
const SITE = 'https://vamosfloripa.com', IMA = 'https://balneabilidade.ima.sc.gov.br/';
const PAG = [['index.html', 'praia', 'praia', 'home'], ['find-your-beach.html', 'praia', 'quiz', 'beach'], ['where-to-stay.html', 'ficar', 'ficar', 'stay'], ['hidden-gems.html', 'segredo', 'segredo', 'gems']];
const NAV = { praia: 'index.html', ficar: 'where-to-stay.html', segredo: 'hidden-gems.html' };
const h = s => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const url = (l, f) => SITE + (l === 'en' ? '/en/' : '/') + (f === 'index.html' ? '' : f);
const ext = (u, s) => `<a href="${u}">${s}</a>`;
// a page keeps its date in the sitemap while its content stays the same (version numbers don't count)
const hoje = new Date().toLocaleDateString('sv'), mapaSite = path.join(R, 'sitemap.xml'), velho = {}, datas = {}, limpo = s => s.replace(/\.(css|js)\?\w+/g, '.$1');
if (fs.existsSync(mapaSite)) for (const m of fs.readFileSync(mapaSite, 'utf8').matchAll(/<loc>([^<]+)<\/loc><lastmod>([\d-]+)/g)) velho[m[1]] = m[2];
function gravar(arq, html, u) { const f = path.join(R, arq), antes = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : ''; datas[u] = velho[u] && limpo(antes) === limpo(html) ? velho[u] : hoje; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }
const v = f => { const s = fs.statSync(path.join(R, f)); return Math.round(s.mtimeMs / 1000).toString(36); };

for (const l of ['pt', 'en']) for (const [arq, modo, chave, og] of PAG) {
  const t = T[l], pg = t.paginas[chave], n = { n: D[modo].length }, up = l === 'en' ? '../' : '', outro = l === 'en' ? '../' + arq : 'en/' + arq;
  const itens = D[modo], titulo = h(P.fill(pg.titulo, n)), desc = h(P.fill(pg.desc, n));
  const lista = modo === 'segredo' ? `<div class="historias">${itens.map(x => P.historia(x, l, t)).join('\n')}</div>` : `<ul class="linhas">\n${itens.map(x => P.linha(modo, x, l, NAV[modo])).join('\n')}\n</ul>`;
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: P.fill(pg.titulo, n).split(' | ')[0], itemListElement: itens.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: P.nome(x.name, l), url: modo === 'praia' ? url(l, P.pagina(x.id, l)) : `${url(l, NAV[modo])}?${P.PARAM[modo]}=${x.id}` })) };
  const html = `<!DOCTYPE html>
<html lang="${l === 'pt' ? 'pt-BR' : 'en'}" data-modo="${modo}" data-pagina="${chave}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url(l, arq)}">
<link rel="alternate" hreflang="pt-BR" href="${url('pt', arq)}">
<link rel="alternate" hreflang="en" href="${url('en', arq)}">
<link rel="alternate" hreflang="x-default" href="${url('pt', arq)}">
<meta property="og:site_name" content="Vamos Floripa">
<meta property="og:type" content="website">
<meta property="og:locale" content="${l === 'pt' ? 'pt_BR' : 'en_US'}">
<meta property="og:title" content="${h(P.fill(pg.titulo, n).split(' | ')[0])}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url(l, arq)}">
<meta property="og:image" content="${SITE}/images/og-${og}${l === 'en' ? '-en' : ''}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${{ praia: '#FFD23F', ficar: '#FF7A59', segredo: '#1A1450' }[modo]}">
<link rel="icon" href="${up}images/icone.svg" type="image/svg+xml">
<link rel="preload" href="${up}fonts/bagel-fat-one.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}css/site.css?${v('css/site.css')}">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<!-- Page written by tools/gerar.js. Edit js/textos.js or the data files, then run it again. -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YWZ0Z7G7F4"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-YWZ0Z7G7F4');</script>
</head>
<body>
<a class="pular" href="#lista">${t.nav.pular}</a>
<main>
<section class="palco" id="palco">
<header class="topo">
<a class="marca" href="index.html">Vamos Floripa</a>
<nav aria-label="${t.nav.rotulo}">${Object.keys(NAV).map(m => `<a href="${NAV[m]}" data-ir="${m}"${m === modo ? ' aria-current="page"' : ''}>${t.nav[m]}</a>`).join('')}</nav>
<div class="lingua" role="group" aria-label="${t.nav.idioma}"><a href="${l === 'pt' ? arq : outro}" lang="pt-BR" hreflang="pt-BR" aria-label="PT, português"${l === 'pt' ? ' aria-current="true"' : ''}>PT</a><a href="${l === 'en' ? arq : outro}" lang="en" hreflang="en" aria-label="EN, English"${l === 'en' ? ' aria-current="true"' : ''}>EN</a></div>
</header>
<h1 id="titulo">${pg.h1}</h1>
<canvas id="ilha" role="img" aria-label="${h(t.canvas)}"></canvas>
<div class="nomes" id="nomes" aria-hidden="true"></div>
<noscript><style>.palco{background:var(--ceu) var(--foto) 50% 60%/cover no-repeat}.palco canvas{display:none}</style><p class="aviso">${t.semJs}</p></noscript>
<div class="pe" id="pe"></div>
<aside class="painel" id="painel" hidden></aside>
</section>
<div class="divisa"></div>
<section class="lista" id="lista">
<h2 id="lista-h">${t.listaH[modo]}</h2>
<p id="lista-p">${t.listaSub[modo]}</p>
<div id="lista-c">
${lista}
</div>
</section>
<section class="notas">
${t.notas.map(([a, b]) => `<div><h2>${a}</h2><p>${b.replace(/\bIMA\b/, ext(IMA, 'IMA')).replace('Open-Meteo', ext('https://open-meteo.com/', 'Open-Meteo')).replace(/Decret?o? 29014|Decree 29014/, m => ext('https://www.legisweb.com.br/legislacao/?id=491558', m))}</p></div>`).join('\n')}
</section>
</main>
<footer class="rodape">
<p>${P.fill(t.fontes, { om: ext('https://open-meteo.com/', 'Open-Meteo') + ' (CC BY 4.0)', osm: '© ' + ext('https://www.openstreetmap.org/copyright', 'OpenStreetMap') + ' (ODbL)', tt: ext('https://registry.opendata.aws/terrain-tiles/', 'Terrain Tiles') })}</p>
<p>Vamos Floripa, ${new Date().getFullYear()}</p>
</footer>
${['mapa', 'lugares', 'textos', 'partes', 'beaches', 'neighborhoods', 'gems', 'tempo', 'vento', 'ilha', 'app'].map(s => `<script defer src="${up}js/${s}.js?${v('js/' + s + '.js')}"></script>`).join('\n')}
</body>
</html>
`;
  gravar((l === 'en' ? 'en/' : '') + arq, html, url(l, arq));
}
for (const l of ['pt', 'en']) for (const b of D.praia) gravar((l === 'en' ? 'en/' : '') + P.pagina(b.id, l), PRAIA.pagina(b, l, D, { SITE, IMA, v, ext }), url(l, P.pagina(b.id, l)));
const todas = [...PAG.map(([f]) => () => f), ...D.praia.map(b => l => P.pagina(b.id, l))];
fs.writeFileSync(mapaSite, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['pt', 'en'].flatMap(l => todas.map(f => `<url><loc>${url(l, f(l))}</loc><lastmod>${datas[url(l, f(l))]}</lastmod><xhtml:link rel="alternate" hreflang="pt-BR" href="${url('pt', f('pt'))}"/><xhtml:link rel="alternate" hreflang="en" href="${url('en', f('en'))}"/></url>`)).join('\n')}
</urlset>
`);
console.log(Object.keys(datas).length + ' pages and sitemap.xml written:', Object.entries(D).map(([k, x]) => k + ' ' + x.length).join(', '));
