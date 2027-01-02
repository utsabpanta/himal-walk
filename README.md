# Himal Walk

Virtual treks in Nepal that run in the browser. Walk one at [utsabpant.com/himal-walk](https://utsabpant.com/himal-walk/). You follow a trekker, or look through their eyes, over the whole Manaslu Circuit, up to Annapurna Base Camp by Ghorepani and Poon Hill, up the ridge to Mardi Himal Base Camp, from Lukla to Everest Base Camp by Kala Patthar, from Jumla to Rara Lake, or from Juphal to the blue lake of Shey Phoksundo, along the path as it is mapped, over the real shape of the land.

Six treks, 356 tea houses from public maps, a made-up tea house to dance in, a made-up guide called Maya who talks about pace, altitude and customs, a 3D map, winter, and a journal. It is free, needs no account, and runs on phones and computers.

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

On Windows, write `py` in place of `python3`, here and below.

Open http://localhost:8000. Opening `index.html` as a file doesn't work, because the app loads its parts as modules.

It starts to load the trek you walked last, or the Manaslu Circuit the first time, before you have picked one. Picking another loads that one: `treks/manaslu.pack` (6.1 MB), `treks/annapurna.pack` (3.6 MB), `treks/mardi.pack` (2.6 MB), `treks/everest.pack` (4.3 MB), `treks/rara.pack` (3.4 MB) or `treks/phoksundo.pack` (3.4 MB). Winter loads a second file (1.5 to 4.4 MB) the first time it is switched on.

The links to the trek pages lead nowhere in this simple set-up, because those pages are made when the site is put together. That needs Node 22 or newer. It runs beside the first one, at http://localhost:8001:

```sh
python3 tools/site.py _site https://example.org/ picture.jpg
node tools/pages.mjs _site https://example.org/
python3 -m http.server 8001 --directory _site
```

## What is real

The path, rivers, villages, bridges, peaks and most building footprints come from OpenStreetMap (through Overture Maps). Other footprints come from Microsoft Global ML Building Footprints and Google Open Buildings. The ground is Copernicus GLO-30 satellite height data, coloured with a Sentinel-2 photo from 26 October 2025 (28 October 2024 for Everest, 18 November 2024 for Rara and 19 October 2026 for Phoksundo). Forest stands where ESA WorldCover says it does. Single trees, stones, the look of houses, flags, clouds and sounds are made up. The "What is real here" page in the app says this in full, with the credits the licences ask for. Keep those credits wherever the app goes.

## The 3D map

`src/map.js` is a camera over the same land: drag to move, turn, tilt, zoom, fly along the path, tap a village, a peak, the path or the ground. Looking round the map never moves the walker; "Walk from here" does.

## Tea houses

`src/lodges.js` holds 356 lodges and hotels within 300 m of the six paths, from OpenStreetMap building names and the places layer of Overture Maps (release 2026-12-16): 25 on the Manaslu Circuit, 88 on the way to Annapurna Base Camp, 28 on Mardi Himal, 195 on the way to Everest Base Camp, and 10 each on the treks to Rara Lake and Shey Phoksundo, where few are mapped. `tools/lodges.py` makes it. The records are far from complete and some are out of date, so the app says that a lodge may have closed or moved, never that it is open or good, and every lodge has the same signboard and the same card. Please keep it that way: these are real businesses.

What people tell us about a lodge goes into `tools/lodges.fixes.json`, one line for each: remove, rename, move or add. Then `python3 tools/fix_lodges.py` puts it on top of `src/lodges.js`, without downloads or packages. The top of that file shows how a line looks. `tools/lodges.py` applies the same file last, so a correction is not lost when the list is made again.

The evening inside (`src/tea.js`, `src/teahouse.js`, `src/dance.js`, `src/music.js`) is made up and stands for no real lodge. It never opens from a real lodge's card. The dances are made up in the spirit of the hill dances and of shyabru, the Sherpa line dance; nobody who dances them has checked them yet. The tunes are made by rules and copy no song. There is a dance at every height, and no religious dance anywhere.

Real songs (`src/songs.js`) belong to their artists. Never put a recording, a copied tune or words of a song in this repository. The tea house only offers the artist's or the label's own upload on YouTube, in YouTube's player (`youtube-nocookie.com`), and always a plain link too. Nothing of YouTube's is loaded before the tap on a song, the page says what that tap means, the player stays at least 200 by 200 pixels with nothing over it, and it goes when you leave. To add a song: open the video's own page and check that the channel is the artist's or the label's own, not a fan's copy. Open `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json`: it gives title and channel, and answers 401 or 403 when the owner doesn't allow other pages to show it. Listen to all of it: something people dance to, nothing political, sexual, religious or mournful. Then add a line with the day you checked, run `node tests/page.test.mjs songs`, and look at the old lines again now and then, since videos get taken down.

## The guide

Maya walks a little ahead of you and talks like a friend on the trail: one thought at a time, about one a minute, now and then with a question you can answer. Ask about a mountain, the day, the height or manners ("Ask the guide", or a tap on Maya). `src/guide.js` holds every line and where it comes from: altitude from the Himalayan Rescue Association and the CDC Yellow Book, customs from the National Trust for Nature Conservation and the Rough Guide to Nepal, and the rest as noted at its top. Maya is made up, and the app says so. Nobody from these valleys has checked the lines yet. Please change a line only with a source in hand, and never add doses of medicine. What Maya has told a visitor, and what the visitor answered, is kept in the browser under `kora-guide`.

Porters, people who live along the trail, mule drivers, other trekkers and the hosts of the tea house have a few short lines of their own in `src/people.js`, each in a voice of their own. Nepali lines show the English beside them. No native speaker has checked them yet.

The voices are short recordings in `voice/`, made on a computer with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), an open speech model. `src/voice.js` fetches a clip just before it is said, and the words are always on the screen too. After you change a line, run `node tools/voice/corpus.mjs /tmp/corpus.json` and then `tools/voice/record.py`, which makes only what is missing. `tools/voice/names.json` says how Nepali and Sherpa names are spoken, and which of them nobody has confirmed: corrections from speakers are very welcome.

