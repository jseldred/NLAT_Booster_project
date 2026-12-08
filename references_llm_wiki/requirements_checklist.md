---
topic: requirements_checklist
scope: Entry page for the design agent. The task and the 10 requirements of master_prompt.txt, a map of the wiki, the kinematics of the 0.8 to 8 GeV, 474.2 m ring, for each requirement the check a design must pass and what the references support, the conflicts and owner decisions, a check of the ring-shape geometry, and a starting order for the design.
sources: [protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, booster_1973/01_p001-053, booster_1973/02_p054-097, booster_1973/03_p098-122, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, bar_rf_booster_tunnel, booster_simplified_madx, chou_rcs, nagaitsev_lebdev_rcs, eldred_valishev_rcs, padidar_lattice_optimization, tang_ring_design, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, teng_transition_design, gupta_transition_design, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/12_ch10a_parameter_list]
updated: 2026-12-08
---

# Requirements checklist (entry page)

## What this page covers

Read this page first. It says what the task is, which topic page to open for each question, the kinematics of the target ring (computed here), and, for each of the 10 requirements of `master_prompt.txt`, the check a lattice must pass, the numbers the references support, where the references disagree with the master prompt or with each other, and what they do not cover. Section 4 lists the decisions that only the project owner can make. Section 5 checks the ring-shape geometry of `booster_tunnel_and_footprint.md`. Section 6 gives an order in which to fix the design choices.

This page does not replace the topic pages. Each number here carries its origin as the topic pages give it (`[<source slug> p. N]`, N the PDF page), followed where useful by the topic page that holds the full treatment, in backticks.

## Conventions and notation

- Energies are kinetic: "0.8 to 8 GeV" means kinetic energy $T$. $E = T + m_p$, $\gamma = E/m_p$, $p = \sqrt{E^2 - m_p^2}$, $\beta = p/E$.
- Proton mass in the arithmetic of this page: $m_p = 0.93827208816$ GeV (CODATA 2018). Other topic pages use 0.938272 or 0.93827 GeV; the difference changes no number below in the shown digits.
- Rigidity $B\rho\,[\mathrm{T\,m}] = p\,[\mathrm{GeV}/c]/0.299792458$.
- Momentum compaction $\alpha_c = (\Delta C/C)/(\Delta p/p) = \frac{1}{C}\oint D/\rho\,ds$; $\gamma_t = 1/\sqrt{\alpha_c}$; $\alpha_c < 0$ means imaginary $\gamma_t$. Slip factor $\eta = \alpha_c - 1/\gamma^2$, negative below transition (`transition_energy_and_momentum_compaction.md` lists the source conventions). MAD-X uses the opposite sign, $\eta = 1/\gamma^2 - 1/\gamma_t^2$, positive below transition [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60], and its dispersion DX is a derivative with respect to $p_t$: the usual dispersion is $\beta_0\,$DX ($\beta_0$ = 0.842 at 0.8 GeV, 0.994 at 8 GeV); `madx_reference.md`.
- Synchronous phase in the sine convention: energy gain per turn $= eV\sin\phi_s$, $0 < \phi_s < 90°$ below transition.
- Transverse emittance: normalized, 95 %, mm mrad, unless stated.
- R1 to R10 are the requirements of `master_prompt.txt` in their order.
- Lines that start with `Note (not in source):` are my arithmetic or my reading; no reference states them. Values read from figures keep the mark "(read from figure, approx.)".

## Short answers for the designer

1. No reference ring meets all 10 requirements. Proton Driver II (PD2: 474.2 m, 0.6 to 8 GeV, 15 Hz, $\gamma_t = 13.76$) is closest, but uses 1.5 T dipoles, has no 8 m drift (7.03 to 7.14 m) and is a racetrack in a new tunnel [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25, 27]; `reference_lattices.md`.
2. $B\rho$ = 4.881 to 29.650 T m; at 1.4 T the dipoles total at least 133.07 m (28.1 % of the ring); a 20 Hz sine ramp needs 738 keV per turn; $h = 84$ sweeps 44.705 to 52.812 MHz (Section 2).
3. No transition crossing: $\alpha_c < 0.011019$ ($\gamma_t > 9.526$) over the momentum acceptance, or $\alpha_c \le 0$. Padidar imposes $\gamma_t \ge 13.5$ [padidar_lattice_optimization p. 3]; PD2 reached 13.76 [protondriver2_2002/01_ch01-03_layout_optics p. 29].
4. The mean radius is fixed (75.471 m), so the new orbit differs from the present one only in shape. About 24 equal bending sections with straights up to 12 to 15 m stay within about $\pm$0.3 m of the present orbit; racetracks and triangles do not fit (Section 5).
5. Spacing default (PD2): 0.47 m quad to quad, 0.85 m quad to dipole, between magnetic lengths [protondriver2_2002/01_ch01-03_layout_optics p. 24]; floor 0.2 m [padidar_lattice_optimization p. 4].
6. RF: 1.04 MV at $\phi_s = 45°$, 1.2 MV at 38°; PIP-II uses 1.2 MV from 22 cavities of 2.35 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 64; bar_rf_booster_tunnel p. 5], all in dispersion-free straights.
7. Injection: the PIP-II 0.8 GeV insert with dose margin and ancillary items needs about 8.2 m, so 8 m is a minimum [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179].
8. Peak beta: 33.7 m in the present Booster; 15 to 20 m in transition-free 8 GeV designs (R10 table).
9. Tunnel: 10 ft in the master prompt and two old sources, 12 ft clear in the BAR civil drawings [bar_rf_booster_tunnel p. 9]. Design to 10 ft.
10. MAD-X: no lattice file in the references; the MAD-X User's Guide (v5.08.01) and the MAD-X Primer are in the wiki (`madx_reference.md`). The repository script cannot run alone. The repository has MAD-X binaries for macOS, Linux and Windows; none has been run yet. Run the benchmarks of `lattice_optimization_and_madx_validation.md` first.

## 1. The task and the map of the wiki

### 1.1 The task

`master_prompt.txt`, quoted exactly (spelling as in the file):

```
The goal is to make a self-consistent replacement scenario for the Fermilab Booster, using the existing Booster tunnel footprint will all new components.

Generate a MADX lattice, and run it to verify it meets basic requirements.

It should meet the following requirements.
1) The ring circumference should be 474.2m
2) The dipole and quadrupole magnetic fields should be realistic for conventional magnets, with peak dipole field less than 1.4 T.
3) It should a stable TWISS solution in MAD-X.
4) There should have reasonable minimum spacing between components, to allow for flanges etc.
5) It should transport protons from 0.8 GeV to 8 GeV.
6) It should not cross transition-energy.
7) It should adequate real-estate for RF to reach a ramp rate of at least 20 Hz.
8) It should contain at least one straight section for injection of at least 8m.
9) The machine should fit within the 10' wide Booster tunnel, and the installed components should leave aisle space to bring in/out components.
10) All else being equal, it should minimize the peak beta functions.
```

The deliverable is a MAD-X lattice that has been run. The master prompt sets no beam intensity, emittance or repetition rate beyond "at least 20 Hz"; the PIP-II Booster specification (6.5e12 protons per pulse at 20 Hz, 16 mm mrad, 0.1 eV s) is the natural default [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].

### 1.2 Map of the wiki

Topic pages (one concept each, self-contained). Open the page named for the question you have:

