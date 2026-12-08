---
topic: space_charge_apertures_and_beam_parameters
scope: Beam intensity, emittances and space charge (Laslett tune shift formulas and values, bunching factor, working points and resonances, emittance growth and halo), the chain from painted emittance to collimator acceptance to physical aperture, beam size and magnet aperture formulas with worked examples at 0.8 GeV, and why peak beta matters.
sources: [wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, tang_ring_design, eldred_valishev_rcs, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge, jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/12_ch10a_parameter_list, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, nagaitsev_lebdev_rcs, padidar_lattice_optimization, chou_rcs, booster_1973/01_p001-053, booster_1973/03_p098-122, booster_rookie_book/02_p047-086]
updated: 2026-12-08
---

# Space charge, apertures and beam parameters

## What this page covers

This page gives a designer of the 0.8 to 8 GeV, 474.2 m, 20 Hz Booster replacement what is needed to

1. compute the incoherent space-charge (Laslett) tune shift at injection for a given intensity, emittance and bunching factor, with every source's formula and a worked example for the PIP-II intensity of 6.5e12 protons per pulse;
2. compute the half-aperture a magnet or vacuum chamber needs from beta, dispersion, emittance, momentum spread and orbit allowance, with every source's aperture formula and worked examples;
3. know the emittances, collimator acceptances and physical acceptances of every machine in the references (one table);
4. know the tune-shift limits used by the sources, the bunching factor values and how to raise it, working-point and resonance rules, measured or simulated emittance growth and halo;
5. understand why the peak beta function matters (requirement 10 of master_prompt.txt) and how it enters aperture, magnet size, resonance strength and eddy currents.

Neighbouring pages (other agents write them; refer to them by file name):
- `instabilities_and_impedance.md`: coherent instabilities, space-charge impedance, resistive wall, e-cloud, microwave and head-tail thresholds. Here only the incoherent tune shift and the coherent quadrupole mode are treated.
- `injection_straight_and_h_minus_injection.md`: H- injection, foil, painting hardware and bump schemes. Here only the painted emittance and its effect on space charge.
- `collimation_and_beam_loss.md`: loss limits per metre, collimator layout and phase advances. Here only the acceptance ratios between painted beam, collimator and physical aperture.
- `magnets_rapid_cycling.md` and `vacuum_chambers_and_component_spacing.md`: magnet gap, good field region, chamber wall, eddy currents. Here only the beam-side requirement on the aperture.
- `lattice_design_principles.md`: cell types and thin-lens formulas that give beta_max and D_max.
- `machine_parameter_survey.md`: full parameter lists of all machines.
- `existing_booster_lattice_and_magnets.md`: present Booster optics and magnets in full.
- `rf_acceleration_and_ramp.md`: RF voltage program, which sets the bunching factor.
- `extraction_and_downstream_requirements.md`: Recycler and Main Injector acceptance.

## Conventions and notation

**Energies.** T is kinetic energy. "0.8 GeV" and "8 GeV" are kinetic. Proton mass m_p = 0.938272 GeV.

Note (not in source): kinematics used on this page (gamma = 1 + T/m_p, Brho [T m] = 3.33564 p [GeV/c]):

| T (GeV) | gamma | beta | beta*gamma | beta^2 gamma^3 | beta gamma^2 | Brho (T m) |
|---|---|---|---|---|---|---|
| 0.2 | 1.21316 | 0.56616 | 0.6868 | 0.5723 | 0.8332 | 2.150 |
| 0.4 | 1.42632 | 0.71306 | 1.0170 | 1.4753 | 1.4506 | 3.183 |
| 0.6 | 1.63947 | 0.79244 | 1.2992 | 2.7672 | 2.1300 | 4.066 |
| 0.8 | 1.85263 | 0.84181 | 1.5596 | 4.5060 | 2.8893 | 4.881 |
| 1.0 | 2.06579 | 0.87503 | 1.8076 | 6.7499 | 3.7342 | 5.657 |
| 2.0 | 3.13158 | 0.94764 | 2.9676 | 27.579 | 9.2933 | 9.288 |
| 3.0 | 4.19737 | 0.97121 | 4.0765 | 69.751 | 17.111 | 12.758 |
| 8.0 | 9.52631 | 0.99448 | 9.4737 | 854.99 | 90.249 | 29.650 |

Note (not in source): for C = 474.2 m, mean radius R = C/(2 pi) = 75.471 m; revolution frequency at 0.8 GeV f_rev = beta c / C = 0.84181 x 299792458 / 474.2 = 532.2 kHz. For N = 6.5e12 the average current is N e f_rev = 6.5e12 x 1.602e-19 x 532.2e3 = 0.554 A; with B_f = 0.4 the peak current is 1.39 A.

**Classical proton radius.** r_p = 1.535e-18 m (sources print 1.53e-18 m [tang_ring_design p. 9] [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120]; Wei writes r0 = e^2/(4 pi eps0 m0 c^2) [wei_ring_design/01_p001-028 p. 26]). This page uses 1.5347e-18 m in its own arithmetic.

**Tune shift sign.** The incoherent space-charge tune shift is negative (tune depression). This page quotes it as a positive magnitude Delta_nu_sc = |Delta nu| unless a sign is needed (image terms can have either sign). Sources write "tune shift", "tune spread", "Laslett tune shift" or "tune depression" for the same quantity; Wei Eq. (18) is printed without the minus sign [wei_ring_design/01_p001-028 p. 26].

**Emittance.** Page convention: normalized, 95 %, in mm mrad (= micrometre), without pi. Symbols: eps_n (normalized), eps_g = eps_n/(beta gamma) (geometric, also called unnormalized), eps_rms (rms), eps_95 (95 %), eps_100 or eps_t (full or total, the edge of a uniform beam).
- Source conventions differ:
  - PIP-II CDR, Eldred-Valishev, Nagaitsev-Lebedev, PD2: normalized 95 % in mm mrad (PD2 writes "40 pi mm mrad").
  - J-PARC TDR: unnormalized full emittance in "pi mm mrad"; the number in front of pi is the value in the formulas [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120]. J-PARC MR takes its 54 pi as 4 x rms [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 280].
  - Wei: unnormalized (geometric) full emittance in "pi um" (= pi mm mrad) [wei_ring_design/02_p026-050 pp. 44-45].
  - Booster 1973: unnormalized at 200 MeV, "pi mm mrad" [booster_1973/01_p001-053 p. 12].
  - Tang Table 3: normalization not stated [tang_ring_design p. 8].
- Conversion between rms and 95 %: for a Gaussian beam the 95 % emittance is 6 x rms ("eps_L95% = 6 pi sqrt(...), the 95 % emittance for a Gaussian" [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 75]). Note (not in source): the Courant-Snyder invariant of a 2D Gaussian beam is exponentially distributed with mean 2 eps_rms, so the fraction inside eps is 1 - exp(-eps/(2 eps_rms)); 95 % gives eps_95 = 2 ln(20) eps_rms = 5.99 eps_rms. For a uniform (KV) beam, eps_t = 4 eps_rms.
- A second "95 %" exists: Eldred-Valishev's aperture formula puts the 95 % emittance at 1.96 sigma, i.e. eps_95 = 1.96^2 eps_rms = 3.84 eps_rms (95 % of a 1D Gaussian projection) [eldred_valishev_rcs p. 15], while their tune-shift form factor F = 3 corresponds to eps_95 = 6 eps_rms [eldred_valishev_rcs p. 14]. Note (not in source): the two are not consistent; the aperture formula with 1.96 is the more conservative reading for aperture (it gives a larger sigma for a given eps_95), the F = 3 reading is the standard one for the 2D emittance.

**Bunching factor.** Page convention: B_f = (average current)/(peak current) <= 1, where the average is over the full circumference. Its inverse is written B = 1/B_f >= 1.
- B_f <= 1 is used by Wei [wei_ring_design/01_p001-028 p. 26], Tang [tang_ring_design p. 9], PD2 [protondriver2_2002/02_ch04_beam_dynamics p. 43], J-PARC [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120] and the MI chapter of PD2 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148].
- B >= 1 ("bunching factor = peak/average current") is used by Eldred-Valishev [eldred_valishev_rcs p. 14], PIP-II (B = (dN/ds)_max/(N_b q/C)) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65] and Nagaitsev-Lebedev ("bunching factor 2.2") [nagaitsev_lebdev_rcs p. 3].
- Conversions on this page: B = 2.5 means B_f = 0.4; B = 3 means B_f = 0.33; B = 2.2 means B_f = 0.45.

**Acceptance.** Acceptance A (geometric, same units as eps_g) of an aperture of half-size a at a point with beta function beta and no dispersion: A = a^2/beta. The normalized acceptance is A_n = beta gamma A. With dispersion D and relative momentum offset delta = Delta p/p, the beam edge is x = sqrt(eps beta) + |D| delta.

**Other symbols.** N: total number of protons in the ring (all bunches); h or q: harmonic number; N_b: protons per bunch; nu_x, nu_y: betatron tunes; C: circumference; R = C/(2 pi); sigma_x, sigma_y: rms beam sizes; a_x, a_y: half-width and half-height of a uniform beam; h_c, g: chamber half-height and magnet half-gap in Laslett formulas (written h and g in the sources); c.o.d.: closed-orbit distortion.

## Short answers for the designer

