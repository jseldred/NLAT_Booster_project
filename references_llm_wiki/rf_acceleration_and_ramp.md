---
topic: rf_acceleration_and_ramp
scope: RF for acceleration from 0.8 to 8 GeV at 20 Hz or more; ramp rate vs RF voltage, sinusoidal and dual-harmonic ramps, synchronous phase and bucket area, harmonic number and frequency sweep, cavity technologies, beam loading, RF straight-section length.
sources: [booster_1973/01_p001-053, booster_1973/02_p054-097, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, bar_rf_booster_tunnel, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, protondriver2_2002/06_ch17-21_mi_magnets_systems, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/13_ch10b_parameter_list, nagaitsev_lebdev_rcs, eldred_valishev_rcs, tang_ring_design, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, alpha_c_tutorial, chou_rcs, padidar_lattice_optimization, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/02_sec2.4_beamlines_transfers, main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies, main_injector_1994/08_ch3.4-3.5_rf_extraction, main_injector_1994/09_ch3.6_instrumentation, main_injector_1994/11_ch4_civil_enclosure_drawings, main_injector_1994/12_appendix_lattice_files, syphers_eldred_rcs_design, eldred_shiltsev_sc]
updated: 2026-12-10
---

# RF acceleration and ramp

## What this page covers

This page gives what a lattice designer needs to size the RF system of a 474.2 m, 0.8 to 8 GeV (kinetic) proton rapid-cycling synchrotron at 20 Hz or more, and to reserve straight-section length for it (requirements 5 and 7 of master_prompt.txt):

- the relation between magnet ramp and energy gain per turn, with the derivation and the 20 Hz worked example (738 kV peak for a sinusoidal ramp);
- the RF voltage needed for a given synchronous phase, the bucket area, the synchrotron frequency;
- the effect of a dual-harmonic (fundamental plus 12.5 % second harmonic) magnet ramp, and second-harmonic RF for bunch flattening;
- the harmonic number h = 84 and the frequency sweep 44.705 to 52.812 MHz;
- RF programs of reference machines, including the full J-PARC RCS program table;
- cavity technologies (ferrite parallel-biased, perpendicular-biased garnet/YAG, magnetic alloy) with voltage, length, gradient, frequency range and power;
- beam-loading formulas and Robinson limits;
- the straight-section length the RF takes in each reference design, and cavity counts and lengths for the 474.2 m ring at 20 Hz;
- the Fermilab Main Injector 53 MHz RF system as designed in 1994 (18 cavities, 4 MV, voltage limits, power, beam loading, cavity packing), as the slow-ramp, fixed-frequency counterpart of the Booster RF and the receiving end of the 53 MHz transfer;
- the RF tables of the 2022 Fermilab RCS upgrade-path design (570 m, 2 to 8 GeV, 20 Hz: 1.2 MV, 20 cavities of 60 kV at 2.5 m, h = 101; and its 30 Hz and 12 GeV variants), which is the closest published analogue of the 474.2 m, 0.8 to 8 GeV, 20 Hz case;
- the RF parameters and RF program of the present Booster as operated in 2019 (h = 84, 37.77 to 52.81 MHz, 1.1 MV, adiabatic capture, bunch rotation, bunching factor through the cycle);
- what the RF implies for all 16 requirements of master_prompt.txt (Consequences section).

Neighbouring pages (by file name):
- `existing_booster_rf_injection_extraction.md`: the present Booster RF hardware and operation in full.
- `instabilities_and_impedance.md`: coupled-bunch and single-bunch instabilities, impedance budgets, HOM damping. Beam-loading formulas and limits are also given here.
- `magnets_rapid_cycling.md`: resonant power supplies, dB/dt limits, eddy currents, the dual-harmonic supply hardware.
- `space_charge_apertures_and_beam_parameters.md`: bunching factor, longitudinal emittance needs, apertures (including cavity bore).
- `transition_energy_and_momentum_compaction.md`, `transition_free_lattices.md`: slip factor and γt, which enter the bucket area.
- `booster_tunnel_and_footprint.md`: tunnel width and height that the cavities and power amplifiers must fit in.
- `vacuum_chambers_and_component_spacing.md`: flange and bellows spacing between cavities and magnets.
- `extraction_and_downstream_requirements.md`: 53 MHz bucket-to-bucket transfer to the Recycler and Main Injector, slip-stacking, the MI interface (bucket area the MI needs, phase lock, batch structure, kickers). This page gives only the MI RF numbers that bear on the Booster RF.
- `reference_lattices.md`, `machine_parameter_survey.md`: full parameter lists of the machines quoted here.

## Conventions and notation

- Energies: T is kinetic energy (GeV), E = T + m total energy, m = 0.93827208816 GeV the proton mass, p momentum in GeV/c, γ = E/m, β = p/E. "0.8 to 8 GeV" means kinetic.
- Rigidity: Bρ [T m] = p [GeV/c] / 0.299792458.
- C = 474.2 m circumference, R = C/2π = 75.47 m mean radius, ρ bending radius in the dipoles.
- V is the RF voltage amplitude summed over all cavities of one harmonic system (per turn). For protons the energy gain per turn in eV equals V sin φs in volts; this page writes it in keV or kV interchangeably.
- Synchronous phase φs in the **sine convention**: φs = 0 is no acceleration, the energy gain per turn is eV sin φs, and below transition the stable phase is 0 < φs < 90°. J-PARC [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156], PD2 [protondriver2_2002/02_ch04_beam_dynamics p. 52], the PD2 Main Injector chapters [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161] and the 1973 Booster report [booster_1973/02_p054-097 p. 88] use this convention. The 1973 report gives φs above 90° after transition (111° to 126°), which is the same convention extended past transition. The Main Injector handbook figures use the same convention: φs rises to about 40 to 55° before transition and is about 120 to 135° after it (180° − φs below) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91].
- Slip factor η = 1/γt² − 1/γ² (negative below transition; the MI handbook uses the same definition [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130]). PD2 lists η from −0.3668 to −0.0058 for 0.6 to 8 GeV with γt = 13.82 [protondriver2_2002/02_ch04_beam_dynamics p. 48], and J-PARC lists −0.479/−0.058 for the RCS [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587]; both match this sign. The alpha_c tutorial is not consistent in sign between its sections [alpha_c_tutorial p. 26-27], and Nagaitsev and Lebedev do not state their sign [nagaitsev_lebdev_rcs p. 13]. Formulas below use |η| where the sign does not matter.
- h harmonic number, f_rf = h f_rev = h β c / C, f_rev revolution frequency, f_rep magnet repetition rate (Hz).
- Bucket area and longitudinal emittance in eV s.
- Cavity shunt impedance R in the "circuit" convention P = V²/(2R) for the power dissipated at gap voltage amplitude V, as in J-PARC [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 168-169] and PD2 MI [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 162]. Other sources give a shunt impedance without stating the convention; they are quoted as printed.
- Y = I_b/I_0 is the beam-loading parameter, with I_b the RF (fundamental Fourier) component of the beam current and I_0 = V/R.
- Bunching factor: two opposite definitions occur. Eldred-Shiltsev define B_f = peak current / average current (≥ 1; present Booster about 2.7 at injection, about 15 at transition) and it enters the space-charge tune shift linearly [eldred_shiltsev_sc p. 7, 9]. J-PARC's "Bf" column is average / peak (≤ 1; 0.145 to 0.315) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 159]. This page states which one is meant each time. Note (not in source): one is the inverse of the other, so B_f = 2.7 (peak/average) is 0.37 (average/peak).

## Short answers for the designer

1. Energy gain per turn = C × dp/dt (p in eV/c, independent of β): eV sin φs = C ṗ = e C ρ dB/dt = 2π R ρ e dB/dt [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156; tang_ring_design p. 6]. It depends on circumference and momentum swing, not on the lattice.
2. Sinusoidal ramp 0.8 to 8 GeV at 20 Hz in 474.2 m: peak energy gain 738 keV/turn at mid-ramp (12.5 ms after injection). PIP-II CDR prints 738 kV for the same case [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73]; arithmetic verified below.
3. Scaling: peak energy gain per turn = π f_rep C Δp = 36.9 keV per Hz of repetition rate (15 Hz: 553 keV; 25 Hz: 922 keV; 30 Hz: 1107 keV) (Note, below).
4. Rise time of a pure sine is 1/(2 f_rep): 25 ms at 20 Hz.
5. RF voltage V = (energy gain per turn) / sin φs. Usual upper limit φs ≈ 45° [tang_ring_design p. 16]; J-PARC RCS peaks at 44.4° [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157]; PD2 uses 38° for the sine ramp [protondriver2_2002/02_ch04_beam_dynamics p. 52]. At 20 Hz: V ≥ 1.04 MV (45°), 1.20 MV (38°), 1.48 MV (30°).
6. The PIP-II Booster (same ring, 0.8 to 8 GeV, 20 Hz) uses 1.2 MV from 22 ferrite cavities [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 64; bar_rf_booster_tunnel p. 16]; Eldred and Valishev: the Booster at 20 Hz needs at least 1.2 MV, an RCS with beam loading up to 2 MV [eldred_valishev_rcs p. 17].
7. A 12.5 % second harmonic in the magnet ramp lowers peak dp/dt and peak RF power by about 25 % [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231-232; protondriver2_2002/03_ch05_technical_systems p. 55]. At 20 Hz and the same field swing: peak energy gain 538 keV/turn instead of 738, rise time 28.6 ms instead of 25 ms, reset slope 21 % steeper (Note, below). Tang says such ramps were proposed but never built [tang_ring_design p. 16].
8. h = 84 (Main Injector h = 588 = 7 × 84, C_MI/7 = 474.2 m): f_rf sweeps 44.705 MHz at 0.8 GeV to 52.812 MHz at 8 GeV, +18.1 % [bar_rf_booster_tunnel p. 10; booster_1973/02_p054-097 p. 85; protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159]. The cavities must tune over this range within the 25 ms rise; peak df/dt ≈ 1090 MHz/s at 20 Hz (Note).
9. Present Booster cavity: parallel-biased ferrite, two gaps, 2.35 m flange to flange, about 50 to 60 kV, 2.25 in bore [bar_rf_booster_tunnel p. 5-6; eldred_valishev_rcs p. 17-18]. That is about 23 to 27 kV/m of cavity length.
10. Perpendicular-biased (garnet/YAG) tuned cavities give similar voltage in about half the length; four fit in a 6 m insertion [eldred_valishev_rcs p. 17-18]. A 53 MHz perpendicular-biased Recycler cavity is 132.5 cm long [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 182].
11. Magnetic-alloy (FINEMET) cavities reach 20 to 50 kV/m, but all MA cavities in the sources run at 1 to 3.4 MHz (J-PARC RCS, 1.966 m, 45 kV, Q ≈ 2) [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 576, 581]. No source shows MA cavities at 44 to 53 MHz.
12. Sizing at 1.2 MV with Booster-type cavities: 22 cavities, 51.7 m of cavity; with 2.35 m cavities packed three per ≥ 7.05 m drift (PD2 rule) this needs 8 drifts [protondriver2_2002/01_ch01-03_layout_optics p. 24]. With perpendicular-biased cavities at 60 kV: 20 cavities in 5 insertions of 6 m (30 m) (Note).
13. PD2 (same ring, 0.6 to 8 GeV, 15 Hz) required at least 21 Booster cavities, 49.35 m of drift, in two 75.44 m zero-dispersion straights [protondriver2_2002/01_ch01-03_layout_optics p. 14, 24].
14. Put the cavities in zero-dispersion straights (avoids synchro-betatron coupling) [protondriver2_2002/01_ch01-03_layout_optics p. 12, 23; nagaitsev_lebdev_rcs p. 3]; keep RF straights uninterrupted [tang_ring_design p. 5]; there is no room for correctors in cells with RF [protondriver2_2002/01_ch01-03_layout_optics p. 35].
15. Peak beam power at 20 Hz = N e f_rev × 738 keV: 0.48 MW for 6.5×10¹² protons, 1.84 MW for 2.5×10¹³ (Note). PD2 gives 1.42 MW for 2.5×10¹³ at 15 Hz [protondriver2_2002/03_ch05_technical_systems p. 55].
16. Beam loading: detune by tan ψ = Y cos φs; generator current I_g = I_0 + I_b sin φs [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 168-169]. Without fast feedback the Robinson limit with this detuning is equivalent to Y sin φs < 1, i.e. beam power per cavity below the real load power per cavity (Note, derived from the printed criteria).
17. The beam-induced voltage on resonance exceeds the required RF voltage by about 2 to 2.6 at the voltage maximum and by 30 to 50 at the end of the cycle (PIP-II Booster, Nagaitsev-Lebedev RCS) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66; nagaitsev_lebdev_rcs p. 12]: beam-loading compensation (feedback and feedforward) is needed [bar_rf_booster_tunnel p. 16; jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 170].
18. Bucket area: A_b = α(Γ) [8R/(hc)] √(2 E_s V/(π h |η|)), with α the moving-bucket factor (0.264 at φs = 34.5°, 0.222 at 39°) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161]. The bucket area must stay above the beam emittance (J-PARC momentum filling factor 0.7) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156] and increase monotonically [wei_ring_design/01_p001-028 p. 16].
19. Beam emittance to hold: PD2 0.07 to 0.10 eV s (95 %) [protondriver2_2002/02_ch04_beam_dynamics p. 52]; PIP-II slip-stacking needs 97 % of each bunch within 0.10 eV s [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]. At mid-ramp with 1.2 MV and φs = 38° the bucket is about 0.23 eV s for γt = 13.82 (Note).
20. Second-harmonic RF (bunch flattening against space charge) needs its own voltage and space: J-PARC 210 to 225 kV on 450 kV [jparc_tdr/13_ch10b_parameter_list p. 756, 777-780]; Nagaitsev-Lebedev 0.7 MV in 10 cavities on 1.6 MV [nagaitsev_lebdev_rcs p. 13]. Tang: reserve space for it [tang_ring_design p. 4].
21. Spares: design so that the nominal voltage is reached with 2 of 16 fundamental cavities off (12.5 % margin) [nagaitsev_lebdev_rcs p. 12].
22. Cavity aperture: present Booster 2.25 in (5.7 cm); PD2 asks 5 in; new Booster-type design 3.25 in; 53 MHz designs up to 8.255 cm exist [bar_rf_booster_tunnel p. 5-6; protondriver2_2002/01_ch01-03_layout_optics p. 12-13; eldred_valishev_rcs p. 18].
23. Main Injector (1994 design, 8 to 120/150 GeV, 3319.419 m = 7 × 474.2 m, cycle 1.47 to 4 s): 18 reused Main Ring 53 MHz cavities, h = 588, 52.8 to 53.1 MHz, 4 MV, 240 GeV/s [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 13; main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]. Per cavity: 240 kV at the transition frequency (4.0 MV with one cavity off), but only 150 kV at injection because the ferrite tuners spark near parallel resonance; 4 MV cannot be held above 50 % RF duty factor (cavity heating) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303].
24. MI cavity real estate: 18 cavities at 2.8225 m pitch (λ/2 at 53.1 MHz), 4 or 5 per 17.29 m half-cell, in four half-cells (69.2 m) of the dispersion-free MI-60 straight; overall cavity length 71 1/4 in (1.81 m, unit not printed) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 305, 307; main_injector_1994/12_appendix_lattice_files p. 507, 528-529]. That is 4 MV / 69.2 m = 58 kV per metre of straight and 133 kV per metre of cavity at 240 kV (Note). These cavities tune only over 300 kHz (0.55 %) [main_injector_1994/09_ch3.6_instrumentation p. 347] and cannot follow the 18 % Booster sweep; the high gradient comes with the narrow tuning range.
25. Ramp rate set by RF: the MI ramp is limited to about 300 GeV/s by its RF (270 GeV/c/s used) [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 278, 281]. Note (not in source): 240 GeV/s in 3319.4 m is 2.66 MeV/turn (sin φs = 0.66 at 4 MV); a 20 Hz sine for 0.8 to 8 GeV peaks at 466.6 GeV/c per s, 1.6 to 1.9 times the MI rate, so the Booster needs about twice the MI voltage per metre of circumference (2.5 kV/m at 1.2 MV against 1.2 kV/m).
26. MI RF power: 112 kW per cavity for full intensity (3×10¹³) at 240 GeV/s, supplied by new 200 kW tunnel-mounted tetrode PAs; transient beam loading from 6×10¹⁰ per bunch needs about 1.25 A at the cavity, 15 A from the PA through a 12:1 step-up (21 A available, 40 % margin) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303, 306].
27. Bucket area at transfer: the MI needs at least 0.2 eV s of bucket to accept Booster beam (0.5 eV s used, 1.0 eV s possible at injection); MI design longitudinal emittance 0.2 eV s, admittance > 0.5 eV s [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]. The 1994 Booster delivered about 0.06 eV s and was bucket-area limited to about 0.08 eV s early in its cycle [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114]. Interface details: `extraction_and_downstream_requirements.md`.

28. Closest published analogue: the 2022 Fermilab RCS (570 m, 2 to 8 GeV, 20 Hz, 35×10¹² per pulse) uses 1.2 MV from 20 Booster-type cavities of 60 kV, 2.5 m flange to flange, h = 101, 50.326 to 52.812 MHz, peak df/dt 248 MHz/s, peak acceleration rate 380 to 381 GeV/s, average beam current 3.0 A [syphers_eldred_rcs_design p. 37-38, 40]. Note (not in source): its C Δp is 570 × 6.1045 = 3480 m GeV/c against 474.2 × 7.4256 = 3521 m GeV/c for 0.8 to 8 GeV in 474.2 m, so the peak energy gain per turn (729 keV against 738 keV) and hence the 1.2 MV, 20 to 22 cavity answer transfer almost unchanged (1.2 % higher) to the Booster replacement. Its V / (peak V sin φs) = 1.2 MV / 729 keV = 1.65, φs = 37.4° at the peak.
29. The same report: 30 Hz needs 1.9 MV, 32 cavities of 60 kV, 572 GeV/s, 372 MHz/s; 12 GeV at 20 Hz needs 2.1 MV, 35 cavities [syphers_eldred_rcs_design p. 40]. Note (not in source): the 474.2 m, 0.8 to 8 GeV ring at 30 Hz (1107 keV/turn) with the same ratio 1.74 needs about 1.92 MV, 32 cavities of 60 kV. Above 30 Hz the report requires higher-gradient (perpendicular-biased) cavities and a striped ceramic beam pipe [syphers_eldred_rcs_design p. 40-41].
30. Real-estate rule of the same report: count cavities as V_total / 60 kV per 2.5 m cavity (half the length if perpendicular-biased); 20 m of dispersion-free straight holds up to 8 parallel-biased or 16 perpendicular-biased cavities; with 20 m per superperiod, three of eight superperiods carry the RF and the rest hold injection, extraction and collimation [syphers_eldred_rcs_design p. 37-38]. Note (not in source): 8 × 2.5 m = 20 m, i.e. no space between cavities is allowed in that count.
31. Present Booster as operated in 2019 (0.4 to 8 GeV, 15 Hz): h = 84, 37.77 to 52.81 MHz, maximum 1.1 MV, 33.3 ms acceleration (about 20 000 turns), transition at 17 ms (4.2 GeV, γt = 5.478), adiabatic capture over about 300 µs with the RF voltage near zero at injection, 95 % longitudinal emittance about 0.08 eV s at injection, snap bunch rotation 650 kV to 130 kV about 2 ms before extraction [eldred_shiltsev_sc p. 2-3]. Note (not in source): the RF program of its Fig. 2 (about 0.75 MV at 16.7 ms where the 15 Hz sine needs 591 keV/turn) implies φs ≈ 52° just before transition (figure-read voltage).
32. The RF sets the bunching factor, and the space-charge tune shift is proportional to it: in the present Booster B_f (peak/average) rises from about 2.7 at injection, so the tune shift peaks (about 0.65 at 4.6×10¹²) about 1 ms after injection, during capture [eldred_shiltsev_sc p. 7, 9]. Halving B_f with second- or third-harmonic RF raises the loss-limited intensity by 1.68 times [eldred_shiltsev_sc p. 11].
33. Kicker gap: the present Booster leaves 3 of 84 buckets empty for the about 70 ns extraction-kicker rise [eldred_shiltsev_sc p. 4] (Nagaitsev-Lebedev also 3 buckets [nagaitsev_lebdev_rcs p. 13]). Note (not in source): one bucket at 52.812 MHz is 18.94 ns; 3 empty buckets are 56.8 ns.

