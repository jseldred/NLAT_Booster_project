# Magnet specification, supply, cost, utilities and feasibility review

Covers the five requirements in `magnet_for_pratical.txt` and the magnet items 11 and 12 of `master_prompt.txt` (2D cross-section with FEA field quality through the ramp; 2D and 3D mock-up in the tunnel) for the lattice in `booster_replacement_seq.madx` (474.2 m, 0.8 → 8 GeV, 20 Hz). Scripts, raw outputs and drawings are in `magnet_design/`. Re-run with `node magnet_design/design.mjs` (and `VARIANT=stranded`).

**Status of the numbers.** Fields, apertures, losses and circuit values are calculated; the two cross-sections were checked and re-sized with a 2D magnetostatic solver written for this project (section 6.1). Material supply, lead times and **all prices are my assumptions**: no live price data was reachable. Prices are in `design.mjs` (`PRICE`) and need vendor quotes before anyone relies on the cost totals. The 2D solver is a finite-difference code with rectangular features and an anhysteretic B-H curve; it is not OPERA or FEMM, and the 3D end fields, hysteresis and eddy-current fields are not modelled (section 6.1 lists the limits).

## 1. Summary

| Item | Solid-copper dipole coil (baseline) | Stranded/transposed copper dipole coil (option) |
|---|---|---|
| Dipoles | 48 × 3.2 m, 1.213 T, gap 60 mm, **724 × 398 mm**, 5.6 t each | same, conductor 22 mm, **748 × 406 mm**, 5.9 t |
| Quadrupoles | 94 standard (rated 15.5 T/m, 444 mm square, 0.56 t) + 2 strong injection quads (18.4 T/m, 482 mm) | same |
| Sextupole + corrector packages | 92 × 0.3 m | same |
| Magnet-system mains power (average) | **4.1 MW** | **2.8 MW** |
| Cooling water (LCW) | 35 L/s | 27 L/s |
| Capital cost, USD M, low / base / high | 17 / 33 / 76 | 20 / 38 / 85 |
| Electricity per year (assumed rate), USD M | 1.5 / 2.0 / 3.0 | 1.0 / 1.4 / 2.0 |
| Tunnel aisle beside the dipole | 1.92 m | 1.91 m |

The 2D FEA changed the first analytical design in three ways (section 6.1): the dipole return legs and yokes went from 82 mm to 105 mm (the leakage flux in the window is 35 % of the gap flux, not 5 %), the quadrupole was re-designed for a 15.5 T/m rating with a 76 mm pole (the first narrow-pole version needed 35 % more ampere-turns and saturated), and the two injection-doublet quadrupoles became a separate, larger design.

Headline risks (section 6.9): (1) dipole–quadrupole tracking at 20 Hz needs a 1–2 mrad (8–16 µs) timing match, plus a saturation trim of about 1 % in the quadrupole current; (2) the dipole resonant cell voltage of 2.8 kV and 4.3 MJ stored in magnets, chokes and capacitors; (3) eddy losses in the solid dipole conductor and the Inconel pipe; (4) field quality at injection (0.2 T), where remanence and hysteresis are not in the model.

## 2. Magnet specifications

Design basis (`ASSUME` in `design.mjs`): 20 Hz sinusoidal ramp, 0.8 GeV (Bρ = 4.88 T·m) to 8 GeV (29.65 T·m); normalised emittance 16 µm (95 %), acceptance 2×, ±0.45 % momentum offset at injection, residual closed orbit 5 mm (x) / 4 mm (y), 2 mm mechanical tolerance, beam pipe 0.45 mm Inconel 718 (ρ = 1.25 µΩ·m) with 3 mm clearance, coil temperature 50 °C.

### 2.1 Dipole (48, family B)