1. At 0.8 GeV with 6.5e12 protons, a uniform (well painted) beam whose edge is eps_n = 16 mm mrad and B_f = 0.4 has Delta_nu_sc = N r_p/(2 pi eps_g beta^2 gamma^3 B_f) = 0.086. A Gaussian beam with the same 95 % emittance has three times that at its centre, 0.26. The PIP-II design value for the painted Booster beam is 0.17, and its simulation gives 0.18 to 0.19 at about 1 ms and never more than 0.2 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 52, 66]. See the worked example below.
2. Tune-shift limits used by the sources: losses start at 0.25 or more (resonance crossing), target below 0.15 with painting [wei_ring_design/01_p001-028 p. 5]; about 0.3 for 100-200 kW RCS, about 0.2 for 0.5-1 MW RCS [tang_ring_design p. 9]; 0.16 judged acceptable at J-PARC (1 MW) for growth within 1.5 times [jparc_tdr/01_ch1_overview_and_contents p. 50]; 0.17 is the PIP-II Booster requirement [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; 0.25 for PD2 [protondriver2_2002/01_ch01-03_layout_optics p. 23].
3. The space-charge tune shift does not depend on beta in the smooth approximation: it depends on N, the emittance, the bunching factor and beta^2 gamma^3. Beta enters through the aperture: for a fixed magnet gap, lower beta lets a larger emittance be painted, which lowers the tune shift. J-PARC calls this "perhaps the most cost-effective method" to raise the space-charge limit [jparc_tdr/01_ch1_overview_and_contents p. 48] [padidar_lattice_optimization p. 4].
4. Raising injection energy from 400 to 800 MeV multiplies beta gamma^2 by 1.99 and beta^2 gamma^3 by 3.05 (Note (not in source)). PIP-II says 800 MeV allows 50 % more intensity with 30 % lower tune shift [pip2_cdr/01_ch1-2.1_goals_linac p. 6] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; the plain scaling gives 25 % lower at fixed normalized emittance (Note (not in source): 1.5/1.99 = 0.75).
5. Bunching factor: about 0.3 with a single harmonic at injection, 0.4 to 0.41 with a second harmonic [jparc_tdr/01_ch1_overview_and_contents p. 50] [jparc_tdr/12_ch10a_parameter_list p. 738]; PIP-II longitudinal painting gives B = 2.5 (B_f = 0.4) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]; Nagaitsev-Lebedev get B = 2.2 (B_f = 0.45) with dual harmonic and painting [nagaitsev_lebdev_rcs pp. 3, 22]. B_f drops during capture and acceleration (J-PARC fundamental only: 0.315 at injection, 0.145 at 14 ms) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 159].
6. PIP-II Booster beam: 6.7e12 injected, 6.5e12 extracted, 20 Hz, 16 mm mrad (95 %, normalized), Laslett 0.17, 0.1 eV s [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. After painting, 95 % of the beam is within 17 and nearly 100 % within 23 mm mrad [p. 62]. Eldred-Valishev list 15 mm mrad for the same beam [eldred_valishev_rcs p. 7].
7. Main Injector / Recycler acceptance at 8 GeV: 40 pi mm mrad normalized [protondriver2_2002/01_ch01-03_layout_optics p. 11]; the MI accepts Booster beam up to about 18 mm mrad (95 %, normalized); acceptance/emittance ratio 2.2 [eldred_valishev_rcs pp. 10, 14]. So the 8 GeV beam should stay below about 18 mm mrad 95 % normalized.
8. Aperture hierarchy rules: J-PARC paints to 216, collimates at 324 (1.5 x painted), and has physical aperture 486 (1.5 x collimator) pi mm mrad [jparc_tdr/01_ch1_overview_and_contents p. 48]; SNS RCS version: pipe acceptance 2 x painted emittance at Delta p/p = +-1 %, collimators at 1.15 to 1.5 x painted [wei_ring_design/01_p001-028 p. 11]; Eldred-Valishev: collimator at 3 sigma, ring at 1.5 x collimator acceptance ("3.6 sigma") [eldred_valishev_rcs p. 15]; PD2: aperture for 3 x the 95 % emittance plus dispersion plus 10 mm c.o.d. [protondriver2_2002/01_ch01-03_layout_optics p. 18].
9. Half-aperture formulas: PD2: A = sqrt(3 eps_N beta_max/(beta gamma)) + D_max Delta p/p + c.o.d. [protondriver2_2002/01_ch01-03_layout_optics p. 18]; Eldred-Valishev: a(k) = (k/1.96) sqrt(max(beta_x, beta_y) eps_n/(beta gamma)) + max(D) delta_max with k = 3.6 [eldred_valishev_rcs p. 15]. At 0.8 GeV, eps_n = 16 mm mrad, beta = 20 m, D = 2.5 m, Delta p/p = 2.2e-3: PD2 gives 40 mm, Eldred-Valishev 32 mm; with Delta p/p = 1 %: 60 mm and 51 mm (worked examples below).
10. Orbit allowances in the sources: 10 mm ("generously") in PD2 [protondriver2_2002/01_ch01-03_layout_optics p. 18]; 6 mm in Nagaitsev-Lebedev [nagaitsev_lebdev_rcs p. 10]; 5 mm clearance in SNS [wei_ring_design/01_p001-028 p. 11] and in the PIP-II transfer line [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49]; 10 mm added to the beam size for the J-PARC 3NBT duct [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 219]. Uncorrected c.o.d. is up to about 10 mm (J-PARC RCS, 13 mm peak) and below 1 mm after correction [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction pp. 124-125]; PD2 uncorrected rms 3 to 12.5 mm [protondriver2_2002/01_ch01-03_layout_optics p. 34].
11. Momentum acceptance: +-1 % in PD2 [protondriver2_2002/01_ch01-03_layout_optics p. 19], J-PARC RCS [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119] and Tang [tang_ring_design p. 8]; +-2 % in dispersive regions of the SNS RCS version [wei_ring_design/01_p001-028 p. 11]. PIP-II bucket half-height at injection 2.2e-3, rms Delta p/p about 1e-3 at 1 ms [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 57, 66].
12. Present Booster apertures: vertical full gap 1.64 in (F) and 2.25 in (D), horizontal good field 4.3 in (F) and 3 in (D); acceptance 90 pi (H) and 40 pi (V) mm mrad unnormalized at 200 MeV [booster_1973/01_p001-053 p. 12]; beta_x max 33.7 m, D 3.2 m [protondriver2_2002/01_ch01-03_layout_optics p. 12]; RF cavity aperture 2-1/4 in diameter [booster_1973/01_p001-053 p. 13], 5.7 cm [eldred_valishev_rcs p. 18].
13. Peak beta targets in recent designs: 15.1/20.3 m (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 19]; about 15 m in regular FODO cells of the 553 m RCS [nagaitsev_lebdev_rcs p. 4]; 13 m (arc) and 30 m (straight) in Eldred-Valishev [eldred_valishev_rcs p. 19]; 15.6/16.2 m (Chou) [chou_rcs p. 2]; 26.3 m in J-PARC RCS [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122]; 33.7 m in the present Booster. PD2 informal rule: beta <= 20 m and D <= 2.5 m give about +-5 cm, split evenly between betatron and dispersion [protondriver2_2002/01_ch01-03_layout_optics p. 23].
14. Magnet size scales with aperture squared (transverse, return flux) or cubed (longitudinal, same integrated field) [eldred_valishev_rcs p. 15] [padidar_lattice_optimization p. 4]. Large-aperture magnets also have large fringe fields [jparc_tdr/01_ch1_overview_and_contents pp. 42-43].
15. Multipole-error tune shifts scale as beta^k eps^(k-1) for a 2(k+1)-pole, and resonance strengths as beta_x^(|m|/2) beta_y^(|n|/2) [wei_ring_design/02_p026-050 pp. 27-28]; high beta amplifies field errors.
16. Eddy-current figure of merit chi = max(beta)/rho^2 <= 0.012 m^-1 for an Inconel chamber at 15 Hz (Eldred-Valishev lattice 0.010, present Booster 0.017) [eldred_valishev_rcs pp. 16-17]. Peak beta is proportional to FODO cell length, so many short cells give low beta [eldred_valishev_rcs p. 18].
17. Working point: keep the tune footprint (0.1 to 0.4 below the bare tunes) away from integer and half-integer lines and structure resonances; split tunes at least half a unit or use the coupling-resonance knowledge; phase advance per period below 90 deg [tang_ring_design pp. 6-7, 9-10] [wei_ring_design/01_p001-028 pp. 8-11]. The half-integer structure resonance is the most dangerous [tang_ring_design p. 9].
18. Coherent quadrupole mode: nu_quad = 2[nu - (3/4)|Delta_nu_incoh|]; it, not the incoherent tune, meets the half-integer stopband [protondriver2_2002/02_ch04_beam_dynamics p. 44]. Wei's form: resonance at k/l = nu0 - C_l Delta_nu_sc with C_2 = 1/2 to 3/4 (5/8 for split tunes) [wei_ring_design/01_p001-028 p. 26].
19. Emittance growth: in J-PARC simulations, 99 % emittance grows strongly above about 20 A peak current; it doubles at 30 A (190 to 400 pi mm mrad) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge pp. 180-181]; most growth in the first 20 to 40 turns [p. 182]. An asymmetric painted distribution causes it; a symmetric one at 20 A shows no blow-up [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport pp. 212-213].
20. Painting lowers the tune shift by about 2 compared with a Gaussian of the same 95 % emittance (PIP-II: painted beam density equals that of a Gaussian with 5 mm mrad rms normalized instead of 16/6 = 2.7) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 65-66].
21. Image (wall) terms are small at injection for chambers of a few cm: below 1/5 of the direct term [tang_ring_design p. 9]; +0.013 (x) and -0.018 (y) against -0.153 and -0.216 direct in PD2 [protondriver2_2002/02_ch04_beam_dynamics p. 44].
22. Dynamic aperture must exceed the physical aperture [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 128]; PD2 asks for at least 3 x the beam emittance over Delta p/p = +-1 % [protondriver2_2002/01_ch01-03_layout_optics pp. 18, 23].
23. The injection bump region needs the full ring aperture plus the bump [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141]; Nagaitsev-Lebedev enlarge Q3-Q6 from 25 to 45 mm radius [nagaitsev_lebdev_rcs p. 16]; quadrupoles downstream of the foil need larger aperture [eldred_valishev_rcs p. 25].
24. Uncontrolled loss limit 1 W/m [wei_ring_design/02_p026-050 p. 29]; PIP-II Booster ring-wide loss limit 525 W [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. Details in `collimation_and_beam_loss.md`.

## 1. Space-charge tune shift: formulas

### 1.1 The common core of all formulas

All sources start from the direct (self-field) incoherent tune shift of a beam in a smooth focusing ring. For a uniform (KV) beam with total (edge) geometric emittance eps_t, round or elliptical, the tune shift is uniform across the beam:

  Delta_nu_sc = N r_p / (2 pi eps_t beta^2 gamma^3 B_f)        (KV form)

For a Gaussian beam the shift is largest at the centre:

  Delta_nu_sc(centre) = N r_p / (4 pi eps_rms beta^2 gamma^3 B_f)        (Gaussian form)

Note (not in source): equivalences between the source formulas.
- KV with eps_t = 4 eps_rms gives N r_p/(8 pi eps_rms ...), half of the Gaussian centre value at equal rms emittance. This is Wei's f_sc = 1/2 (uniform) versus f_sc = 1 (Gaussian) [wei_ring_design/01_p001-028 p. 26].
- Gaussian with eps_95 = 6 eps_rms: N r_p/(4 pi (eps_95/6) ...) = 3 N r_p/(2 pi eps_95 ...). This is Eldred-Valishev's F = 3 [eldred_valishev_rcs p. 14].
- With normalized emittance eps_n = beta gamma eps_g: beta^2 gamma^3 eps_g = beta gamma^2 eps_n, so the KV form reads N r_p/(2 pi eps_n beta gamma^2 B_f). At fixed normalized emittance the shift scales as N/(beta gamma^2).
- Smooth approximation beta_perp = R/nu [wei_ring_design/01_p001-028 p. 26]: the beta function cancels between beam size (sigma^2 = eps beta) and the focusing integral, so beta does not appear.

### 1.2 Wei (high-intensity ring design review)

Eq. (17), incoherent tune spread on axis with image and neutralization terms [wei_ring_design/01_p001-028 p. 26]:

  Delta_nu_{x,y} = - f_sc N0 r0 R0 / (2 pi B_f nu_{x,y,0} beta^2 gamma) x [ (1/(sigma_{x,y}(sigma_x + sigma_y))) (1/gamma^2 - eta_e) + A^e_im (1/gamma^2 - eta_e) + A^m_im ]

Symbols: N0 number of protons in the ring; r0 classical proton radius; R0 = C/(2 pi); nu_{x,y,0} bare tunes; sigma_{x,y} rms beam sizes; f_sc = 1/2 for a uniform and 1 for a Gaussian distribution; B_f <= 1 bunching factor (average over peak density); eta_e neutralization factor (electron cloud); A^e_im, A^m_im electric and magnetic Laslett image coefficients [wei_ring_design/01_p001-028 p. 26] [wei_ring_design/02_p026-050 pp. 44-45]. The electron-cloud term enters relative to the direct term as -gamma^2 eta_e.

Eq. (18), round beam, no neutralization, no images, smooth approximation beta_perp = R0/nu0 (Eq. 19) [wei_ring_design/01_p001-028 p. 26]:

  Delta_nu_sc = f_sc N0 r0 / (4 pi B_f eps_rms beta^2 gamma^3),    eps_rms = sigma^2/beta_perp (unnormalized rms)

(printed without minus sign). Wei states: the tune shift is proportional to the line density times the circumference, i.e. to the total N at given B_f; it falls strongly with energy; dispersion increases the beam size and reduces the shift; image fields matter more at higher energy [wei_ring_design/01_p001-028 pp. 25-26].

### 1.3 Tang (RCS design review)

Eq. (3) [tang_ring_design p. 9]:

  Delta_Q = - N r_c / (2 pi eps beta^2 gamma^3 B_f)

N = h_RF n_bunch the total number of particles with all buckets filled; r_c = 1.53e-18 m; eps unnormalized emittance; B_f bunching factor. Eq. (4) gives a local version Delta_Q(s) = - r_c I(s) R/(2 pi eps beta^2 gamma^3) with I(s) a local line density; the source page notes a dimension problem in it as printed [tang_ring_design p. 9]. This is the KV form; Tang does not say whether eps is rms, 95 % or total. Image incoherent force is below 1/5 of the direct force in Tang's example; in a round pipe the electric image cancels for the incoherent shift but acts on the coherent motion [tang_ring_design p. 9].

### 1.4 J-PARC TDR

RCS [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120]:

  Delta_nu = - r_p n_t / (2 pi beta^2 gamma^3 eps B_f)

r_p = 1.53e-18 m; n_t = 8.3e13 total particles; eps the unnormalized (full) emittance, value without pi; B_f bunching factor. With B_f = 0.3 (fundamental) and 0.4 (with second harmonic) at 216 pi mm mrad the shift is about 0.2 and 0.15 [p. 120]. Note (not in source): beta^2 gamma^3 = 1.4753 at 0.4 GeV gives 0.211 and 0.159, as printed. Fig. 2.2.2.1.3 plots the shift against emittance for B_f = 0.2, 0.3, 0.4; for B_f = 0.3: about 0.46 at 100, 0.23 at 200, 0.15 at 300 pi mm mrad (read from figure, approx.) [p. 121].

MR [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 280]:

  Delta_nu = - (r_p n_t / (2 pi beta^2 gamma^3 eps)) x (F/B_f)

eps the total emittance, taken as 4 x rms independent of distribution; F form factor for image charge and current effects, "about 2" at 3 GeV (p. 280) and 1.7 in the simulation section (p. 281). For 3.3e14, 54 pi mm mrad, B_f = 0.3, F = 1.7 the shift is about 0.12; it assumes a uniform beam, and the maximum shift of a realistic distribution is larger [p. 280]. Note (not in source, from the source page check): 3.3e14, 3 GeV (beta 0.971, gamma 4.197) gives 0.121.

Peak current at RCS injection: I_peak = 9.83e-14 N/B_f [A] (= e f_rev N/B_f at 400 MeV) [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 178].

### 1.5 Eldred-Valishev (Fermilab RCS proposal)

Eq. (4.1) [eldred_valishev_rcs p. 14]:

  Delta_nu = N r0 F B / (2 pi eps_n beta gamma^2) = N r0 F B / (2 pi eps_g beta^2 gamma^3)

N protons in the ring; r0 classical proton radius; F transverse form factor, F = 3 if eps_n is the 95 % normalized emittance of a Gaussian; B = peak/average current (>= 1); images neglected; the authors call it an upper bound on the tune spread. FB about 5 is consistent with the painted PIP-II beam [p. 15]. Their RCS (26e12, 24 mm mrad, 1 GeV, FB = 5) gives 0.35; at 0.8 GeV it would be 0.44 [p. 14]; a second harmonic at 1/3 of the main voltage lowers it by about 1.5 to 0.24 [p. 15]. Note (not in source): the formula gives 0.354 at 1 GeV and 0.46 at 0.8 GeV (beta gamma^2 = 2.889); the printed 0.44 is 4 % lower.

Per superperiod: J-PARC 0.3 total, 0.1 per superperiod; Eldred-Valishev RCS 0.35 total, 0.044 per superperiod (8 superperiods). The present Booster does not get the full benefit of its 24-fold symmetry; modern correction gives beta beating below 5 % [eldred_valishev_rcs pp. 14-15].

### 1.6 PIP-II CDR

Eq. (2.9) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65]:

  delta_nu_{x,y} = - (r_p q N_b B / (2 pi beta^2 gamma^3)) < beta_{x,y} / (sigma_{x,y} (sigma_x + sigma_y)) >_s

