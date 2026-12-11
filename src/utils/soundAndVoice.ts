import { Language } from '../types/bingo';
import { getLetterForBall } from './bingoEngine';
import { buildApiUrl } from './realtimeRoomClient';

const AM_LETTER_WORDS: Record<'B' | 'I' | 'N' | 'G' | 'O', string> = {
  B: 'ቢ',
  I: 'አይ',
  N: 'ኤን',
  G: 'ጂ',
  O: 'ኦ',
};

const AM_ONES = [
  '',
  'አንድ',
  'ሁለት',
  'ሶስት',
  'አራት',
  'አምስት',
  'ስድስት',
  'ሰባት',
  'ስምንት',
  'ዘጠኝ',
];

const AM_TENS: Record<number, string> = {
  10: 'አስር',
  20: 'ሃያ',
  30: 'ሰላሳ',
  40: 'አርባ',
  50: 'ሃምሳ',
  60: 'ስልሳ',
  70: 'ሰባ',
};

export function numberToAmharicWords(num: number): string {
  const n = Math.floor(num);
  if (n <= 0 || n > 75) return String(n);
  if (n < 10) return AM_ONES[n];
  if (n === 10) return AM_TENS[10];
  if (n < 20) return `አስራ ${AM_ONES[n - 10]}`;
  const tens = Math.floor(n / 10) * 10;
  const unit = n % 10;
  const tensWord = AM_TENS[tens] || String(tens);
  return unit === 0 ? tensWord : `${tensWord} ${AM_ONES[unit]}`;
}

export function formatBallSpeechAm(ball: number): string {
  const letter = getLetterForBall(ball);
  return `${AM_LETTER_WORDS[letter]} ${numberToAmharicWords(ball)}`;
}

