---
topic: extraction_and_downstream_requirements
scope: Extraction at 8 GeV and what the downstream machines need: kicker and septum parameters, phase advance and straight-section space for extraction, bunch structure and extraction gap, and the interface to the Recycler and Main Injector.
sources: [protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, protondriver2_2002/06_ch17-21_mi_magnets_systems, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, booster_1973/01_p001-053, booster_1973/03_p098-122, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/13_ch10b_parameter_list, nagaitsev_lebdev_rcs, eldred_valishev_rcs, tang_ring_design, wei_ring_design/01_p001-028, trbojevic_transition_design, chou_rcs, bar_rf_booster_tunnel, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/02_sec2.4_beamlines_transfers, main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, main_injector_1994/06_ch3.1c_magnets, main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies, main_injector_1994/08_ch3.4-3.5_rf_extraction, main_injector_1994/09_ch3.6_instrumentation, main_injector_1994/11_ch4_civil_enclosure_drawings, main_injector_1994/12_appendix_lattice_files, kapin_extraction, eldred_shiltsev_sc, syphers_eldred_rcs_design]
updated: 2026-12-10
---

# Extraction at 8 GeV and downstream requirements

## What this page covers

Single-turn fast extraction at 8 GeV from a 474.2 m ring, and the beam the Recycler and Main Injector (MI) need from it. Contents: kinematics at extraction (Section 1); kick arithmetic and displacement budget (2); every extraction system in the references with its kicker and septum data and the kicks scaled to 8 GeV (3); kicker technology, formulas, rise-time budget and field quality (4); septa (5); orbit bumps at the septum (6); straight-section length, phase advance and beta functions needed (7); the beam gap for the kicker rise (8); extraction losses (9); the downstream machines, the 1:7 circumference ratio and h = 84, PIP-II, PD2 and Main Injector handbook beam requirements, slip-stacking, the 8 GeV line and MI injection at MI-10, and the Syphers et al. path without the Recycler (10); longitudinal match (11); transverse match (12); the Twiss values and geometry a new ring must deliver into the existing 8 GeV line, and a step-by-step procedure to specify a kicker and septum scenario and check it against losses in the high-field lattice magnets, as a design checklist (13). Section 3.2 includes the 2019 state of the present Booster extraction (five kickers, septum BSE104, MAD-X loss study of Kapin); Section 7.4 treats the aperture of the lattice magnets between kicker and septum ("high-field losses"), which is the central check of requirement 16.

Kapin (2019 slides, `kapin_extraction`) is a MAD-X tracking study of the present Booster extraction at Long 3: it gives the kicked trajectory through the gradient magnets upstream of the septum, the losses on those magnets and on the septum versus septum position and magnet half-gap, and the aperture a new magnet must have there. Eldred-Shiltsev (`eldred_shiltsev_sc`, 2019 Booster beam studies) give the present kicker rise time, the notch, the extracted emittance versus intensity and the extraction-line monitor optics. Syphers et al. (`syphers_eldred_rcs_design`, 2022 upgrade path) describe an 8 GeV, 570 m, 20 Hz RCS that feeds the MI directly by boxcar stacking, with the Recycler retired, and state where its extraction elements go.

Main Injector Technical Design Handbook (MI TDH, sources `main_injector_1994/...`): the handbook mixes revisions. Chapter 1 is dated November 1995, most of Chapters 2 and 3 August 1994, section 2.4.1 (the 8 GeV line and Booster extraction) December 1996, Chapter 3.1A (permanent magnets of the 8 GeV line) February 1997, and the lattice-file appendix holds MAD printouts of May 1994 (8 GeV line) and September 1994 (ring). The 1994 design of the 8 GeV line assumed horizontal extraction from the Booster with electromagnets (B2, B3, EPB); the 1996-97 design, which was built, keeps the existing vertical extraction from Booster long straight L3 and uses permanent magnets in the arc. Every MI TDH statement on this page says which revision it comes from.

Neighbouring pages (full treatment there, short statements here):
- `existing_booster_rf_injection_extraction.md`: the present Booster extraction hardware in operation, long-straight contents, RF cycle and phase lock.
- `rf_acceleration_and_ramp.md`: RF voltage, harmonic number and frequency sweep, cavities, second harmonic, beam loading.
- `injection_straight_and_h_minus_injection.md`: injection straight and the linac chopper that makes the gap.
- `collimation_and_beam_loss.md`: loss limits, collimation, abort and dump.
- `space_charge_apertures_and_beam_parameters.md`: emittances, Laslett tune shift, aperture formulas.
- `reference_lattices.md`: the full lattices of PD2, Nagaitsev-Lebedev, J-PARC RCS and others in which the extraction systems sit.
- `lattice_design_principles.md`: phase advance choice, dispersion-free straights.
- `machine_parameter_survey.md`: general machine parameters.
- `vacuum_chambers_and_component_spacing.md`: flange and bellows space, ceramic chambers.
- `magnets_rapid_cycling.md`: magnet field limits.
- `booster_tunnel_and_footprint.md`: tunnel width and the transverse space taken by the extraction line.
- `requirements_checklist.md`: entry page with the ring kinematics.

## Conventions and notation

- Energies are kinetic unless stated. "8 GeV" means 8 GeV kinetic, $\gamma$ = 9.5263, $p$ = 8.8889 GeV/c, $B\rho$ = 29.650 T m. Proton mass 0.938272 GeV.
- $C$ circumference, $h$ RF harmonic number, $f_{rev}$ revolution frequency, $f_{RF} = h f_{rev}$, $f_{rep}$ ring repetition rate (Hz).
- Kick angle $\theta = BL/(B\rho)$, with $BL$ the integrated field (T m). "Scaled to 8 GeV" means the same $BL$ divided by 29.650 T m.
- $\beta_k$, $\beta_s$: beta function in the kick plane at kicker and septum; $\Delta\psi$ (or $\Delta\mu$) betatron phase advance from kicker to septum, in degrees unless stated.
- Transverse emittance: normalized 95 % in mm mrad unless stated. The sources write "pi mm mrad" or "mm mrad" for the same quantity (the pi is a label, not a factor). PD2 and Booster values are normalized; J-PARC values (81, 216, 324, 486 pi mm mrad) are unnormalized at 3 GeV; the 1973 Booster report does not say whether its emittances are normalized.
- Longitudinal emittance in eV s, with the particle fraction given (95 %, 97 %, 100 %).
- Planes: V = vertical, H = horizontal. A Lambertson septum bends in the plane perpendicular to the kick.
- MI TDH: all its emittances are 95 % normalized [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 7]; "8.9 GeV" in the MI TDH is the momentum 8.9 GeV/c = 8 GeV kinetic. The MI TDH writes the dispersion $D_x$ of the 8 GeV line negative at the Booster end (-1.841 m) because of the sign of its bend angles; the Booster 1973 report gives +1.841 m for the same point. On this page dispersion values are quoted with the sign printed in each source, and the sign convention is stated where it matters (Section 13).
- Twiss parameters: $\beta$ (m), $\alpha = -\beta'/2$ (dimensionless), $D$ dispersion (m), $D' = dD/ds$. Values from MAD printouts are at element exits (MAD 8).
- Emittance conversions: for a Gaussian beam the fraction inside $n\,\varepsilon_{rms}$ is $1-\exp(-n/2)$, so 95 % corresponds to $n \approx 6$ [kapin_extraction p. 9]; Eldred-Shiltsev print the present Booster as 2.0 pi um rms and 12 pi um for 95 % (normalized), the same factor 6 [eldred_shiltsev_sc p. 2]. Eldred-Shiltsev's extracted emittances are rms normalized (pi mm mrad); multiply by 6 to compare with the 95 % values used elsewhere on this page. Syphers et al. size apertures with $8\sigma$ [syphers_eldred_rcs_design p. 37].
- Kapin's notation [kapin_extraction p. 9-20]: $d_{sept}$ = distance from the bottom of the septum plate to the ring axis (mm); $\Delta_a(F)$, $\Delta_a(D)$ = increase of the vertical half-gap of the F or D gradient magnet over the present value (mm); "%-Septum (circulating)" = fraction of the circulating beam lost on the septum on the turn before the kick, "%-Septum (extracted)" = fraction of the kicked beam lost on the septum plate.
- "High-field losses" (requirement 16) is read on this page as beam loss in the main lattice magnets (dipoles, gradient magnets, quadrupoles) near the septum, where the kicked beam passes far off axis. This reading is mine; the sources call it scraping or loss on the F and D magnets [kapin_extraction p. 5, 8].
- Source citations `[slug p. N]` use PDF page numbers as given on the source pages. Lines starting "Note (not in source):" are my arithmetic.

## Short answers for the designer

1. Extraction is single-turn fast extraction: a fast kicker plus a septum (or Lambertson) [wei_ring_design/01_p001-028 p. 18-19]. All 8 GeV Fermilab designs kick vertically: the present Booster [booster_1973/03_p098-122 p. 117], PD2 [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104], Nagaitsev-Lebedev (vertical kick into a horizontal Lambertson) [nagaitsev_lebdev_rcs p. 22].
2. Phase advance kicker to septum: 90 deg is ideal [trbojevic_transition_design p. 2]; used: about 90 deg (1968 Booster design), 93 deg (Booster 1973), 102 deg (Booster, one period; also the 2019 MAD-X model) [kapin_extraction p. 7, 22], [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 65]. At 270 deg the displacement changes sign.
3. Displacement needed at the septum: 23-30 mm (Booster) [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 63, 65]; 19.8 mm (1.0 mrad) to 24.8 mm (1.26 mrad) in the 2019 MAD-X model of the present Booster, with the septum plate bottom 12 mm above the axis [kapin_extraction p. 9, 11, 13]; 24 mm (Nagaitsev-Lebedev) [nagaitsev_lebdev_rcs p. 24]. Budget: about 10 mm clearance of the circulating orbit below the septum + septum 2.3 mm (Cu + Fe) + half the extracted-beam aperture.
4. Kick needed: $\theta = \Delta y/(\sqrt{\beta_k\beta_s}\sin\Delta\psi)$ [wei_ring_design/01_p001-028 p. 18-19]. In the sources at 8 GeV: 1.1 mrad, 0.033 T m with $\sqrt{\beta_k\beta_s}$ about 21 m (Booster) to 4.4-4.5 mrad, 0.13 T m (PD2, Nagaitsev-Lebedev). Note (not in source): J-PARC RCS and SNS kicker systems would give 7.2 and 4.0 mrad at 8 GeV.
5. Kicker length: 4 x 1.118 m in one 6 m straight (Booster) [booster_1973/03_p098-122 p. 117]; in 2019 five kickers in L02, 5.23 urad/kV each, 48 kV nominal and 60 kV maximum PFN voltage, normally run at reduced voltage to give the 1.0 mrad of four [kapin_extraction p. 6]; 5 x 1 m magnets needing 6.0 m of insertion (PD2) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]; 2 x about 2.8 m (Nagaitsev-Lebedev) [nagaitsev_lebdev_rcs p. 23].
6. Septum: 44 mrad, 1.524 m, 8.8 kG max, pulsed 460 us (Booster) [booster_1973/03_p098-122 p. 118, 120]; 145.5 mrad, 4 m, 1.08 T, pulsed 250 us (PD2) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]; Lambertson 96 mrad, 2.85 m, about 1 T (Nagaitsev-Lebedev) [nagaitsev_lebdev_rcs p. 24]. Required field at 8 GeV: $B = 29.65\,\theta/L$.
7. Space: two drifts of about 6 m, one cell apart, are enough with Booster or PD2 hardware (Booster long straight 5.68 m flange to flange; PD2 6.0 m kicker and 6.4 m septum drifts) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178], [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104, 108]. Designs with many kicker modules and a Lambertson use 17-20 m (Nagaitsev-Lebedev, J-PARC RCS, SNS).
8. Put kicker and septum where beta in the kick plane is large: the present Booster has $\beta_y$ about 20-21 m at both [booster_1973/01_p001-053 p. 14]. All new designs place extraction in a dispersion-free straight (PD2, J-PARC, Nagaitsev-Lebedev, SNS).
9. Beam gap: 3 empty buckets in the 84-bucket train, made by the PIP-II linac MEBT chopper at injection [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64], [pip2_cdr/01_ch1-2.1_goals_linac p. 7], [nagaitsev_lebdev_rcs p. 13]. Note (not in source): 3 buckets = 56.8 ns at 8 GeV, so the kicker field rise must be below about 57 ns (about 67 ns if the time from the tail of the last bunch to the head of the next is counted, Section 8). Present TL kickers: 25-30 ns in 1973 and 1998 [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 63], about 70 ns in 2019, stated to require the 3-of-84 gap [eldred_shiltsev_sc p. 4]. In the present Booster a laser notcher on the 750 keV linac beam makes the gap and a notch-clearing kicker removes 1.4 +- 0.4 % of the beam about 150 turns after injection [eldred_shiltsev_sc p. 4].
10. With bunch spacing of 100 ns or less only transmission-line kickers work [jparc_tdr/10_sec3.3_mr_components p. 542-543]; the 474.2 m ring has 18.94 ns spacing at 8 GeV. Lumped or J-PARC-type kickers (200-300 ns rise) do not fit a 3-bucket gap.
11. Kicker flat-top: the full batch, 81 bunches = 1.534 us; pulse about 1.6 us (PD2 1.6 us [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]). The Booster Neutrino Beam expects 1.6 us single-turn pulses [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 222].
12. Circumference 474.2 m = $C_{MI}/7$ (MI 3319.419 m, h = 588 = 7 x 84) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159], [protondriver2_2002/01_ch01-03_layout_optics p. 11]. Ring harmonic h = 84 [booster_rookie_book/01_p001-046 p. 3].
13. RF at extraction 52.81 MHz, equal to the MI 52.813 MHz, for bucket-to-bucket transfer; phase lock to the MI in the final 2.5 ms of the cycle [booster_rookie_book/01_p001-046 p. 26, 34]. RF at 0.8 GeV injection 44.7 MHz [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
14. Intensity: at least 6.5e12 extracted per pulse at 20 Hz (PIP-II); 12 batches slip-stacked into the Recycler give 7.7e13 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52], [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]. PD2 designed for 2.5e13 per pulse at 15 Hz [protondriver2_2002/01_ch01-03_layout_optics p. 17].
15. Bunch structure: h = 84, 81 bunches plus a 3-bucket gap (PIP-II: 81 bunches per batch, 8.2e10 per bunch in the Recycler) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88].
16. Longitudinal: 97 % of particles within 0.10 eV s; bunch length 8.2 ns (97 %, full), energy spread 12.2 MeV (97 %, full) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. This comes from the 0.10 eV s loss-free contour (+-4.2 ns, +-8.0 MeV) of the 140 kV Recycler slip-stacking bucket at 1680 Hz [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84].
17. Slip-stacking frequency separation $\Delta f = h f_{rep}$ = 84 $f_{rep}$ for this ring [eldred_valishev_rcs p. 8]: 1680 Hz at 20 Hz; it should stay within 1680 Hz [eldred_valishev_rcs p. 9]. Above 20 Hz not every pulse can be slip-stacked.
18. Transverse: deliver at most 16 mm mrad (95 %, normalized) (PIP-II Booster) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; the MI/Recycler requirement is 20 mm mrad [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; MI acceptance at least 40 mm mrad, and it accepts Booster beam up to about 18 mm mrad [eldred_valishev_rcs p. 14]. PD2's 40 mm mrad was judged too large for the MI [eldred_valishev_rcs p. 7].
19. Extraction energy is fixed at 8 GeV by the Recycler (permanent-magnet ring) [nagaitsev_lebdev_rcs p. 23]; MI injection momentum 8.889 GeV/c [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 207, 208].
20. Losses: about 1e-4 extraction loss is achievable (ISIS) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 92]; use several kicker modules so that one misfire is tolerable (SNS 14, J-PARC 8-10) [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462], [tang_ring_design p. 15].
21. DC bumps at the septum scale as 1/p: Note (not in source): a factor 6.07 between 0.8 and 8 GeV, so a DC bump sized for 8 GeV is six times larger at injection; the Booster uses a DC dogleg plus a ramped three-bump [booster_rookie_book/02_p047-086 p. 68].
22. Longitudinal transfer to the MI: about 90 kV in the ring makes a 0.8 eV s bucket matched to about 1 MV in the MI [protondriver2_2002/02_ch04_beam_dynamics p. 53]; the present Booster matches into Recycler buckets by bunch rotation [eldred_valishev_rcs p. 18].
23. A 474 m, 8 GeV ring with more intensity than PIP-II raises the MI space-charge tune shift: 0.20 at 6+6 batches for 2.4 MW, against about 0.063 for PIP-II [eldred_valishev_rcs p. 10-11].
24. The MI TDH states the 1:7 relation directly: MI circumference 3319.419 m, "seven times the Booster", h = 588 at 53 MHz, RF 52.8 MHz at injection and 53.1 MHz at extraction; six Booster batches fill the MI (0.4 s at 15 Hz) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 9, 11]. MI design: 498 bunches of 6e10 (Note: 498 = 6 x 83).
25. Extraction plane and place (1996 revision, as built): vertical, from Booster long straight L3, pulsed septum bending up 2.77 deg (48.3 mrad), then a 5 ft EPB dipole (VBC1) levelling the beam 0.50 m above Booster elevation. Horizontal extraction with a Lambertson was rejected in early 1995 because its leakage field into the field-free region would degrade the circulating Booster beam at injection, "possibly even prohibiting circulation" [main_injector_1994/02_sec2.4_beamlines_transfers p. 50]. For comparison, the MI Lambertson design leaks 10 G and 300 G/m into its field-free region [main_injector_1994/06_ch3.1c_magnets p. 220].
26. Twiss at the Booster end of the 8 GeV line (the only printed set, MAD run of 13 May 1994, 1994 line geometry): $\beta_x$ = 6.270 m, $\alpha_x$ = 0.174, $D_x$ = -1.841 m, $D_x'$ = 0.087, $\beta_y$ = 20.060 m, $\alpha_y$ = 0.050, $D_y$ = $D_y'$ = 0 [main_injector_1994/12_appendix_lattice_files p. 535]. These are the present Booster lattice functions in the long straight (1973: $\beta_x$ 6.12 m min, $\beta_y$ 20.46 m max, D 1.841 m [booster_1973/01_p001-053 p. 14]). The 1996 text says ten individually powered SQ quadrupoles "match Booster lattice functions to the standard FODO values" but prints no new Twiss table [main_injector_1994/02_sec2.4_beamlines_transfers p. 51]. Full checklist in Section 13.
27. 8 GeV line design beam: normalized emittance 40 pi mm mrad (95 %), $\Delta p/p$ = 0.2 %; largest beam in the Booster matching section, $\beta$ about 68 m, +-17 mm; the four EPB dipoles near the Booster are the aperture bottleneck (95 % full width about 1.0 to 1.25 in against a 1.40 in interior pipe) [main_injector_1994/02_sec2.4_beamlines_transfers p. 51, 54].
28. MI injection at MI-10 (69 m straight): horizontal Lambertson (recycled A0, 35 mrad) at a vertically rotated quad 17 m upstream of the straight centre, plus three vertical kicker modules 90 deg downstream giving 1.03 mrad (sec. 2.4) or 1.05 mrad (Ch. 3.5) [main_injector_1994/02_sec2.4_beamlines_transfers p. 59], [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316].
29. MI injection kicker specification: field rise < 50 ns (1-99 %), fall < 150 ns (99-5 %), flat-top 1.6 us, flatness +-1 %, 0.309 kG m, 25 Ohm, 3 magnets, 15 Hz [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316-317]. Note (not in source): 50 ns fits inside a 3-bucket gap (3 x 18.94 ns = 56.8 ns), and 1.6 us is one 474.2 m revolution at 8 GeV (1.5905 us); this is the downstream origin of the 3-bucket gap and the 1.6 us batch length.
30. Longitudinal beam the MI accepts: bucket area at injection at least 0.2 eV s to accept Booster beam, 0.5 eV s used, 1.0 eV s possible; $\Delta p/p$ +-0.2 % (95 % half width) at injection [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]; MI longitudinal admittance > 0.5 eV s [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]. The MI wanted larger, not smaller, Booster bunches: 1994 Booster bunches were about 0.06 eV s and had to be blown up to about 0.2 eV s before MI transition [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114].
31. Transverse beam the MI accepts: admittance > 40 pi mm mrad (95 %, normalized, both planes) at 8.9 GeV/c [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 9]; transfer dilution budget 1 pi (lattice errors) + 2 pi (operational) mm mrad for 20 pi beams [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114].
32. Geometry of the existing connection: the 8 GeV line starts at site coordinates X = 99511.389 ft, Y = 99309.842 ft, beam elevation 726.552 ft (726.582 ft on drawing AS-1), 4.05 ft (1.235 m) above the Booster enclosure floor at 722 ft 6 in; the new enclosure there is 11 ft x 8 ft with its floor 2 ft below the Booster floor [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, 562, 569]. A ring that does not deliver beam into this channel must rebuild the first part of the line.
33. High-field losses happen upstream of the septum, not at it. With a kicker-to-septum phase advance near 90-100 deg the kicked beam reaches most of its displacement in the last lattice magnets before the septum: in the present Booster the kicked orbit is about 9-17 mm off axis in the F magnet and about 14-25 mm in the D magnet just upstream of the septum, against half-gaps of 20.8 mm (F) and 28.6 mm (D) [kapin_extraction p. 8, 11, 13]. MAD-X tracking (16 mm mrad, 95 %, normalized, 10,000 particles) gives losses of the kicked beam of 8.06 % on that F magnet and 2.90 % on that D magnet at nominal kick, against 0.6 % allowed at extraction by the 525 W limit [kapin_extraction p. 14], [eldred_shiltsev_sc p. 3]. Measured: about 1 % on the BLM at the D magnet exit [kapin_extraction p. 6].
34. Aperture rule from that study: to remove losses on the magnets upstream of the septum, both the F and D half-gaps must grow by at least 5 mm (D: 5-6 mm); enlarging only one moves the loss to the other [kapin_extraction p. 15, 19, 20]. Note (not in source): this equals the kicked-orbit peak plus the 100 % beam half-size (25 + 9 = 34 mm against 28.6 + 6 = 34.6 mm for the D magnet). Rule for a new lattice: half-aperture of every element between kicker and septum $\ge |y_{kick}(s)| + n\sigma_y(s)$ + orbit error, with $y_{kick}(s) = \theta\sqrt{\beta_k\beta_y(s)}\sin(\psi(s)-\psi_k)$ (Section 7.4).
35. Better: keep main dipoles out of the kicker-septum region. Syphers et al. put "extraction kickers and septum ... between arcs, giving clean separation without enlarged dipole apertures" in dispersion-free straights [syphers_eldred_rcs_design p. 36]; PD2, J-PARC, SNS and Nagaitsev-Lebedev also have only quadrupoles between kicker and septum, and those quadrupoles must pass the kicked beam (J-PARC: transverse space limited by the beam ducts at the quadrupoles; Nagaitsev-Lebedev: 45 mm aperture radius for Q11-Q14) [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462-463], [nagaitsev_lebdev_rcs p. 23].
36. Septum position: the circulating beam needs the septum far from the axis, the kicked beam needs it close. In the present Booster at nominal kick the useful range is 9 mm < $d_{sept}$ < 11 mm (septum plate bottom to axis), with a "safety gap" of about 2-3 mm for orbit errors and for the good-field region that starts about 1 mm above the septum plate [kapin_extraction p. 12, 14, 19, 23]. The installed septum plate is 4.75 mm thick with its bottom 12 mm above the axis [kapin_extraction p. 9, 25, 26].
37. A small DC or ramped bump between kicker and septum (CPS02 vertical corrector, 0.5 mrad, one half-cell upstream of the septum) lowers the kick needed and redistributes the losses between F, D and septum; it does not remove them [kapin_extraction p. 16-19]. The 1968 design used bump magnets for the same purpose [kapin_extraction p. 7].
38. Under a rising extraction line the height of the next lattice magnet is limited: $L_{new} \le L_{old} - (h_{new} - H_{old})/\tan\alpha$ with $\alpha$ = 2.5 deg (the extraction pipe angle; 3.3 deg on the assembly drawing) [kapin_extraction p. 20, 26]. A 13 in to 16 in taller D magnet would have to shrink from 3 m to 1.3 m.
39. Extraction losses grow with repetition rate: radiation in the present extraction region is about 600 mR at 1 ft at 15 Hz and is expected to rise about 33 % at 20 Hz; widening the D magnet from 2.25 in to 3 in is expected to cut the scraping by about 33 % [kapin_extraction p. 5]. Loss-limited intensity scales with rate as $(15/20)^{1/4}$ = 0.93 [eldred_shiltsev_sc p. 11].
40. Extracted emittance of the present Booster (MWs in the extraction line, rms normalized): $\varepsilon \approx 1.7 + 2.1\,(N_p/7\times10^{12})^{4}$ pi mm mrad [eldred_shiltsev_sc p. 8]; 2.0 rms (12, 95 %) at 4.5e12 [eldred_shiltsev_sc p. 2]. Note (not in source): at 6.5e12 the fit gives 3.26 rms, about 19.6 mm mrad (95 %), above the 16 mm mrad PIP-II Booster requirement.
41. Syphers et al. (2.4 MW path, 570 m, 8 GeV, 20 Hz, 35e12, 24 mm mrad 95 %): 5 RCS batches boxcar-stacked directly in the MI, no Recycler and no slip-stacking; the RCS reuses the existing 8 GeV line, but MI-10 becomes the DUNE extraction area so MI injection moves to MI-22 or MI-30, with part of the Recycler used as transfer line [syphers_eldred_rcs_design p. 15, 32, 41]. Without slip-stacking the 0.1 eV s and 1680 Hz constraints (items 16, 17) disappear and the 1:7 circumference ratio is replaced by "sub-harmonic of the MI" (h = 101 at 570 m) [syphers_eldred_rcs_design p. 33, 41].
42. Extraction-line monitors: multiwires at $\beta_x$ = 16.2 m, $\beta_y$ = 25.9 m, $D_x$ = -1.65 m, 48 wires of 1 mm pitch per plane, statistical rms emittance error about 0.05 mm mrad [eldred_shiltsev_sc p. 6].

## 1. Kinematics at extraction

Values printed in the sources: RF frequency at extraction 52.81 MHz with h = 84 (MI 52.813 MHz) [booster_rookie_book/01_p001-046 p. 3, 26, 34]; 44.7 MHz at 800 MeV injection and 52.8 MHz at 8 GeV for PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; revolution time 2.0 us at 600 MeV and 1.6 us at 8 GeV in PD2 [protondriver2_2002/01_ch01-03_layout_optics p. 19, 22]; MI injection momentum 8.889 GeV/c [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 207, 208]. PD2 prints its RF range as 42.0828 to 52.52 MHz [protondriver2_2002/03_ch05_technical_systems p. 55]; the 52.52 MHz upper value disagrees with the 52.81 MHz of the other sources and with the arithmetic below.

Note (not in source): kinematics for the 474.2 m ring, with $m_p$ = 0.938272 GeV, $c$ = 299792458 m/s, $B\rho\,[\mathrm{T\,m}] = 3.33564\,p\,[\mathrm{GeV}/c]$, $f_{rev} = \beta c/C$, $f_{RF} = 84 f_{rev}$:

| Kinetic energy (GeV) | $\gamma$ | $\beta$ | $p$ (GeV/c) | $B\rho$ (T m) | $f_{rev}$ (kHz) | $T_{rev}$ (us) | $f_{RF}$, h = 84 (MHz) | RF bucket length (ns) |
|---|---|---|---|---|---|---|---|---|
| 0.4 | 1.4263 | 0.713056 | 0.9543 | 3.1831 | 450.80 | 2.2183 | 37.867 | 26.41 |
| 0.6 | 1.6395 | 0.792438 | 1.2190 | 4.0661 | 500.99 | 1.9961 | 42.083 | 23.76 |
| 0.8 | 1.8526 | 0.841811 | 1.4633 | 4.8810 | 532.20 | 1.8790 | 44.705 | 22.37 |
| 2.0 | 3.1316 | 0.947644 | 2.7844 | 9.2879 | 599.11 | 1.6692 | 50.325 | 19.87 |
| 3.0 | 4.1974 | 0.971205 | 3.8249 | 12.7584 | 614.00 | 1.6287 | 51.576 | 19.39 |
| 8.0 | 9.5263 | 0.994475 | 8.8889 | 29.6501 | 628.71 | 1.5905 | 52.812 | 18.94 |

Rigidities of other machines used for the kick scaling on this page: 1.0 GeV (SNS) $B\rho$ = 5.6574 T m; 50 GeV (J-PARC MR) 169.88 T m. All kick angles scaled to 8 GeV on this page use $B\rho$ = 29.650 T m and $\theta_{8\,GeV} = (BL)/29.650$.

## 2. Single-turn fast extraction: principle and kick arithmetic

- Two elements: a fast kicker gives a small angle, the septum (or Lambertson) a large one. "Kickers are fast and have no aperture restriction but give small angles; septa have strong fields but need a septum plate between the field region and the field-free region of the circulating beam" [booster_rookie_book/02_p047-086 p. 63-64].
- New high-intensity rings use single-turn fast extraction into a septum [wei_ring_design/01_p001-028 p. 18]. Single-turn fast extraction has naturally low loss compared with resonant slow extraction [tang_ring_design p. 14-15].
- Average kick needed [wei_ring_design/01_p001-028 p. 18-19]:

$$\langle\theta_{kick}\rangle \approx \frac{x_{sep}}{\langle\sqrt{\beta_{kick}}\sin\Delta\mu\rangle\sqrt{\beta_{sep}}},$$

  with $x_{sep}$ the design displacement at the septum, $\beta_{kick}$ and $\beta_{sep}$ the amplitude functions (in the kick plane) at kicker and septum, $\Delta\mu$ the betatron phase advance from kicker to septum. Optimum $\Delta\mu = \pi/2$ [wei_ring_design/01_p001-028 p. 18-19].