## Advice

What the app and the pages say about altitude, permits, floods, avalanches and flights has a source, with the day it was read:

- `pages/content.mjs` holds the sources and their addresses (`SRC`), the day they were read (`READ`), the fees, and the words of the trek pages.
- `src/treks.js` holds the short notes in the app (`SICK`, and `ready`, `rest` and `after` of each trek). The trek pages use some of them too.
- `src/guide.js` holds what Maya says, with its own sources at the top.
- `src/people.js` holds what everyone else says.
- `index.html` holds the advice in "Compare treks".

They go out of date. Read the sources again before every season, and change the same fact in all four places. `node tests/data.test.mjs` checks that the heights in the notes are the heights of the path.

## The trek pages

Search engines can't read the 3D walk, so each trek has a plain page too, and Manaslu one in French and one in German. `tools/pages.mjs` makes them from `pages/content.mjs` (words, permit fees and their sources), `src/treks.js` and the trek files, and writes `sitemap.xml`. When you change a page, change `UPDATED` there too, because search engines read that day in the sitemap. A place has one height on a page: the published one if it is in `PUBLISHED`, or else the measured one. The French and German texts have not been read by a native speaker yet.

## Counting visits

`src/count.js` counts page views and a few things people do (setting out, finishing a day, tea, asking the guide, sharing) with GoatCounter, without cookies. The browser sends the page, its title and the name of the site before it, never the address of the page there. It is off while `CODE` is empty, for anyone who asks not to be tracked (Do Not Track, Global Privacy Control), and on any other address. Put in the name of an account only once it is really registered. The notice to visitors, with "Don't count me", shows by itself when counting is on.

## Winter

Where snow lies comes from Sentinel-2 photos of 10 February 2020: about 37 km of the Manaslu path, between km 55 and km 109, about 8 km of the Annapurna path, nearly all of it above Himalaya, and about 8.5 km of the Mardi Himal path, from just below Low Camp up. The Everest trek uses a photo of 27 February 2020, with about 32 km of the path under it. Rara and Phoksundo use photos of 12 February 2022, with about 15 km and 4 km of the path under snow. Ice patches, boot prints and falling snow are made up on top of it. So are the walkers and the birds.

## Code

- `src/treks.js`: the list of treks and their walking days
- `src/pack.js`: opens a trek file and answers "how high is the ground here?"
- `src/trail.js`: the path, its short steep flights and stone steps, and the ledge it cuts in the ground
- `src/surface.js`: what each stretch of path is made of, and how much of it is stone stairs. [docs/trail-surface.md](docs/trail-surface.md) says why, stretch by stretch
- `src/underfoot.js`: how each of those ten kinds looks, sounds and how wide it is
- `src/world.js`, `src/shaders.js`, `src/plants.js`, `src/day.js`: the drawing, in WebGL 2 with no libraries
- `src/trekker.js`: the walker's body, clothes and gait
- `src/animals.js`: mules and yaks, and how they walk
- `src/lodges.js`: lodges on public maps, made by `tools/lodges.py`
- `src/tea.js`, `src/teahouse.js`, `src/dance.js`, `src/music.js`: the evening in a made-up tea house
- `src/songs.js`: real songs for the tea house, by their artists' own YouTube uploads
- `src/guide.js`: what the guide says, when, and from which source
- `tools/lodges.fixes.json`, `tools/fix_lodges.py`: corrections to that list from people who know the place
- `src/advice.js`: the comparison of the treks and the notes for a real trip
- `pages/`, `tools/pages.mjs`: the words, pictures and look of the trek pages
- `src/audio.js`: wind, water, steps and birds, made from numbers. `tests/sound.test.mjs` listens to them the way a phone's small speaker would
- `src/map.js`: the camera of the 3D map
- `src/count.js`: counting visits, off for now
- `src/gl.js`: small helpers for WebGL
- `src/main.js`, `index.html`, `app.css`: moving, buttons, journal

## Adding a trek

The app reads the list of treks in `src/treks.js`, but a trek also has to be written into a few other places. Everest Base Camp is a good one to copy from: look for `everest` in each file.