## Kinematics of the 0.8 to 8 GeV, 474.2 m ring

Note (not in source): computed with m = 0.93827208816 GeV, C = 474.2 m, c = 2.99792458×10⁸ m/s, h = 84. f_rev = βc/C, f_rf = h f_rev, Bρ = p/0.299792458.

| T (GeV) | γ | β | p (GeV/c) | Bρ (T m) | f_rev (MHz) | T_rev (µs) | f_rf, h = 84 (MHz) |
|---|---|---|---|---|---|---|---|
| 0.2 | 1.21316 | 0.566160 | 0.64444 | 2.1496 | 0.357930 | 2.79384 | 30.0662 |
| 0.4 | 1.42632 | 0.713056 | 0.95426 | 3.1831 | 0.450799 | 2.21828 | 37.8671 |
| 0.6 | 1.63947 | 0.79245 | 1.21899 | 4.0661 | 0.50099 | 1.99604 | 42.083 |
| **0.8** | 1.85263 | 0.841811 | 1.46330 | 4.8810 | 0.532198 | 1.87900 | **44.7047** |
| 1.0 | 2.06579 | 0.875026 | 1.69604 | 5.6574 | 0.553197 | 1.80767 | 46.4686 |
| 2 | 3.13158 | 0.947644 | 2.78444 | 9.2879 | 0.599107 | 1.66915 | 50.3250 |
| 3 | 4.19737 | 0.971205 | 3.82487 | 12.7584 | 0.614003 | 1.62866 | 51.5762 |
| 4 | 5.26316 | 0.981784 | 4.84832 | 16.1722 | 0.620691 | 1.61111 | 52.1380 |
| 5 | 6.32894 | 0.987438 | 5.86368 | 19.5591 | 0.624265 | 1.60188 | 52.4383 |
| 6 | 7.39473 | 0.990814 | 6.87454 | 22.9310 | 0.626399 | 1.59643 | 52.6175 |
| 7 | 8.46052 | 0.992990 | 7.88263 | 26.2936 | 0.627775 | 1.59293 | 52.7331 |
| **8** | 9.52631 | 0.994475 | 8.88889 | 29.6501 | 0.628714 | 1.59055 | **52.8120** |

Rows 0.2, 0.4 and 0.6 GeV are the injection energies of the 1973 Booster, the present Booster before PIP-II, and PD2. Momentum swing for 0.8 to 8 GeV: Δp = 8.88889 − 1.46330 = 7.42559 GeV/c; mean p̄ = 5.17609 GeV/c; Δ(Bρ) = 24.769 T m.

Checks against the sources: 37.77 to 52.81 MHz in the 2019 Booster parameter table [eldred_shiltsev_sc p. 2] (that table prints β_i = 0.701 at 400 MeV; Note (not in source): 400 MeV gives β = 0.713, and 37.77 MHz corresponds to β = 0.711, so 0.701 is a misprint); 30.067 to 52.812 MHz for the 1973 Booster (0.2 GeV, h = 84) [booster_1973/02_p054-097 p. 85] (the text on p. 73 says 30.3 MHz); 44.705 MHz at 800 MeV and a 22.37 ns bucket length [bar_rf_booster_tunnel p. 10]; 44.7/52.8 MHz in PIP-II Table 2.13 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; 37.77 to 37.86 MHz at 400 MeV injection in the present Booster [booster_rookie_book/01_p001-046 p. 26, 30]; 42.0828 MHz at 0.6 GeV in PD2 Table 5.1.1 [protondriver2_2002/03_ch05_technical_systems p. 55]. PD2 Table 5.1.1 prints 52.52 MHz at 8 GeV; Note (not in source): h βc/C at 8 GeV is 52.81 MHz, and the PD2 23 ms working point is already at 52.48 MHz [protondriver2_2002/03_ch05_technical_systems p. 57], so 52.52 is probably a misprint for 52.81.

## Energy gain per turn from the ramp

### Derivation

The momentum of the synchronous particle follows the dipole field: p = e B ρ (p [GeV/c] = 0.299792458 B[T] ρ[m]). The energy changes at the rate dE/dt = v dp/dt (from E² = p²c² + m²c⁴, dE/dp = pc²/E = v). One turn takes T_rev = C/v. The energy gain per turn is therefore

  ΔE_turn = (dE/dt) T_rev = v (dp/dt) C / v = C dp/dt,

with p in eV/c and dp/dt in eV/c per second. In practical units, with ṗ in GeV/c per second:

  ΔE_turn [GeV] = (C[m] / c[m/s]) × ṗ[GeV/c per s] = C[m] × ṗ / 2.99792458×10⁸.

The velocity cancels: the energy gain per turn needed for a given ramp does not depend on β. This energy is supplied by the RF at the synchronous phase:

  e V sin φs = C ṗ = e C ρ dB/dt = 2π R ρ e dB/dt.

J-PARC prints V_rf sin φs = 2π ρ R dB(t)/dt, with V_rf summed over all cavities [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156]; Tang gives the same, V sin φs = 2π R ρ Ḃ (his Eq. 1) [tang_ring_design p. 6]. Tang adds that a shorter circumference lowers the RF voltage [tang_ring_design p. 6], and Eldred and Valishev that at fixed ramp rate, with energy rising with circumference, the required RF rises quadratically with circumference [eldred_valishev_rcs p. 11].

Note (not in source): consequence for the lattice. Only C and the momentum swing enter. Bend radius, dipole field and lattice type do not change the energy gain per turn; they change dB/dt (= ṗ/(0.2998 ρ)), which matters for the magnets (`magnets_rapid_cycling.md`), not for the RF voltage.

Which side is the constraint depends on the power supply. In the Main Injector (programmable rectifier supplies) the maximum rate of rise is set by the RF, with an operational limit of about 300 GeV/s, and the ramp is then cut back further by the 12 kV supply voltage (to about 225 GeV/s at 100 GeV) and a 120 MVA feeder limit (to 120 GeV/s at 144 GeV) [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 278, 281]. The MI program is a parabola (1200 GeV/c/s², or 4500 GeV/c/s² in a faster version) followed by a linear ramp at 270 GeV/c/s (280 GeV/c/s fast version) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 21, 24]. Doubling the number of cavities per unit circumference (18 Main Ring cavities in a ring half the Main Ring size) doubled the acceleration rate from 120 to 240 GeV/s [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 13], a direct illustration of ṗ = V sin φs / C. In a resonant RCS the ramp is fixed by f_rep and the field swing, and the RF must be sized to its peak.

### Sinusoidal (biased sine) ramp

A resonant power supply gives a biased sine. The 1973 Booster magnet current is i = 548 − 475 cos(2π 15 t) A (74 to 1023 A) [booster_1973/01_p001-053 p. 43]; Tang gives Ḃ = 2π f B₀ sin(...) [tang_ring_design p. 16]. Write

  p(t) = p̄ − (Δp/2) cos(2π f_rep t),  t = 0 at injection (minimum field).

Then ṗ(t) = π f_rep Δp sin(2π f_rep t), maximum at t = 1/(4 f_rep) (mid-ramp, p = p̄):

  ṗ_max = π f_rep Δp,  ΔE_turn,max = π f_rep C Δp / c = 2π² R f_rep e ρ ΔB = π f_rep C e Δ(Bρ).

The rise time (injection to extraction) is 1/(2 f_rep); the other half of the period is the reset.

### Worked example: 20 Hz, 0.8 to 8 GeV, 474.2 m

Note (not in source):
- Δp = 8.88889 − 1.46330 = 7.42559 GeV/c.
- ṗ_max = π × 20 s⁻¹ × 7.42559 GeV/c = 466.56 GeV/c per s.
- C/c = 474.2 m / 2.99792458×10⁸ m/s = 1.58176×10⁻⁶ s.
- ΔE_turn,max = 466.56 GeV/s × 1.58176×10⁻⁶ s = 7.3799×10⁻⁴ GeV = **738.0 keV per turn**.
- Same number from rigidity: (ρ dB/dt)_max = 2π f × Δ(Bρ)/2 = 2π × 20 × 12.385 T m = 1556.3 T m/s; × C = 474.2 m gives 7.380×10⁵ V = 0.738 MV.
- This equals the value printed in the PIP-II CDR, "maximum accelerating voltage 738 kV/turn at mid-cycle for 20 Hz" [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73].
- Peak beam power: f_rev at p̄ = 5.176 GeV/c (β = 0.98396) is 0.6221 MHz; P_b = N e f_rev ΔE_turn = 6.5×10¹² × 1.602×10⁻¹⁹ C × 0.6221×10⁶ s⁻¹ × 7.380×10⁵ V = 478 kW (PIP-II intensity); 1.84 MW for 2.5×10¹³ (PD2 intensity). DC beam current at mid-ramp: 0.648 A and 2.49 A.

### Peak energy gain versus repetition rate

Note (not in source): pure sine, 0.8 to 8 GeV, C = 474.2 m. V for given φs is ΔE_turn,max / sin φs.

| f_rep (Hz) | rise time (ms) | ṗ_max (GeV/c per s) | ΔE_turn,max (keV) | V at φs = 45° (MV) | V at 38° (MV) | V at 30° (MV) |
|---|---|---|---|---|---|---|
| 15 | 33.33 | 349.92 | 553.5 | 0.783 | 0.899 | 1.107 |
| **20** | **25.00** | **466.56** | **738.0** | **1.044** | **1.199** | **1.476** |
| 25 | 20.00 | 583.20 | 922.5 | 1.305 | 1.498 | 1.845 |
| 30 | 16.67 | 699.85 | 1107.0 | 1.566 | 1.798 | 2.214 |

A linear ramp over the same 25 ms rise would need 7.42559 GeV/c / 0.025 s = 297.0 GeV/s, i.e. 469.8 keV per turn: the sine needs π/2 times the linear-ramp value at its peak.

### 20 Hz sinusoidal program for the 474.2 m ring

Note (not in source): pure sine, 0.8 to 8 GeV, t from injection. "V needed" is ΔE_turn / sin φs for constant φs; a real program uses a varying φs and a capture voltage at injection (see the J-PARC table below for the shape of a real program).

| t (ms) | T (GeV) | p (GeV/c) | β | f_rf, h = 84 (MHz) | ΔE_turn = V sin φs (keV) | V needed at 45° (kV) | V needed at 38° (kV) |
|---|---|---|---|---|---|---|---|
| 0 | 0.800 | 1.463 | 0.84181 | 44.705 | 0 | 0 | 0 |
| 2.5 | 0.956 | 1.645 | 0.86864 | 46.129 | 228.1 | 323 | 370 |
| 5.0 | 1.428 | 2.172 | 0.91803 | 48.752 | 433.8 | 613 | 705 |
| 7.5 | 2.199 | 2.994 | 0.95423 | 50.675 | 597.0 | 844 | 970 |
| 10.0 | 3.198 | 4.029 | 0.97394 | 51.721 | 701.9 | 993 | 1140 |
| 12.5 | 4.322 | 5.176 | 0.98396 | 52.254 | 738.0 | 1044 | 1199 |
| 15.0 | 5.454 | 6.323 | 0.98917 | 52.530 | 701.9 | 993 | 1140 |
| 17.5 | 6.480 | 7.358 | 0.99197 | 52.679 | 597.0 | 844 | 970 |
| 20.0 | 7.295 | 8.180 | 0.99349 | 52.759 | 433.8 | 613 | 705 |
| 22.5 | 7.819 | 8.707 | 0.99424 | 52.800 | 228.1 | 323 | 370 |
| 25.0 | 8.000 | 8.889 | 0.99448 | 52.812 | 0 | 0 | 0 |

Most of the frequency sweep (44.7 to 51.7 MHz) happens in the first 10 ms, while the energy gain per turn is rising.

### Cross-checks against the sources

- PD2, 0.6 to 8 GeV, 15 Hz: ṗ_max = 361.4 GeV/c per s for the sine ramp (Table 4.2) [protondriver2_2002/02_ch04_beam_dynamics p. 52]. Note (not in source): π × 15 × (8.88889 − 1.21899) = 361.44 GeV/s, giving 571.7 keV per turn; with V = 0.93 MV printed at ṗ_max, sin φs = 0.615, φs = 37.9°, matching the printed 38°. Peak beam power N e f_rev ΔE = 2.5×10¹³ × 1.602×10⁻¹⁹ × 0.6216 MHz × 571.7 kV = 1.42 MW, matching the printed 1.42 MW [protondriver2_2002/03_ch05_technical_systems p. 55].
- Nagaitsev-Lebedev RCS, 2 to 8 GeV, 553.2 m, 10 Hz: peak accelerating voltage about 0.35 MV (Fig. 7, read from figure, approx.) [nagaitsev_lebdev_rcs p. 12]. Note (not in source): π × 10 × (8.889 − 2.784) GeV/s × 553.2 m / c = 353.9 keV, consistent.
- J-PARC RCS: the V sin φs column computed from Table 2.2.4.2 reproduces C ρ dB/dt of the field fit B = 0.684 − 0.411 cos(2π 25 t) T exactly (185.2 kV at 5 ms, 262.0 kV at 10 ms) (Note, see the J-PARC section below).
- 1973 Booster, 0.2 to 8 GeV, 15 Hz: the text says peak 810 kV/turn just before mid-cycle, with constant bucket area and acceleration over 33 ms [booster_1973/02_p054-097 p. 74]; Fig. H-2 shows a peak energy gain of about 0.76 MeV/turn (read from figure, approx.) [booster_1973/02_p054-097 p. 88]. Note (not in source): a pure 15 Hz sine from 0.2 GeV needs π × 15 × (8.88889 − 0.64444) × 1.58176×10⁻⁶ GeV = 614.5 keV. The difference to 0.76 MeV is not explained in the source; 810 kV may be the voltage V rather than V sin φs, and the field waveform may not be a pure sine. Treat 0.76 MeV with caution.
- 20 Hz figure in the MI handbook source page: its note (not in the handbook itself) gives a 20 Hz sinusoidal 0.8 to 8 GeV ramp peaking at π f Δp ≈ 467 GeV/c per s, the same as the 466.56 GeV/c per s above, and contrasts it with the MI's 270 to 300 GeV/s [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 278 Note].
- Main Injector, 240 GeV/s, 3319.419 m, 4 MV: Note (not in source): ΔE_turn = 240×10⁹ eV/s × 3319.419 m / c = 2.657 MeV, sin φs = 0.664, φs = 41.6°. At 270 GeV/c/s: 2.990 MeV (φs = 48.4° at 4 MV); at the 300 GeV/s RF limit: 3.322 MeV (φs = 56.1°). The faster MI cycle of Fig. 2.5-2 reaches 280 GeV/c/s (3.100 MeV) with a peak V of about 3.65 MV (read from figure), sin φs = 0.85, φs ≈ 58°, consistent with the about 55° read from the same figure just before transition [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 24].
- 2022 Fermilab RCS, 2 to 8 GeV, 570 m, 20 Hz: maximum acceleration rate 380 GeV/s (Table VI) or 381 GeV/s (Table VII), 1.2 MV [syphers_eldred_rcs_design p. 38, 40]. Note (not in source): π × 20 × (8.88889 − 2.78444) = 383.6 GeV/c per s in momentum (π f ΔE = 377 GeV/s in energy; the printed 380 to 381 lies between), giving 383.6 × 570 / c = 729.3 keV per turn, sin φs = 0.608, φs = 37.4° at 1.2 MV. 30 Hz: 575.3 GeV/c per s (printed 572), 1093.9 keV, φs = 35.2° at 1.9 MV. 12 GeV at 20 Hz: p = 12.904 GeV/c, 635.8 GeV/c per s (printed 633), 1208.9 keV, φs = 35.2° at 2.1 MV. The report's voltages therefore follow from a sinusoidal ramp with φs of 35 to 37° at the peak, close to the PD2 38°.
- Present Booster 2019, 0.4 to 8 GeV, 15 Hz, maximum 1.1 MV [eldred_shiltsev_sc p. 2]. Note (not in source): pure-sine peak π × 15 × (8.88889 − 0.95426) GeV/c per s × 1.58176 µs = 591.4 keV per turn at 16.7 ms. With the Fig. 2 voltage (read from figure, approx.: about 1.05 to 1.1 MV at 8 ms, about 0.75 MV at 17 ms) φs ≈ 22° at 8 ms (404.9 keV) and ≈ 52° at 16.7 ms. The energy-versus-time curve of Fig. 2 (about 1.7 GeV at 10 ms, 3.6 GeV at 15 ms, 5.4 GeV at 20 ms) is sinusoidal [eldred_shiltsev_sc p. 2].
- PIP-II: in a low-intensity 20 Hz simulation the peak accelerating voltage is about 0.74 MV at about 12 ms with V₀ about 0.85 MV (Fig. 2.61, read from figure, approx.) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65]. Note (not in source): sin φs ≈ 0.74/0.85 = 0.87, φs ≈ 60°, larger than the 45° guideline; the peak voltage in full simulations is 1.18 MV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64].

## Synchronous phase, bucket area and RF voltage

### Choice of φs and the ratio V / (V sin φs)

- Tang: φs should not exceed about 45° [tang_ring_design p. 16].
- J-PARC RCS: maximum φs 44.4°, maximum V 450 kV [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157]. Note (not in source): peak V / peak V sin φs = 450 / 262 = 1.72.
- PD2 Table 4.2: φs = 38° (sine ramp), 42° (minimum-ṗ ramp), 26° (minimum-RF-power ramp) at ṗ_max [protondriver2_2002/02_ch04_beam_dynamics p. 52].
- PD2 operating points: φs = 14.7° at 5 ms and 29.8° at 23 ms [protondriver2_2002/03_ch05_technical_systems p. 57].
- PIP-II Booster: 1.2 MV installed for 738 kV peak gain [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 73]. Note (not in source): ratio 1.63, sin φs = 0.615 at the peak if the full 1.2 MV were used then.
- 1973 Booster: φs rises to about 71° before transition (read from figure, approx.) [booster_1973/02_p054-097 p. 88].
- Present Booster 2019: about 52° just before transition (Note, from the figure-read voltage of [eldred_shiltsev_sc p. 2], above).
- 2022 Fermilab RCS: 37.4° at the 20 Hz peak (1.2 MV), 35.2° for the 30 Hz and 12 GeV variants (Note, from [syphers_eldred_rcs_design p. 38, 40], above). Ratio V / (peak V sin φs) = 1.65 (20 Hz) and 1.74 (30 Hz, 12 GeV).
- MI (PD2 Part B): φs = 34.5° at 240 GeV/s, 39° at 300 GeV/s [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161, 170].
- MI 1994 design: 41.6° at 240 GeV/s with 4 MV (Note, above); figures show φs about 40 to 45° (Fig. 3.4-1) and about 55° (Fig. 2.5-2, faster ramp) just before transition (read from figure, approx.) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91].

A larger φs shrinks the moving bucket (factor α below); a smaller φs needs more voltage. With heavy beam loading the sum of φs and the detuning angle must also stay well below 90° (see Beam loading).

### Bucket area

