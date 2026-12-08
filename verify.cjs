#!/usr/bin/env node
/* verify.cjs – Kottenboten: varje bana måste gå att köra, lösningen måste vara
   den kortaste, och varje mening appen säger måste ha en mp3-fil. */
const fs = require('fs');
const path = require('path');
const HERE = __dirname;
require(path.join(HERE, 'public/data.js'));
const D = globalThis.LF;
const K = 6, R = 6;
const RIKT = { O: [1, 0], S: [0, 1], V: [-1, 0], N: [0, -1] };
const TL = { O: 'N', N: 'V', V: 'S', S: 'O' };
const TR = { O: 'S', S: 'V', V: 'N', N: 'O' };

let fel = 0;
function kolla(ok, text) { if (!ok) { fel++; console.log('FEL:', text); } }

function kor(b, prog) {
  let { x, y, d } = b.start;
  const sten = new Set(b.stenar.map(s => s.x + ',' + s.y));
  for (const k of prog) {
    if (k === 'F') {
      const [dx, dy] = RIKT[d];
      const nx = x + dx, ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= K || ny >= R || sten.has(nx + ',' + ny)) return { krasch: true, x, y };
      x = nx; y = ny;
    } else d = k === 'V' ? TL[d] : TR[d];
  }
  return { x, y, d, mal: x === b.mal.x && y === b.mal.y };
}

function bfs(b) {
  const sten = new Set(b.stenar.map(s => s.x + ',' + s.y));
  const start = b.start.x + ',' + b.start.y + ',' + b.start.d;
  const kö = [[b.start.x, b.start.y, b.start.d, 0]];
  const sedd = new Set([start]);
  while (kö.length) {
    const [x, y, d, n] = kö.shift();
    if (x === b.mal.x && y === b.mal.y) return n;
    const steg = [['V', x, y, TL[d]], ['H', x, y, TR[d]]];
    const [dx, dy] = RIKT[d];
    const nx = x + dx, ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < K && ny < R && !sten.has(nx + ',' + ny)) steg.push(['F', nx, ny, d]);
    for (const [, sx, sy, sd] of steg) {
      const nyckel = sx + ',' + sy + ',' + sd;
      if (sedd.has(nyckel)) continue;
      sedd.add(nyckel);
      kö.push([sx, sy, sd, n + 1]);
    }
  }
  return null;
}

let antal = 0;
D.nivaer.forEach((niv, ni) => {
  kolla(niv.banor.length === 5, 'nivå ' + (ni + 1) + ' ska ha 5 banor');
  niv.banor.forEach((b, bi) => {
    antal++;
    const namn = 'bana ' + (ni * 5 + bi + 1) + ' (' + b.namn + ')';
    kolla(b.start.x >= 0 && b.start.x < K && b.start.y >= 0 && b.start.y < R, namn + ': start utanför planen');
    kolla(!b.stenar.some(s => s.x === b.start.x && s.y === b.start.y), namn + ': sten på startrutan');
    kolla(!b.stenar.some(s => s.x === b.mal.x && s.y === b.mal.y), namn + ': sten på nöten');
    const ut = kor(b, b.losning);
    kolla(ut.mal === true, namn + ': lösningen når inte nöten (' + JSON.stringify(ut) + ')');
    const kort = bfs(b);
    kolla(kort !== null, namn + ': banan går inte att lösa alls');
    kolla(kort === b.losning.length, namn + ': lösningen är ' + b.losning.length + ' steg, kortaste är ' + kort);
    kolla(b.losning.length <= 18, namn + ': för lång lösning för åk 4–6 (' + b.losning.length + ')');
    /* varje bana måste kräva minst en sväng, annars lär den inget om programmering */
    if (ni * 5 + bi > 0) kolla(b.losning.some(k => k !== 'F'), namn + ': ingen sväng i lösningen');
  });
});
kolla(antal === D.ANTAL && D.ANTAL === 15, 'antalet banor ska vara 15, är ' + antal);

/* rösttäckning: varje mening appen säger ska ha en mp3 */
globalThis.window = globalThis;
require(path.join(HERE, 'public/ljud/lines.js'));
const ROST = globalThis.__ROST || {};
const meningar = Object.values(D.FRASER).concat(D.nivaer.flatMap(n => n.banor.map(b => b.intro)));
const utan = meningar.filter(m => !ROST[m]);
kolla(utan.length === 0, 'saknar mp3: ' + utan.join(' | '));
const filer = fs.readdirSync(path.join(HERE, 'public/ljud')).filter(f => f.endsWith('.mp3'));
kolla(filer.length >= meningar.length, 'färre mp3-filer (' + filer.length + ') än meningar (' + meningar.length + ')');

/* ingen talsyntes någonstans i koden */
['public/app.js', 'public/index.html', 'public/styles.css'].forEach(f => {
  const t = fs.readFileSync(path.join(HERE, f), 'utf8');
  kolla(!/speechSynthesis/i.test(t), f + ' innehåller speechSynthesis');
  kolla(!/<script[^>]+src="https?:\/\//.test(t.replace('https://www.skolappar.org/kotten.js', '')), f + ' laddar en tredjepartsfil');
});

/* texten får inte säga "ni" till barnet, och decimaler skrivs med komma */
const allText = JSON.stringify(D);
kolla(!/\bni\b/i.test(allText), 'texten säger "ni" till barnet');
kolla(!/\d\.\d/.test(allText), 'decimal med punkt i stället för komma');

console.log((fel ? fel + ' fel' : '0 fel') + ' – ' + antal + ' banor, ' + meningar.length + ' repliker, ' + filer.length + ' mp3');
process.exit(fel ? 1 : 0);
