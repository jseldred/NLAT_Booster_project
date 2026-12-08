---
topic: extraction_and_downstream_requirements
scope: Extraction at 8 GeV and what the downstream machines need: kicker and septum parameters, phase advance and straight-section space for extraction, bunch structure and extraction gap, and the interface to the Recycler and Main Injector.
sources: [protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, protondriver2_2002/06_ch17-21_mi_magnets_systems, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, booster_1973/01_p001-053, booster_1973/03_p098-122, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/13_ch10b_parameter_list, nagaitsev_lebdev_rcs, eldred_valishev_rcs, tang_ring_design, wei_ring_design/01_p001-028, trbojevic_transition_design, chou_rcs, bar_rf_booster_tunnel]
updated: 2026-12-08
---

# Extraction at 8 GeV and downstream requirements

## What this page covers

Single-turn fast extraction at 8 GeV from a 474.2 m ring, and the beam the Recycler and Main Injector (MI) need from it. Contents: kinematics at extraction (Section 1); kick arithmetic and displacement budget (2); every extraction system in the references with its kicker and septum data and the kicks scaled to 8 GeV (3); kicker technology, formulas, rise-time budget and field quality (4); septa (5); orbit bumps at the septum (6); straight-section length, phase advance and beta functions needed (7); the beam gap for the kicker rise (8); extraction losses (9); the downstream machines, the 1:7 circumference ratio and h = 84, PIP-II and PD2 beam requirements, slip-stacking (10); longitudinal match (11); transverse match (12).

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
- Source citations `[slug p. N]` use PDF page numbers as given on the source pages. Lines starting "Note (not in source):" are my arithmetic.

## Short answers for the designer

1. Extraction is single-turn fast extraction: a fast kicker plus a septum (or Lambertson) [wei_ring_design/01_p001-028 p. 18-19]. All 8 GeV Fermilab designs kick vertically: the present Booster [booster_1973/03_p098-122 p. 117], PD2 [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104], Nagaitsev-Lebedev (vertical kick into a horizontal Lambertson) [nagaitsev_lebdev_rcs p. 22].
2. Phase advance kicker to septum: 90 deg is ideal [trbojevic_transition_design p. 2]; used: 93 deg (Booster 1973), 102 deg (Booster, one period) [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 65]. At 270 deg the displacement changes sign.
3. Displacement needed at the septum: 23-30 mm (Booster) [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 63, 65], 24 mm (Nagaitsev-Lebedev) [nagaitsev_lebdev_rcs p. 24]. Budget: about 10 mm clearance of the circulating orbit below the septum + septum 2.3 mm (Cu + Fe) + half the extracted-beam aperture.
4. Kick needed: $\theta = \Delta y/(\sqrt{\beta_k\beta_s}\sin\Delta\psi)$ [wei_ring_design/01_p001-028 p. 18-19]. In the sources at 8 GeV: 1.1 mrad, 0.033 T m with $\sqrt{\beta_k\beta_s}$ about 21 m (Booster) to 4.4-4.5 mrad, 0.13 T m (PD2, Nagaitsev-Lebedev). Note (not in source): J-PARC RCS and SNS kicker systems would give 7.2 and 4.0 mrad at 8 GeV.
5. Kicker length: 4 x 1.118 m in one 6 m straight (Booster) [booster_1973/03_p098-122 p. 117]; 5 x 1 m magnets needing 6.0 m of insertion (PD2) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]; 2 x about 2.8 m (Nagaitsev-Lebedev) [nagaitsev_lebdev_rcs p. 23].
6. Septum: 44 mrad, 1.524 m, 8.8 kG max, pulsed 460 us (Booster) [booster_1973/03_p098-122 p. 118, 120]; 145.5 mrad, 4 m, 1.08 T, pulsed 250 us (PD2) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]; Lambertson 96 mrad, 2.85 m, about 1 T (Nagaitsev-Lebedev) [nagaitsev_lebdev_rcs p. 24]. Required field at 8 GeV: $B = 29.65\,\theta/L$.
7. Space: two drifts of about 6 m, one cell apart, are enough with Booster or PD2 hardware (Booster long straight 5.68 m flange to flange; PD2 6.0 m kicker and 6.4 m septum drifts) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178], [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104, 108]. Designs with many kicker modules and a Lambertson use 17-20 m (Nagaitsev-Lebedev, J-PARC RCS, SNS).
8. Put kicker and septum where beta in the kick plane is large: the present Booster has $\beta_y$ about 20-21 m at both [booster_1973/01_p001-053 p. 14]. All new designs place extraction in a dispersion-free straight (PD2, J-PARC, Nagaitsev-Lebedev, SNS).
9. Beam gap: 3 empty buckets in the 84-bucket train, made by the PIP-II linac MEBT chopper at injection [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64], [pip2_cdr/01_ch1-2.1_goals_linac p. 7], [nagaitsev_lebdev_rcs p. 13]. Note (not in source): 3 buckets = 56.8 ns at 8 GeV, so the kicker field rise must be below about 57 ns; present TL kickers rise in 25-30 ns [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 63].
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

### 3.2 Present Fermilab Booster, 8 GeV, 15 Hz (as built 1973 and as operated 1998)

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

Note (not in source): the Booster long straight is about 5.7 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] (5.68 m flange to flange at Long 11 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178]); four kickers of 1.118 m (4.47 m of magnet) fill one such straight, and the septum (1.524 m) plus two dogleg pairs fill the next one. Rookie Book printed inconsistencies: "1.05 E-03 mm/KV" does not give "a bit over 1 mrad" for four kickers at 55-60 kV under any simple reading; 25 mm (p. 63) vs 30 mm (p. 65) displacement; Fig. 7.4 draws the septum at about 110-150 deg while the text gives 102 deg [booster_rookie_book/02_p047-086, source-page notes]. The PFN, 550 ft x 30 pF/ft = 16.5 nF, has a one-way delay of 50 Ohm x 16.5 nF = 0.83 us, so the pulse is about 1.65 us long, just over the 1.59 us revolution period at 8 GeV.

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

### 3.8 Comparison table of extraction systems

All kicks are scaled to 8 GeV kinetic ($B\rho$ = 29.650 T m) in the last two columns (Note, not in source: $\theta_8 = \sum BL/29.650$; $\sum BL = \theta \times B\rho$ of that machine).