PD2 (MI chapter) gives the moving-bucket area [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161]:

  A_b = α(Γ) [8R/(hc)] √(2 E_s V / (π h |η|)),

with A_b in eV s when E_s (synchronous total energy) is in eV and V in volts; R mean radius (m); Γ = sin φs; α(Γ) the moving-bucket factor, α = 1 for a stationary bucket, α = 0.264 at φs = 34.5° and 0.222 at 39°.

Note (not in source): this is the same as A_b = (16/ω_rf) √(β² E_s e V/(2π h |η|)) with ω_rf = h β c / R; β cancels.

Nagaitsev and Lebedev give the longitudinal emittance (bucket area) as [nagaitsev_lebdev_rcs p. 14-15]

  ε_L = ∮ p ds = (8 m c C / (π q β)) √(e V₀ γ β² / (2π m c² q η)) Φ(φ₀),

with q the harmonic number, V₀ the first-harmonic voltage, φ₀ the accelerating phase, and form factors fitted to numerical integration:
- single harmonic: Φ ≈ 1.145 (1 − sin φ₀)/(1 + ½ sin φ₀)²;
- dual-harmonic flat bottom: Φ ≈ 1.145 (1 − 2φ₀/π)^1.8 / (1 − φ₀⁶/4);
- dual harmonic with v_c = 0: Φ ≈ 1.145 (1 − 2φ₀/π) as printed.
The source page notes that the plotted single-harmonic curve starts at 1.0 (not 1.145) and that the third formula is probably misprinted (the curve reaches zero near π/4, as 1.145 (1 − 4φ₀/π) would) [nagaitsev_lebdev_rcs p. 15]. Note (not in source): the single-harmonic Φ divided by its φ₀ = 0 value gives 0.263 at 34.5° and 0.215 at 39°, close to the PD2 α values 0.264 and 0.222.

Note (not in source): examples for the 474.2 m ring, h = 84, R = 75.47 m, 8R/(hc) = 2.397×10⁻⁸ s:
- Injection, 0.8 GeV, stationary bucket, V = 200 kV: η = 1/13.82² − 1/1.85263² = −0.2861 (PD2 γt) gives A_b = 0.073 eV s; with the present Booster γt = 5.45 (η = −0.2577) A_b = 0.077 eV s. The BAR talk quotes 0.074 eV s for 0.2 MV at h = 86 [bar_rf_booster_tunnel p. 7], consistent.
- Mid-ramp, p = 5.176 GeV/c (E = 5.260 GeV, γ = 5.607), γt = 13.82 (η = −0.02658), V = 1.2 MV: stationary area 1.017 eV s; with α ≈ 0.231 at φs = 38° (interpolated between the PD2 values) A_b ≈ 0.235 eV s.
- For a transition-free lattice with imaginary γt, |η| is larger and the bucket smaller at the same V; recompute with the lattice's α_c (`transition_free_lattices.md`).
- With the α_c = 3.0×10⁻³ of the 2022 Fermilab RCS example lattice (γt = 18.26) [syphers_eldred_rcs_design p. 37] in the 474.2 m ring at h = 84: injection, stationary, |η| = 0.2884, A_b = 0.051, 0.072 and 0.102 eV s at 100, 200 and 400 kV (half-height Δp/p = ±0.15 %, ±0.21 %, ±0.29 %); mid-ramp (4.322 GeV, |η| = 0.02883) stationary A_b = 0.98 eV s at 1.2 MV; 8 GeV (|η| = 0.00803) stationary A_b = 0.98 eV s at 200 kV and 2.41 eV s at 1.2 MV. At injection |η| is dominated by 1/γ² = 0.2914 and hardly depends on γt (0.2861 for γt = 13.82); at 8 GeV the higher γt raises |η| by 39 % and lowers the bucket area by 15 %.

Requirements on the bucket from the sources:
- J-PARC: momentum filling factor 0.7 (bucket height at least 1.43 times the beam momentum spread), Δp/p within ±1 % (transverse dynamic aperture) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156]; RCS longitudinal emittance 3.54 eV s [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157].
- 1973 Booster: constant bucket area during acceleration [booster_1973/02_p054-097 p. 74]. Wei: the bucket area must increase monotonically [wei_ring_design/01_p001-028 p. 16].
- PD2: ε95 = 0.07 eV s (sine), 0.10 (minimum ṗ), 0.08 (minimum RF power); bucket 0.1 to 0.93 eV s over the cycle (Fig. 5.1.2) [protondriver2_2002/02_ch04_beam_dynamics p. 52; protondriver2_2002/03_ch05_technical_systems p. 56]. A 90 kV PD2 bucket (0.78 eV s) matches into a 1 MV MI bucket [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153; protondriver2_2002/02_ch04_beam_dynamics p. 53].
- PIP-II: 97 % of each Booster bunch inside a 0.10 eV s contour (±4.2 ns, ±8.0 MeV) of the 140 kV Recycler slip-stacking bucket [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]. MI longitudinal acceptance 0.5 eV s specified, about 0.4 eV s in practice [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154].
- Main Injector 1994 design (receiving ring): bucket area at least 0.2 eV s to accept Booster beam; 0.5 eV s kept on the 120 GeV antiproton cycle; 1.0 eV s possible at injection with 150 kV per cavity; Δp/p (95 % half width) ±0.2 % at injection, about ±0.8 % near transition, ±0.1 % at extraction [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]. Table 1-1: longitudinal emittance 0.2 eV s, longitudinal admittance > 0.5 eV s; Booster batch "about 0.2 eV-s" [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8-9]. Impedance calculations used 0.1 eV s at 8.9 GeV/c and 400 kV [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116]; tracking used 18 × 21.8 kV = 0.39 MV at 8.9 GeV/c [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27]. The MI wanted the bunches blown up to about 0.2 eV s before its transition (negative-mass instability below that, dilution above it) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89, 114]. The 1994 Booster bucket was limited to about 0.08 eV s early in its cycle, and its bunches were about 0.06 eV s (the 0.1 eV s of the MI Table 1.1 "a little optimistic") [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114].
- Note (not in source): MI stationary bucket at injection with the formula above: R = 528.3 m, h = 588 (8R/(hc) = 2.397×10⁻⁸ s, the same as the Booster at h = 84 because R/h is the same), E = 8.938 GeV, γt = 21.8, η = −0.00892: A_b = 0.50 eV s at 400 kV, 0.49 eV s at 0.39 MV, 1.30 eV s at 18 × 150 kV = 2.7 MV (1.26 eV s with 17 cavities); 0.2 eV s needs 64 kV. The printed "1.0 eV s possible" is below the stationary value, consistent if some voltage is reserved or the bucket is moving; the source does not say.
- Present Booster momentum acceptance about 4.5 MeV at 800 MeV [bar_rf_booster_tunnel p. 12].
- Present Booster 2019: 95 % longitudinal emittance about 0.08 eV s at injection, growing somewhat through the cycle; RF voltage and frequency curves (and trim quadrupoles) are tuned by hand to minimize loss and control the longitudinal emittance through transition; there is no γt-jump system [eldred_shiltsev_sc p. 2].
- Nagaitsev-Lebedev RCS: ε_L95 = 0.35 eV s held through the cycle, bucket 0.38 to 0.70 eV s (Fig. 7, read from figure, approx.) [nagaitsev_lebdev_rcs p. 12].

### Synchrotron frequency

Ω_s² = ω_rev² h η e V cos φs / (2π β c p) [alpha_c_tutorial p. 27] (stable when η cos φs < 0 in the source's convention; use |η| for magnitude). Nagaitsev-Lebedev write Ω_s0 = ω₀ √(e V₀ q η/(2π m c² γ β²)) [nagaitsev_lebdev_rcs p. 13]. Dual-harmonic RF raises the synchrotron frequency spread; Wei quotes up to 1.2 times the single-harmonic value [wei_ring_design/01_p001-028 p. 16-17].

Note (not in source): at 0.8 GeV, γt = 13.82, φs = 0: ν_s = √(h|η|V/(2π β² E)) = 0.025 at 200 kV and 0.056 at 1 MV (f_s = 13 kHz and 30 kHz). PD2 quotes ν_s ≈ 0.06 at low energy [protondriver2_2002/01_ch01-03_layout_optics p. 23]. J-PARC RCS f_s goes up to about 5.5 kHz [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 167].

Power-supply ripple: the Main Ring kept the synchrotron frequency below 720 Hz (printed as the sixth harmonic of the line frequency) because bunches are seriously disturbed if f_s approaches 720 Hz for even a few ms; in the MI the 1.0 eV s injection mode puts f_s well above 720 Hz at injection, falling through 720 Hz at about 15 GeV; holding 0.5 eV s on the fast 120 GeV cycle pushes f_s above 720 Hz, which would require slowing the ramp; 720 Hz can be passed quickly from above [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 24]. MI figures show f_s about 0.5 kHz at injection, peaking at about 0.85 to 0.98 kHz early in the ramp and going to zero at transition (read from figure, approx.) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91]. A brief RF-voltage excursion that brings f_s near 720 Hz was mentioned as a possible aid to controlled blow-up [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114]. Note (not in source): MI at 8.9 GeV/c with 0.39 MV gives ν_s = 0.0061, f_s = 545 Hz, consistent with the figure. For the 474.2 m ring the low-energy f_s (13 to 30 kHz above) is far above 720 Hz, but f_s falls toward extraction (|η| small, E large): at 8 GeV with γt = 13.82 (η = −0.00578, stationary bucket) f_s = 455 Hz at 60 kV, 588 Hz at 100 kV, 832 Hz at 200 kV, 2.04 kHz at 1.2 MV, so the extraction voltage can put f_s near 720 Hz. The sources give no ripple rule for an RCS, and the ripple spectrum of a resonant 20 Hz supply differs from that of the MI rectifier supplies.

### Capture and injection

- PIP-II injects about 300 turns into a non-zero RF voltage (no adiabatic capture); the smaller slip factor at 800 MeV makes the bunching time long, and lets the peak RF voltage stay at the PIP value even at 20 Hz [pip2_cdr/01_ch1-2.1_goals_linac p. 7; pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64].
- Present Booster 2019 (0.4 GeV, about 14 injection turns of 2.2 µs at about 25 mA linac current, 0.34×10¹² per turn): the beam is injected with the RF voltage near zero and adiabatically captured over about 300 µs; B_f (peak/average) rises from about 2.7 during capture and the space-charge tune shift peaks about 1 ms after injection (about 0.65 at 4.6×10¹², 0.75 at 6.2×10¹²) and stays above 0.3 until about 6 ms [eldred_shiltsev_sc p. 2, 7, 9]. B_f read from Fig. 11 (approx.): 2.7 at 0 ms, 3 at 3 ms, 4 at 6 ms, 5 at 9 ms, 7 at 12 ms, 10 at 15.5 ms, about 14.8 at 16.8 ms (transition), about 8 at 20 ms, 7 at 25 ms, 6 at 30 to 33 ms [eldred_shiltsev_sc p. 7].
- Linac bunch structure: PIP-II linac bunches come at 162.5 MHz, not a harmonic of the 44.7 MHz Booster RF; the MEBT chopper removes up to 60 % of bunches (those that would land near the separatrix or miss the bucket) for lossless injection, and "similar functionality will be required in the case of the RCS" [syphers_eldred_rcs_design p. 20-22]. PIP-II delivers 6.5×10¹² H⁻ per pulse in 0.5 ms at 2 mA average current, 20 Hz (Table III) [syphers_eldred_rcs_design p. 20]; 1.2 MW needs 550 µs pulses at 2 mA [syphers_eldred_rcs_design p. 27]. Note (not in source): 8×10¹² (requirement 13) at 2 mA takes 0.64 ms, 341 turns of 1.879 µs; on a 20 Hz sine the momentum changes by 0.21 % over an injection centred on the field minimum and by 0.82 % if the injection ends at the minimum, so the RF frequency (and the bucket centre) must follow the field during injection or the injection must be centred on the minimum. The 2022 report quotes a 1 to 2 % bend-field change during its nearly 3 ms injection on a resonant ramp [syphers_eldred_rcs_design p. 33].
- 1973 Booster: capture at 100 kV/turn raised in 16 steps over 150 µs (to pass through multipactor) [booster_1973/02_p054-097 p. 74].
- PD2: the capture voltage has no safety margin in the first 5 ms [protondriver2_2002/02_ch04_beam_dynamics p. 51].
- ISIS capture loss is about 7 % [tang_ring_design p. 15].
- Space charge reduces the effective voltage: J-PARC's RAMA adds V_spc = −(R g₀/(ε γ²)) dλ/dz to the program [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157]; in SNS the longitudinal space-charge voltage is 15 kV against 60 kV RF [wei_ring_design/02_p026-050 p. 33]. Inductive inserts (ferrite) can cancel it (PSR, Booster) [protondriver2_2002/03_ch05_technical_systems p. 59-61]; in PD2 they bring the loss to 0.0 % for all three ramps [protondriver2_2002/02_ch04_beam_dynamics p. 52].

## Dual-harmonic magnet ramp

### PD2 waveform and the claimed gain

PD2 proposes a dual-resonance supply: 15 Hz plus 12.5 % of a 30 Hz component [protondriver2_2002/01_ch01-03_layout_optics p. 13; protondriver2_2002/03_ch05_technical_systems p. 55, 63]:

  B(t) = B₀ − B₁ cos(ωt + φ) + 0.125 B₁ sin(2ωt + 2φ),  B₀ = 0.853 T, B₁ = 0.629 T.

Claims: 25 % lower maximum dB/dt and hence 25 % lower peak RF power [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231-232]; peak RF beam power 1.42 MW for a pure sine against 1.06 MW with the second harmonic; the second harmonic adds about 5 ms to the acceleration time [protondriver2_2002/03_ch05_technical_systems p. 55]. Fig. 4.8 shows the second-harmonic ramps ending at about 37.5 ms instead of 33.3 ms [protondriver2_2002/02_ch04_beam_dynamics p. 52]. Fig. 5.1.2: ring voltage about 990 kV from 1.5 to 3.5 ms, V sin φs flat at about 410 kV from 10 to 22.5 ms (read from figure, approx.) [protondriver2_2002/03_ch05_technical_systems p. 56]. Power supply: dc 3000 A, ac 15 Hz 2200 A, ac 30 Hz 280 A, 22 cells, 0.535 H [protondriver2_2002/03_ch05_technical_systems p. 77]. An E4R test (choke plus capacitor added to the 15 Hz supply) was part of the R&D plan [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231-232].

Note (not in source): the PD2 field evaluates to B_min = 0.2057 T, B_max = 1.5003 T, rise 38.1 ms, fall 28.5 ms, max dB/dt +44.5 T/s on the rise and −74.1 T/s on the reset. A pure sine with the same swing has ±61.0 T/s, so the rising slope is 0.729 of the sine value.

PD2 Table 4.2 (0.6 to 8 GeV, 15 Hz, 2.5×10¹³) [protondriver2_2002/02_ch04_beam_dynamics p. 52]:

| ramp | ṗ_max (GeV/c per s) | V at ṗ_max (MV) | φs | peak RF power (MW) | ε95 (eV s) | ε rms (eV s) | loss |
|---|---|---|---|---|---|---|---|
| sine | 361.4 | 0.93 | 38° | 1.4 | 0.07 | 0.0078 | < 0.1 % |
| minimum ṗ | 329.9 | 0.78 | 42° | 1.3 | 0.10 | 0.0077 | 0.0 % |
| minimum RF power | 278.8 | 0.99 | 26° | 1.1 | 0.08 | 0.0107 | 0.6 % |

All three give 0.0 % loss with an inductive insert. The two second-harmonic ramps differ in the phase of the second harmonic (the source page does not give the exact phasings). Note (not in source): ratios to the sine: 0.913 (minimum ṗ) and 0.771 (minimum RF power).

### The same at 20 Hz for 0.8 to 8 GeV

Note (not in source): p(t) = a − b cos θ + 0.125 b sin 2θ with θ = 2π f t, a and b chosen so that p goes from 1.46330 to 8.88889 GeV/c (b = 3.6076 GeV/c, against 3.7128 for the pure sine). Phasing as in PD2 (slow rise, fast reset).

| f_rep (Hz) | ramp | rise time (ms) | reset time (ms) | ṗ_max on rise (GeV/c per s) | ΔE_turn,max (keV) | ṗ on reset (GeV/c per s) |
|---|---|---|---|---|---|---|
| 15 | sine | 33.33 | 33.33 | 349.9 | 553.5 | −349.9 |
| 15 | sine + 12.5 % | 38.14 | 28.53 | 255.0 | 403.4 | −425.0 |
| 20 | sine | 25.00 | 25.00 | 466.6 | 738.0 | −466.6 |
| 20 | sine + 12.5 % | 28.61 | 21.39 | 340.0 | 537.8 | −566.7 |
| 25 | sine | 20.00 | 20.00 | 583.2 | 922.5 | −583.2 |
| 25 | sine + 12.5 % | 22.89 | 17.11 | 425.0 | 672.3 | −708.3 |

20 Hz program with the 12.5 % second harmonic (Note (not in source)):

| t (ms) | T (GeV) | f_rf (MHz) | ΔE_turn (keV) | V at 45° (kV) | V at 38° (kV) |
|---|---|---|---|---|---|
| 0 | 0.800 | 44.705 | 0 | 0 | 0 |
| 2.5 | 0.969 | 46.237 | 239.2 | 338 | 388 |
| 5.0 | 1.435 | 48.780 | 404.8 | 572 | 658 |
| 7.5 | 2.110 | 50.527 | 495.4 | 701 | 805 |
| 10.0 | 2.895 | 51.490 | 530.5 | 750 | 862 |
| 12.5 | 3.720 | 52.017 | 537.6 | 760 | 873 |
| 15.0 | 4.555 | 52.325 | 537.8 | 761 | 874 |
| 17.5 | 5.394 | 52.519 | 535.5 | 757 | 870 |
| 20.0 | 6.220 | 52.647 | 516.2 | 730 | 838 |
| 22.5 | 6.988 | 52.732 | 453.4 | 641 | 736 |
| 25.0 | 7.607 | 52.784 | 322.3 | 456 | 524 |
| 27.5 | 7.960 | 52.809 | 113.9 | 161 | 185 |
| 28.6 | 8.000 | 52.812 | 0 | 0 | 0 |

Effects, summarized (Note (not in source), from the tables):
- peak energy gain per turn −27 % (738 → 538 keV), so the RF voltage and the number of cavities drop by the same factor at fixed φs (1.20 → 0.87 MV at 38°);
- the energy gain per turn is nearly flat from 10 to 18 ms (as in PD2 Fig. 5.1.2), so the RF works near its peak voltage for a longer fraction of the cycle (higher average RF power per peak power);
- rise time +3.6 ms at 20 Hz (+4.8 ms at 15 Hz, matching the "about 5 ms" of PD2): more time for space-charge-dominated low-energy part and longer exposure to it;
- the reset slope is 21 % steeper (−566.7 against −466.6 GeV/c per s), which raises the peak magnet voltage on the reset (`magnets_rapid_cycling.md`);
- the repetition rate is unchanged (50 ms period at 20 Hz).

Other sources on dual-harmonic magnet ramps: Tang says dual-harmonic ramps were proposed but are "technically difficult and never built" [tang_ring_design p. 16]; Wei mentions dual-harmonic ramping proposals (IPNS 1995, FNAL Proton Driver 2000) and that resonant supplies give no flat bottom [wei_ring_design/01_p001-028 p. 17]; Eldred and Valishev mention a second harmonic of the magnet ramp to flatten the field during a 2.2 ms injection and at extraction for MI matching [eldred_valishev_rcs p. 17]. The 2022 Fermilab RCS report likewise notes that a low linac current lengthens injection and creates the need for a flat RCS field during injection, and that the resonant ramp changes the bend field by 1 to 2 % during a nearly 3 ms injection; its remedies are a higher linac current (5 to 10 mA) or a 2 GeV accumulator ring, not a dual-harmonic ramp; its RF tables assume a pure sinusoidal ramp [syphers_eldred_rcs_design p. 27, 33, 38, 40]. Wei lists RCS limits of about 1.2 T and about 50 T/s [wei_ring_design/01_p001-028 p. 21].

