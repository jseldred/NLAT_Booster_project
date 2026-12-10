---
topic: machine_parameter_survey
scope: Side-by-side parameter tables (general, lattice, magnets, RF, beam) for every machine and design in the references, one row per machine, same units per column, origin of every cell; plus full copies of the survey tables printed in the review papers and design reports.
sources: [tang_ring_design, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, eldred_valishev_rcs, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge, jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies, jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/13_ch10b_parameter_list, booster_1973/01_p001-053, booster_1973/02_p054-097, booster_1973/03_p098-122, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, booster_simplified_madx, bar_rf_booster_tunnel, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, protondriver2_2002/06_ch17-21_mi_magnets_systems, nagaitsev_lebdev_rcs, padidar_lattice_optimization, chou_rcs, teng_transition_design, trbojevic_transition_design, gupta_transition_design, alpha_c_tutorial, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, main_injector_1994/04_ch3.1a_magnets, main_injector_1994/05_ch3.1b_magnets, main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies, main_injector_1994/08_ch3.4-3.5_rf_extraction, main_injector_1994/12_appendix_lattice_files, syphers_eldred_rcs_design, eldred_shiltsev_sc, johnson_pip2_injection, kapin_extraction]
updated: 2026-12-10
---

# Machine parameter survey

## What this page covers

This page is a set of comparison tables. For every ring or ring design that
appears in the references it gives, in one row per machine and with the same
units in every row, the general parameters (energies, circumference,
repetition rate, intensity, power), the lattice (type, superperiods, cells,
tunes, transition gamma, momentum compaction, peak beta, peak dispersion,
chromaticity, straight lengths), the magnets (dipoles, quadrupoles,
sextupoles), the RF (harmonic number, frequency range, voltage, cavities) and
the beam (emittances, acceptances, space-charge tune shift, longitudinal
emittance, momentum acceptance). Every cell carries its origin. It also
reproduces in full the survey and comparison tables that the review papers and
design reports print (Tang Table 1 and Table 3; Wei Tables I, II, III, IV, V,
VI, IX; Eldred-Valishev Tables 1, 2, 3, 5, 6, 7; Proton Driver II Tables 1.1,
2.1, 2.2, 3.2.1, 3.4.2, 3.4.3; J-PARC Tables 1.1, 1.3, 1.4, 1.5 and a summary
of Table 14; Nagaitsev-Lebedev Tables I and III; PIP-II Tables 2.13, 2.20;
the BAR tables; Booster Tables A-1, H-I and the Rookie Book parameter list;
Main Injector Technical Design Handbook Tables 1-1 and 1-2, the straight
section list and the MAD 8 ring summary of its lattice appendix; the 2022
Fermilab upgrade-path report (Ainsworth, ..., Syphers, ..., file
Syphers_Eldred_RCS_Design) Tables II to VIII; Eldred-Lebedev-Seiya-Shiltsev
Table I of the operating Booster in 2019).
Table 6 collects the injector linacs (PIP-II and its 2 GeV extension, the
400 MeV Booster linac), because their pulse length, current and emittance set
the injection conditions of the ring.
The J-PARC chapter 10 parameter lists are long; their main values are in
Tables 1 to 5 here, and the hardware detail belongs to
`reference_lattices.md`, `magnets_rapid_cycling.md` and
`rf_acceleration_and_ramp.md`.

The first table is the target ring of `master_prompt.txt` with its derived
kinematics, so that every other row can be compared with it.

Neighbouring topic pages hold the full treatment of each subject; this page
only tabulates:
- `requirements_checklist.md`: entry page, kinematics and requirement-by-requirement summary.
- `reference_lattices.md`: element-by-element descriptions of PD2, Chou, Nagaitsev-Lebedev, Eldred-Valishev, Eldred-Padidar, J-PARC RCS and main ring, and the 570 m upgrade-path RCS and accumulator ring (rows SE-RCS, SE-AR here).
- `existing_booster_lattice_and_magnets.md` and `existing_booster_rf_injection_extraction.md`: the present Booster in full.
- `transition_energy_and_momentum_compaction.md`, `transition_free_lattices.md`: gamma-t theory and transition-free constructions (Teng, Trbojevic, Gupta, missing bend).
- `magnets_rapid_cycling.md`: magnet design, field limits, power supplies, full magnet tables.
- `rf_acceleration_and_ramp.md`: RF voltage, cavities, ramp.
- `space_charge_apertures_and_beam_parameters.md`: tune shift, emittance and aperture chains.
- `injection_straight_and_h_minus_injection.md`, `extraction_and_downstream_requirements.md`, `collimation_and_beam_loss.md`, `instabilities_and_impedance.md`, `lattice_design_principles.md`, `booster_tunnel_and_footprint.md`, `vacuum_chambers_and_component_spacing.md`, `lattice_optimization_and_madx_validation.md`.

## Conventions and notation

- **Energies** are kinetic energies in GeV unless stated. "GeV/u" (Tang
  Table 1) equals GeV for protons. Chou prints "8 GeV" without saying kinetic
  or total; the dipole field check in the source page shows kinetic
  [chou_rcs p. 1-2]. Eldred-Valishev and Nagaitsev-Lebedev give a
  "transition energy" in GeV; Nagaitsev-Lebedev says kinetic
  [nagaitsev_lebdev_rcs p. 3], Eldred-Valishev does not say. The Main
  Injector handbook (row MI-94) gives momenta: injection 8.9 GeV/c, peak
  150 GeV/c [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking
  p. 9]; it writes "8.9 GeV" and "120 GeV" loosely for these momenta. The
  tables copy the momentum and give the kinetic energy in a Note
  (8.9 GeV/c = 8.011 GeV kinetic; 150 GeV/c = 149.06 GeV kinetic).
- **Momentum compaction and transition.** $\alpha_c = (\Delta C/C)/(\Delta p/p)$
  and $\gamma_t = 1/\sqrt{\alpha_c}$ for $\alpha_c > 0$. A negative
  $\alpha_c$ is written as an imaginary $\gamma_t = i/\sqrt{|\alpha_c|}$. Some
  sources print a negative real number for this: J-PARC prints the main ring
  "transition gamma" as $-31.6$ with $\alpha_c = -0.001$
  [jparc_tdr/13_ch10b_parameter_list p. 778]; Teng prints $\gamma_t^2 < 0$
  [teng_transition_design p. 12, 14, 16]. In the tables such values are
  copied as printed and marked "(imaginary)". The slip factor sign differs
  between sources (BAR uses $\eta = 1/\gamma_t^2 - 1/\gamma^2$, negative below
  transition [bar_rf_booster_tunnel p. 11]; Proton Driver II writes
  $\alpha - 1/\gamma^2$ [protondriver2_2002/01_ch01-03_layout_optics p. 42];
  the Main Injector handbook uses $\eta = \gamma_t^{-2} - \gamma^{-2}$,
  positive above transition
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities
  p. 130]); slip factors are copied with the source sign and the convention
  noted. MAD 8 prints the momentum compaction as "alfa" and the transition
  gamma as "gamma(tr)" [main_injector_1994/12_appendix_lattice_files p. 529].
- **Emittance.** Values are copied in the unit printed; "π mm mrad" and
  "mm mrad" are kept as printed. In the beam table every emittance carries a
  tag: (n) normalized, (u) unnormalized (geometric), (?) the source does not
  say; and the fraction (95 %, 100 %, 99 %, rms) when printed. Unnormalized
  values depend on energy; the energy is given. Wei uses "π µm" for
  unnormalized emittance, numerically equal to π mm mrad
  [wei_ring_design/01_p001-028 p. 11]. Eldred-Valishev and Nagaitsev-Lebedev
  write "mm mrad" without π; the check on the Eldred-Valishev source page
  reproduces their tune shift 0.35 with $\epsilon_n$ = 24e-6 m rad in
  Eq. (4.1) [eldred_valishev_rcs p. 14-15]. J-PARC also inserts the number
  in front of π [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction
  p. 120]. So, in my reading, "24 mm mrad" and "24π mm mrad" denote the same
  emittance in these sources.
- **Space-charge (Laslett) tune shift.** Copied with the sign as printed.
  Some sources print a magnitude (positive), some a negative number; they
  mean the same thing.
- **Beta, dispersion** in m; "peak" means the maximum around the ring as
  printed. Values read from a plot in the source are marked "(fig.)" and are
  approximate (the source pages mark them "read from figure, approx.").
- **Magnet units.** Field in T, gradient in T/m, sextupole $B''$ in T/m$^2$,
  lengths in m, gaps and bores in mm (full gap, bore diameter). Where a cell
  shows a value converted only by a unit factor (kG to T, in to mm, radius to
  diameter), the printed value follows in parentheses as "printed ...".
- **RF.** Frequency in MHz, voltage in kV (peak, total per turn unless
  marked "per cavity"), cavity length in m.
- **Origin** of each value: `[<source slug> p. N]` with N the PDF page
  given on the source page. For `booster_simplified_madx` the "page" is a file
  line number. "not given" means none of the source pages listed in the
  front matter prints the value for that machine.
- **Main Injector source slugs.** The Main Injector handbook (row MI-94) is
  split into several source pages; cells cite them with the full slug, e.g.
  `[main_injector_1994/12_appendix_lattice_files p. 529]`. All its
  emittances are 95 % normalized
  [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 7].
- **Slides.** For `johnson_pip2_injection` the "page" is the slide number;
  for `kapin_extraction` the PDF page equals the slide number.
- **Upgrade-path report.** The source slug `syphers_eldred_rcs_design` is
  the 2022 report "An Upgrade Path for the Fermilab Accelerator Complex"
  (Ainsworth et al., TM-2754); its rows are SE-RCS (the 8 GeV RCS), SE-AR
  (the 2 GeV accumulator ring) and MI-SE (the Main Injector in that
  scenario). It does not state the sign convention of $\alpha_c$; its values
  are positive [syphers_eldred_rcs_design p. 37]. Its space-charge tune shift
  is printed "0.20" in Table IV and "-0.2" in the text (p. 32-33); same
  quantity.
- **Booster 2019.** `eldred_shiltsev_sc` (Eldred, Lebedev, Seiya, Shiltsev,
  2020) gives the operating Booster in 2019 (0.4 GeV, 15 Hz); its values go
  into row BST-400. Its emittances are rms normalized in "π µm" (= π mm mrad)
  and it gives 12 π µm for 95 % [eldred_shiltsev_sc p. 2], so 95 % = 6 x rms
  in that source. Its tune shift is a magnitude; the sign (negative) is
  omitted [eldred_shiltsev_sc p. 9].
- **Conflicts**: when two sources, or two places in one source, give
  different values, the cell lists all of them, each with its origin.
- `Note (not in source):` lines hold my own arithmetic (unit conversions,
  kinematics, consistency checks, scaling); the arithmetic is shown. Inside
  table cells the short form "Note:" marks the same kind of value (my
  arithmetic, not printed in the source); "Note in source page" marks
  arithmetic done on the source page, also not printed in the original.

Kinematic constants used in my notes: $m_pc^2 = 0.938272$ GeV,
$c = 299792458$ m/s, $B\rho\,[\mathrm{T\,m}] = p\,[\mathrm{GeV}/c]/0.299792458$.

## Short answers for the designer

1. Only two designs in the references have both the 474.2 m circumference and
   8 GeV extraction: the existing Booster (24 combined-function FOFDOOD
   periods, $\gamma_t$ = 5.45, crosses transition near 4.2 GeV
   [booster_rookie_book/01_p001-046 p. 3, 29]) and Proton Driver II (PD2:
   0.6 to 8 GeV, 15 Hz, racetrack with 2 superperiods, 44 doublet cells of
   10.777 m, $\gamma_t$ = 13.8, peak $\beta$ 15.14/20.33 m, peak $D$ 2.52 m,
   1.5 T dipoles, 10 T/m quadrupoles
   [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25, 27]). PD2 is the
   only transition-free 474.2 m lattice in the references. No reference ring
   combines 474.2 m, 0.8 to 8 GeV, 20 Hz and no transition crossing. The
   closest 20 Hz transition-free design is the 2022 upgrade-path RCS (SE-RCS):
   2 to 8 GeV, 20 Hz, 570 m (at most 570 m in Table IV), 8 superperiods of
   FODO arcs with missing dipoles between triplets, $\beta_{max}$ 19 m,
   $D_{max}$ 0.7 m, $\alpha_c$ = 3.0e-3, 1.0 T dipoles, 14 T/m quadrupoles,
   1.2 MV from 20 cavities [syphers_eldred_rcs_design p. 15, 32, 37, 38].
2. Transition-free 8 GeV designs with real $\gamma_t$ above extraction:
   PD2 $\gamma_t$ = 13.8 ($\alpha_c$ = 0.00528)
   [protondriver2_2002/01_ch01-03_layout_optics p. 29]; Nagaitsev-Lebedev
   transition at 13.3 GeV kinetic [nagaitsev_lebdev_rcs p. 3]; Chou
   $\gamma_t$ = 18.6 [chou_rcs p. 1-2]; Eldred-Valishev (11 GeV extraction)
   transition energy 12.5 GeV (Table 5) or 13 GeV (Table 1)
   [eldred_valishev_rcs p. 19, 7]; Eldred-Padidar constraint
   $\alpha_c \le 5.5\times10^{-3}$ [padidar_lattice_optimization p. 3, 9];
   SE-RCS $\alpha_c$ = 3.0e-3 [syphers_eldred_rcs_design p. 37] (Note:
   $\gamma_t$ = 18.3), obtained by "tight focusing combined with the
   'missing dipole' feature" [syphers_eldred_rcs_design p. 36].
   PD2 states the requirement as $\gamma_t > 9.5$, i.e. $\alpha_c < 0.011$
   [protondriver2_2002/01_ch01-03_layout_optics p. 23].
3. Imaginary-$\gamma_t$ (negative $\alpha_c$) rings in the references: the
   J-PARC main ring ($\alpha_c = -0.001$, 3 to 50 GeV, missing-bend modules,
   peak $\beta$ about 35 m) [jparc_tdr/13_ch10b_parameter_list p. 769, 778];
   the PD2 "IG" alternative ($\alpha_c = -0.006$, peak $\beta$ 41.4 m,
   $D$ from -3.8 to +2.8 m; "small $\beta$ in one place requires large
   $\beta$ elsewhere"; not chosen)
   [protondriver2_2002/01_ch01-03_layout_optics p. 40, 42]; Teng's 400 GeV
   example (peak $\beta$ 280 m, $D$ 45 m) [teng_transition_design p. 14, 16];
   Trbojevic's 150 GeV example (peak $\beta$ 78 m)
   [trbojevic_transition_design p. 3].
4. Peak beta of the low-beta transition-free rings: Chou 15.6/16.2 m
   [chou_rcs p. 2]; PD2 15.14/20.33 m; Nagaitsev-Lebedev about 15 m in the
   regular cells and about 40 m (fig.) in the injection insertion
   [nagaitsev_lebdev_rcs p. 4]; Eldred-Padidar 17.80 m after optimization
   (29.91 m before) [padidar_lattice_optimization p. 16]; Eldred-Valishev 13 m
   arc, 30 m straight [eldred_valishev_rcs p. 19]; J-PARC RCS 26.3 m
   [jparc_tdr/12_ch10a_parameter_list p. 740]; SE-RCS 19/19 m with arc
   FODO cells of about 8.7 m (fig.) in a 570 m ring
   [syphers_eldred_rcs_design p. 36, 37]; SE accumulator ring 32/32 m
   [syphers_eldred_rcs_design p. 37]. The present Booster has 33.7/20.5 m
   [booster_rookie_book/01_p001-046 p. 3; eldred_shiltsev_sc p. 2].
5. Peak dispersion: Eldred-Padidar about 0.37 m (fig.); Nagaitsev-Lebedev
   about 0.6 m (fig.); SE-RCS 0.7 m; SE accumulator ring 3.3 m
   [syphers_eldred_rcs_design p. 37]; Eldred-Valishev 1.2 m (about 1.0 m in the figure);
   Chou 2.4 m; PD2 2.52 m; Booster 3.2 m; J-PARC main ring 3.0 m; J-PARC RCS
   5.555 m (origins in the lattice table).
6. Peak dipole fields: PD2 1.5 T (1.49 T in Table 3.2.1), Chou 1.5 T,
   Eldred-Padidar 1.4 T bound, J-PARC RCS 1.1 T at 25 Hz (Wei prints 1.4 T),
   Nagaitsev-Lebedev 0.874 T at 10 Hz, J-PARC main ring 1.9 T at 0.3 Hz,
   Booster about 0.67 to 0.73 T (origins in the dipole table); SE-RCS 1.0 T
   at 20 Hz (0.31 T at 2 GeV injection, 43 T/s peak $\dot B$, against 35 T/s
   for the PIP-II Booster), and 1.4 T for its 12 GeV option, called "a
   reasonable maximum dipole field in line with the maximum field of the
   Main Injector dipole" [syphers_eldred_rcs_design p. 15, 37, 40]. Field limits
   stated by the reviews: about 1 T for linear inductance [tang_ring_design
   p. 19]; about 1.2 T and 50 T/s for RCS [wei_ring_design/01_p001-028
   p. 21]; laminated magnets with stranded coils up to 50 Hz and 1.5 T
   [wei_ring_design/02_p026-050 p. 42]; ferrite dipole saturation about 1.4 T
   [eldred_valishev_rcs p. 11].
7. Quadrupole gradients: PD2 10.02 T/m with 88 mm pole radius
   [protondriver2_2002/01_ch01-03_layout_optics p. 27;
   protondriver2_2002/03_ch05_technical_systems p. 71]; Chou 10.26 T/m
   [chou_rcs p. 2]; Nagaitsev-Lebedev 17.4 to 17.7 T/m with 25 mm pole
   radius [nagaitsev_lebdev_rcs p. 5, 29]; J-PARC RCS 4.2 to 4.6 T/m with
   290 to 410 mm bores [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies
   p. 428]; J-PARC main ring 18 T/m with 130 mm bore
   [jparc_tdr/10_sec3.3_mr_components p. 523]; Eldred-Padidar bound
   $K_1 \le 1.2$ m$^{-2}$ [padidar_lattice_optimization p. 4, 7]; SE-RCS
   14 T/m at 8 GeV, 20 T/m for the 12 GeV option, with a 7.0 cm beam pipe
   [syphers_eldred_rcs_design p. 37, 40].
8. Repetition rates: J-PARC RCS 25 Hz, CSNS 25 Hz, ISIS 50 Hz (RCS), SNS
   60 Hz (accumulator, no ramp), PIP-II Booster 20 Hz, SE-RCS 20 Hz (30 Hz
   option) [syphers_eldred_rcs_design p. 32, 40], PD2 15 Hz,
   present Booster 15 Hz [eldred_shiltsev_sc p. 2],
   Eldred-Valishev 15 Hz (30 Hz said possible with ceramic pipe
   [eldred_valishev_rcs p. 13]), Nagaitsev-Lebedev 10 Hz.
9. RF at 20 Hz in the 474.2 m Booster: 1.2 MV total required, 22 cavities
   of 2.35 m flange to flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications
   p. 52, 64; bar_rf_booster_tunnel p. 5, 16]; maximum accelerating voltage
   738 kV per turn at mid-cycle
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73]. PD2 at
   15 Hz: 1.05 MV with 20 modified Booster cavities
   [protondriver2_2002/02_ch04_beam_dynamics p. 51]. Booster harmonic number
   84 [booster_rookie_book/01_p001-046 p. 3; eldred_shiltsev_sc p. 2].
   SE-RCS at 20 Hz (2 to 8 GeV, 570 m): 1.2 MV, 20 cavities at 60 kV, 2.5 m
   flange to flange; up to 8 such cavities fit in each 20 m of
   dispersion-free straight per superperiod; 30 Hz needs 1.9 MV and 32
   cavities [syphers_eldred_rcs_design p. 37, 38, 40].
10. Long straights: PD2 2 x 75.44 m (7 cells of 10.777 m, about 7.1 m free
    per cell); Chou 3 x 42.108 m with 24 free drifts of 7.55 m; J-PARC RCS
    3 insertions of about 44.7 m (fig.) with about 7 m between quadrupoles;
    J-PARC MR 3 x 116.1 m; SNS 12.5 m doublet drifts; Eldred-Valishev
    longest insertion 6.5 m; Booster 24 x 6 m (about 5.7 m usable; 5.68 m),
    with the PIP-II injection straight L11 lengthened to 6.82 m flange to
    flange [johnson_pip2_injection p. 8, 10]; SE-RCS one injection insertion
    of 12 m (Table V) or 10 m (text) plus 2 x 5.3 m per superperiod, about
    20 m dispersion-free per superperiod; SE accumulator ring 17 m injection
    straight [syphers_eldred_rcs_design p. 36, 37, 38] (other origins in the
    lattice table).
11. Superperiodicity: Tang recommends 3 or 4, preferring 4
    [tang_ring_design p. 7]; Wei 2 to 4 [wei_ring_design/01_p001-028 p. 6].
    Values in the references: Booster 24, PD2 2, Nagaitsev-Lebedev 2
    (racetrack), Chou 3, J-PARC RCS and MR 3, SNS and CSNS 4,
    Eldred-Valishev 8, SE-RCS 8, SE accumulator ring 4
    [syphers_eldred_rcs_design p. 37], Eldred-Padidar 12, Main Injector (MI-94) 2 with 8
    straights [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking
    p. 9].
12. Acceptance chains: J-PARC RCS painted 216, collimator 324, physical
    > 486 π mm mrad (u, 0.4 GeV), ratio 1.5 at each step
    [jparc_tdr/12_ch10a_parameter_list p. 741]. PD2: circulating 40π mm mrad
    (n), dynamic aperture > 120π
    [protondriver2_2002/01_ch01-03_layout_optics p. 19]. Nagaitsev-Lebedev:
    22 (n, 95 %) beam, 40 (n) acceptance [nagaitsev_lebdev_rcs p. 3].
    Eldred-Valishev: 24 (n, 95 %) beam, 79 (n) ring acceptance
    [eldred_valishev_rcs p. 15, 17]. PIP-II Booster: 16 mm mrad (n, 95 %)
    delivered [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
    SE-RCS: 24 π mm mrad (n, 95 %); pipe sized for the $8\sigma$ beam at
    $\beta$ = 30 m plus ±3 mm orbit (7.0 cm); collimator acceptance at
    $3\sigma$ (+3 mm), collimator-to-pipe acceptance ratio 1.78 against 1.5 at
    J-PARC [syphers_eldred_rcs_design p. 37]. Present Booster: vertical
    acceptance limited by the collimators to $A_y \simeq$ 20 to 25 π mm mrad
    [eldred_shiltsev_sc p. 10].
13. Space-charge tune shift at injection: PIP-II Booster -0.17 at 0.8 GeV,
    6.7e12 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52];
    PD2 0.24 at 0.6 GeV, 2.8e13 injected
    [protondriver2_2002/01_ch01-03_layout_optics p. 19]; Eldred-Valishev 0.35
    at 1 GeV (0.44 at 0.8 GeV), 26e12 [eldred_valishev_rcs p. 15];
    Nagaitsev-Lebedev 0.07 at 2 GeV [nagaitsev_lebdev_rcs p. 3]; J-PARC RCS
    0.15 to 0.24 [jparc_tdr/12_ch10a_parameter_list p. 741;
    jparc_tdr/01_ch1_overview_and_contents p. 50]. Review guidance: about
    -0.2 for 0.5 to 1 MW RCS [tang_ring_design p. 9]; below 0.15 for a
    low-loss design [wei_ring_design/01_p001-028 p. 5]; operating RCSs
    usually do not exceed 0.2 to 0.4 [eldred_shiltsev_sc p. 9]. SE-RCS:
    0.20 at 2 GeV with 35e12 and 24 mm mrad (n, 95 %), and "an extreme
    space-charge tune-shift of -0.62" for the same ring at 0.8 GeV
    [syphers_eldred_rcs_design p. 32, 33]. The present Booster (0.4 GeV,
    measured and computed with the measured bunching factor) peaks at about
    0.65 about 1 ms after injection at 4.6e12 and about 0.75 at 6.2e12, with
    O(5 %) intensity-dependent losses early in the cycle
    [eldred_shiltsev_sc p. 4, 9].
14. Downstream interface: Main Injector acceptance 40π mm mrad (n) at 8 GeV
    [protondriver2_2002/01_ch01-03_layout_optics p. 11]; PIP-II Main
    Injector requirement 20 mm mrad (n, 95 %)
    [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81];
    slip-stacking needs 97 % of the Booster beam inside 0.10 eV s
    [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]; MI
    harmonic 588 = 7 x 84 [booster_rookie_book/01_p001-046 p. 3, 26]; the
    MI accepts Booster beam with 95 % normalized emittance up to about
    18 mm mrad [eldred_valishev_rcs p. 14]. The 1994-95 MI design (MI-94)
    specifies transverse admittance > 40π mm mrad (n) in both planes at
    8.9 GeV/c and longitudinal admittance > 0.5 eV s, needs a bucket of at
    least 0.2 eV s to accept Booster beam, and expected Booster batches of
    5 to 7e12, 20 to 30π mm mrad (n, 95 %), about 0.2 eV s
    [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 9;
    main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]; its circumference
    3319.419 m is 7 x 474.203 m and $h$ = 588 = 7 x 84
    [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 9].
15. Several survey values disagree with the detailed design reports (for
    example the J-PARC RCS RF frequency 1.36 to 1.86 MHz in the TDR overview
    against 1.23 to 1.67 MHz in the RF chapter; the Booster average current
    in Tang Table 1). The conflicts are listed in the cells and in the last
    section.
16. A plain 90 deg FODO ring for comparison: the 1994-95 Main Injector
    (MI-94), 3319.4 m, 8.9 to 150 GeV/c, superperiodicity 2, half-cell
    17.2886 m with two dipoles, dispersion suppressors of 3/4-length
    half-cells, 8 dispersion-free straights. Its printed lattice values come
    in two versions: Table 1-1 gives $\beta_{max}$ = 57 m (58 m in the text),
    $D_{max}$ = 1.9 m, $\gamma_t$ = 21.8, $\xi$ = -33.6 / -33.9
    [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14];
    the MAD 8 output of the lattice appendix gives $\beta_{x,max}$ = 60.00 m,
    $\beta_{y,max}$ = 63.08 m, $D_{x,max}$ = 1.972 m, $\gamma_t$ = 21.60,
    $\alpha_c$ = 2.143e-3, $\xi$ = -33.68 / -32.87
    [main_injector_1994/12_appendix_lattice_files p. 529]. The MI crosses
    transition. Note (not in source): $\beta_{max}/L_{half}$ = 57/17.29 to
    63.08/17.29 = 3.3 to 3.6, and $\gamma_t/\nu_x$ = 21.6/26.4 = 0.82; a
    Booster-size FODO ring with $\nu_x$ near 7 would have $\gamma_t$ near 6,
    so plain FODO cannot meet the no-transition requirement at 474.2 m (the
    lattice appendix source page makes the same remark).
17. The operating Booster in 2019 (row BST-400, Table I of Eldred et al.):
    474.20 m, 0.4 to 8 GeV, 15 Hz (33.3 ms ramp, about 20,000 turns),
    $h$ = 84, 37.77 to 52.81 MHz, 1.1 MV maximum RF voltage, transition at
    4.2 GeV ($\gamma_{tr}$ = 5.478) at 17 ms, 24 FOFDOOD cells with 96
    combined-function magnets and 96 deg per cell, 4.5e12 in 81 bunches,
    2.0 π mm mrad rms normalized (12 for 95 %), $\beta_{max}$ 33.7/20.5 m,
    $D_{max}$ 3.2 m [eldred_shiltsev_sc p. 2]; injection tunes 6.78/6.88,
    injection chromaticity -4/-16 [eldred_shiltsev_sc p. 5]. These agree with
    the Rookie Book except the RF voltage (0.86 MV there) and the tunes
    (6.7/6.7 or 6.7/6.8 there). Transition losses stay below 0.5 % up to a
    threshold near 6e12 and reach 7 % at 7e12 [eldred_shiltsev_sc p. 4].
18. Present Booster magnet and straight geometry, cross-checked: magnets
    2.89 m long with 0.50 m F-D gaps (Note on the source page, from the
    extraction-region drawing) [kapin_extraction p. 11]; cross section
    18 x 13 in with full vertical gaps 1.64 in (41.7 mm, F) and 2.25 in
    (57.15 mm, D), 24 and 28 turns per coil [kapin_extraction p. 8, 22];
    straights 0.88 m short and 5.68 m long, period 19.8 m, base tunes
    6.78/6.81 [johnson_pip2_injection p. 5, 8]. The working specification
    for a new gradient-magnet aperture is 2.5 to 3 in [kapin_extraction p. 4];
    extraction losses need at least 5 mm larger half-gaps in the F and D
    magnets upstream of the septum [kapin_extraction p. 20].
19. Note (not in source): space-charge tune shift of the target beam
    (8e12, 0.8 GeV, 16 mm mrad 95 % normalized) by three routes. (a)
    Eq. (10) of [eldred_shiltsev_sc p. 9], $\Delta Q = N r_p B_f
    R/(4\pi\varepsilon_{rms}\beta\gamma^2)$, has no circumference in it;
    with $\varepsilon_{rms}$ = 16/6 = 2.67 mm mrad, $r_p$ = 1.535e-18 m,
    $\beta\gamma^2$ = 2.889: $\Delta Q$ = 1.228e-5/(12.566 x 2.67e-6 x
    2.889) $B_f R$ = 0.127 $B_f R$, i.e. 0.34 for the Booster injection
    bunching factor 2.7 [eldred_shiltsev_sc p. 7] and $R$ = 1. (b) PIP-II
    -0.17 at 6.7e12 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications
    p. 52] scaled by 8/6.7: -0.20. (c) SE-RCS -0.62 at 0.8 GeV with 35e12 and
    24 mm mrad [syphers_eldred_rcs_design p. 33] scaled by (8/35) x (24/16):
    -0.21. Routes (b) and (c) agree; route (a) with $B_f$ = 2.7 gives a
    larger value. The bunching factors behind the PIP-II and SE numbers are
    not printed in their source pages, so the difference cannot be traced;
    $B_f$ = 2.7 is the measured value of the present Booster during
    adiabatic capture with RF near zero at injection, without painting.

## Table 0. Target ring (master_prompt.txt)

