// 2D FEA of the H-type dipole cross-section through the ramp (0.2 -> 1.213 T).
// Env: SHIM_D (mm), SHIM_W (mm), FINE (mm, grid), LEVELS (comma list of NI fractions), OUT (json file), SCAN=1 for a shim scan.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeAxis, makeProblem, solve, MU0, Hof } from './fea2d.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const D = JSON.parse(fs.readFileSync(path.join(here, 'design_results.json'), 'utf8')).R.dipole;

const GEO = JSON.parse(process.env.GEO || '{}');
const gap = D.gap, Wp = D.Wp, h_win = D.h_win, coil_w = D.coil_w, coil_h = D.coil_h;
export const t_leg = GEO.t_leg ?? D.t_leg, t_yoke = GEO.t_yoke ?? GEO.t_leg ?? D.t_leg;
export const w_win = GEO.w_win ?? D.w_win;
const Wh = Wp / 2 + w_win + t_leg, Hh = h_win / 2 + t_yoke, margin = 0.04;
const NI_design = GEO.NI ?? D.NI;                 // total ampere-turns per side (design.mjs, includes 2 % lamination factor)
const fine = (+process.env.FINE || 0.5) * 1e-3;

export function buildDipole(shimD, shimW) {
  const cx0 = Wp / 2 + 0.010, cx1 = cx0 + coil_w, cy0 = gap / 2 + 0.006, cy1 = cy0 + coil_h;
  const rfb = +(process.env.FILLET || 10) * 1e-3;
  const xb = [0, Wp / 2 - shimW, Wp / 2, Wp / 2 + rfb, cx0, cx1, Wp / 2 + w_win - rfb, Wp / 2 + w_win, Wh, Wh + margin];
  for (let x = 0.01; x < 0.1; x += 0.01) xb.push(x);
  const yb = [0, gap / 2, gap / 2 + shimD, cy0, cy1, h_win / 2 - rfb, h_win / 2, Hh, Hh + margin, 0.02, 0.04];
  const hx = (x) => (x < 0.08 ? fine : x < 0.1 ? fine / 2 : Math.min(6e-3, fine / 2 * (1 + (x - 0.1) / 0.015)));
  const hy = (y) => (y < gap / 2 + 0.003 ? fine : Math.min(5e-3, fine * (1 + (y - gap / 2 - 0.003) / 0.01)));
  const xs = makeAxis(xb, hx), ys = makeAxis(yb, hy);
  // fillets (radius rf) in the two window corners where the iron would otherwise have a re-entrant 270 degree corner
  const rf = +(process.env.FILLET || 10) * 1e-3;
  const fil = (x, y, xc, yc, sx, sy) => { const dx = (x - xc) * sx, dy = (y - yc) * sy; return dx > 0 && dx < rf && dy > 0 && dy < rf && Math.hypot(dx - rf, dy - rf) > rf; };
  const mat = (x, y) => {
    if (fil(x, y, Wp / 2, h_win / 2, 1, -1) || fil(x, y, Wp / 2 + w_win, h_win / 2, -1, -1)) return 1;
    if (x > cx0 && x < cx1 && y > cy0 && y < cy1) return 2;
    if (x < Wp / 2 && y > gap / 2 + (x > Wp / 2 - shimW ? shimD : 0) && y < h_win / 2) return 1;   // pole (with edge shim)
    if (x > Wp / 2 + w_win && x < Wh) return 1;                                                      // return leg
    if (y > h_win / 2 && y < Hh && x < Wh) return 1;                                                 // top yoke
    return 0;
  };
  const Jfun = () => -1 / (coil_w * coil_h);   // per ampere-turn of the block (scaled in solve)
  return makeProblem({ xs, ys, mat, J: Jfun, bc: { left: 'D', right: 'D', bottom: 'N', top: 'D' } });
}

function midplane(P) {
  const x = [], by = [];
  for (let i = 0; i < P.cx; i++) { x.push(0.5 * (P.xs[i] + P.xs[i + 1])); by.push(P.By[i]); }
  return { x, by };
}
const interp = (x, y, xq) => { let i = 1; while (i < x.length - 1 && x[i] < xq) i++; const t = (xq - x[i - 1]) / (x[i] - x[i - 1]); return y[i - 1] + t * (y[i] - y[i - 1]); };