Note (not in source): dB/dt for the 474.2 m ring depends on ρ. With B_max = 1.4 T at 8 GeV, ρ = 29.650/1.4 = 21.18 m and the peak dB/dt of a 20 Hz sine is 1556.3/21.18 = 73.5 T/s, above Wei's 50 T/s. This belongs to `magnets_rapid_cycling.md`; it is noted here because the dual-harmonic ramp lowers the rising slope but raises the reset slope.

### Second-harmonic RF (not the magnet ramp)

A second RF system at 2h flattens the bunch to lower the peak line density (space charge); it is separate from the dual-harmonic magnet ramp.
- Nagaitsev-Lebedev flat-bottom conditions: F(φ, φ₀) = sin φ − sin φ₀ − v_s sin 2(φ − φ₀) − v_c cos 2(φ − φ₀) + v_c, with v_s = cos φ₀/2 and v_c = sin φ₀/4 for a flat bottom; second-harmonic amplitude V₁ = (V₀/4)√(1 + 3cos²φ₀) and accelerating component −(V₀/4) sin φ₀. The second harmonic decelerates with 1/4 of the fundamental's accelerating voltage, so 1/4 of the fundamental's beam power is returned to the second-harmonic system. With v_c = 0 the bucket stays finite only for φ₀ < π/4 [nagaitsev_lebdev_rcs p. 13-14]. Phasing between harmonics must be within about 5° at the fundamental [nagaitsev_lebdev_rcs p. 12]. Their RCS has h = 98/196, 1.6 MV / 0.7 MV maximum in 16/10 cavities [nagaitsev_lebdev_rcs p. 13].
- PIP-II Booster: second-harmonic phasing must be within 5° [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67].
- J-PARC RCS: second harmonic 0.8 V cos φs during the first 6 ms (bunching factor about 0.4 with momentum offset +0.4 to +0.5 %) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 160-163]; second-harmonic voltage 225 kV [jparc_tdr/13_ch10b_parameter_list p. 756] or 210 kV [jparc_tdr/13_ch10b_parameter_list p. 777-780], h = 4 at 2.46 to 3.34 MHz, driven in the same MA cavities (wide band). Eldred and Valishev: J-PARC uses second-harmonic RF at about 1/3 of the main voltage [eldred_valishev_rcs p. 15].
- J-PARC MR (3 to 50 GeV): optimum capture 140 kV fundamental plus 91 kV second harmonic [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 276]; 3 second-harmonic cavities, 140 kV [jparc_tdr/13_ch10b_parameter_list p. 777-780].
- Tang: reserve space for second-harmonic cavities [tang_ring_design p. 4]. ISIS upgrade: 6 h = 2 plus 4 h = 4 cavities [tang_ring_design p. 16].
- Eldred-Shiltsev (present Booster): halving B_f (peak/average current) by flattening the bunch with second- or third-harmonic RF gives 2^(3/4) = 1.68 times higher loss-limited intensity in their scaling law N_max ∝ (W/(1 − η_coll))^(1/4) (ε/B_f)^(3/4) γ^1.375 (α f₀)^(−1/4) (κ = 3); doubling the emittance would give about the same but usually does not fit the apertures [eldred_shiltsev_sc p. 11]. The same law gives a factor (15/20)^(1/4) = 0.93 for raising the repetition rate from 15 to 20 Hz at a fixed beam-loss power [eldred_shiltsev_sc p. 11]. Details in `space_charge_apertures_and_beam_parameters.md`.
- PIP-II uses paraphasing (cavities driven in opposing phase pairs) at injection to set a low net voltage; paraphasing raises the wall losses [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67; booster_rookie_book/01_p001-046 p. 27].

## Harmonic number and frequency sweep

- h = 84 in the 1973 Booster, the present Booster, PIP-II and PD2 [booster_1973/02_p054-097 p. 85; bar_rf_booster_tunnel p. 10; protondriver2_2002/02_ch04_beam_dynamics p. 51; eldred_shiltsev_sc p. 2]. Reason: the Main Injector is 7 × 474.2 m with h = 588 = 7 × 84 at 52.813 MHz, so a 474.2 m ring at h = 84 transfers bucket to bucket at 53 MHz; six batches fill 504 of 588 MI buckets [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159]. The 1973 Main Ring also ran at 52.813 MHz (h = 1113) [booster_1973/02_p054-097 p. 82]. PD2 fills 82 of 84 buckets [protondriver2_2002/03_ch05_technical_systems p. 55]; the extraction kicker gap is 3 buckets [nagaitsev_lebdev_rcs p. 13]. The present Booster runs 81 bunches: the about 70 ns kicker rise needs a gap of 3 of 84 bunches; the gap is made at 400 MeV by a laser notcher acting on the linac beam, and the protons still in the gap are kicked to an in-line dump about 150 turns after injection (notch-clearing loss 1.4 ± 0.4 %) [eldred_shiltsev_sc p. 2, 4]. The MI handbook gives C_MI = 3319.419 m = 7 × Booster, h = 588 at 52.8 MHz (injection) to 53.1 MHz (extraction), and 498 bunches (Note on the source page: 6 × 83) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8-9]; its design rule is to make the ring an integer multiple of the injector so that the harmonic and bunch spacing carry over, and cycle times are integer multiples of the 15 Hz Booster period [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 23]. Note (not in source): 3319.419/7 = 474.203 m; at 8 GeV kinetic, f_rf = 588 × 0.994475 × c / 3319.419 = 52.81 MHz, equal to the Booster h = 84 value. The Booster RF is phase locked to the MI for transfer [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 311].
- Note (not in source): f_rf = h β c / C. From 0.8 to 8 GeV, β goes from 0.841811 to 0.994475, so f_rf goes from 44.7047 to 52.8120 MHz (ratio 1.1813). From 0.4 GeV it was 37.87 to 52.81 MHz (ratio 1.39), from 0.2 GeV 30.07 to 52.81 (ratio 1.76). Higher injection energy reduces the tuning range the ferrite must cover.
- Note (not in source): peak df/dt for the 20 Hz sine is 1087 MHz/s at 3.6 ms (T = 1.12 GeV); 815 MHz/s at 15 Hz. df/dt = (h c / C)(m²/E³) ṗ. The 1973 Booster (from 0.2 GeV) had a peak ḟ of about 2800 MHz/s at about 4 ms (Fig. H-9, read from figure, approx.) [booster_1973/02_p054-097 p. 95].
- Other machines: 2022 Fermilab RCS h = 101 "if the 53 MHz RF structure is kept", 570 m, 50.326 to 52.812 MHz for 2 to 8 GeV (50.326 to 52.965 MHz to 12 GeV), peak df/dt 248 MHz/s at 20 Hz, 372 at 30 Hz, 325 for 12 GeV at 20 Hz; the RCS circumference and extraction frequency are to be a sub-harmonic of the MI (h = 588) for box-car bucket-to-bucket injection [syphers_eldred_rcs_design p. 33, 38, 40, 41]. Note (not in source): h βc/C gives 50.340 MHz at 2 GeV and 52.828 MHz at 8 GeV for 570 m and h = 101; the computed peak df/dt is 247 MHz/s at 4.8 ms (20 Hz), 371 MHz/s (30 Hz), 324 MHz/s (12 GeV), matching the tables; 588/101 = 5.82 is not an integer (5 batches fill 505 of 588 MI buckets), whereas 474.2 m and h = 84 is exactly 1/7 of the MI. The 4.4 times larger peak df/dt of the 474.2 m ring (1087 MHz/s) comes from the lower injection energy (β changes from 0.842 rather than from 0.948). Nagaitsev-Lebedev h = 98, 50.33 to 52.81 MHz for 2 to 8 GeV in 553.2 m (MI/6) [nagaitsev_lebdev_rcs p. 13]; Chou's 505.294 m RCS lists h = 90 (Note on that source page: 50.6 to 53.1 MHz) [chou_rcs p. 1-2]; J-PARC RCS h = 2, 1.23 to 1.67 MHz [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157]; J-PARC MR h = 9, 1.67 to 1.72 MHz [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 274].
- J-PARC overview Table 1.3 lists 1.36 to 1.86 MHz for the RCS, which does not fit h = 2 and 348.3 m; the source page attributes it to the pre-2001 design [jparc_tdr/01_ch1_overview_and_contents p. 50].
- Frequency control: in J-PARC a step of 300 Hz in the frequency program at 5 ms moves the orbit by 2.5 mm [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587]; synchronization to the MR starts 8 ms before extraction with frequency offset ≤ 100 Hz [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 594]. The present Booster uses a DDS for the frequency program [booster_rookie_book/01_p001-046 p. 26]. MI 1994 LLRF: numerically controlled oscillators programmed by a DSP from the bend-bus current program, interpolating between the 720 Hz program steps to 180 Hz accuracy (the old VCO was accurate only to 25 kHz and needed phase locks to reference oscillators at injection and flat top); with an accurate NCO the phase and radial loops might be dropped, though non-repeatable bend fields may still need feedback; derivative phase feedback damps coherent synchrotron oscillations; LLRF functions include Booster phase lock to the MI [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 311-312].
- Slip-stacking in the Recycler needs a frequency separation Δf = h f_RCS (one batch slip per RCS cycle): 1260 Hz at 15 Hz and 1680 Hz at 20 Hz for h = 84; 750 to 1680 Hz is the usable range with second-harmonic RF in the MI [eldred_valishev_rcs p. 8-9; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82]. Going to 20 Hz raised the Recycler slip-stacking voltage from 80 to 140 kV [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82]. This links the repetition rate to downstream RF (`extraction_and_downstream_requirements.md`).
- Tuning range of cavities: the MI cavities tune only 52.813 to 53.104 MHz (0.55 %) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 171]; the MI handbook gives the same, a 300 kHz "frequency program" [main_injector_1994/09_ch3.6_instrumentation p. 347], so MI-type cavities cannot be used for an 18 % sweep. The MI ferrite tuners already limit the voltage at the low-frequency (injection) end: 150 kV per cavity at injection against 240 kV at the transition frequency, because the tuners spark near parallel resonance [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]. Note (not in source): a Booster cavity spends the first ms of the cycle at 44.7 MHz, the far low end of its tuner range, where the corresponding limit would bite; the sources give no voltage-versus-frequency limit curve for the Booster cavity except the PD2 "about 65 kV max at 52 MHz (tuner breakdown)". Booster ferrite tuners cover it with bias 800 to 23 600 A-turns and μΔ from 7.2 to 1.5 (1973 numbers for 30 to 53 MHz) [booster_1973/02_p054-097 p. 85-86]. The 53 MHz perpendicular-biased Recycler cavity uses garnet with bias 300 to 2250 gauss changing μ_r from 2.5 to 1.2 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 182]; whether this covers 44.7 MHz is not stated.

## RF programs of reference machines

### Comparison table

All voltages are ring totals. "Peak gain" is the peak V sin φs. f_rep is the magnet repetition rate.

| machine | T range (GeV) | C (m) | f_rep (Hz) | h | f_rf (MHz) | max V (MV) | peak gain (keV/turn) | max φs | cavities | origin |
|---|---|---|---|---|---|---|---|---|---|---|
| Booster 1973 design | 0.2 to 8 | 474.2 | 15 | 84 | 30.07 to 52.81 | 16 × 54 kV = 0.86 (Note) | 760 (fig.), 810 (text) | about 71° before transition | 16 ferrite | [booster_1973/02_p054-097 p. 74, 85-88] |
| Booster (Rookie Book) | 0.4 to 8 | 474.2 | 15 | 84 | 37.77 to 52.81 | 0.86 | not given | not given | 17 ferrite | [booster_rookie_book/01_p001-046 p. 3, 26, 30] |
| Booster 2019 (Eldred-Shiltsev) | 0.4 to 8 | 474.2 | 15 | 84 | 37.77 to 52.81 | 1.1 | 591 (Note, pure sine) | about 52° before transition (Note, fig.) | not given | [eldred_shiltsev_sc p. 2] |
| 2022 Fermilab RCS, 8 GeV 20 Hz | 2 to 8 | 570 | 20 | 101 | 50.326 to 52.812 | 1.2 | 729 (Note) | 37.4° (Note) | 20 × 60 kV Booster-type (20 to 22 in text) | [syphers_eldred_rcs_design p. 37-38] |
| 2022 Fermilab RCS, 8 GeV 30 Hz | 2 to 8 | 570 | 30 | 101 | 50.326 to 52.812 | 1.9 | 1094 (Note) | 35.2° (Note) | 32 × 60 kV | [syphers_eldred_rcs_design p. 40] |
| 2022 Fermilab RCS, 12 GeV 20 Hz | 2 to 12 | 570 | 20 | 101 | 50.326 to 52.965 | 2.1 | 1209 (Note) | 35.2° (Note) | 35 × 60 kV | [syphers_eldred_rcs_design p. 40] |
| PIP-II Booster | 0.8 to 8 | 474.2 | 20 | 84 | 44.7 to 52.8 | 1.2 (1.18 used in simulation) | 738 | about 60° (Note, low intensity) | 22 ferrite | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 64, 73] |
| PD2 Proton Driver | 0.6 to 8 | 474.2 | 15 | 84 | 42.08 to 52.81 | 1.05 | 572 sine (Note), about 410 dual (fig.) | 38° sine | 20 modified ferrite (22 for sine) | [protondriver2_2002/02_ch04_beam_dynamics p. 51-52; protondriver2_2002/03_ch05_technical_systems p. 55-57] |
| Nagaitsev-Lebedev RCS | 2 to 8 | 553.2 | 10 | 98 (+196) | 50.33 to 52.81 | 1.6 installed, 1.2 used (+0.7 at 2h) | about 350 (fig.) | about 41° (fig.) | 16 + 10 | [nagaitsev_lebdev_rcs p. 12-13] |
| J-PARC RCS | 0.4 to 3 | 348.3 | 25 | 2 (+4) | 1.23 to 1.67 | 0.45 (+0.21 to 0.225 at 2h) | 262 | 44.4° | 11 (+1) MA | [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157-159; jparc_tdr/13_ch10b_parameter_list p. 756] |
| J-PARC MR | 3 to 50 | 1567.5 | 0.29 | 9 | 1.67 to 1.72 | 0.28 | 133 (Note) | 28.3° | 6 MA (+3 at 2h) | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 274; jparc_tdr/13_ch10b_parameter_list p. 777-780] |
| Fermilab MI (1994 design handbook) | 8 to 120/150 | 3319.4 | 0.25 to 0.68 (cycle 1.467 to 4 s) | 588 | 52.8 to 53.1 | 4.0 (240 kV × 18; 150 kV/cavity limit at injection) | 2660 at 240 GeV/s (Note); 2990 at 270 GeV/c/s (Note) | 41.6° at 240 GeV/s (Note); about 40 to 55° before transition (fig.) | 18 ferrite-tuned (ex Main Ring) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 13, 21; main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303-304] |
| Fermilab MI (PD2 upgrade) | 8 to 120 | 3319.4 | 0.65 | 588 | 52.81 to 53.10 | 4.7 to 5.28 | 2660 to 3320 | 34.5° to 39° | 20 to 22 | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161, 170] |

Note (not in source): scaling each to the 474.2 m, 0.8 to 8 GeV, 20 Hz case only requires ΔE_turn = π f_rep C Δp; the J-PARC and MI numbers transfer only as shapes of programs and as φs and beam-loading practice, not as voltages.

### PIP-II Booster (the present ring at 20 Hz)