| Machine | Energy, C, $f_{rep}$ | Plane | Kickers: number x length | Kick total (own energy) | Septum: length, field | Septum angle | Kicker-septum phase | Kicker rise; gap | $\sum BL$ kicker (T m) | Kicker at 8 GeV (mrad) | Septum at 8 GeV (mrad) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Present Booster (1973 design) | 8 GeV, 474.2 m, 15 Hz | V | 4 x 1.118 m | 1.1 mrad | 1.524 m, 8.8 kG max | 44 mrad | 93 deg | 25 ns; one bunch lost | 0.0326 | 1.1 | 44 (needs 0.856 T) |
| Present Booster (1998 operation) | 8 GeV, 474.2 m, 15 Hz | V | 4 of 8, one long straight | "a bit over 1 mrad" | MP02 / MP01 | 44 mrad | 102 deg (one period) | about 30 ns; one bunch (19 ns) lost; PIP-II 3-bucket gap | about 0.03 | about 1.1 | 44 |
| PD2 | 8 GeV, 474.2 m, 15 Hz | V | 5 x 1 m (eff. 1.16 m), 16.67 Ohm | 3.75 (printed 5 x 0.75) or 4.36 mrad (B x L) | 4 m (eff. 4.025 m), 1.08 T, gap 2.54 cm | 145.5 mrad | adjacent cells; not printed | field rise 68.9 ns; notch = rise time | 0.111 to 0.129 | 3.75 to 4.36 | 146.6 |
| Nagaitsev-Lebedev | 2-8 GeV, 553.2 m, 10 Hz | V kick, H Lambertson | 2 x about 2.8 m | about 4.5 mrad | Lambertson 2.85 m, about 1 T | 96 mrad (H) | about one 102 deg cell (Note) | not given; 3-bucket gap | 0.133 | 4.5 | 96 |
| J-PARC RCS | 0.4-3 GeV, 348.3 m, 25 Hz | H | 8 x 0.6 m (FY2000: 10) | 16.77 mrad (about 20) | 4 x 0.9 m, 0.41-1.01 T; or 0.9/1.0/1.0 m, 0.7/1.28/1.6 T | 214.5 (Note) or 274 mrad | 3 half-cells; not printed | 257-300 ns; 350 ns gap | 0.214 | 7.2 | 92 or 118 |
| J-PARC MR fast extraction | 50 GeV, 1567.5 m, 0.3 Hz | H | 6 x 1.5 m | 5.30 mrad | SM1, SM2 2 m 0.374 T; SM3 2.3 m 1.35-1.64 T | 4.4 + 4.4 + 18-22 mrad | not printed | 1100 ns; one empty bucket of 9 | 0.900 | 30.4 | n/a |
| SNS | 1.0 GeV, 248 m, 60 Hz | V kick, H Lambertson | 14 modules in two drifts | 14 x about 1.5 = 21 mrad | Lambertson about 1.4 m (figure) | not given | about 100 deg (y) at Lambertson (figure) | not given; 700 ns pulse | 0.119 | 4.0 | not given |

Note (not in source): reading of the table. At 8 GeV the integrated kicker strength in the sources ranges from 0.03 T m (present Booster, large $\beta_y$ about 20 m in the long straights, 23-30 mm displacement) to 0.13 T m (PD2, Nagaitsev-Lebedev). Septum deflections at 8 GeV range from 44 mrad (Booster, with a second vertical magnet downstream) to 146 mrad (PD2), with fields 0.86-1.08 T over 1.5-4 m.

## 4. Kickers

### 4.1 Magnet and pulser types

- Transmission-line (TL) versus lumped kickers: "When bunch intervals are 100 ns or less, only the transmission-line type works"; lumped kickers have slower rise (so shorter magnets and more supplies) and bipolar pulse reflections, but simpler structure and better reliability in high radiation [jparc_tdr/10_sec3.3_mr_components p. 542-543]. Switches: thyratrons traditionally; IGBTs turn on slower than thyratrons; MOSFETs are limited in power [jparc_tdr/10_sec3.3_mr_components p. 543].
- Present Booster: 50 Ohm TL magnets terminated in 50 Ohm, ceramic chamber 2-1/4 in nominal, thyratron switched [booster_1973/03_p098-122 p. 117, 119]; ferrite frame around a ceramic beam pipe, field horizontal through the beam (vertical kick); PFN of RG-220 cable in the gallery, cable to the magnet in the tunnel and back to a 50 Ohm load in the gallery; supplies at 55-60 kV [booster_rookie_book/02_p047-086 p. 64-65].
- PD2: 16.67 Ohm TL magnets, each driven by three 50 Ohm cables in parallel; a 25 Ohm design would give shorter rise time and gap but needs at least 7 kickers and more space; the transverse size allows a thick-walled ceramic beam pipe [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104-105]. Table 7.3 values in Section 3.1 (fill time 47.5 ns, current rise 50 ns, field rise 68.9 ns, pulse 1.6 us).
- J-PARC RCS: twin-C TL magnets with a PFL of two 20 Ohm coaxial cables in parallel, which gives a flat pulse without the ringing of a PFN; PFL at 60 kV, twice that of other high-intensity machines, to keep the rise time at 6 kA; KEK experience: PFL cable breakdown above 65 kV was the only serious trouble; components designed for at least 80 kV; field filling must be below 120 ns, which limits the magnet length [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462]. Twin-C halves the inductance of a conventional magnet; ferrite PE14 (initial relative permeability about 200); the short-ended magnet doubles the current but also the field filling time [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 463-465]. A higher gap field is difficult because it needs more than 6000 A within a 257 ns gap; a gap above 300 ns gives more options [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 466].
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

Present Booster kickers: 15 Hz design [booster_1973/03_p098-122 p. 117]. J-PARC RCS kickers 25 pps, charging pattern 30 ms ramp, 5 ms hold, 5 ms gap in a 40 ms period [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461, 464-465]. KEK BK and MK kickers 20 pps [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461]. The sources give no statement on kicker limits at 20 Hz for an 8 GeV ring.

## 5. Septum magnets

