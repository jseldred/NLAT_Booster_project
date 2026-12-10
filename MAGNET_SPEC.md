# Magnet specification, supply, cost, utilities and feasibility review

Covers the five requirements in `magnet_for_pratical.txt` for the lattice in `booster_replacement_seq.madx` (474.2 m, 0.8 → 8 GeV, 20 Hz). Scripts and raw outputs are in `magnet_design/`. Re-run with `node magnet_design/design.mjs` (and `VARIANT=stranded`).

**Status of the numbers.** Magnet physics (fields, aperture, losses, circuit values) are calculated and cross-checked against reference data in the wiki. Material supply, lead times and **all prices are my assumptions**: no live price data was reachable from this environment. Prices are listed in `design.mjs` (`PRICE`) and should be replaced with vendor quotes before anyone relies on the cost totals. A conceptual design at this stage is good to roughly ±30 % on physics numbers and −40 % / +130 % on cost (see the low/high columns).

## 1. Summary

| Item | Solid-Cu dipole coil (baseline) | Stranded/transposed Cu coil (option) |
|---|---|---|
| Dipoles | 48 × 3.2 m, 1.213 T peak, gap 60 mm, ≈ 4.4 t each | same iron; conductor 26 mm square, 11.7 mm hole |
| Quadrupoles | 96 × 0.6 m, ≤ 18.4 T/m, r = 45 mm, ≈ 0.67 t each | same |
| Sextupole + corrector packages | 92 × 0.3 m (SF/SD + H/V steering) | same |
| Magnet-system mains power (average) | **≈ 4.0 MW** | **≈ 2.3 MW** |
| Cooling water (LCW) | 34 L/s, ΔT ≤ 19 K | 17 L/s |
| Capital cost, USD M (low / base / high) | 16 / 32 / 73 | 21 / 40 / 89 |
| Yearly electricity (assumption), USD M | 1.4 / 1.9 / 2.9 | 0.8 / 1.1 / 1.7 |
| Verdict | Feasible; eddy loss in the coil is 40 % of dipole loss | Feasible; lower running cost, higher coil price and manufacturing risk |

Headline risks (details in section 6): (1) dipole–quadrupole field tracking at 20 Hz needs ≤ 1–2 mrad (8–16 µs) circuit timing match; (2) the resonant dipole cell voltage of 2.8 kV and the 4.3 MJ stored in the magnets, chokes and capacitors; (3) the Inconel beam pipe and conductor eddy losses; (4) injection-field quality (0.2 T, remanence and coercivity).

## 2. Magnet specifications

Design basis (all in `design.mjs`, section `ASSUME`): 20 Hz sinusoidal ramp, 0.8 GeV (Bρ = 4.88 T·m) to 8 GeV (29.65 T·m); normalised emittance 16 µm (95 %), 2× acceptance, ±0.45 % momentum offset at injection, residual closed orbit 5 mm (x) / 4 mm (y) after correction, 2 mm mechanical tolerance, beam pipe 0.45 mm Inconel 718 (ρ = 1.25 µΩ·m) with 3 mm clearance, coil temperature 50 °C, yoke flux density ≤ 1.45 T.

### 2.1 Dipole (48, family B)