- Equivalent statement for one kicker: the displacement at the septum is $\Delta y = \theta\sqrt{\beta_k\beta_s}\sin\Delta\psi$. Note (not in source): this is the (1,2) element of the transfer matrix, $M_{12} = \sqrt{\beta_k\beta_s}\sin\Delta\psi$, applied to an angle $\theta$ at the kicker; the Booster 1973 numbers (1.1 mrad, 93 deg, 23 mm) are consistent with it (Section 3.2).
- 90 deg of phase advance between kickers and magnetic septum is the ideal for fast extraction and for injection; for slow extraction the 90 deg is between electrostatic and magnetic septum [trbojevic_transition_design p. 2]. Maximum displacement is at 90 and 270 deg; at 270 deg a kick in one direction gives a displacement in the other direction [booster_rookie_book/02_p047-086 p. 65].
- The beam must not be limited by the physical aperture of the downstream element [trbojevic_transition_design p. 2].
- Plane: the present Booster extracts vertically, because the deflecting fields are smaller than for horizontal extraction, given the magnet geometry and the large vertical beta function in the 6 m straights [booster_1973/03_p098-122 p. 117]. PD2 extracts vertically [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104]. Nagaitsev-Lebedev and SNS kick vertically into a horizontally bending Lambertson [nagaitsev_lebdev_rcs p. 22], [wei_ring_design/01_p001-028 p. 19]. J-PARC RCS and MR kick horizontally [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 155], [jparc_tdr/13_ch10b_parameter_list p. 751, 776].
- PD2 kicker strength criterion: enough to kick a 90 pi mm-mrad beam across a 10 mm septum [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104]. PD2 extraction system: must accommodate at least twice the 95 % emittance, $\varepsilon_{inv}$ = 40 pi mm-mr, so that no halo is scraped in any extraction magnet; phase advance between kickers and septa and lattice functions at extraction devices chosen to limit magnet demands [protondriver2_2002/01_ch01-03_layout_optics p. 24].
- J-PARC RCS: minimum acceptance 324 pi mm mrad (collimator acceptance) for the one-pass extraction line, at least 1.5 times more (486 pi mm mrad) for the circulating beam, $\Delta p/p$ = +-1 %; beam-core emittance at extraction 81 pi mm mrad; goal 10 mm separation between circulating and extracted beams at the entrance of the first septum [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153-154] (J-PARC emittances here are unnormalized, at 3 GeV).

Displacement budget at the septum. Present Booster: circulating orbit about 10 mm below the septum plate; a vertical displacement of about 30 mm puts the beam in the centre of the septum field region [booster_rookie_book/02_p047-086 p. 65, 67]; septum copper 0.060 in plus iron shield 0.030 in, gap 1.1 in x 1.1 in [booster_1973/03_p098-122 p. 120]. Nagaitsev-Lebedev: septum 5 mm thick, at least 5 mm between septum and circulating beam at all energies, 24 mm displacement at the Lambertson entrance [nagaitsev_lebdev_rcs p. 23-24].

Note (not in source): the Booster numbers add up as clearance 10 mm + septum 1.5 mm + shield 0.76 mm + half the 27.9 mm septum gap 14.0 mm = 26.3 mm, between the 25 mm and 30 mm printed in the Rookie Book. A general budget is: displacement at the septum $\ge$ (circulating beam half-size + clearance) + septum thickness + (extracted beam half-size, or half the septum aperture). For a beam of normalized 95 % emittance $\varepsilon_N$ at 8 GeV ($\beta\gamma$ = 9.474), the half-size is $\sqrt{\beta\varepsilon_N/(\beta\gamma)}$: with $\varepsilon_N$ = 16 mm mrad and $\beta$ = 20 m, $\sqrt{20 \times 16\times10^{-6}/9.474}$ = 5.8 mm; with 40 mm mrad (PD2 circulating 100 %), 9.2 mm.

Note (not in source): kick needed at 8 GeV for a given optics. With $\Delta y$ = 25 to 30 mm, $\Delta\psi$ = 90 deg: $\sqrt{\beta_k\beta_s}$ = 20 m needs 1.25 to 1.5 mrad (0.037 to 0.044 T m); 10 m needs 2.5 to 3.0 mrad (0.074 to 0.089 T m). At $\Delta\psi$ = 69 deg (sin = 0.934) the kick is 7 % larger; at 102 deg (sin = 0.978) 2 % larger. The kick strength is set by $\sqrt{\beta_k\beta_s}$ in the kick plane and by the phase advance; the extraction kicker therefore wants large beta in the kick plane at kicker and septum.

## 3. Extraction systems in the references (comparison)

### 3.1 Proton Driver II (PD2), 8 GeV, 474.2 m, 15 Hz

Design: single-turn vertical fast extraction at 8 GeV kinetic energy [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104]. "Most compact layout": all devices fit in the drift spaces of two adjacent cells, and the system can be put in any two adjacent cells of either 75.4 m straight [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104]. Elements: fast kickers, one septum magnet, DC orbit bump magnets (Figs. 7.9, 7.10) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104].

- Kickers (p. 104): five 16.67 Ohm transmission-line magnets, each driven by three 50 Ohm cables in parallel. A 25 Ohm design would need more kickers than fit in one drift. Kick is vertical. The transverse dimensions allow a thick-walled non-metallic (ceramic) beam pipe. Magnets are 1 m long; five fit "comfortably" in one drift. Strength criterion: enough to kick a 90 pi mm-mrad beam across a 10 mm septum.
- Septum (p. 105): a single septum magnet with aperture as large as reasonably possible, to relax alignment and to pass some halo.
- Orbit bumps (p. 105): a local bump in the septum drift keeps the circulating beam clear of the septum, so that collimators, not extraction elements, take the losses. The bump magnets are very short and strong; their high-order fields must be controlled (two such systems in the present Booster have significant sextupole components). At injection the bump puts the beam 2 in (50.8 mm) below the septum; the clearance shrinks with energy but stays 90 pi mm-mrad under the septum at extraction. DC powered; ramped bumps were judged possibly better, but cost likely prohibitive.
- Alternatives considered (p. 105): (a) kickers one cell further upstream: better phase advance, lower voltage or fewer kickers, but the equipment in the intervening cell must pass the displaced beam; (b) 25 Ohm kickers: shorter rise time and shorter gap, but at least 7 kickers and more space.
- Beam gap (p. 104): a notch equal to the effective kicker rise time is needed; it is assumed to be made outside the machine (that is, upstream, at injection).

Layout, Figure 7.9 (vertical extraction), element order along the beam [protondriver2_2002/04_ch06-12_loss_injection_civil p. 106]: QD, QF, QFT2 (small element), K1, K2, K3, K4, K5 (all in one drift), QDT2 (small element), QD, QF, QFT1 (small element), upstream (US) orbit bumps, septum, downstream (DS) orbit bumps, small element, QD. The QFT/QDT boxes are next to the main quadrupoles (the source page identifies them tentatively as trim quadrupoles or correctors; this is not stated in the source).

Figure 7.10 (vertical plane schematic) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 107]: the US and DS orbit bump magnets displace the injection orbit by 50.8 mm (2 in) from the centre line; the 8 GeV orbit is bumped less; the kicked beam passes on the far side of the septum blade and leaves at an angle; a second 50.8 mm dimension marks the kicked-beam position relative to the centre line at the upstream end.

Table 7.3 of PD2, parameters of the extraction system [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]:

| | Kickers | Septum | Orbit bumps |
|---|---|---|---|
| Number of magnets | 5 | 1 | 4 |
| Magnet length (m) | 1 | 4 | 0.25 |
| Insertion length (m) | 1.2 | 4.4 | 1 (2 magnets) |
| Effective length (m) | 1.16 | 4.025 | 0.415 |
| Bend centre spacing (m) | 1.2 | N/A | 0.5 |
| Pole tip width (cm) | 11.43 | 5.54 | 15.2 |
| Pole tip gap (cm) | 16.51 | 2.54 | 16.51 |
| Number of turns | 1 | 1 | 128 |
| Inductance (uH) | 791 | 10.96 | 7720 |
| Nominal current (kA) | 2 | 21.56 | 0.98 |
| Nominal voltage (kV) | 67 | 3 | 0.0202 |
| Impedance (Ohm) | 16.67 | N/A | N/A |
| B field (T) | 0.0223 | 1.08 | 0.941 |
| Bend angle (mrad) | 0.75 | 145.5 | 96.02 "@ 400 MeV" |
| Current pulse length (us) | 1.6 | 250 | DC |
| Magnet fill time (ns) | 47.5 | N/A | N/A |
| Current rise time (us) | 0.05 | 125 | N/A |
| Field rise time (ns) | 68.9 | N/A | N/A |

Note (not in source): at 8 GeV kinetic, $B\rho$ = 29.650 T m. Septum: 1.08 T x 4.025 m = 4.347 T m gives 4.347/29.650 = 146.6 mrad (printed 145.5). Kicker: 0.0223 T x 1.16 m = 0.02587 T m gives 0.872 mrad per magnet (printed 0.75); five kickers give 3.75 mrad with the printed 0.75 mrad, or 4.36 mrad from B x L. Orbit bump: 0.941 T x 0.415 m = 0.3905 T m gives 96.0 mrad at 600 MeV ($B\rho$ = 4.066 T m) and 122.7 mrad at 400 MeV ($B\rho$ = 3.183 T m), so the "96.02 @ 400 MeV" label matches 600 MeV, the PD2 injection energy; the bump is DC, so at 8 GeV it bends 0.3905/29.650 = 13.2 mrad. At 0.8 GeV ($B\rho$ = 4.881 T m) the same bump would bend 80.0 mrad.

Note (not in source): space needed. Kicker drift: 5 x 1.2 m = 6.0 m minimum. Septum drift: 4.4 m + 2 x 1 m (two bump pairs) = 6.4 m minimum [numbers from protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]. The source page summary states "two adjacent cell drifts (each at least about 6-6.5 m) in a straight". The PD2 straights are 75.4 m long and zero-dispersion [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84, 94]; the cell layout of these straights is on `reference_lattices.md`.

Note (not in source): PD2 kicker voltage and current. For a matched transmission-line kicker driven by a line charged to $V_0$, the pulse current is $V_0/(2Z)$. With $V_0$ = 67 kV and Z = 16.67 Ohm: 67/(2 x 16.67) = 2.01 kA, the printed nominal current. So the 67 kV is consistent with a charging voltage, and the magnet sees about 33.5 kV. The source does not say which. Field check: $B = \mu_0 I / g$ for a one-turn magnet with gap g = 0.1651 m: 4pi x 1e-7 x 2000 / 0.1651 = 0.0152 T, lower than the printed 0.0223 T; with the pole width 0.1143 m in place of the gap one gets 0.0220 T. The table may have the gap and width interchanged for a vertical kicker; the source does not resolve this.

Losses at extraction in PD2: "one-turn fast extraction with very little loss at the septum; extraction loss of order 1e-4 when well tuned (achieved at ISIS)" [protondriver2_2002/04_ch06-12_loss_injection_civil p. 92]. No local shielding in the straights [protondriver2_2002/04_ch06-12_loss_injection_civil p. 92].

8 GeV transport from PD2 to the MI: about 900 m in total, about 420 m from the synchrotron to the present MI-8 enclosure, then 480 m in the MI-8 enclosure, permanent combined-function magnets as in the present MI-8 line; design not completed [protondriver2_2002/04_ch06-12_loss_injection_civil p. 122]. Extraction enclosure: precast, 10 ft wide by 8 ft high, about 24.5 ft equivalent earth, continuing into the existing 8 GeV line enclosure [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126]. Shielding above the 8 GeV extraction line: 17.5 ft of dirt with safety factor 3 (accidental loss of 3.75e14 p/s needs 16 ft; operational loss 3.75e8 p/m/s = 0.48 W/m along a 1000 m line needs 13.5 ft) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 91].

### 3.2 Present Fermilab Booster, 8 GeV, 15 Hz (as built 1973, as operated 1998 and 2019)

Design as built (1973 report) [booster_1973/03_p098-122 p. 117-121]:

- Extraction is vertical: a full-aperture fast kicker in a long straight and a pulsed septum magnet in the next straight (the text says the kicker is in "one of the 8-m long straight sections" and the septum in the next 6-m straight; the report elsewhere gives the long straights as 6 m, so "8-m" is probably a misprint) [booster_1973/03_p098-122 p. 117].
- Reason for vertical extraction: smaller deflecting fields than horizontal, because of the magnet geometry and the large vertical beta function in the 6 m straights [booster_1973/03_p098-122 p. 117].
- Vertical phase advance from kicker centre to septum lip 93 deg, so the displacement is near its maximum at the septum. A 1.1 mrad kick gives the 23 mm vertical displacement needed to clear the septum [booster_1973/03_p098-122 p. 117].
- Fast kicker: four sections, each 44 in (1.118 m) long, each a 50 Ohm transmission-line magnet terminated in 50 Ohm; ceramic vacuum chamber, nominal ID 2-1/4 in; each section pulsed by discharging a 70 kV pulse line through a deuterium thyratron [booster_1973/03_p098-122 p. 117].
- Field rise time 25 ns, longer than the bunch spacing at 8 GeV, so one bunch passes during the rise, gets a partial kick and hits the septum. To reduce septum activation, the plan was to kick out one bunch at low energy and fire the kicker when the empty bucket passes [booster_1973/03_p098-122 p. 117].
- Septum magnet: vertical deflection 44 mrad, enough to clear the downstream Booster magnet; core of 4-mil tape-wound silicon steel, gap machined after mounting in an aluminium shell and epoxy impregnation. A second vertical magnet of similar build bends the beam level again after it clears the Booster. The two magnets are in series on a 460 us half-sine capacitor-discharge supply [booster_1973/03_p098-122 p. 118].
- The septum hangs down inside the magnet aperture where $\beta_y$ is maximum, so it reduces the vertical acceptance. The closed orbit is bumped downward there with DC dipole correctors. With the septum 15 mm above centre, the vertical acceptance is 23 pi mm-mrad, and the septum magnet aperture can extract a beam of that emittance after adiabatic shrinkage to 8 GeV [booster_1973/03_p098-122 p. 118]. (The report does not say whether its emittances are normalized.)

Table J-I, one section of the fast kicker [booster_1973/03_p098-122 p. 119]:

| Parameter | Value |
|---|---|
| Length of section | 44 in |
| Maximum magnetic field | 90 G |
| Characteristic impedance | 50 Ohm |
| Rise time | "25 usec" as printed; the text (p. 117) says 25 ns |
| Ceramic chamber aperture, nominal / minimum clear | 2-1/4 in diameter / 2 in |
| Maximum pulse line voltage | 75 kV (text: 70 kV pulse line) |
| Maximum pulse current | 700 A |
| Switch | EEV thyratron CX1168 |

Table J-II, extraction septum magnet [booster_1973/03_p098-122 p. 120]:

| Parameter | Value |
|---|---|
| Magnet length | 60 in (1.524 m) |
| Gap | 1.1 in x 1.1 in |
| Peak magnetic field | 8.8 kG |
| Septum thickness, copper | 0.060 in (1.5 mm) |
| Septum thickness, iron shield | 0.030 in (0.76 mm) |
| Fringe field | 3 G |
| Peak current | 20,000 A |
| Capacitor bank voltage | 1250 V |
| Half-sine pulse width | 460 us |
| Inductance | 1.9 uH (first digit blurred) |

Note (not in source): at 8 GeV ($B\rho$ = 29.65 T m) a 1.1 mrad kick needs 0.0326 T m; over 4 x 1.118 m = 4.47 m that is 73 G, below the 90 G maximum. The 44 mrad septum needs 1.305 T m; over 1.524 m that is 0.856 T (8.56 kG), close to the 8.8 kG peak. From $\Delta y = \theta\sqrt{\beta_k\beta_s}\sin\Delta\psi$ with 23 mm, 1.1 mrad and 93 deg: $\sqrt{\beta_{y,k}\beta_{y,s}}$ = 0.023/(0.0011 x 0.9986) = 20.9 m. A matched 50 Ohm kicker at 700 A has 35 kV across it, half of the 70 kV line voltage. Field check for 700 A in a one-turn magnet with a 2.5 in (0.0635 m) gap: $\mu_0 I/g$ = 1.2566e-6 x 700 / 0.0635 = 139 G; the actual gap is not given, so this is only an order-of-magnitude check of the 90 G.

As operated (Booster Rookie Book, 1998) [booster_rookie_book/02_p047-086 p. 63-68]:

- Extraction to the Main Injector at Long 3 (MI-8 line), and to the 8 GeV dump at Long 13; vertical, single turn [booster_rookie_book/02_p047-086 p. 63].
- Four pulsed kickers in the long straight upstream (MK05-MK08 at Long 2 for Long 3; MK01-MK04 at Long 12 for Long 13). Firing them moves the beam upward about 25 mm at the septum in the next long straight; all four must fire [booster_rookie_book/02_p047-086 p. 63]. To put the beam in the centre of the septum field region a vertical displacement of about 30 mm is needed, with the circulating orbit about 10 mm below the septum plate [booster_rookie_book/02_p047-086 p. 65].
- Kicker rise time about 30 ns; the linac beam fills the whole ring, so at least one bunch (spacing about 19 ns) sees a partial kick, misses the septum field region and is lost [booster_rookie_book/02_p047-086 p. 63].
- Each kicker gives "approximately a 1.05 E-03 mm/KV kick" (as printed); at nominal voltage four kickers give a bit over 1 mrad [booster_rookie_book/02_p047-086 p. 64]. Kicker supplies run at 55-60 kV; any four of the eight may be used [booster_rookie_book/02_p047-086 p. 65].
- Kicker circuit (Fig. 7.3): high-voltage supply, 500 kOhm charging resistor, PFN made of a reel of RG-220 cable (about 550 ft at 30 pF/ft), switch tube, cable to the Z = 50 Ohm magnet in the tunnel and back to a 50 Ohm load in the gallery [booster_rookie_book/02_p047-086 p. 65]. Kicker face (Fig. 7.2): ferrite frame around a ceramic beam pipe, field horizontal through the beam (vertical kick) [booster_rookie_book/02_p047-086 p. 64].
- Kicker and septum are one period apart: phase advance 102 deg (tune about 6.8 over 24 periods). Maximum displacement is at 90 and 270 deg; at 270 deg a kick in one direction gives a displacement in the other; one period is "a reasonable spacing, though the Booster does not get the peak displacement at the septum" [booster_rookie_book/02_p047-086 p. 65].
- Septa MP02 (Long 3) and MP01 (Long 13) bend the beam an additional 44 mrad upward, enough for the extraction line to clear the downstream gradient magnets. "Kickers are fast and have no aperture restriction but give small angles; septa have strong fields but need a septum plate between the field region and the field-free region of the circulating beam" [booster_rookie_book/02_p047-086 p. 63-64].
- On the MI-8 side a DC vertical dipole B:VBC1 cancels the upward angle from MP02. On the dump side MP01 bends up and an inflector ML01 (an upside-down MP01) straightens the beam; MP01 and ML01 are in series on one capacitor-discharge supply [booster_rookie_book/02_p047-086 p. 66-67].
- Apertures: the septum plate is about 10 mm above the vertical centreline; the vertical aperture of the F gradient magnets is about 50 mm, so only about 35 mm remain for the beam during injection and acceleration [booster_rookie_book/02_p047-086 p. 67].
- Two devices keep beam off the septum [booster_rookie_book/02_p047-086 p. 68]: (1) "Bexbump", a ramped vertical three-bump made of air-core trim dipoles in long straights 2, 3, 4 (12, 13, 14 for Long 13), ramped positive at extraction to bring the beam closer to the septum and reduce the kick needed; (2) "double dogleg", four vertical DC dipoles, two upstream and two downstream of the septum, forming two opposite doglegs that put the beam parallel to and about 12 mm below the centreline at the septum; the amplitude scales as 1/p while beam size scales as $p^{-1/2}$, so the dogleg is needed mainly early in the cycle.
- Timing: RF-counter modules delay the kicker firing after an extraction timing pulse; with suitable delays bunches go to the MI, the dump, or both ("short batching": some bunches to the MI and the rest to the dump) [booster_rookie_book/02_p047-086 p. 66].
- Long straight contents (Device Appendix): L2 holds four kickers with a Bexbump magnet between the second and third; L3 holds valve, Dog 3, septum MP02, ion pump, valve, Dog 3, Bexbump #2, corrector package; L12 and L13 the same for the dump [booster_rookie_book/02_p047-086 p. 79, 81, 82]. No lengths are given.

As described by the Main Injector handbook (section 2.4.1, December 1996 revision) [main_injector_1994/02_sec2.4_beamlines_transfers p. 50-51]:

- The TDH(94) design assumed horizontal extraction. In early 1995 the Booster group concluded that horizontal extraction was "probably not feasible": field leaking into the "field-free" region of the Lambertson would unacceptably degrade the Booster beam at injection, possibly prohibiting circulation. The existing vertical extraction system was kept.
- A pulsed septum in long straight L3 extracts the beam upward at 2.77 deg (printed with a degree sign). A vertically bending 5 ft EPB dipole (VBC1) levels the trajectory 0.50 m above Booster elevation. Centred 12.47 m downstream of VBC1, a 10 ft EPB bends 6.54 deg horizontally, away from the enclosure wall and clear of the dump; then a vertical dogleg of two EPBs (6.54 deg down, then flattened at Booster elevation); an EPB centred 8.42 m after the dogleg bends a further 6.54 deg horizontally; then two 3.556 m permanent dipoles pitch the beam down 3.16 deg for 59.28 m to reach the 10 ft 9 in lower MI elevation, and two more cancel the descent. This ends the Booster matching section.
- Note (not in source): 2.77 deg = 48.3 mrad, against the 44 mrad of the Booster septum in the 1973 report and the Rookie Book [booster_1973/03_p098-122 p. 118], [booster_rookie_book/02_p047-086 p. 63-64]. The sources do not explain the difference (it may include the kicker angle, or a later septum setting). 6.54 deg = 114.1 mrad; 3.16 deg = 55.2 mrad. VBC1 is the "B:VBC1" DC vertical dipole of the Rookie Book that cancels the MP02 angle [booster_rookie_book/02_p047-086 p. 66].
- The vertical-extraction channel therefore sets: beam leaves L3 going up, is level 0.50 m above the ring plane before the first horizontal bend, and the first horizontal bend is away from the tunnel wall.

Note (not in source): the Booster long straight is about 5.7 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] (5.68 m flange to flange at Long 11 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178]); four kickers of 1.118 m (4.47 m of magnet) fill one such straight, and the septum (1.524 m) plus two dogleg pairs fill the next one. Rookie Book printed inconsistencies: "1.05 E-03 mm/KV" does not give "a bit over 1 mrad" for four kickers at 55-60 kV under any simple reading; 25 mm (p. 63) vs 30 mm (p. 65) displacement; Fig. 7.4 draws the septum at about 110-150 deg while the text gives 102 deg [booster_rookie_book/02_p047-086, source-page notes]. The PFN, 550 ft x 30 pF/ft = 16.5 nF, has a one-way delay of 50 Ohm x 16.5 nF = 0.83 us, so the pulse is about 1.65 us long, just over the 1.59 us revolution period at 8 GeV.

As operated in 2019 (Kapin, MAD-X study of new D magnets for the extraction region, 11 December 2019) [kapin_extraction]:

- Kickers: five vertical kickers MKS02 in long straight L02 (four in the 1973 and 1998 descriptions). Each gives 5.23 urad/kV; nominal PFN voltage 48 kV, maximum 60 kV. Four at 48 kV give 1.0 mrad, five give 1.26 mrad; normally all five run at reduced voltage to give the kick of four [kapin_extraction p. 6]. Note (not in source): 5.23 urad/kV x 48 kV = 0.251 mrad per kicker; at 8 GeV that is 0.00744 T m per kicker. The Rookie Book's "1.05 E-03 mm/KV" (Section 3.2 above) is not reconciled with 5.23 urad/kV by any source.
- Septum: BSE104 (drawing ME-412051, "Booster Pulsed Extraction Septum"), in use since 2004; BSE102 was the former one; five units BSE102 to BSE106 exist [kapin_extraction p. 3, 6, 24]. Deflection 44 mrad (2.52 deg) upward; 60 in long; gap 1.1 in x 1.5 in (1977 Cosgrove), aperture 1.10 in (27.83 mm) high x 1.68 in (42.73 mm) wide (drawing rev. J, 2002) [kapin_extraction p. 22, 25]. Septum plate 0.187 in (4.75 mm) total (drawing); 0.09 in (2.3 mm, Cu + Fe) in 1973; 5 mm assumed in a 1995 note [kapin_extraction p. 22, 23, 25]. Septum plate bottom 0.47 in (12 mm) above the Booster axis (0.66 in to the top of the plate, minus 0.19 in), from the 2008 L03 assembly drawing [kapin_extraction p. 9, 26]. Good-field region 1 in square, starting 0.04 in (about 1 mm) from the septum conductor (2002 MP02 requirements) [kapin_extraction p. 23].
- Bump: the corrector package CPS02 in short straight 02 holds a vertical dipole VS02 of up to about 0.5 mrad that can act as an orbit bump between kicker and septum; it replaces the bump magnets of the 1968 design [kapin_extraction p. 7, 8, 16].
- Extraction pipe: leaves the septum at about 2.5 deg (drawn as more than 2.5 deg; 3.3 deg on the L03 assembly drawing) and passes over the downstream D magnet DMAGD03 [kapin_extraction p. 3, 11, 20, 26].
- Vertical tune about 6.8 over 24 periods, 0.283 x 2pi = 101.9 deg per cell [kapin_extraction p. 22]. Eldred-Shiltsev print 96 deg per cell for the FOFDOOD cell and tunes 6.78/6.88 at injection [eldred_shiltsev_sc p. 2, 5]. Note (not in source): 6.78/24 x 360 = 101.7 deg and 6.88/24 x 360 = 103.2 deg; the printed 96 deg does not follow from the tunes.
- Kicker rise time about 70 ns in 2019, which requires a gap of 3 of 84 bunches [eldred_shiltsev_sc p. 4] (Section 8). Extraction septum and the "8 GeV p+ to RR/MI" line leave the ring near sector 03 (Fig. 1) [eldred_shiltsev_sc p. 1].

Element layout of cells 02 to 03 in the 2019 MAD-X model (s in m from the drawing header, small blurred labels; the drawing is schematic) [kapin_extraction p. 11]:

| Element | s (m) | Comment |
|---|---|---|
| DMAGU02 | ends about 25.84 | D magnet upstream of L02 |
| MKS02 (2 kickers) | 25.95-28.03, 28.14-29.22 (approx.) | long straight L02 |
| IBEX02 | 29.60-29.71 | between kicker pairs |
| MKS02 (2 kickers) | 29.71-30.79, 30.91-31.99 (approx.) | |
| CPL02 | about 32.0-32.6 | corrector package L02 |
| DMAGD02 | 32.64-35.53 | |
| FMAGD02 | 36.03-38.9 | |
| CPS02 | about 39.5-40.1 | short straight 02, vertical dipole VS02 |
| FMAGU03 | 40.12-43.01 | F magnet upstream of L03 |
| DMAGU03 | 43.51-48.40 as printed (46.40 would give the 2.89 m of the others) | D magnet just upstream of the septum |
| dog03_1, CPL03, dog03_2 | 48.4-49.2 | long straight L03 |
| septum BSE (SEPT03) | 49.17-about 50.7 (centre 49.93) | |
| dog03_3, dog03_4, BPML03, IBEX03 | about 50.7-52.40 | |
| DMAGD03 | 52.40-55.29 | extraction pipe passes above it at more than 2.5 deg |

Note (not in source): gradient magnets 2.89 m long, D-to-F gaps 0.50 m. Kicker centre (about 29 m) to septum centre (49.93 m) is about 21 m, one 19.76 m period plus part of the straight. Only four kickers were modelled, scaled to represent five [kapin_extraction p. 10].

Present gradient magnets at the extraction (Rookie Book v4.1 Fig. 2.2.1) [kapin_extraction p. 8]:

| Dimension | F magnet | D magnet |
|---|---|---|
| Overall width x height | 18.0 in x 13.0 in | 18.0 in x 13.0 in |
| Full gap 2b at beam centre | 1.64 in (41.7 mm), b = 20.8 mm | 2.25 in (57.2 mm), b = 28.6 mm |
| Coil spacing 2a | 6.50 in (165.1 mm) | 6.0 in (152.4 mm) |
| Turns per coil | 24 | 28 |

The 1968 design had 24 in x 16 in magnets with full gaps 2.0 in (F) and 2.5 in (D) [kapin_extraction p. 7]. Working specification for a new gradient magnet near extraction (Pellico 2017): 2.5 to 3 in vertical aperture, no smaller than the present 2.25 in [kapin_extraction p. 4]. Functional requirement (Bhat 2019): three wide-aperture D magnets for the 8 GeV extraction region, two to be installed, to reduce extraction losses [kapin_extraction p. 5].

Historical extraction parameters collected by Kapin [kapin_extraction p. 7, 8, 22, 23]:

| Source | Energy | Kick | Septum | Kicker-septum phase | Other |
|---|---|---|---|---|---|
| 1968 design report (24 x 16 in magnets) | 10 BeV | 0.72 mrad, kicker 0-3.5 m | 100 mrad, about 20-24 m | about 90 deg | bump magnets between F magnets move the beam toward the septum in the last turns to reduce the kick |
| 1973 Hubbard (TM-405) | 8 GeV | 1.1 mrad gives 23 mm | 44 mrad, 1.1 x 1.1 in gap, 2.3 mm Cu + Fe, 15 mm above centre | about 93 deg | 4 kicker sections, pulse line up to 75 kV |
| 1977 Cosgrove | 8 GeV | | new septum, 60 in, 1.1 x 1.5 in, 44 mrad, 18 months of good operation | | |
| 1979 Brown | 8 GeV | | 44 mrad | L3 is 15 cells from L12: 4.25 x 2pi, i.e. 90 deg modulo 2pi | vertical tune about 6.8; maximum displacement at L3 comes from the kicker in L12 |
| Rookie Book 1993, 2004, 2009 | 8 GeV | "a bit over 1 mrad" from 4 kickers at 55-60 kV; about 25 mm at the septum | 44 mrad; plate about 10 mm above centre; orbit about 10 mm below the plate; about 30 mm needed for the field centre | | |
| Kapin 2019 MAD-X | 8 GeV | 1.0-1.26 mrad, 5 kickers at 48 kV nominal | BSE104, 44 mrad, plate 4.75 mm, bottom 12 mm above axis | about 102 deg | CPS02 bump up to 0.5 mrad |

Note (not in source): the 1979 statement means the kicker in L12 is 15 cells (about 4.25 turns of phase, 90 deg modulo 360) upstream of the L3 septum; Kapin's MAD-X model has the kickers in L02, one cell (about 102 deg) upstream. Kapin's slide p. 8 also quotes "Septum: 100mrad" for the present trajectories, copying the 1968 value; all other sources since 1973 give 44 mrad.

### 3.3 J-PARC 3 GeV RCS, 0.4 to 3 GeV, 348.333 m, 25 Hz, 8.3e13 per pulse, h = 2

Ring context: threefold symmetric, three dispersion-free 3-cell insertions named I (injection and collimation), E (extraction), R (RF) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 118-119]. Two bunches per turn; revolution period 1.196 us at extraction [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]. Maximum $\beta_x/\beta_y$ in the insertion 26.3/26.3 m (table); figures show about 28.6 to 30 m at QFM [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121, 122, 149].

- Layout: fast extraction with 8 kickers and 3 septa in the first three half-cells of the E insertion. Order: BM, QDX, KA1-3 (three kicker units in one vacuum tank), QFL, KB1-5 (five units in one tank), QDL, SEP1-3, QFM [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153-154]. Kicker length is limited by the rise time, so 8 short kickers are needed; each kicker aperture is matched to its kick angle, with gap height set by the local beam size [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 154]. The three septa in the third half-cell (QDL to QFM) deflect the beam further to clear QFM [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 155].
- Positions read from Fig. 2.2.3.3.3 (approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 154]: KA tank 1.75-4.25 m, QFL 5.4-6.4 m, KB tank 7.0-11.1 m, QDL 13.35-14.2 m, SEP1 16.9-17.8 m, SEP2 18.25-19.3 m, SEP3 19.7-20.7 m, QFM 21.0-22.0 m. Quadrupole centre spacing QFL to QDL about 7.9 m, QDL to QFM about 7.7 m. The circulating 486 pi envelope stays within about +-130 mm; the extracted 324 pi envelope is about 60 mm off axis at QDL, 100-250 mm at SEP1, 400-900 mm at SEP3; septa extend to x of about 965 mm.
- Timing: kicker field rises within the bunch gap of 350 ns, holds a flattop of 850 ns to extract both bunches, 25 Hz. Within one turn (1198 ns): two bunches 599 ns apart, bunch length 185-250 ns, gap 349-414 ns [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153].

Table 2.2.3.3.1 / Table 10.2.6.2, kicker units (horizontal kick) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 155], [jparc_tdr/13_ch10b_parameter_list p. 752]:

| Unit | KA1 | KA2 | KA3 | KB1 | KB2 | KB3 | KB4 | KB5 |
|---|---|---|---|---|---|---|---|---|
| Effective length (mm) | 600 | 600 | 600 | 600 | 600 | 600 | 600 | 600 |
| Kick angle (mrad) | 1.82 | 2.10 | 2.37 | 2.37 | 2.37 | 2.10 | 1.82 | 1.82 |
| Gap height (mm) | 199 | 173 | 153 | 153 | 153 | 173 | 199 | 199 |
| Aperture height (mm) | 190 | 165 | 146 | 146 | 146 | 165 | 190 | 190 |
| Aperture width (mm) | 280 | 280 | 280 | 280 | 280 | 280 | 280 | 280 |

Region totals: KA (QDX to QFL) 6.29 mrad over 1800 mm; KB (QFL to QDL) 10.48 mrad over 3000 mm. Aperture height and width of KB are printed in Table 2.2.3.3.1 but not in Table 10.2.6.2 [jparc_tdr/13_ch10b_parameter_list p. 752].

Table 10.2.6.1 [jparc_tdr/13_ch10b_parameter_list p. 751]: 3.00 GeV, 3.82 GeV/c, 12.76 T m; bunch gap < 347 ns; horizontal kick; twin-C transmission-line magnet; pulse length 1200 ns; maximum field rise time 263 ns; fall time unlimited (several ms); field 0.040-0.055 T.

Hardware design, Table 3.2.2.2.1 (requested parameters and comparable KEK kickers) [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461]:

| Item | Unit | FY2000 ring | FY2001 (10/9 expanded) ring | KEK BK 1-4 | KEK MK 3-5 | KEK MK 1,2 | KEK FXK 2-8 |
|---|---|---|---|---|---|---|---|
| Field rise time | ns | 257 (0-100 %) | 300 (0-100 %) | 90 | 85 | 120 | 145 |
| Number of kickers | | 10 | 8 | 4 | 5 (MK total) | | 7 |
| Characteristic impedance | Ohm | 10 | 10 | 25 | 25 | 25 | 12.5 |
| Operating pulse current | A | 3000 | 3000 | 1300 | 1200 | 800 | 2520 |
| PFL voltage | kV | 60 | 60 | 65 | 60 | 40 | 65 |
| Pulse length | ns | 1100 | 1200 | 200 | 200 | 200 | 1160 |
| Lines per magnet | | 2 | 2 | 1 | 1 | 1 | 2 |
| Repetition | pps | 25 | 25 | 20 | 20 | 20 | 0.45 |
| Magnet type | | twin-C TL | twin-C TL or lumped | single-C TL | single-C TL | single-C TL | twin-C TL |
| Gap width | mm | 280 | 280 | 105 | 130 | 130 | 110 |
| Gap height | mm | 140-200 | 140-220 | 40 | 50 | 50 | 55 |
| Effective length | mm | 570, 620 | 620 | 300 | 250 | 250 | 305 |
| Effective excitation current | A | about 6000 | about 6000 | 1300 | 1200 | about 1600 | about 5000 |
| Field in gap | T | 0.045-0.055 | 0.040-0.055 | 0.04 | 0.03 | 0.04 | 0.10 |

(TL = transmission line. BK: KEK-PS booster extraction kicker; MK: main ring 500 MeV injection kicker; FXK: 12 GeV extraction kicker.)

- Total extraction kick about 20 mrad into the septum [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462]; the transport-line study uses 19.9 mrad for all kickers and 218 mrad for all septa, with assumed errors 1e-2 per kicker and 2e-3 per septum giving +-0.329 mrad and +-1.62 mm at the line entrance [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 217].
- Kicker misfire: one kicker failure may cause serious loss in the downstream line, which cannot accept it at 1 MW with a 400 W loss limit; SNS and ESS increased their kicker number to 14 to 16; the J-PARC number will likely have to increase [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462].
- Layout options (Fig. 3.2.2.2.1): a standard kicker array through two quadrupoles needs two drift spaces; longitudinal space was sufficient in all cases, but transverse space was limited by the tunnel and the beam ducts at the quadrupoles [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462-463].

Septa. Two versions are printed and they disagree:

| Source table | Element | Length (m) | Field (T) | Deflection (mrad) |
|---|---|---|---|---|
| Table 3.2.2.3.2 [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 468] | SEPEX-1 | 0.9 | 0.41067 | (29.0, Note) |
| | SEPEX-2 | 0.9 | 0.75023 | (52.9, Note) |
| | SEPEX-3 | 0.9 | 0.87418 | (61.7, Note) |
| | SEPEX-4 | 0.9 | 1.00530 | (70.9, Note) |
| Table 10.2.6.3 [jparc_tdr/13_ch10b_parameter_list p. 753-754] | SM-1 | 0.9 | 0.7 | 49 |
| | SM-2 | 1.0 | 1.28 | 100 |
| | SM-3 | 1.0 | 1.6 | 125 |

SEPEX design data: H+ at 3.0 GeV, emittance 216 pi mm mrad, momentum spread +-1.0 %, rectangular edge, flatness +-0.1 %, DC operation [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 468]. All septa are DC-excited for mechanical stability; coil insulation ceramic (radiation hard); titanium vacuum ducts [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467-468]. The SM gap, coil and current entries are printed as placeholders [jparc_tdr/13_ch10b_parameter_list p. 753-754].

Note (not in source): SEPEX deflections at $B\rho$ = 12.758 T m sum to 214.5 mrad (4 septa, $\sum BL$ = 2.736 T m); SM-1 to SM-3 sum to 274 mrad (3.51 T m); the transport study uses 218 mrad. Scaled to 8 GeV: kickers 16.77 mrad x 12.758 T m = 0.214 T m gives 7.2 mrad; 19.9 mrad gives 8.6 mrad; SEPEX 2.736 T m gives 92.3 mrad; SM 3.51 T m gives 118 mrad.

### 3.4 J-PARC 50 GeV Main Ring (receiving ring and its fast extraction), 1567.5 m, h = 9

Included because it is the downstream ring of an RCS, and its injection kickers show what a receiving ring needs from the RCS bunch train.

- 9 RF buckets, 8 filled with bunches from the RCS, 1 left empty to give a larger gap for the fast-extraction kicker rise [jparc_tdr/10_sec3.3_mr_components p. 541]. Four RCS batches (of 2 bunches) are injected per MR cycle, about 5 % of RCS protons [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232], [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153]. One bucket out of 9 is empty [jparc_tdr/13_ch10b_parameter_list p. 767].
- Kicker timing derived from the bucket scheme [jparc_tdr/10_sec3.3_mr_components p. 541-542]: injection, RF period about 600 ns, bunch fills 50 %, so 300 ns rise; the RCS delivers 2 bunches per cycle, so 900 ns flattop; fall 300 ns. Abort at 3 GeV uses the empty bucket, 900 ns rise, 4500 ns flattop. Fast extraction at 50 GeV, RF period 580 ns, bunch about 10 % of it, rise = remaining 90 % plus one empty bucket = 1100 ns, flattop 4130 ns.
- Kicker type rule: "When bunch intervals are 100 ns or less, only the transmission-line type works"; the MR uses lumped kickers because its rise times are slower [jparc_tdr/10_sec3.3_mr_components p. 542-543].
- Injection kickers (Table 3.3.2.1.2) [jparc_tdr/10_sec3.3_mr_components p. 544]: 7 lumped units KMI1-7, apertures h = 83-94 mm, w = 105-56 mm, lengths 280-440 mm; PFN 60 kV, 10 Ohm (6.67 Ohm for KMI6, 7), flat-top current $I = V_{PFN}/R_0$ = 6 kA (9 kA); field $B = \mu_0 I/h$ = 0.080-0.120 T; kick $\theta = Bl/(B\rho)_{3\,GeV}$ = 1.99-3.77 mrad; inductance $L = \mu_0 w l/h$ = 0.30-0.46 uH; time constant $\tau_0 = L/R_0$ about 45 ns; 0-99 % rise $4.6\,\tau_0$ about 205-213 ns; plus switch turn-on 70 ns (assumed) gives 274-283 ns total rise. Each length chosen so the inductance is about 0.45 uH.
- Kicker summary (Table 12) [jparc_tdr/13_ch10b_parameter_list p. 776]:

| | Injection | Abort | Fast extraction |
|---|---|---|---|
| Kinetic energy (GeV) | 3 | 3 | 50 |
| $B\rho$ (T m) | 12.76 | 12.76 | 169.9 |
| Effective length per unit (m) | 0.28-0.44 | 0.8 | 1.5 |
| Kick per unit (mrad) | 1.99-3.77 | 7.09 | 0.883 |
| Number of units | 7 | 3 | 6 |
| Total effective length (m) | 2.58 | 2.4 | 9.0 |
| Total kick (mrad) | 19.41 | 21.3 | 5.30 |
| Aperture height x width (m) | 0.083-0.094 x 0.056-0.105 | 0.10 x 0.10 | 0.10 x 0.10 |
| Rise / flat-top / fall (ns) | 300 / 900 / 300 | 900 / 4500 / - | 1100 / 4130 / - |
| Type | full aperture, lumped | full aperture, lumped | full aperture, lumped |
| Field (T) | 0.08-0.12 | 0.11 | 0.10 |
| Current (kAT) | 6.00 | 9.00 | 8.00 |
| Total inductance (uH) | 2.85 | 3.02 | 11.31 |

- Fast extraction channel (Table 2.3.4.1) [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 260]: kickers 1.5 m, gap 120 mm, 0.1 T, 0.88 mrad each at 50 GeV (Kicker6 0.08 T, 0.70 mrad); SM1 and SM2 2.0 m, septum 5 mm, gap 60 mm, 0.374 T, 4.4 mrad; SM3 2.3 m, septum 30 mm, gap 50 mm, 1.35-1.64 T, 18.3-22.2 mrad. SM3 is an opposite-field septum [jparc_tdr/10_sec3.3_mr_components p. 549]. The text says 5 kickers, the table lists 6 [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 260, 262].

Note (not in source): MR fast-extraction kick 5.30 mrad x 169.9 T m = 0.900 T m, which at 8 GeV would be 30.4 mrad; the MR kickers are much stronger than an 8 GeV ring needs.

### 3.5 Nagaitsev-Lebedev RCS, 2 to 8 GeV, 553.2 m (MI/6), 10 Hz, h = 98

- Extraction at the downstream end of the injection/extraction straight; vertical kick into a horizontally bending Lambertson, as in other Fermilab machines. Two kickers between quadrupoles Q10 and Q12; Lambertson between Q13 and Q14. Used for all extractions [nagaitsev_lebdev_rcs p. 22].
- Extraction energy fixed by the Recycler (permanent-magnet, fixed-energy ring). No dedicated RCS abort in the initial configuration: the collimation system can absorb an infrequent single full pulse (34 kJ) but not continuous full loss [nagaitsev_lebdev_rcs p. 23].
- Permanent vertical bump below the Lambertson septum, made by displacing Q11, Q12 and Q14 vertically (no special correctors); septum 5 mm thick; at least 5 mm between septum and circulating beam at all energies; Q11-Q14 have 45 mm aperture radius [nagaitsev_lebdev_rcs p. 23]. Fig. 22: displacement at septum 14.3 mm; quad offsets Q11 = -4.8 mm, Q12 = -6.39 mm, Q14 = 9.84 mm [nagaitsev_lebdev_rcs p. 23].
- About 4.5 mrad vertical kick from the kicker pair gives 24 mm displacement at the Lambertson entrance, with a 6 mrad angle toward the centreline. The Lambertson is rolled about 7 deg to compensate the downward kick of the upstream quad. Horizontal bend 96 mrad, chosen so the first extraction-line quad fits between the RCS quad and dipole; about 1 T over 2.85 m [nagaitsev_lebdev_rcs p. 24].
- Element positions read from Fig. 22 (approx.) [nagaitsev_lebdev_rcs p. 23]: Q10 45.4-46.1 m, kick1 46.4-49.2 m, Q11 49.6-50.4 m, kick2 50.6-53.5 m, Q12 53.7-54.6 m, Q13 58.0-58.7 m, septum 59.0-61.8 m, Q14 62.1-62.9 m, dipole 63.6-65.7 m.
- Lattice: FODO with 102 deg per cell, cell length 8.382 m [nagaitsev_lebdev_rcs p. 4, 5].

Note (not in source): each kicker is about 2.8 m long; the system occupies Q10 to Q14, about 17.5 m (two half-cells of kickers plus one half-cell for the Lambertson, with one half-cell Q12-Q13 between). From the centre of kick2 (52 m) to the septum centre (60.4 m) is one FODO cell (about 102 deg in the regular cells); the source does not print the vertical phase advance. 4.5 mrad at 8 GeV is 0.133 T m, or 0.024 T over 5.6 m of kicker. Lambertson 1.0 T x 2.85 m / 29.65 T m = 96.1 mrad, consistent with the print.

### 3.6 SNS accumulator ring, 1.0 GeV, 248 m, 60 Hz

- 700 ns pulse kicked vertically by 14 kicker modules of about 1.5 mrad each, then extracted horizontally by a Lambertson septum. Ferrite clearance is tight, so the circulating beam is off the module centre, and the transverse impedance gives an intensity-dependent closed orbit [wei_ring_design/01_p001-028 p. 19].
- Layout read from Fig. 9 (approx.) [tang_ring_design p. 15]: quadrupole at 0-0.4 m; 7 kickers 2.4-6.2 m; doublet 7.2-7.9 m and 8.6-9.2 m; 7 kickers 9.3-13.1 m; Lambertson 18.6-20 m; vertical orbit deviation about 35 mm at 7.5 m, 100 mm at 13 m, 185 mm at 20 m; phase advance at 20 m about 140 deg (x) and 100 deg (y). "14 kickers and one Lambertson in two dispersion-free long drifts".
- Ring: 248 m, fourfold symmetry with doublet straights of 12.5 m uninterrupted drift [wei_ring_design/01_p001-028 p. 5, 6]. SNS energy 1.0 GeV, 60 Hz, 1.4 MW [tang_ring_design p. 3].

Note (not in source): 14 x 1.5 mrad = 21 mrad at 1.0 GeV ($B\rho$ = 5.657 T m) is 0.119 T m, which at 8 GeV gives 4.0 mrad. The SNS uses 14 modules for fault tolerance and a large deflection (185 mm), not because the integrated field is large.

### 3.7 Other references

- Chou RCS (2 to 8 GeV, 505.294 m, h = 90): three zero-dispersion straights for injection, extraction, RF and collimators; free space per long drift 7.55 m (24 of them) [chou_rcs p. 1, 2]. No extraction hardware is given.
- Trbojevic et al.: two dipoles are removed from the first half of a FODO cell to make room for injection or extraction kickers, and two from the end of the last half-cell to match the dispersion; straights are low-beta insertions without dipoles; 90 deg kicker to septum [trbojevic_transition_design p. 2].
- Eldred-Valishev (600 m, 1 to 11 GeV, 15 Hz): an insertion should be at least 6 m for an H- injection region or four perpendicular-biased RF cavities; two or three insertions are for injection, extraction, collimation and damping, the rest for RF [eldred_valishev_rcs p. 18]. No extraction hardware is given.
- BAR (Booster Accumulator Ring) deck: the present Booster ring map shows the extraction dogleg at periods P2/P3 and the notcher at P11/P12; BAR to Booster transfer is single turn, bucket to bucket [bar_rf_booster_tunnel p. 9, 14].
- PD2 transport: MI-8 line, see Section 3.1.
- Main Injector extraction systems (8-150 GeV, 3319.4 m), as examples of a kicker plus vertical Lambertson scheme [main_injector_1994/02_sec2.4_beamlines_transfers p. 63, 69, 85], [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 319-320, 326]: kickers at the upstream end of the straight give 525 urad (150 GeV) and deflect the beam across the septa of three vertical Lambertsons that straddle the F quadrupole 90 deg in phase downstream; a C-magnet follows; Lambertsons plus C-magnet bend 24 mrad, "the minimum angle for clearance of the FMI quad at the downstream end of the straight"; QF to QD 15.155 m steel to steel. The abort at MI-40 uses two kicker modules giving 38 mm displacement at 8.9 GeV/c (28 mm at 150 GeV/c) 90 deg downstream, then three Lambertsons and a C-magnet. Kicker for 8 GeV extraction from the MI (MI-52, tune-up mode): 1.25 mrad horizontal, 0.37 kG m, two 10 Ohm ferrite TL magnets of 1.95 m magnetic length (2.24 m physical), gap 50.8 x 98 mm, field rise 520 ns. MI abort kicker: 1.25 mrad at 8 GeV, rise 700 ns (10-70 %), needs a 700 ns beam gap. Every MI straight has at least 135 deg of phase advance so that kicker and septum fit in one straight [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18]. These kickers (520-1000 ns rise) are far slower than an 8 GeV, 474.2 m ring with 18.9 ns bunch spacing needs (Section 8).

### 3.8 Comparison table of extraction systems

All kicks are scaled to 8 GeV kinetic ($B\rho$ = 29.650 T m) in the last two columns (Note, not in source: $\theta_8 = \sum BL/29.650$; $\sum BL = \theta \times B\rho$ of that machine).

| Machine | Energy, C, $f_{rep}$ | Plane | Kickers: number x length | Kick total (own energy) | Septum: length, field | Septum angle | Kicker-septum phase | Kicker rise; gap | $\sum BL$ kicker (T m) | Kicker at 8 GeV (mrad) | Septum at 8 GeV (mrad) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Present Booster (1973 design) | 8 GeV, 474.2 m, 15 Hz | V | 4 x 1.118 m | 1.1 mrad | 1.524 m, 8.8 kG max | 44 mrad | 93 deg | 25 ns; one bunch lost | 0.0326 | 1.1 | 44 (needs 0.856 T) |
| Present Booster (1998 operation) | 8 GeV, 474.2 m, 15 Hz | V | 4 of 8, one long straight | "a bit over 1 mrad" | MP02 / MP01 | 44 mrad | 102 deg (one period) | about 30 ns; one bunch (19 ns) lost; PIP-II 3-bucket gap | about 0.03 | about 1.1 | 44 |
| Present Booster (2019, Kapin MAD-X) | 8 GeV, 474.2 m, 15 Hz (20 Hz with PIP-II) | V | 5 in L02 (about 1.1 m each), 5.23 urad/kV, 48 kV nominal | 1.0-1.26 mrad | BSE104, 60 in, aperture 1.10 x 1.68 in, plate 4.75 mm | 44 mrad | about 102 deg | about 70 ns; 3-bucket gap (laser notcher) | 0.030-0.037 | 1.0-1.26 | 44 |
| Syphers et al. RCS | 2-8 GeV, 570 m, 20 Hz | not given | not given | not given | not given | not given | not given | not given | | | |
| PD2 | 8 GeV, 474.2 m, 15 Hz | V | 5 x 1 m (eff. 1.16 m), 16.67 Ohm | 3.75 (printed 5 x 0.75) or 4.36 mrad (B x L) | 4 m (eff. 4.025 m), 1.08 T, gap 2.54 cm | 145.5 mrad | adjacent cells; not printed | field rise 68.9 ns; notch = rise time | 0.111 to 0.129 | 3.75 to 4.36 | 146.6 |
| Nagaitsev-Lebedev | 2-8 GeV, 553.2 m, 10 Hz | V kick, H Lambertson | 2 x about 2.8 m | about 4.5 mrad | Lambertson 2.85 m, about 1 T | 96 mrad (H) | about one 102 deg cell (Note) | not given; 3-bucket gap | 0.133 | 4.5 | 96 |
| J-PARC RCS | 0.4-3 GeV, 348.3 m, 25 Hz | H | 8 x 0.6 m (FY2000: 10) | 16.77 mrad (about 20) | 4 x 0.9 m, 0.41-1.01 T; or 0.9/1.0/1.0 m, 0.7/1.28/1.6 T | 214.5 (Note) or 274 mrad | 3 half-cells; not printed | 257-300 ns; 350 ns gap | 0.214 | 7.2 | 92 or 118 |
| J-PARC MR fast extraction | 50 GeV, 1567.5 m, 0.3 Hz | H | 6 x 1.5 m | 5.30 mrad | SM1, SM2 2 m 0.374 T; SM3 2.3 m 1.35-1.64 T | 4.4 + 4.4 + 18-22 mrad | not printed | 1100 ns; one empty bucket of 9 | 0.900 | 30.4 | n/a |
| SNS | 1.0 GeV, 248 m, 60 Hz | V kick, H Lambertson | 14 modules in two drifts | 14 x about 1.5 = 21 mrad | Lambertson about 1.4 m (figure) | not given | about 100 deg (y) at Lambertson (figure) | not given; 700 ns pulse | 0.119 | 4.0 | not given |
| MI injection at MI-10 (receiving end, for comparison) | 8 GeV in, 3319.4 m, 15 Hz Booster rate | H Lambertson, V kick | 3 modules, 25 Ohm, about 0.76 m each (Note) | 1.03-1.05 mrad | A0 Lambertson 2.286 m, about 0.45 T (Note) | 35 mrad (H) | 90 deg, Lambertson to kickers | < 50 ns (1-99 %); fall < 150 ns | 0.031 | 1.05 | 35 |
| MI 8 GeV extraction (MI-52, tune-up) | 8 GeV, 3319.4 m | H kick | 2 x 1.95 m, 10 Ohm | 1.25 mrad | 3 Lambertsons + C-magnet | 24 mrad (V) | 90 deg | 520 ns magnet field rise | 0.037 | 1.25 | 24 |

2019 row: [kapin_extraction p. 6, 11, 22-26], [eldred_shiltsev_sc p. 4]. Syphers row: the source gives no extraction hardware; it states only that kickers and septum go in the dispersion-free straights between arcs [syphers_eldred_rcs_design p. 36]. MI rows: [main_injector_1994/02_sec2.4_beamlines_transfers p. 59, 63], [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316, 319-320], [main_injector_1994/12_appendix_lattice_files p. 538]. Note (not in source): 0.309 kG m / (3 x 0.136 kG) = 0.76 m magnetic length per injection kicker (length not printed); A0 field 29.65 x 0.035 / 2.286 = 0.45 T.

Note (not in source): reading of the table. At 8 GeV the integrated kicker strength in the sources ranges from 0.03 T m (present Booster, large $\beta_y$ about 20 m in the long straights, 23-30 mm displacement) to 0.13 T m (PD2, Nagaitsev-Lebedev). Septum deflections at 8 GeV range from 44 mrad (Booster, with a second vertical magnet downstream) to 146 mrad (PD2), with fields 0.86-1.08 T over 1.5-4 m.

## 4. Kickers

### 4.1 Magnet and pulser types

