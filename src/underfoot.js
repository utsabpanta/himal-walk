// How each kind of ground in surface.js looks and sounds, how wide the trodden line is on it, and where the stone steps are. The steps and the short steep bits between mapped heights are drawn by guess; what the climb adds up to is not.
import { SURFACE } from './surface.js';
// colour (linear), loose stones, laid stones, leaves (+) or grass (-) on it, how rocky, half width in metres, sound of a step
const M = (r, g, b, peb, slab, cover, rough, wide, step) => ({ v: [r, g, b, peb, slab, cover, rough, wide], step });
export const LOOK = { dirt: M(.270, .198, .130, .20, 0, -.25, .15, .74, 'dirt'), forest: M(.150, .108, .070, .16, 0, .85, .25, .66, 'leaves'), gravel: M(.275, .240, .195, .55, 0, 0, .15, .84, 'dirt'), slabs: M(.255, .228, .192, .12, 1, 0, .10, .98, 'stone'), rock: M(.262, .250, .232, .30, 0, 0, 1, .74, 'stone'), boulders: M(.235, .215, .188, .52, 0, 0, .75, .70, 'dirt'), grass: M(.215, .182, .108, .10, 0, -1, .05, .50, 'dirt'), scree: M(.270, .250, .222, .62, 0, 0, .05, .60, 'dirt'), sand: M(.315, .272, .212, .20, 0, 0, .05, .86, 'dirt'), road: M(.285, .228, .165, .34, 0, -.2, .05, 1.75, 'dirt') };
export const RISE = .17, CELL = 3;                                       // one step, and how many 5 m pieces make a flight with its landing
export function underfoot(id) {
  const L = SURFACE[id] || [[1e9, 'dirt', 0]]; let last = 0; const find = (s) => { if (last && s < L[last - 1][0] || s >= L[last][0]) { let a = 0, b = L.length - 1; while (a < b) { const m = (a + b) >> 1; if (s < L[m][0]) b = m; else a = m + 1; } last = a; } return last; };
  const kind = (s) => L[find(Math.max(0, s))][1], steps = (s) => L[find(Math.max(0, s))][2] || 0;
  // one kind turns into the next over about 24 m
  const look = (s, o) => { const i = find(Math.max(0, s)), a = LOOK[L[i][1]].v, end = L[i][0], beg = i ? L[i - 1][0] : -1e9; let b = null, k = 0; if (end - s < 12 && i < L.length - 1) { b = LOOK[L[i + 1][1]].v; k = .5 - (end - s) / 24; } else if (s - beg < 12 && i) { b = LOOK[L[i - 1][1]].v; k = .5 - (s - beg) / 24; } for (let q = 0; q < 8; q++) o[q] = b ? a[q] + (b[q] - a[q]) * k : a[q]; return o; };
  return { kind, steps, look, sound: (s) => LOOK[kind(s)].step };
}
