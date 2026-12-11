// Generates the drawings of the magnet design: cross-sections with FEA flux maps, tunnel section, plan view, ring overview, 3D mockup.
// Output: magnet_design/figures/*.svg (self-contained). Run: node figures.mjs
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..');
const out = path.join(here, 'figures'); fs.mkdirSync(out, { recursive: true });
const DR = JSON.parse(fs.readFileSync(path.join(here, 'design_results.json'), 'utf8')).R;
const D = DR.dipole, Q = DR.quad;

// ------------------------------------------------------------------ minimal PNG writer + colour map
const crcT = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (b) => { let c = 0xffffffff; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4); }
  const chunk = (t, d) => { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length, 0); b.write(t, 4, 'ascii'); d.copy(b, 8); b.writeUInt32BE(crc32(b.subarray(4, 8 + d.length)), 8 + d.length); return b; };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const STOPS = [[0, [68, 1, 84]], [0.25, [59, 82, 139]], [0.5, [33, 145, 140]], [0.75, [94, 201, 98]], [1, [253, 231, 37]]];   // viridis, 0 .. 2 T
function cmap(t) { t = Math.min(1, Math.max(0, t)); for (let i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) { const [t0, c0] = STOPS[i - 1], [t1, c1] = STOPS[i], u = (t - t0) / (t1 - t0); return c0.map((v, k) => Math.round(v + u * (c1[k] - v))); } return STOPS.at(-1)[1]; }
const find = (arr, v) => { let lo = 0, hi = arr.length - 2; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (arr[m] <= v) lo = m; else hi = m - 1; } return lo; };

// marching squares for A contours on the (non-uniform) node grid; returns segments [x1,y1,x2,y2]
function contours(P, levels) {
  const segs = [];
  const { xs, ys, nx, A } = P;
  for (const L of levels) for (let j = 0; j < P.cy; j++) for (let i = 0; i < P.cx; i++) {
    const v = [A[i + j * nx], A[i + 1 + j * nx], A[i + 1 + (j + 1) * nx], A[i + (j + 1) * nx]];
    const px = [xs[i], xs[i + 1], xs[i + 1], xs[i]], py = [ys[j], ys[j], ys[j + 1], ys[j + 1]];
    const pts = [];
    for (let k = 0; k < 4; k++) { const k2 = (k + 1) % 4; if ((v[k] - L) * (v[k2] - L) < 0) { const t = (L - v[k]) / (v[k2] - v[k]); pts.push([px[k] + t * (px[k2] - px[k]), py[k] + t * (py[k2] - py[k])]); } }
    if (pts.length === 2) segs.push([...pts[0], ...pts[1]]); else if (pts.length === 4) { segs.push([...pts[0], ...pts[1]]); segs.push([...pts[2], ...pts[3]]); }
  }
  return segs;
}

// full cross-section raster: sym(x,y) maps to the quadrant stored in P
function raster(P, xmax, ymax, px, sym) {
  const w = Math.round(2 * xmax / px), h = Math.round(2 * ymax / px), buf = Buffer.alloc(w * h * 4);
  for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) {
    const x = Math.abs(-xmax + (c + 0.5) * px), y = Math.abs(ymax - (r + 0.5) * px);
    const o = (r * w + c) * 4;
    if (x >= P.xs.at(-1) || y >= P.ys.at(-1)) { buf.writeUInt32BE(0xffffff00, o); continue; }
    const ci = find(P.xs, x), cj = find(P.ys, y), cc = ci + cj * P.cx;
    let rgb = [255, 255, 255], a = 0;
    if (P.cm[cc] === 1) { rgb = cmap(P.Bm[cc] / 2.0); a = 255; } else if (P.cm[cc] === 2) { rgb = [205, 127, 50]; a = 255; } else { rgb = [255, 255, 255]; a = 0; }
    buf[o] = rgb[0]; buf[o + 1] = rgb[1]; buf[o + 2] = rgb[2]; buf[o + 3] = a;
  }
  return { w, h, b64: png(w, h, buf).toString('base64') };
}
const f1 = (v, n = 1) => Number(v).toFixed(n);
const dimH = (x1, x2, y, label, off = 0, fs_ = 11) => `<g class="dim"><line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/><line x1="${x1}" y1="${y - 4}" x2="${x1}" y2="${y + 4}"/><line x1="${x2}" y1="${y - 4}" x2="${x2}" y2="${y + 4}"/><text x="${(x1 + x2) / 2}" y="${y - 5 + off}" text-anchor="middle" font-size="${fs_}">${label}</text></g>`;
const dimV = (x, y1, y2, label, fs_ = 11) => `<g class="dim"><line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/><line x1="${x - 4}" y1="${y1}" x2="${x + 4}" y2="${y1}"/><line x1="${x - 4}" y1="${y2}" x2="${x + 4}" y2="${y2}"/><text transform="translate(${x - 6},${(y1 + y2) / 2}) rotate(-90)" text-anchor="middle" font-size="${fs_}">${label}</text></g>`;
const STYLE = `<style>text{font-family:Segoe UI,Arial,sans-serif;fill:#222}.dim line{stroke:#444;stroke-width:1}.dim text{fill:#222}.t{font-size:16px;font-weight:600}.lbl{font-size:11px}.cap{font-size:11px;fill:#555}</style>`;