| page | open it when you need |
|---|---|
| `booster_tunnel_and_footprint.md` | tunnel width and height, beam position in the tunnel, aisle, magnet widths against the tunnel, how far a new orbit can depart from the present one (R1 geometry, R9) |
| `existing_booster_lattice_and_magnets.md` | the present 24-period lattice element by element, its optics (benchmark), magnets, apertures, resonant power supply, the MAD-X driver script |
| `existing_booster_rf_injection_extraction.md` | what sits in each present straight, present RF, injection and extraction hardware, fixed tie points (Long 11 injection, Long 3 extraction), PIP-II changes |
| `transition_energy_and_momentum_compaction.md` | definitions of $\alpha_c$, $\gamma_t$, $\eta$, what transition crossing costs, the numerical no-crossing condition and margin (R6) |
| `transition_free_lattices.md` | how to build a lattice that never crosses transition: missing-dipole modules, imaginary $\gamma_t$, Teng, Gupta, Trbojevic; cost in beta and dispersion (R6) |
| `reference_lattices.md` | element-by-element lattices to copy or scale: PD2, Chou, Nagaitsev-Lebedev, Eldred-Valishev, Eldred-Padidar, J-PARC RCS and main ring; where each fails the requirements |
| `lattice_design_principles.md` | cell types and thin-lens formulas, phase advance, dispersion suppression, tunes, chromaticity, dynamic aperture, how to keep peak beta small (R3, R10) |
| `magnets_rapid_cycling.md` | dipole field limits, bend length, quadrupole gradients and pole-tip fields, dB/dt at 20 Hz, laminations, resonant supplies (R2, magnet side of R7) |
| `vacuum_chambers_and_component_spacing.md` | spacing rules between magnets, coil overhang, lengths of bellows, BPMs, valves, pumps; chamber options at 20 Hz (R4) |
| `rf_acceleration_and_ramp.md` | RF voltage for the ramp, synchronous phase, bucket area, cavity types and lengths, RF straight length (R7) |
| `injection_straight_and_h_minus_injection.md` | the PIP-II beam, H- stripping, Lorentz-stripping field limits, foil, painting, injection layouts and length budget (R8) |
| `extraction_and_downstream_requirements.md` | kicker and septum, extraction straights and phase advance, beam gap, Recycler and Main Injector interface ($h = 84$, $C_{MI}/7$) |
| `collimation_and_beam_loss.md` | loss limits, two-stage collimation, phase advances, space and shielding |
| `space_charge_apertures_and_beam_parameters.md` | tune shift, emittances, aperture formulas and worked examples, why peak beta matters (R5, R10) |
| `instabilities_and_impedance.md` | impedance, thresholds, how they depend on $|\eta|$ and beta, chamber choice, dampers |
| `lattice_optimization_and_madx_validation.md` | how to write the design as an optimization (Padidar), the repository MAD-X script and its errors, benchmark cases with known answers (R3, R10) |
| `machine_parameter_survey.md` | side-by-side parameter tables of every machine in the references |
| `madx_reference.md` | how to write, run and read MAD-X input for this ring: BEAM for protons, elements, sequences, TWISS and SUMM, PT versus $\delta_p$ conventions, MATCH, SURVEY, APERTURE, errors, pitfalls (R1, R3, R6, R9, R10) |

Other files:

- `coverage.md`: which pages of the original documents were read, shortened or left out, and how to look up a missing number in a few pages of an original.
- `sources/`: one extraction page per reference, with PDF page numbers. Use it to trace a single number, not for general reading.
- `index.md`: list of topic and source pages; `log.md`: ingest record.

## 2. Kinematics of the target ring

Note (not in source): all numbers in this section are my arithmetic (Python, $m_p = 0.93827208816$ GeV, $c = 299792458$ m/s, $C = 474.2$ m, $h = 84$).

### 2.1 Momentum, beta, gamma, rigidity

| quantity | 0.8 GeV | 8 GeV | arithmetic |
|---|---|---|---|
| $E$ (GeV) | 1.738272 | 8.938272 | $T + m_p$ |
| $\gamma$ | 1.852631 | 9.526311 | $E/m_p$ |
| $p$ (GeV/c) | 1.463296 | 8.888889 | $\sqrt{1.738272^2 - 0.938272^2}$; $\sqrt{8.938272^2 - 0.938272^2}$ |
| $\beta$ | 0.841811 | 0.994475 | $p/E$ |
| $\beta\gamma$ | 1.55956 | 9.47368 | |
| $B\rho$ (T m) | 4.8810 | 29.6501 | $p/0.299792458$ |
| $1/\gamma^2$ | 0.29135 | 0.011019 | |

Ratio of rigidities 29.6501/4.8810 = 6.0746. Geometric emittance shrinks by the same ratio of $\beta\gamma$ (9.47368/1.55956 = 6.075) from injection to extraction.

### 2.2 Revolution and RF frequency, radius

| quantity | 0.8 GeV | 8 GeV | arithmetic |
|---|---|---|---|
| revolution period | 1.8790 µs | 1.5905 µs | $C/(\beta c)$ = 474.2/(0.841811 x 299792458); 474.2/(0.994475 x 299792458) |
| revolution frequency | 532.198 kHz | 628.714 kHz | |
| RF frequency, $h = 84$ | 44.7047 MHz | 52.8120 MHz | $84 f_{rev}$; ratio 1.1814 |
| bunch spacing | 22.37 ns | 18.94 ns | $1/f_{RF}$ |

- Mean radius $R = 474.2/(2\pi) = 75.4713$ m.
- $C_{MI}/7 = 3319.419/7 = 474.203$ m, and $84 f_{rev}$ at 8 GeV equals the Main Injector 52.81 MHz ($h_{MI} = 588 = 7\times84$) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159]; `extraction_and_downstream_requirements.md`. A 1 mm change of the orbit length moves the RF frequency at 8 GeV by $84\times628.714\ \mathrm{kHz}\times10^{-3}/474.2 = 111$ Hz.
- A 0.55 ms PIP-II injection pulse is $0.55\ \mathrm{ms}\times532.198\ \mathrm{kHz} = 292.7$ turns. The 25 ms rise of a 20 Hz sine is about 15,150 turns (integral of $f_{rev}(t)$).

### 2.3 Dipole length and bending radius

$\rho = B\rho/B$ at 8 GeV; the total dipole length is $2\pi\rho$ (the full $2\pi$ of bending at field $B$). Injection field $B_{inj} = B/6.0746$. Peak dB/dt for a biased sine $B(t) = B_{dc} - B_{ac}\cos 2\pi ft$ at $f = 20$ Hz: $2\pi f B_{ac} = \pi f (B - B_{inj})$.

| peak dipole field | $\rho$ (m) | total dipole length (m) | fraction of 474.2 m | $B_{inj}$ (T) | peak dB/dt at 20 Hz (T/s) |
|---|---|---|---|---|---|
| 1.0 T | 29.650 | 186.30 | 39.3 % | 0.1646 | 52.5 |
| 1.1 T | 26.955 | 169.36 | 35.7 % | 0.1811 | 57.7 |
| 1.2 T | 24.708 | 155.25 | 32.7 % | 0.1975 | 63.0 |
| 1.3 T | 22.808 | 143.31 | 30.2 % | 0.2140 | 68.2 |
| 1.4 T | 21.179 | 133.07 | 28.1 % | 0.2305 | 73.5 |
| 1.5 T (PD2, Chou) | 19.767 | 124.20 | 26.2 % | 0.2469 | 78.7 |

Example of the arithmetic at 1.4 T: $\rho = 29.6501/1.4 = 21.179$ m; $2\pi\times21.179 = 133.07$ m; $\pi\times20\times(1.4 - 0.2305) = 73.5$ T/s.

These are minimum lengths: requirement 2 says "less than 1.4 T", so a design at exactly 133.07 m sits on the limit. Per period of a 24-period ring the minimum is 133.07/24 = 5.545 m of dipole at 1.4 T (6.47 m at 1.2 T).

### 2.4 Condition for no transition crossing

- $\gamma$ runs from 1.8526 to 9.5263. A real $\gamma_t$ above 9.5263 is above the whole range: $\alpha_c < 1/9.5263^2 = 0.011019$. Or $\alpha_c \le 0$ (imaginary or infinite $\gamma_t$): $\eta < 0$ at all energies.
- With dipoles of equal radius, $\alpha_c = \langle D\rangle_{dip}/R$ (bend-angle-weighted mean dispersion in the dipoles over $R$): $\langle D\rangle_{dip} < 75.471\times0.011019 = 0.832$ m for no crossing, $< 75.471/13.8^2 = 0.396$ m for $\gamma_t = 13.8$.
- Slip factor $\eta = 1/\gamma_t^2 - 1/\gamma^2$:

| lattice | $\eta$ at 0.8 GeV | $\eta$ at 8 GeV |
|---|---|---|
| $\gamma_t = 10$ | -0.2814 | -0.00102 |
| $\gamma_t = 12$ | -0.2844 | -0.00407 |
| $\gamma_t = 13.8$ (PD2) | -0.2861 | -0.00577 |
| $\gamma_t = 18.6$ (Chou) | -0.2885 | -0.00813 |
| $\alpha_c = 0$ | -0.2914 | -0.01102 |

### 2.5 Energy gain per turn and RF voltage at 20 Hz

The energy gain per turn equals $C\,dp/dt$ (with $p$ in eV/c, divided by $c$), independent of the lattice [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156; tang_ring_design p. 6]; `rf_acceleration_and_ramp.md`. For a sine ramp in momentum, $p(t) = \bar p - (\Delta p/2)\cos 2\pi ft$, the peak $dp/dt$ is $\pi f\,\Delta p$ at mid-ramp:

$\Delta p = 8.888889 - 1.463296 = 7.425593$ GeV/c; peak gain $= 474.2 \times \pi \times 20 \times 7.425593\times10^9 / 299792458 = 738.0$ keV per turn.