| quantity | value | origin |
|---|---|---|
| particle | protons | master_prompt.txt requirement 5 |
| circumference | 474.2 m | master_prompt.txt requirement 1 |
| injection kinetic energy | 0.8 GeV | master_prompt.txt requirement 5 |
| extraction kinetic energy | 8 GeV | master_prompt.txt requirement 5 |
| repetition (ramp) rate | at least 20 Hz | master_prompt.txt requirement 7 |
| peak dipole field | below 1.4 T | master_prompt.txt requirement 2 |
| quadrupole fields | "realistic for conventional magnets" | master_prompt.txt requirement 2 |
| transition | must not be crossed | master_prompt.txt requirement 6 |
| injection straight | at least 8 m | master_prompt.txt requirement 8 |
| component spacing | "reasonable", room for flanges | master_prompt.txt requirement 4 |
| tunnel | 10 ft wide Booster tunnel, aisle for transport | master_prompt.txt requirement 9 |
| optics | stable Twiss in MAD-X; minimize peak beta | master_prompt.txt requirements 3, 10 |
| intensity, emittance, harmonic number, tunes | not given in master_prompt.txt | |

The 10 ft tunnel width is also printed by the 1973 report and the Rookie Book
[booster_1973/01_p001-053 p. 5; booster_rookie_book/01_p001-046 p. 3]; the
civil drawings in the BAR slides show 12'-0" clear width
[bar_rf_booster_tunnel p. 9]. See `booster_tunnel_and_footprint.md`.

Note (not in source): derived kinematics of the target ring (proton mass
0.938272 GeV, $C$ = 474.2 m).

| quantity | 0.8 GeV (injection) | 8 GeV (extraction) |
|---|---|---|
| $\gamma$ | 1.85263 | 9.52631 |
| $\beta$ | 0.84181 | 0.99448 |
| $\beta\gamma$ | 1.55956 | 9.47368 |
| $\beta\gamma^2$ | 2.8893 | 90.249 |
| $\beta^2\gamma^3$ | 4.5060 | 854.99 |
| $p$ (GeV/c) | 1.46330 | 8.88889 |
| $B\rho$ (T m) | 4.8810 | 29.6501 |
| revolution frequency (kHz) | 532.20 | 628.71 |
| revolution period (µs) | 1.8790 | 1.5905 |
| RF frequency at h = 84 (MHz) | 44.705 | 52.812 |
| $1/\gamma^2$ | 0.2914 | 0.01102 |

Note (not in source): further derived numbers for the target ring.
- Rigidity ratio extraction/injection: 29.6501/4.8810 = 6.075 (J-PARC RCS:
  4.0; PD2 0.6 to 8 GeV: 7.29; Nagaitsev-Lebedev 2 to 8 GeV: 3.19).
- No transition crossing with real $\gamma_t$: $\gamma_t > 9.526$, i.e.
  $\alpha_c < 0.01102$.
- Total dipole length for a full $2\pi$ bend, $L = 2\pi B\rho/B$ at 8 GeV:
  1.0 T: 186.3 m (39.3 % of $C$), $\rho$ = 29.65 m; 1.2 T: 155.3 m (32.7 %),
  $\rho$ = 24.71 m; 1.4 T: 133.1 m (28.1 %), $\rho$ = 21.18 m; 1.5 T:
  124.2 m (26.2 %), $\rho$ = 19.77 m. Injection field at 0.8 GeV for the
  1.4 T design: 0.2305 T.
- Sinusoidal ramp from $B\rho$ = 4.881 to 29.650 T m: peak
  $\rho\dot B = 2\pi f (\Delta B\rho)/2$ and peak energy gain per turn
  $eV\sin\phi_s = C\rho\dot B$: 15 Hz 1167 T m/s, 553.5 kV; 20 Hz
  1556 T m/s, 738.0 kV; 25 Hz 1945 T m/s, 922.5 kV; 30 Hz 2334 T m/s,
  1107 kV. At 20 Hz with $\phi_s$ = 45 deg: 1.044 MV; with $\phi_s$ = 30 deg:
  1.476 MV. The 738 kV agrees with the PIP-II value of 738 kV/turn
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73].
- Laslett tune shift scales as $1/(\beta^2\gamma^3)$ at fixed unnormalized
  emittance and as $1/(\beta\gamma^2)$ at fixed normalized emittance. The
  injection factor $\beta^2\gamma^3$ is 1.475 at 0.4 GeV, 2.767 at 0.6 GeV,
  4.506 at 0.8 GeV, 6.750 at 1.0 GeV, 27.58 at 2.0 GeV; $\beta\gamma^2$ is
  1.451, 2.130, 2.889, 3.734, 9.293.

## Machines in the references

| ID | machine or design | type | status in the source | source pages |
|---|---|---|---|---|
| BST-73 | Fermilab Booster, 1973 design report | RCS, 200 MeV to 8 GeV | design report (1973) | booster_1973/01-03 |
| BST-400 | Fermilab Booster after the 1993 linac upgrade | RCS, 400 MeV to 8 GeV | operating (Rookie Book, December 1998; Tang; Wei; Eldred et al. 2019 studies) | booster_rookie_book/01-02, tang_ring_design, wei_ring_design, protondriver2_2002/01, eldred_shiltsev_sc, kapin_extraction |
| BST-U | "FNAL/Booster-U" upgrade | RCS | planned 2016 in Tang Table 1 | tang_ring_design |
| BST-PIP2 | Booster after PIP-II | RCS, 800 MeV to 8 GeV, 20 Hz | planned (PIP-II CDR; injection design status October 2024) | pip2_cdr/01-03, bar_rf_booster_tunnel, eldred_valishev_rcs, johnson_pip2_injection, kapin_extraction, syphers_eldred_rcs_design |
| BAR | Booster Accumulator Ring | accumulator, 800 MeV | proposal slides | bar_rf_booster_tunnel |
| PD2 | Fermilab Proton Driver II 8 GeV synchrotron | RCS, 0.6 to 8 GeV, 474.2 m | design study 2002 | protondriver2_2002/01-04, eldred_valishev_rcs |
| PD2-MM, PD2-IG | PD2 alternatives: missing magnet racetrack; triangular imaginary-$\gamma_t$ | RCS lattices | studied, not chosen | protondriver2_2002/01 |
| PD1 | Fermilab Proton Driver I | RCS, 0.4 to 16 GeV | earlier design study | protondriver2_2002/01, wei_ring_design/02, nagaitsev_lebdev_rcs |
| ICD-2 | Project X Initial Configuration Document 2 RCS | RCS, 2 to 8 GeV | design 2010 | eldred_valishev_rcs |
| SE-RCS | 8 GeV, 20 Hz RCS of the 2022 Fermilab upgrade path (Ainsworth, ..., Eldred, ..., Syphers et al.), replacing the Booster; example lattice, not optimized | RCS, 2 to 8 GeV, 570 m (at most 570 m), transition-free | design report 2022 (TM-2754) | syphers_eldred_rcs_design |
| SE-RCS-30, SE-RCS-12 | the same ring run at 8 GeV and 30 Hz, or at 12 GeV and 20 Hz (Table VII options) | RCS | options in the report | syphers_eldred_rcs_design |
| SE-AR | 2 GeV accumulator ring of the same report, sharing the RCS tunnel, permanent or DC magnets possible | AR, 2 GeV, 570 m | example lattice | syphers_eldred_rcs_design |
| NL | Nagaitsev-Lebedev cost-effective RCS | RCS, 2 to 8 GeV, 553.2 m | conceptual design | nagaitsev_lebdev_rcs |
| EV | Eldred-Valishev RCS for multi-MW | RCS, 1 to 11 GeV, 600 m | conceptual design | eldred_valishev_rcs |
| EP | Eldred-Padidar optimized integrable RCS | RCS, about 1 to 8 GeV, 637.05 m | optimization study | padidar_lattice_optimization |
| CHOU | Chou transition-free 8 GeV synchrotron | RCS, 2 to 8 GeV, 505.294 m | design note | chou_rcs |
| JP-RCS | J-PARC 3 GeV RCS | RCS, 0.4 to 3 GeV | TDR design; operating (Tang) | jparc_tdr/01-04, 07-09, 11-13, tang_ring_design, wei_ring_design |
| JP-MR | J-PARC 50 GeV main ring | slow synchrotron, 3 to 50 GeV | TDR design | jparc_tdr/01, 05, 06, 10, 11, 13, wei_ring_design |
| SNS | SNS accumulator ring (AR); also an early RCS version | AR, 1 GeV | operating | tang_ring_design, wei_ring_design, alpha_c_tutorial |
| ISIS | ISIS (RAL) | RCS, 70 to 800 MeV | operating | tang_ring_design, wei_ring_design |
| CSNS | China Spallation Neutron Source RCS (phases I, II) | RCS, to 1.6 GeV | under construction in Tang | tang_ring_design |
| ESS | ESS accumulator rings (2002 design) | AR, 1.334 GeV | proposed | tang_ring_design, wei_ring_design |
| PSR | LANSCE Proton Storage Ring | AR, 0.8 GeV | operating | tang_ring_design, wei_ring_design |
| AGSB, AGS | BNL AGS Booster and AGS | RCS / synchrotron | operating | tang_ring_design, wei_ring_design |
| MI, RR | Fermilab Main Injector and Recycler, as operated or upgraded (values quoted by PD2, PIP-II, the reviews) | synchrotron / storage ring, 8 GeV injection | operating | protondriver2_2002/05-06, pip2_cdr/03, eldred_valishev_rcs, tang_ring_design, wei_ring_design |
| MI-SE | Main Injector in the 2.4 MW upgrade scenario (5 SE-RCS batches, no Recycler, no slip-stacking) | synchrotron, 8 to 120 GeV | design report 2022 | syphers_eldred_rcs_design |
| MI-94 | Fermilab Main Injector, Technical Design Handbook (1994-95 design) | synchrotron, 8.9 to 150 GeV/c, 3319.419 m, crosses transition | design report (chapter 1 dated November 1995, chapter 2 August 1994; MAD 8.17 ring output run 9 September 1994) | main_injector_1994/01, 03, 04, 05, 07, 08, 12 |
| TENG | Teng infinite-$\gamma_t$ example (NAL main ring) | example lattice, 400 GeV | paper example | teng_transition_design |
| TRB | Trbojevic transition-free example | example lattice, 150 GeV | paper example | trbojevic_transition_design |
| GUP | Gupta KAON Factory modulated-drift example | example lattice, 30 GeV | paper example | gupta_transition_design |
| others | ISIS-Upgrade, ISNS, CERN/PD, NF/Booster, FAIR-SIS100, CERN PSB/PS/SPS, IPNS, KEK PSB/PS, U1.5, U70, NuMI, CNGS, CONCERT, AAA, AHF, EA, PD (BNL), PD/SPL (CERN), PD (RAL) | various | survey rows only | tang_ring_design, wei_ring_design |

## Table 1. General parameters

Units: kinetic energy in GeV; circumference in m; repetition (ramp) rate in
Hz; intensity in protons per pulse (ppp); beam power in kW. "not given" means
no source page prints the value.

| ID | injection energy (GeV) | extraction energy (GeV) | circumference (m) | repetition rate (Hz) | intensity (ppp) | beam power (kW) |
|---|---|---|---|---|---|---|
| BST-73 | 0.2 [booster_1973/01_p001-053 p. 7] (linac "203 MeV" [booster_1973/01_p001-053 p. 3]) | 8 [booster_1973/01_p001-053 p. 7] | 474.203 = 24 x 19.75845 [booster_1973/01_p001-053 p. 14]; average radius 75.47 [booster_1973/01_p001-053 p. 7] | 15 [booster_1973/01_p001-053 p. 7] | 4e12 peak [booster_1973/01_p001-053 p. 7]; 3.8e12 design [booster_1973/01_p001-053 p. 5] | not given |
| BST-400 | 0.4 [booster_rookie_book/01_p001-046 p. 3; tang_ring_design p. 3; eldred_shiltsev_sc p. 2] | 8 [booster_rookie_book/01_p001-046 p. 3] | printed "2π x 74.47" [booster_rookie_book/01_p001-046 p. 3] (misprint, see note); 474.2 [protondriver2_2002/01_ch01-03_layout_optics p. 11]; 474.20 [eldred_shiltsev_sc p. 2] | 15 design [booster_rookie_book/01_p001-046 p. 3]; ran at 2.5, 7.5 planned for MiniBooNE [protondriver2_2002/01_ch01-03_layout_optics p. 18]; 7.5 [tang_ring_design p. 3; wei_ring_design/02_p026-050 p. 41]; 15 in 2019 (cycle 1/15 s, acceleration 33.3 ms, about 20,000 turns; magnets on a Q = 40 resonant network with a biased sine) [eldred_shiltsev_sc p. 2] | 5e12 [protondriver2_2002/01_ch01-03_layout_optics p. 18; wei_ring_design/01_p001-028 p. 10]; 0.5e13 [wei_ring_design/02_p026-050 p. 41]; 0.45e13 [tang_ring_design p. 3]; 4.5e12 in 81 bunches (2019) [eldred_shiltsev_sc p. 2]; record 7e12 injected with about 15 % cycle loss [eldred_shiltsev_sc p. 4] | 100 [protondriver2_2002/01_ch01-03_layout_optics p. 18]; 50 [wei_ring_design/02_p026-050 p. 41]; 43 [tang_ring_design p. 3]; 80 under PIP [pip2_cdr/01_ch1-2.1_goals_linac p. 6]; Note: 86 for 4.5e12 at 15 Hz (2019); administrative loss limit 525 W [eldred_shiltsev_sc p. 3] |
| BST-U | 0.4 | 8 | not given | 15 | 0.9e13 | 86 (all [tang_ring_design p. 3]) |
| BST-PIP2 | 0.8 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] | 8.0 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] | 474 [eldred_valishev_rcs p. 7]; 474.2 [bar_rf_booster_tunnel p. 10, 11]; 474.2, also printed "474 m" [johnson_pip2_injection p. 5, 8] | 20 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; "resonant rep rate" 15 to 20 [johnson_pip2_injection p. 8]; Booster 20 Hz, MI 0.83 Hz in PIP-II [syphers_eldred_rcs_design p. 18-19] | 6.7e12 injected, 6.5e12 extracted [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; linac 6.5e12 H- per pulse in LBNF mode [syphers_eldred_rcs_design p. 20] | 166 [pip2_cdr/01_ch1-2.1_goals_linac p. 6]; injected beam power 17 (4.5 at 400 MeV today) [johnson_pip2_injection p. 8]; "available RCS power" 80 [eldred_valishev_rcs p. 7] |
| BAR | 0.8 [bar_rf_booster_tunnel p. 11] | 0.8, no acceleration [bar_rf_booster_tunnel p. 11] | 485.49 [bar_rf_booster_tunnel p. 10, 11] | not given (serves the 20 Hz Booster) | 6.7e12 per Booster batch [bar_rf_booster_tunnel p. 11]; 1.02e13 batch in the DS option [bar_rf_booster_tunnel p. 12] | not given |
| PD2 | 0.6 [protondriver2_2002/01_ch01-03_layout_optics p. 19] | 8 [protondriver2_2002/01_ch01-03_layout_optics p. 19] | 474.2 [protondriver2_2002/01_ch01-03_layout_optics p. 19] | 15 [protondriver2_2002/01_ch01-03_layout_optics p. 18] | 2.5e13 extracted, 2.8e13 injected [protondriver2_2002/01_ch01-03_layout_optics p. 17, 18]; 25e12 [eldred_valishev_rcs p. 7] | 500 [protondriver2_2002/01_ch01-03_layout_optics p. 18]; "available RCS power" 350 [eldred_valishev_rcs p. 7] |
| PD2-MM, PD2-IG | as PD2 | as PD2 | 474.2 (same ring) [protondriver2_2002/01_ch01-03_layout_optics p. 40] | as PD2 | as PD2 | as PD2 |
| PD1 | 0.4 | 16 | 711.3 | 15 | 3e13 | 1200 (all [protondriver2_2002/01_ch01-03_layout_optics p. 10]; same in [wei_ring_design/02_p026-050 p. 41]) |
| SE-RCS | 2 [syphers_eldred_rcs_design p. 15, 32] | 8 [syphers_eldred_rcs_design p. 15, 32] | 570 (Tables II, V) [syphers_eldred_rcs_design p. 15, 37]; at most 570 (Table IV) [syphers_eldred_rcs_design p. 32] | 20 [syphers_eldred_rcs_design p. 32] | 35e12 [syphers_eldred_rcs_design p. 15, 32] | "available RCS power" 650 concurrent with 60 GeV MI, 750 concurrent with 120 GeV MI [syphers_eldred_rcs_design p. 32]; "potential pulsed beam power at 8 GeV" 750 concurrent with 2.4 MW MI operation [syphers_eldred_rcs_design p. 15]; Note: full beam power 897 |
| SE-RCS-30 | 2 (same ring) | 8 | 570 | 30 | 33.5e12 minimum for 2.4 MW | "available RCS power" 1200 (all [syphers_eldred_rcs_design p. 40]) |
| SE-RCS-12 | 2 (same ring) | 12 | 570 | 20 | 35e12 | "available RCS power" 1100 (all [syphers_eldred_rcs_design p. 40]) |
| SE-AR | 2 (from the 2 GeV linac) [syphers_eldred_rcs_design p. 33, 38-39] | 2, no acceleration | 570 [syphers_eldred_rcs_design p. 37] | accumulates during the 20 Hz RCS cycle; foil-temperature scenario with six 0.5 ms injections at 120 Hz per 20 Hz cycle (fig.) [syphers_eldred_rcs_design p. 34]; 60 or 120 Hz to a 2 GeV program only with laser stripping [syphers_eldred_rcs_design p. 7-8] | about 35e12 per pulse [syphers_eldred_rcs_design p. 7] | not given |
| ICD-2 | 2.0 | 8 | 553 | 10 | 27e12 | "available RCS power" 200 (all [eldred_valishev_rcs p. 7]) |
| NL | 2 [nagaitsev_lebdev_rcs p. 3] | 8 [nagaitsev_lebdev_rcs p. 3] | 553.2 = MI/6 [nagaitsev_lebdev_rcs p. 3] | 10 [nagaitsev_lebdev_rcs p. 3] | 2.6e13 [nagaitsev_lebdev_rcs p. 3] | 340 [nagaitsev_lebdev_rcs p. 3] |
| EV | 1.0 [eldred_valishev_rcs p. 15] (0.8 also evaluated) | 11 [eldred_valishev_rcs p. 15] | 600 [eldred_valishev_rcs p. 15, 19] | 15 [eldred_valishev_rcs p. 15] | 26e12 [eldred_valishev_rcs p. 15]; 25e12 [eldred_valishev_rcs p. 11, 26] | "available RCS power" 440 [eldred_valishev_rcs p. 7] |
| EP | about 1 [padidar_lattice_optimization p. 3, 4] | about 8 [padidar_lattice_optimization p. 3, 4] | 637.0468718545753 [padidar_lattice_optimization p. 3, 7] | not given | not given | not given (facility target 2.4 MW [padidar_lattice_optimization p. 1, 2]) |
| CHOU | 2 [chou_rcs p. 1] | 8 [chou_rcs p. 1] | 505.294 [chou_rcs p. 1, 2] | not given | not given | not given |
| JP-RCS | 0.181 initial, 0.4 final [jparc_tdr/12_ch10a_parameter_list p. 738] | 3.0 [jparc_tdr/12_ch10a_parameter_list p. 738] | 348.333 [jparc_tdr/12_ch10a_parameter_list p. 738]; 348.3 [jparc_tdr/13_ch10b_parameter_list p. 778] | 25 [jparc_tdr/12_ch10a_parameter_list p. 738] | 8.3e13 [jparc_tdr/12_ch10a_parameter_list p. 738]; 8e13 [wei_ring_design/02_p026-050 p. 41] | 1000 [jparc_tdr/01_ch1_overview_and_contents p. 49]; 1000 (300 achieved) [tang_ring_design p. 3] |
| JP-MR | 3 [jparc_tdr/13_ch10b_parameter_list p. 766] | 50 [jparc_tdr/13_ch10b_parameter_list p. 766] (30 or 40 at most in phase I [jparc_tdr/01_ch1_overview_and_contents p. 34, 39, 52]) | 1567.5 [jparc_tdr/13_ch10b_parameter_list p. 766] | 0.3 [jparc_tdr/13_ch10b_parameter_list p. 766]; cycle 3.64 s [jparc_tdr/01_ch1_overview_and_contents p. 40]; 3.53 s [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 244] | 3.3e14 [jparc_tdr/13_ch10b_parameter_list p. 766]; 32e13 [wei_ring_design/02_p026-050 p. 41] | 750 [jparc_tdr/01_ch1_overview_and_contents p. 52]; 515 kW of 30 GeV beam reached [eldred_shiltsev_sc p. 1] |
| SNS (AR) | 1.0 (no acceleration) [tang_ring_design p. 3] | 1.0 | 248 [wei_ring_design/01_p001-028 p. 5, 6] | 60 [tang_ring_design p. 3] | 14.6e13 [tang_ring_design p. 3]; 14e13 [wei_ring_design/02_p026-050 p. 41]; 2e14 [wei_ring_design/01_p001-028 p. 10] | 1400 (1000 achieved) [tang_ring_design p. 3]; 2000 in the Table II study [wei_ring_design/01_p001-028 p. 25] |
| ISIS | 0.07 [tang_ring_design p. 3] | 0.8 [tang_ring_design p. 3; wei_ring_design/02_p026-050 p. 41] | not given | 50 [tang_ring_design p. 3; wei_ring_design/02_p026-050 p. 41] | 3.75e13 [tang_ring_design p. 3]; 2.5e13 [wei_ring_design/01_p001-028 p. 10; wei_ring_design/02_p026-050 p. 41] | 240 (200 achieved) [tang_ring_design p. 3]; 160 [wei_ring_design/02_p026-050 p. 41] |
| CSNS-I / CSNS-II | 0.08 / 0.25 | 1.6 | not given (Note: about 4 x 57 = 228 m from the figure, see note) | 25 | 1.56e13 / 7.8e13 | 100 / 500 (all values except circumference [tang_ring_design p. 3]) |
| ESS (AR, 2 rings) | 1.334 [wei_ring_design/02_p026-050 p. 41] | 1.334 | not given (Note: about 220 m, see note) | 50 [wei_ring_design/02_p026-050 p. 41] | 46.8e13 (2 rings) [wei_ring_design/02_p026-050 p. 41]; 2.3e14 [wei_ring_design/01_p001-028 p. 10] | 5000 [wei_ring_design/02_p026-050 p. 41] |
| PSR (AR) | 0.8 [tang_ring_design p. 3; wei_ring_design/02_p026-050 p. 41] | 0.8 | not given | 20 [tang_ring_design p. 3; wei_ring_design/02_p026-050 p. 41] | 3.1e13 [tang_ring_design p. 3]; 2.5e13 [wei_ring_design/02_p026-050 p. 41]; 5e13 [wei_ring_design/01_p001-028 p. 10] | 80 [tang_ring_design p. 3]; 64 [wei_ring_design/02_p026-050 p. 41] |
| AGSB | 0.2 [tang_ring_design p. 3] | 1.5 [tang_ring_design p. 3] | not given | 7.5 [tang_ring_design p. 3] | 1.5e13 [tang_ring_design p. 3]; 2.3e13 [wei_ring_design/01_p001-028 p. 10] | 27 [tang_ring_design p. 3] |
| MI | 8 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 145] | 120 (60 to 120 under PIP-II) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81] | 3319.419 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159] | cycle 1.33 s (NOvA) reducible to 1.2 s [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]; 0.83 Hz in PIP-II [syphers_eldred_rcs_design p. 18-19]; 1.867 s present, 1.533 s PD2 upgrade [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144-145] | 7.7e13 injected, 7.45e13 extracted (PIP-II) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; 3e13 present, 1.5e14 PD2 upgrade [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 145] | 1000-1200 (PIP-II) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; 300 present, 1900 PD2 upgrade [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 145]; up to 766 at 120 GeV as operated in 2020 [eldred_shiltsev_sc p. 1] |
| MI-SE | 8 (5 SE-RCS batches, box-car, no slip-stacking) [syphers_eldred_rcs_design p. 15, 32, 41] | 120; 60 and 80 also tabulated [syphers_eldred_rcs_design p. 32] | not printed ($h$ = 588 [syphers_eldred_rcs_design p. 41]) | cycle 1.4 s; 0.9 s with a 600 GeV/s ramp [syphers_eldred_rcs_design p. 15, 48] | 175e12 [syphers_eldred_rcs_design p. 15, 32] | 2400 at 120 GeV, 2000 at 80, 1850 at 60 [syphers_eldred_rcs_design p. 32]; 4000 "with ramp upgrade" [syphers_eldred_rcs_design p. 15]; 4200 at 120 GeV with the 0.9 s cycle [syphers_eldred_rcs_design p. 48] |
| MI-94 | 8.9 GeV/c [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] (Note: 8.011 GeV kinetic) | 150 GeV/c peak [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] (Note: 149.06 GeV kinetic); 120 GeV cycles for antiproton production and slow or fast spill [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 10, 21] | 3319.419 = 7 x Booster [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 9]; MAD total length 3319.390644, survey arc length 3319.418686 [main_injector_1994/12_appendix_lattice_files p. 529, 534] | slow ramp, not RCS: minimum cycle < 1.5 s at 120 GeV, 2.4 s at 150 GeV [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; cycles 1.467 s (antiproton), 1.867 / 2.867 s (fast / slow spill), 2.4 s (Tevatron fixed target), 4.0 s (collider) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 21]; filled by 6 Booster batches at 15 Hz in 0.4 s [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 11] | 3e13 in 498 bunches of 6e10 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; 5e12 for the single-batch antiproton cycle [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 10] | not printed (Note: 309 kW on the 1.867 s, 120 GeV fast-spill cycle) |
| RR (Recycler, AR) | 8 | 8 | not given | 0.83 | 16e13 | 267 (all [tang_ring_design p. 3]) |
| TENG | 400 (example) [teng_transition_design p. 11] | 400 | 6207.83 (Note in source page: 6 x 1034.63862) [teng_transition_design p. 14] | not given | not given | not given |
| TRB | 150 (example) [trbojevic_transition_design p. 1] | 150 | 3071 [trbojevic_transition_design p. 3] | not given | not given | not given |
| GUP | not given | 30 [gupta_transition_design p. 1, 2] | not printed; average radius 131.6 [gupta_transition_design p. 2] | not given | not given (100 µA facility [gupta_transition_design p. 1]) | not given |

Note (not in source): checks and conversions for Table 1.
- BST-73: 4e12 x 8 GeV x 15 Hz x 1.602e-10 J/GeV = 76.9 kW.
- BST-400 circumference: 2π x 74.47 = 467.9 m, while 24 x 19.76 = 474.24 m
  and the RF frequency 52.81 MHz with h = 84 at 8 GeV gives 474.2 m, so 74.47
  is a misprint of 75.47 (the source page reaches the same conclusion).
- Tang Table 1 FNAL/Booster row: 0.45e13 x 1.602e-19 C x 7.5 Hz = 5.4 µA,
  not the printed 0.014 mA; 5.4 µA x 8 GeV = 43 kW, which matches the printed
  power. The printed average current is inconsistent with the other columns.
- BST-PIP2: 6.5e12 x 8 GeV x 20 Hz = 166.6 kW. Eldred-Valishev's "available
  RCS power" (80 kW PIP-II, 350 kW PD2, 200 kW ICD-2, 440 kW RCS) is not
  defined on the source page; since it is below the full beam power in every
  case, I read it as the power left for other users after the Main Injector
  fill. Full beam powers from intensity, energy and rate: PD2 2.5e13 x 8 GeV x 15 Hz = 481 kW;
  ICD-2 27e12 x 8 x 10 = 346 kW; EV 26e12 x 11 x 15 = 687 kW.
  The 2022 upgrade-path report uses the same term and defines it: "Available
  RCS Power" is the RCS power left concurrent with the MI program (60 or
  120 GeV MI), and its Table II footnote says "Concurrent with 2.4 MW MI
  operation" [syphers_eldred_rcs_design p. 15, 32]. This supports the reading
  above.
- SE-RCS full beam power: 35e12 x 8 GeV x 20 Hz x 1.602e-10 J/GeV =
  897 kW; 5 of every 28 RCS pulses go to the MI on the 1.4 s cycle
  (1.4 s x 20 Hz = 28), so 23/28 x 897 = 737 kW is left, close to the
  printed 0.75 MW. SE-RCS-30: 33.5e12 x 8 x 30 x 1.602e-10 = 1288 kW.
  SE-RCS-12: 35e12 x 12 x 20 x 1.602e-10 = 1346 kW.
- MI-SE: 175e12 = 5 x 35e12. 175e12 x 120 GeV x 1.602e-10 / 1.4 s =
  2.40 MW, matching the printed 2.4 MW.
- BST-400 (2019): 4.5e12 x 8 GeV x 15 Hz x 1.602e-10 = 86.5 kW. The
  administrative loss limit 525 W is 35 J per cycle at 15 Hz, about
  1.1 W/m of circumference [eldred_shiltsev_sc p. 3, 10].
- BST-PIP2: the PIP-II linac delivers 6.5e12 H- per pulse in LBNF mode
  [syphers_eldred_rcs_design p. 20] while the PIP-II Booster table gives
  6.7e12 injected [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications
  p. 52]; both values are kept. 6.7e12 x 0.8 GeV x 20 Hz x 1.602e-10 =
  17.2 kW, matching the 17 kW injected beam power [johnson_pip2_injection
  p. 8].
- ESS: superperiod 73.3 m (fig.) x 3 = 219.9 m [wei_ring_design/01_p001-028
  p. 8] and mean radius 35 m x 2π = 219.9 m [wei_ring_design/01_p001-028
  p. 19]; consistent.
- CSNS: superperiod about 57 m read from Tang Fig. 3 [tang_ring_design p. 6],
  x 4 = about 228 m. SNS: superperiod about 62 m (fig.) x 4 = 248 m, matching
  the printed 248 m.
- GUP: 2π x 131.6 = 826.9 m.
- MI-94: kinetic energy from momentum, $T = \sqrt{p^2 + m^2} - m$:
  8.9 GeV/c gives $\sqrt{79.21 + 0.8804} - 0.9383$ = 8.011 GeV ($\gamma$ =
  9.538); 150 GeV/c gives 149.06 GeV. So the MI injection energy equals the
  8 GeV kinetic extraction energy of the target ring. 3319.419/7 =
  474.203 m. Repetition: 1/1.467 s = 0.68 Hz to 1/4.0 s = 0.25 Hz. Beam power
  on the fast-spill cycle: 3e13 x 120 GeV x 1.602e-10 J/GeV / 1.867 s =
  309 kW (this matches the "300 kW present" MI value quoted by PD2 in row
  MI); on the antiproton cycle 5e12 x 120 x 1.602e-10 / 1.467 = 66 kW. The
  1.467 s, 2.867 s and 1.400 s cycles are 22, 43 and 21 Booster 15 Hz
  periods (the source page prints the period as "0.667 s", a misprint
  of 0.0667 s).

## Table 2. Lattice parameters

Units: tunes dimensionless; $\gamma_t$ dimensionless ("i" = imaginary);
$\alpha_c$ dimensionless; beta and dispersion in m; chromaticity
dimensionless (natural unless stated); straight lengths in m.

