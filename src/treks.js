// The treks this app knows. To add one: make its pack with tools/build_trek.py and describe its days here.
export const TREKS = [{
  id: 'manaslu', name: 'Manaslu Circuit', the: 'the Manaslu Circuit', length: 121631, brief: 'over Larkya La', file: 'treks/manaslu.pack', bytes: 6.07e6, winter: { file: 'treks/manaslu-winter.pack', bytes: 4.4e6, go: 'Samdo, Dharmasala or Larkya La' },
  find: 'Larkya La', done: 'over Larkya La', highStyle: true,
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
    'Machha Khola': 'You follow the Budhi Gandaki north on an old salt-trading route. Nepal first let trekkers walk this circuit in 1991.',
    Tatopani: 'Tatopani means hot water. The map marks hot springs beside the path here.',
    Samagaon: 'Manaslu, 8,163 m, stands over the village. Toshio Imanishi and Gyalzen Norbu were first to its top, on 9 May 1956.',
    'Larkya La': 'The top of the trek. Maps give the pass 5,106 m, and a sign mapped here says 5,160 m. The satellite heights in this app come out between the two.',
  },
  about: {
    path: 'Trekking companies often quote longer distances. A mapped line is straighter than a walked one, and some count side trips.', snow: 'about 37 km of the way',
    gaps: ['In two slot gorges, near kilometre 14 and kilometre 30, the satellite heights close right over the river. The gorge walls and the path\'s height there are my estimate.', 'Sharp summits come out up to about 240 m too low. Labels show the mapped heights.'],
  },
}, {
  id: 'annapurna', name: 'Annapurna Base Camp', the: 'the trek to Annapurna Base Camp', length: 59056, brief: 'by Poon Hill', file: 'treks/annapurna.pack', bytes: 3.58e6, winter: { file: 'treks/annapurna-winter.pack', bytes: 2.17e6, go: 'Machhapuchhre Base Camp or Annapurna Base Camp' },
  find: 'Poon Hill', done: 'up to base camp', highStyle: false,
  cover: { s: 57600, face: -95, hour: 6.9, up: 3, tilt: .2, tall: .1 },
  days: [
    { to: 'Ulleri', leave: 8, note: 'Up the Bhurungdi valley, then a long stone staircase to a Magar village.' },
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
    Chhomrong: 'For the people of Chhomrong, Machhapuchhre is the home of the god Shiva. No permit to climb it has been given since 1957.',
    'Hinku Cave': 'An overhanging rock where trekkers shelter. After heavy snow and in spring, avalanches can cross the path between here and Machhapuchhre Base Camp.',
    'Annapurna Base Camp': 'Annapurna I, 8,091 m, stands above you. Maurice Herzog and Louis Lachenal reached its top from the other side on 3 June 1950. It was the first 8,000 m mountain ever climbed.',
  },
  about: {
    path: 'It goes the older way, by Ghorepani and Poon Hill, and ends at base camp. Real trekkers still have the walk down, mostly by Jhinu Danda. Roads have reached the lower valleys since, and the path uses one for part of the first day.', snow: 'about 8 km of the way',
    gaps: ['Trees and gorge walls blur the satellite heights in the woods and in the Modi gorge, so the path\'s height can be off by 20 to 40 m in places.', 'The satellite measured the treetops on Poon Hill. I took the woods off its top so that the view opens there as it does in life.', 'Sharp summits come out up to about 300 m too low. Labels show the mapped heights.', 'The photo caught a few small clouds east of the Modi river. They lie on the ground there as white patches.'],
  },
}, {
  id: 'mardi', name: 'Mardi Himal', the: 'the trek to Mardi Himal Base Camp', length: 26982, brief: 'up a high ridge', file: 'treks/mardi.pack', bytes: 2.61e6, winter: { file: 'treks/mardi-winter.pack', bytes: 1.54e6, go: 'High Camp or Mardi Himal Base Camp' },
  find: 'High Camp', done: 'up to base camp', highStyle: false,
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
  id: 'everest', name: 'Everest Base Camp', the: 'the trek to Everest Base Camp', length: 57327, brief: 'by Kala Patthar', file: 'treks/everest.pack', bytes: 4.32e6, winter: { file: 'treks/everest-winter.pack', bytes: 2.18e6, go: 'Tengboche or Everest Base Camp' },
  find: 'Namche Bazaar', done: 'up to base camp', highStyle: 'stone',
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
    Lukla: 'Most trekkers fly in here. The runway is only 527 m long and runs uphill. It was built in 1964 under Edmund Hillary.',
    'Namche Bazaar': 'The main town of the Khumbu, set in a bowl on the hillside. Real trekkers stop here for an extra day to get used to the height.',
    Tengboche: 'The monastery was founded in 1916. It was rebuilt after an earthquake in 1934 and again after a fire in 1989.',
    'Gorak Shep': 'The last lodges, beside an old lake bed of sand. Swiss climbers had their base camp here in 1952.',
    'Kala Patthar': 'The name means black rock. Everest, 8,849 m, stands to the east, with Nuptse to its right.',
    'Everest Base Camp': 'You are at the foot of the Khumbu Icefall. The top of Everest is hidden from here, so Kala Patthar has the better view.',
  },
  about: {
    path: 'It ends at base camp. Real trekkers still have the walk back to Lukla, and they stop for two or more days on the way up to get used to the height.', snow: 'about 32 km of the way',
    photos: { autumn: '28 October 2024', winter: '27 February 2020' },
    gaps: ['Trekking guides give base camp as 5,364 m. The satellite heights in this app come out about 75 m lower. The glacier moves and melts, and the camp moves with it.', 'The Hillary Bridge hangs only about 10 m over the river here. The real one is much higher, but satellite heights blur the narrow gorge.', 'Only the mapped buildings are drawn. The tents that fill base camp in spring are missing.', 'Kala Patthar comes out about 45 m lower than its mapped 5,645 m, because the satellite heights round off sharp tops.', 'Sharp summits come out up to about 240 m too low. Labels show the mapped heights.'],
  },
}];