- Present Booster, pulsed septum (Table J-II, Section 3.2): 60 in, 8.8 kG peak, 1.1 x 1.1 in gap, copper septum 0.060 in plus 0.030 in iron shield, 20 kA, 460 us half-sine from a capacitor bank; core of 4-mil tape-wound silicon steel. A second magnet of similar build, in series, bends the beam level again after it clears the Booster [booster_1973/03_p098-122 p. 118, 120]. In operation: MP02 (to MI-8) and MP01 (to dump); on the MI-8 side a DC vertical dipole B:VBC1 cancels the angle; on the dump side an upside-down MP01 (ML01) straightens the beam [booster_rookie_book/02_p047-086 p. 66-67].
- The septum sits inside the magnet aperture where $\beta_y$ is maximum and reduces the vertical acceptance: with the septum 15 mm above centre the acceptance is 23 pi mm-mrad [booster_1973/03_p098-122 p. 118]. In 1998: septum plate about 10 mm above the centreline, F magnet vertical aperture about 50 mm, so about 35 mm remain for the beam during injection and acceleration [booster_rookie_book/02_p047-086 p. 67].
- PD2, pulsed septum: 4 m (effective 4.025 m), 1.08 T, 145.5 mrad, gap 2.54 cm, pole width 5.54 cm, 21.56 kA, 3 kV, 250 us pulse, 125 us current rise; aperture as large as reasonably possible, to relax alignment and to pass some halo [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105, 108].
- J-PARC RCS, DC septa (Section 3.3): DC excitation for mechanical stability; ceramic coil insulation; SUS304 cooling pipes; titanium vacuum ducts (non-ferrous, low activation); requirements for the RCS: large aperture for low loss, radiation protection, durability to avoid maintenance after activation [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467-468].
- Septum thickness: the turn separation must contain the ring vacuum duct thickness (with processing and setting errors), surface magnetic shield, septum conductor clamp, septum conductor, and the extraction duct [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467].
- Beam stay clear (BSC), physical aperture > BSC [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467]:

$$\text{half-width BSC} = \sqrt{\beta\varepsilon} + \eta\,(dp/p) + \text{orbit stability} + \text{orbit adjustment width} + \text{COD},$$

  with $\varepsilon$ the effective emittance (including orbit stability), $\eta$ the dispersion, COD the closed-orbit distortion (3 mm maximum in the J-PARC design).
- Lambertson septa: Nagaitsev-Lebedev 2.85 m, about 1 T, 96 mrad horizontal, rolled about 7 deg [nagaitsev_lebdev_rcs p. 24]; SNS Lambertson after a vertical kick [wei_ring_design/01_p001-028 p. 19]. Septum stray field: needs large aperture, high field and thin septum; worse for a Lambertson; SNS had serious beam distortion from Lambertson stray field [tang_ring_design p. 15].
- J-PARC MR: SM3 is an opposite-field septum, 1.35-1.64 T, 2.3-2.4 m, septum 30 mm [jparc_tdr/10_sec3.3_mr_components p. 549], [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 260].

Note (not in source): fields at 8 GeV. To bend $\theta$ at 29.65 T m with a septum of length $L$: $B = 29.65\,\theta/L$. 44 mrad over 1.524 m needs 0.856 T; 96 mrad over 2.85 m, 1.00 T; 146 mrad over 4.025 m, 1.08 T; 100 mrad over 2 m, 1.48 T. The master prompt limit of 1.4 T is stated for the ring dipoles; the sources do not say whether it applies to septa.

## 6. Orbit bumps and local bumps at the septum

- Present Booster, as built: the closed orbit is bumped downward at the septum with DC dipole correctors [booster_1973/03_p098-122 p. 118].
- Present Booster, 1998 [booster_rookie_book/02_p047-086 p. 68]: (1) "Bexbump", a ramped vertical three-bump of air-core trim dipoles in long straights 2, 3, 4 (12, 13, 14 for the dump), ramped positive at extraction to bring the beam closer to the septum and reduce the kick needed; (2) "double dogleg", four vertical DC dipoles, two upstream and two downstream of the septum, forming two opposite doglegs that put the beam parallel to and about 12 mm below the centreline at the septum. The dogleg amplitude scales as 1/p while the beam size scales as $p^{-1/2}$, so the dogleg matters mainly early in the cycle. Two such systems in the present Booster have significant sextupole components [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105].
- PD2: local DC bump in the septum drift (4 magnets of 0.25 m, 0.941 T, 128 turns); at injection the beam is 2 in (50.8 mm) below the septum; the clearance shrinks with energy but stays 90 pi mm-mrad under the septum at extraction. Ramped bumps were judged possibly better, but the cost likely prohibitive. Purpose: collimators, not extraction elements, take the losses [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105, 108].
- Nagaitsev-Lebedev: permanent bump made by displacing quadrupoles (Section 3.5) [nagaitsev_lebdev_rcs p. 23].
- Tang: a slow orbit bump at extraction (using the emittance shrinkage during acceleration) is used in low-intensity rings; at high intensity halo may form; ISIS uses a slow bump from ring correctors without extra loss. Collimation-assisted extraction: bumps at extraction together with transverse collimators that collimate halo at low energy; also reduces the extraction channel and downstream acceptance needed [tang_ring_design p. 15]. Wei: orbit bumps before extraction cost aperture [wei_ring_design/01_p001-028 p. 19].

Note (not in source): a DC bump of fixed $\int B\,dl$ gives a displacement proportional to 1/p. Between 0.8 GeV and 8 GeV, p rises by 8.889/1.4633 = 6.07, so a DC bump of 10 mm at 8 GeV is 61 mm at 0.8 GeV. PD2: 50.8 mm at 600 MeV becomes 50.8 x 1.219/8.889 = 7.0 mm at 8 GeV. A DC dogleg in a 0.8-8 GeV ring therefore needs aperture for the large low-energy displacement, or the bump must be ramped.

## 7. Lattice requirements: straight length, phase advance, beta at kicker and septum

### 7.1 Space