### Table 2a. Lattice type, periodicity, cells, straights

| ID | lattice type | superperiodicity | cells | long straights | other free drifts |
|---|---|---|---|---|---|
| BST-73 | combined-function FOFDOOD, 4 gradient magnets per period [booster_1973/01_p001-053 p. 3, 10] | 24 identical periods, no superperiod [booster_1973/01_p001-053 p. 10]; 24 [wei_ring_design/01_p001-028 p. 10] | 24 periods of 19.75845 m [booster_1973/01_p001-053 p. 14] | 24 x 6 m (between D magnets) [booster_1973/01_p001-053 p. 10] | 24 x 1.2 m short straights (between F magnets); F-D gap 0.5 m [booster_1973/01_p001-053 p. 10] |
| BST-400 | FOFDOOD (DOODFOF) [booster_rookie_book/01_p001-046 p. 3]; FOFDOOD, 96 combined-function magnets [eldred_shiltsev_sc p. 2] | 24 | 24 cells of 19.76 m [booster_rookie_book/01_p001-046 p. 3, 15]; 24 cells [eldred_shiltsev_sc p. 2]; gradient magnets 2.89 m long, F-D gap 0.50 m (Note on source page, from the extraction-region drawing) [kapin_extraction p. 11] | 24 x 6 m [booster_rookie_book/01_p001-046 p. 15, 16]; extraction: 5 vertical kickers of about 1.1 m each in L02, 4 dogleg magnets, a corrector and a 60 in pulsed septum in L03 [kapin_extraction p. 3, 11, 22] | 24 x 1.2 m [booster_rookie_book/01_p001-046 p. 15, 16]; corrector package CPS02 in short straight 02 [kapin_extraction p. 11] |
| BST-PIP2 | FDooDFo, combined function [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; D-F-O-F-D-OO-D-F-O [johnson_pip2_injection p. 8] | 24 | 24 periods of 19.8 m [johnson_pip2_injection p. 5] | about 5.7 m; flange to flange 5.6804 m (Long 11) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53, 54]; 5.68 m [johnson_pip2_injection p. 8] (6.0 m on an older cell drawing [johnson_pip2_injection p. 5]); PIP-II injection straight L11 lengthened by 1 m to 6.82 m flange to flange by shortening the adjacent combined-function magnets by about 0.75 m (GMDS about 2.1 m against about 2.9 m for GMF) [johnson_pip2_injection p. 9, 10] | short straights about 0.9 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; 0.88 m [johnson_pip2_injection p. 8] (1.2 m on the older drawing [johnson_pip2_injection p. 5]) |
| PD2 | separated-function doublet; racetrack; arcs of 5 three-cell modules, two long dipoles B1 in the outer cells and one short dipole B2 in the central cell of each module; dispersion-free straights [protondriver2_2002/01_ch01-03_layout_optics p. 11, 19, 25] | 2 [protondriver2_2002/01_ch01-03_layout_optics p. 19] | 44 cells of 10.777 m: 15 per arc, 7 per straight [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25] | 2 x 75.44 m, about 7.1 m free per cell, QF-QD gap 0.47 m, quad-dipole gap at least 0.85 m [protondriver2_2002/01_ch01-03_layout_optics p. 19, 24, 25] | total free length 222.728 m [protondriver2_2002/01_ch01-03_layout_optics p. 27] |
| PD2-MM | racetrack, 90/90 deg cells, no short dipole [protondriver2_2002/01_ch01-03_layout_optics p. 40] | 2 | 12 per arc, 6 per straight [protondriver2_2002/01_ch01-03_layout_optics p. 40] | not given | total free length 273.401 m [protondriver2_2002/01_ch01-03_layout_optics p. 41] |
| PD2-IG | triangle, imaginary $\gamma_t$, 90/90 deg cells [protondriver2_2002/01_ch01-03_layout_optics p. 40] | 3 | 4 cells per straight [protondriver2_2002/01_ch01-03_layout_optics p. 40] | not given | total free length 254.38 m [protondriver2_2002/01_ch01-03_layout_optics p. 41] |
| PD1 | triangle, singlet [protondriver2_2002/01_ch01-03_layout_optics p. 11, 22] | 3 [protondriver2_2002/01_ch01-03_layout_optics p. 22] | not given | not given | not given |
| SE-RCS | separated function; each superperiod an achromatic FODO arc with two "missing dipole" half-cells, bookended by focusing triplets that carry the beam through long dispersion-free inserts [syphers_eldred_rcs_design p. 35-36] | 8 [syphers_eldred_rcs_design p. 37] | per superperiod 8 dipoles and 17 quadrupoles (64 and 136 in the ring) [syphers_eldred_rcs_design p. 37]; arc FODO cell about 8.7 m, half-cell about 4.3 to 4.5 m (fig.) [syphers_eldred_rcs_design p. 36]; superperiod 71.25 m (Note) | injection insertion 12 m (Table V) or 10 m (text) [syphers_eldred_rcs_design p. 36, 37], about 10.3 m between triplet ends (fig.) [syphers_eldred_rcs_design p. 36]; 20 m of dispersion-free straight per superperiod [syphers_eldred_rcs_design p. 38] | 2 x 5.3 m additional straights per superperiod [syphers_eldred_rcs_design p. 37] (about 5.2 and 5.1 m, fig.); quadrupole-dipole gaps about 0.3 to 0.5 m (fig.) [syphers_eldred_rcs_design p. 36] |
| SE-AR | triplets at the injection straight, regular cells with dipoles grouped in pairs, dispersion-free straights (fig.) [syphers_eldred_rcs_design p. 39] | 4 [syphers_eldred_rcs_design p. 37] | per superperiod 12 dipoles and 25 quadrupoles [syphers_eldred_rcs_design p. 37]; quadrupole spacing about 6 m (fig.) [syphers_eldred_rcs_design p. 39]; superperiod 142.5 m (Note) | injection straight 17 m, dispersion-free, $\beta_x\beta_y$ = 440 m$^2$ [syphers_eldred_rcs_design p. 37, 39] | 8 x 5.5 m additional straights per superperiod [syphers_eldred_rcs_design p. 37] |
| NL | separated-function FODO, 102 deg per cell; racetrack [nagaitsev_lebdev_rcs p. 4] | 2 (two 7-cell straights) [nagaitsev_lebdev_rcs p. 4] | 66 cells of 8.38232 m [nagaitsev_lebdev_rcs p. 4, 5] | two 7-cell dispersion-free straights (Note: 7 x 8.38 = 58.7 m); injection drift Q4-Q5 10.43 m [nagaitsev_lebdev_rcs p. 4, 16] | not given |
| EV | integrable-optics RCS, dispersion-free insertions [eldred_valishev_rcs p. 18-19] | 8 [eldred_valishev_rcs p. 19] | not given | insertions per superperiod 6.5, 2 x 4.4, 2 x 2.4, 2 x 1.3 m [eldred_valishev_rcs p. 19]; minimum insertion for injection or 4 RF cavities 6 m [eldred_valishev_rcs p. 18] | not given |
| EP | integrable optics (nonlinear insert), 2 dipoles and 9 quads per half cell [padidar_lattice_optimization p. 3, 6] | 12 [padidar_lattice_optimization p. 3, 4] | 12 cells of 53.087 m (Note in source page) [padidar_lattice_optimization p. 7] | RF straight 6 to 7.5 m (3 to 3.75 m per half cell); nonlinear insert at least 1 m per half cell [padidar_lattice_optimization p. 8] | minimum gap 0.2 m between elements [padidar_lattice_optimization p. 4, 8] |
| CHOU | doublet, 90/90 deg; triangle; arc modules of 3 cells with a missing dipole in the middle cell [chou_rcs p. 1, 2] | 3 [chou_rcs p. 1, 2] | 48 cells of 10.527 m (12 per arc, 4 per straight) [chou_rcs p. 2] | 3 x 42.108 m dispersion-free [chou_rcs p. 2] | free drifts 7.55 m x 24, 1.18 m x 48, 0.50 m x 48 [chou_rcs p. 2] |
| JP-RCS | FODO with missing-bend cell in each 3-cell arc module; dispersion-free 3-cell insertions [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119] | 3 [jparc_tdr/12_ch10a_parameter_list p. 740] | 27 cells: (3-cell FODO x 2 module arc + 3-cell straight) x 3 [jparc_tdr/01_ch1_overview_and_contents p. 49] | 3 insertions, about 44.7 m QDX to QDX (fig.); free drift between quads about 6.9 to 7 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121, 142] | not given |
| JP-MR | arc modules (1/2D)BFBDOFODBFB(1/2D), 3 FODO cells with missing bends, 8 per arc; insertions dispersion-free [jparc_tdr/13_ch10b_parameter_list p. 769] | 3 [jparc_tdr/13_ch10b_parameter_list p. 769] | arc 3-cell DOFO x 8 modules; insertion 2 matching + 3 straight + 2 matching cells [jparc_tdr/01_ch1_overview_and_contents p. 52] | 3 x 116.1 m; arcs 3 x 406.4 m [jparc_tdr/13_ch10b_parameter_list p. 765] | not given |
| SNS | hybrid: FODO arcs, doublet straights [wei_ring_design/01_p001-028 p. 6; tang_ring_design p. 5] | 4 [wei_ring_design/01_p001-028 p. 10; tang_ring_design p. 7] | arc of 4 FODO cells [alpha_c_tutorial p. 15] | 12.5 m uninterrupted doublet drift [wei_ring_design/01_p001-028 p. 6, 15] | not given |
| ISIS | not given | 10, no dispersion-free long straights [tang_ring_design p. 7]; 10 [wei_ring_design/01_p001-028 p. 10] | not given | none dispersion-free [tang_ring_design p. 7] | not given |
| CSNS | triplet [tang_ring_design p. 5] | 4 [tang_ring_design p. 7] | superperiod about 57 m (fig.) [tang_ring_design p. 6] | 4 long straights [tang_ring_design p. 5] | not given |
| ESS (AR) | triplet [wei_ring_design/01_p001-028 p. 8; tang_ring_design p. 5] | 3 [wei_ring_design/01_p001-028 p. 8, 10; tang_ring_design p. 7] | superperiod 73.3 m [wei_ring_design/01_p001-028 p. 8] | not given | not given |
| AGS, AGSB, PSB, PS, SPS, IPNS, KEK PSB/PS, PSR, U1.5, U70 | not given | 12, 6, 16, 10, 6, 6, 8 / 4, 10, 12, 12 [wei_ring_design/01_p001-028 p. 10] | not given | not given | not given |
| MI | not given | 2 [wei_ring_design/01_p001-028 p. 10] | not given | not given | not given |
| MI-94 | separated-function FODO, 90 deg per cell, two dipoles per half-cell (Main Ring has four); dispersion-suppressor cells with shorter dipoles match $D_x$ to zero in the straights; straights made by omitting dipoles at the regular 17.29 m quadrupole spacing; no vertical dispersion [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14, 18] | 2 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; two-fold symmetric in the MAD output, second half repeats the first [main_injector_1994/12_appendix_lattice_files p. 507-529] | 72 normal cells of 34.5772 m (54 in arcs, 18 in straights) and 32 dispersion-suppressor cells of 25.9330 m [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14] (the text calls the 17.2886 m and 12.9665 m half-cells "cells", see note); MAD survey: half-cells 17.2886 m (arc and straight) and 12.9664 m (suppressor), arc cell phase advance 0.2546 / 0.2439 x 2π (Note on source page) [main_injector_1994/12_appendix_lattice_files p. 511, 530-531] | 8 dispersion-free straights: MI-30, MI-60 138 m (4 cells), MI-10, MI-40 69 m (2 cells), MI-22, MI-32, MI-52, MI-62 52 m (1.5 cells); MI-60 holds the RF, MI-10 the 8 GeV injection [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18]; quad centre to quad centre 138.309, 69.155, 51.866 m (Note on source page) [main_injector_1994/12_appendix_lattice_files p. 530-534]; at least 135 deg phase advance per straight [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18] | interelement spacings as in the Main Ring [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14]; arc half-cell element exits (Note on source page): quad centre to sextupole exit 1.668 m, dipole exit to dipole exit 6.455 m (Note: 0.36 m between 6.096 m dipoles), corrector exit to quad centre 1.232 m [main_injector_1994/12_appendix_lattice_files p. 509]; "magnet centres only 0.355 m apart" at the dipole non-lead ends, as printed [main_injector_1994/04_ch3.1a_magnets p. 160] |
| TENG | FODO with π-insertions (missing-dipole cells) [teng_transition_design p. 11-14] | 6 [teng_transition_design p. 11, 14] | 6 x (15 normal cells of 59.4868 m + one 142.33662 m π-insertion) [teng_transition_design p. 13, 14] | π-insertion 142.33662 m [teng_transition_design p. 14] | not given |
| TRB | FODO, repetitive unit of 2 regular cells (55 deg) + 1 low-beta cell [trbojevic_transition_design p. 1, 2] | not given | regular cell about 44 m (fig.) [trbojevic_transition_design p. 3] | dispersion in straight below 2 m [trbojevic_transition_design p. 3] | not given |
| GUP | combined-function (CERN ISR magnets), modulated drift lengths [gupta_transition_design p. 2] | 12 [gupta_transition_design p. 2] | 48 [gupta_transition_design p. 2] | long drifts 5.63 and 4.64 m (24 in the ring) [gupta_transition_design p. 2, 3] | short drifts 2.34 and 1.55 m [gupta_transition_design p. 3] |

### Table 2b. Tunes, transition, lattice functions, chromaticity

| ID | $\nu_x$ / $\nu_y$ | $\gamma_t$ | $\alpha_c$ | peak $\beta_x$ / $\beta_y$ (m) | peak $D_x$ (m) | natural chromaticity $\xi_x$ / $\xi_y$ |
|---|---|---|---|---|---|---|
| Target | not set | must be > 9.53 or imaginary (Note) | < 0.0110 if positive (Note) | minimize (requirement 10) | not set | not set |
| BST-73 | 6.7 / 6.8 [booster_1973/01_p001-053 p. 10] | 5.446 (5.445831) [booster_1973/01_p001-053 p. 11, 14] | Note: 0.0337 | 33.66 (mid-F) / 20.46 [booster_1973/01_p001-053 p. 14] | 3.189 (mid-F) [booster_1973/01_p001-053 p. 14] | not given |
| BST-400 | 6.7 / 6.7 [booster_rookie_book/01_p001-046 p. 3]; 6.7 / 6.8 [booster_rookie_book/02_p047-086 p. 51; wei_ring_design/01_p001-028 p. 10]; "96 deg per cell" printed [booster_rookie_book/01_p001-046 p. 3]; 96 deg per cell [eldred_shiltsev_sc p. 2]; nominal at injection 6.78 / 6.88 [eldred_shiltsev_sc p. 5]; over the cycle 6.73 to 6.82 / 6.82 to 6.90 (fig.) [eldred_shiltsev_sc p. 3]; vertical about 6.8, 0.283 x 2π = 101.88 deg per cell (1979 report quoted) [kapin_extraction p. 22] | 5.45 [booster_rookie_book/01_p001-046 p. 3; protondriver2_2002/01_ch01-03_layout_optics p. 12]; transition at about 4.2 GeV [booster_rookie_book/01_p001-046 p. 29]; 5.478, transition at 4.2 GeV, 17 ms into the cycle [eldred_shiltsev_sc p. 2] | Note: 0.0337 (0.0333 from 5.478) | 33.7 / 20.5 [booster_rookie_book/01_p001-046 p. 3; protondriver2_2002/01_ch01-03_layout_optics p. 12; eldred_shiltsev_sc p. 2] | 3.2 [booster_rookie_book/01_p001-046 p. 3; eldred_shiltsev_sc p. 2]; about 3.4 (fig.) [booster_rookie_book/01_p001-046 p. 20] | natural not given; operational at injection -4 / -16, ramped through zero near transition to about +17 / +12 late in the cycle (fig.) [eldred_shiltsev_sc p. 3, 5] |
| BST-PIP2 | 6.8 / 6.81 (painting simulation) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61]; MAD-X match targets 6.785 / 6.810 [booster_simplified_madx line 31]; base tunes about 6.78 / 6.81 [johnson_pip2_injection p. 8] | 5.47 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78]; 5.4783 [bar_rf_booster_tunnel p. 11]; transition energy 4.2 GeV [eldred_valishev_rcs p. 7] | Note: 0.0334 | $\beta_x$ about 33 in short straight, $\beta_y$ 20 in long straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; about 33 to 34.5 / 20 to 20.5 (fig., MAD-X ring plot) [johnson_pip2_injection p. 8]; at the foil in L11 $\beta_x$ 6.17, $\alpha_x$ -0.09, $\beta_y$ 20.3, $\alpha_y$ -0.022 [johnson_pip2_injection p. 11] | 2.2 short straight, about 1.2 long straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; 2.18 at foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]; about 2.2 at the foil in L11 [johnson_pip2_injection p. 8] | 0 target in the MAD-X match [booster_simplified_madx line 31] |
| BAR | not given | 6.36 [bar_rf_booster_tunnel p. 11] | Note: 0.0247 | not given | not given | not given |
| PD2 | 11.747 / 8.684 [protondriver2_2002/01_ch01-03_layout_optics p. 19, 28]; 11.7 / 7.34 [protondriver2_2002/02_ch04_beam_dynamics p. 44]; 11.415 / 7.303 [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94] | 13.8 [protondriver2_2002/01_ch01-03_layout_optics p. 19]; 13.758 [protondriver2_2002/01_ch01-03_layout_optics p. 40]; 13.82 [protondriver2_2002/02_ch04_beam_dynamics p. 48; protondriver2_2002/03_ch05_technical_systems p. 55]; "13 GeV" transition energy [eldred_valishev_rcs p. 7] | 0.00528 [protondriver2_2002/01_ch01-03_layout_optics p. 29]; 0.0053 [protondriver2_2002/01_ch01-03_layout_optics p. 40]; 5.251e-3, second order $\alpha_1$ = -8.46e-3 [protondriver2_2002/02_ch04_beam_dynamics p. 51] | 15.14 / 20.33 (15.141 / 20.332) [protondriver2_2002/01_ch01-03_layout_optics p. 19, 40]; minima 4.105 / 4.57 | 2.52 (2.523) in arcs, 0 in straights [protondriver2_2002/01_ch01-03_layout_optics p. 19, 40] | -13.6 / -11.9 [protondriver2_2002/01_ch01-03_layout_optics p. 19]; -13.61 / -11.88 [protondriver2_2002/01_ch01-03_layout_optics p. 29] |
| PD2-MM | 9.048 / 8.784 | 12.349 | 0.0066 | 19.225 / 20.695 (Table 3.4.2); about 26 / 30 in the text [protondriver2_2002/01_ch01-03_layout_optics p. 42] | 4.334 (min -0.061) (Table 3.4.2); about 3 in the text [protondriver2_2002/01_ch01-03_layout_optics p. 42] | not given (table values [protondriver2_2002/01_ch01-03_layout_optics p. 40]) |
| PD2-IG | 8.366 / 7.805 | "N/A" (imaginary) | -0.006 | 41.363 / 36.120 | 2.809 max, -3.819 min | not given (all [protondriver2_2002/01_ch01-03_layout_optics p. 40]) |
| ICD-2 | not given | "12 GeV" transition energy [eldred_valishev_rcs p. 7] | not given | not given | not given | not given |
| SE-RCS | not given | Note: 18.3 (from $\alpha_c$), never crossed [syphers_eldred_rcs_design p. 36] | 3.0e-3 [syphers_eldred_rcs_design p. 37] | 19 / 19 [syphers_eldred_rcs_design p. 37]; about 18.5 / 19 at the insertion triplet, about 14.5 to 15 in the arc (fig.) [syphers_eldred_rcs_design p. 36]; aperture sized for 30 [syphers_eldred_rcs_design p. 37] | 0.7 [syphers_eldred_rcs_design p. 37]; 0.70 and 0.65 at the arc peaks (fig.) [syphers_eldred_rcs_design p. 36] | not given (space reserved for chromaticity correctors) [syphers_eldred_rcs_design p. 36] |
| SE-AR | not given | Note: 11.0 | 8.2e-3 [syphers_eldred_rcs_design p. 37] | 32 / 32 [syphers_eldred_rcs_design p. 37]; about 35.5 / 36 at the triplet (fig.) [syphers_eldred_rcs_design p. 39] | 3.3 [syphers_eldred_rcs_design p. 37]; about 3.1 (fig.) [syphers_eldred_rcs_design p. 39] | not given |
| NL | 18.42 / 18.44 [nagaitsev_lebdev_rcs p. 3] | transition at 13.3 GeV kinetic [nagaitsev_lebdev_rcs p. 3] (Note: $\gamma_t$ = 15.17) | Note: 4.34e-3 | about 15 regular cells (fig.) [nagaitsev_lebdev_rcs p. 4]; $\sqrt{\beta_x\beta_y}$ = 20.5 at foil [nagaitsev_lebdev_rcs p. 3] | about 0.60 (fig.) [nagaitsev_lebdev_rcs p. 4] | about -25 both planes [nagaitsev_lebdev_rcs p. 5] |
| EV | 16.8 / 17.9 [eldred_valishev_rcs p. 19] | "12.5 GeV" transition energy [eldred_valishev_rcs p. 19]; "13 GeV" [eldred_valishev_rcs p. 7] | not given | 13 in arc, 30 in straight [eldred_valishev_rcs p. 19] | 1.2 [eldred_valishev_rcs p. 19]; about 1.0 (fig.) [eldred_valishev_rcs p. 19] | -24.5 (one value printed) [eldred_valishev_rcs p. 19] |
| EP | equal tunes required ($\lvert\nu_x-\nu_y\rvert \le$ 1e-4), values not given [padidar_lattice_optimization p. 9] | Note: > 13.5 at the bound | bound $\le$ 5.5e-3 [padidar_lattice_optimization p. 3, 9]; about 0.6e-3 at the optimum (Note in source page, from figures) [padidar_lattice_optimization p. 17, 19] | 29.91 initial, 17.80 optimized (larger of the two planes) [padidar_lattice_optimization p. 16] | about 0.37 (fig.) [padidar_lattice_optimization p. 16] | $\lvert C_x - C_y\rvert \le$ 0.1 required [padidar_lattice_optimization p. 9] |
| CHOU | 11.98 / 12.21 [chou_rcs p. 2] | 18.6 [chou_rcs p. 1, 2] | Note: 0.00289 | 15.6 / 16.2 [chou_rcs p. 2] | 2.4 in arcs, 0 in straights [chou_rcs p. 2] | -15.1 / -15.5 (natural or corrected not stated) [chou_rcs p. 2] |
| JP-RCS | 6.68 / 6.27 [jparc_tdr/12_ch10a_parameter_list p. 740; jparc_tdr/01_ch1_overview_and_contents p. 49]; 6.72 / 6.35 [wei_ring_design/01_p001-028 p. 10] | 9.14 [jparc_tdr/12_ch10a_parameter_list p. 740; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]; 9.17 [jparc_tdr/01_ch1_overview_and_contents p. 49]; 8.95 [jparc_tdr/13_ch10b_parameter_list p. 778] | 0.012 [jparc_tdr/12_ch10a_parameter_list p. 740; jparc_tdr/01_ch1_overview_and_contents p. 49]; 0.0125 [jparc_tdr/13_ch10b_parameter_list p. 778] | 26.3 / 26.3 in arc and in insertion [jparc_tdr/12_ch10a_parameter_list p. 740]; about 36 to 40 in the straight (fig., $\sqrt\beta$ 6.0 to 6.3) [wei_ring_design/01_p001-028 p. 7]; up to about 38 (fig.) [tang_ring_design p. 6] | 5.555 in arc, 0 in insertion [jparc_tdr/12_ch10a_parameter_list p. 740]; about 5.6 (fig.) [tang_ring_design p. 6] | -8.5 / -8.8 [jparc_tdr/12_ch10a_parameter_list p. 740] |
| JP-MR | 22.25 / 22.23 [jparc_tdr/13_ch10b_parameter_list p. 769]; design 22.33 / 22.28 [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 244, 245]; 22.3 / 17.3-22.3 [jparc_tdr/01_ch1_overview_and_contents p. 52]; 22.4 / 22.25 [wei_ring_design/01_p001-028 p. 10] | -31.6 printed, i.e. 31.6 i [jparc_tdr/13_ch10b_parameter_list p. 778] | -0.001 [jparc_tdr/13_ch10b_parameter_list p. 778; jparc_tdr/01_ch1_overview_and_contents p. 52] | 35.0 / 35.7 arc; 34.4 / 33.4 insertion [jparc_tdr/13_ch10b_parameter_list p. 769] | 3.0 arc, 0 insertion [jparc_tdr/13_ch10b_parameter_list p. 769] | about -30 both planes [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 244] |
| SNS | 6.23 / 6.20 nominal [wei_ring_design/01_p001-028 p. 10, 25; tang_ring_design p. 6]; 6.40 / 6.30 [alpha_c_tutorial p. 15] | not given | not given | about 28 (fig.) [tang_ring_design p. 6]; about 27 in straight, about 13 in arc (fig.) [alpha_c_tutorial p. 15] | about 3.9 (fig.) [tang_ring_design p. 6]; about 3.8 (fig.) [alpha_c_tutorial p. 15] | not given |
| ISIS | 4.31 / 3.83 [wei_ring_design/01_p001-028 p. 10] | not given | not given | not given | not given | not given |
| CSNS | not given | not given | not given | about 26.5 (fig.) [tang_ring_design p. 6] | about 3.85 (fig.) [tang_ring_design p. 6] | not given |
| ESS (AR) | 4.19 / 4.31 [wei_ring_design/01_p001-028 p. 10] | not given | not given | $\beta_H$ about 19, $\beta_V$ about 24.5 (fig.) [wei_ring_design/01_p001-028 p. 8] | about 6.2 (fig.) [wei_ring_design/01_p001-028 p. 8] | not given |
| AGS, AGSB, PSB, PS, SPS, IPNS, KEK PSB, KEK PS, PSR, U1.5, U70 | see Wei Table I (reproduced below) | not given | not given | not given | not given | not given |
| MI | 26.425 / 25.415 [wei_ring_design/01_p001-028 p. 10; protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 149] | 21.6 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88]; 21.6, raised to about 22.2 and lowered to about 21.1 by the PIP-II first-order $\gamma_t$ jump (4 sets of pulsed triplets), fig. [syphers_eldred_rcs_design p. 45, 47] | Note: 0.00214 | not given | not given | not given |
| MI-94 | 26.425 / 25.415 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; MAD 26.425002 / 25.414999 [main_injector_1994/12_appendix_lattice_files p. 529] | 21.8 (Table 1-1) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130]; 21.599969 (MAD) [main_injector_1994/12_appendix_lattice_files p. 529]; real, crossed on every cycle (Note: at about 19.5 GeV kinetic) | MAD "alfa" 0.214335E-02 [main_injector_1994/12_appendix_lattice_files p. 529]; Note: 2.10e-3 from $\gamma_t$ = 21.8 | 57 (Table 1-1, single value, plane not stated) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; 58 in the cells (text) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14]; MAD 60.00 / 63.08 (60.004873 / 63.077526) [main_injector_1994/12_appendix_lattice_files p. 529]; < 65 with errors, 70 assumed for aperture studies [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 29]; minima 5.62 / 5.75 in the suppressors [main_injector_1994/12_appendix_lattice_files p. 508, 517] | 1.9 in the normal cells [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14]; MAD 1.972 (r.m.s. 1.204), $D_y$ = 0, $\lvert D_x\rvert \le$ 0.098 in the straights [main_injector_1994/12_appendix_lattice_files p. 507, 529] | -33.6 / -33.9 (Table 1-1) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; MAD -33.68 / -32.87 [main_injector_1994/12_appendix_lattice_files p. 529]; -33.65 / -32.87 [main_injector_1994/05_ch3.1b_magnets p. 200]; effective -77 (H, 150 GeV) / -55 (V, near 20 GeV) with saturation and eddy currents [main_injector_1994/05_ch3.1b_magnets p. 200] |
| TENG | 17.772 / 17.818 [teng_transition_design p. 12, 14] | $\gamma_t^2$ = -1811 (mid-D insertion), -4778 (mid-F) [teng_transition_design p. 12, 14, 16]; normal-cell ring $\gamma_t^2$ = 204.27 [teng_transition_design p. 13, 15] | Note: -5.52e-4, -2.09e-4 | 179.86 / 281.45 (mid-D); 282.08 / 179.88 (mid-F) [teng_transition_design p. 14, 16] | 44.53 (mid-D), 45.62 (mid-F) [teng_transition_design p. 14, 16] | not given |
| TRB | "slightly higher than 18" [trbojevic_transition_design p. 3] | 18.27 i [trbojevic_transition_design p. 3] | Note: about -3.0e-3 | 75 / 78 [trbojevic_transition_design p. 3] | -2.7 to +2.7 [trbojevic_transition_design p. 3] | -35.5 / -26.8 [trbojevic_transition_design p. 3] |
| GUP | regular lattice $\nu_x$ about 11.25 (fig.) [gupta_transition_design p. 3] | regular lattice about 10.4 (fig.); optimized lattice not stated [gupta_transition_design p. 3] | not given | regular about 26 / 27.5; optimized about 30 / 37.5 (fig.) [gupta_transition_design p. 3] | regular about 1.6; optimized -4.3 to +7.3 (fig.) [gupta_transition_design p. 3] | not given |

Note (not in source): $\alpha_c = 1/\gamma_t^2$ for the entries marked
"Note": 1/5.446² = 0.0337; 1/5.47² = 0.0334; 1/6.36² = 0.0247;
1/15.17² = 4.34e-3; 1/18.6² = 0.00289; 1/21.6² = 0.00214;
1/13.5² = 5.5e-3 (EP bound). Transition energies printed in GeV converted
with $\gamma_t = 1 + T/m_pc^2$ (kinetic): 4.2 GeV → 5.48; 12 GeV → 13.79;
12.5 GeV → 14.32; 13 GeV → 14.86; 13.3 GeV → 15.17. If Eldred-Valishev's
values are total energies, 12.5 GeV → 13.32 and 13 GeV → 13.86. Teng:
$\gamma_t = i\sqrt{1811} = 42.6\,i$ and $i\sqrt{4778} = 69.1\,i$; normal
ring $\gamma_t = \sqrt{204.27} = 14.29$. J-PARC MR: $i/\sqrt{0.001} = 31.6\,i$.
Target ring: $\gamma$ at 8 GeV is 9.526, so $\alpha_c < 1/9.526^2 = 0.01102$.
SE-RCS: $1/\sqrt{3.0\times10^{-3}}$ = 18.26 (transition at 16.2 GeV
kinetic, above both the 8 GeV and the 12 GeV options, $\gamma$ = 9.53 and
13.8); SE-AR: $1/\sqrt{8.2\times10^{-3}}$ = 11.04, above $\gamma$ = 3.13 at
2 GeV. Present Booster: $1/5.478^2$ = 0.0333.