| Parameter | Solid-copper baseline |
|---|---|
| Type | H-type window-frame magnet, laminated, curved (sagitta 52 mm over 3.2 m), one coil block above and below the midplane on each side |
| Field | 0.1997 T (0.8 GeV) to 1.2129 T (8 GeV); Bdc 0.706 T, Bac 0.507 T; dB/dt peak 63.7 T/s |
| Bend angle, radius | 131 mrad, ρ = 24.45 m |
| Effective / core / physical length | 3.20 m / 3.14 m / 3.44 m (coil ends 0.12 m beyond the effective length) |
| Gap (full) | 60 mm; good-field width ±33 mm (pipe 66 × 51.6 mm inside) |
| Pole | 186 mm wide, pole-edge protrusion 1 mm over the outer 20 mm of each side (field-quality shim, section 6.1) |
| Window | 164 mm wide, 188 mm high; coil block 144 × 52 mm sits 10 mm from the pole |
| Return legs and yokes | **105 mm** thick each (FEA-sized; mean flux density 1.45–1.56 T at peak) |
| Outer size (W × H) | **724 × 398 mm** |
| Core | 0.35 mm non-oriented electrical steel (M17/M19 class, C5 coating), stacking factor 0.98; **5.07 t** |
| Coil | 24 turns around the gap (12 per side), hollow OFE/ETP copper 20 mm square with a 9 mm round water hole (336 mm²); 181 m conductor, **0.55 t Cu** |
| Insulation | Glass tape and vacuum-impregnated epoxy (Class F/H); turn insulation ≥ 0.5 mm, ground wall ≥ 3 mm |
| Current | Idc 1440 A, Iac 1033 A, Ipk 2474 A, Irms 1615 A; NI peak 59.4 kAt per side (FEA: 58.3 kAt gives 1.2112 T, so about 1.7 % margin) |
| Current density | Jrms 4.8 A/mm², Jpk 7.4 A/mm² |
| Inductance, stored energy | 10.6 mH; 32.5 kJ at peak |
| Voltage | 1.38 kV peak per magnet; 738 kV per turn around the ring |
| Loss per magnet | DC 21.5 kW, AC 5.5 kW, conductor eddy 19.7 kW, core 1.6 kW = **48.3 kW** |
| Cooling | 3 parallel water circuits of 60 m, 3 m/s, ΔP 7.0 bar, 34 L/min, ΔT 18.6 K |
| Mass | 5.6 t (steel 5.07 t, Cu 0.55 t); 269 t for 48 |
| Field quality (2D FEA) | ΔB/B ≤ 1 × 10⁻⁴ over ±33 mm from 0.12 T to 0.99 T, 1.4 × 10⁻⁴ at 1.21 T; b3 (at 25 mm) between +0.3 × 10⁻⁴ and −0.5 × 10⁻⁴ |
| Manufacturing tolerance | Transfer-function spread ≤ 1 × 10⁻³ (≤ 5 × 10⁻⁴ after sorting), as assumed in the orbit study |
| **Stranded variant** | conductor 22 mm square with a 9.9 mm hole, strands insulated and transposed (eddy factor 0.05); **748 × 406 mm**, core 5.26 t, Cu 0.66 t, 25.5 kW per magnet, 2 circuits of 91 m, 25 L/min, ΔT 13 K |

The conductor size was chosen by a scan from 14 to 36 mm (`report_solid.txt`): the loss minimum is at 18–20 mm and 20 mm keeps Jrms ≤ 5 A/mm². For the stranded variant the loss minimum is at 30 mm conductor, but the width limit of 0.75 m and the Jrms limit select 22 mm.

### 2.2 Quadrupoles (96: 94 standard, 2 strong)

| Parameter | Standard (QD 42, QFB 22, QFS 21, 9 insertion magnets) | Strong (QI1, QSI) |
|---|---|---|
| Rated gradient | **15.5 T/m** (operating: QD 12.4, QFB 12.9, QFS 13.1; largest insertion QE 15.5) | 18.4 T/m (QI1 17.9, QSI 18.4) |
| Type | 4-pole, laminated, poles on the axes, hyperbolic tip x² − y² = r0² | same |
| Aperture | pole-tip radius 45 mm; pipe inner radius 41.5 mm | same |
| Pole width | **76 mm** | 84 mm |
| Effective length / core / physical | 0.60 m / 0.54 m / 0.66 m | same |
| Yoke | square frame 40 mm thick, **444 mm** outside | 55 mm thick, **482 mm** |
| Coil | 4 layers × 4 turns per pole side: hollow Cu 13 mm square, 5 mm hole; 70 × 70 mm block; 16 turns per pole | same block; 1.14 kA needs a 15 mm conductor (not designed in detail) |
| Ampere-turns per pole | 14.0 kAt at 15.5 T/m (FEA 13.6–13.9 kAt, plus 2 %) | 18.3 kAt (FEA) |
| Current | Ipk 875 A; Jpk 5.9 A/mm², Jrms 3.8 A/mm² | 1144 A |
| Inductance, energy | 5.8 mH, 2.2 kJ at peak (energy taken as 6× the ideal-aperture energy, calibrated on J-PARC and Nagaitsev–Lebedev data; not computed by the FEA), 266 V peak | |
| Loss | 4.3 kW at rating (scaled by (G/Gmax)² in the totals) | ≈ 1.7× |
| Cooling | 2 circuits of 49 m, 2.35 m/s, 7.8 bar, 5.5 L/min, ΔT 10.5 K at rating | |
| Core mass / Cu mass | 424 kg / 132 kg | 564 kg iron |
| Field quality (2D FEA) | ΔG/G on the pole axis ≤ 3 × 10⁻⁴ out to r = 30 mm at all excitations; beyond 30 mm not resolved (grid dependence ±3 × 10⁻³) | QSI aperture 37 mm is in the unresolved zone |