- Transmission-line (TL) versus lumped kickers: "When bunch intervals are 100 ns or less, only the transmission-line type works"; lumped kickers have slower rise (so shorter magnets and more supplies) and bipolar pulse reflections, but simpler structure and better reliability in high radiation [jparc_tdr/10_sec3.3_mr_components p. 542-543]. Switches: thyratrons traditionally; IGBTs turn on slower than thyratrons; MOSFETs are limited in power [jparc_tdr/10_sec3.3_mr_components p. 543].
- Present Booster: 50 Ohm TL magnets terminated in 50 Ohm, ceramic chamber 2-1/4 in nominal, thyratron switched [booster_1973/03_p098-122 p. 117, 119]; ferrite frame around a ceramic beam pipe, field horizontal through the beam (vertical kick); PFN of RG-220 cable in the gallery, cable to the magnet in the tunnel and back to a 50 Ohm load in the gallery; supplies at 55-60 kV [booster_rookie_book/02_p047-086 p. 64-65].
- PD2: 16.67 Ohm TL magnets, each driven by three 50 Ohm cables in parallel; a 25 Ohm design would give shorter rise time and gap but needs at least 7 kickers and more space; the transverse size allows a thick-walled ceramic beam pipe [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104-105]. Table 7.3 values in Section 3.1 (fill time 47.5 ns, current rise 50 ns, field rise 68.9 ns, pulse 1.6 us).
- J-PARC RCS: twin-C TL magnets with a PFL of two 20 Ohm coaxial cables in parallel, which gives a flat pulse without the ringing of a PFN; PFL at 60 kV, twice that of other high-intensity machines, to keep the rise time at 6 kA; KEK experience: PFL cable breakdown above 65 kV was the only serious trouble; components designed for at least 80 kV; field filling must be below 120 ns, which limits the magnet length [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462]. Twin-C halves the inductance of a conventional magnet; ferrite PE14 (initial relative permeability about 200); the short-ended magnet doubles the current but also the field filling time [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 463-465]. A higher gap field is difficult because it needs more than 6000 A within a 257 ns gap; a gap above 300 ns gives more options [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 466].
- MI 8 GeV injection kicker (the kicker that receives the ring's batch; full table in Section 10.8) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316-318]: three ferrite-loaded C-magnets, impedance matched as 25 Ohm transmission lines (existing magnets modified for the rise and fall requirement); three separate supplies; switch CX1671D three-gap thyratron with screen grid (105 kV, 3 kA rating), in a coaxial housing with Fluorinert FC-40 for cooling and insulation (lower inductance, faster rise than the older MK90 kicker); 1.6 us pulse from a PFL of modified foil-wrapped RG-220 cable, each magnet fed by two about 500 ft 50 Ohm cables in parallel to make 25 Ohm; resonant charging supply (allows higher reservoir voltage without prefires). Nominal 30 kV, 1200 A out; absolute maximum 33 kV, 1320 A, i.e. 66 kV on PFL and thyratron. Note (not in source): 30 kV on a matched 25 Ohm load is 1200 A, so the 30 kV is the voltage across the load and the line is charged to about 60 kV.
- Practice summarized by Wei: multiple modules so that one failure loses little beam; PFN outside the tunnel; single-turn coil inside the vacuum with high-permeability ferrite and water cooling at high repetition rate (ISIS); PFN termination chosen to lower impedance and avoid resonances; saturable inductor to shorten rise time; alternatives are transmission-line plates inside the chamber (PSR, proposed AHF) and stacked MOSFET modulators with about 20 ns 10-90 % rise and fall [wei_ring_design/01_p001-028 p. 19].
- Tang: kicker rise time is hard to reduce to about 200 ns for large kickers with small PFN impedance; longitudinal dynamics should produce a short bunch before extraction; against misfiring derate (PFN below 40 kV) and use many units so that one failure is nearly tolerated; SNS has 14 kickers [tang_ring_design p. 15].

### 4.2 Formulas

- Matched TL kicker. Note (not in source): a line charged to $V_0$ and discharged into a matched magnet of impedance $Z$ gives $I = V_0/(2Z)$ (PD2: 67 kV, 16.67 Ohm, 2.0 kA; Booster: 70 kV, 50 Ohm, 700 A; both match the printed currents [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108], [booster_1973/03_p098-122 p. 117, 119]). One-turn magnet field $B = \mu_0 I/g$, $g$ the gap in the direction of B.
- Lumped kicker, from the J-PARC MR design [jparc_tdr/10_sec3.3_mr_components p. 544]: flat-top current $I = V_{PFN}/R_0$ (short-circuit end), field $B = \mu_0 I/h$, inductance $L = \mu_0 w l/h$ ($w$ aperture width, $l$ length, $h$ aperture height), time constant $\tau_0 = L/R_0$, 0-99 % rise $4.6\,\tau_0$, total rise $4.6\,\tau_0 + \tau_{SW}$ (switch turn-on, 70 ns assumed). Example: 0.45 uH, 10 Ohm gives 45 ns, 205 ns, 275 ns.
- Kick angle $\theta = BL/(B\rho)$.

Note (not in source): example for an 8 GeV, 474.2 m ring. With $\sum BL$ = 0.044 T m (1.5 mrad, Section 2) over 4.5 m of kicker, B = 0.0098 T; in a 60 mm gap this needs $I = Bg/\mu_0$ = 0.0098 x 0.06 / 1.2566e-6 = 468 A, and with a 50 Ohm matched magnet a charging voltage $2ZI$ = 47 kV, within the present 55-60 kV Booster practice. With $\sum BL$ = 0.13 T m (PD2-like, 4.4 mrad) the same magnets would need about 140 kV, so lower impedance (PD2: 16.67 Ohm) or a larger $\sqrt{\beta_k\beta_s}$ is needed.

### 4.3 Rise time budget and flat-top

Table 3.2.2.2.2, J-PARC RCS time sharing for half the ring, values in ns [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461]:

| Ring | Bunch | Margin | Bunch subtotal | Current rise | Field filling | Jitter | End-field effect | Kicker rise subtotal | Total |
|---|---|---|---|---|---|---|---|---|---|
| FY2000 | 248 | 40 | 288 | 80 | 120 | 20 | 37 | 257 | 545 |
| 10/9 expanded | 260 | 40 | 300 | 80 | 160 | 20 | 40 | 300 | 600 |

- The kicker pulse rises in the gap with the trigger point at the tail of a bunch (Fig. 3.2.2.2.5) [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 465]. Rule: kicker rise time = current rise + field filling + jitter + end-field effect, and it must fit in the bunch gap [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461].
- Flat-top: J-PARC RCS 850 ns for two bunches [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153]; pulse 1200 ns [jparc_tdr/13_ch10b_parameter_list p. 751]. PD2 current pulse 1.6 us [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108].
- Fall time: J-PARC RCS "unlimited (several ms)" [jparc_tdr/13_ch10b_parameter_list p. 751]: for single-turn extraction the ring is empty after the kick.
- Present Booster rise time in 2019: about 70 ns, so an empty gap of 3 of 84 bunches is needed [eldred_shiltsev_sc p. 4]; 25 ns (1973) and about 30 ns (1998) in the older descriptions (Section 3.2). The sources do not say whether the 70 ns is 0-100 %, 10-90 % or includes jitter.
- Pulse length of a kicker supply = magnet field rise time + required flat-top [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 317, 323]. The receiving MI injection kicker has a 1.6 us flat-top, rise < 50 ns and fall < 150 ns [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316]; the MI abort needs a beam-free gap at least as long as its 700 ns (10-70 %) rise [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 326].

Note (not in source): for a 474.2 m ring at 8 GeV the flat-top must cover the bunch train, 81 bunches x 18.94 ns = 1.534 us (84 buckets = 1.5905 us), and the field rise must fit in the gap of empty buckets (Section 8). The 1.65 us Booster PFN pulse (Section 3.2 note) and the 1.6 us PD2 pulse satisfy the first condition.

### 4.4 Field quality and emittance growth

J-PARC RCS kicker error analysis [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 465]. A field error $\delta\theta_k$ seen by a bunch that makes one more turn gives

$$(\delta x, \delta x') = (\beta\sin\psi,\ \cos\psi - \alpha\sin\psi)\,\delta\theta_k,\qquad \psi = 2\pi\nu_x,$$

with $\beta$ = 25 m at the kicker, $\nu_x$ = 6.72, and $\alpha$ the Twiss parameter. Table 3.2.2.2.3:

| Source | State | Design target on field error | Emittance increment |
|---|---|---|---|
| Hitting bunch tail | rare | 1 % | 3 to 4 % |
| Flatness | constantly | 1 (to 2) % | 2 to 3 % |
| Instability (charger feedback vs thyratron trigger) | constantly | a few 1e-3 | < 1 % |
| Transverse field error | constantly | 1 % | 2 % |

The downstream septum is designed to accept these errors [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 465].

### 4.5 Repetition rate

Present Booster kickers: 15 Hz design [booster_1973/03_p098-122 p. 117]. J-PARC RCS kickers 25 pps, charging pattern 30 ms ramp, 5 ms hold, 5 ms gap in a 40 ms period [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461, 464-465]. KEK BK and MK kickers 20 pps [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461]. The MI 8 GeV injection kicker is specified for 15 Hz, the Booster rate of the time [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 317]; MI cycle times are integer multiples of the 15 Hz Booster period [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 23]. The sources give no statement on kicker limits at 20 Hz for an 8 GeV ring, on either the ring side or the MI side.

## 5. Septum magnets

- Present Booster, pulsed septum (Table J-II, Section 3.2): 60 in, 8.8 kG peak, 1.1 x 1.1 in gap, copper septum 0.060 in plus 0.030 in iron shield, 20 kA, 460 us half-sine from a capacitor bank; core of 4-mil tape-wound silicon steel. A second magnet of similar build, in series, bends the beam level again after it clears the Booster [booster_1973/03_p098-122 p. 118, 120]. In operation: MP02 (to MI-8) and MP01 (to dump); on the MI-8 side a DC vertical dipole B:VBC1 cancels the angle; on the dump side an upside-down MP01 (ML01) straightens the beam [booster_rookie_book/02_p047-086 p. 66-67].
- The septum sits inside the magnet aperture where $\beta_y$ is maximum and reduces the vertical acceptance: with the septum 15 mm above centre the acceptance is 23 pi mm-mrad [booster_1973/03_p098-122 p. 118]. In 1998: septum plate about 10 mm above the centreline, F magnet vertical aperture about 50 mm, so about 35 mm remain for the beam during injection and acceleration [booster_rookie_book/02_p047-086 p. 67].
- Present Booster in 2019: septum BSE104, plate 4.75 mm thick, bottom 12 mm above the axis, aperture 27.83 mm high x 42.73 mm wide, good field from about 1 mm above the plate (Section 3.2) [kapin_extraction p. 9, 23, 25, 26].
- Septum position, Kapin MAD-X tracking for the present Booster, 16 mm mrad (95 %, normalized), Gaussian, circulating beam on axis [kapin_extraction p. 12, 14, 17, 19]. The loss of the circulating beam on the septum (one turn before the kick) falls as $d_{sept}$ grows; the loss of the kicked beam on the septum plate rises with $d_{sept}$. Values read from figures (approx.):

| Variant | Kick at septum | Circulating-beam loss on septum vs $d_{sept}$ | Kicked-beam loss on septum vs $d_{sept}$ | Usable $d_{sept}$ |
|---|---|---|---|---|
| 1: 0.8 $V_{nom}$, no bump | 19.8 mm | 10 % at 3.3 mm, 1 % at 5.5 mm, 0.06 % at 6.3 mm, 0.02 % at 8 mm | 0.01 % at 7 mm, 0.11 % at 7.8 mm, 0.83 % at 8.5 mm, 10 % at 11 mm | about 8 mm, no safety margin ("practically incompatible requirements") |
| 2: $V_{nom}$, no bump | 24.8 mm | 5.23 % at 3.5 mm, 1.97 % at 5 mm, 0.38 % at 6 mm, 0.06 % at 7 mm, 0.02 % at 7.8 mm, 0 at 8-10 mm | 0 at 10 mm, 0.01 % at 12 mm, steep rise above | 9-11 mm, safety gap about 3 mm |
| 3: 0.8 $V_{nom}$, CPS02 0.5 mrad | 23.5 mm | 10 % at 5 mm, 0.04 % at 10.8 mm, about 0 at 12 mm | 0.01 % at 11 mm, 0.18 % at 12.3 mm, 0.96 % at 12.7 mm | about 11 mm, no safety gap |
| 4: 0.92 $V_{nom}$, CPS02 0.5 mrad | 23.5 mm as printed (plot peak about 26.5 mm) | 4.64 % at 8 mm, 1.63 % at 9 mm, 0.33 % at 10 mm, 0.04 % at 11 mm, 0 at 12.3 mm | 0 at 13 mm, 0.01 % at 14 mm, 0.22 % at 15 mm | about 13 mm, safety gap about 2 mm |

  Rule [kapin_extraction p. 12, 14, 19]: choose $d_{sept}$ between the two loss curves and keep a safety gap of about 2-3 mm for orbit fluctuations from systematic and random errors and for the good-field region that starts about 1 mm above the septum plate. The installed septum bottom is at 12 mm.
- Note (not in source): displacement budget of the 2019 septum. Plate bottom 12 mm, top 16.75 mm (0.66 in on the drawing), good field from about 17.8 mm, aperture top at 16.75 + 27.83 = 44.6 mm, field-region centre about 30.7 mm above the axis. At nominal kick the kicked beam centre is at 24.8 mm and its 95 % half-height 5.9 mm (Section 7.3), so the kicked beam spans about 18.9-30.7 mm: it sits in the lower half of the septum aperture, consistent with the Rookie Book's "about 30 mm to put the beam in the centre of the septum field". The circulating beam (95 % half-height 5.9 mm) has about 6 mm to the plate bottom.
- PD2, pulsed septum: 4 m (effective 4.025 m), 1.08 T, 145.5 mrad, gap 2.54 cm, pole width 5.54 cm, 21.56 kA, 3 kV, 250 us pulse, 125 us current rise; aperture as large as reasonably possible, to relax alignment and to pass some halo [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105, 108].
- J-PARC RCS, DC septa (Section 3.3): DC excitation for mechanical stability; ceramic coil insulation; SUS304 cooling pipes; titanium vacuum ducts (non-ferrous, low activation); requirements for the RCS: large aperture for low loss, radiation protection, durability to avoid maintenance after activation [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467-468].
- Septum thickness: the turn separation must contain the ring vacuum duct thickness (with processing and setting errors), surface magnetic shield, septum conductor clamp, septum conductor, and the extraction duct [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467].
- Beam stay clear (BSC), physical aperture > BSC [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467]:

$$\text{half-width BSC} = \sqrt{\beta\varepsilon} + \eta\,(dp/p) + \text{orbit stability} + \text{orbit adjustment width} + \text{COD},$$

  with $\varepsilon$ the effective emittance (including orbit stability), $\eta$ the dispersion, COD the closed-orbit distortion (3 mm maximum in the J-PARC design).
- Lambertson septa: Nagaitsev-Lebedev 2.85 m, about 1 T, 96 mrad horizontal, rolled about 7 deg [nagaitsev_lebdev_rcs p. 24]; SNS Lambertson after a vertical kick [wei_ring_design/01_p001-028 p. 19]. Septum stray field: needs large aperture, high field and thin septum; worse for a Lambertson; SNS had serious beam distortion from Lambertson stray field [tang_ring_design p. 15].
- J-PARC MR: SM3 is an opposite-field septum, 1.35-1.64 T, 2.3-2.4 m, septum 30 mm [jparc_tdr/10_sec3.3_mr_components p. 549], [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 260].
- Lambertson leakage at injection energy, the reason the present Booster does not extract horizontally: in early 1995 horizontal Lambertson extraction from the Booster was rejected because field leaking into the field-free region would degrade the circulating beam at (400 MeV) injection [main_injector_1994/02_sec2.4_beamlines_transfers p. 50]. A Lambertson in the ring sees the beam at injection energy on every cycle unless it is pulsed.
- Main Injector Lambertson (new design, 1994), Table 3.1-14 [main_injector_1994/06_ch3.1c_magnets p. 218-220]:

| Property | Value |
|---|---|
| Integrated strength | 3.00 T m (1.072 T at 150 GeV) |
| Steel length | 2.80 m (110.25 in); maximum physical length 120 in |
| Gap | 2.0 in high x 14.0 in wide (field region) |
| Septum | 4 mm thick, 90 deg opening angle |
| Turns, conductor, current | 24 turns, 0.730 x 0.730 in, 1806 A max |
| Field uniformity | 0.28 % over +-6 in travel |
| Leakage into field-free region | 10 G, gradient 300 G/m |
| Vacuum | < 1e-8 Torr, in-situ bake 150 C; no beam pipe, laminations in a 0.030 in stainless skin |
| Cross-section | 39.0 in wide x 18.5 in high |

  Design notes: four-lamination design, saddle coils, field-free region on both sides (symmetric stresses, pumping on both sides, possibly less end leakage); "probably the most challenging magnet required for the FMI project"; Lambertsons become loss points and are highly activated, so extra spares are built. Three Lambertsons at each MI extraction point with a quadrupole between the first and second, followed by a C-magnet [main_injector_1994/06_ch3.1c_magnets p. 218, 221].
- MI C-magnet (copy of the F-17 C-magnet), Table 3.1-15 [main_injector_1994/06_ch3.1c_magnets p. 223]: 1.260 T central field, gap 1.6 in x 4.0 in, steel 3.330 m (131.1 in), flange to flange 146.8 in, 3500 A, 12 turns, 75 kW peak at 150 GeV, uniformity < 5 G across 2.0 in; cross-section 15.75 x 15.25 in [main_injector_1994/06_ch3.1c_magnets p. 222].
- MI-10 injection Lambertson: the recycled "A0 Lambertson" of the old 8 GeV line, minor changes only [main_injector_1994/06_ch3.1c_magnets p. 215]; its field region is 44 mm high with a 3 mm iron septum whose lower edge is 9 mm above the MI centreline [main_injector_1994/02_sec2.4_beamlines_transfers p. 62]; 2.286 m (7.5 ft), 35.00 mrad horizontal bend in the 1994 MAD file [main_injector_1994/12_appendix_lattice_files p. 538]; powered at 930 A [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 291].
- Note (not in source): leakage scaled to the replacement ring. A 10 G leak over 2.8 m is 0.0028 T m; at 0.8 GeV ($B\rho$ = 4.881 T m) that is a 0.57 mrad kick on the circulating beam, at 8 GeV 0.094 mrad. The 300 G/m gradient over 2.8 m is an integrated gradient of 0.084 T, a thin-lens focal length of 4.881/0.084 = 58 m at 0.8 GeV. These are the size of effects that led to rejecting a DC Lambertson in the Booster.

Note (not in source): fields at 8 GeV. To bend $\theta$ at 29.65 T m with a septum of length $L$: $B = 29.65\,\theta/L$. 44 mrad over 1.524 m needs 0.856 T; 96 mrad over 2.85 m, 1.00 T; 146 mrad over 4.025 m, 1.08 T; 100 mrad over 2 m, 1.48 T; 48.3 mrad (the MI TDH 2.77 deg) over 1.524 m, 0.94 T. The master prompt limit of 1.4 T is stated for the ring dipoles; the sources do not say whether it applies to septa. Conventional extraction-region magnets in the MI TDH run at 1.07 T (Lambertson), 1.26 T (C-magnet), 0.92 T (EPB) [main_injector_1994/06_ch3.1c_magnets p. 212, 220, 223].

## 6. Orbit bumps and local bumps at the septum

- Present Booster, as built: the closed orbit is bumped downward at the septum with DC dipole correctors [booster_1973/03_p098-122 p. 118].
- Present Booster, 1998 [booster_rookie_book/02_p047-086 p. 68]: (1) "Bexbump", a ramped vertical three-bump of air-core trim dipoles in long straights 2, 3, 4 (12, 13, 14 for the dump), ramped positive at extraction to bring the beam closer to the septum and reduce the kick needed; (2) "double dogleg", four vertical DC dipoles, two upstream and two downstream of the septum, forming two opposite doglegs that put the beam parallel to and about 12 mm below the centreline at the septum. The dogleg amplitude scales as 1/p while the beam size scales as $p^{-1/2}$, so the dogleg matters mainly early in the cycle. Two such systems in the present Booster have significant sextupole components [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105].
- Present Booster, 2019: a vertical dipole VS02 in the corrector package of short straight 02 (CPS02, about 10 m upstream of the septum, between FMAGD02 and FMAGU03), up to about 0.5 mrad, can serve as a bump; in the MAD-X study it raises the kicked orbit at the septum from 19.8 to 23.5 mm at 0.8 $V_{nom}$ and lifts the circulating orbit by about 4 mm at the septum (read from figure), and it moves losses from the F magnet to the D magnet without removing them (F 0.69 %, D 1.47 % with the bump at 0.8 $V_{nom}$; F 10.95 %, D 11.37 % at 0.92 $V_{nom}$) [kapin_extraction p. 16-19]. The 1968 design used bump magnets between the F magnets during the last turns before extraction to reduce the kicker angle [kapin_extraction p. 7].
- PD2: local DC bump in the septum drift (4 magnets of 0.25 m, 0.941 T, 128 turns); at injection the beam is 2 in (50.8 mm) below the septum; the clearance shrinks with energy but stays 90 pi mm-mrad under the septum at extraction. Ramped bumps were judged possibly better, but the cost likely prohibitive. Purpose: collimators, not extraction elements, take the losses [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105, 108].
- Nagaitsev-Lebedev: permanent bump made by displacing quadrupoles (Section 3.5) [nagaitsev_lebdev_rcs p. 23].
- Tang: a slow orbit bump at extraction (using the emittance shrinkage during acceleration) is used in low-intensity rings; at high intensity halo may form; ISIS uses a slow bump from ring correctors without extra loss. Collimation-assisted extraction: bumps at extraction together with transverse collimators that collimate halo at low energy; also reduces the extraction channel and downstream acceptance needed [tang_ring_design p. 15]. Wei: orbit bumps before extraction cost aperture [wei_ring_design/01_p001-028 p. 19].
- Main Injector: local orbit bumps (made by displacing F quadrupoles) move the circulating beam away from the Lambertson septa; at 8.9 GeV the dynamic aperture starts to shrink for bumps above 25 mm, and about 25 mm is expected to be needed; DA versus bump amplitude (at $\beta$ = 70 m) about 129 pi mm mrad at 0 mm, 136 at 10-20 mm, 128 at 25 mm, 112 at 30 mm (read from figure) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 29, 39]. At MI-10 injection the circulating beam is displaced 12 mm down at the Lambertson [main_injector_1994/02_sec2.4_beamlines_transfers p. 59].

Note (not in source): a DC bump of fixed $\int B\,dl$ gives a displacement proportional to 1/p. Between 0.8 GeV and 8 GeV, p rises by 8.889/1.4633 = 6.07, so a DC bump of 10 mm at 8 GeV is 61 mm at 0.8 GeV. PD2: 50.8 mm at 600 MeV becomes 50.8 x 1.219/8.889 = 7.0 mm at 8 GeV. A DC dogleg in a 0.8-8 GeV ring therefore needs aperture for the large low-energy displacement, or the bump must be ramped.

## 7. Lattice requirements: straight length, phase advance, beta at kicker and septum

### 7.1 Space

| Machine | Space used for extraction | Source |
|---|---|---|
| Present Booster | kickers fill one 6 m long straight (4 x 1.118 m, Bexbump magnet between 2nd and 3rd); septum plus two dogleg magnets and a Bexbump in the next long straight, one period (19.76 m) downstream | [booster_1973/03_p098-122 p. 117, 119], [booster_rookie_book/02_p047-086 p. 63, 79, 81] |
| Present Booster, 2019 MAD-X model | L02: five kickers plus IBEX02 and corrector package in about 6.6 m (25.95-32.6 m, drawing); L03: two dogleg magnets, corrector, septum (about 1.5 m), two dogleg magnets, BPM, IBEX03 in about 4 m (48.4-52.4 m, drawing) | [kapin_extraction p. 11] |
| Syphers et al. RCS (570 m, 8 superperiods) | dispersion-free straights of about 20 m per superperiod between achromatic arcs; three superperiods suffice for RF, the others hold injection, extraction and collimation; no extraction layout given | [syphers_eldred_rcs_design p. 36-38] |
| PD2 | two adjacent cell drifts in a 75.4 m zero-dispersion straight; cells 10.777 m with about 7.1 m of free space each; kickers 5 x 1.2 m insertion; septum 4.4 m insertion plus bump pairs (1 m each) | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104, 108], [protondriver2_2002/01_ch01-03_layout_optics p. 25] |
| Nagaitsev-Lebedev | Q10 to Q14, about 17.5 m (four half-cells of 4.19 m): two kicker half-cells, one empty half-cell, one Lambertson half-cell | [nagaitsev_lebdev_rcs p. 22-23] |
| J-PARC RCS | three half-cells of the E insertion, QDX to QFM, about 20 m; quadrupole spacing about 8 m; kicker tanks about 2.5 m and 4.1 m; three septa in about 3.8 m | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153-155] |
| SNS | two dispersion-free drifts plus a doublet, about 20 m from first kicker to Lambertson end; doublet straight drift 12.5 m | [tang_ring_design p. 15], [wei_ring_design/01_p001-028 p. 6] |
| Main Injector (3319 m, 8-150 GeV) | one dispersion-free straight of 52 m (1.5 cells) or 69 m (2 cells) per extraction or injection, with at least 135 deg of phase advance; quadrupole spacing 17.29 m | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18] |

Note (not in source): in the present Booster the long straight is about 5.7 m flange to flange (Section 3.2). With Booster-type magnets the minimum is two drifts of about 5-6 m one cell apart; with PD2 hardware two drifts of 6.0 and 6.4 m; designs with Lambertsons and many kicker modules use 17-20 m. Eldred-Valishev's minimum insertion of 6 m is stated for H- injection or RF, not for extraction [eldred_valishev_rcs p. 18].

### 7.2 Phase advance

| Machine | Kicker to septum phase advance (kick plane) | Source |
|---|---|---|
| Present Booster (1973) | 93 deg vertical, kicker centre to septum lip | [booster_1973/03_p098-122 p. 117] |
| Present Booster (1998) | 102 deg, one period; "a reasonable spacing, though the Booster does not get the peak displacement at the septum" | [booster_rookie_book/02_p047-086 p. 65] |
| Present Booster, 1968 design | about 90 deg | [kapin_extraction p. 7] |
| Present Booster, 1979 (Brown) | L12 kicker to L3 septum, 15 cells, 4.25 x 2pi (90 deg modulo 2pi) | [kapin_extraction p. 22] |
| Present Booster, 2019 MAD-X | about 102 deg (one cell, 0.283 x 2pi per cell) | [kapin_extraction p. 8, 22] |
| PD2 | adjacent cells; arc cell (96 deg, 72 deg); straight cell $(8\pi/15,\ 0.96\cdot2\pi/5)$; "a horizontal phase advance close to 90 deg is convenient for injection and extraction"; moving the kickers one cell upstream gives better phase advance and lower voltage | [protondriver2_2002/01_ch01-03_layout_optics p. 25-26], [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105] |
| SNS | about 100 deg (y) and 140 deg (x) at the Lambertson, from the figure | [tang_ring_design p. 15] |
| Main Injector | 90 deg kicker to Lambertson (extraction, abort) and Lambertson to kicker (MI-10 injection); at least 135 deg per straight; MI-60 fast-spill septa placed about 270 deg upstream of the Lambertsons because the RF fills that straight | [main_injector_1994/02_sec2.4_beamlines_transfers p. 59, 63, 85], [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18], [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 336] |
| J-PARC RCS, Nagaitsev-Lebedev | not printed | |
| General | 90 deg ideal | [trbojevic_transition_design p. 2], [wei_ring_design/01_p001-028 p. 18-19] |
| General (rule) | place the kicker about 90-100 deg of vertical phase upstream of the septum | [kapin_extraction p. 7, 8, 22] (source-page recipe) |
| MI injection (receiving end) | Lambertson and kicker 90 deg apart, bend planes opposite (also in the Syphers et al. MI-22 and MI-30 options) | [syphers_eldred_rcs_design p. 41] |

Note (not in source): PD2 straight cell vertical phase advance is 0.96 x 72 = 69.1 deg per cell (horizontal 96 deg). Kickers in one cell and septum in the next give about 69 deg vertical (sin = 0.93). Moving the kickers one more cell upstream would give about 138 deg vertical (sin = 0.67), which is not better in this simple count, while the source says it gives "better phase advance". The source does not give the phase advances it used, so this cannot be resolved here.

### 7.3 Beta functions and dispersion at the extraction devices

- Present Booster: $\beta_y$ maximum 20.46 m at the D-magnet ends next to the long straight, $\beta_x$ minimum 6.12 m at mid-straight, dispersion 1.841 m at the long straight [booster_1973/01_p001-053 p. 14]; from the Rookie Book figure, $\beta_v$ about 21 m and $\beta_h$ about 6.8 m across the long straight, dispersion about 2.0-2.1 m there [booster_rookie_book/01_p001-046 p. 20]. Note (not in source): $\sqrt{\beta_{y,k}\beta_{y,s}}$ = 20.9 m from the 1973 extraction numbers (Section 3.2) agrees with $\beta_y$ about 20-21 m at both kicker and septum. The MI TDH 8 GeV line starts from the Booster with $\beta_x$ = 6.270 m, $\alpha_x$ = 0.174, $D_x$ = -1.841 m (line sign), $D_x'$ = 0.087, $\beta_y$ = 20.060 m, $\alpha_y$ = 0.050 [main_injector_1994/12_appendix_lattice_files p. 535], the same long-straight values (Section 13).
- Present Booster, measured and modelled near the extraction: beam sizes for 16 mm mrad (95 %, normalized) at 8 GeV, D magnet and septum region (Kapin, MAD-X) [kapin_extraction p. 9]:

| Plane / location | rms (mm) | 95 % (mm) | 99 % (mm) | 100 % (mm) |
|---|---|---|---|---|
| y, D magnet and long straight (septum) | 2.4 | 5.9 | 7.2 | 9.0 |
| x, D magnet | 2.6 | 5.6 | 6.8 | 8.4 |
| x, long straight (septum) | 1.9 | 3.8 | 4.6 | 5.6 |

  Note (not in source): with $\beta\gamma$ = 9.474 at 8 GeV and $\varepsilon_{rms} = \varepsilon_{95}/6$ = 2.67 mm mrad normalized, i.e. 0.281 mm mrad geometric, $\sigma_y$ = 2.4 mm means $\beta_y \approx 2.4^2/0.281$ = 20.5 m, the present maximum $\beta_y$ (20.5 m in Eldred-Shiltsev Table I [eldred_shiltsev_sc p. 2]). $\sigma_x$ = 1.9 mm in the straight means $\beta_x \approx$ 12.8 m if the momentum-spread term is ignored, larger than the 6.1-6.8 m of the 1973 and Rookie Book listings; the source does not say how the horizontal sizes were obtained. The 1968 report draws the beam envelope 1.2 cm full height at the kicker [kapin_extraction p. 7].
- Present Booster ring maxima: $\beta_x$ 33.7 m, $\beta_y$ 20.5 m, $D_x$ 3.2 m [eldred_shiltsev_sc p. 2]. The IPMs in the ring near sectors 03-04 sit at $\beta_x$ = 6.0 m, $\beta_y$ = 20.3 m, $D_x$ = 1.8 m [eldred_shiltsev_sc p. 1, 6]. Note (not in source): these are long-straight values, the same as the 8 GeV line start values ($\beta_x$ 6.27 m, $\beta_y$ 20.06 m, $|D_x|$ 1.84 m).
- 8 GeV extraction line, multiwire location: $\beta_x$ = 16.2 m, $\beta_y$ = 25.9 m, $D_x$ = -1.65 m [eldred_shiltsev_sc p. 6].
- Syphers et al. RCS (570 m): maximum beta 19 m in both planes, maximum dispersion 0.7 m, dispersion-free straights between the arcs, which hold the extraction kickers and septum [syphers_eldred_rcs_design p. 36-37].
- PD2 straight cell: $\beta_y$ 16 m at the cell ends, peak 17.7 m in QD, minimum about 5.8 m; $\beta_x$ 4.0-15.4 m (figure) [protondriver2_2002/01_ch01-03_layout_optics p. 26]; dispersion zero in the straights [protondriver2_2002/01_ch01-03_layout_optics p. 19].
- J-PARC RCS: insertion maximum $\beta$ 26.3 m (table) or about 28.6-30 m at QFM (figures); kicker estimate uses $\beta$ about 25 m at the kicker [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121-122], [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 465]. Zero dispersion in the insertions [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119].
- Nagaitsev-Lebedev: regular FODO cell, thin-lens $\beta_{max}$ about 15 m [nagaitsev_lebdev_rcs p. 4] (the source-page note); envelope figures give 40 pi mm mrad envelopes with half-width 5-15 mm in the extraction region [nagaitsev_lebdev_rcs p. 23].
- Main Injector straights: $\beta$ about 10 m and 60 m at alternate quadrupoles, $|D_x|$ < 0.1 m [main_injector_1994/12_appendix_lattice_files p. 507-508, 510]; the MI-10 injection point is matched to $\beta_x$ = 10.0 m, $\beta_y$ = 60.0 m, $\alpha$ = 0, D = 0 [main_injector_1994/12_appendix_lattice_files p. 538].
- Extraction straights are dispersion-free in PD2, J-PARC RCS, SNS, Nagaitsev-Lebedev and the MI; the present Booster has about 1.8-2 m dispersion in its long straights.