q harmonic number (84); N_b protons per bunch (q N_b = N if all buckets are filled); B = (dN/ds)_max/(N_b q/C) >= 1; sigma_x = sqrt(eps_x beta_x + D_x^2 sigma_p^2), sigma_y = sqrt(eps_y beta_y); eps rms geometric emittances; sigma_p rms momentum spread; average over the ring. This is the Gaussian form with the local beta and dispersion kept.

Note (not in source): for a round beam without dispersion, beta/(sigma(sigma_x + sigma_y)) = 1/(2 eps_rms) and Eq. (2.9) becomes N r_p B/(4 pi eps_rms beta^2 gamma^3), the Gaussian form. Dispersion lowers the horizontal and vertical shifts: at beta = 20 m, D = 2.5 m, sigma_p = 1e-3 and eps_rms,n = 5 mm mrad at 0.8 GeV the local factor drops from 1/(2 eps) = 1.56e5 m^-1 to 1.45e5 (x) and 1.52e5 (y), i.e. by 7 % and 2 %.

Painting [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 65-66]: the painted distribution has the same central density as a Gaussian with 5 mm mrad rms normalized emittance (95 % about 30), while the painted 95 % emittance is 16; painting halves the tune shift. Fig. 2.62 (simulated distribution, measured bunching factor and momentum spread): delta_nu about -0.19 (y) and -0.18 (x) at about 1 ms, about -0.1 at 5 ms, -0.06 at transition (about 12 ms), -0.02 at 25 ms; never above 0.2 [p. 66]. Fig. 2.61: low-intensity bunching factor B (peak/average) about 3 at t = 0, 8 at 10 ms, 21 at transition, 4 at 25 ms (read from figure, approx.) [p. 65].

### 1.7 PD2 and MI chapters (Laslett form with image coefficients)

Eq. (4.2) of PD2 (same form as MI Eq. 14.2) [protondriver2_2002/02_ch04_beam_dynamics p. 43] [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148], as printed:

  Delta_nu_incoh,z = - (N_p r_p R / (pi nu_z gamma beta^2)) x [ (1/(gamma^2 B_f) + beta^2) eps_1z/h^2 + beta^2 eps_1z/h^2 + F beta^2 eps_2z/g^2 + 2 eps_spch,z / (gamma^2 a_y (a_x + a_y) B_f) ]

The coherent shift (Eq. 4.1, 14.1) has xi_1z in place of eps_1z in the first term and no space-charge term. Symbols: N_p protons in the ring; R mean radius; nu_z bare tune; h chamber half-height; g magnet pole half-gap; F fraction of the ring covered by poles; xi_1z, eps_1z, eps_2z Laslett coefficients; a_x, a_y beam half-width and half-height of a uniform beam; eps_spch,y = a_y/(a_x + a_y), eps_spch,x = a_y^2/[a_x(a_x + a_y)] [protondriver2_2002/02_ch04_beam_dynamics p. 43].

Coefficients:
- PD2 rectangular chamber 2h = 4 in, 2w = 6 in: xi_1x = 0.0887, xi_1y = 0.5737, eps_1x = -eps_1y = -0.1617; pole gap 2g = 4 in treated as parallel plates, eps_2x = eps_2y = -pi^2/24, F = 0.5 [protondriver2_2002/02_ch04_beam_dynamics p. 43].
- MI elliptical chamber 2h = 5.08 cm, 2w = 12.3 cm: xi_1x = 0.0049, xi_1y = 0.6114, eps_1x = -eps_1y = -0.2032; 2g = 5.31 cm, F = 0.5 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148].

PD2 result at 600 MeV, 2.5e13, 40 pi mm mrad (95 % normalized), B_f from a bunch area growing from 0.05 to 0.15 eV s: x: -0.153 (self) + 0.013 (image) = -0.140; y: -0.216 - 0.018 = -0.234 [protondriver2_2002/02_ch04_beam_dynamics p. 44]. Bunching factor in Fig. 4.1 starts at about 0.35 and has a minimum of about 0.17 (read from figure, approx.) [p. 44]. The text says the maximum shift is about 8 ms into the cycle; the curves in Fig. 4.1 have their minima at 2 to 3 ms [pp. 43-44].
Note (not in source): the KV form with eps_g = 40/1.2992 = 30.8 mm mrad, beta^2 gamma^3 = 2.767 and B_f = 0.35 gives 2.5e13 x 1.5347e-18/(2 pi x 30.8e-6 x 2.767 x 0.35) = 0.205, close to the printed self term 0.216.

MI result at 8 GeV with upgraded intensity: x: -0.059 + 0.113, printed as -0.054 (the sum is +0.054; Fig. 14.1 shows +0.055, so the printed sign is an error); y: -0.060 - 0.117 = -0.178. Space charge is "not so dominating" there; images dominate [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump pp. 148-149].

### 1.8 Worked example: 0.8 GeV, 6.5e12 protons, 474.2 m

Note (not in source): all numbers in this subsection are my arithmetic.

Inputs: N = 6.5e12; C = 474.2 m (R = 75.471 m); T = 0.8 GeV, beta = 0.84181, gamma = 1.85263, beta gamma = 1.5596, beta^2 gamma^3 = 4.506, beta gamma^2 = 2.889; r_p = 1.5347e-18 m; eps_n,95 = 16 mm mrad (PIP-II Table 2.13), so eps_g,95 = 16/1.5596 = 10.26 mm mrad; B_f = 0.4 (B = 2.5, the PIP-II painting value).

Common factor: N r_p = 6.5e12 x 1.5347e-18 = 9.976e-6 m.

| formula | emittance used | arithmetic | Delta_nu_sc |
|---|---|---|---|
| Tang Eq. 3 / J-PARC RCS (KV form), 95 % taken as edge | eps_g = 10.26e-6 | 9.976e-6/(2 pi x 10.26e-6 x 4.506 x 0.4) | 0.086 |
| same with B_f = 0.3 / 0.5 | | | 0.114 / 0.069 |
| J-PARC MR (eps = 4 eps_rms, F = 1) with Gaussian eps_rms = 16/6 | eps_t = 10.67/1.5596 = 6.84e-6 | 9.976e-6/(2 pi x 6.84e-6 x 4.506 x 0.4) | 0.129 |
| Wei Eq. 18, Gaussian f_sc = 1 | eps_rms,g = (16/6)/1.5596 = 1.71e-6 | 9.976e-6/(4 pi x 0.4 x 1.71e-6 x 4.506) | 0.258 |
| Wei Eq. 18, uniform f_sc = 1/2 | same | half of the above | 0.129 |
| Eldred-Valishev Eq. 4.1, F = 3, B = 2.5 (FB = 7.5) | eps_n = 16e-6 | 9.976e-6 x 7.5/(2 pi x 16e-6 x 2.889) | 0.258 |
| Eldred-Valishev Eq. 4.1, FB = 5 (their painted-beam value) | eps_n = 16e-6 (15e-6) | 9.976e-6 x 5/(2 pi x 16e-6 x 2.889) | 0.172 (0.183) |
| PIP-II Eq. 2.9, round, no dispersion, B = 2.5, Gaussian eps_rms,n = 16/6 | 1.71e-6 | 9.976e-6 x 2.5/(2 pi x 4.506) x 1/(2 x 1.71e-6) | 0.258 |
| PIP-II Eq. 2.9, painted beam: Gaussian-equivalent eps_rms,n = 5, B = 2.5 / B = 3 | eps_rms,g = 3.21e-6 | | 0.137 / 0.165 |
| PD2 Eq. 4.2, uniform beam with edge at eps_95, a = sqrt(eps_g R/nu), nu = 6.8, PD2 chamber (2h = 2g = 4 in), B_f = 0.4 | a = 10.7 mm | direct 0.086; image terms -0.002 (y), +0.005 (x) | 0.088 (y), 0.081 (x) |
| same, nu = 7.34 | a = 10.3 mm | | 0.088 (y), 0.081 (x) |
| Published PIP-II value | | Table 2.13; Fig. 2.62 | 0.17; 0.18-0.19 |

What the spread means:
- All formulas agree once the distribution is fixed. The factor 3 between 0.086 and 0.258 is the ratio of the central density of a Gaussian to that of a uniform beam with the same 95 % emittance.
- A painted beam is closer to uniform. PIP-II's own statement (Gaussian-equivalent 5 mm mrad rms) gives 0.14 to 0.17 for B = 2.5 to 3, which brackets the published 0.17. Eldred-Valishev's FB = 5 with 16 mm mrad gives 0.172. So a designer reproducing the PIP-II number should use either Eq. 4.1 with FB = 5, or the KV form with eps_t = 16 mm mrad and B_f = 0.4 multiplied by about 2.
- The tune shift does not depend on the lattice in these smooth forms. In the PIP-II form it depends weakly on dispersion (a few %) and, in Eq. 4.2, on the chamber and the tunes through the image terms (about 0.002 to 0.005 here).

Inverse form (Note (not in source)): the largest N for a tune-shift limit Delta_nu_max, KV form with normalized edge emittance eps_n,t:

  N_max = 2 pi eps_n,t beta gamma^2 B_f Delta_nu_max / r_p

Example: eps_n,t = 16 mm mrad, B_f = 0.4, Delta_nu_max = 0.17 at 0.8 GeV: N_max = 2 pi x 16e-6 x 2.889 x 0.4 x 0.17/1.5347e-18 = 1.29e13 for a perfectly uniform beam; with the Gaussian-like factor 2 implied by the PIP-II value, about 6.4e12, i.e. the PIP-II design sits at the limit it set for itself.

### 1.9 Checks of the formulas against the sources' own numbers