Each family has its own supply: QD, QF (QFB, QFS and the half quads) and the insertion quads (QA, QB, QC, QE, QI1, QI2, QSI, QS0, QS3, HQFB1/2) on trim supplies.

### 2.3 Sextupole + corrector package (92: 46 SF, 46 SD)

| Parameter | Value |
|---|---|
| Length | 0.30 m, next to every quadrupole group and RF slot; cross-section 360 mm square assumed (not designed) |
| Sextupole | SF B″ = +25.6 T/m², SD B″ = −48.5 T/m² (chromaticity corrected to 0/0); SD tip field 0.049 T, 645 At per pole |
| Corrector | H and V steering, **0.6 mrad at 8 GeV** (0.071 T over 0.25 m, 4.2 kAt, gap 70 mm). From the orbit study (section 6.4): 95 % of seeds need ≤ 0.42 mrad, worst 0.61 mrad |
| Dissipation | 0.6 kW average per package (estimate) |

### 2.4 Beam pipe

Thin-wall Inconel 718 pipe, 0.45 mm wall, 66 × 51.6 mm elliptical in the dipoles and 83 mm diameter in the quadrupoles; eddy loss 82 W/m in the dipoles, 16 kW in all magnets. Alumina segments with RF-screen stripes are the alternative where the pipe heating or the wall strength is a problem.

### 2.5 Resonant circuits (White-type)

| Circuit | Cells × magnets | Lm | Lch | C | Vpeak | Ich | Ic | Ec | Ech |
|---|---|---|---|---|---|---|---|---|---|
| Dipole | 24 × 2 | 21.3 mH | 42.5 mH | 4.47 mF | 2.76 kV | 517 A | 1550 A | 17.0 kJ | 81.5 kJ |
| QD | 11 × 4 | 23.2 mH | 46.3 mH | 4.10 mF | 848 V | 146 A | 437 A | 1.5 kJ | 7.1 kJ |
| QF | 11 × 4 | 23.2 mH | 46.3 mH | 4.10 mF | 892 V | 153 A | 460 A | 1.6 kJ | 7.8 kJ |

Stored energy: magnets 1.7 MJ, chokes 2.1 MJ, capacitors 0.44 MJ. A resonant simulation (RK4 and phasor, `sim_resonant.mjs`) reproduces the specified dipole current of 407–2474 A and the quadrupole current of 121–734 A.

## 3. Realistic supply of materials

Lead times and availability are expert-judgement assumptions; check with vendors.

| Material / component | Quantity | Source class | Assessment |
|---|---|---|---|
| NOES 0.35 mm (M17/M19, C5 coating) | dipoles 243 t, quadrupoles 41 t, packages ≈ 10 t: ≈ 294 t, plus ≈ 30 % punching scrap → ≈ 380 t | Several mills (Japan, EU, US, Korea); the same class is used for PIP-II and J-PARC magnets | Low risk, 12–20 weeks; one mill lot per magnet family keeps permeability uniform. Dipole and quad laminations are punched or laser-cut by the magnet maker; the curved dipole core is stacked from chords |
| OFE/ETP hollow copper | dipoles 26 t, quadrupoles 13 t, packages and busses ≈ 7 t: ≈ 46 t (solid); dipole Cu 32 t for the stranded variant | Extruded square tube with round bore; sizes 20 × 20/9, 13 × 13/5 mm | Low–medium risk; custom bores need a 3–5 t minimum order, 6–9 months. Price is volatile |
| Stranded/transposed conductor (variant) | ≈ 32 t | Few suppliers; hollow plus stranded in one jacket is non-standard | Medium–high risk; qualify a prototype conductor and joint first; 9–12 months |
| Epoxy, glass tape, Kapton | ≈ 10 t | Several suppliers, radiation-qualified grades exist | Low risk |
| Inconel 718 tube/strip | 474 m × 0.45 mm wall | Aerospace welded thin-wall tube | Medium risk, 8–12 months; plan 20 % extra length |
| Capacitors | 0.44 MJ (about 70 units of ~6 kJ) | Film/oil-paper power capacitors | Low risk; ±0.5 % matching within a bank |
| Chokes | 2.1 MJ | Custom laminated-iron gapped windings | Medium risk, 12–18 months |
| Power converters | ≈ 4 MW average | Industrial thyristor/IGBT supplies | Low risk (commercial); regulation specification is the issue |
| LCW plant | 35 L/s, deionised, 7–8 bar | Standard process-water plant | Low risk |
| Magnet makers | 48 + 96 + 92 magnets | Fermilab/ANL plus a vendor, or an international vendor | Medium risk: one qualified vendor makes about one dipole per 2–3 weeks; two vendors needed for the schedule |