| Machine | Space used for extraction | Source |
|---|---|---|
| Present Booster | kickers fill one 6 m long straight (4 x 1.118 m, Bexbump magnet between 2nd and 3rd); septum plus two dogleg magnets and a Bexbump in the next long straight, one period (19.76 m) downstream | [booster_1973/03_p098-122 p. 117, 119], [booster_rookie_book/02_p047-086 p. 63, 79, 81] |
| PD2 | two adjacent cell drifts in a 75.4 m zero-dispersion straight; cells 10.777 m with about 7.1 m of free space each; kickers 5 x 1.2 m insertion; septum 4.4 m insertion plus bump pairs (1 m each) | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104, 108], [protondriver2_2002/01_ch01-03_layout_optics p. 25] |
| Nagaitsev-Lebedev | Q10 to Q14, about 17.5 m (four half-cells of 4.19 m): two kicker half-cells, one empty half-cell, one Lambertson half-cell | [nagaitsev_lebdev_rcs p. 22-23] |
| J-PARC RCS | three half-cells of the E insertion, QDX to QFM, about 20 m; quadrupole spacing about 8 m; kicker tanks about 2.5 m and 4.1 m; three septa in about 3.8 m | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153-155] |
| SNS | two dispersion-free drifts plus a doublet, about 20 m from first kicker to Lambertson end; doublet straight drift 12.5 m | [tang_ring_design p. 15], [wei_ring_design/01_p001-028 p. 6] |

Note (not in source): in the present Booster the long straight is about 5.7 m flange to flange (Section 3.2). With Booster-type magnets the minimum is two drifts of about 5-6 m one cell apart; with PD2 hardware two drifts of 6.0 and 6.4 m; designs with Lambertsons and many kicker modules use 17-20 m. Eldred-Valishev's minimum insertion of 6 m is stated for H- injection or RF, not for extraction [eldred_valishev_rcs p. 18].

### 7.2 Phase advance

| Machine | Kicker to septum phase advance (kick plane) | Source |
|---|---|---|
| Present Booster (1973) | 93 deg vertical, kicker centre to septum lip | [booster_1973/03_p098-122 p. 117] |
| Present Booster (1998) | 102 deg, one period; "a reasonable spacing, though the Booster does not get the peak displacement at the septum" | [booster_rookie_book/02_p047-086 p. 65] |
| PD2 | adjacent cells; arc cell (96 deg, 72 deg); straight cell $(8\pi/15,\ 0.96\cdot2\pi/5)$; "a horizontal phase advance close to 90 deg is convenient for injection and extraction"; moving the kickers one cell upstream gives better phase advance and lower voltage | [protondriver2_2002/01_ch01-03_layout_optics p. 25-26], [protondriver2_2002/04_ch06-12_loss_injection_civil p. 105] |
| SNS | about 100 deg (y) and 140 deg (x) at the Lambertson, from the figure | [tang_ring_design p. 15] |
| J-PARC RCS, Nagaitsev-Lebedev | not printed | |
| General | 90 deg ideal | [trbojevic_transition_design p. 2], [wei_ring_design/01_p001-028 p. 18-19] |

Note (not in source): PD2 straight cell vertical phase advance is 0.96 x 72 = 69.1 deg per cell (horizontal 96 deg). Kickers in one cell and septum in the next give about 69 deg vertical (sin = 0.93). Moving the kickers one more cell upstream would give about 138 deg vertical (sin = 0.67), which is not better in this simple count, while the source says it gives "better phase advance". The source does not give the phase advances it used, so this cannot be resolved here.

### 7.3 Beta functions and dispersion at the extraction devices

- Present Booster: $\beta_y$ maximum 20.46 m at the D-magnet ends next to the long straight, $\beta_x$ minimum 6.12 m at mid-straight, dispersion 1.841 m at the long straight [booster_1973/01_p001-053 p. 14]; from the Rookie Book figure, $\beta_v$ about 21 m and $\beta_h$ about 6.8 m across the long straight, dispersion about 2.0-2.1 m there [booster_rookie_book/01_p001-046 p. 20]. Note (not in source): $\sqrt{\beta_{y,k}\beta_{y,s}}$ = 20.9 m from the 1973 extraction numbers (Section 3.2) agrees with $\beta_y$ about 20-21 m at both kicker and septum.
- PD2 straight cell: $\beta_y$ 16 m at the cell ends, peak 17.7 m in QD, minimum about 5.8 m; $\beta_x$ 4.0-15.4 m (figure) [protondriver2_2002/01_ch01-03_layout_optics p. 26]; dispersion zero in the straights [protondriver2_2002/01_ch01-03_layout_optics p. 19].
- J-PARC RCS: insertion maximum $\beta$ 26.3 m (table) or about 28.6-30 m at QFM (figures); kicker estimate uses $\beta$ about 25 m at the kicker [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121-122], [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 465]. Zero dispersion in the insertions [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119].
- Nagaitsev-Lebedev: regular FODO cell, thin-lens $\beta_{max}$ about 15 m [nagaitsev_lebdev_rcs p. 4] (the source-page note); envelope figures give 40 pi mm mrad envelopes with half-width 5-15 mm in the extraction region [nagaitsev_lebdev_rcs p. 23].
- Extraction straights are dispersion-free in PD2, J-PARC RCS, SNS and Nagaitsev-Lebedev; the present Booster has about 1.8-2 m dispersion in its long straights.

Note (not in source): the conflict between this topic and requirement 10 (minimize peak beta). Kicker strength scales as $1/\sqrt{\beta_k\beta_s}$, so raising beta at kicker and septum reduces kicker voltage; the present Booster gets its small 1.1 mrad kick from $\beta_y \approx 20$ m. With a peak-beta target near 20 m the designer can still place kicker and septum at the local vertical beta maxima.

## 8. Beam gap (notch) for the kicker rise time