| Parameter | Value |
|---|---|
| Type | H-type, curved (sagitta 52 mm over 3.2 m), laminated, window-frame coil |
| Field | 0.1997 T (0.8 GeV) to 1.2129 T (8 GeV); Bdc 0.706 T, Bac 0.507 T; dB/dt peak 63.7 T/s |
| Bend angle, radius | 131 mrad, ρ = 24.45 m |
| Effective length / core length | 3.20 m / 3.14 m (core = effective − 1 gap) |
| Gap (full) | 60 mm; good-field half-width ±33 mm (x), half-aperture 25.8 mm (y) |
| Pole width | 186 mm; yoke leg 82 mm; window 164 mm × 188 mm |
| Outer size (W × H) | **677 mm × 351 mm** plus coil overhang 120 mm beyond the effective length at each end |
| Core | 0.35 mm non-oriented electrical steel (M17/M19 class, C5 coated), stacking factor 0.98; **3.89 t**; B in yoke ≤ 1.45 T |
| Coil | 24 turns (two layers of 12), hollow OFE/ETP copper 20 mm square, 9 mm round water hole (area 336 mm²); 181 m conductor, **0.55 t Cu** per magnet |
| Insulation | Glass tape + epoxy vacuum-impregnated (Class F/H), ground wall ≥ 2 mm, turn insulation ≥ 0.5 mm |
| Current | Idc 1440 A, Iac 1033 A, Ipk 2474 A, Irms 1615 A; NI peak 59.4 kAt (iron takes 0.5 %) |
| Current density | Jrms 4.8 A/mm², Jpk 7.4 A/mm² |
| Inductance, stored energy | 10.6 mH; 32.5 kJ at peak |
| Voltage | 1.38 kV peak per magnet; 738 kV per turn of the ring |
| Losses per magnet | DC 21.5 kW, AC 5.5 kW, conductor eddy 19.7 kW, core 1.2 kW = **48.0 kW** |
| Cooling | 3 parallel water circuits of 60 m, 3 m/s, ΔP 7.0 bar, 34 L/min, ΔT 18.6 K |
| Mass | 4.43 t (steel 3.89 t, Cu 0.55 t); total 213 t for 48 |
| Field quality target | Integrated b3 ≤ ±2.5 × 10⁻⁴ at 25 mm; unit-to-unit transfer-function spread ≤ 1 × 10⁻³ (≤ 5 × 10⁻⁴ after sorting) |
| Stranded variant | 26 mm square, 11.7 mm hole, conductor made of insulated transposed strands (eddy factor 0.05): loss per magnet 20.4 kW; same core and external dimensions except width 749 mm |

Conductor size was chosen by scanning a = 14–36 mm (`report_solid.txt`): the minimum total loss is at 18–20 mm, 20 mm was taken to keep Jrms ≤ 5 A/mm². Wider conductors lower the DC loss but eddy loss rises with a⁴·(1/ρ)·(dB/dt)².

### 2.2 Quadrupoles (96: QD 42, QFB 22, QFS 21, plus 11 insertion/special magnets)

| Parameter | Value |
|---|---|
| Type | 4-pole, laminated, hyperbolic pole, 4 coil packs |
| Aperture | pole-tip radius 45 mm (clear for pipe inner radius 41.5 mm; worst case at QSI is 37.4 mm / 21.1 mm) |
| Effective length / core | 0.60 m / 0.54 m |
| Gradient | 12.4 T/m (QD), 12.9 (QFB), 13.1 (QFS); maximum 18.4 T/m (injection-straight QSI, the doublet); average over the ramp 0.48 of the peak |
| Pole-tip field | 0.83 T at 18.4 T/m |
| Outer diameter | **440 mm** (square-ish yoke, ≈ 440 × 440 mm) |
| Core | 0.35 mm NOES, **548 kg** |
| Coil | 16 turns per pole, hollow Cu 13 mm square with a 5 mm hole; **123 kg Cu**; 91 m conductor |
| Current | Idc 567 A, Iac 406 A, Ipk 973 A; Jrms 4.2 A/mm² |
| Inductance, energy | 6.6 mH, 3.1 kJ peak (6× the ideal aperture energy, calibrated to J-PARC and Nagaitsev–Lebedev data), 337 V peak |
| Loss | 4.9 kW each at Gmax (DC 3.8, AC 1.0, eddy 0.1, core 0.1) |
| Cooling | 2 circuits of 46 m, 2.45 m/s, 7.8 bar, 5.8 L/min, ΔT 11.5 K |
| Mass | 0.67 t each; 64 t for 96 |

Gradients are in `design_results.json → R.quad.gradients`. Each family is powered separately from the dipoles: QD, QF (QFB, QFS and HQFB half quads) and the insertion quads (QA, QB, QC, QE, QI1, QI2, QSI, QS0, QS3, HQFB1/2) on trim supplies.

### 2.3 Sextupole + corrector package (92: 46 SF, 46 SD) and half quads