- Per Hz of repetition rate: 36.9 keV (15 Hz: 553.5; 25 Hz: 922.5; 30 Hz: 1107 keV).
- RF voltage $V = 738.0\ \mathrm{kV}/\sin\phi_s$: 0.738 MV (90°), 0.852 MV (60°), 1.044 MV (45°), 1.199 MV (38°), 1.476 MV (30°).
- Rise time 1/(2 x 20 Hz) = 25 ms. Largest $df_{RF}/dt$ = 1087 MHz/s, 3.6 ms after injection.
- Peak beam power for 6.5e12 protons: $6.5\times10^{12}\times e\times622.07\ \mathrm{kHz}\times738.0\ \mathrm{kV} = 0.478$ MW (revolution frequency at mid-ramp, $p$ = 5.176 GeV/c).

### 2.6 Comparison with the topic pages

The kinematic numbers that the topic pages print ($B\rho$, $\gamma$, $f_{rev}$, $f_{RF}$, dipole lengths at 1.0 to 1.4 T, 738 keV/turn, also printed by PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73], RF voltages, dB/dt, df/dt, the $\eta$ tables, 56.8 ns for 3 buckets, 111 Hz per mm) agree with the values above to the digits printed. Small differences:

- `lattice_design_principles.md`: rigidity ratio 6.08; it is 6.075 (rounding).
- `injection_straight_and_h_minus_injection.md`: 532.1 kHz and 292.6 turns at injection; I get 532.2 kHz and 292.7 turns (0.02 %, truncation).
- `existing_booster_rf_injection_extraction.md` quotes PIP-II "about turn 7300 of 15,500" [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65, 72]; a pure 20 Hz sine gives about 15,150 turns in the 25 ms rise (2 % fewer). The source does not say how it counted.
- PD2 prints $B\rho$ = 29.7 T m [protondriver2_2002/01_ch01-03_layout_optics p. 19] against 29.650 T m (a source rounding, flagged in `lattice_optimization_and_madx_validation.md`).

No kinematic number in a topic page is contradicted.

## 3. Requirement by requirement

Each entry: the check a lattice can be tested against; what the references support; disagreements and gaps; which requirements pull against it; the topic page to open.

### R1. Circumference 474.2 m

- **Check.** Sequence length 474.2 m. The present ring is $24\times19.75845 = 474.203$ m [booster_1973/01_p001-053 p. 14], equal to $C_{MI}/7$. No reference gives a tolerance; Note (not in source): 1 mm of orbit length is 111 Hz at 52.81 MHz (Section 2.2), so match to well below 1 mm.
- **References.** The number is set by the downstream machines: $h = 84$, $h_{MI} = 588 = 7\times84$, bucket-to-bucket transfer [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159; booster_rookie_book/01_p001-046 p. 3, 26]. Only the present Booster and PD2 have this circumference; PD2 found it "severely limits the amount of space available for utility hardware" [protondriver2_2002/01_ch01-03_layout_optics p. 22]. The mean radius is fixed (75.471 m); an outward shift $d$ of the whole orbit adds $2\pi d$ of length, so the new orbit can differ from the present one only in shape (Note on `booster_tunnel_and_footprint.md`). The Rookie Book "2π x 74.47 m" is a misprint of 75.47 m [booster_rookie_book/01_p001-046 p. 3].
- **Pulls against.** R7, R8, extraction and collimation need free length; R9 forbids concentrating it in a few long straights.
- **Open.** `booster_tunnel_and_footprint.md`, `extraction_and_downstream_requirements.md`, `reference_lattices.md`.

### R2. Realistic dipoles and quadrupoles, peak dipole field below 1.4 T

- **Check.** Every dipole: $B = B\rho\,\theta/L < 1.4$ T at $B\rho = 29.650$ T m, i.e. $\rho > 21.18$ m and total dipole length above 133.07 m. Quadrupoles within the rapid-cycling values below.
- **Dipole field limits in the references:** about 1 T for linear inductance [tang_ring_design p. 19]; 1.1 T built at 25 Hz with inductance non-linearity below 1 % (J-PARC RCS) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428-431]; about 1.2 T and 50 T/s "typical" [wei_ring_design/01_p001-028 p. 21]; 1.4 T as an optimization bound "comparable to Main Injector dipoles" [padidar_lattice_optimization p. 4] and as "saturation of the ferrite dipole magnets" [eldred_valishev_rcs p. 11]; 1.49 to 1.5 T at 15 Hz in PD2, called "aggressive" [protondriver2_2002/03_ch05_technical_systems p. 63], and 1.5 T in Chou [chou_rcs p. 2]; up to 1.5 T at up to 50 Hz with stranded coils as the frontier [wei_ring_design/02_p026-050 p. 42].
- **Data near 1.4 T.** The J-PARC 210 mm gap dipole inductance falls to $L/L_0$ = 0.861 at 1.4 T (0.994 at 1.1 T) (read from figure, approx.) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 430]. PD2 dipoles and quadrupoles on one bus at 1.5 T lose about 2 % of $G/B$ tracking at 8 GeV, corrected by an active quadrupole system [protondriver2_2002/03_ch05_technical_systems p. 63, 72].
- **Quadrupoles.** PD2 limit 10 T/m [protondriver2_2002/01_ch01-03_layout_optics p. 24]; pole tip 0.84 T in PD2, where the pole edges reach about 1.5 T [protondriver2_2002/03_ch05_technical_systems p. 70]; J-PARC RCS 0.48 to 0.74 T [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428]; Nagaitsev-Lebedev 17.4 T/m at 25 mm radius [nagaitsev_lebdev_rcs p. 29]; iron below 1.6 T [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429]. Padidar's $|K_1| \le 1.2$ m$^{-2}$ (35.6 T/m) is a slow-cycling number [padidar_lattice_optimization p. 4].
- **Disagreements and gaps.** 1.4 T lies between the conservative (1.0 to 1.2 T) and aggressive (1.5 T) values. Wei gives J-PARC RCS dipoles at 1.4 T [wei_ring_design/01_p001-028 p. 20], the TDR 1.1 T [jparc_tdr/12_ch10a_parameter_list p. 742]. No measured data for a 1.4 T, 20 Hz dipole with a 50 to 100 mm gap; not stated whether the limit applies to septa.
- **Pulls against.** R7: a pure 20 Hz sine to 1.4 T has 73.5 T/s, above Wei's 50 T/s (J-PARC runs 65 T/s at 25 Hz, `magnets_rapid_cycling.md` Section 9). Dropping to 1.2 to 1.3 T costs 10 to 22 m of straight (Section 2.3). R10 pulls the same way as R2: smaller beta, smaller gap and magnet [eldred_valishev_rcs p. 15-16].
- **Open.** `magnets_rapid_cycling.md`.

### R3. Stable TWISS solution in MAD-X