class SoundManager {
  private ctx: AudioContext | null = null;
  private lastSpokenKey: string | null = null;
  private lastSpokenTime = 0;
  private sfxEnabled = true;
  private voiceEnabled = true;
  private voiceGender: 'female' | 'male' = 'female';
  private vibrationEnabled = true;
  private activeTtsAudio: HTMLAudioElement | null = null;
  private ttsAudioCache = new Map<string, string>();
  private ttsFetchInFlight = new Map<string, Promise<string | null>>();
  private ttsPlayToken = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const savedVoice = localStorage.getItem('ezi_pref_voice');
        if (savedVoice !== null) this.voiceEnabled = savedVoice === 'true';
        const savedSfx = localStorage.getItem('ezi_pref_sfx');
        if (savedSfx !== null) this.sfxEnabled = savedSfx === 'true';
        else if (savedVoice !== null) this.sfxEnabled = savedVoice === 'true';
        const savedGender = localStorage.getItem('ezi_pref_voice_gender');
        if (savedGender === 'male' || savedGender === 'female') this.voiceGender = savedGender;
        const savedVib = localStorage.getItem('ezi_pref_vibration');
        if (savedVib !== null) this.vibrationEnabled = savedVib === 'true';
      } catch {
        // ignore
      }
    }
  }

  private stopActiveSpeech() {
    this.ttsPlayToken += 1;
    if (this.activeTtsAudio) {
      try {
        this.activeTtsAudio.pause();
        this.activeTtsAudio.currentTime = 0;
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  public setVoiceEnabled(enabled: boolean) {
    this.voiceEnabled = enabled;
    if (!enabled) {
      this.stopActiveSpeech();
    }
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ezi_pref_voice', String(enabled));
      } catch {
        // ignore
      }
    }
  }

  public isVoiceEnabled(): boolean {
    return this.voiceEnabled;
  }

  public setVoiceGender(gender: 'female' | 'male') {
    this.voiceGender = gender;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ezi_pref_voice_gender', gender);
      } catch {
        // ignore
      }
    }
  }

  public getVoiceGender(): 'female' | 'male' {
    return this.voiceGender;
  }

  public setVibrationEnabled(enabled: boolean) {
    this.vibrationEnabled = enabled;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ezi_pref_vibration', String(enabled));
      } catch {
        // ignore
      }
    }
  }

  public isVibrationEnabled(): boolean {
    return this.vibrationEnabled;
  }

  public vibrate(pattern: number | number[] = 100) {
    if (!this.vibrationEnabled) return;
    if (typeof window !== 'undefined' && 'navigator' in window && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // ignore
      }
    }
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ezi_pref_sfx', String(enabled));
      } catch {
        // ignore
      }
    }
  }

  public isSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  public setAllSoundsEnabled(enabled: boolean) {
    this.setVoiceEnabled(enabled);
    this.setSfxEnabled(enabled);
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlockAudioContext() {
    const ctx = this.getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (typeof window !== 'undefined' && typeof Audio !== 'undefined' && !this.activeTtsAudio) {
      try {
        this.activeTtsAudio = new Audio();
        this.activeTtsAudio.preload = 'auto';
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        const silent = new SpeechSynthesisUtterance(' ');
        silent.volume = 0.01;
        window.speechSynthesis.speak(silent);
      } catch {
        // ignore
      }
    }
  }

  public playBallPop() {
    if (!this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.18, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch {
      // ignore audio error
    }
  }

  public playDaubClick() {
    if (!this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(660, ctx.currentTime);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } catch {
      // ignore
    }
  }

  public playClick() {
    this.playDaubClick();
  }

  public playDaub() {
    this.playDaubClick();
  }

  public playWinFanfare() {
    this.playVictoryFanfare();
  }

  public announceBall(ball: number, lang: Language = 'am') {
    this.speakBall(ball, true, lang);
  }

  public playVictoryFanfare() {
    this.vibrate([250, 100, 250, 100, 450]);
    if (!this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        const startTime = ctx.currentTime + idx * 0.12;
        osc.frequency.setValueAtTime(freq, startTime);
        gain.gain.setValueAtTime(0.22, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime);
        osc.stop(startTime + 0.35);
      });
    } catch {
      // ignore
    }
  }

  public playErrorBuzzer() {
    this.vibrate([300, 100, 300]);
    if (!this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(110, ctx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.38);
    } catch {
      // ignore
    }
  }

  public playNotificationChime() {
    this.vibrate([120, 80, 150]);
    if (!this.sfxEnabled) return;
    const ctx = this.getContext();
    if (!ctx) return;
    try {
      const freqs = [587.33, 880];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        const t = ctx.currentTime + i * 0.14;
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.25);
      });
    } catch {
      // ignore
    }
  }

  private async fetchTtsBlobUrl(text: string, ttsLang: 'am' | 'en'): Promise<string | null> {
    if (typeof window === 'undefined') return null;
    const key = `${ttsLang}:${text}`;
    const existing = this.ttsAudioCache.get(key);
    if (existing) return existing;

    const pending = this.ttsFetchInFlight.get(key);
    if (pending) return pending;

    const promise = (async () => {
      try {
        const url = buildApiUrl(
          `/api/tts?lang=${encodeURIComponent(ttsLang)}&text=${encodeURIComponent(text)}`
        );
        const res = await fetch(url);
        if (!res.ok) return null;
        const blob = await res.blob();
        if (!blob || blob.size < 100) return null;
        const objectUrl = URL.createObjectURL(blob);
        if (this.ttsAudioCache.size >= 160) {
          const oldestKey = this.ttsAudioCache.keys().next().value;
          if (oldestKey) {
            const oldUrl = this.ttsAudioCache.get(oldestKey);
            if (oldUrl) {
              try {
                URL.revokeObjectURL(oldUrl);
              } catch {}
            }
            this.ttsAudioCache.delete(oldestKey);
          }
        }
        this.ttsAudioCache.set(key, objectUrl);
        return objectUrl;
      } catch {
        return null;
      } finally {
        this.ttsFetchInFlight.delete(key);
      }
    })();

    this.ttsFetchInFlight.set(key, promise);
    return promise;
  }

  private async playTtsAudio(
    text: string,
    ttsLang: 'am' | 'en',
    rate: number
  ): Promise<boolean> {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return false;
    const token = ++this.ttsPlayToken;
    const blobUrl = await this.fetchTtsBlobUrl(text, ttsLang);
    if (!blobUrl || token !== this.ttsPlayToken || !this.voiceEnabled) {
      return Boolean(blobUrl);
    }
    try {
      if (!this.activeTtsAudio) {
        this.activeTtsAudio = new Audio();
      } else {
        this.activeTtsAudio.pause();
      }
      const genderRateAdjust = this.voiceGender === 'male' ? 0.94 : 1.03;
      const effectiveRate = Math.max(0.75, Math.min(1.65, rate * genderRateAdjust));
      this.activeTtsAudio.src = blobUrl;
      this.activeTtsAudio.playbackRate = effectiveRate;
      this.activeTtsAudio.volume = 1;
      await this.activeTtsAudio.play();
      return true;
    } catch {
      return false;
    }
  }

  private applyVoiceSettings(utterance: SpeechSynthesisUtterance, lang: Language) {
    const isAmharic = lang === 'am';
    utterance.lang = isAmharic ? 'am-ET' : 'en-US';
    const prefix = isAmharic ? 'am' : 'en';

    try {
      const voices = window.speechSynthesis.getVoices();
      const matchingLangVoices = voices.filter((v) =>
        v.lang.toLowerCase().startsWith(prefix)
      );
      const pool = matchingLangVoices.length > 0 ? matchingLangVoices : isAmharic ? [] : voices;

      if (this.voiceGender === 'male') {
        utterance.pitch = 0.85;
        const maleVoice =
          pool.find(
            (v) =>
              (v.name.toLowerCase().includes('male') ||
                v.name.toLowerCase().includes('david') ||
                v.name.toLowerCase().includes('guy') ||
                v.name.toLowerCase().includes('george')) &&
              !v.name.toLowerCase().includes('female')
          ) || pool[0];
        if (maleVoice) utterance.voice = maleVoice;
      } else {
        utterance.pitch = 1.12;
        const femaleVoice =
          pool.find(
            (v) =>
              v.name.toLowerCase().includes('female') ||
              v.name.toLowerCase().includes('zira') ||
              v.name.toLowerCase().includes('samantha') ||
              v.name.toLowerCase().includes('jenny')
          ) || pool[0];
        if (femaleVoice) utterance.voice = femaleVoice;
      }
    } catch {
      // ignore
    }
  }

  private speakFallbackBrowserVoice(
    text: string,
    lang: Language,
    rate: number,
    maxDurationMs?: number
  ) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      const voices = window.speechSynthesis.getVoices();
      if (lang === 'am') {
        const hasAmVoice = voices.some((v) => v.lang.toLowerCase().startsWith('am'));
        if (!hasAmVoice) return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = rate;
      this.applyVoiceSettings(utterance, lang);
      window.speechSynthesis.speak(utterance);
      if (maxDurationMs && maxDurationMs > 0) {
        setTimeout(() => {
          try {
            if (window.speechSynthesis.speaking) {
              window.speechSynthesis.cancel();
            }
          } catch {
            // ignore
          }
        }, maxDurationMs);
      }
    } catch {
      // ignore
    }
  }

  /**
   * Sound-only 6-second alert when 30 seconds remain before the game starts!
   * Plays a rhythmic 6-second alert chime sequence + voice announcement + vibration.
   */
  public playSixSecondCountdownAlert(lang: Language = 'am') {
    this.vibrate([200, 100, 200, 100, 350]);
    const ctx = this.getContext();
    if (ctx && this.sfxEnabled) {
      try {
        for (let sec = 0; sec < 6; sec++) {
          const baseTime = ctx.currentTime + sec * 1.0;
          const notes = sec % 2 === 0 ? [587.33, 880] : [659.25, 987.77];
          notes.forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'triangle';
            const start = baseTime + idx * 0.18;
            osc.frequency.setValueAtTime(f, start);
            gain.gain.setValueAtTime(0.2, start);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.42);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + 0.42);
          });
        }
      } catch {
        // ignore
      }
    }

    if (!this.voiceEnabled || typeof window === 'undefined') return;
    const amText = 'ማሳወቂያ! ጨዋታው ሊጀምር ሰላሳ ሰከንድ ብቻ ቀርቶታል! እባክዎ ካርቴላዎን ያስመዝግቡ።';
    const enText = 'Attention! The bingo game will start in 30 seconds! Please register your cartelas now.';

    if (lang === 'am') {
      void this.playTtsAudio(amText, 'am', 1.0).then((ok) => {
        if (!ok) this.speakFallbackBrowserVoice(amText, 'am', 0.92, 6000);
      });
    } else {
      this.speakFallbackBrowserVoice(enText, 'en', 0.95, 6000);
    }
  }

  /**
   * Sound-only announcement when the game pattern/rule is assigned by Admin.
   */
  public speakGamePatternAlert(patternTitle: string, lang: Language = 'am') {
    this.playNotificationChime();
    if (!this.voiceEnabled || typeof window === 'undefined') {
      return;
    }
    if (lang === 'am') {
      const amText = `የጨዋታው አይነት ${patternTitle} ተሰይሟል`;
      void this.playTtsAudio(amText, 'am', 1.0).then((ok) => {
        if (!ok) this.speakFallbackBrowserVoice(amText, 'am', 0.95);
      });
    } else {
      this.speakFallbackBrowserVoice(`Game pattern set to ${patternTitle}`, 'en', 0.95);
    }
  }

  public speakBall(
    ball: number,
    enabled: boolean,
    lang: Language = 'am',
    callSpeedSec = 5,
    matchKey = ''
  ) {
    const now = Date.now();
    const dedupKey = `${matchKey}:${ball}`;
    // Prevent duplicate announcements of the exact same ball in the same round!
    if (
      this.lastSpokenKey === dedupKey ||
      (this.lastSpokenKey?.endsWith(`:${ball}`) && now - this.lastSpokenTime < 3500)
    ) {
      return;
    }
    this.lastSpokenKey = dedupKey;
    this.lastSpokenTime = now;

    if (this.sfxEnabled && enabled) {
      this.playBallPop();
    }
    this.vibrate(35);
    if (!enabled || !this.voiceEnabled || typeof window === 'undefined') {
      return;
    }

    const rate = callSpeedSec <= 1 ? 1.45 : callSpeedSec <= 2 ? 1.25 : callSpeedSec <= 3 ? 1.12 : 1.0;

    if (lang === 'am') {
      const amSpeech = formatBallSpeechAm(ball);
      this.stopActiveSpeech();
      void this.playTtsAudio(amSpeech, 'am', rate).then((ok) => {
        if (!ok) {
          this.speakFallbackBrowserVoice(amSpeech, 'am', Math.min(rate, 1.1));
        }
      });
      return;
    }

    const letter = getLetterForBall(ball);
    const enSpeech = `${letter} ${ball}`;
    this.stopActiveSpeech();
    const hasEnVoice =
      'speechSynthesis' in window &&
      window.speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith('en'));
    if (hasEnVoice) {
      this.speakFallbackBrowserVoice(
        enSpeech,
        lang,
        callSpeedSec <= 1 ? 1.55 : callSpeedSec <= 2 ? 1.35 : callSpeedSec <= 3 ? 1.15 : 0.95
      );
    } else {
      void this.playTtsAudio(enSpeech, 'en', rate).then((ok) => {
        if (!ok) this.speakFallbackBrowserVoice(enSpeech, lang, 1.0);
      });
    }
  }
}

export const soundFX = new SoundManager();

if (typeof window !== 'undefined') {
  const autoUnlock = () => {
    soundFX.unlockAudioContext();
  };
  window.addEventListener('click', autoUnlock, { once: true, passive: true });
  window.addEventListener('touchstart', autoUnlock, { once: true, passive: true });
  window.addEventListener('keydown', autoUnlock, { once: true, passive: true });
}
