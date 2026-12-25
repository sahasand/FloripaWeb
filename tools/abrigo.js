/* Works out, once, how sheltered each beach is from every direction, and draws the flat island map.
   Writes js/abrigo.js and images/mapa.svg. Run after moving a beach or changing the relief:  node tools/abrigo.js
   Needs Google Chrome installed (it runs tools/abrigo.html in a hidden window and waits for the answer). */
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const R = path.join(__dirname, '..'), chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', dir = fs.mkdtempSync(path.join(os.tmpdir(), 'abrigo-'));
let janela; const TIPO = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const fim = c => { if (janela) janela.kill(); s.close(); s.closeAllConnections(); setTimeout(() => { fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5 }); process.exit(c); }, 400); };
const s = http.createServer((q, r) => {
  if (q.method === 'POST') { let b = ''; q.setEncoding('utf8'); q.on('data', d => b += d).on('end', () => { r.end(); const o = JSON.parse(b); if (o.erro) { console.error(o.erro); return fim(1); } gravar(o); fim(0); }); return; }
  const f = path.join(R, path.normalize(decodeURIComponent(q.url.split('?')[0]))); if (!f.startsWith(R) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': TIPO[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1', () => { janela = spawn(chrome, ['--headless=new', '--disable-gpu', '--no-first-run', '--user-data-dir=' + dir, `http://127.0.0.1:${s.address().port}/tools/abrigo.html`], { stdio: 'ignore' }); });
setTimeout(() => { console.error('No answer after 60 seconds'); fim(1); }, 6e4).unref();

function gravar({ praias, bairros, camadas }) {
  const linhas = o => Object.entries(o).map(([k, v]) => `    '${k}': ${JSON.stringify(v).replace(/"(\w+)":/g, '$1: ')}`).join(',\n');
  fs.writeFileSync(path.join(R, 'js/abrigo.js'), `/* Written by tools/abrigo.js. x, y: place on images/mapa.svg (1 unit = 10 m). olha: where the beach faces, in degrees.
   v: every 5 degrees from north, two digits for how much hills block the wind and two for how much land it crosses (00 to 99). */
var ABRIGO = {
  praias: {
${linhas(praias)}
  },
  bairros: {
${linhas(bairros)}
  }
};
if (typeof module !== 'undefined') module.exports = ABRIGO;
`);
  fs.writeFileSync(path.join(R, 'images/mapa.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5000 -6000 10000 12000" width="10000" height="12000"><!-- Map data (c) OpenStreetMap contributors (ODbL), relief from Terrain Tiles. Drawn by tools/abrigo.js -->${camadas.map(([c, d]) => `<path fill="${c}" fill-rule="evenodd" d="${d}"/>`).join('')}</svg>\n`);
  console.log(Object.keys(praias).length + ' beaches, map ' + Math.round(fs.statSync(path.join(R, 'images/mapa.svg')).size / 1024) + ' KB');
}