Note (not in source): SE-RCS against the target ring. The SE-RCS reaches
$\beta_{max}$ = 19 m with arc FODO half-cells of about 4.3 to 4.5 m (fig.),
i.e. $\beta_{max}/L_{half}$ about 4.3; its source states that peak beta in a
FODO cell is proportional to cell length and uses many alternating
quadrupoles for that reason [syphers_eldred_rcs_design p. 36]. Its
$\alpha_c$ = 3.0e-3 is 3.7 times below the 0.0110 limit of the target ring.
Scaled to 474.2 m with the same 8 superperiods, the superperiod would be
474.2/8 = 59.3 m instead of 71.25 m; this scaling is mine, the source treats
only 570 m. Its dipoles at 1.0 T need $2\pi \times 29.65$ = 186.3 m of bend
(39 % of 474.2 m); at the 1.4 T limit 133.1 m.

Note (not in source): the PIP-II injection foil sits in L11 at
$D_x \approx$ 2.2 m [johnson_pip2_injection p. 8], while the PIP-II CDR
gives about 1.2 m in the long straights and 2.18 m at the foil
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53, 60]; the
foil value agrees in both sources. The present ring therefore injects at
non-zero dispersion; requirement 14 asks for $D_x'$ = 0 at the centre of
the new injection section.

Note (not in source): the two MI-94 lattice versions. Table 1-1 (chapter 1,
dated November 1995) prints $\beta_{max}$ = 57 m and $\gamma_t$ = 21.8; the
text of section 2.1 (August 1994) gives 58 m in the cells; the MAD 8 run of
9 September 1994 (beam line MI_19, file suffix 425_415) gives 60.00 m
horizontal and 63.08 m vertical, $\gamma_t$ = 21.60 and $\alpha_c$ =
2.143e-3 ($1/21.599969^2$ = 2.1434e-3, equal to the printed alfa). The
21.6 of the MAD run is also the value PD2 and PIP-II quote for the
operating MI (row MI). Thin-lens FODO check done on the source page: half-cell
17.2886 m at 90 deg gives $\beta_{max}$ = 59.0 m, $\beta_{min}$ = 10.1 m,
$\eta_{max}$ = 1.95 m, between the two printed versions. Transition at
$\gamma_t$ = 21.8: total energy 21.8 x 0.93827 = 20.45 GeV, kinetic
19.52 GeV, $p$ = 20.43 GeV/c. The MAD $\beta_{y,max}$ = 63.08 m sits at the
D quads M_113 and M_413 of the long arc, where $\beta_y$ drifts from 63.08 to
60.67 m along the arc; the arc optics is not exactly periodic
[main_injector_1994/12_appendix_lattice_files p. 511-517].

Note (not in source): reading of the J-PARC RCS peak beta. The parameter list
prints 26.3 m in both arc and insertion; the review figures (Wei Fig. 8, Tang
Fig. 3) show $\sqrt\beta$ near 6 $\sqrt{\mathrm m}$ in the straight, about
36 to 40 m. The figures may show an earlier version of the optics; the TDR
optics chapter figure is read in `reference_lattices.md`.

## Table 3. Magnets

Units: field in T; gradient in T/m; lengths in m; gap and bore in mm (full
vertical gap for dipoles; bore diameter for quadrupoles unless "pole radius"
is stated). Values converted from kG, G or inches show the printed value in
parentheses.

### Table 3a. Dipoles

| ID | number x length (m) | field at injection / peak (T) | bending radius (m) | gap (mm) | remarks |
|---|---|---|---|---|---|
| Target | not set | peak below 1.4 (requirement 2) | Note: at least 21.18 at 1.4 T | not set | Note: total dipole length at least 133.1 m at 1.4 T |
| BST-73 | 96 combined-function (48 F + 48 D) x 2.889612 (lattice model); effective $L_B$ 2.917 / 2.916 (F / D) [booster_1973/01_p001-053 p. 3, 14, 15]; 10 ft physical [booster_1973/01_p001-053 p. 3] | 0.0488 / 0.67 (printed 488 G / 6.7 kG) [booster_1973/01_p001-053 p. 7]; design peak F / D 0.72588 / 0.61727 (printed 7.2588 / 6.1727 kG) [booster_1973/01_p001-053 p. 14] | 41.211 (F) / 48.488 (D) at 8 GeV [booster_1973/01_p001-053 p. 15] | vertical F 41.7 / D 57.2 (printed 1.64 / 2.25 in) at magnet centre [booster_1973/01_p001-053 p. 12] | good-field width F 109 / D 76 (printed 4.3 / 3 in) [booster_1973/01_p001-053 p. 12]; gradient F / D 1.608 / -1.711 T/m (printed 16.0761 / -17.1101 kG/m), $k$ = 2.20 / -2.76 m$^{-1}$ [booster_1973/01_p001-053 p. 11, 14] |
| BST-400 | 96 x 2.9 (4 per cell) [booster_rookie_book/01_p001-046 p. 3]; physical length 10 ft [booster_rookie_book/01_p001-046 p. 20]; 2.89 m in the extraction-region drawing (Note on source page) [kapin_extraction p. 11]; 96 magnets [eldred_shiltsev_sc p. 2] | about 0.074 / 0.70 (printed 740 G / 7000 G) [booster_rookie_book/01_p001-046 p. 3] | not given (Note in source page: 44.31 if all 96 bend equally) | F 1.64 in high, D 2.25 in high (good field, 4.3 and 3.0 in wide) [booster_rookie_book/01_p001-046 p. 17]; "vertical 1.6 in (D magnet) / 2.2 in (F magnet)" [protondriver2_2002/01_ch01-03_layout_optics p. 12]; full gap at beam centre 1.64 in = 41.7 mm (F), 2.25 in = 57.15 mm (D), half-gaps 20.8 / 28.6 mm [kapin_extraction p. 7, 8, 22] | laminations inside vacuum, no separate chamber [booster_rookie_book/01_p001-046 p. 20]; outer cross section 18.0 x 13.0 in (457 x 330 mm), coil spacing 6.50 in (F) / 6.0 in (D), 24 (F) / 28 (D) turns per coil, tapered (hyperbolic-like) poles [kapin_extraction p. 8]; 1968 design magnets 24 x 16 in with 2.0 / 2.5 in gaps [kapin_extraction p. 7]; resonant network Q = 40, 15 Hz biased sine [eldred_shiltsev_sc p. 2] |
| BST-PIP2 | 96 x 2.89 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 69]; the combined-function magnets next to the L11 injection straight shortened by about 0.75 m (short D "BGDS"/GMDS about 2.1 m) [johnson_pip2_injection p. 9, 10, 24] | not given; peak $\dot B$ 35 T/s [syphers_eldred_rcs_design p. 37] | not given | half-gap F 21 / D 29 (impedance model) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 69]; D pole-tip separation 2.25 in (±28.6 mm) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55] | 20 Hz needs about 3.9 % more magnet power [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77]; three D types (standard, short, wide-gap) modelled with 2D field maps and 3D OPERA [johnson_pip2_injection p. 23]; working specification for a new gradient-magnet aperture 2.5 to 3 in; extraction-region F and D magnets need at least 5 mm larger half-gaps (+10 mm full gap) [kapin_extraction p. 4, 20]; extraction-region radiation about 600 mR at 1 ft at 15 Hz, about 33 % more expected at 20 Hz [kapin_extraction p. 5] |
| PD2 | B1 20 x 5.646 [protondriver2_2002/01_ch01-03_layout_optics p. 19, 27] (5.72 in Table 5.2.1 [protondriver2_2002/03_ch05_technical_systems p. 64]); B2 10 x 1.188 [protondriver2_2002/01_ch01-03_layout_optics p. 19] ("approximately 1 m (1.06 m)" [protondriver2_2002/03_ch05_technical_systems p. 74]) | 0.2 / 1.5 [protondriver2_2002/01_ch01-03_layout_optics p. 19]; peak 1.49 [protondriver2_2002/01_ch01-03_layout_optics p. 27] | 19.77 [protondriver2_2002/01_ch01-03_layout_optics p. 19] (Note: 124.8/2π = 19.86; 29.65/1.49 = 19.90) | good field 101.6 x 152.4 (V x H, printed 4 in x 6 in); physical aperture 101.6 x 273.1 [protondriver2_2002/03_ch05_technical_systems p. 64] | dipoles fill 26.32 % of C [protondriver2_2002/01_ch01-03_layout_optics p. 27]; 0.35 mm laminations; 5170 A peak [protondriver2_2002/03_ch05_technical_systems p. 64] |
| PD2-MM | 16 x 7.780 | 1.49 peak | not given | not given | (all [protondriver2_2002/01_ch01-03_layout_optics p. 41]) |
| PD2-IG | 18 x 7.88 + 12 x 2.95 | 1.26 peak | not given | not given | (all [protondriver2_2002/01_ch01-03_layout_optics p. 41]) |
| SE-RCS | 64 (8 per superperiod) [syphers_eldred_rcs_design p. 37]; length not printed (about 2.4 to 2.5, fig. [syphers_eldred_rcs_design p. 36]; Note: 2.91 needed at 1.0 T) | 0.31 / 1.0 [syphers_eldred_rcs_design p. 15, 37] | Note: 29.65 | vertical aperture 4.4 to 6.2 cm [syphers_eldred_rcs_design p. 32]; beam pipe 7.0 cm diameter, printed "7.0 cm or 2.25"" [syphers_eldred_rcs_design p. 37] | peak $\dot B$ 43 T/s, about 25 % above the PIP-II Booster (35 T/s) [syphers_eldred_rcs_design p. 37]; ceramic pipe with a 10 µm Fe or Ni inner layer and brazed metal flanges, eddy heating below 15 °C up to 30 Hz [syphers_eldred_rcs_design p. 38]; "aperture and field strengths comparable to the Main Injector" [syphers_eldred_rcs_design p. 37] |
| SE-RCS-30 | as SE-RCS | 1.0 peak | as SE-RCS | as SE-RCS | 65 T/s (all [syphers_eldred_rcs_design p. 40]) |
| SE-RCS-12 | as SE-RCS | 1.4 peak | as SE-RCS | as SE-RCS | 49 T/s printed (Note on source page: about 72 T/s for a sine from 0.31 T) (all [syphers_eldred_rcs_design p. 40]) |
| SE-AR | 48 (12 per superperiod) [syphers_eldred_rcs_design p. 37] | 0.31 (DC or permanent) [syphers_eldred_rcs_design p. 37, 39] | not given | not given | SmCo permanent magnets suggested (about 5e9 rad before 1 % degradation); DC magnets in the injection straight [syphers_eldred_rcs_design p. 39] |
| NL | 100 x 2.13216 (effective) [nagaitsev_lebdev_rcs p. 5, 28] | 0.2184 / 0.87375 [nagaitsev_lebdev_rcs p. 28] (injection value inconsistent with 2 GeV, Note: should be 0.274) | 33.9 [nagaitsev_lebdev_rcs p. 10] | 44; good field 40 diameter [nagaitsev_lebdev_rcs p. 28] | 24 turns per pole, 667 A peak, 0.35 mm M17 [nagaitsev_lebdev_rcs p. 28] |
| EV | not given | not given (Note: 1.134 at 11 GeV from $\rho$ = 35 m); ferrite-dipole saturation about 1.4 quoted [eldred_valishev_rcs p. 11] | 35 [eldred_valishev_rcs p. 19] | beampipe 50.2 diameter (5.02 cm baseline), 0.45 mm Inconel [eldred_valishev_rcs p. 16]; 5 cm arcs, 7.6 cm straights [eldred_valishev_rcs p. 18] | |
| EP | 48 (2 per half cell, Note in source page) [padidar_lattice_optimization p. 6]; length $\le$ 5 [padidar_lattice_optimization p. 7] | 1.4 peak bound [padidar_lattice_optimization p. 4] | $\ge$ 21.2 [padidar_lattice_optimization p. 4, 8] | not given | |
| CHOU | 24 x 5.2 [chou_rcs p. 2] | 1.5 peak [chou_rcs p. 2] | Note: 19.86 | 75 (printed 7.5 cm) [chou_rcs p. 2] | |
| JP-RCS | 24 [jparc_tdr/12_ch10a_parameter_list p. 742]; core 3.000 [jparc_tdr/12_ch10a_parameter_list p. 742] vs 2.770 [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428, 431] | 0.27 / 1.1 [jparc_tdr/12_ch10a_parameter_list p. 742; jparc_tdr/01_ch1_overview_and_contents p. 49]; 0.273 / 1.095 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 159]; "1.4 T, 25 Hz" [wei_ring_design/01_p001-028 p. 20] | 12.578 [jparc_tdr/12_ch10a_parameter_list p. 742; jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428]; 11.65 [jparc_tdr/13_ch10b_parameter_list p. 778]; 11.5985 [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 448] | 210 [jparc_tdr/12_ch10a_parameter_list p. 742; jparc_tdr/01_ch1_overview_and_contents p. 50] | good field 240 [jparc_tdr/01_ch1_overview_and_contents p. 50]; ceramic duct ellipse 240 x 187 [jparc_tdr/13_ch10b_parameter_list p. 764] |
| JP-MR | 96 x 5.85 [jparc_tdr/13_ch10b_parameter_list p. 771] | 0.143 / 1.9 [jparc_tdr/13_ch10b_parameter_list p. 771] | 89.381 [jparc_tdr/13_ch10b_parameter_list p. 771] | 106 [jparc_tdr/13_ch10b_parameter_list p. 771] | 0.3 Hz slow ramp |
| SNS RCS version | not given | not given | not given | pole gap 198; ceramic chamber 314 x 168 inside [wei_ring_design/01_p001-028 p. 11] | |
| MI | not given | not given | not given | pole gap 53.1 (printed 5.31 cm) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148] | elliptical chamber 50.8 x 123 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148] |
| MI-94 | 216 x 6.096 (IDA/IDB) + 128 x 4.064 (IDC/IDD), magnetic lengths at 120 GeV [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 26; main_injector_1994/04_ch3.1a_magnets p. 142]; printed 6.1 / 4.1 in Table 1-1 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; built curved, sagitta 16 / 7 mm [main_injector_1994/04_ch3.1a_magnets p. 138, 142] | 0.10 at 8.9 GeV/c / 1.72 at 150 GeV/c (printed 1.0 / 17.2 kG) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; 1.72 at 9375 A [main_injector_1994/04_ch3.1a_magnets p. 142] | Note: 292.4 (1836.9 m / 2π, Note on source page) | 50.8 [main_injector_1994/04_ch3.1a_magnets p. 142]; beam tube 16 gauge 316L ellipse, outer about 4.835 x 2.105 in (122.8 x 53.5 mm) [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 260]; beampipe 5.08 x 12.3 cm full height x width [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 117] | good field ($10^{-4}$, half-width) ±44 mm at injection, ±43 at transition, ±37 at 120 GeV, ±25 at 150 GeV (sextupole subtracted), against ±17 mm needed for 40π, 0.4 eV s at injection [main_injector_1994/04_ch3.1a_magnets p. 146, 149]; 4 turns per pole, 1.52 mm laminations [main_injector_1994/04_ch3.1a_magnets p. 138]; slow ramp, 4.5 T/s assumed for eddy currents [main_injector_1994/04_ch3.1a_magnets p. 159]; one bus of 344 dipoles, 0.67 H, 12 supplies in series, about 12 kV peak [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 278, 284] |
| TENG | not given x 6.0706 [teng_transition_design p. 13] | 1.9225 peak (printed 19.225 kG) [teng_transition_design p. 12, 13] | not given | not given | 400 GeV slow ring |
| GUP | ISR combined-function, two 2.5 m blocks per magnet [gupta_transition_design p. 2] | not given | not given | not given | field indices -229.4 and +218.7 [gupta_transition_design p. 2] |

Review guidance on dipole field (not a machine row): about 1 T recommended
for a linear inductance [tang_ring_design p. 19]; RCS limits about 1.2 T and
about 50 T/s [wei_ring_design/01_p001-028 p. 21]; laminated magnets with
water-cooled stranded coils up to 50 Hz and up to 1.5 T
[wei_ring_design/02_p026-050 p. 42]. Details in `magnets_rapid_cycling.md`.

Note (not in source): peak $\dot B$ of a sine ramp is $\pi f (B_{max} -
B_{min})$. Target ring at 1.4 T and 20 Hz: $B_{inj}$ = 0.2305 T, $\dot B$ =
π x 20 x 1.1695 = 73.5 T/s, above Wei's 50 T/s guidance. At 1.2 T: 0.1975 T
injection, 63.0 T/s. J-PARC RCS: π x 25 x (1.1 - 0.27) = 65.2 T/s. PD2:
π x 15 x (1.5 - 0.2) = 61.3 T/s (sine only; the source uses a dual-harmonic
ramp). SE-RCS: π x 20 x (1.0 - 0.31) = 43.4 T/s, matching the printed
43 T/s [syphers_eldred_rcs_design p. 37]. PIP-II Booster: the printed
35 T/s [syphers_eldred_rcs_design p. 37] corresponds to a swing of
35/(π x 20) = 0.56 T; with a peak near 0.7 T [booster_rookie_book/01_p001-046
p. 3] and the 0.8/8 GeV rigidity ratio 1/6.075, π x 20 x 0.7 x (1 - 0.165)
= 36.7 T/s, consistent. Target ring at 20 Hz from 0.8 GeV: 52.5 T/s at
1.0 T peak, 63.0 T/s at 1.2 T, 73.5 T/s at 1.4 T, i.e. 1.2 to 1.7 times
the SE-RCS value and 1.5 to 2.1 times the PIP-II Booster value. The larger
swing comes from the lower injection energy (rigidity ratio 6.07 against
3.19 for 2 to 8 GeV).

### Table 3b. Quadrupoles and sextupoles

| ID | quadrupoles: number x length (m) | peak gradient (T/m) | bore | families | sextupoles |
|---|---|---|---|---|---|
| BST-73, BST-400 | none (combined-function gradient magnets); correction packages in every straight [booster_rookie_book/02_p047-086 p. 48] | gradient in dipoles, see Table 3a | | | sextupoles in long and short straights [booster_rookie_book/02_p047-086 p. 52]; sextupole and octupole currents programmed over the cycle; injection chromaticity -4 / -16 in operation [eldred_shiltsev_sc p. 2, 5] |
| PD2 | QF 44 x 1.262 (1.261 in Table 2.2), QD 44 x 1.126 [protondriver2_2002/01_ch01-03_layout_optics p. 19, 27]; steel length 1.2 [protondriver2_2002/03_ch05_technical_systems p. 71]; trims QFT, QDT 48 x 0.200 [protondriver2_2002/01_ch01-03_layout_optics p. 27] | ±10.02 [protondriver2_2002/01_ch01-03_layout_optics p. 27]; 10 [protondriver2_2002/01_ch01-03_layout_optics p. 19]; 9.5626 [protondriver2_2002/03_ch05_technical_systems p. 71] | inscribed radius 88 (printed 8.8 cm), pole tip 0.84 T [protondriver2_2002/03_ch05_technical_systems p. 71] | 2 main-bus types (QF, QD equal and opposite) plus trims [protondriver2_2002/01_ch01-03_layout_optics p. 27] | SF, SD 20 + 20 x 0.300 m, $B''$ = 49.10 / -71.05 T/m² [protondriver2_2002/01_ch01-03_layout_optics p. 27] |
| PD2-MM | QF, QD 36 + 36 x 1.059 | 10.29 / -10.07 | not given | 2 | not given (all [protondriver2_2002/01_ch01-03_layout_optics p. 41]) |
| PD2-IG | 102 quads of 0.50 to 1.00 m plus 42 trims of 0.24 m | ±8.13 (trims ±2.03) | not given | 7 main + 2 trim | HS1, VS1, HS2, VS2: 60 x 0.25 m, 16.86 / 24.70 T/m² (all [protondriver2_2002/01_ch01-03_layout_optics p. 41]) |
| SE-RCS | 136 (17 per superperiod) [syphers_eldred_rcs_design p. 37] | 14 at 8 GeV; 20 for the 12 GeV option [syphers_eldred_rcs_design p. 37, 40] | not given (beam pipe 7.0 cm) [syphers_eldred_rcs_design p. 37] | not given | not given; space left for dipole, tune and chromaticity correctors [syphers_eldred_rcs_design p. 36] |
| SE-AR | 100 (25 per superperiod) [syphers_eldred_rcs_design p. 37] | 4.2 [syphers_eldred_rcs_design p. 37] | not given | not given | not given |
| NL | 130 [nagaitsev_lebdev_rcs p. 4] or 132 [nagaitsev_lebdev_rcs p. 26]; 0.659 (Table II) [nagaitsev_lebdev_rcs p. 5] vs 0.612 effective (Table V) [nagaitsev_lebdev_rcs p. 29] | 17.675 / -17.634 (printed 1.7675 / -1.7634 kG/cm) [nagaitsev_lebdev_rcs p. 5]; 17.43 [nagaitsev_lebdev_rcs p. 29] | pole radius 25; 45 for Q3-Q6 and Q11-Q14 [nagaitsev_lebdev_rcs p. 16, 23, 29] | not given | not given |
| EV | not given | not given | not given | not given | not given |
| EP | 216 (9 per half cell, Note in source page) [padidar_lattice_optimization p. 6]; length $\le$ 5 [padidar_lattice_optimization p. 7] | bound $K_1 \le$ 1.2 m$^{-2}$ [padidar_lattice_optimization p. 4, 7] (Note: 35.6 T/m at 8 GeV) | not given | not given | not given |
| CHOU | 96 x 1.238 (QF and QD identical) [chou_rcs p. 2] | 10.26 [chou_rcs p. 2] | not given | 1 type | 24 HS + 24 VS [chou_rcs p. 2] |
| JP-RCS | 60 [jparc_tdr/12_ch10a_parameter_list p. 743]; 4 types, counts 33 / 3 / 12 / 12, cores 0.7 / 0.9 / 0.5 / 0.9 [jparc_tdr/12_ch10a_parameter_list p. 743] | 4.21 (QDN, 3 GeV) [jparc_tdr/12_ch10a_parameter_list p. 743]; 4.6 [jparc_tdr/01_ch1_overview_and_contents p. 49]; 4.63 (type A) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428] | 290 / 330 / 330 / 410 by type [jparc_tdr/12_ch10a_parameter_list p. 743]; 290, 330, and 410 at injection and extraction [jparc_tdr/01_ch1_overview_and_contents p. 50] | 7 [jparc_tdr/12_ch10a_parameter_list p. 743; jparc_tdr/01_ch1_overview_and_contents p. 50] | 18 in 3 families, bore 290 / 330 [jparc_tdr/12_ch10a_parameter_list p. 744; jparc_tdr/01_ch1_overview_and_contents p. 50] |
| JP-MR | 216, lengths 0.86 to 1.86 [jparc_tdr/01_ch1_overview_and_contents p. 52; jparc_tdr/13_ch10b_parameter_list p. 771] | 18 (range 1.35 to 18) [jparc_tdr/13_ch10b_parameter_list p. 771] | 130 [jparc_tdr/13_ch10b_parameter_list p. 771] | 11 | 72 (3 families x 24), 0.7 m, 230 T/m² max, bore 136 [jparc_tdr/13_ch10b_parameter_list p. 771] |
| MI | regular quad bore 83.48; large-aperture quad 102.24, 2.134 m, 19.6 T/m [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 190] | 19.6 (LAQ) | see left | not given | not given |
| MI-94 | 208: 128 recycled Main Ring BQB x 2.134 (84"), 32 new IQC x 2.539 (100"), 48 new IQD x 2.945 (116") [main_injector_1994/05_ch3.1b_magnets p. 187]; Table 1-1: 128 / 32 / 48 of 2.13 / 2.54 / 2.95 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; 2.13 m in normal cells, 2.95 m in suppressors, 2.54 m at the boundary [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18] | 20 at 150 GeV (printed 200 kG/m) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; 19.6 at 3630 A [main_injector_1994/05_ch3.1b_magnets p. 187] | pole radius 41.74 (printed 1.643 in) [main_injector_1994/05_ch3.1b_magnets p. 187] (Note: 83.48 diameter, as in row MI) | 2 busses (F and D); gradient differences between cell types made by quadrupole length [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 18] | 108 chromaticity sextupoles, 0.457 m steel, 120 T/m² at 300 A, 55 T m/m² integrated, two loops of 54 [main_injector_1994/05_ch3.1b_magnets p. 200, 205; main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 288]; also 16 trim quads, 16 skew quads, octupoles 62 [main_injector_1994/05_ch3.1b_magnets p. 207-208] or 66 [main_injector_1994/04_ch3.1a_magnets p. 141] |
| TENG | 2.1336 per normal-cell quad [teng_transition_design p. 13] | ±21.3 (printed ±213.0 kG/m) [teng_transition_design p. 12, 13] | not given | not given | not given |

Note (not in source): pole-tip fields: PD2 10.02 x 0.088 = 0.88 T (source
prints 0.84 T at 9.5626 T/m: 9.5626 x 0.088 = 0.84 T); NL 17.43 x 0.025 =
0.44 T; Chou bore not given; J-PARC RCS type A 4.63 x 0.145 = 0.67 T. EP
$K_1$ bound at 8 GeV: 1.2 m$^{-2}$ x 29.65 T m = 35.6 T/m. MI-94: 19.6 x
0.04174 = 0.82 T pole tip at 150 GeV/c; at 8.9 GeV/c the gradient scales
with $B\rho$ (29.69 / 500.3 T m), 20 x 0.0593 = 1.19 T/m.

Note (not in source): MI-94 dipole checks. $B\rho$ = 29.69 T m at
8.9 GeV/c and 500.3 T m at 150 GeV/c; total magnetic dipole length
216 x 6.096 + 128 x 4.064 = 1836.9 m (55.3 % of C), $\rho$ = 292.4 m,
$B$ = 0.1015 T and 1.711 T, consistent with the printed 1.0 kG and 17.2 kG
(the source page does this check). The MI dipole at 1.72 T is above the
1.4 T limit of the target ring and ramps at about 3 to 4.5 T/s (270 GeV/c/s
x 3.3356 / 292.4 = 3.1 T/s on the linear ramp; 4.5 T/s assumed for eddy
currents), against 73.5 T/s for the target ring at 1.4 T and 20 Hz. The
50.8 mm MI dipole gap here differs from the 53.1 mm pole gap quoted for the
operating MI in row MI.

## Table 4. RF

Units: frequency in MHz; voltage in kV (total per turn unless "per
cavity"); cavity length in m.

| ID | harmonic $h$ | frequency range (MHz) | peak voltage (kV) | cavities | per cavity (kV) | cavity length (m), bore |
|---|---|---|---|---|---|---|
| Target | not set | Note: 44.705 to 52.812 if $h$ = 84 | Note: at least 738 kV/turn energy gain at 20 Hz; 1044 at $\phi_s$ = 45 deg | not set | | |
| BST-73 | 84 (1113 in Main Ring) [booster_1973/02_p054-097 p. 85] | 30.067 to 52.812 [booster_1973/02_p054-097 p. 85] | 810 kV/turn peak, just before mid-acceleration [booster_1973/02_p054-097 p. 74] | 16, two per 6 m straight in 8 straights [booster_1973/02_p054-097 p. 85] | 54 across 2 gaps [booster_1973/02_p054-097 p. 86] | 2.4; 38.4 m total [booster_1973/02_p054-097 p. 85]; aperture 2.25 in [booster_1973/01_p001-053 p. 13] |
| BST-400 | 84 [booster_rookie_book/01_p001-046 p. 3] | 37.77 [booster_rookie_book/01_p001-046 p. 3] or 37.86 [booster_rookie_book/01_p001-046 p. 26] to 52.81; 37.77 to 52.81 [eldred_shiltsev_sc p. 2] | 860 [booster_rookie_book/01_p001-046 p. 3]; 1100 maximum (2019) [eldred_shiltsev_sc p. 2]; about 1.1 MV for the first 8 ms, about 0.75 MV near transition (fig.) [eldred_shiltsev_sc p. 2]; bunch rotation: raised to 650, dropped to 130 about 2 ms before extraction [eldred_shiltsev_sc p. 2-3] | 17 [booster_rookie_book/01_p001-046 p. 3, 30] | not given | bore 2 1/4 in [booster_rookie_book/01_p001-046 p. 30] |
| BST-PIP2 | 84 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71; bar_rf_booster_tunnel p. 10] | 44.7 to 52.8 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; 44.705 at injection [bar_rf_booster_tunnel p. 10] | 1200 required [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; about 1250 installed with one cavity off; 1180 in simulations [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]; max accelerating 738 kV/turn [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73]; at least 1200 for 20 Hz [eldred_valishev_rcs p. 17] | 22 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64; bar_rf_booster_tunnel p. 5, 16]; RF1 to RF20 and future RF21, RF22 in periods 14 to 24 on the ring map [johnson_pip2_injection p. 5] | > 50 [bar_rf_booster_tunnel p. 5]; 60 [eldred_valishev_rcs p. 17; syphers_eldred_rcs_design p. 37-38] | 2.35 flange to flange [bar_rf_booster_tunnel p. 5, 6]; 2.25 with 5.7 cm full aperture [eldred_valishev_rcs p. 17, 18]; 2.5 flange to flange [syphers_eldred_rcs_design p. 37-38] |
| BAR | 86; second system 4 or 5 | 44.705; 2.079 or 2.599 | 200; 20 | 4 Booster-type; 2 Recycler-type | 50; 10 | not given (all [bar_rf_booster_tunnel p. 11, 12]) |
| PD2 | 84 [protondriver2_2002/02_ch04_beam_dynamics p. 51] | 42 to 53 [protondriver2_2002/02_ch04_beam_dynamics p. 51]; 42.0828 to 52.52 [protondriver2_2002/03_ch05_technical_systems p. 55] | 1050 max [protondriver2_2002/02_ch04_beam_dynamics p. 51]; about 1000 at 5 ms [protondriver2_2002/03_ch05_technical_systems p. 57] | 20 (22 for a pure sine ramp) [protondriver2_2002/02_ch04_beam_dynamics p. 51] | 50 effective [protondriver2_2002/03_ch05_technical_systems p. 57]; prototype 55, about 65 expected [protondriver2_2002/03_ch05_technical_systems p. 58-59] | 2.35 [protondriver2_2002/01_ch01-03_layout_optics p. 24]; bore 5 in [protondriver2_2002/03_ch05_technical_systems p. 58] |
| PD1 | not given | 53 [protondriver2_2002/01_ch01-03_layout_optics p. 10] | not given | not given | not given | not given |
| SE-RCS | 101, if the 53 MHz structure is kept [syphers_eldred_rcs_design p. 33] | 50.326 to 52.812 [syphers_eldred_rcs_design p. 38]; slew 248 MHz/s max [syphers_eldred_rcs_design p. 38] | 1200 [syphers_eldred_rcs_design p. 15, 38]; maximum acceleration rate 380 GeV/s (Table VI) or 381 (Table VII) [syphers_eldred_rcs_design p. 38, 40]; average beam current 3.0 A [syphers_eldred_rcs_design p. 38] | 20 at 60 kV (20 to 22 in the text) [syphers_eldred_rcs_design p. 38] | 60 [syphers_eldred_rcs_design p. 37-38] | 2.5 flange to flange (existing Booster cavity); perpendicular-biased cavities give the same voltage in half the length [syphers_eldred_rcs_design p. 37-38] |
| SE-RCS-30 | 101 | 50.326 to 52.812; slew 372 MHz/s | 1900; 572 GeV/s | 32 | 60 | (all [syphers_eldred_rcs_design p. 40]) |
| SE-RCS-12 | 101 | 50.326 to 52.965; slew 325 MHz/s | 2100; 633 GeV/s | 35 | 60 | (all [syphers_eldred_rcs_design p. 40]) |
| NL | 98; second harmonic 196 [nagaitsev_lebdev_rcs p. 3, 13] | 50.33 to 52.81; 100.66 to 105.62 [nagaitsev_lebdev_rcs p. 13] | 1600 max, 1200 used; second harmonic 700 [nagaitsev_lebdev_rcs p. 12, 13] | 16; 10 [nagaitsev_lebdev_rcs p. 13] | Note: 100; 70 | not given |
| EV | not given | not given | up to 2000 with beam loading [eldred_valishev_rcs p. 17] | not given | not given | perpendicular-biased cavity: similar voltage over half the length of the Booster cavity [eldred_valishev_rcs p. 17] |
| EP | not given | not given | not given | not given | not given | RF straight 6 to 7.5 m [padidar_lattice_optimization p. 8] |
| CHOU | 90 [chou_rcs p. 1] | Note: 50.6 to 53.1 | not given | not given | not given | not given |
| JP-RCS | 2; second harmonic 4 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157] | 1.23 to 1.67; 2.46 to 3.34 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157; jparc_tdr/13_ch10b_parameter_list p. 756, 778]; 1.36 to 1.86 [jparc_tdr/01_ch1_overview_and_contents p. 49] | 450 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157; jparc_tdr/13_ch10b_parameter_list p. 756]; 467 [jparc_tdr/01_ch1_overview_and_contents p. 49]; Note: 495 = 11 x 45 [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 581] | 11 (+1) [jparc_tdr/01_ch1_overview_and_contents p. 49; jparc_tdr/13_ch10b_parameter_list p. 756] | 43 (3 gaps) [jparc_tdr/13_ch10b_parameter_list p. 757]; 42 (14 kV/gap) [jparc_tdr/01_ch1_overview_and_contents p. 49]; 45 [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 581] | 1.966 [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 580, 581]; "500 mm long" [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603]; MA-loaded, about 25 kV/m (fig.) [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 576] |
| JP-MR | 9 [jparc_tdr/13_ch10b_parameter_list p. 778] | 1.67 to 1.72 [jparc_tdr/13_ch10b_parameter_list p. 778] | 280 [jparc_tdr/13_ch10b_parameter_list p. 778] | 6 (10 in phase II) [jparc_tdr/13_ch10b_parameter_list p. 778]; 7 [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 575] | 47 (16 kV/gap) [jparc_tdr/01_ch1_overview_and_contents p. 52] | 1.846 [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 579, 580] |
| SNS | not given | not given | 60 [wei_ring_design/02_p026-050 p. 33] | not given | not given | not given |
| CSNS | not given | not given | not given | 9 [tang_ring_design p. 5] | not given | not given |
| ISIS upgrade | 2 and 4 | not given | not given | six h = 2 plus four h = 4 [tang_ring_design p. 16] | not given | not given |
| MI | 588 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 152, 159] | 52.813 to 53.104 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159] | 4400, 18 stations at up to 240 kV (PIP-II) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]; 4700 with 20 cavities (PD2 upgrade) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159, 161] | 18 (PIP-II) / 20 (PD2 upgrade), origins as left | up to 240 per station [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84] | not given |
| MI-SE | 588 [syphers_eldred_rcs_design p. 41] | 52.617 to 53.104; slew 1.6 MHz/s; range extended for 6 GeV injection [syphers_eldred_rcs_design p. 42-43] | 4800 peak, 2700 accelerating for 240 GeV/s [syphers_eldred_rcs_design p. 15, 43]; at least 6750, 7500 total for a 600 GeV/s ramp [syphers_eldred_rcs_design p. 48] | at least 31 stations at 240 kV for 600 GeV/s, up to 33 fit in MI-60 [syphers_eldred_rcs_design p. 48] | 240 [syphers_eldred_rcs_design p. 48] | not given; peak beam power 7.1 MW, average 3.6 MW, average beam current 2.7 A [syphers_eldred_rcs_design p. 43] |
| MI-94 | 588 = 7 x 84 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303] | 52.8 to 53.1 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] | 4000 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; 4.0 MV at the transition frequency with one cavity off [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]; 400 kV assumed in the instability calculations [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116]; tracking used 18 x 21.8 kV at 8.9 GeV and 18 x 55.5 kV at 120 GeV [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27]; acceleration 240 GeV/s [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 13] | 18 recycled Main Ring 53 MHz cavities, all in straight MI-60 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 13; main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303] | at most 150 at injection (tuner sparking), at most 240 at the transition frequency [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]; 112 kW RF power per cavity at 240 GeV/s [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303, 306] | overall cavity length printed 71 1/4, unit not printed [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 307] (Note: 1.810 m if inches); centre spacing 2.823 m = $\lambda_{RF}/2$ [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 305]; MAD cavity pitch 2.8225 m, 18 cavities in 69 m [main_injector_1994/12_appendix_lattice_files p. 507, 528-529]; bore not given |

