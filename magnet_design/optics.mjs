// Read booster_replacement.tfs and report peak optics inside each magnet class.
// Twiss nodes are at element exits, so for an element spanning [s-L, s] we also take the
// preceding node (entrance) when it exists.
import fs from 'node:fs';

export function readTfs(path) {
  const lines = fs.readFileSync(path, 'utf8').split(/\r?\n/);
  let cols = null; const rows = [];
  for (const ln of lines) {
    if (ln.startsWith('*')) { cols = ln.slice(1).trim().split(/\s+/); continue; }
    if (ln.startsWith('@') || ln.startsWith('$') || !ln.trim()) continue;
    const f = ln.trim().split(/\s+/);
    const r = {};
    cols.forEach((c, i) => { const v = f[i]; r[c] = (v[0] === '"') ? v.replace(/"/g, '') : parseFloat(v); });
    rows.push(r);
  }
  return rows;
}

export function magnetOptics(rows) {
  // classes: element names in the lattice. Instances carry names like QD, QFS, HQFB, B ...
  const out = {};
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i], p = rows[i - 1];
    const kw = r.KEYWORD;
    if (!['SBEND', 'QUADRUPOLE', 'SEXTUPOLE', 'RFCAVITY'].includes(kw)) continue;
    const key = r.NAME;
    const o = out[key] || (out[key] = { name: key, kw, n: 0, L: r.L, bxmax: 0, bymax: 0, dxmax: 0, bxmin: 1e9, bymin: 1e9 });
    o.n++;
    for (const q of [r, p]) {
      o.bxmax = Math.max(o.bxmax, q.BETX); o.bymax = Math.max(o.bymax, q.BETY);
      o.bxmin = Math.min(o.bxmin, q.BETX); o.bymin = Math.min(o.bymin, q.BETY);
      o.dxmax = Math.max(o.dxmax, Math.abs(q.DX));
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('optics.mjs')) {
  const rows = readTfs(process.argv[2] || 'booster_replacement.tfs');
  const m = magnetOptics(rows);
  console.log('name      kw          n     L   bxmax  bymax  dxmax');
  for (const o of Object.values(m)) {
    console.log(`${o.name.padEnd(9)} ${o.kw.padEnd(10)} ${String(o.n).padStart(3)} ${o.L.toFixed(2).padStart(6)} ${o.bxmax.toFixed(2).padStart(6)} ${o.bymax.toFixed(2).padStart(6)} ${o.dxmax.toFixed(2).padStart(6)}`);
  }
}