The same steel, copper and Inconel grades are used by other accelerator projects at the same time (PIP-II, LBNF, ESS, FAIR); build 6–12 months of lead time on copper tube and Inconel pipe into the schedule. The risk of the curved 3.2 m dipole core is in tooling and tolerances at the magnet maker, not in the materials.

## 4. Cost

Bottom-up model in `design.mjs`, USD, **assumed unit prices** (`PRICE`). Scope: magnets, power supplies, resonant circuit components, LCW and electrical distribution, beam pipe. **Excluded:** vacuum system, BPMs, RF, injection and extraction, collimators, civil work and decommissioning, controls, and prototype R&D.

Unit prices (low / base / high): NOES 2.2 / 3.0 / 4.5 USD/kg plus core fabrication 4 / 6.5 / 10 USD/kg; hollow Cu 14 / 19 / 28 USD/kg plus coil fabrication 18 / 28 / 45 USD/kg; pipe 350 / 600 / 1100 USD/m; capacitors 250 / 450 / 800 USD/kJ; chokes 300 / 550 / 1000 USD/kJ; converters 250 / 400 / 700 USD/kW; LCW 150 / 250 / 450 USD/kW; bus 450 / 700 / 1200 USD/m; tooling dipole 0.6 / 1.2 / 2.5 M, quad 0.3 / 0.6 / 1.2 M; magnetic measurement 3 / 6 / 12 k per magnet; packages 18 / 30 / 55 k each. Add-ons: installation 20 / 30 / 45 %, engineering 20 / 25 / 35 %, contingency 25 / 30 / 40 %. Stranded variant: conductor price × 4, coil fabrication × 1.5, eddy loss × 0.05.

| Item (USD M) | Solid low | base | high | Stranded low | base | high |
|---|---|---|---|---|---|---|
| Dipoles (48) | 3.09 | 5.03 | 8.51 | 4.95 | 7.64 | 12.44 |
| Quadrupoles (96) | 1.25 | 2.16 | 3.87 | 1.89 | 3.06 | 5.22 |
| Sextupole/corrector packages (92) | 1.81 | 3.06 | 5.66 | 1.81 | 3.06 | 5.66 |
| Beam pipe | 0.07 | 0.13 | 0.23 | 0.07 | 0.13 | 0.23 |
| Capacitors and chokes | 0.75 | 1.36 | 2.47 | 0.75 | 1.37 | 2.47 |
| Power converters | 1.61 | 2.61 | 4.63 | 1.19 | 1.95 | 3.47 |
| Cooling (LCW) | 0.54 | 0.89 | 1.61 | 0.37 | 0.61 | 1.10 |
| Bus and cable | 0.21 | 0.33 | 0.57 | 0.21 | 0.33 | 0.57 |
| **Hardware** | 9.32 | 15.58 | 27.55 | 11.24 | 18.14 | 31.17 |
| Installation | 1.86 | 4.67 | 12.40 | 2.25 | 5.44 | 14.03 |
| Engineering | 2.24 | 5.06 | 13.98 | 2.70 | 5.90 | 15.82 |
| Contingency | 3.35 | 7.59 | 21.57 | 4.05 | 8.84 | 24.40 |
| **Total** | **16.8** | **32.9** | **75.5** | **20.2** | **38.3** | **85.4** |
| Electricity per year | 1.47 | 1.97 | 2.95 | 1.01 | 1.35 | 2.03 |

The stranded conductor costs about 5.4 M more in capital (base) and saves about 0.6 M per year, a break-even of about 9 years at these prices. The columns use the same multipliers on everything, so treat low and high as scenarios, not statistical bounds. The largest uncertainty is dipole tooling and measurement, not material.

## 5. Utilities

### 5.1 Electrical

| Quantity | Solid | Stranded |
|---|---|---|
| Magnet-system losses (heat) | 3.77 MW | 2.58 MW |
| of which released in the tunnel (coils, cores, pipe, packages) | 2.67 MW | 1.57 MW |
| of which in the utility yard (chokes and capacitors) | 1.09 MW | 1.01 MW |
| Supply power, mains (converter efficiency 0.93, insertion supplies 44 kW) | **4.1 MW** | **2.8 MW** |
| RF (24 cavities) | not included | not included |

