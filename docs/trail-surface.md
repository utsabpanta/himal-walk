# What is underfoot

The app began by drawing every metre of every trek as the same cobbled gravel. Real paths are not like that. `src/surface.js` says what each stretch is made of, and this page says why, one line for each stretch, in the same order.

It is a judgement, not a survey. Nobody has walked these treks with a notebook for us. To correct a line, change it here and in `src/surface.js`, and add a link to a dated photo or report.

**How to read "how sure".** *Sure*: a map tag, a photo or several reports say so, and we know where. *Fairly sure*: a photo or report says so for that part of the day, but the exact spot is ours. *A guess*: nothing we found speaks about it. Most village streets are guesses.

**Steps** runs from 0 to 1: how much of the stretch is real stone staircase.

## How much we know

| trek | length | sure | fairly sure | a guess | stretches with a photo | reports only | map only | nothing |
|---|---|---|---|---|---|---|---|---|
| Manaslu Circuit | 121.6 km | 31% | 56% | 13% | 56% | 33% | 1% | 10% |
| Annapurna Base Camp | 59.1 km | 24% | 62% | 13% | 33% | 57% | 1% | 8% |
| Mardi Himal | 27.0 km | 34% | 50% | 16% | 39% | 53% | 2% | 6% |
| Everest Base Camp | 57.3 km | 44% | 49% | 7% | 60% | 27% | 6% | 7% |

"Stretches with a photo" means that a photo we looked at shows the path on that stretch, or on that part of the day's walk. It does not mean that every metre was seen.

Kilometres of each kind:

| trek | dirt | forest | gravel | slabs | rock | boulders | grass | scree | sand | road | staircase in all |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Manaslu Circuit | 39.9 | 20.4 | 12.5 | 4.1 | 5.6 | 5.6 | 9.2 | 4.5 | 0.0 | 19.8 | 9.5 |
| Annapurna Base Camp | 6.8 | 18.3 | 1.4 | 16.8 | 1.2 | 2.8 | 2.6 | 0.0 | 0.0 | 9.2 | 20.2 |
| Mardi Himal | 1.9 | 11.7 | 0.0 | 10.2 | 0.0 | 0.7 | 1.7 | 0.0 | 0.0 | 0.8 | 7.7 |
| Everest Base Camp | 21.2 | 2.2 | 14.1 | 7.4 | 1.3 | 6.7 | 0.3 | 0.6 | 3.4 | 0.0 | 7.9 |

## What the map data says

We matched each path to the Overture Maps roads and paths (release 2026-12-16, mostly OpenStreetMap) every 10 m. Every point has a mapped line within 2.3 m, because the paths were built from these lines. The surface tag is another matter:

| trek | length | has any surface tag | only "paved" or "unpaved" | says what the ground is | marked as steps |
|---|---|---|---|---|---|
| Manaslu Circuit | 121.6 km | 120.8 km | 120.0 km | 0 km (0.8 km are metal bridges) | 0 km |
| Annapurna Base Camp | 59.1 km | 14.7 km | 9.8 km | 4.9 km (paving stones) | 2.8 km |
| Mardi Himal | 27.0 km | 7.5 km | 7.0 km | 0.5 km (gravel) | 0 km |
| Everest Base Camp | 57.3 km | 5.4 km | 4.6 km | 0.8 km (paving stones, dirt) | 1.1 km |
| all four | 265.0 km | 148.5 km (56%) | 141.4 km | **6.3 km (2.4%)** | 3.9 km |

So the map data alone cannot answer the question. On Manaslu one word, "unpaved", covers nearly everything. The 4.9 km of "paving stones" on Annapurna sit on the jeep road from Birethanti to Hile, and every report we read calls that road dirt or gravel, so we went with the walkers. The steps tag is good where it is used (Chhomrong, the stairs on both sides of the Hillary Bridge), but the Ulleri staircase, the best known of all, does not carry it.

## The photos

Each photo was opened and looked at. Nine Wikimedia Commons photos of Everest were seen only at the size of a search result, because the site asked us to slow down, and we did. Where a page does not give the day of a photo, we give the month since when it has been on the web, from the page or from the picture's address. None of these photos is copied into this project.

## Manaslu Circuit

Rests on: the map (roads, and the one word "unpaved" on nearly all of it), 15 photos on the web since June 2023, five trip reports. No stretch has a tag that says what the ground is. Village streets are guesses. Floods in October 2026 damaged the way between Khorlabesi and Salleri, so that part may look different now.

