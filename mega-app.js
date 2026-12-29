// M Jawad 14 — Mega Syllabus Hub (Global Search, Nichor Reader, Unlimited Math, Mock Exam & Mistake Vault)
(function () {
  const SYL = window.MEGA_SYLLABUS;
  const ENG = window.ENGLISH_MEGA;
  const AudioFX = window.GameAudio;
  const Visuals = window.GameVisuals;
  if (!SYL || !Array.isArray(SYL.books)) return;

  const STORE_KEY = 'mjawad14_mega_v1';
  let store = { xp: 0, mastered: {}, mistakes: [], examsDone: 0, bestExam: 0 };
  try {
    const raw = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    store = Object.assign(store, raw || {});
    if (!Array.isArray(store.mistakes)) store.mistakes = [];
    if (!store.mastered) store.mastered = {};
  } catch (e) {}

  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {} }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function getRank(xp) {
    if (xp >= 2500) return '👑 Position #1 Champion';
    if (xp >= 1400) return '🥇 Class Topper';
    if (xp >= 700)  return '🥈 Smart Scholar';
    if (xp >= 250)  return '🥉 Fast Explorer';
    return '⚡ Rising Rookie';
  }
  function speak(t) { if (AudioFX && AudioFX.speak) { AudioFX.unlock(); AudioFX.speak(t); } }
  function tap() { if (AudioFX && AudioFX.playTap) { AudioFX.unlock(); AudioFX.playTap(); } }
  function addMistake(qObj, tag) {
    const key = qObj.q;
    const found = store.mistakes.find(m => m.q === key);
    if (found) { found.streak = 0; }
    else {
      store.mistakes.unshift({ q: qObj.q, ur: qObj.ur || '', opts: qObj.opts, a: qObj.a, exp: qObj.exp || '', tag: tag || 'Revision', streak: 0 });
      if (store.mistakes.length > 60) store.mistakes.pop();
    }
    save();
  }
  function markMistakeHit(qText) {
    const idx = store.mistakes.findIndex(m => m.q === qText);
    if (idx === -1) return;
    store.mistakes[idx].streak = (store.mistakes[idx].streak || 0) + 1;
    if (store.mistakes[idx].streak >= 2) store.mistakes.splice(idx, 1);
    save();
  }

  // Build Unlimited Random Math Question (All NBF Grade 6 chapters!)
  function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function gcd(a, b) { while (b) { [a, b] = [b, a % b]; } return a; }
  function shuffle(arr) {
    const c = arr.slice();
    for (let i = c.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [c[i], c[j]] = [c[j], c[i]];
    }
    return c;
  }
  function makeNumOpts(ans, extras, suffix) {
    const suf = suffix || '';
    const set = new Set([ans]);
    extras.forEach(x => { if (set.size < 4 && x !== ans) set.add(x); });
    let bump = 1;
    while (set.size < 4) { set.add(ans + bump); bump += 2; }
    const arr = shuffle(Array.from(set).slice(0, 4));
    return { opts: arr.map(v => v + suf), a: arr.indexOf(ans) };
  }

  function genMathQ() {
    const pick = randInt(1, 9);
    if (pick === 1) {
      const a = randInt(4, 15), b = randInt(2, 9), c = randInt(2, 8);
      const ans = a + b * c;
      const o = makeNumOpts(ans, [(a + b) * c, ans + c, ans - b]);
      return { tag: 'BODMAS', q: `Solve: ${a} + ${b} × ${c} = ?`, ur: 'Pehle multiply (×), phir add (+)!', opts: o.opts, a: o.a, exp: `${b}×${c}=${b * c}, phir ${a}+${b * c}=${ans}.` };
    }
    if (pick === 2) {
      const a = -randInt(5, 20), b = randInt(6, 28);
      const ans = a + b;
      const o = makeNumOpts(ans, [a - b, -(ans), ans + 4, ans - 3]);
      return { tag: 'Integers', q: `Evaluate: (${a}) + (+${b}) = ?`, ur: 'Mukhtalif signs: bara − chota, baray ka sign!', opts: o.opts, a: o.a, exp: `(${a}) + (${b}) = ${ans >= 0 ? '+' : ''}${ans}.` };
    }
    if (pick === 3) {
      const f = randInt(2, 7), p = randInt(2, 5), q = p + randInt(1, 4);
      const x = f * p, y = f * q, g = gcd(x, y);
      const o = makeNumOpts(g, [g * 2, Math.max(1, g - 1), f + 2, 1]);
      return { tag: 'HCF', q: `Find the HCF of ${x} and ${y}:`, ur: 'Dono numbers ko divide karne wala sab se bara number?', opts: o.opts, a: o.a, exp: `HCF(${x}, ${y}) = ${g}.` };
    }
    if (pick === 4) {
      const base = randInt(1, 6) * 100;
      const pcts = [10, 20, 25, 50];
      const p = pcts[randInt(0, pcts.length - 1)];
      const ans = (base * p) / 100;
      const o = makeNumOpts(ans, [ans + 20, Math.max(5, ans - 15), base / 10, p]);
      return { tag: 'Percentage', q: `Find ${p}% of ${base}:`, ur: `Formula: (${p}/100) × ${base}`, opts: o.opts, a: o.a, exp: `${p}% of ${base} = ${ans}.` };
    }
    if (pick === 5) {
      const r1 = randInt(2, 4), r2 = randInt(3, 5), unit = randInt(10, 50) * 2;
      const total = (r1 + r2) * unit, bigger = Math.max(r1, r2) * unit;
      const o = makeNumOpts(bigger, [Math.min(r1, r2) * unit, total / 2, bigger + unit]);
      return { tag: 'Ratio', q: `Divide Rs ${total} in ratio ${r1}:${r2}. Larger share?`, ur: `Total parts = ${r1 + r2}. 1 part = ${unit}!`, opts: o.opts, a: o.a, exp: `Larger part = ${Math.max(r1, r2)} × ${unit} = Rs ${bigger}.` };
    }
    if (pick === 6) {
      const m = randInt(2, 6), x = randInt(2, 12), c = randInt(1, 15);
      const rhs = m * x + c;
      const o = makeNumOpts(x, [x + 1, x + 2, Math.max(1, x - 1), x + 3]);
      return { tag: 'Linear Eq', q: `Solve for x: ${m}x + ${c} = ${rhs}`, ur: `Pehle ${rhs} − ${c}, phir ÷ ${m}!`, opts: o.opts, a: o.a, exp: `${m}x = ${rhs - c} → x = ${x}.` };
    }
    if (pick === 7) {
      const a1 = randInt(35, 75), a2 = randInt(35, 75), a3 = 180 - (a1 + a2);
      const o = makeNumOpts(a3, [a3 + 10, Math.max(10, a3 - 10), 90 - Math.min(a1, 80), 180 - a1], '°');
      return { tag: 'Triangle', q: `Triangle angles are ${a1}° and ${a2}°. Third angle?`, ur: 'Triangle ke teeno angles ka sum = 180°!', opts: o.opts, a: o.a, exp: `180° − (${a1}° + ${a2}°) = ${a3}°.` };
    }
    if (pick === 8) {
      const l = randInt(4, 14), w = randInt(3, 9), area = l * w;
      const o = makeNumOpts(area, [2 * (l + w), area + l, Math.max(4, area - w)], ' cm²');
      return { tag: 'Area', q: `Area of rectangle (L=${l} cm, W=${w} cm):`, ur: 'Formula: Area = Length × Width', opts: o.opts, a: o.a, exp: `${l} × ${w} = ${area} cm².` };
    }
    const s = randInt(2, 6), vol = s * s * s;
    const o = makeNumOpts(vol, [6 * s * s, s * s, s * 3, vol + s], ' cm³');
    return { tag: 'Volume', q: `Volume of a cube with edge ${s} cm:`, ur: 'Formula: Volume = s × s × s', opts: o.opts, a: o.a, exp: `${s}³ = ${vol} cm³.` };
  }

  // Scoped glowing UI styles
  const css = `
    .ma-hub-bar { margin-top: 12px; display: flex; flex-direction: column; gap: 8px; }
    .ma-rank-line {
      display: flex; align-items: center; justify-content: center; gap: 10px; flex-wrap: wrap;
      font-size: 0.82rem; font-weight: 900; color: #2dff96;
      background: rgba(0, 240, 255, 0.1); border: 1px solid rgba(0, 240, 255, 0.35);
      border-radius: 999px; padding: 5px 14px;
    }
    .ma-btn-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
    .ma-pill-btn {
      border-radius: 13px; padding: 10px 10px; font-size: 0.82rem; font-weight: 900;
      cursor: pointer; border: 1.8px solid #00f0ff; color: #fff;
      background: linear-gradient(135deg, rgba(0,240,255,0.22), rgba(155,92,255,0.28));
      transition: transform 0.14s;
    }
    .ma-pill-btn.green { border-color: #2dff96; background: linear-gradient(135deg, rgba(45,255,150,0.25), rgba(0,180,216,0.25)); }
    .ma-pill-btn.pink { border-color: #ff3cac; background: linear-gradient(135deg, rgba(255,60,172,0.26), rgba(155,92,255,0.28)); }
    .ma-pill-btn.gold { border-color: #ffd43b; background: linear-gradient(135deg, rgba(255,212,59,0.26), rgba(255,138,0,0.24)); color: #fff5b8; }
    .ma-pill-btn:active { transform: scale(0.95); }

    .ma-overlay {
      position: fixed; inset: 0; z-index: 9998; display: none; flex-direction: column;
      background: radial-gradient(circle at top, #17104a, #060418 75%);
      padding: 12px; gap: 10px; overflow: hidden;
    }
    .ma-overlay.open { display: flex; }
    .ma-head {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      background: rgba(20, 15, 64, 0.96); border: 2px solid #00f0ff; border-radius: 16px; padding: 10px 14px;
    }
    .ma-title { font-size: 1.05rem; font-weight: 900; color: #ffd43b; }
    .ma-sub { font-size: 0.74rem; color: #b8c4f5; }
    .ma-close {
      border: 1.5px solid #ff5c7a; background: rgba(255,92,122,0.2); color: #fff;
      font-weight: 900; border-radius: 10px; padding: 7px 12px; cursor: pointer;
    }
    .ma-body { flex: 1; overflow-y: auto; max-width: 960px; width: 100%; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; padding-bottom: 24px; }
    .ma-search-input {
      width: 100%; padding: 12px 15px; border-radius: 14px; font-size: 0.96rem;
      border: 2px solid #00f0ff; background: rgba(255,255,255,0.09); color: #fff; outline: none;
    }
    .ma-search-input::placeholder { color: #a7b8f0; }
    .ma-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 10px; }
    .ma-card {
      background: rgba(20, 18, 62, 0.92); border: 1.5px solid rgba(0,240,255,0.38);
      border-radius: 15px; padding: 12px 13px; display: flex; flex-direction: column; gap: 6px; color: #fff; text-align: left;
    }
    .ma-card.click { cursor: pointer; transition: transform 0.14s; }
    .ma-card.click:hover { transform: translateY(-2px); border-color: #ffd43b; }
    .ma-card.done { border-color: #2dff96; background: rgba(12, 48, 42, 0.78); }
    .ma-tag {
      display: inline-block; align-self: flex-start; font-size: 0.7rem; font-weight: 800;
      padding: 2px 9px; border-radius: 999px; background: rgba(0,240,255,0.18); color: #00f0ff;
    }
    .ma-pts { margin: 0; padding-left: 18px; display: flex; flex-direction: column; gap: 5px; font-size: 0.87rem; line-height: 1.42; color: #eef2ff; }
    .ma-row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; justify-content: space-between; }
    .ma-sm-btn {
      border: 1.5px solid #ffd43b; background: rgba(255,212,59,0.16); color: #ffd43b;
      border-radius: 10px; padding: 6px 10px; font-size: 0.78rem; font-weight: 800; cursor: pointer;
    }
    .ma-sm-btn.ok { border-color: #2dff96; color: #2dff96; background: rgba(45,255,150,0.14); }
    .ma-sm-btn.cyan { border-color: #00f0ff; color: #00f0ff; background: rgba(0,240,255,0.14); }
    .ma-opt-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .ma-opt {
      padding: 12px; border-radius: 13px; border: 2px solid rgba(255,255,255,0.22);
      background: rgba(255,255,255,0.08); color: #fff; font-weight: 800; font-size: 0.92rem; cursor: pointer; text-align: left;
    }
    .ma-opt.right { border-color: #2dff96; background: rgba(45,255,150,0.24); }
    .ma-opt.wrong { border-color: #ff5c7a; background: rgba(255,92,122,0.24); }
    .ma-fb { border-radius: 14px; padding: 12px; font-size: 0.88rem; line-height: 1.45; }
    .ma-fb.ok { background: rgba(45,255,150,0.16); border: 1.8px solid #2dff96; }
    .ma-fb.bad { background: rgba(255,92,122,0.16); border: 1.8px solid #ff5c7a; }
    @media (max-width: 640px) { .ma-opt-grid { grid-template-columns: 1fr; } }
  `;
  const styleEl = document.createElement('style');
  styleEl.textContent = css;
  document.head.appendChild(styleEl);

  const overlay = document.createElement('div');
  overlay.className = 'ma-overlay';
  overlay.innerHTML = `
    <div class="ma-head">
      <div>
        <div class="ma-title" id="maTitle">M Jawad 14 — Mega Hub</div>
        <div class="ma-sub" id="maSub">Complete Class 6 Syllabus</div>
      </div>
      <button class="ma-close" id="maClose">✖ Close</button>
    </div>
    <div class="ma-body" id="maBody"></div>
  `;
  document.body.appendChild(overlay);

  let examTimer = null;
  function stopExamTimer() { if (examTimer) { clearInterval(examTimer); examTimer = null; } }
  function closeHub() {
    stopExamTimer();
    overlay.classList.remove('open');
    if (AudioFX && AudioFX.stopSpeak) AudioFX.stopSpeak();
    updateRankBanner();
  }
  overlay.querySelector('#maClose').onclick = closeHub;

  function setHeader(title, sub) {
    overlay.querySelector('#maTitle').textContent = title;
    overlay.querySelector('#maSub').textContent = sub;
  }

  function openMode(fn) {
    tap();
    stopExamTimer();
    overlay.classList.add('open');
    fn();
  }

  // 1) GLOBAL FULL-APP SEARCH (All 8 Subjects!)
  function showSearch() {
    setHeader('🔍 Search Poora Syllabus', 'All 8 Books • Tenses • 100 Sentences • 100 Jumle • 100 Vocab');
    const body = overlay.querySelector('#maBody');
    body.innerHTML = `
      <input id="maSearchIn" class="ma-search-input" type="search" placeholder="Type any word: electricity, BODMAS, Scratch, Indus, Wazu, Mutazad, Present..." />
      <div id="maSearchRes" style="display:flex;flex-direction:column;gap:8px;"></div>
    `;
    const input = body.querySelector('#maSearchIn');
    const res = body.querySelector('#maSearchRes');

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      res.innerHTML = '';
      if (!q) {
        res.innerHTML = `<div class="ma-card" style="text-align:center;color:#b8c4f5;">Koi bhi topic likhein — poori 8 books aur English 300 pack mein se turant nichor mil jayega!</div>`;
        return;
      }
      const hits = [];
      SYL.books.forEach(b => {
        b.chapters.forEach(ch => {
          ch.points.forEach(pt => {
            if ((ch.title + ' ' + pt + ' ' + b.name).toLowerCase().includes(q)) {
              hits.push({ tag: `${b.icon} ${b.name} • ${ch.title}`, text: pt, say: pt.split('|')[0] });
            }
          });
        });
        b.quiz.forEach(qz => {
          if ((qz.q + ' ' + qz.exp + ' ' + qz.opts[qz.a]).toLowerCase().includes(q)) {
            hits.push({ tag: `${b.icon} ${b.name} Q&A`, text: `Q: ${qz.q} → ✅ ${qz.opts[qz.a]} (${qz.exp})`, say: qz.q });
          }
        });
      });
      if (ENG) {
        ENG.tenses.forEach(t => {
          if (t.join(' ').toLowerCase().includes(q)) hits.push({ tag: `⏳ Tense: ${t[0]}`, text: `${t[1]} | ${t[2]} | Ex: ${t[4]}`, say: t[4] });
        });
        ENG.sentences.forEach(s => {
          if ((s[0] + ' ' + s[1]).toLowerCase().includes(q)) hits.push({ tag: '📝 Sentence', text: `${s[0]} — ${s[1]}`, say: s[0] });
        });
        ENG.examples.forEach(s => {
          if ((s[0] + ' ' + s[1]).toLowerCase().includes(q)) hits.push({ tag: '💬 Jumla', text: `${s[0]} — ${s[1]}`, say: s[0] });
        });
        ENG.vocab.forEach(v => {
          if (v.join(' ').toLowerCase().includes(q)) hits.push({ tag: '📖 Vocab', text: `${v[0]} = ${v[1]} | Ex: ${v[2]}`, say: `${v[0]}. ${v[2]}` });
        });
      }
      if (!hits.length) {
        res.innerHTML = `<div class="ma-card" style="text-align:center;color:#ffd43b;">"${esc(q)}" ke liye koi result nahi mila.</div>`;
        return;
      }
      const info = document.createElement('div');
      info.style.cssText = 'font-size:0.8rem;color:#2dff96;font-weight:800;';
      info.textContent = `✅ ${hits.length} results found${hits.length > 40 ? ' (showing top 40)' : ''}`;
      res.appendChild(info);
      hits.slice(0, 40).forEach(h => {
        const c = document.createElement('div');
        c.className = 'ma-card';
        c.innerHTML = `
          <div class="ma-row">
            <span class="ma-tag">${esc(h.tag)}</span>
            <button class="ma-sm-btn cyan" type="button">🔊</button>
          </div>
          <div style="font-size:0.88rem;line-height:1.4;">${esc(h.text)}</div>
        `;
        c.querySelector('button').onclick = () => speak(h.say);
        res.appendChild(c);
      });
    }
    input.oninput = runSearch;
    runSearch();
    setTimeout(() => input.focus(), 60);
  }

  // 2) ALL 7 BOOKS NICHOR READER + QUIZ
  function showBooks() {
    setHeader('📖 All 7 Books — Complete Nichor', 'IMCB / NBF Grade 6 • Study Notes + Verified Quizzes');
    const body = overlay.querySelector('#maBody');
    body.innerHTML = `<div class="ma-grid" id="maBooksGrid"></div>`;
    const grid = body.querySelector('#maBooksGrid');
    SYL.books.forEach(b => {
      const doneCh = b.chapters.filter((c, i) => store.mastered[b.id + '_' + i]).length;
      const card = document.createElement('div');
      card.className = 'ma-card';
      card.style.borderColor = b.color;
      card.innerHTML = `
        <div style="font-size:1.8rem;">${b.icon}</div>
        <div style="font-size:1.05rem;font-weight:900;color:${b.color};">${esc(b.name)}</div>
        <div class="ma-sub">${esc(b.desc)}</div>
        <div style="font-size:0.78rem;color:#ffd43b;font-weight:800;">📖 ${doneCh}/${b.chapters.length} Nichor • 🎮 ${b.quiz.length} Exam Qs</div>
        <div class="ma-row" style="margin-top:4px;">
          <button class="ma-sm-btn cyan" data-act="notes">📖 Nichor Notes</button>
          <button class="ma-sm-btn ok" data-act="quiz">🎮 Play Quiz</button>
        </div>
      `;
      card.querySelector('[data-act="notes"]').onclick = () => { tap(); showBookNotes(b); };
      card.querySelector('[data-act="quiz"]').onclick = () => { tap(); runQuiz(`${b.icon} ${b.name} Exam Quiz`, b.quiz.map(q => Object.assign({ tag: b.name }, q)), false, false); };
      grid.appendChild(card);
    });
  }

  function showBookNotes(book) {
    setHeader(`${book.icon} ${book.name} — Nichor`, `${book.chapters.length} Chapters • Read & Mark Mastered!`);
    const body = overlay.querySelector('#maBody');
    body.innerHTML = `
      <div class="ma-row">
        <button class="ma-sm-btn" id="maBackBooks">⬅ All Books</button>
        <button class="ma-sm-btn ok" id="maPlayBookQ">🎮 Start ${esc(book.name)} Quiz</button>
      </div>
      <div id="maChList" style="display:flex;flex-direction:column;gap:10px;"></div>
    `;
    body.querySelector('#maBackBooks').onclick = () => { tap(); showBooks(); };
    body.querySelector('#maPlayBookQ').onclick = () => { tap(); runQuiz(`${book.icon} ${book.name} Exam Quiz`, book.quiz.map(q => Object.assign({ tag: book.name }, q)), false, false); };

    const list = body.querySelector('#maChList');
    book.chapters.forEach((ch, idx) => {
      const k = book.id + '_' + idx;
      const done = !!store.mastered[k];
      const card = document.createElement('div');
      card.className = 'ma-card' + (done ? ' done' : '');
      card.innerHTML = `
        <div class="ma-row">
          <strong style="color:#ffd43b;font-size:0.96rem;">${esc(ch.title)}</strong>
          <div style="display:flex;gap:6px;">
            <button class="ma-sm-btn cyan" data-say="1">🔊</button>
            <button class="ma-sm-btn ${done ? 'ok' : ''}" data-done="1">${done ? '✅ Done' : '○ Mark'}</button>
          </div>
        </div>
        <ul class="ma-pts">${ch.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      `;
      card.querySelector('[data-say="1"]').onclick = () => speak(ch.title + '. ' + ch.points.join(' ').replace(/\|/g, '. '));
      card.querySelector('[data-done="1"]').onclick = () => {
        tap();
        store.mastered[k] = !store.mastered[k];
        if (store.mastered[k]) store.xp += 20;
        save();
        showBookNotes(book);
      };
      list.appendChild(card);
    });
  }

  // 3) REUSABLE QUIZ RUNNER (Book Quiz, Unlimited Math, Mock Exam, Mistake Vault)
  function runQuiz(title, items, isUnlimited, isExam) {
    let idx = 0, ok = 0, bad = 0, streak = 0, secLeft = 600;
    let currentList = isUnlimited ? [genMathQ()] : items.slice();
    const body = overlay.querySelector('#maBody');

    function startTimer() {
      stopExamTimer();
      if (!isExam) return;
      examTimer = setInterval(() => {
        secLeft--;
        const tEl = overlay.querySelector('#maExamTime');
        if (tEl) tEl.textContent = `⏱ ${Math.floor(secLeft / 60)}:${String(secLeft % 60).padStart(2, '0')}`;
        if (secLeft <= 0) { stopExamTimer(); finish(); }
      }, 1000);
    }

    function renderQ() {
      if (!isUnlimited && idx >= currentList.length) { finish(); return; }
      const q = currentList[idx];
      const sub = isUnlimited
        ? `Endless Mode • ✅ ${ok} | ❌ ${bad} | 🔥 ${streak} | XP: ${store.xp}`
        : `Q ${idx + 1}/${currentList.length} • ✅ ${ok} | ❌ ${bad} | 🔥 ${streak}`;
      setHeader(title, sub);

      body.innerHTML = `
        <div class="ma-row">
          <button class="ma-sm-btn" id="maBackBtn">⬅ Back</button>
          <span class="ma-tag">${esc(q.tag || 'Challenge')}</span>
          ${isExam ? `<span id="maExamTime" class="ma-tag" style="color:#ffd43b;">⏱ ${Math.floor(secLeft / 60)}:${String(secLeft % 60).padStart(2, '0')}</span>` : ''}
          <button class="ma-sm-btn cyan" id="maSayQ">🔊 Suno</button>
        </div>
        <div class="ma-card">
          <div style="font-size:1.12rem;font-weight:900;line-height:1.4;">${esc(q.q)}</div>
          ${q.ur ? `<div style="font-size:0.9rem;color:#ffe58f;font-weight:600;">🇵🇰 ${esc(q.ur)}</div>` : ''}
          <div class="ma-opt-grid" id="maOpts"></div>
          <div id="maFb" hidden></div>
        </div>
      `;
      body.querySelector('#maBackBtn').onclick = () => { stopExamTimer(); tap(); showBooks(); };
      body.querySelector('#maSayQ').onclick = () => speak(q.q);

      const optGrid = body.querySelector('#maOpts');
      let locked = false;
      q.opts.forEach((opt, oi) => {
        const btn = document.createElement('button');
        btn.className = 'ma-opt';
        btn.textContent = `${['A', 'B', 'C', 'D'][oi] || oi + 1}.  ${opt}`;
        btn.onclick = () => {
          if (locked) return;
          locked = true;
          const right = (oi === q.a);
          Array.from(optGrid.children).forEach((b, bi) => {
            b.disabled = true;
            if (bi === q.a) b.classList.add('right');
          });
          if (!right) btn.classList.add('wrong');

          if (right) {
            ok++; streak++; store.xp += isUnlimited ? 25 : 30;
            if (AudioFX && AudioFX.playCorrect) AudioFX.playCorrect();
            if (Visuals && Visuals.burst) Visuals.burst('#2dff96');
            markMistakeHit(q.q);
          } else {
            bad++; streak = 0;
            if (AudioFX && AudioFX.playWrong) AudioFX.playWrong();
            addMistake(q, q.tag);
          }
          save();

          const fb = body.querySelector('#maFb');
          fb.hidden = false;
          fb.className = 'ma-fb ' + (right ? 'ok' : 'bad');
          fb.innerHTML = `
            <div style="font-weight:900;margin-bottom:4px;">${right ? '👏 Shabash! Bilkul Sahi!' : '💡 Seekh lo — Mistake Vault mein save ho gaya!'}</div>
            <div style="color:#ffd43b;font-weight:800;">✅ Answer: ${esc(q.opts[q.a])}</div>
            <div>${esc(q.exp || '')}</div>
            <button class="ma-sm-btn ok" id="maNext" style="width:100%;margin-top:8px;padding:10px;">${isUnlimited ? '♾️ Next Random Math ➜' : (idx + 1 >= currentList.length ? 'Result Dekhein 🏆' : 'Agla Sawal ➜')}</button>
          `;
          body.querySelector('#maNext').onclick = () => {
            tap();
            idx++;
            if (isUnlimited) currentList.push(genMathQ());
            renderQ();
          };
        };
        optGrid.appendChild(btn);
      });
    }

    function finish() {
      stopExamTimer();
      const total = Math.max(1, ok + bad);
      const pct = Math.round((ok / total) * 100);
      const grade = pct >= 90 ? 'A+ 🏆' : pct >= 80 ? 'A 🌟' : pct >= 70 ? 'B 👍' : 'Keep Practicing 💪';
      if (isExam) { store.examsDone++; store.bestExam = Math.max(store.bestExam, pct); store.xp += 100; save(); }
      if (AudioFX && AudioFX.playFanfare) AudioFX.playFanfare();
      if (Visuals && Visuals.burst) Visuals.burst('#ffd43b');
      setHeader('🏆 Round Complete!', `Rank: ${getRank(store.xp)} • XP: ${store.xp}`);
      body.innerHTML = `
        <div class="ma-card" style="text-align:center;border-color:#ffd43b;padding:22px;">
          <div style="font-size:2.4rem;">🏆</div>
          <div style="font-size:1.5rem;font-weight:900;color:#ffd43b;">Grade: ${grade}</div>
          <div style="font-size:1.1rem;font-weight:800;color:#2dff96;">Score: ${ok}/${total} (${pct}%)</div>
          <div class="ma-sub">Total XP: ${store.xp} • Remaining Mistakes in Vault: ${store.mistakes.length}</div>
          <div class="ma-row" style="justify-content:center;margin-top:10px;">
            <button class="ma-sm-btn ok" id="maFinBooks">📖 All Books</button>
            <button class="ma-sm-btn cyan" id="maFinVault">❌ Mistake Vault (${store.mistakes.length})</button>
          </div>
        </div>
      `;
      body.querySelector('#maFinBooks').onclick = () => { tap(); showBooks(); };
      body.querySelector('#maFinVault').onclick = () => { tap(); showVault(); };
    }

    startTimer();
    renderQ();
  }

  function startMockExam() {
    const pool = [];
    SYL.books.forEach(b => b.quiz.forEach(q => pool.push(Object.assign({ tag: `${b.icon} ${b.name}` }, q))));
    const picked = shuffle(pool).slice(0, 20);
    runQuiz('🏆 Position #1 Mock Exam (20 Qs)', picked, false, true);
  }

  function showVault() {
    setHeader('❌ Mistake Vault (Weak Points)', 'Har ghalat sawal 2 dafa sahi karne par clear hoga!');
    const body = overlay.querySelector('#maBody');
    if (!store.mistakes.length) {
      body.innerHTML = `<div class="ma-card" style="text-align:center;border-color:#2dff96;padding:24px;">
        <div style="font-size:2rem;">🌟</div>
        <div style="font-weight:900;color:#2dff96;">Koi weak point nahi! Zabardast!</div>
        <div class="ma-sub">Jab bhi kisi Quiz, Unlimited Math ya Mock Exam mein ghalti hogi, woh yahan automatically save ho jayegi.</div>
      </div>`;
      return;
    }
    body.innerHTML = `
      <div class="ma-card" style="border-color:#ff5c7a;">
        <div class="ma-row">
          <strong style="color:#ffd43b;">${store.mistakes.length} Weak Questions saved</strong>
          <button class="ma-sm-btn ok" id="maRetryVault">🔁 Practice All Now</button>
        </div>
        <div class="ma-sub">Ek sawal ko 2 dafa lagatar sahi karein to woh vault se clear ho jayega!</div>
      </div>
      <div id="maVaultList" style="display:flex;flex-direction:column;gap:8px;"></div>
    `;
    body.querySelector('#maRetryVault').onclick = () => { tap(); runQuiz('🔁 Mistake Vault Recovery', shuffle(store.mistakes), false, false); };
    const list = body.querySelector('#maVaultList');
    store.mistakes.slice(0, 25).forEach(m => {
      const c = document.createElement('div');
      c.className = 'ma-card';
      c.innerHTML = `
        <div class="ma-row"><span class="ma-tag">${esc(m.tag)}</span><span style="font-size:0.74rem;color:#2dff96;">Recovery: ${m.streak || 0}/2</span></div>
        <div style="font-weight:800;font-size:0.9rem;">${esc(m.q)}</div>
        <div style="font-size:0.82rem;color:#ffd43b;">✅ ${esc(m.opts[m.a])}</div>
      `;
      list.appendChild(c);
    });
  }

  function updateRankBanner() {
    const r = document.getElementById('maRankText');
    if (r) r.textContent = `${getRank(store.xp)} • XP: ${store.xp} • Best Exam: ${store.bestExam}%`;
    const v = document.getElementById('maVaultBtn');
    if (v) v.textContent = `❌ Mistakes (${store.mistakes.length})`;
  }

  // Inject sleek hub right inside #screenHome .hero-card
  window.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('#screenHome .hero-card');
    if (!hero || document.getElementById('maHubBar')) return;
    const bar = document.createElement('div');
    bar.id = 'maHubBar';
    bar.className = 'ma-hub-bar';
    bar.innerHTML = `
      <div id="maRankText" class="ma-rank-line"></div>
      <div class="ma-btn-grid">
        <button class="ma-pill-btn" id="maOpenSearch">🔍 Search Poora Syllabus</button>
        <button class="ma-pill-btn green" id="maOpenBooks">📖 All 7 Books Nichor</button>
        <button class="ma-pill-btn gold" id="maOpenMath">♾️ Unlimited Math</button>
        <button class="ma-pill-btn pink" id="maOpenExam">🏆 Mock Exam (20 Qs)</button>
        <button class="ma-pill-btn" id="maVaultBtn">❌ Mistakes (${store.mistakes.length})</button>
      </div>
    `;
    hero.appendChild(bar);
    updateRankBanner();

    document.getElementById('maOpenSearch').onclick = () => openMode(showSearch);
    document.getElementById('maOpenBooks').onclick = () => openMode(showBooks);
    document.getElementById('maOpenMath').onclick = () => openMode(() => runQuiz('♾️ Unlimited NBF Math', [], true, false));
    document.getElementById('maOpenExam').onclick = () => openMode(startMockExam);
    document.getElementById('maVaultBtn').onclick = () => openMode(showVault);
  });
})();