Layout: 24 dipole cells, 11 + 11 quadrupole cells, one trim supply per insertion quadrupole and per sextupole/corrector family. The resonant cells only draw the losses from the grid; the reactive power circulates in the capacitors and chokes. The DC bus runs along the tunnel on the inner wall. The chokes and capacitors (2.6 MJ) need a **yard or service-building space** (area not estimated here) and should stay out of the tunnel (heat, radiation, 2.8 kV).

### 5.2 Cooling water (LCW)

| Quantity | Solid | Stranded |
|---|---|---|
| Total flow (ΔT ≤ 20 K, v ≤ 3 m/s, ΔP ≤ 8 bar) | **34.8 L/s** | 27.3 L/s |
| Dipole circuits | 3 per magnet, 34 L/min | 2 per magnet, 25 L/min |
| Quadrupole circuits | 2 per magnet, 5.5 L/min | same |
| Supply | low-conductivity (≤ 10 µS/cm), 50 µm filtered, oxygen-controlled; header ≥ 150 mm; chiller plant in a surface building | |

The existing Booster LCW system is not assumed to be reusable.

### 5.3 Tunnel

- **Heat to the tunnel air:** 5 % of the tunnel heat, 134 kW (solid) or 79 kW (stranded), needs ventilation (about 40 m³/s for a 3 K rise at 134 kW).
- **Cross-section** (10 ft × 8 ft inside, beam 762 mm from the inner wall and 1235 mm above the floor, from the civil drawings in the wiki; `figures/tunnel_cross_section.svg`): the dipole is 724 mm wide and 398 mm high. The free aisle between the dipole and the outer wall is **1924 mm** (1912 mm stranded), the strip between the dipole and the inner wall is 400 mm, and the headroom above the dipole is 1004 mm. The 400 mm strip has to carry the LCW headers, the bus and the cable trays, which is tight. The Main Injector aisle for comparison is 2.08 m with a 7 ft high magnet vehicle.
- **Longitudinal clearances** (lattice drift minus coil protrusion): dipole to quadrupole 0.42 m, quadrupole to package 0.22 m, doublet 0.41 m, injection straight 8.21 m between effective lengths and ≈ 8.15 m between physical ends. The 0.22 m next to the package coil ends is the smallest; package coils must stay inside their 0.30 m footprint.
- **Weight:** heaviest component is the 5.6 t dipole; a 6 t crane or a gantry per section is needed.

## 6. Simulations and feasibility review

### 6.1 2D FEA of the two cross-sections (master prompt item 11)

Solver: `fea2d.mjs` (vector potential Az, five-point finite differences on a rectilinear grid with 0.25–0.5 mm cells near the beam, preconditioned conjugate gradients, nonlinear iteration with Anderson acceleration; 0.35 mm NOES B-H table of `design.mjs`). `fea_dipole.mjs` and `fea_quad.mjs` set up the geometry; results are in `fea_dipole_results.json` and `fea_quad_results.json`. Checks: at low field the dipole gives B0 = 0.2479 T for 11.87 kAt (ideal μ0·NI/gap 0.2486 T); the quadrupole gives 1.234 T/m per kAt, 99 % of the ideal 2μ0/r0².

**What the FEA changed**

1. *Dipole leakage.* The first design had 82 mm return legs (flux in the legs assumed 5 % above the gap flux). The FEA gives 35 %: at the design ampere-turns the legs ran at 1.9 T and the field reached only 1.167 T (needed 64.1 kAt for 1.2129 T). With 105 mm legs and yokes (+0.047 m width, +0.047 m height, +1.2 t per magnet) the legs run at 1.5 T and 58.3 kAt gives 1.2112 T.
2. *Dipole field quality.* The pole edge protrusion was found by scanning: a recessed (positive) shim makes the edge field worse, a **−1 mm protrusion over the outer 20 mm** brings the field error within ±33 mm from 7 × 10⁻⁴ to ≤ 1.7 × 10⁻⁴.
3. *Quadrupole.* The first quadrupole (pole 35 mm wide, rated 18.4 T/m, 2 × 8 coil) had a field error of 0.6 % at 20 mm and 2.8 % at 30 mm and reached only 14.2 T/m at its 15.6 kAt per pole, with the pole body at 2.0 T. The new standard magnet has a 76 mm pole, a shorter 4 × 4 coil and a rating of 15.5 T/m (only QE reaches 15.5; the rest are below 13.7), which needs 13.6–13.9 kAt. The two injection quadrupoles (17.9 and 18.4 T/m) are a separate 482 mm magnet with 18.3 kAt per pole.

**Dipole through the ramp** (shim −1 mm × 20 mm, 0.5 mm grid, `fea_dipole.log`)

