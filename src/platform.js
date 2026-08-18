const SAVE_KEY = "beacon-stack-save-v1";

export class PlatformBridge {
  constructor() {
    this.muted = false;
  }

  load() {
    try {
      return JSON.parse(localStorage.getItem(SAVE_KEY)) || { best: 0, games: 0 };
    } catch {
      return { best: 0, games: 0 };
    }
  }

  save(data) {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(data)); } catch { /* incognito-safe */ }
  }

  event(name, payload = {}) {
    console.info(`[game-event] ${name}`, payload);
    // Minigame adapter: MiniGameSDK.onGameEvent(name, JSON.stringify(payload))
  }

  async showRewardedAd() {
    this.event("rewarded_ad_requested");
    await new Promise(resolve => setTimeout(resolve, 650));
    this.event("rewarded_ad_completed");
    return true;
  }

  vibrate(pattern = 12) {
    if (navigator.vibrate) navigator.vibrate(pattern);
  }
}
