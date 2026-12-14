// Background music with play/pause control.
// With no audio file configured, a soft romantic piano ballad over a warm string pad
// is synthesised in the browser: no downloads needed.

export function initMusic(cfg) {
  const btn = document.getElementById('music-btn');
  let muted = false; // music is meant to be on; guests can mute it
  let playing = false;
  let engine = null;
  let delayTimer = 0; // the first automatic start waits cfg.startDelay seconds
  let delayUsed = false;

  const setUI = () => {
    if (!btn) return;
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    btn.classList.toggle('is-muted', muted);
    btn.classList.toggle('is-playing', playing);
  };
  const getEngine = () => (engine ||= cfg.src ? fileEngine(cfg) : synthEngine(cfg));

  async function start() {
    clearTimeout(delayTimer);
    delayTimer = 0;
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
  // The automatic start after the guest's first tap. With cfg.startDelay the audio is
  // unlocked now (phones only allow sound that starts during a tap) and plays later.
  function autoStart() {
    const delay = Number(cfg.startDelay) || 0;
    if (delayTimer) return Promise.resolve(); // already waiting
    if (delayUsed || delay <= 0) return start();
    delayUsed = true;
    if (muted || playing || delayTimer) return Promise.resolve();
    Promise.resolve(getEngine().unlock?.()).catch(() => {});
    delayTimer = setTimeout(() => { delayTimer = 0; start(); }, delay * 1000);
    return Promise.resolve();
  }
  function stop() {
    clearTimeout(delayTimer);
    delayTimer = 0;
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
    autoStart().then(() => {
      if (playing || delayTimer) ['pointerdown', 'keydown', 'touchend'].forEach((t) => window.removeEventListener(t, firstGesture, true));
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
    start: autoStart,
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
  let wanted = false;
  return {
    play: () => { wanted = true; a.muted = false; return a.play(); },
    pause: () => { wanted = false; a.pause(); },
    // play silently for a moment during the guest's tap so a later play() is allowed
    unlock: () => {
      a.muted = true;
      return a.play().then(() => {
        if (!wanted) { a.pause(); a.currentTime = 0; }
        a.muted = false;
      }, () => { a.muted = false; });
    },
  };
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

  const D4 = 293.66;
  const hz = (semi) => D4 * Math.pow(2, semi / 12);

  // soft piano: a sine with a little triangle and a fading octave, quick attack, long decay
  function piano(freq, t, dur, vol) {
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(3200, t);
    f.frequency.exponentialRampToValueAtTime(900, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(vol * 0.35, t + 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const parts = [['sine', 1, 1], ['triangle', 1.002, 0.3], ['sine', 2, 0.14]];
    for (const [type, mul, amt] of parts) {
      const o = ctx.createOscillator();
      const og = ctx.createGain();
      o.type = type;
      o.frequency.value = freq * mul;
      og.gain.value = amt;
      o.connect(og).connect(f);
      o.start(t);
      o.stop(t + dur + 0.05);
    }
    f.connect(g);
    g.connect(dry);
    g.connect(verb);
  }
  // warm string pad under each chord
  function pad(semis, t, dur) {
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 850;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.022, t + dur * 0.35);
    g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.4);
    for (const semi of semis) {
      for (const det of [-4, 4]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = hz(semi - 12);
        o.detune.value = det;
        o.connect(f);
        o.start(t);
        o.stop(t + dur + 0.5);
      }
    }
    f.connect(g);
    g.connect(verb);
    g.connect(dry);
  }

  // A gentle love-song progression in D major: D, A, Bm, G (semitones from D4).
  const chords = [[0, 4, 7], [-5, -1, 2], [-3, 2, 6], [-7, -3, 2]];
  // arpeggio over eight eighth-notes: bass, then the chord rising and falling
  const arp = (c) => [c[0] - 12, c[0], c[1], c[2], c[0] + 12, c[2], c[1], c[0]];
  // eight bars of melody, [semitone, eighths]; each bar adds up to 8
  const melody = [
    [[16, 3], [14, 1], [12, 4]],
    [[11, 2], [12, 2], [14, 4]],
    [[14, 2], [16, 2], [11, 4]],
    [[12, 3], [11, 1], [7, 4]],
    [[7, 2], [9, 2], [12, 4]],
    [[11, 3], [9, 1], [7, 4]],
    [[9, 2], [11, 2], [14, 4]],
    [[12, 2], [11, 2], [12, 4]],
  ];
  const eighth = 0.36;
  const bar = eighth * 8;
  let nextT = 0; // start of the next bar to schedule
  let barIdx = 0;
  let timer = null;

  function schedule() {
    const ahead = ctx.currentTime + 1.2;
    while (nextT < ahead) {
      const c = chords[barIdx % 4];
      pad(c, nextT, bar);
      arp(c).forEach((semi, i) => piano(hz(semi - 12), nextT + i * eighth, 2.6, i === 0 ? 0.07 : 0.045));
      let t = nextT;
      for (const [semi, n] of melody[barIdx % melody.length]) {
        piano(hz(semi), t, Math.min(3.2, n * eighth + 1.4), 0.11);
        t += n * eighth;
      }
      nextT += bar;
      barIdx++;
    }
  }

  return {
    unlock: () => ctx.resume(),
    async play() {
      await ctx.resume();
      const now = ctx.currentTime;
      if (nextT < now) nextT = now + 0.1;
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