| Parameter | Value |
|---|---|
| Length | 0.30 m; placed next to every quadrupole family gap and cavity slot |
| Sextupole | SF B″ = +25.6 T/m², SD B″ = −48.5 T/m² (chromaticity corrected to 0/0); SD tip field 0.049 T, 645 At per pole |
| Corrector | Horizontal and vertical steering, **0.6 mrad at 8 GeV** (B = 0.071 T over 0.25 m, 4.2 kAt, gap 70 mm). From the Monte Carlo orbit study (section 5.3): 95 % of seeds need ≤ 0.42 mrad, worst 0.61 mrad |
| Conductor | Laminated NOES core ≈ 110 kg + hollow/solid Cu windings; 0.6 kW average per package |
| HQFB half quads | 44 half-length (0.30 m) magnets forming the 22 QFB positions, plus HQFB1/2; same pole-tip radius, G ≈ 7.3–12.9 T/m; counted in the 96 quadrupoles |

### 2.4 Beam pipe

Thin-wall (0.45 mm) Inconel 718 ring pipe, inner radius 41.5 mm; eddy loss 82 W/m, 12.6 kW in dipoles, 16.4 kW in all magnets. Ceramic (alumina) segments with RF-shielding stripes are the alternative and are used at kickers and where the field is highest.

### 2.5 Resonant circuits (White-type, bias-and-ac)

| Circuit | Cells × magnets | Lm | Lch | C | Vpeak | Ich | Ic | Ec | Ech |
|---|---|---|---|---|---|---|---|---|---|
| Dipole | 24 × 2 | 21.3 mH | 42.5 mH | 4.47 mF | 2.76 kV | 517 A | 1550 A | 17.0 kJ | 81.5 kJ |
| QD | 11 × 4 | 26.4 mH | 52.8 mH | 3.60 mF | 905 V | 136 A | 409 A | 1.5 kJ | 7.1 kJ |
| QF | 11 × 4 | 26.4 mH | 52.8 mH | 3.60 mF | 953 V | 144 A | 431 A | 1.6 kJ | 7.8 kJ |

Total stored: capacitors 0.44 MJ, chokes 2.1 MJ, magnets 1.7 MJ. Capacitors: metallised-film or oil-paper AC/DC power capacitors (≥ 3 kV rating, ≥ 10 kA²·s load); chokes: laminated-iron gapped, copper or aluminium foil/hollow winding, water cooled. The drive voltage at the cell is ≈ 130 V ac + 330 V dc for the dipoles (SCR/IGBT converter per cell group), Q_eff ≈ 21–35. A resonant simulation (RK4 + phasor, `sim_resonant.mjs`) reproduces the required 407…2474 A dipole current to within 1 A.

## 3. Realistic supply of materials

Lead times and availability are expert-judgement assumptions; check with vendors.

| Material / component | Quantity | Source class | Supply assessment |
|---|---|---|---|
| NOES 0.35 mm (M17/M19, C5 coating) | dipoles 187 t + quads 53 t + packages ≈ 10 t ≈ 250 t, plus ≈ 30 % punching scrap → ≈ 330 t | Commodity grade from several mills (Japan, EU, US, Korea); PIP-II and J-PARC magnets use it | Low risk. 12–20 weeks; one mill-lot per magnet family to keep permeability uniform. Thin 0.35 mm is available as coil stock; lamination punching/laser-cut by magnet makers (curved dipole laminations are stacked as chords) |
| OFE/ETP hollow copper | dipole 26.2 t + quad 11.8 t + packages/busses ≈ 45 t | Extruded square tube with round bore, standard stock sizes (20 × 20/9, 13 × 13/5 mm) | Low–medium risk; custom bore sizes need a 3–5 t minimum order, 6–9 months. Cu price is volatile (a factor of two across low/high price assumptions) |
| Transposed/stranded conductor (variant) | ≈ 26 t | Few suppliers (cable makers for magnets/transformers); hollow-and-stranded in a rectangular jacket is non-standard | Medium–high risk; prototype and qualify a conductor and a joint before commit; 9–12 months |
| Epoxy, glass tape, Kapton | ≈ 10 t | Several suppliers, radiation-qualified grades available | Low risk |
| Inconel 718 tube/strip | 474 m × 0.45 mm wall, 83 mm ID | Welded thin-wall tube from aerospace suppliers; thin-wall edge welding is a specialty | Medium risk; ≈ 8–12 months; plan 20 % extra length |
| Capacitors | ≈ 440 kJ total (≈ 70 units of ~6 kJ) | Capacitor manufacturers (film/oil paper) | Low risk; tolerance ±0.5 % required, matched within a bank |
| Chokes | 2.1 MJ total | Custom heavy transformer-type windings in laminated cores | Medium risk, 12–18 months |
| Power converters | 4 MW average; bias supplies ≈ 330 V × 1.4 kA dipole, ≈ 90 V quad | Thyristor/IGBT industrial supplies | Low risk (commercial), regulation specs are the issue |
| Water system | 34 L/s, deionised (LCW), 7–8 bar | Standard process-water plant | Low risk |
| Magnet makers | 48 + 96 + 92 magnets | Fermilab/ANL + vendor, or an international vendor; 144 large magnets in 2–3 years | Medium risk: a single qualified vendor can make one dipole per 2–3 weeks; need ≥ 2 vendors for schedule |

