// Maya, the guide who walks a little ahead of you. Made up, like everyone else on the path; what Maya says about height and customs is not.
// Here is only what Maya says and when. main.js does the walking and shows the words, voice.js says them out loud.
// Maya talks like a friend on the trail: one thought at a time, short, now and then a question you can answer, and no lectures. The facts come from these pages, read on 1 and 2 January 2027:
// HRA: Himalayan Rescue Association, health problems (headache first, unsteady walking, and fluid in the lungs: a nagging cough or out of breath on slight exertion, also without a headache) and altitude (300 to 400 m a night above 3,000 m).
// CDC: CDC Yellow Book (an extra night for every 1,000 m, alcohol and sleeping pills, gaps in the breathing above 2,700 m, the first two days gently). NTNC: National Trust for Nature Conservation, visitor code and its leaflets on Pungyen and Serang gompas. RG: Rough Guide to Nepal, culture and etiquette.
// KP: Kathmandu Post: Sagarmatha first in print in 1938 (A peak of many names, 12 June 2025), and the Three Sisters' guide training, over 2,500 women (29 December 2025). Doko and namlo: Wikipedia, Doko (basket). The temple below ABC, Pojenhyam or Baraha, and its custom about meat: trekking guides, and Bernbaum, Sacred Mountains of the World. Annapurna, full of food: Wikipedia, Annapurna (goddess).
// Rara: the parks department's leaflet (walking hours, no soap or trash, the two villages that moved), FAO on Jumla's marsi rice, Kathmandu Post on red pandas near Bulbule (16 January 2016) and on Jumla's apple growers (9 September 2026). Phoksundo: Rubin Museum (Bon people go round holy places counterclockwise), Nepali Times, Bon voyage, 15 August 2019 (the lake is holy), and the parks department's snow leopard count (2023).
// A number written ~500 m is an advice figure: it is rounded, not converted to the last foot.
export const SOURCES = [['Himalayan Rescue Association, on altitude illness', 'https://himalayanrescue.org/health-problems'], ['Himalayan Rescue Association, on how fast to go up', 'https://himalayanrescue.org/altitude'], ['CDC Yellow Book, on high altitude', 'https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html'], ['National Trust for Nature Conservation, visitor code', 'https://epermit.ntnc.org.np/application?agree=on'], ['Rough Guides, on culture and etiquette in Nepal', 'https://www.roughguides.com/nepal/culture-etiquette'], ['Kathmandu Post, on the Three Sisters who train women as guides', 'https://kathmandupost.com/art-culture/2025/12/29/women-cannot-trek-the-myth-three-sisters-set-out-to-break'], ['Kathmandu Post, on the names of Everest', 'https://kathmandupost.com/columns/2025/06/12/a-peak-of-many-names'], ['Rubin Museum, on walking round holy places', 'https://rubinmuseum.org/projecthimalayanart/glossary/circumambulation/'], ['Nepali Times, on Bon at Phoksundo', 'https://nepalitimes.com/bon-voyage'], ['FAO, on the red rice of Jumla', 'https://www.fao.org/mountain-partnership/projects/mountain-partnership-products-initiative/jumla-marshy-rice/en']];
// A line: [id, kind, when, words, more]. when: a test on what is happening now. more.say: what the voice says when the words hold figures that change as you walk ('' for nothing). more.ask: short answers you can tap, each [button, what Maya says then, more again]; more.set is what Maya remembers about you.
const clockwise = 'Those carved stones are prayers. Keep them on your right, the way a clock turns. Chortens too.';
const gompa = ['Going into the gompa? Hat and shoes off, and a quiet voice.', 'Walk around a gompa clockwise, and ask before you take a photo.'];
const SETTLE = { ask: [['It settles', 'Good, that\'s just the hill. Off we go, slower.'], ['Not really', 'That one\'s serious. Up high in real life, we\'d go down now, together.']] };
const ALL = [
  // how to walk
  ['slow', 'pace', (n) => n.walked > 130, 'Bistari, bistari. Slowly, slowly. Can you still talk while you walk?', { ask: [['Easily', 'Good. That\'s the pace. Hold on to it.'], ['Just about', 'Then we\'re too quick. Slow down until you can chat.']] }],
  ['steep', 'pace', (n) => n.grade > .2 && n.walking, 'Steep part. Short steps, and breathe all the way out. Steady gets you up, not fast.'],
  ['puff', 'pace', (n) => n.grade > .2 && n.walking && n.walked > 1400, 'Breathing okay?', { ask: [['I\'m fine', 'Show-off. Keep that same beat to the top.'], ['I\'m puffing', 'Then we stop. Does it settle when you stand still?', SETTLE]] }],
  ['down', 'pace', (n) => n.grade < -.2 && n.walking, 'Down is where tired legs slip. Short steps, soft knees.'],
  ['knees', 'pace', (n) => n.grade < -.2 && n.walking && n.walked > 7000, 'Knees complaining yet?', { ask: [['A little', 'Zigzag a little, and lean on your poles if you have some.'], ['Not yet', 'Lucky knees. Be nice to them, there\'s a long way to go.']] }],
  ['rush', 'pace', (n) => n.y > 3000 && n.fast, 'This is 16 times walking pace. Fun on a screen. In real life, hurrying up here makes people sick.'],
  ['dark', 'pace', (n) => n.hour < 5.7 && n.walking, 'Headlamp on, and small steps until it gets light.'],
  ['snow', 'pace', (n) => n.snow > .4 && n.walking, 'Snow on the path. Flat feet, whole foot down, and leave the one in front some room.'],
  ['blister', 'pace', (n) => n.walked > 9000, 'Any hot spot on your foot? Tape it now, not tonight.'],
  // height
  ['h2500', 'height', (n) => n.y > 2500, 'We\'re past ~2,500 m. Some people start to feel it here. How\'s your head?', { ask: [['Clear', 'Good. If that changes, tell your guide. Even if it\'s small.'], ['A little achy', 'In real life you\'d tell your guide right now, and we\'d stop here.']] }],
  ['h2600', 'height', (n) => n.y > 2600, 'It starts with a headache. Then tired, dizzy, or sick. Tell your guide, always.'],
  ['h3000', 'height', (n) => n.y > 3000, 'From here it matters how high you sleep. ~300 to ~400 m more a night, and no faster. That\'s the rescue doctors\' rule.'],
  ['h3100', 'height', (n) => n.y > 3100, 'Every ~1,000 m or so, we\'d take an extra night. That\'s not lazy. Blood takes time.'],
  ['h3200', 'height', (n) => n.y > 3200, 'One rule beats every plan. Headache or sick stomach? Don\'t sleep any higher. Worse? Go down.'],
  ['h3400', 'height', (n) => n.y > 3400, 'A cough, or far more out of breath than the others on an easy slope? Stop, tell your guide, go down.', { ask: [['Why a cough?', 'It can be the first sign of fluid in the lungs. It can come without any headache.'], ['Got it', 'Good. Watch the others too, not just yourself.']] }],
  ['h3500', 'height', (n) => n.y > 3500, 'Thirsty? Drink anyway. About three liters a day up here.'],
  ['h3600', 'height', (n) => n.y > 3600, 'No beer and no sleeping pills up here. Both slow your breathing at night.'],
  ['h3750', 'height', (n) => n.y > 3750, 'Someone walks as if they\'re drunk, or can\'t catch their breath sitting still? Take them down right away. Never alone.'],
  ['h4000', 'height', (n) => n.y > 4000, 'Be honest. How do you feel?', { ask: [['Good', 'Good. Say it again in an hour and I\'ll believe it.'], ['Not great', 'Thank you for telling me. In real life we\'d stop, and not sleep any higher.']] }],
  ['h4100', 'height', (n) => n.y > 4100, 'Fit people get sick too, because they push harder. So the slowest sets our pace. Who\'s that?', { ask: [['That\'s me', 'Then you\'re the boss today. Lead on.'], ['Not me', 'Then you walk at the back, and bring the jokes.']] }],
  ['h4400', 'height', (n) => n.y > 4400, 'You may wake at night after a gap in your breathing. Above ~2,700 m nearly everyone does.'],
  ['h4450', 'height', (n) => n.y > 4450, 'A bad headache in the night is different. Wake your guide. That\'s what we\'re for.'],
  ['h4800', 'height', (n) => n.y > 4800, 'Still with me?', { ask: [['Yes', 'Good. Small steps. The view isn\'t going anywhere.'], ['Barely', 'Then we sit. If sitting doesn\'t bring your breath back, we go down.']] }],
  ['h5000', 'height', (n) => n.y > 5000, (n) => `The air has ${n.air}% of the pressure down at the sea. Ten steps, breathe, ten more.`, { say: 'The air\'s thin now. Ten steps, breathe, ten more. Nobody\'s counting.' }],
  // customs and words
  ['porter', 'custom', (n) => n.porter, 'That basket\'s a doko, and the head strap is a namlo. Namaste to porters too.'],
  ['porter2', 'custom', (n) => n.porter && n.walked > 2000, 'When a porter comes, step to the hill side and let them pass. They have the load. We have the time.'],
  ['porter3', 'custom', (n) => n.porter && n.walked > 5600, 'Before you book a trek, ask who insures the porters, and who gives them warm clothes.'],
  ['women', 'custom', (n) => n.walked > 7200, 'Some guides and porters here are women. The Three Sisters in Pokhara have trained more than 2,500 as guides.'],
  ['local', 'word', (n) => n.local, 'Palms together, and namaste. Hello and goodbye, for everyone. Try it?', { ask: [['Namaste', 'There you go. Half your Nepali is done.'], ['I\'m shy', 'A nod is fine too. Nobody\'s grading you.']] }],
  ['didi', 'word', (n) => n.walked > 900, 'An older woman is didi, big sister. An older man is dai, big brother. Now you have a big family.'],
  ['right', 'custom', (n) => n.walked > 1800, 'Give and take things with your right hand, or both. That\'s the polite way here.'],
  ['bottle', 'custom', (n) => n.walked > 3000, 'Fill your own bottle and treat the water. Every plastic one up here has to be carried down again.'],
  ['thanks', 'word', (n) => n.walked > 4200, 'Thank you is dhanyabad. Want to try?', { ask: [['Dhanyabad', 'Perfect. Save one for whoever brings your tea.'], ['Dhanya what?', 'Dhanyabad. Say it slowly. Bistari, remember?']] }],
  ['jutho', 'custom', (n) => n.walked > 6000, 'Once your lips touch a cup, it\'s yours. Don\'t pass it on. People here call that jutho.'],
  ['photo', 'custom', (n) => n.walked > 8000, 'Ask before you take someone\'s picture. If it\'s no, put it away and smile.'],
  ['feet', 'custom', (n) => n.walked > 10500, 'When you sit down inside, don\'t point your soles at anyone. And don\'t step over people\'s legs.'],
  ['path', 'custom', (n) => n.walked > 13000, 'See that shortcut? Tempting. But stay on the path. Shortcuts wash the hillside away.'],
  // about you, and about where we are. Nothing here has to be learnt
  ['first', 'chat', (n) => n.walked > 380, 'So, is this your first time in Nepal?', { ask: [['First time', 'Then welcome. I\'ll teach you a few words as we go.', { set: { first: true } }], ['I\'ve been before', 'Ah, welcome back. Then you can correct me.', { set: { first: false } }]] }],
  ['plan', 'chat', (n) => n.walked > 1500, 'Tell me, are you dreaming, or planning a real trek?', { ask: [['Planning one', 'Good. Then ask me anything. That\'s what I\'m here for.', { set: { plan: true } }], ['Just dreaming', 'Dreaming\'s fine. No blisters.', { set: { plan: false } }]] }],
  ['tea', 'chat', (n) => n.walked > 2600, 'Tea or coffee, when we stop?', { ask: [['Tea', 'Milk tea then, sweet and hot. Walk faster. No, don\'t.', { set: { tea: 'tea' } }], ['Coffee', 'Coffee it is. I won\'t tell the tea.', { set: { tea: 'coffee' } }]] }],
  ['boots', 'chat', (n) => n.you.plan && n.walked > 3500, 'For your real trek: break in your boots at home. Not here.'],
  ['insure', 'chat', (n) => n.you.plan && n.y > 2800, 'For your real trek, check that your insurance covers a helicopter, and how high up.'],
  ['doctor', 'chat', (n) => n.you.plan && n.walked > 12000, 'Before your real trek, see a doctor about the altitude. Bring all your questions.'],
  ['words', 'chat', (n) => n.you.first && n.walked > 5400 && n.heard.has('thanks') && n.heard.has('didi'), 'Bistari, dhanyabad, didi, dai. Four words already. Not bad for a first time.'],
  ['again', 'chat', (n) => n.you.first === false && n.walked > 5400, 'You\'ve been here before. Does it look right to you?', { ask: [['Pretty much', 'Good. The real one smells better.'], ['Not quite', 'That\'s fair. A screen\'s a small window for big hills.']] }],
  ['tea2', 'chat', (n) => n.you.tea === 'tea' && n.walked > 6800, 'Still thinking about that tea? Me too.'],
  ['coffee2', 'chat', (n) => n.you.tea === 'coffee' && n.walked > 6800, 'Still thinking about that coffee? I can tell by your walk.'],
  ['bridge', 'chat', (n) => n.span && n.walking, 'It\'s allowed to wobble. Look ahead, not at your boots.'],
  ['river', 'chat', (n) => n.river < 30 && n.walked > 500, 'Hear the river? Let it do the talking for a while.'],
  ['wood', 'chat', (n) => n.wood && n.walked > 1000, 'Nice and cool under the trees. Smell that? Wet leaves. You\'ll have to trust me on that one.'],
  ['trees', 'chat', (n) => n.y > 4050 && !n.wood, 'No more trees. From here it\'s grass, stones and wind.'],
  ['dawn', 'chat', (n) => n.hour > 5.6 && n.hour < 6.9 && n.y > 2300, 'Look up. The tops get the sun first. We get it with breakfast.'],
  ['cold', 'chat', (n) => n.y > 2800 && n.hour > 6.9 && n.hour < 8.6 && n.walking, 'Start a little chilly and you\'ll be fine soon. Start warm, and you\'ll stop to undress.'],
  ['sun', 'chat', (n) => n.y > 3300 && n.hour > 9 && n.hour < 15, 'Cold air, strong sun. Hat on, sunglasses, and sunscreen on your nose.'],
  ['late', 'chat', (n) => n.hour > 16.6 && n.walked > 2000, 'It\'s getting dark. This is when a warm kitchen starts to sound good.'],
  ['back', 'chat', (n) => n.walked > 2200, 'Look behind you now and then. You\'ll be surprised how far that is.'],
  ['hush', 'chat', (n) => n.walked > 3800, 'I\'ll be quiet for a while. Nice, right?'],
  ['flat', 'chat', (n) => Math.abs(n.grade) < .03 && n.walking && n.walked > 4800, 'A flat part! Enjoy it. They don\'t last.'],
  ['song', 'chat', (n) => n.walked > 7600, 'Hum something, if you have the breath. If you can\'t, we\'re going too fast.'],
  ['bag', 'chat', (n) => n.walked > 8800, 'What\'s the silliest thing in your bag?', { ask: [['A hair dryer', 'I have no words for that. In any language.'], ['Nothing silly', 'There\'s always something. You\'ll find out on the next hill.']] }],
  ['steep2', 'chat', (n) => n.grade > .3 && n.walking && n.walked > 6000, 'Whoever made this path didn\'t believe in flat.'],
  ['lunch', 'chat', (n) => n.hour > 11.2 && n.hour < 13.2 && n.walked > 4000, 'Hungry? Dal bhat is rice and lentils. It gets you up a hill better than chocolate.'],
  ['legs', 'chat', (n) => n.walked > 16000, 'How are your legs?', { ask: [['Strong', 'I believe you. Ask them again tomorrow.'], ['Made of rice', 'Good rice, though. They got you all this way.']] }],
];
const AT = {
  manaslu: [
    ['Machha Khola', 'place', 'Machha khola means fish river. No fishing today. We have a pass to cross.'],
    ['Machha Khola', 'place', 'This was a salt road once. Trekkers have only been allowed around here since 1991.'],
    ['Tatopani', 'place', 'Tatopani means hot water. There are hot springs right here, by the path.'],
    ['Deng', 'custom', clockwise],
    ['Bihi', 'custom', 'No hunting in this valley, and no slaughter. They took that vow in 1921. It\'s called shagya.'],
    ['Ghap', 'custom', 'People here call this land Kyimolung. It\'s a beyul, a hidden valley of peace.'],
    ['Namrung', 'word', 'You\'ll hear tashi delek now, as well as namaste. It wishes you well. Try it?', { ask: [['Tashi delek', 'Tashi delek to you too.'], ['Later', 'No rush. You\'ll get plenty of chances.']] }],
    ['Lho', 'custom', gompa[0]],
    ['Lho', 'custom', gompa[1]],
    ['Samagaon', 'height', 'A real group sleeps here twice. Up a little by day, back down to bed. That\'s how your blood catches up.'],
    ['Samagaon', 'custom', 'Manaslu is the home of Pungyen, the god who looks after these villages.'],
    ['Samagaon', 'custom', 'Before the yaks go up to graze, herders ask for a blessing at the gompa.'],
    ['Samagaon', 'place', 'Toshio Imanishi and Gyalzen Norbu were the first on top of Manaslu, in May 1956.'],
    ['Samagaon', 'place', 'In 1954 the villagers and their lamas turned climbers back. This is the god\'s home.'],
    ['Samdo', 'place', 'Many families in Samdo came over the border from Tibet, around 1960.'],
    ['Dharmasala', 'height', 'Last beds before the pass. Headache tonight? Then no pass in the morning. That goes for guides too.'],
    ['Dharmasala', 'pace', 'Lay everything out before you sleep. We leave in the dark, and socks hide.'],
    ['Larkya La', 'height', 'We made it. Drink, one picture, and down the other side. We don\'t stay up here long.'],
    ['Larkya La', 'place', 'The sign and the maps don\'t agree how high this is. High enough, I\'d say. How do you feel?', { ask: [['I feel great', 'You should. Now save some legs for the way down.'], ['I\'m ready for bed', 'Bed\'s a long way down. Short steps.']] }],
    ['Bimthang', 'height', (n) => `You're ~${n.fell} m below the pass. Going down is the best cure there is. Can you feel it?`, { say: 'We\'re well below the pass now. Going down is the best cure there is. Can you feel it?' }],
    ['Dharapani', 'place', 'That\'s all the way around. Dhanyabad for walking with me.'],
  ],
  annapurna: [
    ['Nayapul', 'place', 'That\'s the Modi river. We leave it soon, and meet it again much higher up.'],
    ['Hile', 'pace', 'Stone stairs next, from Tikhedhunga all the way to Ulleri. Ready?', { ask: [['Ready', 'Find a beat you could keep up all day. Then keep it.'], ['How many steps?', 'More than you want to know. Don\'t count, just breathe.']] }],
    ['Ulleri', 'custom', 'Ulleri is a Magar village. The path runs past people\'s homes, so wait to be asked before you step into a yard.'],
    ['Ghorepani', 'pace', 'Early night. We\'re up in the dark for Poon Hill, and it\'s cold on top. Bring everything warm.'],
    ['Poon Hill', 'place', 'Dhaulagiri over there, and the Annapurnas. Worth getting up early for?', { ask: [['Worth it', 'I thought so. Breakfast tastes better now, too.'], ['I\'m still asleep', 'That\'s fine. Your legs came up without you.']] }],
    ['Chhomrong', 'custom', 'That\'s Machhapuchhre, the fish\'s tail. It\'s sacred to people here, and closed to climbers.'],
    ['Chhomrong', 'place', 'Chhomrong is a Gurung village. More stairs, sorry. Down first, then up again.'],
    ['Dovan', 'custom', 'There\'s a small temple soon, Pojenhyam. Some call it Baraha. By custom, no meat goes past it.', { ask: [['So what do we eat?', 'Dal bhat. Rice and lentils, and then more rice and lentils.'], ['Fine by me', 'Good. It\'s a small thing to ask of a visitor.']] }],
    ['Hinku Cave', 'pace', 'No rests on the next stretch. Avalanches can come right across it.'],
    ['Hinku Cave', 'pace', 'After heavy snow, ask at the lodge before you set out. If they say wait, we wait.'],
    ['Machhapuchhre Base Camp', 'height', 'Deurali to base camp is almost ~950 m in one day. A night here in between is kinder to your body.'],
    ['Annapurna Base Camp', 'custom', 'Mountains all the way around. The Gurung people hold this whole ring sacred, so keep your voice low.'],
    ['Annapurna Base Camp', 'custom', 'What we carried in, we carry out. All of it.'],
    ['Annapurna Base Camp', 'place', 'That\'s Annapurna One. In 1950 it was the first of the world\'s fourteen highest mountains to be climbed.'],
  ],
  mardi: [
    ['Kande', 'place', 'This trek\'s young. It only opened in 2012. So be gentle with it.'],
    ['Pothana', 'custom', 'Many villages in these hills are Gurung. Cover your shoulders when we walk through one.'],
    ['Forest Camp', 'custom', 'No more villages from here, only lodges. What you carry in, you carry out again.'],
    ['Badal Danda', 'place', 'Badal danda means the ridge of clouds. Some days you see why. Some days you see nothing at all.'],
    ['Badal Danda', 'pace', 'Wind and cloud come in fast on a ridge. Keep your jacket where you can grab it.'],
    ['High Camp', 'height', 'From the road to this bed in three days. That\'s quick. Headache in the morning? We stay, or we go down.'],
    ['Upper Viewpoint', 'custom', 'That\'s Machhapuchhre, the fish\'s tail. It\'s sacred here, and no permit to climb it has been given since 1957.'],
    ['Upper Viewpoint', 'place', 'Lots of trekkers turn back here. Want to keep going?', { ask: [['Let\'s keep going', 'Good. One eye on the edge, one on the clouds.'], ['This is plenty', 'It is. Look as long as you want.']] }],
    ['Mardi Himal Base Camp', 'height', 'We look, we drink something, and we go back down. Nobody sleeps up here.'],
  ],
  everest: [
    ['Lukla', 'height', 'That plane took you straight up to ~2,850 m. Doctors say: two gentle days first. Today goes mostly down.'],
    ['Lukla', 'place', 'That runway\'s short, and it runs uphill. Did you keep your eyes open?', { ask: [['The whole time', 'Braver than most.'], ['Not for a second', 'I don\'t blame you. You\'re down now. Well, up.']] }],
    ['Lukla', 'place', 'Sherpas sold the land for that runway, and helped to build it, in 1964.'],
    ['Nurning Ghat', 'custom', clockwise],
    ['Phakding', 'custom', 'In a Sherpa house the fire is holy. No trash in it, not even a candy wrapper.'],
    ['Monjo', 'custom', 'National park from here. Keep your permit handy, and leave plants, animals and firewood alone.'],
    ['Jorsale', 'pace', 'Yaks and mules cross first. We wait on firm ground until the bridge is empty.'],
    ['Namche Bazaar', 'height', 'Two nights here. Tomorrow we\'d walk up, look around, and come back down to sleep. Climb high, sleep low.'],
    ['Namche Bazaar', 'place', 'Namche sits in a bowl on the hillside. Coffee won\'t fix the altitude, by the way. Two nights will help.'],
    ['Kyangjuma', 'custom', 'The rocky peak above Khumjung is Khumbila. The god who protects this valley lives there. It\'s held sacred, so we only look.'],
    ['Tengboche', 'custom', gompa[0]],
    ['Tengboche', 'custom', gompa[1]],
    ['Tengboche', 'place', 'This monastery is from 1916. It\'s been rebuilt twice, after an earthquake and after a fire.'],
    ['Pangboche', 'word', 'Everest has an older name. Sherpas and Tibetans call it Chomolungma.'],
    ['Pangboche', 'word', 'In Nepali it\'s Sagarmatha. That name came into print in 1938.'],
    ['Dingboche', 'height', 'A second stop of two nights. Legs up, drink, and do very little.'],
    ['Dingboche', 'height', 'In season, rescue doctors give a talk on altitude at 3 pm in Pheriche, just over the hill. Go and listen.'],
    ['Thukla', 'custom', 'At the top of this climb are stones for people who died on these mountains. Many of them were Sherpas.'],
    ['Thukla', 'custom', 'No music up there, please, and quiet voices.'],
    ['Gorak Shep', 'height', 'Most people sleep badly here. Worse lying down, or a tight chest? Wake your guide. Don\'t wait for morning.'],
    ['Kala Patthar', 'height', 'This is as high as we go. Look as long as you want, then drink something, then down.'],
    ['Kala Patthar', 'place', 'Kala patthar means black rock. That\'s Everest to the east, with Nuptse on its right.'],
    ['Everest Base Camp', 'place', 'You can\'t see the top from here. Funny, right? For that you needed Kala Patthar.'],
    ['Everest Base Camp', 'place', 'That\'s the foot of the icefall. Far enough for us. Dhanyabad for walking with me.'],
  ],
  rara: [
    ['Jumla', 'height', 'Did you fly in? Then sleep here tonight. We\'re at ~2,350 m already, and the first climb is a long one.'],
    ['Jumla', 'custom', 'That\'s Chandannath temple. Shoes off if we go in, and ask before you take a photo.'],
    ['Jumla', 'place', 'Jumla apples. Have you tried one?', { ask: [['Not yet', 'Then buy two. One for now, and one for the top.'], ['So good', 'Right? Nearly every family here has apple trees.']] }],
    ['Chere Chaur', 'word', 'A chaur is a meadow. So this one\'s easy to spot.'],
    ['Danphe Lagna', 'word', 'Lagna means pass. And the danphe is our national bird. The male looks like someone spilled a paint box on him.'],
    ['Danphe Lagna', 'pace', 'That\'s the highest pass of this trek. Jacket on before you get cold, then down we go.'],
    ['Nauri Ghat', 'custom', 'Small villages from here on. Say namaste first, and cover your shoulders.'],
    ['Chautha', 'place', 'If someone offers you red rice, say yes. That\'s marsi, and no rice in the world grows higher.'],
    ['Bulbule', 'place', 'Red pandas live in these woods. Seen one yet?', { ask: [['I wish', 'Me too. They sleep up in the trees most of the day.'], ['I think so', 'Then you\'re the luckiest person on this trail.']] }],
    ['Ghurchi Lagna', 'pace', 'From here it\'s a long way down, more than ~1,000 m. Tie your boots tight, so your toes don\'t hit the front.'],
    ['Pina', 'pace', 'Easy night, low bed. Tomorrow we see the lake.'],
    ['Jhyari', 'place', 'One more ridge. I won\'t say anything. Just walk.'],
    ['Lake outlet', 'custom', 'This is a national park. Nothing goes into the lake. No soap, no trash, not even a fruit peel.'],
    ['Lake outlet', 'place', 'There it is. The biggest lake in Nepal. Want to just stand here for a minute?', { ask: [['Yes', 'Good. I\'m not in a hurry either.'], ['Let\'s keep walking', 'Fine, but look left the whole way.']] }],
    ['Rara Lake', 'custom', 'Two villages stood by this lake once. Their people had to leave when the park was made. I like to remember that when I\'m here.'],
    ['Rara Lake', 'place', 'The color changes all day long. Look again in an hour.'],
    ['Murma Top', 'place', 'Now you see all of it at once. Worth the climb?', { ask: [['Every step', 'I knew it. Dhanyabad for walking with me.'], ['Ask my legs', 'They\'ll forgive you. Dhanyabad for walking with me.']] }],
  ],
  phoksundo: [
    ['Juphal', 'height', 'That plane took you straight up to ~2,500 m. Two easy days now, and your body will thank you.'],
    ['Juphal', 'place', 'Most people ride a jeep down to the river. We walk. You see more.'],
    ['Suligad', 'custom', 'The park starts here. Keep your permits handy, and leave plants, animals and firewood alone.'],
    ['Suligad', 'pace', 'No more road from here. This river takes us all the way to the lake.'],
    ['Kageni', 'pace', 'Narrow path, big drop. When mules come, stand on the hill side and let them pass.'],
    ['Chhepka', 'place', 'Snow leopards live up there. They see us. We almost never see them.'],
    ['Renchi', 'custom', 'Those carved stones are prayers. Buddhists keep them on the right, and Bon people on the left. Do what the people here do.'],
    ['Saijol', 'height', 'Tomorrow is the big step. Feeling good tonight?', { ask: [['All good', 'Then we go, slowly. Tell me if that changes.'], ['Not sure', 'Then we stay one more night here. The lake isn\'t going anywhere.']] }],
    ['Chunuwar', 'pace', 'The steepest climb of the trek starts here. Small steps, and no races.'],
    ['Waterfall viewpoint', 'place', 'Hear it? That\'s the whole lake, falling off the end of the valley.'],
    ['Ringmo', 'custom', 'Many people here follow Bon. You walk around a Bon shrine counterclockwise, the other way. Not sure? Follow the person in front.'],
    ['Ringmo', 'height', 'Two nights here would be better than one. Your head will tell you why.'],
    ['Phoksundo Lake', 'place', 'I\'ve got nothing to say. Just look at that blue.'],
    ['Phoksundo Lake', 'custom', 'No soap and no trash in this water. For Bon people the lake is holy.'],
    ['Thasung Tsholing Gompa', 'custom', 'A Bon gompa. Hat and shoes off, a quiet voice, and ask before you take a photo.'],
    ['Lake viewpoint', 'pace', 'Loose path, and the edge is close. We stay back from it, even for a photo.'],
    ['Lake viewpoint', 'place', 'Look how it bends away to the north. Dhanyabad for walking with me.'],
  ],
};
const PEAKS = { Everest: 'Sherpas and Tibetans call it Chomolungma. In Nepali it\'s Sagarmatha.', Manaslu: 'The name comes from a Sanskrit word for mind, or spirit.', Machhapuchhre: 'The fish\'s tail. It\'s sacred here, and closed to climbers.', 'Ama Dablam': 'Mother\'s necklace. The hanging ice is the charm on it.', Lhotse: 'The name means south peak.', Nuptse: 'The name means west peak.', Dhaulagiri: 'White mountain. It lives up to its name.', 'Annapurna I': 'Annapurna means full of food. She\'s the goddess who feeds people.', 'Annapurna South': 'Annapurna means full of food. She\'s the goddess who feeds people.', Cholatse: '', Khumbila: 'The god who protects this valley lives there.' };
export const KINDS = { pace: 'Pace', height: 'Height', custom: 'Customs', word: 'Words', place: 'Places' };   // small talk is not kept in the book
export const NAME = 'Maya';
// every line for one trek, in the order of the path
export const linesFor = (trek) => { const n = {}; return [...AT[trek].map(([at, kind, text, more]) => { n[at] = (n[at] || 0) + 1; return { id: `${trek}:${at}${n[at] > 1 ? n[at] : ''}`, kind, at, text, ...more }; }), ...ALL.map(([id, kind, when, text, more]) => ({ id, kind, when, text, ...more }))]; };
export const sayOf = (l, n) => (typeof l.text === 'function' ? l.text(n) : l.text);
export const figures = (t, feet) => t.replace(/~([\d,.]+)(?: to ~?([\d,.]+))? m\b/g, (_, a, b) => { const f = (q) => { const v = Number(q.replace(/,/g, '')) * (feet ? 3.28084 : 1), k = v > 5000 ? 100 : 50; return new Intl.NumberFormat('en').format(feet ? Math.round(v / k) * k : v); }; return `${f(a)}${b ? ' to ' + f(b) : ''} ${feet ? 'ft' : 'm'}`; });
// the next thing worth saying, or null. n: what is happening now; heard: what Maya has said before; near: which places you have just come to; last: the kinds of the last two lines. After two facts comes something light, if there is anything
export function choose(lines, n, heard, near, last = []) { const fresh = lines.filter((l) => !heard.has(l.id)), now = { ...n, you: n.you || {}, heard }, can = fresh.filter((l) => l.when && l.when(now)).sort((a, b) => order(b) - order(a)), light = last.length > 1 && !last.includes('chat') && !n.fast && order(can[0] || {}) < 4 && can.find((l) => l.kind === 'chat'); return light || fresh.find((l) => l.at && near.has(l.at)) || can[0] || null; }
const order = (l) => ({ rush: 9, dark: 8, snow: 7, steep: 6, slow: 5, down: 4, porter: 8, local: 8, bridge: 6, first: 3.5, puff: 3.2 }[l.id] || (l.kind === 'height' ? 3 : 1));
export const HELLO = 'Namaste, I\'m Maya. I\'ll walk just ahead of you. Tap me any time and ask.', AGAIN = ['Namaste. Ready when you are.', 'Namaste. Good to have you back.', 'Namaste. Boots tied? Then let\'s go.'];
export const MULES = (yak) => `${yak ? 'Yaks' : 'Mules'} coming! Up against the hill, never on the drop side, and let them all pass.`;
export const HERE = (place) => `This is ${place}.`, JUMP = 'That was quick. On foot it takes nights, so your body can keep up.';
export const known = (n) => n in PEAKS, NOPEAK = 'I can\'t see one from here. There are hills or trees in the way. Ask me again a little farther on.';
export const peakLine = (n, sub) => ({ text: `That's ${n}, ${sub}. ${PEAKS[n] || ''}`.trim(), say: [`That's ${n}.`, PEAKS[n] || ''].filter(Boolean) });
// ---- answers to what you can ask ----
// n.sleep: tonight's bed, n.slept: last night's, both in metres; fmt turns metres into the visitor's words
export const ASKS = [['peak', 'Which mountain is that?'], ['ahead', 'What\'s ahead today?'], ['me', 'How am I doing with the altitude?'], ['ill', 'What if I feel sick up here?'], ['pace', 'How fast should I go?'], ['manners', 'What are good manners here?'], ['words', 'Teach me a few words']];
// what people ask next
export const MORE = { cough: 'What about a cough?', night: 'Why do I wake up at night?', drink: 'What should I drink?', rest: 'When do we rest?', fit: 'I\'m fit. Does that help?', porters: 'Who carries the bags?', women: 'Do women guide here too?', gompa: 'What do I do at a gompa?', table: 'Anything at the table?', names: 'What do the names mean?', ill: 'What if I feel sick?', pace: 'How fast should I go?', words: 'Teach me a few words', manners: 'What are good manners here?' };
const DAY = { lot: 'It\'s a big climb, so eat first.', some: 'There\'s some climbing in it, but nothing crazy.', little: 'Not much climbing left today.' };
const ME = { thick: 'The air\'s still thick down here. Enjoy it.', thin: 'The air\'s thinner here than down at the sea.', low: 'Tonight\'s bed is low. For most people, altitude\'s no worry there.', gentle: 'Go gently. From ~3,000 m on, the steps between beds have to get smaller.', over: 'That\'s more than doctors advise in one night. A careful group would stop on the way, or rest a day.', top: 'That\'s the most that doctors advise. Watch for a headache.', fine: 'That\'s within what doctors advise. Good.', same: 'Tonight\'s bed is no higher than last night\'s. Your body likes that.', extra: 'And about every ~1,000 m, an extra night.' };
const REAL = { fast: 'On the screen you\'re going 16 times as fast as a person. Try Real pace once, just to feel a hill.', real: 'Right now you\'re close to what a real walker does.' };
const A = {
  ill: [['Headache, and tired, dizzy or sick as well? Tell someone. Stop there, and don\'t sleep any higher.', 'No better, or worse? Go down. Even ~300 m can help.', 'Walking as if drunk, confused, or out of breath at rest? That\'s an emergency. Go down at once, by day or night, and never alone.', 'If this is you, right now, close this and get help where you are.'], ['cough', 'night']],
  cough: [['A cough, or far more out of breath than the others on an easy slope? That can be fluid in the lungs.', 'It can come without any headache. Stop, tell your guide, and go down.', 'Go down gently, with someone beside you. Let others take your bag.'], ['ill', 'night']],
  night: [['Above ~2,700 m, breathing stops and starts when you sleep. Nearly everyone gets that.', 'A bad headache with it, or worse lying down? Wake your guide.'], ['cough', 'drink']],
  drink: [['Water and tea, about three liters a day up high.', 'No beer and no sleeping pills. Both slow your breathing at night.'], ['rest', 'table']],
  rest: [['From ~3,000 m on, sleep ~300 to ~400 m higher each night, and no more.', 'And about every ~1,000 m, an extra night in the same bed.'], ['ill', 'fit']],
  fit: [['Not with altitude. Fit people get sick too, because they push harder.', 'Let the slowest one set the pace. Even if it hurts your pride.'], ['pace', 'ill']],
  manners: [['Give and take with your right hand, or both.', 'Ask before you take someone\'s photo, and cover your shoulders in a village.', 'Keep prayer stones and chortens on your right. Where people follow Bon, on your left.'], ['gompa', 'table', 'porters']],
  gompa: [['Hat and shoes off, a quiet voice, and walk around it clockwise. A Bon gompa goes the other way.', 'Ask before you take a photo in there.'], ['table', 'words']],
  table: [['Right hand for giving and taking, and don\'t point your soles at anyone.', 'Once your lips touch a cup, it\'s yours. Passing it on is jutho, so don\'t.'], ['words', 'porters']],
  porters: [['Porters. The basket is a doko, and the strap on the head is a namlo.', 'Say namaste, step to the hill side, and let them pass.', 'Before you book, ask who insures them, and who gives them warm clothes.'], ['women', 'manners']],
  women: [['Yes, and some carry loads too.', 'The Three Sisters in Pokhara have trained more than 2,500 women as guides.'], ['porters', 'words']],
  words: [['Namaste: hello and goodbye, palms together.', 'Dhanyabad: thank you.', 'Bistari: slowly.', 'Didi and dai: big sister and big brother, for anyone a little older than you.'], ['names', 'manners']],
  names: [['Khola is a river, danda is a ridge, and la is a pass.', 'Himal is a mountain with snow on it. So that\'s where we\'re walking.'], ['words', 'manners']],
};
const HIGH = 'Tashi delek: a greeting in the high valleys that wishes you well.';
// gives { lines: [[words, what the voice says]], more: [what you could ask next] }. Where the words hold figures of the day, the voice says it without them
export function answer(id, n, fmt) {
  const up = n.sleep - n.slept, same = (t) => [t, t]; let lines = [], more = [];
  if (id === 'ahead') { lines = [[`${n.to}, ${n.left} to go, with about ${fmt(n.climb, 50)} of climbing.`, `Today we're going to ${n.to}.`], same(n.climb > 900 ? DAY.lot : n.climb > 350 ? DAY.some : DAY.little), [n.note, ''], n.next ? [`First comes ${n.next}.`, ''] : ['', '']]; more = n.sleep > 3000 ? ['rest', 'pace'] : ['pace', 'words']; } else if (id === 'me') {
    lines = [[`You're at ${fmt(n.y)}. The air has ${n.air}% of the pressure at the sea.`, n.y > 1900 ? ME.thin : ME.thick]]; if (n.sleep < 2500) lines.push(same(ME.low)); else if (up > 20) lines.push([`Tonight you'd sleep at ${fmt(n.sleep)}, which is ${fmt(up)} higher than last night.`, ''], same(n.sleep < 3000 ? ME.gentle : up > 500 ? ME.over : up > 400 ? ME.top : ME.fine)); else lines.push(same(ME.same)); if (n.sleep > 3000) lines.push(same(ME.extra)); more = ['ill', 'night', 'fit'];
  } else if (id === 'pace') { lines = ['Slowly enough to talk. If you can\'t finish a sentence, take a break.', 'Start slower than feels right. Same beat uphill, shorter steps.', REAL[n.fast ? 'fast' : 'real']].map(same); more = ['rest', 'fit']; } else if (A[id]) { lines = [...A[id][0], ...(id === 'words' && n.high ? [HIGH] : [])].map(same); more = A[id][1]; }
  return { lines: lines.filter(([t]) => t), more };
}
// everything that can be said out loud, for tools/voice and the tests: [where it comes from, words]. Lines with ~ figures count once in metres and once in feet
export function spokenLines({ treks, peaks }) {
  const out = [], put = (id, t) => { for (const q of [].concat(t)) if (q) for (const s of q.includes('~') ? [figures(q, false), figures(q, true)] : [q]) out.push([id, s]); }, walk = (id, l) => { put(id, l.say ?? l.text); (l.ask || []).forEach(([, text, more], i) => walk(`${id}>${i + 1}`, { text, ...more })); };
  treks.forEach((T, i) => { for (const l of linesFor(T.id)) if (l.at || !i) walk(l.id, l); for (const d of T.days) put('ahead:' + d.to, `Today we're going to ${d.to}.`); for (const p in T.stories) put('here:' + p, HERE(p)); });
  put('hello', [HELLO, ...AGAIN]); put('mules', [MULES(false), MULES(true)]); put('jump', JUMP); put('nopeak', NOPEAK); for (const p of peaks) put('peak:' + p, peakLine(p, '').say); for (const o of [DAY, ME, REAL]) for (const k in o) put('answer:' + k, o[k]); for (const k in A) put('answer:' + k, A[k][0]); put('answer:words', HIGH); for (const q of ['Slowly enough to talk. If you can\'t finish a sentence, take a break.', 'Start slower than feels right. Same beat uphill, shorter steps.']) put('answer:pace', q);
  const seen = new Set(); return out.filter(([, t]) => !seen.has(t) && seen.add(t));
}
