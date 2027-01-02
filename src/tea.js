// The tea house evening as the visitor meets it: words, buttons, music and the made-up room. Knows nothing about the walk outside.
import { createTeahouse, MENU } from './teahouse.js'; import { makeMusic, slowness } from './music.js';
const $ = (s) => document.querySelector(s);
const ASK = { hill: 'The drum is out. Join in, clap along, or just watch.', line: 'Arms are linked and the line is stepping round. Join in, clap along, or just watch.', quiet: 'Nobody dances this high up. Sit down, warm your hands and have some tea.' };
const DANCE = { hill: 'Step, sink, touch, to one side and then the other. Six quick beats, and every fourth round a full turn. It is made up in the spirit of the hill dances.', line: 'Step, cross, step, stamp, all together, slowly at first and then faster. It is made up in the spirit of shyabru, the Sherpa line dance.' };
export function makeTea({ sound, still }) {
  let room = null, glOf = null, on = false, place = {}, style = 'hill', good = 0, tries = 0, held = null, sayT = 0, askT = 0; const music = makeMusic(sound);
  const say = (t, ms = 0) => { $('#teasay').textContent = t; clearTimeout(sayT); if (ms) sayT = setTimeout(() => { if (on) $('#teasay').textContent = ''; }, ms); };
  const buttons = () => { const S = room.S, q = style === 'quiet', d = S.me === 'dance', c = S.me === 'clap'; $('#tjoin').hidden = q; $('#tjoin').textContent = d ? 'Sit down' : 'Join the dance'; $('#tclap').hidden = q || d; $('#tclap').textContent = c ? 'Stop clapping' : 'Clap along'; $('#tbeat').hidden = q || !(d || c); $('#tbeat').textContent = c ? 'Clap' : style === 'hill' ? 'Clap' : 'Stamp'; $('#tnight').textContent = place.next || 'Good night'; };
  const join = (v) => { room.S.me = v ? 'dance' : 'sit'; good = tries = 0; buttons(); say(v ? DANCE[style] + ' Tap the room in time.' : ASK[style], 11000); };
  const clap = () => { room.S.me = room.S.me === 'clap' ? 'sit' : 'clap'; good = tries = 0; buttons(); say(room.S.me === 'clap' ? 'Tap the room in time with the drum.' : '', 6000); };
  // a stamp or a clap of your own: close enough to the beat and the room notices
  const beat = () => { const S = room.S; if (!on || !music.on || S.me === 'sit') return; const kind = S.me === 'clap' || style === 'hill' ? 'clap' : 'stamp', ok = music.off() < .135; music.mine(kind); tries++; if (ok) good++; if (kind === 'stamp' && !still) room.stamp(); const b = $('#tbeat'); b.classList.toggle('hit', ok); setTimeout(() => b.classList.remove('hit'), 140); if (ok && (good === 4 || good === 12 || good % 24 === 0)) say(good === 4 ? 'Four in time. They have noticed.' : good === 12 ? 'Twelve in time. Somebody shouts for more.' : `${good} in time. You could stay all evening.`, 5000); else if (!ok && tries === 6 && good < 2) say('Listen for the low thump and come down with it.', 5000); };
  const menu = (v) => { $('#teamenu').hidden = !v; $('#torder').setAttribute('aria-expanded', !!v); };
  MENU.forEach(([id, n, , line]) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.item = id; b.textContent = n; b.onclick = () => { menu(false); if (room.order(id)) { room.S.me = 'sit'; buttons(); say(`${n}, coming up.`); } else say('The host still has your last order in hand.', 4000); }; $('#teamenu').append(b); void line; });
  $('#tjoin').onclick = () => join(room.S.me !== 'dance'); $('#tclap').onclick = clap; $('#tbeat').onclick = beat; $('#torder').onclick = () => menu($('#teamenu').hidden);
  return {
    get on() { return on; }, get room() { return room; }, music, beat,
    forget() { room = null; glOf = null; on = false; },
    enter(gl, parlour, o) {
      if (!room || glOf !== gl) { room = createTeahouse(gl, parlour); glOf = gl; } place = o; style = o.style; on = true; held = null; room.open({ style, hour: o.hour, pal: o.pal, still, full: o.full }); room.S.onServe = (id) => say(MENU.find((m) => m[0] === id)[3], 9000); sound.inside(true); $('#tea').hidden = false; menu(false); $('#teaname').textContent = o.title; $('#teanote').textContent = `${o.about} The room, the people and the music are made up.`;
      if (style !== 'quiet') { room.S.dance = true; music.start(style, o.seed || 1); } buttons(); say(ASK[style]); clearTimeout(askT); if (o.brief) askT = setTimeout(() => { if (on && room.S.me === 'sit' && !room.S.ask) say(o.brief, 16000); }, style === 'quiet' ? 5000 : 9000); $(style === 'quiet' ? '#torder' : '#tjoin').focus({ preventScroll: true });
    },
    leave() { on = false; music.stop(); clearTimeout(sayT); clearTimeout(askT); sound.inside(false); $('#tea').hidden = true; menu(false); },
    frame(dt, w, h) { const b = music.step(dt), k = music.strokes(); room.step(dt, { beat: b, ...k, slow: style === 'line' ? slowness(b) : 0 }); room.draw(w, h, dt); },
    down(x, y) { held = { x, y, far: 0, t: performance.now() }; }, move(dx, dy) { if (!held) return; held.far += Math.hypot(dx, dy); room.turn(dx * .005, dy * .004); }, up() { const q = held; held = null; if (q && q.far < 8 && performance.now() - q.t < 500) { if (!$('#teamenu').hidden) menu(false); else beat(); } }, zoom(k) { room.zoom(k); },
  };
}