- Table 2.13: 20 Hz, 44.7/52.8 MHz, 1.2 MV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
- 738 kV/turn maximum at mid-cycle for 20 Hz [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73].
- Peak voltage 1.18 MV in simulations; 1.25 MV available with one cavity off, 22 cavities [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64].
- Beam-induced voltage about 2 times the needed voltage at maximum, about 30 times at the end of the cycle [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66].
- Shunt impedance 63 kΩ at 44.7 MHz rising to 160 kΩ at 52.8 MHz (Fig. 2.63) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66].
- Per cavity (Fig. 2.64, read from figure, approx.): wall loss peak 16 kW, beam power 25 kW, total 37 kW; V₀ 42 to 44 kV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67].
- The RF power transferred to the beam doubles from PIP (higher intensity and faster acceleration), requiring minor PA modifications; the peak RF voltage stays as in PIP because of the lower slip factor at 800 MeV [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Magnet side: 20 Hz by reducing the resonant capacitors from 8.33 to 4.69 mF, +3.9 % power [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].

### 2022 Fermilab RCS upgrade path (570 m, 2 to 8 GeV, 20 Hz)

Machine: new RCS replacing the Booster, circumference at most 570 m (570 m in the example), 2 GeV injection from an extended PIP-II linac, 8 GeV extraction, 20 Hz, 35×10¹² protons per pulse, 5 batches box-car stacked directly into the MI; transition-free example lattice with α_c = 3.0×10⁻³ (γt ≈ 18.3, Note on the source page), 8 superperiods, 1.0 T dipoles, 0.31 T at injection, peak dB/dt 43 T/s [syphers_eldred_rcs_design p. 15, 32, 36-37]. The RCS is not in the Booster tunnel.

Table VI, RF parameters for 8 GeV, 20 Hz [syphers_eldred_rcs_design p. 38]:

| parameter | value |
|---|---|
| RF frequency range | 50.326 to 52.812 MHz |
| maximum RF frequency slew rate | 248 MHz/s |
| total RF voltage | 1.2 MV |
| required number of RF cavities (at 60 kV) | 20 |
| maximum acceleration rate | 380 GeV/s |
| average beam current | 3.0 A |

Table VII, ramp options [syphers_eldred_rcs_design p. 40]:

| | 8 GeV, 20 Hz | 8 GeV, 30 Hz | 12 GeV, 20 Hz |
|---|---|---|---|
| minimum RCS intensity for 2.4 MW (10¹²) | 35 | 33.5 | 35 |
| available RCS power (MW, concurrent with 120 GeV MI) | 0.75 | 1.2 | 1.1 |
| RF frequency range (MHz) | 50.326 to 52.812 | 50.326 to 52.812 | 50.326 to 52.965 |
| maximum RF frequency slew rate (MHz/s) | 248 | 372 | 325 |
| total RF voltage (MV) | 1.2 | 1.9 | 2.1 |
| required number of RF cavities (at 60 kV) | 20 | 32 | 35 |
| maximum acceleration rate (GeV/s) | 381 | 572 | 633 |
| maximum dipole field (T) | 1.0 | 1.0 | 1.4 |
| maximum dipole slew rate (T/s) | 43 | 65 | 49 |
| maximum quadrupole field (T/m) | 14 | 14 | 20 |

Text [syphers_eldred_rcs_design p. 37-38, 40-41]:
- The existing 2.5 m (flange to flange) Booster RF cavities as upgraded for PIP-II give 60 kV (reference: Tan, Bhat, Pellico, "The required number of wide bore cavities for PIP-II", Beams-doc-7879). Perpendicular-biased cavities would give the same voltage in half the length. 20 to 22 cavities are needed either way.
- "The 20 m of dispersion-free straights in each superperiod can each accommodate up to eight parallel-biased RF cavities or sixteen perpendicular-biased RF cavities." With 60 kV parallel-biased cavities three superperiods suffice for RF, leaving the others for injection, extraction and collimation (the text says "the other three superperiods" although there are 8). With higher-gradient cavities there is room for a faster ramp. RF R&D is recommended.
- The dispersion-free straights in each superperiod of the example lattice are one 10 to 12 m insertion (10 m in the text, 12 m in Table V) and two straights of 5.3 m (Table V) [syphers_eldred_rcs_design p. 36-37]. Note (not in source): 4 cavities of 2.5 m in about 10.3 m and 2 in each 5.1 to 5.3 m straight make the 8 per superperiod, with only 0.1 to 0.3 m left per group for flanges, bellows and magnet-end clearance.
- The same lattice can take the RF for 8 GeV at 30 Hz or 12 GeV at 20 Hz. Above 30 Hz: higher-gradient (perpendicular-biased) RF and a ceramic beam pipe with longitudinal RF-shielding stripes as at J-PARC are needed.
- Beam pipe: ceramic inside the magnets with brazed metal flanges and a 10 µm Fe or Ni coating against the resistive-wall instability (several skin depths above about 100 MHz); lower frequencies, including the synchrotron sidebands, are left to active dampers; eddy-current heating below 15 °C up to 30 Hz.

Note (not in source): numbers derived from the tables.
- Peak energy gain per turn 729.3 keV (20 Hz), 1093.9 keV (30 Hz), 1208.9 keV (12 GeV); V / peak gain = 1.65, 1.74, 1.74; φs at the peak 37.4°, 35.2°, 35.2° (cross-checks above).
- Average beam current: 35×10¹² × e × f_rev (0.5193 MHz at mid-ramp) = 2.91 A, matching the printed 3.0 A; peak beam power 2.91 A × 729.3 kV = 2.12 MW, or 106 kW per cavity for 20 cavities. This is about 4 times the PIP-II Booster per-cavity beam power (25 kW, figure) and far above the 30 kW wall loss of a Booster cavity at 54.5 kV and 50 kΩ, so the Robinson and beam-loading conditions (below) need fast feedback or heavy loading; the report does not discuss them.
- Transfer to the 474.2 m ring: C Δp is 1.2 % higher (3521 against 3480 m GeV/c), so with the same φs pattern the 474.2 m, 0.8 to 8 GeV ring needs 1.21 MV at 20 Hz (21 cavities of 60 kV, 20.2 exactly) and about 1.92 MV at 30 Hz (32 cavities). The frequency sweep is 18.1 % instead of 4.9 %, and the peak df/dt 1087 MHz/s instead of 248 MHz/s.

### Present Booster as operated in 2019 (0.4 to 8 GeV, 15 Hz)

Table I of Eldred-Shiltsev [eldred_shiltsev_sc p. 2]: C = 474.20 m; injection 400 MeV (printed β_i = 0.701, γ_i = 1.426); extraction 8 GeV (β_f = 0.994, γ_f = 9.526); cycle 1/15 s; acceleration 33.3 ms (half the magnet cycle, about 20 000 turns); h = 84; f_RF 37.77 to 52.81 MHz; maximum RF voltage 1.1 MV; transition 4.2 GeV, γtr = 5.478, at t = 17 ms; 24 FOFDOOD cells, 96 combined-function magnets in a resonant network with Q = 40 excited with a 15 Hz biased sine; 4.5×10¹² in 81 bunches.

RF program (Fig. 2, read from figure, approx.) [eldred_shiltsev_sc p. 2]: frequency from about 37.8 MHz at 0 ms to about 50 MHz at 8 ms and 52 MHz at 15 ms, then flattening toward 52.8 MHz; voltage rising within about 1 ms to 1.1 to 1.15 MV, near 1.05 to 1.1 MV until about 8 ms, falling to about 0.75 MV at about 17 ms, jumping to about 0.9 MV at transition, about 0.7 MV at 25 to 28 ms, about 0.4 MV near 32 ms, with spikes from the bunch rotation near 33 ms. As in J-PARC, the voltage is highest early in the ramp, where |η| is large, not at mid-ramp where the energy gain per turn peaks.

Operation [eldred_shiltsev_sc p. 2-4]:
- Injection with the RF voltage near zero; adiabatic capture over about 300 µs.
- RF voltage and frequency curves and trim quadrupoles are tuned to minimize loss and control the longitudinal emittance (about 0.08 eV s, 95 %, at injection, growing somewhat); no γt-jump system.
- Extraction for slip-stacking in the Recycler: the bunch is rotated to reduce the momentum spread, using quadrupole excitation of the synchrotron oscillation by modulating the RF voltage at twice the synchrotron frequency; then a snap rotation about 2 ms before the end of the cycle: the voltage is raised slowly to 650 kV and dropped quickly to 130 kV.
- Transition losses are below 0.5 % up to a threshold near 6×10¹² and reach 7 % at 7×10¹²; the most likely cause is longitudinal beam loading and the voltage induced by the large longitudinal impedance of the laminated vacuum chamber [eldred_shiltsev_sc p. 4]. B_f (peak/average) peaks at about 15 at transition [eldred_shiltsev_sc p. 7].

Note (not in source): the maximum voltage differs between sources for the same ring at 15 Hz: 0.86 MV (Rookie Book, 17 cavities), 1.1 MV (2019), 1.2 MV (22 cavities, BAR and PIP-II). These are different dates and cavity counts, not necessarily a conflict.

### PD2 working points (0.6 to 8 GeV, 15 Hz, dual-harmonic ramp, 2.5×10¹³)

From PD2 Section 5.1 [protondriver2_2002/03_ch05_technical_systems p. 57]:

| quantity | 5 ms | 23 ms |
|---|---|---|
| frequency | about 46 MHz | 52.48 MHz |
| ring voltage V | 20 × 50 kV effective = 1.0 MV | 836 kV (41.8 kV per cavity) |
| V sin φs | 253 kV | 415 kV |
| φs | 14.7° | 29.8° |
| beam power | 504 kW (25.4 kW per cavity) | 1.039 MW (52 kW per cavity) |
| cavity shunt impedance R_sh | 33.8 kΩ at 46 MHz | not given |
| cavity dissipation | 37 kW | not given |
| power delivered by PA | 188 kW at 61 % efficiency | 198 kW at 62 % |
| anode dissipation | 120 kW | not given |
| detuning angle Θ | 34.7° | 31.9° |
| Robinson stability factor SF | 0.347 | 0.37 |
| beam dc current / RF image current | 2.25 A / 4.5 A (could induce 152 kV) | not given |

Cavity voltage V_c = 2 V_g sin Δ with gap separation 2Δ = 136° (two gaps); anode step-up ratio 2.6 [protondriver2_2002/03_ch05_technical_systems p. 57].

### J-PARC RCS full RF program (worked example)

J-PARC RCS: 0.4 to 3 GeV, C = 348.3 m, 25 Hz, 20 ms acceleration, 8.3×10¹³ protons per pulse, h = 2, longitudinal emittance 3.54 eV s, α_c = 0.012 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 157]. Table 2.2.4.2 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 159], computed with RAMA, Hofmann-Pedersen distribution, voltage including the space-charge correction, filling factor 0.7 except at extraction. Columns as printed: t (ms), T kinetic energy (GeV), B dipole field (T), F RF frequency (MHz), V (kV), φs (deg), Iac (A, close to the fundamental beam current), Pow beam power (MW), Bf bunching factor, Pf momentum filling factor, dp/p (%). Last column is Note (not in source): V sin φs.

| t | T | B | F | V | φs | Iac | Pow | Bf | Pf | dp/p | V sin φs (kV, Note) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0.400 | 0.273 | 1.228 | 168.8 | 0.00 | 12.9 | 0.00 | 0.315 | 0.679 | 0.85 | 0.0 |
| 1 | 0.413 | 0.278 | 1.239 | 274.0 | 8.60 | 13.8 | 0.34 | 0.276 | 0.681 | 0.95 | 41.0 |
| 2 | 0.451 | 0.293 | 1.270 | 345.3 | 13.56 | 14.5 | 0.69 | 0.255 | 0.682 | 0.98 | 81.0 |
| 3 | 0.516 | 0.318 | 1.315 | 394.3 | 17.55 | 15.3 | 1.04 | 0.239 | 0.682 | 0.96 | 118.9 |
| 4 | 0.607 | 0.352 | 1.368 | 425.5 | 21.21 | 16.2 | 1.40 | 0.225 | 0.681 | 0.92 | 153.9 |
| 5 | 0.726 | 0.394 | 1.422 | 442.9 | 24.72 | 17.1 | 1.76 | 0.212 | 0.680 | 0.88 | 185.2 |
| 6 | 0.870 | 0.443 | 1.472 | 450.0 | 28.09 | 17.9 | 2.08 | 0.200 | 0.678 | 0.83 | 211.9 |
| 7 | 1.037 | 0.498 | 1.515 | 449.4 | 31.28 | 18.6 | 2.36 | 0.189 | 0.677 | 0.78 | 233.3 |
| 8 | 1.222 | 0.557 | 1.551 | 442.9 | 34.23 | 19.2 | 2.58 | 0.179 | 0.675 | 0.74 | 249.1 |
| 9 | 1.421 | 0.620 | 1.580 | 431.3 | 36.86 | 19.7 | 2.72 | 0.170 | 0.673 | 0.70 | 258.7 |
| 10 | 1.629 | 0.684 | 1.602 | 415.0 | 39.14 | 20.1 | 2.80 | 0.162 | 0.671 | 0.66 | 262.0 |
| 11 | 1.839 | 0.748 | 1.620 | 394.0 | 41.04 | 20.4 | 2.79 | 0.155 | 0.669 | 0.63 | 258.7 |
| 12 | 2.046 | 0.811 | 1.634 | 368.5 | 42.53 | 20.7 | 2.71 | 0.150 | 0.666 | 0.60 | 249.1 |
| 13 | 2.244 | 0.871 | 1.645 | 338.4 | 43.60 | 20.9 | 2.56 | 0.147 | 0.664 | 0.57 | 233.4 |
| 14 | 2.428 | 0.926 | 1.653 | 303.9 | 44.21 | 21.0 | 2.34 | 0.145 | 0.661 | 0.55 | 211.9 |
| 15 | 2.593 | 0.975 | 1.660 | 265.2 | 44.31 | 21.1 | 2.05 | 0.145 | 0.658 | 0.52 | 185.3 |
| 16 | 2.734 | 1.017 | 1.664 | 222.5 | 43.77 | 21.1 | 1.71 | 0.146 | 0.655 | 0.49 | 153.9 |
| 17 | 2.848 | 1.050 | 1.668 | 176.4 | 42.40 | 21.1 | 1.32 | 0.151 | 0.652 | 0.46 | 118.9 |
| 18 | 2.932 | 1.075 | 1.670 | 126.8 | 39.67 | 21.0 | 0.90 | 0.160 | 0.647 | 0.43 | 80.9 |
| 19 | 2.983 | 1.090 | 1.671 | 73.4 | 33.93 | 20.7 | 0.46 | 0.180 | 0.641 | 0.37 | 41.0 |
| 20 | 3.000 | 1.095 | 1.672 | 60.0 | 0.00 | 20.7 | 0.00 | 0.179 | 0.361 | 0.38 | 0.0 |

How to read it (Note (not in source)):
- The field fits B = 0.684 − 0.411 cos(2π 25 t) T; with ρ = 11.65 m and C = 348.3 m, C ρ dB/dt = 185.2 kV at 5 ms and 262.0 kV at 10 ms, identical to the V sin φs column. The program follows ΔE_turn = C ρ Ḃ exactly; it is a sine in time, peaking at mid-ramp (10 ms).
- V does not follow V sin φs: V peaks early (450 kV at 6 ms) while V sin φs peaks at 10 ms. The early high voltage holds the bucket area during the low-energy part where |η| is large; φs then rises to 44° near 14 to 15 ms, where V is reduced. Peak V / peak V sin φs = 450/262 = 1.72.
- At injection (0 ms) V = 168.8 kV with φs = 0 (stationary bucket); at extraction V drops to 60 kV to match the bucket to the MR.
- "Pow" = N e f_rev V sin φs: at 10 ms, 8.3×10¹³ × 1.602×10⁻¹⁹ C × 0.801 MHz = 10.65 A average, × 262 kV = 2.79 MW (printed 2.80 MW) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 159 Note].
- Transfer to 474.2 m at 20 Hz: the same shape scaled to a peak V sin φs of 738 kV and peak V of about 1.72 × 738 = 1.27 MV, if the same φs pattern is used.

Other J-PARC RCS program facts: second harmonic during the first 6 ms (0.8 V cos φs) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 160-163]; for the μ (short-bunch) mode the voltage is held at 300 kV after 14 ms [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 165].

### Fermilab Main Injector, 1994 design (slow ramp at 53 MHz, for contrast)

Machine: 8.9 GeV/c (8 GeV kinetic) to 120 or 150 GeV, C = 3319.419 m (7 × Booster), γt = 21.8 (crosses transition), h = 588, 52.8 to 53.1 MHz, 4 MV from 18 recycled Main Ring cavities, acceleration rate 240 GeV/s, cycle 1.467 s (120 GeV antiproton production) to 4.0 s (collider injection), 3×10¹³ protons in 498 bunches of 6×10¹⁰ [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 13, 21; main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 282].

RF system (WBS 1.1.4) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303-309]:
- 18 existing 53 MHz Main Ring cavities, all in straight MI-60, operated at h = 588.
- Below transition the operating levels follow from the interplay of cycle time, bucket area and synchrotron frequency (bucket ≥ 0.2 eV s at injection; f_s kept below about 720 Hz where possible).
- Voltage limits: 150 kV per cavity at injection (tuner sparking near parallel resonance), enough for a 1.0 eV s bucket; 240 kV per cavity at the frequency of transition, so 4.0 MV with one cavity off; above 50 % RF duty factor 4 MV cannot be held to top energy because of cavity heating.
- Power: 55 kW per cavity in the Main Ring then, 70 kW after the Linac upgrade, 112 kW for the MI at full intensity and 240 GeV/s. Rather than two amplifiers per cavity, a new 200 kW PA (EIMAC Y-567B tetrode, cathode driven, grounded grid) is mounted on the cavity in the tunnel, driven by a 4 kW solid-state driver, with a 30 kV series-tube modulator in the gallery; more than 200 kW demonstrated, running in a Main Ring station since May 1994. Anode supplies of 30 kV, each feeding 6 stations with 200 kW PAs (9 with the old PAs); one new supply added to two rebuilt ones.
- Beam loading: transient loading from 6×10¹⁰ per bunch needs about 1.25 A at the cavity, i.e. 15 A RF current from the PA through the 12:1 cavity step-up; a 200 kW PA at 20 kV plate voltage gives about 21 A peak, 40 % surplus for tube ageing. Transient beam-loading compensation: beam signals processed with a one-turn delay drive the amplifier (feedforward), improved version of the Main Ring system.
- Cavity spacing at multiples of λ_RF/2 (typically λ/2, 3λ/2 across quadrupoles, λ across the centre quadrupole) so one fan-out drives all cavities in phase for both protons and antiprotons; the Tevatron F0 installation uses a 3λ/4 offset between two groups for orthogonal phasing [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303, 305, 313-315].
- Coalescing RF (not relevant to the Booster): five 2.5 MHz cavities (12 kV each), one 5.0 MHz (15 kV), one 106 MHz (15 kV) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 309].

Note (not in source): beam power at 240 GeV/s, full intensity: N e f_rev ΔE_turn = 3×10¹³ × 1.602×10⁻¹⁹ C × 89.8 kHz × 2.657 MV = 0.432 A × 2.657 MV = 1.15 MW, or 64 kW per cavity. The printed 112 kW per cavity therefore leaves about 48 kW per cavity for cavity dissipation and margin; the source does not split it.

RF programs (read from figure, approx.):
- Fig. 3.4-1, 120 GeV antiproton cycle with bucket ≥ 0.5 eV s [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304]: V about 0.3 to 0.4 MV during the injection dwell (to t ≈ 0.12 s), rising to about 3.8 MV at 0.31 s, flat to 0.52 s, about 3.5 MV at 0.62 s, then about 1 MV on flat top; φs near 0 at injection, about 40 to 45° before transition, jump to about 135° at transition (t ≈ 0.24 s); f_s about 0.5 kHz at injection, peak about 0.85 to 0.9 kHz at 0.13 s, zero at transition; bucket area 0.5 to 0.6 eV s before transition, 1.1 to 1.6 eV s after.
- Fig. 2.5-2, faster ramp (280 GeV/c/s) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91]: V rises steeply to about 3.4 MV at 0.165 s, peaks about 3.65 MV at 0.245 s, about 3.3 MV at 0.51 s; bucket about 0.3 to 0.4 eV s before transition; φs about 55° just before transition, 120 to 130° after; f_s peaks at about 0.98 kHz. The source states that the fast start does not exceed the available voltage, though it needs higher voltage early [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89].
- Tracking at injection used 21.8 kV per cavity (0.39 MV) at 8.9 GeV/c and 55.5 kV per cavity (1.0 MV) at 120 GeV [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27].

Transition (relevant as the case for a transition-free Booster): raising the RF voltage after transition cannot compensate the space-charge focusing discontinuity "because there is not enough voltage at the intensities of interest"; a γt jump or second-harmonic "focus-free" RF (which flattens the waveform peak so that all particles near the crest get the needed energy) were the options [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89, 93-95]. See `transition_energy_and_momentum_compaction.md`.

MI RF upgrade in the 2022 Fermilab RCS report (receiving end for 175×10¹² per MI cycle) [syphers_eldred_rcs_design p. 15, 42-43, 48]: the present MI RF can accelerate up to 120×10¹² at 240 GeV/s. New system (Table VIII): 52.617 to 53.104 MHz (range extended to 490 kHz), 240 GeV/s, slew 1.6 MHz/s, acceleration voltage 2.7 MV, peak voltage 4.8 MV with overhead for two cavities down, peak beam power 7.1 MW, average 3.6 MW, average beam current 2.7 A, fundamental RF current 4.6 to 5.2 A after transition; Eimac 8973 tetrode (> 1 MW, up to 110 MHz, 1000 kW plate dissipation); cavity with HOM dampers and coupler (Fig. 19). A faster MI ramp of 600 GeV/s needs at least 6.75 MV, 7.5 MV with a 0.65 eV s bucket after transition, at least 31 stations at 240 kV, up to 33 fitting in MI-60. Bucket-to-bucket box-car injection requires the RCS extraction frequency to be a sub-harmonic of the MI h = 588.

What transfers to the 474.2 m, 20 Hz ring (Note (not in source)): the harmonic relation and the frequency at 8 GeV (52.81 MHz); the 0.2 eV s bucket the MI needs; the practice of tunnel-mounted PAs on top of the cavity and one-turn-delay feedforward. What does not: the voltages and gradient (fixed-frequency cavities, 0.55 % tuning), the cycle time (1.4 to 4 s), and the λ/2 spacing rule (the Booster frequency sweeps 18 %, so λ/2 changes from 3.35 m at 44.7 MHz to 2.84 m at 52.8 MHz).

### J-PARC MR program (slow ramp, for contrast)

3 to 50 GeV, C = 1567.5 m, ρ = 94.4 m, h = 9, constant 280 kV, φs = 28.3° during the ramp (about 1.9 s), beam power 1.51 MW, filling factor at most 0.89, longitudinal emittance 10 eV s [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273-275]. Note (not in source): 280 kV × sin 28.3° = 132.7 keV per turn, giving Ḃ = 0.90 T/s.

## Cavity technologies

### Types

