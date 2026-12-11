// Practical magnet design for the Booster replacement ring (20 Hz resonant, 0.8 -> 8 GeV).
// Inputs : booster_replacement.tfs (optics), booster_replacement_seq.madx (matched strengths).
// Outputs: printed report + magnet_design/design_results.json
// Every engineering assumption is in ASSUME below; nothing else is hidden.
import fs from 'node:fs';
import path from 'node:path';
import { readTfs, magnetOptics } from './optics.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const MU0 = 4e-7 * Math.PI, CLIGHT = 299792458, PMASS = 0.9382720813;

// ------------------------------------------------------------------ assumptions
const VARIANT = process.env.VARIANT || 'solid';   // 'solid' copper or 'stranded' (transposed) copper
export const ASSUME = {
  variant: VARIANT, eddy_factor: VARIANT === 'stranded' ? 0.05 : 1.0,
  J_rms_max: 5.0e6, choke_Rdc_ratio: 0.5, quad_nper: 4,
  f: 20,                       // Hz ramp rate
  ek_inj: 0.8, ek_ext: 8.0,    // GeV kinetic
  eps_n95: 16e-6,              // m rad, 95 % normalised emittance (PIP-II Table 2.13)
  accept_factor: 2.0,          // aperture accepts 2 x the 95 % emittance (Proton Driver II criterion)
  dp_inj: 0.0045,              // +-dp/p at injection (bucket half-height 5.4 MeV at 0.8 GeV, BAR slide 15)
  cod_x: 5e-3, cod_y: 4e-3,    // residual closed-orbit after correction (m)
  tol: 2e-3,                   // alignment / pipe tolerance (m)
  pipe_wall: 0.45e-3, pipe_rho: 1.25e-6, // Inconel 718 (Eldred-Valishev: 0.45 mm wall, 125 uOhm cm)
  pipe_clear: 3e-3,            // pipe outer to pole clearance
  rho_cu20: 1.724e-8, alpha_cu: 0.00393, T_coil: 50, // coil mean temperature (C)
  fill_gap_leak: 1.35,         // yoke flux / gap flux; FEA (fea_dipole.mjs): 1.05 left the legs at 1.9 T and B0 at 1.17 T at design NI; 1.35 gives legs ~1.5 T
  stack: 0.98,                 // lamination stacking factor (existing Booster 98.5 %)
  steel_density: 7650,         // kg/m3 (M19)
  cu_density: 8960,
  B_yoke: 1.45,                // T peak in dipole yoke
  J_pk_max: 6.5e6,             // A/m2 peak current density in coil copper
  T_rise_max: 20, v_max: 3.0, dP_max: 8e5, // water: K, m/s, Pa
  cell_V_max: 3000,            // V peak to ground limit per resonant cell (Proton Driver II 3.05 kV)
  lam_loss_ref: { Bac: 0.647, W_kg: 0.49 }, // W/kg, 0.35 mm M17, 20 Hz, 1.5 T biased (PD2 Fig 5.2.6)
  loss_exp: 1.8,               // core loss ~ Bac^1.8 (between hysteresis ~1.6-2 and eddy 2)
  converter_eff: 0.93, pf_resonant: 0.9,
  quad_r: 0.045,               // quadrupole pole-tip radius (m)
};

// M19-type NOES (0.35 mm) typical DC B-H (A/m) -- vendor curve required before procurement
const BH = [[0,0],[0.2,35],[0.4,50],[0.6,62],[0.8,78],[1.0,100],[1.2,140],[1.4,250],[1.5,380],[1.6,700],[1.7,1500],[1.8,3200],[1.9,7500],[2.0,20000]];
export function Hof(B) { // A/m
  B = Math.abs(B);
  for (let i = 1; i < BH.length; i++) if (B <= BH[i][0]) { const [b0,h0] = BH[i-1], [b1,h1] = BH[i]; return h0 + (h1-h0)*(B-b0)/(b1-b0); }
  return BH.at(-1)[1] * (B / BH.at(-1)[0]) ** 8;
}

const A = ASSUME, w = 2 * Math.PI * A.f;
const rho_cu = A.rho_cu20 * (1 + A.alpha_cu * (A.T_coil - 20));
const R = {}; // results

// ------------------------------------------------------------------ beam & lattice inputs
const gam = (ek) => (PMASS + ek) / PMASS;
const bg = (ek) => Math.sqrt(gam(ek) ** 2 - 1);
const brho = (ek) => Math.sqrt((PMASS + ek) ** 2 - PMASS ** 2) * 1e9 / CLIGHT;
R.beam = { brho_inj: brho(A.ek_inj), brho_ext: brho(A.ek_ext), bg_inj: bg(A.ek_inj), bg_ext: bg(A.ek_ext) };
R.beam.eps_geo_inj = A.eps_n95 / R.beam.bg_inj;
R.beam.eps_geo_ext = A.eps_n95 / R.beam.bg_ext;

const seq = fs.readFileSync(path.join(root, 'booster_replacement_seq.madx'), 'utf8');
const K = {};
for (const m of seq.matchAll(/^\s*(\w+)\s*:?=\s*([-+0-9.eE]+)\s*;/gm)) K[m[1].toLowerCase()] = parseFloat(m[2]);
K.kfs = 1.0179 * K.kfb;
const ksf = K.ksf, ksd = K.ksd;
const optics = magnetOptics(readTfs(path.join(root, 'booster_replacement.tfs')));

