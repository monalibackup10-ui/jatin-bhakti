// Background music with play/pause control.
// With no audio file configured, a gentle santoor-and-tanpura style melody
// (Raag Yaman flavour) is synthesised in the browser: no downloads needed.

export function initMusic(cfg) {
  const btn = document.getElementById('music-btn');
  let muted = false; // music is meant to be on; guests can mute it
  let playing = false;
  let engine = null;

  const setUI = () => {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    btn.classList.toggle('is-muted', muted);
    btn.classList.toggle('is-playing', playing);
  };
  const getEngine = () => (engine ||= cfg.src ? fileEngine(cfg) : synthEngine(cfg));

  async function start() {
    if (muted || playing) return;
    playing = true; // show it as on at once: a song file can take a moment to start
    setUI();
    try {
      await getEngine().play();
    } catch {
      playing = false; // blocked until the next tap
      setUI();
    }
  }
  function stop() {
    engine?.pause();
    playing = false;
    setUI();
  }

  btn?.addEventListener('click', (e) => {
    e.stopPropagation();
    // Silent (muted, or not yet allowed to play) -> turn on. Playing -> mute.
    if (playing) {
      muted = true;
      stop();
    } else {
      muted = false;
      start();
    }
  });

  // Browsers only allow sound after a guest interacts: start on the first touch/click/key.
  const firstGesture = (e) => {
    if (btn && btn.contains(e.target)) return;
    start().then(() => {
      if (playing) ['pointerdown', 'keydown', 'touchend'].forEach((t) => window.removeEventListener(t, firstGesture, true));
    });
  };
  ['pointerdown', 'keydown', 'touchend'].forEach((t) => window.addEventListener(t, firstGesture, true));

  let resumeOnShow = false;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && playing) {
      resumeOnShow = true;
      engine?.pause();
    } else if (!document.hidden && resumeOnShow && !muted) {
      resumeOnShow = false;
      engine?.play();
    }
  });
  setUI();
  return {
    start,
    get playing() {
      return playing;
    },
    get muted() {
      return muted;
    },
  };
}

function fileEngine(cfg) {
  const a = new Audio(cfg.src);
  a.loop = true;
  a.volume = cfg.volume ?? 0.5;
  a.preload = 'auto';
  return { play: () => a.play(), pause: () => a.pause() };
}

function synthEngine(cfg) {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return { play: () => Promise.reject(new Error('no audio')), pause() {} };
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0;
  const comp = ctx.createDynamicsCompressor();
  master.connect(comp).connect(ctx.destination);

  // Simple generated reverb.
  const verb = ctx.createConvolver();
  const len = ctx.sampleRate * 2.8;
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  }
  verb.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.35;
  verb.connect(wet).connect(master);
  const dry = ctx.createGain();
  dry.gain.value = 0.75;
  dry.connect(master);

  const SA = 293.66; // D4
  const hz = (semi) => SA * Math.pow(2, semi / 12);

  function pluck(freq, t, dur, vol, bright = 2400) {
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    o1.type = 'triangle';
    o2.type = 'sine';
    o1.frequency.value = freq;
    o2.frequency.value = freq * 2.01;
    f.type = 'lowpass';
    f.frequency.setValueAtTime(bright, t);
    f.frequency.exponentialRampToValueAtTime(400, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const g2 = ctx.createGain();
    g2.gain.value = 0.25;
    o1.connect(f);
    o2.connect(g2).connect(f);
    f.connect(g);
    g.connect(dry);
    g.connect(verb);
    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.05);
    o2.stop(t + dur + 0.05);
  }

  // Tanpura cycle: Pa, Sa', Sa', Sa (low).
  const tanpura = [-5, 12, 12, 0].map((s) => s - 12);
  // Melody phrases in Yaman: semitone offsets from Sa (null = rest), with beat lengths.
  const phrases = [
    [[-1, 1], [2, 1], [4, 2], [6, 1], [4, 1], [2, 2], [0, 4]],
    [[4, 1], [6, 1], [7, 2], [9, 1], [7, 1], [6, 1], [4, 1], [2, 4]],
    [[7, 1], [9, 1], [11, 1], [12, 3], [11, 1], [9, 1], [7, 4]],
    [[6, 1], [4, 1], [2, 1], [4, 1], [2, 1], [0, 1], [-1, 2], [0, 4]],
  ];
  const beat = 0.42;
  let nextT = 0;
  let tanIdx = 0;
  let tanT = 0;
  let phraseIdx = 0;
  let noteIdx = 0;
  let timer = null;

  function schedule() {
    const ahead = ctx.currentTime + 0.6;
    while (tanT < ahead) {
      pluck(hz(tanpura[tanIdx % 4]), tanT, 3.2, 0.05, 1200);
      tanT += beat * 2;
      tanIdx++;
    }
    while (nextT < ahead) {
      const ph = phrases[phraseIdx % phrases.length];
      const [semi, beats] = ph[noteIdx];
      if (semi !== null) pluck(hz(semi), nextT, Math.min(2.4, beats * beat * 2.2), 0.12);
      nextT += beats * beat;
      noteIdx++;
      if (noteIdx >= ph.length) {
        noteIdx = 0;
        phraseIdx++;
        nextT += beat * 2;
      }
    }
  }

  return {
    async play() {
      await ctx.resume();
      const now = ctx.currentTime;
      if (nextT < now) nextT = now + 0.1;
      if (tanT < now) tanT = now + 0.05;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(cfg.volume ?? 0.5, now, 0.6);
      clearInterval(timer);
      timer = setInterval(schedule, 120);
      schedule();
    },
    pause() {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setTargetAtTime(0, now, 0.15);
      clearInterval(timer);
      setTimeout(() => {
        if (!timer) ctx.suspend();
      }, 500);
      timer = null;
    },
  };
}