Review guidance on cavity gradient (not a machine row): ferrite cavities
about 10 kV/m, 1 to 20 MHz; magnetic-alloy prototypes 50 kV/m
[wei_ring_design/01_p001-028 p. 17]; two-gap ferrite cavity about 3 m long
gives about 24 kV; MA cavities 20 to 40 kV/m [tang_ring_design p. 16];
MA over 50 kV/m, possibly over 100 kV/m [jparc_tdr/01_ch1_overview_and_contents
p. 50]. Details in `rf_acceleration_and_ramp.md`.

Note (not in source): checks for Table 4.
- Chou: $f_{rev} = \beta c/C$ = 0.94764 x 299792458/505.294 = 562.2 kHz at
  2 GeV and 590.0 kHz at 8 GeV; x 90 = 50.6 and 53.1 MHz.
- NL: 1600/16 = 100 kV and 700/10 = 70 kV per cavity.
- Present Booster cavities in the target ring: 1.2 MV / 22 = 54.5 kV each;
  22 x 2.35 m = 51.7 m of straight. With the 60 kV per 2.25 m figure
  [eldred_valishev_rcs p. 17], 1.2 MV needs 20 cavities, 45 m.
- J-PARC RCS: 11 x 1.966 m = 21.6 m for 450 to 495 kV; the per-length
  gradient 45/1.966 = 22.9 kV/m.
- MI-94: energy gain per turn at 240 GeV/s is 240e9 x 3319.4 / 2.998e8 =
  2.66 MeV, $\sin\phi_s$ = 0.66 at 4 MV (the source page does this check);
  4.0 MV / 18 = 222 kV per cavity; 18 x 2.8225 m = 50.8 m of cavity pitch.
  The target ring needs at least 738 kV per turn at 20 Hz, about 28 % of
  the MI's per-turn gain, from a ring 7 times shorter.
- The J-PARC MR cavity count is 6 in the parameter list and the overview, 7
  in the RF chapter; the RF chapter also states that the RCS cavity band
  1.23 to 3.34 MHz covers both $h$ = 2 and $h$ = 4
  [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 575].

## Table 5. Beam parameters

Units: transverse emittance in π mm mrad (or "mm mrad" where the source has
no π, see Conventions), tagged (n) normalized, (u) unnormalized, (?) not
stated, with the fraction when printed; longitudinal emittance in eV s;
tune shift dimensionless, sign as printed; momentum acceptance as $\Delta
p/p$.

| ID | transverse beam emittance | ring acceptance (physical or dynamic) | collimator acceptance | space-charge tune shift | longitudinal emittance (eV s) | momentum acceptance |
|---|---|---|---|---|---|---|
| BST-73 | linac 10π mm mrad (?) at 203 MeV; at 8 GeV 0.725π (from 10π) or 6.5π (from 90π) [booster_1973/01_p001-053 p. 12] | 90π H / 40π V mm mrad (?) [booster_1973/01_p001-053 p. 12] | not given | limit 8e12 protons for $\Delta\nu$ = 1/4 with 40π filled [booster_1973/01_p001-053 p. 13] | not given | not given |
| BST-400 | 12π "mm rad" (n) [booster_rookie_book/01_p001-046 p. 3]; 15π mm mrad (n) [protondriver2_2002/01_ch01-03_layout_optics p. 18]; 2.0π mm mrad (n, rms), 12 for 95 % [eldred_shiltsev_sc p. 2]; linac H- 1 ± 0.2 (n, rms), 1.2 ± 0.2 after injection; extracted (n, rms) about 2.1 at 4.5e12, fit 1.7 + 2.1 (N/7e12)^4 [eldred_shiltsev_sc p. 7, 8] | physical 24.3π [tang_ring_design p. 8] | 15.0π [tang_ring_design p. 8]; vertical $A_y \simeq$ 20 to 25π mm mrad, collimator limited [eldred_shiltsev_sc p. 10] | about 0.65 peak about 1 ms after injection at 4.6e12, about 0.75 at 6.2e12, above 0.3 until about 6 ms (magnitude, vertical, computed from measured emittance and bunching factor) [eldred_shiltsev_sc p. 9]; bunching factor about 2.7 at injection, about 15 at transition (fig.) [eldred_shiltsev_sc p. 7] | 0.25 [booster_rookie_book/01_p001-046 p. 3]; 0.1 [protondriver2_2002/01_ch01-03_layout_optics p. 18]; about 0.08 (95 %) at injection, growing somewhat [eldred_shiltsev_sc p. 2] | about 2.5 MeV at 400 MeV [bar_rf_booster_tunnel p. 12] |
| BST-PIP2 | 16 mm mrad (n, 95 %) delivered [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; 15 mm mrad (n) [eldred_valishev_rcs p. 7]; MAD-X example 16e-6 m (n, 95 %) [booster_simplified_madx line 63]; linac 0.3 mm mrad (n, rms) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49]; painted 16π (n, 95 %) = 10.259π (u, 95 %) at 0.8 GeV, both planes; linac 0.3 (n, rms) = 0.19236 (u, rms), 1.1541 (u, 95 %) [johnson_pip2_injection p. 11]; 16π (n, 95 %) at 8 GeV in the extraction tracking [kapin_extraction p. 6, 10] | not given; extraction tracking: rms / 95 % / 100 % vertical beam half-size 2.4 / 5.9 / 9.0 mm at the extraction D magnet [kapin_extraction p. 9] | not given | -0.17 max required [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] | 0.1 (97 %) delivered per bunch [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; 4.8 meV s rms (instability model) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78] | about 4.5 MeV at 800 MeV [bar_rf_booster_tunnel p. 12]; bucket height 2.2e-3 at injection [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] |
| PD2 | injected 3π mm mrad (n, 95 %); circulating 40π (n, 100 %) [protondriver2_2002/01_ch01-03_layout_optics p. 19]; 40π (n, 95 %) used for tune shift [protondriver2_2002/02_ch04_beam_dynamics p. 43]; 40 mm mrad (n, 95 %) [eldred_valishev_rcs p. 7] | dynamic aperture > 120π [protondriver2_2002/01_ch01-03_layout_optics p. 19]; 250π advertised [protondriver2_2002/02_ch04_beam_dynamics p. 53]; good field 4 x 6 in [protondriver2_2002/01_ch01-03_layout_optics p. 19] | not given here (see `collimation_and_beam_loss.md`) | 0.24 max [protondriver2_2002/01_ch01-03_layout_optics p. 19]; -0.140 (x) / -0.234 (y) [protondriver2_2002/02_ch04_beam_dynamics p. 44] | 0.1 injected, 0.2 circulating (95 %) [protondriver2_2002/01_ch01-03_layout_optics p. 19] | ±1 % [protondriver2_2002/01_ch01-03_layout_optics p. 19] |
| PD1 | 60π mm mrad (n) [protondriver2_2002/01_ch01-03_layout_optics p. 10] | not given | not given | not given | not given | ±2.5 % [protondriver2_2002/01_ch01-03_layout_optics p. 23] |
| ICD-2 | 25 mm mrad (n) [eldred_valishev_rcs p. 7] | not given | not given | not given | not given | not given |
| SE-RCS | 24 mm mrad (n, 95 %) (Table IV); 24π mm mrad (p. 37) [syphers_eldred_rcs_design p. 32, 37] | beam pipe 7.0 cm from the 8σ beam at 2 GeV and $\beta$ = 30 m plus ±3 mm orbit [syphers_eldred_rcs_design p. 37] | at 3σ (with ±3 mm); collimator-to-pipe acceptance ratio 1.78 (J-PARC 1.5) [syphers_eldred_rcs_design p. 37] | 0.20 (Table IV), -0.2 (text) at 2 GeV with 35e12; -0.62 for the same ring at 0.8 GeV [syphers_eldred_rcs_design p. 32, 33] | not given | not given |
| NL | 22 mm mrad (n, 95 %) at injection [nagaitsev_lebdev_rcs p. 3] | 40 mm mrad (n) [nagaitsev_lebdev_rcs p. 3] | not given | 0.07 (KV-like, bunching factor 2.2) [nagaitsev_lebdev_rcs p. 3] | 0.35 to 0.4 (up to 0.6) [nagaitsev_lebdev_rcs p. 12]; bucket 0.38 at injection [nagaitsev_lebdev_rcs p. 3] | not given |
| EV | 24 mm mrad (n, 95 %) [eldred_valishev_rcs p. 15] | 79 mm mrad (n) ring acceptance [eldred_valishev_rcs p. 17] | not given | 0.35 at 1 GeV; 0.44 at 0.8 GeV; 0.044 per superperiod [eldred_valishev_rcs p. 15] | not given | $\delta_{max}$ = 0.5e-3 used in aperture example [eldred_valishev_rcs p. 15] |
| CHOU | not given | dynamic aperture 350π (units not printed) [chou_rcs p. 2] | not given | 0.15 at injection [chou_rcs p. 2] | not given | ±1 % used for chromatic checks [chou_rcs p. 2] |
| JP-RCS | linac < 4π mm mrad (n, 99 %) [jparc_tdr/12_ch10a_parameter_list p. 679]; painted 216π (u, at 0.4 GeV); 144π on the MR cycle [jparc_tdr/01_ch1_overview_and_contents p. 52]; extraction 81π (3 GeV users), 54π (to MR) [jparc_tdr/12_ch10a_parameter_list p. 741] | physical > 486π (u) [jparc_tdr/12_ch10a_parameter_list p. 741]; 486π [tang_ring_design p. 8] | 324π (u) [jparc_tdr/12_ch10a_parameter_list p. 741; tang_ring_design p. 8] | -0.15 with second harmonic [jparc_tdr/12_ch10a_parameter_list p. 741]; about 0.2 without, 0.15 with [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120]; 0.24 ($B_f$ 0.27) / 0.16 ($B_f$ 0.41) [jparc_tdr/01_ch1_overview_and_contents p. 50]; -0.22 on MR cycle [jparc_tdr/01_ch1_overview_and_contents p. 53]; 0.3 global, 0.1 per superperiod (operation) [eldred_valishev_rcs p. 15] | 3.5 injection, 5 extraction [jparc_tdr/12_ch10a_parameter_list p. 741]; 3.54 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157] | ±1 % [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119; jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156] |
| JP-MR | 54π (u) injection; 10π at 30 GeV; 6.1π at 50 GeV [jparc_tdr/01_ch1_overview_and_contents p. 52; jparc_tdr/13_ch10b_parameter_list p. 769] | 81π (u) [jparc_tdr/01_ch1_overview_and_contents p. 52] | 54π to 81π [jparc_tdr/01_ch1_overview_and_contents p. 52] | -0.062 / -0.166 [jparc_tdr/13_ch10b_parameter_list p. 770]; -0.14 design choice [jparc_tdr/01_ch1_overview_and_contents p. 51] | not given | not given |
| SNS (AR) | 120π µm (u) per plane (Table II); 240π µm full at end of painting [wei_ring_design/01_p001-028 p. 25] | 310π [tang_ring_design p. 8] | 240π [tang_ring_design p. 8] | -0.2 (2 MW) [wei_ring_design/01_p001-028 p. 25]; -0.14 at 1.4 MW [tang_ring_design p. 9]; 0.15 becomes 0.09 effective with split tunes [wei_ring_design/01_p001-028 p. 26] | not given | ±0.7 % beam [wei_ring_design/01_p001-028 p. 25] |
| SNS RCS version | 260π µm (u) end of painting [wei_ring_design/01_p001-028 p. 11] | > 520π µm (u) at ±1 % [wei_ring_design/01_p001-028 p. 11] | 300π to 400π µm [wei_ring_design/01_p001-028 p. 11] | not given | not given | chamber for ±2 % in dispersive regions [wei_ring_design/01_p001-028 p. 11] |
| ISIS | not given | 540π H / 430π V [tang_ring_design p. 8] | 300π [tang_ring_design p. 8] | about -0.3 or smaller at 100-200 kW [tang_ring_design p. 9] | not given | not given |
| CSNS | not given | 540π [tang_ring_design p. 8] | 350π [tang_ring_design p. 8] | about -0.3 (CSNS-I); -0.2 (CSNS-II) [tang_ring_design p. 9] | not given | not given |
| ESS (AR, 2002) | not given | 480π [tang_ring_design p. 8] | 270π [tang_ring_design p. 8] | -0.07 at 2.5 MW [tang_ring_design p. 9] | not given | not given |
| AGSB | not given | 250π (H) / 125π (printed "H", probably V) [tang_ring_design p. 8] | 185π (H) / 90π (V) [tang_ring_design p. 8] | not given | not given | not given |
| MI | PIP-II requirement 20 mm mrad (n, 95 %) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; accepts Booster beam up to about 18 mm mrad (n, 95 %) [eldred_valishev_rcs p. 14] | 40π mm mrad (n) at 8 GeV [protondriver2_2002/01_ch01-03_layout_optics p. 11]; at least 40 mm mrad (n) total [eldred_valishev_rcs p. 14] | not given | -0.06 at injection (PIP-II) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; -0.054 (x, printed sign) / -0.178 (y) for the PD2 upgrade [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148] | longitudinal acceptance 0.5 spec, about 0.4 with nonlinearities [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154]; bucket at least 2.0 above transition [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84] | not given |
| MI-94 | 12π mm mrad (n, 95 %) (Table 1-1) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 7, 9]; Booster batch expected 20 to 30π (n, 95 %) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8]; 20π (n, 95 %) in the instability calculations [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116] | transverse admittance > 40π mm mrad (n) at 8.9 GeV/c, both planes [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; dynamic aperture 127 ± 4π (n) (30.6 mm at $\beta$ = 70 m) with errors [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 29] | not given | incoherent -0.0862 (V) / -0.0407 (H), coherent -0.0245 / +0.0216, at 8.9 GeV with 6e10 per bunch [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 118] | 0.2 (Table 1-1) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; longitudinal admittance > 0.5 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; bucket of at least 0.2 needed to accept Booster beam, 1.0 possible at injection [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]; Booster delivers 0.06 to 0.1, blown up to about 0.2 before MI transition [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114] | $\Delta p/p$ (95 % half width) ±0.2 % at injection, ±0.8 % near transition, ±0.1 % at extraction [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]; $\delta_{max}$ = 2.0e-3 at 8.9 GeV in the aperture tracking [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 29] |
| RR | 2.5 mm mrad (n, rms) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88] | not given | not given | about 0.1 at injection [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88] | 3.6 meV s rms [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88]; slip-stacking needs 97 % of each Booster bunch inside 0.10 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84] | not given |

Note (not in source): conversions for Table 5.
- J-PARC unnormalized to normalized: x $\beta\gamma$ = 1.017 at 0.4 GeV, 4.076
  at 3 GeV; 216π (u) at 0.4 GeV = 220π (n); 486π (u) = 494π (n); the source
  itself gives 146π (n) for 144π (u) [jparc_tdr/01_ch1_overview_and_contents
  p. 52].
- At 0.8 GeV ($\beta\gamma$ = 1.5596): 16 mm mrad (n) = 10.3 mm mrad (u);
  40π (n) = 25.6π (u); 24 (n) = 15.4 (u). At 8 GeV ($\beta\gamma$ = 9.474):
  16 (n) = 1.69 (u); 40 (n) = 4.22 (u).
- Tang Table 3 does not state the emittance convention; the Fermilab
  Booster values (24.3/15.0) are far below the others, and are below the
  15 to 16 mm mrad (n) beam. If they were unnormalized at 0.4 GeV
  ($\beta\gamma$ = 1.017), they would be about 24.7π (n) physical and 15.3π (n)
  collimator. This reading is mine.
- PIP-II Laslett -0.17 at 6.7e12 and 0.8 GeV; with the factor
  $1/(\beta\gamma^2)$ at fixed normalized emittance, the same beam at
  0.4 GeV would give -0.17 x 2.889/1.451 = -0.34.
- MI-94 dynamic aperture: $\epsilon_N = \beta\gamma A^2/\beta$ = 9.49 x
  (30.6 mm)² / 70 m = 127π mm mrad (the source page does this check), about
  3 times the 40π admittance. At 8 GeV kinetic, 40π (n) is 4.22π mm mrad (u);
  with the MI convention $\epsilon = A^2/\beta$ and $\beta$ = 20 m, the
  beam half-size for 40π (n) at 8 GeV is $\sqrt{4.22e-6 \times 20}$ =
  9.2 mm. The MI's -0.086 incoherent tune shift at 8.9 GeV/c is not
  transferable: the target ring injects at 0.8 GeV, where $\beta^2\gamma^3$
  is 4.506 against 858 at 8.011 GeV.

Note (not in source): further conversions for Table 5 (new sources).
- SE-RCS: at 2 GeV ($\beta\gamma$ = 2.97) 24 mm mrad (n, 95 %) is 8.1 mm
  mrad (u, 95 %); the printed $8\sigma$ = 6.4 cm at $\beta$ = 30 m implies
  $\sigma \approx$ 8 mm (the source page does this check and notes that the
  source does not state its rms-to-95 % conversion). The pipe acceptance at
  0.8 GeV for the same 7.0 cm pipe would hold a larger geometric emittance;
  the source states that below 1.2 GeV the geometric emittance is limited by
  the beampipe aperture [syphers_eldred_rcs_design p. 17].
- SE-RCS tune shift ratio: 0.62/0.20 = 3.1, against the ratio of
  $\beta\gamma^2$ between 2 GeV (9.29) and 0.8 GeV (2.89), 3.2 (the source
  page does this check).
- BST-400 (2019): 2.0π (n, rms) x 6 = 12π (n, 95 %), the ratio used by
  [eldred_shiltsev_sc p. 2]; 12π (n, 95 %) is also the Rookie Book value. At
  0.4 GeV ($\beta\gamma$ = 1.017) 12π (n) = 11.8π (u). If the 20 to 25π
  collimator acceptance [eldred_shiltsev_sc p. 10] is normalized like the
  other emittances in that paper, it lies close to Tang's 24.3π physical and
  15.0π collimator values for the Booster [tang_ring_design p. 8]; neither
  source states the convention of its acceptance, so this comparison is my
  reading.
- BST-PIP2 painting: 16/1.5596 = 10.259 (u, 95 %) at 0.8 GeV, as printed
  [johnson_pip2_injection p. 11]. At 8 GeV ($\beta\gamma$ = 9.474), 16π (n,
  95 %) is 1.69π (u, 95 %), 0.28 (u, rms) with 95 % = 6 x rms; the printed
  $\sigma_y$ = 2.4 mm at the extraction D magnet then implies $\beta_y
  \approx$ 20 m there (the source page does this check)
  [kapin_extraction p. 9].
- The PIP-II beam (16π n, 95 %) has 1.33 times the 95 % emittance of the
  present Booster beam (12π), at twice the injection energy.

## Table 6. Injector linacs

The linac sets the injection pulse length, the number of turns and the
injected emittance. Units: energy in MeV; current in mA; pulse length in ms;
emittance in π mm mrad.

