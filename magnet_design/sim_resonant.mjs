// Time-domain (RK4) simulation of the White-type resonant cells designed in design.mjs.
// Topology (as in the existing Booster): source -> magnet (Lm,Rm) -> [choke (Lch,Rch) || capacitor C] -> return.
//   Lm di_m/dt = Vs - Rm i_m - vC ;  Lch di_L/dt = vC - Rch i_L ;  C dvC/dt = i_m - i_L
// Checks: (1) tuned cell reproduces Idc - Iac cos(wt); (2) detuning sensitivity; (3) tracking error between
// the dipole circuit and a quadrupole circuit when their capacitors drift (amplitude and mean regulated, phase not).
import fs from 'node:fs';
import path from 'node:path';
const file = process.argv[2] || 'magnet_design/design_results.json';
const J = JSON.parse(fs.readFileSync(file, 'utf8'));
const { R, ASSUME: A } = J;
const w = 2 * Math.PI * A.f, T = 1 / A.f;

function cellParams(kind) {
  if (kind === 'dipole') {
    const d = R.dipole, c = R.cell_dipole, n = c.nmag;
    const Rm = n * (d.Pac_j + d.Pedd) * 2 / d.Iac ** 2;     // effective AC resistance (Joule + eddy) of n magnets
    return { name: 'dipole', Lm: c.Lm, Lch: c.Lch, C: c.Cc, Rm, Rch: c.Rch_ac, Rm_dc: n * d.Rdc, Idc: c.Idc, Iac: c.Iac, Rch_ac: c.Rch_ac };
  }
  const q = R.quad, c = R.cell_QF, n = c.nmag;
  const sc = c.Ipk / q.Ipk;
  const Rm = n * (q.Pac_j + q.Pedd) * 2 / q.Iac ** 2;
  return { name: 'QF', Lm: c.Lm, Lch: c.Lch, C: c.Cc, Rm, Rch: c.Rch_ac, Rm_dc: n * q.Rdc, Idc: c.Idc, Iac: c.Iac, Rch_ac: c.Rch_ac };
}
// phasor input impedance at w for given C
function Zin(p, C) {
  const jwL = (L) => [0, w * L];
  const cmul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  const cdiv = (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; };
  const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const Zch = [p.Rch_ac, w * p.Lch], Zc = [0, -1 / (w * C)];
  const Zblk = cdiv(cmul(Zch, Zc), cadd(Zch, Zc));
  return cadd(cadd([p.Rm, w * p.Lm], Zblk), [0, 0]);
}
function simulate(p, C, Vdc, Vac, ncyc = 120, steps = 4000) {
  let x = [0, 0, 0]; // i_m, i_L, vC
  const dt = T / steps;
  const f = (t, s) => {
    const Vs = Vdc + Vac * Math.sin(w * t);
    return [(Vs - p.Rm * s[0] - s[2]) / p.Lm, (s[2] - p.Rch * s[1]) / p.Lch, (s[0] - s[1]) / C];
  };
  const rec = [];
  let t = 0;
  for (let n = 0; n < ncyc * steps; n++) {
    const k1 = f(t, x), k2 = f(t + dt / 2, x.map((v, i) => v + dt / 2 * k1[i])), k3 = f(t + dt / 2, x.map((v, i) => v + dt / 2 * k2[i])), k4 = f(t + dt, x.map((v, i) => v + dt * k3[i]));
    x = x.map((v, i) => v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
    t += dt;
    if (n >= (ncyc - 1) * steps) rec.push([t, x[0], x[1], x[2]]);
  }
  return rec;
}
function stats(rec) {
  const im = rec.map(r => r[1]), iL = rec.map(r => r[2]), vc = rec.map(r => r[3]);
  const mm = (a) => [Math.min(...a), Math.max(...a)];
  return { im: mm(im), iL: mm(iL), vC: mm(vc) };
}
const results = {};
for (const kind of ['dipole', 'QF']) {
  const p = cellParams(kind);
  const Z = Zin(p, p.C), Zabs = Math.hypot(...Z);
  const Vac = p.Iac * Zabs;                   // AC drive amplitude for target Iac
  const Vdc = (p.Rm_dc + p.Rch * 1) * p.Idc;   // DC drive (DC path resistances)
  // tuned run
  const p2 = { ...p, Rm: p.Rm };               // AC effective R in the DC path too -> bias value adjusts
  const Vdc_eff = (p.Rm + p.Rch) * p.Idc;
  const rec = simulate(p, p.C, Vdc_eff, Vac);
  const s = stats(rec);
  const Imax = s.im[1], Imin = s.im[0];
  const res = { kind, Vac_V: Vac, Vdc_V: Vdc_eff, Zres_ohm: Zabs, X_ohm: Z[1], target: [p.Idc - p.Iac, p.Idc + p.Iac], sim: s.im, vC_pk: Math.max(Math.abs(s.vC[0]), Math.abs(s.vC[1])),
    iL: s.iL, f_res_Hz: null, Q_eff: (w * p.Lm) / (Z[0] + 1e-12), P_ac_drive_kW: 0.5 * Vac * (Vac / Zabs) * (Z[0] / Zabs) / 1e3 };
  // detuning sensitivity (steady-state, analytic phasor with same drive)
  res.detune = [];
  for (const d of [-0.02, -0.01, -0.005, 0, 0.005, 0.01, 0.02]) {
    const Zd = Zin(p, p.C * (1 + d));
    res.detune.push({ dC_pct: d * 100, Iac_ratio: (Vac / Math.hypot(...Zd)) / p.Iac, phase_mrad: Math.atan2(Zd[1], Zd[0]) * 1e3 });
  }
  results[kind] = { p, res, rec };
}
// (A) drive voltage needed to hold the current amplitude and phase when a capacitor drifts
const pd = results.dipole.p, pq = results.QF.p;
const drive = [];
for (const d of [0, 0.005, 0.01, 0.02, -0.01]) {
  const row = { dC_pct: d * 100 };
  for (const [k, p] of [['dipole', pd], ['QF', pq]]) {
    const Z0 = Math.hypot(...Zin(p, p.C)), Zd = Math.hypot(...Zin(p, p.C * (1 + d)));
    row[k + '_drive_ratio'] = Zd / Z0;
  }
  drive.push(row);
}
// (B) tracking error between dipole and quad fields for a timing (phase) error of the quad current,
//     both currents regulated to the same normalised waveform  i(t)/Imax = (Idc - Iac cos wt)/Imax
const Imin_ratio = (R.beam.brho_inj / R.beam.brho_ext);
const idc = (1 + Imin_ratio) / 2, iac = (1 - Imin_ratio) / 2;
const trk = [];
for (const dphi of [0.5e-3, 1e-3, 2e-3, 5e-3, 10e-3]) {
  let emax = 0, tAt = 0;
  for (let i = 0; i <= 5000; i++) {
    const ph = Math.PI * i / 5000;                 // acceleration half cycle: B from min to max
    const nd = idc - iac * Math.cos(ph), nq = idc - iac * Math.cos(ph - dphi);
    const e = Math.abs(nq / nd - 1);
    if (e > emax) { emax = e; tAt = ph / Math.PI; }
  }
  trk.push({ dphi_mrad: dphi * 1e3, dt_us: dphi / w * 1e6, max_track_err_pct: emax * 100, at_fraction_of_ramp: tAt });
}
const out = { dipole: results.dipole.res, QF: results.QF.res, drive_vs_capacitor_drift: drive, tracking_vs_timing_error: trk,
  params: { dipole: pd, QF: pq } };
fs.writeFileSync(file.replace('design_results', 'sim_resonant_results'), JSON.stringify(out, null, 1));
const f2 = (x, n = 2) => Number(x).toFixed(n);
for (const k of ['dipole', 'QF']) {
  const r = results[k].res;
  console.log(`[${k}] Vac=${f2(r.Vac_V, 0)} V Vdc=${f2(r.Vdc_V, 0)} V  |Zres|=${f2(r.Zres_ohm, 4)} ohm (X=${f2(r.X_ohm, 4)})  Q_eff=${f2(r.Q_eff, 1)}`);
  console.log(`   i_magnet target ${f2(r.target[0], 0)}..${f2(r.target[1], 0)} A ; simulated ${f2(r.sim[0], 0)}..${f2(r.sim[1], 0)} A ; choke ${f2(r.iL[0], 0)}..${f2(r.iL[1], 0)} A ; cap voltage pk ${f2(r.vC_pk, 0)} V`);
  console.log('   detuning (same drive): ' + r.detune.map(d => `${d.dC_pct}% -> Iac x${f2(d.Iac_ratio, 3)} (phase ${f2(d.phase_mrad, 0)} mrad)`).join('; '));
}
console.log('Drive voltage needed (phase and amplitude regulated) when capacitor drifts:');
for (const d of drive) console.log(`   dC=${f2(d.dC_pct,1)}%: dipole x${f2(d.dipole_drive_ratio,3)}  quad x${f2(d.QF_drive_ratio,3)}`);
console.log('Dipole-quad field tracking error vs timing error of the quad current (worst case, at injection end of ramp):');
for (const t of trk) console.log(`   ${f2(t.dphi_mrad,1)} mrad = ${f2(t.dt_us,0)} us: max |dG/G| = ${f2(t.max_track_err_pct,3)} % (at ${f2(t.at_fraction_of_ramp*100,0)} % of ramp)`);
