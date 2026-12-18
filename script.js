(() => {
  'use strict';

  /* ---------- 1. Fairy Lights ---------- */
  const lightsContainer = document.getElementById('fairy-lights');
  if (lightsContainer) {
    const colors = ['gold', 'red', 'green', 'ice'];
    const bulbCount = 26;
    for (let i = 0; i < bulbCount; i += 1) {
      const bulb = document.createElement('span');
      bulb.className = `bulb bulb--${colors[i % colors.length]}`;
      bulb.style.animationDelay = `${(i % 5) * 0.38}s`;
      lightsContainer.appendChild(bulb);
    }
  }

  /* ---------- 2. Snowfall Canvas ---------- */
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const snowToggleBtn = document.getElementById('snow-toggle');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let snowActive = !prefersReducedMotion;
  let snowflakes = [];
  let animFrameId = null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createFlakes() {
    if (!canvas) return;
    const count = Math.min(110, Math.floor((window.innerWidth * window.innerHeight) / 14000));
    snowflakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.2 + Math.random() * 2.8,
      speedY: 0.45 + Math.random() * 1.15,
      drift: (Math.random() - 0.5) * 0.5,
      opacity: 0.35 + Math.random() * 0.55,
    }));
  }

  function drawSnow() {
    if (!ctx || !canvas || !snowActive) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const flake of snowflakes) {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 252, 245, ${flake.opacity})`;
      ctx.fill();

      flake.y += flake.speedY;
      flake.x += flake.drift + Math.sin(flake.y * 0.015) * 0.25;

      if (flake.y > canvas.height + 6) {
        flake.y = -6;
        flake.x = Math.random() * canvas.width;
      }
      if (flake.x > canvas.width + 6) flake.x = -6;
      if (flake.x < -6) flake.x = canvas.width + 6;
    }

    animFrameId = requestAnimationFrame(drawSnow);
  }

  const drawerSnowBtn = document.getElementById('drawer-snow-btn');

  function syncSnowUI() {
    if (snowToggleBtn) {
      snowToggleBtn.setAttribute('aria-pressed', String(snowActive));
      const label = snowToggleBtn.querySelector('.pill-label');
      if (label) label.textContent = snowActive ? 'Snow On' : 'Snow Off';
    }
    if (drawerSnowBtn) {
      drawerSnowBtn.textContent = snowActive ? 'On' : 'Off';
    }
  }

  function toggleSnow() {
    snowActive = !snowActive;
    syncSnowUI();
    if (snowActive) {
      drawSnow();
    } else {
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  if (canvas && ctx) {
    resizeCanvas();
    createFlakes();
    syncSnowUI();
    if (snowActive) drawSnow();

    window.addEventListener('resize', () => {
      resizeCanvas();
      createFlakes();
    });
  }

  if (snowToggleBtn) snowToggleBtn.addEventListener('click', toggleSnow);
  if (drawerSnowBtn) drawerSnowBtn.addEventListener('click', toggleSnow);

  /* ---------- 2b. Hamburger Menu Drawer ---------- */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const festiveDrawer = document.getElementById('festive-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerLinks = document.querySelectorAll('[data-drawer-link]');

  function openDrawer() {
    if (!festiveDrawer || !hamburgerBtn) return;
    festiveDrawer.classList.add('is-open');
    festiveDrawer.setAttribute('aria-hidden', 'false');
    hamburgerBtn.classList.add('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    if (drawerBackdrop) drawerBackdrop.classList.remove('hidden');
  }

  function closeDrawer() {
    if (!festiveDrawer || !hamburgerBtn) return;
    festiveDrawer.classList.remove('is-open');
    festiveDrawer.setAttribute('aria-hidden', 'true');
    hamburgerBtn.classList.remove('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    if (drawerBackdrop) drawerBackdrop.classList.add('hidden');
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      if (festiveDrawer && festiveDrawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeDrawer();
  });

  /* ---------- 3. Christmas Countdown ---------- */
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');
  const cdHeading = document.getElementById('countdown-heading');

  function updateCountdown() {
    if (!cdDays || !cdHours || !cdMins || !cdSecs) return;
    const now = new Date();
    const year = now.getFullYear();

    // Check if today is Christmas Day (Dec 25)
    if (now.getMonth() === 11 && now.getDate() === 25) {
      if (cdHeading) cdHeading.textContent = 'It is Christmas Day! Wishing You Joy!';
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      return;
    }

    let target = new Date(year, 11, 25, 0, 0, 0);
    if (now > target) {
      target = new Date(year + 1, 11, 25, 0, 0, 0);
    }

    const diffMs = Math.max(0, target.getTime() - now.getTime());
    const totalSecs = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSecs / 86400);
    const hours = Math.floor((totalSecs % 86400) / 3600);
    const mins = Math.floor((totalSecs % 3600) / 60);
    const secs = totalSecs % 60;

    cdDays.textContent = String(days).padStart(2, '0');
    cdHours.textContent = String(hours).padStart(2, '0');
    cdMins.textContent = String(mins).padStart(2, '0');
    cdSecs.textContent = String(secs).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- 4. Interactive Hero Greeting Card ---------- */
  const heroCard = document.getElementById('hero-card');
  if (heroCard) {
    const toggleCardFlip = () => {
      const flipped = heroCard.classList.toggle('is-flipped');
      heroCard.setAttribute('aria-pressed', String(flipped));
    };

    heroCard.addEventListener('click', toggleCardFlip);
    heroCard.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleCardFlip();
      }
    });
  }

  /* ---------- 5. Interactive Wish Tree ---------- */
  const treeWishes = [
    {
      tag: 'Star Topper Wish',
      title: 'A Guiding Light for All',
      body: 'May the brightest star of the season shine kindness into every corner of the world, bringing hope to weary hearts and joy to every doorstep.',
    },
    {
      tag: 'Crimson Ornament • Family',
      title: 'Warmth Around Every Table',
      body: 'Wishing families near and far comforting meals, gentle hugs, and cherished memories that linger long after the ornaments are packed away.',
    },
    {
      tag: 'Golden Ornament • Friendship',
      title: 'Gratitude for True Friends',
      body: 'Here is to the friends who brighten ordinary days and turn winter evenings into celebrations of laughter and belonging.',
    },
    {
      tag: 'Winter Blue Ornament • Peace',
      title: 'Quiet Peace & Rest',
      body: 'May this Christmas wrap your days in calm, unhurried stillness and renew your spirit for all that lies ahead.',
    },
    {
      tag: 'Holly Ornament • Joy',
      title: 'Childlike Wonder',
      body: 'May small delights—twinkling lights, warm cocoa, and familiar carols—fill your heart with bright, effortless joy.',
    },
    {
      tag: 'Golden Bell • Health',
      title: 'Strength & Good Health',
      body: 'Sending heartfelt wishes for resilience, wellness, and peaceful days for you and everyone you hold dear.',
    },
    {
      tag: 'Hearth Ornament • Kindness',
      title: 'Generosity Shared Widely',
      body: 'May every small act of kindness you give and receive multiply into warmth across your neighborhood and community.',
    },
    {
      tag: 'Sapphire Ornament • New Year',
      title: 'Bright New Beginnings',
      body: 'As the year draws to a close, may tomorrow greet you with fresh purpose, open doors, and reasons to smile.',
    },
    {
      tag: 'Ruby Ornament • Everyone',
      title: 'Happy Christmas to All!',
      body: 'Wherever you are celebrating this season, know that you are wished comfort, hope, and a truly Happy Christmas.',
    },
  ];

  let activeWishIndex = 0;
  const ornaments = document.querySelectorAll('.tree-ornament');
  const spotlightTag = document.getElementById('spotlight-tag');
  const spotlightTitle = document.getElementById('spotlight-title');
  const spotlightBody = document.getElementById('spotlight-body');
  const nextOrnamentBtn = document.getElementById('next-ornament-btn');
  const sparkleTreeBtn = document.getElementById('sparkle-tree-btn');
  const treeStage = document.querySelector('.tree-stage');

  function selectOrnament(index) {
    activeWishIndex = (index + treeWishes.length) % treeWishes.length;
    const wish = treeWishes[activeWishIndex];

    if (spotlightTag) spotlightTag.textContent = wish.tag;
    if (spotlightTitle) spotlightTitle.textContent = wish.title;
    if (spotlightBody) spotlightBody.textContent = wish.body;

    ornaments.forEach((el) => {
      const idx = Number(el.getAttribute('data-wish-index'));
      el.classList.toggle('is-active', idx === activeWishIndex);
    });
  }

  ornaments.forEach((ornament) => {
    const idx = Number(ornament.getAttribute('data-wish-index'));
    ornament.addEventListener('click', () => selectOrnament(idx));
    ornament.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectOrnament(idx);
      }
    });
  });

  if (nextOrnamentBtn) {
    nextOrnamentBtn.addEventListener('click', () => selectOrnament(activeWishIndex + 1));
  }

  if (sparkleTreeBtn && treeStage) {
    sparkleTreeBtn.addEventListener('click', () => {
      const sparkling = treeStage.classList.toggle('is-sparkling');
      sparkleTreeBtn.textContent = sparkling ? 'Calm Lights ✨' : 'Twinkle Lights ✨';
    });
  }

  selectOrnament(0);

  /* ---------- 6. Custom Greeting Card Maker & Share Links ---------- */
  const presets = {
    warmth: 'Wishing you a Happy Christmas filled with cozy moments, joyful laughter, and peace that lasts well into the New Year.',
    peace: 'May the stillness of winter bring peace to your heart, warmth to your home, and bright hope for the year ahead.',
    cheer: 'Sending sparkling Christmas cheer and warmest wishes for health, happiness, and wonderful adventures in the New Year!',
    short: 'Wishing you and your loved ones a very Happy Christmas and a joyful holiday season!',
  };

  const recipientInput = document.getElementById('recipient-input');
  const senderInput = document.getElementById('sender-input');
  const presetSelect = document.getElementById('preset-select');
  const messageInput = document.getElementById('message-input');
  const themePills = document.querySelectorAll('.theme-pill');
  const liveCardPreview = document.getElementById('live-card-preview');
  const previewTo = document.getElementById('preview-to');
  const previewMessage = document.getElementById('preview-message');
  const previewFrom = document.getElementById('preview-from');
  const copyLinkBtn = document.getElementById('copy-link-btn');
  const copyTextBtn = document.getElementById('copy-text-btn');
  const copyStatus = document.getElementById('copy-status');

  let activeTheme = 'evergreen';

  function updateCardPreview() {
    const toVal = (recipientInput?.value || '').trim() || 'Dear Friends & Family';
    const fromVal = (senderInput?.value || '').trim() || 'With Love';
    const msgVal = (messageInput?.value || '').trim() || presets.warmth;

    if (previewTo) previewTo.textContent = `${toVal},`;
    if (previewMessage) previewMessage.textContent = msgVal;
    if (previewFrom) previewFrom.textContent = `— ${fromVal}`;
  }

  function applyCardTheme(theme) {
    activeTheme = ['evergreen', 'crimson', 'frost'].includes(theme) ? theme : 'evergreen';
    if (liveCardPreview) {
      liveCardPreview.classList.remove('theme-evergreen', 'theme-crimson', 'theme-frost');
      liveCardPreview.classList.add(`theme-${activeTheme}`);
    }
    themePills.forEach((pill) => {
      pill.classList.toggle('active', pill.getAttribute('data-theme') === activeTheme);
    });
  }

  if (presetSelect && messageInput) {
    presetSelect.addEventListener('change', () => {
      const selected = presetSelect.value;
      if (selected !== 'custom' && presets[selected]) {
        messageInput.value = presets[selected];
        updateCardPreview();
      }
    });
  }

  [recipientInput, senderInput, messageInput].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', () => {
      if (el === messageInput && presetSelect) presetSelect.value = 'custom';
      updateCardPreview();
    });
  });

  themePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      applyCardTheme(pill.getAttribute('data-theme') || 'evergreen');
    });
  });

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        if (copyStatus) copyStatus.textContent = successMsg;
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(helper);
      if (copyStatus) {
        copyStatus.textContent = copied
          ? successMsg
          : 'Unable to access clipboard automatically — please copy manually.';
      }
    }
  }

  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', () => {
      const url = new URL(window.location.href);
      url.hash = '';
      url.searchParams.set('to', (recipientInput?.value || '').trim() || 'Dear Friends & Family');
      url.searchParams.set('from', (senderInput?.value || '').trim() || 'With Love');
      url.searchParams.set('msg', (messageInput?.value || '').trim() || presets.warmth);
      url.searchParams.set('theme', activeTheme);
      copyToClipboard(url.toString(), 'Personalized Christmas link copied to clipboard!');
    });
  }

  if (copyTextBtn) {
    copyTextBtn.addEventListener('click', () => {
      const toVal = (recipientInput?.value || '').trim() || 'Dear Friends & Family';
      const fromVal = (senderInput?.value || '').trim() || 'With Love';
      const msgVal = (messageInput?.value || '').trim() || presets.warmth;
      const formatted = `🎄 Happy Christmas!\n\n${toVal},\n${msgVal}\n\n— ${fromVal}`;
      copyToClipboard(formatted, 'Christmas greeting text copied!');
    });
  }

  /* Parse incoming share parameters */
  const params = new URLSearchParams(window.location.search);
  const sharedTo = params.get('to');
  const sharedFrom = params.get('from');
  const sharedMsg = params.get('msg');
  const sharedTheme = params.get('theme');

  if (sharedTo || sharedMsg || sharedFrom) {
    const banner = document.getElementById('shared-greeting-banner');
    const bannerTitle = document.getElementById('shared-banner-title');
    const bannerMessage = document.getElementById('shared-banner-message');
    const bannerFrom = document.getElementById('shared-banner-from');
    const dismissBannerBtn = document.getElementById('dismiss-shared-banner');

    if (sharedTo && recipientInput) recipientInput.value = sharedTo.slice(0, 50);
    if (sharedFrom && senderInput) senderInput.value = sharedFrom.slice(0, 50);
    if (sharedMsg && messageInput) {
      messageInput.value = sharedMsg.slice(0, 260);
      if (presetSelect) presetSelect.value = 'custom';
    }
    if (sharedTheme) applyCardTheme(sharedTheme);

    if (banner && bannerTitle && bannerMessage && bannerFrom) {
      bannerTitle.textContent = `Happy Christmas, ${(sharedTo || 'Friend').slice(0, 50)}!`;
      bannerMessage.textContent = (sharedMsg || presets.warmth).slice(0, 260);
      bannerFrom.textContent = `— ${(sharedFrom || 'Warm Wishes').slice(0, 50)}`;
      banner.classList.remove('hidden');
    }

    if (dismissBannerBtn && banner) {
      dismissBannerBtn.addEventListener('click', () => banner.classList.add('hidden'));
    }
  }

  updateCardPreview();

  /* ---------- 7. Community Wish Wall ---------- */
  const WALL_STORAGE_KEY = 'happy_christmas_wall_wishes_v1';
  const defaultWallWishes = [
    {
      name: 'Clara & Family',
      wish: 'Wishing everyone safe travels, warm fireplaces, and a peaceful Christmas morning!',
      badge: '🎄 Warmth',
    },
    {
      name: 'Marcus',
      wish: 'May every single person reading this feel appreciated, loved, and hopeful for the New Year.',
      badge: '✨ Hope',
    },
    {
      name: 'Elena',
      wish: 'Sending hot cocoa cheers and snowy blessings to friends across every time zone!',
      badge: '❄️ Cheer',
    },
    {
      name: 'Samira',
      wish: 'Happy Christmas to all! May kindness lead every step we take into 2027.',
      badge: '🌟 Peace',
    },
  ];

  const wallForm = document.getElementById('wall-form');
  const wallNameInput = document.getElementById('wall-name');
  const wallWishInput = document.getElementById('wall-wish');
  const wallGrid = document.getElementById('wish-wall-grid');

  function loadWallWishes() {
    try {
      const saved = localStorage.getItem(WALL_STORAGE_KEY);
      if (!saved) return defaultWallWishes;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultWallWishes;
    } catch {
      return defaultWallWishes;
    }
  }

  function saveWallWishes(wishes) {
    try {
      localStorage.setItem(WALL_STORAGE_KEY, JSON.stringify(wishes.slice(0, 24)));
    } catch {
      /* Ignore storage quota errors */
    }
  }

  function renderWallWishes(wishes) {
    if (!wallGrid) return;
    wallGrid.textContent = '';

    for (const item of wishes) {
      const card = document.createElement('article');
      card.className = 'wall-note';

      const textEl = document.createElement('p');
      textEl.className = 'wall-note-text';
      textEl.textContent = `“${item.wish}”`;

      const metaEl = document.createElement('div');
      metaEl.className = 'wall-note-meta';

      const authorEl = document.createElement('span');
      authorEl.textContent = `— ${item.name}`;

      const badgeEl = document.createElement('span');
      badgeEl.textContent = item.badge || '🎄 Wish';

      metaEl.append(authorEl, badgeEl);
      card.append(textEl, metaEl);
      wallGrid.appendChild(card);
    }
  }

  let wallWishes = loadWallWishes();
  renderWallWishes(wallWishes);

  if (wallForm && wallNameInput && wallWishInput) {
    const badges = ['🎄 Joy', '✨ Peace', '❄️ Cheer', '🌟 Blessing'];
    wallForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = wallNameInput.value.trim();
      const wish = wallWishInput.value.trim();
      if (!name || !wish) return;

      const entry = {
        name: name.slice(0, 40),
        wish: wish.slice(0, 140),
        badge: badges[wallWishes.length % badges.length],
      };

      wallWishes = [entry, ...wallWishes];
      saveWallWishes(wallWishes);
      renderWallWishes(wallWishes);

      wallNameInput.value = '';
      wallWishInput.value = '';
    });
  }

  /* ---------- 8. Festive Background Music Box & Welcome Proclamation ---------- */
  const musicToggleBtn = document.getElementById('music-toggle');
  const drawerMusicBtn = document.getElementById('drawer-music-btn');
  const carolSelect = document.getElementById('carol-select');
  const welcomeOverlay = document.getElementById('welcome-overlay');
  const enterWithMusicBtn = document.getElementById('enter-with-music-btn');
  const enterSilentBtn = document.getElementById('enter-silent-btn');
  const reopenWelcomeBtn = document.getElementById('reopen-welcome-btn');

  let audioCtx = null;
  let isPlayingMusic = false;
  let userMutedMusic = false;
  let musicTimerId = null;
  let noteStep = 0;
  let currentTrack = 'wewish';

  const tracks = {
    // "We Wish You a Merry Christmas" in G major
    wewish: [
      [293.66, 1], [392.00, 1], [392.00, 0.5], [440.00, 0.5], [392.00, 0.5], [369.99, 0.5],
      [329.63, 1], [329.63, 1], [329.63, 1],
      [440.00, 1], [440.00, 0.5], [493.88, 0.5], [440.00, 0.5], [392.00, 0.5],
      [369.99, 1], [293.66, 1], [293.66, 1],
      [493.88, 1], [493.88, 0.5], [523.25, 0.5], [493.88, 0.5], [440.00, 0.5],
      [392.00, 1], [329.63, 1], [293.66, 0.5], [293.66, 0.5],
      [329.63, 1], [440.00, 1], [369.99, 1], [392.00, 2.2],
    ],
    // "Jingle Bells" chorus in C major
    jingle: [
      [329.63, 0.5], [329.63, 0.5], [329.63, 1],
      [329.63, 0.5], [329.63, 0.5], [329.63, 1],
      [329.63, 0.5], [392.00, 0.5], [261.63, 0.75], [293.66, 0.25], [329.63, 2],
      [349.23, 0.5], [349.23, 0.5], [349.23, 0.75], [349.23, 0.25],
      [349.23, 0.5], [329.63, 0.5], [329.63, 0.5], [329.63, 0.25], [329.63, 0.25],
      [329.63, 0.5], [293.66, 0.5], [293.66, 0.5], [329.63, 0.5], [293.66, 1], [392.00, 1],
      [329.63, 0.5], [329.63, 0.5], [329.63, 1],
      [329.63, 0.5], [329.63, 0.5], [329.63, 1],
      [329.63, 0.5], [392.00, 0.5], [261.63, 0.75], [293.66, 0.25], [329.63, 2],
      [349.23, 0.5], [349.23, 0.5], [349.23, 0.75], [349.23, 0.25],
      [349.23, 0.5], [329.63, 0.5], [329.63, 0.5], [329.63, 0.25], [329.63, 0.25],
      [392.00, 0.5], [392.00, 0.5], [349.23, 0.5], [293.66, 0.5], [261.63, 2.2],
    ],
  };

  function syncMusicUI() {
    if (musicToggleBtn) {
      musicToggleBtn.setAttribute('aria-pressed', String(isPlayingMusic));
      const label = musicToggleBtn.querySelector('.pill-label');
      if (label) label.textContent = isPlayingMusic ? 'Carol On' : 'Carol Off';
    }
    if (drawerMusicBtn) {
      drawerMusicBtn.textContent = isPlayingMusic ? 'Pause' : 'Play';
    }
  }

  function playChimeNote(freq, durationSec) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = audioCtx.createGain();
    overtoneGain.gain.setValueAtTime(0.12, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.1, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec + 0.38);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.42);
    overtone.stop(now + durationSec + 0.42);
  }

  function scheduleNextNote() {
    if (!isPlayingMusic) return;
    const melody = tracks[currentTrack] || tracks.wewish;
    const [freq, beats] = melody[noteStep % melody.length];
    const beatMs = currentTrack === 'jingle' ? 390 : 440;
    const durationMs = beats * beatMs;

    playChimeNote(freq, durationMs / 1000);
    noteStep = (noteStep + 1) % melody.length;
    musicTimerId = setTimeout(scheduleNextNote, durationMs);
  }

  async function startMusic() {
    if (isPlayingMusic) return true;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      try {
        await audioCtx.resume();
      } catch {
        return false;
      }
    }
    if (audioCtx.state !== 'running') {
      return false;
    }

    userMutedMusic = false;
    isPlayingMusic = true;
    noteStep = 0;
    syncMusicUI();
    scheduleNextNote();
    return true;
  }

  function stopMusic(manualPause = true) {
    if (manualPause) userMutedMusic = true;
    isPlayingMusic = false;
    if (musicTimerId) {
      clearTimeout(musicTimerId);
      musicTimerId = null;
    }
    syncMusicUI();
  }

  function toggleMusic() {
    if (isPlayingMusic) {
      stopMusic(true);
    } else {
      startMusic();
    }
  }

  if (musicToggleBtn) musicToggleBtn.addEventListener('click', toggleMusic);
  if (drawerMusicBtn) drawerMusicBtn.addEventListener('click', toggleMusic);

  if (carolSelect) {
    carolSelect.addEventListener('change', () => {
      currentTrack = tracks[carolSelect.value] ? carolSelect.value : 'wewish';
      noteStep = 0;
    });
  }

  function closeWelcomeOverlay() {
    if (welcomeOverlay) welcomeOverlay.classList.add('hidden');
  }

  // If opened from a shared personal greeting link, skip overlay so recipient sees their card immediately
  if (sharedTo || sharedMsg || sharedFrom) {
    closeWelcomeOverlay();
  }

  if (enterWithMusicBtn) {
    enterWithMusicBtn.addEventListener('click', async () => {
      closeWelcomeOverlay();
      await startMusic();
    });
  }

  if (enterSilentBtn) {
    enterSilentBtn.addEventListener('click', () => {
      userMutedMusic = true;
      closeWelcomeOverlay();
    });
  }

  if (reopenWelcomeBtn && welcomeOverlay) {
    reopenWelcomeBtn.addEventListener('click', () => {
      closeDrawer();
      welcomeOverlay.classList.remove('hidden');
    });
  }

  // Auto-unlock gentle background carol on first user interaction if not muted
  const unlockOnce = async () => {
    if (userMutedMusic || isPlayingMusic) return;
    const started = await startMusic();
    if (started) {
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    }
  };
  window.addEventListener('pointerdown', unlockOnce, { passive: true });
  window.addEventListener('keydown', unlockOnce, { passive: true });

  syncMusicUI();
})();