Note (not in source): the conflict between this topic and requirement 10 (minimize peak beta). Kicker strength scales as $1/\sqrt{\beta_k\beta_s}$, so raising beta at kicker and septum reduces kicker voltage; the present Booster gets its small 1.1 mrad kick from $\beta_y \approx 20$ m. With a peak-beta target near 20 m the designer can still place kicker and septum at the local vertical beta maxima.

### 7.4 Aperture of the lattice magnets between kicker and septum (high-field losses)

This is the check requirement 16 asks for: the kicked beam must pass every element between the kicker and the septum, and the extracted beam must clear the first elements after the septum, without scraping. The only reference that quantifies it is Kapin's 2019 MAD-X study of the present Booster [kapin_extraction]. Its setup: MAD-X TWISS for five single trajectories with $y(s=0)$ = 0, +-1.2 mm and +-3.0 mm (rms and 95 % beam edges), then MAD-X TRACK with 10,000 Gaussian particles of 16 mm mrad (95 %, normalized, both planes), started at injection (S24), losses counted on the septum (circulating and extracted beam), on FMAGU03 and on DMAGU03 [kapin_extraction p. 10]. All results assume the circulating beam exactly on the Booster axis [kapin_extraction p. 9, 20].

Kicked trajectory, central particle, read from figures (approx.) [kapin_extraction p. 11, 13, 16, 18]:

| s (m) | Element | Var. 1: 0.8 $V_{nom}$ (1.0 mrad) | Var. 2: $V_{nom}$ (1.26 mrad) | Var. 3: 0.8 $V_{nom}$ + CPS02 0.5 mrad | Var. 4: 0.92 $V_{nom}$ + CPS02 |
|---|---|---|---|---|---|
| 31 | end of L02 | 2 mm | 2 mm | 2 mm | 2 mm |
| 35 | DMAGD02 | 5 mm | 6 mm | 5 mm | 6 mm |
| 37-38 | FMAGD02 | 6 mm | 7 mm | 7 mm | |
| 40 | CPS02, FMAGU03 entrance | 9 mm | 11 mm | 11 mm | 11 mm |
| 43 | FMAGU03 exit | 14 mm | 17 mm | 17 mm | 18 mm |
| 45-46 | DMAGU03 | 19.5-20.5 mm (peak) | 25 mm (peak) | 23.5 mm | 26.5 mm (peak near 47 m) |
| 49.9 | septum | 19.8 mm, y' = -0.2 mrad | 24.8 mm, y' = -0.3 mrad | 23.5 mm | 23.5 mm as printed |

The +3 mm trajectory (95 % edge for $\sigma_y$ about 1.2 mm at the start) peaks about 23 mm (var. 1), 27.5 mm (var. 2), 26 mm (var. 3), 29 mm (var. 4) near s = 46 m. The trajectory between DMAGU03 and the septum is nearly parallel to the axis [kapin_extraction p. 9, 11, 13]. Present half-gaps: F 20.8 mm, D 28.6 mm (Section 3.2).

Losses of the kicked beam on the gradient magnets upstream of the septum, at present half-gaps ($\Delta_a$ = 0) and at the best septum position [kapin_extraction p. 12, 14, 17, 19]:

| Variant | $d_{sept}$ used (mm) | Loss on FMAGU03 (%) | Loss on DMAGU03 (%) | Loss on septum (%) |
|---|---|---|---|---|
| 1: 0.8 $V_{nom}$ | about 8 | 0.04 | 0.01 | about 0.02 circulating, 0.11 extracted at 8 mm |
| 2: $V_{nom}$ | 11 | 8.06 | 2.90 | 0.00 |
| 3: 0.8 $V_{nom}$ + CPS02 | 11 | 0.69 | 1.47 | 0.04 circulating, 0.01 extracted |
| 4: 0.92 $V_{nom}$ + CPS02 | 13 | 10.95 | 11.37 | 0.0 |

Losses versus half-gap increase (d = 11 mm, variant 2) [kapin_extraction p. 14-15]:

| Case | $\Delta_a$ (mm) | F loss (%) | D loss (%) |
|---|---|---|---|
| D enlarged, F unchanged | $\Delta_a(D)$ = 0 / 1 / 1.4 | 8.06 (unchanged) | 2.90 / 0.16 / 0.01 |
| F enlarged, D unchanged | $\Delta_a(F)$ = 0 / 1 / 2 / 3 / 4 / 5 | 8.06 / 2.52 / 0.63 / 0.19 / 0.01 / 0.00 | 2.90 / 7.54 / 9.39 / about 10 / 10.01 / 10.02 |
| F +5 mm, D enlarged | $\Delta_a(D)$ = 0 / 1 / 2 / 3 / 4.3 / 5 (approx.) | 0.00 | 10.02 / 4.61 / 1.63 / 0.45 / 0.03 / 0.01; zero at +6 mm |

Variant 3 (with CPS02): F loss 0.69 / 0.22 / 0.02 / 0.00 % at $\Delta_a(F)$ = 0 / 1 / 2.9 / 4 mm while D rises 1.47 to 2.10 %; then with $\Delta_a(F)$ = 4 mm, D loss 2.10 / 0.63 / 0.12 / 0.03 / 0.01 / 0.00 % at $\Delta_a(D)$ = 0 / 1 / 2 / 3 / 3.8 / 4.5 mm; septum 0.04 % (circulating) and 0.01 % (extracted) [kapin_extraction p. 17]. Variant 4: $\Delta_a(F)$ = 5 mm and $\Delta_a(D)$ = 6 mm remove the F and D losses with 0 % on the septum and a 2 mm safety gap; $\Delta_a(D)$ = 4 mm alone removes the D loss but leaves 11 % on F; $\Delta_a(F)$ = +4 mm alone gives 0 % on F and 22 % on D [kapin_extraction p. 19].

Conclusions printed by the source [kapin_extraction p. 2, 8, 20]:
- Most losses are on the D magnet, some at the exit of the F magnet.
- Enlarging one magnet moves the loss to the other: the beam that passes a wider F is lost on the D.
- To exclude losses on the D and F magnets upstream of the septum, new D and F magnets need half-gaps at least 5 mm larger (full gaps +10 mm); the loss curves can be used if smaller gaps are designed; the established safety gaps are about 2 mm, and larger safety gaps add to the full gaps.
- To preserve the lattice symmetry, two D and two F magnets would be replaced downstream of Long 3; the external height of the D magnet under the extraction pipe is limited by the 2.5 deg rise:

$$L_{new} \le L_{old} - \frac{h_{new} - H_{old}}{\tan\alpha},\qquad \alpha = 2.5^\circ\ (\tan\alpha \approx 0.044),$$

  with $L$ the magnet lengths and $H_{old}$, $h_{new}$ the external heights. A 13 in to 16 in increase shortens a 3 m D magnet to 1.3 m, "too short".
- Related proposals: shorter D magnets lengthen the long straights, give more separation between the doglegs and allow raising the septum (Pellico 2017); a quarter-inch (about 6 mm) larger vertical aperture of the injection D magnet to reduce losses, with shorter length (Bhat 2017); shortened D magnets must keep the lattice symmetric (Seiya) [kapin_extraction p. 4].

Note (not in source): consistency check of the 5-6 mm rule. At nominal kick the central orbit peaks at about 25 mm in DMAGU03 and the 100 % vertical half-size is 9.0 mm (table in 7.3): 25 + 9 = 34 mm against 28.6 + 6 = 34.6 mm. In FMAGU03 the orbit leaves at about 17 mm; 17 + 9 = 26 mm against 20.8 + 5 = 25.8 mm. So the source's answer equals "kicked orbit plus 100 % beam half-size", with no margin for closed-orbit error; the 2-3 mm safety gap of the septum position adds to it.

Note (not in source): general procedure for a new lattice, from the linear optics used on this page. For a kick $\theta$ at phase $\psi_k$ the kicked orbit downstream is
$$y_{kick}(s) = \theta\,\sqrt{\beta_k\,\beta_y(s)}\,\sin\big(\psi_y(s) - \psi_k\big)$$
(the $M_{12}$ element, Section 2; for several kicker modules sum over modules). The half-aperture $a_y(s)$ of every element between kicker and septum, and of the first elements after the septum on the circulating side, must satisfy
$$a_y(s) \ \ge\ |y_{kick}(s)| + y_{bump}(s) + n\,\sigma_y(s) + \Delta y_{COD},\qquad \sigma_y(s) = \sqrt{\beta_y(s)\,\varepsilon_{N,rms}/(\beta\gamma)},$$
with $n$ = 3.7 for the 100 % edge of the Kapin Gaussian (9.0/2.4), $\varepsilon_{N,rms}$ = 16/6 = 2.67 mm mrad for the PIP-II beam, $\beta\gamma$ = 9.474 at 8 GeV, $y_{bump}$ any local bump, and $\Delta y_{COD}$ the closed-orbit allowance (3 mm in J-PARC [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467] and Syphers et al. [syphers_eldred_rcs_design p. 37]). Because $\sin(\psi(s)-\psi_k)$ grows monotonically toward the septum when $\Delta\psi \le$ 90 deg, the worst element is the last one before the septum; with $\Delta\psi$ = 102 deg the displacement passes its maximum about 12 deg of phase before the septum (ignoring the variation of $\beta_y$) (as in the Booster, where the peak is in DMAGU03, not at the septum). In the vertical plane of a FODO lattice $\beta_y$ is large at the D magnets/quadrupoles, so the last defocusing element before the septum is the critical one, as Kapin finds. A design agent can evaluate this inequality from a MAD-X TWISS table with the kicker modelled as a VKICKER (or a thin kick in a SEQUENCE) and an extraction trajectory computed with TWISS and the kick switched on.

Note (not in source): options that the references support for avoiding these losses in a new ring: (a) no main dipoles between kicker and septum, extraction in a dispersion-free straight between arcs [syphers_eldred_rcs_design p. 36] (PD2, J-PARC, SNS, Nagaitsev-Lebedev do the same; only quadrupoles then need the extra aperture, J-PARC found the quadrupole beam ducts to be the transverse limit [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462-463]); (b) larger aperture in the one or two magnets before the septum, sized by the inequality above (present Booster: +5 mm F, +6 mm D half-gap); (c) a larger $\sqrt{\beta_k\beta_s}$ so that the same displacement needs a smaller kick, which does not change the displacement in the last magnet but reduces it earlier in the path; (d) a slow local bump toward the septum, which reduces the kick but costs aperture at injection if it is DC (Section 6); (e) a septum position chosen from the two loss curves with a 2-3 mm safety gap (Section 5). The losses must be compared with the extraction loss budget: 525 W in the present Booster corresponds to 0.6 % of 4.5e12 at 8 GeV and 15 Hz [eldred_shiltsev_sc p. 3]; detailed loss limits are in `collimation_and_beam_loss.md`.

## 8. Beam gap (notch) for the kicker rise time

- Without a gap, one bunch is lost: the present Booster kicker rise (25 ns as designed, about 30 ns in 1998) is longer than the bunch spacing (about 19 ns), so one bunch gets a partial kick and hits the septum [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 63]. The 1973 plan: kick out one bunch at low energy and fire the kicker when the empty bucket passes [booster_1973/03_p098-122 p. 117].
- PIP-II: the Booster bunch train needs a gap of 3 buckets for Recycler/MI injection, made by the linac MEBT chopper [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]; the chopper removes linac bunches at the bucket boundaries plus a "3-bunch extraction gap" [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Nagaitsev-Lebedev: injection into Recycler and MI needs 3-bucket gaps in the MI bunch structure; MI abort and extraction need a 45-bucket abort gap in the MI; the RCS extraction gap is 3 buckets, as in the present Booster [nagaitsev_lebdev_rcs p. 13].
- Present Booster, 2019 [eldred_shiltsev_sc p. 4]: the extraction kicker rise time is about 70 ns, so an empty gap is needed; 3 of 84 bunches are removed at the lowest possible energy by a laser notcher acting on the linac beam right after the RFQ at 750 keV. The notcher is not 100 % efficient and some particles slip into the gap before RF capture, so 400 MeV beam sits in the gap; a kicker clears it about 150 turns after injection, sending 1.4 +- 0.4 % of the beam to a dedicated in-line dump (better interception than the collimators). A resistive-wall-monitor trace shows beam in the gap before clearing (Fig. 5) [eldred_shiltsev_sc p. 4]. Notch clearing is the intensity-independent 1-2 % part of the injection loss [eldred_shiltsev_sc p. 4]. The present Booster bunch count is 81 [eldred_shiltsev_sc p. 2].
- PIP-II and RCS: the PIP-II MEBT chopper removes linac bunches that would land near the separatrix or miss the Booster bucket (up to 60 % of bunches), and "similar functionality will be required in the case of the RCS" [syphers_eldred_rcs_design p. 20-22].
- PD2: a notch equal to the effective kicker rise time is needed, assumed made outside the machine [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104]. Populated buckets at extraction 81 (Table 4.1) [protondriver2_2002/02_ch04_beam_dynamics p. 51] or 82 (Table 5.1.1) [protondriver2_2002/03_ch05_technical_systems p. 55]; Table 2.1 lists 84 bunches [protondriver2_2002/01_ch01-03_layout_optics p. 18].
- Present Booster low-level RF: the DDS allows synchronization of a beam gap to the extraction kicker for low-loss cogged transfer to the MI [booster_rookie_book/01_p001-046 p. 27]. A notcher sits at periods P11/P12 of the present ring [bar_rf_booster_tunnel p. 9].
- J-PARC RCS: bunch gap 350 ns (< 347 ns in the parameter list) for a 257-263 ns rise [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153], [jparc_tdr/13_ch10b_parameter_list p. 751]. J-PARC MR: one bucket of 9 left empty for the fast-extraction kicker [jparc_tdr/10_sec3.3_mr_components p. 541].
- Main Injector (1994-95 design): the MI injection kicker must rise in < 50 ns (1-99 %) and fall in < 150 ns (99-5 %) with a 1.6 us flat-top, so the circulating beam is not disturbed [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316]. The MI design has 498 bunches [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] (Note, not in source: 498 = 6 x 83, one empty bucket per 84-bucket batch). Mixed mode: five batches tightly spaced, the sixth injected into the centre of the 3.2 us gap after them [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 23]. MI abort needs a 700 ns gap in the circulating beam [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 326]. Collider mode: 11 bunches per Booster cycle, the rest of the Booster beam to the Booster dump [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 23-24].
- Gap cleanliness: synchrotrons clean the gap during initial ramping, accumulators with beam-in-gap kickers [wei_ring_design/01_p001-028 p. 5, 12]; in an RCS the beam is pre-chopped at low energy for a clean gap [wei_ring_design/01_p001-028 p. 16]. Particles in the gap during kicker rise are a loss mechanism (accumulators) [tang_ring_design p. 14-15].

Note (not in source): gap arithmetic for h = 84, 474.2 m. One bucket is 18.94 ns at 8 GeV and 22.37 ns at 0.8 GeV. A 3-bucket gap is 56.8 ns at 8 GeV (67.1 ns at 0.8 GeV); the gap keeps its bucket count through the cycle (no transition, fixed h), so its time length shrinks with the revolution period. The kicker field rise (0-100 %, including jitter) must be below about 57 ns: TL kickers of the present type (25-30 ns) fit; the PD2 16.67 Ohm design (68.9 ns field rise) would need 4 buckets (75.8 ns); lumped kickers or J-PARC-type TL kickers (200-300 ns) would need 11-16 empty buckets. 81 filled buckets leave 1.534 us of beam for the kicker flat-top.

Note (not in source): the 2019 rise time of about 70 ns (Eldred-Shiltsev) is longer than 3 buckets (56.8 ns) at 8 GeV, yet the source says 3 empty buckets suffice. The clear time between the tail of the last bunch and the head of the first is the gap plus the empty part of the neighbouring buckets: with the PIP-II bunch length of 8.2 ns (97 %, full), 3 x 18.94 + (18.94 - 8.2) = 67.6 ns; with the 0.2-1 ns rms bunches after rotation (PD2) it approaches 4 x 18.94 = 75.8 ns. So a 70 ns rise fits a 3-bucket gap only for short bunches, and only if "rise" excludes the 0-1 % and 99-100 % tails. For a new ring the budget should be stated as: kicker field rise (0-100 %, including jitter and end-field effect, Section 4.3) at most 3 x 18.94 ns + (18.94 ns - full bunch length).

Note (not in source): the gap serves two kickers. On the ring side the extraction kicker must rise in it; on the MI side the MI-10 injection kicker (rise < 50 ns, 1-99 %) must rise between the previously stacked batch and the new one. With batches placed end to end in the MI, the space between them is the ring's gap, so 3 buckets (56.8 ns at 52.81 MHz) is the smallest whole number of buckets that holds a 50 ns rise; 2 buckets (37.9 ns) would not. The MI TDH (1994-95) used one empty bucket per batch (498 = 6 x 83 bunches), which the 50 ns kicker does not fit unless the MI kicker timing tolerates kicking one bucket; the PIP-II and Nagaitsev-Lebedev 3-bucket gap is consistent with the 50 ns specification. The sources do not state this derivation.

## 9. Extraction losses

- Loss mechanisms in fast extraction: halo lost in the extraction channel (acceptance), kicker misfiring, trigger time jitter, non-flat kicker field, closed-orbit distortion from septum stray field, and particles in the gap during kicker rise [tang_ring_design p. 14-15]. Similar list in Wei: kicker misfiring, residual beam in the gap, lack of transverse or momentum aperture in dispersive parts of the extraction channel, slow rise and non-flat pulse [wei_ring_design/01_p001-028 p. 18].
- Achieved: extraction loss of order 1e-4 when well tuned (ISIS), quoted by PD2 as its expectation [protondriver2_2002/04_ch06-12_loss_injection_civil p. 92]. PD2 loss budget: 10 % at injection, 1 % during ramp and at extraction [protondriver2_2002/01_ch01-03_layout_optics p. 17].
- Present Booster: operating limit 525 W ring-wide, plus BLM trip points in each long and short straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. One partially kicked bunch per extraction without a gap (Section 8). The 525 W is 35 J per cycle at 15 Hz, which equals 13 % loss at injection energy, 1.2 % at transition or 0.6 % at extraction for 4.5e12 [eldred_shiltsev_sc p. 3]. A typical radiation limit is about 1 W per metre of circumference [eldred_shiltsev_sc p. 10-11]. Note (not in source): at 20 Hz and 6.5e12 the 8 GeV beam power is 8 GeV x 1.602e-19 J/eV x 6.5e12 x 20 = 166 kW; 525 W of it is 0.32 %, and 474 W (1 W/m) is 0.29 %.
- Present Booster extraction region, losses on the gradient magnets upstream of the septum [kapin_extraction p. 5, 6]: radiation about 600 mR at 1 ft with PIP at 15 Hz, from scraping of the tail of the transverse distribution in the D magnets; expected to rise about 33 % with PIP-II at 20 Hz; increasing the D magnet aperture from 2.25 in to 3 in is expected to reduce the scraping by about 33 % (Bhat, BD-7088). BLMs at the D magnet exit show high losses, about 1 % (Chaurize). Kapin's MAD-X model gives 0.01-11 % on the D magnet and 0.04-11 % on the F magnet depending on kick and bump (Section 7.4).
- Loss-limited intensity scales with repetition rate as $(15/20)^{1/4}$ = 0.93 in the Eldred-Shiltsev scaling law [eldred_shiltsev_sc p. 11].
- Misfire: J-PARC transport line cannot accept a single-kicker failure at 1 MW with a 400 W limit; SNS and ESS use 14 to 16 kickers [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462]. Nagaitsev-Lebedev: no dedicated abort; the collimators can take an occasional full pulse of 34 kJ [nagaitsev_lebdev_rcs p. 23].
- Downstream losses allowed at 8 GeV in the MI/Recycler (PIP-II Table 2.20, Section 10.3): 0.8 % to the abort, 1.7 % to collimators, 0.5 % uncontrolled [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81].
- Transport lines: J-PARC 3 GeV lines designed for < 1 W/m average (about 0.01 % over 300 m at 1 MW) [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 218]; the 3-50BT line to the MR has a scraper section of three 120 deg cells that scrapes to a beam-core emittance of 54 pi mm mrad, with about 1 % of the beam (450 W at 45 kW) lost on the scrapers [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 225-227]. Collimators in transport lines go at betatron phase $n\pi + \pi/2$ from critical elements such as kickers; kicker-to-target phase near an integer multiple of $2\pi$ [wei_ring_design/01_p001-028 p. 19-20]. Eldred-Valishev: halo from the ramp must be collimated in the transfer line [eldred_valishev_rcs p. 14].
- PD2 8 GeV line shielding: operational loss 3.75e8 p/m/s (0.48 W/m) assumed along a 1000 m line [protondriver2_2002/04_ch06-12_loss_injection_civil p. 91].
- MI TDH 8 GeV line: aperture designed for 40 pi mm mrad and $\Delta p/p$ = 0.2 % with the EPBs near the Booster as the bottleneck; a horizontal and vertical scraper pair in the line limits transverse emittance for studies [main_injector_1994/02_sec2.4_beamlines_transfers p. 51, 54], [main_injector_1994/09_ch3.6_instrumentation p. 362].

## 10. Downstream interface: Main Injector and Recycler

### 10.1 The downstream machines

- Main Injector (MI): mean circumference 3319.419 m, revolution period 11.07 us at $\beta$ = 1, RF harmonic h = 588, RF frequency range 52.813 to 53.104 MHz, injection at 8 GeV kinetic, extraction up to 120 GeV (150 GeV in older text), transition at $\gamma_t$ = 21.6 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159, 174]. MI injection momentum 8.889 GeV/c [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 207, 208]. MI and Recycler both have $\gamma_t$ = 21.6 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88].
- Main Injector as designed (MI TDH, Table 1-1, November 1995 / August 1994) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8-9, 13-14, 18]: circumference 3319.419 m, "seven times the Booster" and 28/53 of the Main Ring; injection momentum 8.9 GeV/c; peak 150 GeV/c; 3e13 protons in 498 bunches of 6e10; h = 588 at 53 MHz, RF 52.8 MHz at injection, 53.1 MHz at extraction, 4 MV from 18 cavities; transverse admittance > 40 pi mm mrad at 8.9 GeV/c (95 %, normalized, both planes, three times the Main Ring); longitudinal admittance > 0.5 eV s; design transverse emittance 12 pi mm mrad; longitudinal emittance 0.2 eV s; 90 deg FODO, $\beta_{max}$ 57 m (58 m in the text), $D_{max}$ 1.9 m, tunes 26.425 / 25.415, $\gamma_t$ 21.8; eight dispersion-free straights; MI-10 (69 m, 2 cells) is the 8 GeV proton injection straight. The MAD printout (September 1994) gives 3319.390644 m total length (survey arc 3319.418686 m), $\gamma_t$ = 21.599969, $\beta_{x,max}$ 60.0 m, $\beta_{y,max}$ 63.1 m [main_injector_1994/12_appendix_lattice_files p. 529, 534].
- Note (not in source): 3319.419/7 = 474.203 m; 3319.390644/7 = 474.1987 m; 3319.418686/7 = 474.2027 m. The 28 mm difference between the MAD total length and the survey arc is 4.0 mm per Booster-length, or about 450 Hz at 52.81 MHz (111 Hz per mm of ring circumference, Section 11.2); the source does not explain the difference (it may be the path-length definition of the curved dipoles). Six Booster batches fill the MI in 0.4 s at 15 Hz; the MI stores at 8.9 GeV for about 35,000 turns while filling [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 11, 28].
- Recycler: shares the MI tunnel, now used as a proton accumulator; under PIP-II its main task is to slip-stack twelve Booster batches and deliver them to the MI in one turn with at least 97 % efficiency [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]. The Recycler circumference is not printed in the sources read for this page.

Note (not in source): 3319.419 / 7 = 474.203 m. At 8 GeV kinetic ($\beta$ = 0.994475), the MI revolution frequency is 0.994475 x 299792458 / 3319.419 = 89.82 kHz and 588 x 89.82 kHz = 52.81 MHz, the lower end of the MI RF range printed above. A 474.2 m ring at h = 84 has 628.71 kHz x 84 = 52.81 MHz at 8 GeV: the same RF frequency, so bunches can be transferred bucket to bucket.

### 10.2 Circumference ratio 1:7 and harmonic number 84

- MI TDH: the MI circumference is seven times the Booster's; six Booster cycles fill the MI, two MI cycles fill the Tevatron [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8]. Its design rule, as summarized on the source page: make the ring circumference an integer multiple of the injector so that injector harmonic and bunch spacing carry over (h = 588 = 7 x 84) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 9]. Cycle times must be integer multiples of the Booster period [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 23]. The LLRF phase-locks the Booster to the MI before transfer [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 311].
- PD2 chose 474.2 m, the present Booster size, giving a 1:7 ratio with the MI and 1:1 with the (antiproton) Accumulator, which simplifies transfers [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 11] (front-matter material summarized on that source page; also [protondriver2_2002/04_ch06-12_loss_injection_civil p. 7, 11]).
- "With circumference ratio PD : MI = 1 : 7 the MI takes 6 PD batches" [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144].
- PD2 harmonic number 84 with 84 bunches; RF 42.08 MHz at 600 MeV injection [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94]. MI harmonic 588 = 7 x 84.
- PIP-II Booster: h = 84; 82 bunches fill 84 buckets (with gap) in the impedance study [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71]; RF 44.7 MHz at 800 MeV injection and 52.8 MHz at 8 GeV extraction [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. 81 bunches per Booster batch in the Recycler stability table (972 = 81 x 6 x 2) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88].
- Six PD2 batches fill 504 of the 588 MI RF buckets; each batch has fewer than 84 bunches, so there are 5 small gaps; assuming 500 filled buckets there is one larger gap of about 84 empty buckets [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159]. The MI cavities "operate with a 1.6 us beam gap and several smaller gaps per turn" [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 164].

Note (not in source): why the circumference and harmonic number are tied to the MI. Bucket-to-bucket transfer needs (a) the bunch spacing of the ring, C_ring/h_ring, to be an integer multiple of the MI bucket spacing C_MI/588 = 5.6453 m, and (b) the ring batch to fit an integer number of times around the MI. With C_ring = C_MI/7 = 474.20 m the MI bucket spacing is C_ring/84, so h_ring = 84 puts one bunch in every MI bucket at the same RF frequency (52.81 MHz at 8 GeV); a divisor of 84 (42, 28, 21, ...) would fill every second, third, ... MI bucket at a sub-harmonic RF frequency. Seven ring batches would fill the MI; six are used, leaving about one batch length for the MI injection and extraction kicker gaps. Other rings satisfying (a) and (b) would have C = 3319.419/n m with n an integer (n = 6: 553.2 m, used with h = 98 by Nagaitsev-Lebedev); in the existing tunnel only n = 7 is possible, and a circumference error of even a few mm changes the RF frequency at fixed energy (see Section 11.2). The references take the 1:7 ratio and h = 84 as given and do not discuss alternatives.

### 10.3 What PIP-II requires of the 8 GeV beam (present Booster upgraded)

Table 2.13 of the PIP-II CDR, Booster performance requirements [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]:

| Performance parameter | Requirement |
|---|---|
| Input (H-) beam energy (kinetic) | 800 MeV |
| Output beam energy (kinetic) | 8.0 GeV |
| Protons per pulse (injected) | 6.7e12 |
| Acceleration efficiency | 97 % |
| Protons per pulse (extracted) | 6.5e12 |
| Beam pulse repetition rate | 20 Hz |
| RF frequency (injection) | 44.7 MHz |
| RF frequency (extraction) | 52.8 MHz |
| Total RF voltage | 1.2 MV |
| Injection efficiency | 98 % |
| Injection time | 0.55 ms |
| Injection turns | 292 |
| Beam emittance (95 %, normalized; $\varepsilon_x = \varepsilon_y$) | 16 mm mrad (printed "16 um") |
| Maximum Laslett tune shift (space charge) | -0.17 |
| Delivered longitudinal emittance (97 %) | 0.1 eV s |
| Delivered momentum spread (97 % full height) | 12.2 MeV |
| Delivered bunch length (97 % full length) | 8.2 ns |