| NI per side (kAt) | B0 (T) | max ΔB/B, \|x\| ≤ 33 mm (10⁻⁴) | b3 at 25 mm (10⁻⁴) | mean B in pole / leg / top yoke (T) |
|---|---|---|---|---|
| 5.9 | 0.124 | 0.9 | +0.20 | 0.15 / 0.16 / 0.08 |
| 11.9 | 0.248 | 1.0 | +0.28 | 0.29 / 0.32 / 0.14 |
| 17.8 | 0.372 | 1.0 | +0.26 | 0.44 / 0.48 / 0.22 |
| 26.7 | 0.558 | 0.9 | +0.23 | 0.67 / 0.72 / 0.36 |
| 35.6 | 0.744 | 0.8 | +0.17 | 0.92 / 0.96 / 0.54 |
| 47.5 | 0.992 | 0.3 | +0.01 | 1.26 / 1.28 / 0.84 |
| 53.4 | 1.114 | 0.3 | −0.19 | 1.42 / 1.43 / 0.98 |
| 58.2 | 1.211 | 1.4 | −0.54 | 1.55 / 1.56 / 1.11 |
| 59.4 (design) | 1.233 | 1.7 | −0.65 | 1.58 / 1.58 / 1.13 |

The field error stays below the 2.5 × 10⁻⁴ b3 assumed in the chromaticity study. The transfer function B0/NI is constant to 0.15 % up to 1.0 T and falls by 0.3 % at 1.21 T.

**Quadrupole through the ramp** (standard magnet, 0.5 mm grid, `fea_quad_results.json`): G = 0.960 T/m at 0.78 kAt, 3.85 at 3.11 kAt, 8.66 at 7.0 kAt, 11.52 at 9.34 kAt, 14.08 at 11.67 kAt and 15.8 at 14.0 kAt per pole. The gradient error on the pole axis is 0.4 × 10⁻⁴ at 20 mm and 2.5 × 10⁻⁴ at 30 mm at every excitation. Mean flux density at 14 kAt: 1.7 T in the pole, 1.4 T in the yoke.

**Limits of this FEA.** Rectangular cells only (the quadrupole hyperbola and the dipole sagitta are stair-stepped or ignored); no hysteresis, remanence or eddy-current fields (important at 0.2 T and at 20 Hz); no 3D end fields (the end-pole chamfers still have to be designed); the quadrupole field beyond 30 mm and the quadrupole energy are not resolved; the nonlinear iteration of the quadrupole at the highest excitations stopped at the iteration limit with a probe change of order 10⁻³. A check with OPERA, FEMM or a commercial code is the next step, and it should use the vendor's B-H curve.

### 6.2 Optics-driven aperture (`optics.mjs`)

Peak β in dipoles 18.6/19.2 m (D 1.43 m), in QSI 22.1/11.1 m (D 2.0 m); the 60 mm gap (25.8 mm half-aperture in y) and the 45 mm quadrupole radius cover 2× the 95 % acceptance plus the closed-orbit residual and the 0.45 % momentum offset; the worst case is QSI (37.4 mm half-aperture in x), which is at the edge of the field-quality range of the strong quadrupole.

### 6.3 Tune response and dipole b3 (MAD-X, `feasibility.madx`)

| Error | Result |
|---|---|
| All quadrupoles together, ΔG/G | **11.7 tune units per unit**; −0.58 for −5 %, +0.06 for +0.5 % |
| QF family only (1 %) | ΔQx = ±0.158, ΔQy = ∓0.046 |
| QD family only (1 %) | ΔQx = ∓0.039, ΔQy = ±0.157 |
| Stability | stable over ±5 % except at the integer crossing near −3.5 % (peak β above 130 m); a tune error of 0.02 corresponds to 0.17 % |
| Dipole b3 of 5 × 10⁻⁴ (at 25 mm) | chromaticity +3.85 (x) / −4.07 (y); the FEA value (≤ 0.65 × 10⁻⁴) gives about 0.5 units, small against the natural −12 |

### 6.4 Closed orbit and corrector strength (`cod.mjs`)

MAD-X: moving one QD by 1 mm gives xco_max 1.06 mm and yco_max 2.15 mm; the Monte-Carlo model reproduces MAD-X within 1–1.5 %. With 300 seeds, dipole transfer-function spread 1 × 10⁻³, roll 0.5 mrad, quadrupole misalignment 0.3 mm, BPM offset 0.3 mm, 92 correctors, 96 BPMs and regularised least squares (λ = 0.5):

| Plane | Uncorrected rms / max95 | Corrected rms / max95 | Kick rms / max95 / worst |
|---|---|---|---|
| x | 3.89 / 15.6 mm | 0.66 / 3.6 mm | 94 / 420 / 606 µrad |
| y | 3.04 / 13.3 mm | 0.28 / 2.2 mm | 54 / 249 / 308 µrad |

