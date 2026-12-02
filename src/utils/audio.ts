// Real Cat Meow & Purr AudioBuffer Engine + Soft Web Audio Christmas Music Box

interface MelodyNote {
  midi: number; // 0 = rest
  beats: number;
  harmony?: number;
}

export interface MusicTrack {
  id: string;
  nameEn: string;
  nameVi: string;
  bpm: number;
  notes: MelodyNote[];
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 'wish',
    nameEn: 'Merry Christmas Box',
    nameVi: 'Hộp Nhạc Giáng Sinh',
    bpm: 136,
    notes: [
      { midi: 67, beats: 1 },
      { midi: 72, beats: 1, harmony: 60 },
      { midi: 72, beats: 0.5 },
      { midi: 74, beats: 0.5 },
      { midi: 72, beats: 0.5 },
      { midi: 71, beats: 0.5 },
      { midi: 69, beats: 1, harmony: 57 },
      { midi: 69, beats: 1 },
      { midi: 69, beats: 1 },
      { midi: 74, beats: 1, harmony: 62 },
      { midi: 74, beats: 0.5 },
      { midi: 76, beats: 0.5 },
      { midi: 74, beats: 0.5 },
      { midi: 72, beats: 0.5 },
      { midi: 71, beats: 1, harmony: 59 },
      { midi: 67, beats: 1 },
      { midi: 67, beats: 1 },
      { midi: 76, beats: 1, harmony: 64 },
      { midi: 76, beats: 0.5 },
      { midi: 77, beats: 0.5 },
      { midi: 76, beats: 0.5 },
      { midi: 74, beats: 0.5 },
      { midi: 72, beats: 1, harmony: 60 },
      { midi: 69, beats: 1 },
      { midi: 67, beats: 0.5 },
      { midi: 67, beats: 0.5 },
      { midi: 69, beats: 1, harmony: 62 },
      { midi: 74, beats: 1, harmony: 59 },
      { midi: 71, beats: 1 },
      { midi: 72, beats: 2, harmony: 60 },
      { midi: 0, beats: 1 },
    ],
  },
  {
    id: 'jingle',
    nameEn: 'Pastel Jingle Lullaby',
    nameVi: 'Chuông Gió Tuyết Rơi',
    bpm: 144,
    notes: [
      { midi: 76, beats: 1, harmony: 60 },
      { midi: 76, beats: 1 },
      { midi: 76, beats: 2, harmony: 64 },
      { midi: 76, beats: 1, harmony: 60 },
      { midi: 76, beats: 1 },
      { midi: 76, beats: 2, harmony: 64 },
      { midi: 76, beats: 1, harmony: 60 },
      { midi: 79, beats: 1 },
      { midi: 72, beats: 1.5, harmony: 64 },
      { midi: 74, beats: 0.5 },
      { midi: 76, beats: 3, harmony: 60 },
      { midi: 0, beats: 1 },
      { midi: 77, beats: 1, harmony: 65 },
      { midi: 77, beats: 1 },
      { midi: 77, beats: 1.5, harmony: 60 },
      { midi: 77, beats: 0.5 },
      { midi: 77, beats: 1, harmony: 64 },
      { midi: 76, beats: 1 },
      { midi: 76, beats: 1.5, harmony: 60 },
      { midi: 76, beats: 0.5 },
      { midi: 79, beats: 1, harmony: 67 },
      { midi: 79, beats: 1 },
      { midi: 77, beats: 1, harmony: 62 },
      { midi: 74, beats: 1 },
      { midi: 72, beats: 3, harmony: 60 },
      { midi: 0, beats: 1 },
    ],
  },
  {
    id: 'silent',
    nameEn: 'Snowy Night Purr Box',
    nameVi: 'Đêm Tuyết Êm Đềm',
    bpm: 96,
    notes: [
      { midi: 67, beats: 1.5, harmony: 60 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1 },
      { midi: 64, beats: 3, harmony: 60 },
      { midi: 67, beats: 1.5, harmony: 60 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1 },
      { midi: 64, beats: 3, harmony: 60 },
      { midi: 74, beats: 2, harmony: 67 },
      { midi: 74, beats: 1 },
      { midi: 71, beats: 3, harmony: 62 },
      { midi: 72, beats: 2, harmony: 64 },
      { midi: 72, beats: 1 },
      { midi: 67, beats: 3, harmony: 60 },
      { midi: 69, beats: 2, harmony: 65 },
      { midi: 69, beats: 1 },
      { midi: 72, beats: 1.5, harmony: 65 },
      { midi: 71, beats: 0.5 },
      { midi: 69, beats: 1 },
      { midi: 67, beats: 1.5, harmony: 64 },
      { midi: 69, beats: 0.5 },
      { midi: 67, beats: 1 },
      { midi: 64, beats: 3, harmony: 60 },
      { midi: 0, beats: 1 },
    ],
  },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

