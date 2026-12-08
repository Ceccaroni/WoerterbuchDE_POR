
export function wb_speak(text, rate) {
  try {
    if (!('speechSynthesis' in window)) return false;
    const s = window.speechSynthesis;
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'de-DE';
    u.rate = rate;
    const voices = s.getVoices() || [];
    const de = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('de') && v.localService)
            || voices.find(v => v.lang && v.lang.toLowerCase().startsWith('de'));
    if (de) u.voice = de;
    s.speak(u);
    return true;
  } catch (e) { return false; }
}
export function wb_now_ms() { return Date.now(); }
export function wb_tz_offset_min() { return new Date().getTimezoneOffset(); }
// Aufwecken des iPads: Die Seite wird wieder sichtbar.
let wbWake = false;
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    wbWake = true;
    // sofort neu zeichnen lassen, damit die Sperre gleich erscheint
    setTimeout(() => window.dispatchEvent(new Event('resize')), 0);
  }
});
window.addEventListener('pageshow', () => { wbWake = true; });
export function wb_take_wake() { const w = wbWake; wbWake = false; return w; }