- Without a gap, one bunch is lost: the present Booster kicker rise (25 ns as designed, about 30 ns in 1998) is longer than the bunch spacing (about 19 ns), so one bunch gets a partial kick and hits the septum [booster_1973/03_p098-122 p. 117], [booster_rookie_book/02_p047-086 p. 63]. The 1973 plan: kick out one bunch at low energy and fire the kicker when the empty bucket passes [booster_1973/03_p098-122 p. 117].
- PIP-II: the Booster bunch train needs a gap of 3 buckets for Recycler/MI injection, made by the linac MEBT chopper [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]; the chopper removes linac bunches at the bucket boundaries plus a "3-bunch extraction gap" [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Nagaitsev-Lebedev: injection into Recycler and MI needs 3-bucket gaps in the MI bunch structure; MI abort and extraction need a 45-bucket abort gap in the MI; the RCS extraction gap is 3 buckets, as in the present Booster [nagaitsev_lebdev_rcs p. 13].
- PD2: a notch equal to the effective kicker rise time is needed, assumed made outside the machine [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104]. Populated buckets at extraction 81 (Table 4.1) [protondriver2_2002/02_ch04_beam_dynamics p. 51] or 82 (Table 5.1.1) [protondriver2_2002/03_ch05_technical_systems p. 55]; Table 2.1 lists 84 bunches [protondriver2_2002/01_ch01-03_layout_optics p. 18].
- Present Booster low-level RF: the DDS allows synchronization of a beam gap to the extraction kicker for low-loss cogged transfer to the MI [booster_rookie_book/01_p001-046 p. 27]. A notcher sits at periods P11/P12 of the present ring [bar_rf_booster_tunnel p. 9].
- J-PARC RCS: bunch gap 350 ns (< 347 ns in the parameter list) for a 257-263 ns rise [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153], [jparc_tdr/13_ch10b_parameter_list p. 751]. J-PARC MR: one bucket of 9 left empty for the fast-extraction kicker [jparc_tdr/10_sec3.3_mr_components p. 541].
- Gap cleanliness: synchrotrons clean the gap during initial ramping, accumulators with beam-in-gap kickers [wei_ring_design/01_p001-028 p. 5, 12]; in an RCS the beam is pre-chopped at low energy for a clean gap [wei_ring_design/01_p001-028 p. 16]. Particles in the gap during kicker rise are a loss mechanism (accumulators) [tang_ring_design p. 14-15].

Note (not in source): gap arithmetic for h = 84, 474.2 m. One bucket is 18.94 ns at 8 GeV and 22.37 ns at 0.8 GeV. A 3-bucket gap is 56.8 ns at 8 GeV (67.1 ns at 0.8 GeV); the gap keeps its bucket count through the cycle (no transition, fixed h), so its time length shrinks with the revolution period. The kicker field rise (0-100 %, including jitter) must be below about 57 ns: TL kickers of the present type (25-30 ns) fit; the PD2 16.67 Ohm design (68.9 ns field rise) would need 4 buckets (75.8 ns); lumped kickers or J-PARC-type TL kickers (200-300 ns) would need 11-16 empty buckets. 81 filled buckets leave 1.534 us of beam for the kicker flat-top.

## 9. Extraction losses

- Loss mechanisms in fast extraction: halo lost in the extraction channel (acceptance), kicker misfiring, trigger time jitter, non-flat kicker field, closed-orbit distortion from septum stray field, and particles in the gap during kicker rise [tang_ring_design p. 14-15]. Similar list in Wei: kicker misfiring, residual beam in the gap, lack of transverse or momentum aperture in dispersive parts of the extraction channel, slow rise and non-flat pulse [wei_ring_design/01_p001-028 p. 18].
- Achieved: extraction loss of order 1e-4 when well tuned (ISIS), quoted by PD2 as its expectation [protondriver2_2002/04_ch06-12_loss_injection_civil p. 92]. PD2 loss budget: 10 % at injection, 1 % during ramp and at extraction [protondriver2_2002/01_ch01-03_layout_optics p. 17].
- Present Booster: operating limit 525 W ring-wide, plus BLM trip points in each long and short straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. One partially kicked bunch per extraction without a gap (Section 8).
- Misfire: J-PARC transport line cannot accept a single-kicker failure at 1 MW with a 400 W limit; SNS and ESS use 14 to 16 kickers [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 462]. Nagaitsev-Lebedev: no dedicated abort; the collimators can take an occasional full pulse of 34 kJ [nagaitsev_lebdev_rcs p. 23].
- Downstream losses allowed at 8 GeV in the MI/Recycler (PIP-II Table 2.20, Section 10.3): 0.8 % to the abort, 1.7 % to collimators, 0.5 % uncontrolled [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81].
- Transport lines: J-PARC 3 GeV lines designed for < 1 W/m average (about 0.01 % over 300 m at 1 MW) [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 218]; the 3-50BT line to the MR has a scraper section of three 120 deg cells that scrapes to a beam-core emittance of 54 pi mm mrad, with about 1 % of the beam (450 W at 45 kW) lost on the scrapers [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 225-227]. Collimators in transport lines go at betatron phase $n\pi + \pi/2$ from critical elements such as kickers; kicker-to-target phase near an integer multiple of $2\pi$ [wei_ring_design/01_p001-028 p. 19-20]. Eldred-Valishev: halo from the ramp must be collimated in the transfer line [eldred_valishev_rcs p. 14].
- PD2 8 GeV line shielding: operational loss 3.75e8 p/m/s (0.48 W/m) assumed along a 1000 m line [protondriver2_2002/04_ch06-12_loss_injection_civil p. 91].

## 10. Downstream interface: Main Injector and Recycler

### 10.1 The downstream machines

- Main Injector (MI): mean circumference 3319.419 m, revolution period 11.07 us at $\beta$ = 1, RF harmonic h = 588, RF frequency range 52.813 to 53.104 MHz, injection at 8 GeV kinetic, extraction up to 120 GeV (150 GeV in older text), transition at $\gamma_t$ = 21.6 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159, 174]. MI injection momentum 8.889 GeV/c [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 207, 208]. MI and Recycler both have $\gamma_t$ = 21.6 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88].
- Recycler: shares the MI tunnel, now used as a proton accumulator; under PIP-II its main task is to slip-stack twelve Booster batches and deliver them to the MI in one turn with at least 97 % efficiency [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]. The Recycler circumference is not printed in the sources read for this page.

Note (not in source): 3319.419 / 7 = 474.203 m. At 8 GeV kinetic ($\beta$ = 0.994475), the MI revolution frequency is 0.994475 x 299792458 / 3319.419 = 89.82 kHz and 588 x 89.82 kHz = 52.81 MHz, the lower end of the MI RF range printed above. A 474.2 m ring at h = 84 has 628.71 kHz x 84 = 52.81 MHz at 8 GeV: the same RF frequency, so bunches can be transferred bucket to bucket.

### 10.2 Circumference ratio 1:7 and harmonic number 84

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

## 11. Longitudinal match: bunch structure, RF frequency, emittance

### 11.1 Bunch train and intensity per pulse