- **Parallel-biased ferrite (tuned) cavities**: the present Booster type. Tang gives about 10 kV/m for ferrite cavities and about 3 m for a two-gap ferrite cavity of about 24 kV [tang_ring_design p. 16, 20-21]; Wei gives about 10 kV/m at 1 to 20 MHz [wei_ring_design/01_p001-028 p. 17]. Note (not in source): the 53 MHz Booster cavity reaches 50 to 60 kV in 2.25 to 2.35 m, i.e. 21 to 27 kV/m; the 10 kV/m figure refers to lower-frequency ferrite cavities and is pessimistic for 44 to 53 MHz.
- **Perpendicular-biased (garnet, YAG ferrite) tuned cavities**: similar voltage in about half the length of the Booster cavity; one was being commissioned in the Booster [eldred_valishev_rcs p. 17]. The 2022 Fermilab RCS report repeats this (60 kV in half of 2.5 m, 16 per 20 m of straight) and names them as the route to ramp rates above 30 Hz [syphers_eldred_rcs_design p. 37-38, 40-41]. Four fit in a 6 m insertion [eldred_valishev_rcs p. 18]. The PIP-II CDR shows a new 53 MHz Recycler cavity with perpendicular-biased tuner, R/Q ≈ 50 Ω, 132.5 cm overall length, beam-pipe radius 7.62 cm, 30 garnet rings (AL-400, 32 cm OD, 12 cm ID, 1 cm thick), bias 300 to 2250 gauss, μ_r 2.5 to 1.2 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 182]. PD2 MI chapter: a low-R/Q MI cavity (350 kV, R/Q 25 Ω) with a garnet tuner [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 171-172]. Voltage per cavity of the Recycler design is not given.
- **Narrow-band ferrite-tuned 53 MHz cavities (Main Ring / Main Injector)**: 240 kV per cavity at the transition frequency, 150 kV at injection (tuner sparking near parallel resonance), 1.81 m overall (unit not printed), tuning range only 300 kHz (0.55 %); 4 MV not sustainable above 50 % RF duty factor (cavity heating) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303, 307; main_injector_1994/09_ch3.6_instrumentation p. 347]. Note (not in source): about 5 times the gradient of the Booster cavity, bought with a tuning range 30 times smaller than the 18 % the Booster needs; a 20 Hz duty factor (RF near peak for much of each 25 ms rise, every 50 ms) is the regime where the MI cavities were heating-limited.
- **Magnetic alloy (MA, FINEMET) cavities, untuned, low Q**: J-PARC. Gradient over 50 kV/m, potentially over 100 kV/m, several times ferrite [jparc_tdr/01_ch1_overview_and_contents p. 50-51]; Tang 20 to 40 kV/m [tang_ring_design p. 16, 20-21]; Wei 50 kV/m in prototypes at BNL and FNAL [wei_ring_design/01_p001-028 p. 17] (Wei's part 2 prints "50 MV/m", a misprint [wei_ring_design/02_p026-050 p. 42]). Q about 2, so no tuning loop is needed over the 1.23 to 3.34 MHz sweep [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 581]; the MR uses cut cores to raise Q to 10 to 20 [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 278]. Cut cores degraded in J-PARC operation [tang_ring_design p. 21].

### Gradients of existing cavities (J-PARC Fig. 3.4.1.2)

Read from figure, approx. [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 576]: J-PARC RCS about 25 kV/m (the table value is 22.9 kV/m); J-PARC MR about 30, upgrade 40; KEK-HGC 42; AGS 16; KEK PS 12 to 14; ISIS about 8; CERN PS/PSB 4 to 6 kV/m. The same source says ISIS RF occupies 60 % of its long straights, J-PARC RCS one third [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 575-576].

### Cavity table (all sources)

| cavity | technology | f range (MHz) | V per cavity (kV) | length (m) | gradient (kV/m) | bore | shunt impedance, Q | power | origin |
|---|---|---|---|---|---|---|---|---|---|
| Booster 1973 | ferrite, parallel bias, 2 gaps, 3 tuners × 28 cores | 30.07 to 52.81 | 54 peak (2 gaps), gap field 0.36 MV/m | 2.4 (Table H-I); 2.36 (7 ft 9 in, drawing) | 23 (Note) | 2.25 in | Z₀ 60 Ω, 1300 A RF current, 0.03 J stored | 100 kW tetrode PA (Y567) per cavity; 265 kW peak to beam total; 830 kW peak ferrite loss total | [booster_1973/02_p054-097 p. 85-91] |
| Booster today (BAR) | ferrite, parallel bias | 44.7 (one tuner) to 52.8 | > 50; 1.2 MV / 22 = 54.5 | 2.35 flange to flange (92.70 in) | 23 (Note) | 2.25 in old, 3.25 in new | Rs 50 kΩ, Q ≈ 500 | PA on top of cavity | [bar_rf_booster_tunnel p. 5-6, 16] |
| Booster (Eldred-Valishev) | ferrite, parallel bias | 53 MHz class | 60 | 2.25 | 27 (Note) | 5.7 cm full | not given | not given | [eldred_valishev_rcs p. 17-18] |
| Booster, PIP-II upgraded (2022 RCS report) | ferrite, parallel bias | 50.3 to 52.8 used there | 60 | 2.5 flange to flange | 24 (Note) | not given | not given | not given | [syphers_eldred_rcs_design p. 37-38] |
| Perpendicular-biased (2022 RCS report) | perpendicular bias | 53 MHz class | 60 | 1.25 (half of 2.5) | 48 (Note) | not given | not given | not given | [syphers_eldred_rcs_design p. 37-38] |
| Booster (Rookie Book) | ferrite | 37.77 to 52.81 | 0.86 MV / 17 = 51 (Note) | not given | not given | 2.25 in | not given | 100 kW PA, 30 kV anode supplies | [booster_rookie_book/01_p001-046 p. 3, 6, 26, 30] |
| PIP-II Booster | ferrite (present cavities) | 44.7 to 52.8 | 42 to 44 (V₀ fig.); 1.2 MV / 22 | as Booster | | as Booster | Rsh 63 kΩ (44.7 MHz) to 160 kΩ (52.8 MHz) | wall 16 kW + beam 25 kW = 37 kW peak per cavity (fig.) | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64-67] |
| PD2 modified Booster cavity | ferrite, 5 in bore | 42 to 53 | 50 effective (design); 55 to 66 target; 55 run, about 65 max at 52 MHz (tuner breakdown) | 2.35 (from layout chapter) | 21 to 28 (Note) | 5 in | Rsh 33.8 kΩ at 46 MHz | 52 kW beam per cavity at 23 ms; PA 188 to 198 kW | [protondriver2_2002/03_ch05_technical_systems p. 57-58; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231; protondriver2_2002/01_ch01-03_layout_optics p. 24] |
| Perpendicular-biased (Eldred-Valishev) | YAG ferrite, perpendicular bias | 53 MHz class | similar to Booster (about 60) | about half of 2.25 (4 per 6 m insertion) | about 40 to 50 (Note) | up to 8.255 cm in 53 MHz designs | not given | not given | [eldred_valishev_rcs p. 17-18] |
| Recycler 53 MHz (PIP-II) | garnet, perpendicular bias | 53 (range not given) | not given | 1.325 | not given | 7.62 cm radius | R/Q ≈ 50 Ω | not given | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 182] |
| Nagaitsev-Lebedev RCS, fundamental | not given | 50.33 to 52.81 | 100 (1.6 MV / 16) | not given | not given | not given | 100 kΩ | not given | [nagaitsev_lebdev_rcs p. 13] |
| Nagaitsev-Lebedev RCS, 2nd harmonic | not given | 100.66 to 105.62 | 70 (0.7 MV / 10) | not given | not given | not given | 100 kΩ | not given | [nagaitsev_lebdev_rcs p. 13] |
| J-PARC RCS | MA (FINEMET), 3 gaps, 24 cut cores 80 × 37.5 × 3 cm | 1.23 to 3.34 (h = 2 and 4) | 45 (3 × 15) [p. 581]; 43 [p. 757]; 42 [ch. 1] | 1.966 (Table 3.4.1.2); 2.0 envelope (Table 4.2.1); "500 mm" in Sec. 4.2.2 text | 22.9 (table), about 25 (fig.) | 260 mm pipe | 100 Ω per core, 840 Ω per gap [p. 581] or 700 Ω per gap [p. 757]; 1.4 kΩ per cavity; Q ≈ 2 to 3; R/Q 730 Ω | 2 × TH558 push-pull, 602 kW RF output, 930 kW total, 147 kW per gap; per core 17.5 kW peak / 5 kW average; anode supply 1.2 MW | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 581-584, 603, 606; jparc_tdr/13_ch10b_parameter_list p. 757; jparc_tdr/01_ch1_overview_and_contents p. 50] |
| J-PARC MR | MA | 1.67 to 1.72 | 46.7 [p. 581]; 47 (60 upgrade) [p. 777-780] | 1.846 | about 25 (Note) | not given | 1.8 kΩ, Q 10 to 20, R/Q 180 Ω | 251 kW beam per cavity | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 581; jparc_tdr/13_ch10b_parameter_list p. 777-780; jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 278] |
| Fermilab MI (present) | ferrite tuned | 52.813 to 53.104 | 235 to 240 | not given | | not given | R/Q 120 Ω (about 100 in the PD2 feedback chapter), Q 6500 | about 800 kW per station with 2 tubes | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161-170; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 195] |
| Fermilab MI (1994 handbook; ex Main Ring) | ferrite tuners below the cavity, high-Q | 52.8 to 53.1 (300 kHz) | 150 at injection (tuner sparking), 240 at transition frequency | 71 1/4 (in, unit not printed) = 1.81 overall; 2.8225 pitch | 133 per cavity length at 240 kV; 85 per pitch (Note) | not given | not given in these chapters; 128 and 225 MHz HOM dampers | 112 kW per cavity needed; 200 kW Y-567B PA on top, 4 kW driver; PA water 40 GPM, cavity water 35 GPM; bias bus 0 to 2500 A | [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303-307; main_injector_1994/12_appendix_lattice_files p. 528-529; main_injector_1994/09_ch3.6_instrumentation p. 347] |
| MI low-R/Q (PD2 proposal) | garnet tuner | 52.813 to 53.104 | 350 | not given | | | R/Q 25 Ω | not given | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 171-172] |
| Generic two-gap ferrite (Tang) | ferrite | low MHz | about 24 | about 3 | about 10 | | | | [tang_ring_design p. 16] |

Additional Booster cavity details: drift tube 140° electrical [booster_1973/02_p054-097 p. 86]; 6720 lb of ferrite in total [booster_1973/02_p054-097 p. 85]; blocking-capacitor parasitic heating limited the rate to 1 Hz until fixed [booster_1973/02_p054-097 p. 77]. PD2: the large-bore (5 in) prototype ran at 55 kV; the end-to-end mode of the double-gap design must be damped [protondriver2_2002/03_ch05_technical_systems p. 58]. Present Booster PA enclosure about 0.77 m tall and cavity plus PA about 1.3 m high (read from figure, approx.) [bar_rf_booster_tunnel p. 6]; relevant to the 10 ft tunnel (`booster_tunnel_and_footprint.md`). J-PARC RCS cavity envelope 2000 × 1200 × 1800 mm, amplifier 1400 × 1400 × 2400 mm [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606]. MI cavity installation: power amplifier on top of the cavity, ferrite tuners below, viewed from the aisle; 30 1/4 in from the cavity centre line to the bias bus at the tunnel ceiling [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 307]; the MI-60 RF enclosure was widened to 15 ft × 9 ft over about 460 ft, with about 9 ft from the inner wall to the cavity axis and 6 ft from the axis to the outer wall (as printed) [main_injector_1994/11_ch4_civil_enclosure_drawings p. 452, 560]. Sector valves isolate the RF cavity groups so the cavities stay under vacuum during lattice work [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 248]. Note (not in source): the 1973 Booster PA used the same Y567 tetrode family at 100 kW [booster_1973/02_p054-097 p. 85-91]. Other BAR cavities (for the Booster beam-accumulation scheme): 2.5 MHz cavity about 15 kV, 57 kΩ, Q 150, full CW; barrier cavities 500 V, about 1 m [bar_rf_booster_tunnel p. 7-8].

LLRF: Tang states that an RCS LLRF needs 6 to 7 feedback loops [tang_ring_design p. 21]. J-PARC uses beam-current feedforward per Fourier component [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 170].

## Beam loading

The full instability treatment is in `instabilities_and_impedance.md`; the formulas and limits needed to size the RF are here.

### Steady-state model

Equivalent circuit: the amplifier (tetrode) is a current source I_g, the cavity a parallel L, C, R resonator, the beam a second current source I_b at the gap [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 167]:

  I_T e^{−jφ_L} = −j I_b e^{−jφs} + I_g e^{jφ_g}

(I_T, φ_L total current; I_b, φs beam RF current and synchronous phase; I_g, φ_g generator current and phase). Near resonance

  V e^{jφ_V} = R cos ψ e^{jψ} I_T e^{−jφ_L},  tan ψ = 2Q (f_r − f_rf)/f_r

(R shunt impedance, Q quality factor, f_r cavity resonance, ψ tuning angle) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 168].

With the cavity detuned so that the generator sees a resistive load (ψ = φ_L, φ_g = φ_V) the generator current is minimum [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 168-169]:

  I_g = I_0 + I_b sin φs,  I_0 = V/R,
  Δf (2Q/f_r) = tan ψ = (I_b/I_0) cos φs = Y cos φs,
  P_0 = V²/(2R) (cavity dissipation),  P_b = V I_b sin φs / 2 (beam power).

PD2 (MI chapter) uses the same model with the real load including the tube anode dissipation: R_c = V_g²/(2P_g), i_o = V_g/R_c (printed inverted as R_c/V_g; the source page checks that V_g/R_c reproduces the numbers), Y = i_i/i_o, Θ = arctan(Y cos φs), i_g = i_o + i_i sin φs [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 162]. For short bunches the beam RF current and the image current approach twice the dc current [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161-162]; PD2 uses 4.5 A RF for 2.25 A dc [protondriver2_2002/03_ch05_technical_systems p. 57].

### Robinson limits

- Criterion 1 (power): the RF source dissipation plus cavity dissipation must exceed the power delivered to the beam; it is only a threshold, so add margin, e.g. an extra resistive load of 70 kW per MI cavity [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 162].
- Criterion 2 (phase): Y sin Θ cos Θ / cos φs ≤ 1, with Θ = arctan(Y cos φs); keep φs + Θ well below 90° (φs + Θ = 80.3° is "approaching the limit") [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 163, 170]. MI example: Y = 1.37, Θ = 48.5°, stability factor 0.826 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 163].
- J-PARC prints, without feedback, Y < 2 cos φ_b / sin 2φ_z (0 < sin 2φ_z), with φ_b and φ_z not defined in the text (presumably the synchronous phase and the tuning angle) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 169]. With RF feedback, Y around 1 is recommended [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 169].
- At the Robinson limit without fast feedback, amplifier power = 2 × beam power per cavity [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 171-172].

Note (not in source): the two printed forms of criterion 2 are the same, and with compensating detuning they reduce to criterion 1. Insert tan Θ = Y cos φs into Y sin Θ cos Θ / cos φs = Y tan Θ /((1 + tan²Θ) cos φs) = Y²/(1 + Y² cos²φs). The condition ≤ 1 becomes Y² (1 − cos²φs) ≤ 1, i.e. **Y sin φs ≤ 1**. Check with the MI numbers: Y = 1.37, cos φs = 0.824 gives 1.877/(1 + 1.877 × 0.679) = 0.825, the printed 0.826. Since Y sin φs = I_b R sin φs / V = P_b/P_0 (with R the total real load), the limit is P_b ≤ P_load per cavity, which is criterion 1, and at the limit the generator delivers P_0 + P_b = 2 P_b, the "2 × beam power" rule. Likewise J-PARC's Y < 2 cos φs / sin 2ψ with tan ψ = Y cos φs gives Y sin φs < 1. Without fast feedback, the RF system must therefore dissipate (cavity plus amplifier plate loads) at least the beam power in each cavity.

Note (not in source): application to 474.2 m at 20 Hz with 22 Booster-type cavities at 54.5 kV and R = 50 kΩ (BAR value; P_0 = 54.5²/(2 × 50) = 29.7 kW per cavity): peak beam power per cavity is 478/22 = 21.7 kW for 6.5×10¹² (P_b/P_0 = 0.73) and 1838/22 = 83.6 kW for 2.5×10¹³ (P_b/P_0 = 2.8). The higher intensity needs fast RF feedback, a lower-R or more heavily loaded cavity, or more cavities. PIP-II's per-cavity curves (beam 25 kW against wall 16 kW at peak, read from figure) already put the 6.5×10¹² case above P_b/P_0 = 1 for the wall loss alone; the BAR talk lists it "Stable" by Tan's criterion (Eq. 13, BD7879), whose form the source does not give [bar_rf_booster_tunnel p. 16; pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67]. The amplifier anode load enters P_load and is not given for PIP-II.

### Beam-loading numbers for the present Booster at PIP-II intensity

BAR talk table, PIP-II column [bar_rf_booster_tunnel p. 16]: 6.5×10¹² protons, 20 Hz, 22 cavities, 1.2 MV, R = 50 kΩ, Q = 499, induced voltage 342 V per bunch, fill time 3.55 µs (= 2Q/ω), detuning 50°, beam loading 35 kV per cavity, Robinson "Stable". "Need beam loading compensation" [bar_rf_booster_tunnel p. 16]. 1973 design: wide-band beam-loading feedback planned [booster_1973/02_p054-097 p. 75].

Note (not in source): fill time 2Q/ω = 2 × 499 / (2π × 44.7 MHz) = 3.55 µs, consistent.

### J-PARC RCS beam-loading table (Table 2.2.4.4)

[jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 169-170], fundamental (h = 2), ring totals:

| t (ms) | f_rf (MHz) | V (kV) | I_b1 (A) | I_g (A) | I_T (A) | Y |
|---|---|---|---|---|---|---|
| 0 | 1.228 | 168.8 | 11.14 | 6.49 | 11.89 | 1.161 |
| 1 | 1.239 | 274.0 | 11.81 | 12.85 | 18.96 | 0.759 |
| 2 | 1.270 | 345.3 | 12.75 | 17.23 | 22.75 | 0.650 |
| 3 | 1.315 | 394.3 | 13.97 | 19.99 | 24.22 | 0.623 |
| 4 | 1.368 | 425.5 | 15.34 | 21.97 | 24.10 | 0.635 |
| 5 | 1.422 | 442.9 | 16.67 | 23.76 | 23.16 | 0.663 |
| 6 | 1.472 | 450.0 | 17.71 | 25.45 | 21.94 | 0.693 |
| 7 | 1.515 | 449.4 | 18.43 | 26.88 | 20.71 | 0.722 |
| 8 | 1.551 | 442.9 | 19.06 | 28.09 | 19.55 | 0.757 |
| 9 | 1.580 | 431.3 | 19.58 | 28.97 | 18.44 | 0.799 |
| 10 | 1.602 | 415.0 | 19.99 | 29.49 | 17.35 | 0.848 |
| 11 | 1.620 | 394.0 | 20.35 | 29.70 | 16.20 | 0.909 |
| 12 | 1.634 | 368.5 | 20.56 | 29.51 | 14.97 | 0.982 |
| 13 | 1.645 | 338.4 | 20.79 | 29.09 | 13.63 | 1.081 |
| 14 | 1.653 | 303.9 | 20.92 | 28.35 | 12.16 | 1.211 |
| 15 | 1.660 | 265.2 | 21.00 | 27.37 | 10.56 | 1.393 |
| 16 | 1.664 | 222.5 | 21.08 | 26.22 | 8.84 | 1.667 |
| 17 | 1.668 | 176.4 | 21.07 | 24.88 | 6.99 | 2.102 |
| 18 | 1.670 | 126.8 | 20.96 | 23.38 | 5.01 | 2.909 |
| 19 | 1.671 | 73.4 | 20.68 | 21.72 | 2.90 | 4.959 |
| 20 | 1.672 | 60.0 | 20.75 | 20.21 | 2.37 | 6.087 |

