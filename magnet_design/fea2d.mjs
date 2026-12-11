// Minimal 2D nonlinear magnetostatic solver (vector potential Az, finite differences on a
// rectilinear non-uniform grid, Kacanov iteration, PCG inner solver).
// Not a replacement for OPERA/FEMM: rectangular features only, anhysteretic B-H, no 3D ends.
import fs from 'node:fs';
export const MU0 = 4e-7 * Math.PI;

// M19-type NOES B-H (same table as design.mjs)
const BH = [[0,0],[0.2,35],[0.4,50],[0.6,62],[0.8,78],[1.0,100],[1.2,140],[1.4,250],[1.5,380],[1.6,700],[1.7,1500],[1.8,3200],[1.9,7500],[2.0,20000]];
export function Hof(B) {
  B = Math.abs(B);
  for (let i = 1; i < BH.length; i++) if (B <= BH[i][0]) { const [b0,h0] = BH[i-1], [b1,h1] = BH[i]; return h0 + (h1-h0)*(B-b0)/(b1-b0); }
  return BH.at(-1)[1] * (B / BH.at(-1)[0]) ** 8 + 0;
}
const NU0_IRON = Hof(0.2) / 0.2;
export const nuIron = (B) => (B < 0.2 ? NU0_IRON : Hof(B) / B);

// grid coordinates: breakpoints (must be hit exactly) and a spacing function h(x)
export function makeAxis(breaks, hfn) {
  const b = [...new Set(breaks.map(v => +v.toFixed(9)))].sort((p, q) => p - q);
  const out = [b[0]];
  for (let k = 1; k < b.length; k++) {
    const x0 = b[k - 1], x1 = b[k], len = x1 - x0;
    // march with local spacing, then rescale to hit x1 exactly
    let n = 0, x = x0;
    while (x < x1 - 1e-12) { x += hfn(x); n++; }
    n = Math.max(1, n);
    for (let i = 1; i <= n; i++) out.push(x0 + len * i / n);
  }
  return out;
}

// problem: {xs, ys, mat(xc,yc) -> 0 air | 1 iron | 2 coil, Jfun(xc,yc) -> A/m2 (only for coils),
//           bc: {left,right,bottom,top} each 'D' (A=0) or 'N' }
export function makeProblem({ xs, ys, mat, J, bc }) {
  const nx = xs.length, ny = ys.length, cx = nx - 1, cy = ny - 1;
  const cm = new Uint8Array(cx * cy), cJ = new Float64Array(cx * cy);
  for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) {
    const xc = 0.5 * (xs[i] + xs[i + 1]), yc = 0.5 * (ys[j] + ys[j + 1]);
    const m = mat(xc, yc); cm[i + j * cx] = m; if (m === 2) cJ[i + j * cx] = J(xc, yc);
  }
  return { xs, ys, nx, ny, cx, cy, cm, cJ, bc, A: new Float64Array(nx * ny), nu: new Float64Array(cx * cy) };
}

function setNu(P, scaleJ) {
  // returns nothing; P.nu holds current reluctivity per cell
  const { cm, nu, cx, cy } = P;
  for (let c = 0; c < cx * cy; c++) {
    if (cm[c] === 1) { if (!P.Bm) nu[c] = NU0_IRON; else nu[c] = nuIron(P.Bm[c]); }
    else nu[c] = 1 / MU0;
  }
}

function cellB(P) {
  const { xs, ys, nx, cx, cy, A } = P;
  const Bx = new Float64Array(cx * cy), By = new Float64Array(cx * cy), Bm = new Float64Array(cx * cy);
  for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) {
    const a00 = A[i + j * nx], a10 = A[i + 1 + j * nx], a01 = A[i + (j + 1) * nx], a11 = A[i + 1 + (j + 1) * nx];
    const dx = xs[i + 1] - xs[i], dy = ys[j + 1] - ys[j];
    const bx = ((a01 + a11) - (a00 + a10)) / (2 * dy);
    const by = -((a10 + a11) - (a00 + a01)) / (2 * dx);
    const c = i + j * cx; Bx[c] = bx; By[c] = by; Bm[c] = Math.hypot(bx, by);
  }
  P.Bx = Bx; P.By = By; P.Bm = Bm;
}