type SampleKey = 'mewSoft' | 'mewKitten' | 'purr';

const SAMPLE_URLS: Record<SampleKey, string> = {
  mewSoft: `${import.meta.env.BASE_URL}audio/mew-soft.mp3`,
  mewKitten: `${import.meta.env.BASE_URL}audio/mew-kitten.mp3`,
  purr: `${import.meta.env.BASE_URL}audio/purr.mp3`,
};

class CozyAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private trackIndex = 0;
  private noteIndex = 0;
  private timerId: number | null = null;
  private sfxEnabled = true;
  private buffers: Partial<Record<SampleKey, AudioBuffer>> = {};
  private loadingPromise: Promise<void> | null = null;
  private activePurrSource: AudioBufferSourceNode | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    void this.preloadSamples();
    return this.ctx;
  }

  public preloadSamples(): Promise<void> {
    if (typeof window === 'undefined' || !this.ctx) return Promise.resolve();
    if (this.loadingPromise) return this.loadingPromise;

    const ctx = this.ctx;
    this.loadingPromise = Promise.all(
      (Object.keys(SAMPLE_URLS) as SampleKey[]).map(async (key) => {
        try {
          const res = await fetch(SAMPLE_URLS[key]);
          if (!res.ok) return;
          const arr = await res.arrayBuffer();
          this.buffers[key] = await ctx.decodeAudioData(arr);
        } catch {
          // Graceful synth fallback if audio sample unavailable
        }
      }),
    ).then(() => undefined);

    return this.loadingPromise;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
  }

  public getTrack(): MusicTrack {
    return MUSIC_TRACKS[this.trackIndex];
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  private playBufferSample(
    key: SampleKey,
    options: {
      playbackRate?: number;
      volume?: number;
      delay?: number;
      offset?: number;
      duration?: number;
      fadeIn?: number;
      fadeOut?: number;
    } = {},
  ): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    const buffer = this.buffers[key];
    if (!buffer) return false;

    const now = ctx.currentTime + (options.delay ?? 0);
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;
    source.playbackRate.setValueAtTime(options.playbackRate ?? 1, now);

    const vol = options.volume ?? 0.55;
    const offset = options.offset ?? 0;
    const rawDuration = options.duration ?? Math.max(0.1, (buffer.duration - offset) / (options.playbackRate ?? 1));
    const fadeIn = options.fadeIn ?? 0.015;
    const fadeOut = options.fadeOut ?? 0.08;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + fadeIn);
    gain.gain.setValueAtTime(vol, Math.max(now + fadeIn, now + rawDuration - fadeOut));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + rawDuration);

    source.connect(gain);
    gain.connect(ctx.destination);

    if (key === 'purr') {
      try {
        this.activePurrSource?.stop();
      } catch {
        // Already ended
      }
      this.activePurrSource = source;
    }

    source.start(now, offset, options.duration ? options.duration * (options.playbackRate ?? 1) : undefined);
    source.stop(now + rawDuration + 0.03);
    return true;
  }

  private playMusicBoxTone(freq: number, durationSec: number, gainPeak = 0.078, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const shimmerGain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.55, durationSec * 1.65));

    shimmerGain.gain.setValueAtTime(0.0001, now);
    shimmerGain.gain.exponentialRampToValueAtTime(gainPeak * 0.2, now + 0.008);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc1.connect(gain);
    osc2.connect(shimmerGain);
    shimmerGain.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    const stopAt = now + Math.max(0.65, durationSec * 1.75);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }

  private scheduleNextNote = () => {
    if (!this.isPlaying) return;
    const track = MUSIC_TRACKS[this.trackIndex];
    const item = track.notes[this.noteIndex];
    const beatSec = 60 / track.bpm;
    const durSec = item.beats * beatSec;

    if (item.midi > 0) {
      this.playMusicBoxTone(midiToFreq(item.midi), durSec, 0.072, 0);
      if (item.harmony) {
        this.playMusicBoxTone(midiToFreq(item.harmony), durSec * 1.2, 0.036, 0.02);
      }
    }

    this.noteIndex = (this.noteIndex + 1) % track.notes.length;
    this.timerId = window.setTimeout(this.scheduleNextNote, durSec * 1000);
  };

  public startMusic(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNextNote();
    return true;
  }

  public stopMusic() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public toggleMusic(): boolean {
    if (this.isPlaying) {
      this.stopMusic();
      return false;
    }
    return this.startMusic();
  }

  public nextTrack(): MusicTrack {
    this.trackIndex = (this.trackIndex + 1) % MUSIC_TRACKS.length;
    this.noteIndex = 0;
    if (this.isPlaying) {
      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
      }
      this.scheduleNextNote();
    }
    return this.getTrack();
  }

  // Fallback gentle synth meow while MP3 samples decode on very first click
  private synthFallbackMeow(baseFreq: number, duration: number, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq * 0.94, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.44, now + duration * 0.35);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.9, now + duration);

    filter.type = 'lowpass';
    filter.Q.setValueAtTime(4, now);
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + duration * 0.38);
    filter.frequency.exponentialRampToValueAtTime(950, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.085, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  // Real adorable single kitty meow (uses real recorded samples with playful pitch variance)
  public playMeow(isMascot = false) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (isMascot) {
      this.playMewMew();
      return;
    }

    const playNow = () => {
      const pickSoft = Math.random() > 0.42;
      const key: SampleKey = pickSoft ? 'mewSoft' : 'mewKitten';
      const rate = pickSoft ? 1.04 + Math.random() * 0.2 : 0.98 + Math.random() * 0.16;
      const ok = this.playBufferSample(key, {
        playbackRate: rate,
        volume: 0.58,
        fadeIn: 0.015,
        fadeOut: 0.09,
      });
      if (!ok) {
        this.synthFallbackMeow(580 + Math.random() * 140, 0.25);
      }
    };

    if (this.buffers.mewSoft || this.buffers.mewKitten) {
      playNow();
    } else {
      void this.preloadSamples().then(playNow);
    }
  }

  // Real adorable signature double "Mew~ Mew!" sound effect!
  public playMewMew() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const triggerDoubleMew = () => {
      const jitter = (Math.random() - 0.5) * 0.06;
      const ok1 = this.playBufferSample('mewSoft', {
        playbackRate: 1.18 + jitter,
        volume: 0.56,
        delay: 0,
        duration: 0.46,
        fadeIn: 0.015,
        fadeOut: 0.08,
      });
      const ok2 = this.playBufferSample('mewKitten', {
        playbackRate: 1.16 + jitter,
        volume: 0.52,
        delay: 0.32,
        duration: 0.62,
        fadeIn: 0.015,
        fadeOut: 0.12,
      });
      if (!ok1 && !ok2) {
        this.synthFallbackMeow(640, 0.2, 0);
        this.synthFallbackMeow(720, 0.24, 0.22);
      }
    };

    if (this.buffers.mewSoft || this.buffers.mewKitten) {
      triggerDoubleMew();
    } else {
      void this.preloadSamples().then(triggerDoubleMew);
    }
  }

  // Real warm cozy cat purring sound effect!
  public playPurr() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const triggerPurr = () => {
      const ok = this.playBufferSample('purr', {
        playbackRate: 1.0,
        volume: 0.72,
        offset: 0.35,
        duration: 2.35,
        fadeIn: 0.2,
        fadeOut: 0.48,
      });
      if (!ok) {
        this.playMusicBoxTone(midiToFreq(72), 0.45, 0.04, 0);
      }
    };

    if (this.buffers.purr) {
      triggerPurr();
    } else {
      void this.preloadSamples().then(triggerPurr);
    }
  }

  public playJingle() {
    if (!this.sfxEnabled) return;
    const notes = [88, 91, 95, 96, 91];
    notes.forEach((m, i) => {
      this.playMusicBoxTone(midiToFreq(m), 0.22, 0.042, i * 0.045);
    });
  }

  public playOrnamentHang() {
    if (!this.sfxEnabled) return;
    const pool = [79, 81, 83, 84, 86, 88];
    const picked = pool[Math.floor(Math.random() * pool.length)];
    this.playMusicBoxTone(midiToFreq(picked), 0.28, 0.055, 0);
    this.playMusicBoxTone(midiToFreq(picked + 4), 0.22, 0.032, 0.05);
  }

  public playTreat() {
    if (!this.sfxEnabled) return;
    const notes = [72, 76, 79, 84];
    notes.forEach((m, i) => {
      this.playMusicBoxTone(midiToFreq(m), 0.26, 0.06, i * 0.06);
    });
  }

  public playUnwrap() {
    if (!this.sfxEnabled) return;
    const notes = [67, 72, 76, 79, 84];
    notes.forEach((m, i) => {
      this.playMusicBoxTone(midiToFreq(m), 0.38, 0.068, i * 0.05);
    });
  }

  public playTap() {
    if (!this.sfxEnabled) return;
    this.playMusicBoxTone(midiToFreq(81), 0.12, 0.036, 0);
  }

  public playEnvelopeOpen() {
    if (!this.sfxEnabled) return;
    const notes = [64, 67, 72, 76, 79, 84, 88];
    notes.forEach((m, i) => {
      this.playMusicBoxTone(midiToFreq(m), 0.48, 0.065, i * 0.055);
    });
  }
}

export const audioEngine = new CozyAudioEngine();