The source also prints columns I_g3 and I_T3 (exactly 3 × I_g and 3 × I_T, undefined). The source page notes that V/I_0 = 17.6 kΩ in every row (total shunt impedance about 17.6 kΩ, compared with 11 × 1.4 = 15.4 kΩ Robinson impedance for the ring [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 584]), and that I_g does not equal I_0 + I_b sin φs, so the tuning assumed for the table is not stated [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 169-170]. Y is largest at injection and extraction, where V is small; beam loading is "a severe problem" there and feedforward compensation is planned [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156, 169-170].

J-PARC MR: Y kept below 1 over the cycle, Q between 10 (to limit transient loading) and 20 (to sweep without tuning), peak 2.2 MW in the cavities and 1.5 MW to the beam; transient loading with 6 of 9 buckets filled needs about 20 % more feedforward current at harmonics 9 and 10 [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 278-279].

### Transient beam loading

- The induced voltage from a bunch train is proportional to R/Q on time scales short compared with the fill time 2Q/ω: V_b ≈ N_bunches ω Δq R_s/Q; for the MI with 84 bunches of 3×10¹¹ this is 140 kV per cavity, and reducing R/Q by 4 reduces it to 35 kV [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 195]. Transient loading scales as ΔV ∝ N dq R/Q; lowering N R_sh by the factor of the charge increase keeps transients at today's level [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 171].
- A fast feedback loop around each cavity is "absolutely necessary" if R/Q is not reduced [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 196].
- Nagaitsev-Lebedev RCS: beam-induced voltage on resonance 2.6 times the needed voltage at the 1.2 MV maximum, up to about 50 times at the end where V is about 60 kV [nagaitsev_lebdev_rcs p. 12].
- PIP-II Booster: about 2 times at maximum, about 30 times at the end [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66].
- Present Booster: transition losses above about 6×10¹² are attributed most likely to longitudinal beam loading and the voltage induced by the laminated-chamber longitudinal impedance [eldred_shiltsev_sc p. 4, 10]; a transition-free lattice removes the transition part of this, not the beam loading itself.
- 2022 Fermilab RCS: 3.0 A average beam current at 1.2 MV in 20 cavities [syphers_eldred_rcs_design p. 38]; no beam-loading analysis given. Note (not in source): 106 kW beam power per cavity at the peak (above). For the 474.2 m ring at 8×10¹² (requirement 13): DC current at mid-ramp 0.797 A, peak beam power 0.797 A × 738 kV = 0.588 MW, 26.7 kW per cavity for 22 cavities (P_b/P_0 = 0.90 against 29.7 kW wall loss at 54.5 kV and 50 kΩ), close to the Robinson limit without fast feedback (Y sin φs < 1, above).
- J-PARC RCS: injection builds the current over 500 µs; extraction removes it in one turn; feedforward helps the feedback loops [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 170].
- Main Injector 1994: about 1.25 A RF current at the cavity for 6×10¹⁰ per bunch, supplied as 15 A from the PA through a 12:1 step-up; PA sized at about 21 A peak (40 % surplus); compensation by one-turn-delayed beam signal driving the amplifier [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 306]. In coalescing, beam loading and wakefields at low 53 MHz voltage in high-Q, high-voltage cavities reduced the buckets of later bunches; the short-batch coupled-bunch instability depends on R/Q, not R, so passive dampers do not help [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 96, 120]. Note (not in source): DC beam current for 3×10¹³ in 3319.4 m is 0.43 A; the 1.25 A is close to the "about twice the DC current" for short bunches quoted by PD2 plus margin. For the 474.2 m ring at 20 Hz the DC current is 0.65 A (6.5×10¹²) to 2.5 A (2.5×10¹³) at mid-ramp (above), i.e. 1.5 to 6 times the MI value.

### Higher-order modes and coupled bunches

In a fast ramp the beam spectrum lines sweep across a cavity HOM of quality factor Q in the drift time [protondriver2_2002/02_ch04_beam_dynamics p. 49]

  Δt = 2β/(β̇ Q) = 2γ³β²/(Q γ̇),

shortest (about 0.02 ms for Q = 5000) a few ms into the PD2 cycle (Fig. 4.7, read from figure, approx.) [protondriver2_2002/02_ch04_beam_dynamics p. 50]. Coupled-bunch control needs HOM damping and active damping [protondriver2_2002/02_ch04_beam_dynamics p. 53; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 196]. Details in `instabilities_and_impedance.md`.

MI 53 MHz cavities (stretched-wire measurements; 18 cavities assumed identical, worst case) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 119-121]: longitudinal HOMs at 71, 100, 128, 223, 600, 850 MHz with 10, 2.5, 6.3, 111, 277, 49 kΩ per cavity; the 128 MHz mode was damped passively by a factor 25 to 6.3 kΩ, and a new damper brings 223 MHz to about 10 kΩ; longitudinal coupled-bunch growth times in the MI 2.1 to 461 ms; transverse modes at 398 to 1290 MHz, 0.75 to 3.3 MΩ/m per cavity, growth times 4 to 26 ms. Full tables in `instabilities_and_impedance.md`. Note (not in source): growth times of a few ms are comparable to a 25 ms Booster ramp only if such cavities were used; they are not (no tuning range).

## RF straight-section length in each reference design

### What each source puts in its straights

| design | T range, C, f_rep | RF voltage, cavities | straight used for RF | origin |
|---|---|---|---|---|
| Booster 1973 | 0.2 to 8 GeV, 474.2 m, 15 Hz | 16 cavities × 2.4 m, 38.4 m of cavity | 2 per 6 m straight in 8 of the 24 short straights | [booster_1973/02_p054-097 p. 73, 85; booster_1973/01_p001-053 p. 3] |
| Booster (Rookie Book) | 0.4 to 8 GeV, 474.2 m, 15 Hz | 17 cavities, 0.86 MV | 2 each in L14, 15, 16, 19, 21, 22, 23, 24 and 1 in L17 (9 long straights) | [booster_rookie_book/02_p047-086 p. 82; booster_rookie_book/01_p001-046 p. 3] |
| Booster today / PIP-II | 0.8 to 8 GeV, 474.2 m, 20 Hz | 22 cavities, 1.2 MV | 11 pairs, about periods 13 to 24 (figure) | [bar_rf_booster_tunnel p. 9, 16] |
| PD2 | 0.6 to 8 GeV, 474.2 m, 15 Hz | at least 21 × 2.35 m = 49.35 m (20 modified cavities at 50 kV, 1.05 MV) | two 75.44 m zero-dispersion straights (7 cells of 10.777 m, about 7.1 m free per cell), shared with injection (P20) and extraction (P40); 3 cavities per cell if at least 7.05 m between quadrupoles | [protondriver2_2002/01_ch01-03_layout_optics p. 14, 24-25; protondriver2_2002/02_ch04_beam_dynamics p. 51] |
| Nagaitsev-Lebedev RCS | 2 to 8 GeV, 553.2 m, 10 Hz | 16 + 10 cavities, 1.6 + 0.7 MV | all in one 7-cell zero-dispersion straight (about 58.7 m); other straight for injection, extraction, collimation; no cavity lengths given | [nagaitsev_lebdev_rcs p. 4, 13] |
| J-PARC RCS | 0.4 to 3 GeV, 348.3 m, 25 Hz | 11 (+1) MA cavities, 1.966 to 2.0 m | one of three long dispersion-free straights; 1 to 3 cavities between magnets; RF one third of the long straights | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 575-576, 603; jparc_tdr/01_ch1_overview_and_contents p. 49-50] |
| Fermilab MI 1994 | 8 to 120/150 GeV, 3319.4 m, 1.47 to 4 s cycle | 18 cavities, 4 MV (240 kV each), 1.81 m overall | MI-60, a 138 m (p. 18) or 136 m (p. 14) dispersion-free straight of 8 half-cells; the 18 cavities fill four half-cells (69.2 m, M_603 to M_607) at 2.8225 m pitch, 4 or 5 per 17.29 m half-cell (quadrupoles 2.13 m), symmetric about the centre quadrupole; coalescing cavities in a further half-cell; residual dispersion at most 0.098 m; β at the cavities 12.7 to 48.2 m (x) and 12.7 to 46.7 m (y); the RF fills MI-60 so the fast-spill septa there had to move | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, 18; main_injector_1994/08_ch3.4-3.5_rf_extraction p. 305, 336; main_injector_1994/12_appendix_lattice_files p. 507, 528-529] |
| Tevatron F0 (in the MI handbook) | not given in these pages | 8 cavities, 2 groups of 4 at λ/2 pitch | about 26 m of the 52 m F0 straight | [main_injector_1994/02_sec2.4_beamlines_transfers p. 48, 76; main_injector_1994/08_ch3.4-3.5_rf_extraction p. 313-315] |
| ISIS | not given | not given | 60 % of the long straights | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 575-576] |
| CSNS | not given | 9 cavities | not given | [tang_ring_design p. 5] |
| Eldred-Valishev RCS concept | 1 to 11 GeV, 600 m, 15 Hz (Table 3) | 1.2 to 2 MV | insertions of at least 6 m (four perpendicular-biased cavities each); two or three insertions for injection, extraction, collimation, damping, "the rest for RF" | [eldred_valishev_rcs p. 15, 17-18] |
| 2022 Fermilab RCS | 2 to 8 GeV, 570 m, 20 Hz | 1.2 MV, 20 cavities × 60 kV × 2.5 m = 50 m of cavity | dispersion-free straights of about 20 m per superperiod (one 10 to 12 m insertion plus two 5.3 m straights) in 3 of the 8 superperiods (about 60 m, 10.5 % of C), up to 8 parallel-biased or 16 perpendicular-biased cavities per 20 m; the other superperiods hold injection, extraction, collimation; 30 Hz (32 cavities) and 12 GeV (35) fit in the same lattice | [syphers_eldred_rcs_design p. 36-38, 40] |
| Chou RCS | 2 to 8 GeV, 505.294 m | not given | 24 long free spaces of 7.55 m (some in three 42.108 m zero-dispersion straights) for RF, injection, extraction, collimation | [chou_rcs p. 1-2] |
| Padidar optimization | not given | not given | RF insert 3 to 3.75 m per half cell (RF straight 6 to 7.5 m, dispersion-free) | [padidar_lattice_optimization p. 8-9] |

Layout rules from the sources:
- RF in zero-dispersion straights to avoid synchro-betatron coupling [protondriver2_2002/01_ch01-03_layout_optics p. 12, 23; nagaitsev_lebdev_rcs p. 3; padidar_lattice_optimization p. 9]; the present Booster's cavities sit in dispersive regions, listed by PD2 as a defect [protondriver2_2002/01_ch01-03_layout_optics p. 12].
- Uninterrupted straights for RF [tang_ring_design p. 5]; no room for correctors in cells with RF, so orbit and slope must be small at the boundaries of RF regions [protondriver2_2002/01_ch01-03_layout_optics p. 35].
- Reserve space for second-harmonic cavities [tang_ring_design p. 4].
- PD2 magnet spacing used with the cavity drifts: at least 47 cm between the quadrupoles of a doublet, 85 cm between a quadrupole and a dipole [protondriver2_2002/01_ch01-03_layout_optics p. 24] (see `vacuum_chambers_and_component_spacing.md`).
- With a ceramic beam pipe the ramp rate is limited only by the RF voltage that fits in the straights [eldred_valishev_rcs p. 13]. The 2022 Fermilab RCS report: eddy-current heating stays below 15 °C up to 30 Hz with a metal-coated ceramic pipe; above 30 Hz higher-gradient RF and a striped ceramic pipe are needed [syphers_eldred_rcs_design p. 38, 40-41].
- 2022 Fermilab RCS: all RF, injection, extraction (kicker and septum) and collimation sit in the dispersion-free straights between achromatic arcs, bounded by triplets; RF takes whole superperiods [syphers_eldred_rcs_design p. 35-38].
- Main Injector: dispersion-free RF straights are listed as a design benefit; all RF in one long straight built by omitting dipoles at the regular quadrupole spacing, which "gives flexible cavity spacing and free space for diagnostics"; cavities at multiples of λ/2; sector valves around the cavity groups [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 18; main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303; main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 248].

Note (not in source): packing density from the MI. In a 17.29 m half-cell with a 2.13 m quadrupole, 15.16 m of free length holds 5 cavities of 1.81 m on a 2.8225 m pitch (about 1.0 m between cavity bodies), i.e. about 3.0 m of straight per cavity. With Booster-type 2.35 m ferrite cavities the same rule (cavity plus about 0.5 to 1.0 m) gives about 2.9 to 3.4 m per cavity, in line with the 1973 Booster packing of 3.0 m per cavity. MI-type gradient would put 1.2 MV in 5 cavities and about 15 m, but MI-type cavities cannot sweep 44.7 to 52.8 MHz, so the tuning range, not the gradient, sets the RF length for the Booster.

### Cavity count and length for 474.2 m, 0.8 to 8 GeV, 20 Hz

Note (not in source): N = ceil(V_total / V_cavity) (for the Booster ferrite at 1.2 MV, N = 22 by construction, since 54.5 kV = 1.2 MV / 22); "cavity length" = N × length per cavity; "straight occupied" uses the packing found in the sources: Booster 1973, 2 cavities per 6 m straight (3.0 m each); PD2, 3 cavities of 2.35 m in a drift of ≥ 7.05 m (no gaps beyond flanges); Eldred-Valishev, 4 perpendicular-biased cavities per 6 m insertion (1.5 m each). The MA rows use the J-PARC gradient only; no source shows an MA cavity at 44.7 to 52.8 MHz, so these rows are a length scaling, not a design. No spares are included; add 12.5 % (2 of 16, Nagaitsev-Lebedev rule) for operation with cavities off.

V_total = 1.2 MV (PIP-II value; PD2 sine-ramp φs = 38° gives the same, since 0.93 MV × 466.6/361.4 = 1.20 MV):

| technology (per cavity) | N | cavity length (m) | straight occupied (m) |
|---|---|---|---|
| Booster ferrite, 54.5 kV, 2.35 m | 22 | 51.7 | 8 drifts of ≥ 7.05 m (PD2 packing, ≥ 56.4 m) or 11 straights of 6 m (66 m, 1973 packing) |
| upgraded ferrite, 60 kV, 2.25 to 2.35 m | 20 | 45.0 to 47.0 | 7 drifts of ≥ 7.05 m (≥ 49.4 m) |
| PIP-II upgraded Booster cavity, 60 kV, 2.5 m (2022 RCS report) | 20 | 50.0 | 2.5 dispersion-free straights of 20 m (2022 RCS packing, 8 per 20 m), i.e. at least 50 m plus clearances |
| ferrite at PD2 target 66 kV, 2.35 m | 19 | 44.7 | 7 drifts of ≥ 7.05 m |
| perpendicular-biased, about 60 kV, 1.5 m slot | 20 | about 23 to 30 | 5 insertions of 6 m (30 m) |
| MA at J-PARC RCS gradient, 45 kV, 1.966 m | 27 | 53.1 | not given |
| MA at 50 kV/m (FINEMET prototypes) | | 24 (active length only) | not given |
| Nagaitsev-Lebedev type, 100 kV | 12 | not given | not given |

Other totals (Booster ferrite 54.5 kV / 2.35 m; perpendicular-biased 60 kV / 1.5 m slot; MA 45 kV / 1.966 m):

| V_total | basis | Booster ferrite N, length | perpendicular-biased N, straight | MA N, length |
|---|---|---|---|---|
| 1.04 MV | φs = 45°, no margin | 20, 47.0 m | 18, 5 insertions (30 m) | 24, 47.2 m |
| 1.2 MV | PIP-II | 22, 51.7 m | 20, 30 m | 27, 53.1 m |
| 1.27 MV | J-PARC ratio 1.72 × 738 kV | 24, 56.4 m | 22, 6 insertions (36 m) | 29, 57.0 m |
| 1.37 MV | 1.2 MV with 12.5 % spares | 26, 61.1 m | 23, 6 insertions (36 m) | 31, 60.9 m |
| 1.5 MV | φs = 30° | 28, 65.8 m | 25, 7 insertions (42 m) | 34, 66.8 m |
| 1.92 MV | 30 Hz with the 2022 RCS ratio 1.74 × 1107 keV | 36, 84.6 m | 32, 8 insertions (48 m) | 43, 84.5 m |
| 2.0 MV | Eldred-Valishev upper bound with beam loading | 37, 87.0 m | 34, 9 insertions (54 m) | 45, 88.5 m |
| 0.874 MV | dual-harmonic ramp (537.8 keV), φs = 38° | 17, 40.0 m | 15, 4 insertions (24 m) | 20, 39.3 m |

Second-harmonic RF, if used, adds to these numbers (J-PARC: about half the fundamental voltage; Nagaitsev-Lebedev: 0.7 MV in 10 extra cavities).

## Consequences for the Booster replacement

Requirement 1 (C = 474.2 m): C enters the energy gain per turn linearly (ΔE_turn = C ṗ); for 0.8 to 8 GeV at 20 Hz this is 738 keV/turn peak. h = 84 keeps bucket-to-bucket transfer into the MI (588 = 7 × 84) and the existing 53 MHz cavity technology [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]. The extraction frequency must be the MI injection frequency, 52.81 MHz at 8 GeV, with the Booster phase locked to the MI [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 311]; the bucket delivered must fit the MI's ≥ 0.2 eV s injection bucket [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]. The 2022 RCS, at 570 m, had to use h = 101, which is not an integer fraction of 588 [syphers_eldred_rcs_design p. 33, 41]; keeping C = 474.2 m preserves the exact 1/7 relation.

Requirement 2 (dipole < 1.4 T): no direct effect on the RF voltage (ρ cancels in C ρ Ḃ). It sets ρ ≥ 21.2 m and hence the 20 Hz peak dB/dt ≥ about 73 T/s for a pure sine (Note above); the dual-harmonic ramp lowers the rising slope to 0.73 of that but raises the reset slope (`magnets_rapid_cycling.md`). For comparison, the 2022 Fermilab RCS (1.0 T, 2 to 8 GeV) has 43 T/s at 20 Hz and 65 T/s at 30 Hz [syphers_eldred_rcs_design p. 37, 40]. Note (not in source): a lower peak field means longer dipoles and less straight-section length for RF; the RF needs about 50 to 66 m of dispersion-free straight (requirement 7), and the bends take 2πρ = 133 m at 1.4 T or 186 m at 1.0 T, leaving 341 m or 288 m of the 474.2 m for the RF straights, injection, extraction, quadrupoles, sextupoles, correctors and gaps.

Requirement 3 (stable Twiss): the RF straights must come out of the MAD-X solution with D_x = D_x' = 0 (synchro-betatron coupling, above); check D_x in the cavity drifts, not only at the straight centre. The bucket area uses the α_c printed by MAD-X (η = α_c − 1/γ² in this page's sign convention); with α_c = 3.0×10⁻³ (2022 RCS example) the buckets are those given in the Bucket area section. The RF straights need no correctors (PD2: no room), so the orbit must be controlled from the straight ends [protondriver2_2002/01_ch01-03_layout_optics p. 35].

Requirement 4 (component spacing): cavities need flange-to-flange lengths of 2.35 m (Booster ferrite, BAR and PD2) or 2.5 m (PIP-II upgraded 60 kV cavity, 2022 RCS report [syphers_eldred_rcs_design p. 37-38]), or about 1.2 to 1.5 m (perpendicular-biased), plus magnet-end and bellows clearances (PD2: 47 cm in doublets, 85 cm quadrupole to dipole) [protondriver2_2002/01_ch01-03_layout_optics p. 24]. The 2022 RCS count of 8 cavities of 2.5 m per 20 m of straight leaves no clearance; do not copy that packing without adding gaps.