// ------------------------------------------------------------------ aperture sizing
function halfAperture(bx, by, dx, dp) {
  const ex = A.accept_factor * R.beam.eps_geo_inj;
  return {
    x: Math.sqrt(ex * bx) + dx * dp + A.cod_x + A.tol,
    y: Math.sqrt(ex * by) + A.cod_y + A.tol,
  };
}
const dip = optics['B'];
R.dipole_aperture = halfAperture(dip.bxmax, dip.bymax, dip.dxmax, A.dp_inj);
// quadrupole classes: worst case over all quads (single quad design)
let qworst = { x: 0, y: 0, who: '' };
for (const o of Object.values(optics)) {
  if (o.kw !== 'QUADRUPOLE') continue;
  const h = halfAperture(o.bxmax, o.bymax, o.dxmax, A.dp_inj);
  if (Math.max(h.x, h.y) > Math.max(qworst.x, qworst.y)) qworst = { ...h, who: o.name, bx: o.bxmax, by: o.bymax, dx: o.dxmax };
}
R.quad_aperture = qworst;
R.dipole_pipe = { // elliptical inner pipe
  inner_h: 2 * R.dipole_aperture.x, inner_v: 2 * R.dipole_aperture.y,
};

// ------------------------------------------------------------------ dipole
const Ldip = 3.2, ndip = 48, theta = 2 * Math.PI / ndip;
const rho_b = Ldip / theta;
const Bmax = R.beam.brho_ext / rho_b, Bmin = R.beam.brho_inj / rho_b;
const Bac = (Bmax - Bmin) / 2, Bdc = (Bmax + Bmin) / 2;
const dBdt = w * Bac;
// geometry
const gap = Math.ceil((R.dipole_pipe.inner_v + 2 * A.pipe_wall + 2 * A.pipe_clear) * 1e3 / 2.5) * 2.5e-3 + 0.0; // round up to 2.5 mm
const GFR = R.dipole_pipe.inner_h;
const Wp = GFR + 2 * 1.0 * gap;                  // pole width: GFR + 1 gap each side (shims)
const Leff = Ldip, Lcore = Ldip - gap;           // effective length = core length + 1 gap (fringe field at each end)
function dipoleDesign(a /* conductor side, m */) {
  const Ntot = 24;                                  // turns around the gap (both coils)
  const Npole = Ntot / 2;
  // magnetic circuit
  const phi_per_m = Bmax * Wp * A.fill_gap_leak;     // Wb/m
  const t_leg = phi_per_m / 2 / A.B_yoke;            // each return leg and yoke thickness
  const hpole = 0.075;
  const NI_gap = Bmax * gap / MU0;
  // coil geometry (2 pancakes x Npole/2 turns... use 2 layers high): turns arranged 2 high x Npole/2 wide
  const ins = 1.5e-3, ground = 3e-3;
  const pitch = a + 2 * ins;
  const coil_w = (Npole / 2) * pitch + 2 * ground, coil_h = 2 * pitch + 2 * ground;
  const w_win = coil_w + 0.02;                        // window width beside pole
  const h_win = gap + 2 * (coil_h + 0.012);           // full window height
  const W_tot = Wp + 2 * w_win + 2 * t_leg, H_tot = h_win + 2 * t_leg;
  // iron mmf
  const B_pole = Bmax, B_leg = A.B_yoke;
  const path_pole = h_win / 2 - gap / 2 + h_win / 2 - gap / 2; // two pole pieces
  const path_h = 2 * (Wp / 2 + w_win + t_leg / 2);
  const path_v = h_win + t_leg;
  const NI_iron = Hof(B_pole) * path_pole + Hof(B_leg) * (path_h + path_v);
  const NI = (NI_gap + NI_iron) * 1.02;               // +2 % lamination air gaps
  const Ipk = NI / Ntot;
  // conductor
  const hole = Math.min(0.45 * a, 0.012);
  const Acu = a * a - Math.PI * hole * hole / 4;
  // currents
  const Imax = Ipk, Imin = Ipk * (Bmin / Bmax); // linear approx for rms (remanence neglected)
  const Idc = (Imax + Imin) / 2, Iac = (Imax - Imin) / 2, Irms = Math.sqrt(Idc ** 2 + Iac ** 2 / 2);
  // resistance
  const l_turn = 2 * (Lcore + 2 * 0.15) + 2 * (Wp + coil_w);
  const Rdc = rho_cu * l_turn * Ntot / Acu;
  const Pdc = Rdc * Idc ** 2, Pac_j = Rdc * Iac ** 2 / 2;
  // conductor eddy loss (PD2 eq): 20 % of conductors see pole-edge fringe field, rest see leakage
  const P_eddy_per_m = (b0) => (w ** 2 * b0 ** 2 * Acu * a * a) / (16 * rho_cu);
  const b_hi = 0.5 * Bac, b_lo = 0.12 * Bac;
  const len_cond = l_turn * Ntot;
  const Pedd = A.eddy_factor * len_cond * (0.2 * P_eddy_per_m(b_hi) + 0.8 * P_eddy_per_m(b_lo));
  // inductance
  const Aeff = (Wp + gap) * (Lcore + gap);
  const L = MU0 * Ntot ** 2 * Aeff / gap * 1.12;     // +12 % leakage/end flux
  const W_pk = 0.5 * L * Ipk ** 2;
  // core
  const area_core = W_tot * H_tot - 2 * w_win * h_win - Wp * gap - 0 /* poles fill centre */ ;
  const vol = area_core * Lcore * A.stack;
  const mass_core = vol * A.steel_density;
  const Bac_core = Bac * (Bmax / Bmax);
  const w_core = A.lam_loss_ref.W_kg * (Bac / A.lam_loss_ref.Bac) ** A.loss_exp;
  const Pcore = mass_core * w_core;
  const mass_cu = len_cond * Acu * A.cu_density;
  return { a, hole, Acu, Ntot, NI, Ipk, Idc, Iac, Irms, Jpk: Ipk / Acu, Jrms: Irms / Acu, l_turn, Rdc, Pdc, Pac_j, Pedd,
    L, W_pk, Vpk: w * L * Iac, Lcore_: Lcore, gap, Wp, t_leg, w_win, h_win, W_tot, H_tot, coil_w, coil_h, mass_core, mass_cu, Pcore, w_core,
    Ptot: Pdc + Pac_j + Pedd + Pcore, NI_gap, NI_iron, len_cond, B_leg };
}
const sweep = [];
for (let a = 0.014; a <= 0.0361; a += 0.002) sweep.push(dipoleDesign(a));
R.dipole_sweep = sweep.map(d => ({ a_mm: d.a * 1e3, Jpk: d.Jpk / 1e6, Pdc: d.Pdc, Pac_j: d.Pac_j, Pedd: d.Pedd, Pcore: d.Pcore, Ptot: d.Ptot, W_tot: d.W_tot, H_tot: d.H_tot }));
// choose: minimum total loss subject to Jpk <= J_pk_max and width <= 0.75 m
const feas = sweep.filter(d => d.Jrms <= A.J_rms_max && d.W_tot <= 0.75);
const D = feas.reduce((b, d) => (d.Ptot < b.Ptot ? d : b), feas[0]);
R.dipole = { ...D, count: ndip, L_eff: Ldip, rho_b, B_max: Bmax, B_min: Bmin, B_ac: Bac, dBdt, theta,
  sagitta: Ldip ** 2 / (8 * rho_b) };