| Design | Energy, C, $f_{rep}$ | Extracted per pulse | Bunches (of 84 buckets) | Per bunch | Batches into MI/Recycler | Source |
|---|---|---|---|---|---|---|
| Present Booster (PD2 era) | 8 GeV, 474.2 m, 15 Hz | 5e12 | 84 | 6e10 | 6 into MI | [protondriver2_2002/01_ch01-03_layout_optics p. 18], [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144] |
| PIP (2013) | 8 GeV, 474.2 m, 15 Hz | 4.2e12 | | | | [pip2_cdr/01_ch1-2.1_goals_linac p. 6] |
| PIP-II Booster | 0.8-8 GeV, 474.2 m, 20 Hz | 6.5e12 (6.7e12 injected) | 81 (3-bucket gap); 82 in impedance study | 8.2e10 (Recycler table) | 12 slip-stacked in Recycler, 7.7e13 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 64, 71], [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81, 88] |
| PD2 | 0.6-8 GeV, 474.2 m, 15 Hz | 2.5e13 (2.8e13 injected) | 84 (Table 2.1); 81 or 82 populated | 3e11 | 6 boxcar into MI, 1.5e14 | [protondriver2_2002/01_ch01-03_layout_optics p. 17-18], [protondriver2_2002/02_ch04_beam_dynamics p. 51], [protondriver2_2002/03_ch05_technical_systems p. 55] |
| Nagaitsev-Lebedev | 2-8 GeV, 553.2 m, 10 Hz | 2.6e13 | h = 98 | | 1.6e14 to the MI per MI cycle; boxcar stacking (Eldred-Valishev Table 1) | [nagaitsev_lebdev_rcs p. 2-3], [eldred_valishev_rcs p. 7] |
| Eldred-Valishev, 474 m case | 8 GeV, 474 m, 15 Hz | 21e12 | | | 6+6 slip-stacked, 250e12 | [eldred_valishev_rcs p. 11] |

Note (not in source): 6.5e12 / 81 = 8.0e10 per bunch; 12 x 6.5e12 = 7.8e13. PD2 2.5e13 / 82 = 3.05e11.

- MI cycle with PIP-II: 1.2 s at 120 GeV, 0.7 s at 60 GeV [pip2_cdr/01_ch1-2.1_goals_linac p. 6]. PD2 MI cycle 1.533 s = 23 PD cycles at 15 Hz [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144].
- Batch-count conditions for $n_1 + n_2$ slip-stacked batches in the MI [eldred_valishev_rcs p. 9]: $C_{RCS}(n_1+1) \le C_{MI}$ and $C_{RCS}\max[n_1,n_2] + L_{kick} \le C_{MI}$, with $C_{MI}$ = 3319 m and $L_{kick}$ about 1000 ns (300 m) for the MI 120 GeV fast-extraction kicker. A 474 m ring gives 6+6 batches (Fig. 7, Table 2) [eldred_valishev_rcs p. 10-11]. Required RCS intensity for 2.4 MW at 474 m: about 23.4e12 (12 Hz), 20.8e12 (15 Hz), 18.8e12 (20 Hz), read from Fig. 7 [eldred_valishev_rcs p. 10].

Note (not in source): for 474.2 m, $7 \times 474.2$ = 3319.4 m equals $C_{MI}$, so the first condition holds with equality for $n_1$ = 6; $6 \times 474.2 + 300$ = 3145 m < 3319 m.

### 11.2 RF frequency at extraction and synchronization with the MI

- The present Booster runs at h = 84, 37.8 to 52.8 MHz; at extraction 52.81 MHz, the MI frequency 52.813 MHz [booster_rookie_book/01_p001-046 p. 3, 26, 33]. The 1973 design already had the Booster RF at 8 GeV equal to the 53 MHz of the Main Ring for synchronous bunch transfer [booster_1973/01_p001-053 p. 4].
- Cycle: injection, capture and bunching 2 ms; acceleration about 29 ms; phase locking to the MI and extraction, final 2.5 ms [booster_rookie_book/01_p001-046 p. 26]. Phase lock: bucket-to-bucket transfer through the 8 GeV line; when the RF sweeps through about 52.805 MHz a crystal filter triggers the phase lock, below the MI 52.813 MHz; the Booster frequency then moves up to the MI frequency and locks; radial-position feedback is disabled during this time [booster_rookie_book/01_p001-046 p. 34].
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
| MI in the PD2 era | at most 0.2 eV s (95 %) per bunch injected; MI longitudinal acceptance 0.5 eV s spec, about 0.4 eV s real | | MI momentum aperture 2 % nominal, 1.6 % operational | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154, 157, 159] |
| Nagaitsev-Lebedev | 0.35-0.4 eV s (up to 0.6), blown up during acceleration to match the Recycler | | | [nagaitsev_lebdev_rcs p. 12] |
| Eldred-Valishev slip-stacking in the MI | 0.2 eV s works if $\Delta f \ge$ 750 Hz (with a second-harmonic cavity) | | momentum span within 0.6 % for $\Delta f \le$ 1680 Hz | [eldred_valishev_rcs p. 9] |
| MI bucket area above transition | at least 2.0 eV s | | | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84] |

- Why the values differ: PIP-II slip-stacks in the Recycler, which sets the 0.1 eV s (97 %) limit [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]. PD2 and the ICD-2 design (Nagaitsev-Lebedev) use boxcar stacking [eldred_valishev_rcs p. 7], which allows larger emittance. Bunches from a transition-free ring are "just over 0.1 eV s" and must be diluted in the MI before its transition crossing (negative-mass instability) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153, 155]; negative-mass instability sets a lower limit near 0.3 eV s at 5 times intensity [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154-155]. After slip-stacking and MI recapture with 1.2 MV, two 0.1 eV s bunches become one 0.5 eV s (100 %) bunch [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 86].

Note (not in source): an upright ellipse of full length 8.2 ns and full height 12.2 MeV has area $\pi \times 4.1\,\mathrm{ns} \times 6.1\,\mathrm{MeV}$ = 0.079 eV s, consistent with 0.1 eV s (97 %). 12.2 MeV full at 8.938 GeV total energy is $\Delta E/E$ = +-6.8e-4, i.e. $\Delta p/p$ = +-6.9e-4 ($\Delta p/p = \Delta E/(\beta^2 E)$). The 8.2 ns bunch occupies 43 % of the 18.94 ns bucket.

### 11.4 Longitudinal matching at transfer