Note (not in source): each line reproduces a printed value with the KV form (or the form the source uses).
- J-PARC RCS: 8.3e13, 0.4 GeV, 216e-6, B_f = 0.3/0.4: 0.211/0.159; printed about 0.2/0.15 [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120]; parameter list -0.15 (1st + 2nd harmonic), -0.2 (1st only) [jparc_tdr/12_ch10a_parameter_list p. 741]; overview 0.16 with B_f = 0.41 and 0.24 with B_f = 0.27 [jparc_tdr/01_ch1_overview_and_contents p. 50].
- Nagaitsev-Lebedev: 2.6e13 at 2 GeV, 22 mm mrad (95 %, KV-like), B = 2.2: 2.6e13 x 1.5347e-18 x 2.2/(2 pi x (22e-6/2.9676) x 27.579) = 0.068; printed 0.07 [nagaitsev_lebdev_rcs p. 3].
- Eldred-Valishev: 26e12, 24 mm mrad, FB = 5, 1 GeV: 0.354; printed 0.35 [eldred_valishev_rcs p. 14].
- PD2: self term 0.205 (B_f = 0.35) against printed 0.216 (see 1.7).
- Booster 1973: "if the 40 pi vertical acceptance were filled, the booster could hold 8e12 particles before the incoherent tune depression reaches 1/4" [booster_1973/01_p001-053 p. 13]. KV form at 200 MeV with eps = 40e-6 (unnormalized): 8e12 x 1.5347e-18/(2 pi x 40e-6 x 0.5723) = 0.085/B_f, which equals 0.25 for B_f = 0.34. The source does not give B_f.

### 1.10 Dependence on injection energy

- Present Booster intensity is limited to about 4.2e12 per pulse by losses "primarily driven by space-charge forces at the 400 MeV Booster injection energy" [pip2_cdr/01_ch1-2.1_goals_linac p. 5]. 800 MeV supports 50 % more intensity with a 30 % reduction of the tune shift [pip2_cdr/01_ch1-2.1_goals_linac p. 6]. Note (not in source): at fixed normalized emittance and bunching factor the scaling N/(beta gamma^2) gives 1.5 x 1.4506/2.8893 = 0.75, a 25 % reduction; the source's 30 % presumably includes other changes (not stated).
- PD2 raised the linac energy from 400 to 600 MeV to compensate space charge (beta gamma^2 up by about 50 %) [protondriver2_2002/01_ch01-03_layout_optics pp. 11, 13].
- Wei: "the most effective approach" against space charge is to raise the injection energy; other remedies are raising B_f (dual harmonic or barrier RF), transverse painting and inductive inserts [wei_ring_design/02_p026-050 p. 30].
- J-PARC: lower injection energy means larger space charge, hence large-aperture magnets, powerful power supplies and large fringe fields [jparc_tdr/01_ch1_overview_and_contents pp. 42-43].
- Nagaitsev-Lebedev (2 GeV injection) state their concept is limited below about 500 kW of RCS beam power by space charge and injection; 0.8 GeV injection is not treated [nagaitsev_lebdev_rcs p. 31].

## 2. Tune-shift limits and values by machine

Tune-shift limits as rules:
- Losses at injection from resonance crossing when Delta_nu >= 0.25; painting should keep it below 0.15 [wei_ring_design/01_p001-028 p. 5]. Below a spread of about 0.15, resonance crossing is weak and loss is nearly constant; loss rises when the spread overlaps half-integer coherent lines [wei_ring_design/02_p026-050 p. 29].
- Typical range 0.1 to 0.4 [tang_ring_design p. 8]. About 0.3 or less for 100-200 kW RCS (ISIS, CSNS-I); about 0.2 for 0.5-1 MW RCS (J-PARC, CSNS-II); 0.14 for SNS AR (1.4 MW) and 0.07 for ESS AR (2.5 MW) [tang_ring_design p. 9].
- J-PARC: 0.16 "looks reasonable" for growth within 1.5 times [jparc_tdr/01_ch1_overview_and_contents p. 50]. MR: B_f >= 0.3 at injection to keep Delta_nu <= 0.17 [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities pp. 273, 275].
- PD2: space-charge tune spread up to 0.25 at injection [protondriver2_2002/01_ch01-03_layout_optics p. 23]; Table 2.2 Laslett maximum 0.24 [p. 19].
- Eldred-Valishev: integrable optics suppresses halo at tune shift 0.4 [eldred_valishev_rcs p. 21].

| machine | energy (GeV) | C (m) | rep. rate (Hz) | N (1e13) | Delta_nu_sc | conditions | origin |
|---|---|---|---|---|---|---|---|
| Fermilab Booster (1973 design) | 0.2 to 8 | 474.2 | 15 | 0.8 (limit) | 0.25 | 40 pi filled | [booster_1973/01_p001-053 p. 13] |
| Fermilab Booster PIP-II | 0.8 to 8 | 474.2 | 20 | 0.65 | 0.17 (spec); 0.18-0.19 (sim.) | 16 mm mrad, painted, B about 2.5-3 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 52, 66] |
| Proton Driver 2 | 0.6 to 8 | 474.2 | 15 | 2.5 | 0.234 (y), 0.140 (x); 0.24 (Table 2.2) | 40 pi (95 %), images included | [protondriver2_2002/02_ch04_beam_dynamics p. 44] [protondriver2_2002/01_ch01-03_layout_optics p. 19] |
| PD2 painting simulation | 0.6 | 474.2 | 15 | 2.5 | about 0.15 (y), 0.10 (x) | ORBIT-type footprint | [protondriver2_2002/02_ch04_beam_dynamics p. 46] |
| Nagaitsev-Lebedev RCS | 2 to 8 | 553.2 | 10 | 2.6 | 0.07 | 22 mm mrad KV-like, B = 2.2 | [nagaitsev_lebdev_rcs p. 3] |
| Eldred-Valishev RCS | 1 to 11 | 600 | 15 | 2.6 | 0.35 (0.24 with 2nd harmonic) | 24 mm mrad, FB = 5 | [eldred_valishev_rcs pp. 14-15] |
| Chou RCS | 2 to 8 | 505.294 | not given | not given | 0.15 | intensity and emittance not given | [chou_rcs p. 2] |
| J-PARC RCS, neutron cycle | 0.4 to 3 | 348.333 | 25 | 8.3 | 0.16 (B_f 0.41); 0.24 (B_f 0.27) | 216 pi unnorm. | [jparc_tdr/01_ch1_overview_and_contents p. 50] |
| J-PARC RCS, MR cycle | 0.4 to 3 | 348.333 | 25 | 8.3 | 0.22 | 144 pi | [jparc_tdr/01_ch1_overview_and_contents p. 53] |
| J-PARC MR | 3 to 50 | 1567.5 | 0.3 | 33 | 0.12 (0.14 in Ch. 1) | 54 pi, B_f 0.3, F 1.7 | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 280] [jparc_tdr/01_ch1_overview_and_contents p. 51] |
| Main Injector (PD2 upgrade) | 8 to 120 | 3319.4 | 1/1.533 s cycle | 15 | 0.178 (y, incl. images) | 40 pi | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148] |
| SNS AR (2 MW) | 1 | 248 | 60 | 20 | 0.2 | 120 pi um per plane | [wei_ring_design/01_p001-028 p. 25] |
| SNS AR | 1 | 248 | 60 | 14.6 | 0.14 | | [tang_ring_design p. 9] |
| ESS AR | 1.334 | not given | 50 | 46.8 | 0.07 | | [tang_ring_design p. 9] [wei_ring_design/02_p026-050 p. 41] |

Other contributions to the tune spread (SNS, 2 MW, 120 pi um per plane, Delta p/p = +-0.7 %) [wei_ring_design/01_p001-028 p. 25]: space charge -0.2; chromatic +-0.06; kinematic (480 pi um) 0.001; fringe field (480 pi um) +-0.025; uncompensated magnet errors +-0.02, compensated +-0.002; fixed injection chicane +-0.004; painting bump +-0.001; electron cloud about +0.04. Tang: natural-chromaticity tune spread about +-0.06 for +-1 % momentum spread [tang_ring_design p. 8].

## 3. Bunching factor

Definitions: see Conventions. The peak current is I_avg/B_f.

Values:
- J-PARC RCS, fundamental only (Hofmann-Pedersen), Table 2.2.4.2 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 159]:

| t (ms) | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 14-15 | 17 | 19 | 20 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| B_f | 0.315 | 0.276 | 0.255 | 0.239 | 0.225 | 0.212 | 0.200 | 0.179 | 0.162 | 0.150 | 0.145 | 0.151 | 0.180 | 0.179 |

  Delta p/p goes from 0.85 % at injection to 0.98 % (maximum) and 0.38 % at extraction [p. 159].
- J-PARC RCS parameter list [jparc_tdr/12_ch10a_parameter_list p. 738]: injection 0.3 (fundamental), 0.4 (with 2nd harmonic); extraction 0.056, 0.2 for 3 GeV users, 0.3 for the 50 GeV ring.
- J-PARC: B_f raised to about 0.4 by injecting with a momentum offset of +0.4 % (500 ns chopping) or +0.5 % (400 ns) and a second harmonic of amplitude 0.8 V cos(phi_s) for the first 6 ms [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge pp. 160-163]; 80 % second harmonic gives 0.04-0.06 higher B_f than 50 % [pp. 160-163]; a large longitudinal emittance improves B_f [p. 156].
- J-PARC MR needs B_f > 0.3 at injection [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge pp. 166-167] [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273].
- PIP-II longitudinal painting: linac momentum offset 7e-4, 55 % window, bunching factor 2.5 (B, peak/average) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]; low-intensity B about 3 at t = 0 (read from figure, approx.) [p. 65].
- Nagaitsev-Lebedev: offset 7e-4, bucket height 5e-3, chopping to 73 % of the bucket length, dual-harmonic flat bucket, B = 2.2 with a flat top [nagaitsev_lebdev_rcs p. 22].
- PD2: B_f about 0.35 at the start, minimum about 0.17 during the cycle (read from figure, approx.) [protondriver2_2002/02_ch04_beam_dynamics p. 44].
- Eldred-Valishev: FB about 5 for the painted PIP-II beam; second harmonic at 1/3 of the main voltage lowers the tune shift by 1.5 [eldred_valishev_rcs p. 15].
- Remedies listed by Wei: dual-harmonic or barrier RF to raise B_f [wei_ring_design/02_p026-050 p. 30]; Tang: dual harmonic raises B_f [tang_ring_design p. 16].

Consequence: B_f is set by the RF program and longitudinal painting, not by the lattice. See `rf_acceleration_and_ramp.md`. The lattice must provide the RF straight length for a second-harmonic system if B_f = 0.4 is wanted.

## 4. Working points, resonances and coherent effects

### 4.1 Rules

