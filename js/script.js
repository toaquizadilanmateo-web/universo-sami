(() => {
  const MAX_INFLATE = 6;
  let inflateCount = 0;
  const discovered = new Set();
  const WISH_STORAGE_KEY = 'esfera_sami_wish';

  const CENTRAL_PHRASE =
    'Quién diría que por culpa de las bromas de un amigo terminaría conociendo a alguien con quien me gusta tanto conversar.';

  const MAIN_TRACK = {
    title: 'Aquella noche — C.R.O',
    src: 'assets/music/aquella-noche.mp3',
    message:
      '¿Quién hubiera pensado que aquel día en que te conocí terminarías apareciendo tantas veces en mis pensamientos? JAJAJA.'
  };

  const BALL_TRACKS = [
    {
      title: '1. Aquella noche — C.R.O',
      src: 'assets/music/aquella-noche.mp3',
      message:
        '¿Quién hubiera pensado que aquel día en que te conocí terminarías apareciendo tantas veces en mis pensamientos? JAJAJA.'
    },
    {
      title: '2. Dámelo — C.R.O',
      src: 'assets/music/damelo.mp3',
      message:
        'No te voy a pedir demasiado, con que me regales un poquito de tu tiempo y esas conversaciones que se pasan volando, ya es bastante.'
    },
    {
      title: '3. Cara Luna',
      src: 'assets/music/caraluna.mp3',
      message:
        'Todavía hay muchas cosas que no conozco de ti, pero admito que me da curiosidad descubrirlas poco a poco.'
    },
    {
      title: '4. Por ti — Franki Style',
      src: 'assets/music/portifrankystyle-ca.mp3',
      fallbackSrcs: [
        'assets/music/por-ti-franki-style.mp3',
        'assets/music/portifrankystyle.mp3'
      ],
      message:
        'Tú solo dime qué necesitas y, si está en mis manos, lo haré solo si es por ti. Que para eso también sirven las ganas de hacer sonreír a alguien.'
    },
    {
      title: '5. La Promesa — Melendi',
      src: 'assets/music/la-promesa.mp3',
      fallbackSrcs: ['assets/music/la-promesa-melendi.mp3'],
      message:
        'No sé qué nos espera más adelante, pero hay algo que sí puedo decirte: me gustaría seguir sumando momentos contigo y descubrir todo lo bonito que todavía no conozco de ti.'
    }
  ];

  let musicEnabled = true;
  const mainAudio = new Audio(MAIN_TRACK.src);
  mainAudio.loop = true;

  const ballAudio = new Audio();
  ballAudio.loop = false;
  let activeBallTrack = null;

  function playTrackWithFallback(track) {
    const candidates = [track.src, ...(track.fallbackSrcs || [])];
    let idx = 0;

    const tryNext = () => {
      if (idx >= candidates.length) {
        activeBallTrack = null;
        if (musicEnabled) mainAudio.play().catch(() => {});
        if (!modal.classList.contains('hidden') && currentBall?.isMusic) {
          renderMusicBox();
        }
        return;
      }
      const candidate = candidates[idx++];
      ballAudio.src = candidate;
      ballAudio.currentTime = 0;
      ballAudio.play().catch(() => {});
    };

    ballAudio.onerror = tryNext;
    tryNext();
  }

  ballAudio.addEventListener('ended', () => {
    activeBallTrack = null;
    if (musicEnabled) mainAudio.play().catch(() => {});
    if (!modal.classList.contains('hidden') && currentBall?.isMusic) {
      renderMusicBox();
    }
  });

  const catalogoStickers = [
    { id: 'ardilla', src: 'assets/stickers/ardilla.png', alt: 'Ardilla', fallback: '🐿️' },
    { id: 'gatito',  src: 'assets/stickers/gatito.png',  alt: 'Gatito',  fallback: '🐱' },
    { id: 'hamster', src: 'assets/stickers/hamster.png', alt: 'Hamster', fallback: '🐹' },
    { id: 'perrito', src: 'assets/stickers/perrito.png', alt: 'Perrito', fallback: '🐶' },
    { id: 'perrito-dormilon', src: 'assets/stickers/perrito-dormilon.jpg.webp', alt: 'Perrito dormilón', fallback: '🐶' },
    { id: 'reno',    src: null, alt: 'Reno',   fallback: '🦌' },
    { id: 'regalo',  src: null, alt: 'Regalo', fallback: '🎁' }
  ];

  const ballsData = [
    {
      id: 1,
      x: 68,
      y: 28,
      title: 'La melodía',
      text: CENTRAL_PHRASE,
      isMusic: true
    },
    {
      id: 2,
      x: 28,
      y: 38,
      title: '⭐ Esfera — Un pequeño universo para ti',
      text: '¿Sabes qué es lo bonito de todo esto? Que este pequeño universo no se quedará solamente en un regalo de Navidad. Mientras siga disponible en internet, podrás volver a visitarlo cuando quieras, porque lo hice pensando en ti y ahora es todo tuyo. JAJAJA.',
      isWish: true
    },
    {
      id: 3,
      x: 48,
      y: 56,
      title: 'Aquella noche — C.R.O',
      text: '¿Quién hubiera pensado que aquel día en que te conocí terminarías apareciendo tantas veces en mis pensamientos? JAJAJA.'
    },
    {
      id: 4,
      x: 74,
      y: 68,
      title: '🌙 Esfera 4 — Un quizá',
      text: 'Quizá esto solo sea el comienzo de una bonita amistad, quizá algo más. Lo bonito es que todavía tenemos mucho por descubrir.'
    },
    {
      id: 5,
      x: 32,
      y: 74,
      title: '✨ Esfera — Alguien que quiere mejorar',
      text: 'Tal vez no sea el mejor chico, pero créeme que cada día intento ser una mejor versión de mí. Y si la vida nos da la oportunidad, me gustaría crecer, aprender y descubrir muchas cosas bonitas junto a ti.'
    }
  ];

  const SECRET_DOLLS = {
    reindeer: {
      title: '🦌 Reno — Una casualidad bonita',
      text: 'Quién diría que por culpa de las bromas de un amigo terminaría conociendo a alguien tan interesante. A veces las mejores casualidades llegan sin avisar.'
    },
    santa: {
      title: '🎅 Santa Claus — Un deseo navideño',
      text: 'Este año no voy a pedirte que me regales nada JAJAJA. Solo espero que sigamos compartiendo conversaciones, risas y canciones. Y que la casualidad de conocerte nos regale más momentos.'
    },
    donkey: {
      title: '🦄 Burrito — Una pequeña confesión',
      text: 'No llevamos mucho tiempo de conocernos, pero debo admitir que me gusta hablar contigo. Tienes algo que despierta mi curiosidad y me dan ganas de descubrir cada vez más de ti. ❤️'
    }
  };

  const EXTRA_SURPRISE = {
    title: '🎁 Rincón secreto de Sami',
    text: 'Si llegaste hasta aquí, ya descubriste las tres pistas del rincón secreto. ¡Feliz Navidad, Sami!'
  };

  const $ = (id) => document.getElementById(id);
  const snowman = $('snowman'), inflateCountEl = $('inflate-count'), burstEl = $('xmas-burst');
  const btnEnterGlobe = $('btn-enter-globe'), btnMusic = $('btn-music'), btnSecret = $('btn-secret');
  const inflateScreen = $('inflate-screen'), globeScreen = $('globe-screen'), secretScreen = $('secret-screen'), farewellScreen = $('farewell-screen');
  const snowGlobe = $('snow-globe'), ballsLayer = $('balls-layer'), stickerTray = $('sticker-tray'), stickerLayer = $('sticker-layer');
  const btnClearStickers = $('btn-clear-stickers'), statusEl = $('constellation-status');
  const modal = $('modal'), modalTitle = $('modal-title'), modalBody = $('modal-body'), modalClose = $('modal-close');
  const musicBox = $('music-box'), wishBox = $('wish-box'), wishInput = $('wish-input'), wishSave = $('wish-save'), wishSaved = $('wish-saved');
  const btnSecretReturn = $('btn-secret-return'), btnExtraSurprise = $('btn-extra-surprise'), btnBackGlobe = $('btn-back-globe'), btnFarewellGlobe = $('btn-farewell-globe');

  let topZ = 50, activeDragEl = null, currentBall = null;
  let snowBoostUntil = 0;

  function ensureShakeButton() {
    if ($('btn-shake-globe') || !globeScreen) return;
    const stand = globeScreen.querySelector('.globe-stand');
    const wrap = document.createElement('div');
    wrap.className = 'globe-controls';
    const btn = document.createElement('button');
    btn.id = 'btn-shake-globe';
    btn.type = 'button';
    btn.className = 'surprise-btn';
    btn.textContent = '❄️ Agitar esfera';
    btn.addEventListener('click', () => {
      snowGlobe.classList.remove('shaking');
      void snowGlobe.offsetWidth;
      snowGlobe.classList.add('shaking');
      snowBoostUntil = Date.now() + 2600;
    });
    wrap.appendChild(btn);
    if (stand) stand.insertAdjacentElement('afterend', wrap);
    else globeScreen.appendChild(wrap);
  }

  snowGlobe.addEventListener('animationend', () => {
    snowGlobe.classList.remove('shaking');
  });

  function showScreen(target) {
    [inflateScreen, globeScreen, secretScreen, farewellScreen].forEach((sec) => sec.classList.toggle('hidden', sec !== target));
    if (target === globeScreen) ensureShakeButton();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateStatus() {
    statusEl.innerHTML = `<strong>Un detalle navideño · ${discovered.size} de 5 descubiertos</strong> 🎄`;
  }

  function stopBallMusicAndRestoreMain() {
    ballAudio.onerror = null;
    ballAudio.pause();
    ballAudio.currentTime = 0;
    activeBallTrack = null;
    if (musicEnabled) mainAudio.play().catch(() => {});
  }

  function openMessageModal(title, text) {
    currentBall = null;
    modalTitle.textContent = title;
    modalBody.textContent = text;
    wishBox.classList.add('hidden');
    musicBox.classList.add('hidden');
    modal.classList.remove('hidden');
  }

  btnMusic.addEventListener('click', () => {
    musicEnabled = !musicEnabled;
    btnMusic.textContent = musicEnabled ? 'Música: ON' : 'Música: OFF';
    if (musicEnabled) {
      if (!activeBallTrack) mainAudio.play().catch(() => {});
      else ballAudio.play().catch(() => {});
    } else {
      mainAudio.pause();
      ballAudio.pause();
    }
  });

  btnSecret.addEventListener('click', () => { modal.classList.add('hidden'); showScreen(secretScreen); });
  btnSecretReturn.addEventListener('click', () => { modal.classList.add('hidden'); showScreen(farewellScreen); });
  btnExtraSurprise.addEventListener('click', () => openMessageModal(EXTRA_SURPRISE.title, EXTRA_SURPRISE.text));
  btnBackGlobe.addEventListener('click', () => { renderBalls(); renderTray(); showScreen(globeScreen); });
  btnFarewellGlobe.addEventListener('click', () => { renderBalls(); renderTray(); showScreen(globeScreen); });

  $('secret-reindeer').addEventListener('click', () => openMessageModal(SECRET_DOLLS.reindeer.title, SECRET_DOLLS.reindeer.text));
  $('secret-santa').addEventListener('click', () => openMessageModal(SECRET_DOLLS.santa.title, SECRET_DOLLS.santa.text));
  $('secret-donkey').addEventListener('click', () => openMessageModal(SECRET_DOLLS.donkey.title, SECRET_DOLLS.donkey.text));

  snowman.addEventListener('click', () => {
    if (musicEnabled && mainAudio.paused && ballAudio.paused) mainAudio.play().catch(() => {});
    inflateCount += 1;
    inflateCountEl.textContent = inflateCount;
    snowman.style.transform = `scale(${1 + inflateCount * 0.12})`;
    if (inflateCount >= MAX_INFLATE) burstEl.classList.remove('hidden');
  });

  btnEnterGlobe.addEventListener('click', () => {
    burstEl.classList.add('hidden');
    showScreen(globeScreen);
    if (musicEnabled && !activeBallTrack) mainAudio.play().catch(() => {});
    updateStatus();
    renderBalls();
    renderTray();
  });

  function renderBalls() {
    ballsLayer.innerHTML = '';
    ballsData.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'snow-ball';
      btn.style.left = `${b.x}%`;
      btn.style.top = `${b.y}%`;
      btn.title = b.title;
      btn.addEventListener('click', () => openBall(b));
      ballsLayer.appendChild(btn);
    });
  }

  function renderMusicBox() {
    musicBox.innerHTML = '';
    const note = document.createElement('p');
    note.className = 'track-quote';
    note.textContent = activeBallTrack ? `♪ ${activeBallTrack.title}: “${activeBallTrack.message}”` : `♪ ${MAIN_TRACK.message}`;
    musicBox.appendChild(note);

    BALL_TRACKS.forEach((track) => {
      const row = document.createElement('div');
      row.className = 'music-row';
      const info = document.createElement('div');
      info.className = 'music-meta';
      const label = document.createElement('strong');
      label.textContent = track.title;
      const caption = document.createElement('small');
      caption.textContent = track.message;
      info.append(label, caption);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-festive';
      const isPlaying = !ballAudio.paused && activeBallTrack?.title === track.title;
      btn.textContent = isPlaying ? 'Pausar' : 'Escuchar';
      btn.addEventListener('click', () => {
        if (isPlaying) {
          stopBallMusicAndRestoreMain();
        } else {
          mainAudio.pause();
          activeBallTrack = track;
          playTrackWithFallback(track);
        }
        renderMusicBox();
      });

      row.append(info, btn);
      musicBox.appendChild(row);
    });
  }

  function openBall(ball) {
    currentBall = ball;
    discovered.add(ball.id);
    updateStatus();
    modalTitle.textContent = ball.title;
    modalBody.textContent = ball.text;
    wishBox.classList.toggle('hidden', !ball.isWish);
    musicBox.classList.toggle('hidden', !ball.isMusic);
    if (ball.isWish) {
      const saved = localStorage.getItem(WISH_STORAGE_KEY) || '';
      wishInput.value = saved;
      wishSaved.textContent = saved ? `Guardado: "${saved}"` : '';
    } else if (ball.isMusic) {
      renderMusicBox();
    }
    modal.classList.remove('hidden');
  }

  wishSave.addEventListener('click', () => {
    const val = wishInput.value.trim();
    localStorage.setItem(WISH_STORAGE_KEY, val);
    wishSaved.textContent = val ? `Guardado: "${val}"` : 'Deseo borrado.';
  });

  modalClose.addEventListener('click', () => {
    modal.classList.add('hidden');
    currentBall = null;
    if (activeBallTrack) stopBallMusicAndRestoreMain();
  });

  function attachDrag(el) {
    el.draggable = false;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      activeDragEl = el;
      topZ += 1;
      el.style.zIndex = String(topZ);
    });
  }

  window.addEventListener('pointermove', (e) => {
    if (!activeDragEl) return;
    const rect = snowGlobe.getBoundingClientRect();
    const xPct = Math.max(14, Math.min(86, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(14, Math.min(86, ((e.clientY - rect.top) / rect.height) * 100));
    activeDragEl.style.left = `${xPct}%`;
    activeDragEl.style.top = `${yPct}%`;
  });

  const endDrag = () => { activeDragEl = null; };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  function placeSticker(st, xPct = null, yPct = null) {
    const rx = xPct ?? (24 + Math.random() * 52);
    const ry = yPct ?? (26 + Math.random() * 44);
    const el = st.src ? document.createElement('img') : document.createElement('span');
    el.className = 'placed-sticker';
    if (st.src) {
      el.src = st.src;
      el.alt = st.alt;
      el.addEventListener('error', () => {
        const span = document.createElement('span');
        span.className = 'placed-sticker';
        span.style.cssText = `left:${el.style.left};top:${el.style.top};z-index:${el.style.zIndex};display:grid;place-items:center;font-size:2rem;`;
        span.textContent = st.fallback;
        attachDrag(span);
        el.replaceWith(span);
      });
    } else {
      el.style.cssText = 'display:grid;place-items:center;font-size:2rem;';
      el.textContent = st.fallback;
    }
    topZ += 1;
    el.style.zIndex = String(topZ);
    el.style.left = `${rx}%`;
    el.style.top = `${ry}%`;
    attachDrag(el);
    stickerLayer.appendChild(el);
  }

  function renderTray() {
    stickerTray.innerHTML = '';
    catalogoStickers.forEach((st) => {
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'tray-item';
      item.title = st.alt;
      if (st.src) {
        const img = document.createElement('img');
        img.src = st.src;
        img.alt = st.alt;
        img.addEventListener('error', () => img.replaceWith(document.createTextNode(st.fallback)));
        item.appendChild(img);
      } else {
        item.textContent = st.fallback;
      }
      item.addEventListener('click', () => placeSticker(st));
      stickerTray.appendChild(item);
    });
  }

  btnClearStickers.addEventListener('click', () => { stickerLayer.innerHTML = ''; topZ = 50; });

  const canvas = $('snow-canvas'), ctx = canvas.getContext('2d');
  let flakes = [];
  const resizeSnow = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    flakes = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: 1 + Math.random() * 2.5, s: 0.6 + Math.random() * 1.4
    }));
  };
  resizeSnow();
  window.addEventListener('resize', resizeSnow);
  const tickSnow = () => {
    const boost = Date.now() < snowBoostUntil ? 3.2 : 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    flakes.forEach((f) => {
      f.y += f.s * boost;
      if (f.y > canvas.height) { f.y = -5; f.x = Math.random() * canvas.width; }
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    });
    requestAnimationFrame(tickSnow);
  };
  tickSnow();
})();
