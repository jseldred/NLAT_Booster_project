// Dipole-quadrupole tracking error caused by iron saturation, from the 2D FEA transfer functions.
// Currents scale together (I_q = k I_d, calibrated at extraction); the residual is the error to be removed by trims.
import fs from 'node:fs';
const dip = JSON.parse(fs.readFileSync(new URL('./fea_dipole_results.json', import.meta.url))).levels;
const quad = JSON.parse(fs.readFileSync(new URL('./fea_quad_results.json', import.meta.url))).levels;
const R = JSON.parse(fs.readFileSync(new URL('./design_results.json', import.meta.url))).R;
const interp = (xs, ys, x) => { let i = 1; while (i < xs.length - 1 && xs[i] < x) i++; const t = (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[i - 1] + t * (ys[i] - ys[i - 1]); };
// transfer functions T = field per ampere-turn, relative to the low-field value
const dB = dip.map(l => l.B0), dT = dip.map(l => l.B0 / l.NI);
const qG = quad.map(l => l.G0), qT = quad.map(l => l.G0 / l.NI_pole);
const dT0 = dT[0], qT0 = qT[0];
const Bmin = R.dipole.B_min, Bmax = R.dipole.B_max;
const fam = [['QD', R.quads.QD.G], ['QFB', R.quads.QFB.G], ['QFS', R.quads.QFS.G]];
const out = { note: 'rel. transfer function T/T0 -1; tracking = (quad) - (dipole), referenced to the value at extraction (currents scale as one ramp)', rows: [] };
console.log('B (T)   dipole eps(%)   ' + fam.map(f => `${f[0]} G (T/m)  eps_q(%)  track(%)`).join('   '));
for (const frac of [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]) {
  const B = Bmin + frac * (Bmax - Bmin);
  const epsD = interp(dB, dT, B) / dT0 - 1, epsDext = interp(dB, dT, Bmax) / dT0 - 1;
  const row = { B, epsD: epsD * 100 };
  let s = `${B.toFixed(3)}  ${(epsD * 100).toFixed(2).padStart(8)}   `;
  for (const [nm, Gx] of fam) {
    const G = Gx * B / Bmax, Gext = Gx;
    const epsQ = interp(qG, qT, G) / qT0 - 1, epsQext = interp(qG, qT, Gext) / qT0 - 1;
    const track = (1 + epsQ) / (1 + epsD) / ((1 + epsQext) / (1 + epsDext)) - 1;      // error relative to the extraction calibration
    row[nm] = { G, epsQ: epsQ * 100, track: track * 100 };
    s += `${G.toFixed(2).padStart(8)}  ${(epsQ * 100).toFixed(2).padStart(8)}  ${(track * 100).toFixed(2).padStart(8)}   `;
  }
  console.log(s); out.rows.push(row);
}
fs.writeFileSync(new URL('./tracking_saturation.json', import.meta.url), JSON.stringify(out, null, 1));