- Resonance condition m nu_x + n nu_y = k, order |m| + |n|; stopband width Delta_nu = +-|kappa| eps_x^(|m|/2) eps_y^(|n|/2) (m^2/eps_x + n^2/eps_y) (Eqs. 29-33); structure resonances have k a multiple of the superperiodicity M [wei_ring_design/01_p001-028 p. 28] [tang_ring_design p. 7].
- The incoherent footprint extends 0.1 to 0.4 below the bare tunes; choose the working point so it avoids integer and half-integer lines. SNS footprint at the end of accumulation goes from (6.23, 6.20) to about (6.04, 6.01) [tang_ring_design p. 7]; Wei's Fig. 38 (2e14, 240 pi um) from (6.23, 6.20) to about (5.99, 6.00), touching the integer (read from figure, approx.) [wei_ring_design/01_p001-028 p. 25].
- The half-integer structure resonance is the most dangerous; the Montague resonance 2 nu_x - 2 nu_y = 0 can exchange emittance [tang_ring_design pp. 9-10]. Close tunes give emittance exchange and a round beam [wei_ring_design/02_p026-050 p. 30]. In PD2 the Montague resonance 2 nu_x - 2 nu_y = 6 is driven by space charge [protondriver2_2002/01_ch01-03_layout_optics p. 37].
- Phase advance per period below 90 deg, especially with space charge [tang_ring_design p. 6]. Superperiodicity 3 or 4; 4 preferred [tang_ring_design p. 7].
- Split tunes by at least half a unit; tuning range at least one unit [wei_ring_design/01_p001-028 pp. 8-11]. PD2: less than +-0.3 tuning range may suffice [protondriver2_2002/01_ch01-03_layout_optics p. 35].
- Coherent resonance (Eq. 20): k/l = nu0 - C_l Delta_nu_sc, C_2 = 1/2 (symmetric mode) or 3/4 (antisymmetric), 5/8 for split tunes; for SNS Delta_nu_sc = 0.15 becomes an effective 0.09; the actual limit is less restrictive than this [wei_ring_design/01_p001-028 p. 26].
- Coherent quadrupole mode: nu_quad = 2[nu_dipole - (3/4)|Delta_nu_incoh|] [protondriver2_2002/02_ch04_beam_dynamics p. 44]. PD2: 2 nu_y moves from 2 x 7.34 to 2 x 7.16; stopbands at nu_y = 7.33, 7.25, 7.20 and nu_x = 11.67 [p. 44]. In the MI the vertical tune passes a third-order stopband [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 149].
- J-PARC RCS (3-fold): strong structure resonances l nu_y = m (m = 6, 12, 18) and 6 nu_x = 39 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 180]; 4 nu_x = 27 and 2 nu_y - nu_x = 6 limit the dynamic aperture at (6.72, 6.35); near 2 nu_y - nu_x = 6 sextupoles limit the allowed emittance to 140 instead of 214 pi mm mrad; (6.64, 6.27) recommended [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction pp. 133-137]. Coupling resonances with coherent modes l nu_x + m nu_y + omega_lm = n (2 nu_x - nu_y, 3 nu_x - nu_y) drive growth [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge pp. 182-190]. A higher working point is recommended [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 211].
- Space-charge-driven x-y coupling gives emittance exchange (observed in the KEK booster); expected with anti-correlated painting [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 140].
- Eldred-Valishev: the tune shift per superperiod is what matters for structure resonances (Sec. 1.5) [eldred_valishev_rcs pp. 14-15].

### 4.2 Working points of existing and designed rings

[wei_ring_design/01_p001-028 p. 10], Table I (superperiodicity, nu_x, nu_y, protons per pulse):

| machine | superperiods | nu_x | nu_y | N |
|---|---|---|---|---|
| AGS | 12 | 8.8 | 8.9 | 7e13 |
| AGS Booster | 6 | 4.8 | 4.9 | 2.3e13 |
| CERN PSB | 16 | 4.28 | 5.56 | 1.3e13 |
| CERN PS | 10 | 6.25 | 6.30 | 3.2e13 |
| CERN SPS | 6 | 26.62 | 26.58 | 4.6e13 |
| FNAL Booster | 24 | 6.7 | 6.8 | 5e12 |
| FNAL MI | 2 | 26.425 | 25.415 | 3e13 |
| IPNS | 6 | 2.20 | 2.32 | 3.5e12 |
| ISIS | 10 | 4.31 | 3.83 | 2.5e13 |
| KEK PSB | 8 | 2.17-2.10 | 2.30-2.40 | 2.4e12 |
| KEK PS | 4 | 7.14-7.16 | 5.24 | 8e12 |
| PSR | 10 | 3.19 | 2.19 | 5e13 |
| U1.5 | 12 | 3.92 | 3.75 | 5e11 |
| U70 | 12 | 9.92 | 9.85 | 1.2e13 |
| ESS (design) | 3 | 4.19 | 4.31 | 2.3e14 |
| J-PARC 3 GeV (design) | 3 | 6.72 | 6.35 | 8.3e13 |
| J-PARC 50 GeV (design) | 3 | 22.4 | 22.25 | 3.3e14 |
| SNS (design) | 4 | 6.23 | 6.20 | 2e14 |

Other tunes: PD2 11.747/8.684 (Table 2.2) [protondriver2_2002/01_ch01-03_layout_optics p. 19] and 11.7/7.34 (Ch. 4) [protondriver2_2002/02_ch04_beam_dynamics p. 43]; J-PARC RCS (6.68, 6.27) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122]; Nagaitsev-Lebedev 18.42/18.44 [nagaitsev_lebdev_rcs p. 3]; Chou 11.98/12.21 [chou_rcs p. 2].

## 5. Emittance growth and halo

J-PARC RCS simulations (0.4 GeV; emittances unnormalized pi mm mrad):
- Benchmark: painted 90 % emittance about 150 initially, 175-190 after [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 178].
- 20 A peak current: footprint from bare (6.64, 6.27) to nu_x 6.33-6.45 and nu_y 6.0-6.12, i.e. shifts 0.2-0.3 (x) and 0.15-0.27 (y) [p. 180].
- 30 A: horizontal 90 % from 145-160 to 190; vertical 90 % to 220-225; vertical 99 % from 190 to 400-410, i.e. doubled [pp. 180-181]. Most growth in the first 20-40 turns [p. 182].
- 99 % emittance growth rate 0, 0.02, 0.05, 0.14 pi mm mrad per turn at 0, 10, 20, 30 A; 99 % emittance at 1000 turns 160, 245, 335, 405 [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 212]. Horizontal 95 %: 160 to 205-210 (10 A), 220-228 (20 A), 240-245 (30 A); vertical 95 %: 160 to 197, 245-250, 265-270 at 1000 turns [pp. 210-211]. No threshold [p. 210]; blow-up and halo unavoidable above 20 A [p. 214]. The physical aperture is effectively limited by the collimator at 324 pi [p. 213].
- A symmetric Gaussian or parabolic distribution at 20 A with sextupoles off shows no blow-up (90 % 177-181, 99 % 314-325); the asymmetry of the painted distribution causes the growth [pp. 212-213]. Sextupoles drive vertical edge growth [p. 203]. Quad tilt 0.2 mrad acceptable, above 0.6 mrad not [p. 208]. Dispersion enlarges the beam where D is large [p. 213].
- Simulation practice: at least 5 steps per half FODO cell, step below about 0.1 m (PATRASH), about 300 or more mesh cells, cross-check with independent codes [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge pp. 173-176].

J-PARC MR (3 GeV, 54 pi, 2D model): only the vertical 99 % amplitude grows (73 to 80 pi in 1000 turns at 50 A); the nominal intensity is the threshold for almost no tail growth; at 70 A the vertical 99 % reaches about 105 (read from figure, approx.) [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities pp. 282-283].

PD2 painting simulation: about 5 % of particles outside 30 pi mm mrad (normalized), negligible outside 40 pi [protondriver2_2002/02_ch04_beam_dynamics p. 46].

PIP-II painting (no space charge): 95 % within 17, about 100 % within 23 mm mrad normalized [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 62]. Envelopes of the 25 mm mrad normalized acceptance reach about +-3 to 4 cm at the largest beta (read from figure, approx.) [p. 58].

Nagaitsev-Lebedev: about 1 % of particles fall outside the 40 mm mrad acceptance and are lost on scrapers; space charge had only a minor effect on the final distribution in ORBIT tracking [nagaitsev_lebdev_rcs pp. 17-18, 20].

SNS (Wei): with anti-correlated painting at (6.23, 6.20), without space charge 100 % of the beam is within about 110 um and none beyond about 230 um; with space charge 50 % lies beyond 165 um and the tail reaches 320-350 um (total emittance) [wei_ring_design/02_p026-050 p. 30]. At (6.40, 6.30) with errors and space charge: about 4 % beyond 240, 1.5 % at 260, 0.5 % at 280, 0.2 % at 300, none near 320-330 um [p. 31]. Mismatch halo is unimportant in a multiturn ring [p. 30]. SNS loss vs intensity (UAL): 0.15 % at 1.5e14, 0.25 % at 2.0e14, 1.0 % at 2.5e14 [p. 29]; PSR resonance crossing at about 3.2e13 [p. 30].

Eldred-Valishev: KV beam with 5 % mismatch, 99.9th percentile amplitude grows from 2.0 sigma to 3.3 sigma with conventional optics, to 2.6 sigma with integrable optics [eldred_valishev_rcs p. 20].

Present Booster: beam injected at 10 pi mm mrad vertical is expected to blow up at high intensity until it nearly fills the vertical aperture [booster_1973/01_p001-053 p. 13]. In the 1973 transfer line, space charge at 100 mA increases the beam size by about 4/3 [booster_1973/03_p098-122 p. 105].

Tang: emittance growth happens mainly at low energy, at injection and early acceleration [tang_ring_design p. 19].

## 6. From painted emittance to collimator acceptance to physical aperture

### 6.1 Ratios used by the sources

| design | painted (or beam) emittance | collimator acceptance | physical acceptance | ratios coll/beam, phys/coll | origin |
|---|---|---|---|---|---|
| J-PARC RCS (unnorm., 0.4 GeV) | 216 pi mm mrad (144 for MR cycle) | 324 | >= 486 | 1.5, 1.5 | [jparc_tdr/01_ch1_overview_and_contents p. 48] [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction pp. 119, 122] |
| SNS RCS version (unnorm.) | 260 pi um | 300-400 | > 520 at Delta p/p +-1 % | 1.15-1.5, 1.3-1.7 (pipe/painted 2.0) | [wei_ring_design/01_p001-028 p. 11] |
| Eldred-Valishev RCS (norm. 95 %) | 24 mm mrad | 3 sigma | 1.5 x collimator ("3.6 sigma"), 79 mm mrad normalized | Note: (3/1.96)^2 = 2.34; 1.5 | [eldred_valishev_rcs pp. 15, 17] |
| Nagaitsev-Lebedev (norm. 95 %) | 22 at injection (25 in Recycler) | scrapers at 40 | chamber radius 21.3 mm (40 mm mrad + 6 mm orbit) | 1.8 | [nagaitsev_lebdev_rcs pp. 3, 10] |
| PD2 (norm.) | 40 pi (95 %) | not given | 3 x 40 pi plus D Delta p/p plus 10 mm | 3 | [protondriver2_2002/01_ch01-03_layout_optics p. 18] |
| PIP-II Booster (norm. 95 %) | 16 | not given | envelopes drawn for 25 | 1.6 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 52, 58] |
| J-PARC MR (unnorm., 3 GeV) | 54 pi | 54-81 | 81 | 1-1.5, 1-1.5 | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256] |
| Main Injector at 8 GeV (norm.) | up to about 18 (95 %) | | 40 | 2.2 | [eldred_valishev_rcs pp. 10, 14] |
| Tang Table 3 survey | | see Sec. 8 | | | [tang_ring_design p. 8] |

Rules stated in the sources:
- J-PARC: fix the dipole gap (210 mm), make beta at the dipoles as small as possible to maximize the physical aperture (486 pi); collimator = 2/3 of physical; painting = 2/3 of collimator; so 1.5 times emittance growth after injection is allowed [jparc_tdr/01_ch1_overview_and_contents p. 48]. The whole-ring acceptance of 486 pi is "for second collimation through the whole ring" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 140]. Note (not in source): each step is 1.5 in emittance, 1.22 in amplitude.
- SNS: pipe acceptance above 520 pi um at +-1 % at all working tunes so that particles scattered by collimators return to them without loss elsewhere; +-2 % in dispersive regions for the 260 pi um beam; the acceptance ratio between collimators and the rest of the pipe makes collimation efficient [wei_ring_design/01_p001-028 p. 11].
- Transverse acceptance must cover: (1) betatron oscillations, (2) dispersion orbit, (3) design bumps (injection, extraction, diagnostics), (4) c.o.d. from dipole errors, impedance and image charge, (5) beta beating, (6) dynamic-acceptance loss from nonlinear fields, (7) intrabeam scattering diffusion; plus clearance for halo collimation and for injection malfunction and kicker misfiring [wei_ring_design/01_p001-028 pp. 9-10].
- Tang: keep a gap between collimation acceptance and physical acceptance [tang_ring_design pp. 17-18]; physical acceptance of a few hundred pi mm mrad for high intensity, against a few tens for low intensity; nearly equal horizontal and vertical acceptance preferred [tang_ring_design pp. 7-8].
- J-PARC collimation efficiency (STRUCT, no space charge): versus secondary collimator aperture about 99.0 % at 380-400, 98.4 % at 500, 96.3 % at 600 mm mrad (transverse halo); versus physical aperture scaled from design: about 94 % at 0.8, 97 % at 0.85, 99 % at 0.9 and above (transverse halo), 94 % at 0.87 and 99 % at 1.0 (longitudinal halo) (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction pp. 150-151]. So the physical aperture must be at least about 0.9 to 1.0 of the 486 pi design for the collimators to work.
- Main Injector: halo from the Booster ramp is collimated in the transfer line [eldred_valishev_rcs p. 10]. J-PARC: beam between 54 and 324 pi from the RCS is lost on the transfer-line collimator; if growth is larger than expected this loss limits the beam current [jparc_tdr/01_ch1_overview_and_contents p. 51].