| linac | energy (MeV) | average current (mA) | pulse length (ms) | rate (Hz) | particles per pulse | beam power | emittance | origin |
|---|---|---|---|---|---|---|---|---|
| Booster linac (present) | 400 H- | about 25 (typical) | 2.2 µs per turn; 14 turns give 4.8e12 | 15 | 0.34e12 per turn | 4.5 kW injected [johnson_pip2_injection p. 8] | 1 ± 0.2 (n, rms) [eldred_shiltsev_sc p. 7] | [eldred_shiltsev_sc p. 2] unless stated |
| PIP-II linac, LBNF mode | 800 (HB650 reaches 833) | 2 | 0.5 (0.55 ms, 292 turns, in the Booster table) | 20 | 6.5e12 H- | 17 kW | 0.3 (n, rms) [johnson_pip2_injection p. 11; pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49] | Table III [syphers_eldred_rcs_design p. 20, 21]; pulse 0.55 ms [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| PIP-II linac, multi-user mode | 800 | 2 | programmable, CW | adjustable | programmable; up to 4e8 H- per bunch, 162.5 MHz bunch rate | up to 1.6 MW (CW) | not given | Table III [syphers_eldred_rcs_design p. 20] |
| PIP-II with 2 HB650 cryomodules added | 1000 to 1050 (in the existing tunnel) | 2 | | | | | | [syphers_eldred_rcs_design p. 21, 23-24] |
| PIP-II extension to 2 GeV | 2000 (about 2500 with all 16 extra cryomodules) | 2 | 3 | 20 (RCS) | 35e12 into the RCS over nearly 3 ms | up to 4 MW CW at 2 GeV | not given | Table II [syphers_eldred_rcs_design p. 15, 24, 33] |

Further PIP-II linac data [syphers_eldred_rcs_design p. 19-22]: H- source,
RFQ to 2.1 MeV at 162.5 MHz, HWR (162.5 MHz, to 10 MeV), SSR1 and SSR2
(325 MHz, to 32 and 177 MeV), LB650 (to 516 MeV) and HB650 (to 833 MeV);
minimum bunch spacing 6.2 ns, bunch length 4 ps; the MEBT chopper removes up
to about 60 % of the bunches so that the 162.5 MHz pattern lands inside the
44.7 MHz Booster buckets, and "similar functionality will be required in the
case of the RCS"; the BTL is about 300 m long with two achromatic arcs,
designed for 1 GeV, with a 25 kW dump. Raising the average current to 4 to
5 mA is called feasible with more amplifier power; 10 to 20 mA needs a new
front end and more [syphers_eldred_rcs_design p. 27-30]. Details of the
injection matching (BTL Twiss at the foil, painting) are in
`injection_straight_and_h_minus_injection.md`.

Note (not in source): 2 mA x 0.5 ms / 1.602e-19 C = 6.24e12 H-, matching
the 6.5e12 per pulse within the rounding of the pulse length (0.55 ms gives
6.9e12). At 2 GeV, 35e12 needs 35e12 x 1.602e-19 / 2e-3 A = 2.8 ms, the
"nearly 3 ms" of the source [syphers_eldred_rcs_design p. 33]. For the
target ring, 8e12 at 2 mA needs 0.64 ms, i.e. 341 turns of 1.879 µs at
0.8 GeV.

## Reproduced survey tables

The tables below are copied from the source pages in full, with the source's
units and wording. Corrections or remarks of the source page are kept in
brackets.

### Tang Table 1 (p. 3): main parameters for high-intensity RCSs and ARs

[tang_ring_design p. 3]

| machine | type | energy (GeV/u) | inj. energy (GeV/u) | f_rep (Hz) | accu. part. ($10^{13}$) | I_ave (mA) | P_ave (MW) | status |
|---|---|---|---|---|---|---|---|---|
| ISIS | RCS | 0.8 | 0.07 | 50 | 3.75 | 0.3 | 0.24 (0.2) | Operating |
| ISIS-Upgrade | RCS | 0.8 | 0.18 | 50 | 7.8 | 0.625 | 0.5 | ? |
| LANSCE/PSR | AR | 0.8 | 0.8 | 20 | 3.1 | 0.1 | 0.08 | Operating |
| SNS | AR | 1.0 | 1.0 | 60 | 14.6 | 1.4 | 1.4 (1.0) | Operating |
| J-PARC/RCS | RCS | 3.0 | 0.4 | 25 | 8.3 | 0.333 | 1.0 (0.3) | Operating |
| FNAL/Booster | RCS | 8 | 0.4 | 7.5 | 0.45 | 0.014 | 0.043 | Operating |
| FNAL/Booster-U | RCS | 8 | 0.4 | 15 | 0.9 | 0.028 | 0.086 | 2016 |
| AGS/Booster | RCS | 1.5 | 0.2 | 7.5 | 1.5 | 0.018 | 0.027 | Operating |
| CSNS-I | RCS | 1.6 | 0.08 | 25 | 1.56 | 0.0625 | 0.1 | 2018 |
| CSNS-II | RCS | 1.6 | 0.25 | 25 | 7.8 | 0.313 | 0.5 | ? |
| ISNS | RCS | 1.0 | 0.1 | 25 | 2.4 | 0.1 | 0.1 | ? |
| CERN/PD | AR | 4.5 | 4.5 | 50 | 15 | 0.889 | 4 | Fréjus? |
| FNAL/Recycler | AR | 8 | 8 | 0.83 | 16 | 0.033 | 0.267 | Project-X? |
| NF/Booster | RCS | 3 | 0.2 | 50 | 5 | 0.4 | 1.2 | ? |
| FAIR-SIS100 | RCS | 1.5 | 0.2 | 0.65 | 0.051 | 0.0015 | 0.019 | 2018 |

Table note in the source: numbers in brackets are beam powers achieved at
the time of writing; for FAIR-SIS100 the beam is U28+ (p. 3).

Note (not in source): the FNAL/Booster I_ave entry is inconsistent with the
other columns (see the note under Table 1). For FNAL/Booster-U the same
check gives 0.9e13 x 1.602e-19 x 15 = 21.6 µA, not 28 µA; 21.6 µA x 8 GeV =
173 kW, not 86 kW. The Booster-U row is internally inconsistent in a
different way (the power is half of what intensity, rate and energy give).

### Tang Table 3 (p. 8): physical and collimation acceptance

[tang_ring_design p. 8]

| machine | physical acceptance (π mm mrad) | collimation acceptance (π mm mrad) |
|---|---|---|
| Fermilab/Booster | 24.3 | 15.0 |
| AGS/Booster | 250(H)/125(H) [second "H" as printed, probably V] | 185(H)/90(V) |
| ISIS/RCS | 540(H)/430(V) | 300 |
| SNS/AR | 310 | 240 |
| J-PARC/RCS | 486 | 324 |
| CSNS/RCS | 540 | 350 |
| ESS/AR (2002 version) | 480 | 270 |

Tang Table 2 (pros and cons of RCS and AR) and Table 4 (painting schemes) are
qualitative and belong to `lattice_design_principles.md` and
`injection_straight_and_h_minus_injection.md`.

Other survey numbers in Tang: Laslett tune shift limits by beam power, about
-0.3 or smaller for 100 to 200 kW (ISIS, CSNS-I), about -0.2 for 0.5 to
1 MW (J-PARC, CSNS-II), -0.14 for SNS at 1.4 MW, -0.07 for ESS at 2.5 MW
[tang_ring_design p. 9]; superperiodicities ISIS 10, SNS, CSNS and UK
proton driver 4, ESS, AUSTRON and J-PARC 3 [tang_ring_design p. 7].

### Wei Table I (p. 10): favorable working points for high-intensity operation

[wei_ring_design/01_p001-028 p. 10]

| Machine | Superperiodicity | Horizontal tune | Vertical tune | Protons per pulse |
|---|---|---|---|---|
| Operating: | | | | |
| AGS | 12 | 8.8 | 8.9 | 7e13 |
| AGS Booster | 6 | 4.8 | 4.9 | 2.3e13 |
| CERN's PSB | 16 | 4.28 | 5.56 | 1.3e13 |
| CERN's PS | 10 | 6.25 | 6.30 | 3.2e13 |
| CERN's SPS | 6 | 26.62 | 26.58 | 4.6e13 |
| FNAL's Booster | 24 | 6.7 | 6.8 | 5e12 |
| FNAL's MI | 2 | 26.425 | 25.415 | 3e13 |
| IPNS | 6 | 2.20 | 2.32 | 3.5e12 |
| ISIS | 10 | 4.31 | 3.83 | 2.5e13 |
| KEK's PSB | 8 | 2.17-2.10 | 2.30-2.40 | 2.4e12 |
| KEK's PS | 4 | 7.14-7.16 | 5.24 | 8e12 |
| PSR | 10 | 3.19 | 2.19 | 5e13 |
| U1.5 | 12 | 3.92 | 3.75 | 5e11 |
| U70 | 12 | 9.92 | 9.85 | 1.2e13 |
| Designed: | | | | |
| ESS | 3 | 4.19 | 4.31 | 2.3e14 |
| J-PARC 3-GeV | 3 | 6.72 | 6.35 | 8.3e13 |
| J-PARC 50-GeV | 3 | 22.4 | 22.25 | 3.3e14 |
| SNS | 4 | 6.23 | 6.20 | 2e14 |

Note (not in source): fractional tunes: most RCS listed sit between 0.17
and 0.45 above an integer, with $\nu_x$ and $\nu_y$ in the same integer
(Booster 6.7/6.8, SNS 6.23/6.20) or split by one integer (ISIS 4.31/3.83,
KEK PS 7.15/5.24). Working-point selection is in
`space_charge_apertures_and_beam_parameters.md` and
`lattice_design_principles.md`.

### Wei Table II (p. 25): tune shift on a 2 MW beam in the SNS ring

Transverse emittance 120π µm per plane, momentum spread ±0.7 %
[wei_ring_design/01_p001-028 p. 25].

| Mechanism | Maximum tune shift |
|---|---|
| Space charge | -0.2 (2 MW beam) |
| Chromaticity | ±0.06 (0.7 % $\Delta p/p$) |
| Kinematic nonlinearity (480π) | 0.001 |
| Fringe field (480π) | ±0.025 |
| Uncompensated ring magnet error (480π) | ±0.02 |
| Compensated ring magnet error (480π) | ±0.002 |
| Fixed injection chicane | ±0.004 |
| Injection painting bump | ±0.001 |
| Electron cloud | ~0.04 |

### Wei Table III (p. 28): estimated controlled loss at 1 GeV, SNS, 2 MW

[wei_ring_design/02_p026-050 p. 28]

| Mechanism | Location | Fraction | Power |
|---|---|---|---|
| HEBT: H0 from linac | linac dump | 1e-5 | 20 W |
| HEBT: linac transverse tail | HEBT H/V collimator | 1e-3 | 2 kW |
| HEBT: energy jitter/spread from linac | HEBT L collimator | 1e-3 | 2 kW |
| Ring: beam-in-gap | BIG kicker/collimator | 1e-4 | 200 W |
| Ring: excited H0 at foil | collimator | 1.3e-5 | 26 W |
| Ring: partial ionization at foil | injection dump | 1e-2 | 20 kW |
| Ring: foil miss | injection dump | 1e-2 | 20 kW |
| Ring: ring beam halo | collimator | 1.9e-3 | 3.8 kW |
| Ring: energy straggling at foil | collimator | 3e-6 | 6 W |
| RTBT: kicker misfiring | RTBT collimator | 1e-5 | 20 W |

### Wei Table IV (p. 29): estimated uncontrolled loss at 1 GeV, SNS, 2 MW

[wei_ring_design/02_p026-050 p. 29]

| Mechanism | Location | Fraction | Length (m) | Power (W/m) |
|---|---|---|---|---|
| HEBT: H- magnetic stripping | all HEBT | 1.7e-6 | 169 | 0.02 |
| HEBT: collimator outscattering | HEBT achromat | 7.5e-6 | 15 | 0.1 |
| Ring: H- magnetic stripping | injection dipole | 1.3e-7 | 1 | 0.3 |
| Ring: nuclear scattering at foil | foil | 3.7e-5 | 30 | 2.5 |
| Ring: collimation inefficiency | all ring | 1e-4 | 218 | 0.9 |
| RTBT: nuclear scattering at window | target window | 4e-2 | (blank) | (blank) |

Design guideline in the source: average uncontrolled loss below 1 W/m for
hands-on maintenance [wei_ring_design/02_p026-050 p. 29]. Note (not in
source): 1 W/m over 474.2 m is 474 W; the present Booster ring-wide limit is
525 W [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
Details in `collimation_and_beam_loss.md`.

### Wei Table V (p. 31): coupling impedance of the SNS ring below 10 MHz

Revolution frequency 1.058 MHz [wei_ring_design/02_p026-050 p. 31].

| Device/Mechanism | $Z_\parallel/n$ (Ω) | $Z_\perp$ (kΩ/m) | Comment |
|---|---|---|---|
| Space charge | -j196 | j(-5.8+0.45) x 10^3 | incoherent and coherent part |
| Extraction kicker | 0.6n + j50 | 33 + j125 | 25 Ω termination at PFN |
| Injection kicker & pipe | 0.5/n | 17.5 | pipe coated; lowest tune at 200 Hz [as printed; text gives about 200 kHz] |
| Injection foil assembly | j0.05 | j4.5 | MAFIA modeling |
| rf cavity | 0.9 (resonance peak) | 18 | to be damped |
| Resistive wall | (j+1)0.71 at $\omega_0$ | (j+1)8.5 at $\omega_0$ | |
| Broadband beam position monitor | j4 | j18 | |
| Broadband bellows | j1.1 | j7 | unscreened |
| Broadband steps | j1.9 | j16 | tapered 1-to-3 ratio |
| Broadband ports | j0.49 | j4.4 | screened |
| Broadband valves | j0.15 | j1.4 | unscreened |
| Broadband collimator | j0.22 | j2.0 | |

### Wei Table VI (p. 33): collective effects and thresholds, SNS, 2 MW

[wei_ring_design/02_p026-050 p. 33]

| Mechanism | Threshold | Comments |
|---|---|---|
| Transverse space charge | $\Delta\nu_{sc}$ ≈ -0.2 | resonance crossing |
| Longitudinal space charge | 15 kV induced RF voltage | 60 kV RF voltage |
| Transverse microwave instability | $Z_\perp$ ≈ 60 kΩ/m | extraction kicker impedance |
| Longitudinal microwave instability | $\lvert Z_\parallel/n\rvert$ ≈ 100 Ω | extraction kicker impedance |
| Resistive wall ($\xi$ = 0) | $Z_\perp$ ≈ 1.3 kΩ/m | at 200 kHz; rise time > 300 µs |
| Resistive wall ($\xi$ = -3) | $Z_\perp$ ≈ 100 kΩ/m | at 200 kHz |
| Electron cloud | above 2 nC/m | above 2 % neutralization in beam |

Wei Table VII (electrons at PSR injection) and Table VIII (beam dynamics
codes) are not parameter tables of machines; they are covered in
`instabilities_and_impedance.md` and `lattice_optimization_and_madx_validation.md`.

### Wei Table IX (p. 41): beam parameters of existing and proposed facilities

Flux uses 1 year = 1e7 s; footnote b (MiniBooNE): including planned
improvements [wei_ring_design/02_p026-050 p. 41].

| Machine | Intensity (1e13/pulse) | Rep. rate (Hz) | Flux (1e20/year) | Energy (GeV) | Power (MW) | Type |
|---|---|---|---|---|---|---|
| Existing: ISIS (RAL) | 2.5 | 50 | 125 | 0.8 | 0.16 | RCS |
| AGS (BNL) | 7 | 0.5 | 3.5 | 24 | 0.13 | RCS |
| PSR (LANL) | 2.5 | 20 | 50 | 0.8 | 0.064 | AR |
| MiniBooNE (FNAL) (b) | 0.5 | 7.5 | 3.8 | 8 | 0.05 | RCS |
| NuMI (FNAL) | 3 | 0.5 | 1.5 | 120 | 0.3 | RCS |
| CNGS (CERN) | 4.8 | 0.17 | 0.8 | 400 | 0.5 | RCS |
| Under construction: SNS | 14 | 60 | 840 | 1 | 1.4 | AR |
| J-PARC 3 GeV | 8 | 25 | 200 | 3 | 1 | RCS |
| J-PARC 50 GeV | 32 | 0.3 | 10 | 50 | 0.75 | RCS |
| Proposed: ESS | 46.8 | 50 | 2340 | 1.334 | 5 | AR (2 ring) |
| CONCERT | 234 | 50 | 12000 | 1.334 | 25 | AR (2 ring) |
| AAA (LANL) | (blank) | cw | 62500 | 1 | 100 | Linac |
| AHF (LANL) | 3 | 0.04 | 0.03 | 50 | 0.003 | RCS |
| EA (CERN) | (blank) | cw | 12500 | 1 | 20 | Cyclotron |
| PD (FNAL) I | 3 | 15 | 45 | 16 | 1.2 | RCS |
| PD (FNAL) II | 10 | 15 | 150 | 16 | 4 | RCS |
| PD (BNL) I | 10 | 2.5 | 25 | 24 | 1 | RCS |
| PD (BNL) II | 20 | 5 | 100 | 24 | 4 | RCS |
| PD/SPL (CERN) | 23 | 50 | 1100 | 2.2 | 4 | AR (2 ring) |
| PD (RAL) 15 GeV | 6.6 | 25 | 165 | 15 | 4 | RCS (2 ring) |
| PD (RAL) 5 GeV | 10 | 50 | 500 | 5 | 4 | RCS (2 ring) |

Note (not in source): "PD (FNAL) II" in this table is a 16 GeV, 4 MW
upgrade stage, not the 8 GeV, 474.2 m Proton Driver Study II (PD2) of
`protondriver2_2002`. MiniBooNE row check: 0.5e13 x 7.5 Hz x 8 GeV x
1.602e-10 J/GeV = 0.048 MW. The same intensity per pulse at 20 Hz and 8 GeV
gives 0.13 MW.

### Eldred-Valishev Table 1 (p. 7): PIP-II Booster, PD2, ICD-2 and the RCS

[eldred_valishev_rcs p. 7]

| | PIP-II | PD2 | ICD-2 | RCS |
|---|---|---|---|---|
| Beam intensity | 6.5e12 | 25e12 | 27e12 | 26e12 |
| Circumference | 474 m | 474 m | 553 m | 600 m |
| Injection energy | 0.8 GeV | 0.6 GeV | 2.0 GeV | 1.0 GeV |
| Extraction energy | 8 GeV | 8 GeV | 8 GeV | 11 GeV |
| Transition energy | 4.2 GeV | 13 GeV | 12 GeV | 13 GeV |
| Normalized emittance | 15 mm mrad | 40 mm mrad | 25 mm mrad | 24 mm mrad |
| Ramp rate | 20 Hz | 15 Hz | 10 Hz | 15 Hz |
| Accumulation ring | Recycler | Main Injector | Recycler | Main Injector |
| Accumulation technique | Slip-stacking | Boxcar stacking | Boxcar stacking | Slip-stacking |
| MI power | 1.2 MW | 1.8 MW | 2.2 MW | 2.4 MW |
| Available RCS power | 80 kW | 350 kW | 200 kW | 440 kW |

Text of the source: PD2's 40 mm mrad 95 % normalized emittance is too large
for the MI without prohibitive losses [eldred_valishev_rcs p. 7]. The text
gives a 1.867 s MI cycle for nine batches; Tables 2 and 7 give 1.800 s for
4+5 batches [eldred_valishev_rcs p. 7, 11, 26].

### Eldred-Valishev Table 2 (p. 11): parameters versus circumference, 15 Hz

Last row: scenario with greater integrated dipole field per length
[eldred_valishev_rcs p. 11].

| Circum. | Batches | MI cycle | RCS intensity | MI intensity | RCS energy | MI tune-shift |
|---|---|---|---|---|---|---|
| 474 m | 6+6 | 2.000 s | 21e12 | 250e12 | 8.0 GeV | 0.20 |
| 500 m | 5+6 | 1.933 s | 22e12 | 241e12 | 8.5 GeV | 0.17 |
| 550 m | 5+5 | 1.867 s | 23e12 | 233e12 | 9.4 GeV | 0.12 |
| 600 m | 4+5 | 1.800 s | 25e12 | 225e12 | 10.4 GeV | 0.090 |
| 660 m | 4+4 | 1.667 s | 26e12 | 208e12 | 11.5 GeV | 0.063 |
| 600 m | 4+5 | 1.800 s | 25e12 | 225e12 | 11.0 GeV | 0.076 |

The source concludes 600 m or 660 m to minimize MI space charge; at fixed
ramp rate the required RF acceleration rises quadratically with
circumference when energy rises with circumference [eldred_valishev_rcs
p. 11]. Note (not in source): the 474 m row is the only one at the target
circumference; it implies 21e12 per Booster-size RCS pulse at 15 Hz.

### Eldred-Valishev Table 3 (p. 15): RCS parameters

[eldred_valishev_rcs p. 15]

| Parameter | Symbol | Value |
|---|---|---|
| Intensity | N | 26e12 protons |
| Circumference | C | 600 m |
| Ramp rate | $f_{ac}$ | 15 Hz |
| Injection energy | $E_i$ | 1.0 GeV |
| Extraction energy | $E_f$ | 11 GeV |
| 95% norm. emit. | $\epsilon_n$ | 24 mm mrad |
| Laslett tune shift | $\Delta\nu$ | 0.35 |

A second harmonic at about 1/3 of the main voltage (as at J-PARC) would
lower the tune shift by about 1.5 to about 0.24 [eldred_valishev_rcs p. 15].

### Eldred-Valishev Table 5 (p. 19): RCS lattice

[eldred_valishev_rcs p. 19]

| Parameter | Value |
|---|---|
| Circumference | 600 m |
| Periodicity | 8 |
| Bend radius | 35 m |
| Max beta in arc | 13 m |
| Max beta in straight | 30 m |
| Max dispersion | 1.2 m |
| Insertion lengths | 6.5 m, 2 x 4.4 m, 2 x 2.4 m, 2 x 1.3 m |
| Betatron tunes | 16.8, 17.9 |
| Linear chromaticity | -24.5 |
| Transition energy | 12.5 GeV |

### Eldred-Valishev Table 6 (p. 22): foil stripping injection

[eldred_valishev_rcs p. 22]

| Parameter | PIP-II | RCS |
|---|---|---|
| Injection energy E | 0.8 GeV | 1.0 GeV |
| Foil thickness | 600 µg cm$^{-2}$ | 600 µg cm$^{-2}$ |
| Stopping power | 2.1 eV cm²/µg | 2.0 eV cm²/µg |
| Injection current I | 2 mA | 2 mA |
| Ring intensity N | 6.6e12 | 26e12 |
| Pulse duration | 0.55 ms | 2.17 ms |
| 95% norm. emit. | 16 mm mrad | 24 mm mrad |
| Beta product $\beta_x\beta_y$ | 124 m² | 320 m² |
| Circ. 95% spot size $4\pi\sigma_x\sigma_y$ | 210 mm² | 440 mm² |
| Peak hit density | 63 hits per particle cm$^{-2}$ | 98 hits per particle cm$^{-2}$ |
| Foil heating rate | 370 K/ms | 540 K/ms |
| Peak foil temperature | 830 K | 1640 K |

Note (not in source): $\sqrt{124}$ = 11.1 m and $\sqrt{320}$ = 17.9 m are
the geometric-mean betas at the foil.

### Eldred-Valishev Table 7 (p. 26): high-power upgrade scenarios

[eldred_valishev_rcs p. 26]

| Scenario | Baseline | Linac | Linac | MI Ramp |
|---|---|---|---|---|
| Accum. technique | Slip-stacking | Boxcar | Slip-stacking | Slip-stacking |
| Inj. energy | 1 GeV | 2 GeV | 2 GeV | 1 GeV |
| MI ramp time | 1.2 s | 1.2 s | 1.2 s | 0.65 s |
| RCS intensity | 25e12 | 55e12 | 34e12 | 25e12 |
| Batch total | 4+5 | 5 | 5+5 | 4+5 |
| MI intensity | 225e12 | 275e12 | 340e12 | 225e12 |
| MI accumulation: MI cycle time | 1.800 s | 1.600 s | 1.867 s | 1.267 s |
| MI accumulation: MI beam power | 2.4 MW | 3.3 MW | 3.5 MW | 3.4 MW |
| SR accumulation: MI cycle time | 1.200 s | 1.200 s | 1.200 s | 0.650 s |
| SR accumulation: MI beam power | 3.6 MW | 4.4 MW | 5.4 MW | 6.6 MW |

The text gives 3.5 MW for the MI-ramp scenario, the table 3.4 MW
[eldred_valishev_rcs p. 26].

### Proton Driver II Table 1.1 (p. 10): PD1 and PD2

[protondriver2_2002/01_ch01-03_layout_optics p. 10]

| Parameter | PD1 | PD2 |
|---|---|---|
| Ring circumference (m) | 711.3 | 474.2 |
| Linac energy (MeV) | 400 | 600 |
| Synchrotron peak energy (GeV) | 16 | 8 |
| Protons per cycle | 3e13 | 2.5e13 |
| Protons per bunch | 2.4e11 | 3e11 |
| Repetition rate (Hz) | 15 | 15 |
| RF frequency (MHz) | 53 | 53 |
| Normalized transverse emittance (mm-mrad) | 60π | 40π |
| Beam power (MW) | 1.2 | 0.5 |

### Proton Driver II Table 2.1 (p. 18): present proton source and PD2

[protondriver2_2002/01_ch01-03_layout_optics p. 18]

| Parameter | Present Proton Source | Proton Driver (PD2) |
|---|---|---|
| Linac (15 Hz): kinetic energy (MeV) | 400 | 600 |
| Peak current (mA) | 40 | 50 |
| Pulse length (µs) | 25 | 90 |
| H- per pulse | 6.3e12 | 2.8e13 |
| Average beam current (µA) | 15 | 67 |
| Beam power (kW) | 6 | 40 |
| Booster (15 Hz): extraction kinetic energy (GeV) | 8 | 8 |
| Protons per bunch | 6e10 | 3e11 |
| Number of bunches | 84 | 84 |
| Protons per cycle | 5e12 | 2.5e13 |
| Protons per second | 7.5e13 | 3.75e14 |
| Normalized transverse emittance (mm-mrad) | 15π | 40π |
| Longitudinal emittance (eV-s) | 0.1 | 0.2 |
| RF frequency (MHz) | 53 | 53 |
| Average beam current (µA) | 12 | 60 |
| Beam power (MW) | 0.1 (*) | 0.5 |

(*) The present Booster, designed for 15 Hz, has never delivered beam at
15 Hz continuously; it ran at 2.5 Hz and will run at 7.5 Hz for MiniBooNE.

### Proton Driver II Table 2.2 (p. 19): the PD2 8 GeV synchrotron

[protondriver2_2002/01_ch01-03_layout_optics p. 19]

| Parameter | Value |
|---|---|
| Circumference (m) | 474.2 |
| Super-periodicity | 2 |
| Number of straight sections | 2 |
| Length of each arc (m) | 161.66 |
| Length of each straight section (m) | 75.44 |
| Injection kinetic energy (MeV) | 600 |
| Extraction kinetic energy (GeV) | 8 |
| Injection dipole field (T) | 0.2 |
| Peak dipole field (T) | 1.5 |
| Bending radius (m) | 19.77 |
| Peak quad gradient (T/m) | 10 |
| Good field region | 4 in x 6 in |
| Number of dipoles, long (5.646 m each) | 20 |
| Number of dipoles, short (1.188 m each) | 10 |
| Number of quads (44 x 1.261 m, 44 x 1.126 m), in the arcs | 60 |
| Number of quads, in the straight sections | 28 |
| Max $\beta_x$, $\beta_y$ (m) | 15.14, 20.33 |
| Min $\beta_x$, $\beta_y$ (m) | 4.105, 4.57 |
| Max $D_x$ in the arcs (m) | 2.52 |
| Dispersion in the straight sections | 0 |
| Transition $\gamma_t$ | 13.8 |
| Horizontal, vertical tune | 11.747, 8.684 |
| Natural chromaticity $\xi_x$, $\xi_y$ | -13.6, -11.9 |
| Revolution time at injection, extraction (µs) | 2.0, 1.6 |
| Injection time (µs) | 90 |
| Injection turns | 45 |
| Maximum Laslett tune shift | 0.24 |
| Normalized transverse emittance, injection beam (95 %) (mm-mrad) | 3π |
| Normalized transverse emittance, circulating beam (100 %) | 40π |
| Longitudinal emittance (95 %, eV-s), injection beam | 0.1 |
| Longitudinal emittance, circulating beam | 0.2 |
| Extracted bunch length $\sigma_t$ (rms, ns) | 1 |
| Momentum acceptance $\Delta p/p$ | ±1 % |
| Dynamic aperture | > 120π |

Note (not in source): the bending radius 19.77 m is $B\rho/B$ = 29.65/1.5;
the geometric value from the dipole lengths is 124.8 m/2π = 19.86 m.

### Proton Driver II Table 3.2.1 (p. 27): hardware and space usage

[protondriver2_2002/01_ch01-03_layout_optics p. 27]

| Element | Name | Number | Length [m] | Field |
|---|---|---|---|---|
| Dipoles | B1 | 2x5x2 = 20 | 5.646 | B = 1.49 T |
| | B2 | 5x2 = 10 | 1.188 | 1.49 T |
| Quadrupoles | QF | (3x5+7)x2 = 44 | 1.262 | B' = 10.02 T/m |
| | QD | (3x5+7)x2 = 44 | 1.126 | -10.02 T/m |
| | QDT<N> | (5+7)x2 = 24 | 0.200 | B' = 0.00 T/m |
| | QFT<N> | (5+7)x2 = 24 | 0.200 | 0.00 T/m |
| Sextupoles | SF | 2x5x2 = 20 | 0.300 | B'' = 49.10 T/m² |
| | SD | 2x5x2 = 20 | 0.300 | -71.05 T/m² |
| FREE (total) | | | 222.728 | |

### Proton Driver II Table 3.4.2 (p. 40): alternative lattices (lengths in m)

[protondriver2_2002/01_ch01-03_layout_optics p. 40]

| Property | PD2 | MM (racetrack) | IG |
|---|---|---|---|
| $\Delta\psi_{cell}$ | (8π/15, 2π/5) | (π/2, π/2) | (π/2, π/2) |
| Cells/arc | 3 x 5 = 15 | 3 x 4 = 12 | N/A |
| Cells/straight | 7 | 6 | 4 |
| $(\nu_x, \nu_y)$ | (11.747, 8.684) | (9.048, 8.784) | (8.366, 7.805) |
| max $(\beta_x, \beta_y)$ | (15.141, 20.332) | (19.225, 20.695) | (41.363, 36.120) |
| min $(\beta_x, \beta_y)$ | (4.105, 4.570) | (5.578, 4.642) | (1.014, 1.252) |
| max $D_x$ | 2.523 | 4.334 | 2.809 |
| min $D_x$ | 0.0 | -0.061 | -3.819 |
| $\alpha$ | 0.0053 | 0.0066 | -0.006 |
| $\gamma_t$ | 13.758 | 12.349 | N/A |

### Proton Driver II Table 3.4.3 (p. 41): hardware of the alternatives

[protondriver2_2002/01_ch01-03_layout_optics p. 41]

| Lattice | Element | Name | Number | Length [m] | Field |
|---|---|---|---|---|---|
| MM | Dipoles | B1 | 2x4x2 = 16 | 7.780 | B = 1.49 T |
| MM | Quadrupoles | QF | (6+3x4)x2 = 36 | 1.059 | B' = 10.29 T/m |
| MM | | QD | (6+3x4)x2 = 36 | 1.059 | -10.07 T/m |
| MM | FREE (total) | | | 273.401 | |
| IG | Dipoles | B2 | 3x2x3 = 18 | 7.88 | B = 1.26 T |
| IG | | B2145 | 2x2x3 = 12 | 2.95 | 1.26 T |
| IG | Quadrupoles | QFS+QFS | 2x3 = 6 | 0.50 | B' = 8.13 T/m |
| IG | | QDS+QDS | 1x3 = 3 | 0.50 | -8.13 |
| IG | | QDAF+QDS | 2x3 = 6 | 0.50 | -8.13 |
| IG | | QDLBX | 3x3 = 9 | 1.00 | -8.13 |
| IG | | QFLBX | 3x2x3 = 18 | 1.00 | 8.13 |
| IG | | QDLBY | 2x2x3 = 12 | 0.72 | -8.13 |
| IG | | QFLBY | 2x3 = 6 | 0.72 | 8.13 |
| IG | | QDT | 4x2x3 = 24 | 0.24 | -2.03 |
| IG | | QFT | 2x3x3 = 18 | 0.24 | 2.03 |
| IG | Sextupoles | HS1 | 2x3x3 = 18 | 0.25 | B'' = 16.86 T/m² |
| IG | | VS1 | 2x3x3 = 18 | 0.25 | -24.70 |
| IG | | HS2 | 2x2x3 = 12 | 0.25 | -16.86 |
| IG | | VS2 | 2x2x3 = 12 | 0.25 | 24.70 |
| IG | FREE (total) | | | 254.38 | |

### Nagaitsev-Lebedev Table I (p. 3): main parameters of the RCS

[nagaitsev_lebdev_rcs p. 3]

| Parameter | Value |
|---|---|
| Energy, min/max, GeV | 2/8 |
| Repetition rate, Hz | 10 |
| Circumference, m (MI/6) | 553.2 |
| Tunes, $\nu_x/\nu_y$ | 18.42 / 18.44 |
| Transition energy (kinetic), GeV | 13.3 |
| Number of particles | 2.6 x 10^13 |
| Beam current at injection, A | 2.2 |
| Transverse 95% normalized emittance at injection, mm mrad | 22 (footnote 2) |
| Space charge tune shift, at injection | 0.07 (footnote 3) |
| Normalized acceptance at injection, mm mrad | 40 |
| Harmonic number for main RF system, h | 98 |
| Harmonic number for 2nd harmonic RF system | 196 |
| RF bucket size at injection, eV-s | 0.38 |
| Injection time for 2-mA linac current, ms | 2.1 |
| Total beam power from linac, kW | 90 (footnote 4) |
| Total beam power delivered by RCS, kW | 340 |

Footnotes: (2) 12 % emittance dilution assumed during acceleration and
transfer to the Recycler, design emittance there 25 mm mrad; (3) KV-like
transverse distribution, longitudinal bunching factor 2.2 from painting;
(4) implies 4 % loss of the injected beam.

### Nagaitsev-Lebedev Table III (p. 13): RF systems

[nagaitsev_lebdev_rcs p. 13]

| | 1st harmonic | 2nd harmonic |
|---|---|---|
| Harmonic number | 98 | 196 |
| Maximum voltage, MV | 1.6 | 0.7 |
| Minimum voltage, kV | 20 | 10 |
| Frequency sweep, MHz | 50.33-52.81 | 100.66-105.62 |
| Number of cavities | 16 | 10 |
| Shunt impedance, kOhm | 100 | 100 |

Nagaitsev-Lebedev Tables IV to VI (dipole, quadrupole, corrector magnets)
are reproduced in `magnets_rapid_cycling.md`; their main numbers are in
Table 3 above.

### J-PARC Table 1.1 (p. 39): main beam parameters

[jparc_tdr/01_ch1_overview_and_contents p. 39]

| Machine | Parameter | Value |
|---|---|---|
| Linac | Ions | Negative Hydrogen |
| Linac | Energy for RCS injection | 400 MeV |
| Linac | Energy for ADS | 600 MeV |
| Linac | Peak Current | 50 mA |
| Linac | Beam Pulse Length | 500 µs |
| Linac | Repetition Rate | 50 Hz |
| RCS | Extraction Beam Energy | 3 GeV |
| RCS | Repetition | 25 Hz |
| RCS | Average Beam Current | 333 µA |
| RCS | Extraction Scheme | Fast |
| MR | Extraction Beam Energy | 50 GeV |
| MR | Average Beam Current | 15 µA |
| MR | Repetition | 0.3 Hz |
| MR | Extraction Scheme | Fast, and Slow |

### J-PARC Table 1.3 (p. 49-50): main parameters of the 3 GeV synchrotron

[jparc_tdr/01_ch1_overview_and_contents p. 49-50]

| Parameter | Value |
|---|---|
| Energy | 3 GeV |
| Beam Intensity | 8.3 x 10^13 ppp |
| Repetition | 25 Hz |
| Average Beam Current | 333 µA |
| Beam Power | 1.0 MW |
| Circumference | 348.333 m |
| Magnetic Rigidity | 3.18 ~ 12.76 T m |
| Lattice Cell Structure | (3-Cell FODO x 2 module arc + 3-Cell Straight) x 3 |
| Typical Tune | (6.68, 6.27) |
| Momentum Compaction Factor | 0.012 (no transition below 3 GeV) |
| Transition γ | 9.17 |
| Total Number of Cells | 27 |
| The Number of Bending Magnets | 24 |
| Magnetic Field | 0.27 ~ 1.1 T |
| The Number of Quadrupoles | 60 |
| Maximum Field Gradient | 4.6 T/m |
| Harmonic Number | 2 |
| RF Frequency | 1.36 ~ 1.86 MHz |
| Average Circulating Beam Current | 9 ~ 12.4 A |
| RF Voltage | 467 kV |
| RF Voltage per Cavity | 42 kV (14 kV/gap) |
| The Number of RF Cavities | 11 (+1) |
| Painting Emittance at Injection | 216 π mm mrad |
| Collimator Acceptance | 324 π mm mrad |
| Physical Aperture | 486 π mm mrad |
| Beam Emittance at Extraction | 81 π mm mrad |
| Bunching Factor with 2nd harmonic | 0.41 |
| Incoherent Tune Shift | 0.16 |
| Bunching Factor without 2nd harmonic | 0.27 |
| Incoherent Tune Shift | 0.24 |
| Bending: The Number of Magnets | 24 |
| Bending: Gap Height | 210 mm |
| Bending: Good Field Region | 240 mm |
| Quadrupole: The Number of Magnets | 60 |
| Quadrupole: The Number of Families | 7 |
| Quadrupole: Bore Diameter | 290, 330 mm |
| Quadrupole: Bore Diameter at Inj/Ext | 410 mm |
| Sextupole: The Number of Magnets | 18 |
| Sextupole: The Number of Families | 3 |
| Sextupole: Bore Diameter | 290, 330 mm |

Note (not in source, from the source page check): with $h$ = 2 and
C = 348.333 m the RF frequency is 1.23 to 1.67 MHz and the circulating
current 8.2 to 11.1 A; the printed 1.36 to 1.86 MHz and 9 to 12.4 A
correspond to a circumference of about 313 m and look carried over from the
pre-2001 design. Use the RF chapter values (Table 4).

### J-PARC Table 1.4 (p. 52): main parameters of the 50 GeV synchrotron

[jparc_tdr/01_ch1_overview_and_contents p. 52]

| Parameter | Value |
|---|---|
| Energy | 50 GeV |
| Beam Intensity | 3.3 x 10^14 ppp |
| Repetition | 0.3 Hz |
| Average Beam Current | 15 µA |
| Beam Power | 0.75 MW |
| Circumference | 1567.5 m |
| Magnetic Rigidity | 12.8 ~ 170 T m |
| Lattice Cell Structure | Arc (3-Cell DOFO x 8 module) + Insertion (2-matching cell + 3-Straight Cell + 2-matching cell) |
| Typical Horizontal Tune | 22.3 |
| Typical Vertical Tune | 17.3-22.3 |
| Momentum Compaction Factor | -0.001 (imaginary $\gamma_T$) |
| Number of Bending Magnets | 96 (5.85 m) |
| Magnetic Field | 0.143 ~ 1.9 T |
| Total Number of Quadrupoles | 216 (0.86, 1.26, 1.46, 1.56, 1.66, 1.76, 1.86 m) |
| Number of Quadrupole Family | 11 |
| Maximum Field Gradient | 18 T/m |
| Harmonic Number | 9 |
| RF Frequency | 1.67 ~ 1.72 MHz |
| Beam Current (fundamental) | 19 ~ 25 A |
| RF Voltage | 280 kV |
| RF Voltage per Cavity | 47 kV (16 kV/gap) |
| Number of RF Cavities | 6 |
| Beam Emittance at Injection | 54 π mm mrad |
| Beam Emittance at Extraction (30 GeV) | 10 π mm mrad |
| Beam Emittance at Extraction (50 GeV) | 6.1 π mm mrad |

### J-PARC Table 1.5 (p. 52): emittance and acceptance (π mm mrad) in the MR cycle

[jparc_tdr/01_ch1_overview_and_contents p. 52]

| Location | Unnormalized emittance | Normalized emittance | Collimator aperture | Physical aperture |
|---|---|---|---|---|
| RCS injection | 144 | 146 | 324 | 486 |
| RCS extraction | 54 | 220 | | |
| BT from RCS to MR | 54 | 220 | 54 | 120 |
| MR injection | 54 | 220 | 54~81 | 81 |
| MR extraction (30 GeV) | 10 | 330 | | 81 |
| MR extraction (50 GeV) | 6.1 | 330 | | 81 |

### J-PARC Table 14 (p. 778): ring summary

The overall parameter table of the TDR parameter list gives for the RCS:
C 348.3 m, average radius 55.4 m, bending radius 11.65 m, $\gamma_t$ 8.95,
$\alpha_c$ 0.0125, 25 Hz, 0.4 to 3 GeV, $h$ = 2, 1.23 to 1.67 MHz, 450 kV,
synchronous phase 43 deg, peak RF power 6.0 MW; and for the MR: $\gamma_t$
-31.6 (imaginary), $\alpha_c$ -0.001, $h$ = 9, 1.67 to 1.72 MHz, 280 kV,
6 cavities [jparc_tdr/13_ch10b_parameter_list p. 778]. Note (not in source):
the RCS values $\gamma_t$ = 8.95, $\alpha_c$ = 0.0125 and $\rho$ = 11.65 m
differ from 9.14, 0.012 and 12.578 m in the optics part of the same
parameter list [jparc_tdr/12_ch10a_parameter_list p. 740, 742].

### Fermilab Booster Table A-1 (1973, p. 7)

[booster_1973/01_p001-053 p. 7]

| parameter | value |
|---|---|
| Injection Energy | 200 MeV |
| Extraction Energy | 8 GeV |
| Average Radius | 75.47 meters |
| Circumference Factor | 1.7 meters (meaning not explained) |
| Peak Intensity | 4 x 10^12 proton/pulse |
| Cycling Rate | 15 Hz |
| Injection Field | 488 gauss |
| Extraction Field | 6.7 kilogauss |
| Average Vacuum | 5 x 10^-7 Torr |

### Fermilab Booster Table H-I (1973, p. 85): accelerating structure

[booster_1973/02_p054-097 p. 85]

| Parameter | Value |
|---|---|
| Total number of cavities | 16 |
| Cavity length | 2.4 m |
| Total length of accelerating structure | 38.4 m |
| Total peak power delivered to beam | 265 kW |
| Total peak ferrite losses | 830 kW |
| Total weight of ferrite | 6,720 lb |
| Injection frequency | 30.067 MHz |
| Ejection frequency | 52.812 MHz |
| Harmonic number h | 84 (1113 in Main Ring) |

### Fermilab Booster parameter list (Rookie Book 1998, p. 3)

[booster_rookie_book/01_p001-046 p. 3]

| parameter | value as printed |
|---|---|
| Circumference | 2π x 74.47 meters [misprint of 75.47, see Table 1 note] |
| Injection energy | 400 Mev (kinetic) |
| Extraction energy | 8 Gev (kinetic) |
| Cycle time | 1/15 sec |
| Harmonic number, h | 84 |
| Transition gamma | 5.45 |
| Injection Frequency | 37.77 Mhz |
| Extraction Frequency | 52.81 Mhz |
| Maximum RF voltage | 0.86 MV |
| Longitudinal emittance | 0.25 eV sec |
| Horizontal β max | 33.7 meters |
| Vertical β max | 20.5 meters |
| Maximum dispersion | 3.2 meters |
| Tune νx = νy | 6.7 |
| Transverse emittance (normalized) | 12π mm rad |
| Bend magnet length | 2.9 meters |
| Standard cell length | 19.76 meters |
| Bend magnets per cell | 4 |
| Bend magnets total | 96 |
| Typical bunch intensity | 3 x 10e10 |
| Phase advance per cell | 96 degs |
| Cell type | FOFDOOD (DOODFOF) |

Note (not in source, from the source page check): tune 6.7 over 24 cells
is 100.5 deg per cell, not 96 deg; 96 deg per cell gives a tune of 6.4.
"12π mm rad" is presumably 12π mm mrad.

### Main Injector Table 1-1 (1995, p. 9): Main Injector parameter list

[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]
(transcribed on the source page from the page image; the OCR layer is
scrambled)

| Parameter | Value | Units |
|---|---|---|
| Circumference | 3319.419 | m |
| Injection Momentum | 8.9 | GeV/c |
| Peak Momentum | 150 | GeV/c |
| Minimum Cycle Time (@120 GeV) | < 1.5 | s |
| Minimum Cycle Time (@150 GeV) | 2.4 | s |
| Number of Protons | 3 x 10^13 | |
| Number of Bunches | 498 | |
| Protons/Bunch | 6 x 10^10 | |
| Max. Courant-Snyder Amplitude Function ($\beta_{max}$) | 57 | m |
| Maximum Dispersion Function | 1.9 | m |
| Phase Advance per Cell | 90 | degrees |
| Nominal Horizontal Tune | 26.425 | |
| Nominal Vertical Tune | 25.415 | |
| Natural Chromaticity (H) | -33.6 | |
| Natural Chromaticity (V) | -33.9 | |
| Transverse Admittance (@8.9 GeV) | > 40π | mm-mr |
| Longitudinal Admittance | > 0.5 | eVs |
| Transverse Emittance (Normalized) | 12π | mm-mr |
| Longitudinal Emittance | 0.2 | eVs |
| Harmonic Number (@53 MHz) | 588 | |
| RF Frequency (Injection) | 52.8 | MHz |
| RF Frequency (Extraction) | 53.1 | MHz |
| RF Voltage | 4 | MV |
| Transition Gamma | 21.8 | |
| Superperiodicity | 2 | |
| Number of Straight Sections | 8 | |
| Length of Standard Cell | 34.5772 | m |
| Length of Dispersion-Suppresser Cell | 25.9330 | m |
| Number of Dipoles | 216/128 | |
| Dipole Lengths | 6.1/4.1 | m |
| Dipole Field (@150 GeV) | 17.2 | kG |
| Dipole Field (@8.9 GeV) | 1.0 | kG |
| Number of Quadrupoles | 128/32/48 | |
| Quadrupole Lengths | 2.13/2.54/2.95 | m |
| Quadrupole Gradient at 150 GeV | 200 | kG/m |
| Number of Quadrupole Busses | 2 | |

Note (not in source, from the source page checks): 72 x 34.5772 +
32 x 25.9330 = 3319.42 m, so the counts are full cells; 588 x 0.99447 x
299.792458e6 / 3319.419 = 52.81 MHz at 8.9 GeV/c and 53.10 MHz at
150 GeV/c; 498 bunches = 6 x 83 (six Booster batches of 83 bunches);
3e13 / 6e10 = 500.

### Main Injector MAD 8 ring summary (1994, p. 529)

[main_injector_1994/12_appendix_lattice_files p. 529]; MAD 8.17, beam line
MI_19, run 9 September 1994, file mi19_mad.twiss_425_415_elements.out.

| quantity | value |
|---|---|
| total length | 3319.390644 m |
| delta(s) | 0.000000 mm |
| alfa | 0.214335E-02 |
| gamma(tr) | 21.599969 |
| Qx | 26.425002 |
| Qy | 25.414999 |
| Qx' | -33.680129 |
| Qy' | -32.868866 |
| betax(max) | 60.004873 m |
| betay(max) | 63.077526 m |
| Dx(max) | 1.972394 m |
| Dx(r.m.s.) | 1.203958 m |
| Dy(max), Dy(r.m.s.) | 0.000000 m |
| xco, yco (max, r.m.s.) | 0.000000 |

The survey of the same lattice gives arc length 3319.418686 m and closes in
angle to 2π within 2.2e-8 rad [main_injector_1994/12_appendix_lattice_files
p. 534]. The printout does not show whether sextupoles were on; it prints no
element lengths, gradients or bend angles.

### Main Injector straight sections (1994, p. 18)

[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18]

| Straight | Function | Length |
|---|---|---|
| MI-10 | 8 GeV proton injection | 69 m (two cells) |
| MI-22 | unused | 52 m (1.5 cells) |
| MI-30 | unused | 138 m (four cells) |
| MI-32 | unused | 52 m |
| MI-40 | proton abort | 69 m |
| MI-52 | 150/120 GeV proton extraction; 8 GeV antiproton injection | 52 m |
| MI-60 | FMI RF section | 138 m |
| MI-62 | 150 GeV antiproton extraction | 52 m |

Section 2.1 gives 136 m for the RF straight, this table 138 m
[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, 18].
Each straight has at least 135 deg of phase advance, for kickers and septa.

### Main Injector Table 1-2 (1995, p. 10): operational modes

[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 10]

| Operational mode | Energy (GeV) | Cycle (s) | Flattop (s) | Protons |
|---|---|---|---|---|
| 1) Antiproton Production | 120 | 1.5 | 0.04 | 5 x 10^12 |
| 2) Fixed Target Injection | 150 | 2.4 | 0.25 | 3 x 10^12 (as printed) |
| 3) Collider Injection | 150 | 4.0 | 1.45 | 5 x 10^12 |
| 4a) High Intensity Slow Spill | 120 | 2.9 | 1.0 | 3 x 10^13 |
| 4b) High Intensity Fast Spill | 120 | 1.9 | 0.04 | 3 x 10^13 |