export function analyse(P) {
  const { x, by } = midplane(P);
  const B0 = by[0];
  const pts = [10, 20, 25, 30, 33].map(mm => [mm, interp(x, by, mm * 1e-3) / B0 - 1]);
  // fit dB/B = c2 u^2 + c4 u^4 + c6 u^6, u = x/25 mm, least squares over |x| <= 33 mm
  const u = [], d = [];
  for (let i = 0; i < x.length; i++) if (x[i] <= 0.033) { u.push(x[i] / 0.025); d.push(by[i] / B0 - 1); }
  const M = [[0,0,0],[0,0,0],[0,0,0]], r = [0,0,0];
  for (let k = 0; k < u.length; k++) { const f = [u[k]**2, u[k]**4, u[k]**6]; for (let a = 0; a < 3; a++) { r[a] += f[a] * d[k]; for (let b = 0; b < 3; b++) M[a][b] += f[a] * f[b]; } }
  // solve 3x3
  const m = M.map((row, i) => [...row, r[i]]);
  for (let i = 0; i < 3; i++) { let p = i; for (let k = i + 1; k < 3; k++) if (Math.abs(m[k][i]) > Math.abs(m[p][i])) p = k; [m[i], m[p]] = [m[p], m[i]]; for (let k = i + 1; k < 3; k++) { const f = m[k][i] / m[i][i]; for (let c = i; c < 4; c++) m[k][c] -= f * m[i][c]; } }
  const c = [0,0,0]; for (let i = 2; i >= 0; i--) { let s = m[i][3]; for (let k = i + 1; k < 3; k++) s -= m[i][k] * c[k]; c[i] = s / m[i][i]; }
  const maxdev = Math.max(...pts.map(p => Math.abs(p[1])));
  let maxAll = 0; for (let i = 0; i < x.length; i++) if (x[i] <= 0.033) maxAll = Math.max(maxAll, Math.abs(by[i] / B0 - 1));
  // mean flux density in representative iron sections (corner peaks excluded)
  const avg = (xa, xb, ya, yb) => { let sB = 0, sA = 0; for (let j = 0; j < P.cy; j++) for (let i = 0; i < P.cx; i++) { const c2 = i + j * P.cx; if (P.cm[c2] !== 1) continue; const xc = 0.5 * (P.xs[i] + P.xs[i + 1]), yc = 0.5 * (P.ys[j] + P.ys[j + 1]); if (xc < xa || xc > xb || yc < ya || yc > yb) continue; const ar = (P.xs[i + 1] - P.xs[i]) * (P.ys[j + 1] - P.ys[j]); sB += P.Bm[c2] * ar; sA += ar; } return sB / sA; };
  const Bpole = avg(0, Wp / 2 - 0.012, gap / 2 + 0.012, h_win / 2 - 0.02);
  const Bleg = avg(Wp / 2 + w_win + 0.004, Wh, 0, h_win / 4);
  const Byoke = avg(0, Wp / 2 - 0.012, h_win / 2 + 0.004, Hh);
  const Byoke_corner = avg(Wp / 2 + w_win, Wh, h_win / 2 + 0.004, Hh);
  return { B0, pts, Byoke_corner, b3: c[0], b5: c[1], b7: c[2], maxdev, maxAll, Bpole, Bleg, Byoke };
}

export function run(shimD, shimW, fractions, verbose = true) {
  const P = buildDipole(shimD, shimW);
  const out = [];
  for (const f of fractions) {
    const t0 = Date.now();
    solve(P, f * NI_design / 2, { probe: (Q) => Q.By[0] });         // each quarter block carries NI/2
    const a = analyse(P);
    out.push({ frac: f, NI: f * NI_design, ...a, nl: P.nlIter, cg: P.cgIter, sec: (Date.now() - t0) / 1e3 });
    if (verbose) console.log(`f=${f.toFixed(3)} NI=${(f * NI_design / 1e3).toFixed(2)} kAt B0=${a.B0.toFixed(4)} T  max dB/B(<=33mm)=${(a.maxAll * 1e4).toFixed(1)}e-4  b3=${(a.b3 * 1e4).toFixed(2)}e-4  Bpole=${a.Bpole.toFixed(2)} Bleg=${a.Bleg.toFixed(2)} Byoke=${a.Byoke.toFixed(2)}  [nl ${P.nlIter}, cg ${P.cgIter}, ${((Date.now() - t0) / 1e3).toFixed(1)} s]`);
  }
  return { out, nodes: P.nx * P.ny };
}

