// Web Audio API Music Box synthesizer playing a soothing baby lullaby
class BabyMusicBox {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.noteTimer = null;
    this.melodyIndex = 0;
    this.userMuted = false;
    this.listeners = new Set();
    
    // Notes for Twinkle Twinkle / Nursery melody (frequency in Hz)
    // C4, D4, E4, F4, G4, A4, B4, C5
    this.notes = {
      C4: 261.63,
      D4: 293.66,
      E4: 329.63,
      F4: 349.23,
      G4: 392.00,
      A4: 440.00,
      B4: 493.88,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      REST: 0
    };

    // Melody sequence: [note, duration_beats]
    this.melody = [
      ['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2],
      ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 2],
      ['G4', 1], ['G4', 1], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 2],
      ['G4', 1], ['G4', 1], ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 2],
      ['C4', 1], ['C4', 1], ['G4', 1], ['G4', 1], ['A4', 1], ['A4', 1], ['G4', 2],
      ['F4', 1], ['F4', 1], ['E4', 1], ['E4', 1], ['D4', 1], ['D4', 1], ['C4', 3],
      ['REST', 1]
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playNote(freq) {
    if (!this.ctx || freq <= 0) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Celesta / music box bell timbre (sine + harmonics)
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    // Envelope: quick attack, sparkling sustain, gentle bell decay
    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.6);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.7);
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((listener) => listener(this.isPlaying));
  }

  start() {
    this.userMuted = false;
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.melodyIndex = 0;
    this.notify();
    this.scheduleNext();
  }

  scheduleNext() {
    if (!this.isPlaying) return;

    const [noteName, beats] = this.melody[this.melodyIndex];
    const freq = this.notes[noteName] || 0;
    
    if (freq > 0) {
      this.playNote(freq);
    }

    this.melodyIndex = (this.melodyIndex + 1) % this.melody.length;
    const beatTimeMs = 520 * beats;

    this.noteTimer = setTimeout(() => {
      this.scheduleNext();
    }, beatTimeMs);
  }

  stop() {
    this.isPlaying = false;
    if (this.noteTimer) {
      clearTimeout(this.noteTimer);
      this.noteTimer = null;
    }
    this.notify();
  }

  toggle() {
    if (this.isPlaying) {
      this.userMuted = true;
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }
}

export const babyMusic = new BabyMusicBox();
