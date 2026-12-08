/* app.js – Kottenboten. Eleven bygger ett program av pilar som styr en ritad
   robot genom en rutplan till nöten. Teknik åk 4–6, Lgr22 TK.4-6.3.3:
   styrning av egna konstruktioner eller andra föremål med programmering.
   Allt ritas i kod. Ingen talsyntes – bara förinspelade mp3 via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);
const RIKT = { O: [1, 0], S: [0, 1], V: [-1, 0], N: [0, -1] };
const VANSTER = { O: 'N', N: 'V', V: 'S', S: 'O' };
const HOGER = { O: 'S', S: 'V', V: 'N', N: 'O' };
const KOLUMNER = 6, RADER = 6;

const S = {
  bana: 0, program: [], robot: null, kor: false, klar: false,
  stjarnor: [0, 0, 0], ljud: true, aktiv: -1, krasch: null, fotspar: []
};

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen, matt = { cell: 0, x0: 0, y0: 0 };
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function bana() { return D.nivaer[S.bana].banor[S.i]; }
function niva() { return D.nivaer[S.bana]; }

function rita(w, h) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#F2EADB';
  ctx.fillRect(0, 0, w, h);
  const b = bana();
  if (!b) return;
  const pad = Math.min(w, h) * 0.045;
  const cell = Math.floor(Math.min((w - pad * 2) / KOLUMNER, (h - pad * 2) / RADER));
  const x0 = Math.round((w - cell * KOLUMNER) / 2);
  const y0 = Math.round((h - cell * RADER) / 2);
  matt = { cell: cell, x0: x0, y0: y0 };

  /* rutnätet: omväxlande ljusa rutor */
  for (let y = 0; y < RADER; y++) {
    for (let x = 0; x < KOLUMNER; x++) {
      ctx.fillStyle = (x + y) % 2 ? '#F6EFE2' : '#FBF6EC';
      ctx.fillRect(x0 + x * cell, y0 + y * cell, cell, cell);
    }
  }
  ctx.strokeStyle = 'rgba(62,90,107,0.16)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= KOLUMNER; x++) {
    ctx.beginPath(); ctx.moveTo(x0 + x * cell, y0); ctx.lineTo(x0 + x * cell, y0 + cell * RADER); ctx.stroke();
  }
  for (let y = 0; y <= RADER; y++) {
    ctx.beginPath(); ctx.moveTo(x0, y0 + y * cell); ctx.lineTo(x0 + cell * KOLUMNER, y0 + y * cell); ctx.stroke();
  }

  /* fotspår från förra körningen */
  S.fotspar.forEach(function (p) {
    ctx.fillStyle = 'rgba(166,83,47,0.10)';
    ctx.beginPath();
    ctx.arc(x0 + p.x * cell + cell / 2, y0 + p.y * cell + cell / 2, cell * 0.14, 0, Math.PI * 2);
    ctx.fill();
  });

  /* stenar */
  b.stenar.forEach(function (s) {
    sten(x0 + s.x * cell, y0 + s.y * cell, cell);
  });

  /* nöten */
  not(x0 + b.mal.x * cell, y0 + b.mal.y * cell, cell);

  /* Kottenboten */
  const r = S.robot || b.start;
  robot(x0 + r.x * cell, y0 + r.y * cell, cell, r.d);

  /* kraschmarkering */
  if (S.krasch) {
    ctx.strokeStyle = '#C9453D';
    ctx.lineWidth = Math.max(3, cell * 0.06);
    ctx.beginPath();
    ctx.arc(x0 + S.krasch.x * cell + cell / 2, y0 + S.krasch.y * cell + cell / 2, cell * 0.34, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function sten(x, y, c) {
  const p = c * 0.14;
  ctx.fillStyle = '#A8A196';
  ctx.strokeStyle = '#6E6A60';
  ctx.lineWidth = Math.max(2, c * 0.035);
  ctx.beginPath();
  ctx.roundRect(x + p, y + p * 1.2, c - p * 2, c - p * 2.4, c * 0.22);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.ellipse(x + c * 0.38, y + c * 0.38, c * 0.13, c * 0.08, -0.5, 0, Math.PI * 2);
  ctx.fill();
}

function not(x, y, c) {
  const cx = x + c / 2, cy = y + c * 0.56, r = c * 0.21;
  ctx.strokeStyle = '#6B4A22';
  ctx.lineWidth = Math.max(2, c * 0.035);
  ctx.fillStyle = '#C98A45';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7A5330';
  ctx.beginPath();
  ctx.ellipse(cx, cy - r * 0.72, r * 1.12, r * 0.55, 0, Math.PI, 0);
  ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#6B4A22';
  ctx.beginPath(); ctx.moveTo(cx, cy - r * 1.2); ctx.lineTo(cx + r * 0.12, cy - r * 1.75); ctx.stroke();
}

function robot(x, y, c, d) {
  const cx = x + c / 2, cy = y + c / 2, r = c * 0.31;
  /* riktningspil under kroppen */
  const [dx, dy] = RIKT[d] || RIKT.O;
  ctx.fillStyle = 'rgba(110,127,78,0.30)';
  ctx.beginPath();
  ctx.moveTo(cx + dx * c * 0.44, cy + dy * c * 0.44);
  ctx.lineTo(cx + dx * c * 0.30 - dy * c * 0.10, cy + dy * c * 0.30 + dx * c * 0.10);
  ctx.lineTo(cx + dx * c * 0.30 + dy * c * 0.10, cy + dy * c * 0.30 - dx * c * 0.10);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#6E7F4E';
  ctx.strokeStyle = '#46532F';
  ctx.lineWidth = Math.max(2, c * 0.035);
  ctx.beginPath(); ctx.roundRect(cx - r, cy - r, r * 2, r * 2, c * 0.13); ctx.fill(); ctx.stroke();
  /* antenn */
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy - r * 1.42); ctx.stroke();
  ctx.fillStyle = '#E8B94A';
  ctx.beginPath(); ctx.arc(cx, cy - r * 1.5, c * 0.045, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  /* ögon */
  ctx.fillStyle = '#FFFFFF';
  const ex = r * 0.36, ey = -r * 0.16;
  ctx.beginPath(); ctx.arc(cx - ex, cy + ey, r * 0.28, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + ex, cy + ey, r * 0.28, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2C2A26';
  const px = dx * r * 0.10, py = dy * r * 0.10;
  ctx.beginPath(); ctx.arc(cx - ex + px, cy + ey + py, r * 0.13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + ex + px, cy + ey + py, r * 0.13, 0, Math.PI * 2); ctx.fill();
  /* mun */
  ctx.strokeStyle = '#46532F';
  ctx.lineWidth = Math.max(2, c * 0.025);
  ctx.beginPath(); ctx.arc(cx, cy + r * 0.36, r * 0.26, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
}

/* ---------- programraden ---------- */
function ritaProgram() {
  const rad = $('#program');
  rad.innerHTML = '';
  if (!S.program.length) {
    const tom = document.createElement('p');
    tom.className = 'tomrad';
    tom.textContent = 'Tryck på pilarna för att bygga ett program.';
    rad.appendChild(tom);
    return;
  }
  S.program.forEach(function (k, i) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'steg' + (i === S.aktiv ? ' aktiv' : '');
    b.dataset.i = String(i);
    b.setAttribute('aria-label', 'Steg ' + (i + 1) + ': ' + kommando(k).namn + '. Tryck för att ta bort.');
    b.innerHTML = '<span class="pil" aria-hidden="true">' + kommando(k).ikon + '</span>' +
      '<span class="nr" aria-hidden="true">' + (i + 1) + '</span>';
    b.addEventListener('click', function () { taBort(i); });
    rad.appendChild(b);
  });
}
function kommando(id) {
  return D.KOMMANDON.filter(function (k) { return k.id === id; })[0] || D.KOMMANDON[1];
}

function laggTill(id) {
  if (S.kor || S.klar) return;
  S.program.push(id);
  ritaProgram();
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  tala(kommando(id).namn === 'Framåt' ? D.FRASER.framat : id === 'V' ? D.FRASER.vanster : D.FRASER.hoger);
  rita(duk.clientWidth, duk.clientHeight);
}

function taBort(i) {
  if (S.kor || S.klar) return;
  S.program.splice(i, 1);
  ritaProgram();
}

function rensa() {
  if (S.kor || S.klar) return;
  S.program = [];
  ritaProgram();
}

/* ---------- kör programmet ---------- */
function kor() {
  if (S.kor || S.klar) return;
  if (!S.program.length) {
    $('#svarText').textContent = D.FRASER.tomt;
    $('#svarText').className = '';
    tala(D.FRASER.tomt);
    return;
  }
  S.kor = true;
  S.krasch = null;
  S.fotspar = [];
  const b = bana();
  S.robot = { x: b.start.x, y: b.start.y, d: b.start.d };
  $('#korKnapp').disabled = true;
  tala(D.FRASER.kor);
  skicka('round_start');
  steg(0);
}

function steg(i) {
  if (!S.kor) return;
  if (i >= S.program.length) return avsluta(false);
  const b = bana();
  const k = S.program[i];
  S.aktiv = i;
  ritaProgram();
  const r = S.robot;
  if (k === 'F') {
    const [dx, dy] = RIKT[r.d];
    const nx = r.x + dx, ny = r.y + dy;
    const utanfor = nx < 0 || ny < 0 || nx >= KOLUMNER || ny >= RADER;
    const stenIVagen = !utanfor && b.stenar.some(function (s) { return s.x === nx && s.y === ny; });
    if (utanfor || stenIVagen) {
      S.krasch = { x: Math.max(0, Math.min(KOLUMNER - 1, nx)), y: Math.max(0, Math.min(RADER - 1, ny)) };
      rita(duk.clientWidth, duk.clientHeight);
      return avsluta(utanfor ? 'kant' : 'sten');
    }
    S.fotspar.push({ x: r.x, y: r.y });
    r.x = nx; r.y = ny;
  } else {
    r.d = k === 'V' ? VANSTER[r.d] : HOGER[r.d];
  }
  rita(duk.clientWidth, duk.clientHeight);
  if (r.x === b.mal.x && r.y === b.mal.y) {
    S.aktiv = -1;
    ritaProgram();
    return avsluta('klar');
  }
  setTimeout(function () { steg(i + 1); }, 420);
}

function avsluta(utfall) {
  S.kor = false;
  S.aktiv = -1;
  $('#korKnapp').disabled = false;
  if (utfall === 'klar') {
    S.klar = true;
    S.stjarnor[S.bana] += 1;
    $('#stjarnText').textContent = S.stjarnor[S.bana];
    $('#svarText').textContent = D.FRASER.ratt;
    $('#svarText').className = 'ratt';
    $('#kotte').innerHTML = kotten('firar');
    $('#kotte').className = 'hopp';
    tala(D.FRASER.ratt);
    skicka('round_done', Math.round(((S.bana * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    setTimeout(function () { if (S.klar) nasta(); }, 2200);
    return;
  }
  S.klar = false;
  $('#kotte').innerHTML = kotten('tanker');
  $('#kotte').className = '';
  const text = utfall === 'sten' ? D.FRASER.stopp : utfall === 'kant' ? D.FRASER.kant : D.FRASER.slut;
  $('#svarText').textContent = text;
  $('#svarText').className = '';
  tala(text);
  if (utfall === 'sten' || utfall === 'kant') skicka('hint');
  setTimeout(function () {
    S.krasch = null;
    S.fotspar = [];
    const b = bana();
    S.robot = { x: b.start.x, y: b.start.y, d: b.start.d };
    rita(duk.clientWidth, duk.clientHeight);
  }, 1400);
}

/* ---------- bana och nivå ---------- */
function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().banor.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBana(tyst) {
  const b = bana();
  S.program = []; S.kor = false; S.klar = false; S.aktiv = -1;
  S.krasch = null; S.fotspar = [];
  S.robot = { x: b.start.x, y: b.start.y, d: b.start.d };
  $('#fragText').textContent = 'Bana ' + (S.i + 1) + ' av 5 · ' + b.namn;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#kotte').innerHTML = kotten('tanker');
  $('#kotte').className = '';
  $('#korKnapp').disabled = false;
  ritaProgram();
  visaPrickar();
  layout();
  if (!tyst) tala(b.intro);
}

function startaNiva(nr, tyst) {
  S.bana = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#banaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBana(tyst);
}

function nasta() {
  S.i += 1;
  if (S.i >= niva().banor.length) return klartNiva();
  startaBana();
}

function klartNiva() {
  const sista = S.bana === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent = 'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) +
    ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

/* ---------- start ---------- */
function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);

  /* paletten */
  const pal = $('#palett');
  D.KOMMANDON.forEach(function (k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'kommando';
    b.dataset.k = k.id;
    b.setAttribute('aria-label', k.namn);
    b.innerHTML = '<span class="pil" aria-hidden="true">' + k.ikon + '</span><span class="namn">' + k.namn + '</span>';
    b.addEventListener('click', function () { laggTill(k.id); });
    pal.appendChild(b);
  });
  $('#korKnapp').addEventListener('click', kor);
  $('#rensaKnapp').addEventListener('click', rensa);

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#rutaKnapp').addEventListener('click', function () {
    if (S.bana === D.nivaer.length - 1) {
      S.stjarnor = [0, 0, 0];
      startaNiva(0);
    } else {
      startaNiva(S.bana + 1);
    }
  });
  $('#banaKnapp').addEventListener('click', function () {
    startaNiva((S.bana + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.__game = {
    S: S, startaNiva: startaNiva, startaBana: startaBana, laggTill: laggTill,
    kor: kor, steg: steg, bana: bana, rita: rita, layout: layout
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
}
document.addEventListener('DOMContentLoaded', init);
})();