- **Check.** Periodic `twiss` without initial conditions converges in both planes ($|\cos\mu| < 1$, Padidar's stability constraint [padidar_lattice_optimization p. 8-9]), also at $\Delta p/p = \pm1$ % (momentum acceptance of PD2 and J-PARC [protondriver2_2002/01_ch01-03_layout_optics p. 19; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]); tunes clear of integer, half-integer and low-order structure resonances.
- **References.**
  - Start from a stable layout: 0 of 67,810 random layouts meeting the linear constraints were feasible, about 90 % had no periodic solution [padidar_lattice_optimization p. 10].
  - Model dipole edge focusing: the present Booster period gives $Q_x = 6.6998$, $Q_y = 6.8000$, $\gamma_t = 5.4458$ with edges [booster_1973/01_p001-053 p. 14], and 6.939, 6.665, 5.61 without (own check on `lattice_optimization_and_madx_validation.md`). Avoid a module phase advance of $\pi$ in a plane with edge focusing (PD2 (96°, 60°) failed) [protondriver2_2002/01_ch01-03_layout_optics p. 40-41].
  - MAD-X `DX` is per $p_t$; $D = \beta\,$`DX` (16 % at 0.8 GeV) (note on the source page) [booster_simplified_madx l. 14-16].
  - Working point: keep the space-charge footprint (0.17 to 0.2 at PIP-II intensity) clear of structure resonances, split tunes by about half a unit [wei_ring_design/01_p001-028 p. 8-9; tang_ring_design p. 7-9]; the present Booster avoids 6.5, 6.667 and $\nu_x + \nu_y = 13$ [booster_1973/02_p054-097 p. 55-56; booster_rookie_book/02_p047-086 p. 52]. Below transition, natural negative chromaticity is acceptable [wei_ring_design/02_p026-050 p. 26; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233].
- **Gaps.** No MAD-X syntax in any reference; the repository script has no lattice and has syntax errors (`tab;e(`, `k11dl`, an uncommented line of `*`, undefined `x0` etc.) [booster_simplified_madx l. 19, 28, 46, 74, 76, 135-152]. How MAD-X prints $\gamma_t$ for $\alpha_c < 0$ is not stated.
- **Open.** `lattice_optimization_and_madx_validation.md`, `lattice_design_principles.md`, `existing_booster_lattice_and_magnets.md`.

### R4. Reasonable minimum spacing between components

- **Check.** Every gap between consecutive magnetic lengths at or above a chosen minimum, with room in the drifts for BPMs, correctors, pumps, bellows, valves. Note (not in source): as default use the PD2 rule, the only one stated for a 474.2 m transition-free ring: at least 0.47 m between doublet quadrupoles and 0.85 m between quadrupole and dipole, between magnetic lengths, for "fabrication of magnet ends and bellows" [protondriver2_2002/01_ch01-03_layout_optics p. 24, 26]; never below 0.2 m.
- **References** (`vacuum_chambers_and_component_spacing.md`): absolute floor 0.2 m "for copper coil winding and vacuum flanges", 0.1 m counted infeasible [padidar_lattice_optimization p. 4, 8, 10]; quad to quad 0.50 m (Chou) [chou_rcs p. 2]; quad to dipole 0.70 m with bellows and pump cross (Nagaitsev-Lebedev) [nagaitsev_lebdev_rcs p. 5, 8], 1.175 m (Chou); quad 0.20 m corrector 0.30 m dipole [nagaitsev_lebdev_rcs p. 5]; with BPM, corrector and pump about 1.2 m free quad to quad and 1.1 to 1.8 m quad to dipole (J-PARC RCS) [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605]; iron to iron at least the pole-opening diameter [wei_ring_design/01_p001-028 p. 22]. Component lengths: bellows 0.14 to 0.20 m, BPM 0.15 to 0.38 m, gate valve 0.45 to 0.505 m, ion pump with bellows 0.2 to 0.45 m, corrector 0.1 to 0.2 m (0.6 m for the nested Booster package). Physical length exceeds magnetic length by 0.05 to 0.30 m per end.
- **Disagreements and gaps.** 0.2 m against 0.47/0.85 m against 1.1 to 1.8 m: the difference is what the drift holds. No flange dimensions for any RCS, no magnet-to-cavity rule, no RCS quadrupole coil-end length.
- **Pulls against.** R1, R7, R8. Note (from `vacuum_chambers_and_component_spacing.md`): a 24-cell doublet ring with two dipoles per cell has at least 24 x 0.47 + 96 x 0.85 = 92.9 m of minimum gaps (20 % of the ring). PD2 kept 222.7 m (47 %) free [protondriver2_2002/01_ch01-03_layout_optics p. 27].
- **Open.** `vacuum_chambers_and_component_spacing.md`.

### R5. Protons from 0.8 GeV to 8 GeV

- **Check.** Fields at 8 GeV (29.650 T m); apertures at 0.8 GeV, where the geometric emittance is 6.075 times larger; RF 44.705 to 52.812 MHz at $h = 84$.
- **References.** Injected beam: 0.8 GeV H-, 2 mA average, 0.55 ms at 20 Hz, 6.7e12 per pulse [pip2_cdr/01_ch1-2.1_goals_linac p. 6, 7, 10]. PIP-II Booster output: 6.5e12 at 20 Hz, 16 mm mrad (95 %), 0.1 eV s (97 %), Laslett 0.17 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; envelopes drawn for 25 mm mrad (`injection_straight_and_h_minus_injection.md`). Half-aperture (PD2): $A = \sqrt{3\varepsilon_N\beta_{max}/(\beta\gamma)} + D_{max}\Delta p/p + \mathrm{c.o.d.}$, orbit allowance 10 mm [protondriver2_2002/01_ch01-03_layout_optics p. 18]; at 0.8 GeV, 16 mm mrad, $\beta$ = 20 m, $D$ = 2.5 m: 40 mm at $\Delta p/p = 2.2\times10^{-3}$, 60 mm at 1 % (`space_charge_apertures_and_beam_parameters.md`). J-PARC chain: collimator 1.5 x painted, physical 1.5 x collimator [jparc_tdr/01_ch1_overview_and_contents p. 48]. Extraction: the Main Injector accepts up to about 18 mm mrad [eldred_valishev_rcs p. 14], PIP-II requires 20 mm mrad [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; 8 GeV is fixed by the Recycler [nagaitsev_lebdev_rcs p. 23].
- **Disagreements and gaps.** No 8 GeV reference ring injects at 0.8 GeV (PD2 0.6, Eldred-Valishev 1, Chou and Nagaitsev-Lebedev 2 GeV). Emittance and bunching-factor conventions differ between sources (`space_charge_apertures_and_beam_parameters.md`). No space-charge or dynamic-aperture study of a transition-free 474.2 m lattice at 0.8 GeV.
- **Pulls against.** R9 and R10 (aperture at 0.8 GeV sets gap and magnet width).
- **Open.** `space_charge_apertures_and_beam_parameters.md`, `injection_straight_and_h_minus_injection.md`, `extraction_and_downstream_requirements.md`.

### R6. No transition crossing

- **Check.** $\alpha_c < 0.011019$ ($\gamma_t > 9.526$) at every momentum in the acceptance, or $\alpha_c \le 0$. Compute $\alpha_c$ also at $\Delta p/p = \pm1$ %: PD2 $\gamma_t$ moves from about 13.64 to 14.42 over $\pm2$ % (read from figure, approx.) [protondriver2_2002/01_ch01-03_layout_optics p. 30]; Chou $\Delta\gamma_t < 0.4$ at $\pm1$ % [chou_rcs p. 2].
- **Margin.** PD2 required $\gamma_t > 9.5$ and reached 13.76 (13.82 in Ch. 4) [protondriver2_2002/01_ch01-03_layout_optics p. 23, 29; protondriver2_2002/02_ch04_beam_dynamics p. 48]; Padidar imposes $\alpha_c \le 5.5\times10^{-3}$ "to avoid a loss of longitudinal focusing" [padidar_lattice_optimization p. 3]; Nagaitsev-Lebedev 15.17 [nagaitsev_lebdev_rcs p. 3]; Chou 18.6 [chou_rcs p. 2]. No source derives a minimum. Note (from `transition_energy_and_momentum_compaction.md`): $\gamma_t$ just above 9.53 leaves $|\eta| \approx 0.001$ at 8 GeV, with low synchrotron frequency and low thresholds (PD2's 50 Ω Keil-Schnell limit scales to about 9 Ω at $\gamma_t = 10$).
- **References.** In a regular FODO ring $\gamma_t \approx \nu_x$ [gupta_transition_design p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232]; the present Booster ($\nu_x = 6.7$, $\gamma_t = 5.446$ [booster_1973/01_p001-053 p. 10-11, 14]) cannot be rescaled. Route (a), high real $\gamma_t$ with achromatic missing-dipole modules and $D = 0$ straights: PD2 13.76, Chou 18.6, peak beta 16 to 20 m, peak $D$ 2.4 to 2.5 m [protondriver2_2002/01_ch01-03_layout_optics p. 25-29; chou_rcs p. 1-2]. Route (b), imaginary $\gamma_t$: the only 474 m attempt (PD2 "IG", $\alpha_c = -0.006$) was rejected for $\beta_{max}$ = 41.4/36.1 m and $|D|$ up to 3.8 m [protondriver2_2002/01_ch01-03_layout_optics p. 40, 42]. Large arc betas pull $\gamma_t$ into the energy range for any cell type [nagaitsev_lebdev_rcs p. 3].
- **Disagreements and gaps.** Tang recommends imaginary $\gamma_t$ above about 5 GeV [tang_ring_design p. 6]; every 8 GeV design uses real $\gamma_t$. Present Booster $\gamma_t$ printed as 5.446, 5.45, 5.47, 5.4783. No documented imaginary-$\gamma_t$ lattice at 474 m with peak beta near 20 m.
- **Pulls against.** R10 (missing dipoles and imaginary $\gamma_t$ raise beta and dispersion; PD2 missing-magnet variant 19.2/20.7 m in the table, 26/30 m in the text [protondriver2_2002/01_ch01-03_layout_optics p. 40, 42]); R9 (peak $D$ adds $D\,\Delta p/p$ to the aperture, 25 mm at 2.5 m and 1 %); R2 (the 133 m of bend goes into fewer cells).
- **Open.** `transition_energy_and_momentum_compaction.md`, `transition_free_lattices.md`, `reference_lattices.md`.

### R7. RF real estate for a ramp rate of at least 20 Hz

- **Check.** Dispersion-free drift length that holds cavities for $V \ge 738\ \mathrm{kV}/\sin\phi_s$ with $\phi_s$ up to about 45° [tang_ring_design p. 16] (J-PARC RCS 44.4° [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157], PD2 38° [protondriver2_2002/02_ch04_beam_dynamics p. 52]): 1.04 to 1.20 MV. "Dispersion-free": $|D| \le 10^{-3}$ m in Padidar [padidar_lattice_optimization p. 9].
- **References** (`rf_acceleration_and_ramp.md`). PIP-II Booster: 1.2 MV from 22 cavities [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 64], used mainly for transition crossing [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73]; Eldred-Valishev: at least 1.2 MV at 20 Hz, up to 2 MV with beam loading [eldred_valishev_rcs p. 17]; spares: nominal voltage with 2 of 16 cavities off [nagaitsev_lebdev_rcs p. 12]. Booster ferrite cavity 2.35 m flange to flange, about 54.5 kV, 22 cavities = 51.7 m [bar_rf_booster_tunnel p. 5, 16], 2 per 5.68 m straight today or 3 per drift of at least 7.05 m (PD2, no room left for correctors) [protondriver2_2002/01_ch01-03_layout_optics p. 24, 35]; perpendicular-biased cavities give similar voltage in about half the length, four per 6 m insertion [eldred_valishev_rcs p. 17-18], about 30 to 36 m of straight for 1.2 MV (note on `rf_acceleration_and_ramp.md`). PD2 at 15 Hz reserved 49.35 m [protondriver2_2002/01_ch01-03_layout_optics p. 24]. Magnetic-alloy cavities in the references run only at 1 to 3.4 MHz [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 576, 581]. Cavities go in zero-dispersion straights [protondriver2_2002/01_ch01-03_layout_optics p. 12, 23], away from injection and collimation [jparc_tdr/01_ch1_overview_and_contents p. 47].
- **Magnet side of 20 Hz.** Resonant DC-biased excitation above about 10 Hz [tang_ring_design p. 19-20]; the present magnets run at 20 Hz with capacitors 8.33 to 4.69 mF per girder, +32 % capacitor voltage [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77]. A 12.5 % second harmonic lowers peak RF power by about 25 % [protondriver2_2002/03_ch05_technical_systems p. 55] but was "never built" [tang_ring_design p. 16].
- **Disagreements and gaps.** Booster cavity voltage 42 to 65 kV, length 2.25 to 2.4 m, count 16 to 22 across sources. The master prompt does not say whether 20 Hz is the design value or a floor; above 20 Hz not every pulse can be slip-stacked ($\Delta f = 84 f_{rep}$) [eldred_valishev_rcs p. 8-9]. No RF program for a transition-free 0.8 to 8 GeV, 20 Hz, 474.2 m ring.
- **Pulls against.** R8, extraction and collimation (same dispersion-free length in a fixed R1); R9 (J-PARC-type amplifier cabinets beside the cavity do not fit 10 ft; the Booster cavity with its amplifier on top does, `booster_tunnel_and_footprint.md`).
- **Open.** `rf_acceleration_and_ramp.md`, `magnets_rapid_cycling.md`, `existing_booster_rf_injection_extraction.md`.

### R8. At least one injection straight of at least 8 m

- **Check.** One drift of at least 8 m between the magnetic ends of its neighbours, $D = 0$ (or a known $D$ used for the longitudinal painting offset). Note (from `vacuum_chambers_and_component_spacing.md`): if 8 m is meant flange to flange, the magnetic drift must be about 8.16 m or more.
- **References** (`injection_straight_and_h_minus_injection.md`). The PIP-II 0.8 GeV insert (four 0.5585 m chicane dipoles at 0.35 T, 0.692 m flange to flange each, foil changer, 0.5 m absorber) fills the 5.6804 m straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, 56]; the downstream magnet gets about 4 MGy/yr, 0.12 MGy/yr after lengthening the straight by 0.86 m [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179]; ancillary items add 1.7 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]; Note: 6.54 + 1.70 = 8.24 m. Magnets the H- passes at 0.8 GeV: at most 0.35 T, never above 0.4 T [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45, 57]. Foil optics: $\beta_x \approx \beta_y \approx 10$ m in PD2 [protondriver2_2002/01_ch01-03_layout_optics p. 23]; $\beta_x\beta_y$ of 100 to 150 m² is enough for the foil temperature at PIP-II intensity [eldred_valishev_rcs p. 22]; at least $2\pi/3$ from foil to first arc with collimators [eldred_valishev_rcs p. 18, 25]. Single drifts of 8 m or more: Nagaitsev-Lebedev 10.43 m (2 GeV) [nagaitsev_lebdev_rcs p. 16], SNS 12.5 m [wei_ring_design/01_p001-028 p. 15]; not reached by PD2 (7.03 to 7.14 m), Chou (7.55 m), Eldred-Valishev (6.5 m), Padidar (about 7.4 m) [protondriver2_2002/01_ch01-03_layout_optics p. 25; chou_rcs p. 2; eldred_valishev_rcs p. 19; padidar_lattice_optimization p. 16].
- **Tie point.** The PIP-II line arrives at Long 11, vertically, with a C-dipole 33.6 cm above the orbit [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46, 54, 57].
- **Gaps.** No 0.8 GeV H- injection design in a straight of 8 m or more; the PIP-II lengthened-straight alternative has no element table.
- **Pulls against.** R10 (foil beta makes a local peak: Nagaitsev-Lebedev about 40 m); R1 and R7 (length); R9 (local sagitta 0.106 m for 8 m against 0.060 m for 6 m).
- **Open.** `injection_straight_and_h_minus_injection.md`.

### R9. Fit the 10 ft Booster tunnel with aisle space

- **Check** (Note (not in source), method from `booster_tunnel_and_footprint.md`): (a) MAD-X `SURVEY` planform against the present orbit, departure within the room; (b) for an element of width $w$ centred on the present axis (0.762 m from the inner wall), aisle $= 2.286 - w/2$ m in 10 ft and gap to the inner wall $= 0.762 - w/2$ m, which must also hold the wall utilities; (c) beam 1.219 m above the floor and below an 8 ft ceiling.
- **References.** Magnets against the inner wall, utilities on the inner wall, aisle on the outer side about 6 ft (read from figure, approx.) [booster_1973/01_p001-053 p. 6, 9]; beam axis 2.5 ft from the wall, 4 ft above the floor (identification by the source page) [bar_rf_booster_tunnel p. 9]. The present magnet (0.457 m wide) leaves 2.06 m of aisle [booster_1973/01_p001-053 p. 22]; PD2 dipole (1.27 m) leaves 1.65 m; J-PARC RCS dipole (1.53 m) touches the inner wall [protondriver2_2002/03_ch05_technical_systems p. 65; jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429]. Only rings close to the present 24-fold layout stay near the present beam line (Section 5).
- **Disagreements and gaps.** 10 ft [booster_1973/01_p001-053 p. 5; booster_rookie_book/01_p001-046 p. 3] against 12'-0" clear [bar_rf_booster_tunnel p. 9]; height 8 ft, 10'-6" in one section. Not given: minimum aisle, transport vehicle, wall planform, allowed orbit departure, utility depth; no collimation system in a tunnel this narrow (PD2 widened to 19 ft over 58 m [protondriver2_2002/04_ch06-12_loss_injection_civil p. 91]).
- **Pulls against.** R5 and R10 (gap sets width; pole overhang grows with the gap [protondriver2_2002/03_ch05_technical_systems p. 66]); R1 and R8 (long straights); R7 (amplifiers beside cavities); collimation shielding.
- **Open.** `booster_tunnel_and_footprint.md`.

### R10. Minimize the peak beta functions (all else being equal)

- **Check.** $\max(\max\beta_x, \max\beta_y)$ over the ring, Padidar's objective [padidar_lattice_optimization p. 12], on sliced elements, not only element ends (Teng's printed maximum over rows was 44.53 m for $D$, the true one 51.69 m, own check on `lattice_optimization_and_madx_validation.md`). Report arcs and insertions separately.
- **Values to beat:**