// iron nonlinearity of the dipole transfer function between inj and ext
R.dipole.NI_iron_frac_max = D.NI_iron / D.NI_gap;
R.dipole.NI_iron_frac_inj = (Hof(Bmin) * 2 * (D.h_win - D.gap / 2) + Hof(Bmin * D.B_leg / Bmax) * (2 * (D.Wp / 2 + D.w_win + D.t_leg / 2) + D.h_win + D.t_leg)) / (Bmin * D.gap / MU0);
// vacuum pipe eddy heating (thin elliptical Inconel tube, vertical field)
{
  const a_h = R.dipole_pipe.inner_h / 2, t = A.pipe_wall;
  const P_per_m = Math.PI * a_h ** 3 * t * (dBdt ** 2 / 2) / A.pipe_rho;
  R.dipole.pipe_eddy_W_per_m = P_per_m; R.dipole.pipe_eddy_total_kW = P_per_m * Ldip * ndip / 1e3;
}

// ------------------------------------------------------------------ quadrupole
const quadList = ['qd', 'qfb', 'qfs']; // regular
const Gof = (k) => Math.abs(k) * R.beam.brho_ext;
const quads = {
  QD: { k: K.kd, n: 42 }, QFB: { k: K.kfb, n: 22 }, QFS: { k: K.kfs, n: 21 },
  qa: { k: K.kqa, n: 1 }, qs0: { k: K.kqs0, n: 1 }, qb: { k: K.kqb, n: 1 }, hqfb1: { k: K.kfb1, n: 1 }, qi1: { k: K.kqi1, n: 1 },
  qsi: { k: K.kqsi, n: 1 }, qi2: { k: K.kqi2, n: 1 }, hqfb2: { k: K.kfb2, n: 1 }, qc: { k: K.kqc, n: 1 }, qs3: { k: K.kqs3, n: 1 }, qe: { k: K.kqe, n: 1 },
};
for (const q of Object.values(quads)) q.G = Gof(q.k);
const SPECIAL = ['qi1', 'qsi'];                                           // injection doublet: 17.9 and 18.4 T/m, separate (larger) magnet design
const Gmax = Math.ceil(Math.max(...Object.entries(quads).filter(([n]) => !SPECIAL.includes(n)).map(([, q]) => q.G)) * 2) / 2;   // rating of the standard quad (15.5 T/m)
const Gspecial = Math.max(...SPECIAL.map(n => quads[n].G));
// Cross-section from the 2D FEA (fea_quad.mjs): pole width 76 mm, 4 x 4 coil of 13 mm conductor, 40 mm yoke, D_out 444 mm,
// NI/pole 13.6-13.9 kAt at 15.5 T/m (FEA) -> 14.0 kAt used; special: pole width 84 mm, yoke 55 mm, D_out 482 mm, 18.3 kAt at 18.4 T/m
const QFEA = { pole_width: 0.076, coil_w: 0.070, coil_h: 0.070, N: 16, a: 0.013, hole: 0.005, D_out: 0.444, iron_area: 0.1048, NI_rated: 14.0e3, G_rated: 15.5,
               sp: { D_out: 0.482, iron_area: 0.1393, NI_rated: 18.3e3, G_rated: 18.4 } };
