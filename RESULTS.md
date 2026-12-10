# Booster replacement lattice – results

Files
- `booster_replacement.madx` – builds, matches and checks the lattice (`madx-win64-gnu.exe < booster_replacement.madx`)
- `booster_replacement_seq.madx` – saved MAD-X sequence `RING` (matched strengths included)
- `booster_replacement.tfs` / `.survey` – Twiss and survey tables; `*.log` – MAD-X output
- `verify_replacement.madx` – fresh-session re-check from the saved sequence (Twiss, ±0.3 % momentum, survey)

## Design
Separated-function ring, 24 periods of 19.7583 m (= 474.2 m / 24), 48 dipoles, 4 quadrupoles per period.

```
half-QF | dipole | QD | [SD pkg | 3.24 m slot | SF pkg] | QFS | [SF pkg | 3.24 m slot | SD pkg] | QD | dipole | half-QF
```

- Period 1 is the injection period: its QFS is opened into a doublet, leaving an **8.21 m free drift**.
  Periods 24 and 2 are matching periods; periods 3–23 are identical.
- 12 RF periods (7–18) each hold two Booster-type cavities in the 3.24 m slots (2.35 m + 0.445 m clearance each end) = **24 cavities**.
  The 21 non-injection periods outside the RF block have 42 more free slots (diagnostics, collimation, extraction, spares).
- Each slot is bounded by a corrector + sextupole package (SF/SD families, chromaticity corrected to zero).

## Requirement check (MAD-X 5.09.01 results)

| # | Requirement | Result |
|---|---|---|
| 1 | Circumference 474.2 m | 474.200 m (survey closes to <1e-4 m) |
| 2 | Realistic fields, B_dipole < 1.4 T | Dipole 3.2 m, ρ = 24.45 m: **1.213 T** at 8 GeV (0.200 T at 0.8 GeV). Quads 12.4–13.1 T/m regular, ≤ 18.4 T/m in the injection doublet (0.6 m long) |
| 3 | Stable Twiss | Yes; ring stable for Δp/p = ±0.3 % (tune shift < 0.012) |
| 4 | Minimum spacing | Smallest gaps: 0.25 m (quad–package), 0.445 m (cavity–package), 0.47 m (doublet quads), 0.57 m (dipole–quad) |
| 5 | 0.8 → 8 GeV protons | Optics are in normalised units and magnets are unsaturated, so the same optics hold at all energies |
| 6 | No transition crossing | γt = **12.01**; γ = 1.85 (0.8 GeV) → 9.53 (8 GeV). η = −0.284 → −0.004 (always below transition) |
| 7 | RF real estate, ≥ 20 Hz | 24 cavities × 55 kV = 1.32 MV (1.265 MV with one out). Needed at 20 Hz: ΔE/turn(max) = C·ρ·dB/dt = 474.2 × 24.45 × (π·20·1.013 T/s) ≈ 0.74 MV → φs ≈ 36° at 1.265 MV (the PIP-II Booster needs ~1.2 MV for the same ramp) |
| 8 | Injection straight ≥ 8 m | 8.21 m free drift (period 1) |
| 9 | Fits tunnel, aisle left | Orbit stays within 0.23 m of the ideal 75.47 m circle (survey radius 75.24–75.57 m). Widest components ≈ 0.7 m (cavity, 2.25 ft bore) – see assumption below |
| 10 | Minimise peak β | β_max = **22.1 m (x), 21.5 m (y)**, D_max = 2.0 m (present Booster: 33.7 / 20.5 m, D 3.2 m). Regular cell: ≈ 15.5 m. A 21 m cap in the insertion match did not converge. |

Working point (matched): Qx = 10.43, Qy = 9.40, chromaticity (0, 0). Natural chromaticity ≈ −11.8 (x); sextupole K2 = +0.86 (SF) and −1.64 (SD) m⁻³ (B″ ≈ 26 and −49 T/m²).

## Assumptions and open items
- **Tunnel/aisle:** from the BAR tunnel drawing, the beam is 2.5 ft (0.76 m) from the inner wall; with a 10 ft (3.05 m) wide tunnel and components ≤ 0.7 m wide, > 1.9 m remains for the aisle. Magnet cross-sections were not designed here; check against real magnet widths and the utility runs.
- **Dipole:** modelled as a 3.2 m sector bend without edge angles; sagitta ≈ 52 mm, so a curved or edge-corrected design is needed.
- **Quad length/aperture:** 0.6 m quads; the gradients above give ≈ 0.8 T at 45 mm radius (conventional iron), but the aperture has not been optimised.
- **Working point:** (10.43, 9.40) was chosen to stay ≥ 0.14 from normal 2nd/3rd-order resonance lines; it sits near the Qx − Qy = 1 coupling line (correctable with skew quadrupoles). No dynamic-aperture or space-charge study was done.
- **Injection/extraction hardware, collimation, 2nd-harmonic RF** are not laid out; free slots exist for them.
- The RF cavity is only a placeholder element (volt = 0.055 MV, h = 84).

## Magnet design and feasibility review

`MAGNET_SPEC.md` answers `magnet_for_pratical.txt`: magnet specifications (materials, dimensions), supply, cost, utilities and a simulated feasibility review. Scripts and outputs are in `magnet_design/`.

- Dipole: 48 × 3.2 m, 1.213 T, gap 60 mm, 677 × 351 mm, ≈ 4.4 t; quadrupole: 96 × 0.6 m, r = 45 mm, ≤ 18.4 T/m, ≈ 0.67 t; 92 sextupole + corrector packages (0.6 mrad).
- Resonant 20 Hz power system: 4.0 MW mains with solid-copper dipole coils, 2.3 MW with stranded conductor; LCW 34 / 17 L/s.
- Cost (assumed prices): about 32 MUSD base (16–73) solid, 40 MUSD (21–89) stranded.
- Main feasibility driver: dipole–quadrupole tracking needs a timing match of 1–2 mrad (8–16 µs). Tune sensitivity is 11.7 per unit of ΔG/G.
- Prices, lead times and supply notes are assumptions; no price data was available.
