/**
 * Synthétiseur d'ambiance sonore minimaliste via Web Audio API.
 * Génère une nappe harmonique douce et chaleureuse sans aucun fichier audio externe.
 */

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;
  private isPlaying = false;

  public start(): void {
    if (this.isPlaying || typeof window === 'undefined') return;

    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const now = this.ctx.currentTime;

    // Gain principal avec fondu d'entrée progressif
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.055, now + 1.8);

    // Filtre passe-bas velouté pour adoucir les harmoniques
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    filter.Q.setValueAtTime(0.8, now);

    filter.connect(master);
    master.connect(this.ctx.destination);

    // Accord chaleureux en Ré majeur 9 (D3, A3, E4, F#4)
    const freqs = [146.83, 220.0, 329.63, 369.99];
    const oscs: OscillatorNode[] = [];

    freqs.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx - 1.5) * 3, now);
      oscGain.gain.setValueAtTime(idx === 0 ? 0.35 : 0.18, now);

      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start(now);
      oscs.push(osc);
    });

    // Modulation très lente de la fréquence de coupure (respiration)
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.08, now);
    lfoGain.gain.setValueAtTime(140, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);

    this.masterGain = master;
    this.oscillators = oscs;
    this.lfo = lfo;
    this.isPlaying = true;
  }

  public stop(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const gain = this.masterGain;
    const oscs = [...this.oscillators];
    const lfo = this.lfo;

    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    window.setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignorer si déjà arrêté
        }
      });
      try {
        lfo?.stop();
        lfo?.disconnect();
      } catch {
        // Ignorer si déjà arrêté
      }
      gain.disconnect();
    }, 650);

    this.oscillators = [];
    this.lfo = null;
    this.masterGain = null;
    this.isPlaying = false;
  }

  /** Petit tintement cristallin discret lors d'une interaction si le son est actif */
  public playChime(pitchMultiplier = 1): void {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33 * pitchMultiplier, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.03, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.75);
  }
}

export const ambientAudio = new AmbientSoundEngine();