- The longitudinal emittance requirement comes from slip-stacking in the Recycler [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
- Recycler/MI injection needs a gap of 3 buckets in the Booster bunch train, made by the linac MEBT chopper [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]; the chopper removes linac bunches at the bucket boundaries plus a "3-bunch extraction gap" [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Loss limit in the present Booster: operating limit 525 W ring-wide, plus BLM trip points in each long and short straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
- Booster areas to be considered for PIP-II include "Extraction: loss control, timing and beam manipulations" and "Beam quality: MI/Recycler requirements" (Table 2.14) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]. No extraction hardware changes are described in the PIP-II source pages.

Table 1-1 of the PIP-II CDR, high-level goals [pip2_cdr/01_ch1-2.1_goals_linac p. 6]:

| Parameter | PIP | PIP-II | Unit |
|---|---|---|---|
| Booster protons per pulse (extracted) | 4.2 | 6.5 | 1e12 |
| Booster pulse repetition rate | 15 | 20 | Hz |
| Booster beam power at 8 GeV | 80 | 166 | kW |
| 8 GeV beam power to LBNF | N/A | 83-142 (120 GeV / 60 GeV MI operation) | kW |
| Beam power to 8 GeV program | 30 | 83-24 | kW |
| MI protons per pulse (extracted) | 4.9 | 7.5 | 1e13 |
| MI cycle time at 120 GeV | 1.33 | 1.2 | s |
| MI cycle time at 60 GeV | N/A | 0.7 | s |
| Beam power at 60 GeV | N/A | 1 | MW |
| Beam power at 120 GeV | 0.7 | 1.2 | MW |
| Upgrade potential at 80-120 GeV | N/A | 2.4 | MW |

Table 2.20 of the PIP-II CDR, Main Injector/Recycler requirements for 0.9-1.2 MW at 60-120 GeV [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]:

| Performance parameter | Requirement |
|---|---|
| Injection beam energy (kinetic) | 8.0 GeV |
| Extracted beam energy (kinetic) | 60-120 GeV (MI keeps 1.2 MW down to 80 GeV) |
| Protons per pulse (injected) | 7.7e13 |
| Protons per pulse (extracted) | 7.45e13 |
| Slip-stacking efficiency | 97 % |
| Controlled 8 GeV losses to abort | 0.8 % |
| Controlled 8 GeV losses to collimators | 1.7 % |
| Uncontrolled 8 GeV losses | 0.5 % |
| Transition losses | 0.2 % |
| Cycle time | 0.7-1.2 s |
| Beam power | 1.0-1.2 MW |
| Beam emittance (95 %, normalized) | 20 mm mrad |
| Bunching factor | 0.5 |
| Laslett tune shift (injection) | -0.06 |

Note (not in source): 12 x 6.5e12 = 7.8e13, consistent with 7.7e13 injected into the Recycler. The Booster transverse emittance 16 mm mrad (95 %, normalized) is below the 20 mm mrad MI requirement, leaving a 25 % margin for growth in the transfer.

Recycler beam parameters used in stability estimates (Table 2.21) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88]: bunch population 8.2e10; number of bunches 81 x 6 x 2 = 972; transverse emittance 2.5 mm mrad (normalized rms); longitudinal emittance $\sigma_\tau\sigma_E$ = 3.6 meV s (rms); maximal RF voltage 0.125 MV; $\gamma_t$ = 21.6. Space-charge tune shift at Recycler injection ($\gamma$ = 9.5) about 0.1, synchrotron tune about 0.034 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88].

Note (not in source): 2.5 mm mrad rms x 6 = 15 mm mrad (95 % of a 2D Gaussian), within the 20 mm mrad requirement. 972 x 8.2e10 = 8.0e13.

### 10.4 Slip-stacking in the Recycler and why it constrains the ring

- Twelve Booster batches are slip-stacked; the separation needed so that the next Booster batch can be injected in time is 1680 Hz, or 32 MeV, i.e. one Booster batch slippage in one Booster cycle [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82]. With a 15 Hz Booster it was 1260 Hz [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82].
- Slip-stacking RF voltage 140 kV (was 80 kV) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82].
- Figure of merit (Eq. 2.16) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82]:

$$\alpha_{ss} \equiv \frac{\Delta f}{f_s} = 2\,\frac{\Delta E}{H_B},$$

  with $\Delta f$ the RF frequency separation of the two RF systems, $f_s$ the synchrotron frequency, $\Delta E$ the energy separation and $H_B$ the bucket height. (The source writes $\alpha$; it is not the momentum compaction. Here it is written $\alpha_{ss}$.) $\alpha_{ss}$ = 2: buckets overlap 50 % in energy; 4: tangent bucket boundaries; 8: room for a full empty bucket between them. $\alpha_{ss}$ > 5 is adequate in practice. Read from Fig. 2.83 for 1680 Hz (approx.): 60 kV gives 7.9, 80 kV 6.8, 100 kV 6.1, 120 kV 5.6, 140 kV 5.1, 160 kV 4.8, 200 kV 4.3, 240 kV 3.9 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82].
- Largest loss-free contour in the 140 kV bucket at 1680 Hz separation: 0.10 eV s (+-4.2 ns, +-8.0 MeV). For 97 % slip-stacking efficiency, 97 % of the Booster particles must lie inside that contour [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]. This is the origin of the 0.1 eV s (97 %) Booster requirement.
- The Recycler bucket grows 33 % with 20 Hz (larger slip-stacking separation), while the Booster rms emittance should stay the same; the larger bucket-to-emittance ratio should cut slip-stacking loss by more than 2, tentatively from 5 % to 2 % [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64].
- After recapture in the MI with 1.2 MV, two 0.1 eV s bunches in 145 kV buckets 1680 Hz apart become a 0.5 eV s (100 %) bunch (ESME, Fig. 2.90) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 86].

Note (not in source): consequences of the repetition rate. The required frequency separation is $\Delta f = f_{rep} \times$ (one batch slippage per cycle). In the source, 1260 Hz at 15 Hz and 1680 Hz at 20 Hz: 1680/1260 = 1.333 = 20/15. So $\Delta f \approx 84 f_{rep}$ (84 x 20 = 1680, 84 x 15 = 1260), i.e. the bunch pattern slips by one batch (84 buckets of the 53 MHz system, the ring harmonic number) per ring cycle. A replacement ring at a repetition rate other than 20 Hz changes $\Delta f$, the energy separation, the required Recycler slip-stacking voltage and the acceptable longitudinal emittance. A faster ring needs a larger separation; at fixed $\alpha_{ss}$ > 5, the 0.1 eV s contour would change. The PIP-II pages only give the 15 Hz and 20 Hz numbers; Eldred-Valishev state the general rule $\Delta f = h_{RCS} f_{RCS}$ and the 1680 Hz upper limit (Section 11.5) [eldred_valishev_rcs p. 8-9].

### 10.5 What Proton Driver II required of its 8 GeV beam (MI with 1.5e14 per cycle)

Part B of PD2 is about the MI accepting six PD2 batches.

Table 13.1, MI upgrade parameters [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 145]:

| Parameter | Present (2002) | Upgrade |
|---|---|---|
| Injection kinetic energy (GeV) | 8 | 8 |
| Extraction kinetic energy (GeV) | 120 | 8-120 |
| Protons per cycle | 3e13 | 1.5e14 |
| Cycle time at 120 GeV (s) | 1.867 | 1.533 |
| Average beam current (uA) | 2.6 | 16 |
| Beam power (MW) | 0.3 | 1.9 |

- The 2002 Booster delivered 6 batches of at most 5e12 to the MI; the PD2 synchrotron delivers 2.5e13 per batch; 6 PD batches = 1.5e14 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144]. 1.533 s = 23 PD cycles at 15 Hz [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144].
- PD beam power injected into the MI about 0.13 MW [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 201].
- Bunches injected into stationary MI buckets, longitudinal emittance (95 %) at most 0.2 eV s, about 3e11 protons (4.8e-8 C) each [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159].
- Longitudinal match: from a 90 kV bucket (0.78 eV s) in the PD to a 1 MV bucket in the MI. PD bucket contours are strongly distorted by collective defocusing; the resulting shape oscillation gives a few percent emittance growth [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153].
- The transition-free PD bunches are "just over 0.1 eV s", far brighter than MI bunches can be above transition (negative mass instability); they "must be diluted before transition" in the MI (controlled blowup, not modeled) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153, 155]. The MI longitudinal acceptance specification is 0.5 eV s, set by momentum aperture in a classic transition crossing, really about 0.4 eV s because of nonlinearities [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154]. Negative mass instability sets a lower limit near 0.3 eV s at 5x intensity [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154-155].
- MI momentum aperture 2 % nominal, 1.6 % operational [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 157].
- Transverse: "Because the acceptance of the Main Injector at 8 GeV is 40 pi, the normalized transverse beam emittance is also chosen to be 40 pi in PD2" [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 11]. The MI tune-shift calculation uses 95 % normalized emittance 40 pi mm mrad [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148]. NuMI beam parameters in the PD era: normalized transverse emittance 40 pi mm mrad, longitudinal emittance (95 %) 0.2 eV s, momentum acceptance +-0.7 % [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 217].
- MI transient beam loading by one ring batch: the cavity tuning loop cannot follow on the time scale of a 1.6 us Booster batch; for narrow bunches of 3e11, the voltage induced in one MI cavity after 84 bunches is $V_b \approx 84\,\omega\,\Delta q\,R_s/Q$ = 140 kV, above the 110 kV maximum cavity voltage at injection (tuner sparking), so the last bunches would be lost without fast feedback or lower-R/Q cavities [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 195].

MI aperture constraints on the delivered beam [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 211]:

- MI kicker apertures: about 1.3 in V x 3.2 in H (33 mm x 81 mm) for all MI kickers except MI-10 (the 8 GeV proton injection straight), about 1.75 in V x 3.75 in H (44 x 95 mm). Kickers at MI-30, MI-52, MI-60 could go to about 1.55 in V x 3.5 in H without magnet or supply redesign.
- Fig. 20.3: 8 GeV, 95 %, 40 pi beam (label partly unreadable): beam size 21.0 mm V x 49.0 mm H at a quadrupole, 30.0 mm V x 38.0 mm H 4 m from a quadrupole; existing kicker chamber 33.0 x 81.0 mm, proposed 39.9 x 90.6 mm.
- Goal for kicker aperture: 2 in, the MI beam pipe aperture [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 232].
- Quadrupoles upstream of the MI Lambertsons limit the physical aperture during injection and extraction; PD2 proposed large-aperture quadrupoles, bore 83.48 mm to 102.24 mm [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 190].

Note (not in source): the MI aperture at 8 GeV (40 pi mm mrad normalized, PD2 era) is twice the PIP-II MI requirement (20 mm mrad, 95 %, normalized). The PIP-II number is what the MI must operate with at 1.2 MW and low loss; 40 pi is the MI acceptance quoted by PD2. These are different quantities (beam emittance requirement vs acceptance) and do not contradict each other.

### 10.6 Pulse length to the 8 GeV beamlines (Booster Neutrino Beam / MiniBooNE)

- MiniBooNE (Booster Neutrino Beam) baseline: 1.6 us pulses of 5e12 protons at 5 Hz average, 30 kW, extracted by a switch magnet at the downstream end of the MI-8 line [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 222]. The horn and its supply were designed for a 1.6 us spill at 7.5 Hz (operated at 5 Hz); horn current pulse is a half-sine of 140 us width; a 10 us spill has little effect [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 222-223].
- Table 21.3: 8 GeV synchrotron pulse 1.6 us, 2.5e13 protons per pulse; 8 GeV linac via MI or Recycler about 10 us, 1.5e14 [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 225].
- PIP-II: beam power to the 8 GeV program 83 kW (MI at 120 GeV) or 24 kW (MI at 60 GeV) [pip2_cdr/01_ch1-2.1_goals_linac p. 6, 7].

Note (not in source): 1.6 us is one revolution of a 474.2 m ring at 8 GeV (1.5905 us). The 8 GeV beamline expects a single-turn extracted batch.

### 10.7 What the Main Injector handbook required of the Booster beam (1994-95)

Main Injector, 8-150 GeV, 3319.4 m, fed by the Booster at 15 Hz; this is the downstream specification for which the present 8 GeV line and MI-10 injection were built.

| Quantity | Value | Source |
|---|---|---|
| Momentum at transfer | 8.9 GeV/c (8 GeV kinetic) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] |
| Expected Booster batch (after the 400 MeV linac upgrade) | 5 to 7e12 protons, 20 to 30 pi mm mrad (95 %, normalized), about 0.2 eV s | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8] |
| Batches per MI cycle | 6 (fill in 0.4 s at 15 Hz); 1 for antiproton production; 12 Booster cycles of 11 bunches for collider protons | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 10-11, 23] |
| Bunch intensity, bunches | 6e10 per bunch, 498 bunches, 3e13 per MI cycle | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] |
| MI transverse admittance at 8.9 GeV/c | > 40 pi mm mrad (95 %, normalized), both planes; tracking DA 127 +- 4 pi mm mrad | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 29] |
| Transverse emittance used in MI impedance and IBS estimates | 20 pi mm mrad (95 %, normalized) | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114, 116] |
| Transfer dilution budget | 1 pi mm mrad from lattice design errors + 2 pi mm mrad operational, for 20 pi beams | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114] |
| MI bucket area at injection | at least 0.2 eV s to accept Booster beam; 0.5 eV s maintained in the 120 GeV cycle; 1.0 eV s possible (150 kV per cavity limit, tuner sparking) | [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303] |
| MI momentum spread at injection | +-0.2 % (95 % half width) | [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303] |
| MI longitudinal admittance | > 0.5 eV s | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] |
| Booster longitudinal emittance (1994 operation) | about 0.06 eV s; 0.1 eV s (the handbook's Table 1.1) "a little optimistic"; Booster bucket area limited to about 0.08 eV s early in its cycle | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114] |
| Longitudinal emittance used in MI impedance estimates | 0.1 eV s at 8.9 GeV | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116] |
| Required before MI transition | about 0.2 eV s, reproducibly (negative-mass instability); 0.2 eV s crosses with 10-15 % dilution | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114] |
| Old (1990 CDR) assumption | 0.4 eV s from the Booster | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89] |
| MI space-charge tune shift at 8.9 GeV | incoherent -0.086 (V), -0.041 (H) with 6e10 per bunch, 20 pi | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 118] |

- Section 2.8 of the MI TDH [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114]: the best opportunities to reduce emittance, or to trade longitudinal against transverse, are in or before the Booster; the Booster transverse emittance is less than the CDR assumed and "should be preserved (care in transfer, avoid transverse instabilities)". The principal concern was that the Booster longitudinal emittance is too small, not too large; the most effective simple dilution in the MI is to inject with a phase error about equal to the bunch half-width.
- MI TDH conflict: Table 1-1 gives a longitudinal emittance of 0.2 eV s [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9], section 2.8 quotes "Table 1.1" as 0.1 eV s [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114]. Transverse: 12 pi (Table 1-1, MI emittance) vs 20-30 pi (expected Booster batch, p. 8) vs 20 pi (section 2.8, 2.9).
- Note (not in source): for a transition-free replacement ring the MI picture is unchanged: the MI still crosses transition at $\gamma_t$ = 21.6-21.8, so whatever the ring delivers must be blown up to about 0.2 eV s (or more) in the MI before its transition, unless the Recycler slip-stacking path is used (Section 10.4, which ends with 0.5 eV s bunches after MI recapture). A small longitudinal emittance from the ring is not a problem for the MI, which has the means to dilute; a large one (above 0.2 eV s per 53 MHz bunch at MI injection, or above the 0.10 eV s slip-stacking contour) is.

### 10.8 The 8 GeV line (Booster L3 to MI-10)

Two designs are printed; they differ at the Booster end.

| Item | 1994 design (TDH(94), MAD file of 13 May 1994, Table 2.4-1, Ch. 3.1 Aug. 1994) | 1996-97 design (sec. 2.4.1 Dec. 1996, Ch. 3.1A Feb. 1997; built) |
|---|---|---|
| Extraction from the Booster | horizontal (Lambertson), implied by the horizontal EPBs at the line start and by the 1996 text | vertical, existing system, pulsed septum in L3, 2.77 deg up |
| First elements | 2 EPB (3.048 m, +0.0892 rad each, horizontal), 4 SQA (Q800-Q803), 2 EPB (+0.0689 rad), B3 down (-0.0552 rad), Q804-Q809, B3 back | VBC1 (5 ft EPB, vertical, levels at +0.50 m); 10 ft EPB 6.54 deg H; vertical EPB dogleg 6.54 deg down and back; EPB 6.54 deg H; 2 PDV permanent dipoles 3.16 deg down, 59.28 m descent, 2 PDV back |
| Arc | 55 recycled Main Ring B2 dipoles (0.20 T), 3Q52/BQA quads | 45 PDD + 65 PGD permanent magnets, 1.10 deg each, 90 deg FODO, 495.46 m; reverse-bend section 58.83 m (2 cells of 84 deg, PQP quads) |
| Final bend into MI | A0 Lambertson, 35 mrad | A0 Lambertson, 2.00 deg |
| Length | 756.328 m (MAD); 760 m (list p. 47) | 756 m |
| Sources | [main_injector_1994/12_appendix_lattice_files p. 535-542], [main_injector_1994/02_sec2.4_beamlines_transfers p. 87-88], [main_injector_1994/06_ch3.1c_magnets p. 212-215] | [main_injector_1994/02_sec2.4_beamlines_transfers p. 50-54], [main_injector_1994/06_ch3.1c_magnets p. 228-241] |

Optics and aperture statements of the 1996 text [main_injector_1994/02_sec2.4_beamlines_transfers p. 51, 54]:

- Booster matching section: ten SQ-series quadrupoles (final configuration 4 SQA, 4 SQC, 2 SQF), individually powered, "match Booster lattice functions to the standard FODO values". The doublet just downstream of the extraction point only constrains the amplitude of the extracted beam; the next 8 quads do the match; the 6 quads in the vertical drop give about 360 deg of vertical phase advance so the matching section is achromatic. Vertical dispersion does not exceed 1.20 m.
- Largest beam: $\beta$ about 68 m in the matching section; with 40 pi mm mrad normalized the beam is +-17 mm, well inside the 3.5 in pole-tip diameter of the SQ quads.
- The 4 EPB dipoles are the aperture bottleneck, about equally at each: non-bend plane, 95 % full beam width about 1.0 to 1.25 in against a 1.40 in nominal interior pipe; bend plane, sagitta 1.71 in, so 2.5 to 3.0 in of aperture are needed and 3 in consumes the whole EPB good-field region.
- Arc: about 90 deg per cell, $\beta_{max}$ 47 m, horizontal dispersion 0.12 to 3.71 m, beam < +-16 mm for 40 pi and $\Delta p/p$ = 0.2 %, pipe 48 mm (V) x 92 mm (H).
- Correction: BPM at every cell boundary plus extra BPMs around the EPBs; Main Ring correctors give 580 urad (H) and 335 urad (V) at 8.9 GeV/c and 5 A. The permanent-magnet arc is steered by moving gradient magnets (+-1 in float; 614 urad per cm).
- Note (not in source): the 1996 text's "beta ~68 m" and "vertical dispersion does not exceed 1.20 m" equal the maxima of the May 1994 MAD printout ($\beta_{y,max}$ 68.18 m, $D_{y,max}$ 1.204 m) [main_injector_1994/12_appendix_lattice_files p. 538], although the 1994 line has no vertical bend at the Booster end. Either the matching-section optics were kept, or the text reuses the 1994 numbers; the sources do not say which.

Line hardware relevant at the Booster end:
- 1994 dipoles (Table 3.1-12) [main_injector_1994/06_ch3.1c_magnets p. 212]: EPB 3.048 m, 38.1 mm gap, 0.92 T, 895 A, 4 used ("the tight geometry of the existing Booster enclosure and the need for a wide aperture suggested the use of these dipoles", p. 213); B2 6.071 m, 50.8 mm gap, 0.20 T at 8 GeV, 55 used; B3 6.071 m, 76.2 mm gap, 0.28 T, 2 used (vertical drop of 3.3 m). The EPB circuit is listed at 1077 A in Chapter 3.3 [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 291].
- 1994 quadrupoles (Table 3.1-13) [main_injector_1994/06_ch3.1c_magnets p. 214-215]: SQA 16.58 in (0.421 m) steel, 16.3 T/m max, 388 A, 16 used (from the Antiproton Source design); BQA 52 in, 37 used.
- 1997 permanent magnets (Table 3.1A-1) [main_injector_1994/06_ch3.1c_magnets p. 228]: PDD horizontal dipole 97 in magnetic, 0.56953 T m, 45 installed; PDV vertical dipole 140 in, 0.8220 T m, 4; PGD gradient dipole 157.5 in, 0.56953 T m + 1.851 T m/m, 65; PQP quadrupole 20 in, 1.481 T m/m, 9. Beam pipe elliptical about 1.8 in (V) x 3.9 in (H) inside; good field +-1.0 in at 0.1 % [main_injector_1994/06_ch3.1c_magnets p. 230-231].
- Vacuum: gate valve at 809 separates the 8 GeV line from the Booster (upstream of 809 under Booster control); line chamber 3.875 x 1.955 in outside [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 261-262]. Quadrupole power: section 1 (Booster match) 3 SQA, 5 SQC, 2 SQF individually set; section 2 permanent magnets; section 3, 6 SQA to match the MI [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 291].
- Note (not in source): matching reach of an SQA at 8 GeV: integrated gradient at maximum 16.3 x 0.421 = 6.9 T, $kL$ = 6.9/29.65 = 0.23 m$^{-1}$, focal length >= 4.3 m. A new ring with different extraction Twiss could be rematched by the ten individually powered quads within these strengths; the sources do not test any other input Twiss.

Civil geometry at the Booster end [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, 562, 569]:
- Start of the 8 GeV line ("injection point" on drawing AS-9): X = 99511.38859 ft, Y = 99309.84165 ft; Booster ring centre X = 99727.04 ft, Y = 99430.64 ft. Note (not in source): distance 247.18 ft = 75.34 m, against the 75.47 m mean radius of a 474.2 m ring.
- Beam elevation at the Booster 726.552 ft (726.58202 ft on AS-1; the 1994 MAD survey starts at z = 726.58203 ft [main_injector_1994/12_appendix_lattice_files p. 539]), 4.05 ft = 1.235 m above the Booster enclosure floor (722 ft 6 in); the line descends to 715.72 ft at the MI.
- New 8 GeV enclosure abutting the Booster enclosure: 11 ft wide x 8 ft high, floor 720 ft 6 in, 2 ft below the Booster floor; Booster ring enclosure 10 ft 0 in x 8 ft 0 in inside (12 ft outside) at the connection.

### 10.9 Main Injector injection at MI-10 (receiving end)

[main_injector_1994/02_sec2.4_beamlines_transfers p. 59, 62], [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316-317]:

- MI-10 is a 69 m dispersion-free straight holding the horizontal injection Lambertson and the vertical kickers. The recycled A0 Lambertson sits at the MI defocusing quad 17 m upstream of the straight centre; that quad is rotated by 90 deg for vertical aperture (good field +-6 cm vertically).
- The injected beam approaches horizontally at about 35 mrad so its pipe clears quad Q100. At the Lambertson entrance it is 39 mm horizontally from the MI centreline and 34 mm above it; the circulating beam is displaced 12 mm down. The Lambertson field region is 44 mm high, the iron septum 3 mm thick with its lower edge 9 mm above the centreline; injected and circulating centres are 46 mm apart. The Lambertson is rolled about 2.5 deg to cancel the off-axis kick of the downstream quad.
- Three kicker modules 90 deg downstream of the Lambertson, just upstream of Q103, give 1.03 mrad (sec. 2.4) or 1.05 mrad (Ch. 3.5) of vertical kick onto the closed orbit.

MI 8 GeV proton injection kicker, WBS 1.1.6.1.1 [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316-317]:

| Item | Value |
|---|---|
| Beam aperture | 101.6 mm (H) x 50.8 mm (V) |
| Kick | 1.05 mrad vertical, $\int B\,dl$ = 0.309 kG m |
| Field rise (1-99 %) / fall (99-5 %) | < 50 ns / < 150 ns |
| Flat-top, flatness | 1.6 us, +-1 % |
| Magnets | 3, 25 Ohm, 1200 A, 0.136 kG, magnet field rise 22 ns; gap printed 111.1 mm high x 63.5 mm wide (probably swapped) |
| Supplies | 3, 30 kV, 1200 A, 25 Ohm, 1.6 us pulse, 15 Hz |

Note (not in source): 1.05 mrad x 29.65 T m = 0.0311 T m = 0.311 kG m, consistent. The 1.6 us flat-top matches one 474.2 m ring turn (1.5905 us); the 50 ns rise matches the 3-bucket gap (Section 8). A ring delivering batches longer than 1.6 us, or with a gap shorter than about 50 ns, does not fit this kicker. The sources do not give the PIP-II era Recycler injection kicker parameters.

### 10.10 Downstream interface in the 2.4 MW upgrade path (Syphers et al., 2022)

An alternative downstream configuration, in which a new RCS replaces the Booster and the Recycler is retired [syphers_eldred_rcs_design]:

- RCS: 2 GeV injection (PIP-II linac extended), 8 GeV extraction, 20 Hz, 35e12 per pulse, 95 % normalized emittance 24 mm mrad, circumference at most 570 m (570 m in the example), RF 50.326-52.812 MHz, 1.2 MV, h = 101 "if the 53 MHz RF structure is kept" [syphers_eldred_rcs_design p. 15, 32, 33, 38].
- MI: 5 RCS batches, 175e12, boxcar-stacked directly in the MI; no slip-stacking; the Recycler "is no longer needed as a storage ring", parts of it are kept as an MI transfer line if the RCS stays at 8 GeV; MI cycle 1.4 s (0.9 s with a 600 GeV/s ramp), 2.4 MW at 120 GeV [syphers_eldred_rcs_design p. 11, 15, 32, 48, 50-51]. New MI RF 52.617-53.104 MHz, 2.7 MV accelerating, 4.8 MV peak [syphers_eldred_rcs_design p. 43].
- Bunch-to-bucket: "RCS circumference and extraction RF frequency are expected to be a sub-harmonic of the MI (h = 588) for synchronous bunch-to-bucket box-car injection" [syphers_eldred_rcs_design p. 41]. Note (not in source): 588/101 = 5.82 is not an integer and 570 m x 5.82 = 3319 m only approximately (3319.419/570 = 5.824); the source does not explain how h = 101 at 570 m meets the sub-harmonic condition. For the 474.2 m ring the condition holds exactly with h = 84 (Section 10.2). 5 x 101 = 505 of 588 MI buckets filled.
- 8 GeV extraction "lets the existing Booster-MI transfer line infrastructure be reused" [syphers_eldred_rcs_design p. 32]; the RCS extraction line connects to the existing 8 GeV tunnel that reaches MI-10 [syphers_eldred_rcs_design p. 41]. A 12 GeV option cannot reuse the MI-8 line and Recycler injection and needs a new line directly into the MI [syphers_eldred_rcs_design p. 40].
- MI injection point moves: MI-10 becomes the DUNE extraction area, so MI injection must use MI-22 or MI-30; direct 8 GeV injection into the Recycler or MI is geometrically constrained to MI/RR-10 [syphers_eldred_rcs_design p. 10, 41]. MI injection uses a Lambertson and a kicker 90 deg apart in betatron phase with opposite bend planes. Examples: MI-10 (kicker upstream of Q104, Lambertson upstream of Q102); MI-30 (vertical Lambertson at Q306, horizontal kicker at Q308; transfer RR-30 to MI-30 with Q801-Q805, VUP1, VDN2, trim quads, mirror magnets, GM232A,B, MIVLAM rolled near Q306, Fig. 18); MI-22 (vertical kicker upstream of Q223; a Lambertson upstream of Q221 may be blocked by the tunnel wall, so a vertical C-magnet or DC septum is considered) [syphers_eldred_rcs_design p. 41-42].
- Pulse structure of an RCS is fixed by its circumference [syphers_eldred_rcs_design p. 12]. The 8 GeV beamline could take about 1.2 MW (not concurrently with 4 MW MI operation); the RCS would give 0.75 MW at 8 GeV concurrent with the 120 GeV MI program [syphers_eldred_rcs_design p. 8, 32].
- MI space charge: with 2 GeV injection and 24 mm mrad the RCS tune shift is 0.2; the same RCS at 0.8 GeV injection would have -0.62 [syphers_eldred_rcs_design p. 33]. The MI-side tune shift of a high-intensity 8 GeV source is in Section 12 (Eldred-Valishev).

Note (not in source): what changes for a 474.2 m replacement if the downstream path is boxcar stacking in the MI (Syphers et al.) instead of slip-stacking in the Recycler (PIP-II): the 0.1 eV s (97 %) limit and the 1680 Hz (84 x $f_{rep}$) limit apply only to slip-stacking (Sections 10.4, 11.5), so they no longer bind; the MI bucket and acceptance limits of Sections 10.7 and 12 remain; 7 x 474.2 m = $C_{MI}$, so at most 6 batches fit with a gap for the MI kickers (Section 11.1). The master prompt (requirement 13) names the Recycler as destination, so the PIP-II path is the reference case on this page.

## 11. Longitudinal match: bunch structure, RF frequency, emittance

### 11.1 Bunch train and intensity per pulse

| Design | Energy, C, $f_{rep}$ | Extracted per pulse | Bunches (of 84 buckets) | Per bunch | Batches into MI/Recycler | Source |
|---|---|---|---|---|---|---|
| Present Booster (PD2 era) | 8 GeV, 474.2 m, 15 Hz | 5e12 | 84 | 6e10 | 6 into MI | [protondriver2_2002/01_ch01-03_layout_optics p. 18], [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144] |
| Booster as foreseen by the MI TDH (1994-95) | 8 GeV, 474.2 m, 15 Hz | 5-7e12 | 83 per batch (498 = 6 x 83 in the MI, Note) | 6e10 | 6 into MI (3e13) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8-9] |
| PIP (2013) | 8 GeV, 474.2 m, 15 Hz | 4.2e12 | | | | [pip2_cdr/01_ch1-2.1_goals_linac p. 6] |
| Present Booster (2019 studies) | 0.4-8 GeV, 474.2 m, 15 Hz | 4.5e12 nominal (up to about 7e12 in studies) | 81 (3-of-84 gap) | about 5.6e10 (Note) | | [eldred_shiltsev_sc p. 2, 4] |
| PIP-II Booster | 0.8-8 GeV, 474.2 m, 20 Hz | 6.5e12 (6.7e12 injected) | 81 (3-bucket gap); 82 in impedance study | 8.2e10 (Recycler table) | 12 slip-stacked in Recycler, 7.7e13 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 64, 71], [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81, 88] |
| PD2 | 0.6-8 GeV, 474.2 m, 15 Hz | 2.5e13 (2.8e13 injected) | 84 (Table 2.1); 81 or 82 populated | 3e11 | 6 boxcar into MI, 1.5e14 | [protondriver2_2002/01_ch01-03_layout_optics p. 17-18], [protondriver2_2002/02_ch04_beam_dynamics p. 51], [protondriver2_2002/03_ch05_technical_systems p. 55] |
| Nagaitsev-Lebedev | 2-8 GeV, 553.2 m, 10 Hz | 2.6e13 | h = 98 | | 1.6e14 to the MI per MI cycle; boxcar stacking (Eldred-Valishev Table 1) | [nagaitsev_lebdev_rcs p. 2-3], [eldred_valishev_rcs p. 7] |
| Eldred-Valishev, 474 m case | 8 GeV, 474 m, 15 Hz | 21e12 | | | 6+6 slip-stacked, 250e12 | [eldred_valishev_rcs p. 11] |
| Syphers et al. RCS | 2-8 GeV, 570 m, 20 Hz | 35e12 | h = 101 | | 5 boxcar into MI, 175e12, no Recycler | [syphers_eldred_rcs_design p. 15, 32, 33, 41] |