// ampere-turns (per side) needed for a given central field, secant search on the fraction of NI_design
export function findNI(shimD, shimW, Btarget, f0 = 1.0) {
  const P = buildDipole(shimD, shimW);
  const eval_ = (f) => { solve(P, f * NI_design / 2, { probe: (Q2) => Q2.By[0] }); return P.By[0]; };
  let f1 = f0, b1 = eval_(f1), f2 = f1 * Btarget / b1 * 1.0, b2 = eval_(f2);
  for (let k = 0; k < 8 && Math.abs(b2 - Btarget) > 1e-3 * Btarget; k++) { const f3 = f2 + (Btarget - b2) * (f2 - f1) / (b2 - b1); f1 = f2; b1 = b2; f2 = f3; b2 = eval_(f2); }
  return { f: f2, NI: f2 * NI_design, B0: b2, an: analyse(P) };
}

if (process.env.FIND) {
  const r = findNI(+(process.env.SHIM_D || 1) * 1e-3, +(process.env.SHIM_W || 10) * 1e-3, +process.env.FIND, 1.1);
  console.log(`geometry t_leg=${(t_leg*1e3).toFixed(1)} t_yoke=${(t_yoke*1e3).toFixed(1)} w_win=${(w_win*1e3).toFixed(1)} W=${(2*Wh*1e3).toFixed(0)} mm: NI(B0=${r.B0.toFixed(4)} T)=${(r.NI/1e3).toFixed(2)} kAt (design ${(D.NI/1e3).toFixed(2)}), Bpole ${r.an.Bpole.toFixed(2)} Bleg ${r.an.Bleg.toFixed(2)} Byoke ${r.an.Byoke.toFixed(2)} Bcorner ${r.an.Byoke_corner.toFixed(2)}, max dB/B ${(r.an.maxAll*1e4).toFixed(1)}e-4, b3 ${(r.an.b3*1e4).toFixed(2)}e-4`);
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const fr = (process.env.LEVELS || '0.1,0.2,0.4,0.6,0.8,1.0').split(',').map(Number);
  if (process.env.SCAN) {
    const res = [];
    for (const d of (process.env.SD_LIST || '0,0.5,1,1.5,2').split(',').map(Number)) for (const w of (process.env.SW_LIST || '6,10,14').split(',').map(Number)) {
      const r = run(d * 1e-3, w * 1e-3, fr, false);
      const worst = Math.max(...r.out.map(o => o.maxAll));
      console.log(`shim d=${d} mm w=${w} mm : ` + r.out.map(o => `${o.B0.toFixed(2)}T:${(o.maxAll * 1e4).toFixed(1)}`).join('  ') + `  worst ${(worst * 1e4).toFixed(1)}e-4`);
      res.push({ d, w, worst, levels: r.out.map(o => [o.B0, o.maxAll]) });
    }
    fs.writeFileSync(path.join(here, 'fea_dipole_scan.json'), JSON.stringify(res, null, 1));
  } else {
    const d = +(process.env.SHIM_D || 1), w = +(process.env.SHIM_W || 10);
    console.log(`dipole cross-section FEA: shim ${d} mm x ${w} mm, grid ${fine * 1e3} mm`);
    const r = run(d * 1e-3, w * 1e-3, fr);
    fs.writeFileSync(path.join(here, process.env.OUT || 'fea_dipole_results.json'), JSON.stringify({ shim: { d, w }, geo: { gap, Wp, w_win, h_win, t_leg, t_yoke, W_tot: 2 * Wh, H_tot: 2 * Hh, coil_w, coil_h }, gap, NI_design, nodes: r.nodes, levels: r.out }, null, 1));
  }
}