### 6.2 Dynamic aperture

- Dynamic aperture must exceed the physical aperture of the beam pipe; fringe fields reduce it [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 128]. Fringe-to-body kick ratio scales as eps_perp/L_eff (Eq. 4), so large-aperture short magnets have strong fringe effects [p. 129]. Full chromaticity correction with sextupoles reduces the dynamic aperture by a large factor, and at large |Delta p/p| one corrected case falls below the 486 pi physical aperture [p. 127].
- PD2: dynamic aperture at least 3 x beam emittance [protondriver2_2002/01_ch01-03_layout_optics p. 18], more than 3 x 40 pi over +-1 % [p. 23], Table 2.2 > 120 pi [p. 19]; tracking at 600 MeV gives about 10 x 40 pi (diagonal), 25 x 40 pi (horizontal), 20 x 40 pi (vertical) [pp. 31-32]; Ch. 4 quotes "250 pi" [protondriver2_2002/02_ch04_beam_dynamics p. 53].
- SNS 6D tracking at +-0.7 %: 680-970 um with corrected 1e-4 errors; 390-630 um with fringe fields and misalignments [wei_ring_design/02_p026-050 p. 41].
- Nagaitsev-Lebedev: with machine and eddy-current sextupoles the dynamic aperture exceeds the machine aperture by about 4 [nagaitsev_lebdev_rcs p. 6].
- Chou: 350 pi (units not printed) [chou_rcs p. 2].

### 6.3 Momentum acceptance

- J-PARC RCS Delta p/p <= +-1 %, set by the transverse dynamic aperture; momentum filling factor 0.7 [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156].
- PD2 +-1 % [protondriver2_2002/01_ch01-03_layout_optics p. 19]. Tang: momentum spread about +-1 % at injection after painting and fast acceleration [tang_ring_design p. 8].
- SNS RCS version: physical aperture +-2 %; RF bucket half-height 0.0077; beam +-0.003 [wei_ring_design/01_p001-028 p. 11].
- PIP-II Booster: bucket half-height 2.2e-3 at injection; linac rms 2.2e-4 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]; rms Delta p/p about 1e-3 at 1 ms, 7e-4 at 10 ms, 1.6e-3 at transition (read from figure, approx.) [p. 66]; delivered 97 % full height 12.2 MeV at 8 GeV [p. 52].
- J-PARC 3-50BT: +-0.67 % [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 225].
- Wei: e-cloud mitigation calls for large pipe aperture "especially at high dispersion" to increase momentum spread [wei_ring_design/02_p026-050 p. 39].

## 7. Aperture formulas and worked examples

### 7.1 General form

Note (not in source): every source uses the same structure,

  a = n_amp sqrt(beta eps_g) + |D| delta + Delta_orbit

with eps_g = eps_n/(beta gamma) the geometric emittance, n_amp an amplitude factor that sets the acceptance as a multiple of the beam emittance (n_amp^2 = acceptance/emittance), delta the momentum offset to be accepted, and Delta_orbit the closed-orbit allowance. The sources differ in n_amp, delta and Delta_orbit, and in whether the dispersion and orbit terms are added linearly.

### 7.2 The formulas

**PD2** [protondriver2_2002/01_ch01-03_layout_optics p. 18]:

  A = sqrt(3 eps_N beta_max/(beta gamma)) + D_max Delta p/p + c.o.d.

eps_N the 95 % normalized emittance (40 pi mm mrad, the value without pi); beta_max maximum beta in the plane; beta gamma at injection (1.2992 at 600 MeV); factor 3 for halo; c.o.d. 10 mm ("generously"); Delta p/p = 1 %. This led to a good-field region of 4 in x 6 in. Note (not in source): vertical sqrt(3 x 40e-6 x 20.33/1.2992) + 10 mm = 43.3 + 10 = 53.3 mm (4 in full height is +-50.8 mm); horizontal sqrt(3 x 40e-6 x 15.14/1.2992) + 2.52 x 0.01 + 0.010 = 37.4 + 25.2 + 10 = 72.6 mm (6 in full width is +-76.2 mm).
Informal PD2 criterion: beta <= 20 m and D <= 2.5 m give a maximum horizontal excursion of about +-5 cm from the closed orbit, evenly divided between dispersion and emittance [protondriver2_2002/01_ch01-03_layout_optics p. 23]. Extraction devices accept at least twice the 95 % emittance [p. 24].

**Eldred-Valishev** Eq. (4.2) [eldred_valishev_rcs p. 15]:

  a(k) = (k/1.96) [max(beta_x, beta_y) eps_n/(gamma beta)]^(1/2) + max(D_x, D_y) delta_max

eps_n the 95 % normalized emittance (taken at 1.96 sigma); k the aperture in units of sigma; collimators at k = 3; total ring acceptance 1.5 x the collimator acceptance, i.e. k = 3 sqrt(1.5) = 3.67, quoted as "3.6 sigma"; no orbit term. Example in the source: 24 mm mrad, 1 GeV, beta = 13 m: 2.45 cm; with D = 1.2 m and delta = 0.5e-3: 2.51 cm. Note (not in source): I get 2.41 and 2.47 cm with beta gamma = 1.8076. The present Booster aperture is "just under 3 sigma" vertically in this measure [p. 15]. Normalized ring acceptance of the proposed lattice: 79 mm mrad [p. 17].

**Nagaitsev-Lebedev** [nagaitsev_lebdev_rcs p. 10]: the beam boundary (acceptance) is 40 mm mrad normalized against 25 mm mrad (95 %) design; at injection (2 GeV) it gives a maximum beam half-size of 14 mm at beta_max about 15 m; add 6 mm for orbit distortion in both planes ("within normal orbit distortions of the present Booster"); chamber 22 mm outer radius, 0.7 mm wall. The dispersion term is small (D_max about 0.6 m; envelope part up to 0.3 cm for Delta p/p = 5e-3) [p. 4]. Note (not in source): sqrt(40e-6 x 15.2/2.9676) = 14.3 mm; 14.3 + 6 = 20.3 mm < 21.3 mm inner radius.

**J-PARC RCS** [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction pp. 119, 148]: physical aperture >= 486 pi mm mrad (unnormalized) with Delta p/p = +-1 % everywhere; the bending-magnet chamber is an ellipse 120 mm x 93.5 mm (as printed, "major axis 120 mm, minor axis 93.5 mm"), other pipes 267 mm diameter, both larger than the beam for 486 pi and 1 %; no explicit orbit term (c.o.d. up to about 10 mm before and below 1 mm after correction [pp. 124-125]). Transport line 3NBT: duct inner diameter >= beam size for 324 pi plus 10 mm [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 219]. MR injection: a square-shaped 81 pi beam must pass a 124 mm inner-diameter duct with +-0.67 % and 1 mm c.o.d. [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 255].

**SNS RCS version (Wei)** [wei_ring_design/01_p001-028 p. 11]: chamber drawn for 520 pi um plus 5 mm clearance; inner 314 x 168 mm, pole gap 198 mm (chamber walls 20 and 11 mm plus 4 mm baking clearance).

**PIP-II transfer line** [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49]: pipe 34 mm (and 46 mm), beta_max about 23 m, D_x max about 4 m; with 5 mm orbit errors the remaining aperture is +-13.6 sigma in momentum (sigma_p = 2.2e-4) and 5.7 sigma in betatron amplitude (eps_n,rms = 0.3 mm mrad).

### 7.3 Worked example at 0.8 GeV

Note (not in source): all numbers in this subsection are my arithmetic.

Inputs: beta gamma = 1.5596; eps_n = 16 mm mrad (95 %, PIP-II), eps_g = 10.26 mm mrad. Two momentum offsets: delta = 2.2e-3 (PIP-II bucket half-height) and delta = 1e-2 (PD2 and J-PARC momentum acceptance). Three (beta_max, D_max) pairs: (13 m, 1.2 m) Eldred-Valishev arc; (20 m, 2.5 m) PD2 informal limit; (33.7 m, 3.2 m) present Booster.

Formulas applied:
- 95 % beam half-size: sqrt(beta eps_g).
- PD2: sqrt(3 x beta x eps_g) + D delta + 10 mm.
- Eldred-Valishev, k = 3.6: (3.6/1.96) sqrt(beta eps_g) + D delta.
- Nagaitsev-Lebedev style: sqrt(beta x 40e-6/1.5596) + 6 mm (40 mm mrad boundary, no dispersion term).
- J-PARC style: sqrt(2.25 x beta x eps_g) + D delta (physical acceptance 2.25 x painted, no orbit term).
- SNS style: sqrt(2 x beta x eps_g) + D delta + 5 mm.

Example of the arithmetic, PD2 at beta = 20 m, D = 2.5 m, delta = 1 %: sqrt(3 x 20 x 10.26e-6) = sqrt(6.156e-4) = 24.8 mm; plus 2.5 x 0.01 = 25 mm; plus 10 mm: 59.8 mm.

| beta_max, D_max | delta | 95 % beam | PD2 | Eldred-Valishev 3.6 sigma | Nagaitsev-Lebedev | J-PARC 2.25x | SNS 2x + 5 mm |
|---|---|---|---|---|---|---|---|
| 13 m, 1.2 m | 2.2e-3 | 11.5 | 32.6 | 23.9 | 24.3 | 20.0 | 24.0 |
| 13 m, 1.2 m | 1e-2 | 11.5 | 42.0 | 33.2 | 24.3 | 29.3 | 33.3 |
| 20 m, 2.5 m | 2.2e-3 | 14.3 | 40.3 | 31.8 | 28.6 | 27.0 | 30.8 |
| 20 m, 2.5 m | 1e-2 | 14.3 | 59.8 | 51.3 | 28.6 | 46.5 | 50.3 |
| 33.7 m, 3.2 m | 2.2e-3 | 18.6 | 49.2 | 41.2 | 35.4 | 34.9 | 38.3 |
| 33.7 m, 3.2 m | 1e-2 | 18.6 | 74.2 | 66.2 | 35.4 | 59.9 | 63.3 |

(all half-apertures in mm.)

Reading the table:
- With delta = 1 % the dispersion term is as large as the betatron term at D = 2.5 m (25 mm against 14 to 25 mm). This is the PD2 "evenly divided" statement [protondriver2_2002/01_ch01-03_layout_optics p. 23].
- In the vertical plane (D_y = 0) only the betatron and orbit terms count: PD2 at beta_y = 20 m gives 24.8 + 10 = 34.8 mm, Eldred-Valishev 26.3 mm.
- Present Booster check: D magnet half-gap 28.6 mm at beta_y = 20.46 m gives a geometric acceptance 28.6^2/20.46 = 40 mm mrad, matching the 40 pi of 1973 [booster_1973/01_p001-053 p. 12]; normalized at 0.8 GeV that is 62 mm mrad, 3.9 x the PIP-II 95 % emittance, i.e. 3.9 sigma if eps_95 is at 1.96 sigma and 4.8 sigma if eps_95 = 6 eps_rms. Eldred-Valishev call it "just under 3 sigma" vertically [eldred_valishev_rcs p. 15]; the difference may come from orbit errors, the RF cavity aperture (5.7 cm full) or a different reference point, which the source does not specify.
- Halving beta_max reduces the betatron term by sqrt(2) = 1.41 and, by the a^2 to a^3 magnet-size scaling, the magnet size by 2 to 2.8 (Sec. 10).

### 7.4 Special apertures

