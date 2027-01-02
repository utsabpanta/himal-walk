// The voices of Maya and the others: short recordings (tools/voice makes them), fetched only when they are about to be said and played through the page's own sound. No clip, no sound or a slow line: the words on the screen do the job alone.
// voice/list.json says which clips there are and how long each one is, in seconds. A clip is named after its words, so a changed line can never play an old recording.
// CAST: change it when the voices change, so that nobody hears an old one that their browser kept
const CAST = 'us1'; export const clipName = (words) => { const t = CAST + words; let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36).padStart(11, '0'); };
const LATE = 3000, GAP = .28, KEEP = 14, LOUD = 1.7;   // well above the wind on a phone's small speaker; the page's own limiter keeps it clean
export function makeVoice({ sound, base = 'voice/', on = () => true, get = (u) => fetch(u) }) {
  let list = null, turn = 0, busy = false, tag = null, timer = 0; const made = new Map();
  const names = () => (list || (list = get(base + 'list.json').then((r) => (r.ok ? r.json() : {})).catch(() => { list = null; return {}; })));
  const decode = (raw) => new Promise((yes, no) => { const p = sound.ctx.decodeAudioData(raw, yes, no); if (p && p.then) p.then(yes, no); });   // older iPhones only know the two functions
  const clip = (t) => { const k = clipName(t); if (made.has(k)) { const c = made.get(k); made.delete(k); made.set(k, c); return c; } const c = names().then((L) => (L[k] ? get(`${base}${k}.mp3`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(decode) : null)).catch(() => { made.delete(k); return null; }); made.set(k, c); while (made.size > KEEP) made.delete(made.keys().next().value); return c; };
  const can = () => on() && sound.live && !!sound.ctx, slow = () => { const c = globalThis.navigator && navigator.connection; return !!c && (c.saveData || /2g|3g/.test(c.effectiveType || '')); };
  const stop = () => { turn++; clearTimeout(timer); if (busy) sound.shush(); busy = false; tag = null; };
  return {
    stop, get busy() { return busy; }, get tag() { return tag; },
    // says these one after the other. What could not be ready in time is left out, because words that come late talk about the wrong place
    async say(texts, { as = 'line', vol = LOUD } = {}) { stop(); const all = [].concat(texts).filter(Boolean); if (!all.length || !can()) return; const me = turn; busy = true; tag = as; for (const t of all) { const wait = new Promise((f) => { timer = setTimeout(f, LATE, null); }), b = await Promise.race([clip(t), wait]); if (me !== turn) return; clearTimeout(timer); const s = b && can() ? sound.speak(b, { vol }) : 0; if (s) await new Promise((f) => { timer = setTimeout(f, (s + GAP) * 1000); }); if (me !== turn) return; } busy = false; tag = null; },
    // gets what will probably be said next, unless the line is slow or you save data
    ahead(texts) { if (can() && !slow()) for (const t of texts) if (t) clip(t); },
  };
}
