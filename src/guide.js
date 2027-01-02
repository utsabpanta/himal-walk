// Maya, the guide who walks a little ahead of you. Made up, like everyone else on the path; what Maya says about height and customs is not.
// Here is only what Maya says and when. main.js does the walking and shows the words.
// Where it comes from, read on 1 January 2027. HRA: Himalayan Rescue Association. CDC: CDC Yellow Book. NTNC: National Trust for Nature Conservation, visitor code and its leaflets on Pungyen and Serang gompas. RG: Rough Guide to Nepal, culture and etiquette.
// A number written ~500 m is an advice figure: it is rounded, not converted to the last foot.
export const SOURCES = [['Himalayan Rescue Association, on altitude illness', 'https://himalayanrescue.org/health-problems'], ['CDC Yellow Book, on high altitude', 'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html'], ['National Trust for Nature Conservation, visitor code', 'https://epermit.ntnc.org.np/application?agree=on'], ['Rough Guides, on culture and etiquette in Nepal', 'https://www.roughguides.com/nepal/culture-etiquette']];
const clockwise = 'Mani stones are carved with prayers. Pass them and every chorten with your right side to them, the way a clock turns.';
const gompa = (n) => `${n}If you go into the gompa: hat and shoes off, a quiet voice, round it clockwise, and ask before you take a photo.`;
// [id, kind, where, words]. where: a place's name, or a test on what is happening now
const ALL = [
  ['slow', 'pace', (n) => n.walked > 130, 'Bistari, bistari. Slowly, slowly. Walk so that you can still chat.'],
  ['steep', 'pace', (n) => n.grade > .2 && n.walking, 'It\'s steep here. Short steps, a steady beat, and breathe all the way out. Steady gets you up, not fast.'],
  ['down', 'pace', (n) => n.grade < -.2 && n.walking, 'Going down, take short steps and keep your knees soft. Tired legs are the ones that slip.'],
  ['rush', 'pace', (n) => n.y > 3000 && n.fast, 'This is 16 times walking pace. That\'s only for the screen. Up here in life, being in a hurry is what makes people ill.'],
  ['dark', 'pace', (n) => n.hour < 5.7 && n.walking, 'Headlamp on, and small steps till it gets light. You\'ll warm up in ten minutes.'],
  ['snow', 'pace', (n) => n.snow > .4 && n.walking, 'Snow on the path. Put your whole foot down flat, and leave some room to the person in front.'],
  ['h2500', 'height', (n) => n.y > 2500, 'From about ~2,500 m, some people feel the height. A headache comes first, often with tiredness, dizziness or feeling sick. Tell your guide, always.'],
  ['h3000', 'height', (n) => n.y > 3000, 'From here on, it matters how high you sleep. The rescue doctors in Nepal say ~300 to ~400 m more each night, and no faster.'],
  ['h3200', 'height', (n) => n.y > 3200, 'The rule that comes before any plan: never sleep higher with a headache or a sick stomach. If it gets worse, go down.'],
  ['h3500', 'height', (n) => n.y > 3500, 'Drink often, about three litres a day. Leave beer and sleeping pills alone up here. Both slow your breathing at night.'],
  ['h3750', 'height', (n) => n.y > 3750, 'If someone walks as if they\'re drunk, or can\'t catch their breath sitting still, take them down right away. Never send them alone.'],
  ['h4100', 'height', (n) => n.y > 4100, 'Fit people get ill too, because they push harder. We let the slowest one set the pace.'],
  ['h4400', 'height', (n) => n.y > 4400, 'You may wake at night after a gap in your breathing. Above ~2,700 m that happens to nearly everyone. A bad headache with it is different. Tell your guide.'],
  ['h5000', 'height', (n) => n.y > 5000, (n) => `The air has ${n.air}% of the pressure down at the sea. Ten steps, breathe, ten more. Nobody is counting.`],
  ['porter', 'custom', (n) => n.porter, 'Namaste to porters too, and give them the better side of the path. Before you book, ask who insures and clothes them.'],
  ['local', 'word', (n) => n.local, 'Palms together and namaste. It\'s hello and goodbye, and it suits everyone you meet.'],
  ['didi', 'word', (n) => n.walked > 900, 'Call an older woman didi, big sister, and an older man dai, big brother. You\'ll get a smile back.'],
  ['right', 'custom', (n) => n.walked > 1800, 'Give and take things with your right hand, or with both. That\'s the polite way here.'],
  ['bottle', 'custom', (n) => n.walked > 3000, 'Fill your own bottle and treat the water. Every plastic bottle that comes up has to be carried down.'],
  ['thanks', 'word', (n) => n.walked > 4200, 'Dhanyabad means thank you. Try it on whoever brings your tea.'],
  ['jutho', 'custom', (n) => n.walked > 6000, 'Once your lips have touched a cup or a bite of food, don\'t pass it on. People here call that jutho.'],
  ['photo', 'custom', (n) => n.walked > 8000, 'Ask before you take someone\'s picture. If the answer is no, a smile will do.'],
  ['feet', 'custom', (n) => n.walked > 10500, 'When you sit down in a lodge, don\'t point your soles at anyone, and don\'t step over people\'s legs.'],
  ['path', 'custom', (n) => n.walked > 13000, 'Stay on the path, even where it zigzags. Short cuts wash the hillside away.'],
];
const AT = {
  manaslu: [
    ['Deng', 'custom', clockwise],
    ['Bihi', 'custom', 'This valley has kept a vow since 1921. They call it shagya: no hunting, no slaughter, no harm to wild animals.'],
    ['Ghap', 'custom', 'People here call this land Kyimolung, a beyul: a hidden valley of peace.'],
    ['Namrung', 'word', 'You\'ll hear tashi delek now as well as namaste. It\'s a greeting that wishes you well.'],
    ['Lho', 'custom', gompa('')],
    ['Samagaon', 'custom', 'Manaslu is the home of Pungyen, the god who looks after these villages. Herders ask for a blessing at the gompa before they take the yaks up.'],
    ['Samagaon', 'height', 'A real group sleeps here twice. You climb a little by day and come back down to sleep. That\'s how your blood catches up.'],
    ['Dharmasala', 'height', 'These are the last beds before the pass. Whoever has a headache tonight doesn\'t go up in the morning. That counts for guides too.'],
    ['Larkya La', 'height', 'We don\'t stay long up here. Something to drink, one picture, and down the other side.'],
    ['Bimthang', 'height', (n) => `You're ~${n.fell} m below the pass. Going down is the best cure there is, and you can feel it.`],
  ],
  annapurna: [
    ['Hile', 'pace', 'After Tikhedhunga it\'s stone stairs all the way to Ulleri. Find a beat you could keep up all day.'],
    ['Ulleri', 'custom', 'Ulleri is a Magar village. The path runs right past people\'s homes, so wait to be asked before you step into a yard.'],
    ['Ghorepani', 'pace', 'Early night. We get up in the dark for Poon Hill, and it\'s cold on top while you wait for the sun.'],
    ['Chhomrong', 'custom', 'Chhomrong is a Gurung village. Machhapuchhre, the fish\'s tail, is holy to people here, so nobody climbs it.'],
    ['Dovan', 'custom', 'Between here and Himalaya stands a small temple, Pojenhyam. By custom no meat goes past it, so it\'s dal bhat for us from now on.'],
    ['Hinku Cave', 'pace', 'We don\'t rest on the next stretch. Snow slides can come right across it. In life you\'d ask at the lodge before setting out.'],
    ['Machhapuchhre Base Camp', 'height', 'Deurali to base camp is almost ~950 m in one day. A night here in between is kinder to your body.'],
    ['Annapurna Base Camp', 'custom', 'The Gurung people hold this whole ring of mountains sacred. Keep your voice down, and take everything out that you carried in.'],
  ],
  mardi: [
    ['Pothana', 'custom', 'Many of the villages in these hills are Gurung. Cover your shoulders when you walk through one. People notice, and they like it.'],
    ['Forest Camp', 'custom', 'No more villages from here, only lodges. What you carry in, you carry out again.'],
    ['Badal Danda', 'pace', 'We\'re out of the trees now. Wind and cloud come in fast on a ridge, so keep your jacket where you can reach it.'],
    ['High Camp', 'height', 'You came up fast, from the road to this bed in three days. Wake up with a headache and we stay here, or we go down.'],
    ['Upper Viewpoint', 'custom', 'That\'s Machhapuchhre, the fish\'s tail. It\'s holy to people here, and nobody has been given leave to climb it since 1957.'],
    ['Mardi Himal Base Camp', 'height', 'We look, we drink something, and we go back down. Nobody sleeps up here.'],
  ],
  everest: [
    ['Lukla', 'height', 'The plane took you straight up to ~2,850 m. Doctors say to take the first two days gently. Today is short, and most of it goes down.'],
    ['Nurning Ghat', 'custom', clockwise],
    ['Phakding', 'custom', 'In a Sherpa house the fire is holy. Never throw rubbish in it, not even a sweet wrapper.'],
    ['Monjo', 'custom', 'This is the way into Sagarmatha National Park. Keep your permit handy, and leave plants, animals and firewood be.'],
    ['Jorsale', 'pace', 'Yaks and mules cross first. Wait on firm ground until the bridge is empty.'],
    ['Namche Bazaar', 'height', 'Two nights here. Tomorrow a real group walks up for the day and comes back down to sleep. Climb high, sleep low.'],
    ['Kyangjuma', 'custom', 'The rocky peak above Khumjung is Khumbila. The god who protects this valley lives there, so nobody climbs it.'],
    ['Tengboche', 'custom', gompa('')],
    ['Pangboche', 'word', 'Everest has older names. Sherpas say Chomolungma. In Nepali it\'s Sagarmatha.'],
    ['Dingboche', 'height', 'A second stop of two nights. In season the rescue doctors give a talk on altitude at 3 pm in Pheriche, just over the hill. Go and listen.'],
    ['Thukla', 'custom', 'At the top of this climb are stones for people who died on these mountains. No music there, please, and no loud voices.'],
    ['Gorak Shep', 'height', 'Most people sleep badly here. If you feel worse lying down, or your chest feels tight, wake your guide. Don\'t wait for morning.'],
    ['Kala Patthar', 'height', 'This is as high as we go. Look for as long as you like, then drink something, and we go down.'],
  ],
};
const PEAKS = { Everest: 'Sherpas call it Chomolungma, and in Nepali it\'s Sagarmatha.', Manaslu: 'The name comes from a Sanskrit word for the mind, or the spirit.', Machhapuchhre: 'The name means fish\'s tail, and it\'s holy, so nobody climbs it.', 'Ama Dablam': 'The name means mother\'s necklace. The hanging ice is the charm on it.', Lhotse: 'The name means south peak.', Nuptse: 'The name means west peak.', Dhaulagiri: 'The name means white mountain.', 'Annapurna I': 'Annapurna is the goddess of the harvest.', 'Annapurna South': 'Annapurna is the goddess of the harvest.', Cholatse: '', Khumbila: 'The god who protects this valley lives there.' };
export const KINDS = { pace: 'Pace', height: 'Height', custom: 'Customs', word: 'Words' };
export const NAME = 'Maya';
// every line for one trek, in the order of the path
export const linesFor = (trek) => [...AT[trek].map(([at, kind, text], i, l) => ({ id: `${trek}:${at}${l.findIndex((q) => q[0] === at) < i ? '2' : ''}`, kind, at, text })), ...ALL.map(([id, kind, when, text]) => ({ id, kind, when, text }))];
export const sayOf = (l, n) => (typeof l.text === 'function' ? l.text(n) : l.text);
// the next thing worth saying, or null. n: what is happening now; heard: what Maya has said before; near: which places you have just come to
export function choose(lines, n, heard, near) { const fresh = lines.filter((l) => !heard.has(l.id)); return fresh.find((l) => l.at && near.has(l.at)) || fresh.filter((l) => l.when && l.when(n)).sort((a, b) => order(b) - order(a))[0] || null; }
const order = (l) => ({ rush: 9, dark: 8, snow: 7, steep: 6, slow: 5, down: 4, porter: 8, local: 8 }[l.id] || (l.kind === 'height' ? 3 : 1));
export const HELLO = 'Namaste, I\'m Maya. I\'ll walk just ahead of you. Tap me to ask something, or to have me keep quiet.', AGAIN = ['Namaste. Ready when you are.', 'Namaste. Good to have you back. Slowly, slowly.', 'Namaste. Boots tied? Then let\'s go.'];
export const MULES = (yak) => `${yak ? 'Yaks' : 'Mules'} coming! Up against the hill, never on the drop side, and let them all pass.`;
export const known = (n) => n in PEAKS;
export const peakLine = (n, sub) => `That's ${n}, ${sub}. ${PEAKS[n] || ''}`.trim();
// ---- answers to what you can ask ----
// n.sleep: tonight's bed, n.slept: last night's, both in metres; fmt turns metres into the visitor's words
export const ASKS = [
  ['peak', 'Which mountain is that?'],
  ['ahead', 'What\'s ahead today?'],
  ['me', 'How am I doing with the height?'],
  ['ill', 'What if I feel ill up here?'],
  ['pace', 'How fast should I go?'],
  ['manners', 'What are good manners here?'],
  ['words', 'Teach me a few words'],
];
export function answer(id, n, fmt) {
  const up = n.sleep - n.slept;
  if (id === 'ahead') return [`${n.to}, ${n.left} to go, with about ${fmt(n.climb, 50)} of climbing.`, n.note, n.next && `First comes ${n.next}.`];
  if (id === 'me') return [`You're at ${fmt(n.y)}. The air has ${n.air}% of the pressure at the sea.`, n.sleep < 2500 ? 'Tonight\'s bed is low enough that height isn\'t a worry for most people.' : up > 20 ? `Tonight you'd sleep at ${fmt(n.sleep)}, which is ${fmt(up)} higher than last night. ${n.sleep < 3000 ? 'Go gently. From ~3,000 m on, the steps between beds have to get smaller.' : up > 500 ? 'That\'s more than doctors advise in one night. A careful group would stop on the way, or add a rest day.' : up > 400 ? 'That\'s at the top of what doctors advise. Watch for a headache.' : 'That\'s within what doctors advise.'}` : `Tonight you'd sleep at ${fmt(n.sleep)}, no higher than last night. Your body likes that.`, n.sleep > 3000 ? 'Add an extra night for about every ~1,000 m.' : ''];
  if (id === 'ill') return ['Headache, and tired, dizzy or sick as well? Tell someone. Stop there, rest, and don\'t sleep any higher.', 'No better, or worse? Go down. Even ~300 m can help.', 'Walking as if drunk, confused, or out of breath at rest? That\'s an emergency. Go down at once, by day or night, and never alone.', 'If this is you, right now, close this and get help where you are.'];
  if (id === 'pace') return ['Slowly enough to talk. If you can\'t finish a sentence, take a break.', 'Set off slower than feels right, above all in the first days. Keep the same beat uphill and make your steps shorter.', `At your pace on the screen, ${n.fast ? 'you\'re going 16 times as fast as a person. Try Real pace once, to feel how long a hill is' : 'you\'re close to what a real walker does'}.`];
  if (id === 'manners') return n.manners;
  if (id === 'words') return ['Namaste: hello and goodbye, palms together.', 'Dhanyabad: thank you.', 'Bistari: slowly.', 'Didi and dai: big sister and big brother, for anyone a bit older than you.', 'Khola is a river, danda a ridge, la a pass, and himal a mountain with snow.', ...(n.high ? ['Tashi delek: a greeting in the high valleys that wishes you well.'] : [])];
  return [];
}
