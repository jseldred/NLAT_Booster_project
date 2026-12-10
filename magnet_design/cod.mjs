// Closed-orbit error budget and corrector requirement (Monte Carlo, linear optics from the MAD-X Twiss table).
// Sources: dipole transfer-function spread, dipole roll, quadrupole misalignment, BPM offset.
// Correction: regularised least squares with correctors at the 92 sextupole/corrector packages, BPMs at every quad.
// Validation: single-quad displacement against the MAD-X result in feasibility.log ([S3]).
import fs from 'node:fs';
import path from 'node:path';
import { readTfs } from './optics.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const tfsPath = path.join(root, 'booster_replacement.tfs');
const rows = readTfs(tfsPath);
const hdr = fs.readFileSync(tfsPath, 'utf8');
const Qx = parseFloat(hdr.match(/@ Q1\s+%le\s+([-\d.eE+]+)/)[1]), Qy = parseFloat(hdr.match(/@ Q2\s+%le\s+([-\d.eE+]+)/)[1]);
const cols = Object.keys(rows[0]);
const hasK1L = cols.includes('K1L');

// element list with centre optics (average of entrance and exit nodes)
const els = [];
for (let i = 1; i < rows.length; i++) {
  const r = rows[i], p = rows[i - 1];
  if (!['SBEND', 'QUADRUPOLE', 'SEXTUPOLE'].includes(r.KEYWORD)) continue;
  els.push({ i, name: r.NAME, kw: r.KEYWORD, s: r.S - r.L / 2, L: r.L,
    bx: (r.BETX + p.BETX) / 2, by: (r.BETY + p.BETY) / 2, mx: (r.MUX + p.MUX) / 2, my: (r.MUY + p.MUY) / 2,
    angle: r.ANGLE || 0, k1l: hasK1L ? r.K1L : 0 });
}
const quads = els.filter(e => e.kw === 'QUADRUPOLE'), dips = els.filter(e => e.kw === 'SBEND'), pkgs = els.filter(e => e.kw === 'SEXTUPOLE');
// physical quads: pair half quads (HQFB*) across period boundaries, wrap-around pair (last, first)
const halves = quads.filter(q => q.name.startsWith('HQFB'));
const full = quads.filter(q => !q.name.startsWith('HQFB')).map(q => ({ members: [q] }));
const pairs = [[halves[halves.length - 1], halves[0]]];
for (let k = 1; k + 1 < halves.length; k += 2) pairs.push([halves[k], halves[k + 1]]);
for (const pr of pairs) full.push({ members: pr });
// BPM position = centre of each physical quad (use first member optics)
const bpms = full.map(f => f.members[0]);

const resp = (a, b, plane) => {
  const be = plane === 'x' ? [a.bx, b.bx] : [a.by, b.by], mu = plane === 'x' ? [a.mx, b.mx] : [a.my, b.my], Q = plane === 'x' ? Qx : Qy;
  return Math.sqrt(be[0] * be[1]) / (2 * Math.sin(Math.PI * Q)) * Math.cos(2 * Math.PI * Math.abs(mu[0] - mu[1]) - Math.PI * Q);
};
function respMatrix(obs, srcs, plane) { return obs.map(o => srcs.map(s => resp(o, s, plane))); }

function gauss(n) { let u = 0, v = 0; while (!u) u = Math.random(); v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
function trunc(n, c = 3) { let g = gauss(); while (Math.abs(g) > c) g = gauss(); return g; }
// deterministic RNG for reproducibility
let seed = 12345; Math.random = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return (seed + 0.5) / 4294967296; };

// ---- validation: displace QD[10] by 1 mm
{
  const qd = quads.filter(q => q.name === 'QD')[9];
  const obs = els.concat();
  for (const plane of ['x', 'y']) {
    let mx = 0;
    for (const o of obs) mx = Math.max(mx, Math.abs(resp(o, qd, plane) * qd.k1l * 1e-3));
    console.log(`[validate] 1 mm shift of QD[10], ${plane}: max orbit at magnet centres = ${(mx * 1e3).toFixed(3)} mm  (MAD-X: ${plane === 'x' ? '1.063' : '2.150'} mm)`);
  }
}

function solve(Aminus, b) { // Gaussian elimination with partial pivoting
  const n = b.length, M = Aminus.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  const x = new Array(n);
  for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = s / M[r][r]; }
  return x;
}