Shared constraints: the same grades of steel, copper and Inconel serve other accelerator projects at the same time (PIP-II, LBNF, ESS, FAIR); a lead of 6–12 months on copper tube and Inconel pipe should be built into the schedule. Tight tolerances (curved dipole of 3.2 m, ±0.2 mm gap, tooling for stacking) concentrate the risk in the magnet manufacturer, not in the materials.

## 4. Cost

Bottom-up model in `design.mjs` (USD, current year, **assumed unit prices**; see `PRICE`). Scope: magnets, power supplies, resonant circuit components, LCW and electrical distribution, beam pipe. **Excluded:** vacuum system, BPMs, RF, injection/extraction, collimators, tunnel civil work and decommissioning, controls, and R&D prototypes.

Unit prices used (low / base / high): NOES 2.2 / 3.0 / 4.5 USD/kg plus core fabrication 4 / 6.5 / 10 USD/kg; hollow Cu 14 / 19 / 28 USD/kg plus coil fabrication 18 / 28 / 45 USD/kg; pipe 350 / 600 / 1100 USD/m; capacitors 250 / 450 / 800 USD/kJ; chokes 300 / 550 / 1000 USD/kJ; converters 250 / 400 / 700 USD/kW; LCW 150 / 250 / 450 USD/kW; bus 450 / 700 / 1200 USD/m; tooling dipole 0.6 / 1.2 / 2.5 M, quad 0.3 / 0.6 / 1.2 M; magnetic measurement 3 / 6 / 12 k per magnet; packages 18 / 30 / 55 k each. Add-ons: installation 20 / 30 / 45 %, engineering 20 / 25 / 35 %, contingency 25 / 30 / 40 %. Stranded variant: conductor price × 4, coil fabrication × 1.5, eddy loss × 0.05.

| Item (USD M) | Solid low | base | high | Stranded low | base | high |
|---|---|---|---|---|---|---|
| Dipoles (48) | 2.74 | 4.49 | 7.69 | 5.75 | 8.75 | 14.13 |
| Quadrupoles (96) | 1.29 | 2.23 | 3.97 | 1.89 | 3.07 | 5.23 |
| Sextupole/corrector packages (92) | 1.81 | 3.06 | 5.66 | 1.81 | 3.06 | 5.66 |
| Beam pipe | 0.07 | 0.13 | 0.23 | 0.07 | 0.13 | 0.23 |
| Capacitors and chokes | 0.75 | 1.36 | 2.47 | 0.75 | 1.37 | 2.48 |
| Power converters | 1.58 | 2.58 | 4.57 | 1.08 | 1.78 | 3.17 |
| Cooling (LCW) | 0.52 | 0.87 | 1.57 | 0.31 | 0.51 | 0.92 |
| Bus and cable | 0.21 | 0.33 | 0.57 | 0.21 | 0.33 | 0.57 |
| **Hardware** | 8.98 | 15.06 | 26.74 | 11.87 | 18.98 | 32.38 |
| Installation | 1.80 | 4.52 | 12.03 | 2.37 | 5.70 | 14.57 |
| Engineering | 2.15 | 4.89 | 13.57 | 2.85 | 6.17 | 16.43 |
| Contingency | 3.23 | 7.34 | 20.94 | 4.27 | 9.25 | 25.35 |
| **Total** | **16.2** | **31.8** | **73.3** | **21.4** | **40.1** | **88.7** |
| Electricity per year (assumed rate and duty) | 1.4 | 1.9 | 2.9 | 0.8 | 1.1 | 1.7 |

