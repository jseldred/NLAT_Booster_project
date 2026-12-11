// 2D FEA of the quadrupole cross-section (one quadrant, poles on the axes, A = 0 on the axes).
// Env: FINE (mm), LEVELS (fractions of the design pole ampere-turns), OUT.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeAxis, makeProblem, solve, MU0 } from './fea2d.mjs';
const here = path.dirname(fileURLToPath(import.meta.url));
const Q = JSON.parse(fs.readFileSync(path.join(here, 'design_results.json'), 'utf8')).R.quad;

const GEO = JSON.parse(process.env.GEO || '{}');
const r0 = Q.r, NIp = GEO.NI ?? Q.NI_pole, pitch = 16e-3;
export const pw = (GEO.pw ?? Q.pole_width / 2 * 1e3) * 1e-3;                // pole half-width (m)
const Lyr = GEO.L ?? 2, Row = GEO.R ?? 8;                                    // layers (tangential) x rows (radial) per coil side
export const coil_h = GEO.coil_h ?? (Lyr * pitch + 6e-3), coil_w = GEO.coil_w ?? (Row * pitch + 6e-3);
const clr = 2e-3;
export const sx0 = GEO.legacy ? (r0 + coil_w + 0.012) - coil_w : Math.max(r0 + 0.012, pw + clr + coil_h + 2e-3);
export const r_root = sx0 + coil_w;
export const t_yoke = (GEO.ty ?? 29) * 1e-3;
const half = r_root + t_yoke, margin = 0.03;
const fine = (+process.env.FINE || 0.5) * 1e-3;

export function buildQuad() {
  const gap_c = clr;                                    // clearance between pole side and coil
  const sx1 = r_root;                                    // radial extent of the coil sides: sx0 .. sx1
  const sy0 = pw + gap_c, sy1 = sy0 + coil_h;
  const xb = [0, pw, r0, Math.sqrt(r0 * r0 + pw * pw), sx0, sy0, sy1, r_root, half, half + margin, 0.02, 0.04, 0.06];
  const hx = (x) => (x < 0.06 ? fine : Math.min(5e-3, fine * (1 + (x - 0.06) / 0.02)));
  const xs = makeAxis(xb, hx), ys = makeAxis(xb, hx);        // same breakpoints in y (symmetric about the diagonal)
  const inPole = (x, y) => y < pw && x > Math.sqrt(r0 * r0 + y * y) && x < r_root;                 // pole on +x axis, hyperbolic tip x^2 - y^2 = r0^2
  const inPoleY = (x, y) => x < pw && y > Math.sqrt(r0 * r0 + x * x) && y < r_root;                // pole on +y axis
  const mat = (x, y) => {
    if (x > sx0 && x < sx1 && y > sy0 && y < sy1) return 2;                  // coil side beside the +x pole
    if (y > sx0 && y < sx1 && x > sy0 && x < sy1) return 2;                  // coil side beside the +y pole
    if (inPole(x, y) || inPoleY(x, y)) return 1;
    if ((x > r_root || y > r_root) && x < half && y < half) return 1;        // yoke frame
    return 0;
  };
  const Jfun = () => 1 / (coil_w * coil_h);                                  // per ampere-turn of one coil side
  return makeProblem({ xs, ys, mat, J: Jfun, bc: { left: 'D', right: 'D', bottom: 'D', top: 'D' } });
}

export const Dout = 2 * half;
export function analyseQuad(P) {
  // Bx along the pole axis (y ~ 0): G(x) = Bx / x ; use row 0 cells
  const x = [], g = [];
  for (let i = 0; i < P.cx; i++) { const xc = 0.5 * (P.xs[i] + P.xs[i + 1]); if (xc > 0.003 && xc < 0.040) { x.push(xc); g.push(P.Bx[i] / xc); } }
  const at = (xq) => { let k = 0; while (k < x.length - 1 && x[k] < xq) k++; return g[k]; };
  const G0 = (at(0.004) + at(0.006) + at(0.008)) / 3;
  const pts = [10, 20, 30, 38].map(mm => [mm, at(mm * 1e-3) / G0 - 1]);
  // pole-tip field
  let Bmax_tip = 0; for (let i = 0; i < P.cx; i++) { const xc = 0.5 * (P.xs[i] + P.xs[i + 1]); if (xc > 0.036 && xc < 0.044) Bmax_tip = Math.max(Bmax_tip, P.Bm[i]); }
  // yoke flux density: mean over the yoke frame in the strip along the diagonal-near top segment
  let sB = 0, sA = 0, sBp = 0, sAp = 0;
  for (let j = 0; j < P.cy; j++) for (let i = 0; i < P.cx; i++) {
    const c = i + j * P.cx; if (P.cm[c] !== 1) continue;
    const xc = 0.5 * (P.xs[i] + P.xs[i + 1]), yc = 0.5 * (P.ys[j] + P.ys[j + 1]), ar = (P.xs[i + 1] - P.xs[i]) * (P.ys[j + 1] - P.ys[j]);
    if (xc > r_root + 0.003 && yc < 0.02) { sB += P.Bm[c] * ar; sA += ar; }                                 // yoke behind the +x pole
    if (xc > r0 + 0.02 && xc < r_root - 0.02 && yc < pw - 0.004) { sBp += P.Bm[c] * ar; sAp += ar; }       // pole body
  }
  return { G0, pts, Bmax_tip, Byoke: sB / sA, Bpole: sBp / sAp };
}

