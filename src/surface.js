// What is underfoot, stretch by stretch: [to this many metres, kind, steps]. Each stretch starts where the one before it ends, and the first starts at 0.
// kind: dirt (trodden earth), forest (earth with roots and leaves), gravel (loose stones and grit), slabs (laid stone), rock (bare rock, or a path cut in rock),
//       boulders (rough moraine or big stones), grass (a worn line in turf), scree (a loose slope), sand (dust and sand), road (a jeep road). steps: 0 to 1, how much of it is real stone staircase.
// This is a judgement, not a survey. It was made from open map data, dated photos and trip reports, and docs/trail-surface.md says for every stretch what it rests on and how sure we are.
// To correct it: change the line here and the same line in docs/trail-surface.md, with a link to a dated photo or report. Snow is not here, because pack.pathSnow has it.
export const SURFACE = {
  // Rests on: the map (roads, and the one word "unpaved" on nearly all of it), 15 photos on the web since June 2023, five trip reports. No stretch has a tag that says what the ground is. Village streets are guesses. Floods in October 2026 damaged the way between Khorlabesi and Salleri, so that part may look different now.
  manaslu: [
    [600, 'dirt', .1],      // Machha Khola
    [7050, 'road', 0],      // to past Tatopani
    [11600, 'gravel', .15], // past Tatopani, Dobhan
    [13300, 'scree', 0],    // Thulo Dhunga
    [14220, 'rock', .3],    // Yaruphant
    [15140, 'gravel', .1],  // after the long bridge
    [22290, 'road', 0],     // Jagat, Salleri
    [23000, 'dirt', .45],   // climb to Philim
    [23300, 'slabs', .2],   // Philim
    [28680, 'dirt', .1],    // Chisopani to Nyak Phedi
    [31200, 'rock', .25],   // the gorge
    [34900, 'dirt', .1],    // Pewa
    [35300, 'slabs', .1],   // Deng
    [37500, 'rock', .3],    // after Deng
    [44900, 'dirt', .1],    // Bihi
    [45450, 'slabs', .1],   // Ghap
    [48300, 'forest', .1],  // forest above Ghap
    [51600, 'forest', .4],  // climb to Namrung
    [52200, 'slabs', .2],   // Namrung
    [54000, 'dirt', .05],   // after Namrung
    [55700, 'forest', .25], // climb to Lhi
    [56200, 'slabs', .1],   // Lhi
    [61000, 'dirt', .1],    // to Lho
    [61600, 'slabs', .1],   // Lho
    [62500, 'dirt', .05],   // below Lho
    [64600, 'forest', .2],  // climb to Shyala
    [65100, 'dirt', 0],     // Shyala
    [68200, 'gravel', .05], // to Samagaon
    [69200, 'gravel', 0],   // Samagaon
    [75600, 'grass', 0],    // to Samdo
    [76450, 'dirt', .2],    // climb to Samdo
    [76950, 'slabs', .1],   // Samdo
    [78300, 'grass', 0],    // Larke Bazar
    [83000, 'dirt', 0],     // to Dharmasala
    [84500, 'gravel', .05], // above Dharmasala
    [89000, 'boulders', 0], // the Larkya moraine
    [90400, 'gravel', 0],   // Larkya La
    [93200, 'scree', 0],    // the steep way down
    [97500, 'dirt', 0],     // along the moraine
    [99000, 'grass', 0],    // Bimthang
    [100100, 'boulders', 0],// old moraine and bridge
    [108100, 'forest', .05],// down to Surki Khola
    [109800, 'forest', .1], // after Surki Khola
    [110500, 'forest', .3], // steep drop to Gowa
    [113600, 'dirt', 0],    // Gowa
    [115900, 'road', 0],    // new road to Tilije
    [116550, 'slabs', .3],  // Tilije
    [119470, 'road', 0],    // below Tilije
    [120020, 'dirt', .4],   // short cut
    [120220, 'road', 0],    // track
    [120850, 'dirt', .1],   // path and bridge
    [121630, 'road', 0],    // Dharapani
  ],
  // Rests on: 2.8 km that the map marks as steps (Chhomrong, Chuile, Tadapani, Bamboo), photos from 2014 to 2023, and reports that agree about the great staircases. Lodge yards are guesses.
  annapurna: [
    [165, 'dirt', .1],      // Nayapul
    [1470, 'road', 0],      // to Birethanti
    [1780, 'slabs', .1],    // Birethanti
    [3080, 'road', 0],      // valley road
    [3480, 'dirt', .2],     // old path
    [7220, 'road', 0],      // to Hile
    [8700, 'slabs', .4],    // Hile, Tikhedhunga
    [10600, 'slabs', 1],    // the Ulleri staircase
    [12300, 'slabs', .5],   // Ulleri to Banthanti
    [15035, 'forest', .35], // forest above Banthanti
    [17890, 'road', 0],     // to below Ghorepani
    [18420, 'slabs', .4],   // Ghorepani
    [19450, 'slabs', .9],   // up Poon Hill
    [19800, 'dirt', 0],     // Poon Hill top
    [20900, 'slabs', .9],   // down Poon Hill
    [21400, 'slabs', .3],   // Ghorepani pass
    [22500, 'forest', .35], // climb to Deurali pass
    [23000, 'slabs', .1],   // Deurali pass
    [24200, 'forest', .05], // along the ridge
    [26850, 'forest', .35], // down beside the stream
    [27150, 'slabs', .1],   // Ban Thanti
    [28040, 'forest', .15], // forest
    [28380, 'slabs', 1],    // stairs down
    [29050, 'slabs', .8],   // stairs up to Tadapani
    [29500, 'slabs', .2],   // Tadapani
    [31430, 'forest', .5],  // down to Chuile
    [31850, 'slabs', .9],   // Chuile
    [32700, 'forest', .5],  // down to the river
    [35600, 'dirt', .3],    // Gurjung
    [37450, 'dirt', .1],    // along the hillside
    [39820, 'slabs', 1],    // Chhomrong stairs, down and up
    [40700, 'dirt', .45],   // to lower Sinuwa
    [42000, 'slabs', .8],   // up to Sinuwa
    [44530, 'forest', .15], // forest above the Modi Khola
    [45150, 'slabs', .95],  // stairs down to Bamboo
    [45450, 'slabs', .1],   // Bamboo
    [47300, 'forest', .35], // bamboo forest
    [47600, 'slabs', .1],   // Dovan
    [50150, 'forest', .35], // to Himalaya
    [50400, 'slabs', .2],   // Himalaya
    [51600, 'rock', .4],    // to Hinku Cave
    [52200, 'boulders', .15],// avalanche fans
    [52450, 'slabs', .3],   // Deurali
    [54600, 'boulders', .2],// up the gorge
    [55950, 'gravel', .25], // to Machhapuchhre Base Camp
    [56150, 'slabs', .4],   // Machhapuchhre Base Camp
    [58800, 'grass', .05],  // the sanctuary
    [59055, 'dirt', .2],    // Annapurna Base Camp
  ],
  // Rests on: photos and diaries from 2021 to 2023. New stone stairs were being laid then from Low Camp to the viewpoint, so there may be more of them now. Past the upper viewpoint it is a guess.
  mardi: [
    [540, 'road', 0],       // Kande
    [1700, 'slabs', .9],    // the stairs from Kande
    [2150, 'slabs', .3],    // to Australian Camp
    [2500, 'grass', 0],     // Australian Camp
    [3400, 'forest', .2],   // to Pothana
    [3800, 'slabs', .1],    // Pothana
    [4270, 'dirt', .15],    // after Pothana
    [4550, 'road', 0],      // road
    [5450, 'slabs', .3],    // to Pittam Deurali
    [5750, 'dirt', 0],      // Pittam Deurali
    [6450, 'forest', .05],  // ridge forest
    [7100, 'forest', .35],  // steep pitch
    [9500, 'forest', 0],    // Lovely Hill
    [10550, 'forest', .2],  // dip and climb
    [13300, 'forest', 0],   // long forest
    [13650, 'dirt', .05],   // Forest Camp
    [15400, 'forest', .35], // to Rest Camp
    [16900, 'forest', .25], // to Low Camp
    [17150, 'dirt', .1],    // Low Camp
    [18450, 'slabs', .85],  // to Badal Danda
    [18800, 'grass', .05],  // Badal Danda
    [20900, 'slabs', .4],   // the ridge to High Camp
    [21450, 'dirt', .1],    // High Camp
    [23000, 'slabs', .5],   // above High Camp
    [23550, 'slabs', .9],   // to the lower viewpoint
    [25300, 'slabs', .6],   // to the upper viewpoint
    [26300, 'grass', .05],  // beyond the viewpoint
    [26980, 'boulders', .05],// Mardi Himal Base Camp
  ],
  // Rests on: 1.1 km that the map marks as steps, photos from 2013, 2018, 2019, 2024 and 2025 (one with a map position on the path), and trip reports for the glacier end. Village streets without a photo are guesses.
  everest: [
    [540, 'slabs', .1],     // Lukla
    [2250, 'dirt', .15],    // below Lukla
    [2550, 'slabs', .2],    // Cheplung
    [4450, 'dirt', .2],     // to Nurning Ghat
    [5100, 'slabs', 0],     // after Nurning Ghat
    [7000, 'gravel', .15],  // to Phakding
    [7750, 'slabs', .1],    // Phakding
    [10700, 'dirt', .15],   // along the Dudh Kosi
    [11250, 'slabs', .1],   // Benkar
    [12110, 'dirt', .2],    // to Monjo
    [12360, 'slabs', .95],  // stairs
    [13180, 'slabs', .5],   // Monjo and the park gate
    [13700, 'slabs', .1],   // Jorsale
    [14840, 'gravel', 0],   // the river flat
    [15090, 'slabs', 1],    // stairs to the Hillary Bridge
    [15850, 'slabs', .95],  // stairs above the bridge
    [17300, 'dirt', .3],    // the Namche hill
    [18150, 'slabs', .8],   // Namche Bazaar
    [21400, 'dirt', .1],    // the high path
    [21850, 'slabs', .2],   // Kyangjuma
    [23000, 'dirt', .15],   // down from Kyangjuma
    [24330, 'rock', .45],   // to Phunki Thanga
    [26750, 'dirt', .3],    // the Tengboche hill
    [27100, 'grass', 0],    // Tengboche
    [29350, 'forest', .1],  // Deboche
    [30450, 'dirt', .35],   // climb to Pangboche
    [31000, 'slabs', .15],  // Pangboche
    [33000, 'gravel', .1],  // above Pangboche
    [35300, 'sand', 0],     // Shomare
    [35450, 'slabs', .7],   // down to the bridge
    [37300, 'gravel', .1],  // to Dingboche
    [38200, 'dirt', 0],     // Dingboche
    [41700, 'dirt', 0],     // the shelf above Pheriche
    [42500, 'boulders', .05],// Thukla
    [43600, 'boulders', .1],// the Thukla hill
    [45800, 'gravel', 0],   // Lobuche
    [47600, 'gravel', 0],   // after Lobuche
    [49750, 'boulders', .05],// the side moraine
    [50300, 'sand', 0],     // Gorak Shep
    [51350, 'gravel', 0],   // Kala Patthar, lower slope
    [52050, 'boulders', 0], // Kala Patthar, top
    [53100, 'gravel', 0],   // back down
    [53650, 'sand', 0],     // Gorak Shep again
    [54800, 'gravel', 0],   // along the moraine top
    [56700, 'boulders', 0], // boulder field
    [57325, 'scree', 0],    // Everest Base Camp
  ],
  // Rests on: the map (roads, and the one word "unpaved" near Chautha and round the lake), written reports from 2012 to 2026, and ten small photos from March 2015, in snow. Only the top of Danphe Lagna could be placed in them. Village paths are guesses. A stone trail is being laid round the lake, and no report says which part is done.
  rara: [
    [400, 'slabs', 0],      // Jumla bazaar
    [850, 'road', 0],       // edge of Jumla
    [1930, 'dirt', .05],    // fields above Jumla
    [7260, 'road', 0],      // to Chere Chaur
    [7500, 'grass', 0],     // Chere Chaur
    [9600, 'gravel', .1],   // climb to Danphe Lagna
    [10410, 'dirt', 0],     // below Danphe Lagna
    [10970, 'grass', 0],    // Danphe Lagna
    [11580, 'road', 0],     // towards Khali Lagna
    [12090, 'grass', 0],    // Khali Lagna
    [14280, 'road', 0],     // below Khali Lagna
    [18860, 'forest', .1],  // down to Nauri Ghat
    [20600, 'road', 0],     // Nauri Ghat
    [22400, 'gravel', .15], // climb above the Sinja Khola
    [24500, 'dirt', .05],   // Bhad, Bumra, Neta
    [25400, 'gravel', .1],  // to Chautha
    [28380, 'gravel', .1],  // Chautha to Bulbule
    [29820, 'road', 0],     // above Bulbule
    [31600, 'forest', .1],  // climb to Ghurchi Lagna
    [32000, 'grass', 0],    // Ghurchi Lagna
    [36000, 'forest', .15], // steep way down to Pina
    [37050, 'dirt', .05],   // Pina
    [38250, 'dirt', .1],    // down to the stream
    [39500, 'dirt', .2],    // climb to Topla
    [41130, 'dirt', 0],     // Topla
    [41360, 'road', 0],     // road
    [42700, 'dirt', .05],   // Jhyari
    [45260, 'forest', .1],  // climb to the ridge
    [45870, 'road', 0],     // the ridge top
    [46500, 'forest', .05], // down to the lake
    [49150, 'dirt', 0],     // south shore of Rara Lake
    [51020, 'slabs', 0],    // outlet to the park office
    [52890, 'slabs', 0],    // back to the outlet
    [53500, 'dirt', 0],     // towards Majhghatta
    [56000, 'forest', .35], // climb to Murma Top
    [56490, 'grass', 0],    // Murma Top
  ],
  // Rests on: the map (14.9 km tagged dirt and 18.9 km only "unpaved"), a land cover map made from satellite pictures, trip reports from 1976 to 2026, most of them since 2018, and photos on two web pages from 2024 and 2026. Two places could be told from the photos: the Bhim bridge and the viewpoint. One more, of mules on a stony dirt path through the gorge forest, fits the stretches there. Village paths are guesses. Work on a road or wider path has begun at the lower end, so the gorge may look different now.
  phoksundo: [
    [280, 'slabs', .3],     // Juphal
    [1440, 'dirt', .3],     // down through the village
    [1530, 'road', 0],      // jeep track
    [3130, 'dirt', .1],     // terraces
    [3240, 'road', 0],      // jeep road
    [4190, 'dirt', .15],    // down to the river
    [7050, 'road', 0],      // road to Suligad
    [7210, 'slabs', .5],    // Bhim bridge
    [10400, 'dirt', .05],   // into the gorge
    [11600, 'gravel', .05], // landslides before Kageni
    [15200, 'dirt', .05],   // Kageni, Raktan
    [16300, 'forest', .05], // to Shyanta
    [16800, 'dirt', .05],   // Shyanta
    [18600, 'forest', .15], // climb to Chhepka
    [19000, 'dirt', .05],   // Chhepka
    [23000, 'forest', .1],  // forest above Chhepka
    [24900, 'rock', .15],   // cliffs above the river
    [26950, 'forest', .05], // beside the river
    [27750, 'dirt', .05],   // Renchi
    [29600, 'forest', .05], // after Renchi
    [30700, 'dirt', .05],   // Sanduwa
    [31900, 'forest', .05], // to Saijol
    [33700, 'dirt', .05],   // Saijol, Chunuwar
    [34300, 'rock', .15],   // rocky rise at Palam
    [35350, 'sand', .1],    // the dusty zigzags
    [35860, 'rock', .3],    // cliff path by the waterfall
    [37000, 'forest', .05], // down through birch and pine
    [37900, 'dirt', 0],     // the wide path to Ringmo
    [38450, 'dirt', .05],   // Ringmo
    [38700, 'grass', 0],    // the lake shore
    [39600, 'forest', .05], // to the gompa
    [40100, 'dirt', .05],   // above the gompa
    [40600, 'gravel', 0],   // bare slope
    [41180, 'grass', 0],    // the viewpoint ridge
  ],
};