| from km | to km | where | kind | steps | what it rests on | how sure |
|---|---|---|---|---|---|---|
| 0.00 | 0.60 | Machha Khola | dirt | .1 | Lanes of the village. Map: path, unpaved | a guess |
| 0.60 | 7.05 | to past Tatopani | road | 0 | Dirt road cut in the cliff. Map: road, unpaved. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/manaslu-circuit-road-walk-1-512x768.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/), [Journey Era, 2021](https://www.journeyera.com/?p=34501) | sure |
| 7.05 | 11.60 | past Tatopani, Dobhan | gravel | .15 | Map: path, unpaved. Rocky, with ups and downs. [Kathmandu Post, May 2019](https://kathmandupost.com/travel/2019/05/16/this-is-what-its-like-to-trek-the-mighty-manaslu-circuit), [Journey Era, 2021](https://www.journeyera.com/?p=34501) | fairly sure |
| 11.60 | 13.30 | Thulo Dhunga | scree | 0 | A narrow line across a big landslide. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/trekking-manaslu-circuit-nepal-2-1024x683.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 13.30 | 14.22 | Yaruphant | rock | .3 | A walkway fixed to the cliff, and steep stairs on this day's walk. [Kathmandu Post, May 2019](https://kathmandupost.com/travel/2019/05/16/this-is-what-its-like-to-trek-the-mighty-manaslu-circuit), [Journey Era, 2021](https://www.journeyera.com/?p=34501) | fairly sure |
| 14.22 | 15.14 | after the long bridge | gravel | .1 | Map: path, unpaved | a guess |
| 15.14 | 22.29 | Jagat, Salleri | road | 0 | New road cut in steep slopes. Map: road, unpaved. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/manaslu-circuit-trek-2-1024x683.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | sure |
| 22.29 | 23.00 | climb to Philim | dirt | .45 | A short set of zigzags on a mule path. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 23.00 | 23.30 | Philim | slabs | .2 | Village street | a guess |
| 23.30 | 28.68 | Chisopani to Nyak Phedi | dirt | .1 | Along the cliff through thin pine woods. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 28.68 | 31.20 | the gorge | rock | .25 | Path cut in the side of the gorge, rocky ground. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/), [Kathmandu Post, May 2019](https://kathmandupost.com/travel/2019/05/16/this-is-what-its-like-to-trek-the-mighty-manaslu-circuit) | fairly sure |
| 31.20 | 34.90 | Pewa | dirt | .1 | Trodden earth under an overhang, bamboo beside it. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/manaslu-circuit-day-3-5-512x768.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 34.90 | 35.30 | Deng | slabs | .1 | Village street | a guess |
| 35.30 | 37.50 | after Deng | rock | .3 | Path along the cliff, landslides, steep up and down. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 37.50 | 44.90 | Bihi | dirt | .1 | Earth and grit with loose stones, on the hillside. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/nepal-trekking-manaslu-1-1024x682.jpg), [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/nepal-trekking-manaslu-1-2-1024x683.jpg) | fairly sure |
| 44.90 | 45.45 | Ghap | slabs | .1 | Village street with prayer walls | a guess |
| 45.45 | 48.30 | forest above Ghap | forest | .1 | Earth and stones under fir and rhododendron. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/manaslu-circuit-day-3-11-512x768.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 48.30 | 51.60 | climb to Namrung | forest | .4 | Forest, with concrete steps after the bridge. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/), [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418) | fairly sure |
| 51.60 | 52.20 | Namrung | slabs | .2 | Village street | a guess |
| 52.20 | 54.00 | after Namrung | dirt | .05 | Earth with loose stones. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/manaslu-circuit-1-3-1024x683.jpg) | fairly sure |
| 54.00 | 55.70 | climb to Lhi | forest | .25 | Pine and oak forest, steep. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/), [Journey Era, 2021](https://www.journeyera.com/?p=34501) | fairly sure |
| 55.70 | 56.20 | Lhi | slabs | .1 | Village street | a guess |
| 56.20 | 61.00 | to Lho | dirt | .1 | Earth with loose stones. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/manaslu-circuit-1-3-1024x683.jpg) | fairly sure |
| 61.00 | 61.60 | Lho | slabs | .1 | Village street | a guess |
| 61.60 | 62.50 | below Lho | dirt | .05 | Map: path, unpaved | a guess |
| 62.50 | 64.60 | climb to Shyala | forest | .2 | Damp rhododendron forest beside a stream. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 64.60 | 65.10 | Shyala | dirt | 0 | Stony village ground. [Kathmandu Post, May 2019](https://kathmandupost.com/travel/2019/05/16/this-is-what-its-like-to-trek-the-mighty-manaslu-circuit) | a guess |
| 65.10 | 68.20 | to Samagaon | gravel | .05 | Map: unpaved, two river crossings | a guess |
| 68.20 | 69.20 | Samagaon | gravel | 0 | Wide, dark, stony street between stone houses. The diary calls it a winding stone road. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/samagaun-manaslu-circuit-1-2-1024x683.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 69.20 | 75.60 | to Samdo | grass | 0 | A worn line in turf beside a long prayer wall. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/manaslu-circuit-trek-to-samdo-1-1024x683.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/), [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418) | sure |
| 75.60 | 76.45 | climb to Samdo | dirt | .2 | Map: path, unpaved | a guess |
| 76.45 | 76.95 | Samdo | slabs | .1 | Map: about 130 m marked paved | fairly sure |
| 76.95 | 78.30 | Larke Bazar | grass | 0 | Grazing land. [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418) | a guess |
| 78.30 | 83.00 | to Dharmasala | dirt | 0 | Bare brown earth and stones, edged with rocks. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/Dharamsala-1-2-1024x683.jpg) | sure |
| 83.00 | 84.50 | above Dharmasala | gravel | .05 | Rocky ground beside the moraine. [We Seek Travel, Larkya La](https://www.weseektravel.com/larkya-la-pass/), [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418) | fairly sure |
| 84.50 | 89.00 | the Larkya moraine | boulders | 0 | A grit line between boulders, snow about. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/larkya-pass-manaslu-circuit-1-7-1024x683.jpg), [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | sure |
| 89.00 | 90.40 | Larkya La | gravel | 0 | Rocky, mostly under snow (the snow record marks 88 to 91 km white in autumn). [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418), [We Seek Travel, Larkya La](https://www.weseektravel.com/larkya-la-pass/) | fairly sure |
| 90.40 | 93.20 | the steep way down | scree | 0 | Steep and narrow, sandy scree when there is no snow. [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418), [We Seek Travel, Larkya La](https://www.weseektravel.com/larkya-la-pass/) | sure |
| 93.20 | 97.50 | along the moraine | dirt | 0 | A thin light line in brown turf and earth beside the glacier. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/larkya-pass-manaslu-circuit-1-22-1024x683.jpg) | fairly sure |
| 97.50 | 99.00 | Bimthang | grass | 0 | Open valley floor | a guess |
| 99.00 | 100.10 | old moraine and bridge | boulders | 0 | Our heights show a river flat here. [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418) | a guess |
| 100.10 | 108.10 | down to Surki Khola | forest | .05 | Light earth path, then rhododendron and fir. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/manaslu-circuit-trek-1-5.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/), [Exodus, Manaslu notes](https://www.exodus.co.uk/tripnotes/tna/10418) | fairly sure |
| 108.10 | 109.80 | after Surki Khola | forest | .1 | Forest. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 109.80 | 110.50 | steep drop to Gowa | forest | .3 | Steepest part of the day on our heights, 27 percent over 500 m | a guess |
| 110.50 | 113.60 | Gowa | dirt | 0 | Fields and forest edge. Map: path, unpaved. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | fairly sure |
| 113.60 | 115.90 | new road to Tilije | road | 0 | Map: track, unpaved. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/tilche-village-manaslu-circuit-1.jpg), [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | sure |
| 115.90 | 116.55 | Tilije | slabs | .3 | A long stair leads up to the village in the photo. [photo, on the web since Jun 2023](https://www.weseektravel.com/wp-content/uploads/2023/06/tilche-village-manaslu-circuit-1.jpg) | fairly sure |
| 116.55 | 119.47 | below Tilije | road | 0 | Map: track, unpaved. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | sure |
| 119.47 | 120.02 | short cut | dirt | .4 | Map: path. Steep, 20 percent | a guess |
| 120.02 | 120.22 | track | road | 0 | Map: track, unpaved | sure |
| 120.22 | 120.85 | path and bridge | dirt | .1 | Map: path, unpaved | a guess |
| 120.85 | 121.63 | Dharapani | road | 0 | Map: road, unpaved. [We Seek Travel, Manaslu days](https://www.weseektravel.com/manaslu-circuit-itinerary/) | sure |

## Annapurna Base Camp

Rests on: 2.8 km that the map marks as steps (Chhomrong, Chuile, Tadapani, Bamboo), photos from 2014 to 2023, and reports that agree about the great staircases. Lodge yards are guesses.

| from km | to km | where | kind | steps | what it rests on | how sure |
|---|---|---|---|---|---|---|
| 0.00 | 0.17 | Nayapul | dirt | .1 | Map: path | a guess |
| 0.17 | 1.47 | to Birethanti | road | 0 | Map: road, unpaved. [Stars and Stripes, Oct 2026](https://www.stripes.com/living/pacific_travel/2026-10-29/annapurna-base-camp-nepal-23235081.html) | sure |
| 1.47 | 1.78 | Birethanti | slabs | .1 | Village street | a guess |
| 1.78 | 3.08 | valley road | road | 0 | Dusty dirt road. The map tags it with paving stones, the walkers do not. [Poon Hill diary, March 2021](https://amritpatel.netlify.app/posts/2021-03-27-poon-hill), [Stars and Stripes, Oct 2026](https://www.stripes.com/living/pacific_travel/2026-10-29/annapurna-base-camp-nepal-23235081.html), [Happiest Outdoors, Sep 2016](https://happiestoutdoors.ca/trekking-annapurna-base-camp/) | fairly sure |
| 3.08 | 3.48 | old path | dirt | .2 | Map: path | a guess |
| 3.48 | 7.22 | to Hile | road | 0 | As above: dirt and gravel in every report. [Poon Hill diary, March 2021](https://amritpatel.netlify.app/posts/2021-03-27-poon-hill), [Happiest Outdoors, Sep 2016](https://happiestoutdoors.ca/trekking-annapurna-base-camp/) | fairly sure |
| 7.22 | 8.70 | Hile, Tikhedhunga | slabs | .4 | Neat flagged path and low steps, off the road. The day is exact, and the spot is not. [photo, March 2021](https://amritpatel.netlify.app/posts/2021-03-27-poon-hill/poon-hill-7_hu9092c9ff39dbe2f9fde9aca26568f7bc_3727600_1024x0_resize_q75_box.jpg), [Nomadasaurus, Poon Hill 2018](https://www.nomadasaurus.com/poon-hill-trek-nepal/) | fairly sure |
| 8.70 | 10.60 | the Ulleri staircase | slabs | 1 | 3,280 to 3,300 stone steps. [SummitPost, Naya Pul route](https://summitpost.org/naya-pul-route/160788), [Tikhedhunga to Ghorepani](https://nepalalternativetreks.com/tikhedhunga-to-ghorepani/), [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431), [Stars and Stripes, Oct 2026](https://www.stripes.com/living/pacific_travel/2026-10-29/annapurna-base-camp-nepal-23235081.html) | sure |
| 10.60 | 12.30 | Ulleri to Banthanti | slabs | .5 | Cobbled village, then a staircase cut from stone. [Ulleri to Ghorepani](https://nepalalternativetreks.com/ulleri-to-ghorepani/), [Nomadasaurus, Poon Hill 2018](https://www.nomadasaurus.com/poon-hill-trek-nepal/), [Tikhedhunga to Ghorepani](https://nepalalternativetreks.com/tikhedhunga-to-ghorepani/) | fairly sure |
| 12.30 | 15.04 | forest above Banthanti | forest | .35 | Earth, leaves and rough stones in mossy forest. [photo, March 2021](https://amritpatel.netlify.app/posts/2021-03-27-poon-hill/poon-hill-19_hu24b5c933acdbaf02c4e11d0ccd9b8d05_3966664_1024x0_resize_q75_box.jpg), [Ulleri to Ghorepani](https://nepalalternativetreks.com/ulleri-to-ghorepani/) | fairly sure |
| 15.04 | 17.89 | to below Ghorepani | road | 0 | Map: road, unpaved. Diaries speak of forest path and steps close by. [Ulleri to Ghorepani](https://nepalalternativetreks.com/ulleri-to-ghorepani/) | fairly sure |
| 17.89 | 18.42 | Ghorepani | slabs | .4 | Steps between the lodges. [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431) | fairly sure |
| 18.42 | 19.45 | up Poon Hill | slabs | .9 | Mostly stone stairs, 700 to 800 steps in one guess. [Nomadasaurus, Poon Hill 2018](https://www.nomadasaurus.com/poon-hill-trek-nepal/), [steps to Poon Hill](https://dev.to/alice_jenkins_2a2980b9d4f/counting-every-step-how-many-stairs-lead-from-ghorepani-to-poon-hill-5d2) | sure |
| 19.45 | 19.80 | Poon Hill top | dirt | 0 | Trodden hilltop | a guess |
| 19.80 | 20.90 | down Poon Hill | slabs | .9 | Same hill, same stairs. [Nomadasaurus, Poon Hill 2018](https://www.nomadasaurus.com/poon-hill-trek-nepal/) | fairly sure |
| 20.90 | 21.40 | Ghorepani pass | slabs | .3 | Between the lodges | a guess |
| 21.40 | 22.50 | climb to Deurali pass | forest | .35 | Steady climb in rhododendron forest, damp. [Ghorepani to Ghandruk, 2014](https://www.gigaplaces.com/en/article-hike-ghorapani-tadapani-ghandruk/?amp=1), [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431) | fairly sure |
| 22.50 | 23.00 | Deurali pass | slabs | .1 | Flagstones laid across a grassy clearing. [photo, March 2021](https://amritpatel.netlify.app/posts/2021-03-27-poon-hill/poon-hill-34_hud3f7dbef48ea5c95ab1a4f5de2d51c29_2894076_1024x0_resize_q75_box.jpg) | fairly sure |
| 23.00 | 24.20 | along the ridge | forest | .05 | Ridge in forest. [Happiest Outdoors, Sep 2016](https://happiestoutdoors.ca/trekking-annapurna-base-camp/) | fairly sure |
| 24.20 | 26.85 | down beside the stream | forest | .35 | Steep, muddy, wet stones. [view of the stream beside it, by Sep 2014](https://cdn.gigaplaces.com/storage_thumbs/5218/5218_600_0_60.jpg), [Ghorepani to Ghandruk, 2014](https://www.gigaplaces.com/en/article-hike-ghorapani-tadapani-ghandruk/?amp=1) | fairly sure |
| 26.85 | 27.15 | Ban Thanti | slabs | .1 | Lodge yards | a guess |
| 27.15 | 28.04 | forest | forest | .15 | Streams and small bridges. [Ghorepani to Ghandruk, 2014](https://www.gigaplaces.com/en/article-hike-ghorapani-tadapani-ghandruk/?amp=1) | fairly sure |
| 28.04 | 28.38 | stairs down | slabs | 1 | Map: steps. [Ghorepani to Ghandruk, 2014](https://www.gigaplaces.com/en/article-hike-ghorapani-tadapani-ghandruk/?amp=1) | sure |
| 28.38 | 29.05 | stairs up to Tadapani | slabs | .8 | Broad stone stair in forest, with mules on it. [photo, by Sep 2014](https://cdn.gigaplaces.com/storage_thumbs/5221/5221_600_0_60.jpg), [Ghorepani to Ghandruk, 2014](https://www.gigaplaces.com/en/article-hike-ghorapani-tadapani-ghandruk/?amp=1) | sure |
| 29.05 | 29.50 | Tadapani | slabs | .2 | Stone paved paths between the lodges. [Tikhedhunga to Ghorepani](https://nepalalternativetreks.com/tikhedhunga-to-ghorepani/) | fairly sure |
| 29.50 | 31.43 | down to Chuile | forest | .5 | Stone steps through jungle. [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431) | fairly sure |
| 31.43 | 31.85 | Chuile | slabs | .9 | Map: steps, in three pieces | sure |
| 31.85 | 32.70 | down to the river | forest | .5 | Drops steeply through forest. [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431) | fairly sure |
| 32.70 | 35.60 | Gurjung | dirt | .3 | Fields and steps. [Happiest Outdoors, Sep 2016](https://happiestoutdoors.ca/trekking-annapurna-base-camp/) | a guess |
| 35.60 | 37.45 | along the hillside | dirt | .1 | Level path between fields | a guess |
| 37.45 | 39.82 | Chhomrong stairs, down and up | slabs | 1 | Wide stone stairs. Map: 1.9 km of steps. Counts run from 2,000 to 2,550. [photo, Sep 2016](https://happiestoutdoors.ca/wp-content/uploads/2016/10/IMG_9162-768x1024.jpg), [TravelBlog, Nov 2019](https://www.travelblog.org/Asia/Nepal/Annapurna/blog-1044573.html), [Stars and Stripes, Oct 2026](https://www.stripes.com/living/pacific_travel/2026-10-29/annapurna-base-camp-nepal-23235081.html), [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431) | sure |
| 39.82 | 40.70 | to lower Sinuwa | dirt | .45 | Steep, with more stairs. [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431), [Happiest Outdoors, Sep 2016](https://happiestoutdoors.ca/trekking-annapurna-base-camp/) | fairly sure |
| 40.70 | 42.00 | up to Sinuwa | slabs | .8 | Long stone stairs with earth showing between. [photo, on the web since Sep 2022](https://stingynomads.com/wp-content/uploads/2022/09/Stairs-Annapurna-Base-Camp-trek-itinerary.jpg), [Stingy Nomads, ABC](https://stingynomads.com/?p=28383) | sure |
| 42.00 | 44.53 | forest above the Modi Khola | forest | .15 | Small rocks and roots, shade. [Nepal Hiking Team, Sinuwa to Deurali](https://www.nepalhikingteam.com/story/lower-sinuwa-to-deurali), [Stingy Nomads, ABC](https://stingynomads.com/?p=28383) | fairly sure |
| 44.53 | 45.15 | stairs down to Bamboo | slabs | .95 | Map: steps for the first 290 m. [Nepal Hiking Team, Sinuwa to Deurali](https://www.nepalhikingteam.com/story/lower-sinuwa-to-deurali), [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431) | sure |
| 45.15 | 45.45 | Bamboo | slabs | .1 | Flagged lodge yards. [photos, on the web since Nov 2023](https://nht-api.nepalhikingteam.com/media/attachments/collage-d3-34d0d7-2.jpg) | fairly sure |
| 45.45 | 47.30 | bamboo forest | forest | .35 | Dark earth, flat stones and short flights of steps. [photos, on the web since Nov 2023](https://nht-api.nepalhikingteam.com/media/attachments/collage-d3-34d0d7-2.jpg), [Nepal Hiking Team, Sinuwa to Deurali](https://www.nepalhikingteam.com/story/lower-sinuwa-to-deurali) | sure |
| 47.30 | 47.60 | Dovan | slabs | .1 | Lodge yards | a guess |
| 47.60 | 50.15 | to Himalaya | forest | .35 | Stone cut stairs and large boulders by turns. [Nepal Hiking Team, Sinuwa to Deurali](https://www.nepalhikingteam.com/story/lower-sinuwa-to-deurali), [photos, on the web since Nov 2023](https://nht-api.nepalhikingteam.com/media/attachments/collage-d3-34d0d7-2.jpg) | fairly sure |
| 50.15 | 50.40 | Himalaya | slabs | .2 | Lodge yards | a guess |
| 50.40 | 51.60 | to Hinku Cave | rock | .4 | Steeper and rockier, grit and rock under the overhang. [photo, on the web since Nov 2023](https://nht-api.nepalhikingteam.com/media/attachments/collage-d3x2-fabee4-0.jpg), [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431), [Nepal Hiking Team, Sinuwa to Deurali](https://www.nepalhikingteam.com/story/lower-sinuwa-to-deurali) | fairly sure |
| 51.60 | 52.20 | avalanche fans | boulders | .15 | Stones brought down by avalanches. [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431) | fairly sure |
| 52.20 | 52.45 | Deurali | slabs | .3 | Lodge yards | a guess |
| 52.45 | 54.60 | up the gorge | boulders | .2 | Climbs steeply among boulders. [Exodus, Annapurna Sanctuary notes](https://www.exodus.co.uk/tripnotes/tns/10431), [photos, on the web since Nov 2023](https://nht-api.nepalhikingteam.com/media/attachments/collage-d4-202e16.jpg) | fairly sure |
| 54.60 | 55.95 | to Machhapuchhre Base Camp | gravel | .25 | Uneven rocky ground and some rough stairs. [Nepal Hiking Team, Deurali to ABC](https://www.nepalhikingteam.com/story/deurali-to-abc) | fairly sure |
| 55.95 | 56.15 | Machhapuchhre Base Camp | slabs | .4 | Map: 40 m of steps | fairly sure |
| 56.15 | 58.80 | the sanctuary | grass | .05 | Worn earth line in yellow grass, flat stones here and there, once between two great rocks. [photos, on the web since Nov 2023](https://nht-api.nepalhikingteam.com/media/attachments/collage-d4-202e16.jpg), [photo, on the web since Nov 2023](https://nht-api.nepalhikingteam.com/media/attachments/day-4-deurali-to-abc-via-mbc-24-a958bd.jpg), [photo, spring 2018](https://directus.outdoorukraine.com/assets/69472a04-e9e4-4826-aef9-39677d55f09b), [Stingy Nomads, ABC](https://stingynomads.com/?p=28383) | sure |
| 58.80 | 59.05 | Annapurna Base Camp | dirt | .2 | Trodden ground by the lodges | a guess |

## Mardi Himal

Rests on: photos and diaries from 2021 to 2023. New stone stairs were being laid then from Low Camp to the viewpoint, so there may be more of them now. Past the upper viewpoint it is a guess.

| from km | to km | where | kind | steps | what it rests on | how sure |
|---|---|---|---|---|---|---|
| 0.00 | 0.54 | Kande | road | 0 | Map: gravel street | sure |
| 0.54 | 1.70 | the stairs from Kande | slabs | .9 | Straight up a stair for 40 to 45 minutes. [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645), [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html), [Hiking Project, Mardi](https://hikingproject.com/trail/7048293/mardi-himal-base-camp-trek) | sure |
| 1.70 | 2.15 | to Australian Camp | slabs | .3 | Stone paved way. [Hiking Project, Mardi](https://hikingproject.com/trail/7048293/mardi-himal-base-camp-trek) | fairly sure |
| 2.15 | 2.50 | Australian Camp | grass | 0 | Grassy clearing with lodges. [Hamro Gantabya](https://hamrogantabya.com/trek-mardi-himal.html) | fairly sure |
| 2.50 | 3.40 | to Pothana | forest | .2 | Mostly level forest. [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645) | fairly sure |
| 3.40 | 3.80 | Pothana | slabs | .1 | Village street | a guess |
| 3.80 | 4.27 | after Pothana | dirt | .15 | Map: path. Walkers met road building here. [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html) | fairly sure |
| 4.27 | 4.55 | road | road | 0 | Map: track. [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html), [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645) | sure |
| 4.55 | 5.45 | to Pittam Deurali | slabs | .3 | Flagged path in forest. The photo is from this day, and the spot is not exact. [photo, 27 Feb 2023](https://www.team-bhp.com/forum/attachments/travelogues/2431778d1679465256-trek-report-my-solo-trekking-adventure-mardi-himal-nepal-day23thetrail1.jpg), [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645) | fairly sure |
| 5.45 | 5.75 | Pittam Deurali | dirt | 0 | Bare yard, flagstones by the lodges. [photo, 7 Dec 2021, in this diary](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html) | fairly sure |
| 5.75 | 6.45 | ridge forest | forest | .05 | Mostly flat jungle path. Map: unpaved. [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645), [diary, Apr 2022](https://wanderlustprincessvidya.blogspot.com/2022/06/mardi-himal-base-camp.html) | fairly sure |
| 6.45 | 7.10 | steep pitch | forest | .35 | 25 minutes of steep climb. [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html), [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645) | fairly sure |
| 7.10 | 9.50 | Lovely Hill | forest | 0 | Earth under leaves, roots to climb over. Map: unpaved. [photo, 28 Feb 2023](https://www.team-bhp.com/forum/attachments/travelogues/2431785d1679465659-trek-report-my-solo-trekking-adventure-mardi-himal-nepal-day33.jpg), [diary, Apr 2022](https://wanderlustprincessvidya.blogspot.com/2022/06/mardi-himal-base-camp.html), [Team-BHP diary, Feb 2023](https://www.team-bhp.com/forum/travelogues/263800-trek-report-my-solo-trekking-adventure-mardi-himal-nepal.html) | sure |
| 9.50 | 10.55 | dip and climb | forest | .2 | Forest. Our heights drop 90 m and climb back. [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645) | a guess |
| 10.55 | 13.30 | long forest | forest | 0 | Wide earth path under rhododendron. Map: unpaved. [photo, 28 Feb 2023](https://www.team-bhp.com/forum/attachments/travelogues/2431785d1679465659-trek-report-my-solo-trekking-adventure-mardi-himal-nepal-day33.jpg), [Hiking Project, Mardi](https://hikingproject.com/trail/7048293/mardi-himal-base-camp-trek) | sure |
| 13.30 | 13.65 | Forest Camp | dirt | .05 | Clearing | a guess |
| 13.65 | 15.40 | to Rest Camp | forest | .35 | Climbs stiffly, partly on steps. [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html) | fairly sure |
| 15.40 | 16.90 | to Low Camp | forest | .25 | Roots, rough steps. [diary, Apr 2022](https://wanderlustprincessvidya.blogspot.com/2022/06/mardi-himal-base-camp.html), [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645) | fairly sure |
| 16.90 | 17.15 | Low Camp | dirt | .1 | Clearing | a guess |
| 17.15 | 18.45 | to Badal Danda | slabs | .85 | Very steep, on a new stair. [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html), [diary, Apr 2022](https://wanderlustprincessvidya.blogspot.com/2022/06/mardi-himal-base-camp.html) | fairly sure |
| 18.45 | 18.80 | Badal Danda | grass | .05 | Open grass ridge. [Hamro Gantabya](https://hamrogantabya.com/trek-mardi-himal.html) | fairly sure |
| 18.80 | 20.90 | the ridge to High Camp | slabs | .4 | New laid stone, short stairs and bare earth by turns. [photo, 8 Dec 2021, in this diary](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html), [photo, 22 Apr 2022, in this diary](https://wanderlustprincessvidya.blogspot.com/2022/06/mardi-himal-base-camp.html), [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645) | sure |
| 20.90 | 21.45 | High Camp | dirt | .1 | Trodden ground between the lodges | a guess |
| 21.45 | 23.00 | above High Camp | slabs | .5 | Built ledge with a rail in black rock, then steps. [photo, 1 Mar 2023](https://www.team-bhp.com/forum/attachments/travelogues/2431805d1679466009-trek-report-my-solo-trekking-adventure-mardi-himal-nepal-d410.jpg), [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html) | fairly sure |
| 23.00 | 23.55 | to the lower viewpoint | slabs | .9 | Steep new stone stair turning back on itself. The spot is placed by slope, 29 percent here. [photo, 23 Apr 2022, in this diary](https://wanderlustprincessvidya.blogspot.com/2022/06/mardi-himal-base-camp.html), [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645), [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html) | fairly sure |
| 23.55 | 25.30 | to the upper viewpoint | slabs | .6 | The new stone steps carry on, with broken stone packed like crazy paving, and mud. [Sujoy Das, Dec 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html), [diary, Apr 2022](https://wanderlustprincessvidya.blogspot.com/2022/06/mardi-himal-base-camp.html), [Full Time Explorer, 2021](https://fulltimeexplorer.com/?p=51645) | fairly sure |
| 25.30 | 26.30 | beyond the viewpoint | grass | .05 | Narrow line on a rocky, open ridge. [Hamro Gantabya](https://hamrogantabya.com/trek-mardi-himal.html), [GearJunkie, 2022](https://gearjunkie.com/outdoor/how-to-hike-mardi-himal-nepal) | a guess |
| 26.30 | 26.98 | Mardi Himal Base Camp | boulders | .05 | Steep and rocky. [The Longest Way Home](https://www.thelongestwayhome.com/travel-resources/trekking/mardi-himal-trek.html), [GearJunkie, 2022](https://gearjunkie.com/outdoor/how-to-hike-mardi-himal-nepal) | a guess |

## Everest Base Camp

Rests on: 1.1 km that the map marks as steps, photos from 2013, 2018, 2019, 2024 and 2025 (one with a map position on the path), and trip reports for the glacier end. Village streets without a photo are guesses.

| from km | to km | where | kind | steps | what it rests on | how sure |
|---|---|---|---|---|---|---|
| 0.00 | 0.54 | Lukla | slabs | .1 | Cut flagstones, then rough paving. Map: paving stones. [photo, 28 Apr 2025](https://folio.furman.edu/peripatos/assets/images/05_Nepal_2025/01_The_Trek_Day_by_Day/Lukla_main_street_IMG_5164.jpg) | sure |
| 0.54 | 2.25 | below Lukla | dirt | .15 | Earth and grit. Map: unpaved for 1.1 km. [photo, 28 Apr 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Lukla_to_Phakding_2013-04-28_09-26-49.jpg) | fairly sure |
| 2.25 | 2.55 | Cheplung | slabs | .2 | Village street | a guess |
| 2.55 | 4.45 | to Nurning Ghat | dirt | .2 | Earth, rough stones and short flights of steps. [photo, 28 Apr 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Lukla_to_Phakding_2013-04-28_09-26-49.jpg), [photo, 25 Mar 2018](https://commons.wikimedia.org/wiki/File:Nepal_2018-03-25_%2839923276870%29.jpg) | fairly sure |
| 4.45 | 5.10 | after Nurning Ghat | slabs | 0 | Rounded stones set in earth between low walls (the photo is 9 m from our path, at 4.8 km). [photo with a map position, 2 Nov 2019](https://commons.wikimedia.org/wiki/File:Trek_to_Everest.jpg) | sure |
| 5.10 | 7.00 | to Phakding | gravel | .15 | Wide, sandy earth with broken slabs. [photo, 25 Mar 2018](https://commons.wikimedia.org/wiki/File:Nepal_2018-03-25_%2839923276870%29.jpg) | fairly sure |
| 7.00 | 7.75 | Phakding | slabs | .1 | Flagstones from wall to wall. [photo, 28 Apr 2025](https://folio.furman.edu/peripatos/assets/images/05_Nepal_2025/01_The_Trek_Day_by_Day/Phakding_trail_stupa_IMG_5200.jpg) | sure |
| 7.75 | 10.70 | along the Dudh Kosi | dirt | .15 | Ups and downs on earth. [Furman trek diary, 29 Apr 2025](https://folio.furman.edu/peripatos/05_Nepal_2025/01_The_Trek_Day_by_Day/day-2-phakding-to-namche.html) | fairly sure |
| 10.70 | 11.25 | Benkar | slabs | .1 | Village street | a guess |
| 11.25 | 12.11 | to Monjo | dirt | .2 | Earth ledge with a rail, the odd slab. [photo, 29 Apr 2025](https://folio.furman.edu/peripatos/assets/images/05_Nepal_2025/01_The_Trek_Day_by_Day/Phakding_trail_mountainview_IMG_5307.jpg) | sure |
| 12.11 | 12.36 | stairs | slabs | .95 | Map: steps | sure |
| 12.36 | 13.18 | Monjo and the park gate | slabs | .5 | Map: steps and paving stones at the gate, then down to the bridge | fairly sure |
| 13.18 | 13.70 | Jorsale | slabs | .1 | Village street | a guess |
| 13.70 | 14.84 | the river flat | gravel | 0 | River stones and loose dust. The old path had washed out, and in April 2025 people walked new lines cut in the dust. [Furman trek diary, 29 Apr 2025](https://folio.furman.edu/peripatos/05_Nepal_2025/01_The_Trek_Day_by_Day/day-2-phakding-to-namche.html) | sure |
| 14.84 | 15.09 | stairs to the Hillary Bridge | slabs | 1 | Map: steps | sure |
| 15.09 | 15.85 | stairs above the bridge | slabs | .95 | Map: 580 m of steps. Rough stone in 2013, new concrete in 2025. [photo, 29 Apr 2025](https://folio.furman.edu/peripatos/assets/images/05_Nepal_2025/01_The_Trek_Day_by_Day/Hillary_bridge_concrete_stairs_IMG_5422.jpg), [photo, 29 Apr 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Phakding_to_Namche_Bazar_2013-04-29_12-46-33.jpg), [Furman trek diary, 29 Apr 2025](https://folio.furman.edu/peripatos/05_Nepal_2025/01_The_Trek_Day_by_Day/day-2-phakding-to-namche.html) | sure |
| 15.85 | 17.30 | the Namche hill | dirt | .3 | Dust, loose stones and bare rock under pines. [photo, 29 Apr 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Phakding_to_Namche_Bazar_2013-04-29_12-59-32.jpg), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | sure |
| 17.30 | 18.15 | Namche Bazaar | slabs | .8 | Stone stairs and flagstones. [photo, 29 Apr 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Phakding_to_Namche_Bazar_2013-04-29_14-51-50.jpg), [A Social Nomad, Monjo to Namche](https://asocialnomad.com/nepal/monjo-to-namche/) | sure |
| 18.15 | 21.40 | the high path | dirt | .1 | Very wide. Dust, with long patches of laid stone. [photo, 2 May 2025](https://folio.furman.edu/peripatos/assets/images/05_Nepal_2025/01_The_Trek_Day_by_Day/Deboche_wide_trail_IMG_5700.jpg) | sure |
| 21.40 | 21.85 | Kyangjuma | slabs | .2 | Lodge yards | a guess |
| 21.85 | 23.00 | down from Kyangjuma | dirt | .15 | Steep and dusty. [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | fairly sure |
| 23.00 | 24.33 | to Phunki Thanga | rock | .45 | Rough rock underfoot and a tall stair along a cliff. The day is exact, and the spot is not. [photo, 2 May 2025](https://folio.furman.edu/peripatos/assets/images/05_Nepal_2025/01_The_Trek_Day_by_Day/Deboche_trail_IMG_5743.jpg), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | fairly sure |
| 24.33 | 26.75 | the Tengboche hill | dirt | .3 | Dusty zigzags with stones, pine and rhododendron. [photo, 1 May 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Namche_Bazar_to_Tengboche_2013-05-01_12-53-06.jpg), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | fairly sure |
| 26.75 | 27.10 | Tengboche | grass | 0 | Worn turf and earth before the monastery. [photo, 1 May 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Namche_Bazar_to_Tengboche_2013-05-01_14-03-05.jpg) | sure |
| 27.10 | 29.35 | Deboche | forest | .1 | Rhododendron forest. [Hiking Project, Everest](https://hikingproject.com/trail/7020373/everest-base-camp-trek) | fairly sure |
| 29.35 | 30.45 | climb to Pangboche | dirt | .35 | Path on the valley side, a broad stair to a gate. [photo, on the web since Apr 2023](https://www.weseektravel.com/wp-content/uploads/2023/04/trekking-to-dingboche-island-peak-trek-9-1024x683.jpg) | fairly sure |
| 30.45 | 31.00 | Pangboche | slabs | .15 | Village street | a guess |
| 31.00 | 33.00 | above Pangboche | gravel | .1 | Light grit on a ledge with a low wall. [photo, May 2025](https://folio.furman.edu/peripatos/assets/images/05_Nepal_2025/01_The_Trek_Day_by_Day/Pangboche_trail_to_EBC_IMG_5954.jpg) | sure |
| 33.00 | 35.30 | Shomare | sand | 0 | Deep soft sand in the photo, somewhere on this walk. [photo, 2 May 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Tengboche_to_Dingboche_2013-05-02_08-44-52.jpg) | fairly sure |
| 35.30 | 35.45 | down to the bridge | slabs | .7 | Map: 60 m of steps | fairly sure |
| 35.45 | 37.30 | to Dingboche | gravel | .1 | Open stony hillside | a guess |
| 37.30 | 38.20 | Dingboche | dirt | 0 | Map: dirt | sure |
| 38.20 | 41.70 | the shelf above Pheriche | dirt | 0 | Dry earth, thin turf and scattered stones. Map: unpaved. [photo, 4 May 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Dingboche_to_Lobuche_2013-05-04_09-10-17.jpg) | sure |
| 41.70 | 42.50 | Thukla | boulders | .05 | Stream bed and foot of the moraine | fairly sure |
| 42.50 | 43.60 | the Thukla hill | boulders | .1 | Steep up the end moraine. [photo, 4 May 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Dingboche_to_Lobuche_2013-05-04_12-01-36.jpg), [Hiking Project, Everest](https://hikingproject.com/trail/7020373/everest-base-camp-trek), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | sure |
| 43.60 | 45.80 | Lobuche | gravel | 0 | Stony earth beside the glacier. [photo, 4 May 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Dingboche_to_Lobuche_2013-05-04_12-01-36.jpg), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | fairly sure |
| 45.80 | 47.60 | after Lobuche | gravel | 0 | Gentle and gritty beside the moraine. [Halfway Anywhere, 2015](https://www.halfwayanywhere.com/trails/everest-base-camp/day-9-lobuche-to-gorak-shep), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | fairly sure |
| 47.60 | 49.75 | the side moraine | boulders | .05 | A gritty lane through heaps of boulders, loose scree. [photo, 5 May 2013](https://commons.wikimedia.org/wiki/File:Sagarmatha_National_Park-Lobuche_to_Gorak_Shep_2013-05-05_08-31-28.jpg), [Halfway Anywhere, 2015](https://www.halfwayanywhere.com/trails/everest-base-camp/day-9-lobuche-to-gorak-shep), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | sure |
| 49.75 | 50.30 | Gorak Shep | sand | 0 | Dry sandy lake bed. [Halfway Anywhere, 2015](https://www.halfwayanywhere.com/trails/everest-base-camp/day-9-lobuche-to-gorak-shep), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | sure |
| 50.30 | 51.35 | Kala Patthar, lower slope | gravel | 0 | Loose dirt, grit and small stones. [Kala Patthar path](https://www.bestheritagetour.com/blog/trail-from-gorakshep-to-kala-patthar), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | sure |
| 51.35 | 52.05 | Kala Patthar, top | boulders | 0 | Field of black blocks. [photo, on the web since Aug 2019](https://www.weseektravel.com/wp-content/uploads/2019/08/kala-patthar-viewpoint-1-1024x682.jpg), [Kala Patthar path](https://www.bestheritagetour.com/blog/trail-from-gorakshep-to-kala-patthar) | sure |
| 52.05 | 53.10 | back down | gravel | 0 | Same way. [Kala Patthar path](https://www.bestheritagetour.com/blog/trail-from-gorakshep-to-kala-patthar) | sure |
| 53.10 | 53.65 | Gorak Shep again | sand | 0 | Across the lake bed. [path to base camp](https://www.bestheritagetour.com/blog/trail-from-gorakshep-to-ebc), [We Seek Travel, Everest days](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | sure |
| 53.65 | 54.80 | along the moraine top | gravel | 0 | Rocky and sandy. [view from beside the path, 2019](https://commons.wikimedia.org/wiki/File:Gorak_Shep_to_Everest_Base_Camp_2019.jpg), [Triptins, base camp](https://triptins.com/gorak-shep-to-everest-base-camp/) | fairly sure |
| 54.80 | 56.70 | boulder field | boulders | 0 | A single line among granite blocks. [path to base camp](https://www.bestheritagetour.com/blog/trail-from-gorakshep-to-ebc), [Triptins, base camp](https://triptins.com/gorak-shep-to-everest-base-camp/) | fairly sure |
| 56.70 | 57.33 | Everest Base Camp | scree | 0 | Loose grit rolling over ice. [all-round photo at base camp, 30 Apr 2024](https://commons.wikimedia.org/wiki/File:Mapillary_%28gallimaps%29_2024-04-30_07H08M44S500_%28769652588701879_at_rRikwTcQ7W9zA8F5x4SpIe_with_Labpano_Pilot_Era%29.jpg), [path to base camp](https://www.bestheritagetour.com/blog/trail-from-gorakshep-to-ebc) | sure |

## Are our climbs too flat?

"Ours" is the walking height in the trek files, every 10 m. Up and down count only changes of more than 5 m. "Steepest" is over 500 m, then over 100 m.

| climb or descent | published | ours | steepest 500 m | steepest 100 m |
|---|---|---|---|---|
| **Everest:** Hillary Bridge to Namche | [about 600 m up](https://www.weseektravel.com/everest-base-camp-trek-itinerary/) | 596 m up in 2.6 km | 31% | 37% |
| Phunki Thanga to Tengboche | [about 600 m up](https://www.komoot.com/highlight/4399035), or [3,311 to 3,843 m, so 532 m](https://www.hikingproject.com/trail/7022090/khumjung-to-tengboche) | 544 m up in 2.4 km | 28% | 31% |
| Thukla to the memorials | [45 steep minutes](https://www.weseektravel.com/everest-base-camp-trek-itinerary/), no height given | 230 m up in 1.1 km | 27% | 29% |
| Lobuche to Gorak Shep | [220 m up, 4.3 km](https://www.halfwayanywhere.com/trails/everest-base-camp/day-9-lobuche-to-gorak-shep) | 235 m up in 4.5 km | 16% | 26% |
| Gorak Shep to Kala Patthar | [about 400 m up in 1.5 km, to the 5,545 m viewpoint](https://www.bestheritagetour.com/blog/trail-from-gorakshep-to-kala-patthar) | 446 m up in 1.8 km, to 5,597 m | 34% | 38% |
| Gorak Shep to base camp | [about 200 m up, 3.5 to 4.3 km](https://www.bestheritagetour.com/blog/trail-from-gorakshep-to-ebc) | 137 m up in 3.9 km | 9% | 15% |
| **Annapurna:** Tikhedhunga to Ulleri | [3,280 steps](https://summitpost.org/naya-pul-route/160788), [510 m up](https://nepalalternativetreks.com/tikhedhunga-to-ghorepani/) | 524 m up in 2.0 km | 39% | 41% |
| Ulleri to Ghorepani | [800 to 900 m up, 8 to 9 km](https://nepalalternativetreks.com/ulleri-to-ghorepani/) | 832 m up in 7.9 km | 22% | 24% |
| Ghorepani to Poon Hill | [360 m up in 1 km](https://nepalalternativetreks.com/tikhedhunga-to-ghorepani/) | 307 m up in 1.3 km | 28% | 31% |
| Top of Chhomrong down to its river | [2,500 stone steps](https://www.stripes.com/living/pacific_travel/2026-10-29/annapurna-base-camp-nepal-23235081.html), or [about 2,000](https://happiestoutdoors.ca/trekking-annapurna-base-camp/) | 438 m down in 1.8 km | 31% | 39% |
| Lower Sinuwa to Deurali | [1,396 m up, 341 m down, 14 km](https://stingynomads.com/?p=28383) | 1,241 m up, 179 m down, 11.8 km | 31% | 37% |
| Deurali to Annapurna Base Camp | [954 m up, 58 m down, 9 km](https://stingynomads.com/?p=28383) | 952 m up, 6 m down, 6.8 km | 23% | 27% |
| **Mardi:** Kande to Australian Camp | [40 minutes straight up stairs from 1,770 m](https://fulltimeexplorer.com/?p=51645) to [2,045 m](https://hamrogantabya.com/trek-mardi-himal.html), so 275 m | 326 m up in 2.4 km | 31% | 36% |
| Forest Camp to Low Camp | [about 400 m up](https://fulltimeexplorer.com/?p=51645) | 555 m up in 3.5 km | 24% | 31% |
| Low Camp to High Camp | [2,990 to 3,580 m, so 590 m](https://www.thelongestwayhome.com/travel-resources/trekking/mardi-himal-trek.html), [4 km](https://gearjunkie.com/outdoor/how-to-hike-mardi-himal-nepal) | 536 m up in 4.1 km | 24% | 30% |
| High Camp to Mardi Himal Base Camp | [about 1,000 m up in 5 km](https://www.thelongestwayhome.com/travel-resources/trekking/mardi-himal-trek.html) | 937 m up in 5.8 km | 36% | 41% |
| **Manaslu:** Machha Khola to Jagat | [900 m up, 400 m down, 20 km](https://www.weseektravel.com/manaslu-circuit-itinerary/) | 1,008 m up, 510 m down, 16.7 km | 27% | 38% |
| Deng to Namrung | [1,400 m up, 600 m down, 19 km](https://www.weseektravel.com/manaslu-circuit-itinerary/) | 1,177 m up, 461 m down, 16.8 km | 33% | 38% |
| Namrung to Shyala | [1,100 m up, 350 m down, 16.5 km](https://www.weseektravel.com/manaslu-circuit-itinerary/) | 1,042 m up, 140 m down, 12.9 km | 22% | 26% |
| Samdo to Dharmasala | [505 m up, 60 m down, 6.1 km](https://www.weseektravel.com/manaslu-circuit-itinerary/) | 604 m up in 6.0 km | 20% | 25% |
| Dharmasala to Larkya La | [about 750 m up](https://www.weseektravel.com/larkya-la-pass/) | 683 m up in 7.0 km | 22% | 23% |
| Larkya La to Bimthang | [1,500 m down, or 1,386 m by its own two heights](https://www.weseektravel.com/larkya-la-pass/) | 1,435 m down in 8.5 km | 32% | 36% |
| Bimthang to Tilije | [1,700 m down, 220 m up, 20 km](https://www.weseektravel.com/manaslu-circuit-itinerary/) | 1,549 m down, 104 m up, 18.2 km | 27% | 39% |

**The big climbs are right.** Most come out within about 15 percent of what people publish. Three do not: the way to Everest base camp is low, and the climbs to Australian Camp and to Low Camp are high, because our Kande and our Forest Camp sit lower than in the guides. Ulleri is a good check: 3,280 steps over our 524 m makes 16 cm a step, which is what a step is. Published walks are often longer than ours and go up and down more, which fits our smoothing, GPS wobble and side trips.

**The short steep pieces are missing, and the tool does that on purpose.** `tools/build_trek.py` trims the path so that it does not climb steeper than 42 percent for long (`steady`, `g=.42`), and then smooths it over about 80 m. So on none of the four treks does any 20 m piece reach more than 42 percent, and the steepest 20 m is almost the same as the steepest 100 m. Real staircases are steeper than that in places: a stair of 16 cm up and 28 cm forward is 57 percent. Hiking Project gives a steepest grade of [62 percent on Everest](https://hikingproject.com/trail/7020373/everest-base-camp-trek) and [75 percent on Mardi](https://hikingproject.com/trail/7048293/mardi-himal-base-camp-trek), though numbers like these come from GPS and can run high. The ground data has one height every 30 m, so it cannot show a single flight of stairs either. Where `steps` is high, the drawing can put the flights and landings back without touching the total climb.

**Two tops are low.** Kala Patthar stands at 5,597 m here and 5,644 m in guidebooks. Base camp is 5,287 m here and 5,364 m in guidebooks.

## The ground changes

- New stone stairs were being laid on Mardi Himal [in December 2021](https://sujoyrdas.blogspot.com/2022/01/mardi-himal-trek-nepal-december-2021.html), and stone stairs were planned on steep parts [up to Machhapuchhre Base Camp](https://tourisminfonepal.com/?p=35442).
- On Everest the stairs above the Hillary Bridge were rough stone in 2013 and concrete in 2025.
- On Manaslu the road grows every year. Floods on 11 October 2026 [damaged the way between Khorlabesi and Salleri](https://kathmandupost.com/national/2026/10/25/tourism-resumes-in-manaslu-after-budhi-gandaki-floods), which our line still shows as it was before.