const SIG = { tf: parseFloat(process.env.TF || '1e-3'), roll: 0.5e-3, quad: 0.3e-3, bpm: 0.3e-3 };
const LAMF = parseFloat(process.env.LAM || '0.5');
const plan = {};
for (const plane of ['x', 'y']) {
  // sources: dipoles, quads
  const Rbq = respMatrix(bpms, bpms.length ? full.map(f => f.members[0]) : [], plane);
  const Rbd = respMatrix(bpms, dips, plane);
  const Rbc = respMatrix(bpms, pkgs, plane);
  const Rall_obs = els;
  const Rec = respMatrix(els, pkgs, plane); // for evaluating the corrected orbit everywhere
  const Reb = respMatrix(els, full.map(f => f.members[0]), plane), Red = respMatrix(els, dips, plane);
  // normal equations for corrector solve
  const nc = pkgs.length, lam = LAMF * bpms.length;
  const N = Array.from({ length: nc }, (_, i) => Array.from({ length: nc }, (_, j) => { let s = 0; for (let k = 0; k < bpms.length; k++) s += Rbc[k][i] * Rbc[k][j]; return s + (i === j ? lam : 0); }));
  const stats = { rms0: [], max0: [], rms1: [], max1: [], kmax: [], krms: [] };
  for (let seedn = 0; seedn < 300; seedn++) {
    // kicks (rad)
    const kq = full.map(f => { const d = SIG.quad * trunc(); return f.members.reduce((s, m) => s + m.k1l * d, 0); });
    const kd = dips.map(d => plane === 'x' ? d.angle * SIG.tf * trunc() : d.angle * SIG.roll * trunc());
    const x0 = els.map((e, a) => { let s = 0; for (let k = 0; k < kq.length; k++) s += Reb[a][k] * kq[k]; for (let k = 0; k < kd.length; k++) s += Red[a][k] * kd[k]; return s; });
    const xb = bpms.map((b, a) => { let s = 0; for (let k = 0; k < kq.length; k++) s += Rbq[a][k] * kq[k]; for (let k = 0; k < kd.length; k++) s += Rbd[a][k] * kd[k]; return s + SIG.bpm * trunc(); });
    const rhs = Array.from({ length: nc }, (_, i) => { let s = 0; for (let k = 0; k < bpms.length; k++) s += Rbc[k][i] * xb[k]; return -s; });
    const th = solve(N, rhs);
    const x1 = x0.map((v, a) => { let s = v; for (let i = 0; i < nc; i++) s += Rec[a][i] * th[i]; return s; });
    const rms = (a) => Math.sqrt(a.reduce((s, v) => s + v * v, 0) / a.length), mx = (a) => Math.max(...a.map(Math.abs));
    stats.rms0.push(rms(x0)); stats.max0.push(mx(x0)); stats.rms1.push(rms(x1)); stats.max1.push(mx(x1)); stats.kmax.push(mx(th)); stats.krms.push(rms(th));
  }
  const pct = (a, p) => [...a].sort((u, v) => u - v)[Math.floor(p * a.length)];
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  plan[plane] = { rms_before_mm: mean(stats.rms0) * 1e3, max_before_p95_mm: pct(stats.max0, 0.95) * 1e3,
    rms_after_mm: mean(stats.rms1) * 1e3, max_after_p95_mm: pct(stats.max1, 0.95) * 1e3,
    kick_rms_urad: mean(stats.krms) * 1e6, kick_max_p95_urad: pct(stats.kmax, 0.95) * 1e6, kick_max_max_urad: Math.max(...stats.kmax) * 1e6 };
}
console.log(`TF=${SIG.tf} lambda=${LAMF}; Tunes used: Qx=${Qx} Qy=${Qy}; sigmas: TF ${SIG.tf}, roll ${SIG.roll * 1e3} mrad, quad misalignment ${SIG.quad * 1e3} mm, BPM offset ${SIG.bpm * 1e3} mm; ${pkgs.length} correctors, ${bpms.length} BPMs, 300 seeds`);
for (const p of ['x', 'y']) {
  const r = plan[p];
  console.log(`[${p}] uncorrected rms ${r.rms_before_mm.toFixed(2)} mm, max(95%) ${r.max_before_p95_mm.toFixed(2)} mm | corrected rms ${r.rms_after_mm.toFixed(2)} mm, max(95%) ${r.max_after_p95_mm.toFixed(2)} mm | kick rms ${r.kick_rms_urad.toFixed(0)} urad, max(95%) ${r.kick_max_p95_urad.toFixed(0)} urad, worst ${r.kick_max_max_urad.toFixed(0)} urad`);
}
if (!process.env.NOSAVE) fs.writeFileSync(path.join(root, 'magnet_design', 'cod_results.json'), JSON.stringify({ SIG, plan, Qx, Qy, ncorr: pkgs.length, nbpm: bpms.length }, null, 1));