- PD2: about 90 kV in the ring makes a 0.8 eV s bucket matched to about 1 MV in the MI, the same as the present Booster-MI transfer; the bucket cannot be made much smaller and still give control and an acceptable shape [protondriver2_2002/02_ch04_beam_dynamics p. 53]; written elsewhere as a 90 kV (0.78 eV s) bucket into a 1 MV MI bucket, with a few percent emittance growth from shape oscillation [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153]. Bunch rotation with 1 MV at the end of the cycle gives 0.2 ns rms bunch length and about +-0.8 % momentum spread (Figs. 4.9, 4.10) [protondriver2_2002/02_ch04_beam_dynamics p. 53-54].
- Present Booster: bunch rotation by quadrupole excitation to match into the Recycler slip-stacking buckets; imperfect; a second-harmonic RF system could help, and ample second-harmonic voltage could also match at extraction [eldred_valishev_rcs p. 18].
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
| PD2 circulating beam | 40 pi mm mrad (normalized, 100 % in Table 2.2; 95 % in the text) | [protondriver2_2002/01_ch01-03_layout_optics p. 19, 23] |
| Present Booster (2002) | 15 pi mm mrad normalized | [protondriver2_2002/01_ch01-03_layout_optics p. 18] |
| Present Booster acceptance | physical 24.3 pi, collimation 15.0 pi mm mrad | [tang_ring_design p. 8] |
| Nagaitsev-Lebedev | 22 mm mrad (95 %, normalized) at injection, 12 % dilution assumed to 25 mm mrad in the Recycler | [nagaitsev_lebdev_rcs p. 3] |
| J-PARC 3-50BT | beam core to MR 54 pi mm mrad at 3 GeV (scraper acceptance 54, collectors 60) | [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 226-227] |

- Eldred-Valishev: PD2's 40 mm mrad is "too large for the MI without prohibitive losses"; ICD-2 reduced it to 25 mm mrad [eldred_valishev_rcs p. 7]. Design emittance should grow until limited by MI acceptance [eldred_valishev_rcs p. 10].
- MI space charge: the MI Laslett tune shift scales as $1/(\beta^2\gamma^3)$ at fixed geometric acceptance; with a 474 m ring at 8 GeV (6+6 batches, 250e12 for 2.4 MW) the MI tune shift is 0.20, compared with about 0.063 for PIP-II; the authors recommend 600-660 m and 10-11.5 GeV to reduce it [eldred_valishev_rcs p. 10-11]. PIP-II Table 2.20 gives an MI injection Laslett tune shift of -0.06 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]; Recycler space-charge tune shift at injection about 0.1 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88].
- MI aperture at injection: kicker apertures 33 x 81 mm (MI-10 injection kicker 44 x 95 mm); a 40 pi, 95 % beam is 21 x 49 mm (V x H) at a quadrupole [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 211] (Section 10.5).

Note (not in source): 16 mm mrad (95 %, normalized) at 8 GeV ($\beta\gamma$ = 9.474) is 1.69 mm mrad geometric; at 0.8 GeV ($\beta\gamma$ = 1.5596) it is 10.3 mm mrad. 2.5 mm mrad rms x 6 = 15 mm mrad (95 % of a 2D Gaussian). The MI numbers in the sources are of two kinds: the acceptance (40 mm mrad) and the beam emittance the MI can take with acceptable loss (18-20 mm mrad); the ring must deliver at most about 16-20 mm mrad (95 %, normalized) at 8 GeV, and should not be designed to deliver the PD2 value of 40.

## Consequences for the Booster replacement

Requirement numbers follow master_prompt.txt.

1. **Circumference 474.2 m.** Extraction and transfer are the reason for this number: 474.2 m = 3319.419/7 m, h = 84, h_MI = 588, so the ring RF at 8 GeV (52.81 MHz) equals the MI RF and each ring bucket maps onto one MI bucket (Section 10.2). Six (PD2, boxcar) or twelve (PIP-II, slip-stacked) batches fill the MI or Recycler. Note (not in source): the closed-orbit length at extraction must be $C_{MI}/7$; a 1 mm error moves the natural RF frequency by 111 Hz at 52.81 MHz, and the references give no tolerance. Harmonic numbers that divide 84 would also map onto MI buckets but fill only every second, third, ... MI bucket; the references take h = 84.
2. **Peak dipole < 1.4 T.** Applies to ring dipoles; extraction elements in the sources run at 0.86 T (Booster septum at 8 GeV), 1.0 T (Lambertson), 1.08 T (PD2 septum) at 8 GeV, below 1.4 T. Kickers are 0.007-0.055 T. Note (not in source): a septum must give $\theta L$ = 29.65 x 1.4 = 41.5 mrad m at 1.4 T, i.e. 44 mrad needs at least 1.0 m and 146 mrad at least 3.1 m. The sources do not say whether the 1.4 T limit applies to septa.
3. **Stable MAD-X Twiss.** The extraction region must give (a) phase advance near 90 deg (93-102 deg used) in the kick plane between kicker and septum, (b) large beta in the kick plane at both (about 20 m in the Booster), (c) zero dispersion (all new designs). The lattice file should include the kickers and septum as drifts or markers of the lengths in Section 3, and any DC bump magnets.
4. **Minimum spacing for flanges.** Insertion lengths in the sources: PD2 kicker 1.2 m per 1 m magnet (1.16 m effective), septum 4.4 m for a 4 m magnet, bump pair 1 m for two 0.25 m magnets [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108]; Booster long straight 5.68 m flange to flange holds four 1.118 m kickers [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178], [booster_1973/03_p098-122 p. 117]; J-PARC kicker tanks about 2.5 m for three 0.6 m kickers and 4.1 m for five [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 154].
5. **0.8 to 8 GeV.** Extraction energy is fixed at 8 GeV by the Recycler (short answer 19). RF runs 44.70 to 52.81 MHz at h = 84. The gap of 3 buckets is 67.1 ns at 0.8 GeV and 56.8 ns at 8 GeV. DC orbit bumps at the septum are 6.07 times larger at 0.8 GeV than at 8 GeV; a septum close to the orbit reduces the aperture during the whole cycle (Booster: 23 pi acceptance with the septum 15 mm above centre) [booster_1973/03_p098-122 p. 118]. PIP-II beam numbers (6.5e12, 16 mm mrad, 0.1 eV s) are for 0.8 GeV injection, 20 Hz.
6. **No transition crossing.** No conflict with extraction. Note from PD2: bunches from a transition-free ring are bright (just over 0.1 eV s) and must be diluted in the MI before its own transition [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 153, 155]; with Recycler slip-stacking 0.1 eV s (97 %) is the requirement anyway [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84].
7. **RF real estate for at least 20 Hz.** The repetition rate sets the slip-stacking separation $\Delta f = 84 f_{rep}$ = 1680 Hz at 20 Hz, the upper value the sources accept [eldred_valishev_rcs p. 8-9]; above 20 Hz not all pulses can go to slip-stacking. The last 2.5 ms of the present 15 Hz cycle are used for phase lock to the MI [booster_rookie_book/01_p001-046 p. 26]; at 20 Hz the half-period is 25 ms. Extraction takes two straight-section drifts that are then not available for RF.
8. **Injection straight at least 8 m.** Extraction needs its own space: about two 6 m drifts one cell apart (Booster, PD2 hardware). PD2 puts injection and extraction in different 75.4 m straights [protondriver2_2002/01_ch01-03_layout_optics p. 14]; Nagaitsev-Lebedev put injection, extraction and collimation in the same straight [nagaitsev_lebdev_rcs p. 4]. In the present Booster, injection is at Long 1, extraction kickers at Long 2 and septum at Long 3 (MI-8), dump extraction at Long 12-13 [booster_rookie_book/02_p047-086 p. 63].
9. **Fit in the 10 ft tunnel with an aisle.** Vertical extraction keeps the first metres of the extracted line above the ring; the present Booster septum bends 44 mrad up and a second magnet levels the beam [booster_1973/03_p098-122 p. 118]. Horizontal systems reach far from the ring axis (J-PARC septa to about 1 m from the axis [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 154]; SNS 185 mm vertical at 20 m [tang_ring_design p. 15]). The existing MI-8 line leaves the Booster near periods P3/P4 [bar_rf_booster_tunnel p. 9]. PD2 extraction enclosure: 10 ft wide, 8 ft high [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126].
10. **Minimize peak beta.** Conflicts with kicker strength, which scales as $1/\sqrt{\beta_k\beta_s}$: the present Booster needs only 1.1 mrad because $\beta_y \approx 20$ m at kicker and septum, while PD2 with $\beta_y$ 6-18 m in its straights needs about 4 mrad. Note (not in source): placing kicker and septum at the local vertical beta maxima of an otherwise low-beta lattice keeps the kick at 1-2 mrad (0.03-0.06 T m) without raising the ring peak beta above about 20 m.