const Lq = 0.6, rq = A.quad_r;
function quadDesign() {
  const NI_pole = QFEA.NI_rated * Gmax / QFEA.G_rated;       // FEA-calibrated (includes leakage and iron saturation)
  const Gmin_inj = Gmax * R.beam.brho_inj / R.beam.brho_ext;
  const { N, a, hole, coil_w, coil_h, pole_width, D_out } = QFEA;
  const Ipk = NI_pole / N, Acu = a * a - Math.PI * hole ** 2 / 4, pitch = 16e-3;
  const Lcore = Lq - 0.06;
  const area_core = QFEA.iron_area;
  const mass_core = area_core * Lcore * A.stack * A.steel_density;
  // electrical (per magnet)
  const l_turn = 2 * (Lcore + 2 * 0.06) + 2 * (pole_width + 0.5 * coil_h) + 0.0;
  const Rdc = rho_cu * l_turn * N * 4 / Acu;                // 4 coils in series
  const Imax = Ipk, Imin = Ipk * (R.beam.brho_inj / R.beam.brho_ext);
  const Idc = (Imax + Imin) / 2, Iac = (Imax - Imin) / 2, Irms = Math.sqrt(Idc ** 2 + Iac ** 2 / 2);
  const Pdc = Rdc * Idc ** 2, Pac_j = Rdc * Iac ** 2 / 2;
  const Wmag = 6.0 * Gmax ** 2 * Math.PI * rq ** 4 * Lq / (4 * MU0); // 6 x ideal-aperture energy: calibrated on J-PARC QFN (6.1) and Nagaitsev-Lebedev (5.8)
  const L = 2 * Wmag / Ipk ** 2;
  const Pedd = A.eddy_factor * 4 * N * l_turn * (w ** 2 * (0.25 * 0.35 * (Gmax * rq) * (1 - R.beam.brho_inj / R.beam.brho_ext) / 2) ** 2 * Acu * a * a) / (16 * rho_cu);
  const Bac_c = 0.5 * Gmax * rq * (1 - R.beam.brho_inj / R.beam.brho_ext);
  const w_core = A.lam_loss_ref.W_kg * (Bac_c / A.lam_loss_ref.Bac) ** A.loss_exp;
  const Pcore = mass_core * w_core;
  const len_cond = l_turn * N * 4;
  const mass_cu = len_cond * Acu * A.cu_density;
  return { N, Ipk, a, hole, Acu, Jpk: Ipk / Acu, Jrms: Irms / Acu, Irms, Idc, Iac, Rdc, Pdc, Pac_j, Pedd, Pcore, Ptot: Pdc + Pac_j + Pedd + Pcore,
    L, W_pk: 0.5 * L * Ipk ** 2, Vpk: w * L * Iac, D_out, mass_core, mass_cu, len_cond, coil_w, coil_h, pole_width, B_tip: Gmax * rq, NI_pole, l_turn, Lcore };
}
R.quad = { ...quadDesign(), r: rq, L_eff: Lq, G_max: Gmax, count: 96 };
R.quads = quads;
// scale per-quad power with (G/Gmax)^2 for DC/AC resistive parts
R.quad.avg_scale = (() => { let s = 0, n = 0; for (const [nm, q] of Object.entries(quads)) { const sc = SPECIAL.includes(nm) ? (QFEA.sp.NI_rated / QFEA.NI_rated) ** 2 * (q.G / QFEA.sp.G_rated) ** 2 : (q.G / Gmax) ** 2; s += q.n * sc; n += q.n; } return s / n; })();
R.quad_special = { n: SPECIAL.length, G_max: Gspecial, ...QFEA.sp, note: 'same 4x4 coil, 16 turns; Ipk = ' + (QFEA.sp.NI_rated / QFEA.N).toFixed(0) + ' A' };

// ------------------------------------------------------------------ sextupole/corrector package (0.3 m)
const sext = {
  SF: { B2: ksf * R.beam.brho_ext, n: 46 }, SD: { B2: ksd * R.beam.brho_ext, n: 46 }, r: 0.045, L: 0.30,
};
sext.NI_pole_SD = Math.abs(sext.SD.B2) * sext.r ** 3 / (6 * MU0) * 1.1;
sext.NI_pole_SF = Math.abs(sext.SF.B2) * sext.r ** 3 / (6 * MU0) * 1.1;
sext.Btip_SD = Math.abs(sext.SD.B2) * sext.r ** 2 / 2;
sext.corr_theta = 0.6e-3; // rad at 8 GeV (orbit Monte Carlo: worst kick 0.61 mrad, cod.mjs)
sext.corr_BL = sext.corr_theta * R.beam.brho_ext;
sext.corr_B = sext.corr_BL / 0.25;
sext.corr_NI = sext.corr_B * 0.07 / MU0 * 1.05;
R.sext = sext;