The source page reads the mode 2 "3 x 10^12" as a misprint of 3 x 10^13
(six batches of 5e12 in the text). Section 2.2 gives the cycle times more
exactly as 1.467, 2.867, 1.867, 2.4 and 4.0 s
[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 21].

### PIP-II Table 2.13 (p. 52): performance requirements for the Booster

[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]

| Performance parameter | Requirement |
|---|---|
| Particle species | Protons |
| Input (H-) beam energy (kinetic) | 800 MeV |
| Output beam energy (kinetic) | 8.0 GeV |
| Protons per pulse (injected) | 6.7 x 10^12 |
| Acceleration efficiency | 97 % |
| Protons per pulse (extracted) | 6.5 x 10^12 |
| Beam pulse repetition rate | 20 Hz |
| RF frequency (injection) | 44.7 MHz |
| RF frequency (extraction) | 52.8 MHz |
| Total RF voltage | 1.2 MV |
| Injection efficiency | 98 % |
| Injection time | 0.55 ms |
| Injection turns | 292 |
| Beam emittance (95 %, normalized; $\varepsilon_x = \varepsilon_y$) | 16 µm |
| Maximum Laslett tune shift (space charge) | -0.17 |
| Delivered longitudinal emittance (97 %) | 0.1 eV s |
| Delivered momentum spread (97 % full height) | 12.2 MeV |
| Delivered bunch length (97 % full length) | 8.2 ns |

Note (not in source): 292 turns x 1.879 µs = 0.549 ms at C = 474.2 m and
0.8 GeV; 44.705 and 52.812 MHz are $h$ = 84 at 0.8 and 8 GeV.

### PIP-II Table 2.20 (p. 81): Main Injector / Recycler requirements

[pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]

| Performance parameter | Requirement | Units |
|---|---|---|
| Particle species | Protons | |
| Injection beam energy (kinetic) | 8.0 | GeV |
| Extracted beam energy (kinetic) | 60-120 (MI keeps 1.2 MW down to 80 GeV) | GeV |
| Protons per pulse (injected) | 7.7 x 10^13 | |
| Protons per pulse (extracted) | 7.45 x 10^13 | |
| Slip-stacking efficiency | 97 | % |
| Controlled 8 GeV losses to abort | 0.8 | % |
| Controlled 8 GeV losses to collimators | 1.7 | % |
| Uncontrolled 8 GeV losses | 0.5 | % |
| Transition losses | 0.2 | % |
| Cycle time | 0.7-1.2 | s |
| Beam power | 1.0-1.2 | MW |
| Beam emittance (95 %, normalized) | 20 | mm-mrad |
| Bunching factor | 0.5 | |
| Laslett tune shift (injection) | -0.06 | |

PIP-II Table 2.19 (Booster instability parameters, p. 78): bunch population
8.3e10, rms longitudinal emittance 4.8 meV s, maximum RF voltage 0.75 MV,
maximum $\dot\gamma$ 0.5 ms$^{-1}$, $\gamma_t$ 5.47
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78]. Table 2.21
(Recycler, p. 88): 8.2e10 per bunch, 972 bunches, 2.5 mm mrad (n, rms),
3.6 meV s rms, 0.125 MV, $\gamma_t$ 21.6
[pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88].

### BAR tables (p. 11-12): Booster Accumulator Ring

[bar_rf_booster_tunnel p. 11]

| parameter name | value | units |
|---|---|---|
| Booster Synchrotron Circumference | 474.2 | m |
| Booster Synchrotron Radius | 75.47 | m |
| Booster Accumulator Circumference | 485.49 | m |
| Booster Accumulator Radius | 77.27 | m |
| BAR Injection Energy (kinetic) | 800 | MeV |
| BAR Injection Energy (Total) | 1738 | MeV |
| BAR Extraction Energy (kinetic) | 800 | MeV |
| $\gamma_T$ (for Booster = 5.4783) | 6.36 | |
| Revolution Frequency | 519822 | Hz |
| Revolution Period | 1.924 | µs |
| $\eta$ | -0.267 | |

RF properties, Booster injection for PIP2/LBNF [bar_rf_booster_tunnel p. 11]:
$h$ = 86, 44.705 MHz, bucket length 22.37 ns, 4 Booster-type cavities at
50 kV (0.2 MV), bucket area 0.074 eV s, half bucket height 2.62 MeV,
synchrotron frequency 12.65 kHz, 292 turns per injection, 0.56 ms, 6.70e12
for 81 bunches, 8.27e10 per bunch. DS-beam options [bar_rf_booster_tunnel
p. 12]: $h$ = 4 or 5, 2.079 or 2.599 MHz, 2 Recycler-type cavities at 10 kV
(20 kV), bucket area 2.35 or 1.68 eV s, batch 1.02e13. The BAR uses
$\eta = 1/\gamma_T^2 - 1/\gamma^2$ (negative below transition).

### Upgrade-path report Table II (p. 15): general parameters (rows SE-RCS, MI-SE)

[syphers_eldred_rcs_design p. 15]

| Parameter | Value | Unit |
|---|---|---|
| Linac final energy (kinetic) | 2 | GeV |
| Linac ave. current | 2 | mA |
| Linac pulse length | 3 | ms |
| Linac extension length | 120 | m |
| Potential CW beam power at 0.8 GeV | 1.6 | MW |
| Potential CW beam power at 2 GeV | 4 | MW |
| RCS final energy (kinetic) | 8 | GeV |
| RCS intensity | 35 | 10^12 |
| RCS batches to MI | 5 | |
| RCS circumference | 570 | m |
| RCS bend field (inj/ext) | 0.31/1.0 | T |
| RCS RF frequency (ext) | 52.8 | MHz |
| RCS RF voltage | 1.2 | MV |
| Potential pulsed beam power* at 8 GeV | 0.75 | MW |
| MI intensity | 175 | 10^12 |
| MI cycle time | 1.4 | s |
| MI RF peak voltage | 4.8 | MV |
| MI beam power (120 GeV) | 2.4 | MW |
| Potential beam power with ramp upgrade | 4 | MW |

\* Concurrent with 2.4 MW MI operation. Potential beam powers are for
dedicated operation at that energy, assuming a CW linac extension
[syphers_eldred_rcs_design p. 14-15].

Note (not in source): 1.0 T on $\rho$ = 29.65 m at 8 GeV; at 2 GeV
($B\rho$ = 9.29 T m) the same radius gives 0.313 T, consistent with the
printed 0.31 T (the source page does this check).

### Upgrade-path report Table III (p. 20): PIP-II linac, LBNF and multi-user modes

[syphers_eldred_rcs_design p. 20]

| Parameter | LBNF Mode | Multi-User Mode | comment |
|---|---|---|---|
| Beam Energy (MeV) | 800 | 800 | upgradable, see III D |
| Ave. current (mA) | 2 | 2 | limited by amplifiers, see III F |
| Pulse length (ms) | 0.5 | Programmable, CW | |
| Bunch rep. rate (MHz) | ~70 | Up to 162.5 | |
| Min. Bunch spacing (ns) | 6.2 | 6.2 | |
| Bunch length (ps) | 4 | 4 | |
| H- per bunch | 1.9e8 | Up to 4e8 | |
| H- per pulse | 6.5e12 | Programmable | |
| Pulse rep. rate (Hz) | 20 | Adjustable | |
| Beam power (kW) | 17 | Up to 1600 | |

### Upgrade-path report Table IV (p. 32): RCS general parameters

[syphers_eldred_rcs_design p. 32]. The "$\le$" before 570 is printed in the table and lost in
the text layer (source page caveat).

| Parameter | Value | Unit |
|---|---|---|
| RCS Intensity | 35 | 10^12 |
| RCS Injection Energy | 2 | GeV |
| RCS Extraction Energy | 8 | GeV |
| RCS Normalized Emittance (95%) | 24 | mm mrad |
| RCS Tune-Shift | 0.20 | |
| RCS Vertical Aperture | 4.4-6.2 | cm |
| RCS Circumference | $\le$ 570 | m |
| Number of RCS batches | 5 | |
| RCS Ramp-Rate | 20 | Hz |
| Available RCS Power (concurrent with 60 GeV MI) | 0.65 | MW |
| Available RCS Power (concurrent with 120 GeV MI) | 0.75 | MW |
| MI Intensity | 175 | 10^12 |
| MI Power (60 GeV MI) | 1.85 | MW |
| MI Power (80 GeV MI) | 2.00 | MW |
| MI Power (120 GeV MI) | 2.40 | MW |

### Upgrade-path report Table V (p. 37): RCS and accumulator ring lattices

[syphers_eldred_rcs_design p. 37]

| Lattice Parameter | RCS | AR | Unit |
|---|---|---|---|
| Circumference | 570 | 570 | m |
| Superperiodicity | 8 | 4 | |
| Maximum Beta functions (x,y) | 19, 19 | 32, 32 | m |
| Maximum Dispersion functions | 0.7 | 3.3 | m |
| Momentum compaction factor | 3.0 | 8.2 | 10^-3 |
| Injection insertion length | 12 | 17 | m |
| Additional straights per superperiod | 2 x 5.3 | 8 x 5.5 | m |
| Number of dipoles per superperiod | 8 | 12 | |
| Number of quadrupoles per superperiod | 17 | 25 | |
| Dipole Field | 1.0 | 0.31 | T |
| Quadrupole Field | 14 | 4.2 | T/m |

The text gives the injection insertion as 10 m [syphers_eldred_rcs_design p. 36]; the source page
reads about 10.3 m between triplet ends from Fig. 16 and about 20.6 m of
dispersion-free straight per superperiod (10.3 + 5.2 + 5.1), consistent with
the "20 m" of p. 38. Quadrupole field means gradient (T/m).

### Upgrade-path report Table VI (p. 38): RCS RF for 8 GeV, 20 Hz

[syphers_eldred_rcs_design p. 38]

| Parameter | Value | Unit |
|---|---|---|
| RF Frequency Range | 50.326-52.812 | MHz |
| Max RF Frequency Slew Rate | 248 | MHz/s |
| Total RF Voltage | 1.2 | MV |
| Required num. RF cavities (at 60kV) | 20 | |
| Max Acc. Rate | 380 | GeV/s |
| Average Beam Current | 3.0 | A |

Note (not in source, from the source page): $h$ = 101 on 570 m gives
50.34 MHz at 2 GeV and 52.83 MHz at 8 GeV; a sine ramp gives $\pi \cdot
20 \cdot 6$ GeV = 377 GeV/s; 0.73 MeV per turn at $f_{rev}$ = 523 kHz, so
$\sin\phi_s \approx$ 0.61 at 1.2 MV; 35e12 x e x 523 kHz = 2.9 A.

### Upgrade-path report Table VII (p. 40): RCS ramp options

[syphers_eldred_rcs_design p. 40]

| | 8 GeV, 20 Hz | 8 GeV, 30 Hz | 12 GeV, 20 Hz | unit |
|---|---|---|---|---|
| Min. RCS Intensity for 2.4 MW | 35 | 33.5 | 35 | 10^12 |
| Available RCS Power* | 0.75 | 1.2 | 1.1 | MW |
| RF Frequency Range | 50.326-52.812 | 50.326-52.812 | 50.326-52.965 | MHz |
| Max RF Frequency Slew Rate | 248 | 372 | 325 | MHz/s |
| Total RF Voltage | 1.2 | 1.9 | 2.1 | MV |
| Required num. RF cavities (at 60kV) | 20 | 32 | 35 | |
| Max Acc. Rate | 381 | 572 | 633 | GeV/s |
| Max Dipole Field | 1.0 | 1.0 | 1.4 | T |
| Max Dipole Slew Rate | 43 | 65 | 49 | T/s |
| Max Quad Field | 14 | 14 | 20 | T/m |

\* concurrent with 120 GeV MI operations. The 49 T/s of the 12 GeV column
does not follow from a sine ramp from 0.31 T to 1.45 T (about 72 T/s); the
other columns do (source page check). 12 GeV needs $B\rho$ = 43.0 T m, i.e.
1.45 T on 29.65 m; the table prints 1.4 T.

### Upgrade-path report Table VIII (p. 43): new Main Injector RF (row MI-SE)

[syphers_eldred_rcs_design p. 43]

| Parameter | Value | Unit |
|---|---|---|
| Frequency | 52.617-53.104 | MHz |
| Max. Acc. Rate | 240 | GeV/s |
| Frequency Slew Rate | 1.6 | MHz/sec |
| Acceleration Voltage | 2.7 | MV |
| Peak Beam Power | 7.1 | MW |
| Average Beam Power | 3.6 | MW |
| Peak Voltage | 4.8 | MV |
| Average Beam Current | 2.7 | A |
| Fundamental RF Current | 4.6-5.2 | A |

### Eldred-Lebedev-Seiya-Shiltsev Table I (p. 2): operating Booster, 2019 (row BST-400)

[eldred_shiltsev_sc p. 2]

| Parameter | Value | Comments |
|---|---|---|
| Circumference, $C$ | 474.20 m | |
| Inj. energy (kin.), $E_i$ | 400 MeV | $\beta_i=0.701$, $\gamma_i=1.426$ |
| Extr. energy (kin.), $E_f$ | 8 GeV | $\beta_f=0.994$, $\gamma_f=9.526$ |
| Cycle time, $T_0=1/f_0$ | 1/15 s | 20,000 turns |
| Harmonic number, $h$ | 84 | |
| RF frequency, $f_{RF}$ | 37.77-52.81 MHz | inj.-extr. |
| Max. RF voltage, $V_{RF}$ | 1.1 MV | |
| Trans. energy, $E_{tr}$ | 4.2 GeV | $\gamma_{tr}=5.478$, at $t=17$ ms |
| No. of cells, magnets | 24, 96 | FOFDOOD, 96°/cell |
| Total intensity, $N_p$ | $4.5\cdot10^{12}$ | $N_b=81$ bunches |
| Rms norm. emitt., $\varepsilon_{x,y}$ | 2.0 $\pi$ $\mu$m | 12 $\pi$ $\mu$m for 95% |
| $\beta$-functions, $\beta_{x,y}$ | 33.7/20.5 m | max. |
| Dispersion, $D_x$ | 3.2 m | max. |

Note (not in source, from the source page): 400 MeV gives $\beta$ = 0.713,
not the printed 0.701; $\gamma_{tr}$ = 5.478 gives 4.20 GeV kinetic and
$\alpha_c$ = 0.0333; 84 x 0.9945c/474.2 m = 52.8 MHz.

## Consequences for the Booster replacement

Requirement by requirement (master_prompt.txt), what the survey shows.

1. **Circumference 474.2 m.** Only the present Booster and PD2 use it. PD2
   chose it for 1:1 with the Accumulator and 1:7 with the MI
   [protondriver2_2002/01_ch01-03_layout_optics p. 11]; the MI harmonic
   588 = 7 x 84 matches $h$ = 84 in the Booster. Eldred-Valishev Table 2
   gives 21e12 per pulse at 474 m and 15 Hz with a 0.20 MI tune shift and
   prefers 600 to 660 m for MI space charge [eldred_valishev_rcs p. 11]; this
   is a downstream argument, not a lattice limit. The MI design fixes the
   ratio: 3319.419 m = 7 x 474.203 m and $h$ = 588 = 7 x 84; six Booster
   batches fill the MI [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking
   p. 8, 9]. The 2022 upgrade-path RCS uses 570 m (at most 570 m) with
   $h$ = 101 to keep the 53 MHz structure, and asks that the RCS be a
   sub-harmonic of the MI ($h$ = 588) for box-car injection
   [syphers_eldred_rcs_design p. 33, 41]; Note (not in source): 588/101 =
   5.82 is not an integer, while 588/84 = 7 for the 474.2 m ring, so the
   Booster circumference keeps the exact 1:7 ratio that the 570 m ring gives
   up. The present ring measures 474.20 m [eldred_shiltsev_sc p. 2] and
   24 x 19.8 m [johnson_pip2_injection p. 5].
2. **Peak dipole below 1.4 T.** At 8 GeV, $\rho \ge$ 21.18 m and total bend
   length $\ge$ 133.1 m (28.1 % of C) (Note above). For comparison: PD2 uses
   124.8 m at 1.49 to 1.5 T [protondriver2_2002/01_ch01-03_layout_optics
   p. 27]; Chou 124.8 m at 1.5 T [chou_rcs p. 2]; Eldred-Padidar uses
   exactly the 1.4 T bound ($\rho$ = 21.2 m) [padidar_lattice_optimization
   p. 4]. A PD2-type lattice at 1.4 T needs 8.3 m more dipole than PD2
   (Note: 133.1 - 124.8). J-PARC RCS runs at 1.1 T and 25 Hz
   [jparc_tdr/12_ch10a_parameter_list p. 742]. Note (not in source): at 20 Hz
   and 1.4 T the peak $\dot B$ of a sine ramp is 73.5 T/s, above the 50 T/s
   that Wei gives as a typical RCS limit [wei_ring_design/01_p001-028 p. 21].
   Quadrupoles: 10 T/m with 88 mm pole radius (PD2), 10.26 T/m (Chou), up to
   17.7 T/m with 25 mm pole radius (NL) are the conventional values in the
   references. The MI-94 magnets (1.72 T dipoles with 50.8 mm gap, 19.6 to
   20 T/m quadrupoles with 41.74 mm pole radius) are conventional but slow
   ramped (about 3 to 4.5 T/s)
   [main_injector_1994/04_ch3.1a_magnets p. 142, 159;
   main_injector_1994/05_ch3.1b_magnets p. 187]; they do not show what is
   possible at 20 Hz. The 20 Hz SE-RCS uses 1.0 T and 14 T/m at 43 T/s, and
   calls 1.4 T and 20 T/m (its 12 GeV option) reasonable, "in line with the
   maximum field of the Main Injector dipole"
   [syphers_eldred_rcs_design p. 37, 40]. Note (not in source): the target
   ring at 1.4 T and 20 Hz from 0.8 GeV needs 73.5 T/s, against 43 T/s
   (SE-RCS), 49 T/s printed or about 72 T/s computed (SE-RCS-12), 65 T/s
   (SE-RCS-30) and 35 T/s (PIP-II Booster)
   [syphers_eldred_rcs_design p. 37, 40].