function buildOperator(P) {
  const { xs, ys, nx, ny, cx, cy, nu, bc } = P;
  const gE = new Float64Array(nx * ny), gN = new Float64Array(nx * ny); // conductance to east / north neighbour
  const dirichlet = new Uint8Array(nx * ny);
  const cell = (i, j) => (i < 0 || j < 0 || i >= cx || j >= cy) ? 0 : nu[i + j * cx];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const n = i + j * nx;
    if (i < nx - 1) {
      const dxe = xs[i + 1] - xs[i];
      const hs = j > 0 ? ys[j] - ys[j - 1] : 0, hn = j < ny - 1 ? ys[j + 1] - ys[j] : 0;
      gE[n] = (cell(i, j - 1) * hs / 2 + cell(i, j) * hn / 2) / dxe;
    }
    if (j < ny - 1) {
      const dyn = ys[j + 1] - ys[j];
      const hw = i > 0 ? xs[i] - xs[i - 1] : 0, he = i < nx - 1 ? xs[i + 1] - xs[i] : 0;
      gN[n] = (cell(i - 1, j) * hw / 2 + cell(i, j) * he / 2) / dyn;
    }
    if ((i === 0 && bc.left === 'D') || (i === nx - 1 && bc.right === 'D') || (j === 0 && bc.bottom === 'D') || (j === ny - 1 && bc.top === 'D')) dirichlet[n] = 1;
  }
  const diag = new Float64Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const n = i + j * nx;
    diag[n] = gE[n] + gN[n] + (i > 0 ? gE[n - 1] : 0) + (j > 0 ? gN[n - nx] : 0);
    if (dirichlet[n]) diag[n] = 1;
  }
  P.op = { gE, gN, diag, dirichlet };
}

function matvec(P, x, y) {
  const { nx, ny } = P, { gE, gN, diag, dirichlet } = P.op;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const n = i + j * nx;
    if (dirichlet[n]) { y[n] = x[n]; continue; }
    let s = diag[n] * x[n];
    if (i < nx - 1) s -= gE[n] * (dirichlet[n + 1] ? 0 : x[n + 1]);
    if (i > 0) s -= gE[n - 1] * (dirichlet[n - 1] ? 0 : x[n - 1]);
    if (j < ny - 1) s -= gN[n] * (dirichlet[n + nx] ? 0 : x[n + nx]);
    if (j > 0) s -= gN[n - nx] * (dirichlet[n - nx] ? 0 : x[n - nx]);
    y[n] = s;
  }
}

function sourceVec(P, scale) {
  const { xs, ys, nx, ny, cx, cy, cm, cJ } = P;
  const b = new Float64Array(nx * ny);
  for (let j = 0; j < cy; j++) for (let i = 0; i < cx; i++) {
    const c = i + j * cx; if (cm[c] !== 2) continue;
    const q = cJ[c] * scale * (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j]) / 4;
    b[i + j * nx] += q; b[i + 1 + j * nx] += q; b[i + (j + 1) * nx] += q; b[i + 1 + (j + 1) * nx] += q;
  }
  return b;
}

function pcg(P, b, tol, maxit) {
  const N = b.length, x = P.A, r = new Float64Array(N), z = new Float64Array(N), p = new Float64Array(N), q = new Float64Array(N);
  const { diag, gE, gN, dirichlet } = P.op, nx = P.nx, w = new Float64Array(N);
  const precond = (rr, zz) => {
    for (let n = 0; n < N; n++) {            // forward sweep (D+L) w = r
      if (dirichlet[n]) { w[n] = 0; continue; }
      let t = rr[n];
      if (n % nx > 0 && !dirichlet[n - 1]) t += gE[n - 1] * w[n - 1];
      if (n >= nx && !dirichlet[n - nx]) t += gN[n - nx] * w[n - nx];
      w[n] = t / diag[n];
    }
    for (let n = N - 1; n >= 0; n--) {       // backward sweep (D+U) z = D w
      if (dirichlet[n]) { zz[n] = 0; continue; }
      let t = w[n] * diag[n];
      if (n % nx < nx - 1 && !dirichlet[n + 1]) t += gE[n] * zz[n + 1];
      if (n + nx < N && !dirichlet[n + nx]) t += gN[n] * zz[n + nx];
      zz[n] = t / diag[n];
    }
  };
  for (let n = 0; n < N; n++) if (P.op.dirichlet[n]) x[n] = 0;
  matvec(P, x, q);
  let bn = 0; for (let n = 0; n < N; n++) { r[n] = b[n] - q[n]; bn += b[n] * b[n]; }
  bn = Math.sqrt(bn) || 1;
  precond(r, z); let rz = 0; for (let n = 0; n < N; n++) { p[n] = z[n]; rz += r[n] * z[n]; }
  let it = 0;
  for (; it < maxit; it++) {
    matvec(P, p, q);
    let pq = 0; for (let n = 0; n < N; n++) pq += p[n] * q[n];
    const alpha = rz / pq; let rn = 0;
    for (let n = 0; n < N; n++) { x[n] += alpha * p[n]; r[n] -= alpha * q[n]; rn += r[n] * r[n]; }
    if (Math.sqrt(rn) / bn < tol) { it++; break; }
    precond(r, z); let rz2 = 0; for (let n = 0; n < N; n++) rz2 += r[n] * z[n];
    const beta = rz2 / rz; rz = rz2;
    for (let n = 0; n < N; n++) p[n] = z[n] + beta * p[n];
  }
  return it;
}

