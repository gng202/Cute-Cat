// Pure Web Audio API Pastel Christmas Music Box & Cozy "Mew Mew!" SFX Engine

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

class CozyAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private trackIndex = 0;
  private noteIndex = 0;
  private timerId: number | null = null;
  private sfxEnabled = true;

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
    return this.ctx;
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

  private playMusicBoxTone(freq: number, durationSec: number, gainPeak = 0.085, delay = 0) {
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
    shimmerGain.gain.exponentialRampToValueAtTime(gainPeak * 0.22, now + 0.008);
    shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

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
      this.playMusicBoxTone(midiToFreq(item.midi), durSec, 0.075, 0);
      if (item.harmony) {
        this.playMusicBoxTone(midiToFreq(item.harmony), durSec * 1.2, 0.038, 0.02);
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

  // Synthesize a single adorable kitten "mew" syllable with vowel formant sweep
  private synthMeowSyllable(baseFreq: number, duration: number, delay = 0, peak = 0.095) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    osc.type = 'triangle';
    harmonic.type = 'sine';

    // Sweet upward kitten inflection then gentle downward tail: "m-eee-ow~"
    osc.frequency.setValueAtTime(baseFreq * 0.92, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.48, now + duration * 0.36);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.06, now + duration * 0.78);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.88, now + duration);

    harmonic.frequency.setValueAtTime(baseFreq * 1.84, now);
    harmonic.frequency.exponentialRampToValueAtTime(baseFreq * 2.96, now + duration * 0.36);
    harmonic.frequency.exponentialRampToValueAtTime(baseFreq * 1.76, now + duration);

    // Bandpass/lowpass formant sweep gives a recognizable cute vowel quality
    filter.type = 'lowpass';
    filter.Q.setValueAtTime(4.2, now);
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + duration * 0.38);
    filter.frequency.exponentialRampToValueAtTime(950, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + duration * 0.14);
    gain.gain.setValueAtTime(peak * 0.85, now + duration * 0.58);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    harmGain.gain.setValueAtTime(0.28, now);

    osc.connect(filter);
    harmonic.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.03);
    harmonic.stop(now + duration + 0.03);
  }

  // Cute varied kitty meow for petting
  public playMeow(isMascot = false) {
    if (!this.sfxEnabled) return;
    if (isMascot) {
      this.playMewMew();
      return;
    }
    const base = 520 + Math.random() * 190;
    const dur = 0.24 + Math.random() * 0.08;
    this.synthMeowSyllable(base, dur, 0, 0.09);
  }

  // Signature adorable double "Mew~ Mew!" voice!
  public playMewMew() {
    if (!this.sfxEnabled) return;
    const base = 610 + Math.random() * 110;
    this.synthMeowSyllable(base, 0.2, 0, 0.095);
    this.synthMeowSyllable(base * 1.14, 0.24, 0.21, 0.105);
  }

  // Warm rhythmic ASMR kitty purr rumble + soft cozy shimmer
  public playPurr() {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const dur = 0.95;

    const carrier = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const master = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    carrier.type = 'sawtooth';
    carrier.frequency.setValueAtTime(54, now);
    carrier.frequency.linearRampToValueAtTime(48, now + dur);

    // Classic ~25Hz cat purr flutter
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(24, now);
    lfoGain.gain.setValueAtTime(0.055, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(195, now);

    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.075, now + 0.16);
    master.gain.setValueAtTime(0.07, now + dur * 0.65);
    master.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);
    carrier.connect(filter);
    filter.connect(master);
    master.connect(ctx.destination);

    carrier.start(now);
    lfo.start(now);
    carrier.stop(now + dur + 0.04);
    lfo.stop(now + dur + 0.04);

    // Gentle high bell warmth on top
    this.playMusicBoxTone(midiToFreq(72), 0.45, 0.03, 0.05);
  }

  // Festive sleigh-bell jingle shimmer
  public playJingle() {
    if (!this.sfxEnabled) return;
    const notes = [88, 91, 95, 96, 91];
    notes.forEach((m, i) => {
      this.playMusicBoxTone(midiToFreq(m), 0.22, 0.045, i * 0.048);
    });
  }

  // Soft sparkling bell pop for hanging tree ornaments
  public playOrnamentHang() {
    if (!this.sfxEnabled) return;
    const pool = [79, 81, 83, 84, 86, 88];
    const picked = pool[Math.floor(Math.random() * pool.length)];
    this.playMusicBoxTone(midiToFreq(picked), 0.3, 0.06, 0);
    this.playMusicBoxTone(midiToFreq(picked + 4), 0.24, 0.035, 0.055);
  }

  public playTreat() {
    if (!this.sfxEnabled) return;
    const notes = [72, 76, 79, 84];
    notes.forEach((m, i) => {
      this.playMusicBoxTone(midiToFreq(m), 0.28, 0.065, i * 0.065);
    });
  }

  public playUnwrap() {
    if (!this.sfxEnabled) return;
    const notes = [67, 72, 76, 79, 84];
    notes.forEach((m, i) => {
      this.playMusicBoxTone(midiToFreq(m), 0.4, 0.075, i * 0.055);
    });
  }

  public playTap() {
    if (!this.sfxEnabled) return;
    this.playMusicBoxTone(midiToFreq(81), 0.14, 0.04, 0);
  }

  public playEnvelopeOpen() {
    if (!this.sfxEnabled) return;
    const notes = [64, 67, 72, 76, 79, 84, 88];
    notes.forEach((m, i) => {
      this.playMusicBoxTone(midiToFreq(m), 0.5, 0.07, i * 0.06);
    });
  }
}

export const audioEngine = new CozyAudioEngine();