| ring | $C$ (m), energy | peak $\beta_x$ / $\beta_y$ (m) | origin |
|---|---|---|---|
| present Booster | 474.2, 0.8-8 GeV | 33.66 / 20.46 | [booster_1973/01_p001-053 p. 14] |
| PD2 | 474.2, 0.6-8 GeV | 15.14 / 20.33 | [protondriver2_2002/01_ch01-03_layout_optics p. 19] |
| Chou | 505.3, 2-8 GeV | 15.6 / 16.2 | [chou_rcs p. 2] |
| Nagaitsev-Lebedev | 553.2, 2-8 GeV | about 15 regular, about 40 at the foil (read from figure, approx.) | [nagaitsev_lebdev_rcs p. 4] |
| Eldred-Valishev | 600, 1-11 GeV | 13 arc, 30 straight | [eldred_valishev_rcs p. 19] |
| Eldred-Padidar | 637.0, 8 GeV | 17.80 (29.91 before optimization) | [padidar_lattice_optimization p. 16] |

- **Rules.** FODO $\beta^+/L_c = (1 + \sin\frac{\mu}{2})/\sin\mu$, minimum 1.665 at 75.6°, flat from 60° to 90° [wei_ring_design/01_p001-028 p. 7]: the cell length sets the peak. Note (from `lattice_design_principles.md`): $\beta_{max} \le 15$ m needs $L_c \le 9.0$ m. Matched insertions set the ring peak (J-PARC RCS 26 to 30 m, Eldred-Valishev 30 m); identical cells in arcs and straights avoid this (PD2, Chou). Beta matters most in the dipoles [tang_ring_design p. 7; eldred_valishev_rcs p. 15]; eddy heating of a metal chamber scales with $\max\beta/\rho^2$, limit 0.012 m$^{-1}$ (present Booster 0.017) [eldred_valishev_rcs p. 16-17].
- **Pulls against.** R6 (high or imaginary $\gamma_t$), R8 (foil beta), extraction (kick $\propto 1/\sqrt{\beta_k\beta_s}$: 1.1 mrad in the Booster with $\beta_y \approx 20$ m, about 4 mrad in PD2 [booster_1973/03_p098-122 p. 117; protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]). It helps R2, R5 and R9.
- **Open.** `lattice_design_principles.md` (Section 12), `space_charge_apertures_and_beam_parameters.md` (Section 10), `lattice_optimization_and_madx_validation.md`.

