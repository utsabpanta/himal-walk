// Real songs for the tea house. They belong to their artists: nothing of them is kept here, no sound, no picture and no words of a song.
// Each id is the artist's or the label's OWN upload on YouTube, looked up on the day in 'checked': title and channel on the video's page, and YouTube's oEmbed answers, so its owner lets other pages show it.
// at: where it comes first in the list, hill or line (the high villages). bpm: as Shazam gives it, null where it gives none. To add one, see "Tea houses" in README.md
export const SONGS = [
  { id: 'MFEhbfe7-jk', title: 'Himal ko Choro', artist: 'Swapnil Sharma and NimsDai', kind: 'from the film 14 Peaks', channel: 'NimsDai', handle: '@Nims_Dai', at: ['line', 'hill'], bpm: 118, checked: '2027-01-01' },
  { id: '_hjrkfaNhx4', title: 'Aai Lyamu', artist: 'Nyima Gelu Lama Sherpa and Dikey Lhamu Sherpa', kind: 'Sherpa song', channel: 'Sherpa Entertainment', handle: '@Sherpaentertainment', at: ['line'], bpm: null, checked: '2027-01-01' },
  { id: 'WXxGWg-MXu0', title: 'Hammailia Khailala', artist: 'Ashman Lopchan and Lamu Sherpa', kind: 'Himali selo', channel: 'Click Nepal', handle: '@ClickNepal', at: ['line'], bpm: null, checked: '2027-01-01' },
  { id: 'BpeFXed4K6I', title: 'Resham', artist: 'Nepathya', kind: 'folk rock', channel: 'Nepathya', handle: '@NepathyaOfficial', at: ['hill'], bpm: 77, checked: '2027-01-01' },
  { id: 'YvRNEZfJL8U', title: 'Gurung Magar', artist: 'Sidartha Ale Magar and Nira Thapa Magar', kind: 'kauda', channel: 'Nira Thapa Magar Official', handle: '@NIraThapaMagarOfficial', at: ['hill'], bpm: 90, checked: '2027-01-01' },
  { id: 'SOc62-q_9jw', title: 'Jhyalma Parda Chha', artist: 'Khem Century and Suman Thapa Magar', kind: 'lok dohori', channel: 'Khem Century', handle: '@KhemCenturyOfficial', at: ['hill'], bpm: 104, checked: '2027-01-01' },
  { id: 'VwIWfvW3SD8', title: 'Kutu Ma Kutu', artist: 'Rajan Raj Shiwakoti, Melina Rai and Rajan Ishan', kind: 'from the film Dui Rupaiyan', channel: 'HighlightsNepal', handle: '@highlightsnepal2009', at: [], bpm: null, checked: '2027-01-01' },
  { id: 'HAcLoqZO-Z0', title: 'Bardali', artist: 'Sushant KC with Indrakala Rai', kind: 'pop', channel: 'Sushant KC', handle: '@sushantkc', at: [], bpm: 95, checked: '2027-01-01' },
];
export const songsFor = (style) => [...SONGS.filter((q) => q.at.includes(style)), ...SONGS.filter((q) => !q.at.includes(style))];
export const watchAt = (q) => 'https://www.youtube.com/watch?v=' + q.id;
// YouTube's own player, in its privacy mode. Made only in the tap on a song. It has to know which site it is on, so the referrer is not held back
export function playerFor(q) { const f = document.createElement('iframe'); f.title = `${q.title} by ${q.artist}, on YouTube`; f.setAttribute('allow', 'autoplay; encrypted-media; fullscreen; picture-in-picture'); f.setAttribute('allowfullscreen', ''); f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin'); f.src = `https://www.youtube-nocookie.com/embed/${q.id}?autoplay=1&playsinline=1&rel=0`; return f; }