Reading the table: the stranded conductor costs about 8 M more in capital (base) and saves about 0.8 M per year in electricity, so the break-even is about 10 years at these prices, and shorter if power is expensive or the operating cost includes cooling and converter capacity. Because the high column is driven by the same multipliers on everything, treat it as a scenario, not a statistical bound. The largest uncertainty is the learning in dipole tooling and measurements, not materials.

## 5. Utilities

### 5.1 Electrical

| Quantity | Solid | Stranded |
|---|---|---|
| Magnet losses (heat) | 3.68 MW | 2.14 MW |
| of which in tunnel (coils, cores, pipe, packages) | 2.60 MW | 1.27 MW |
| of which in the utility yard (chokes and capacitors, 1.08 MW solid) | 1.08 MW | 0.87 MW |
| Supply power, mains (converter efficiency 0.93, insertion supplies 44 kW) | **4.0 MW** | **2.3 MW** |
| RF (24 cavities) | not included | not included |
| Peak instantaneous power | oscillates: each resonant cell returns reactive power, grid sees losses only (the ripple is smoothed by the cell topology) | same |

Supply layout: 24 dipole cells, 11 + 11 quadrupole cells, one trim supply per insertion quad and per sextupole/corrector family. The DC bus runs along the tunnel (≈ 474 m × several circuits). The choke and capacitor banks (2.6 MJ) need a **yard or service-building space** (area not estimated here); the main resonant circuit should not be placed in the tunnel (heat, radiation and the 2.8 kV level).

### 5.2 Cooling water (LCW)

| Quantity | Solid | Stranded |
|---|---|---|
| Heat to water | 3.49 MW | ≈ 2.0 MW |
| Total flow (ΔT ≤ 20 K, v ≤ 3 m/s, ΔP ≤ 8 bar) | **33.9 L/s** | 17.0 L/s |
| Dipole circuits | 3 per magnet, 34 L/min each magnet | same |
| Quad circuits | 2 per magnet, 5.8 L/min | same |
| Supply | low-conductivity (≤ 10 µS/cm), filtered 50 µm, oxygen-controlled to prevent Cu corrosion; header ≥ 150 mm; one chiller plant in a surface building | |

The Booster's existing LCW system is not assumed to be reusable.

### 5.3 Tunnel

- **Heat to tunnel air:** 5 % of tunnel heat ≈ 130 kW (solid), 65 kW (stranded); needs ventilation/air handling (about 40 m³/s for a 3 K rise at 130 kW).
- **Cross-section (10 ft = 3.05 m tunnel):** the beam is 0.762 m from the inner wall. The widest magnet is the dipole at 0.677 m (stranded: 0.749 m). Outer edge of the dipole is 1.10 m from the wall (1.14 m stranded), leaving an aisle of **≈ 1.95 m** (1.91 m) between magnet and the opposite wall, before cable trays and water headers on the wall (≈ 0.3 m).
- **Longitudinal clearances** (lattice drift − coil protrusion): dipole to quad 0.42 m, quad to package 0.22 m, doublet 0.41 m. The 0.22 m between a quad and a package coil end is small; the package coils must not extend past its 0.30 m footprint. The 0.445 m cavity gap is unchanged.
- **Weight:** the heaviest component is the 4.4 t dipole; floor loading is not a concern in the existing tunnel, but handling needs a 5 t crane or a gantry per section.

## 6. Feasibility review (simulation results)

Simulations were done in MAD-X 5.09.01 (`feasibility.madx`, `feasibility.log`) and in Node scripts (`sim_resonant.mjs`, `cod.mjs`, `optics.mjs`).

### 6.1 Optics-driven aperture (`optics.mjs`)

Peak β in dipoles 18.6/19.2 m (D = 1.43 m), in QSI 22.1/11.1 m (D = 2.0 m); the 60 mm gap (25.8 mm half-aperture in y) and the 45 mm quad radius cover 2× the 95 % acceptance plus 5/4 mm closed-orbit residual and 0.45 % momentum offset, with the worst case at QSI (37.4 mm).

