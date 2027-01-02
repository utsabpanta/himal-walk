// What people do in a tea house: sit, sip, eat, clap, drum and dance. Each answer is a set of joints for figure() in trekker.js.
// The dances are made up in the spirit of the hill dances in six beats and of the Sherpa line dance, shyabru. They are not taken from any one dance or dancer.
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }, mod = (a, n) => ((a % n) + n) % n, mix = (a, b, t) => a + (b - a) * t;
// where a foot stands on each beat. It leaves half a beat early and lands on the beat. K: across, ahead, how high it lifts. adv: how far the whole phrase travels
const foot = (K, b, h, adv = 0) => { const N = K.length, n = Math.floor(b), i = mod(n, N), t = (b - n - .5) / .5, A = K[i], C = K[(i + 1) % N], x0 = A[0] + adv * Math.floor(n / N), x1 = C[0] + adv * Math.floor((n + 1) / N), go = C[2] || Math.hypot(x1 - x0, (C[1] || 0) - (A[1] || 0)) > .02; return [mix(x0, x1, sm(t)), go && t > 0 ? h * (C[2] || 1) * Math.sin(Math.PI * t) : 0, mix(A[1] || 0, C[1] || 0, sm(t)), 0]; };
const ease = (K, b, w, adv = 0) => { const N = K.length, n = Math.floor(b), i = mod(n, N); return mix(K[i] + adv * Math.floor(n / N), K[(i + 1) % N] + adv * Math.floor((n + 1) / N), sm((b - n - (1 - w)) / w)); };

