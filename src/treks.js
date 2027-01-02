// The treks this app knows. To add one: make its pack with tools/build_trek.py and describe its days here.
// moods: what an evening in the made-up tea house is like, up to each metre of the path. hill and line are two kinds of dance, and there is one at every height. Say nothing here about how people behave without a source.
// beasts: where mule trains and yaks walk. rest: where real trekkers stay a second night. ready: what to know before a real trip, with sleep for how fast the beds climb; checked on 1 January 2027, with the sources in pages/content.mjs. Sources of the stories: NTNC's leaflet on Pungyen Gompa (Samagaon), and the accounts of the 1950 and 1953 expeditions.
const SICK = 'Headache, feeling sick, dizzy or very tired? Don\'t go higher to sleep, and go down if it gets worse. A cough, or far more breathless than the others, even with no headache? It can be fluid in the lungs: stop, tell your guide and go down. Never go alone.'; export { SICK };
export const TREKS = [{
  id: 'manaslu', page: 'manaslu-circuit', name: 'Manaslu Circuit', the: 'the Manaslu Circuit', length: 121631, brief: 'over Larkya La', file: 'treks/manaslu.pack', bytes: 6.07e6, winter: { file: 'treks/manaslu-winter.pack', bytes: 4.4e6, go: 'Samdo, Dharmasala or Larkya La' },
  find: 'Larkya La', done: 'over Larkya La', highStyle: true, beasts: [[1500, 74000, 'mule'], [74000, 82000, 'yak'], [99000, 121000, 'mule']],
  moods: [[33000, 'hill', 'Many of the villages in this part of the valley are Gurung.'], [49000, 'line', 'Deng, Bihi and Ghap are in Kutang, where people have a language of their own.'], [75000, 'line', 'Many of the villages up here, like Lho and Samagaon, are Nubri, with a language of their own and close ties to Tibet.'], [79500, 'line', 'Many families in Samdo came over the border from Tibet around 1960.'], [90000, 'line', 'The pass is tomorrow. Dance as much as you like, and leave yourself some sleep.'], [122000, 'hill', 'The pass is behind you, and that calls for a dance.']],
  inns: 'A count from 2018 found 127 hotels in the whole Manaslu Conservation Area, so most of them are not on the map. Floods on 11 October 2026 destroyed some hotels low in the valley, so records there may be out of date.', flood: 32000,
  rest: { Samagaon: 'Many real groups sleep two nights here to get used to the height.' },
  ready: { real: 'A real trip adds rest days.', trip: 'One trekking company plans 14 days of walking, and 11 to 12 hours for the pass.', sleep: 'The days here climb faster than doctors advise. Samagaon is about 920 m higher than Namrung, and Dharmasala about 600 m higher than Samdo. A safer plan takes more nights: one at Lho, two at Samagaon and one more at Samdo.', permit: 'This is a restricted area. You need a permit, a registered trekking agency and a licensed guide. Since March 2026 one person alone can get the permit, but still with a guide.', warn: ['The pass day is far longer than it looks here: the app leaves out breaks, snow and wind.', 'Floods in September and October 2026 took bridges and pieces of the trail, worst between Khorlabesi and Philim. In December the local government said that the trails were gradually being restored. Ask your agency what is open.'] },
  cover: { s: 71000, face: -127, hour: 6.6, up: 3, tilt: .27, tall: .13 },   // the opening picture: Manaslu at sunrise, from the meadows north of Samagaon
  // each day ends at a place in the pack; leave = the hour you set out
  days: [
    { to: 'Jagat', leave: 7.5, note: 'Up the Budhi Gandaki on the old trade route, past hot springs and long steel bridges.' },
    { to: 'Deng', leave: 7.5, note: 'Through Philim, then into the narrowest part of the gorge.' },
    { to: 'Namrung', leave: 7.5, note: 'Out of the gorge and up through forest.' },
    { to: 'Samagaon', leave: 7.5, note: 'Lho and Shyala, with Manaslu ahead of you on a clear day.' },
    { to: 'Samdo', leave: 8, note: 'A short, high day along the young river.' },
    { to: 'Dharmasala', leave: 8, note: 'Short again: the last beds before the pass.' },
    { to: 'Bimthang', leave: 4.5, note: 'The big one. Out in the dark, over Larkya La, down past the glaciers.' },
    { to: 'Dharapani', leave: 7.5, note: 'Back down through the trees to the Marsyangdi.' },
  ],
  stories: {
    'Machha Khola': 'You follow the Budhi Gandaki north on an old salt-trading route. Nepal first let trekkers walk this circuit in the early 1990s.',
    Tatopani: 'Tatopani means hot water. The map marks hot springs beside the path here.',
    Samagaon: 'Manaslu, 8,163 m, is the home of the god Pungyen. In 1953 an avalanche destroyed the gompa below it and killed 18 people, and people here held that climbers had angered the god. Toshio Imanishi and Gyalzen Norbu were first to the top, on 9 May 1956.',
    'Larkya La': 'The top of the trek. Maps give the pass 5,106 m, and a sign mapped here says 5,160 m. The satellite heights in this app come out between the two.',
  },
  about: {
    path: 'Trekking companies often quote longer distances. A mapped line is straighter than a walked one, and some count side trips.', snow: 'about 37 km of the way',
    gaps: ['In two slot gorges, near kilometre 14 and kilometre 30, the satellite heights close right over the river. The gorge walls and the path\'s height there are my estimate.', 'Sharp summits come out up to about 240 m too low. Labels show the mapped heights.'],
  },
}, {
  id: 'annapurna', page: 'annapurna-base-camp', name: 'Annapurna Base Camp', the: 'the trek to Annapurna Base Camp', length: 59056, brief: 'by Poon Hill', file: 'treks/annapurna.pack', bytes: 3.58e6, winter: { file: 'treks/annapurna-winter.pack', bytes: 2.17e6, go: 'Machhapuchhre Base Camp or Annapurna Base Camp' },
  find: 'Poon Hill', done: 'up to base camp', highStyle: false, beasts: [[1500, 37500, 'mule']],
  moods: [[16000, 'hill', 'Many of the villages on this side of the ridge are Magar.'], [32000, 'hill', 'Many of the villages on this ridge are Magar.'], [39500, 'hill', 'Many of the villages around Chhomrong are Gurung.'], [60000, 'hill', 'You\'re high up between the big mountains now. Come in and get warm.']],
  inns: 'Officials counted 1,413 hotels in the whole Annapurna Conservation Area in 2026, so many along here are not on the map.', rest: {},
  ready: { real: 'A real trip adds the walk back.', trip: 'Most walking days take five to seven hours with stops.', sleep: 'The days here climb faster than doctors advise. Deurali is about 860 m higher than Bamboo, and base camp more than 900 m higher than Deurali. A safer plan sleeps at Himalaya on the way, and adds a night at Deurali or Machhapuchhre Base Camp. Or see base camp by day, and go back down to sleep.', permit: 'You need an entry permit for the Annapurna Conservation Area. Nepal\'s tourism board also lists this trek among those that need a licensed guide. Reports differ on how strictly that is checked.', warn: ['Avalanches can cross the path anywhere between Himalaya and Machhapuchhre Base Camp, above all after heavy snow and in spring. One near Hinku Cave, below Deurali, killed seven people in January 2020. Ask at Himalaya, and ask again at Deurali.', 'A flood in July 2026 took the bridge over the Kimrong river, on the way to Chhomrong. In October people crossed by a temporary one. Ask how it is now.'] },
  cover: { s: 57600, face: -95, hour: 6.9, up: 3, tilt: .2, tall: .1 },
  days: [
    { to: 'Ulleri', leave: 8, note: 'Up the Bhurungdi valley, then a long stone staircase.' },
    { to: 'Ghorepani', leave: 8, note: 'Up through rhododendron forest to a village on the ridge.' },
    { to: 'Tadapani', leave: 5.1, note: 'Out in the dark for sunrise on Poon Hill, back down, then along the ridge through the woods.' },
    { to: 'Chhomrong', leave: 8, note: 'Down to the Kimrong river and up again, with Annapurna South above.' },
    { to: 'Bamboo', leave: 8, note: 'Down and up more stone steps, then into the gorge of the Modi river.' },
    { to: 'Deurali', leave: 8, note: 'The gorge closes in. The trees thin out below Hinku Cave.' },
    { to: 'Annapurna Base Camp', leave: 7.5, note: 'Past Machhapuchhre Base Camp and into the ring of peaks.' },
  ],
  stories: {
    Nayapul: 'The way starts on the road from Pokhara and follows the Modi river up to Birethanti.',
    'Poon Hill': 'People climb here in the dark to see the sun reach Dhaulagiri and the Annapurnas.',
    Chhomrong: 'Machhapuchhre, above you, is sacred to the Gurung people, and many call it the home of the god Shiva. No permit to climb it has been given since 1957.',
    'Hinku Cave': 'An overhanging rock where trekkers shelter. Avalanches can cross the path anywhere between Himalaya and Machhapuchhre Base Camp, above all after heavy snow and in spring. One near here killed seven people in January 2020.',
    'Annapurna Base Camp': 'Annapurna I, 8,091 m, stands above you, the first 8,000 m mountain ever climbed. Maurice Herzog and Louis Lachenal reached its top from the other side on 3 June 1950. Their feet froze, and Sherpas led by Ang Tharkay carried them down.',
  },
  about: {
    path: 'It goes the older way, by Ghorepani and Poon Hill, and ends at base camp. Real trekkers still have the walk down, mostly by Jhinu Danda. Roads have reached the lower valleys since, and the path uses one for part of the first day.', snow: 'about 8 km of the way',
    gaps: ['Trees and gorge walls blur the satellite heights in the woods and in the Modi gorge, so the path\'s height can be off by 20 to 40 m in places.', 'The satellite measured the treetops on Poon Hill. I took the woods off its top so that the view opens there as it does in life.', 'Sharp summits come out up to about 300 m too low. Labels show the mapped heights.', 'The photo caught a few small clouds east of the Modi river. They lie on the ground there as white patches.'],
  },
}, {
  id: 'mardi', page: 'mardi-himal', name: 'Mardi Himal', the: 'the trek to Mardi Himal Base Camp', length: 26982, brief: 'up a high ridge', file: 'treks/mardi.pack', bytes: 2.61e6, winter: { file: 'treks/mardi-winter.pack', bytes: 1.54e6, go: 'High Camp or Mardi Himal Base Camp' },
  find: 'High Camp', done: 'up to base camp', highStyle: false, beasts: [[1200, 17000, 'mule']], after: 'Trekkers go back down to High Camp or lower for the night.',
  moods: [[15500, 'hill', 'The villages below the ridge are a mix of hill peoples, many of them Gurung.'], [27000, 'hill', 'You\'re up on the ridge now. The stove is hot and there\'s room on the floor.']],
  inns: 'Officials counted 103 hotels on public land along the Mardi route in 2026, so most of them are not on the map.', rest: {},
  ready: { real: 'A real trip adds the walk back.', trip: 'People go back down the same day to sleep at High Camp or lower.', sleep: 'The days here climb faster than doctors advise. Low Camp is about 860 m higher than Pittam Deurali, and High Camp more than 500 m higher than Low Camp. A safer plan sleeps at Forest Camp on the way, and adds a night at Low Camp.', permit: 'You need an entry permit for the Annapurna Conservation Area. Nepal\'s tourism board also lists this trek among those that need a licensed guide. Reports differ on how strictly that is checked.', warn: ['The ridge above High Camp is open to wind, cloud and snow. Start early and turn back if it closes in.'] },
  cover: { s: 22900, face: 40, hour: 7.1, up: 3, tilt: .2, tall: .1 },
  days: [
    { to: 'Pittam Deurali', leave: 9, note: 'Up from the road to Australian Camp, then along the hill through Pothana.' },
    { to: 'Low Camp', leave: 7.5, note: 'A long day in the forest, up the ridge by Forest Camp.' },
    { to: 'High Camp', leave: 8, note: 'Out of the trees at Badal Danda, with Machhapuchhre ahead of you.' },
    { to: 'Mardi Himal Base Camp', leave: 5, note: 'Out in the dark for sunrise from the ridge, then on past the viewpoints to base camp.' },
  ],
  stories: {
    Kande: 'You leave the road above Pokhara here. This is one of the newer treks in Nepal: the route opened in 2012.',
    'Badal Danda': 'The name means the ridge of clouds. The forest ends about here, and the rest of the way is open ridge.',
    'Upper Viewpoint': 'Machhapuchhre, 6,993 m, is straight ahead. Many trekkers turn back here after the sunrise.',
    'Mardi Himal Base Camp': 'Mardi Himal stands above you, with Machhapuchhre behind it. The map gives it 5,553 m and many guides say 5,587 m. It was first climbed in 1961.',
  },
  about: {
    path: 'It starts at Kande and ends at base camp. Real trekkers still have the walk down, mostly by Low Camp to Sidhing.', snow: 'about 8.5 km of the way',
    gaps: ['Trees blur the satellite heights in the forest between Pittam Deurali and Low Camp, so the path\'s height can be off by 20 to 40 m in places.', 'The land-cover map marks woods up to High Camp. Guides describe open ridge from Badal Danda, so I drew low scrub there.', 'A few small clouds in the autumn photo are filled in from a clear one taken ten days earlier.', 'Trekking guides give base camp as 4,500 m. The satellite heights in this app come out about 30 m lower.', 'Sharp summits come out up to about 300 m too low. Labels show the mapped heights.'],
  },
}, {
  id: 'everest', page: 'everest-base-camp', name: 'Everest Base Camp', the: 'the trek to Everest Base Camp', length: 57327, brief: 'by Kala Patthar', file: 'treks/everest.pack', bytes: 4.32e6, winter: { file: 'treks/everest-winter.pack', bytes: 2.18e6, go: 'Tengboche or Everest Base Camp' },
  find: 'Namche Bazaar', done: 'up to base camp', highStyle: 'stone', beasts: [[1000, 17000, 'mule'], [17000, 49500, 'yak']], after: 'Trekkers don\'t sleep here. They walk back to Gorak Shep for the night.',
  moods: [[25500, 'line', 'This is Sherpa country.'], [29500, 'line', 'Tengboche monastery is close by.'], [41000, 'line', 'This is Sherpa country. The air is thin for a visitor, so dance at your own pace.'], [58000, 'line', 'You\'re very high up. Dance as long as you like, and sit down when you\'re out of breath.']],
  inns: 'The Khumbu municipality counted its lodges in 2025. Its number stands next to ours, where it has one.', counted: { Lukla: 39, Phakding: 24, Benkar: 6, Monjo: 8, Jorsale: 12, 'Namche Bazaar': 55, Tengboche: 6, Deboche: 3, Pangboche: 8, Shomare: 5, Dingboche: 10, Thukla: 1, Lobuche: 9, 'Gorak Shep': 5 },
  rest: { 'Namche Bazaar': 'Real trekkers sleep two nights here to get used to the height.', Dingboche: 'Real trekkers sleep two nights here too.' },
  ready: { real: 'A real trip adds two or more rest days and the walk back.', trip: 'Most people stop a second night at Namche and again at Dingboche.', sleep: 'The days here climb faster than doctors advise. Namche Bazaar is about 860 m higher than Phakding, Dingboche about 480 m higher than Tengboche, and Lobuche about 590 m higher than Dingboche. A safer plan sleeps two nights at Namche Bazaar and two at Dingboche, and one at Thukla if you can get a bed.', permit: 'You need an entry permit for Sagarmatha National Park and one from the Khumbu municipality. Nepal\'s tourism board also lists this trek among those that need a licensed guide. Reports differ on how strictly that is checked.', warn: ['In spring and autumn the Himalayan Rescue Association gives a daily talk on altitude sickness at 3 pm in Pheriche.', 'The walk to base camp and the climb of Kala Patthar are usually split over two days.', 'In high season many flights to Lukla leave from Manthali, which is reached from Kathmandu by road. Weather and full planes can keep you waiting, so keep spare days.'] },
  cover: { s: 51860, face: 97, hour: 10.2, up: 3, tilt: .2, tall: .1 },
  days: [
    { to: 'Phakding', leave: 10, note: 'Off the plane at Lukla, then mostly down to the Dudh Koshi river.' },
    { to: 'Namche Bazaar', leave: 8, note: 'Along the river, over the Hillary Bridge, then a long climb to the Sherpa town.' },
    { to: 'Tengboche', leave: 8, note: 'High above the river with Ama Dablam ahead, down to Phunki Thanga, then up to the monastery.' },
    { to: 'Dingboche', leave: 8, note: 'Through Pangboche and out above the trees, to stone-walled fields under Ama Dablam.' },
    { to: 'Lobuche', leave: 8, note: 'Across open pasture to Thukla, then up beside the end of the Khumbu Glacier.' },
    { to: 'Gorak Shep', leave: 8, note: 'A short day in thin air, along the edge of the glacier to the last lodges.' },
    { to: 'Everest Base Camp', leave: 4.5, note: 'Up Kala Patthar in the dark for sunrise on Everest, back down, then along the glacier to base camp.' },
  ],
  stories: {
    Lukla: 'Most trekkers fly in here. The runway is only 527 m long and runs uphill. Sherpas sold the land and helped to build it in 1964, in a project led by Edmund Hillary. Today the airport carries his name and Tenzing Norgay\'s.',
    'Namche Bazaar': 'The main town of the Khumbu, set in a bowl on the hillside. Real trekkers stop here for an extra day to get used to the height.',
    Tengboche: 'The monastery was founded in 1916. It was rebuilt after an earthquake in 1934 and again after a fire in 1989.',
    Thukla: 'The climb from here ends among stone memorials to people who died on Everest and the peaks around it, many of them Sherpas. Trekkers walk through quietly.',
    'Gorak Shep': 'The last lodges, beside an old lake bed of sand. Swiss climbers had their base camp here in 1952.',
    'Kala Patthar': 'The name means black rock. Everest, 8,849 m, stands to the east, with Nuptse to its right. Tenzing Norgay Sherpa and Edmund Hillary were the first people on top of it, on 29 May 1953.',
    'Everest Base Camp': 'You are at the foot of the Khumbu Icefall. The top of Everest is hidden from here, so Kala Patthar has the better view.',
  },
  about: {
    path: 'It ends at base camp. Real trekkers still have the walk back to Lukla, and they stop for two or more days on the way up to get used to the height.', snow: 'about 32 km of the way',
    photos: { autumn: '28 October 2024', winter: '27 February 2020' },
    gaps: ['Trekking guides give base camp as 5,364 m. The satellite heights in this app come out about 75 m lower. The glacier moves and melts, and the camp moves with it.', 'The Hillary Bridge hangs only about 10 m over the river here. The real one is much higher, but satellite heights blur the narrow gorge.', 'Only the mapped buildings are drawn. The tents that fill base camp in spring are missing.', 'Kala Patthar comes out about 45 m lower than its mapped 5,645 m, because the satellite heights round off sharp tops.', 'Sharp summits come out up to about 240 m too low. Labels show the mapped heights.'],
  },
}];