Requirement 5 (0.8 to 8 GeV): f_rf sweeps 44.705 to 52.812 MHz (+18.1 %) at h = 84, peak df/dt about 1.1 GHz/s at 20 Hz; the cavities must tune over this range (Booster ferrite cavities do; MI cavities, 300 kHz range, do not [main_injector_1994/09_ch3.6_instrumentation p. 347]). Ferrite-tuner voltage limits can be lowest at one end of the tuning range (MI: 150 kV at injection against 240 kV at higher frequency [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]); check the cavity voltage available at 44.7 MHz, where the injection and early-ramp voltage is needed. At 0.8 GeV the slip factor is large (|η| ≈ 0.29 for γt = 13.82), so the injection bucket for 200 kV is about 0.07 eV s; plan a capture voltage of a few hundred kV and a high voltage early in the ramp, as in J-PARC (V peaks before V sin φs).

Requirement 6 (no transition): the RF program has no phase jump; φs stays between 0 and about 45° through the cycle (the 1973 Booster jumps from about 71° to 111° at transition) [booster_1973/02_p054-097 p. 88]. In the present Booster transition (17 ms, 4.2 GeV) brings B_f (peak/average) to about 15, a voltage step in the RF program, threshold losses up to 7 % at 7×10¹² attributed to longitudinal beam loading and chamber impedance, and hand-tuned RF curves [eldred_shiltsev_sc p. 2, 4, 7]; the 2022 RCS avoids it with α_c = 3.0×10⁻³ (γt ≈ 18.3) [syphers_eldred_rcs_design p. 36-37]. The MI handbook lists what transition costs on the RF side: f_s goes to zero, the bucket area diverges, Δp/p grows to about ±0.8 %, a phase jump and possibly feedback are needed, and more RF voltage cannot cure the space-charge mismatch [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303-304, 312; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89]. If the lattice uses an imaginary or very high γt, |η| stays larger at high energy than for the present Booster, which lowers the bucket area at given V and raises the synchrotron frequency; recompute A_b with the lattice's α_c.

Requirement 7 (RF real estate for ≥ 20 Hz): the lattice must give, in zero-dispersion straights, at least:
- about 52 m of cavity length (56 to 66 m of straight with packing) for 22 present-type ferrite cavities at 1.2 MV, or about 61 m for 26 cavities with 12.5 % spares; PD2 reserved at least 49.35 m for 15 Hz in a ring of the same circumference [protondriver2_2002/01_ch01-03_layout_optics p. 24];
- the 2022 Fermilab RCS, whose C Δp is within 1.2 % of this ring's, uses 1.2 MV from 20 cavities of 60 kV and 2.5 m, i.e. 50 m of cavity, in the dispersion-free straights of 3 superperiods (about 60 m) [syphers_eldred_rcs_design p. 37-38]: an independent confirmation of the 1.2 MV, 20 to 22 cavity, 50 to 66 m answer;
- about 30 to 36 m of straight if perpendicular-biased cavities (four per 6 m) are used [eldred_valishev_rcs p. 18];
- more if beam loading at high intensity pushes V toward 2 MV (87 m with Booster cavities, 54 m with perpendicular-biased) [eldred_valishev_rcs p. 17], or if second-harmonic RF is added;
- for each 5 Hz above 20 Hz, about 25 % more voltage and length (ΔE_turn ∝ f_rep); the 2022 RCS gives 1.9 MV and 32 cavities for 30 Hz (Note: about 1.92 MV and 32 cavities of 60 kV for this ring), and requires perpendicular-biased cavities and a striped ceramic pipe above 30 Hz [syphers_eldred_rcs_design p. 40-41];
- the dual-harmonic magnet ramp reduces the requirement by about 27 % (0.87 MV at 38°, 17 Booster cavities, about 40 m), at the cost of an unproven power supply [tang_ring_design p. 16].
The same straights must also hold injection (requirement 8), extraction and collimation; PD2 shares two 75.44 m straights between all of them. For scale, the MI needs 69.2 m of straight for 4 MV at 240 GeV/s in a 3319 m ring (2.1 % of C), while the 474.2 m ring needs about 52 to 66 m for 1.2 MV (11 to 14 % of C), because it needs about twice the MI voltage per metre of circumference (466.6 against 240 GeV/c per s) with cavities of about one fifth the gradient (Note, from [main_injector_1994/12_appendix_lattice_files p. 528-529; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 13]). The MI also shows that cavities can sit at β up to about 48 m in a dispersion-free straight [main_injector_1994/12_appendix_lattice_files p. 507].

Requirement 8 (injection straight ≥ 8 m): RF and injection compete for straight length; keep the injection straight separate from the RF cells or count it out of the RF budget. The 2022 RCS gives RF 3 of its 8 superperiods and the rest to injection (a 10 to 12 m insertion, 17 m for direct foil injection at 2 GeV), extraction and collimation [syphers_eldred_rcs_design p. 34-38].

Requirement 9 (10 ft tunnel): the present cavity plus PA stands about 1.3 m high (read from figure) [bar_rf_booster_tunnel p. 6]; J-PARC amplifiers are 1.4 × 1.4 × 2.4 m [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606]. The MI mounts its 200 kW PA on top of each cavity and widened its RF enclosure to 15 ft × 9 ft for about 460 ft (9 ft from the inner wall to the cavity axis, 6 ft to the outer wall, as printed) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 307; main_injector_1994/11_ch4_civil_enclosure_drawings p. 452, 560]; the 10 ft Booster tunnel has no such widened region. Aisle space next to cavities is covered in `booster_tunnel_and_footprint.md`.

Requirement 10 (minimize peak beta): cavities with small bore (2.25 in) limit the beta allowed in RF straights; larger-bore designs (3.25 in new Booster type, 5 in PD2, up to 8.255 cm) remove this limit [bar_rf_booster_tunnel p. 5-6; protondriver2_2002/01_ch01-03_layout_optics p. 12-13; eldred_valishev_rcs p. 18]. Moderate beta in RF straights also limits transverse coupled effects (`instabilities_and_impedance.md`). The 2022 RCS keeps β ≤ 19 m everywhere, including the RF straights, in a 570 m ring with a 7.0 cm pipe [syphers_eldred_rcs_design p. 37]; the MI shows cavities can sit at β up to about 48 m [main_injector_1994/12_appendix_lattice_files p. 507].

Requirement 11 (magnet cross-section and FEA through the ramp): the RF frequency program must follow the field actually produced through the ramp, including any lag or distortion that the FEA shows (eddy currents, saturation near 1.4 T). In the MI the frequency program is computed from the bend-bus current program [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 311-312]; in J-PARC a 300 Hz step in the 1.4 MHz program at 5 ms moves the orbit by 2.5 mm [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587]. Note (not in source): from f_rev = βc/L with ΔL/L = α_c δ and Δβ/β = δ/γ², Δf/f = (1/γ² − α_c) δ = −η δ. A relative error ε between field and frequency puts the beam at δ ≈ ε/|η| and x = D δ: at 0.8 GeV (|η| = 0.288) ε = 10⁻⁴ gives δ = 3.5×10⁻⁴; at 8 GeV with γt = 18.3 (|η| = 0.0080) the same ε gives δ = 1.2 %, beyond the J-PARC ±1 % momentum limit. Field tracking between dipoles, and between field and RF program, at the 10⁻⁵ level near extraction is therefore needed unless a radial loop corrects it; the sources do not state a tolerance. The FEA should also give B(t) for the dual-harmonic option if it is considered (rising slope 0.73 of the sine, reset slope 1.21 times, above).

Requirement 12 (2D and 3D mockup): include the RF cavities and their power amplifiers in the layout and tunnel model. Sizes from the sources: Booster cavity 2.35 m (2.5 m in the 2022 report) flange to flange, cavity plus PA on top about 1.3 m high (read from figure) [bar_rf_booster_tunnel p. 6; syphers_eldred_rcs_design p. 37-38]; perpendicular-biased about half the length; J-PARC cavity envelope 2.0 × 1.2 × 1.8 m and amplifier 1.4 × 1.4 × 2.4 m [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606]; MI PA on top of the cavity, tuners below, viewed from the aisle [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 307]. Count 20 to 26 cavities (1.2 MV with 0 to 12.5 % spares) in the 20 Hz model.

Requirement 13 (8×10¹² at 0.8 GeV, emittance, space charge, tracking): the RF enters in four ways.
- Bunching factor: ΔQ_SC ∝ N B_f / (ε β γ²) with B_f = peak/average current [eldred_shiltsev_sc p. 9]. In the present Booster B_f rises from about 2.7 during capture and the tune shift peaks about 1 ms after injection [eldred_shiltsev_sc p. 7, 9]; the capture and early-ramp RF program, not only the injected beam, sets the peak tune spread. Second- or third-harmonic RF that halves B_f is worth 1.68 times in loss-limited intensity [eldred_shiltsev_sc p. 11] (J-PARC: 0.8 V cos φs second harmonic for 6 ms [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 160-163]). Reserve space for it if the space-charge budget needs it.
- Longitudinal emittance: the Booster delivers about 0.06 to 0.08 eV s and PIP-II slip-stacking needs 97 % within 0.10 eV s [eldred_shiltsev_sc p. 2; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]. Note (not in source): at 0.8 GeV a stationary bucket at h = 84 is 0.051, 0.072, 0.102 eV s at 100, 200, 400 kV, so a 0.08 eV s beam needs about 250 kV at injection.
- Momentum spread for the tracking and the aperture: Note (not in source): stationary bucket half-heights at 0.8 GeV are Δp/p = ±0.15 % (100 kV), ±0.21 % (200 kV), ±0.29 % (400 kV); use the bucket height as the δ range of the single-particle tracking with synchrotron motion and for D δ in the aperture budget (J-PARC: ±1 % for the dynamic aperture [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156]).
- Beam power and loading: Note (not in source): 8×10¹² at 20 Hz needs 0.588 MW peak beam power, 26.7 kW per cavity for 22 cavities, about equal to the wall loss of a Booster cavity, so beam-loading compensation is needed as in PIP-II [bar_rf_booster_tunnel p. 16].
The 20 Hz repetition rate itself lowers the loss-limited intensity by (15/20)^(1/4) = 0.93 at a fixed loss power [eldred_shiltsev_sc p. 11].

Requirement 14 (injection, D_x' = 0, chicane, painting, BTL matching): keep the injection straight out of the RF straights. The linac bunches (162.5 MHz) are not harmonic to 44.7 MHz; PIP-II chops up to 60 % of them to inject only into the bucket, and the 2022 report says an RCS needs the same [syphers_eldred_rcs_design p. 20-22]. The 3-bucket extraction gap is made at injection (present Booster: laser notcher on the linac beam; clearing 150 turns later costs 1.4 % [eldred_shiltsev_sc p. 4]); a chopped gap avoids that loss. Note (not in source): 8×10¹² at 2 mA is a 0.64 ms, 341-turn injection, during which the momentum on a 20 Hz sine changes by 0.21 % if centred on the field minimum (0.82 % if ending there), so the RF frequency program and the bucket position during injection (and longitudinal painting, if used) must follow the field. PIP-II injects into a non-zero RF voltage (about 300 turns) [pip2_cdr/01_ch1-2.1_goals_linac p. 7]; the present Booster injects at near-zero voltage and captures adiabatically in 300 µs [eldred_shiltsev_sc p. 2].

Requirement 15 (sextupoles, chromaticity zero, third-order resonances): the RF straights are dispersion-free, so they cannot hold chromatic sextupoles; sextupoles go in the dispersive arcs, which competes with RF for length only through the total ring budget. The chromatic tune spread to be controlled is ξ δ with δ up to the bucket half-height (±0.15 to ±0.3 % at injection, Note above). The present Booster runs at injection chromaticities of −4/−16, and a lower limit on |Q'| exists for coherent stability [eldred_shiltsev_sc p. 5]; full treatment in `lattice_design_principles.md` and `instabilities_and_impedance.md`.

Requirement 16 (extraction kicker and septum): the RF must leave a kicker gap: 3 of 84 buckets for a 70 ns rise in the present Booster (Note: 56.8 ns of empty buckets at 52.812 MHz) [eldred_shiltsev_sc p. 4; nagaitsev_lebdev_rcs p. 13]. The momentum spread at extraction sets D δ at the septum if dispersion is not zero there; the 2022 RCS puts kicker and septum in dispersion-free straights between arcs [syphers_eldred_rcs_design p. 36]. For slip-stacking the present Booster rotates the bunch before extraction (voltage modulated at 2 f_s, then 650 kV to 130 kV snap rotation) to reduce Δp/p [eldred_shiltsev_sc p. 2-3]; this needs RF voltage headroom near the end of the cycle. The extraction RF is phase-locked to the MI at 52.81 MHz [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 311]. Note (not in source): near 8 GeV f_s with 200 kV is 0.8 to 1.0 kHz (γt 13.82 to 18.3), so a 2 f_s modulation is at about 2 kHz.

## Open points and gaps in the references

- No source gives a full RF program (V(t), φs(t), bucket area) for a transition-free 0.8 to 8 GeV, 20 Hz ring of 474.2 m. The PIP-II Booster program is for the present lattice (γt = 5.45, transition crossed); PD2 is for 0.6 GeV at 15 Hz. The tables on this page are scalings.
- No source gives the spacing between cavities directly. Packings used here: 2 per 6 m straight (1973 Booster), 3 per ≥ 7.05 m drift (PD2), 4 per 6 m insertion (Eldred-Valishev), 1 to 3 between magnets (J-PARC).
- No source shows a magnetic-alloy cavity at 44 to 53 MHz; MA numbers here are length scalings only.
- Voltage per perpendicular-biased 53 MHz cavity is given only as "similar to" the Booster cavity (Eldred-Valishev); the Recycler 53 MHz cavity voltage and tuning range are not given; whether it covers 44.7 MHz is not stated.
- Nagaitsev-Lebedev give no cavity lengths. PD2 Section 5.1 gives no cavity length (2.35 m comes from the PD2 layout chapter).
- Conflicts in Booster cavity length: 2.4 m (1973 Table H-I), 2.36 m (1973 drawing, 7 ft 9 in), 2.35 m (BAR drawing 92.70 in; PD2), 2.25 m (Eldred-Valishev), 2.5 m flange to flange (2022 RCS report, PIP-II upgraded cavity) [syphers_eldred_rcs_design p. 37-38].
- Conflicts in Booster cavity voltage: 54 kV (1973), 50 kV effective (PD2 design), 55 kV (PD2 Appendix 2, present), > 50 kV and 54.5 kV average (BAR), 60 kV (Eldred-Valishev; 2022 RCS report for the PIP-II upgraded cavity), 42 to 44 kV V₀ (PIP-II figure), 55 to 65 kV for the 5 in prototype (PD2).
- Present Booster maximum ring voltage: 0.86 MV (Rookie Book), 1.1 MV (2019, [eldred_shiltsev_sc p. 2]), 1.2 MV (BAR, PIP-II); different dates and cavity counts.
- 2022 Fermilab RCS report: maximum acceleration rate 380 GeV/s (Table VI) against 381 GeV/s (Table VII) (π f Δp = 383.6 GeV/c per s by arithmetic); cavity count 20 in the tables, 20 to 22 in the text; "the other three superperiods" in a ring of eight; the 8-cavities-per-20-m packing leaves no clearance; no beam-loading, bucket-area or φs program is given, and the RF program is only implied by the sinusoidal ramp; the report is for 2 GeV injection and 570 m, so its 4.9 % frequency sweep and 248 MHz/s slew do not cover the 0.8 GeV case [syphers_eldred_rcs_design p. 38, 40].
- The 2019 Booster parameter table prints β_i = 0.701 at 400 MeV (0.713 by arithmetic) [eldred_shiltsev_sc p. 2].
- Bunching factor is defined as peak/average (Eldred-Shiltsev) or average/peak (J-PARC); the two are inverses.
- Conflicts in Booster cavity count: 16 (1973), 17 (Rookie Book), 18 (Rookie Book history), 22 (BAR, PIP-II); PD2 20 to 22.
- Conflicting shunt impedances for the same Booster cavity: 50 kΩ (BAR), 33.8 kΩ at 46 MHz (PD2), 63 to 160 kΩ (PIP-II figure); the definitions (gap vs. cavity, circuit vs. accelerator convention) are not stated.
- J-PARC RCS cavity length 1.966 m (Table 3.4.1.2), 2.0 m (Table 4.2.1), "500 mm" (Sec. 4.2.2 text); voltage per cavity 45, 43 or 42 kV; second-harmonic voltage 225 or 210 kV; φs 44° or 43°; peak RF power 6.2 or 6.0 MW; R/Q 7 kΩ or 5.5 kΩ (ring) in two parameter-table sets of the same report [jparc_tdr/13_ch10b_parameter_list p. 756-757, 777-780]. The J-PARC Table 1.3 frequency 1.36 to 1.86 MHz belongs to an older design.
- PD2 Table 5.1.1 prints 52.52 MHz at 8 GeV (probably 52.81).
- 1973 Booster: Fig. H-2 shows about 0.76 MeV/turn and the text 810 kV/turn, against 614.5 keV for a pure 15 Hz sine from 0.2 GeV; not resolved.
- Dual-harmonic magnet ramp: PD2 and Wei propose it; Tang says it was never built. Only the PD2 phasing of the second harmonic is documented as an equation; PD2 Table 4.2 has two phasings whose exact form is not on the source pages.
- Robinson stability of the present Booster at PIP-II intensity: the BAR talk says "Stable" by a criterion (Tan, BD7879, Eq. 13) whose form is not given, while the PIP-II per-cavity powers put beam power above wall loss; the amplifier contribution to the real load is not given.
- PD2 MI chapter prints i_o = R_c/V_g (inverted); Nagaitsev-Lebedev Eq. 18 is probably misprinted; J-PARC's Robinson formula uses undefined subscripts.
- Sign convention of η in the alpha_c tutorial is inconsistent; Nagaitsev-Lebedev do not state theirs.
- Main Injector handbook: RF straight MI-60 is 136 m (p. 14) or 138 m (p. 18); the cavity overall length 71 1/4 has no printed unit (inches assumed, 1.81 m); cavity pitch 111.126 in = 2.8226 m (drawing) against 2.8225 m (lattice file); "1.0 eV s possible at injection" is below the 1.26 to 1.30 eV s stationary bucket computed here for 17 to 18 × 150 kV; the 720 Hz ripple frequency is called the sixth harmonic of the line frequency (it is the 12th of 60 Hz); the handbook gives no shunt impedance, R/Q or Q for the 53 MHz cavity (PD2 gives R/Q 120 Ω, Q 6500), and no split of the 112 kW per cavity into beam and cavity loss [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, 18; main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303, 305, 307; main_injector_1994/12_appendix_lattice_files p. 528-529].
- MI 1994 φs at 240 GeV/s with 4 MV is 41.6° by arithmetic, while PD2 Part B gives 34.5° at 240 GeV/s for the upgraded MI with 4.7 to 5.28 MV; the two refer to different voltages and are not in conflict.
- No source gives a tolerance on the field-to-frequency tracking through the ramp (requirement 11), a voltage-versus-frequency limit for the Booster cavity at 44.7 MHz, or the RF program for longitudinal painting during a 0.64 ms, 0.8 GeV injection.
- The references are silent on: RF power-amplifier and power-supply sizing for 20 Hz at 2.5×10¹³ (and at the 2022 RCS intensity of 35×10¹², 106 kW beam power per cavity); cooling and AC power for the RF; LLRF details beyond "6 to 7 loops" (Tang) and feedforward (J-PARC); the beam-loading limit with fast feedback for 53 MHz ferrite cavities at intensities above PIP-II.