- Injection region: the injection bump orbit needs the full ring aperture [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141]; J-PARC insertion quadrupoles have larger bores (410 mm against 290-330 mm) [jparc_tdr/01_ch1_overview_and_contents pp. 49-50]; Nagaitsev-Lebedev Q3-Q6 at 45 mm radius against 25 mm [nagaitsev_lebdev_rcs p. 16]; extraction quads Q11-Q14 also 45 mm, at least 5 mm between septum and circulating beam [p. 23]; quads and bump correctors downstream of the foil need larger aperture (foil scattering) [eldred_valishev_rcs p. 25]. Beam parked 2.32 sigma from the foil edge [nagaitsev_lebdev_rcs p. 16]. PIP-II: closed orbit moves about 2 sigma of the final beam during painting; painting ellipse semi-axes 6.1 mm (H) and 11 mm (V) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 54, 59-60]. Details in `injection_straight_and_h_minus_injection.md`.
- RF cavities: present Booster cavities and kickers 2-1/4 in diameter in the 6 m straights, which reduces the horizontal acceptance for particles not centred vertically [booster_1973/01_p001-053 p. 13]; Eldred-Valishev: 5.7 cm, 53 MHz designs up to 8.255 cm [eldred_valishev_rcs p. 18]; PD2: 5 in [protondriver2_2002/01_ch01-03_layout_optics p. 12]. Low beta in the RF straight reduces the RF aperture [tang_ring_design p. 5].
- Dipole sagitta: 1.7 cm in the 2.13 m Nagaitsev-Lebedev dipoles at rho = 33.9 m; the chamber must then be curved [nagaitsev_lebdev_rcs p. 10]. Note (not in source): sagitta = L^2/(8 rho).
- Present Booster: no vacuum chamber in the gradient magnets; the aperture is the pole faces [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67]; F half-gap 2.1 cm, D half-gap 2.9 cm [p. 69]; vertical aperture of the F magnets about 50 mm, about 35 mm left below the extraction septum [booster_rookie_book/02_p047-086 p. 67]; vertical acceptance with the injection septum in place 23 pi mm mrad (1973) [booster_1973/03_p098-122 p. 118]; mid-F straight limiting aperture 4-1/2 in diameter [booster_1973/01_p001-053 p. 13].

## 8. Emittances and acceptances of all machines

Emittance column units as given in the source; "norm." means normalized; the page convention (normalized 95 % mm mrad) is given in the last column where a conversion is possible.

| machine | T inj to ext (GeV) | C (m) | rep. (Hz) | N per pulse | beam emittance | collimator acceptance | physical acceptance | in page convention (norm., mm mrad) | origin |
|---|---|---|---|---|---|---|---|---|---|
| Fermilab Booster 1973 | 0.2 to 8 | 474.2 | 15 | 3.8e12 (design) | linac 10 pi unnorm. at 203 MeV; 6.5 pi at 8 GeV for a full 90 pi | none | 90 pi (H), 40 pi (V) unnorm. at 200 MeV | Note: acceptance 62 (H), 27 (V) norm. (x 0.687) | [booster_1973/01_p001-053 pp. 5, 12] |
| Fermilab Booster (PD2 description, 2002) | 0.4 to 8 | 474.2 | 15 | 5e12 | 15 pi norm. | | V aperture 1.6 in (D) / 2.2 in (F) as printed, H good field about 2 in | 15 | [protondriver2_2002/01_ch01-03_layout_optics pp. 12, 18] |
| Fermilab Booster (Tang survey) | 0.4 to 8 | not given | 7.5 | 4.5e12 | | 15.0 pi | 24.3 pi | normalization not stated | [tang_ring_design pp. 3, 8] |
| Fermilab Booster PIP-II | 0.8 to 8 | 474.2 | 20 | 6.5e12 | 16 (95 %, norm.); 17 (95 %) and 23 (100 %) after painting | not given | envelopes for 25 norm. | 16 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 52, 58, 62] |
| Proton Driver 1 | 0.4 to 16 | 711.3 | 15 | 3e13 | 60 pi norm. | | | 60 | [protondriver2_2002/01_ch01-03_layout_optics p. 10] [wei_ring_design/02_p026-050 p. 41] |
| Proton Driver 2 | 0.6 to 8 | 474.2 | 15 | 2.5e13 | injected 3 pi (95 %); circulating 40 pi (100 % in Table 2.2, 95 % in Ch. 4), norm. | | 3 x 40 pi + D dp/p + 10 mm; 4 in x 6 in good field; DA > 120 pi | 40 | [protondriver2_2002/01_ch01-03_layout_optics pp. 18-19] [protondriver2_2002/02_ch04_beam_dynamics p. 43] |
| Nagaitsev-Lebedev RCS | 2 to 8 | 553.2 | 10 | 2.6e13 | 22 (95 %, norm.) at injection; 25 in Recycler | 40 (scrapers) | 40 + 6 mm orbit; chamber 21.3 mm inner radius | 22 | [nagaitsev_lebdev_rcs pp. 3, 10, 18] |
| Eldred-Valishev RCS | 1 to 11 | 600 | 15 | 2.6e13 | 24 (95 %, norm.) | 3 sigma | 79 mm mrad norm. (3.6 sigma) | 24 | [eldred_valishev_rcs pp. 7, 15, 17] |
| ICD-2 (in Eldred-Valishev Table 1) | 2 to 8 | 553 | 10 | 2.7e13 | 25 (95 %, norm.) | | | 25 | [eldred_valishev_rcs p. 7] |
| Padidar optimization (tracking) | 8 (tracking) | 637.05 | not given | | 24.0 mm mr normalized, rms per the source-page check | | | | [padidar_lattice_optimization p. 16] |
| Main Injector / Recycler | 8 to 120 | 3319.4 | | 1.5e14 (PD2 upgrade) | Booster beam up to about 18 (95 %, norm.) | transfer line | 40 pi norm. at 8 GeV (geometric about 4.3) | acceptance 40 | [protondriver2_2002/01_ch01-03_layout_optics p. 11] [eldred_valishev_rcs pp. 10, 14] |
| J-PARC RCS | 0.4 to 3 | 348.333 | 25 | 8.3e13 | injected 4 pi; painted 216 pi (144 MR cycle) unnorm.; extracted 81 pi (54 MR) | 324 pi | >= 486 pi; +-1 % | Note: x 1.017: painted 220 (146), collimator 330, physical 494, all 100 % | [jparc_tdr/01_ch1_overview_and_contents pp. 49-52] [jparc_tdr/12_ch10a_parameter_list p. 741] |
| J-PARC 3-50BT | 3 | | | | core 54 pi | primaries 54, collectors 60 | beam-size design 120 pi (after scraper), 214, 324 at pulse bend | 54 pi unnorm. = 220 norm. | [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport pp. 225-227] |
| J-PARC MR | 3 to 50 | 1567.5 | 0.3 | 3.3e14 | 54 pi at injection; 10 pi (30 GeV), 6.1 pi (50 GeV) unnorm. | 54-81 pi | 81 pi | 220 at injection, 330 at extraction (Table 1.5) | [jparc_tdr/01_ch1_overview_and_contents p. 52] [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256] |
| SNS AR (Tang) | 1 | 248 | 60 | 1.46e14 | | 240 pi | 310 pi | normalization not stated | [tang_ring_design p. 8] [wei_ring_design/01_p001-028 p. 5] |
| SNS AR (Wei) | 1 | 248 | 60 | 2e14 | 120 pi um per plane (Table II); 240 pi um full (Fig. 38) | | full acceptance 480 pi um | unnormalized | [wei_ring_design/01_p001-028 pp. 25-26] |
| SNS RCS version (Wei) | not given | not given | not given | | painted 260 pi um unnorm. | 300-400 pi um | > 520 pi um at +-1 % | | [wei_ring_design/01_p001-028 p. 11] |
| ISIS | 0.07 to 0.8 | not given | 50 | 3.75e13 | | 300 pi | 540 (H), 430 (V) pi | normalization not stated | [tang_ring_design pp. 3, 8] |
| CSNS RCS | 0.08 to 1.6 | not given | 25 | 1.56e13 (I) / 7.8e13 (II) | | 350 pi | 540 pi | normalization not stated | [tang_ring_design pp. 3, 8] |
| AGS Booster | 0.2 to 1.5 | not given | 7.5 | 1.5e13 | | 185 (H), 90 (V) pi | 250 (H), 125 (printed H, probably V) pi | normalization not stated | [tang_ring_design pp. 3, 8] |
| ESS AR (2002) | 1.334 | not given | 50 | 4.68e14 | | 270 pi | 480 pi | normalization not stated | [tang_ring_design p. 8] [wei_ring_design/02_p026-050 p. 41] |
| Chou RCS | 2 to 8 | 505.294 | not given | not given | not given | | DA 350 pi (units not printed) | | [chou_rcs p. 2] |

Linac beams: PIP-II linac rms normalized emittance <= 0.3 mm mrad at the linac exit [pip2_cdr/01_ch1-2.1_goals_linac p. 28]; linac 95 % normalized 1.5 mm mrad (1.8 in Fig. 2.54) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]; J-PARC linac 99 % normalized 3-5 pi (< 4 pi) mm mrad, Delta p/p +-0.1 % [jparc_tdr/01_ch1_overview_and_contents pp. 45-46] [jparc_tdr/12_ch10a_parameter_list p. 679]; Booster 1973 linac 8 pi (design) and 9-10 pi mm mrad [booster_1973/03_p098-122 pp. 102, 107]; with 9 pi, 3 to 4 turns fit the 90 pi acceptance and 2 to 2.5 turns fit a 54 pi radial area [booster_1973/03_p098-122 p. 107]. Nagaitsev-Lebedev linac boundary 3 mm mrad normalized (2.45 sigma of 0.5 rms) [nagaitsev_lebdev_rcs p. 19].

Note (not in source): geometric emittance at 8 GeV for the PIP-II beam: 16/9.4737 = 1.69 mm mrad; PD2 Eq. 3.1 gives 40/9.47 = 4.22 at extraction and 40/1.30 = 30.8 mm mrad at 600 MeV injection [protondriver2_2002/01_ch01-03_layout_optics p. 31]. The aperture is set at injection, where the geometric emittance is 6.1 times larger than at 8 GeV (beta gamma ratio 9.4737/1.5596).

## 9. Magnet apertures and lattice functions of reference rings

| machine | beta_max x / y (m) | D_max (m) | dipole gap or chamber | quad aperture | origin |
|---|---|---|---|---|---|
| Fermilab Booster (1973) | 33.66 (mid-F) / 20.46 (D ends) | 3.189 | V full gap 1.64 in (F), 2.25 in (D); H good field 4.3 in (F), 3 in (D) | combined function | [booster_1973/01_p001-053 pp. 12, 14] |
| Fermilab Booster (PIP-II CDR) | 33 / 20 | 2.2 (short), 1.2 (long) | half-gap 2.1 cm (F), 2.9 cm (D); D pole tips +-28.6 mm | combined function | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications pp. 53, 55, 69] |
| Proton Driver 2 | 15.14 / 20.33 | 2.52 | good field 4 in x 6 in; pole gap 4 in; chamber 4 in x 6 in | | [protondriver2_2002/01_ch01-03_layout_optics pp. 12, 18-19] |
| Nagaitsev-Lebedev RCS | about 15 (cells), 40 (injection insert) | 0.60 | dipole gap 44 mm; chamber 22 mm outer radius, 0.7 mm wall | pole radius 25 mm; 45 mm in inj./ext. | [nagaitsev_lebdev_rcs pp. 4, 10, 16] |
| Eldred-Valishev RCS | 13 (arc), 30 (straight) in Table 5; about 12 / 27 in Fig. 10 | 1.2 | pipe 5 cm (arcs), 7.6 cm (straights), Inconel 0.45 mm | | [eldred_valishev_rcs pp. 16, 18-19] |
| Chou RCS | 15.6 / 16.2 | 2.4 | | gradient 10.26 T/m | [chou_rcs p. 2] |
| J-PARC RCS | 26.3 / 26.3 (Fig.: about 21 in arcs, 38 in straights) | 5.555 | gap 210 mm, good field 240 mm; BM chamber ellipse 120 x 93.5 mm | bore 290, 330 mm; 410 mm inj./ext.; pole radius 145 / 205 mm | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction pp. 122, 132, 148] [jparc_tdr/01_ch1_overview_and_contents p. 50] [tang_ring_design p. 6] |
| SNS AR | 28 (doublets), 2.3-13 (arcs) | 3.9 | | | [tang_ring_design p. 6] |
| CSNS RCS | 26.5 (y), 11 (x) | 3.85 | | | [tang_ring_design p. 6] |
| SNS RCS version | | | inner 314 x 168 mm, pole gap 198 mm | | [wei_ring_design/01_p001-028 p. 11] |

