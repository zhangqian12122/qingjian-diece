export const SOUND_PATTERNS = {
  select:[[440,.035,"sine",.035]],
  craft:[[360,.05,"triangle",.045],[560,.08,"triangle",.04]],
  success:[[520,.06,"sine",.05],[680,.07,"sine",.045],[840,.12,"sine",.04]],
  story:[[392,.11,"triangle",.035],[523,.14,"triangle",.035],[659,.2,"triangle",.03]],
  warning:[[180,.11,"sawtooth",.045],[145,.14,"sawtooth",.04]],
  pack:[[520,.05,"square",.025],[660,.05,"square",.022],[780,.08,"square",.02]],
  defeat:[[220,.12,"triangle",.04],[174,.18,"triangle",.035]]
};

export class SoundEngine {
  constructor(enabled=true) { this.enabled = enabled; this.context = null; }
  setEnabled(enabled) { this.enabled = Boolean(enabled); }
  play(name) {
    if (!this.enabled || !SOUND_PATTERNS[name] || typeof window === "undefined") return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    try {
      this.context ||= new AudioContext();
      if (this.context.state === "suspended") this.context.resume();
      let start = this.context.currentTime;
      for (const [frequency,duration,type,volume] of SOUND_PATTERNS[name]) {
        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();
        oscillator.type = type; oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001,start);
        gain.gain.exponentialRampToValueAtTime(volume,start+.012);
        gain.gain.exponentialRampToValueAtTime(0.0001,start+duration);
        oscillator.connect(gain); gain.connect(this.context.destination);
        oscillator.start(start); oscillator.stop(start+duration+.02);
        start += duration * .72;
      }
    } catch { /* audio is optional on restricted webviews */ }
  }
}
