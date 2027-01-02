# Himal Walk

Virtual treks in Nepal that run in the browser. Walk one at [utsabpant.com/himal-walk](https://utsabpant.com/himal-walk/). You follow a trekker, or look through their eyes, over the whole Manaslu Circuit, up to Annapurna Base Camp by Ghorepani and Poon Hill, up the ridge to Mardi Himal Base Camp, or from Lukla to Everest Base Camp by Kala Patthar, along the path as it is mapped, over the real shape of the land.

Four treks, 336 tea houses from public maps, a made-up tea house to dance in, a made-up guide called Maya who talks about pace, altitude and customs, a 3D map, winter, and a journal. It is free, needs no account, and runs on phones and computers.

![A trekker on the trail below snow mountains](picture.jpg)

Himal (हिमाल) is Nepali for a mountain that keeps its snow. Saved progress is stored under the app's first name, Kora, so please keep those names in the code.

**Want to help?** You don't need to write code. [CONTRIBUTING.md](CONTRIBUTING.md) is for guides, lodge owners, Nepali speakers and coders. The code is under the [MIT licence](LICENSE). The map data and letters keep their own terms: see [NOTICE.md](NOTICE.md).

## Run it on your computer

You need git, Python 3 and a browser with WebGL 2 (any current one). There is nothing to install or build.

```sh
git clone https://github.com/utsabpanta/himal-walk.git
cd himal-walk
python3 -m http.server 8000
```

Open http://localhost:8000. Opening `index.html` as a file doesn't work, because the app loads its parts as modules.

It loads the trek you pick: `treks/manaslu.pack` (6.1 MB), `treks/annapurna.pack` (3.6 MB), `treks/mardi.pack` (2.6 MB) or `treks/everest.pack` (4.3 MB). Winter loads a second file (1.5 to 4.4 MB) the first time it is switched on.

The links to the trek pages lead nowhere in this simple set-up, because those pages are made when the site is put together (Node 22 too):

```sh
python3 tools/site.py _site https://example.org/ picture.jpg
node tools/pages.mjs _site https://example.org/
python3 -m http.server 8000 --directory _site
```

## What is real

The path, rivers, villages, building footprints, bridges and peaks come from OpenStreetMap (through Overture Maps). The ground is Copernicus GLO-30 satellite height data, coloured with a Sentinel-2 photo from 26 October 2025 (28 October 2024 for Everest). Forest stands where ESA WorldCover says it does. Single trees, stones, the look of houses, flags, clouds and sounds are made up. The "What is real here" page in the app says this in full, with the credits the licences ask for. Keep those credits wherever the app goes.

## The 3D map

`src/map.js` is a camera over the same land: drag to move, turn, tilt, zoom, fly along the path, tap a village, a peak, the path or the ground. Looking round the map never moves the walker; "Walk from here" does.

## Tea houses

`src/lodges.js` holds 336 lodges and hotels within 300 m of the four paths, from OpenStreetMap building names and the places layer of Overture Maps (release 2026-12-16): 25 on the Manaslu Circuit, 88 on the way to Annapurna Base Camp, 28 on Mardi Himal and 195 on the way to Everest Base Camp. `tools/lodges.py` makes it. The records are far from complete and some are out of date, so the app says that a lodge may have closed or moved, never that it is open or good, and every lodge has the same signboard and the same card. Please keep it that way: these are real businesses.

The evening inside (`src/tea.js`, `src/teahouse.js`, `src/dance.js`, `src/music.js`) is made up and stands for no real lodge. It never opens from a real lodge's card. The dances are made up in the spirit of the hill dances and of shyabru, the Sherpa line dance; nobody who dances them has checked them yet. The tunes are made by rules and copy no song. There is a dance at every height, and no religious dance anywhere.

Real songs (`src/songs.js`) belong to their artists. Never put a recording, a copied tune or words of a song in this repository. The tea house only offers the artist's or the label's own upload on YouTube, in YouTube's player (`youtube-nocookie.com`), and always a plain link too. Nothing of YouTube's is loaded before the tap on a song, the page says what that tap means, the player stays at least 200 by 200 pixels with nothing over it, and it goes when you leave. To add a song: open the video's own page and check that the channel is the artist's or the label's own, not a fan's copy. Open `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json`: it gives title and channel, and answers 401 or 403 when the owner doesn't allow other pages to show it. Listen to all of it: something people dance to, nothing political, sexual, religious or mournful. Then add a line with the day you checked, run `node tests/page.test.mjs songs`, and look at the old lines again now and then, since videos get taken down.

## The guide

Maya walks a little ahead of you, says something now and then, points out mountains and answers questions ("Ask the guide", or a tap on Maya). `src/guide.js` holds every line and where it comes from: altitude from the Himalayan Rescue Association and the CDC Yellow Book, customs from the National Trust for Nature Conservation and the Rough Guide to Nepal. Maya is made up, and the app says so. Nobody from these valleys has checked the lines yet. Please change a line only with a source in hand, and never add doses of medicine. What Maya has told a visitor is kept in the browser under `kora-guide`.

## Advice

The notes on altitude, permits, guides, floods and avalanches are in `src/treks.js` (`SICK`, `ready`, `rest`, `after`), with the day they were checked. They go out of date: check them against the sources named in the app's "What is real here" page.

## The trek pages

Search engines can't read the 3D walk, so each trek has a plain page too, and Manaslu one in French and one in German. `tools/pages.mjs` makes them from `pages/content.mjs` (words, permit fees and their sources), `src/treks.js` and the trek files, and writes `sitemap.xml`. Permit fees and rules carry the day they were read: read the sources again before every season, and change the day with them. The French and German texts have not been read by a native speaker yet.

## Counting visits

`src/count.js` counts page views and a few things people do (setting out, finishing a day, tea, asking the guide, sharing) with GoatCounter, without cookies. It is off while `CODE` is empty. Put in the name of an account only once it is really registered. The notice to visitors, with "Don't count me", shows by itself when counting is on.

## Winter

Where snow lies comes from Sentinel-2 photos of 10 February 2020: about 37 km of the Manaslu path, between km 55 and km 109, about 8 km of the Annapurna path, nearly all of it above Himalaya, and about 8.5 km of the Mardi Himal path, from just below Low Camp up. The Everest trek uses a photo of 27 February 2020, with about 32 km of the path under it. Ice patches, boot prints and falling snow are made up on top of it. So are the walkers and the birds.

## Code

- `src/treks.js`: the list of treks and their walking days
- `src/pack.js`: opens a trek file and answers "how high is the ground here?"
- `src/trail.js`: the path, and the ledge it cuts in the ground
- `src/world.js`, `src/shaders.js`, `src/plants.js`, `src/day.js`: the drawing, in WebGL 2 with no libraries
- `src/trekker.js`: the walker's body, clothes and gait
- `src/animals.js`: mules and yaks, and how they walk
- `src/lodges.js`: lodges on public maps, made by `tools/lodges.py`
- `src/tea.js`, `src/teahouse.js`, `src/dance.js`, `src/music.js`: the evening in a made-up tea house
- `src/songs.js`: real songs for the tea house, by their artists' own YouTube uploads
- `src/guide.js`: what the guide says, when, and from which source
- `src/advice.js`: the comparison of the treks and the notes for a real trip
- `pages/`, `tools/pages.mjs`: the words, pictures and look of the trek pages
- `src/audio.js`: wind, water, steps and birds, made from numbers. `tests/sound.test.mjs` listens to them the way a phone's small speaker would
- `src/map.js`: the camera of the 3D map
- `src/count.js`: counting visits, off for now
- `src/gl.js`: small helpers for WebGL
- `src/main.js`, `index.html`, `app.css`: moving, buttons, journal

## Adding a trek

The app knows a trek only from its trek file and its entry in `src/treks.js`.

1. Write `tools/<name>.py`, like `tools/annapurna.py`: map zone, the detailed square, the box to fetch, the via points and the places.
2. In `tools/`, with `TREK_CACHE` set to a folder for downloads: `python3 overture.py <name>`, `python3 route.py <name>`, `python3 grids.py <name> dem cover sat:20251026:C sat:20200210:B:winter`, `python3 build_trek.py <name>`. Where small clouds lie on the trail, `python3 grids.py <name> patch:20251016:C` fills them from a clear photo of another day (Mardi Himal uses this one).
3. Add its days, stories and notes to `src/treks.js`, its facts to `src/advice.js`, and what Maya says there to `src/guide.js`.
4. Run `python3 lodges.py` in `tools/` for its tea houses.
5. Write its page in `pages/content.mjs`, and draw five pictures for `pages/img` with the app (1600 by 900, and a small `-s` one of 800 by 450).

The tools need Python with numpy, scipy, rasterio, shapely, pyproj, pyarrow and Pillow.

## Tests

You need Node 22. Four tests need nothing more, and the site only goes live when they pass:

```sh
node tests/data.test.mjs && node tests/gait.test.mjs && node tests/sound.test.mjs && node tests/pages.test.mjs
```

The rest drive the whole page and draw in 3D off screen. On Linux with Xvfb (`sudo apt-get install xvfb`):

```sh
npm install
npm test
```

They take about ten minutes. `tests/page.test.mjs` can run one part alone, like `xvfb-run -a node tests/page.test.mjs map`. The parts are named at its top.

`tests/room.mjs` draws the tea house, `tests/shot.mjs` draws real frames off screen (Linux with `xvfb-run`), and `tests/look.mjs` with `tests/look.py` lays the page's buttons and panels over them.

`tools/clip.sh` films the launch clip with the app itself (it also needs ffmpeg).

## Putting it live

A push to `main` makes the site with `tools/site.py` and puts it live at [utsabpant.com/himal-walk](https://utsabpant.com/himal-walk/) (`.github/workflows/deploy.yml`).