Magnet design details belong to `magnets_rapid_cycling.md`.

## 10. Why peak beta matters

The sources give these reasons for low peak beta:
1. Aperture and magnet cost. Beam size scales as sqrt(beta eps), so peak beta sets the pipe aperture; magnet size scales with the aperture squared (transverse, to capture return flux) or cubed (longitudinal, to keep the same integrated field) [padidar_lattice_optimization p. 4] [eldred_valishev_rcs p. 15]. Apertures drive magnet and power-supply cost in a high-intensity RCS because the physical acceptance is very large; betas at the dipoles matter most because dipoles are long [tang_ring_design p. 5]. Large apertures raise magnet and power-supply cost and field interference between close magnets [tang_ring_design pp. 7-8, 21].
2. Space-charge limit at fixed gap. With the gap fixed, smaller beta at the bends gives a larger physical acceptance, so a larger emittance can be painted and the tune shift is lower; J-PARC calls this perhaps the most cost-effective way to raise the space-charge limit [jparc_tdr/01_ch1_overview_and_contents p. 48]. For a fixed aperture, smaller beta allows a proportionally larger emittance [padidar_lattice_optimization p. 4].
3. Field-error sensitivity. A 2(k+1)-pole error gives a tune shift proportional to beta^k eps^(k-1); quadrupole fringe effects scale with beta alpha at the magnet ends (Eq. 28); resonance driving terms scale as beta_x^(|m|/2) beta_y^(|n|/2) (Eq. 31) [wei_ring_design/02_p026-050 pp. 27-28]. Closed-orbit response scales as sqrt(beta_i beta_j)/(2 sin(pi nu)) [protondriver2_2002/01_ch01-03_layout_optics p. 34].
4. Halo. Low beta_max/beta_min (less beta modulation) reduces halo generation; low beta_max for betatron acceptance; low D for momentum acceptance [wei_ring_design/01_p001-028 pp. 6-7]. Less modulated beta reduces the largest quadrupole apertures [tang_ring_design p. 5].
5. Eddy currents in the chamber. chi = max(beta)/rho^2 <= 0.012 m^-1 for an Inconel 718 chamber with 0.45 mm wall at 15 Hz; power scales as sigma_0 d eps_n f^2 (p_f - p_i)^2 chi [eldred_valishev_rcs pp. 16-17]. Large arc betas increase pipe size and eddy-current heating [nagaitsev_lebdev_rcs p. 3].
6. Transition. Large arc betas of any cell type pull transition into the energy range [nagaitsev_lebdev_rcs p. 3]. See `transition_free_lattices.md`.
7. Instability thresholds. The Sacherer head-tail threshold scales as 1/<beta_perp> [wei_ring_design/02_p026-050 p. 33]; see `instabilities_and_impedance.md`.

How to get low peak beta, as stated:
- Peak beta is proportional to the FODO cell length, so use many short cells [eldred_valishev_rcs p. 18]. Wei Eqs. (1)-(3): thin-lens FODO, beta+/L_c minimal at a phase advance of 75.6 deg [wei_ring_design/01_p001-028 p. 7]. Centre each dipole between two quadrupoles to maximize vertical acceptance [wei_ring_design/01_p001-028 pp. 6-7].
- Exceptions where beta is raised on purpose: the injection foil, to lower foil heating (sqrt(beta_x beta_y) from 5.5 to 20.5 m in Nagaitsev-Lebedev [nagaitsev_lebdev_rcs p. 3]; beta product 320 m^2 in the Eldred-Valishev RCS and 124 m^2 for PIP-II [eldred_valishev_rcs p. 22]; PD2 compromise beta_x about beta_y about 10 m at the foil [protondriver2_2002/01_ch01-03_layout_optics p. 23]).
- Small betas in straights reduce apertures of injection and extraction magnets and RF cavities [tang_ring_design p. 5].

## Consequences for the Booster replacement

Requirement by requirement (master_prompt.txt):

1. **Circumference 474.2 m.** At fixed N, B_f and emittance the smooth-approximation tune shift does not depend on C (Wei: it is proportional to line density times circumference, i.e. to N [wei_ring_design/01_p001-028 p. 26]). Three of the reference designs have exactly 474.2 m: present Booster, PD2 and PIP-II Booster; their numbers transfer directly. With R = 75.47 m and smooth beta = R/nu, a tune of 7 gives an average beta of about 10.8 m (Note (not in source): 75.47/7).
2. **Peak dipole field below 1.4 T.** The aperture sets the gap. At 0.8 GeV, 16 mm mrad and beta_y = 20 m the PD2 rule needs a vertical half-aperture of about 35 mm (24.8 mm betatron + 10 mm orbit), the Eldred-Valishev rule about 26 mm (Sec. 7.3). The PIP-II Booster D magnet has +-28.6 mm [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55]. Note (not in source): the two rules give vertical half-apertures of 26 to 35 mm at beta_y = 20 m, i.e. a full gap of about 52 to 70 mm plus chamber wall (if any). Magnet design in `magnets_rapid_cycling.md`.
3. **Stable TWISS.** No direct consequence here, except that the working point must be chosen with the space-charge footprint (0.17 to 0.2 below the bare tunes for PIP-II intensity) clear of integer and half-integer lines and of structure resonances for the chosen superperiodicity (Sec. 4).
4. **Minimum spacing between components.** The aperture sets the coil-end overhang and flange size; see `vacuum_chambers_and_component_spacing.md`. Not treated in these sources beyond Padidar's 0.2 m minimum gap [padidar_lattice_optimization p. 4].
5. **0.8 to 8 GeV.** Injection at 0.8 GeV sets the aperture: the geometric emittance is 6.1 times larger at 0.8 than at 8 GeV. Delta_nu_sc for 6.5e12, 16 mm mrad, B_f = 0.4 is 0.086 (uniform) to 0.26 (Gaussian); the PIP-II specification is 0.17 (Sec. 1.8). Design for at least the PIP-II emittance (16 mm mrad, 95 %, normalized); PIP-II draws envelopes for 25 mm mrad. Note (not in source): the source rules applied to 16 mm mrad give acceptances of 37.5 (collimator at 3 sigma, (3/1.96)^2 x 16), 48 (PD2, 3 x 16) and 54 mm mrad (3.6 sigma, (3.6/1.96)^2 x 16), normalized. The 8 GeV beam must stay within about 18 mm mrad (95 %, normalized) for the MI [eldred_valishev_rcs pp. 10, 14].
6. **No transition crossing.** Low arc beta helps keep transition out of the energy range [nagaitsev_lebdev_rcs p. 3]; transition-free lattices with dispersion-suppressor or missing-bend cells raise D_max (J-PARC 5.6 m), which enlarges the horizontal aperture by D delta: 56 mm at delta = 1 % (Note (not in source): 5.555 x 0.01). The low-beta and low-D goals compete; see `transition_free_lattices.md`.
7. **RF for 20 Hz.** B_f = 0.4 needs longitudinal painting and preferably a second harmonic (J-PARC, Nagaitsev-Lebedev); this costs RF straight length. RF cavity aperture: present 5.7 cm full; larger cavity apertures (up to 8.255 cm) exist in 53 MHz designs [eldred_valishev_rcs p. 18]; low beta in the RF straight keeps the cavity aperture small [tang_ring_design p. 5].
8. **Injection straight of at least 8 m.** The injection region needs the full ring aperture plus the bump (Sec. 7.4); raising beta at the foil (beta product 124 m^2 for PIP-II) is a local exception to requirement 10 and needs larger quadrupoles near the foil.
9. **Fit the 10 ft tunnel.** Magnet transverse size grows as aperture squared to cubed; lowering beta_max from 33.7 to 15-20 m lowers the betatron half-aperture by 1.3 to 1.5 and the magnet size by about 1.7 to 3.4 (Note (not in source): (33.7/20)^1 = 1.69 to (33.7/15)^1.5 = 3.37, from a proportional to sqrt(beta) and size proportional to a^2 or a^3).
10. **Minimize peak beta.** All reasons in Sec. 10 point the same way. Targets from recent designs: 13 to 20 m (Eldred-Valishev arc 13 m, Nagaitsev-Lebedev about 15 m, Chou 16 m, PD2 15/20 m) against 33.7 m now; D_max 1.2 to 2.5 m. Report beta_max separately for the arcs and for the insertions (injection foil and extraction), as the sources do.

## Open points and gaps in the references

- **No source computes the tune shift for a 0.8 GeV, 474.2 m ring with a new lattice.** The PIP-II CDR does it for the present Booster lattice (Eq. 2.9, Fig. 2.62). The worked example here is my arithmetic.
- **Distribution factor.** The sources disagree on which emittance goes into the formula (total, 4 x rms, 95 %, rms with f_sc). The factor between uniform and Gaussian is 2 at equal rms and 3 at equal 95 % emittance. The PIP-II CDR gives its own painted-beam equivalent (5 mm mrad rms); no other source gives the effective form factor for a painted beam except Eldred-Valishev (FB = 5).
- **Bunching factor convention conflict**: B_f = average/peak (Wei, Tang, PD2, J-PARC, MI) against B = peak/average (Eldred-Valishev, PIP-II, Nagaitsev-Lebedev). Values must be inverted when comparing.
- **Eldred-Valishev 95 % definition**: Eq. 4.1 (F = 3) implies eps_95 = 6 eps_rms, Eq. 4.2 puts eps_95 at 1.96 sigma (3.84 eps_rms). Their 0.8 GeV value 0.44 differs from my 0.46; their aperture example 2.45/2.51 cm differs from my 2.41/2.47 cm. Their Table 5 beta values (13/30 m) differ from Fig. 10 (about 12/27 m).
- **Emittance numbers conflict**: PIP-II Booster 16 mm mrad (CDR Table 2.13) against 15 (Eldred-Valishev Table 1) and 16 (Eldred-Valishev Table 6). PD2 40 pi is called 100 % in Table 2.2 and 95 % in Ch. 4.
- **Tang Table 3**: normalization not stated; Fermilab Booster 24.3 pi / 15.0 pi is far below the 1973 acceptance (40 pi unnormalized at 200 MeV, about 27 normalized) and below the 62 mm mrad (normalized at 0.8 GeV) implied by the D half-gap; AGS Booster second entry printed as horizontal, probably vertical.
- **Present Booster vertical aperture in sigma**: Eldred-Valishev "just under 3 sigma"; my estimate from the D half-gap 3.9 to 4.8 sigma. The reference point and orbit allowance are not stated.
- **PD2 inconsistencies**: peak tune shift "about 8 ms" in the text against 2-3 ms in Fig. 4.1; dynamic aperture > 120 pi (Table 2.2) against "250 pi" (Ch. 4); present Booster vertical aperture 1.6 in (D) / 2.2 in (F) in PD2 against 1.64 in (F) / 2.25 in (D) in the 1973 report (F and D swapped).
- **MI tune shift** printed -0.054 for x where the sum is +0.054 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148].
- **J-PARC**: form factor about 2 (p. 280) against 1.7 (p. 281) in the MR section; MR injection tune shift 0.14 (Ch. 1) against 0.12 (Sec. 2.3.7); arc beta peaks about 21 m in the figure against 26.3 m in the table; the BM chamber dimensions 120 x 93.5 mm are printed as "major/minor axis" without saying whether they are full or half axes.
- **PIP-II statement "30 % lower tune shift"** with 50 % more intensity: the plain scaling gives 25 %.
- **Wei Eq. 18** printed without the minus sign.
- **Circumferences and repetition rates** of ISIS, CSNS, AGS Booster, ESS and the SNS RCS version are not given in the sources used; energies are from Tang Table 1 and Wei Table IX.
- **Not covered by the references**: a rule for the orbit allowance as a function of alignment tolerances for a new ring (only fixed allowances of 5, 6 and 10 mm); the effect of a laminated chamber-less magnet on the effective aperture; space-charge simulations of any transition-free 474.2 m lattice at 0.8 GeV; acceptance needed for the Recycler slip-stacking at 20 Hz; vertical and horizontal aperture split for a specific dipole gap below 1.4 T. Chou gives the tune shift (0.15) without intensity or emittance; Padidar optimizes linear optics only and includes no space charge [padidar_lattice_optimization p. 5].
- **Instabilities, space-charge impedance, e-cloud**: belong to `instabilities_and_impedance.md`.