// ------------------------------------------------------------------ resonant circuits
function cellDesign(Lm, Rm_dc, Rm_ac, Idc, Iac, nmag, label) {
  const Lch = 2 * Lm;                                 // choke = 2 x magnet (Booster: 40 / 20.4 mH)
  const Cc = (1 + Lch / Lm) / (w ** 2 * Lch);         // series resonance of Lm with (Lch || C)
  const Vm = w * Lm * Iac;                            // peak AC voltage across magnet string
  const Vblock = Vm;                                  // block voltage equal in magnitude at resonance
  const Ich = Vblock / (w * Lch), Ic = Vblock * w * Cc;
  const Ech = 0.5 * Lch * (Idc + Ich) ** 2, Ec = 0.5 * Cc * Vblock ** 2;
  const Qch = 40, Rch_ac = w * Lch / Qch;             // choke AC resistance from Q = 40
  const Rch_dc = Rm_dc * A.choke_Rdc_ratio;           // choke DC resistance (Booster: 0.85 x magnet; oversized choke copper here)
  const P_ac = 0.5 * Rm_ac * Iac ** 2 + 0.5 * Rch_ac * Ich ** 2 + 0.5 * (Vblock * w * Cc * Vblock) * 0.0003 /* cap tan d 3e-4 */ * 1;
  const P_dc = (Rm_dc + Rch_dc) * Idc ** 2;
  return { label, nmag, Lm, Lch, Cc, Vm, Ich, Ic, Ech, Ec, Rch_ac, Rch_dc, P_ac, P_dc, Idc, Iac, Qcell: w * Lm / (Rm_ac + 1e-12) };
}
// dipole cells: 2 dipoles per cell -> 24 cells
{
  const d = R.dipole, nper = 2;
  const Rm_ac = (d.Pac_j + d.Pedd) * 2 / d.Iac ** 2;
  R.cell_dipole = cellDesign(nper * d.L, nper * d.Rdc, Rm_ac * nper, d.Idc, d.Iac, nper, 'dipole');
  R.cell_dipole.ncells = ndip / nper;
}
// quad buses: QF (43 mags), QD (42 mags). cells of 2 magnets.
for (const [name, n, G] of [['QD', 42, quads.QD.G], ['QF', 43, (quads.QFB.G * 22 + quads.QFS.G * 21) / 43]]) {
  const q = R.quad, sc = (G / Gmax), nper = A.quad_nper;
  const Ipk = q.Ipk * sc, Imin = Ipk * (R.beam.brho_inj / R.beam.brho_ext);
  const Idc = (Ipk + Imin) / 2, Iac = (Ipk - Imin) / 2;
  const Rm_ac = (q.Pac_j + q.Pedd) * 2 / q.Iac ** 2;
  const cell = cellDesign(nper * q.L, nper * q.Rdc, Rm_ac * nper, Idc, Iac, nper, name);
  cell.ncells = Math.ceil(n / nper); cell.n_mag = n; cell.Ipk = Ipk;
  R['cell_' + name] = cell;
}

// ------------------------------------------------------------------ cooling water (LCW)
function cooling(P_W, l_cond, hole, label) {
  // choose number of parallel hydraulic circuits so that dT <= limit and dP <= limit at v <= v_max
  const rho_w = 995, cp = 4180, mu = 0.0008;
  for (let nc = 1; nc <= 16; nc++) {
    const Lc = l_cond / nc, Ac = Math.PI * hole ** 2 / 4;
    // v from dP limit (Blasius turbulent friction), capped at v_max
    let v = A.v_max;
    const f = (vv) => 0.3164 / Math.pow(rho_w * vv * hole / mu, 0.25);
    while (v > 0.5 && f(v) * Lc / hole * rho_w * v * v / 2 > A.dP_max) v -= 0.05;
    const dP = f(v) * Lc / hole * rho_w * v * v / 2;
    const Q = v * Ac * nc;
    const dT = P_W * 0.95 / (rho_w * cp * Q); // 95 % of loss to water
    if (dT <= A.T_rise_max) return { label, circuits: nc, v, dP_bar: dP / 1e5, flow_Lmin: Q * 6e4, dT, hole_mm: hole * 1e3, length_m: Lc };
  }
  return { label, circuits: 16, note: 'cannot meet dT' };
}
{
  const d = R.dipole;
  const Pm = d.Pdc + d.Pac_j + d.Pedd;
  R.cool_dipole = cooling(Pm, d.len_cond, d.hole, 'dipole');
  const q = R.quad, Pq = (q.Pdc + q.Pac_j + q.Pedd) * R.quad.avg_scale;
  R.cool_quad = cooling((q.Pdc + q.Pac_j + q.Pedd), q.len_cond, q.hole, 'quad (at Gmax)');
}