### Straights the master prompt does not name

- **Extraction** (`extraction_and_downstream_requirements.md`): single turn, vertical in all 8 GeV Fermilab designs; kicker to septum about 90° (93° and 102° in the Booster) [booster_1973/03_p098-122 p. 117; booster_rookie_book/02_p047-086 p. 65]; two drifts of about 6 m one cell apart with Booster or PD2 hardware [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104, 108]; large $\beta_y$ at kicker and septum; $D = 0$; the 3-bucket gap (56.8 ns) needs transmission-line kickers [jparc_tdr/10_sec3.3_mr_components p. 542-543]. Tie points: Long 2/3 to MI-8, Long 12/13 to the dump [booster_rookie_book/02_p047-086 p. 63-65].
- **Collimation** (`collimation_and_beam_loss.md`): two-stage, downstream of injection; PD2 used 58 m of arc (12 % of the ring) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84-87]; a J-PARC-style system about 22 m of straight plus a momentum primary at high dispersion [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 149].

## 4. Conflicts and decisions for the project owner

The references cannot settle these; the design agent should state the choice it makes and keep the alternative open.

1. **Tunnel width.** 10 ft (master prompt; [booster_1973/01_p001-053 p. 5]; [booster_rookie_book/01_p001-046 p. 3]) against 12'-0" clear in the BAR civil drawings [bar_rf_booster_tunnel p. 9]. No source explains the difference or says whether the width varies along the ring. Default: design to 10 ft and report the margin at 12 ft. The owner should confirm the real clear width, the depth of the inner-wall utilities and whether they may move, and the minimum aisle.
2. **Dipole field limit for 20 Hz.** The references give about 1 T [tang_ring_design p. 19], 1.1 T built at 25 Hz [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428], about 1.2 T and 50 T/s typical [wei_ring_design/01_p001-028 p. 21], 1.4 T [padidar_lattice_optimization p. 4; eldred_valishev_rcs p. 11], 1.5 T at 15 Hz called aggressive [protondriver2_2002/03_ch05_technical_systems p. 63]. 1.4 T at 20 Hz (73.5 T/s) has no precedent in the references. The owner decides whether 1.4 T is a design value or only a ceiling, and whether the limit applies to septa and injection magnets.
3. **Ring shape.** `booster_tunnel_and_footprint.md` finds, by its own geometry (not from the references), that only rings close to the present 24-fold layout stay near the present beam line, and that the racetrack (PD2) and triangle (Chou, J-PARC) reference designs do not fit. Section 5 confirms the numbers. No reference states an allowed departure from the present orbit, the planform of the tunnel walls, or whether the new ring must keep the present tie points (injection at Long 11, extraction at Long 2/3 and 12/13, RF under the east galleries). The owner decides the allowed radial band and which tie points are fixed.
4. **MAD-X lattice file and binary.** `booster_simplified.madx` expects a sequence `booster` and four strength variables from a file that is not in the repository, and has syntax errors [booster_simplified_madx l. 19, 27-30, 46, 74, 76]. The only MAD-X executable in the repository is `madx-win64-gnu.exe`, a Windows build (`AGENTS.md`; [booster_simplified_madx], Relevance); the source-page authors could not run the script. The owner must provide a MAD-X build that runs on the design machine (or confirm that one may be installed) and, if wanted, the missing Booster lattice file.
5. **No MAD-X syntax in the references.** No reference shows element definitions, sequences, `call`, `survey`, local matching, off-momentum Twiss or aperture commands (`lattice_optimization_and_madx_validation.md` Section 8). The design agent must use the MAD-X manual and test its input on the benchmarks.
6. **Transition margin.** The requirement is met by $\gamma_t > 9.53$; two sources use $\gamma_t \ge 13.5$ to 13.8. Real or imaginary $\gamma_t$ is also open; at 474 m only real $\gamma_t$ has a documented low-beta solution.
7. **Meaning of "8 m".** Magnetic drift or flange to flange (0.16 m difference in the present Booster); whether the injection straight must sit at the Long 11 azimuth.
8. **Beam intensity and emittance.** The master prompt sets none. PIP-II (6.5e12, 16 mm mrad) is the default; PD2 designed for 2.5e13 [protondriver2_2002/01_ch01-03_layout_optics p. 17]. This sets aperture, magnet width, RF voltage and collimation.
9. **Repetition rate.** "At least 20 Hz": 20 Hz exactly or with margin. Each 5 Hz above 20 Hz needs about 25 % more RF voltage and length; slip-stacking accepts at most about 20 Hz [eldred_valishev_rcs p. 8-9].
10. **Vacuum chamber in the magnets at 20 Hz.** None (present Booster, PD2), thin metal (Nagaitsev-Lebedev at 10 Hz, Eldred-Valishev at 15 Hz) or ceramic (J-PARC at 25 Hz); no source evaluates 20 Hz with a 1.4 T limit (`vacuum_chambers_and_component_spacing.md`, `instabilities_and_impedance.md`). The choice changes the gap and the magnet width.
11. **Collimation in a 10 ft tunnel.** No reference shows a collimation system with its shielding in a tunnel this narrow (`collimation_and_beam_loss.md`).

## 5. Verification of the ring-shape claim

Note (not in source): this whole section is my calculation, done independently of `booster_tunnel_and_footprint.md` (Section 2.3 of that page) and then compared with it.

### 5.1 Model and formulas

A closed orbit of $N$ identical straights of length $L$ joined by $N$ circular arcs of the same radius $R_a$, each arc turning $2\pi/N$. Fixed length: $C = NL + 2\pi R_a$, so $R_a = (C - NL)/(2\pi) = R_0 - NL/(2\pi)$ with $R_0 = C/(2\pi) = 75.4713$ m.

Each straight is tangent to the two arcs at its ends, so the centres of consecutive arcs are a distance $L$ apart along the straight; the $N$ arc centres form a regular $N$-gon of side $L$. Measured from the ring centre:

- straight centre: apothem of the $N$-gon plus $R_a$: $r_{min} = \frac{L}{2}\cot\frac{\pi}{N} + R_a$;
- arc centre: circumradius plus $R_a$: $r_{max} = \frac{L}{2}\csc\frac{\pi}{N} + R_a$;
- so $r_{min} - R_0 = \frac{L}{2}\left(\cot\frac{\pi}{N} - \frac{N}{\pi}\right)$, $r_{max} - R_0 = \frac{L}{2}\left(\csc\frac{\pi}{N} - \frac{N}{\pi}\right)$, swing $= \frac{L}{2}\cdot\frac{1-\cos(\pi/N)}{\sin(\pi/N)} = \frac{L}{2}\tan\frac{\pi}{2N}$.

These are the formulas of `booster_tunnel_and_footprint.md`. For $N = 2$ the apothem is zero and $r_{min} = R_a$.

Worked cases:

