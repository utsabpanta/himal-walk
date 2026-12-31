# Himal Walk

Virtual treks in Nepal that run in the browser. Walk one at [utsabpant.com/himal-walk](https://utsabpant.com/himal-walk/). You follow a trekker, or look through their eyes, over the whole Manaslu Circuit, up to Annapurna Base Camp by Ghorepani and Poon Hill, up the ridge to Mardi Himal Base Camp, or from Lukla to Everest Base Camp by Kala Patthar, along the path as it is mapped, over the real shape of the land.

`index.html` needs to be served by a web server (any static one). It loads the trek you pick: `treks/manaslu.pack` (6 MB), `treks/annapurna.pack` (3.6 MB), `treks/mardi.pack` (2.6 MB) or `treks/everest.pack` (4.3 MB). Winter loads a second file (1.5 to 4.4 MB) the first time it is switched on.

![A trekker on the trail below snow mountains](picture.jpg)

Himal (हिमाल) is Nepali for a mountain that keeps its snow. Saved progress is stored under the app's first name, Kora, so please keep those names in the code.

## What is real

The path, rivers, villages, building footprints, bridges and peaks come from OpenStreetMap (through Overture Maps). The ground is Copernicus GLO-30 satellite height data, coloured with a Sentinel-2 photo from 26 October 2025 (28 October 2024 for Everest). Forest stands where ESA WorldCover says it does. Single trees, stones, the look of houses, flags, clouds and sounds are made up. The "What is real here" page in the app says this in full, with the credits the licences ask for. Keep those credits wherever the app goes.

## The 3D map

`src/map.js` is a camera over the same land: drag to move, turn, tilt, zoom, fly along the path, tap a village, a peak, the path or the ground. Looking round the map never moves the walker; "Walk from here" does.

## Winter

Where snow lies comes from Sentinel-2 photos of 10 February 2020: about 37 km of the Manaslu path, between km 55 and km 109, about 8 km of the Annapurna path, nearly all of it above Himalaya, and about 8.5 km of the Mardi Himal path, from just below Low Camp up. The Everest trek uses a photo of 27 February 2020, with about 32 km of the path under it. Ice patches, boot prints and falling snow are made up on top of it. So are the walkers and the birds.

## Code

- `src/treks.js`: the list of treks and their walking days
- `src/pack.js`: opens a trek file and answers "how high is the ground here?"
- `src/trail.js`: the path, and the ledge it cuts in the ground
- `src/world.js`, `src/shaders.js`, `src/plants.js`, `src/day.js`: the drawing, in WebGL 2 with no libraries
- `src/trekker.js`: the walker's body, clothes and gait
- `src/audio.js`: wind, water, steps and birds, made from numbers
- `src/main.js`, `index.html`, `app.css`: moving, buttons, journal

## Adding a trek

The app knows a trek only from its trek file and its entry in `src/treks.js`.

1. Write `tools/<name>.py`, like `tools/annapurna.py`: map zone, the detailed square, the box to fetch, the via points and the places.
2. In `tools/`, with `TREK_CACHE` set to a folder for downloads: `python3 overture.py <name>`, `python3 route.py <name>`, `python3 grids.py <name> dem cover sat:20251026:C sat:20200210:B:winter`, `python3 build_trek.py <name>`. Where small clouds lie on the trail, `python3 grids.py <name> patch:20251016:C` fills them from a clear photo of another day (Mardi Himal uses this one).
3. Add its days, stories and notes to `src/treks.js`.

The tools need Python with numpy, scipy, rasterio, shapely, pyproj, pyarrow and Pillow.

## Tests

`npm install`, then `npm test`. `tests/shot.mjs` draws real frames off screen (Linux with `xvfb-run`), and `tests/look.mjs` with `tests/look.py` lays the page's buttons and panels over them.

## Putting it live

A push to `main` makes the site with `tools/site.py` and puts it live at [utsabpant.com/himal-walk](https://utsabpant.com/himal-walk/) (`.github/workflows/deploy.yml`).