// ------------------------------------------------------------------ totals: power, mass
const nQ = 96;
const Pq_coil_avg = (R.quad.Pdc + R.quad.Pac_j + R.quad.Pedd) * R.quad.avg_scale;
const T = {};
T.dipole_coil_kW = ndip * (R.dipole.Pdc + R.dipole.Pac_j + R.dipole.Pedd) / 1e3;
T.dipole_core_kW = ndip * R.dipole.Pcore / 1e3;
T.quad_coil_kW = nQ * Pq_coil_avg / 1e3;
T.quad_core_kW = nQ * R.quad.Pcore * R.quad.avg_scale / 1e3;
T.pipe_eddy_kW = R.dipole.pipe_eddy_total_kW * 1.0 + 0.3 * R.dipole.pipe_eddy_total_kW; // dipoles + ~30 % extra in quads/drifts
const chokes_cap = (c) => (c.ncells * (0.5 * c.Rch_ac * c.Ich ** 2 + c.Rch_dc_calc || 0));
T.choke_cap_kW = (() => {
  let s = 0;
  for (const c of [R.cell_dipole, R.cell_QD, R.cell_QF]) {
    s += c.ncells * (0.5 * c.Rch_ac * c.Ich ** 2 + c.Rch_dc * c.Idc ** 2 + 0.5 * (c.Vm * c.Vm * w * c.Cc) * 0.0003);
  }
  return s / 1e3;
})();
T.sext_corr_kW = 92 * 0.6; // 0.6 kW per package incl. correctors (estimate)
T.insertion_ps_kW = 11 * 4; // individually powered insertion quads (supply losses) estimate
T.tunnel_heat_kW = T.dipole_coil_kW + T.dipole_core_kW + T.quad_coil_kW + T.quad_core_kW + T.pipe_eddy_kW + T.sext_corr_kW; // released in the tunnel
T.yard_heat_kW = T.choke_cap_kW;                                                                                         // chokes and capacitors in the utility yard / galleries
T.magnet_heat_total_kW = T.tunnel_heat_kW + T.yard_heat_kW;
T.mains_kW = T.magnet_heat_total_kW / A.converter_eff + T.insertion_ps_kW;
// reactive power of resonant circuits is circulated locally; mains sees DC + loss real power
T.stored_energy_dipole_MJ = ndip * R.dipole.W_pk / 1e6;
T.stored_energy_quad_MJ = nQ * R.quad.W_pk * R.quad.avg_scale ** 1 / 1e6;
T.cap_energy_MJ = (R.cell_dipole.ncells * R.cell_dipole.Ec + R.cell_QD.ncells * R.cell_QD.Ec + R.cell_QF.ncells * R.cell_QF.Ec) / 1e6;
T.choke_energy_MJ = (R.cell_dipole.ncells * R.cell_dipole.Ech + R.cell_QD.ncells * R.cell_QD.Ech + R.cell_QF.ncells * R.cell_QF.Ech) / 1e6;
T.mass_dipole_t = ndip * (R.dipole.mass_core + R.dipole.mass_cu * 1.0) / 1e3;
T.mass_dipole_steel_t = ndip * R.dipole.mass_core / 1e3; T.mass_dipole_cu_t = ndip * R.dipole.mass_cu / 1e3;
T.mass_quad_steel_t = nQ * R.quad.mass_core / 1e3; T.mass_quad_cu_t = nQ * R.quad.mass_cu / 1e3;
T.water_flow_total_Ls = (ndip * (R.cool_dipole.flow_Lmin) + nQ * R.cool_quad.flow_Lmin * Math.sqrt(R.quad.avg_scale)) / 60;
T.water_heat_kW = T.magnet_heat_total_kW * 0.95;
T.air_heat_kW = T.tunnel_heat_kW * 0.05;   // 5 % of tunnel heat reaches the air (the rest goes to LCW)
T.dBdt = dBdt;
T.rf_voltage_per_turn_kV = 474.2 * rho_b * dBdt / 1e3; // C * rho * dB/dt (V per turn at sin(phi_s)=1)
// physical envelopes and clearances along the beam line
{
  const d = R.dipole, q = R.quad;
  const core_in_dip = (Ldip - d.Lcore_) / 2;
  R.envelope = {
    dipole_core_len: d.Lcore_ ?? (Ldip - d.gap), dipole_coil_overhang_beyond_eff: 0.15 - d.gap / 2,
    quad_core_len: q.Lcore, quad_coil_beyond_eff: 0.06 - (Lq - q.Lcore) / 2,
  };
  R.envelope.clear_dipole_quad = 0.57 - R.envelope.dipole_coil_overhang_beyond_eff - R.envelope.quad_coil_beyond_eff;
  R.envelope.clear_quad_package = 0.25 - R.envelope.quad_coil_beyond_eff;
  R.envelope.clear_doublet = 0.47 - 2 * R.envelope.quad_coil_beyond_eff;
}
R.totals = T;