// ---- a hill dance: six beats, felt in two. Step, sink, touch; step, sink, touch. One hand high, one at the waist, wrists rolling; every fourth round a full turn
export const ROUND = 6;
export function hill(b, who = 0) {
  const round = Math.floor(b / ROUND), k = mod(b, ROUND), turning = mod(round + who, 4) === 3, spin = turning ? sm((k - .1) / 5.2) * Math.PI * 2 * (mod(round + who, 8) === 7 ? -1 : 1) : 0, near = turning ? .55 : 1;
  const L = foot([[-.20], [-.20], [.10, .06], [-.20], [-.20], [-.20]], b, .06), R = foot([[.20], [.20], [.20], [.20], [.20], [-.10, .06]], b, .06), c = ease([.13, .15, .11, -.13, -.15, -.11], b, .8), s = ease([1, 1, 1, -1, -1, -1], b, .9), sink = Math.exp(-((k - 1) ** 2) * 2.4) + Math.exp(-((k - 4) ** 2) * 2.4), w = b * Math.PI * 2 / 3 + who;
  const hand = (q) => { const u = (1 + s * q) / 2, r = .035 + .02 * u; return [c * .6 + q * mix(.34, .30, u) + r * Math.cos(w) * q, mix(1.06, 1.60, u) + r * Math.sin(w), mix(.26, .24, u) + .02 * Math.sin(w)]; };
  return { spin, pose: { hip: [c * near, .880 - .050 * sink, 0, .14 * s, -.05 * s], chest: [.10 * s, .03, .09 * s], head: [.22 * s, -.04 + .04 * sink], feet: [[L[0] * near, L[1], L[2]], [R[0] * near, R[1], R[2]]], hands: [hand(-1), hand(1)], knees: .22 } };
}
// ---- a line dance: eight beats, arms linked behind the neighbours' backs, the whole line stepping round and stamping together.
// Two phrases one way, two phrases back. 'across' is how far along the line's curve a joint is; the room bends it round
export const PHRASE = 8, SPACE = .56, TRAVEL = .72;
export function line(b0, n = 0, N = 5, slow = 0) {
  const b = b0 - .035 * n, leg = mod(Math.floor(b / 16), 2), at = mod(b, 16), way = leg ? 1 : -1, base = leg ? -2 * TRAVEL : 0, adv = -TRAVEL;
  // written for travelling left; the way back is its mirror
  let L = foot([[-.40], [-.40], [-.82], [-.82], [-.82], [-.62, .02, 1.9], [-.82], [-.82]], at, .065, adv), R = foot([[.10], [-.44, .13], [-.44, .13], [-.62, .02, 1.9], [-.46], [-.46], [-.46], [-.62, 0, 2.1]], at, .065, adv); let c = ease([-.30, -.44, -.74, -.76, -.52, -.52, -.76, -.72], at, .8, adv), z = ease([0, .05, .02, 0, -.02, 0, 0, 0], at, .8);
  const i = mod(Math.floor(at + .12), 8), f = mod(at + .12, 1) - .12, hit = (i === 3 || i === 5 || i === 7 ? 1 : 0) * Math.exp(-Math.max(0, f) * 8), bob = Math.cos(Math.PI * at) ** 2, pass = 1 - .5 * slow;
  // turning back: the last half beat already steps the other way
  if (at > 15) { c = mix(-.72 + adv, .30 + 2 * adv, sm((at - 15.2) / .8)); if (at > 15.5) { const t = (at - 15.5) / .5; L = [-.82 + adv, 0, 0, 0]; R = [mix(-.62 + adv, .40 + 2 * adv, sm(t)), .065 * Math.sin(Math.PI * t), 0, 0]; } }
  if (leg) { const q = [base - L[0], L[1], L[2], 0]; L = [base - R[0], R[1], R[2], 0]; R = q; c = base - c; }
  const low = n === 0, high = n === N - 1, yaw = .08 * Math.sin(b * Math.PI / 4), free = (s) => [c + s * .36, 1.0, .05 + .09 * Math.sin(b * Math.PI + s)], link = (s) => [c + s * .44, 1.10, z - .15];
  return { way, pose: { hip: [c, .868 - .026 * bob * pass - .03 * hit, z, yaw, 0], chest: [-yaw * .6, .07 + .05 * hit, 0], head: [-yaw + .16 * Math.sin(b * .31 + n * 1.7), .02 + .05 * hit], feet: [L, R], hands: [low ? free(-1) : link(-1), high ? free(1) : link(1)], knees: .12 }, hit };
}
// ---- sitting on a bench 45 cm high ----
const SIT = .455; export function sit(kind, { t = 0, b = null, seed = 0, lively = 1 }) {
  const br = Math.sin(t * 1.5 + seed) * .004, sway = b === null ? .01 * Math.sin(t * .6 + seed) : .035 * Math.sin(b * Math.PI / 2 + seed * .2) * lively, look = .30 * Math.sin(t * .27 + seed * 2) * Math.sin(t * .13 + seed), B = { hip: [sway * .3, SIT + br, -.04, 0, 0, .04], chest: [look * .2, .10, sway], head: [look, .03], feet: [[-.13, 0, .36 + .03 * Math.sin(seed * 3)], [.13, 0, .33 + .03 * Math.sin(seed * 5)]], hands: [[-.15, .66, .30], [.15, .66, .30]], knees: .16 }, H = B.hands;
  if (kind === 'clap' && b !== null) { const k = Math.abs(Math.sin(b * Math.PI / 2)) ** .8, o = .018 + .15 * k; H[0] = [-o, .93, .29]; H[1] = [o, .93, .29]; B.head[1] = .05 - .05 * k; }
  else if (kind === 'tea') { const q = mod(t * .085 + seed * .37, 1), up = sm((q - .55) / .1) * (1 - sm((q - .78) / .1)); H[1] = [mix(.13, .035, up), mix(.80, 1.085, up), mix(.33, .165, up)]; H[0] = [mix(-.13, -.045, up), mix(.78, 1.05, up), mix(.31, .175, up)]; B.head[1] = .04 - .16 * up; B.cup = H[1]; }
  else if (kind === 'eat') { const q = mod(t * .30 + seed * .37, 1), up = sm((q - .35) / .2) * (1 - sm((q - .68) / .2)); H[1] = [mix(.10, .02, up), mix(.80, 1.09, up), mix(.42, .15, up)]; H[0] = [-.20, .76, .34]; B.head[1] = mix(.22, .0, up); B.chest[1] = .16; }
  else if (kind === 'cards') { H[0] = [-.055, .86, .28]; H[1] = [mix(.055, .10, sm(Math.sin(t * .9 + seed * 2) * 3 - 2)), mix(.86, .80, sm(Math.sin(t * .9 + seed * 2) * 3 - 2)), mix(.28, .44, sm(Math.sin(t * .9 + seed * 2) * 3 - 2))]; B.head[1] = .20; B.chest[1] = .14; }
  else if (kind === 'write') { H[1] = [.06 + .03 * Math.sin(t * 2.1 + seed), .795, .40 + .01 * Math.sin(t * 6 + seed)]; H[0] = [-.15, .79, .38]; B.head[1] = .30; B.chest[1] = .20; }
  else if (kind === 'warm') { H[0] = [-.12, .84 + .01 * Math.sin(t * 1.1), .46]; H[1] = [.12, .84 + .01 * Math.sin(t * 1.1 + 1), .46]; B.chest[1] = .18; B.head[1] = .10; }
  return B;
}
// a madal drum across the lap. left and right: 0 to 1, how freshly each skin was struck
export const drum = ({ t, b, left = 0, right = 0 }) => { const B = sit('rest', { t, b, seed: 2 }); B.hands = [[-.285 - .07 * (1 - left), .75 + .06 * (1 - left), .20], [.285 + .07 * (1 - right), .75 + .06 * (1 - right), .20]]; B.head = [.15 * Math.sin(b * .26), .06 + .05 * Math.sin(b * Math.PI / 1.5)]; return B; };
export const stand = ({ t, b = null, seed = 0, clap = false }) => { const s = .02 * Math.sin(t * .5 + seed), k = b === null ? 0 : .022 * (1 - Math.cos(b * Math.PI * 2 / 3)), o = clap && b !== null ? .018 + .15 * Math.abs(Math.sin(b * Math.PI / 2)) ** .8 : 0; return { hip: [s, .885 - k, 0, 0, s], chest: [0, .03, -s], head: [.2 * Math.sin(t * .3 + seed), .03], feet: [[-.12, 0, .03], [.12, 0, -.02]], hands: clap ? [[-o, 1.30, .30], [o, 1.30, .30]] : [[-.10, 1.02, .19], [.07, 1.03, .20]], knees: .16 }; };