Note (not in source): 6.5e12 / 81 = 8.0e10 per bunch; 12 x 6.5e12 = 7.8e13. PD2 2.5e13 / 82 = 3.05e11. Present Booster 4.5e12 / 81 = 5.6e10.

- MI cycle with PIP-II: 1.2 s at 120 GeV, 0.7 s at 60 GeV [pip2_cdr/01_ch1-2.1_goals_linac p. 6]. PD2 MI cycle 1.533 s = 23 PD cycles at 15 Hz [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144].
- Batch-count conditions for $n_1 + n_2$ slip-stacked batches in the MI [eldred_valishev_rcs p. 9]: $C_{RCS}(n_1+1) \le C_{MI}$ and $C_{RCS}\max[n_1,n_2] + L_{kick} \le C_{MI}$, with $C_{MI}$ = 3319 m and $L_{kick}$ about 1000 ns (300 m) for the MI 120 GeV fast-extraction kicker. A 474 m ring gives 6+6 batches (Fig. 7, Table 2) [eldred_valishev_rcs p. 10-11]. Required RCS intensity for 2.4 MW at 474 m: about 23.4e12 (12 Hz), 20.8e12 (15 Hz), 18.8e12 (20 Hz), read from Fig. 7 [eldred_valishev_rcs p. 10].

Note (not in source): for 474.2 m, $7 \times 474.2$ = 3319.4 m equals $C_{MI}$, so the first condition holds with equality for $n_1$ = 6; $6 \times 474.2 + 300$ = 3145 m < 3319 m.

### 11.2 RF frequency at extraction and synchronization with the MI

- The present Booster runs at h = 84, 37.8 to 52.8 MHz; at extraction 52.81 MHz, the MI frequency 52.813 MHz [booster_rookie_book/01_p001-046 p. 3, 26, 33]. The 1973 design already had the Booster RF at 8 GeV equal to the 53 MHz of the Main Ring for synchronous bunch transfer [booster_1973/01_p001-053 p. 4].
- Cycle: injection, capture and bunching 2 ms; acceleration about 29 ms; phase locking to the MI and extraction, final 2.5 ms [booster_rookie_book/01_p001-046 p. 26]. Phase lock: bucket-to-bucket transfer through the 8 GeV line; when the RF sweeps through about 52.805 MHz a crystal filter triggers the phase lock, below the MI 52.813 MHz; the Booster frequency then moves up to the MI frequency and locks; radial-position feedback is disabled during this time [booster_rookie_book/01_p001-046 p. 34].
- MI TDH: MI RF 52.8 MHz at injection, 53.1 MHz at extraction, h = 588 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; the LLRF functions include "Booster phase locks to MI" [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 311]; MI injection RF in tracking: 18 cavities at 0.0218 MV each (0.39 MV total) at 8.9 GeV [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27]; 400 kV used in impedance estimates [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116].
- Flattening the magnet ramp at extraction helps matching to the MI RF buckets [eldred_valishev_rcs p. 17].
- BAR to Booster transfer was also planned as single turn, bucket to bucket [bar_rf_booster_tunnel p. 14].

Note (not in source): the ring RF frequency at fixed energy is $f_{RF} = h\beta c/C$, so an orbit-length error $\Delta C$ shifts it by $-f_{RF}\Delta C/C$ = -111 Hz per mm at 52.81 MHz. The present Booster phase lock starts 8 kHz below the MI frequency. No source gives a tolerance on the circumference of a new ring.

### 11.3 Longitudinal emittance, bunch length, momentum spread

| Design / requirement | Longitudinal emittance | Bunch length | Momentum or energy spread | Source |
|---|---|---|---|---|
| Present Booster (2002) | 0.1 eV s | | | [protondriver2_2002/01_ch01-03_layout_optics p. 18] |
| PIP-II Booster, delivered | 0.1 eV s (97 %) | 8.2 ns (97 %, full) | 12.2 MeV (97 %, full height) | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| Recycler slip-stacking (origin of the PIP-II number) | 97 % of particles in the 0.10 eV s contour of a 140 kV bucket at 1680 Hz | +-4.2 ns | +-8.0 MeV | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84] |
| PD2 specification at extraction | 0.2 eV s (95 %) | 1 ns rms | momentum acceptance +-1 % | [protondriver2_2002/02_ch04_beam_dynamics p. 51], [protondriver2_2002/01_ch01-03_layout_optics p. 19] |
| PD2 simulated | 0.07 / 0.10 / 0.08 eV s (95 %) for sine / minimum $\dot p$ / minimum RF power ramps | | | [protondriver2_2002/02_ch04_beam_dynamics p. 52] |
| MI TDH (1994-95): MI accepts | bucket area at least 0.2 eV s at injection (0.5 used, 1.0 possible); MI longitudinal admittance > 0.5 eV s; MI emittance 0.2 eV s (Table 1-1) | rms 1.24 ns at 8.9 GeV (impedance estimates) | +-0.2 % (95 % half width) at injection | [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303], [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9], [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 124] |
| Booster delivered, 1994 (MI TDH) | about 0.06 eV s (0.1 eV s in the handbook's Table 1.1 judged optimistic; about 0.2 eV s expected after the linac upgrade, p. 8) | | | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114], [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8] |
| MI in the PD2 era | at most 0.2 eV s (95 %) per bunch injected; MI longitudinal acceptance 0.5 eV s spec, about 0.4 eV s real | | MI momentum aperture 2 % nominal, 1.6 % operational | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154, 157, 159] |
| Nagaitsev-Lebedev | 0.35-0.4 eV s (up to 0.6), blown up during acceleration to match the Recycler | | | [nagaitsev_lebdev_rcs p. 12] |
| Eldred-Valishev slip-stacking in the MI | 0.2 eV s works if $\Delta f \ge$ 750 Hz (with a second-harmonic cavity) | | momentum span within 0.6 % for $\Delta f \le$ 1680 Hz | [eldred_valishev_rcs p. 9] |
| MI bucket area above transition | at least 2.0 eV s | | | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84] |

- Why the values differ: PIP-II slip-stacks in the Recycler, which sets the 0.1 eV s (97 %) limit [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]. PD2 and the ICD-2 design (Nagaitsev-Lebedev) use boxcar stacking [eldred_valishev_rcs p. 7], which allows larger emittance. Bunches from a transition-free ring are "just over 0.1 eV s" and must be diluted in the MI before its transition crossing (negative-mass instability) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153, 155]; negative-mass instability sets a lower limit near 0.3 eV s at 5 times intensity [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154-155]. After slip-stacking and MI recapture with 1.2 MV, two 0.1 eV s bunches become one 0.5 eV s (100 %) bunch [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 86].

Note (not in source): an upright ellipse of full length 8.2 ns and full height 12.2 MeV has area $\pi \times 4.1\,\mathrm{ns} \times 6.1\,\mathrm{MeV}$ = 0.079 eV s, consistent with 0.1 eV s (97 %). 12.2 MeV full at 8.938 GeV total energy is $\Delta E/E$ = +-6.8e-4, i.e. $\Delta p/p$ = +-6.9e-4 ($\Delta p/p = \Delta E/(\beta^2 E)$). The 8.2 ns bunch occupies 43 % of the 18.94 ns bucket.

### 11.4 Longitudinal matching at transfer

- PD2: about 90 kV in the ring makes a 0.8 eV s bucket matched to about 1 MV in the MI, the same as the present Booster-MI transfer; the bucket cannot be made much smaller and still give control and an acceptable shape [protondriver2_2002/02_ch04_beam_dynamics p. 53]; written elsewhere as a 90 kV (0.78 eV s) bucket into a 1 MV MI bucket, with a few percent emittance growth from shape oscillation [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153]. Bunch rotation with 1 MV at the end of the cycle gives 0.2 ns rms bunch length and about +-0.8 % momentum spread (Figs. 4.9, 4.10) [protondriver2_2002/02_ch04_beam_dynamics p. 53-54].
- Present Booster: for slip-stacking in the Recycler the bunch is rotated to reduce the momentum spread, by quadrupole excitation of synchrotron oscillations (RF voltage modulated at twice the synchrotron frequency); near extraction a snap rotation follows: about 2 ms before the end of the cycle the RF voltage is raised slowly to 650 kV and dropped quickly to 130 kV [eldred_shiltsev_sc p. 2-3]. Longitudinal emittance (95 %) about 0.08 eV s at injection, growing somewhat over the cycle [eldred_shiltsev_sc p. 2]. Matching into the Recycler slip-stacking buckets by bunch rotation is imperfect; a second-harmonic RF system could help, and ample second-harmonic voltage could also match at extraction [eldred_valishev_rcs p. 18].
- Nagaitsev-Lebedev: dual-harmonic RF (h = 98 and 196); second-harmonic voltage reduced in the second half of the cycle to match the Recycler RF, which has no second harmonic at injection [nagaitsev_lebdev_rcs p. 12].
- J-PARC: RCS to MR longitudinal matching uses dual harmonic in the MR (capture 140 kV at h = 9 and 91 kV at h = 18) [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 276].
- MI transient beam loading by one ring batch (PD2 intensity): about 140 kV induced per MI cavity after 84 bunches of 3e11, above the 110 kV maximum at injection [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 195] (Section 10.5).

### 11.5 Repetition rate and slip-stacking frequency

- Slip-stacking frequency separation (Eldred-Valishev) [eldred_valishev_rcs p. 8]:

$$\Delta f = h_{RCS} f_{RCS} = \left(h_{Booster}\frac{C_{RCS}}{C_{Booster}}\right) f_{RCS},\qquad \Delta\delta = \frac{\Delta f}{f_{rev}\,h\,\eta},$$

  with $h$ harmonic number, $C$ circumference, $f_{RCS}$ ramp rate, $f_{rev}$ revolution frequency (of the MI, by context), $\eta$ phase-slip factor, $\Delta\delta$ momentum difference of the two beams. $\Delta f$ should be within 1680 Hz to meet the PIP-II MI requirements (momentum span within 0.6 %); if it is too high, use partial batches or alternate RCS cycles between the MI and other beamlines [eldred_valishev_rcs p. 9].
- PIP-II: 1680 Hz at 20 Hz, 1260 Hz at 15 Hz [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82] (Section 10.4).

Note (not in source): for a 474.2 m, h = 84 ring, $\Delta f = 84 f_{rep}$: 1260 Hz at 15 Hz, 1680 Hz at 20 Hz, 2100 Hz at 25 Hz. A ring that sends every pulse to slip-stacking cannot run above 20 Hz without exceeding the 1680 Hz limit; above 20 Hz the extra pulses go to other users (or partial batches), per the source's remedy.

## 12. Transverse match: emittance and acceptance

| Quantity | Value | Source |
|---|---|---|
| PIP-II Booster delivered emittance | 16 mm mrad (95 %, normalized), both planes | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| MI/Recycler requirement (PIP-II) | 20 mm mrad (95 %, normalized) | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81] |
| Recycler beam in stability estimates | 2.5 mm mrad normalized rms | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88] |
| MI total acceptance at 8 GeV | at least 40 mm mrad normalized; accepts Booster beam of 95 % normalized emittance up to about 18 mm mrad; acceptance / 95 % emittance = 2.2 (J-PARC MR 1.9) | [eldred_valishev_rcs p. 14] |
| MI acceptance (PD2) | 40 pi (PD2 chose its normalized emittance equal to it) | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 11], [protondriver2_2002/01_ch01-03_layout_optics p. 11] |
| MI geometric acceptance | about 4.3 mm mrad | [eldred_valishev_rcs p. 10] |
| MI TDH: admittance at 8.9 GeV/c | > 40 pi mm mrad (95 %, normalized), both planes; dynamic aperture 127 +- 4 pi mm mrad (30.6 mm at $\beta$ = 70 m) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 29] |
| MI TDH: expected Booster beam | 20 to 30 pi mm mrad (95 %, normalized) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8] |
| MI TDH: beam in MI estimates; transfer dilution budget | 20 pi mm mrad; 1 pi (lattice errors) + 2 pi (operational) | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114, 116] |
| MI TDH: 8 GeV line design emittance | 40 pi mm mrad normalized, $\Delta p/p$ = 0.2 % | [main_injector_1994/02_sec2.4_beamlines_transfers p. 51, 54] |
| MI TDH: 8 GeV line dilution from 1 % field errors | at most 10 % (beta mismatch) and 5 % (dispersion mismatch); position errors dominate | [main_injector_1994/09_ch3.6_instrumentation p. 364] |
| PD2 circulating beam | 40 pi mm mrad (normalized, 100 % in Table 2.2; 95 % in the text) | [protondriver2_2002/01_ch01-03_layout_optics p. 19, 23] |
| Present Booster (2002) | 15 pi mm mrad normalized | [protondriver2_2002/01_ch01-03_layout_optics p. 18] |
| Present Booster acceptance | physical 24.3 pi, collimation 15.0 pi mm mrad | [tang_ring_design p. 8] |
| Present Booster (2019), operational | 2.0 pi mm mrad rms normalized, 12 for 95 %, at 4.5e12 | [eldred_shiltsev_sc p. 2] |
| Present Booster (2019), extracted, MW fit | $\varepsilon_{rms,N} \approx 1.7 + 2.1\,(N_p/7\times10^{12})^{4\pm0.3}$ pi mm mrad, both planes, injection chromaticity -4/-16 | [eldred_shiltsev_sc p. 8] |
| Present Booster vertical acceptance | about 20-25 pi mm mrad, collimator limited | [eldred_shiltsev_sc p. 9-10] |
| Kapin MAD-X study | 16 mm mrad (95 %, normalized), PIP-II value | [kapin_extraction p. 6, 9, 10] |
| Syphers et al. RCS | 24 mm mrad (95 %, normalized) | [syphers_eldred_rcs_design p. 32, 37] |
| Nagaitsev-Lebedev | 22 mm mrad (95 %, normalized) at injection, 12 % dilution assumed to 25 mm mrad in the Recycler | [nagaitsev_lebdev_rcs p. 3] |
| J-PARC 3-50BT | beam core to MR 54 pi mm mrad at 3 GeV (scraper acceptance 54, collectors 60) | [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 226-227] |

- Eldred-Valishev: PD2's 40 mm mrad is "too large for the MI without prohibitive losses"; ICD-2 reduced it to 25 mm mrad [eldred_valishev_rcs p. 7]. Design emittance should grow until limited by MI acceptance [eldred_valishev_rcs p. 10].
- MI space charge: the MI Laslett tune shift scales as $1/(\beta^2\gamma^3)$ at fixed geometric acceptance; with a 474 m ring at 8 GeV (6+6 batches, 250e12 for 2.4 MW) the MI tune shift is 0.20, compared with about 0.063 for PIP-II; the authors recommend 600-660 m and 10-11.5 GeV to reduce it [eldred_valishev_rcs p. 10-11]. PIP-II Table 2.20 gives an MI injection Laslett tune shift of -0.06 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; Recycler space-charge tune shift at injection about 0.1 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88].
- Present Booster extracted emittance versus intensity (multiwires in the extraction line, read from figure, approx., rms normalized pi mm mrad, chromaticity -4/-16): horizontal 1.8 at 1e12, 2.0 at 4e12, 2.4 at 5e12, 3.1 at 6e12, 3.35 at 6.5e12; vertical 1.8 at 1e12, 2.0 at 4e12, 2.5 at 5e12, 3.3 at 6.2e12, 3.35 at 6.5e12 [eldred_shiltsev_sc p. 8]. Changing the first-millisecond chromaticity from -4/-16 to -20/-20 at 4.5e12 raises the emittance from about 2.1 to 2.4 (V) and 2.7 (H) [eldred_shiltsev_sc p. 8]. Growth has two parts: space-charge expansion in the first few thousand turns and a steady increase over the rest of the cycle, both faster than linear in $N_p$ [eldred_shiltsev_sc p. 10]. IPM-derived emittances agree with the MWs at extraction within 10 % [eldred_shiltsev_sc p. 8]; an earlier analysis that found about 10 pi mm mrad rms at extraction is judged to have a systematic error [eldred_shiltsev_sc p. 10].
- Note (not in source): the fit gives 2.06 rms (12.4, 95 %) at 4.5e12, 3.26 rms (19.6, 95 %) at 6.5e12 and 3.8 rms (22.8, 95 %) at 7e12, using the factor 6 between rms and 95 % that the source itself uses. The present Booster mechanism, extrapolated to PIP-II intensity, would exceed the 16 mm mrad Booster requirement and approach the 20 mm mrad MI/Recycler requirement; the PIP-II design relies on the 0.8 GeV injection and painting to stay at 16. For requirement 13 ("no worse emittance than the PIP-II era Booster") the reference value is the 16 mm mrad of the PIP-II CDR [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
- MI aperture at injection: kicker apertures 33 x 81 mm (MI-10 injection kicker 44 x 95 mm); a 40 pi, 95 % beam is 21 x 49 mm (V x H) at a quadrupole [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 211] (Section 10.5).

Note (not in source): 16 mm mrad (95 %, normalized) at 8 GeV ($\beta\gamma$ = 9.474) is 1.69 mm mrad geometric; at 0.8 GeV ($\beta\gamma$ = 1.5596) it is 10.3 mm mrad. 2.5 mm mrad rms x 6 = 15 mm mrad (95 % of a 2D Gaussian). The MI numbers in the sources are of two kinds: the acceptance (40 mm mrad) and the beam emittance the MI can take with acceptable loss (18-20 mm mrad); the ring must deliver at most about 16-20 mm mrad (95 %, normalized) at 8 GeV, and should not be designed to deliver the PD2 value of 40.

## 13. Checklist: extraction straight, kicker and septum budget, Twiss to match at the 8 GeV line, design procedure

This section collects, for a design agent, what the new ring must deliver if it feeds the existing 8 GeV line. Values printed in sources carry their origin; the rest are Notes.

### 13.1 Twiss at the Booster end of the 8 GeV line

The only printed Twiss table of the 8 GeV line is the MAD run of 13 May 1994 (1994 line geometry with horizontal EPBs at the start). Its initial values are the lattice functions of the present Booster at the extraction point [main_injector_1994/12_appendix_lattice_files p. 535]:

| Element | s (m) | $\beta_x$ (m) | $\alpha_x$ | $\mu_x$ (2pi) | $D_x$ (m) | $D_x'$ | $\beta_y$ (m) | $\alpha_y$ | $\mu_y$ (2pi) | $D_y$ (m) | $D_y'$ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| BOOSTER (start) | 0.000 | 6.270 | 0.174 | 0.000 | -1.841 | 0.087 | 20.060 | 0.050 | 0.000 | 0 | 0 |
| EPB us | 7.077 | 12.036 | -0.989 | 0.152 | -1.228 | 0.087 | 21.855 | -0.304 | 0.055 | 0 | 0 |
| EPB ds | 10.125 | 19.578 | -1.489 | 0.183 | -1.100 | -0.003 | 23.989 | -0.394 | 0.076 | 0 | 0 |
| EPB us | 10.582 | 20.974 | -1.564 | 0.187 | -1.101 | -0.003 | 24.359 | -0.416 | 0.079 | 0 | 0 |
| EPB ds | 13.630 | 32.019 | -2.064 | 0.206 | -1.245 | -0.092 | 27.137 | -0.492 | 0.098 | 0 | 0 |
| Q800 (SQA) | 15.212 | 38.597 | -0.579 | 0.213 | -1.383 | -0.030 | 29.082 | -1.871 | 0.107 | 0 | 0 |
| Q801 (SQA) | 20.129 | 29.468 | -1.560 | 0.236 | -1.240 | -0.070 | 68.181 | 0.612 | 0.125 | 0 | 0 |
| Q802 (SQA) | 24.005 | 67.648 | -1.555 | 0.250 | -1.888 | -0.044 | 29.806 | 1.977 | 0.138 | 0 | 0 |
| Q803 (SQA) | 34.816 | 19.318 | 0.955 | 0.298 | -0.967 | 0.063 | 34.765 | 0.413 | 0.193 | 0 | 0 |
| B3 us | 44.171 | 15.818 | -0.118 | 0.388 | -1.113 | -0.099 | 17.258 | 0.620 | 0.255 | 0.000 | 0.000 |
| B3 ds | 50.241 | 19.560 | -0.498 | 0.444 | -1.711 | -0.098 | 12.687 | 0.133 | 0.322 | 0.167 | 0.055 |
| Q804 (SQA) | 55.786 | 26.462 | 1.885 | 0.483 | -2.230 | 0.132 | 13.972 | -1.736 | 0.391 | 0.479 | 0.103 |
| Q805 (SQA) | 60.627 | 1.712 | 0.433 | 0.611 | -0.526 | 0.297 | 61.650 | -0.254 | 0.418 | 1.204 | 0.023 |
| Q806 (SQA) | 70.497 | 57.144 | 0.710 | 0.873 | 1.852 | 0.028 | 1.617 | -0.496 | 0.691 | 0.149 | -0.090 |
| Q807 (SQA) | 77.928 | 1.161 | 0.160 | 1.056 | 0.486 | -0.128 | 61.492 | -0.236 | 0.825 | -0.396 | -0.027 |
| Q808 (SQA) | 85.360 | 48.571 | -1.801 | 1.286 | -0.055 | -0.067 | 2.563 | 0.782 | 0.925 | -0.256 | -0.005 |
| Q809 (SQA) | 96.068 | 9.064 | 0.182 | 1.371 | -0.719 | -0.114 | 49.003 | -1.261 | 1.222 | -0.570 | 0.013 |
| B3 us | 103.449 | 23.790 | -1.521 | 1.455 | -1.963 | -0.169 | 21.487 | 1.405 | 1.258 | -0.167 | 0.055 |
| B3 ds | 109.520 | 47.295 | -2.345 | 1.484 | -2.988 | -0.168 | 9.530 | 0.565 | 1.328 | 0.000 | 0.000 |
| Q810 (3Q52, first regular cell) | 110.561 | 50.703 | 0.000 | 1.488 | -3.114 | -0.018 | 8.784 | 0.000 | 1.346 | 0 | 0 |

Beam-line summary (1994): length 756.327823 m; $\mu_x$ = 6.785, $\mu_y$ = 6.647 (2pi); $\beta_{x,max}$ 67.648 m (Q802), $\beta_{y,max}$ 68.181 m (Q801); $D_{x,max}$ 3.127 m; $D_{y,max}$ 1.204 m (from the B3 vertical bends, closed after the second B3); regular cells 30.02 m, about 90 deg, $\beta$ 8.78 to 50.72 m [main_injector_1994/12_appendix_lattice_files p. 536, 538].

MI end of the line (target), element P8_GEV at s = 756.328 m: $\beta_x$ = 10.000 m, $\alpha_x$ = 0, $D_x$ = 0.005 m, $D_x'$ = 0, $\beta_y$ = 59.997 m, $\alpha_y$ = 0 [main_injector_1994/12_appendix_lattice_files p. 538]. Profile monitor locations with Twiss at quad centres (Table 3.6-5, same 1994 line) [main_injector_1994/09_ch3.6_instrumentation p. 365]:

| Group | Quad | $\beta_x$ (m) | $\beta_y$ (m) | $D_x$ (m) | $D_y$ (m) |
|---|---|---|---|---|---|
| Booster end 1 | Q801 | 29.5 | 68.2 | -1.2 | 0.0 |
| | Q802 | 67.6 | 29.8 | -1.9 | 0.0 |
| Booster end 2 | Q813 | 8.9 | 50.6 | -0.4 | 0.0 |
| | Q814 | 50.7 | 8.8 | 0.0 | 0.0 |
| Middle of line | Q825 | 8.9 | 50.6 | -0.4 | 0.0 |
| | Q826 | 50.7 | 8.8 | 0.0 | 0.0 |
| | Q830 | 50.7 | 8.8 | 3.1 | 0.0 |
| | Q836 | 50.7 | 8.8 | 3.1 | 0.0 |
| | Q839 | 8.9 | 50.6 | 0.3 | 0.0 |
| | Q840 | 50.7 | 8.8 | -0.0 | 0.0 |
| MI matching section | Q851 | 17.8 | 36.7 | 0.4 | 0.0 |
| | Q852 | 52.3 | 11.8 | 0.4 | 0.0 |
| MI ring | Q101, Q103 | ~11 | ~55 | ~0 | 0.0 |
| | Q102, Q104 | ~55 | ~11 | ~0 | 0.0 |

Which revision applies:
- The 1994 table belongs to a line that starts with horizontal bends (extraction by a horizontal Lambertson, rejected in 1995). The as-built 1996-97 line keeps vertical extraction from L3 and has a different first 100 m (VBC1, EPBs at 6.54 deg, vertical dogleg, PDV descent) [main_injector_1994/02_sec2.4_beamlines_transfers p. 50-51]. No Twiss table of the 1996-97 line is printed in the sources.
- What carries over to the 1996-97 line: the starting lattice functions, because they are the Booster's own long-straight values and the Booster lattice did not change ($\beta_x$ 6.12 m minimum at mid-straight, $\beta_y$ 20.46 m maximum, D = 1.841 m in the 1973 SYNCH listing [booster_1973/01_p001-053 p. 14]); the regular arc cell (about 90 deg); the MI-end target ($\beta_x$ 10 m, $\beta_y$ 60 m, $\alpha$ = 0, D = 0); and the design beam (40 pi mm mrad, $\Delta p/p$ 0.2 %).
- What does not carry over: the dispersion functions after the first bend. With vertical extraction the kicker, septum (about 44-48 mrad up) and VBC1 create vertical dispersion at the start of the line; the 1996 text gives only "vertical dispersion does not exceed 1.20 m" in the matching section [main_injector_1994/02_sec2.4_beamlines_transfers p. 51].

Note (not in source): values to deliver at the extraction point if the new ring is to drop into the existing line without retuning the matching quads: $\beta_x \approx$ 6.3 m, $\alpha_x \approx$ 0.17, $\beta_y \approx$ 20.1 m, $\alpha_y \approx$ 0.05, $|D_x| \approx$ 1.84 m with $D_x'$ of opposite sign to $D_x$ ($D_x$ = +1.841 m, $D_x'$ = -0.087 in the Booster convention where the long-straight dispersion is positive; -1.841 / +0.087 as printed in the line file), $D_y$ = 0 before the kicker. A new ring with a dispersion-free extraction straight ($D_x$ = 0) does not match this; the ten individually powered SQ quads of the Booster matching section (SQA: integrated gradient up to 6.9 T, focal length >= 4.3 m at 8 GeV, Section 10.8) were set up to "match Booster lattice functions to the standard FODO values" and are the means to rematch, but the line's achromatic condition (about 360 deg vertical phase over the 6 quads of the vertical drop) and the horizontal dispersion leaving the EPB section would have to be redone. The sources give no rematch for other input Twiss.

### 13.2 Extraction straight, kicker and septum budget (from the sources, for the existing channel)

| Item | Present Booster practice | Source |
|---|---|---|
| Plane | vertical, up | [booster_1973/03_p098-122 p. 117], [main_injector_1994/02_sec2.4_beamlines_transfers p. 50] |
| Location | kickers in long straight L2, septum in L3, one period (19.76 m, 102 deg) downstream; 8 GeV line starts at L3 | [booster_rookie_book/02_p047-086 p. 63, 65], [main_injector_1994/02_sec2.4_beamlines_transfers p. 50] |
| $\beta_y$ at kicker and septum | about 20-21 m; $\sqrt{\beta_k\beta_s}$ = 20.9 m from the 1973 numbers | [booster_1973/01_p001-053 p. 14], Section 3.2 |
| Kick | about 1.1 mrad, 0.033 T m, 4 x 1.118 m, 50 Ohm TL, rise 25-30 ns (1973, 1998); 2019: five kickers, 5.23 urad/kV, 48 kV nominal, 1.0-1.26 mrad, rise about 70 ns | [booster_1973/03_p098-122 p. 117, 119], [booster_rookie_book/02_p047-086 p. 63-65], [kapin_extraction p. 6], [eldred_shiltsev_sc p. 4] |
| Displacement at septum | 23 mm (1973), 25-30 mm (1998), 19.8-24.8 mm (2019 MAD-X); circulating orbit about 10 mm below the septum plate; 2019 plate bottom 12 mm above axis | [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 63, 65] |
| Septum | 44 mrad up, 1.524 m, 8.8 kG peak, 1.1 x 1.1 in gap, 0.060 in Cu + 0.030 in Fe septum, 460 us half-sine; MI TDH 1996 gives 2.77 deg (48.3 mrad); 2019 BSE104: 60 in, aperture 1.10 x 1.68 in, plate 4.75 mm, good field from 1 mm above the plate | [booster_1973/03_p098-122 p. 118, 120], [main_injector_1994/02_sec2.4_beamlines_transfers p. 50] |
| Magnets upstream of the septum | F half-gap 20.8 mm, D half-gap 28.6 mm; kicked orbit 17 mm (F exit) and 25 mm (D) at nominal kick; 8 % and 3 % loss in MAD-X; +5 mm (F) and +6 mm (D) half-gap needed | [kapin_extraction p. 8, 13-15, 20] |\n| After the septum | extraction pipe rises at about 2.5 deg (3.3 deg on the 2008 drawing) over the downstream D magnet, which limits its height; VBC1 (5 ft EPB, DC, vertical) levels the beam 0.50 m above Booster elevation; first horizontal bend (10 ft EPB, 6.54 deg) 12.47 m downstream of VBC1, away from the wall | [main_injector_1994/02_sec2.4_beamlines_transfers p. 50], [booster_rookie_book/02_p047-086 p. 66] |
| Beam at the connection | 726.552 ft elevation, 1.235 m above the Booster floor; site X 99511.389 ft, Y 99309.842 ft | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, 562] |
| Batch and gap | single turn, 1.6 us, gap that the MI-10 kicker (rise < 50 ns) can use: 3 buckets | Sections 8, 10.9 |
| Extracted beam | <= 16 mm mrad (PIP-II), line designed for 40 pi; 0.1 eV s (97 %) for slip-stacking; MI bucket >= 0.2 eV s | Sections 10.3, 10.7, 12 |

