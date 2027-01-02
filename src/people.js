// What everyone but Maya says: short, and only what fits who and where they are. Nobody here is real. Nepali stays Nepali, with the English beside it on the screen.
// voice: who says it. tools/voice/record.py has a voice for each, and a person keeps theirs. The Nepali lines wait for a native speaker to check them.
const N = (say, means = '') => ({ say, means });
const PORTER = [N('Namaste.'), N('Namaste. Bistari janus.', 'Hello. Go slowly.')];
const VILLAGE = [N('Namaste.'), N('Namaste. Kaha jane?', 'Hello. Where are you going?'), N('Namaste. Sanchai hunuhunchha?', 'Hello. Are you well?'), N('Ramro sanga janus.', 'Go well.')];
const HIGH = [N('Tashi delek.'), N('Tashi delek. Bistari janus.', 'Hello. Go slowly.')];
const TREK = [N('Hi there.'), N('Hey! Namaste.'), N('Hi! How\'s it going?'), N('Namaste. Enjoy the walk.')], MORNING = N('Good morning!'), HILL = N('One step at a time, right?'), DRIVER = [N('Namaste. Ekchhin hai.', 'Hello. Just a moment.'), N('Bistari janus, hai.', 'Go slowly, okay?')];
export const VOICES = { porter: ['man1', 'man2'], she: ['woman1', 'woman2'], he: ['man2', 'man1'], trekker: ['trek1', 'trek2', 'trek3', 'trek4'], driver: ['man2'] };
// who: what they are, id: which one, so that the same person keeps the same voice. n: { high: Tibetan-speaking valleys, hour, grade: the way you are going }
export function greet(who, id, n, turn = 0) {
  const some = who === 'trekker' ? [...TREK, ...(n.hour < 10.5 ? [MORNING, MORNING] : []), ...(n.grade > .15 ? [HILL, HILL] : [])] : who === 'driver' ? DRIVER : n.high ? [...HIGH, ...(who === 'porter' ? PORTER : VILLAGE)] : who === 'porter' ? PORTER : VILLAGE;
  const v = VOICES[who]; return { ...some[(id * 5 + turn) % some.length], voice: v[id % v.length] };
}
// the tea house: the host, and a guest who calls out
const ORDER = { tea: ['Milk tea. One minute.', 'Here you go. Milk tea, sweet and hot.'], ginger: ['Ginger lemon tea. One minute.', 'Ginger, lemon and honey. Careful, it\'s hot.'], dalbhat: ['Dal bhat. Sit, sit. I\'ll bring it.', 'Dal bhat. Khanus! Tell me when you want more.'], soup: ['Garlic soup. One minute.', 'Garlic soup. Slowly, it\'s hot.'], pie: ['Apple pie. Good choice.', 'Apple pie. You don\'t have to share.'] };
export const TEA = {
  hill: { in: 'Namaste! Aunus, aunus. Come in, come in. The drum is out, and there\'s room for you.', host: 'host1' }, line: { in: 'Tashi delek! Aunus, aunus. Come in, come in. Arms are linked, and there\'s a place for you.', host: 'host2' },
  order: (id) => ORDER[id][0], serve: (id) => ORDER[id][1], busy: 'Ekchhin hai! One minute. My hands are full.', dance: 'Yes, come on, dance with us!', four: 'That\'s it, you\'ve got it!', more: 'Pheri, pheri!', moreMeans: 'Again, again!', night: 'Shubha ratri. Sleep well.', bye: 'Bistari janus. Come back and see us.',
};
export const key = (voice, t) => `${voice}|${t}`;
// everything they can say out loud: [where it comes from, voice|words]
export function peopleLines() {
  const out = new Map(), put = (id, v, t) => out.set(key(v, t), id); for (const [who, L] of [['porter', [...PORTER, ...HIGH]], ['she', [...VILLAGE, ...HIGH]], ['he', [...VILLAGE, ...HIGH]], ['trekker', [...TREK, MORNING, HILL]], ['driver', DRIVER]]) for (const v of VOICES[who]) for (const q of L) put('pass:' + who, v, q.say);
  for (const s of ['hill', 'line']) { const h = TEA[s].host; for (const t of [TEA[s].in, ...Object.values(ORDER).flat(), TEA.busy, TEA.night, TEA.bye]) put('tea:host', h, t); } for (const [v, t] of [['guest1', TEA.dance], ['guest1', TEA.four], ['guest2', TEA.more]]) put('tea:guest', v, t);
  return [...out].map(([k, id]) => [id, k]);
}