### 6.2 Tune and beta response to field errors (MAD-X, S1)

| Error | Result |
|---|---|
| All quads together, dG/G | Δ Q ≈ **11.7 per unit** (−0.58 for −5 %, +0.06 for +0.5 %). |
| QF family only (1 %) | ΔQx = ±0.158, ΔQy = ∓0.046 |
| QD family only (1 %) | ΔQx = ∓0.039, ΔQy = ±0.157 |
| Stability | The ring stays stable for ±5 % in all quads, but integer and half-integer resonance crossings (Q = 10, 9) occur at −3.5 % (peak β > 130 m). The tolerance for the lattice working point is therefore about ±1 %, and for tune control ≈ ±0.02 (≈ 0.17 %). |

### 6.3 Dipole b3 and chromaticity (S2)

A dipole b3 of 5 × 10⁻⁴ (at 25 mm) changes the chromaticities by +3.85 (x) / −4.07 (y). The sextupole families can compensate with a modest change of strength (b3 = 2.5 × 10⁻⁴ moves the chromaticity by about 2 units, against a natural value of about −12), but b3 changes with the ramp, so the chromaticity needs ramp-dependent trims. A saturation-free yoke (1.21 T, 0.5 % NI in iron) keeps b3 stable at high field.

### 6.4 Closed orbit and corrector strength (`cod.mjs`, S3)

MAD-X: moving one QD by 1 mm gives xco_max 1.06 mm, yco_max 2.15 mm (rms 0.56/1.17 mm); the Monte-Carlo model reproduces MAD-X within 1–1.5 %.

300 seeds, TF spread 1 × 10⁻³, roll 0.5 mrad, quad misalignment 0.3 mm, BPM offset 0.3 mm, 92 correctors/96 BPMs, regularised least squares (λ = 0.5):

| Plane | Uncorrected rms / max95 | Corrected rms / max95 | Kick rms / max95 / worst |
|---|---|---|---|
| x | 3.89 / 15.6 mm | 0.66 / 3.6 mm | 94 / 420 / 606 µrad |
| y | 3.04 / 13.3 mm | 0.28 / 2.2 mm | 54 / 249 / 308 µrad |

The assumed correctors of 0.6 mrad at 8 GeV are therefore sufficient and sit below 5 mm (x) / 4 mm (y). Reducing the dipole transfer-function spread to 5 × 10⁻⁴ cuts the 95 % kick to 221 µrad.

### 6.5 Resonant circuits and tracking (`sim_resonant.mjs`)

- The simulation reproduces the specified current waveforms: dipole 407–2474 A, QF 113–688 A. Choke currents are 924–1957 A (dipole) and 257–544 A (QF); capacitor peaks 2.95 kV and 1.02 kV (about 7 % above the phasor value for the dipole, so the 3 kV cell limit has almost no margin).
- Quality factors Q_eff ≈ 21 (dipole), 35 (quad), so the circuits are narrow: a capacitor drift of 1 % reduces the ac current by 5 % (dipole) and 12 % (quad) at fixed drive, and needs 4 % / 12 % more drive voltage with phase and amplitude regulation. Capacitor stability better than 0.5 % (temperature controlled) is required and each cell needs fast regulation of the drive.
- Tracking: the timing offset between the dipole and quad currents causes the error dG/G (worst at 25 % of the ramp, near injection):

| Timing error | max dG/G | Tune error (11.7 per unit) |
|---|---|---|
| 0.5 mrad (4 µs) | 0.05 % | 0.006 |
| 1 mrad (8 µs) | 0.10 % | 0.012 |
| 2 mrad (16 µs) | 0.21 % | 0.024 |
| 5 mrad (40 µs) | 0.51 % | 0.06 |
| 10 mrad (80 µs) | 1.02 % | 0.12 |

**Requirement:** timing match of ≤ 1–2 mrad (8–16 µs) between the dipole and quadrupole circuits, achieved by regulating phase and amplitude of each cell from the measured current, plus trim windings (≈ ±5 % of QF/QD) and a tune feedback. This is the key control requirement of the resonant scheme; resonant rings such as ISIS and the J-PARC RCS operate this way, but I did not extract their tracking accuracy from the wiki, so check it.