3. **Stable Twiss in MAD-X.** The references give complete cell data for PD2
   (Table 3.2.1 plus the 10.777 m cell), NL (Table II cell), Chou (cell and
   drift list), J-PARC RCS (element positions from figures); the SE-RCS
   gives only an element sequence read from its superperiod figure and no
   strengths [syphers_eldred_rcs_design p. 35-36]; the present Booster has a
   maintained MAD-X model used by PyORBIT and Synergia
   [johnson_pip2_injection p. 6]; see
   `reference_lattices.md` and `lattice_optimization_and_madx_validation.md`.
4. **Reasonable spacing.** Values in use: PD2 0.47 m QF-QD and at least
   0.85 m quad-dipole [protondriver2_2002/01_ch01-03_layout_optics p. 24];
   Eldred-Padidar 0.2 m minimum [padidar_lattice_optimization p. 4]; Booster
   F-D gap 0.5 m [booster_1973/01_p001-053 p. 10] (0.50 m between 2.89 m
   magnets in the extraction-region drawing, Note on source page
   [kapin_extraction p. 11]); SE-RCS quadrupole-dipole gaps about 0.3 to
   0.5 m (fig.) [syphers_eldred_rcs_design p. 36]. See
   `vacuum_chambers_and_component_spacing.md`.
5. **0.8 to 8 GeV.** No reference ring has this exact range except the
   PIP-II Booster. Rigidity ratio 6.07 (PD2 7.29, J-PARC 4.0, NL 3.19).
   Laslett factor $\beta\gamma^2$ at 0.8 GeV is 2.889, versus 2.130 for PD2
   at 0.6 GeV and 9.29 for NL at 2 GeV. The SE-RCS designers chose 2 GeV
   injection because the same ring at 0.8 GeV with 35e12 would see -0.62
   [syphers_eldred_rcs_design p. 33]; they state that the Booster cannot take
   an injection energy above 0.8 GeV, and that "the length required for an
   appropriate H- injection straight (at least 1.4 GeV) cannot be
   accommodated by the Booster magnet layout or even the tunnel geometry"
   [syphers_eldred_rcs_design p. 9]. Their intensity at equal tune spread
   falls from 35e12 at 2 GeV to about 12.8e12 at 1.0 GeV (fig.)
   [syphers_eldred_rcs_design p. 18]; the source page extrapolates roughly
   8e12 at 0.8 GeV (its own extrapolation). Raising Booster injection from
   0.4 to 0.8 GeV is estimated to allow +41 % intensity, +31 % with the
   change to 20 Hz [eldred_shiltsev_sc p. 11].
6. **No transition crossing.** Real-$\gamma_t$ solutions in the references
   with $\gamma_t$ between 12.3 and 18.6: PD2 13.8, PD2-MM 12.35, NL 15.2,
   EV about 14.3 (if kinetic), Chou 18.6; all need $\alpha_c$ from 0.0029 to
   0.0066, against 0.0337 for the present Booster; SE-RCS 3.0e-3 (Note:
   $\gamma_t$ = 18.3) from tight focusing plus missing dipoles
   [syphers_eldred_rcs_design p. 36-37]. The cost of crossing in the
   present Booster is documented: transition at 4.2 GeV, 17 ms, no
   $\gamma_t$-jump system; losses below 0.5 % up to about 6e12, then 7 %
   at 7e12; bunching factor peaks near 15 at transition; emittance spikes
   [eldred_shiltsev_sc p. 2, 4, 7, 8]. J-PARC RCS has
   $\gamma_t$ = 9.14, which would not be enough here ($\gamma$ = 9.53 at
   8 GeV). Imaginary-$\gamma_t$ examples (J-PARC MR, PD2-IG, Teng,
   Trbojevic) have peak beta 35 to 280 m. The MI-94 90 deg FODO lattice
   has $\gamma_t$ = 21.8 (Table 1-1) or 21.60 (MAD) at $\nu_x$ = 26.425
   [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9;
   main_injector_1994/12_appendix_lattice_files p. 529]; Note (not in
   source): with $\gamma_t \approx 0.82\,\nu_x$ a FODO ring needs
   $\nu_x$ above about 11.6 for $\gamma_t > 9.53$, which at 474.2 m means
   cells far shorter than the MI's or a lattice that is not plain FODO.
   Details in
   `transition_free_lattices.md` and
   `transition_energy_and_momentum_compaction.md`.
7. **RF space for at least 20 Hz.** Required energy gain at 20 Hz is
   738 kV/turn (Note above and [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications
   p. 73]); the PIP-II Booster requires 1.2 MV total from 22 cavities of
   2.35 m (about 52 m of straight). PD2 planned 20 to 22 cavities of 2.35 m
   for 1.05 MV at 15 Hz and needed at least 7.05 m between quadrupoles for 3
   cavities per straight cell [protondriver2_2002/01_ch01-03_layout_optics
   p. 24]. NL places 16 + 10 cavities in one 7-cell straight
   [nagaitsev_lebdev_rcs p. 13]. Eldred-Valishev allows up to 2 MV at 15 Hz
   with 11 GeV [eldred_valishev_rcs p. 17]. The MI-94 puts all 18 of its
   53 MHz cavities (4 MV) in one dispersion-free straight, at 2.8225 m
   ($\lambda_{RF}/2$) pitch over 69 m
   [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303, 305;
   main_injector_1994/12_appendix_lattice_files p. 507]. The SE-RCS needs
   1.2 MV from 20 Booster-type cavities (60 kV, 2.5 m flange to flange) for
   2 to 8 GeV at 20 Hz, and states that each 20 m of dispersion-free
   straight holds up to 8 parallel-biased or 16 perpendicular-biased
   cavities, so 3 of its 8 superperiods suffice for RF
   [syphers_eldred_rcs_design p. 37-38]. The present Booster runs up to
   1.1 MV [eldred_shiltsev_sc p. 2]. Note (not in source): for 0.8 to 8 GeV
   at 20 Hz the peak energy gain per turn is 738 kV (above); at $\phi_s$ =
   45 deg, 1.044 MV / 60 kV = 18 cavities, 45 m at 2.5 m each; at the 1.2 MV
   of PIP-II, 20 cavities, 50 m. The cavity length is printed as 2.25 m
   [eldred_valishev_rcs p. 17], 2.35 m [bar_rf_booster_tunnel p. 5] and
   2.5 m flange to flange [syphers_eldred_rcs_design p. 37].
8. **Injection straight at least 8 m.** Values in the references: NL
   10.43 m [nagaitsev_lebdev_rcs p. 16]; SNS 12.5 m
   [wei_ring_design/01_p001-028 p. 6]; J-PARC about 6.9 m between
   quadrupoles inside an 18 m injection region
   [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142];
   PD2 about 7.1 m free per straight cell
   [protondriver2_2002/01_ch01-03_layout_optics p. 25]; Chou 7.55 m
   [chou_rcs p. 2]; present Booster 5.68 m flange to flange
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]; EV 6.5 m
   [eldred_valishev_rcs p. 19]. Only NL and SNS meet 8 m directly in a
   single drift. The PIP-II Booster lengthens L11 to 6.82 m flange to flange
   by shortening the adjacent magnets by about 0.75 m, with the foil at
   $\beta_x$ 6.17 m, $\beta_y$ 20.3 m, $D_x$ about 2.2 m
   [johnson_pip2_injection p. 8, 9, 10, 11]. The SE-RCS uses a 10 to 12 m
   insertion assuming transfer from an accumulator ring or laser stripping;
   direct foil injection at 2 GeV needs a 17 m chicane straight and larger
   beta [syphers_eldred_rcs_design p. 34-37]; its accumulator ring has a
   17 m straight with $\beta_x\beta_y$ = 440 m$^2$
   [syphers_eldred_rcs_design p. 39]. (The MI injects into a 69 m, 2-cell straight, MI-10, with
   17.29 m quadrupole spacing
   [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18]; at
   3.3 km this scale does not transfer.) See `injection_straight_and_h_minus_injection.md`.
9. **Fit in the 10 ft tunnel.** The surveyed magnets range from the
   Booster's 13 x 18 in cross section [booster_rookie_book/01_p001-046 p. 20]
   to PD2's 1270 x 830 mm dipole laminations
   [protondriver2_2002/03_ch05_technical_systems p. 65] and J-PARC's
   1530 x 1240 mm dipoles [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies
   p. 429] in a 7.0 m wide arc tunnel
   [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603]. PD2 is placed in
   a new tunnel 27 ft deep (present Booster 13.5 ft)
   [protondriver2_2002/01_ch01-03_layout_optics p. 12, 13]. The present
   gradient magnets are 18.0 x 13.0 in (457 x 330 mm) outside; the 1968
   design used 24 x 16 in [kapin_extraction p. 7, 8]. The SE-RCS report
   does not address tunnel width; its site plan places the new ring away
   from the Booster tunnel (reading of the drawing on the source page)
   [syphers_eldred_rcs_design p. 14]. See
   `booster_tunnel_and_footprint.md`.
10. **Minimize peak beta.** Transition-free 8 GeV designs reach peak beta
    15 to 20 m (Chou 16.2, PD2 20.33, NL about 15 regular, EP 17.80); the
    present Booster has 33.7 m. Peak beta near 20 m was a PD2 design
    criterion ($\beta \le$ 20 m, $D \le$ 2.5 m)
    [protondriver2_2002/01_ch01-03_layout_optics p. 23]. For a FODO
    reference: MI-94 reaches 57 m (Table 1-1) or 60.00 / 63.08 m (MAD) with
    a 17.29 m half-cell
    [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9;
    main_injector_1994/12_appendix_lattice_files p. 529]; Note (not in
    source): $\beta_{max}$ is about 3.3 to 3.6 times the half-cell length at
    90 deg, so peak beta below 20 m in a FODO arc needs half-cells shorter
    than about 6 m. The SE-RCS reaches 19 m with arc half-cells of about
    4.3 to 4.5 m (fig.) and triplets at the insertions; its stated rule is
    that FODO peak beta scales with cell length, so many alternating
    quadrupoles minimize beta [syphers_eldred_rcs_design p. 36, 37]. Its
    accumulator ring, with a 17 m straight, reaches 32 m
    [syphers_eldred_rcs_design p. 37].

11. **Realistic magnet designs with 2D cross section and FEA over the
    ramp.** The survey gives the parameter envelope against which a new
    magnet can be checked; no reference in the survey gives a full 2D/FEA
    study of a 20 Hz main dipole for this ring. Values for comparison
    (Tables 3a and 3b): present Booster gradient magnets, 18 x 13 in, full
    gaps 41.7 mm (F) and 57.15 mm (D), 24 and 28 turns per coil, peak about
    0.7 T, 15 Hz on a Q = 40 resonant network [kapin_extraction p. 8;
    eldred_shiltsev_sc p. 2; booster_rookie_book/01_p001-046 p. 3]; new
    PIP-II D magnets (standard, short, wide-gap) modelled in 2D and 3D OPERA,
    random errors of 50 and 100 units compensable with the Booster correctors
    [johnson_pip2_injection p. 23]; working aperture specification for new
    gradient magnets 2.5 to 3 in [kapin_extraction p. 4]; SE-RCS 1.0 T,
    14 T/m, 43 T/s, ceramic pipe with 10 µm metal coating, eddy heating below
    15 °C up to 30 Hz [syphers_eldred_rcs_design p. 37, 38]; PD2 1.5 T,
    10 T/m with 88 mm pole radius, 0.35 mm laminations
    [protondriver2_2002/03_ch05_technical_systems p. 64, 71]; J-PARC RCS
    1.1 T at 25 Hz with 210 mm gap [jparc_tdr/12_ch10a_parameter_list
    p. 742]; NL 0.874 T, 44 mm gap, 17.4 T/m with 25 mm pole radius
    [nagaitsev_lebdev_rcs p. 28, 29]. Note (not in source): $\dot B$ for the
    target ring from 0.8 GeV at 20 Hz is 52.5 to 73.5 T/s for 1.0 to 1.4 T
    peak, the highest in the survey; eddy-current field distortion over the
    ramp is therefore the critical FEA case. For a small pulsed magnet the
    PIP-II painting-magnet study shows an Inconel pipe giving about ±10 %
    field distortion against below 1 % without pipe
    [johnson_pip2_injection p. 19]; details in `magnets_rapid_cycling.md`.
12. **2D and 3D mock-up within the tunnel and spacing.** Survey magnet
    envelopes: Booster 457 x 330 mm cross section, 2.89 m long, 0.50 m F-D
    gap [kapin_extraction p. 8, 11]; PD2 dipole laminations 1270 x 830 mm
    [protondriver2_2002/03_ch05_technical_systems p. 65]; J-PARC RCS dipole
    1530 x 1240 mm [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429].
    The magnet height under the rising extraction line is limited:
    $L_{new} \le L_{old} - (h_{new} - H_{old})/\tan 2.5°$, so a 3 m D magnet
    raised from 13 to 16 in would shrink to 1.3 m [kapin_extraction p. 20].
    The present Booster is being modelled in 3D in site coordinates from the
    MAD-X survey output [johnson_pip2_injection p. 6]. See
    `booster_tunnel_and_footprint.md`.
13. **Emittance no worse than the PIP-II Booster; 8e12 at 0.8 GeV with
    reasonable tune spread and aperture.** Benchmarks: PIP-II Booster
    delivers 16 mm mrad (n, 95 %) with a Laslett tune shift of -0.17 at
    6.7e12 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52];
    painting to 16π (n, 95 %) = 10.259π (u) at 0.8 GeV
    [johnson_pip2_injection p. 11]; the present Booster delivers 12π (n,
    95 %), 2.0 rms [eldred_shiltsev_sc p. 2] and peaks at about 0.65 tune
    shift at 4.6e12 with O(5 %) early losses [eldred_shiltsev_sc p. 4, 9];
    operating RCSs stay below 0.2 to 0.4 [eldred_shiltsev_sc p. 9]; MI
    requirement 20 mm mrad (n, 95 %) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems
    p. 81]. Note (not in source): short answer 19 gives about -0.20 to -0.21
    for 8e12 at 0.8 GeV with 16 mm mrad, from the PIP-II and SE-RCS numbers.
    Aperture rules in the survey: SE-RCS pipe from the $8\sigma$ beam at the
    maximum beta plus ±3 mm, collimator at $3\sigma$, ratio 1.78
    [syphers_eldred_rcs_design p. 37]; J-PARC 1.5 per step
    [jparc_tdr/12_ch10a_parameter_list p. 741]; present Booster vertical
    acceptance 20 to 25π, collimator limited [eldred_shiltsev_sc p. 10].
    Tune-space data for tracking: present Booster low-loss region above
    fractional tunes of about 0.62 to 0.67 (x) and 0.64 to 0.74 (y), best
    near 0.74 to 0.80 / 0.87 to 0.90 at high intensity, losses rising as
    about $Q'^{1.9}$ [eldred_shiltsev_sc p. 5]. Details in
    `space_charge_apertures_and_beam_parameters.md`.
14. **$D_x'$ = 0 at the injection centre, symmetric 4-bump chicane within
    the H- stripping limit, painting, BTL matching.** Survey values: PIP-II
    Booster injection in L11 at $D_x \approx$ 2.2 m, four ORBUMP magnets,
    97 mm vertical bump plus 16 mm vertical and 6 mm horizontal painting,
    eight painting magnets outside the straight with 0.0046 T m and a 70 mm
    gap, eight BTL quadrupoles and six correctors to match the foil Twiss
    ($\beta_x$ 3.24 m, $\beta_y$ 10.7 m from the ring values 6.17 and
    20.3 m) [johnson_pip2_injection p. 8, 10, 11, 14, 18, 20]; SE-RCS
    four-magnet chicane over 17 m at 2 GeV with 0.17 T inner chicane and
    inflector (stripping well below 1e-6 /m) and 0.34 T outer magnets, 6 m
    for painting magnets, 58.2 cm linac-beam clearance
    [syphers_eldred_rcs_design p. 34]. The 0.17 T value is stated for 2 GeV
    only; the field limit at 0.8 GeV is not in these source pages and is
    treated in `injection_straight_and_h_minus_injection.md`. Dispersion at
    the injection point: PD2, NL, J-PARC RCS, SE-RCS and SE-AR place
    injection in dispersion-free straights (Tables 2a, 2b); the present
    Booster injects at about 2.2 m.
15. **Sextupoles: realistic designs, zero chromaticity, no harmful
    third-order resonances.** Survey values (Table 3b): PD2 SF/SD 20 + 20 x
    0.30 m, 49.10 / -71.05 T/m$^2$ for natural $\xi$ = -13.6 / -11.9
    [protondriver2_2002/01_ch01-03_layout_optics p. 27, 29]; J-PARC RCS 18
    in 3 families; J-PARC MR 72, 0.7 m, 230 T/m$^2$; MI-94 108 at
    120 T/m$^2$, 0.457 m; Chou 24 + 24; PD2-IG 60 x 0.25 m; the SE-RCS only
    leaves space for chromaticity correctors [syphers_eldred_rcs_design
    p. 36]. Natural chromaticities printed for the RCS designs in Table 2b lie
    between -8.5 (J-PARC RCS) and about -25 (NL, EV). The present Booster operates at
    -4 / -16 at injection, not zero, because a lower limit on chromaticity
    is set by coherent stability at high intensity, while losses grow as
    about $Q'^{1.9}$ [eldred_shiltsev_sc p. 5]. The SE report recommends a
    superperiodic lattice to enhance dynamic aperture
    [syphers_eldred_rcs_design p. 33], and Eldred et al. list "enforcing
    perfect periodicity of the focusing optics" as a loss reduction path
    [eldred_shiltsev_sc p. 11].
16. **Extraction kicker and septum without high-field losses.** Present
    Booster: 5 vertical kickers in L02 (5.23 µrad/kV, 48 kV nominal, 60 kV
    maximum, about 1.0 to 1.26 mrad total), about 90 to 102 deg of vertical
    phase to a 44 mrad Lambertson-type pulsed septum in L03 (plate 4.75 mm,
    bottom about 12 mm above axis), kicked beam 20 to 25 mm above axis at
    the septum; at present gaps the F and D magnets just upstream of the
    septum intercept up to about 8 % and 3 % of the kicked beam in MAD-X
    tracking, removed only with at least 5 mm larger half-gaps
    [kapin_extraction p. 6, 11-20, 22-26]; kicker rise time about 70 ns
    needs a gap of 3 of 84 bunches, cleared by a notcher, 1.4 % loss
    [eldred_shiltsev_sc p. 4]. The SE-RCS puts kicker and septum in the
    dispersion-free straights between arcs "giving clean separation without
    enlarged dipole apertures" [syphers_eldred_rcs_design p. 36]. Survey
    rule (Note, not in source): the target lattice should give the kicked
    beam its displacement inside a straight, not inside the downstream
    magnets, so that the 20 to 25 mm offset needed at the septum does not
    pass through gradient-magnet poles. Details in
    `extraction_and_downstream_requirements.md`.

Beam parameters. master_prompt.txt requirement 13 sets 8e12 injected at
0.8 GeV and an emittance at the Recycler no worse than the PIP-II era
Booster; it gives no number for that emittance. The PIP-II values are
6.5e12 at 20 Hz, 16 mm mrad (n, 95 %), 0.1 eV s (97 %), Laslett
-0.17 (PIP-II Booster) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications
p. 52]; MI acceptance 40π (n) [protondriver2_2002/01_ch01-03_layout_optics
p. 11] and PIP-II MI requirement 20 mm mrad (n, 95 %)
[pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; MI-94
design admittance > 40π mm mrad (n) and > 0.5 eV s, bucket at least 0.2 eV s
for the Booster beam
[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9;
main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]. The SE-RCS, which
feeds the MI directly with 35e12, uses 24 mm mrad (n, 95 %)
[syphers_eldred_rcs_design p. 32]. Note (not in source): 8e12 is 1.23 times
the PIP-II 6.5e12; with the same 16 mm mrad this raises the tune shift in
proportion (short answer 19).

## Open points and gaps in the references

Not covered by any source page:
- Circumference of ISIS, CSNS, ESS, PSR, AGS Booster (only figure-based
  estimates for CSNS and ESS here); lattice tables of ISIS, CSNS, PSR, AGS
  Booster, CERN PSB/PS, KEK, U70 (only tunes and superperiodicity from Wei
  Table I).
- Repetition rate and intensity of the Chou and Eldred-Padidar designs;
  magnet gaps and quadrupole bores of Chou and Eldred-Valishev; dipole count
  of Eldred-Valishev; tunes of Eldred-Padidar.
- Natural chromaticity of the present Booster; momentum compaction of SNS,
  ESS, CSNS (not in the source pages).
- RF voltage and cavity data of SNS beyond 60 kV, of ISIS and CSNS beyond
  cavity counts.
- Whether Tang Table 3 acceptances are normalized; whether Eldred-Valishev
  "transition energy" is kinetic or total.
- No reference gives a complete ring at 474.2 m, 0.8 to 8 GeV, 20 Hz,
  below 1.4 T and without transition.
- MI-94: beam power not printed; collimator acceptance not given; RF cavity
  bore not given and the cavity length printed without unit; the MAD
  appendix prints no element lengths, gradients or bend angles, so
  quadrupole strengths per cell type cannot be recovered; the plane of the
  Table 1-1 $\beta_{max}$ = 57 m is not stated.
- SE-RCS (2022 upgrade path): no tunes, chromaticities, $\gamma_t$ (only
  $\alpha_c$), dipole or quadrupole lengths, quadrupole bores, sextupole
  data, longitudinal emittance or momentum acceptance; the element sequence
  exists only as a figure reading; the report states that the lattice is
  an example "in lieu of a full optimization" and that an operating point
  and dynamic aperture study are still required [syphers_eldred_rcs_design
  p. 35-36]. Nothing in it addresses 474.2 m, 0.8 GeV injection (beyond the
  -0.62 tune shift) or the Booster tunnel.
- SE-AR: tunes, chromaticity, magnet lengths not given.
- Present Booster: natural chromaticity still not given; the RF voltage of
  the 2019 machine (1.1 MV) and the PIP-II cavity length are given in
  several versions (see conflicts).
- None of the new sources gives a 2D/FEA study of a 20 Hz main dipole for a
  0.8 to 8 GeV ring (requirement 11), a sextupole layout for a
  transition-free 474.2 m ring (requirement 15), or an extraction design for
  a new lattice (requirement 16); the Kapin study is for the present
  lattice only [kapin_extraction p. 9, 20].

Conflicts between and within sources (both values are in the tables):
- J-PARC RCS: $\gamma_t$ 9.14 / 9.17 / 8.95; $\alpha_c$ 0.012 / 0.0125;
  $\rho$ 12.578 / 11.65 / 11.5985 m; dipole core 3.000 / 2.770 m; peak field
  1.1 T (TDR) / 1.4 T (Wei); maximum quad gradient 4.21 / 4.6 / 4.63 T/m;
  RF 1.23-1.67 / 1.36-1.86 MHz; voltage 450 / 467 / 495 kV; per cavity
  43 / 42 / 45 kV; cavity 1.966 m / "500 mm"; tunes (6.68, 6.27) /
  (6.72, 6.35); peak beta 26.3 m (TDR table) / about 36 to 40 m (review
  figures).
- J-PARC MR: tunes (22.25, 22.23) / (22.33, 22.28) / (22.3, 17.3-22.3) /
  (22.4, 22.25); cavities 6 / 7; cycle 3.64 / 3.53 s.
- Present Booster: $\gamma_t$ 5.446 / 5.45 / 5.47 / 5.4783; circumference
  misprint 2π x 74.47; repetition rate 15 (design) / 2.5 (actual 2002) /
  7.5 (Tang, Wei) / 20 (PIP-II); intensity 3.8e12 / 4e12 / 4.5e12 / 5e12 /
  6.5e12; beam power 43 / 50 / 100 kW; Tang Table 1 average current
  inconsistent with its own intensity and power columns (also for
  Booster-U); tunes 6.7/6.7 vs 6.7/6.8; phase advance 96 deg vs 100.5 deg
  implied by the tune; normalized emittance 12π / 15π / 16; longitudinal
  emittance 0.25 / 0.1 eV s; injection RF frequency 37.77 / 37.86 MHz;
  RF voltage 810 kV (1973) / 0.86 MV (1998) / 1.1 MV (2019,
  [eldred_shiltsev_sc p. 2]) / 1.2 MV (PIP-II); cavities 16 / 17 / 22; long
  straight 6 m / about 5.7 m / 5.68 m (6.0 m on an older drawing, 5.68 m in
  the text [johnson_pip2_injection p. 5, 8]); short straight 1.2 m / 0.9 m /
  0.88 m; acceptance 90π/40π (1973) vs 24.3/15.0 (Tang) vs vertical 20 to
  25π collimator limited [eldred_shiltsev_sc p. 10]; $\gamma_t$ also 5.478
  [eldred_shiltsev_sc p. 2]; injection tunes 6.78/6.88
  [eldred_shiltsev_sc p. 5] vs base tunes 6.78/6.81
  [johnson_pip2_injection p. 8]; phase advance per cell 96 deg
  [eldred_shiltsev_sc p. 2; booster_rookie_book/01_p001-046 p. 3] vs
  101.88 deg (0.283 x 2π, 1979 report quoted [kapin_extraction p. 22]);
  Eldred et al. print $\beta_i$ = 0.701 at 400 MeV (0.713 by calculation)
  [eldred_shiltsev_sc p. 2]; Booster RF cavity length 2.25 m
  [eldred_valishev_rcs p. 17] / 2.35 m [bar_rf_booster_tunnel p. 5] / 2.5 m
  flange to flange [syphers_eldred_rcs_design p. 37]; injected intensity
  for PIP-II 6.7e12 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications
  p. 52] vs 6.5e12 H- per linac pulse [syphers_eldred_rcs_design p. 20];
  long-straight dispersion about 1.2 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications
  p. 53] vs about 2.2 m at the foil in L11 [johnson_pip2_injection p. 8;
  pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]; painting
  linac Twiss at the foil 3.24 / 10.7 m (specified) vs 3.0003 / 9.7401 m
  (plotted) [johnson_pip2_injection p. 11]; extraction septum deflection
  44 mrad (1973 to 2004 references) vs "100 mrad" copied from the 1968
  design [kapin_extraction p. 8, 22].
- PD2: $\gamma_t$ 13.8 / 13.758 / 13.82; tunes (11.747, 8.684) /
  (11.7, 7.34) / (11.415, 7.303); $\rho$ 19.77 printed vs 19.86 from
  geometry; peak field 1.5 / 1.49 T; quad gradient 10 / 10.02 / 9.5626 T/m;
  QF length 1.262 / 1.261 m; B1 length 5.646 / 5.72 m; occupied buckets
  81 / 82; MM alternative peak beta 19.2/20.7 m and $D$ 4.3 m in Table
  3.4.2 but about 26/30 m and about 3 m in the text (p. 40 vs p. 42);
  Eldred-Valishev lists PD2 emittance as 40 mm mrad (95 %) while
  PD2 gives 40π as the 100 % circulating value.
- NL: quadrupole count 130 / 132; gradient and length 17.675 T/m, 0.659 m
  (Table II) / 17.43 T/m, 0.612 m (Table V); dipole injection field 0.2184 T
  inconsistent with 2 GeV.
- Eldred-Valishev: transition energy 12.5 (Table 5) / 13 GeV (Table 1);
  intensity 26e12 / 25e12; MI cycle 1.867 / 1.800 s; MI-ramp scenario
  3.4 / 3.5 MW; "available RCS power" 80 kW for PIP-II against 166 kW
  delivered by the PIP-II Booster (different quantities).
- Main Injector 1994-95 design (MI-94), within the handbook: $\beta_{max}$
  57 m (Table 1-1) / 58 m (text p. 14) / 60.00 m H and 63.08 m V (MAD);
  $\gamma_t$ 21.8 (Table 1-1, section 2.9) / 21.599969 (MAD); natural
  chromaticity -33.6 / -33.9 (Table 1-1) vs -33.68 / -32.87 (MAD) and
  -33.65 / -32.87 (sextupole section); $D_{max}$ 1.9 / 1.972 m;
  circumference 3319.419 (Table 1-1, survey) / 3319.390644 m (MAD total
  length); RF straight 136 / 138 m; transverse emittance 12π (Table 1-1) /
  20 to 30π (expected Booster beam) / 20π (instability calculations); RF
  voltage 4 MV (Table 1-1) / 400 kV (instability calculations); octupole
  count 54 + 8 = 62 / 66 (Table 3.1-3); trim quads 16 / 24 (corrector
  supplies); fixed-target protons 3e12 (Table 1-2, misprint) / 3e13
  (origins in the MI-94 rows and the source pages
  main_injector_1994/01, 04, 05, 07, 12). Against the operating MI quoted by
  PD2 (row MI): dipole gap 50.8 mm (MI-94) / pole gap 53.1 mm (PD2);
  $\gamma_t$ 21.6 of PD2 and PIP-II equals the MAD value, not Table 1-1.
- SE-RCS (upgrade-path report): circumference 570 m (Tables II, V) vs at
  most 570 m (Table IV); injection insertion 12 m (Table V) vs 10 m (text);
  beam pipe "7.0 cm or 2.25"" (2.25 in = 5.7 cm); aperture example at
  $\beta$ = 30 m vs 19 m lattice maximum; maximum acceleration rate 380
  (Table VI) vs 381 GeV/s (Table VII); 12 GeV dipole slew 49 T/s printed vs
  about 72 T/s for a sine ramp; 12 GeV peak 1.4 T printed vs 1.45 T needed
  on the 29.65 m radius; dipole length about 2.5 m (figure) vs 2.91 m needed
  for 64 dipoles at 1.0 T; tune shift "0.20" vs "-0.2"; emittance "mm mrad"
  vs "24π mm mrad"; RF cavities 20 (Table VI) vs 20 to 22 (text); "the other
  three superperiods" in an 8-superperiod ring; Fig. 14 legend 37e12 and
  30 Hz vs caption 35e12 and 20 Hz [syphers_eldred_rcs_design p. 15, 32-40].
- Eldred et al. 2019 Booster study: chromaticity of the high-intensity scan
  -4/-16 (figure caption) vs -12/-12 (Table II and text); the combined +44 %
  intensity gain is not the product of the stated +32 % and +31 % factors
  [eldred_shiltsev_sc p. 5, 11].
- Kapin extraction slides: DMAGU03 end read as 48.40 m (gives 4.89 m) vs
  2.89 m for the other magnets; the 0.9 in / 24.0 mm label; variants 3 and 4
  both print 23.5 mm at the septum [kapin_extraction p. 9, 11, 16, 18].
- SNS tunes (6.23, 6.20) / (6.40, 6.30); SNS intensity 14e13 / 14.6e13 /
  2e14; ISIS 2.5e13 / 3.75e13 and 0.16 / 0.24 MW; PSR 2.5e13 / 3.1e13 /
  5e13.

