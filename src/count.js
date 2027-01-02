// Counting visits, without cookies and without knowing who anyone is. Off until CODE holds the name of a GoatCounter account that is really ours:
// for https://NAME.goatcounter.com the code is 'NAME'. Never put a name here that nobody has registered yet, because a stranger could take it and read the counts.
export const CODE = '', HOST = 'utsabpant.com', NO = 'kora-nocount';
const out = () => { try { return localStorage.getItem(NO) === '1'; } catch (e) { return false; } };
export const counting = () => !!CODE && location.hostname === HOST && !navigator.webdriver && navigator.doNotTrack !== '1' && !navigator.globalPrivacyControl && !out();
// a page: count('/himal-walk/'). Something done: count('walk manaslu', 'Set out on Manaslu', true). Only the page, its title, the site you came from and a campaign tag in the address are sent
export function urlOf(p, title, event, { referrer = '', search = '', code = CODE, rnd = Math.random().toString(36).slice(2, 8) } = {}) { const q = new URLSearchParams({ p }); if (title) q.set('t', title); if (event) q.set('e', '1'); else { if (referrer) q.set('r', referrer.split(/[?#]/)[0]); const tag = new URLSearchParams(search).get('from'); if (tag && /^[\w-]{1,30}$/.test(tag)) q.set('q', 'utm_source=' + tag); } q.set('rnd', rnd); return `https://${code}.goatcounter.com/count?${q}`; }
const seen = new Set();
export function count(p, title, event = false) { if (!counting() || event && seen.has(p)) return false; if (event) seen.add(p); new Image().src = urlOf(p, title, event, { referrer: document.referrer, search: location.search }); return true; }
// the notice and its button, wherever a page has room for them: shown only while visits are counted at all
export function notice(box, button) { if (!box) return; box.hidden = !CODE; if (!button) return; const show = () => { button.textContent = out() ? button.dataset.on : button.dataset.off; button.setAttribute('aria-pressed', out()); }; button.onclick = () => { try { if (out()) localStorage.removeItem(NO); else localStorage.setItem(NO, '1'); } catch (e) { /* private window */ } show(); }; show(); }