// ================================================================== dipole cross-section
async function dipoleFigure() {
  process.env.GEO = JSON.stringify({ t_leg: 0.105 });
  const M = await import('./fea_dipole.mjs');
  const { solve } = await import('./fea2d.mjs');
  const NI = D.NI * 0.981, P = M.buildDipole(-1e-3, 20e-3);
  solve(P, NI / 2, { probe: (Q2) => Q2.By[0] });
  const B0 = P.By[0];
  const gap = D.gap, Wp = D.Wp, W = 2 * (Wp / 2 + M.w_win + M.t_leg), H = 2 * (D.h_win / 2 + M.t_yoke);
  const px = 0.002, img = raster(P, W / 2, H / 2, px);
  // flux lines
  let amin = 0; for (const a of P.A) amin = Math.min(amin, a);
  const lv = Array.from({ length: 14 }, (_, k) => amin * (k + 0.5) / 14);
  const segs = contours(P, lv);
  const s = 1000;                                       // m -> mm
  const mir = (x1, y1, x2, y2) => [[x1, y1, x2, y2], [-x1, y1, -x2, y2], [x1, -y1, x2, -y2], [-x1, -y1, -x2, -y2]];
  let lines = ''; for (const sg of segs) for (const m of mir(...sg)) if (Math.abs(m[0]) < W / 2 && Math.abs(m[1]) < H / 2) lines += `M${f1(m[0] * s, 1)} ${f1(-m[1] * s, 1)}L${f1(m[2] * s, 1)} ${f1(-m[3] * s, 1)}`;
  const X0 = -W / 2 * s, Y0 = -H / 2 * s, w = W * s, h = H * s, pad = 90;
  const pipe_h = DR.dipole_pipe.inner_h * s / 2, pipe_v = DR.dipole_pipe.inner_v * s / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${X0 - pad} ${Y0 - 70} ${w + 2 * pad} ${h + 70 + 80}" width="${(w + 2 * pad) * 1.3}">
${STYLE}<rect x="${X0 - pad}" y="${Y0 - 70}" width="${w + 2 * pad}" height="${h + 150}" fill="#fff"/>
<text class="t" x="${X0 - pad + 10}" y="${Y0 - 40}">Dipole cross-section (H-type, 24 turns), B0 = ${f1(B0, 3)} T at NI = ${f1(NI / 1e3, 1)} kAt per side</text>
<text class="cap" x="${X0 - pad + 10}" y="${Y0 - 22}">2D FEA (fea_dipole.mjs), colour = |B| in iron (0 to 2 T, viridis), lines = flux, copper = coil; all dimensions in mm</text>
<image x="${X0}" y="${Y0}" width="${w}" height="${h}" href="data:image/png;base64,${img.b64}" image-rendering="pixelated"/>
<path d="${lines}" stroke="#fff" stroke-width="0.8" fill="none" opacity="0.8"/>
<ellipse cx="0" cy="0" rx="${f1(pipe_h, 1)}" ry="${f1(pipe_v, 1)}" fill="none" stroke="#c33" stroke-width="1.5"/>
<rect x="${-W / 2 * s}" y="${-H / 2 * s}" width="${w}" height="${h}" fill="none" stroke="#333" stroke-width="1"/>
<text class="lbl" x="0" y="${f1(-pipe_v - 6, 0)}" text-anchor="middle" fill="#c33" style="fill:#c33">beam pipe ${f1(pipe_h * 2, 0)} x ${f1(pipe_v * 2, 0)} mm (Inconel 0.45 mm)</text>
${dimH(X0, X0 + w, Y0 + h + 25, `width ${f1(W * s, 0)}`)}
${dimV(X0 - 25, Y0, Y0 + h, `height ${f1(H * s, 0)}`)}
${dimH(-Wp / 2 * s, Wp / 2 * s, Y0 + h + 55, `pole ${f1(Wp * s, 0)}`)}
${dimV(X0 + w + 30, -gap / 2 * s, gap / 2 * s, `gap ${f1(gap * s, 0)}`)}
<text class="lbl" x="${f1((Wp / 2 + 0.085) * s, 0)}" y="${f1(-(gap / 2 + 0.006 + D.coil_h / 2) * s, 0)}" text-anchor="middle" style="fill:#fff">coil</text>
<text class="lbl" x="${f1((W / 2 - M.t_leg / 2) * s, 0)}" y="${f1(-70, 0)}" text-anchor="middle" style="fill:#fff" transform="rotate(-90 ${f1((W / 2 - M.t_leg / 2) * s, 0)} -70)">return leg ${f1(M.t_leg * s, 0)}</text>
</svg>`;
  fs.writeFileSync(path.join(out, 'dipole_cross_section.svg'), svg);
  return { W, H, B0 };
}

// ================================================================== quadrupole cross-section
async function quadFigure() {
  process.env.GEO = JSON.stringify({ pw: 38, L: 4, R: 4, ty: 40 });
  const M = await import('./fea_quad.mjs?q');
  const { solve } = await import('./fea2d.mjs');
  const P = M.buildQuad();
  solve(P, 14.0e3, { probe: (Q2) => { let s = 0; for (let i = 0; i < 20; i++) s += Q2.Bx[i] / (0.5 * (Q2.xs[i] + Q2.xs[i + 1])); return s; } });
  const an = M.analyseQuad(P);
  const half = M.Dout / 2, px = 0.002, img = raster(P, half, half, px);
  let amax = 0; for (const a of P.A) amax = Math.max(amax, a);
  const lv = Array.from({ length: 12 }, (_, k) => amax * (k + 0.5) / 12);
  const segs = contours(P, lv), s = 1000;
  let lines = ''; for (const [x1, y1, x2, y2] of segs) for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) if (x1 < half && x2 < half && y1 < half && y2 < half) lines += `M${f1(sx * x1 * s, 1)} ${f1(-sy * y1 * s, 1)}L${f1(sx * x2 * s, 1)} ${f1(-sy * y2 * s, 1)}`;
  const w = half * 2 * s, pad = 80, r0 = Q.r * s;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-w / 2 - pad} ${-w / 2 - 70} ${w + 2 * pad} ${w + 70 + 80}" width="${(w + 2 * pad) * 1.3}">
${STYLE}<rect x="${-w / 2 - pad}" y="${-w / 2 - 70}" width="${w + 2 * pad}" height="${w + 150}" fill="#fff"/>
<text class="t" x="${-w / 2 - pad + 10}" y="${-w / 2 - 40}">Quadrupole cross-section: G = ${f1(an.G0, 2)} T/m at NI = 14.0 kAt per pole</text>
<text class="cap" x="${-w / 2 - pad + 10}" y="${-w / 2 - 22}">2D FEA (fea_quad.mjs), colour = |B| in iron (0 to 2 T), lines = flux, copper = coil sides (4 x 4 conductors of 13 mm per side); mm</text>
<image x="${-w / 2}" y="${-w / 2}" width="${w}" height="${w}" href="data:image/png;base64,${img.b64}" image-rendering="pixelated"/>
<path d="${lines}" stroke="#fff" stroke-width="0.8" fill="none" opacity="0.8"/>
<circle cx="0" cy="0" r="${f1(M.pw ? 41.5 : 41.5, 1)}" fill="none" stroke="#c33" stroke-width="1.5"/>
<circle cx="0" cy="0" r="${r0}" fill="none" stroke="#fff" stroke-width="0.6" stroke-dasharray="4 3"/>
<rect x="${-w / 2}" y="${-w / 2}" width="${w}" height="${w}" fill="none" stroke="#333"/>
${dimH(-w / 2, w / 2, w / 2 + 28, `${f1(w, 0)} x ${f1(w, 0)} (square yoke, ${f1(M.t_yoke * s, 0)} thick)`)}
${dimH(-M.pw * s, M.pw * s, -r0 - 30, `pole ${f1(2 * M.pw * s, 0)}`, 0, 10)}
<text class="lbl" x="0" y="${f1(r0 * 0.35, 0)}" text-anchor="middle" style="fill:#c33">r0 = ${f1(r0, 0)} mm; pipe inner r = 41.5 mm</text>
</svg>`;
  fs.writeFileSync(path.join(out, 'quad_cross_section.svg'), svg);
  return { G: an.G0, w };
}