// ------------------------------------------------------------------ cost (USD, 2026) -- ASSUMED unit prices, low / base / high
export var PRICE = {
  steel_kg:       [2.2, 3.0, 4.5],        // M19/M17 0.35 mm coil, delivered (USD/kg)
  core_fab_kg:    [4.0, 6.5, 10.0],       // stamp/coat/stack/bond/machine (USD/kg of core)
  cu_conductor_kg:[14, 19, 28],           // hollow OFE/ETP copper conductor, drawn, delivered
  coil_fab_kg:    [18, 28, 45],           // winding, insulation (glass/epoxy), vacuum impregnation, joints, hydraulic test
  pipe_per_m:     [350, 600, 1100],       // thin-wall Inconel elliptical pipe incl. bellows share, per metre
  mag_meas_each:  [3000, 6000, 12000],    // magnetic measurement + QA per magnet
  tooling_dip:    [0.6e6, 1.2e6, 2.5e6],  // stamping dies, stacking fixtures, winding & impregnation tooling, dipole
  tooling_quad:   [0.3e6, 0.6e6, 1.2e6],
  tooling_pkg:    [0.15e6, 0.3e6, 0.6e6],
  pkg_each:       [18e3, 30e3, 55e3],     // sextupole + H/V corrector package complete
  cap_per_kJ:     [250, 450, 800],        // power film capacitors 20 Hz AC duty, USD per kJ stored
  choke_per_kJ:   [300, 550, 1000],       // laminated-core chokes with gap, per kJ stored
  ps_per_kW_dc:   [250, 400, 700],        // 12-pulse/720 Hz thyristor or IGBT converters incl. transformer, USD/kW of rating
  ps_ins_each:    [60e3, 100e3, 180e3],   // individually powered ramped insertion quad supply
  lcw_per_kW:     [150, 250, 450],        // LCW headers, manifolds, pumps, heat exchangers, controls per kW of heat
  bus_cable_m:    [450, 700, 1200],       // DC/AC bus and HV cable per metre of ring (both polarities, 3 circuits)
  integ_install:  [0.20, 0.30, 0.45],     // installation, alignment, commissioning as fraction of hardware
  eng_overhead:   [0.20, 0.25, 0.35],     // engineering, project management
  contingency:    [0.25, 0.30, 0.40],
};
if (VARIANT === 'stranded') { PRICE.cu_conductor_kg = PRICE.cu_conductor_kg.map(x => x * 4); PRICE.coil_fab_kg = PRICE.coil_fab_kg.map(x => x * 1.5); }
function cost(i) {
  const c = {};
  const dip_steel = ndip * R.dipole.mass_core, dip_cu = ndip * R.dipole.mass_cu;
  const q_steel = nQ * R.quad.mass_core, q_cu = nQ * R.quad.mass_cu;
  c.dipoles = dip_steel * (PRICE.steel_kg[i] + PRICE.core_fab_kg[i]) + dip_cu * (PRICE.cu_conductor_kg[i] + PRICE.coil_fab_kg[i])
            + ndip * PRICE.mag_meas_each[i] + PRICE.tooling_dip[i];
  c.quads = q_steel * (PRICE.steel_kg[i] + PRICE.core_fab_kg[i]) + q_cu * (PRICE.cu_conductor_kg[i] + PRICE.coil_fab_kg[i])
          + nQ * PRICE.mag_meas_each[i] + PRICE.tooling_quad[i];
  c.packages = 92 * PRICE.pkg_each[i] + PRICE.tooling_pkg[i];
  c.pipes = (ndip * Ldip * 1.0 + nQ * Lq * 1.0) * PRICE.pipe_per_m[i];
  const capE = (R.cell_dipole.ncells * R.cell_dipole.Ec + R.cell_QD.ncells * R.cell_QD.Ec + R.cell_QF.ncells * R.cell_QF.Ec) / 1e3;
  const chE = (R.cell_dipole.ncells * R.cell_dipole.Ech + R.cell_QD.ncells * R.cell_QD.Ech + R.cell_QF.ncells * R.cell_QF.Ech) / 1e3;
  c.capacitors_chokes = capE * PRICE.cap_per_kJ[i] + chE * PRICE.choke_per_kJ[i];
  const ps_kW = (T.dipole_coil_kW + T.quad_coil_kW) * 1.0 * 1.5; // DC+AC rating margin 1.5 x average loss
  c.converters = ps_kW * PRICE.ps_per_kW_dc[i] + 11 * PRICE.ps_ins_each[i];
  c.cooling = T.water_heat_kW * PRICE.lcw_per_kW[i];
  c.bus_cable = 474.2 * PRICE.bus_cable_m[i];
  c.hardware = c.dipoles + c.quads + c.packages + c.pipes + c.capacitors_chokes + c.converters + c.cooling + c.bus_cable;
  c.install = c.hardware * PRICE.integ_install[i];
  c.eng = (c.hardware + c.install) * PRICE.eng_overhead[i];
  c.subtotal = c.hardware + c.install + c.eng;
  c.contingency = c.subtotal * PRICE.contingency[i];
  c.total = c.subtotal + c.contingency;
  return c;
}
R.cost = { low: cost(0), base: cost(1), high: cost(2) };
// operating electricity: 6000 h/y at average load, 0.08 USD/kWh
R.cost.opex_MUSD_per_year = [0.06, 0.08, 0.12].map(p => T.mains_kW * 6000 * p / 1e6);