export function runQuad(fractions) {
  const P = buildQuad(), out = [];
  for (const f of fractions) {
    const t0 = Date.now();
    solve(P, f * NIp, { probe: (Q2) => { let s = 0; for (let i = 0; i < 20; i++) s += Q2.Bx[i] / (0.5 * (Q2.xs[i] + Q2.xs[i + 1])); return s; } });
    const a = analyseQuad(P);
    out.push({ frac: f, NI_pole: f * NIp, ...a, nl: P.nlIter, sec: (Date.now() - t0) / 1e3 });
    console.log(`f=${f.toFixed(3)} NIpole=${(f * NIp / 1e3).toFixed(2)} kAt G=${a.G0.toFixed(3)} T/m  dG/G(10,20,30,38 mm)=${a.pts.map(p => (p[1] * 1e4).toFixed(1)).join(',')}e-4  Btip=${a.Bmax_tip.toFixed(2)} Bpole=${a.Bpole.toFixed(2)} Byoke=${a.Byoke.toFixed(2)}  [nl ${P.nlIter}, ${((Date.now() - t0) / 1e3).toFixed(1)} s]`);
  }
  return { out, nodes: P.nx * P.ny };
}

export function findQuad(Gt) {
  const P = buildQuad(); const probe = (Q2) => { let s = 0; for (let i = 0; i < 20; i++) s += Q2.Bx[i] / (0.5 * (Q2.xs[i] + Q2.xs[i + 1])); return s; };
  const ev = (f) => { solve(P, f * NIp, { probe }); return analyseQuad(P).G0; };
  let f1 = 1.0, g1 = ev(f1), f2 = f1 * Gt / g1, g2 = ev(f2);
  for (let k = 0; k < 8 && Math.abs(g2 - Gt) > 2e-3 * Gt; k++) { const f3 = f2 + (Gt - g2) * (f2 - f1) / (g2 - g1); f1 = f2; g1 = g2; f2 = f3; g2 = ev(f2); }
  return { NI_pole: f2 * NIp, ...analyseQuad(P) };
}
if (process.env.FIND) {
  const r = findQuad(+process.env.FIND);
  console.log(`pw=${(pw*2e3).toFixed(0)} mm coil ${(coil_w*1e3).toFixed(0)}x${(coil_h*1e3).toFixed(0)} r_root=${(r_root*1e3).toFixed(0)} Dout=${(Dout*1e3).toFixed(0)} ty=${(t_yoke*1e3).toFixed(0)}: NIpole(G=${r.G0.toFixed(2)})=${(r.NI_pole/1e3).toFixed(2)} kAt  dG/G(10,20,30,38)=${r.pts.map(p => (p[1]*1e4).toFixed(1)).join(',')}e-4  Bpole ${r.Bpole.toFixed(2)} Byoke ${r.Byoke.toFixed(2)}`);
} else if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const fr = (process.env.LEVELS || '0.1,0.2,0.4,0.6,0.8,1.0').split(',').map(Number);
  console.log(`quadrupole cross-section FEA: r0=${r0 * 1e3} mm, pole width ${pw * 2e3} mm, NI/pole ${NIp.toFixed(0)}, grid ${fine * 1e3} mm, coil ${(coil_w*1e3).toFixed(0)}x${(coil_h*1e3).toFixed(0)}, r_root ${(r_root*1e3).toFixed(0)}, D_out ${(Dout*1e3).toFixed(0)} mm`);
  const r = runQuad(fr);
  fs.writeFileSync(path.join(here, process.env.OUT || 'fea_quad_results.json'), JSON.stringify({ r0, NI_pole: NIp, nodes: r.nodes, levels: r.out }, null, 1));
}
