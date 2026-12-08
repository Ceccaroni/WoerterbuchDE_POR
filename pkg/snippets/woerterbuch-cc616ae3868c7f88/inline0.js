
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