// ------------------------------------------------------------------ report
const f1 = (x, n = 1) => Number(x).toFixed(n);
const out = [];
const P = (s = '') => out.push(s);
P('=== BEAM / RIGIDITY ===');
P(`Brho inj ${f1(R.beam.brho_inj, 3)} T.m, ext ${f1(R.beam.brho_ext, 3)} T.m; eps_geo(95%) inj ${f1(R.beam.eps_geo_inj * 1e6, 2)} um, ext ${f1(R.beam.eps_geo_ext * 1e6, 2)} um`);
P(`Dipole B: ${f1(Bmin, 4)} -> ${f1(Bmax, 4)} T; Bac ${f1(Bac, 4)} T; dB/dt peak ${f1(dBdt, 1)} T/s; V/turn at sin(phi)=1: ${f1(T.rf_voltage_per_turn_kV, 0)} kV`);
P('=== APERTURE ===');
P(`Dipole half-aperture x ${f1(R.dipole_aperture.x * 1e3, 1)} mm, y ${f1(R.dipole_aperture.y * 1e3, 1)} mm (beta max ${f1(dip.bxmax)}/${f1(dip.bymax)}, D ${f1(dip.dxmax, 2)})`);
P(`Quad worst case ${qworst.who}: half-aperture x ${f1(qworst.x * 1e3, 1)} y ${f1(qworst.y * 1e3, 1)} mm; chosen pole-tip radius ${rq * 1e3} mm, inner pipe radius ${f1((rq - A.pipe_wall - A.pipe_clear) * 1e3, 1)} mm`);
P('=== DIPOLE SWEEP (conductor side) ===');
for (const s of R.dipole_sweep) P(`a=${f1(s.a_mm, 0).padStart(3)} mm  Jpk=${f1(s.Jpk, 1)} A/mm2  Pdc=${f1(s.Pdc / 1e3, 1)} Pac=${f1(s.Pac_j / 1e3, 1)} Pedd=${f1(s.Pedd / 1e3, 1)} Pcore=${f1(s.Pcore / 1e3, 2)} Ptot=${f1(s.Ptot / 1e3, 1)} kW  W x H = ${f1(s.W_tot * 1e3, 0)} x ${f1(s.H_tot * 1e3, 0)} mm`);
P('=== DIPOLE (chosen) ===');
const dd = R.dipole;
for (const [k, v] of Object.entries(dd)) if (typeof v === 'number') P(`  ${k}: ${Math.abs(v) < 1e-3 || Math.abs(v) > 1e5 ? v.toExponential(3) : f1(v, 4)}`);
P('=== QUADRUPOLE ===');
for (const [k, v] of Object.entries(R.quad)) if (typeof v === 'number') P(`  ${k}: ${Math.abs(v) < 1e-3 || Math.abs(v) > 1e5 ? v.toExponential(3) : f1(v, 4)}`);
P('  gradients (T/m): ' + Object.entries(quads).map(([n, q]) => `${n} ${f1(q.G, 2)} x${q.n}`).join(', '));
P('=== SEXT/CORR ===');
P(`  SF B'' ${f1(sext.SF.B2, 1)} T/m2, SD B'' ${f1(sext.SD.B2, 1)} T/m2, tip field SD ${f1(sext.Btip_SD, 3)} T, NI/pole SD ${f1(sext.NI_pole_SD, 0)} A; corrector ${f1(sext.corr_theta*1e3,1)} mrad: B=${f1(sext.corr_B, 3)} T NI=${f1(sext.corr_NI, 0)} At`);
P('=== RESONANT CELLS ===');
for (const c of [R.cell_dipole, R.cell_QD, R.cell_QF]) P(`  ${c.label}: ${c.ncells} cells x ${c.nmag} mag; Lm ${f1(c.Lm * 1e3, 2)} mH, Lch ${f1(c.Lch * 1e3, 2)} mH, C ${f1(c.Cc * 1e3, 2)} mF, V ${f1(c.Vm, 0)} V pk, Ich ${f1(c.Ich, 0)} A, Ic ${f1(c.Ic, 0)} A, Ec ${f1(c.Ec / 1e3, 2)} kJ, Ech ${f1(c.Ech / 1e3, 2)} kJ, P_ac ${f1(c.P_ac / 1e3, 2)} kW, P_dc ${f1(c.P_dc / 1e3, 2)} kW`);
P('=== COOLING ===');
P('  ' + JSON.stringify(R.cool_dipole)); P('  ' + JSON.stringify(R.cool_quad));
P('=== TOTALS ===');
for (const [k, v] of Object.entries(T)) P(`  ${k}: ${f1(v, 2)}`);
P('=== COST (MUSD) low/base/high ===');
for (const k of Object.keys(R.cost.base)) P(`  ${k.padEnd(18)} ${['low', 'base', 'high'].map(s => (R.cost[s][k] / 1e6).toFixed(2).padStart(8)).join(' ')}`);
P('  opex MUSD/yr: ' + R.cost.opex_MUSD_per_year.map(x => x.toFixed(2)).join(' / '));
console.log(out.join('\n'));
fs.writeFileSync(path.join(root, 'magnet_design', VARIANT === 'solid' ? 'design_results.json' : `design_results_${VARIANT}.json`), JSON.stringify({ ASSUME, PRICE, R, K }, null, 2));