The 0.6 mrad correctors are sufficient; a dipole spread of 5 × 10⁻⁴ lowers the 95 % kick to 221 µrad.

### 6.5 Resonant circuits and timing (`sim_resonant.mjs`)

- Simulated currents match the specification: dipole 407–2474 A, QF 121–734 A; choke currents 924–1957 A and 274–581 A; capacitor peaks 2.95 kV (dipole) and 0.95 kV (QF). The dipole peak is 7 % above the phasor value, so the 3 kV limit has almost no margin.
- Quality factors are about 21 (dipole) and 32 (QF): a capacitor drift of 1 % changes the ac current by 4–5 % (dipole) and 9–10 % (QF) at fixed drive and needs 4 % and 10 % more drive voltage with amplitude and phase regulation. Capacitor stability of 0.5 % and a fast per-cell regulation are required.
- Timing between the dipole and quadrupole currents (worst case at 25 % of the ramp):

| Timing error | max ΔG/G | Tune error (11.7 per unit) |
|---|---|---|
| 0.5 mrad (4 µs) | 0.05 % | 0.006 |
| 1 mrad (8 µs) | 0.10 % | 0.012 |
| 2 mrad (16 µs) | 0.21 % | 0.024 |
| 5 mrad (40 µs) | 0.51 % | 0.06 |
| 10 mrad (80 µs) | 1.02 % | 0.12 |

**Requirement:** a timing match of ≤ 1–2 mrad (8–16 µs) between the dipole and quadrupole circuits, obtained by regulating the phase and amplitude of each cell from the measured current, together with trim windings and a tune feedback. ISIS and the J-PARC RCS run resonant circuits, but I did not extract their tracking accuracy from the wiki, so that comparison is open.

### 6.6 Saturation tracking from the FEA (`tracking_saturation.mjs`)

Dipole and quadrupole currents follow one ramp shape; the transfer function of each magnet (field per ampere-turn, relative to its low-field value) gives the mismatch, referenced to the extraction field:

| B dipole (T) | dipole transfer (%) | QD error (%) | QFB error (%) | QFS error (%) |
|---|---|---|---|---|
| 0.20 | +0.04 | +0.39 | +0.87 | +1.08 |
| 0.50 | +0.14 | +0.51 | +0.99 | +1.20 |
| 0.81 | +0.13 | +0.54 | +1.01 | +1.21 |
| 1.01 | +0.05 | +0.47 | +0.90 | +1.08 |
| 1.11 | −0.05 | +0.47 | +0.67 | +0.69 |
| 1.21 | −0.32 | 0 | 0 | 0 |

The quadrupole saturation is a deterministic, reproducible curve of up to about 1.2 % (peak to peak) in the focusing quadrupoles. That is more than the 0.1–0.2 % budget, so it has to be corrected by the programmable trim supplies (±5 % of the quadrupole current is assumed in the circuit design, so the range is sufficient). Calibrate it with the measured transfer functions.

### 6.7 Other checks

- Beam-pipe eddy heating: 82 W/m and 16 kW in all magnets (0.4 % of mains power).
- Dipole at injection: 0.2 T is 16 % of peak; the remanence and coercivity of NOES are estimated at 0.5 % of the field (not in the FEA), partly cancelled by the common dc bias.
- Transition: γt = 12.0, so the beam stays below transition and no transition jump is needed.

### 6.8 Fit in the tunnel (master prompt item 12)

Drawings are in `magnet_design/figures/` (SVG, generated by `figures.mjs`):

| File | Content |
|---|---|
| `dipole_cross_section.svg` | Dipole cross-section with the FEA flux density map and flux lines, pipe and dimensions |
| `quad_cross_section.svg` | Quadrupole cross-section with the same map |
| `tunnel_cross_section.svg` | Dipole and quadrupole in the 10 ft × 8 ft tunnel with aisle, utility strip and headroom |
| `period_plan_view.svg` | Bird's-eye plan of one 19.758 m period at the physical envelopes (dipole 3.44 m × 724 mm, quadrupole 0.66 m × 444 mm) |
| `ring_overview.svg` | Ring layout from the MAD-X survey with the 3.05 m tunnel band |
| `mockup_3d.svg` | Isometric 3D mock-up of a half period in the tunnel (boxes at the physical envelopes) |

