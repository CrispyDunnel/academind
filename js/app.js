'use strict';
const $ = id => document.getElementById(id);
const num = n => n.toLocaleString('id-ID', { maximumFractionDigits: 1 });

// Progres disimpan di browser. Kalau penyimpanan diblokir, web tetap jalan.
const store = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem('academind-' + key)) ?? fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('academind-' + key, JSON.stringify(value)); } catch { /* abaikan */ }
  }
};

/* Menu */
const menu = $('menu'), menuBtn = $('menuBtn');
function toggleMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
}
menuBtn.onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.onclick = e => { if (e.target.closest('a')) toggleMenu(false); };
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  const link = menu.querySelector(`a[href="#${e.target.id}"]`);
  if (link) link.classList.toggle('on', e.isIntersecting);
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

/* Link dan kontak */
$('contacts').innerHTML = SITE.contacts.filter(c => c.url)
  .map(c => `<li>${c.label}: <a href="${c.url}" target="_blank" rel="noopener">${c.text}</a></li>`).join('');
for (const [id, url] of [['gameLink', SITE.gameUrl], ['podcastLink', SITE.podcastUrl]]) {
  if (url) { $(id).href = url; $(id).hidden = false; }
}

/* Video baru dimuat saat diklik supaya halaman ringan */
$('playVideo').onclick = () => {
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${SITE.videoId}?autoplay=1&rel=0`;
  frame.title = 'Dampak FOMO dan media sosial';
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  $('playVideo').replaceWith(frame);
  frame.focus();
};

/* Latihan napas 4-4-4 */
const PHASES = [['Tarik', true, 262], ['Tahan', true, 330], ['Hembuskan', false, 196]];
let breathTimer = null, audio = null;
function tone(freq) {
  if (!$('breathSound').checked) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  audio ??= new Ctx();
  const osc = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.12, t + 0.4);
  gain.gain.linearRampToValueAtTime(0, t + 3.6);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + 3.7);
}
$('breathBtn').onclick = () => {
  if (breathTimer) {
    clearInterval(breathTimer);
    breathTimer = null;
    $('orb').classList.remove('big');
    $('orbText').textContent = 'Siap?';
    $('breathBtn').textContent = 'Mulai bernapas';
    if (audio) { audio.close(); audio = null; }
    return;
  }
  let i = 0;
  const step = () => {
    const [label, big, freq] = PHASES[i++ % PHASES.length];
    $('orbText').textContent = label;
    $('orb').classList.toggle('big', big);
    tone(freq);
  };
  step();
  breathTimer = setInterval(step, 4000);
  $('breathBtn').textContent = 'Berhenti';
};

/* Kelas digital */
let done = store.get('modul', []);
$('modules').innerHTML = MODULES.map((m, i) => `
  <details id="modul-${i + 1}"${i === 0 ? ' open' : ''}>
    <summary><span>Modul ${i + 1}: ${m.title}</span><em hidden>Selesai</em></summary>
    <div class="mod-body">
      <p><strong>Tujuan:</strong> ${m.goal}</p>
      <div class="points">${m.points.map(p => `<div><h4>${p[0]}</h4><p>${p[1]}</p></div>`).join('')}</div>
      <div class="row"><button class="btn" data-done="${i}"></button></div>
    </div>
  </details>`).join('');
function drawProgress() {
  MODULES.forEach((_, i) => {
    const card = $('modul-' + (i + 1)), ok = done.includes(i);
    card.querySelector('em').hidden = !ok;
    card.querySelector('[data-done]').textContent = ok ? 'Batalkan tanda selesai' : 'Tandai selesai';
  });
  $('modCount').textContent = `${done.length} dari ${MODULES.length} modul selesai`;
  $('modBar').style.width = done.length / MODULES.length * 100 + '%';
}
$('modules').onclick = e => {
  const btn = e.target.closest('[data-done]');
  if (!btn) return;
  const i = Number(btn.dataset.done);
  done = done.includes(i) ? done.filter(x => x !== i) : [...done, i];
  store.set('modul', done);
  drawProgress();
};
drawProgress();

// Tombol saran modul dipakai di hasil game dan refleksi
const moduleButton = i => `<button class="btn" data-open="${i}">Buka Modul ${i + 1}</button>`;
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-open]');
  if (!btn) return;
  const card = $('modul-' + (Number(btn.dataset.open) + 1));
  card.open = true;
  card.scrollIntoView();
  card.querySelector('summary').focus({ preventScroll: true });
});

/* Game */
const gameBox = $('gameBox');
let turn = 0, picks = [], order = [];
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function setBuddy(level, battery) {
  $('buddyScreen').setAttribute('fill', level.screen);
  $('buddyMouth').setAttribute('d', level.mouth);
  $('buddyBattery').style.width = 56 * battery + 'px';
}
function startGame() {
  turn = 0;
  picks = [];
  order = GAME.map(() => shuffle([0, 1, 2, 3]));
  drawGame();
}
function drawGame() {
  const item = GAME[turn];
  setBuddy(LEVELS[1], turn / GAME.length);
  gameBox.innerHTML = `
    <div class="meta"><span>Misi ${turn + 1} dari ${GAME.length}</span><span>${item.cat}</span></div>
    <div class="bar"><i style="width:${(turn + 1) / GAME.length * 100}%"></i></div>
    <h3 class="q" tabindex="-1">${item.q}</h3>
    <div class="opts">${order[turn].map(k =>
      `<button class="opt${picks[turn] === k ? ' sel' : ''}" aria-pressed="${picks[turn] === k}" data-pick="${k}">${item.a[k]}</button>`).join('')}</div>
    <div class="row">
      <button class="btn plain" data-nav="-1"${turn ? '' : ' disabled'}>Kembali</button>
      <button class="btn" data-nav="1"${picks[turn] === undefined ? ' disabled' : ''}>${turn === GAME.length - 1 ? 'Lihat hasil' : 'Lanjut'}</button>
    </div>`;
}
function drawResult() {
  const score = picks.reduce((sum, k) => sum + POINTS[k], 0);
  const level = LEVELS.find(l => score >= l.min);
  const cats = {};
  GAME.forEach((g, i) => {
    cats[g.cat] ??= { got: 0, max: 0 };
    cats[g.cat].got += POINTS[picks[i]];
    cats[g.cat].max += POINTS[0];
  });
  const rows = Object.entries(cats).map(([name, c]) => ({ name, pct: c.got / c.max * 100 }));
  const weak = rows.reduce((a, b) => b.pct < a.pct ? b : a);
  setBuddy(level, score / 100);
  gameBox.innerHTML = `
    <div class="result">
      <div class="score" tabindex="-1">${num(score)}</div>
      <p>dari 100 poin</p>
      <h3>${level.name}</h3>
      <p>${level.text}</p>
      <div class="cats">${rows.map(r => `<div><span>${r.name}<b>${num(r.pct)}%</b></span><div class="bar"><i style="width:${r.pct}%"></i></div></div>`).join('')}</div>
      ${weak.pct < 100 ? `<p class="why">Bagian yang paling bisa kamu perbaiki: <strong>${weak.name.toLowerCase()}</strong>.</p>` : ''}
      <div class="row">${weak.pct < 100 ? moduleButton(CATEGORY_MODULE[weak.name]) : ''}<button class="btn plain" data-restart>Main lagi</button></div>
    </div>`;
  gameBox.querySelector('.score').focus({ preventScroll: true });
}
gameBox.onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.pick) {
    picks[turn] = Number(b.dataset.pick);
    drawGame();
    gameBox.querySelector('.opt.sel').focus({ preventScroll: true });
  } else if (b.dataset.nav) {
    turn += Number(b.dataset.nav);
    if (turn === GAME.length) drawResult();
    else { drawGame(); gameBox.querySelector('.q').focus({ preventScroll: true }); }
    if (gameBox.getBoundingClientRect().top < 70) gameBox.scrollIntoView();
  } else if ('restart' in b.dataset) startGame();
};
startGame();

/* Bank soal */
const bankBox = $('bankBox'), tabs = [...document.querySelectorAll('[data-tab]')];
const radio = (name, value, text) => `<label class="opt"><input type="radio" name="${name}" value="${value}"><span>${text}</span></label>`;
function openTab(tab) {
  tabs.forEach(t => {
    const on = t.dataset.tab === tab;
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
  });
  bankBox.setAttribute('aria-labelledby', 'tab-' + tab);
  const reflect = tab === 'refleksi';
  bankBox.innerHTML = `
    <form data-kind="${tab}" novalidate>
      ${(reflect ? REFLECTION : QUIZ).map((item, i) => `<fieldset><legend>${i + 1}. ${item.q}</legend>
        <div class="${reflect ? 'scale' : 'opts'}">${reflect
          ? SCALE.map((s, k) => radio('q' + i, k + 1, s)).join('')
          : item.a.map((a, k) => radio('q' + i, k, `${'ABCD'[k]}. ${a}`)).join('')}</div></fieldset>`).join('')}
      <button class="btn">${reflect ? 'Lihat refleksi' : 'Kumpulkan jawaban'}</button>
      <p class="msg" role="alert"></p>
    </form>`;
}
const scoreRow = (label, value) => `<div><strong>${label}: ${value}</strong><div class="bar"><i style="width:${value}%"></i></div></div>`;
function finish(html) {
  bankBox.innerHTML = `<div class="result">${html}</div>`;
  const head = bankBox.querySelector('h3');
  head.tabIndex = -1;
  head.focus({ preventScroll: true });
  bankBox.scrollIntoView();
}
function showReflection(ans) {
  const top = Math.max(...ans);
  const mods = [...new Set(REFLECTION.filter((_, i) => ans[i] === top).map(r => r.mod))];
  finish(`<h3>Refleksimu hari ini</h3>
    <div class="compare">${REFLECTION.map((r, i) => `<div><p>${r.q}</p><strong>${SCALE[ans[i] - 1]}</strong><div class="bar"><i style="width:${ans[i] * 25}%"></i></div></div>`).join('')}</div>
    <p>${top >= 3
      ? 'Ada hal yang cukup sering kamu alami. Mulai dari modul berikut, dan jangan ragu bercerita kepada orang yang kamu percaya.'
      : 'Hal-hal ini jarang kamu alami. Pertahankan kebiasaan baikmu.'}</p>
    <div class="row">${top >= 3 ? mods.map(moduleButton).join('') : ''}<button class="btn plain" data-again="refleksi">Isi ulang</button></div>`);
}
function showPre(value) {
  store.set('pre', value);
  finish(`<h3>Nilai pre-test kamu</h3><div class="score">${value}</div>
    <p>Ini titik awalmu. Pelajari video dan modulnya, lalu kerjakan post-test untuk melihat perubahan dan pembahasannya.</p>
    <div class="row"><a class="btn" href="#media">Lanjut ke media digital</a><button class="btn plain" data-again="pre">Ulangi pre-test</button></div>`);
}
function showPost(value, ans) {
  const pre = store.get('pre', null);
  finish(`<h3>Nilai post-test kamu</h3><div class="score">${value}</div>
    ${pre === null
      ? '<p>Kamu belum mengerjakan pre-test, jadi belum ada nilai pembanding.</p>'
      : `<div class="compare">${scoreRow('Pre-test', pre)}${scoreRow('Post-test', value)}</div>`}
    <h3 class="review">Pembahasan</h3>
    ${QUIZ.map((item, i) => `<fieldset><legend>${i + 1}. ${item.q}</legend>
      ${ans[i] !== item.key ? `<div class="opt wrong">Jawabanmu: ${item.a[ans[i]]}</div>` : ''}
      <div class="opt right">Jawaban benar: ${item.a[item.key]}</div><p class="why">${item.why}</p></fieldset>`).join('')}
    <button class="btn plain" data-again="post">Ulangi post-test</button>`);
}
bankBox.addEventListener('submit', e => {
  e.preventDefault();
  const kind = e.target.dataset.kind, data = new FormData(e.target);
  const list = kind === 'refleksi' ? REFLECTION : QUIZ;
  const ans = list.map((_, i) => data.has('q' + i) ? Number(data.get('q' + i)) : null);
  const empty = ans.indexOf(null);
  if (empty >= 0) {
    e.target.querySelector('.msg').textContent = `Nomor ${empty + 1} belum dijawab.`;
    e.target.querySelector(`[name=q${empty}]`).focus();
    return;
  }
  if (kind === 'refleksi') return showReflection(ans);
  const value = ans.filter((a, i) => a === QUIZ[i].key).length * 100 / QUIZ.length;
  if (kind === 'pre') showPre(value);
  else showPost(value, ans);
});
bankBox.addEventListener('click', e => {
  const b = e.target.closest('[data-again]');
  if (b) openTab(b.dataset.again);
});
tabs.forEach((t, i) => {
  t.onclick = () => openTab(t.dataset.tab);
  t.onkeydown = e => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    const next = tabs[(i + move + tabs.length) % tabs.length];
    openTab(next.dataset.tab);
    next.focus();
  };
});
openTab('pre');
document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', () => openTab(a.dataset.go)));