Note (not in source): budget for a new ring using the same channel. (a) Kick: $\theta = \Delta y/(\sqrt{\beta_k\beta_s}\sin\Delta\psi)$; for 25-30 mm at $\sqrt{\beta_k\beta_s}$ = 20 m and 90 deg, 1.25-1.5 mrad = 0.037-0.044 T m; at 10 m, 2.5-3.0 mrad (Section 2). (b) Septum: 44-48 mrad up at 29.65 T m is 1.30-1.43 T m, 0.86-0.94 T over 1.524 m. (c) Height: with only the septum angle, the beam reaches +0.50 m about 0.50/0.0483 = 10.4 m (0.50/0.044 = 11.4 m) after the septum, which is where a levelling magnet like VBC1 would sit; the sources do not give the septum-to-VBC1 distance. (d) Straight length: one long straight for the kicker modules (4.5 m of magnet in the present ring) and one for septum plus local bump magnets, about 5.7 m each in the present Booster (Section 7.1). (e) The ring's extraction straight must sit at the azimuth of the existing L3 connection (site coordinates above) for the line to be reused. (f) Under the rising extraction pipe (2.5 deg) a lattice magnet of external height $h$ that is $\Delta h$ taller than the old 13 in magnet must end $\Delta h/\tan 2.5^\circ$ = 22.9 m per metre of extra height (22.9 mm per mm) earlier [kapin_extraction p. 20]; the first lattice magnet after the septum therefore should be low or placed downstream of the point where the pipe has risen above it.

### 13.3 Procedure: specify an extraction kicker and septum scenario and check it for high-field losses

Note (not in source): this procedure assembles the rules and numbers of the sources cited in each step; the order and the checks are mine.

1. Fix the beam at extraction: 8 GeV, $B\rho$ = 29.650 T m; 16 mm mrad (95 %, normalized; rms 2.67, geometric rms 0.281 mm mrad) for the PIP-II reference [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52], [kapin_extraction p. 9]; $\Delta p/p$ about +-7e-4 (97 %, Section 11.3); 81 bunches and a 3-bucket gap; intensity 6.5e12 (requirement 13 asks for 8e12 injected).
2. Choose the plane. All Fermilab 8 GeV designs kick vertically; the present channel leaves upward at 44 mrad (Sections 3.2, 13.2). A DC Lambertson in the ring sees the 0.8 GeV beam every cycle and was rejected for the Booster for that reason (Section 5).
3. Choose the location: a dispersion-free straight (or the present long-straight geometry if the existing line is reused without rematch, Section 13.1), with no main dipoles between kicker and septum if possible [syphers_eldred_rcs_design p. 36]; the septum straight at the azimuth of L3 if the existing 8 GeV line is reused (Section 13.2).
4. Choose the phase advance kicker-to-septum, 90 deg ideal, 90-102 deg used (Section 7.2); keep $\sin\Delta\psi \ge 0.93$ (69-111 deg) to stay within 7 % of the minimum kick.
5. Fix the displacement needed at the septum: circulating beam edge + clearance to the plate ($d_{sept}$, 9-13 mm in the present ring, with a 2-3 mm safety gap) + plate thickness (2.3-5 mm; 4.75 mm installed) + about 1 mm to the good-field region + half the extracted beam (5.9 mm at 95 %, 9 mm at 100 %, for $\beta_y \approx$ 20 m) [kapin_extraction p. 9, 12-19, 23, 25]. Present ring: 20-30 mm (Section 2).
6. Compute the kick $\theta = \Delta y/(\sqrt{\beta_k\beta_s}\sin\Delta\psi)$ and $\int B\,dl = 29.65\,\theta$ (T m); split over modules; check the field rise in the gap (at most about 57-67 ns for 3 buckets, Section 8), the flat-top (at least 1.534 us), the module count for misfire tolerance (Section 9), and the voltage with $I = V_0/(2Z)$, $B = \mu_0 I/g$ (Section 4.2). Present-ring reference: 1.0-1.26 mrad from five 50 Ohm modules at 48 kV with $\sqrt{\beta_k\beta_s}\sin\Delta\psi$ = 19.8 m (Note: 24.8 mm / 1.255 mrad).
7. Specify the septum: angle to clear the next lattice magnet (44 mrad in the present ring, 96-146 mrad in PD2 and Nagaitsev-Lebedev), $B = 29.65\,\theta/L$ (0.86 T for 44 mrad over 1.524 m), aperture (present 27.8 x 42.7 mm), pulse (460 us half-sine in 1973; 250 us in PD2) (Sections 5, 3).
8. Model it in MAD-X: kicker modules as VKICKER (or KICKER) elements with the computed angle, septum and bump magnets as drifts or markers of their insertion length; run TWISS with the kick on to get $y_{kick}(s)$, or track the beam as in Kapin (Gaussian, 10,000 particles, 16 mm mrad) [kapin_extraction p. 10].
9. Check every element from the kicker to the septum and the first element after it against $a_y(s) \ge |y_{kick}(s)| + y_{bump}(s) + n\sigma_y(s) + \Delta y_{COD}$ (Section 7.4), with $n$ about 3.7 (100 % of the tracked Gaussian) and $\Delta y_{COD}$ about 3 mm. The critical element is the last vertically defocusing magnet or quadrupole before the septum. Also check the circulating beam (0.8 GeV to 8 GeV) against the septum plate and any DC bump, which is 6.07 times larger at 0.8 GeV (Section 6).
10. Choose $d_{sept}$ between the circulating-beam and kicked-beam loss curves with a 2-3 mm safety gap (Section 5), and compare the remaining losses with the extraction loss budget (0.3-0.6 % of the beam at 8 GeV for 525 W, Section 9; `collimation_and_beam_loss.md`).
11. Check the extracted-beam Twiss and dispersion against the 8 GeV line start (Section 13.1) and the tunnel geometry under the rising line (step (f) above).

## Consequences for the Booster replacement

Requirement numbers follow master_prompt.txt.

1. **Circumference 474.2 m.** Extraction and transfer are the reason for this number: 474.2 m = 3319.419/7 m, h = 84, h_MI = 588, so the ring RF at 8 GeV (52.81 MHz) equals the MI RF and each ring bucket maps onto one MI bucket (Section 10.2). Six (PD2, boxcar) or twelve (PIP-II, slip-stacked) batches fill the MI or Recycler. Note (not in source): the closed-orbit length at extraction must be $C_{MI}/7$; a 1 mm error moves the natural RF frequency by 111 Hz at 52.81 MHz, and the references give no tolerance. Harmonic numbers that divide 84 would also map onto MI buckets but fill only every second, third, ... MI bucket; the references take h = 84. The MI TDH builds the MI on this relation (3319.419 m = 7 x Booster, h = 588 = 7 x 84) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8-9]; its own MAD total length (3319.391 m) and survey arc (3319.419 m) differ by 28 mm, i.e. 4 mm per Booster-length (Section 10.1).
2. **Peak dipole < 1.4 T.** Applies to ring dipoles; extraction elements in the sources run at 0.86 T (Booster septum at 8 GeV), 1.0 T (Lambertson), 1.08 T (PD2 septum) at 8 GeV, below 1.4 T. Kickers are 0.007-0.055 T. Note (not in source): a septum must give $\theta L$ = 29.65 x 1.4 = 41.5 mrad m at 1.4 T, i.e. 44 mrad needs at least 1.0 m and 146 mrad at least 3.1 m. The sources do not say whether the 1.4 T limit applies to septa. The present BSE104 septum (44 mrad over 60 in) runs at about 0.86 T at 8 GeV (Note, from $B = 29.65\,\theta/L$) [kapin_extraction p. 22].
3. **Stable MAD-X Twiss.** The extraction region must give (a) phase advance near 90 deg (93-102 deg used) in the kick plane between kicker and septum, (b) large beta in the kick plane at both (about 20 m in the Booster), (c) zero dispersion (all new designs). The lattice file should include the kickers and septum as drifts or markers of the lengths in Section 3, and any DC bump magnets. To reuse the existing 8 GeV line unchanged, the Twiss at the extraction point should be close to the present Booster long-straight values used by the line ($\beta_x$ 6.27 m, $\alpha_x$ 0.17, $\beta_y$ 20.06 m, $\alpha_y$ 0.05, $|D_x|$ 1.84 m) [main_injector_1994/12_appendix_lattice_files p. 535]; a dispersion-free extraction straight needs the line's Booster matching section rematched (Section 13.1). To evaluate requirement 16 in MAD-X the kicker modules should be real VKICKER elements so that a TWISS with the kick on gives the extraction trajectory through the lattice magnets (Section 13.3).
4. **Minimum spacing for flanges.** Insertion lengths in the sources: PD2 kicker 1.2 m per 1 m magnet (1.16 m effective), septum 4.4 m for a 4 m magnet, bump pair 1 m for two 0.25 m magnets [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]; Booster long straight 5.68 m flange to flange holds four 1.118 m kickers [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178], [booster_1973/03_p098-122 p. 117]; J-PARC kicker tanks about 2.5 m for three 0.6 m kickers and 4.1 m for five [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 154]. Present Booster 2019: L02 holds five kickers, IBEX02 and a corrector package in about 6.6 m; L03 holds four dogleg magnets, a corrector package, the 60 in septum, a BPM and IBEX03; gradient magnets 2.89 m with 0.50 m D-to-F gaps [kapin_extraction p. 11]. Shorter D magnets were proposed to lengthen the extraction straight and separate the doglegs [kapin_extraction p. 4].
5. **0.8 to 8 GeV.** Extraction energy is fixed at 8 GeV by the Recycler (short answer 19). RF runs 44.70 to 52.81 MHz at h = 84. The gap of 3 buckets is 67.1 ns at 0.8 GeV and 56.8 ns at 8 GeV. DC orbit bumps at the septum are 6.07 times larger at 0.8 GeV than at 8 GeV; a septum close to the orbit reduces the aperture during the whole cycle (Booster: 23 pi acceptance with the septum 15 mm above centre) [booster_1973/03_p098-122 p. 118]. PIP-II beam numbers (6.5e12, 16 mm mrad, 0.1 eV s) are for 0.8 GeV injection, 20 Hz. The MI itself accepts up to 40 pi mm mrad and needs at least 0.2 eV s bucket area and +-0.2 % momentum spread at injection [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9], [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]. A DC Lambertson in the ring would act on the 0.8 GeV beam on every cycle; the present Booster rejected horizontal Lambertson extraction for this reason [main_injector_1994/02_sec2.4_beamlines_transfers p. 50].
6. **No transition crossing.** No conflict with extraction. Note from PD2: bunches from a transition-free ring are bright (just over 0.1 eV s) and must be diluted in the MI before its own transition [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153, 155]; with Recycler slip-stacking 0.1 eV s (97 %) is the requirement anyway [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84].
7. **RF real estate for at least 20 Hz.** The repetition rate sets the slip-stacking separation $\Delta f = 84 f_{rep}$ = 1680 Hz at 20 Hz, the upper value the sources accept [eldred_valishev_rcs p. 8-9]; above 20 Hz not all pulses can go to slip-stacking. The last 2.5 ms of the present 15 Hz cycle are used for phase lock to the MI [booster_rookie_book/01_p001-046 p. 26]; at 20 Hz the half-period is 25 ms. The MI TDH specifies its injection kicker for 15 Hz and MI cycle times as multiples of the 15 Hz period [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 317], [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 23]; 20 Hz operation of the receiving kicker is not covered. Extraction takes two straight-section drifts that are then not available for RF. Extraction losses scale with the rate: the present extraction region is expected to see about 33 % more radiation at 20 Hz than at 15 Hz [kapin_extraction p. 5], and loss-limited intensity scales as $(15/20)^{1/4}$ [eldred_shiltsev_sc p. 11].
8. **Injection straight at least 8 m.** Extraction needs its own space: about two 6 m drifts one cell apart (Booster, PD2 hardware). PD2 puts injection and extraction in different 75.4 m straights [protondriver2_2002/01_ch01-03_layout_optics p. 14]; Nagaitsev-Lebedev put injection, extraction and collimation in the same straight [nagaitsev_lebdev_rcs p. 4]. In the present Booster, injection is at Long 1, extraction kickers at Long 2 and septum at Long 3 (MI-8), dump extraction at Long 12-13 [booster_rookie_book/02_p047-086 p. 63]. For comparison, the MI gives each injection or extraction a whole dispersion-free straight of 52-69 m with at least 135 deg of phase advance [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18].
9. **Fit in the 10 ft tunnel with an aisle.** Vertical extraction keeps the first metres of the extracted line above the ring; the present Booster septum bends 44 mrad up and a second magnet levels the beam [booster_1973/03_p098-122 p. 118]. Horizontal systems reach far from the ring axis (J-PARC septa to about 1 m from the axis [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 154]; SNS 185 mm vertical at 20 m [tang_ring_design p. 15]). The existing MI-8 line leaves the Booster near periods P3/P4 [bar_rf_booster_tunnel p. 9], at site X 99511.389 ft, Y 99309.842 ft, beam elevation 726.552 ft, 1.235 m above the Booster floor, into an 11 ft x 8 ft enclosure whose floor is 2 ft lower [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, 562, 569]. EPB dipoles were chosen there because of "the tight geometry of the existing Booster enclosure and the need for a wide aperture" [main_injector_1994/06_ch3.1c_magnets p. 213]; the first horizontal bend after VBC1 goes away from the enclosure wall [main_injector_1994/02_sec2.4_beamlines_transfers p. 50]. PD2 extraction enclosure: 10 ft wide, 8 ft high [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126]. Inside the present ring the extraction pipe rises at about 2.5 deg (3.3 deg on the 2008 L03 drawing) over the next D magnet, so a taller magnet there must be shorter: $L_{new} \le L_{old} - (h_{new}-H_{old})/\tan\alpha$ [kapin_extraction p. 20, 26].
10. **Minimize peak beta.** Conflicts with kicker strength, which scales as $1/\sqrt{\beta_k\beta_s}$: the present Booster needs only 1.1 mrad because $\beta_y \approx 20$ m at kicker and septum, while PD2 with $\beta_y$ 6-18 m in its straights needs about 4 mrad. Note (not in source): placing kicker and septum at the local vertical beta maxima of an otherwise low-beta lattice keeps the kick at 1-2 mrad (0.03-0.06 T m) without raising the ring peak beta above about 20 m. The aperture check of Section 7.4 also involves beta: the kicked-orbit displacement in the last magnet before the septum scales as $\sqrt{\beta_y(s)}$ and the beam size as well, so a high-beta defocusing magnet just upstream of the septum is where the present Booster loses beam [kapin_extraction p. 8, 14]. Syphers et al. keep $\beta_{max}$ = 19 m in a 570 m ring with extraction in dispersion-free straights [syphers_eldred_rcs_design p. 36-37].
11. **Magnet designs (2D cross-section, FEA through the ramp).** Magnets near the septum need a larger vertical aperture than the rest of the ring: in the present Booster +5 mm (F) and +5 to 6 mm (D) half-gap, i.e. full gaps of about 51.7 mm (F) and 67-69 mm (D) instead of 41.7 and 57.2 mm; working specification 2.5 to 3 in for a new gradient magnet [kapin_extraction p. 4, 8, 20]. Note (not in source): a lattice with one magnet family everywhere must take the extraction aperture for all magnets, or use a special aperture for the one or two magnets before the septum; the latter breaks the magnet symmetry, and Seiya notes that the lattice symmetry must be kept [kapin_extraction p. 4]. Septum: BSE104 is a pulsed, tape-wound-core magnet with a 4.75 mm septum plate and a 1 in square good-field region from 1 mm above the plate [kapin_extraction p. 22-25], [booster_1973/03_p098-122 p. 118]. Lambertson leakage at injection energy (MI design: 10 G and 300 G/m) is a field-quality item for the FEA if a DC Lambertson is chosen (Section 5). Kicker field flatness 1-2 % and errors give 2-4 % emittance growth in the J-PARC analysis (Section 4.4).
12. **2D and 3D layout in the tunnel.** Show the extraction pipe leaving the septum at 2.5-3.3 deg upward and rising over the next lattice magnet, with that magnet's height and length satisfying $L_{new} \le L_{old} - (h_{new}-H_{old})/\tan\alpha$ [kapin_extraction p. 20, 26]; VBC1 levels the beam 0.50 m above the ring plane; the line leaves near sector 03 toward the 11 ft x 8 ft 8 GeV enclosure (Sections 3.2, 10.8, 13.2) [eldred_shiltsev_sc p. 1]. The L02/L03 element list of Section 3.2 gives the present occupancy of the two straights.
13. **Emittance at transfer, 8e12 at 0.8 GeV.** The transferred emittance must not exceed the PIP-II Booster's 16 mm mrad (95 %, normalized) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; the MI/Recycler requirement is 20 mm mrad and the MI accepts about 18 mm mrad with acceptable loss (Section 12). The present Booster delivers 2.0 rms (12, 95 %) at 4.5e12 and its fitted growth would reach about 19.6 (95 %) at 6.5e12 [eldred_shiltsev_sc p. 2, 8] (Note, Section 12), so the new ring must do better than the present mechanism. 8e12 at 81 bunches is 9.9e10 per bunch (Note), above the 8.2e10 of the PIP-II Recycler table [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88]; 12 such batches give 9.6e13 in the Recycler, above the 7.7e13 of PIP-II (Note). The extraction channel must pass the extracted beam without scraping (Section 7.4); the extraction-line multiwires ($\beta_x$ 16.2 m, $\beta_y$ 25.9 m, $D_x$ -1.65 m) measure it [eldred_shiltsev_sc p. 6].
14. **Injection chicane, $D_x'$ = 0, painting.** Shares the ring with extraction: the 3-bucket gap is made at injection (linac laser notcher or MEBT chopper) and is cleaned in the ring by a notch-clearing kicker, 1.4 % of the beam to an in-line dump in the present Booster [eldred_shiltsev_sc p. 4], [syphers_eldred_rcs_design p. 21-22]; the injection, extraction and gap-cleaning straights must all be allotted. Present Booster: injection at Long 1, extraction kickers at Long 2 and septum at Long 3 [booster_rookie_book/02_p047-086 p. 63]. Eldred-Shiltsev list injection painting among the ways to reduce the space-charge effects and losses that set the extracted emittance (item 13) [eldred_shiltsev_sc p. 11].
15. **Sextupoles and third-order resonances.** The extraction trajectory passes 20-27 mm off axis in the magnets before the septum (Section 7.4); in a combined-function or sextupole-corrected lattice it sees the nonlinear fields there, and the kicked-beam tracking should include them. Short, strong bump magnets near the septum have significant sextupole components in the present Booster [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105]. Extracted emittance in the present Booster depends on the injection chromaticity (-4/-16 against -20/-20 raises it from 2.1 to 2.4-2.7 pi mm mrad rms at 4.5e12) [eldred_shiltsev_sc p. 8]. The sources give no tracking of extraction with sextupoles.
16. **Extraction kicker and septum scenario, avoiding high-field losses.** Use the procedure of Section 13.3. Reference scenario from the present ring: vertical, 5 TL kicker modules of about 1.1 m in one straight giving 1.0-1.26 mrad (0.030-0.037 T m) with $\sqrt{\beta_k\beta_s}\sin\Delta\psi \approx$ 20 m and $\Delta\psi$ about 90-102 deg, rise time below about 57-70 ns for a 3-bucket gap, flat-top 1.6 us; septum one cell downstream, 44 mrad up, 1.5 m, about 0.86 T, plate 4.75 mm with its bottom 9-13 mm above the circulating orbit; kicked beam 20-25 mm at the septum [kapin_extraction p. 6-19], [booster_1973/03_p098-122 p. 117-120], [eldred_shiltsev_sc p. 4]. In the present lattice this scenario loses 3-11 % on the gradient magnets just upstream of the septum unless their half-gaps grow by 5-6 mm [kapin_extraction p. 14-20]. The new lattice should therefore either (a) have no main dipoles between kicker and septum [syphers_eldred_rcs_design p. 36] and give the quadrupoles there an aperture of at least kicked orbit + 3.7 $\sigma_y$ + orbit error, or (b) enlarge the one or two magnets before the septum by that rule; and show from MAD-X that the extracted beam clears every element (Section 7.4). Compare the remaining loss with 0.3-0.6 % of the beam (525 W) [eldred_shiltsev_sc p. 3].

## Open points and gaps in the references

What the references do not cover:
- No reference gives an extraction design for a new 474.2 m, 0.8-8 GeV, 20 Hz ring. PD2 (0.6-8 GeV, 15 Hz) is the closest and its extraction design is brief; the phase advance it uses is not printed.
- Kicker-to-septum phase advance is not printed for J-PARC RCS, J-PARC MR or Nagaitsev-Lebedev.
- No tolerance on the circumference (orbit length) for bucket-to-bucket transfer to the MI. The MI TDH itself prints 3319.419 m (Table 1-1, survey) and 3319.391 m (MAD total length).
- The Recycler circumference and the Recycler injection kicker are not given. The MI-10 injection kicker (1994-95) is specified: rise < 50 ns, fall < 150 ns, flat-top 1.6 us, 15 Hz (Section 10.9); the 3-bucket gap is stated as a Recycler/MI requirement by PIP-II without derivation, and the link to the 50 ns rise is a Note on this page.
- No Twiss table of the as-built (1996-97) 8 GeV line; only the May 1994 MAD printout of the earlier horizontal-extraction geometry. The vertical dispersion generated by vertical extraction at the start of the line is given only as "does not exceed 1.20 m". The distance from the L3 septum to VBC1 is not given.
- No rematch of the 8 GeV line for input Twiss other than the present Booster's, and no limit on how far the ring's extraction Twiss may depart from it.
- Kicker and septum operation at 20 Hz (PFN charging, septum pulse at 20 Hz, heating) is not discussed for an 8 GeV ring. The present Booster septum uses a 460 us half-sine at 15 Hz.
- Whether the 1.4 T limit applies to septa.
- The abort and dump extraction for a new ring is not specified (present Booster has a dump extraction at Long 13; Nagaitsev-Lebedev has no dedicated abort).
- Geometry of an 8 GeV line from a new ring in the existing tunnel is covered only for the present L3 extraction (MI TDH: septum angle, VBC1 levelling height, EPB bends, start coordinates and elevation, Sections 10.8, 13.2). Moving the extraction to another straight is not discussed anywhere.
- Aperture of the magnets between kicker and septum is quantified only for the present Booster (Kapin, MAD-X, circulating beam assumed on axis, four kickers scaled to represent five, no orbit errors, no nonlinear fields stated). No source gives this check for a new lattice or for a dispersion-free straight with quadrupoles only.
- No source gives a loss budget specific to extraction for a 20 Hz, 6.5-8e12 ring; the 0.6 % at extraction is derived by Eldred-Shiltsev from the 525 W limit at 15 Hz and 4.5e12.
- The PIP-II era Recycler injection kicker and the MI-22 / MI-30 injection hardware of the Syphers et al. path are not specified.
- Whether the 70 ns rise time of the present kickers (Eldred-Shiltsev) is 0-100 % or 10-90 %, and how it fits in a 56.8 ns 3-bucket gap, is not stated (Section 8 note).
- Whether the MI can take more intensity per Booster batch than PIP-II: Eldred-Valishev give an MI tune shift of 0.20 for a 474 m, 8 GeV ring at 2.4 MW and recommend a larger ring [eldred_valishev_rcs p. 10-11].

Conflicts and printing errors between or within sources:
- PD2 kicker angle 0.75 mrad (Table 7.3) vs 0.87 mrad from B x L at 8 GeV; possibly gap and width interchanged; orbit bump label "@ 400 MeV" fits 600 MeV [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108].
- PD2 RF range printed 42.08 to 52.52 MHz [protondriver2_2002/03_ch05_technical_systems p. 55] vs 52.81 MHz elsewhere.
- PD2 populated buckets 81 (Table 4.1), 82 (Table 5.1.1), 84 bunches (Table 2.1); gap "equal to kicker rise time" vs 3 buckets in PIP-II and Nagaitsev-Lebedev.
- Booster kicker rise time 25 ns (text) vs "25 usec" (Table J-I); kick per kicker "1.05 E-03 mm/KV"; displacement 25 mm vs 30 mm; phase advance 102 deg (text) vs about 110-150 deg in Fig. 7.4 [booster_1973/03_p098-122 p. 117, 119], [booster_rookie_book/02_p047-086 p. 63-65].
- J-PARC RCS: 10 kickers (FY2000) vs 8 (FY2001); field rise 257 / 263 / 300 ns; bunch gap 350 vs < 347 ns; four SEPEX septa (214.5 mrad) vs three SM septa (274 mrad) vs 218 mrad in the transport study [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461, 468], [jparc_tdr/13_ch10b_parameter_list p. 751-754], [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 217].
- J-PARC MR fast extraction: 5 kickers in text vs 6 in table; SM3 field and kick values at 30 GeV inconsistent [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 260, 262].
- Transverse emittance at the MI: PD2 used 40 pi (equal to MI acceptance); Eldred-Valishev say the MI accepts about 18 mm mrad (95 %) and PD2's 40 is too large; PIP-II requires 20 mm mrad.
- Longitudinal emittance: 0.1 eV s (97 %, PIP-II, slip-stacking) vs 0.2 eV s (95 %, PD2, boxcar) vs 0.35-0.6 eV s (Nagaitsev-Lebedev, boxcar). The value depends on the stacking method. MI TDH: MI Table 1-1 gives 0.2 eV s, section 2.8 quotes "Table 1.1" as 0.1 eV s, the 1994 Booster delivered about 0.06 eV s, the 1990 CDR assumed 0.4 eV s [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9], [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89, 113-114].
- Booster septum angle: 44 mrad (Booster 1973, Rookie Book) vs 2.77 deg = 48.3 mrad (MI TDH 1996) [booster_1973/03_p098-122 p. 118], [main_injector_1994/02_sec2.4_beamlines_transfers p. 50].
- Booster extraction plane in the MI TDH: horizontal in the 1994 design (line file, Table 2.4-1 with 55 B2) vs vertical in the 1996 text; 8 GeV line length 760 m (p. 47) vs 756 m (p. 50) vs 756.328 m (MAD) [main_injector_1994/02_sec2.4_beamlines_transfers p. 47, 50, 87-88], [main_injector_1994/12_appendix_lattice_files p. 538].
- MI injection kick 1.03 mrad (sec. 2.4) vs 1.05 mrad (Ch. 3.5); injection kicker gap printed 111.1 mm high x 63.5 mm wide against a 101.6 mm (H) x 50.8 mm (V) beam aperture [main_injector_1994/02_sec2.4_beamlines_transfers p. 59], [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 316].
- MI bunches per Booster batch: 83 (498 = 6 x 83, MI TDH) vs 81 (PIP-II) vs 82 or 84 (PD2).
- EPB current 895 A (Table 3.1-12) vs 1077 A circuit (Ch. 3.3) [main_injector_1994/06_ch3.1c_magnets p. 212], [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 291].
- PD2 extracted bunch length "1 ns rms" (Table 2.2) vs 0.2 ns rms after bunch rotation (Figs. 4.9-4.10) vs PIP-II 8.2 ns full (97 %).
- Present Booster kicker rise time: 25 ns (1973), about 30 ns (1998), about 70 ns (2019) [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 63], [eldred_shiltsev_sc p. 4]. Number of kickers: four (1973, 1998, Kapin Fig. 7.1 copy) vs five in use in 2019 [kapin_extraction p. 6, 23]. Kick per kicker: 5.23 urad/kV (2019) vs "1.05 E-03 mm/KV" (Rookie Book).
- Septum plate thickness: 2.3 mm Cu + Fe (1973), 5 mm (1995 note), 4.75 mm (2002 drawing); septum gap 1.1 x 1.1 in (1973) vs 1.1 x 1.5 in (1977) vs 1.10 x 1.68 in (2002 drawing) [kapin_extraction p. 22, 23, 25].
- Extraction pipe angle 2.5 deg (Kapin text) vs 3.3 deg (2008 assembly drawing) vs septum 44 mrad = 2.52 deg vs MI TDH 2.77 deg [kapin_extraction p. 20, 26], [main_injector_1994/02_sec2.4_beamlines_transfers p. 50].
- Kapin: septum 100 mrad on p. 8 (copied from 1968) vs 44 mrad elsewhere; y(sept) = 23.5 mm printed for both variants 3 and 4 though variant 4 has the larger kick; DMAGU03 end at 48.40 m as printed (4.89 m magnet) vs 2.89 m for the other magnets [kapin_extraction p. 8, 11, 16, 18].
- Present Booster phase advance per cell: 96 deg (Eldred-Shiltsev Table I) vs 101.9 deg (Kapin, tune 6.8 / 24) vs 101.7-103.2 deg from the printed tunes 6.78/6.88 [eldred_shiltsev_sc p. 2, 5], [kapin_extraction p. 22].
- Horizontal beam size at the septum in Kapin's table (1.9 mm rms) implies $\beta_x$ about 13 m against 6.1-6.8 m in the long straight from other sources (Section 7.3).
- Syphers et al.: h = 101 at 570 m is called a sub-harmonic of the MI h = 588, but 588/101 is not an integer [syphers_eldred_rcs_design p. 33, 41].
