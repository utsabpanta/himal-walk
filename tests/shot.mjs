// Draws real frames of the app's world off screen: node shot.mjs out-%.jpg WxH spec...   spec = km,hour,yaw,pitch,above,view(0 eyes, 1 behind),phase,side
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url)), req = createRequire((process.env.MODULES || path.join(here, '../node_modules')) + '/'), { createCanvas, loadImage } = req('@napi-rs/canvas');
import { openPack } from '../src/pack.js'; import { makeTrail } from '../src/trail.js'; import { createWorld } from '../src/world.js'; import { pose, outfit } from '../src/trekker.js';
const file = (n) => { const b = fs.readFileSync(path.join(here, '../treks', n)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
export async function stage(w, h, level = 'high', winter = false) {
  const raw = req('gl')(w, h, { createWebGL2Context: true, antialias: true, preserveDrawingBuffer: true }); if (!raw) throw new Error('no 3D here: run under xvfb-run'); const pack = await openPack(file('manaslu.pack')); if (winter) await pack.setSeason(file('manaslu-winter.pack')); const trail = makeTrail(pack);
  const decode = async (u8) => { const i = await loadImage(Buffer.from(u8)), c = createCanvas(200, 200), x = c.getContext('2d'); x.drawImage(i, 0, 0); return new Uint8Array(x.getImageData(0, 0, 200, 200).data.buffer.slice(0)); };
  const world = createWorld(raw, pack, trail, { decode, level }); await world.opened; if (winter) world.setWeather(1, process.env.SNOWFALL ? 1 : 0);
  const settle = async (cam, hour, max = 400) => { for (let i = 0; i < max; i++) { const n = world.prepare(cam, hour, .016, 8); if (i < 9 || !n || i % 3 === 0) world.draw(w, h); await new Promise((r) => setTimeout(r, 0)); if (!n && i > 6) break; } world.prepare(cam, hour, .016, 8); world.draw(w, h); const e = raw.getError(); if (e) console.log('GL error', e); };
  const save = (f) => { const c = createCanvas(w, h), x = c.getContext('2d'), px = new Uint8Array(w * h * 4); raw.readPixels(0, 0, w, h, raw.RGBA, raw.UNSIGNED_BYTE, px); const im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(px.subarray((h - 1 - y) * w * 4, (h - y) * w * 4), y * w * 4); x.putImageData(im, 0, 0); fs.writeFileSync(f, c.toBuffer('image/jpeg', 90)); return c; };
  return { gl: raw, pack, trail, world, settle, save };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [, , out, size, ...rest] = process.argv, [w, h] = size.split('x').map(Number), winter = !!process.env.WINTER, S = await stage(w, h, process.env.LEVEL || 'high', winter); let i = 0;
  for (const spec of rest) { const t0 = performance.now(), [km, hour, yaw = 0, pitch = 0, up = 0, view = 0, ph = .1, near = 3.4] = spec.split(',').map(Number), s = km * 1000, T = S.trail, p = T.at(s, {}), hd = T.heading(s), y = hd + yaw * Math.PI / 180, cam = { x: p.x, y: p.y + 1.65 + up, z: p.z, yaw: y, pitch: pitch * Math.PI / 180, fov: w > h ? 1.0 : 1.2, s }; if (up) { cam.x -= Math.sin(y) * up * 1.6; cam.z += Math.cos(y) * up * 1.6; }
    if (view) { const gr = (x, z) => T.at(s + z, {}).y + .035 - p.y; S.world.setPeople([{ x: p.x, y: p.y, z: p.z, h: hd, bones: new Float32Array(pose({ p: ph, a: ph < 0 ? 0 : 1, stride: 1.35, ground: gr, grade: T.grade(s) })), pal: outfit(0), wool: winter, snowy: 0 }]); cam.x -= Math.sin(y) * near; cam.z += Math.cos(y) * near; cam.y = Math.max(p.y + 1.15 - Math.tan(cam.pitch) * near + .45, S.world.groundAt(cam.x, cam.z) + .4); } await S.settle(cam, hour); S.save(out.replace('%', i++)); console.log(spec, 'eye', Math.round(cam.y), JSON.stringify(S.world.stats), ((performance.now() - t0) / 1000).toFixed(1) + ' s'); }
  process.exit(0);
}