1. **What people decide.** Write `tools/<name>.py`. Its parts are:
   - `INFO`: id, name, name in Devanagari, start and end, day of the photo
   - `GEO`: map zone (`epsg`), north-west corner of the detailed square (`core`), the box to fetch (`box`: west, south, east, north), and the tiles of height (`dem`), forest (`cover`) and photo (`sat`) data that cover it; `sun` is where the sun stood in the photo, in degrees from north and degrees up
   - `ROUTE`: the points to pass through (`via`), the name that the path has on the map (`named`), and `track`, how much longer a road may be before the footpath wins. `join` (metres) steps across a gap where the map leaves the end of a path just short of the next one
   - `PLACES`: the named stops, in order
   - `SKIP_PEAKS`, `PEAK_NAMES`, `PEAK_MIN`: which mountains get a name, how it is spelled, and from what height
   - `SEASONS`: the winter photo. `TREELINE`: above it, woods are drawn as low scrub
2. **The trek file.** In `tools/`, with `TREK_CACHE` set to a folder for downloads, in this order:
   ```sh
   python3 overture.py <name>
   python3 route.py <name>
   python3 grids.py <name> dem cover sat:20251026:C sat:20200210:B:winter
   python3 grids.py <name> patch:20251016:C    # only if small clouds lie on the trail: fills them from a clear photo of another day
   python3 build_trek.py <name>
   ```
   `patch` has to run before `build_trek.py`, or the clouds are in the trek file already.
3. **The tea houses.** Add the name to `ALL` in `tools/lodges.py` and a line to `tools/lodges.fixes.json`, then run `python3 lodges.py` in `tools/`. It makes the whole list again, so it needs the downloads of every trek. With names behind it, as in `python3 lodges.py rara`, it remakes only those.
4. **The words in the app.** Its days, stories and notes in `src/treks.js`, its facts in `src/advice.js`, what Maya says there in `src/guide.js`, and its links and description in `index.html` and `tools/site.py`.
5. **Its page.** Words, fees and sources in `pages/content.mjs`, and five pictures in `pages/img`, drawn with the app at 1600 by 900. `python3 tools/pictures.py` makes the two smaller sizes of each.
6. **For helpers and tests.** Its name in `.github/ISSUE_TEMPLATE/1-tea-house.yml`, its published heights in `tests/data.test.mjs`, and a part for it in `tests/page.test.mjs` and `package.json`.

The tools need Python with numpy, scipy, rasterio, shapely, pyproj, pyarrow and Pillow.

## Tests

You need Node 22 and Python 3. Four tests need nothing more. They run by themselves on every pull request, and the site only goes live when they pass:

```sh
npm run quick
```

The rest drive the whole page and draw in 3D off screen. They are made for Linux with Xvfb (`sudo apt-get install xvfb`). They use the `gl` package, in a version that asks for Node 20 or newer; we test with 22. On a Mac or on Windows, leave them out and say so in your pull request.

```sh
npm install
npm test
```

They take about ten minutes. Run only what your change touches:

| You changed | Run |
| --- | --- |
| `src/treks.js`, `src/advice.js`, `src/lodges.js`, a trek file | `node tests/data.test.mjs`, then `node tests/pages.test.mjs` |
| `pages/`, `tools/site.py`, `tools/pages.mjs`, `src/count.js` | `node tests/pages.test.mjs` |
| `src/surface.js`, `src/underfoot.js`, `src/trail.js` | `node tests/data.test.mjs`, `xvfb-run -a node tests/walk.test.mjs` |
| `src/trekker.js`, `src/animals.js` | `node tests/gait.test.mjs`, `xvfb-run -a node tests/walk.test.mjs` |
| `src/audio.js`, `src/music.js` | `node tests/sound.test.mjs`, `xvfb-run -a node tests/page.test.mjs sound` |
| `src/guide.js` | `xvfb-run -a node tests/page.test.mjs guide everest` (or another trek) |
| `src/map.js` | `xvfb-run -a node tests/page.test.mjs map` |
| `src/main.js`, `index.html` | `xvfb-run -a node tests/page.test.mjs`, and the part you touched. The parts are named at its top |
| how something looks | `tests/look.mjs` and `tests/shot.mjs`, and then look at the pictures |

`tests/room.mjs` draws the tea house, `tests/shot.mjs` draws real frames off screen, and `tests/look.mjs` with `tests/look.py` lays the page's buttons and panels over them (the second one needs the Python packages weasyprint and pypdfium2).

`tools/clip.sh` films the launch clip with the app itself, with Maya telling it. It also needs ffmpeg, and Kokoro for the voice.

## Putting it live

A push to `main` makes the site with `tools/site.py` and puts it live at [utsabpant.com/himal-walk](https://utsabpant.com/himal-walk/) (`.github/workflows/deploy.yml`). On the site the program lies in a folder named after its content (`a/<stamp>/`), so that an old page never meets a new program. The plain addresses, like `src/main.js`, work too. Fonts have no stamp: give a changed font a new name. `fonts/khand-himal-700-normal.woff2` holds only the letters of हिमाल, to save 85 kB, so other words in Devanagari need a bigger one.
