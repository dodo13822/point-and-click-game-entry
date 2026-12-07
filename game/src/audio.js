// Sounds: every sound is a WebAudio oscillator, made on the spot. No sound
// files, no network. The context is created on the first user gesture, so a
// headless screenshot run stays silent and never throws.
export class SoundBoard {
  constructor() {
    this.context = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.context) return this.context;
    try {
      const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      this.context = new AudioContextClass();
    } catch {
      this.context = null;
    }
    return this.context;
  }

  playTone(frequency, startAt, duration, type, volume) {
    const context = this.ensureContext();
    if (!context || this.muted) return;
    try {
      if (context.state === 'suspended') void context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, context.currentTime + startAt);
      gain.gain.setValueAtTime(0.0001, context.currentTime + startAt);
      gain.gain.exponentialRampToValueAtTime(
        volume,
        context.currentTime + startAt + 0.02,
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        context.currentTime + startAt + duration,
      );
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(context.currentTime + startAt);
      oscillator.stop(context.currentTime + startAt + duration + 0.05);
    } catch {
      // Sound is garnish; a failure here must never break the game.
    }
  }

  playSweep(fromFrequency, toFrequency, duration, type, volume) {
    const context = this.ensureContext();
    if (!context || this.muted) return;
    try {
      if (context.state === 'suspended') void context.resume();
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(fromFrequency, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        toFrequency,
        context.currentTime + duration,
      );
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + duration + 0.05);
    } catch {
      // Sound is garnish; a failure here must never break the game.
    }
  }

  blip() {
    this.playTone(660, 0, 0.08, 'square', 0.05);
  }

  chime() {
    this.playTone(523, 0, 0.25, 'sine', 0.08);
    this.playTone(784, 0.12, 0.35, 'sine', 0.08);
  }

  ignite() {
    this.playSweep(180, 900, 0.5, 'sawtooth', 0.06);
    this.playTone(392, 0.35, 0.4, 'sine', 0.07);
  }

  winArpeggio() {
    const notes = [523, 659, 784, 1047];
    notes.forEach((frequency, index) => {
      this.playTone(frequency, index * 0.14, 0.4, 'sine', 0.08);
    });
  }
}