// Solve nonlinear problem for current scale `scale` (multiplies J). Warm-starts from P.A / P.Bm.
// Fixed-point iteration on log(nu) in iron cells, accelerated with Anderson mixing.
export function solve(P, scale, { tol = 1e-9, nlTol = 2e-5, maxNl = 70, probe, depth = 6, beta = 0.7 } = {}) {
  const b = sourceVec(P, scale);
  const iron = []; for (let c = 0; c < P.cm.length; c++) if (P.cm[c] === 1) iron.push(c);
  const nI = iron.length;
  let u = new Float64Array(nI);
  if (P.Bm) for (let k = 0; k < nI; k++) u[k] = Math.log(nuIron(P.Bm[iron[k]])); else u.fill(Math.log(NU0_IRON));
  const dUs = [], dFs = [];
  let prev = null, its = 0, uPrev = null, fPrev = null, quiet = 0;
  for (let it = 0; it < maxNl; it++) {
    for (let c = 0; c < P.nu.length; c++) P.nu[c] = P.cm[c] === 1 ? 0 : 1 / MU0;
    for (let k = 0; k < nI; k++) P.nu[iron[k]] = Math.exp(u[k]);
    buildOperator(P);
    for (let n = 0; n < b.length; n++) if (P.op.dirichlet[n]) b[n] = 0;
    its += pcg(P, b, tol, 20000);
    cellB(P);
    const v = probe(P);
    const g = new Float64Array(nI); for (let k = 0; k < nI; k++) g[k] = Math.log(nuIron(P.Bm[iron[k]]));
    const f = new Float64Array(nI); let fn = 0; for (let k = 0; k < nI; k++) { f[k] = g[k] - u[k]; fn = Math.max(fn, Math.abs(f[k])); }
    P.resid = fn; if (process.env.DBG) console.log(it, v.toFixed(5), fn.toExponential(2));
    if (prev !== null && Math.abs(v - prev) < nlTol * Math.abs(v)) { if (++quiet >= 2) { P.nlIter = it + 1; P.cgIter = its; return v; } } else quiet = 0;
    prev = v;
    // Anderson mixing (type II): u+ = u + beta f - sum gamma_i (dU_i + beta dF_i)
    if (uPrev) {
      dUs.push(u.map((v, k) => v - uPrev[k])); dFs.push(f.map((v, k) => v - fPrev[k]));
      if (dFs.length > depth) { dUs.shift(); dFs.shift(); }
    }
    uPrev = u; fPrev = f;
    const un = new Float64Array(nI), m = dFs.length;
    for (let k = 0; k < nI; k++) un[k] = u[k] + beta * f[k];
    if (m > 0) {
      const M = Array.from({ length: m }, () => new Float64Array(m)), r = new Float64Array(m);
      for (let i = 0; i < m; i++) { for (let j = 0; j < m; j++) { let t = 0; for (let k = 0; k < nI; k++) t += dFs[i][k] * dFs[j][k]; M[i][j] = t; } let t = 0; for (let k = 0; k < nI; k++) t += dFs[i][k] * f[k]; r[i] = t; M[i][i] = M[i][i] * (1 + 1e-8) + 1e-30; }
      const gam = solveSmall(M, r);
      for (let i = 0; i < m; i++) for (let k = 0; k < nI; k++) un[k] -= gam[i] * (dUs[i][k] + beta * dFs[i][k]);
    }
    u = un;
  }
  P.nlIter = maxNl; P.cgIter = its; return prev;
}
function solveSmall(M, r) {
  const n = r.length, a = M.map((row, i) => [...row, r[i]]);
  for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(a[k][i]) > Math.abs(a[p][i])) p = k; [a[i], a[p]] = [a[p], a[i]]; for (let k = i + 1; k < n; k++) { const f = a[k][i] / a[i][i]; for (let c = i; c <= n; c++) a[k][c] -= f * a[i][c]; } }
  const x = new Float64Array(n); for (let i = n - 1; i >= 0; i--) { let s = a[i][n]; for (let k = i + 1; k < n; k++) s -= a[i][k] * x[k]; x[i] = s / a[i][i]; } return x;
}

export function nodeIndex(P, i, j) { return i + j * P.nx; }
export function writeJson(f, o) { fs.writeFileSync(f, JSON.stringify(o, null, 1)); }