### 6.6 Other checks

- **Eddy loss in the beam pipe:** 82 W/m, 16 kW total (0.4 % of mains power); the pipe temperature rise is small with the 2 × 2 cooling of the magnets, but welded joints and the thin wall are the weak point.
- **Dipole at injection:** 0.2 T is only 16 % of peak. The remanence/coercivity effect of NOES is estimated at about 0.5 % of the 0.2 T field, with a static, reproducible part that is cancelled by the common dc bias and a part that differs between magnets (≤ 1 × 10⁻³ if the steel comes from one lot).
- **Transition:** γt = 12.0 so the beam stays below transition in the ramp (no tune crossing needed).
- **Saturation:** the iron takes 0.5 % of the ampere-turns at 1.21 T, so it adds < 0.3 % nonlinearity between ramp and quad tracking.

### 6.7 Risk register

| # | Risk | Likelihood / impact | Mitigation |
|---|---|---|---|
| 1 | Dipole–quad tracking error > 0.2 % (timing 16 µs) | Medium / high (tune error 0.02+, lost beam near integer/half-integer resonances) | Regulate each cell from I(t), tune feedback with ±5 % trim windings, measure transfer functions of all magnets in series |
| 2 | Dipole eddy loss 20 kW/magnet in the solid conductor | High / medium (power, cooling) | Stranded/transposed conductor (−1.65 MW mains) or a slotted conductor; decide after a short prototype |
| 3 | 2.8 kV dipole cell voltage, 4.3 MJ stored in the magnets, chokes and capacitors | Medium / high (insulation, safety) | Ground-referenced mid-point (±1.4 kV), grounding and dump design, standard 5 kV-class insulation tests |
| 4 | Capacitor drift and aging (±1 % detunes the cell) | Medium / medium | Temperature-controlled banks, per-cell regulation, bank monitoring |
| 5 | Remanence and coercivity at 0.2 T | Medium / medium | Single steel lot, anneal, sort magnets, field map at the injection field with the cycle |
| 6 | Quad–package spacing 0.22 m | Low / medium | Package coil ends inside its 0.30 m footprint (already specified) |
| 7 | Curved 3.2 m lamination stack and tolerances | Medium / medium | Chord-stacked or arc-segmented cores, fixture-based stacking, two vendors |
| 8 | Thin-wall Inconel pipe: welds, buckling, eddy heating | Medium / medium | Alumina segments with RF screen, reinforced bellows-free design, sample tests |
| 9 | Cost: high case is 2.3× base | Medium / medium | Replace assumed prices with quotes; the largest items are dipole manufacturing, converters and installation |
| 10 | Tunnel aisle at supports and utilities | Low / medium | Keep the dipole width ≤ 0.75 m, mount the water and bus runs on the outside wall |

### 6.8 Verdict

On this level of design the magnet system is **technically feasible** without saturation, with a 1.21 T dipole, a 20 Hz resonant system and conventional materials. The binding items are not materials or aperture, but (a) the power system's control of the field ratio, (b) the choice of conductor, which changes mains power by 1.7 MW and capital cost by ≈ 8 M, and (c) the unquoted price assumptions. The next steps, in order: obtain vendor quotes for NOES, hollow copper and Inconel tubing; build a short dipole prototype (0.5 m) with solid and stranded conductor to measure the eddy loss; build a two-cell resonant test with a dipole and a quad prototype to measure tracking; check the chromaticity ramp with b3 measured on the prototype.

## 7. File index

| File | Content |
|---|---|
| `magnet_design/design.mjs` | Magnet, circuit, cooling and cost model (`VARIANT=stranded` for the stranded variant) |
| `magnet_design/optics.mjs` | Peak β and dispersion per magnet class from the TFS table |
| `magnet_design/feasibility.madx`, `feasibility.log` | MAD-X studies S1–S3 |
| `magnet_design/sim_resonant.mjs` | Resonant-cell and tracking simulation |
| `magnet_design/cod.mjs` | Closed-orbit Monte Carlo and corrector sizing |
| `magnet_design/report_*.txt`, `*.json` | Generated outputs |