// ================================================================== tunnel cross-section
function tunnelFigure() {
  const Wt = 3048, Ht = 2438, beamX = 762, beamZ = 1235;             // mm: width, height, beam from inner wall and above floor (wiki: 0.762 m, 1.235 m)
  const dW = D.W_tot * 1000, dH = D.H_tot * 1000, qS = Q.D_out * 1000;
  const cav = 700;
  const aisle = Wt - (beamX + dW / 2);
  const X = (x) => x, Y = (z) => Ht - z;                           // z above floor -> svg y
  const box = (cx, cz, w, h, fill, label, stroke = '#222') => `<rect x="${cx - w / 2}" y="${Y(cz + h / 2)}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/><text x="${cx}" y="${Y(cz) + 4}" text-anchor="middle" font-size="22">${label}</text>`;
  const ch = 300;   // chamfer (assumed)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-250 -200 ${Wt + 500} ${Ht + 520}" width="900">
<style>text{font-family:Segoe UI,Arial,sans-serif;fill:#222}.dim line{stroke:#444;stroke-width:2}</style>
<rect x="-250" y="-200" width="${Wt + 500}" height="${Ht + 520}" fill="#fff"/>
<text x="-230" y="-150" font-size="40" font-weight="600">Tunnel cross-section at a dipole (10 ft x 8 ft enclosure)</text>
<text x="-230" y="-110" font-size="26" fill="#555" style="fill:#555">Dimensions in mm. Tunnel 3048 x 2438, beam 762 mm from the inner wall and 1235 mm above the floor (wiki, civil drawings). Upper chamfers assumed.</text>
<path d="M0 ${Ht} L0 ${ch} L${ch} 0 L${Wt - ch} 0 L${Wt} ${ch} L${Wt} ${Ht} Z" fill="#f4f1ea" stroke="#444" stroke-width="6"/>
<rect x="${beamX - qS / 2 - 0}" y="${Y(beamZ + qS / 2)}" width="${qS}" height="${qS}" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="14 8"/>
${box(beamX, beamZ, dW, dH, '#b9c7d6', 'dipole ' + f1(dW, 0) + ' x ' + f1(dH, 0))}
<ellipse cx="${beamX}" cy="${Y(beamZ)}" rx="${DR.dipole_pipe.inner_h * 500}" ry="${DR.dipole_pipe.inner_v * 500}" fill="#fff" stroke="#c33" stroke-width="3"/>
<rect x="30" y="${Y(1800)}" width="320" height="90" fill="#e9d8a6" stroke="#444" stroke-width="2"/><text x="190" y="${Y(1800) + 55}" text-anchor="middle" font-size="24">LCW headers, bus</text>
<rect x="30" y="${Y(2250)}" width="320" height="90" fill="#cfe8cf" stroke="#444" stroke-width="2"/><text x="190" y="${Y(2250) + 55}" text-anchor="middle" font-size="24">cable trays</text>
<g class="dim"><line x1="0" y1="${Y(250)}" x2="${beamX - dW / 2}" y2="${Y(250)}"/><text x="${(beamX - dW / 2) / 2}" y="${Y(250) - 12}" text-anchor="middle" font-size="26">${f1(beamX - dW / 2, 0)}</text>
<line x1="${beamX + dW / 2}" y1="${Y(250)}" x2="${Wt}" y2="${Y(250)}"/><text x="${(beamX + dW / 2 + Wt) / 2}" y="${Y(250) - 12}" text-anchor="middle" font-size="26">aisle ${f1(aisle, 0)} (floor level)</text>
<line x1="0" y1="${Ht + 90}" x2="${Wt}" y2="${Ht + 90}"/><text x="${Wt / 2}" y="${Ht + 78}" text-anchor="middle" font-size="26">3048</text>
<line x1="${Wt + 90}" y1="0" x2="${Wt + 90}" y2="${Ht}"/><text transform="translate(${Wt + 80},${Ht / 2}) rotate(-90)" text-anchor="middle" font-size="26">2438</text>
<line x1="${-90}" y1="${Y(beamZ)}" x2="${-90}" y2="${Ht}"/><text transform="translate(-100,${Y(beamZ / 2)}) rotate(-90)" text-anchor="middle" font-size="26">beam 1235 above floor</text></g>
<rect x="0" y="${Ht}" width="${Wt}" height="22" fill="#999"/>
<text x="${beamX + dW / 2 + 40}" y="${Y(beamZ + dH / 2) - 40}" font-size="26">headroom above dipole ${f1(Ht - beamZ - dH / 2, 0)}</text>
<text x="${beamX + dW / 2 + 40}" y="${Y(beamZ - dH / 2) + 60}" font-size="26">dipole stands on a stand ${f1(beamZ - dH / 2, 0)} above the floor</text>
<text x="${Wt - 50}" y="${Ht + 175}" text-anchor="end" font-size="28">Free aisle between dipole and outer wall: ${f1(aisle, 0)} mm (stranded-conductor dipole ${f1(Wt - (beamX + (D.W_tot * 1000 + 72) / 2), 0)} mm)</text>
<text x="${Wt - 50}" y="${Ht + 215}" text-anchor="end" font-size="28">Quadrupole (dashed ${f1(qS, 0)} mm square) leaves ${f1(Wt - beamX - qS / 2, 0)} mm</text>
</svg>`;
  fs.writeFileSync(path.join(out, 'tunnel_cross_section.svg'), svg);
  return { aisle };
}

// ================================================================== plan view of one period
function readTfs(f) {
  const L = fs.readFileSync(f, 'utf8').split(/\r?\n/); let cols = null; const rows = [];
  for (const l of L) { if (l.startsWith('*')) cols = l.trim().split(/\s+/).slice(1); else if (cols && l.trim() && !l.startsWith('@') && !l.startsWith('$')) { const t = l.match(/"[^"]*"|\S+/g).map(x => x.replace(/"/g, '')); const r = {}; cols.forEach((c, i) => r[c] = isNaN(+t[i]) ? t[i] : +t[i]); rows.push(r); } }
  return rows;
}
function planFigure() {
  const rows = readTfs(path.join(root, 'booster_replacement.tfs'));
  const s0 = 59.575, s1 = 79.333;
  const els = rows.filter(r => r.S - r.L >= s0 - 1e-6 && r.S <= s1 + 1e-6 && r.L > 0).map(r => ({ n: r.NAME, k: r.KEYWORD, a: r.S - r.L - s0, L: r.L }));
  const sc = 0.18, X = (m) => m * 1000 * sc;                                      // px per mm
  const wide = { SBEND: D.W_tot * 1000, QUADRUPOLE: Q.D_out * 1000, SEXTUPOLE: 360, RFCAVITY: 700 };
  const col = { SBEND: '#b9c7d6', QUADRUPOLE: '#e5b6a3', SEXTUPOLE: '#c9e0b4', RFCAVITY: '#e8d58a' };
  const physL = { SBEND: D.L_eff + 2 * (0.15 - D.gap / 2), QUADRUPOLE: Q.L_eff + 0.06, SEXTUPOLE: 0.30, RFCAVITY: 2.35 };
  const cy = 240; let g = '';
  for (const e of els) {
    if (e.k === 'DRIFT' || e.k === 'MARKER') continue;
    const wmm = wide[e.k] ?? 300, pl = physL[e.k] ?? e.L, x0 = X(e.a - (pl - e.L) / 2), w = X(pl);
    g += `<rect x="${f1(x0, 1)}" y="${f1(cy - wmm * sc / 2, 1)}" width="${f1(w, 1)}" height="${f1(wmm * sc, 1)}" fill="${col[e.k] ?? '#ddd'}" stroke="#333"/>`;
    g += `<rect x="${f1(X(e.a), 1)}" y="${f1(cy - wmm * sc / 2 + 3, 1)}" width="${f1(X(e.L), 1)}" height="${f1(wmm * sc - 6, 1)}" fill="none" stroke="#666" stroke-dasharray="3 2"/>`;
    g += `<text x="${f1(x0 + w / 2, 1)}" y="${cy + 4}" text-anchor="middle" font-size="${e.k === 'SBEND' ? 14 : 9}" ${e.k === 'SEXTUPOLE' || e.k === 'QUADRUPOLE' ? `transform="rotate(-90 ${f1(x0 + w / 2, 1)} ${cy})"` : ''}>${e.n}</text>`;
  }
  g += `<line x1="0" y1="${cy}" x2="${X(s1 - s0)}" y2="${cy}" stroke="#c33" stroke-width="1"/>`;
  const total = X(s1 - s0);
  let ticks = ''; for (let m = 0; m <= 20; m += 2) ticks += `<line x1="${X(m)}" y1="${cy + 135}" x2="${X(m)}" y2="${cy + 143}" stroke="#444"/><text x="${X(m)}" y="${cy + 158}" text-anchor="middle" font-size="12">${m}</text>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 0 ${total + 40} 470" width="${total + 40}">${STYLE}<rect x="-20" width="${total + 40}" height="470" fill="#fff"/>
<text class="t" x="0" y="26">Plan view (bird's eye) of one regular period, 19.758 m: to scale in both directions</text>
<text class="cap" x="0" y="46">Solid = physical envelope incl. coil ends (dipole 3.44 m x ${f1(D.W_tot * 1000, 0)} mm, quadrupole 0.66 m x ${f1(Q.D_out * 1000, 0)} mm, package 0.30 m x 360 mm assumed); dashed = MAD-X effective length; red = beam axis</text>
${g}${ticks}<text x="${total / 2}" y="${cy + 182}" text-anchor="middle" font-size="13">s (m) from the start marker of the period; free gaps: dipole-quad 0.42 m, quad-package 0.22 m (coil ends included)</text>
<text x="0" y="${cy + 215}" font-size="12" style="fill:#555">Tunnel width 3048 mm = ${f1(3048 * sc, 0)} px here; the strip shown is the magnet envelope centred on the beam axis.</text></svg>`;
  fs.writeFileSync(path.join(out, 'period_plan_view.svg'), svg);
  return els.length;
}

// ================================================================== ring overview (survey)
function ringFigure() {
  const L = fs.readFileSync(path.join(root, 'booster_replacement.survey'), 'utf8').split(/\r?\n/); let cols = null; const rows = [];
  for (const l of L) { if (l.startsWith('*')) cols = l.trim().split(/\s+/).slice(1); else if (cols && l.trim() && !l.startsWith('@') && !l.startsWith('$')) { const t = l.match(/"[^"]*"|\S+/g).map(x => x.replace(/"/g, '')); const r = {}; cols.forEach((c, i) => r[c] = isNaN(+t[i]) ? t[i] : +t[i]); rows.push(r); } }
  const sc = 4.2, cx = 360, cy = 360;
  const pts = rows.map(r => [cx + r.Z * sc, cy - r.X * sc]);
  const rmin = Math.min(...rows.map(r => Math.hypot(r.X, r.Z))), rmax = Math.max(...rows.map(r => Math.hypot(r.X, r.Z)));
  let path_ = 'M' + pts.map(p => f1(p[0], 1) + ' ' + f1(p[1], 1)).join('L');
  const mark = (name, col, lab) => { const rs = rows.filter(r => r.NAME === name || r.KEYWORD === name); return rs; };
  let dots = '';
  for (const r of rows) if (r.KEYWORD === 'SBEND') dots += `<circle cx="${f1(cx + r.Z * sc, 1)}" cy="${f1(cy - r.X * sc, 1)}" r="1.8" fill="#4a6fa5"/>`; else if (r.KEYWORD === 'RFCAVITY') dots += `<circle cx="${f1(cx + r.Z * sc, 1)}" cy="${f1(cy - r.X * sc, 1)}" r="2.6" fill="#d4a017"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 760" width="720">${STYLE}<rect width="720" height="760" fill="#fff"/>
<text class="t" x="20" y="30">Ring layout (MAD-X survey), circumference 474.2 m</text>
<path d="${path_}Z" fill="none" stroke="#999" stroke-width="${f1(3.048 * sc, 1)}" opacity="0.35"/>
<path d="${path_}Z" fill="none" stroke="#333" stroke-width="1"/>${dots}
<text x="360" y="372" text-anchor="middle" font-size="14">radius ${f1(rmin, 2)} to ${f1(rmax, 2)} m</text>
<text x="360" y="392" text-anchor="middle" font-size="12" style="fill:#555">grey band = 10 ft tunnel to scale (3.05 m)</text>
<g transform="translate(20,700)"><circle cx="6" cy="0" r="2.5" fill="#4a6fa5"/><text x="16" y="4" font-size="12">48 dipoles</text><circle cx="116" cy="0" r="3.3" fill="#d4a017"/><text x="126" y="4" font-size="12">24 cavities</text></g></svg>`;
  fs.writeFileSync(path.join(out, 'ring_overview.svg'), svg);
}

// ================================================================== 3D mockup (isometric, painter's algorithm)
function mockup3d() {
  // a straight section: dipole, quad, package, quad, package, dipole ... along +y (beam), x across the tunnel (0 = beam axis), z up
  const rows = readTfs(path.join(root, 'booster_replacement.tfs'));
  const s0 = 63.345 - 0.0, s1 = 79.0;                        // from the first dipole to the next half-quad
  const els = rows.filter(r => r.S - r.L >= s0 - 3.3 && r.S <= s1 + 0.4 && r.L > 0 && r.KEYWORD !== 'DRIFT' && r.KEYWORD !== 'MARKER').map(r => ({ n: r.NAME, k: r.KEYWORD, a: r.S - r.L - (s0 - 3.2), L: r.L }));
  const dim = {
    SBEND: { w: D.W_tot, h: D.H_tot, pl: D.L_eff + 2 * (0.15 - D.gap / 2), c: [185, 199, 214] },
    QUADRUPOLE: { w: Q.D_out, h: Q.D_out, pl: Q.L_eff + 0.06, c: [229, 182, 163] },
    SEXTUPOLE: { w: 0.36, h: 0.36, pl: 0.30, c: [201, 224, 180] },
    RFCAVITY: { w: 0.70, h: 0.70, pl: 2.35, c: [232, 213, 138] },
  };
  const boxes = [];
  for (const e of els) { const d = dim[e.k]; if (!d) continue; const y0 = e.a - (d.pl - e.L) / 2; boxes.push({ x0: -d.w / 2, x1: d.w / 2, y0, y1: y0 + d.pl, z0: -d.h / 2, z1: d.h / 2, c: d.c, n: e.n, k: e.k }); }
  // tunnel: inner wall at x = -0.762, outer wall at x = +2.286; floor z = -1.235; ceiling z = +1.203
  const yEnd = Math.max(...boxes.map(b => b.y1)) + 0.4, yMin = -0.3;
  const wall = { x0: -0.762, x1: 2.286, z0: -1.235, z1: 1.203 };
  // projection (cabinet-like isometric): screen X = (x*cos(a) - y*sin(a)) ; screen Y = -(z) + (x*sin(a) + y*cos(a))*0.5
  const ang = 35 * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang), S = 70;
  const P = (x, y, z) => [(x * ca + y * sa) * S, (-z + (-x * sa + y * ca) * 0.5) * S];
  const poly = (pts, fill, stroke = '#333', op = 1) => `<polygon points="${pts.map(p => f1(p[0], 1) + ',' + f1(p[1], 1)).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="0.6" fill-opacity="${op}"/>`;
  let g = '';
  // floor, inner wall, outer wall (transparent)
  g += poly([P(wall.x0, yMin, wall.z0), P(wall.x1, yMin, wall.z0), P(wall.x1, yEnd, wall.z0), P(wall.x0, yEnd, wall.z0)], '#e7e2d6', '#999');
  g += poly([P(wall.x0, yMin, wall.z0), P(wall.x0, yEnd, wall.z0), P(wall.x0, yEnd, wall.z1), P(wall.x0, yMin, wall.z1)], '#d8d2c2', '#999');
  // beam line
  g += `<polyline points="${[P(0, yMin, 0), P(0, yEnd, 0)].map(p => f1(p[0], 1) + ',' + f1(p[1], 1)).join(' ')}" stroke="#c33" stroke-width="1.2" fill="none"/>`;
  // sort boxes far-to-near: larger y first is farther along +y in this view? view from -y side => draw larger y first
  boxes.sort((a, b) => (b.y0 - a.y0));
  const shade = (c, f) => `rgb(${c.map(v => Math.round(v * f)).join(',')})`;
  for (const b of boxes) {
    const { x0, x1, y0, y1, z0, z1, c } = b;
    g += poly([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)], shade(c, 0.7));         // far end face
    g += poly([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)], shade(c, 0.82));        // +x side
    g += poly([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)], shade(c, 1.0));         // top
    g += poly([P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1)], shade(c, 0.9));         // near end face
    const [tx, ty] = P((x0 + x1) / 2, (y0 + y1) / 2, z1); g += `<text x="${f1(tx, 1)}" y="${f1(ty - 3, 1)}" font-size="${b.k === 'SBEND' ? 11 : 8}" text-anchor="middle">${b.n}</text>`;
  }
  // aisle label
  const [ax, ay] = P(1.5, 1.0, wall.z0);
  const all = [P(wall.x0, yMin, wall.z0), P(wall.x1, yMin, wall.z0), P(wall.x1, yEnd, wall.z0), P(wall.x0, yEnd, wall.z1), P(wall.x0, yMin, wall.z1)];
  const minx = Math.min(...all.map(p => p[0])) - 30, maxx = Math.max(...all.map(p => p[0])) + 30, miny = Math.min(...all.map(p => p[1])) - 60, maxy = Math.max(...all.map(p => p[1])) + 50;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f1(minx, 0)} ${f1(miny, 0)} ${f1(maxx - minx, 0)} ${f1(maxy - miny, 0)}" width="${f1((maxx - minx) * 1.0, 0)}">${STYLE}<rect x="${f1(minx, 0)}" y="${f1(miny, 0)}" width="${f1(maxx - minx, 0)}" height="${f1(maxy - miny, 0)}" fill="#fff"/>
<text class="t" x="${f1(minx + 10, 0)}" y="${f1(miny + 22, 0)}">3D mock-up: one half period in the tunnel (inner wall left, aisle right)</text>
<text class="cap" x="${f1(minx + 10, 0)}" y="${f1(miny + 40, 0)}">Boxes at the physical envelopes (dipole drawn straight, sagitta 52 mm ignored); beam axis in red; floor and inner wall shown; ceiling and outer wall omitted</text>
${g}<text x="${f1(ax, 0)}" y="${f1(ay, 0)}" font-size="12" style="fill:#555">aisle ${f1(3.048 - 0.762 - D.W_tot / 2, 2)} m wide</text></svg>`;
  fs.writeFileSync(path.join(out, 'mockup_3d.svg'), svg);
}

const r1 = await dipoleFigure(); console.log('dipole figure', r1);
const r2 = await quadFigure(); console.log('quad figure', r2);
console.log('tunnel', tunnelFigure()); console.log('plan elements', planFigure()); ringFigure(); mockup3d();
console.log('figures in', out);