## Open points and gaps in the references

What the references do not cover:
- No reference gives an extraction design for a new 474.2 m, 0.8-8 GeV, 20 Hz ring. PD2 (0.6-8 GeV, 15 Hz) is the closest and its extraction design is brief; the phase advance it uses is not printed.
- Kicker-to-septum phase advance is not printed for J-PARC RCS, J-PARC MR or Nagaitsev-Lebedev.
- No tolerance on the circumference (orbit length) for bucket-to-bucket transfer to the MI.
- The Recycler circumference and the rise time of the Recycler and MI-10 injection kickers are not given; the 3-bucket gap is stated as a Recycler/MI requirement without the derivation.
- Kicker and septum operation at 20 Hz (PFN charging, septum pulse at 20 Hz, heating) is not discussed for an 8 GeV ring. The present Booster septum uses a 460 us half-sine at 15 Hz.
- Whether the 1.4 T limit applies to septa.
- The abort and dump extraction for a new ring is not specified (present Booster has a dump extraction at Long 13; Nagaitsev-Lebedev has no dedicated abort).
- Geometry of an 8 GeV line from a new ring in the existing tunnel to MI-8 is not covered beyond the present Long 3 extraction.
- Whether the MI can take more intensity per Booster batch than PIP-II: Eldred-Valishev give an MI tune shift of 0.20 for a 474 m, 8 GeV ring at 2.4 MW and recommend a larger ring [eldred_valishev_rcs p. 10-11].

Conflicts and printing errors between or within sources:
- PD2 kicker angle 0.75 mrad (Table 7.3) vs 0.87 mrad from B x L at 8 GeV; possibly gap and width interchanged; orbit bump label "@ 400 MeV" fits 600 MeV [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108].
- PD2 RF range printed 42.08 to 52.52 MHz [protondriver2_2002/03_ch05_technical_systems p. 55] vs 52.81 MHz elsewhere.
- PD2 populated buckets 81 (Table 4.1), 82 (Table 5.1.1), 84 bunches (Table 2.1); gap "equal to kicker rise time" vs 3 buckets in PIP-II and Nagaitsev-Lebedev.
- Booster kicker rise time 25 ns (text) vs "25 usec" (Table J-I); kick per kicker "1.05 E-03 mm/KV"; displacement 25 mm vs 30 mm; phase advance 102 deg (text) vs about 110-150 deg in Fig. 7.4 [booster_1973/03_p098-122 p. 117, 119], [booster_rookie_book/02_p047-086 p. 63-65].
- J-PARC RCS: 10 kickers (FY2000) vs 8 (FY2001); field rise 257 / 263 / 300 ns; bunch gap 350 vs < 347 ns; four SEPEX septa (214.5 mrad) vs three SM septa (274 mrad) vs 218 mrad in the transport study [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 461, 468], [jparc_tdr/13_ch10b_parameter_list p. 751-754], [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 217].
- J-PARC MR fast extraction: 5 kickers in text vs 6 in table; SM3 field and kick values at 30 GeV inconsistent [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 260, 262].
- Transverse emittance at the MI: PD2 used 40 pi (equal to MI acceptance); Eldred-Valishev say the MI accepts about 18 mm mrad (95 %) and PD2's 40 is too large; PIP-II requires 20 mm mrad.
- Longitudinal emittance: 0.1 eV s (97 %, PIP-II, slip-stacking) vs 0.2 eV s (95 %, PD2, boxcar) vs 0.35-0.6 eV s (Nagaitsev-Lebedev, boxcar). The value depends on the stacking method.
- PD2 extracted bunch length "1 ns rms" (Table 2.2) vs 0.2 ns rms after bunch rotation (Figs. 4.9-4.10) vs PIP-II 8.2 ns full (97 %).
