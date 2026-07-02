// Web Audio API romantic sound generator and sound effects (no external audio assets needed)

class RomanticAudioController {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isAmbientPlaying: boolean = false;
  private ambientInterval: any = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted && this.ambientInterval) {
      this.stopAmbient();
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  // Soft romantic note synthesizer
  public playNote(freq: number, duration: number = 2, type: OscillatorType = 'sine', volume: number = 0.1) {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio play error', e);
    }
  }

  // Play gentle sparkling chime
  public playChime() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playNote(freq, 1.2, 'sine', 0.08);
      }, idx * 120);
    });
  }

  // Heartbeat sound simulation
  public playHeartbeat() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      // First beat (Lub)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.frequency.setValueAtTime(60, now);
      osc1.frequency.exponentialRampToValueAtTime(30, now + 0.12);
      gain1.gain.setValueAtTime(0.15, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.15);

      // Second beat (Dub)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.frequency.setValueAtTime(75, now + 0.18);
      osc2.frequency.exponentialRampToValueAtTime(35, now + 0.3);
      gain2.gain.setValueAtTime(0.12, now + 0.18);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.33);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.18);
      osc2.stop(now + 0.33);
    } catch (e) {
      // ignore
    }
  }

  // Play envelope rustle/opening sound effect
  public playEnvelopeOpen() {
    if (this.isMuted) return;
    const notes = [329.63, 392.00, 493.88, 587.33, 659.25, 880.00];
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playNote(freq, 1.5, 'triangle', 0.06);
      }, idx * 90);
    });
  }

  // Celebration fanfare for final surprise
  public playCelebrationFanfare() {
    if (this.isMuted) return;
    const chord = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99]; // C major lush chord
    chord.forEach((freq, idx) => {
      setTimeout(() => {
        this.playNote(freq, 3.5, 'sine', 0.12);
      }, idx * 100);
    });
  }

  // Soft romantic ambient music generator (plays gentle piano/synth chords periodically)
  public startAmbient() {
    if (this.isAmbientPlaying || this.isMuted) return;
    this.isAmbientPlaying = true;

    // Romantic chord progressions in C major / A minor
    const progression = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 349.23], // Fmaj7
      [196.00, 246.94, 293.66, 392.00]  // G7
    ];

    let currentChordIndex = 0;

    const playChordStep = () => {
      if (!this.isAmbientPlaying || this.isMuted) return;
      const chord = progression[currentChordIndex];
      chord.forEach((freq, i) => {
        setTimeout(() => {
          this.playNote(freq, 4, 'sine', 0.04);
        }, i * 300);
      });
      currentChordIndex = (currentChordIndex + 1) % progression.length;
    };

    playChordStep();
    this.ambientInterval = setInterval(playChordStep, 4500);
  }

  public stopAmbient() {
    this.isAmbientPlaying = false;
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
  }
}

export const romanticAudio = new RomanticAudioController();
