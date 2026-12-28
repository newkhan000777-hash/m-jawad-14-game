// M Jawad 14 — English Mega Course UI + 4 New Playable Tenses/Vocab Levels
(function () {
  const MEGA = window.ENGLISH_MEGA;
  const DATA = window.GAME_DATA;
  const AudioFX = window.GameAudio;
  if (!MEGA || !DATA) return;

  const LEARN_KEY = 'mjawad14_engpack_v1';
  let learned = {};
  try { learned = JSON.parse(localStorage.getItem(LEARN_KEY) || '{}') || {}; } catch (e) { learned = {}; }
  function saveLearned() { try { localStorage.setItem(LEARN_KEY, JSON.stringify(learned)); } catch (e) {} }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // 1) Add 4 NEW Playable Levels directly into English subject (before game.js boots!)
  const engSubj = DATA.subjects && DATA.subjects.find(s => s.id === 'english');
  if (engSubj && !engSubj.levels.some(l => l.id === 'eng4')) {
    engSubj.desc = 'Sentences, Full 12 Tenses & 100 Vocab Pack';
    engSubj.levels.push(
      {
        id: 'eng4', title: 'Level 4: Present Tenses', sub: 'Simple, Continuous, Perfect & Perf. Cont.',
        questions: [
          { v: 'english-parts', vm: { label: 'Present Simple (Habit)' }, q: 'He ___ cricket every evening.', ur: 'Rozana ki aadat: He/She/It ke saath V1(s/es).', opts: ['play', 'plays', 'played', 'is play'], a: 1, fact: 'Present Simple: Subject + V1(s/es). "He plays cricket."' },
          { v: 'english-cricket', vm: { label: 'Present Continuous (Now)' }, q: 'Look! They ___ a match right now.', ur: 'Abhi jaari kaam: is/am/are + V-ing.', opts: ['play', 'played', 'are playing', 'have played'], a: 2, fact: 'Present Continuous: They + are + playing.' },
          { v: 'english-parts', vm: { label: 'Present Perfect' }, q: 'She ___ already ___ her homework.', ur: 'Has/Have + Verb 3rd form!', opts: ['has / finished', 'have / finish', 'is / finished', 'did / finished'], a: 0, fact: 'She ke saath "has + V3 (finished)" lagta hai.' },
          { v: 'english-cricket', vm: { label: 'Present Perf. Continuous' }, q: 'I have been studying ___ two hours.', ur: 'Duration (2 ghante) ke liye SINCE ya FOR?', opts: ['since', 'for', 'from', 'on'], a: 1, fact: 'FOR = duration (two hours); SINCE = start time (morning, 2020).' },
          { v: 'english-parts', vm: { label: 'Present Negative' }, q: 'Choose the correct negative sentence:', ur: '"Woh rozana jhoot nahi bolta."', opts: ['He do not tell lies.', 'He does not tells lies.', 'He does not tell lies.', 'He not tells lies.'], a: 2, fact: '"Does not" ke baad hamesha V1 bina -s ke aati hai: "tell".' },
          { v: 'english-cricket', vm: { label: 'Present Question' }, q: '___ your brother like science?', ur: 'Singular subject ke liye Do ya Does?', opts: ['Do', 'Does', 'Is', 'Are'], a: 1, fact: 'He/She/Singular noun ke liye "Does + Subject + V1".' }
        ]
      },
      {
        id: 'eng5', title: 'Level 5: Past Tenses', sub: 'Simple, Continuous, Perfect & Perf. Cont.',
        questions: [
          { v: 'english-parts', vm: { label: 'Past Simple (V2)' }, q: 'We ___ Faisal Mosque last week.', ur: 'Guzra hua waqt (last week) = Verb 2nd form!', opts: ['visit', 'visited', 'visiting', 'will visit'], a: 1, fact: 'Past Simple: Subject + V2 (visited).' },
          { v: 'english-cricket', vm: { label: 'did not + V1' }, q: 'He did not ___ to the park yesterday.', ur: '"Did not" ke baad hamesha V1 aati hai!', opts: ['went', 'gone', 'go', 'going'], a: 2, fact: 'Important: "did not go" (kabhi "did not went" nahi!).' },
          { v: 'english-parts', vm: { label: 'Past Continuous' }, q: 'While I ___ my book, the bell rang.', ur: 'Past mein jaari kaam: was/were + V-ing.', opts: ['read', 'was reading', 'am reading', 'will read'], a: 1, fact: 'Past Continuous: I + was + reading.' },
          { v: 'english-cricket', vm: { label: 'Past Perfect' }, q: 'The train ___ left before we reached.', ur: 'Pehle hone wala past kaam: had + V3.', opts: ['has', 'have', 'had', 'was'], a: 2, fact: 'Past Perfect: Subject + had + V3 (left).' },
          { v: 'english-parts', vm: { label: 'Past Perf. Continuous' }, q: 'She ___ waiting since morning.', ur: 'Subah se intezar kar rahi thi (past)!', opts: ['is', 'had been', 'will be', 'has'], a: 1, fact: 'Past Perfect Continuous: had been + V-ing + since/for.' },
          { v: 'english-cricket', vm: { label: 'Past Question' }, q: '___ you complete your homework?', ur: 'Past simple sawal ke shuru mein?', opts: ['Do', 'Does', 'Did', 'Has'], a: 2, fact: 'Did + Subject + V1 (complete) = Past Simple question.' }
        ]
      },
      {
        id: 'eng6', title: 'Level 6: Future Tenses', sub: 'Simple, Continuous, Perfect & Perf. Cont.',
        questions: [
          { v: 'english-cricket', vm: { label: 'Future Simple' }, q: 'Tomorrow, I ___ start a new chapter.', ur: 'Aane wala kal = will + V1!', opts: ['will', 'did', 'had', 'was'], a: 0, fact: 'Future Simple: Subject + will + V1.' },
          { v: 'english-parts', vm: { label: 'Future Continuous' }, q: 'At 5 PM tomorrow, they ___ playing.', ur: 'Future mein kisi khas waqt par jaari kaam!', opts: ['will', 'will be', 'will have', 'are been'], a: 1, fact: 'Future Continuous: will be + V-ing.' },
          { v: 'english-cricket', vm: { label: 'Future Perfect' }, q: 'By Friday, he ___ finished the chapter.', ur: 'Friday tak khatam kar chuka hoga!', opts: ['will has', 'will have', 'had will', 'is have'], a: 1, fact: 'Future Perfect: will have + V3 (finished).' },
          { v: 'english-parts', vm: { label: 'Future Perf. Continuous' }, q: 'By June, we ___ learning here for a year.', ur: 'Muddat ke sath future jaari kaam!', opts: ['will be', 'will have been', 'have been', 'was'], a: 1, fact: 'Future Perfect Continuous: will have been + V-ing.' },
          { v: 'english-cricket', vm: { label: 'Future Negative' }, q: 'She ___ waste her precious time.', ur: 'Future negative: will not + V1.', opts: ['will not', 'not will', 'do not will', 'did not will'], a: 0, fact: 'Will not (won’t) + V1.' },
          { v: 'english-parts', vm: { label: 'Spot the Tense!' }, q: 'Identify: "They will be playing at 5 PM."', ur: '"will be + playing" kaunsa tense hai?', opts: ['Future Simple', 'Future Continuous', 'Future Perfect', 'Past Continuous'], a: 1, fact: 'will be + V-ing = Future Continuous Tense!' }
        ]
      },
      {
        id: 'eng7', title: 'Level 7: Vocabulary Quiz', sub: '100 Vocab Pack se smart challenge!',
        questions: [
          { v: 'english-cricket', vm: { label: 'Word Meaning' }, q: 'What does "Ancient" mean?', ur: '100 Vocab Pack mein se chunein:', opts: ['New', 'Qadeem / Very old', 'Fast', 'Small'], a: 1, fact: 'Ancient = Qadeem / Bohat purana (Example: Egypt is an ancient civilization).' },
          { v: 'english-parts', vm: { label: 'Word Meaning' }, q: 'What does "Courage" mean?', ur: '"Courage" ka sahi matlab?', opts: ['Fear', 'Laziness', 'Himmat / Bravery', 'Anger'], a: 2, fact: 'Courage = Himmat / Hausla (It takes courage to speak the truth).' },
          { v: 'english-cricket', vm: { label: 'Word Meaning' }, q: 'What does "Grateful" mean?', ur: '"Grateful" ka sahi matlab?', opts: ['Shukar-guzar', 'Angry', 'Tired', 'Quiet'], a: 0, fact: 'Grateful = Shukar-guzar (Be grateful for every blessing).' },
          { v: 'english-parts', vm: { label: 'Word Meaning' }, q: 'What does "Patience" mean?', ur: '"Patience" ka sahi matlab?', opts: ['Hurry', 'Sabr', 'Noise', 'Mistake'], a: 1, fact: 'Patience = Sabr (Learning takes patience and practice).' },
          { v: 'english-cricket', vm: { label: 'Word Meaning' }, q: 'What does "Precious" mean?', ur: '"Precious" ka sahi matlab?', opts: ['Cheap', 'Broken', 'Qeemti / Valuable', 'Empty'], a: 2, fact: 'Precious = Qeemti (Time is very precious).' },
          { v: 'english-parts', vm: { label: 'Word Meaning' }, q: 'What does "Victory" mean?', ur: '"Victory" ka sahi matlab?', opts: ['Defeat', 'Jeet / Fatah', 'Sleep', 'Doubt'], a: 1, fact: 'Victory = Jeet / Fatah (They celebrated their victory).' }
        ]
      }
    );
  }

  // 2) Inject Scoped CSS for the Glowing English Mega Course Modal
  const css = `
    .ep-open-btn {
      width: 100%; max-width: 520px; margin: 10px auto 0;
      display: flex; align-items: center; justify-content: center; gap: 8px;
      padding: 12px 16px; border-radius: 15px; cursor: pointer;
      border: 2px solid #ffd43b; color: #090624; font-weight: 900; font-size: 0.92rem;
      background: linear-gradient(135deg, #ffd43b, #ff8a00, #ffd43b);
      box-shadow: 0 0 20px rgba(255,212,59,0.45);
    }
    .ep-open-btn:active { transform: scale(0.96); }
    .ep-overlay {
      position: fixed; inset: 0; z-index: 9999; display: none;
      background: rgba(5, 4, 20, 0.96); backdrop-filter: blur(8px);
      flex-direction: column; padding: 12px; gap: 10px;
    }
    .ep-overlay.open { display: flex; }
    .ep-head {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      background: rgba(24, 16, 72, 0.95); border: 2px solid #00f0ff;
      border-radius: 16px; padding: 10px 14px;
    }
    .ep-title { font-size: 1.05rem; font-weight: 900; color: #ffd43b; }
    .ep-sub { font-size: 0.72rem; color: #b8c4f5; }
    .ep-close {
      border: 1.5px solid #ff5c7a; background: rgba(255,92,122,0.2);
      color: #fff; font-weight: 900; border-radius: 10px; padding: 7px 12px; cursor: pointer;
    }
    .ep-tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
    .ep-tab {
      border: 1.5px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.08);
      color: #fff; border-radius: 12px; padding: 8px 4px; font-size: 0.75rem; font-weight: 800;
      cursor: pointer; text-align: center;
    }
    .ep-tab.active {
      border-color: #00f0ff; color: #090624;
      background: linear-gradient(135deg, #00f0ff, #2dff96);
    }
    .ep-tools { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .ep-search {
      flex: 1; min-width: 150px; padding: 9px 12px; border-radius: 12px;
      border: 1.5px solid rgba(0,240,255,0.45); background: rgba(255,255,255,0.08);
      color: #fff; font-size: 0.88rem; outline: none;
    }
    .ep-search::placeholder { color: #9db0ea; }
    .ep-mini-btn {
      border: 1.5px solid #ffd43b; background: rgba(255,212,59,0.16);
      color: #ffd43b; border-radius: 11px; padding: 8px 11px; font-size: 0.78rem;
      font-weight: 800; cursor: pointer;
    }
    .ep-progress { font-size: 0.78rem; font-weight: 800; color: #2dff96; text-align: center; }
    .ep-body {
      flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 9px;
      padding: 2px 2px 18px; max-width: 880px; width: 100%; margin: 0 auto;
    }
    .ep-card {
      background: rgba(22, 18, 66, 0.92); border: 1.5px solid rgba(0,240,255,0.35);
      border-radius: 15px; padding: 12px 13px; display: flex; flex-direction: column; gap: 5px;
    }
    .ep-card.done { border-color: #2dff96; background: rgba(14, 48, 42, 0.75); }
    .ep-row-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
    .ep-num {
      font-size: 0.7rem; font-weight: 900; padding: 2px 7px; border-radius: 999px;
      background: rgba(255,212,59,0.2); color: #ffd43b; margin-right: 6px;
    }
    .ep-en { font-size: 0.98rem; font-weight: 800; color: #fff; line-height: 1.35; }
    .ep-ur { font-size: 0.86rem; color: #ffe58f; font-weight: 600; }
    .ep-ex { font-size: 0.82rem; color: #a7f3d0; font-style: italic; }
    .ep-actions { display: flex; gap: 6px; flex-shrink: 0; }
    .ep-icon-btn {
      border: 1.5px solid #00f0ff; background: rgba(0,240,255,0.14); color: #00f0ff;
      border-radius: 9px; padding: 5px 8px; font-size: 0.76rem; font-weight: 800; cursor: pointer;
    }
    .ep-icon-btn.ok { border-color: #2dff96; color: #2dff96; background: rgba(45,255,150,0.14); }
    .ep-formula {
      display: inline-block; padding: 4px 10px; border-radius: 9px;
      background: rgba(0,240,255,0.16); color: #00f0ff; font-size: 0.8rem; font-weight: 800;
    }
    .ep-hidden { filter: blur(6px); user-select: none; cursor: pointer; }
    .ep-t-grid { display: grid; gap: 4px; font-size: 0.84rem; margin-top: 3px; }
  `;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  // 3) Build Modal DOM
  let activeTab = 'tenses';
  let hideMeanings = false;
  let searchQ = '';

  const overlay = document.createElement('div');
  overlay.className = 'ep-overlay';
  overlay.innerHTML = `
    <div class="ep-head">
      <div>
        <div class="ep-title">📚 M Jawad 14 — English Mega Course</div>
        <div class="ep-sub">12 Tenses • 100 Sentences • 100 Jumle • 100 Vocab</div>
      </div>
      <button class="ep-close" id="epClose">✖ Close</button>
    </div>
    <div class="ep-tabs">
      <button class="ep-tab active" data-tab="tenses">⏳ 12 Tenses</button>
      <button class="ep-tab" data-tab="sentences">📝 100 Sent.</button>
      <button class="ep-tab" data-tab="examples">💬 100 Jumle</button>
      <button class="ep-tab" data-tab="vocab">📖 100 Vocab</button>
    </div>
    <div class="ep-tools" id="epTools">
      <input id="epSearch" class="ep-search" type="search" placeholder="Search English or Urdu..." />
      <button id="epHideBtn" class="ep-mini-btn" hidden>🙈 Hide Meanings</button>
    </div>
    <div class="ep-progress" id="epProgress"></div>
    <div class="ep-body" id="epBody"></div>
  `;
  document.body.appendChild(overlay);

  function countLearned() {
    let n = 0;
    ['s', 'e', 'v'].forEach(p => { for (let i = 0; i < 100; i++) if (learned[p + i]) n++; });
    return n;
  }

  function speak(text) {
    if (AudioFX && AudioFX.speak) { AudioFX.unlock(); AudioFX.speak(text); }
  }

  function render() {
    const body = overlay.querySelector('#epBody');
    const prog = overlay.querySelector('#epProgress');
    const tools = overlay.querySelector('#epTools');
    const hideBtn = overlay.querySelector('#epHideBtn');
    const q = searchQ.trim().toLowerCase();

    tools.style.display = activeTab === 'tenses' ? 'none' : 'flex';
    hideBtn.hidden = activeTab !== 'vocab' && activeTab !== 'sentences' && activeTab !== 'examples';
    hideBtn.textContent = hideMeanings ? '👁 Show Meanings' : '🙈 Flashcard Mode';
    prog.textContent = `⭐ Learned Progress: ${countLearned()} / 300 Items`;
    body.innerHTML = '';

    if (activeTab === 'tenses') {
      MEGA.tenses.forEach((t, i) => {
        const card = document.createElement('div');
        card.className = 'ep-card';
        card.innerHTML = `
          <div class="ep-row-top">
            <div><span class="ep-num">${i + 1}/12</span><span class="ep-en">${esc(t[0])}</span></div>
            <button class="ep-icon-btn" data-say="${esc(t[4])}">🔊 Suno</button>
          </div>
          <div><span class="ep-formula">${esc(t[1])}</span></div>
          <div class="ep-ur">🇵🇰 Pehchan: ${esc(t[2])}</div>
          <div class="ep-sub">💡 Use: ${esc(t[3])}</div>
          <div class="ep-t-grid">
            <div>✅ <b>(+)</b> ${esc(t[4])}</div>
            <div>❌ <b>(−)</b> ${esc(t[5])}</div>
            <div>❓ <b>(?)</b> ${esc(t[6])}</div>
          </div>
        `;
        body.appendChild(card);
      });
    } else if (activeTab === 'sentences' || activeTab === 'examples') {
      const prefix = activeTab === 'sentences' ? 's' : 'e';
      const list = activeTab === 'sentences' ? MEGA.sentences : MEGA.examples;
      list.forEach((item, i) => {
        if (q && !item[0].toLowerCase().includes(q) && !item[1].toLowerCase().includes(q)) return;
        const key = prefix + i;
        const isDone = !!learned[key];
        const card = document.createElement('div');
        card.className = 'ep-card' + (isDone ? ' done' : '');
        card.innerHTML = `
          <div class="ep-row-top">
            <div style="flex:1"><span class="ep-num">${i + 1}</span><span class="ep-en">${esc(item[0])}</span></div>
            <div class="ep-actions">
              <button class="ep-icon-btn" data-say="${esc(item[0])}">🔊</button>
              <button class="ep-icon-btn ${isDone ? 'ok' : ''}" data-key="${key}">${isDone ? '✅' : '○'}</button>
            </div>
          </div>
          <div class="ep-ur ${hideMeanings ? 'ep-hidden' : ''}" data-reveal="1">${esc(item[1])}</div>
        `;
        body.appendChild(card);
      });
    } else if (activeTab === 'vocab') {
      MEGA.vocab.forEach((item, i) => {
        if (q && !item[0].toLowerCase().includes(q) && !item[1].toLowerCase().includes(q) && !item[2].toLowerCase().includes(q)) return;
        const key = 'v' + i;
        const isDone = !!learned[key];
        const card = document.createElement('div');
        card.className = 'ep-card' + (isDone ? ' done' : '');
        card.innerHTML = `
          <div class="ep-row-top">
            <div style="flex:1"><span class="ep-num">${i + 1}</span><span class="ep-en" style="color:#00f0ff">${esc(item[0])}</span></div>
            <div class="ep-actions">
              <button class="ep-icon-btn" data-say="${esc(item[0] + '. ' + item[2])}">🔊</button>
              <button class="ep-icon-btn ${isDone ? 'ok' : ''}" data-key="${key}">${isDone ? '✅' : '○'}</button>
            </div>
          </div>
          <div class="ep-ur ${hideMeanings ? 'ep-hidden' : ''}" data-reveal="1">🇵🇰 ${esc(item[1])}</div>
          <div class="ep-ex">Ex: ${esc(item[2])}</div>
        `;
        body.appendChild(card);
      });
    }

    if (!body.children.length) {
      body.innerHTML = '<div class="ep-card" style="text-align:center;color:#ffd43b;">Koi result nahi mila — search box saaf karein!</div>';
    }
  }

  // Event delegation
  overlay.addEventListener('click', (e) => {
    const say = e.target.closest('[data-say]');
    if (say) { speak(say.getAttribute('data-say')); return; }
    const kBtn = e.target.closest('[data-key]');
    if (kBtn) {
      const k = kBtn.getAttribute('data-key');
      learned[k] = !learned[k];
      saveLearned();
      if (AudioFX && AudioFX.playTap) AudioFX.playTap();
      render();
      return;
    }
    const rev = e.target.closest('[data-reveal]');
    if (rev) { rev.classList.remove('ep-hidden'); return; }
    const tab = e.target.closest('[data-tab]');
    if (tab) {
      activeTab = tab.getAttribute('data-tab');
      overlay.querySelectorAll('.ep-tab').forEach(b => b.classList.toggle('active', b === tab));
      if (AudioFX && AudioFX.playTap) AudioFX.playTap();
      render();
    }
  });

  overlay.querySelector('#epClose').onclick = () => {
    overlay.classList.remove('open');
    if (AudioFX && AudioFX.stopSpeak) AudioFX.stopSpeak();
  };
  overlay.querySelector('#epSearch').oninput = (e) => { searchQ = e.target.value || ''; render(); };
  overlay.querySelector('#epHideBtn').onclick = () => { hideMeanings = !hideMeanings; render(); };

  function openPack() {
    if (AudioFX && AudioFX.unlock) AudioFX.unlock();
    if (AudioFX && AudioFX.playTap) AudioFX.playTap();
    overlay.classList.add('open');
    render();
  }

  // 4) Inject Glowing Launch Button into Home Hero & English Level Screen
  window.addEventListener('DOMContentLoaded', () => {
    const heroCard = document.querySelector('#screenHome .hero-card');
    if (heroCard && !document.getElementById('epLaunchHero')) {
      const btn = document.createElement('button');
      btn.id = 'epLaunchHero';
      btn.className = 'ep-open-btn';
      btn.innerHTML = '📚 English Mega Course: 12 Tenses • 100 Sent. • 100 Jumle • 100 Vocab';
      btn.onclick = openPack;
      heroCard.appendChild(btn);
    }
  });
})();