The envelopes fit: the dipole leaves a 1.92 m aisle, the longitudinal gaps are 0.42 m, 0.22 m and 0.41 m, and the injection straight is 8.2 m between magnet ends. The sextupole/corrector package (360 mm square) and the cavity (700 mm) are assumed dimensions. I could not open the SVGs in a browser here (the headless browser crashed); I checked that they are well-formed XML and looked at the embedded FEA rasters, so look at the drawings before using them in a document. The dipole is drawn straight in the 3D view (sagitta 52 mm ignored).

### 6.9 Risk register

| # | Risk | Likelihood / impact | Mitigation |
|---|---|---|---|
| 1 | Dipole–quad tracking error > 0.2 % (timing > 16 µs) | Medium / high | Regulate each cell from I(t), tune feedback, ±5 % trim windings, series measurement of transfer functions |
| 2 | Quadrupole saturation, up to 1.2 % tracking error | High / low | Programmable trim waveform from the measured transfer function (6.6) |
| 3 | Dipole eddy loss 20 kW per magnet in the solid conductor | High / medium | Stranded/transposed conductor (−1.3 MW mains, +5.4 M), or a slotted conductor; decide after a prototype |
| 4 | 2.8 kV dipole cell voltage, 4.3 MJ stored | Medium / high | Mid-point grounding (±1.4 kV), standard insulation tests, dump design |
| 5 | Capacitor drift (±1 % detunes the cell) | Medium / medium | Temperature-controlled banks, per-cell regulation, monitoring |
| 6 | Remanence and hysteresis at 0.2 T (not in the FEA) | Medium / medium | Single steel lot, sorted magnets, a field map of the full cycle on a prototype |
| 7 | Dipole leakage and fringe fields at the 3D ends (not in the FEA) | Medium / medium | 3D model (OPERA) of the end, chamfer design, end-plate material |
| 8 | Quadrupole good-field radius beyond 30 mm (QSI 37 mm) | Medium / medium | Finer or unstructured-mesh FEA; shimmed 84 mm pole for QI1/QSI |
| 9 | Curved 3.2 m lamination stack and tolerances | Medium / medium | Chord-stacked cores, fixtures, two vendors |
| 10 | Thin-wall Inconel pipe | Medium / medium | Alumina segments with RF screen, reinforced design, sample tests |
| 11 | Cost: high case is 2.3× base | Medium / medium | Replace the assumed prices with quotes; dipole manufacturing, converters and installation dominate |
| 12 | Utility strip of 400 mm on the inner wall and 0.22 m next to the package coils | Medium / medium | Place water and bus above the magnets; keep package coils inside 0.30 m |

### 6.10 Verdict

At this level the magnet system is **technically feasible** with 1.21 T dipoles, a 20 Hz resonant system and conventional materials. The 2D FEA shows that the first analytical sizing was too small (dipole legs, quadrupole poles); the revised cross-sections reach the field and a field quality of 1–2 × 10⁻⁴ (dipole) and 3 × 10⁻⁴ (quadrupole, r ≤ 30 mm). The binding items are not the materials or the aperture, but (a) the control of the dipole–quadrupole field ratio, (b) the choice of dipole conductor, which moves the mains power by 1.3 MW and the capital cost by about 5 M, and (c) the unquoted price assumptions. Next steps, in order: vendor quotes for NOES, hollow copper and Inconel; an independent FEA with a commercial code and the vendor B-H curve, including 3D ends and hysteresis at 0.2 T; a 0.5 m dipole prototype with solid and stranded conductor; a resonant test with a dipole and a quadrupole prototype to measure tracking.

Objectives 13 to 16 of the master prompt (space-charge and injection study, foil chicane and painting, sextupole resonances, extraction kicker and septum) are not covered by this magnet study.

## 7. File index

| File | Content |
|---|---|
| `magnet_design/design.mjs` | Magnet, circuit, cooling and cost model (`VARIANT=stranded` for the stranded variant) |
| `magnet_design/fea2d.mjs`, `fea_dipole.mjs`, `fea_quad.mjs` | 2D nonlinear magnetostatic solver and the two cross-section models |
| `magnet_design/tracking_saturation.mjs` | Tracking error from the FEA transfer functions |
| `magnet_design/figures.mjs`, `figures/*.svg` | Drawings (cross-sections with FEA maps, tunnel, plan, ring, 3D mock-up) |
| `magnet_design/optics.mjs` | Peak β and dispersion per magnet class from the TFS table |
| `magnet_design/feasibility.madx`, `feasibility.log` | MAD-X studies (tune sensitivity, b3, orbit) |
| `magnet_design/sim_resonant.mjs` | Resonant-cell and timing simulation |
| `magnet_design/cod.mjs` | Closed-orbit Monte Carlo and corrector sizing |
| `magnet_design/report_*.txt`, `*.json` | Generated outputs |
