/**
 * Procedural Ancient Temple Audio Engine
 * Creates authentic Indian classical ambient music & tactile sound effects:
 * - Warm Tanpura drone (Sa - Pa - Sa)
 * - Meditative Raga Bhupali melodic phrases (D# pentatonic flute swells & santoor plucks)
 * - Soft temple cavern wind/water ambience bed
 * - Ghanta (bronze bell), Shankha (conch fanfare), brass mirror ratchet, & chalice harmonic chords
 */

class TempleAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  private isMuted: boolean = false;
  private isMusicMuted: boolean = false;
  private isSfxMuted: boolean = false;
  private isAmbiencePlaying: boolean = false;

  private melodyTimer: number | null = null;
  private tanpuraOscillators: OscillatorNode[] = [];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.75, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.isMusicMuted ? 0 : 0.7, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.isSfxMuted ? 0 : 0.85, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.75, this.ctx.currentTime, 0.08);
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public toggleMusic(): boolean {
    this.isMusicMuted = !this.isMusicMuted;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(this.isMusicMuted ? 0 : 0.7, this.ctx.currentTime, 0.12);
    }
    if (!this.isMusicMuted && !this.isAmbiencePlaying) {
      this.startTempleAmbience();
    }
    return this.isMusicMuted;
  }

  public getMusicMuted(): boolean {
    return this.isMusicMuted;
  }

  public toggleSfx(): boolean {
    this.isSfxMuted = !this.isSfxMuted;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(this.isSfxMuted ? 0 : 0.85, this.ctx.currentTime, 0.06);
    }
    return this.isSfxMuted;
  }

  public getSfxMuted(): boolean {
    return this.isSfxMuted;
  }

  /**
   * Starts ambient temple Tanpura drone, soft cavern/water breath, and gentle Raga Bhupali melody
   */
  public startTempleAmbience() {
    this.initContext();
    if (!this.ctx || !this.musicGain) return;
    if (this.isAmbiencePlaying) return;

    const now = this.ctx.currentTime;

    // 1. Tanpura Drone in D# (Sa: 155.56 Hz, Pa: 233.08 Hz, High Sa: 311.13 Hz)
    const droneBus = this.ctx.createGain();
    droneBus.gain.setValueAtTime(0.001, now);
    droneBus.gain.exponentialRampToValueAtTime(0.18, now + 3.2);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(460, now);
    filter.connect(droneBus);
    droneBus.connect(this.musicGain);

    // Breathing shimmer LFO
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(0.14, now);
    lfoGain.gain.setValueAtTime(95, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const freqs: Array<{ f: number; type: OscillatorType; vol: number }> = [
      { f: 155.56, type: 'sawtooth', vol: 0.1 },
      { f: 233.08, type: 'triangle', vol: 0.14 },
      { f: 311.13, type: 'sine', vol: 0.16 },
      { f: 466.16, type: 'sine', vol: 0.06 },
    ];

    this.tanpuraOscillators = freqs.map(({ f, type, vol }) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(f, now);
      gain.gain.setValueAtTime(vol, now);
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      return osc;
    });

    // 2. Soft Subterranean Wind & Distant Water Ambience Bed
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = data[i];
    }

    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const airFilter = this.ctx.createBiquadFilter();
    airFilter.type = 'bandpass';
    airFilter.frequency.setValueAtTime(340, now);
    airFilter.Q.setValueAtTime(1.1, now);

    const airGain = this.ctx.createGain();
    airGain.gain.setValueAtTime(0.06, now);

    noiseSource.connect(airFilter);
    airFilter.connect(airGain);
    airGain.connect(this.musicGain);
    noiseSource.start();

    // 3. Meditative Raga Bhupali Pentatonic Melodic Phrases
    // Notes in D# Major Pentatonic (Sa Re Ga Pa Dha Sa): D#4, F4, G4, A#4, C5, D#5, G5
    const ragaScale = [311.13, 349.23, 392.0, 466.16, 523.25, 622.25, 783.99];
    const scheduleNextNote = () => {
      if (this.ctx && this.musicGain && !this.isMuted && !this.isMusicMuted) {
        const freq = ragaScale[Math.floor(Math.random() * ragaScale.length)];
        const isPluck = Math.random() > 0.45;
        if (isPluck) {
          this.playSantoorNote(freq);
        } else {
          this.playBansuriSwell(freq * 0.5);
        }
      }
      const nextDelay = 2400 + Math.random() * 2600;
      this.melodyTimer = window.setTimeout(scheduleNextNote, nextDelay);
    };

    this.melodyTimer = window.setTimeout(scheduleNextNote, 1400);
    this.isAmbiencePlaying = true;
  }

  private playSantoorNote(freq: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const oscOctave = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    oscOctave.type = 'sine';
    oscOctave.frequency.setValueAtTime(freq * 2, now);

    const octGain = this.ctx.createGain();
    octGain.gain.setValueAtTime(0.25, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    osc.connect(gain);
    oscOctave.connect(octGain);
    octGain.connect(gain);
    gain.connect(this.musicGain);

    osc.start(now);
    oscOctave.start(now);
    osc.stop(now + 2.7);
    oscOctave.stop(now + 2.7);
  }

  private playBansuriSwell(freq: number) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.985, now);
    osc.frequency.linearRampToValueAtTime(freq, now + 0.5);

    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 1.1);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

    osc.connect(gain);
    gain.connect(this.musicGain);

    osc.start(now);
    osc.stop(now + 3.5);
  }

  /**
   * Resonant Temple Bronze Bell (Ghanta)
   */
  public playTempleBell(pitchMultiplier = 1.0) {
    if (this.isMuted || this.isSfxMuted) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const baseFreq = 440 * pitchMultiplier;
    const partials = [1, 2.01, 3.02, 4.2, 5.4];

    partials.forEach((mult, index) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * mult, now);

      const amp = 0.24 / (index + 1);
      gain.gain.setValueAtTime(amp, now);
      const decayTime = Math.max(0.8, 3.2 - index * 0.5);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decayTime);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(now);
      osc.stop(now + decayTime + 0.1);
    });
  }

  /**
   * Sacred Conch Shell (Shankha) & Celestial Chimes for Chamber Completion
   */
  public playShankhaFanfare() {
    if (this.isMuted || this.isSfxMuted) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(311.13, now + 0.45);
    osc.frequency.linearRampToValueAtTime(329.63, now + 1.8);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(640, now);
    filter.Q.setValueAtTime(3.8, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.28);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 2.5);

    setTimeout(() => this.playTempleBell(1.5), 350);
    setTimeout(() => this.playTempleBell(2.0), 750);
  }

  /**
   * Lotus Chalice Awakened Harmonic Chord
   */
  public playReceptorIgnite(color: string = 'gold') {
    if (this.isMuted || this.isSfxMuted) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const baseMap: Record<string, number> = {
      gold: 466.16,
      crimson: 392.0,
      sapphire: 523.25,
      emerald: 587.33,
      white: 622.25,
    };
    const root = baseMap[color] || 466.16;

    [root, root * 1.25, root * 1.5].forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.06);

      gain.gain.setValueAtTime(0.001, now + idx * 0.06);
      gain.gain.linearRampToValueAtTime(0.14, now + idx * 0.06 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 1.1);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(now + idx * 0.06);
      osc.stop(now + idx * 0.06 + 1.2);
    });
  }

  /**
   * Chamber Transition Ethereal Portal Whoosh & Chime
   */
  public playChamberTransition() {
    if (this.isMuted || this.isSfxMuted) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    [311.13, 466.16, 622.25].forEach((freq, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);

      gain.gain.setValueAtTime(0.001, now + i * 0.09);
      gain.gain.linearRampToValueAtTime(0.1, now + i * 0.09 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.9);

      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.95);
    });
  }

  /**
   * Tactile Brass Gear Mirror Turn Click
   */
  public playMirrorRotate() {
    if (this.isMuted || this.isSfxMuted) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const click = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const clickGain = this.ctx.createGain();

    // Stone slide low thud
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.05);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    // Brass gear metallic tick
    click.type = 'sine';
    click.frequency.setValueAtTime(1240, now);
    clickGain.gain.setValueAtTime(0.035, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

    osc.connect(gain);
    click.connect(clickGain);
    gain.connect(this.sfxGain);
    clickGain.connect(this.sfxGain);

    osc.start(now);
    click.start(now);
    osc.stop(now + 0.07);
    click.stop(now + 0.03);
  }

  /**
   * Kiran Spirit Guide Celestial Voice Chime
   */
  public playSpiritVoice() {
    if (this.isMuted || this.isSfxMuted) return;
    this.initContext();
    if (!this.ctx || !this.sfxGain) return;

    const now = this.ctx.currentTime;
    [622.25, 783.99, 932.33, 1244.51].forEach((f, i) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + i * 0.07);

      gain.gain.setValueAtTime(0.001, now + i * 0.07);
      gain.gain.linearRampToValueAtTime(0.1, now + i * 0.07 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.4);

      osc.connect(gain);
      gain.connect(this.sfxGain!);

      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.45);
    });
  }
}

export const templeAudio = new TempleAudioEngine();
