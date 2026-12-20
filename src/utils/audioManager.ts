import { mediaUrl } from './mediaUrl';

export type SceneId = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export type TransitionMode = 'normal' | 'reflective-hush';

export interface TrackConfig {
  id: 'track1' | 'track2' | 'track3' | 'track4';
  src: string;
  title: string;
  startTime: number;
  loopStart: number;
  targetVolume: number;
}

export const TRACKS: Record<TrackConfig['id'], TrackConfig> = {
  track1: {
    id: 'track1',
    src: mediaUrl('audio/track1-bothering.mp3'),
    title: 'Reality Club · Am I Bothering You',
    startTime: 4.0,
    loopStart: 4.0,
    targetVolume: 0.52,
  },
  track2: {
    id: 'track2',
    src: mediaUrl('audio/track2-foursummers.mp3'),
    title: 'Reality Club · Four Summers',
    startTime: 3.8,
    loopStart: 3.8,
    targetVolume: 0.44,
  },
  track3: {
    id: 'track3',
    src: mediaUrl('audio/track3-loveepiphany.mp3'),
    title: 'Reality Club · Love Epiphany',
    startTime: 244.0,
    loopStart: 213.0,
    targetVolume: 0.58,
  },
  track4: {
    id: 'track4',
    src: mediaUrl('audio/track4-anythingyouwant.mp3'),
    title: 'Reality Club · Anything You Want',
    startTime: 0.8,
    loopStart: 0.8,
    targetVolume: 0.58,
  },
};

export interface AudioSnapshot {
  currentTrackId: TrackConfig['id'] | null;
  currentTrackTitle: string;
  isMuted: boolean;
  isPlaying: boolean;
  unlocked: boolean;
}

type Listener = (snapshot: AudioSnapshot) => void;

class AudioManager {
  private elements: Partial<Record<TrackConfig['id'], HTMLAudioElement>> = {};
  private fadeTimers: Partial<Record<TrackConfig['id'], number>> = {};
  private hushTimer: number | null = null;
  private transitionToken = 0;
  private currentTrackId: TrackConfig['id'] | null = null;
  private isMuted = false;
  private isPlaying = false;
  private unlocked = false;
  private activeScene: SceneId = 0;
  private audioCtx: AudioContext | null = null;
  private listeners = new Set<Listener>();
  private initializedTracks = new Set<TrackConfig['id']>();

  private getOrCreateAudio(id: TrackConfig['id']): HTMLAudioElement {
    const existing = this.elements[id];
    if (existing) return existing;

    const cfg = TRACKS[id];
    const audio = new Audio(cfg.src);
    audio.preload = 'auto';
    audio.volume = 0;
    audio.muted = this.isMuted;

    audio.addEventListener('ended', () => {
      if (this.currentTrackId !== id) return;
      audio.currentTime = cfg.loopStart;
      audio.play().catch(() => {});
    });

    this.elements[id] = audio;
    return audio;
  }

  private clearFade(id: TrackConfig['id']) {
    const timer = this.fadeTimers[id];
    if (timer !== undefined) {
      window.clearInterval(timer);
      delete this.fadeTimers[id];
    }
  }

  private clearHushTimer() {
    if (this.hushTimer !== null) {
      window.clearTimeout(this.hushTimer);
      this.hushTimer = null;
    }
  }