- $N = 24$, $L = 8$ m: $R_a = (474.2 - 192)/6.283185 = 44.913$ m. $\cot 7.5° = 7.59575$, $\csc 7.5° = 7.66130$. $r_{min} = 4\times7.59575 + 44.913 = 75.296$ m, i.e. $-0.175$ m; $r_{max} = 4\times7.66130 + 44.913 = 75.558$ m, i.e. $+0.087$ m; swing $4\tan 3.75° = 0.262$ m.
- $N = 2$ (racetrack), $L = 75.44$ m (PD2 straights; arcs $2\times161.66$ m, $2\times161.66 + 2\times75.44 = 474.2$ m, arc radius $161.66/\pi = 51.458$ m [protondriver2_2002/01_ch01-03_layout_optics p. 14, 24]): $R_a = (474.2 - 150.88)/6.283185 = 51.458$ m. $r_{min} = 51.458$ m, i.e. $-24.013$ m; $r_{max} = 37.72 + 51.458 = 89.178$ m, i.e. $+13.707$ m; swing 37.72 m.
- $N = 3$ (triangle), $L = 42.108$ m (Chou's straight length [chou_rcs p. 2], not on the tunnel page): $R_a = (474.2 - 126.324)/6.283185 = 55.366$ m; $r_{min} = 21.054\times0.57735 + 55.366 = 67.522$ m ($-7.950$ m); $r_{max} = 21.054\times1.15470 + 55.366 = 79.677$ m ($+4.206$ m). Scaled to 474.2 m (straights $\times0.938$, 39.52 m): $-7.460$ / $+3.947$ m.

Independent numerical check: I built each closed curve point by point (straight, arc, straight, ...), checked that it closes (closure error below $10^{-12}$ m), and took the smallest and largest distance from its centroid. The results equal the formula values to 1 mm for every row of the table below.

### 5.2 Comparison with the tunnel page

| $N$ | $L$ (m) | page: $r_{min}-R_0$ / $r_{max}-R_0$ / swing (m) | mine (m) | agree |
|---|---|---|---|---|
| 24 | 6 | -0.131 / +0.066 / 0.197 | -0.131 / +0.066 / 0.197 | yes |
| 24 | 8 | -0.175 / +0.087 / 0.262 | -0.175 / +0.087 / 0.262 | yes |
| 24 | 10 | -0.218 / +0.109 / 0.328 | -0.218 / +0.109 / 0.328 | yes |
| 24 | 12 | -0.262 / +0.131 / 0.393 | -0.262 / +0.131 / 0.393 | yes |
| 24 | 15 | -0.328 / +0.164 / 0.492 | -0.328 / +0.164 / 0.492 | yes |
| 2 | 75.44 (PD2) | -24.013 / +13.707 / 37.720 | -24.013 / +13.707 / 37.720 | yes |
| 3 | 42.108 (Chou) | not on the page | -7.950 / +4.206 / 12.156 | (added) |

The other rows of the page table ($N$ = 12, 8, 6, 4, 3, 2 with $L$ from 8 to 30 m) also agree to 1 mm in all three columns.

Also checked: the arc radii $R_a$ in the page table (52.55, 44.91, 37.27, 29.64 m for $N = 24$; I get 29.635 m for $L = 12$); the largest straight for a given swing, $L_{max} = 2W/\tan(\pi/2N)$ (for $N = 24$: 7.6, 15.3, 30.5, 45.8 m at $W$ = 0.25, 0.5, 1.0, 1.5 m; all rows agree); the sagitta $L^2/(8R_0)$ (0.060, 0.106, 0.166, 0.373, 0.662 m for 6, 8, 10, 15, 20 m; I get 0.663 m for 20 m); the small-angle forms $-\pi L/(6N)$ and $+\pi L/(12N)$; and the factors $0.0328\,L$ (swing) and $0.0218\,L$ (straight centre inside $R_0$) for $N = 24$.

Present orbit: integrating the 1970 period (0.6 m drift, F 2.889612 m bending 0.070742 rad, 0.5 m, D 2.889612 m bending 0.060157 rad, 6.0 m, D, 0.5 m, F, 0.6 m) [booster_1973/01_p001-053 p. 14] as sector bends and straight drifts gives $r - R_0$ = +0.052 (mid short straight), +0.054 (F entrance), +0.031 (F exit), +0.020 (D entrance), -0.064 (long-straight ends), -0.123 m (long-straight centre), maximum +0.057, swing 0.181 m. The page gives +0.051, +0.053, +0.029, +0.018, -0.065, -0.125, +0.056 and 0.18 m. The values agree within 2 mm. Small difference: with the printed bend angles the ring closes to $2\pi$ within $3.3\times10^{-5}$ rad in my integration (2.5 mm closure gap), the page states $2\times10^{-6}$; this does not change any radius by more than 2 mm.

### 5.3 Fit against the available room

Room around the present beam axis (from `booster_tunnel_and_footprint.md`, arithmetic checked): 0.762 m to the inner wall, 2.286 m to the outer wall in 10 ft (2.896 m in 12 ft). With elements 0.6 m wide and a 1.5 m aisle, the beam can move about 0.46 m inward (less the inner-wall utilities) and 0.49 m outward in 10 ft (1.10 m in 12 ft).

- A 24-fold ring with straights up to about 12 to 15 m has a swing of 0.39 to 0.49 m. If its long straights sit at the azimuths of the present long straights, its departure from the present orbit is $-0.262 + 0.125 = -0.137$ m at the straight centres and $+0.131 - 0.052 = +0.079$ m at mid-arc for $L$ = 12 m (page: -0.137 / +0.080), and $-0.203$ / $+0.112$ m for $L$ = 15 m. It fits. Note: if the new straights were placed half a period off (at the present short-straight azimuths), the departure at $L$ = 12 m would be $-0.262 - 0.052 = -0.314$ m; the azimuthal registration matters.
- The PD2 racetrack departs by $-24.0$ / $+13.7$ m, Chou's triangle by about $-8.0$ / $+4.2$ m ($-7.5$ / $+3.9$ m scaled to 474.2 m). Both are many times the total tunnel width (3.05 to 3.66 m). They do not fit in either width.

**Result: I confirm the numbers and the conclusion of `booster_tunnel_and_footprint.md`.** The only differences are roundings (0.663 against 0.662 m, 0.079 against 0.080 m) and the closure tolerance of the present-orbit integration. Two limits of the model, both stated on that page: real arcs contain quadrupoles and drifts, which add smaller swings of the same kind; and the comparison assumes the tunnel follows the present orbit, which no reference states.

## 6. Starting recipe

Note (not in source): this order is mine; no reference gives a design procedure for this task. Each step names the numbers that govern it and the page with the details. Steps 1 to 6 fix choices on paper; step 7 is the MAD-X work. Step 7a does not depend on the others and can run first.

**Step 1. Ring symmetry and tunnel fit.** (`booster_tunnel_and_footprint.md`, `existing_booster_rf_injection_extraction.md`)
- Spread the bending over about 24 equal sections: 24 periods of 19.758 m and 15° each (or 12 of 39.517 m and 30°, or 48 of 9.879 m and 7.5°). Straights up to about 12 to 15 m in a 24-fold ring stay within about $\pm$0.2 to 0.3 m of the present orbit (Section 5); one longer straight costs a local sagitta of $L^2/(8\times75.47)$ (0.106 m at 8 m).
- Place long straights at the azimuths of the present long straights, and the functions at the present tie points where possible: injection at Long 11, extraction kickers and septum at Long 2/3 (MI-8) and Long 12/13 (dump), RF under the east galleries (about P13 to P24) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54; booster_rookie_book/02_p047-086 p. 63-65; bar_rf_booster_tunnel p. 9].

**Step 2. Dipole field and total bend length.** (`magnets_rapid_cycling.md`)
- Choose $B_{max}$ below 1.4 T. Total dipole length $\ge$ 133.07 m (1.4 T), 143.31 m (1.3 T), 155.25 m (1.2 T); per period of 24: 5.545, 5.971, 6.469 m. Peak dB/dt at 20 Hz: 73.5, 68.2, 63.0 T/s.
- Free length budget: 474.2 m minus dipoles minus quadrupoles minus gaps. PD2: dipoles 26.32 %, main quadrupoles 22.16 %, sextupoles 2.53 %, trims 2.02 %, free 222.7 m [protondriver2_2002/01_ch01-03_layout_optics p. 26-27]. Note: at 1.4 T, 474.2 - 133.1 = 341.1 m remain for quadrupoles, gaps and all straights.
- Rectangular (parallel-face) dipoles need edge angles $\theta/2$ in the model; curve long dipoles if the sagitta $L^2/(8\rho)$ is comparable to the good-field width [jparc_tdr/10_sec3.3_mr_components p. 524].

