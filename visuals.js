// M Jawad 14 — 3D Neon Lightning Background + Accurate Visual Diagrams
(function () {
  const canvas = document.getElementById('bg3d');
  const ctx = canvas ? canvas.getContext('2d') : null;
  let w = 0, h = 0, gridOffset = 0, boltTimer = 140;
  let bolt = null;
  const stars = [];
  const sparks = [];

  function resize() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initStars() {
    stars.length = 0;
    for (let i = 0; i < 65; i++) {
      stars.push({
        x: (Math.random() - 0.5) * 1600,
        y: (Math.random() - 0.5) * 900,
        z: Math.random() * 900 + 80,
        c: ['#00f0ff', '#ffd43b', '#ff3cac', '#ffffff'][i % 4]
      });
    }
  }

  function spawnBolt() {
    const startX = Math.random() * w;
    const pts = [{ x: startX, y: 0 }];
    let cx = startX, cy = 0;
    while (cy < h * 0.55) {
      cx += (Math.random() - 0.5) * 65;
      cy += 24 + Math.random() * 34;
      pts.push({ x: cx, y: cy });
    }
    bolt = {
      pts,
      life: 16,
      color: Math.random() > 0.5 ? '#00f0ff' : '#ffd43b'
    };
  }

  function burst(color) {
    const colors = [color || '#ffd43b', '#00f0ff', '#2dff96', '#ff3cac', '#ffffff'];
    const ox = w * 0.5, oy = h * 0.38;
    for (let i = 0; i < 42; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 7.5;
      sparks.push({
        x: ox + (Math.random() - 0.5) * 120,
        y: oy + (Math.random() - 0.5) * 40,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.5,
        r: 2.5 + Math.random() * 3.5,
        life: 55 + Math.random() * 30,
        c: colors[i % colors.length]
      });
    }
  }

  function loop() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);

    // Horizon glow
    const horizon = h * 0.62;
    const grad = ctx.createRadialGradient(w / 2, horizon, 10, w / 2, horizon, w * 0.65);
    grad.addColorStop(0, 'rgba(255,60,172,0.22)');
    grad.addColorStop(0.45, 'rgba(0,240,255,0.12)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 3D Starfield
    for (const s of stars) {
      s.z -= 2.2;
      if (s.z <= 20) {
        s.z = 920;
        s.x = (Math.random() - 0.5) * 1600;
        s.y = (Math.random() - 0.5) * 900;
      }
      const k = 280 / s.z;
      const sx = w / 2 + s.x * k;
      const sy = h * 0.42 + s.y * k;
      if (sx < 0 || sx > w || sy < 0 || sy > h) continue;
      const r = Math.max(0.7, (1 - s.z / 950) * 2.8);
      ctx.fillStyle = s.c;
      ctx.globalAlpha = Math.min(0.95, 1.1 - s.z / 950);
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3D Perspective Neon Floor Grid
    ctx.strokeStyle = 'rgba(0,240,255,0.23)';
    ctx.lineWidth = 1.2;
    const vpX = w / 2;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(vpX + i * 28, horizon);
      ctx.lineTo(vpX + i * 155, h);
      ctx.stroke();
    }
    gridOffset = (gridOffset + 0.012) % 1;
    for (let j = 0; j < 11; j++) {
      const t = (j + gridOffset) / 11;
      const y = horizon + Math.pow(t, 2.15) * (h - horizon);
      ctx.strokeStyle = `rgba(255,60,172,${0.08 + t * 0.28})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Subtle lightning bolts
    boltTimer--;
    if (boltTimer <= 0 && !bolt) {
      spawnBolt();
      boltTimer = 190 + Math.random() * 210;
    }
    if (bolt) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, bolt.life / 16);
      ctx.strokeStyle = bolt.color;
      ctx.lineWidth = 2.6;
      ctx.shadowBlur = 18;
      ctx.shadowColor = bolt.color;
      ctx.beginPath();
      bolt.pts.forEach((p, idx) => (idx ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.stroke();
      ctx.restore();
      bolt.life--;
      if (bolt.life <= 0) bolt = null;
    }

    // Celebration confetti sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.life--;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life / 60);
      ctx.fillStyle = p.c;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(loop);
  }

  resize();
  initStars();
  window.addEventListener('resize', resize);
  requestAnimationFrame(loop);

  // Accurate SVG Visual Diagrams for Every Class 6 Subject
  function fractionSvg(meta) {
    const num = (meta && meta.num) || 1;
    const den = (meta && meta.den) || 4;
    const barW = 280, x0 = 40, cell = barW / den;
    let rects = '';
    for (let i = 0; i < den; i++) {
      rects += `<rect x="${x0 + i * cell}" y="62" width="${cell - 2}" height="52" rx="6"
        fill="${i < num ? '#00f0ff' : '#1f2358'}" stroke="#ffd43b" stroke-width="2"/>`;
    }
    return `<svg viewBox="0 0 360 160">
      <text x="180" y="34" text-anchor="middle" fill="#ffd43b" font-size="18" font-weight="800">${meta.label || (num + '/' + den)}</text>
      ${rects}
      <text x="180" y="142" text-anchor="middle" fill="#2dff96" font-size="15" font-weight="700">${num} shaded out of ${den} equal parts</text>
    </svg>`;
  }

  const SVGS = {
    'plant-cell': () => `<svg viewBox="0 0 360 175">
      <rect x="45" y="18" width="270" height="140" rx="22" fill="#175c3c" stroke="#2dff96" stroke-width="6"/>
      <rect x="57" y="30" width="246" height="116" rx="16" fill="#248f5a" stroke="#ffd43b" stroke-width="2.5"/>
      <rect x="112" y="52" width="120" height="62" rx="18" fill="#5fd8ff" stroke="#fff" stroke-width="2"/>
      <circle cx="262" cy="70" r="22" fill="#8b3dff" stroke="#fff" stroke-width="2"/>
      <ellipse cx="88" cy="68" rx="18" ry="10" fill="#11d458"/>
      <ellipse cx="95" cy="116" rx="18" ry="10" fill="#11d458"/>
      <ellipse cx="242" cy="122" rx="16" ry="9" fill="#ff7b54"/>
      <text x="172" y="88" text-anchor="middle" fill="#08142e" font-size="11" font-weight="800">Vacuole</text>
      <text x="262" y="74" text-anchor="middle" fill="#fff" font-size="10" font-weight="800">Nucleus</text>
      <text x="88" y="45" fill="#d8ffea" font-size="10" font-weight="700">Chloroplast</text>
      <text x="180" y="14" text-anchor="middle" fill="#2dff96" font-size="11" font-weight="800">PLANT CELL (Cell Wall + Chloroplast)</text>
    </svg>`,

    'animal-cell': () => `<svg viewBox="0 0 360 175">
      <ellipse cx="180" cy="92" rx="115" ry="64" fill="#6b256f" stroke="#ff8ae2" stroke-width="4"/>
      <circle cx="170" cy="88" r="28" fill="#3a6eff" stroke="#fff" stroke-width="2.5"/>
      <ellipse cx="115" cy="112" rx="18" ry="9" fill="#ff8a00"/>
      <ellipse cx="245" cy="78" rx="18" ry="9" fill="#ff8a00"/>
      <circle cx="235" cy="120" r="10" fill="#5fd8ff"/>
      <text x="170" y="92" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">Nucleus</text>
      <text x="245" y="64" text-anchor="middle" fill="#ffd43b" font-size="10" font-weight="700">Mitochondria</text>
      <text x="180" y="18" text-anchor="middle" fill="#ff8ae2" font-size="12" font-weight="800">ANIMAL CELL (No Cell Wall)</text>
    </svg>`,

    'cell-levels': () => `<svg viewBox="0 0 360 165">
      ${['Cell', 'Tissue', 'Organ', 'System', 'Organism'].map((t, i) => {
        const x = 14 + i * 68;
        const c = ['#00f0ff', '#2dff96', '#ffd43b', '#ff8a00', '#ff3cac'][i];
        return `<rect x="${x}" y="58" width="58" height="46" rx="10" fill="${c}" opacity="0.9"/>
                <text x="${x + 29}" y="85" text-anchor="middle" fill="#090624" font-size="10.5" font-weight="900">${t}</text>
                ${i < 4 ? `<text x="${x + 63}" y="86" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">➜</text>` : ''}`;
      }).join('')}
      <text x="180" y="34" text-anchor="middle" fill="#00f0ff" font-size="13" font-weight="800">Levels of Cellular Organization</text>
      <text x="180" y="132" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="700">Small unit ━━━➜ Complete Living Body</text>
    </svg>`,

    'plant-repro': () => `<svg viewBox="0 0 360 165">
      <line x1="15" y1="120" x2="345" y2="120" stroke="#a07447" stroke-width="6"/>
      <rect x="75" y="75" width="12" height="45" fill="#2dff96"/>
      <circle cx="81" cy="60" r="24" fill="#ff3cac"/>
      <circle cx="81" cy="60" r="9" fill="#ffd43b"/>
      <text x="81" y="144" text-anchor="middle" fill="#ff99d6" font-size="11" font-weight="800">Flower (Sexual)</text>
      <ellipse cx="200" cy="116" rx="22" ry="15" fill="#c79b42" stroke="#ffd43b" stroke-width="2"/>
      <text x="200" y="144" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">Tuber (Potato)</text>
      <ellipse cx="290" cy="108" rx="18" ry="22" fill="#d97bf2" stroke="#fff" stroke-width="2"/>
      <text x="290" y="144" text-anchor="middle" fill="#00f0ff" font-size="11" font-weight="800">Bulb (Onion)</text>
      <text x="180" y="24" text-anchor="middle" fill="#2dff96" font-size="13" font-weight="800">Reproduction in Plants</text>
    </svg>`,

    'balanced-diet': () => `<svg viewBox="0 0 360 165">
      <circle cx="115" cy="88" r="62" fill="#182252" stroke="#00f0ff" stroke-width="4"/>
      <path d="M115,88 L115,26 A62,62 0 0,1 177,88 Z" fill="#ffd43b"/>
      <path d="M115,88 L177,88 A62,62 0 0,1 115,150 Z" fill="#ff5c7a"/>
      <path d="M115,88 L115,150 A62,62 0 0,1 53,88 Z" fill="#2dff96"/>
      <path d="M115,88 L53,88 A62,62 0 0,1 115,26 Z" fill="#3a86ff"/>
      <text x="142" y="65" fill="#111" font-size="10" font-weight="900">Carbs</text>
      <text x="142" y="118" fill="#111" font-size="10" font-weight="900">Protein</text>
      <text x="68" y="118" fill="#111" font-size="10" font-weight="900">Vitamins</text>
      <text x="72" y="66" fill="#fff" font-size="10" font-weight="900">Fats</text>
      <text x="268" y="54" text-anchor="middle" fill="#00f0ff" font-size="12" font-weight="800">Key Nutrients</text>
      <text x="268" y="78" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="700">Calcium → Bones</text>
      <text x="268" y="98" text-anchor="middle" fill="#ff99d6" font-size="11" font-weight="700">Iron → Blood</text>
      <text x="268" y="118" text-anchor="middle" fill="#2dff96" font-size="11" font-weight="700">Vit C → Gums</text>
      <text x="268" y="138" text-anchor="middle" fill="#5fd8ff" font-size="11" font-weight="700">Vit A → Eyes</text>
    </svg>`,

    'digestive': () => `<svg viewBox="0 0 360 170">
      <text x="180" y="18" text-anchor="middle" fill="#00f0ff" font-size="12" font-weight="800">HUMAN DIGESTIVE SYSTEM</text>
      <circle cx="150" cy="40" r="11" fill="#ffd43b"/>
      <rect x="144" y="50" width="12" height="32" rx="4" fill="#ff8ae2"/>
      <ellipse cx="162" cy="94" rx="26" ry="18" fill="#ff5c7a" stroke="#fff" stroke-width="2"/>
      <ellipse cx="122" cy="84" rx="20" ry="12" fill="#9c4221"/>
      <rect x="136" y="118" width="52" height="28" rx="12" fill="#ffb347" stroke="#fff" stroke-width="2"/>
      <rect x="122" y="112" width="80" height="42" rx="16" fill="none" stroke="#a0e3b2" stroke-width="6"/>
      <text x="218" y="44" fill="#ffd43b" font-size="11" font-weight="700">← Mouth (Saliva)</text>
      <text x="218" y="70" fill="#ff8ae2" font-size="11" font-weight="700">← Oesophagus</text>
      <text x="218" y="98" fill="#ff9eb0" font-size="11" font-weight="700">← Stomach (Acid)</text>
      <text x="218" y="130" fill="#ffd08a" font-size="11" font-weight="700">← Small Intestine</text>
      <text x="218" y="154" fill="#2dff96" font-size="11" font-weight="700">← Large Intestine</text>
      <text x="58" y="88" fill="#f0b08a" font-size="10" font-weight="700">Liver →</text>
    </svg>`,

    'particles': () => `<svg viewBox="0 0 360 165">
      ${[
        { title: 'SOLID', x: 20, c: '#00f0ff', pts: [[38,68],[56,68],[74,68],[38,88],[56,88],[74,88],[38,108],[56,108],[74,108]] },
        { title: 'LIQUID', x: 132, c: '#2dff96', pts: [[154,90],[174,84],[190,94],[152,110],[170,104],[188,112],[162,74],[180,72]] },
        { title: 'GAS', x: 244, c: '#ff3cac', pts: [[260,64],[298,70],[275,92],[312,102],[258,110],[290,114]] }
      ].map(g => `<rect x="${g.x}" y="42" width="94" height="88" rx="12" fill="rgba(255,255,255,0.06)" stroke="${g.c}" stroke-width="2.5"/>
        <text x="${g.x + 47}" y="32" text-anchor="middle" fill="${g.c}" font-size="12" font-weight="900">${g.title}</text>
        ${g.pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${g.c}"/>`).join('')}`).join('')}
      <text x="180" y="152" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="700">Tightly Packed  •  Slide Past  •  Move Freely</text>
    </svg>`,

    'state-change': () => `<svg viewBox="0 0 360 160">
      <rect x="20" y="62" width="82" height="44" rx="10" fill="#00f0ff"/><text x="61" y="89" text-anchor="middle" fill="#08142e" font-size="13" font-weight="900">SOLID</text>
      <rect x="139" y="62" width="82" height="44" rx="10" fill="#2dff96"/><text x="180" y="89" text-anchor="middle" fill="#08142e" font-size="13" font-weight="900">LIQUID</text>
      <rect x="258" y="62" width="82" height="44" rx="10" fill="#ff3cac"/><text x="299" y="89" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">GAS</text>
      <text x="120" y="54" text-anchor="middle" fill="#ffd43b" font-size="10" font-weight="800">Melting ➜</text>
      <text x="120" y="122" text-anchor="middle" fill="#8aefff" font-size="10" font-weight="800">⬅ Freezing</text>
      <text x="240" y="54" text-anchor="middle" fill="#ffd43b" font-size="10" font-weight="800">Evaporation ➜</text>
      <text x="240" y="122" text-anchor="middle" fill="#8aefff" font-size="10" font-weight="800">⬅ Condensation</text>
      <text x="180" y="25" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">Solid ➜ Gas directly = SUBLIMATION</text>
    </svg>`,

    'elements': () => `<svg viewBox="0 0 360 160">
      <circle cx="110" cy="86" r="26" fill="#ff5c7a"/><text x="110" y="91" text-anchor="middle" fill="#fff" font-size="16" font-weight="900">O</text>
      <circle cx="72" cy="112" r="18" fill="#00f0ff"/><text x="72" y="117" text-anchor="middle" fill="#08142e" font-size="13" font-weight="900">H</text>
      <circle cx="148" cy="112" r="18" fill="#00f0ff"/><text x="148" y="117" text-anchor="middle" fill="#08142e" font-size="13" font-weight="900">H</text>
      <text x="110" y="148" text-anchor="middle" fill="#ffd43b" font-size="12" font-weight="800">Water Molecule (H₂O)</text>
      <rect x="208" y="34" width="128" height="98" rx="14" fill="#172052" stroke="#ffd43b" stroke-width="2.5"/>
      <text x="272" y="56" text-anchor="middle" fill="#00f0ff" font-size="11" font-weight="800">First Elements</text>
      <text x="272" y="78" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">H • He • Li • Be • B</text>
      <text x="272" y="100" text-anchor="middle" fill="#2dff96" font-size="12" font-weight="700">C • N • O • F • Ne</text>
      <text x="272" y="120" text-anchor="middle" fill="#ffd43b" font-size="10" font-weight="700">Atoms make Molecules</text>
    </svg>`,

    'mixtures': () => `<svg viewBox="0 0 360 165">
      <circle cx="105" cy="90" r="56" fill="#3a86ff" stroke="#00f0ff" stroke-width="3"/>
      <path d="M105,90 L105,34 A56,56 0 0,1 160,104 Z" fill="#2dff96"/>
      <path d="M105,90 L160,104 A56,56 0 0,1 154,116 Z" fill="#ffd43b"/>
      <text x="80" y="88" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">N₂ 78%</text>
      <text x="132" y="78" text-anchor="middle" fill="#08142e" font-size="10" font-weight="900">O₂ 21%</text>
      <text x="105" y="160" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">AIR = Mixture of Gases</text>
      <polygon points="235,34 315,34 283,82 283,100 267,100 267,82" fill="none" stroke="#ffd43b" stroke-width="3"/>
      <rect x="242" y="114" width="66" height="36" rx="6" fill="rgba(0,240,255,0.28)" stroke="#00f0ff" stroke-width="2"/>
      <text x="275" y="60" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">Filter</text>
      <text x="275" y="160" text-anchor="middle" fill="#2dff96" font-size="11" font-weight="800">Filtration</text>
    </svg>`,

    'energy': () => `<svg viewBox="0 0 360 165">
      <path d="M20,130 Q120,25 220,128 Q285,130 340,128" fill="none" stroke="#00f0ff" stroke-width="4"/>
      <circle cx="118" cy="40" r="14" fill="#ffd43b"/>
      <text x="118" y="20" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">Potential Energy (PE)</text>
      <circle cx="195" cy="108" r="14" fill="#2dff96"/>
      <text x="242" y="88" text-anchor="middle" fill="#2dff96" font-size="11" font-weight="800">Kinetic Energy (KE)</text>
      <text x="180" y="156" text-anchor="middle" fill="#ff99d6" font-size="11" font-weight="800">☀️ Sun  •  🌬️ Wind  •  💧 Water = Renewable</text>
    </svg>`,

    'magnet': () => `<svg viewBox="0 0 360 165">
      <ellipse cx="180" cy="84" rx="135" ry="62" fill="none" stroke="rgba(0,240,255,0.45)" stroke-dasharray="6 5" stroke-width="2"/>
      <ellipse cx="180" cy="84" rx="108" ry="44" fill="none" stroke="rgba(255,212,59,0.55)" stroke-dasharray="6 5" stroke-width="2"/>
      <rect x="82" y="62" width="98" height="44" rx="8" fill="#ff4769" stroke="#fff" stroke-width="2.5"/>
      <rect x="180" y="62" width="98" height="44" rx="8" fill="#2b6cff" stroke="#fff" stroke-width="2.5"/>
      <text x="131" y="92" text-anchor="middle" fill="#fff" font-size="22" font-weight="900">N</text>
      <text x="229" y="92" text-anchor="middle" fill="#fff" font-size="22" font-weight="900">S</text>
      <text x="180" y="156" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">Unlike poles (N–S) Attract  •  Like poles Repel</text>
    </svg>`,

    'solar-oven': () => `<svg viewBox="0 0 360 165">
      <circle cx="72" cy="40" r="24" fill="#ffd43b"/>
      <line x1="98" y1="54" x2="180" y2="108" stroke="#ffd43b" stroke-width="3" stroke-dasharray="6 4"/>
      <line x1="98" y1="42" x2="210" y2="78" stroke="#ff8a00" stroke-width="3" stroke-dasharray="6 4"/>
      <rect x="145" y="96" width="130" height="46" rx="8" fill="#222" stroke="#00f0ff" stroke-width="3"/>
      <polygon points="145,96 275,96 310,48 180,48" fill="rgba(220,240,255,0.28)" stroke="#fff" stroke-width="2"/>
      <text x="210" y="124" text-anchor="middle" fill="#ffd43b" font-size="12" font-weight="800">🔥 Heat Energy</text>
      <text x="180" y="160" text-anchor="middle" fill="#2dff96" font-size="11" font-weight="800">Solar Oven: Sunlight ➜ Heat Energy</text>
    </svg>`,

    'solar-system': () => `<svg viewBox="0 0 360 165">
      <circle cx="30" cy="84" r="32" fill="#ff9f1c"/>
      <circle cx="80" cy="84" r="5" fill="#b7b7a4"/>
      <circle cx="104" cy="84" r="8" fill="#e9c46a"/>
      <circle cx="132" cy="84" r="9" fill="#2a9df4"/>
      <circle cx="158" cy="84" r="7" fill="#e76f51"/>
      <circle cx="196" cy="84" r="19" fill="#f4a261"/>
      <ellipse cx="246" cy="84" rx="22" ry="6" fill="none" stroke="#ffe58f" stroke-width="2.5"/>
      <circle cx="246" cy="84" r="14" fill="#e9c46a"/>
      <circle cx="288" cy="84" r="10" fill="#00f0ff"/>
      <circle cx="322" cy="84" r="9" fill="#4361ee"/>
      <text x="180" y="24" text-anchor="middle" fill="#ffd43b" font-size="12" font-weight="800">SOLAR SYSTEM (8 Planets + Sun)</text>
      <text x="132" y="114" text-anchor="middle" fill="#5fd8ff" font-size="9" font-weight="800">Earth</text>
      <text x="158" y="64" text-anchor="middle" fill="#ff9e80" font-size="9" font-weight="800">Mars</text>
      <text x="196" y="122" text-anchor="middle" fill="#ffd08a" font-size="9" font-weight="800">Jupiter</text>
      <text x="246" y="118" text-anchor="middle" fill="#ffe58f" font-size="9" font-weight="800">Saturn</text>
      <text x="180" y="152" text-anchor="middle" fill="#2dff96" font-size="10.5" font-weight="700">🛰️ Satellites: Weather • GPS • Communication</text>
    </svg>`,

    'mesopotamia': () => `<svg viewBox="0 0 360 165">
      <rect x="0" y="112" width="360" height="53" fill="#c79b42"/>
      <polygon points="50,115 110,42 170,115" fill="#ffd43b" stroke="#996515" stroke-width="2"/>
      <rect x="210" y="88" width="95" height="28" fill="#d99457"/>
      <rect x="226" y="68" width="63" height="22" fill="#e6a870"/>
      <rect x="242" y="50" width="31" height="18" fill="#f5c396"/>
      <text x="110" y="140" text-anchor="middle" fill="#1b1204" font-size="11" font-weight="900">Egypt (Pyramid + Nile)</text>
      <text x="258" y="140" text-anchor="middle" fill="#1b1204" font-size="11" font-weight="900">Mesopotamia (Ziggurat)</text>
      <text x="180" y="24" text-anchor="middle" fill="#00f0ff" font-size="12" font-weight="800">Ancient River Valley Civilizations</text>
    </svg>`,

    'indus-valley': () => `<svg viewBox="0 0 360 165">
      <rect x="30" y="45" width="300" height="90" rx="10" fill="#a8643a" stroke="#ffd43b" stroke-width="2.5"/>
      <rect x="65" y="65" width="110" height="50" rx="4" fill="#00b4d8" stroke="#fff" stroke-width="2.5"/>
      <text x="120" y="94" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">Great Bath</text>
      <rect x="200" y="62" width="42" height="24" fill="#d99b66" stroke="#331808" stroke-width="1.5"/>
      <rect x="250" y="62" width="42" height="24" fill="#d99b66" stroke="#331808" stroke-width="1.5"/>
      <rect x="200" y="94" width="42" height="24" fill="#d99b66" stroke="#331808" stroke-width="1.5"/>
      <rect x="250" y="94" width="42" height="24" fill="#d99b66" stroke="#331808" stroke-width="1.5"/>
      <text x="180" y="26" text-anchor="middle" fill="#ffd43b" font-size="12" font-weight="800">INDUS VALLEY — Mohenjodaro &amp; Harappa</text>
      <text x="180" y="154" text-anchor="middle" fill="#2dff96" font-size="10.5" font-weight="700">Planned Grid Streets • Covered Drains • Brick Houses</text>
    </svg>`,

    'greek-roman': () => `<svg viewBox="0 0 360 165">
      <polygon points="75,54 180,22 285,54" fill="#ffd43b"/>
      <rect x="82" y="54" width="196" height="10" fill="#fff"/>
      ${[96, 138, 180, 222, 264].map(x => `<rect x="${x - 8}" y="64" width="16" height="62" fill="#d9e4ff"/>`).join('')}
      <rect x="72" y="126" width="216" height="12" fill="#ffd43b"/>
      <text x="180" y="156" text-anchor="middle" fill="#00f0ff" font-size="11.5" font-weight="800">Persians • Greeks (Democracy) • Romans (Republic)</text>
    </svg>`,

    'aryans-gupta': () => `<svg viewBox="0 0 360 165">
      <circle cx="180" cy="78" r="36" fill="none" stroke="#ffd43b" stroke-width="5"/>
      <circle cx="180" cy="78" r="7" fill="#ffd43b"/>
      ${[0,30,60,90,120,150].map(a => `<line x1="180" y1="42" x2="180" y2="114" stroke="#00f0ff" stroke-width="2" transform="rotate(${a} 180 78)"/>`).join('')}
      <text x="180" y="25" text-anchor="middle" fill="#00f0ff" font-size="12" font-weight="800">Aryans • Mauryas • Kushans • Guptas</text>
      <text x="180" y="148" text-anchor="middle" fill="#2dff96" font-size="11" font-weight="800">Ashoka • Kanishka • Chandra Gupta I</text>
    </svg>`,

    'islamic-era': () => `<svg viewBox="0 0 360 165">
      <rect x="0" y="0" width="360" height="165" rx="12" fill="rgba(12,68,54,0.45)"/>
      <path d="M135,120 Q180,35 225,120 Z" fill="#2dff96" stroke="#ffd43b" stroke-width="2.5"/>
      <rect x="92" y="54" width="16" height="66" fill="#ffd43b"/>
      <rect x="252" y="54" width="16" height="66" fill="#ffd43b"/>
      <circle cx="180" cy="36" r="14" fill="#ffd43b"/>
      <circle cx="186" cy="33" r="12" fill="#132b38"/>
      <text x="180" y="144" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">Makkah ➜ Madinah ➜ Charter of Madina ➜ Pious Caliphs</text>
    </svg>`,

    'earth-layers': () => `<svg viewBox="0 0 360 165">
      <circle cx="122" cy="84" r="68" fill="#5c3a21" stroke="#2dff96" stroke-width="5"/>
      <circle cx="122" cy="84" r="52" fill="#e85d04"/>
      <circle cx="122" cy="84" r="34" fill="#ffba08"/>
      <circle cx="122" cy="84" r="16" fill="#fff3b0"/>
      <text x="272" y="50" text-anchor="middle" fill="#2dff96" font-size="12" font-weight="800">1. Crust (Outer)</text>
      <text x="272" y="76" text-anchor="middle" fill="#ff9e44" font-size="12" font-weight="800">2. Mantle (Middle)</text>
      <text x="272" y="102" text-anchor="middle" fill="#ffd43b" font-size="12" font-weight="800">3. Outer Core (Molten)</text>
      <text x="272" y="128" text-anchor="middle" fill="#fff3b0" font-size="12" font-weight="800">4. Inner Core (Solid)</text>
    </svg>`,

    'mountains': () => `<svg viewBox="0 0 360 165">
      <polygon points="10,130 78,34 146,130" fill="#6c757d" stroke="#fff" stroke-width="2"/>
      <polygon points="58,62 78,34 98,62" fill="#fff"/>
      <polygon points="120,130 176,56 232,130" fill="#495057"/>
      <polygon points="228,130 245,74 335,74 352,130" fill="#c79b42" stroke="#ffd43b" stroke-width="2"/>
      <text x="86" y="150" text-anchor="middle" fill="#00f0ff" font-size="11" font-weight="800">Peak Mountains</text>
      <text x="290" y="150" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">Flat Plateau</text>
      <text x="180" y="22" text-anchor="middle" fill="#2dff96" font-size="12" font-weight="800">Himalayas • Karakoram • Hindu Kush</text>
    </svg>`,

    'climate': () => `<svg viewBox="0 0 360 165">
      <circle cx="118" cy="84" r="64" fill="#1d4ed8" stroke="#00f0ff" stroke-width="3"/>
      <path d="M54,84 A64,64 0 0,1 182,84 L182,84 L54,84 Z" fill="rgba(255,92,122,0.45)"/>
      <line x1="54" y1="84" x2="182" y2="84" stroke="#ffd43b" stroke-width="3"/>
      <rect x="66" y="22" width="104" height="16" rx="8" fill="#bfefff"/>
      <rect x="66" y="130" width="104" height="16" rx="8" fill="#bfefff"/>
      <text x="268" y="48" text-anchor="middle" fill="#bfefff" font-size="12" font-weight="800">❄️ Polar Zone (Cold)</text>
      <text x="268" y="80" text-anchor="middle" fill="#2dff96" font-size="12" font-weight="800">🌤 Temperate Zone</text>
      <text x="268" y="112" text-anchor="middle" fill="#ff7b54" font-size="12" font-weight="800">☀️ Tropical / Equator</text>
      <text x="268" y="140" text-anchor="middle" fill="#ffd43b" font-size="10.5" font-weight="700">Monsoon winds bring rain!</text>
    </svg>`,

    'forests': () => `<svg viewBox="0 0 360 165">
      <rect x="24" y="20" width="190" height="32" fill="#0d5c3a"/><text x="119" y="40" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">1. Emergent Layer (Tallest)</text>
      <rect x="24" y="56" width="190" height="36" fill="#178552"/><text x="119" y="78" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">2. Canopy Layer (Roof)</text>
      <rect x="24" y="96" width="190" height="32" fill="#23a86b"/><text x="119" y="116" text-anchor="middle" fill="#08142e" font-size="11" font-weight="800">3. Understory / Floor</text>
      <text x="285" y="64" text-anchor="middle" fill="#2dff96" font-size="12" font-weight="800">🌲 Forests</text>
      <text x="285" y="88" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="700">Changa Manga</text>
      <text x="285" y="108" text-anchor="middle" fill="#b8c4f5" font-size="10" font-weight="700">(Planted Forest)</text>
      <text x="180" y="152" text-anchor="middle" fill="#00f0ff" font-size="11" font-weight="800">Amazon Rainforest • Pakistan Forests</text>
    </svg>`,

    'disasters': () => `<svg viewBox="0 0 360 165">
      <polygon points="105,30 165,126 45,126" fill="none" stroke="#2dff96" stroke-width="6"/>
      <text x="105" y="96" text-anchor="middle" fill="#2dff96" font-size="16" font-weight="900">♻️</text>
      <text x="105" y="148" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">3 Rs: Reduce • Reuse • Recycle</text>
      <text x="268" y="54" text-anchor="middle" fill="#00f0ff" font-size="12" font-weight="800">Natural Disasters</text>
      <text x="268" y="82" text-anchor="middle" fill="#ff9e80" font-size="11.5" font-weight="700">🌊 Floods (Common in PK)</text>
      <text x="268" y="108" text-anchor="middle" fill="#ffd43b" font-size="11.5" font-weight="700">🌋 Earthquakes</text>
      <text x="268" y="134" text-anchor="middle" fill="#2dff96" font-size="11.5" font-weight="700">🌳 Stop Deforestation</text>
    </svg>`,

    'erosion': () => `<svg viewBox="0 0 360 165">
      <rect x="20" y="42" width="84" height="58" rx="8" fill="#8b5a2b" stroke="#ffd43b" stroke-width="2"/>
      <text x="62" y="75" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">Weathering</text>
      <text x="122" y="76" text-anchor="middle" fill="#00f0ff" font-size="18" font-weight="900">➜</text>
      <rect x="138" y="42" width="84" height="58" rx="8" fill="#2a9df4" stroke="#00f0ff" stroke-width="2"/>
      <text x="180" y="75" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">Erosion</text>
      <text x="240" y="76" text-anchor="middle" fill="#00f0ff" font-size="18" font-weight="900">➜</text>
      <rect x="256" y="42" width="84" height="58" rx="8" fill="#2dff96"/>
      <text x="298" y="75" text-anchor="middle" fill="#08142e" font-size="10.5" font-weight="800">Deposition</text>
      <text x="180" y="136" text-anchor="middle" fill="#ffd43b" font-size="11" font-weight="800">Wind &amp; Water shape Earth's Landforms!</text>
    </svg>`,

    'english-cricket': (m) => `<svg viewBox="0 0 360 160">
      <ellipse cx="180" cy="116" rx="140" ry="30" fill="#178552" stroke="#2dff96" stroke-width="2.5"/>
      <rect x="110" y="54" width="16" height="62" rx="4" fill="#ffd43b" transform="rotate(-22 118 85)"/>
      <circle cx="242" cy="64" r="14" fill="#ff3c5c" stroke="#fff" stroke-width="2"/>
      <text x="180" y="34" text-anchor="middle" fill="#00f0ff" font-size="14" font-weight="900">${(m && m.label) || '🏏 ENGLISH POWER HIT!'}</text>
      <text x="180" y="122" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">Sahi Sentence = SIX (6)!</text>
    </svg>`,

    'english-parts': (m) => `<svg viewBox="0 0 360 160">
      <rect x="24" y="58" width="96" height="48" rx="12" fill="#00f0ff"/><text x="72" y="87" text-anchor="middle" fill="#08142e" font-size="13" font-weight="900">SUBJECT</text>
      <rect x="132" y="58" width="96" height="48" rx="12" fill="#ff3cac"/><text x="180" y="87" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">VERB</text>
      <rect x="240" y="58" width="96" height="48" rx="12" fill="#ffd43b"/><text x="288" y="87" text-anchor="middle" fill="#08142e" font-size="13" font-weight="900">OBJECT</text>
      <text x="180" y="32" text-anchor="middle" fill="#2dff96" font-size="13" font-weight="800">${(m && m.label) || 'Sentence Structure'}</text>
      <text x="180" y="138" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">Example: Ali (S) plays (V) cricket (O).</text>
    </svg>`,

    'math-race': (m) => `<svg viewBox="0 0 360 160">
      <rect x="20" y="54" width="320" height="62" rx="14" fill="#172052" stroke="#00f0ff" stroke-width="2.5"/>
      <text x="180" y="94" text-anchor="middle" fill="#ffd43b" font-size="24" font-weight="900">${(m && m.label) || '⚡ MATH TURBO'}</text>
      <text x="180" y="34" text-anchor="middle" fill="#2dff96" font-size="12" font-weight="800">🏎️ Solve Fast for NITRO BOOST!</text>
      <text x="180" y="142" text-anchor="middle" fill="#ff99d6" font-size="11" font-weight="700">Class 6 Math Speed Track</text>
    </svg>`,

    'math-fraction': fractionSvg,

    'math-geometry': (m) => `<svg viewBox="0 0 360 160">
      <polygon points="85,126 180,32 275,126" fill="rgba(0,240,255,0.2)" stroke="#00f0ff" stroke-width="4"/>
      <text x="180" y="64" text-anchor="middle" fill="#ffd43b" font-size="13" font-weight="900">${(m && m.label) || 'Angles = 180°'}</text>
      <text x="180" y="150" text-anchor="middle" fill="#2dff96" font-size="11.5" font-weight="800">Sum of angles in a triangle = 180°</text>
    </svg>`,

    'computer-parts': () => `<svg viewBox="0 0 360 160">
      <rect x="20" y="56" width="84" height="52" rx="10" fill="#00f0ff"/><text x="62" y="86" text-anchor="middle" fill="#08142e" font-size="12" font-weight="900">INPUT</text>
      <text x="120" y="88" text-anchor="middle" fill="#ffd43b" font-size="18" font-weight="900">➜</text>
      <rect x="138" y="48" width="84" height="68" rx="12" fill="#9b5cff" stroke="#ffd43b" stroke-width="2.5"/><text x="180" y="80" text-anchor="middle" fill="#fff" font-size="13" font-weight="900">CPU</text><text x="180" y="98" text-anchor="middle" fill="#ffd43b" font-size="9.5" font-weight="700">Brain</text>
      <text x="240" y="88" text-anchor="middle" fill="#ffd43b" font-size="18" font-weight="900">➜</text>
      <rect x="256" y="56" width="84" height="52" rx="10" fill="#2dff96"/><text x="298" y="86" text-anchor="middle" fill="#08142e" font-size="12" font-weight="900">OUTPUT</text>
      <text x="180" y="140" text-anchor="middle" fill="#b8c4f5" font-size="10.5" font-weight="700">Keyboard/Mouse ➜ Process ➜ Monitor/Printer</text>
    </svg>`,

    'computer-memory': () => `<svg viewBox="0 0 360 160">
      <rect x="30" y="44" width="132" height="72" rx="12" fill="#172052" stroke="#00f0ff" stroke-width="3"/>
      <text x="96" y="76" text-anchor="middle" fill="#00f0ff" font-size="16" font-weight="900">RAM</text>
      <text x="96" y="98" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">Temporary (Fast)</text>
      <rect x="198" y="44" width="132" height="72" rx="12" fill="#172052" stroke="#ffd43b" stroke-width="3"/>
      <text x="264" y="76" text-anchor="middle" fill="#ffd43b" font-size="16" font-weight="900">ROM / SSD</text>
      <text x="264" y="98" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">Permanent Storage</text>
      <text x="180" y="144" text-anchor="middle" fill="#2dff96" font-size="11" font-weight="800">Binary Code: 01001101  •  1 Byte = 8 Bits</text>
    </svg>`,

    'computer-net': () => `<svg viewBox="0 0 360 160">
      <circle cx="180" cy="80" r="34" fill="#172052" stroke="#00f0ff" stroke-width="3"/>
      <text x="180" y="88" text-anchor="middle" fill="#ffd43b" font-size="26">🛡️</text>
      <circle cx="72" cy="54" r="18" fill="#9b5cff"/><circle cx="72" cy="112" r="18" fill="#ff3cac"/>
      <circle cx="288" cy="54" r="18" fill="#2dff96"/><circle cx="288" cy="112" r="18" fill="#ffd43b"/>
      <line x1="90" y1="54" x2="146" y2="74" stroke="#00f0ff" stroke-width="2"/>
      <line x1="90" y1="112" x2="146" y2="88" stroke="#00f0ff" stroke-width="2"/>
      <line x1="270" y1="54" x2="214" y2="74" stroke="#00f0ff" stroke-width="2"/>
      <line x1="270" y1="112" x2="214" y2="88" stroke="#00f0ff" stroke-width="2"/>
      <text x="180" y="146" text-anchor="middle" fill="#2dff96" font-size="11" font-weight="800">Safe Internet • Strong Passwords • Privacy</text>
    </svg>`
  };

  window.GameVisuals = {
    burst,
    render(type, meta) {
      const fn = SVGS[type];
      if (fn) return fn(meta || {});
      const emoji = (meta && meta.emoji) || '⚡';
      const label = (meta && meta.label) || 'Study Mission';
      return `<svg viewBox="0 0 360 150">
        <text x="180" y="76" text-anchor="middle" font-size="52">${emoji}</text>
        <text x="180" y="122" text-anchor="middle" fill="#ffd43b" font-size="15" font-weight="800">${label}</text>
      </svg>`;
    }
  };
})();