  private easeInOutCubic(t: number): number {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  private fadeVolume(
    id: TrackConfig['id'],
    to: number,
    durationMs: number,
    onDone?: () => void
  ) {
    const audio = this.elements[id];
    if (!audio) {
      onDone?.();
      return;
    }

    this.clearFade(id);
    const from = audio.volume;
    const steps = Math.max(1, Math.round(durationMs / 40));
    let step = 0;

    this.fadeTimers[id] = window.setInterval(() => {
      step += 1;
      const linear = Math.min(1, step / steps);
      const eased = this.easeInOutCubic(linear);
      const nextVol = from + (to - from) * eased;
      audio.volume = Math.max(0, Math.min(1, nextVol));

      if (step >= steps) {
        this.clearFade(id);
        onDone?.();
      }
    }, 40);
  }

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctx) return null;
      this.audioCtx = new Ctx();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  private notify() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  public getSnapshot(): AudioSnapshot {
    return {
      currentTrackId: this.currentTrackId,
      currentTrackTitle: this.currentTrackId
        ? TRACKS[this.currentTrackId].title
        : 'Musik belum mulai',
      isMuted: this.isMuted,
      isPlaying: this.isPlaying,
      unlocked: this.unlocked,
    };
  }

  public subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    fn(this.getSnapshot());
    return () => {
      this.listeners.delete(fn);
    };
  }

  public unlockAndStart(trackId: TrackConfig['id'] = 'track1') {
    this.unlocked = true;
    this.ensureAudioContext();
    (Object.keys(TRACKS) as TrackConfig['id'][]).forEach((id) => {
      this.getOrCreateAudio(id);
    });
    this.playTrack(trackId, 'normal');
  }

  public setScene(scene: SceneId) {
    this.activeScene = scene;
    if (!this.unlocked) return;

    if (scene === 1 || scene === 2) {
      this.playTrack('track1', 'normal');
    } else if (scene === 3) {
      const mode: TransitionMode =
        this.currentTrackId === 'track1' ? 'reflective-hush' : 'normal';
      this.playTrack('track2', mode);
    } else if (scene === 4) {
      this.playTrack('track2', 'normal');
    } else if (scene === 5) {
      this.playTrack('track3', 'normal');
    } else if (scene === 6) {
      this.playTrack('track4', 'normal');
    }
  }

  public playTrack(
    id: TrackConfig['id'],
    transitionMode: TransitionMode = 'normal'
  ) {
    if (this.currentTrackId === id) {
      const activeAudio = this.elements[id];
      if (activeAudio && activeAudio.paused && !this.isMuted && !this.hushTimer) {
        activeAudio.play().catch(() => {});
        this.isPlaying = true;
        this.notify();
      }
      return;
    }

    this.clearHushTimer();
    const token = ++this.transitionToken;
    const previousId = this.currentTrackId;
    this.currentTrackId = id;

    const fadeOutMs = transitionMode === 'reflective-hush' ? 3000 : 2600;
    const fadeInDelayMs = transitionMode === 'reflective-hush' ? 2000 : 0;
    const fadeInMs = transitionMode === 'reflective-hush' ? 4500 : 3400;

    if (previousId) {
      const prevAudio = this.elements[previousId];
      if (prevAudio) {
        this.fadeVolume(previousId, 0, fadeOutMs, () => {
          prevAudio.pause();
        });
      }
    }

    const cfg = TRACKS[id];
    const nextAudio = this.getOrCreateAudio(id);
    nextAudio.muted = this.isMuted;

    const startIncoming = () => {
      if (this.transitionToken !== token || this.currentTrackId !== id) return;

      const seekAndPlay = () => {
        if (this.transitionToken !== token || this.currentTrackId !== id) return;
        if (
          !this.initializedTracks.has(id) ||
          nextAudio.currentTime < cfg.startTime
        ) {
          try {
            nextAudio.currentTime = cfg.startTime;
            this.initializedTracks.add(id);
          } catch {
            // Wait for metadata if seek is rejected
          }
        }
        nextAudio.volume = 0;
        nextAudio
          .play()
          .then(() => {
            if (this.transitionToken !== token || this.currentTrackId !== id) {
              nextAudio.pause();
              return;
            }
            this.isPlaying = !this.isMuted;
            this.fadeVolume(id, this.isMuted ? 0 : cfg.targetVolume, fadeInMs);
            this.notify();
          })
          .catch(() => {
            this.isPlaying = false;
            this.notify();
          });
      };

      if (nextAudio.readyState >= 1) {
        seekAndPlay();
      } else {
        const onReady = () => {
          nextAudio.removeEventListener('loadedmetadata', onReady);
          seekAndPlay();
        };
        nextAudio.addEventListener('loadedmetadata', onReady);
        nextAudio.load();
      }
    };

    if (fadeInDelayMs > 0) {
      this.isPlaying = false;
      this.hushTimer = window.setTimeout(() => {
        this.hushTimer = null;
        startIncoming();
      }, fadeInDelayMs);
    } else {
      startIncoming();
    }

    this.notify();
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    (Object.keys(this.elements) as TrackConfig['id'][]).forEach((id) => {
      const audio = this.elements[id];
      if (!audio) return;
      audio.muted = this.isMuted;
    });

    if (this.currentTrackId) {
      const activeAudio = this.elements[this.currentTrackId];
      const cfg = TRACKS[this.currentTrackId];
      if (activeAudio) {
        if (this.isMuted) {
          this.clearFade(this.currentTrackId);
          activeAudio.volume = 0;
          this.isPlaying = false;
        } else {
          activeAudio.play().catch(() => {});
          this.fadeVolume(this.currentTrackId, cfg.targetVolume, 700);
          this.isPlaying = true;
        }
      }
    }

    this.notify();
  }

  public resetTracks() {
    this.clearHushTimer();
    this.transitionToken += 1;
    (Object.keys(this.elements) as TrackConfig['id'][]).forEach((id) => {
      const audio = this.elements[id];
      if (!audio) return;
      this.clearFade(id);
      audio.pause();
      audio.volume = 0;
    });
    this.initializedTracks.clear();
    this.currentTrackId = null;
    this.isPlaying = false;
    this.notify();
  }

  private canPlaySfx(): boolean {
    if (this.isMuted || this.activeScene === 3) return false;
    return this.ensureAudioContext() !== null;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'triangle',
    gainPeak = 0.075,
    delay = 0,
    endFreq?: number
  ) {
    if (!this.canPlaySfx() || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(40, endFreq),
        now + duration
      );
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playClick() {
    this.playTone(520, 0.075, 'triangle', 0.06, 0, 620);
  }

  public playDodge() {
    this.playTone(280, 0.14, 'sine', 0.08, 0, 560);
    this.playTone(430, 0.09, 'triangle', 0.055, 0.07, 680);
  }

  public playHeart() {
    this.playTone(587.33, 0.1, 'sine', 0.065, 0, 740);
    this.playTone(880, 0.16, 'triangle', 0.055, 0.075);
  }

  public playExpUp(step: number) {
    const base = [493.88, 622.25, 783.99][Math.max(0, Math.min(2, step - 1))];
    this.playTone(base, 0.11, 'triangle', 0.065, 0);
    this.playTone(base * 1.25, 0.19, 'sine', 0.07, 0.08);
  }

  public playUnlock() {
    this.playTone(523.25, 0.12, 'triangle', 0.07, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.07, 0.09);
    this.playTone(783.99, 0.22, 'triangle', 0.08, 0.18);
  }

  public playVictory() {
    this.playTone(523.25, 0.12, 'square', 0.035, 0);
    this.playTone(659.25, 0.12, 'square', 0.035, 0.1);
    this.playTone(783.99, 0.12, 'square', 0.035, 0.2);
    this.playTone(1046.5, 0.36, 'triangle', 0.085, 0.3);
  }

  public playBlowCandle() {
    if (!this.canPlaySfx() || !this.audioCtx) return;
    const ctx = this.audioCtx;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.42);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.46);

    this.playTone(523.25, 0.35, 'triangle', 0.065, 0.22);
    this.playTone(659.25, 0.35, 'triangle', 0.065, 0.29);
    this.playTone(783.99, 0.38, 'triangle', 0.065, 0.36);
    this.playTone(1046.5, 0.5, 'sine', 0.075, 0.43);
  }
}

export const audioManager = new AudioManager();
