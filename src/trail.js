// The path itself: where you are after s metres, how wide it is, and the ground shaped around it.
import { underfoot, RISE, CELL } from './underfoot.js';
const smooth = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export { smooth };
export const hash = (x, y) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
export const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return (hash(i, j) * (1 - a) + hash(i + 1, j) * a) * (1 - b) + (hash(i, j + 1) * (1 - a) + hash(i + 1, j + 1) * a) * b; };

export function makeTrail(pack) {
  const { step, n, bridges, roads } = pack.head.trail, P = pack.trail, length = (n - 1) * step;
  const spanAt = new Int16Array(n).fill(-1), road = new Uint8Array(n);
  const spans = bridges.map(([a, b], k) => { const i = Math.max(0, Math.floor(a / step) - 1), j = Math.min(n - 1, Math.ceil(b / step) + 1); for (let q = i; q <= j; q++) spanAt[q] = k; return { a: i * step, b: j * step, len: (j - i) * step }; });
  roads.forEach(([a, b]) => { for (let q = Math.floor(a / step); q <= b / step && q < n; q++) road[q] = 1; });
  const cat = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  // softened copy of the line, so corners between mapped points turn like a path does
  const S = new Float32Array(P); for (let r = 0; r < 2; r++) { const q = S.slice(); for (let i = 1; i < n - 1; i++) for (let c = 0; c < 2; c++) S[i * 3 + c] = (q[i * 3 - 3 + c] + 2 * q[i * 3 + c] + q[i * 3 + 3 + c]) / 4; }
  // the mapped heights are evened out over about 80 m, and a real climb is not even: short flights and steep bits, then a few easier metres. Every 15 m the height is the mapped one again, so the climb stays what it is
  const feet = underfoot(pack.head.id), stair = new Uint8Array(n), near0 = new Map(), nk = (i) => Math.round(S[i * 3] / 12) * 65536 + Math.round(S[i * 3 + 1] / 12); for (let i = 0; i < n; i++) { const k = nk(i), q = near0.get(k); if (q) { q[0] = Math.min(q[0], i); q[1] = Math.max(q[1], i); } else near0.set(k, [i, i]); } const twice = (i) => { for (const a of [-1, 0, 1]) for (const b of [-65536, 0, 65536]) { const q = near0.get(nk(i) + a + b); if (q && (i - q[0] > 14 || q[1] - i > 14)) return true; } return false; };
  for (let i = CELL; i < n - 2 * CELL; i += CELL) { const D = S[(i + CELL) * 3 + 2] - S[i * 3 + 2], g = Math.abs(D) / (CELL * step), v = feet.steps((i + CELL / 2) * step); let free = g > .09 && !twice(i) && !twice(i + CELL); for (let q = i - 2; free && q <= i + CELL + 2; q++) if (spanAt[q] >= 0) free = false; if (!free) continue; const up = v > .02 && hash(i, 77) < v * 1.1, k = up ? 1.36 : 1.16, first = hash(i, 78) < .5, l = 3 - 2 * k; S[(i + 1) * 3 + 2] += ((first ? k : l) - 1) / 3 * D; S[(i + 2) * 3 + 2] += ((first ? 2 * k : l + k) - 2) / 3 * D; if (up) { stair[first ? i : i + 1] = 1; stair[first ? i + 1 : i + 2] = 1; } }
  // where the trek comes back along its own path, both ways share one height, so your boots are on it whichever way you walk
  { const grid = new Map(), K = (x, z) => Math.floor(x / 8) * 65536 + Math.floor(z / 8); for (let i = 0; i < n; i++) { const a = i * 3, x = S[a], z = S[a + 1]; let d0 = 6.5, y0 = 0; for (const p of [-1, 0, 1]) for (const q of [-1, 0, 1]) for (const j of grid.get(K(x + p * 8, z + q * 8)) || []) { if (i - j < 15) continue; const b = j * 3, ux = S[b + 3] - S[b], uz = S[b + 4] - S[b + 1], k = Math.min(1, Math.max(0, ((x - S[b]) * ux + (z - S[b + 1]) * uz) / (ux * ux + uz * uz || 1))), d = Math.hypot(x - S[b] - ux * k, z - S[b + 1] - uz * k); if (d < d0) { d0 = d; y0 = S[b + 2] + (S[b + 5] - S[b + 2]) * k; } } if (d0 < 6.5 && spanAt[i] < 0) S[a + 2] += (y0 - S[a + 2]) * (1 - smooth(2.5, 6.5, d0)); const k = K(x, z); if (grid.has(k)) grid.get(k).push(i); else grid.set(k, [i]); } }
  const at = (s, o = {}) => {
    s = Math.min(length - .01, Math.max(0, s)); const i = Math.floor(s / step), t = s / step - i, a = Math.max(0, i - 1) * 3, b = i * 3, c = Math.min(n - 1, i + 1) * 3, d = Math.min(n - 1, i + 2) * 3;
    o.x = cat(S[a], S[b], S[c], S[d], t); o.z = cat(S[a + 1], S[b + 1], S[c + 1], S[d + 1], t); o.y = cat(S[a + 2], S[b + 2], S[c + 2], S[d + 2], t); o.span = spanAt[i] >= 0 && spanAt[Math.min(n - 1, i + 1)] >= 0 ? spanAt[i] : -1; o.road = road[i];
    if (o.span >= 0) { const B = spans[o.span], u = (s - B.a) / B.len, y0 = S[B.a / step * 3 + 2], y1 = S[Math.min(n - 1, B.b / step) * 3 + 2]; o.y = y0 + (y1 - y0) * u - 4 * u * (1 - u) * Math.min(5, B.len * .045); }
    return o;
  };
  // the height of the tread under you, where there are stone steps: one every 17 cm of climb
  const tread = (s, y) => (stair[Math.min(n - 1, Math.max(0, Math.floor(s / step)))] ? (Math.floor(y / RISE) + .5) * RISE + .04 : y), foot = (s, o = {}) => { at(s, o); if (o.span < 0) o.y = tread(Math.min(length, Math.max(0, s)), o.y); return o; };
  const A = {}, B = {}; const heading = (s, d = 3) => { at(s - d, A); at(s + d, B); return Math.atan2(B.x - A.x, -(B.z - A.z)); };      // 0 is north, turning clockwise
  const grade = (s, d = 12) => { at(s - d, A); at(s + d, B); return (B.y - A.y) / (2 * d); };
  // look-up of nearby path points
  const G = 32, grid = new Map(), gk = (x, z) => (Math.floor(x / G) + 4096) * 8192 + Math.floor(z / G) + 4096;
  for (let i = 0; i < n; i++) { const k = gk(S[i * 3], S[i * 3 + 1]); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(i); }
  const near = (x, z, r) => { const out = []; for (let a = Math.floor((x - r) / G); a <= Math.floor((x + r) / G); a++) for (let b = Math.floor((z - r) / G); b <= Math.floor((z + r) / G); b++) { const g = grid.get((a + 4096) * 8192 + b + 4096); if (g) out.push(...g); } return out.sort((p, q) => p - q); };
  // closest spot on the path among a list of point numbers
  const closest = (x, z, ids, skip = false, o = {}) => { o.d = 1e9; for (const i of ids) { if (i >= n - 1 || (skip && spanAt[i] >= 0 && spanAt[i + 1] >= 0)) continue; const a = i * 3, ax = S[a], az = S[a + 1], bx = S[a + 3] - ax, bz = S[a + 4] - az, t = Math.min(1, Math.max(0, ((x - ax) * bx + (z - az) * bz) / (bx * bx + bz * bz || 1))), d = Math.hypot(x - ax - bx * t, z - az - bz * t); if (d < o.d) { o.d = d; o.s = (i + t) * step; o.y = S[a + 2] + (S[a + 5] - S[a + 2]) * t; o.road = road[i]; } } return o; };
  const half = (r) => (r ? 1.7 : .72);
  // ground with the path's own level ledge cut into it. off = ground at the path itself, so slopes keep their shape
  const o1 = {}, o2 = {}; const ground = (x, z, ids, detail = 1) => {
    let y = pack.height(x, z); const c = closest(x, z, ids, true, o1); let k = 0, h = .72;
    if (c.d < 90) { let w = 0, r = 0; for (const i of ids) { if (spanAt[i] >= 0) continue; const a = i * 3, d2 = (x - S[a]) ** 2 + (z - S[a + 1]) ** 2, q = Math.exp(-d2 / 180) + 1e-7 / (1 + d2); w += q; r += q * (S[a + 2] - gy(i)); } const dy = w ? r / w : 0, reach = Math.min(80, 14 + Math.abs(dy) * 3); y += dy * (1 - smooth(0, reach, c.d)); h = half(c.road); k = 1 - smooth(h + .85, h + 3.6 + (c.road ? 1.2 : 0), c.d); }
    if (detail) { const m = (1 - k) * smooth(200, 120, c.d) * detail; if (m > 0) y += ((noise(x * .11, z * .11) - .5) * 1.5 + (noise(x * .37 + 9, z * .37) - .5) * .5) * m * smooth(.8, 7, c.d); }
    // under the middle of the path the ground lies a little lower, so that it never comes through where a flat piece meets a stair
    return k > 0 ? y + (at(c.s, o2).y - .06 - .15 * (1 - smooth(h * .35, h * 1.25, c.d)) - y) * k : y;
  };
  // the ground is drawn in squares, and a square can still stand above a kink in the path: press its corners down there. h holds m by m heights, s apart, from x0, z0
  const press = (h, m, x0, z0, s, ids) => { const o = {}; for (let r = 0; r < 3; r++) { let none = true; for (const i of ids) for (let k = 0; k < 4; k++) { const w = Math.min(length, (i + k / 4) * step); at(w, o); if (o.span >= 0 || o.x < x0 - 1 || o.z < z0 - 1 || o.x > x0 + (m - 1) * s + 1 || o.z > z0 + (m - 1) * s + 1) continue; const H = heading(w, 1.5), y = foot(w, o).y - .02, c = Math.cos(H), d = Math.sin(H), wide = o.road ? 1.2 : .6; for (let e = -1; e <= 1; e++) { const u = (o.x + c * e * wide - x0) / s, v = (o.z + d * e * wide - z0) / s, a = Math.floor(u), b = Math.floor(v); if (a < 0 || b < 0 || a > m - 2 || b > m - 2) continue; const p = u - a, q = v - b, j = b * m + a, low = p + q < 1, T = low ? [j, 1 - p - q, j + 1, p, j + m, q] : [j + m + 1, p + q - 1, j + m, 1 - p, j + 1, 1 - q], over = h[T[0]] * T[1] + h[T[2]] * T[3] + h[T[4]] * T[5] - y; if (over <= 0) continue; none = false; const f = (over + .01) / (T[1] ** 2 + T[3] ** 2 + T[5] ** 2); for (let g = 0; g < 6; g += 2) h[T[g]] -= f * T[g + 1]; } } if (none) break; } };
  const gcache = new Float32Array(n).fill(NaN), gy = (i) => (Number.isNaN(gcache[i]) ? (gcache[i] = pack.height(S[i * 3], S[i * 3 + 1])) : gcache[i]);
  return { length, step, n, S, at, foot, tread, stair, feet, heading, grade, near, closest, ground, press, spans, spanAt, half };
}
// Walking time from slope (Tobler's hiking function, slowed a little for a loaded trekker and for thin air)
export const paceAt = (grade, y) => 6 * Math.exp(-3.5 * Math.abs(grade + .05)) * .72 * (1 - Math.max(0, y - 3000) / 9000) / 3.6;       // metres a second
export const airAt = (y) => Math.pow(1 - 2.25577e-5 * y, 5.25588);                                                                    // share of sea-level air pressure