**Step 3. Cell type and $\gamma_t$.** (`transition_free_lattices.md`, `transition_energy_and_momentum_compaction.md`, `lattice_design_principles.md`, `reference_lattices.md`)
- Target $\gamma_t \ge 13.5$ ($\alpha_c \le 5.5\times10^{-3}$), real, with $\langle D\rangle_{dip} \le 0.40$ m; or $\alpha_c \le 0$ if a low-beta solution is found (none is documented at 474 m).
- Note (not in source): with $\gamma_t \approx \nu_x$ for regular cells, $\nu_x \approx 12$ in 24 periods means about 180° per 19.758 m period, i.e. two cells of about 90° and 9.88 m each. That is Chou's cell (90°, 10.527 m, $\gamma_t$ = 18.6 with missing-dipole modules) scaled by 0.938, and a FODO peak beta of about $1.665\times9.88 = 16.5$ m.
- Missing-dipole achromatic modules (Chou: bend, no bend, bend at 90° per cell, arc phase a multiple of $2\pi$) give $\gamma_t$ above $\nu_x$ and dispersion-free straights without suppressors [chou_rcs p. 1-2]. Note on `transition_free_lattices.md`: a Chou-type ring at 474.2 m with 1.4 T dipoles leaves 0.68 m each side of the dipole, below the PD2 0.85 m rule; the spacing and the field limit pull against each other here.
- Note (not in source): straights with $D = 0$ in every one of 24 identical periods require each period to be an achromat (horizontal phase advance over its bends a multiple of $2\pi$, `lattice_design_principles.md` Section 5); otherwise the $D = 0$ straights come only at the ends of achromatic arcs, which sets a superperiod structure.
- Cell length 8.4 to 10.8 m and 60° to 102° per cell give 13 to 20 m peak beta in the references.

**Step 4. Straight sections.** (`injection_straight_and_h_minus_injection.md`, `rf_acceleration_and_ramp.md`, `extraction_and_downstream_requirements.md`, `collimation_and_beam_loss.md`)
- Injection: one drift $\ge$ 8 m, $D = 0$, $\beta \approx 10$ m at the foil, H- magnets $\le$ 0.35 T, $\ge 2\pi/3$ to the first arc (R8).
- RF: about 52 m of cavity (22 Booster-type, 2.35 m each) or 30 to 36 m with perpendicular-biased cavities, in $D = 0$ drifts of at least 2.35 m (or 7.05 m for three), away from injection and collimation.
- Extraction: two drifts of about 6 m about 90° apart in the vertical plane, large $\beta_y$ at both (about 20 m in the present Booster), $D = 0$.
- Collimation: 15 to 25 m of straight or reserved arc drifts downstream of injection (`collimation_and_beam_loss.md`).
- Note (not in source): adding these, about 8 + 30 to 52 + 12 + 15 to 25 = 65 to 97 m of dispersion-free straight, from the 341 m left after 1.4 T dipoles.

**Step 5. Spacing rules.** (`vacuum_chambers_and_component_spacing.md`)
- 0.47 m quad to quad, 0.85 m quad to dipole between magnetic lengths (PD2), never below 0.2 m; about 1.0 to 1.2 m next to each quadrupole for BPM, corrector, bellows and pump; 0.05 to 0.30 m per magnet end for coils (R4).

**Step 6. Apertures.** (`space_charge_apertures_and_beam_parameters.md`, `magnets_rapid_cycling.md`, `booster_tunnel_and_footprint.md`)
- At 0.8 GeV ($\beta\gamma$ = 1.5596) with 16 mm mrad (25 mm mrad for envelopes): PD2 formula or the J-PARC 1.5 x 1.5 chain (R5). RF cavity bore 57 mm (present) or 82.6 mm [bar_rf_booster_tunnel p. 5-6].
- From gap to magnet width (pole overhang about 0.6 x gap in PD2 [protondriver2_2002/03_ch05_technical_systems p. 65-67]) to aisle: aisle = 2.286 - $w$/2 m in 10 ft.

**Step 7. MAD-X checks and benchmarks.** (`lattice_optimization_and_madx_validation.md`, `existing_booster_lattice_and_magnets.md`)
- 7a. Toolchain: get a MAD-X build that runs on the design machine (the repository has only a Windows binary). Reproduce the present Booster period ($Q_x$ = 6.6998, $Q_y$ = 6.8000, $\beta_x$ = 33.662 m and $\beta_y$ = 5.273 m at mid-F, $D$ = 3.189 m at mid-F and 1.841 m in the long straight, $\gamma_t$ = 5.4458) [booster_1973/01_p001-053 p. 14], then the PD2 cell ($Q$ = 11.747/8.684, $\gamma_t$ = 13.758 published; 11.751/8.690 and 13.770 from the reconstruction) [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25-29], and Teng's negative-$\alpha_c$ ring ($\gamma_t^2$ = -1811 or -4778) [teng_transition_design p. 14, 16].
- 7b. For the new lattice, check and print: total length 474.2 m (R1); $B = B\rho\,\theta/L$ for every dipole at 29.650 T m, gradients and pole-tip fields (R2); periodic Twiss stable, also at $\Delta p/p = \pm1$ % (R3); every gap (R4); Twiss at 0.8 GeV for apertures, `DX` converted to $D$ with the factor $\beta$ (R5); $\alpha_c$ and $\gamma_t$ at $\delta$ = 0 and $\pm1$ % (R6); length and $|D| \le 10^{-3}$ m of the RF straights (R7); the injection drift length and $D$ at the foil (R8); `SURVEY` planform against the present orbit (R9); maximum beta over sliced elements (R10).
- 7c. Optimize peak beta from a feasible start (Padidar: two-stage feasibility search, then minimize $\max\beta$ with COBYLA, cap $\beta \le 50$ m during the search) [padidar_lattice_optimization p. 10-11]; report which constraints are active and check robustness to $10^{-3}$ quadrupole errors [padidar_lattice_optimization p. 17-18].

## Consequences for the Booster replacement

Summary of Section 3, one line per requirement.

| req. | check | number from the references | conflict to watch | first page |
|---|---|---|---|---|
| R1 | length 474.2 m ($C_{MI}/7$ = 474.203 m) | $h$ = 84, 52.81 MHz at 8 GeV | free length for R7, R8 | `booster_tunnel_and_footprint.md` |
| R2 | every dipole < 1.4 T at 29.650 T m | $\ge$ 133.07 m of dipole; quads about 10 T/m, pole tip $\le$ 0.84 T | 73.5 T/s at 20 Hz | `magnets_rapid_cycling.md` |
| R3 | periodic Twiss stable, $\pm1$ % too | benchmarks reproduce published tunes and $\gamma_t$ | no MAD-X syntax in references | `lattice_optimization_and_madx_validation.md` |
| R4 | all gaps $\ge$ chosen rule | 0.47 / 0.85 m (PD2), floor 0.2 m | gaps eat 20 % of the ring | `vacuum_chambers_and_component_spacing.md` |
| R5 | fields at 8 GeV, apertures at 0.8 GeV | 16 mm mrad, 6.5e12, aperture formula PD2 | aperture against tunnel width | `space_charge_apertures_and_beam_parameters.md` |
| R6 | $\alpha_c$ < 0.011019 or $\le$ 0 over $\pm1$ % | margin $\gamma_t \ge 13.5$ | high $\gamma_t$ against peak beta and $D$ | `transition_free_lattices.md` |
| R7 | $D = 0$ length for $V \ge$ 1.04 to 1.2 MV | 22 x 2.35 m (51.7 m) or 30 to 36 m perpendicular-biased | RF against injection, extraction, collimation | `rf_acceleration_and_ramp.md` |
| R8 | one drift $\ge$ 8 m, $D = 0$ | PIP-II insert needs about 8.2 m | local beta peak, orbit departure | `injection_straight_and_h_minus_injection.md` |
| R9 | `SURVEY` departure and element width against tunnel | 24-fold, straights $\le$ 12 to 15 m; aisle 2.286 - $w$/2 m | 10 ft against 12 ft | `booster_tunnel_and_footprint.md` |
| R10 | max($\beta_x$, $\beta_y$) on sliced elements | 15 to 20 m achieved; 33.7 m today | R6, R8, extraction kick | `lattice_design_principles.md` |

## Open points and gaps in the references

Decisions for the owner are in Section 4. Gaps in the references, each detailed on the page named:

- No reference ring meets R1, R2, R6, R8 and R9 together (`reference_lattices.md`).
- No 0.8 GeV H- injection design in a straight of 8 m or more (`injection_straight_and_h_minus_injection.md`).
- No magnet data at 1.2 to 1.4 T and 20 Hz, no resonant network designed at 20 Hz for a new ring (`magnets_rapid_cycling.md`).
- No RF program for a transition-free 0.8 to 8 GeV, 20 Hz, 474.2 m ring (`rf_acceleration_and_ramp.md`).
- No imaginary-$\gamma_t$ lattice at about 474 m with peak beta near 20 m, no derived transition margin (`transition_free_lattices.md`).
- No MAD-X syntax and no lattice file for the repository script (`lattice_optimization_and_madx_validation.md`).
- Tunnel wall planform, utility depth, minimum aisle, allowed orbit departure (`booster_tunnel_and_footprint.md`).
- No collimation system in a 10 ft tunnel, no impedance budget or space-charge study for a 20 Hz transition-free 474.2 m ring (`collimation_and_beam_loss.md`, `instabilities_and_impedance.md`, `space_charge_apertures_and_beam_parameters.md`).
- The geometry in Section 5 and in `booster_tunnel_and_footprint.md` is arithmetic added to the wiki, not a statement of any reference.
