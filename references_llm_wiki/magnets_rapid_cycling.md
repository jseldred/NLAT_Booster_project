---
topic: magnets_rapid_cycling
scope: Magnets for a rapid-cycling ring - dipole field limits and their reasons, quadrupole gradients and pole-tip fields, apertures and good-field regions, lengths and cross sections, laminations and conductors, eddy currents, peak dB/dt, dipole-quadrupole tracking, resonant power supplies (single and dual harmonic), field quality, and tables of real and designed magnets from every reference.
sources: [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/13_ch10b_parameter_list, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/01_ch1_overview_and_contents, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/06_ch17-21_mi_magnets_systems, booster_1973/01_p001-053, booster_1973/02_p054-097, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, nagaitsev_lebdev_rcs, tang_ring_design, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, eldred_valishev_rcs, padidar_lattice_optimization, chou_rcs, main_injector_1994/04_ch3.1a_magnets, main_injector_1994/05_ch3.1b_magnets, main_injector_1994/06_ch3.1c_magnets, main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/02_sec2.4_beamlines_transfers, main_injector_1994/09_ch3.6_instrumentation]
updated: 2026-12-08
---

# Magnets for a rapid-cycling synchrotron

## What this page covers

This page serves requirement 2 of `master_prompt.txt` ("dipole and quadrupole magnetic fields should be realistic for conventional magnets, with peak dipole field less than 1.4 T") and the magnet side of requirement 7 (ramp rate of at least 20 Hz). It collects from all references:

- the peak dipole field limits quoted for rapid-cycling dipoles (about 1 T, 1.1 T, 1.2 T, 1.4 T, 1.5 T) with machine, repetition rate, reasoning and origin (Section 1);
- the rigidity arithmetic that turns a field limit into a total dipole length for 0.8 to 8 GeV (Section 2);
- saturation, inductance linearity and dipole-quadrupole tracking (Section 3);
- dipole design rules and a complete table of real and designed dipoles (Section 4);
- quadrupoles, sextupoles and correctors with complete tables (Sections 5 to 7);
- laminations, core loss, conductors, eddy currents in coils and end plates (Section 8);
- ramp waveform, peak dB/dt and magnet voltage, with the 20 Hz arithmetic (Section 9);
- resonant power supplies, single and dual harmonic, with all network tables, stored energies and voltages to ground (Section 10);
- field quality tolerances and current regulation (Section 11);
- non-resonant supplies of slow-cycling rings, for comparison (Section 12).

The Fermilab Main Injector (MI) Technical Design Handbook (1994 to 1997 pages) is the most detailed magnet reference in the set, but the MI is a slow-ramping ring (8.9 to 150 GeV/c, 3319.4 m, cycle 1.47 to 4.0 s, ramp about 3 T/s), not a rapid-cycling one. Its data appear on this page as measured field-quality, saturation, end-field and tolerance data of conventional steel-and-copper magnets near and above the 1.4 T limit of requirement 2 (Sections 3.5, 4, 5, 6, 7, 11). Its lamination thickness (1.52 mm), solid 25.4 x 101.6 mm copper conductor, 1.5 mm stainless beam pipe and rectifier (non-resonant) power system do not carry over to 20 Hz; each place where that matters says so.

Neighbouring pages (other agents write them; refer to them by file name):

- `vacuum_chambers_and_component_spacing.md`: magnet-to-magnet spacing, coil end overhang, flanges, bellows, and the vacuum chamber options (ceramic, thin metal, magnet-in-vacuum) with their eddy-current and impedance consequences. This page gives only short statements with key numbers on those subjects.
- `existing_booster_lattice_and_magnets.md`: the present Booster as a machine (lattice, combined-function magnets, resonant system). The present Booster magnets and power system appear here as one row in each table and as one worked resonant-network example.
- `booster_tunnel_and_footprint.md`: whether the magnet cross sections listed here fit in the 10 ft tunnel with an aisle.
- `rf_acceleration_and_ramp.md`: the RF voltage that follows from the ramp; this page gives only the magnet side (dB/dt) and the voltage per turn as a number.
- `transition_free_lattices.md`, `reference_lattices.md`: lattice layouts that use the magnets listed here.
- `space_charge_apertures_and_beam_parameters.md`: the beam size that sets the magnet aperture.
- `instabilities_and_impedance.md`: impedance of laminated magnets without beam pipe.
- `machine_parameter_survey.md`: side-by-side machine parameters.

## Conventions and notation

- Energies are kinetic unless stated. Proton mass 0.93827 GeV. Magnetic rigidity $B\rho\,[\mathrm{T\,m}] = 3.3356\,p\,[\mathrm{GeV}/c]$. At 0.8 GeV: $p = 1.4633$ GeV/c, $B\rho = 4.881$ T m, $\gamma = 1.8526$. At 8 GeV: $p = 8.8889$ GeV/c, $B\rho = 29.650$ T m, $\gamma = 9.526$. Ratio $B\rho_{8}/B\rho_{0.8} = 6.075$.
- SI units throughout: field $B$ in T, gradient $G = \partial B_y/\partial x$ in T/m, sextupole $B'' = \partial^2 B_y/\partial x^2$ in T/m$^2$, current in A, inductance in mH, resistance in m$\Omega$, energy in kJ, power in kW. Conversions: 1 kG = 0.1 T; 1 kG/cm = 10 T/m; 1 kG/cm$^2$ = 1000 T/m$^2$; 1 kG cm = $10^{-3}$ T m; 1 in = 25.4 mm. Several sources print sextupole "field gradient" in T/m$^2$ without saying whether it is $B''$ or $B''/2$; this is flagged where it matters.
- Normalized quadrupole strength $K_1 = G/(B\rho)$ in m$^{-2}$. Pole-tip field of a quadrupole $B_{tip} = G\,r$ with $r$ the pole-tip (bore) radius.
- Ramp waveform convention (used by the Booster 1973 report, the Rookie Book and J-PARC): $B(t) = B_{dc} - B_{ac}\cos(2\pi f t)$, $I(t) = I_{dc} - I_{ac}\cos(2\pi f t)$; injection at $t = 0$ (minimum), extraction at $t = 1/(2f)$ (maximum). $B_{ac}$ is the AC amplitude, $f$ the repetition rate. Proton Driver II writes the dual-harmonic form $B(t) = B_0 - B_1\cos(\omega t + \phi) + 0.125B_1\sin(2\omega t + 2\phi)$, where $B_0$ is the DC offset (the source calls it the injection field, but numerically $B_0 - B_1$ is the injection field) [protondriver2_2002/03_ch05_technical_systems p. 63, 65]. Tang writes $\dot B = 2\pi f_{rep}B_0\sin(2\pi f_{rep}t + \pi/4)$ with $B_0$ the AC amplitude; the phase does not change the peak [tang_ring_design p. 16].
- Field quality is given as relative deviation $\Delta B/B$ (dipoles) or $\Delta G/G$ (quadrupoles) over the good-field region (GFR). "Units" in Proton Driver II are the Fermilab convention $10^{-4}$ in$^{-n}$ [protondriver2_2002/01_ch01-03_layout_optics p. 33]. Wei uses European multipole indexing ($n = 0$ dipole, $n = 1$ quadrupole) [wei_ring_design/02_p026-050 p. 27]. The Main Injector handbook gives multipoles in units of $10^{-4}$ of the main field at 1 inch (25.4 mm) radius, numbered by pole count (8 = octupole, 10 = decapole) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27]; its good-field widths are half-widths of the region where the integrated field deviates by at most $10^{-4}$ [main_injector_1994/04_ch3.1a_magnets p. 149]. The MI handbook states ramp rates in GeV/s (or GeV/c per s) of momentum; the conversion is $\dot B = 3.3356\,\dot p/\rho$ with $\rho$ = 292.4 m for the MI (Note (not in source)).
- Tracking error: relative error of $G/B$ between quadrupole and dipole, $\Delta(G/B)/(G/B)$, equivalent to $\Delta K_1/K_1$.
- "Peak dB/dt" means the largest $|dB/dt|$ of the dipole field during the cycle; for a pure biased sine it is $2\pi f B_{ac}$ at mid-ramp.
- Citation form `[slug p. N]`, N the PDF page. Lines that start with "Note (not in source):" are my arithmetic or checks. "(read from figure, approx.)" marks values the source pages read off plots.

## Short answers for the designer

1. **Field limits in the references (Section 1).** About 1 T for linear inductance during fast ramping [tang_ring_design p. 19]; J-PARC RCS built to 1.1 T at 25 Hz with the rule "inductance non-linearity below 1 %" [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428-431]; about 1.2 T and about 50 T/s as "typical" RCS limits [wei_ring_design/01_p001-028 p. 21]; 1.4 T as the optimization constraint "comparable to Main Injector dipoles" [padidar_lattice_optimization p. 4] and as "saturation of the ferrite dipole magnets" [eldred_valishev_rcs p. 11]; 1.5 T in Proton Driver II at 15 Hz, called "aggressive" [protondriver2_2002/03_ch05_technical_systems p. 63] and in Chou's lattice [chou_rcs p. 2]; up to 1.5 T at up to 50 Hz as the technology frontier with stranded coils [wei_ring_design/02_p026-050 p. 42]. The master prompt's 1.4 T lies between the conservative (1.0 to 1.2 T) and the aggressive (1.5 T) values. Padidar's reference point checks out: the MI dipole runs at about 1.37 T at 120 GeV/c (7000 to 7100 A) and 1.72 T at 150 GeV [main_injector_1994/04_ch3.1a_magnets p. 142, 156; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9], but with a slow (seconds) ramp.
2. **Bend length.** Note (not in source): at 8 GeV the total dipole length is $2\pi B\rho/B_{max}$: 124.2 m at 1.5 T, 133.1 m at 1.4 T, 143.3 m at 1.3 T, 155.3 m at 1.2 T, 169.4 m at 1.1 T, 186.3 m at 1.0 T, i.e. 28 % to 39 % of 474.2 m (Section 2).
3. **Why fields are kept low in an RCS.** A resonant supply cannot correct waveform distortion, so inductance must stay linear (J-PARC: within 1 %) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429]; dipoles and quadrupoles saturate differently and lose tracking [protondriver2_2002/03_ch05_technical_systems p. 63, 70; wei_ring_design/01_p001-028 p. 21]; eddy and core losses rise with field and frequency [wei_ring_design/01_p001-028 p. 21].
4. **Measured inductance drop vs field** for the J-PARC 210 mm gap dipole: $L/L_0$ = 0.998 at 1.0 T, 0.994 at 1.1 T, 0.972 at 1.2 T, 0.925 at 1.3 T, 0.861 at 1.4 T (POISSON, read from figure, approx.) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 430]. A 1.4 T design needs a smaller gap or more iron than that magnet.
5. **Tracking at 1.5 T.** Proton Driver II dipole and quadrupole on one bus: $\Delta(G/B)/(G/B)$ reaches about $-2$ % at 8 GeV (5170 A), corrected by an independent active quadrupole system; tune tolerance $\Delta\nu < 0.01$ over the cycle [protondriver2_2002/03_ch05_technical_systems p. 63, 72]. J-PARC: dipole saturation alone gives up to 1.3 % $\Delta k/k$ ($\Delta\nu = 0.116$) at injection, to be compensated [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 442]. Wei asks for dipole-quadrupole tracking better than $10^{-3}$ [wei_ring_design/02_p026-050 p. 42].
6. **Iron field.** Keep the peak iron field below 1.6 T [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429]. In a quadrupole, when the pole-tip field reaches 0.84 T the hyperbolic pole edges reach about 1.5 T and saturation starts [protondriver2_2002/03_ch05_technical_systems p. 70].
7. **Quadrupole pole-tip fields in RCS designs:** 0.44 T (Nagaitsev-Lebedev, 25 mm radius, 17.4 T/m) [nagaitsev_lebdev_rcs p. 29]; 0.48 to 0.74 T (J-PARC RCS, 145 to 205 mm radius, up to 4.6 T/m) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428]; 0.84 T (Proton Driver II, 88 mm radius, 9.56 T/m) [protondriver2_2002/03_ch05_technical_systems p. 71]. Slow-cycling rings go higher: J-PARC MR 1.17 T, Main Injector LAQ about 1.0 T (Section 5). Proton Driver II sets 10 T/m as the quad gradient limit [protondriver2_2002/01_ch01-03_layout_optics p. 24]; Padidar allows $K_1 \le 1.2$ m$^{-2}$ (35.6 T/m at 8 GeV) [padidar_lattice_optimization p. 4].
8. **Dipole gaps and good-field regions:** existing Booster F/D 41.7/57.2 mm full gap [booster_1973/01_p001-053 p. 12]; Nagaitsev-Lebedev 44 mm gap, 40 mm GFR diameter [nagaitsev_lebdev_rcs p. 28]; Chou 75 mm [chou_rcs p. 2]; Proton Driver II 101.6 mm gap, GFR 101.6 x 152.4 mm [protondriver2_2002/03_ch05_technical_systems p. 64]; J-PARC RCS 210 mm gap, GFR $\pm$120 mm [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428].
9. **Pole overhang** needed for a given field quality grows in proportion to the gap: $\Delta B/B \simeq \lambda_1 \exp(-\lambda_2 d/g)$ (Halbach); Proton Driver II uses overhang/gap about 0.6 [protondriver2_2002/03_ch05_technical_systems p. 65-67]. A thicker chamber in the gap widens the whole magnet.
10. **Laminations:** 0.35 mm M17 Si-Fe at 10 to 15 Hz [protondriver2_2002/03_ch05_technical_systems p. 67; nagaitsev_lebdev_rcs p. 28], 0.5 mm silicon steel at 25 Hz [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 431], 0.635 mm (0.025 in) M-22 in the existing Booster at 15 Hz [booster_1973/01_p001-053 p. 21-22]. Skin depth in electrical steel about 1 mm at 15 Hz [protondriver2_2002/03_ch05_technical_systems p. 67].
11. **Conductor:** eddy loss in a solid conductor $P = \omega^2B_0^2Aa^2/(16\rho)$ per unit length [protondriver2_2002/03_ch05_technical_systems p. 68]. At J-PARC (1.1 T, 25 Hz, 210 mm gap) a hollow conductor would lose 130.6 kW of eddy loss per dipole against 0.93 kW for aluminium stranded conductor [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 433]. Proton Driver II chose solid copper at 15 Hz (stranded too expensive) with conductors in parallel [protondriver2_2002/03_ch05_technical_systems p. 62, 68].
12. **End plates** of large-gap 25 Hz magnets heat by eddy currents: slits cut the measured J-PARC dipole end-plate temperature from 113.4 to 79.4 °C [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 444].
13. **Peak dB/dt (Section 9).** Built or designed: existing Booster about 29 T/s at 15 Hz; J-PARC RCS about 65 T/s at 25 Hz; Proton Driver II 44.5 T/s up-ramp and 74 T/s down-ramp (dual harmonic, 15 Hz, 1.5 T); Wei's typical limit about 50 T/s. Note (not in source): for 0.8 to 8 GeV at 20 Hz with a pure sine, peak dB/dt is 63.0 T/s at $B_{max}$ = 1.2 T and 73.5 T/s at 1.4 T; a 12.5 % second harmonic lowers the up-ramp peak to 45.9 and 53.6 T/s and raises the down-ramp peak to 76.5 and 89.3 T/s.
14. **Voltage per turn.** Note (not in source): a 474.2 m ring ramped 0.8 to 8 GeV as a pure 20 Hz sine needs a peak energy gain of 738 keV per turn, independent of $B_{max}$; PIP-II gives the same 738 kV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73]. Details in `rf_acceleration_and_ramp.md`.
15. **Above about 10 Hz use resonant (White circuit) DC-biased AC excitation** [tang_ring_design p. 19-20; eldred_valishev_rcs p. 17; wei_ring_design/01_p001-028 p. 17]. Resonance $f = 1/(2\pi\sqrt{(L_m \parallel L_{ch})C})$ (checked on the Booster and all J-PARC networks, Section 10).
16. **Existing Booster at 20 Hz** works with the same magnets: resonant capacitor per girder from 8.33 to 4.69 mF, capacitor voltage +32 %, about 3.9 % more power, all four supplies needed [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77; pip2_cdr/01_ch1-2.1_goals_linac p. 7].
17. **Cell size of resonant networks** is limited by voltage: 10 kV maximum induction voltage in coils and cables [tang_ring_design p. 19-20]; J-PARC chooses magnets per mesh to keep line-to-ground voltage at 1.8 to 6.3 kV [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 436]; the Booster uses 48 cells for 700 V to ground because its coils are in vacuum [booster_1973/01_p001-053 p. 37]; Proton Driver II about 3.05 kV to ground and about 5 kV terminal voltage per dipole [protondriver2_2002/03_ch05_technical_systems p. 64, 73, 77].
18. **Dual-harmonic magnet ramp** (15 Hz plus 12.5 % of 30 Hz) lowers the up-ramp peak dB/dt by about 25 %, peak RF beam power from 1.42 to 1.06 MW, at about 5 ms longer acceleration and a faster down-ramp that sets the magnet voltage [protondriver2_2002/03_ch05_technical_systems p. 55, 63, 65, 75; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231-232]. Tang says such ramps were proposed but "never built" [tang_ring_design p. 16].
19. **Stored energy** per dipole (peak): Booster 5.34 kJ (0.73 T, 42 mm gap) [booster_1973/01_p001-053 p. 43]; Nagaitsev-Lebedev 5.47 kJ [nagaitsev_lebdev_rcs p. 28]; Proton Driver II about 241 kJ from $\frac12LI^2$ (table prints 0.063 MJ) [protondriver2_2002/03_ch05_technical_systems p. 64]; J-PARC about 207 kJ (my arithmetic). Ring totals: Booster 512 kJ, Proton Driver II 7200 kJ (Section 10). Note (not in source): $W \approx \frac{B^2}{2\mu_0}\,g\,(w_{pole}+g)\,L$ reproduces the Booster, Proton Driver II and J-PARC values within 5 % (Section 4.3).
20. **Field quality targets:** dipoles $\pm5\times10^{-4}$ over the GFR (J-PARC, Proton Driver II), quadrupoles $\pm5\times10^{-4}$ to $\pm1\times10^{-3}$ [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428; protondriver2_2002/03_ch05_technical_systems p. 64, 71]; Nagaitsev-Lebedev 2 x $10^{-4}$ dipole, 3 x $10^{-4}$ quad over a 40 mm GFR [nagaitsev_lebdev_rcs p. 28-29]; Wei: $10^{-4}$ multipoles in lattice magnets, $10^{-3}$ in chromatic sextupoles, $10^{-2}$ in correctors [wei_ring_design/01_p001-028 p. 22].
21. **Current regulation:** Booster cycle-to-cycle $\Delta I/I < 10^{-4}$ at maximum, $2\times10^{-4}$ at minimum [booster_1973/01_p001-053 p. 41]; J-PARC prototype on the KEK-PS booster at 20 Hz: $1\times10^{-4}$ current stability [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 440]; PIP-II longitudinal painting needs $10^{-4}$ pulse-to-pulse injection-field stability, 10 times better than the present Booster [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].
22. **Magnet sizes** (width x height): Booster 457 x 330 mm, Nagaitsev-Lebedev dipole about 440 x 340 mm, Proton Driver II dipole 1270 x 830 mm and quad 698 mm octagon, J-PARC RCS dipole 1530 x 1240 mm and quads 1400 to 1460 mm square, J-PARC MR dipole 1060 x 500/600 mm, Main Injector dipole 559 x 813 mm (50.8 mm gap, 1.72 T) [main_injector_1994/04_ch3.1a_magnets p. 139] (Sections 4, 5). Tunnel fit is in `booster_tunnel_and_footprint.md`.
23. **Spacing numbers quoted next to magnets** (full treatment in `vacuum_chambers_and_component_spacing.md`): Proton Driver II at least 47 cm between the quads of a doublet and 85 cm between quad and dipole [protondriver2_2002/01_ch01-03_layout_optics p. 24]; Padidar 0.2 m between magnetic elements [padidar_lattice_optimization p. 4]; Wei: iron-to-iron distance between adjacent magnets usually equal to the pole-opening diameter [wei_ring_design/01_p001-028 p. 22].
24. **Measured saturation of a conventional H-dipole near 1.4 T (Main Injector, 50.8 mm gap, slow ramp; Section 3.5).** The $10^{-4}$ good-field half-width is $\pm$44 mm at 0.1 T, $\pm$43 mm at transition, $\pm$37 mm at about 1.37 T (sextupole subtracted; $\pm$19 mm with it) and $\pm$25 mm at 1.72 T ($\pm$6 to 8 mm with it) [main_injector_1994/04_ch3.1a_magnets p. 146, 149]. The body sextupole is $-0.5$ units up to 5000 A, $-2.1$ at 7000 A (1.37 T) and $-10.8$ at 9500 A (units of $10^{-4}$ at 25.4 mm, read from figure) [main_injector_1994/04_ch3.1a_magnets p. 154]. Note (not in source): field per ampere is 98.7 % of the ideal $\mu_0 N I/g$ at 1.37 T and 92.7 % at 1.72 T. At 120 GeV (1.37 T) "saturation begins at the pole edges" [main_injector_1994/04_ch3.1a_magnets p. 146]. So 1.4 T is the onset of saturation in a well-designed low-carbon-steel dipole, not a point deep in the linear range.
25. **Main Injector quadrupole:** 19.6 T/m at 3630 A, pole radius 41.74 mm (pole tip 0.82 T), 4 turns per pole; "saturation begins above 3000 A" (about 16 T/m, pole tip about 0.68 T); transfer function falls about 1.8 % from 3000 to 4000 A [main_injector_1994/05_ch3.1b_magnets p. 187, 191-192]. All quads of three lengths share one lamination so that they saturate identically on two buses [main_injector_1994/05_ch3.1b_magnets p. 185].
26. **Saturation and eddy currents raise sextupole demand.** MI natural chromaticity $-33.65/-32.87$ becomes an effective $-77$ (H, at 150 GeV, dipole saturation) and $-55$ (V, near 20 GeV, beam-pipe eddy currents at a ramp of only about 3 T/s); the chromaticity sextupoles (120 T/m$^2$, 0.457 m) are sized for this [main_injector_1994/05_ch3.1b_magnets p. 200, 205]. The beam-pipe eddy sextupole is proportional to dB/dt and falls with wall resistivity (316L vs 330 stainless: ratio about 0.65, measurement and calculation within 10 %) [main_injector_1994/04_ch3.1a_magnets p. 153, 157-158]. Note (not in source): at 20 Hz peak dB/dt (63 to 73.5 T/s) is about 15 to 25 times the MI value (3.1 to 4.5 T/s), so an MI-type 1.5 mm stainless pipe is not an option (chamber choice in `vacuum_chambers_and_component_spacing.md`).
27. **Lamination eddy currents (Halbach).** $\tau = t^2\sigma\mu_0\mu_r/4$, maximum midplane field deviation $\Delta B = \dot B\tau/3$; MI: $t$ = 1.5 mm, $\tau \approx$ 0.05 s at 4.5 T/s [main_injector_1994/04_ch3.1a_magnets p. 158-159]. Note (not in source): $\tau$ scales as $t^2$; 1.5 mm laminations have $\tau$ comparable to the whole 50 ms period of a 20 Hz cycle and cannot be used; 0.35 to 0.5 mm reduce $\tau$ by 18 to 9 times (Section 8.7).
28. **Remanent field** of a low-coercivity (< 1 Oe) steel dipole is about 10 G (1 mT) [main_injector_1994/04_ch3.1a_magnets p. 149, 159]. Note (not in source): 0.4 % of a 0.23 T injection field (1.4 T ring at 0.8 GeV), against 1 % of the MI's 0.1 T.
29. **MI dipole size and electrical data:** 6.096 m and 4.064 m, curved, 50.8 mm gap, 4 turns per pole of 25.4 x 101.6 mm copper, 9375 A, 2.0 mH, 0.8 m$\Omega$, 559 mm wide x 813 mm high, 17 t (6 m) [main_injector_1994/04_ch3.1a_magnets p. 139, 142]. Note (not in source): $\frac12LI^2$ = 88 kJ at 1.72 T, 14 kJ per metre.
30. **Strength tolerances from a production run of 344 dipoles:** rms dipole-to-dipole spread $10\times10^{-4}$ (achieved 4.5 units on six R&D magnets), systematic 4 m / 6 m ratio error $5\times10^{-4}$, integrated field uniform to $10^{-4}$ over the beam; quads: 12 units rms random, 10 units systematic long/short mismatch negligible, 25 tolerable [main_injector_1994/04_ch3.1a_magnets p. 146, 165, 169; main_injector_1994/05_ch3.1b_magnets p. 188, 191].
31. **Slow-cycling supply for comparison:** MI dipole bus 344 magnets, 0.67 H, 0.265 to 0.30 $\Omega$, twelve 1000 V rectifier supplies in series, about 12 kV peak, ramp limited by supply voltage to 270 GeV/c/s (about 3.1 T/s) [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 278, 281, 284; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 21]. Note (not in source): a 20 Hz ring needs about 70 T/s, which only a resonant network provides (Section 10).

## 1. Peak dipole field limits quoted in the references

The references give at least six different numbers for the peak field of a rapid-cycling dipole. They are not in conflict in the sense of measurement against measurement: each is a design choice or a rule of thumb tied to a machine, a repetition rate, a gap and a power supply. The table lists every number with its context.

| limit or value | machine or source | energy, circumference, repetition rate | type | reason given | origin |
|---|---|---|---|---|---|
| below 1 T ("far from saturation") | existing Fermilab Booster, combined function | 0.2 (now 0.4, PIP-II 0.8) to 8 GeV, 474.2 m, 15 Hz (PIP-II 20 Hz) | operating machine: 0.726 T (F), 0.615 T (D) at 8 GeV | combined-function magnets get good tracking by running far from saturation, below 1 T | [protondriver2_2002/03_ch05_technical_systems p. 63]; fields [booster_1973/01_p001-053 p. 14, 18] |
| about 1 T | Tang review, general RCS rule | review of RCS (ISIS 50 Hz, J-PARC 25 Hz, CSNS 25 Hz, ...) | rule | "maximum field about 1 T to keep inductance linear during ramp" | [tang_ring_design p. 19] |
| above 1 T transfer functions deviate from linearity | Proton Driver II | 0.6 to 8 GeV, 474.2 m, 15 Hz | statement | saturation; dipoles and quads can be designed with matched saturation | [protondriver2_2002/03_ch05_technical_systems p. 63] |
| 1.1 T (design value at 3 GeV) | J-PARC 3 GeV RCS | 0.4 to 3 GeV, 348.3 m, 25 Hz | built, 210 mm gap, 24 dipoles | inductance non-linearity must stay below 1 % because a resonant network cannot correct waveform distortion; iron field below 1.6 T | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428-431]; [jparc_tdr/12_ch10a_parameter_list p. 742]; [jparc_tdr/01_ch1_overview_and_contents p. 49] |
| 1.13 T (my arithmetic) | Eldred-Valishev 600 m RCS | 1 to 11 GeV, 600 m, 15 Hz | concept, $\rho$ = 35 m | limit set by beampipe eddy heating and ~1.4 T saturation | Note from [eldred_valishev_rcs p. 16-19] |
| about 1.2 T, with about 50 T/s | Wei review, "typical" RCS limits | general | rule, no derivation | time-varying effects: higher repetition rate increases current density and resistive loss (smaller skin depth) and core eddy losses | [wei_ring_design/01_p001-028 p. 21] |
| 1.32 T (page arithmetic) | Padidar optimized lattice $x_b$ | about 1 to 8 GeV, 637 m, rate not given | optimized lattice, 2.94 m dipoles | inside the 1.4 T constraint | [padidar_lattice_optimization p. 16] |
| 1.4 T | Padidar, constraint | about 1 to 8 GeV, 637 m | optimization bound $\rho \ge 21.2$ m | "comparable to Main Injector dipoles at 120 GeV" (a slow-cycling machine) | [padidar_lattice_optimization p. 4, 8] |
| ~1.4 T | Eldred-Valishev | 1 to 11 GeV, 600 m, 15 Hz | limit on integrated dipole field per length | "saturation of the ferrite dipole magnets (~1.4 T)" and beampipe eddy heating (wording as printed; the source page does not say whether "ferrite" means the iron yoke) | [eldred_valishev_rcs p. 11] |
| 1.4 T at 25 Hz | Wei, describing J-PARC 3 GeV RCS | 25 Hz | quoted | needs water-cooled stranded conductor at this field and rate (Sasaki 1987) | [wei_ring_design/01_p001-028 p. 20]. Conflict: the J-PARC TDR gives 1.1 T at 3 GeV [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428] |
| 1.4 T | master_prompt.txt requirement 2 | 0.8 to 8 GeV, 474.2 m, at least 20 Hz | project limit | | `master_prompt.txt` |
| 1.49 to 1.5 T | Proton Driver II | 0.6 to 8 GeV, 474.2 m, 15 Hz | design, 101.6 mm gap | "aggressive"; set by a simple MI/PD circumference ratio and a small circumference (space charge); above 1.5 T dipole/quad matching "quickly becomes harder"; design limits 1.5 T dipoles and 10 T/m quads "so that quads and dipoles track well during the ramp and avoid saturation and excessive power loss" | [protondriver2_2002/03_ch05_technical_systems p. 63-64]; [protondriver2_2002/01_ch01-03_layout_optics p. 19, 24, 27] |
| 1.5 T | Proton Driver II, upgrade chapter | | | "because the peak dipole field in the PD2 design is 1.5 Tesla, it would be difficult to increase the beam energy above 8 GeV"; 15 Hz hard to raise because of eddy-current losses in laminations and coils | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 142] |
| 1.5 T | Chou transition-free lattice | 2 to 8 GeV, 505.3 m, rate not given | lattice paper, 75 mm gap | none given | [chou_rcs p. 2] |
| up to 1.5 T at up to 50 Hz | Wei review, technology challenge | | frontier | laminated magnets with water-cooled stranded coils | [wei_ring_design/02_p026-050 p. 42] |
| 0.874 T | Nagaitsev-Lebedev | 2 to 8 GeV, 553.2 m, 10 Hz | design, 44 mm gap | no limit discussion; low field follows from 100 dipoles of 2.13 m | [nagaitsev_lebdev_rcs p. 28] |
| 1.9 T | J-PARC 50 GeV main ring | 3 to 50 GeV, 1567.5 m, 3.64 s cycle (slow) | built, 106 mm gap | magnet small to save cost and power and because circumference is limited; 0.65 mm high-permeability steel | [jparc_tdr/10_sec3.3_mr_components p. 523-524] |
| 1.72 T (1.37 T at 120 GeV) | Fermilab Main Injector ring dipoles IDA-IDD | 8.9 to 150 GeV/c, 3319.4 m, cycle 1.47 to 4.0 s (slow) | built, 344 curved dipoles, 50.8 mm gap | cost optimization (construction + 5 years operation); saturation narrows the $10^{-4}$ good field from $\pm$44 mm to $\pm$25 mm at 1.72 T; "the rapid cycle rate of the FMI dictates using conventional steel and copper magnets rather than superconducting magnets" | [main_injector_1994/04_ch3.1a_magnets p. 136, 138, 142, 146-149]; [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] |
| 1.89 T | Main Ring B2 dipoles reused in MI 150 GeV lines | ramped with the 150 GeV transfer cycle (slow) | built, 6.071 m, 50.8 mm gap, 8 turns per pole | Note (not in source): about 3 % below the ideal $\mu_0NI/g$ = 1.94 T | [main_injector_1994/06_ch3.1c_magnets p. 212] |
| 1.26 T / 1.07 T | MI extraction C-magnet / Lambertson | slow | built, 40.6 mm / 50.8 mm gap | for comparison | [main_injector_1994/06_ch3.1c_magnets p. 220, 223] |
| 1.11 to 1.74 T DC | J-PARC 3NBT transport dipoles | DC | 160 mm gap | DC, for comparison | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 502] |
| 1.35 T ramped, 1.64 T | J-PARC MR extraction septa SM3 | ramped with the MR (slow) | | for comparison | [jparc_tdr/13_ch10b_parameter_list p. 774-775] |

Summary of the reasons the sources give for a low peak field in a rapid-cycling dipole:

1. **Inductance linearity.** In a resonant network the magnet inductance sets the frequency and the waveform. If $L$ changes with current during the cycle (dynamic inductance), the waveform is distorted, and the supply cannot correct it easily. J-PARC limits the change of $L$ to 1 % over the excitation range [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429, 431]. Tang: "maximum field about 1 T to keep inductance linear during ramp"; saturation "makes the inductance vary during the ramp (dynamic inductance), deforming the waveform"; the remedy is to inject multiple harmonics from the supply to restore a sinusoid [tang_ring_design p. 19-20]. Eldred-Valishev: "field follows a sinusoid distorted by dynamic inductance; harmonics can keep it sinusoidal or shape it" [eldred_valishev_rcs p. 17].
2. **Dipole-quadrupole tracking.** Dipoles and quadrupoles saturate differently; on a common bus or on separately resonated networks this produces a ramp-dependent $\Delta(G/B)$ and a tune error $\Delta\nu = \xi\,\Delta(G/B)/(G/B)$ (Section 3). At 1.5 T Proton Driver II needed an active correction system for 2 % [protondriver2_2002/03_ch05_technical_systems p. 63, 72].
3. **Losses.** Core losses rise with peak field and frequency (Fig. 5.2.6 data in Section 8); conductor eddy loss rises as $\omega^2 B^2$ [protondriver2_2002/03_ch05_technical_systems p. 68]; Wei names smaller skin depth and core eddy losses as the reason for the 1.2 T / 50 T/s limits [wei_ring_design/01_p001-028 p. 21].
4. **Iron saturation.** J-PARC rule: iron field below 1.6 T [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429]. Nagaitsev-Lebedev dipole at 0.874 T already reaches about 1.4 to 1.6 T in the yoke beside the coil window (read from figure, approx.) [nagaitsev_lebdev_rcs p. 27].
5. **Stored energy and cost** scale with aperture and $B^2$; magnet size, fabrication cost, power consumption and power-supply cost are "directly proportional to stored magnetic energy" [protondriver2_2002/03_ch05_technical_systems p. 62]; chokes and capacitor banks scale with peak stored energy [booster_1973/01_p001-053 p. 20-21].

The reasons given for a high field: smaller circumference (lower space-charge tune shift and lower RF voltage per turn, $V\sin\phi_s \propto C$) [protondriver2_2002/03_ch05_technical_systems p. 63; tang_ring_design p. 6]; a simple circumference ratio to the downstream ring [protondriver2_2002/03_ch05_technical_systems p. 63]; space for straights in a fixed circumference.

Note (not in source): the gap matters. The J-PARC $L/L_0$ curve belongs to a 210 mm gap with $\pm$120 mm GFR; Proton Driver II reached 1.5 T with a 101.6 mm gap and 0.35 mm laminations at 15 Hz with a residual 2 % tracking error at full field. No reference shows a measured inductance or tracking curve at 1.2 to 1.4 T for a gap near 50 to 100 mm at 20 Hz. The only measured excitation and field-shape data near 1.4 T for a gap of about 50 mm are those of the slow-ramping Main Injector dipole (Section 3.5).

## 2. Rigidity, bending radius and total dipole length for 0.8 to 8 GeV

Note (not in source), all rows: $\rho = B\rho/B_{max}$ with $B\rho = 29.650$ T m; total dipole (magnetic) length $2\pi\rho$; injection field $B_{inj} = 4.881/\rho$; field ratio 6.075.

| $B_{max}$ (T) | $\rho$ (m) | total bend length (m) | fraction of 474.2 m | $B_{inj}$ at 0.8 GeV (T) | $B_{ac} = (B_{max}-B_{inj})/2$ (T) |
|---|---|---|---|---|---|
| 1.0 | 29.650 | 186.30 | 39.3 % | 0.1646 | 0.418 |
| 1.1 | 26.955 | 169.36 | 35.7 % | 0.1811 | 0.459 |
| 1.2 | 24.708 | 155.25 | 32.7 % | 0.1975 | 0.501 |
| 1.3 | 22.808 | 143.31 | 30.2 % | 0.2140 | 0.543 |
| 1.4 | 21.179 | 133.07 | 28.1 % | 0.2305 | 0.585 |
| 1.5 | 19.767 | 124.20 | 26.2 % | 0.2469 | 0.627 |

Reference points from the sources:
- Proton Driver II: $\rho$ = 19.77 m, 0.2 T injection at 600 MeV, 1.5 T at 8 GeV [protondriver2_2002/01_ch01-03_layout_optics p. 19]; dipole inventory 20 x 5.646 m + 10 x 1.188 m = 124.8 m [protondriver2_2002/03_ch05_technical_systems p. 76].
- Chou: 24 x 5.2 m = 124.8 m at 1.5 T [chou_rcs p. 2]; Note: $\rho$ = 19.863 m [chou_rcs p. 2, page note].
- Padidar: $\rho \ge 21.2$ m = 1.4 T at 8 GeV [padidar_lattice_optimization p. 4].
- Nagaitsev-Lebedev: 100 x 2.13216 m = 213.2 m at 0.874 T, $\rho$ = 33.9 m [nagaitsev_lebdev_rcs p. 5, 10, 28].
- Existing Booster (combined function): 96 magnets, effective dipole length 2.917 m (F), 2.916 m (D), $\rho$ = 41.211 m (F), 48.488 m (D) at 8 GeV [booster_1973/01_p001-053 p. 15]. Note (not in source): total effective bend length 280 m (59 % of the ring).

Note (not in source): dipole sagitta $s = L^2/(8\rho)$. At $\rho$ = 21.18 m: 5 cm for a 2.9 m dipole, 18 cm for a 5.5 m dipole. Proton Driver II and J-PARC MR curve the magnets (laminations stacked on the curvature) [protondriver2_2002/01_ch01-03_layout_optics p. 24; jparc_tdr/10_sec3.3_mr_components p. 524]; the Booster laminations are stacked on the mean radius of the beam path [booster_1973/01_p001-053 p. 22]; Nagaitsev-Lebedev curve the 1.7 cm sagitta chamber [nagaitsev_lebdev_rcs p. 10]. The Main Injector built new curved dipoles because straight Main Ring dipoles would lose about 16 mm of aperture to the sagitta (6.1 m at $\rho$ = 292.4 m); half cores are stacked against a side rail that sets the curvature, and the beam tube is forced to the trajectory by three G-10 supports [main_injector_1994/04_ch3.1a_magnets p. 138, 142; main_injector_1994/05_ch3.1b_magnets p. 179, 183]. Its rule: build curved magnets if the sagitta is a significant fraction of the good-field width [main_injector_1994/04_ch3.1a_magnets p. 138]. The MI 8 GeV line permanent magnets are straight with about 1 cm beam sagitta inside a 2.5 to 4 m magnet [main_injector_1994/06_ch3.1c_magnets p. 231, 236]. A curved dipole with parallel end faces is a rectangular bend whose vertical edge focusing must be in the lattice [protondriver2_2002/01_ch01-03_layout_optics p. 24].

## 3. Saturation, inductance linearity and dipole-quadrupole tracking

### 3.1 Inductance linearity (J-PARC RCS)

J-PARC design rules for its 25 Hz RCS magnets [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429]: (1) magnets excited at 25 Hz; (2) the dipole has a larger aperture than usual; (3) saturation must be small so that bending and quadrupole fields track closely. Magnets are grouped in resonant networks with DC-biased sine current; "because it is very difficult to correct the waveform distortion under resonance", the dimensions are chosen to keep the non-linearity between inductance and field below 1 %; the iron field is below 1.6 T. These two rules fix the cross sections.

POISSON results, $L/L_0$ normalized at injection (read from figure, approx.) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 430-431]:

| magnet | normalization | values |
|---|---|---|
| dipole, 210 mm gap | $L_0$ at 0.27 T | 1.000 from 0.1 to 0.8 T; 0.998 at 1.0 T; 0.994 at 1.1 T (3 GeV); 0.972 at 1.2 T; 0.925 at 1.3 T; 0.861 at 1.4 T |
| quadrupole, large aperture (close to the 410 mm D type) | $L_0$ at 0.77 T/m | 1.000 from 0.5 to 2.5 T/m; 0.999 at 3.0 to 3.1 (3 GeV); 0.994 at 3.5; 0.986 at 3.7; 0.959 at 4.0 T/m |
| quadrupole, small aperture (close to the 330 mm C type) | $L_0$ at 1.09 T/m | 0.999 to 1.001 from 0.5 to 4.5 T/m (3 GeV at about 4.4); 0.993 at 5.0; 0.990 at 5.1; 0.966 at 5.5 T/m |

Note (not in source): for the large-aperture quadrupole the 1 % point is near 3.6 to 3.7 T/m with a 205 mm pole radius, i.e. a pole-tip field near 0.75 T; for the 165 mm one the 1 % point is near 5.1 T/m, pole tip about 0.84 T. This matches the 0.84 T pole-tip limit of Proton Driver II (Section 5).

### 3.2 Tune error from tracking error

J-PARC writes the tracking requirement for $k = g/(B\rho)$ ($g$ the quad gradient, $B$ the dipole field, $\rho$ the bending radius) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 441]:

$$\Delta\nu = \frac{1}{4\pi}\oint \Delta k\,\beta\,ds \approx \frac{\Delta k}{k}\,\xi_{natural}$$

with $\xi_{natural}$ the natural chromaticity (J-PARC uses $-8.9$). Proton Driver II gives the same physics [protondriver2_2002/03_ch05_technical_systems p. 63]:

$$\Delta\nu = \xi_{uncorrected}\left[\frac{\Delta G}{G} - \frac{\Delta B}{B}\right] = \xi_{uncorrected}\,\frac{\Delta(G/B)}{G/B}$$

The relevant chromaticity is the uncorrected one: a quadrupole tracking error produces no closed-orbit error, so the chromaticity sextupoles have no effect. Tolerance demanded for the whole cycle: $\Delta\nu < 0.01$, from ISIS experience (tune control at this level needed to avoid resonances at extraction); possibly relaxable because space charge scales as $1/\gamma$ [protondriver2_2002/03_ch05_technical_systems p. 63].

Note (not in source): with $\xi \approx -10$ to $-25$ (J-PARC $-8.9$, Chou $-15$, Nagaitsev-Lebedev $-25$, Eldred-Valishev $-24.5$), $\Delta\nu < 0.01$ means $\Delta(G/B)/(G/B) < 4\times10^{-4}$ to $1\times10^{-3}$; Wei's "better than $10^{-3}$" [wei_ring_design/02_p026-050 p. 42] is the same order.

J-PARC statistical tracking tolerance (phase and amplitude errors of each quad family relative to the dipole flux density) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 441]:

$$\left(\frac{\Delta k}{k}\right)_{rms} = \sqrt{\frac{\alpha^2}{1-\alpha^2}\Delta\theta^2 + \frac{1}{(1-\alpha)^2}\left(\frac{\Delta g_{dc}}{g_{dc}}\right)^2 + \frac{\alpha^2}{(1-\alpha)^2}\left(\frac{\Delta g_{ac}}{g_{ac}}\right)^2}$$

$\alpha = I_{ac}/I_{dc}$ (0.61 at J-PARC), $\Delta\theta$ the phase deviation in rad, $g_{dc}$, $g_{ac}$ the DC and AC gradient components. Allowed phase error vs amplitude error (Fig. 3.2.1.2-6, read from figure, approx.) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 441]:

| $\Delta\nu$ budget | allowed $\Delta\theta$ at $\Delta g/g = 1\times10^{-4}$ | at $2\times10^{-4}$ | at $4\times10^{-4}$ | $\Delta g/g$ where $\Delta\theta \to 0$ |
|---|---|---|---|---|
| 0.01 | 1.3 mrad | 1.2 mrad (at 1.5e-4) | 0 | about $4\times10^{-4}$ |
| 0.02 | 3.1 mrad | 3.1 mrad | 2.7 mrad | about $8\times10^{-4}$ |
| 0.05 | 7.2 mrad | 7.2 mrad | 7.1 mrad | beyond $1\times10^{-3}$ (6.0 mrad there) |

Conclusion printed: amplitude and phase regulation must be implemented for close tracking [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 442].

Note (not in source): for 0.8 to 8 GeV, $\alpha = I_{ac}/I_{dc} = (6.075-1)/(6.075+1) = 0.717$ (if the current is proportional to momentum), larger than J-PARC's 0.61, so the weights of the phase term $\alpha^2/(1-\alpha^2) = 1.06$ and of the DC term $1/(1-\alpha)^2 = 12.5$ are larger than at J-PARC (0.59 and 6.6): tighter tolerances for the same $\Delta\nu$.

### 3.3 Systematic saturation tracking error

J-PARC (T. Adachi internal memo) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 442]:

$$\frac{\Delta k}{k} = \frac{1-\alpha\cos\omega t}{1+\dfrac{a_2}{B_{dc}} - \alpha\cos\omega t\left(1 - 3\dfrac{a_3}{a_1} + 2\dfrac{a_2}{a_1}\cos\omega t + 4\dfrac{a_3}{a_1}\cos^2\omega t\right)} - 1$$

with $a_1, a_2, a_3$ = 0.444, 0.0024, 0.0014 the normalized dipole field harmonic coefficients (harmonic content about 1 %), $\omega = 2\pi\cdot25$ Hz. Result: maximum about 1.3 % at injection ($\Delta\nu = 0.116$), which must be compensated. The source does not fully define $a_n$ (time harmonics of the field waveform is the likely meaning) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 442].

Proton Driver II, dipoles and quadrupoles on one bus (Fig. 5.2.9, read from figure, approx.) [protondriver2_2002/03_ch05_technical_systems p. 70, 72]:

| bus current (A) | $\Delta(G/B)/(G/B)$ |
|---|---|
| 0 to 400 | about 0 |
| 2200 to 2400 | +0.0045 |
| 3000 | +0.0035 |
| about 3950 | 0 |
| about 4350 | $-0.005$ |
| about 4650 | $-0.01$ |
| 5170 (8 GeV) | $-0.021$ |

"At 8 GeV the deviation is about 2 %, compensated by an independent active correction system", which can also compensate the energy dependence of the tune during acceleration [protondriver2_2002/03_ch05_technical_systems p. 63, 72]. The quad saturation limit: at 0.84 T pole tip the edges of the truncated hyperbolic profile reach about 1.5 T; backleg saturation is controlled by backleg width; in a four-fold symmetric quad saturation does not spoil field quality much because only $4n$ harmonics are allowed (first allowed is the 12-pole) [protondriver2_2002/03_ch05_technical_systems p. 70].

Main Injector Large Aperture Quadrupole (slow cycling, for scale): same bus as regular quads (bore 102.24 vs 83.48 mm, turns 6 vs 4, so $(102.24/83.48)^2 = 1.500$ = turn ratio); the LAQ saturates more in the pole; gradient loss at about 3600 A about 1.9 % vs 0.8 % for the regular quad, a difference of about 1 % to be compensated by an additional correction coil (read from figure, approx.) [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 190-192]:

| current (A) | regular MI quad $\Delta G/G$ | LAQ $\Delta G/G$ |
|---|---|---|
| 1000 | 0 | $-0.003$ |
| 1500 | 0 | $-0.0048$ |
| 2000 | $-0.0008$ | $-0.0063$ |
| 2600 | $-0.002$ | $-0.0095$ |
| 3150 | $-0.0035$ | $-0.0115$ |
| about 3600 | $-0.0077$ | $-0.0187$ |

Nagaitsev-Lebedev trim budget (10 Hz, 0.874 T, all dipoles and quads in series) [nagaitsev_lebdev_rcs p. 5]: trims sized from (1) quad fabrication accuracy about $2\times10^{-3}$, (2) different magnetization of dipole and quad cores vs current $\le 5\times10^{-4}$, (3) different eddy-current field corrections in dipoles and quads $5\times10^{-4}$, (4) tune range. F and D trim families $\pm$1 % of quad strength ($\int G\,dL$ = 0.11 T, tune range $\pm$0.25); optics-correction trims twice that; quad integrated strength correctable by $\pm$2.6 % ($\pm$0.3 T) by shunt supply, trim winding or trim quads [nagaitsev_lebdev_rcs p. 5, 26].

Tang: quadrupole errors from uncorrected saturation are corrected with a few sets of trim quadrupoles, which also move the working point during the ramp (ISIS practice, space reserved at CSNS, planned at J-PARC); "synchronization errors (saturation during ramp not compensated with resonant supplies)" are listed as an error source [tang_ring_design p. 10]. Wei: "different saturation levels cause tracking errors between magnet types"; leading RCS imperfections are ramping eddy currents and saturation [wei_ring_design/01_p001-028 p. 21]. Wei lists dipole-quadrupole tracking errors during ramping among the causes of uncontrolled loss, and "moderate main-magnet field to avoid saturation" among the remedies [wei_ring_design/01_p001-028 p. 5].

### 3.4 Separated vs combined function

Wei: separate dipole and quadrupole magnets are preferred over combined-function magnets to allow independent orbit steering and focusing adjustment; multifamily quadrupole supplies for tune adjustment [wei_ring_design/01_p001-028 p. 5]. Proton Driver II: combined-function magnets (as in the Booster) save space and get tracking from low field; Proton Driver II uses separated function at 1.5 T with dipoles and quads on one bus [protondriver2_2002/03_ch05_technical_systems p. 62-63]. Nagaitsev-Lebedev: F and D quads of equal strength in series with the dipoles, trim coils on every quad [nagaitsev_lebdev_rcs p. 4]. J-PARC: one network for the dipoles and one for each of seven quad families [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 436]. Main Injector: dipoles on one bus, quadrupoles on separate F and D buses; quads of three lengths share one lamination so their saturation tracks, and integrated strengths are matched at the most sensitive current (2900 A, about 15.7 T/m, the 120 GeV/c slow-extraction point) because exact matching holds at one current only [main_injector_1994/05_ch3.1b_magnets p. 185, 188]. Two dipole lengths (6.096 and 4.064 m) on one bus must keep a 3:2 integrated-strength ratio through the cycle; body and end saturate differently, so the end shape was redesigned (Section 4.4) [main_injector_1994/04_ch3.1a_magnets p. 159-160].

### 3.5 Measured saturation of a conventional dipole and quadrupole near 1.4 T (Main Injector, slow ramp)

The MI ring magnets are the only magnets in the references with measured excitation, field shape and multipoles as a function of current from injection to well above 1.4 T. They ramp in seconds (Section 9.2), so the data describe static (DC-like) saturation of low-carbon steel with 1.52 mm laminations. They do not include the dynamic effects of a 20 Hz ramp (lamination and chamber eddy currents, Sections 8.6 and 8.7), and the steel is not the Si-Fe of the RCS designs (Section 8.1).

**Dipole excitation** (IDA-IDD: 50.8 mm gap, 4 turns per pole, tapered pole) [main_injector_1994/04_ch3.1a_magnets p. 142, 156]:

| current (A) | operating point | field (T) | field per ampere (T/A) | ratio to ideal $\mu_0 (8) I/g$ |
|---|---|---|---|---|
| 500 | injection, 8.9 GeV/c | 0.10 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] | | |
| 1500 | measurement current for transition ($\gamma_t$ = 21.8) | Note (not in source): transition at $p$ = 20.4 GeV/c is 0.23 T | | |
| 7000 | 120 GeV | 1.36766 (mean body field, IDB003) | $1.95\times10^{-4}$ | 0.987 |
| 9375 | 150 GeV, peak | 1.72 | $1.83\times10^{-4}$ | 0.927 |

Note (not in source): ideal field per ampere $\mu_0 \cdot 8/0.0508$ m = $1.979\times10^{-4}$ T/A; the ratios are my arithmetic. Between 1.37 and 1.72 T the dipole loses about 6 % of its transfer function. By the same check the reused Main Ring B2 dipole (50.8 mm gap, 8 turns per pole) is 3 % below ideal at 1.89 T and 4900 A [main_injector_1994/06_ch3.1c_magnets p. 212, page note]; the C-magnet (40.6 mm gap, 12 turns) gives 1.26 T vs 1.30 T ideal at 3500 A [main_injector_1994/06_ch3.1c_magnets p. 223, page note]. The steel: LTV low-carbon steel, coercivity < 1.0 Oe (measured loop: $H_c$ = 0.877 Oe, remanence $B_r$ = 0.669 T, 1.42 T at 14 Oe, $\mu$ = 1014 at 14 Oe), permeability 176 to 181 G/Oe at 100 Oe (specification) [main_injector_1994/05_ch3.1b_magnets p. 176-177]. Lamination packing factor 0.9860 $\pm$ 0.0008 at 700 kG/m$^2$ (100 psi) stacking pressure; "at high excitation the packing factor affects the saturation field and the slope of the excitation curve" [main_injector_1994/05_ch3.1b_magnets p. 182].

**Good-field region vs excitation** (Table 3.1-5, half-width in mm of the $10^{-4}$ region of the integrated field; "with sextupole" = as measured, "sextupole subtracted" = after removing the sextupole that the chromaticity sextupoles correct; beam requirements for normalized 95 % emittance 20 or 40 $\pi$ mm mrad and 0.2 or 0.4 eVs) [main_injector_1994/04_ch3.1a_magnets p. 146, 149]:

| energy (field) | with sextupole | sextupole subtracted | required, 20 $\pi$, 0.2 eVs | required, 40 $\pi$, 0.4 eVs |
|---|---|---|---|---|
| injection 8.9 GeV/c (0.10 T) | (almost no sextupole) | $\pm$44 | $\pm$12 | $\pm$17 |
| transition (0.23 T, my arithmetic) | (almost no DC sextupole; eddy sextupole dominates) | $\pm$43 | $\pm$14 | $\pm$19 |
| 120 GeV (1.37 T) | $\pm$19 | $\pm$37 | $\pm$16 | $\pm$16 |
| 150 GeV (1.72 T) | $\pm$6 (text: about $\pm$8) | $\pm$25 | $\pm$3 | $\pm$4 |

Text: at injection and transition the field shape is set by the lamination shape; at 120 GeV "saturation begins at the pole edges"; the sextupole correctors' strength is dominated by chromaticity control at full energy [main_injector_1994/04_ch3.1a_magnets p. 146, 149]. Note (not in source): at low field the $10^{-4}$ full width (88 mm) is 1.73 times the 50.8 mm gap; at 1.37 T (sextupole subtracted) 1.46 times; at 1.72 T 0.98 times.

Flat-coil field shape $(B-B_0)/B_0$ vs $x$ (Fig. 3.1-4, read from figure, approx.) [main_injector_1994/04_ch3.1a_magnets p. 148]: at 500 and 1500 A flat within $+0.6/-0.2\times10^{-4}$ over $\pm$40 mm, falling to about $-4\times10^{-4}$ at $-46$ mm; at 7000 A a parabolic (sextupole) roll-off, $-1\times10^{-4}$ at $\pm$15 mm, $-5\times10^{-4}$ at $\pm$38 mm, $-1\times10^{-3}$ at $\pm$44 mm; at 9500 A $-1\times10^{-4}$ at $\pm$8 mm, $-5\times10^{-4}$ at $\pm$20 mm, $-1\times10^{-3}$ at $\pm$27 mm. After subtracting quadrupole and sextupole: 7000 A flat within $10^{-4}$ to $\pm$36 mm; 9500 A to $\pm$25 mm. POISSON/PE2D calculations agreed "quite good" with the measured injection shape [main_injector_1994/04_ch3.1a_magnets p. 150-151].

Body sextupole vs current, magnet IDB003 (units of $10^{-4}$ at 25.4 mm, read from figure, approx.) [main_injector_1994/04_ch3.1a_magnets p. 154-155]:

| current (A) | 500 to 5000 | 6000 | 7000 | 8000 | 9000 | 9500 |
|---|---|---|---|---|---|---|
| approx. field (T), Note (not in source) from the transfer function | 0.1 to 0.98 | 1.17 | 1.37 | about 1.5 | about 1.66 | about 1.74 |
| normal sextupole $b_2$ | $-0.5$ | $-1.0$ | $-2.1$ | $-5.2$ | $-8.8$ | $-10.8$ |

Other harmonics (quadrupole, octupole, decapole, all skew terms) stay within $-0.3$ to $+0.6$ units up to 7000 A and spread to about $\pm$1 unit at 9000 to 9500 A. Spread over the ten R&D dipoles: sextupole $-0.8$ to $-0.1$ at 500 A, $-2.3$ to $-1.8$ at 7000 A, $-10.9$ to $-10.1$ at 9500 A, i.e. the saturation sextupole is systematic and correctable with the chromaticity sextupoles [main_injector_1994/04_ch3.1a_magnets p. 155]. Multipoles used in MI tracking: dipole $b_2$ = $-0.40$ (8.9 GeV) and $-2.04$ (120 GeV), $\sigma$ 0.15 to 0.18 units [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 44-45].

Note (not in source): a sextupole of $-2.1$ units at 25.4 mm is $\Delta B/B = -2.1\times10^{-4}(x/25.4\,\mathrm{mm})^2$; at the edge of a $\pm$40 mm aperture it is $-5\times10^{-4}$, the field-quality target of the RCS designs (Section 11). So an MI-type H-dipole at 1.37 T just meets $\pm5\times10^{-4}$ over $\pm$40 mm without correction; at 1.72 T it would not.

End saturation: the effective length of each end shrinks with current (lead end 4.15 mm beyond the physical length at 3000 A, 3.2 mm at 9500 A; other end 2.37 to 1.57 mm; read from figure, approx.); at 8.9 GeV the magnetic length is 0.3 mm longer than at 120 GeV, which acts as a systematic dipole kick corrected by the excitation [main_injector_1994/04_ch3.1a_magnets p. 162; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 26]. Note (not in source, from the source page): the end contribution changes by about 1.7 mm between 3000 and 9500 A, i.e. $2.8\times10^{-4}$ of a 6.1 m and $4.2\times10^{-4}$ of a 4.1 m dipole; two dipole lengths on one bus therefore see a ratio change of order $10^{-4}$.

**Quadrupole excitation** (IQC/IQD/BQB, pole radius 41.74 mm, 4 turns per pole) [main_injector_1994/05_ch3.1b_magnets p. 187-193]: 19.6 T/m at 3630 A, 15.7 T/m at 2900 A (both $5.40\times10^{-3}$ T/m/A). "Saturation begins above 3000 A." IQC010 transfer function (integrated gradient per ampere, read from figure, approx.): $1.482\times10^{-2}$ T/A at 200 A, 1.458 at 1000 A, 1.450 at 2000 A, 1.444 at 3000 A, 1.417 at 4000 A ($\times10^{-2}$), a 1.8 % drop between 3000 and 4000 A. Harmonics of IQC010 (fractions at an unprinted reference radius): normal octupole 4.75 to 5.4 $\times10^{-4}$, 12-pole $-1.4$ to $-1.9\times10^{-4}$; skew sextupole falls from $+1.1\times10^{-4}$ at 420 A to $-2.7\times10^{-4}$ at 4000 A. The regular-quad and LAQ gradient loss vs current is in Section 3.3. Note (not in source): pole-tip field 0.82 T at 19.6 T/m, 0.68 T at the onset of saturation (3000 A, about 16.2 T/m); ideal $G = 2\mu_0NI/r^2$ = 20.95 T/m at 3630 A, so the magnet is at 94 % of ideal at peak. The text quotes 15.7 T/m at 2900 A while the IQC010 curve implies about 16.5 T/m (source page note); unexplained.

What carries over to a 20 Hz ring: the static B-H behaviour (onset of pole-edge saturation near 1.4 T in a 50 mm gap H-dipole; quad pole-tip fields up to about 0.7 T without saturation), the method (tapered poles, end tailoring so the end sextupole never forces a sign change of the chromaticity correctors, systematic saturation sextupole absorbed by the chromaticity sextupoles) and the tolerances (Section 11). What does not: the steel and lamination thickness (Section 8.7), the conductor (Section 8.3), the stainless beam pipe (Section 8.6) and the power system (Section 12). Note (not in source): Si-Fe steel, used in all RCS designs, has "lower permeability at high field and lower saturation magnetization" than low-carbon steel [protondriver2_2002/03_ch05_technical_systems p. 67], so an RCS dipole made of it would saturate earlier than the MI dipole at the same gap; the references give no measured excitation curve of an Si-Fe dipole to compare.

## 4. Dipole design: gap, good-field region, pole width, ends, cross section

### 4.1 Gap and good-field region

- The aperture is a main cost driver; it depends on space charge, the vacuum pipe type and margin for loss control [protondriver2_2002/03_ch05_technical_systems p. 62]. Proton Driver II reduced the good-field aperture from 127 x 228.6 mm (PD1, 16 GeV) to 101.6 x 152.4 mm (4 x 6 in), giving smaller magnets, lower stored energy and lower operating cost [protondriver2_2002/03_ch05_technical_systems p. 62]. Nagaitsev-Lebedev go to a 40 mm diameter GFR in a 44 mm gap with a thin stainless chamber [nagaitsev_lebdev_rcs p. 26, 28].
- Proton Driver II aperture rule [protondriver2_2002/01_ch01-03_layout_optics p. 18]: half-aperture $A = \sqrt{3\varepsilon_N\beta_{max}/(\beta\gamma)} + D_{max}\,\Delta p/p + $ c.o.d. (10 mm "generously"), the factor 3 for halo; this gives 4 x 6 in. Beam-size and aperture formulas belong to `space_charge_apertures_and_beam_parameters.md`.
- Eldred-Valishev: magnet size scales with aperture squared (transverse, return flux) or cubed (longitudinal, same integrated field), so minimize beta especially in high-field magnets [eldred_valishev_rcs p. 15].
- Existing Booster: full gap at magnet centre 1.64 in (41.7 mm) in F and 2.25 in (57.2 mm) in D; horizontal good field 4.3 in (F), 3.0 in (D); no vacuum chamber, magnets canned [booster_1973/01_p001-053 p. 12, 21; booster_rookie_book/01_p001-046 p. 17]. PIP-II gives F half-gap 2.1 cm, D half-gap 2.9 cm, D pole tips $\pm$28.6 mm [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55, 69].
- J-PARC RCS: 210 mm gap, ceramic duct elliptical inside 187 x 240 mm (11.5 mm per side vertically for wall and copper strips) [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479-480].
- Main Injector (slow): 50.8 mm gap; good-field specification "integrated field uniform to $1\times10^{-4}$ over the region occupied by the beam", with deviations predominantly sextupole so that the chromaticity sextupoles absorb them; the beam is sized for 40 $\pi$ mm mrad (95 % normalized) and 0.4 eVs, twice the expected emittances in both planes; at injection the beam occupies $\pm$17 mm and the field is good to $\pm$44 mm, the margin being used for injection steering (table in Section 3.5) [main_injector_1994/04_ch3.1a_magnets p. 146, 149]. The stainless elliptical beam tube is about 123 x 53 mm outside (4.835 x 2.105 in), 16 gauge (about 1.5 mm) wall, captured by the pole tips; chamber details in `vacuum_chambers_and_component_spacing.md` [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 251, 260]. MI 8 GeV line permanent magnets: 2.0 in (50.8 mm) between pole tips, good field $\pm$25 mm at $10^{-3}$ (tested) and $\pm$44 mm at $2\times10^{-3}$ (typical), beam pipe 46 x 99 mm inside [main_injector_1994/06_ch3.1c_magnets p. 230-231].

### 4.2 Pole width, overhang and shims

Proton Driver II, using Halbach's analysis [protondriver2_2002/03_ch05_technical_systems p. 65-67]. With $x$ measured from the pole edge, full gap $g$, $z = x + jy$:

$$H_y + jH_x = \sum_{n=-\infty}^{\infty}C_n\exp\frac{n\pi z}{g}$$

Finite field requires $C_n = 0$ for $n > 0$; $C_0 = H_{y0}$ is the field deep inside. With pole overhang $d$ (distance from the edge of the good-field region to the pole edge) and only $n = -1$:

$$\frac{\Delta B}{B} \simeq h_1\exp\frac{-\pi d}{g}$$

A good shim cancels the first harmonic so the second dominates. Halbach's empirical two-parameter relation:

$$\frac{\Delta B}{B} \simeq \lambda_1\exp\frac{-\lambda_2 d}{g}$$

with $\lambda_1, \lambda_2$ weakly geometry dependent. Required overhang grows in proportion to the gap, so any increase of vertical aperture (for example a thick ceramic pipe) increases the overall horizontal size proportionally. Proton Driver II dipole: $d/w \simeq 0.6$ (the source writes $w$; Fig. 5.2.4 uses $d/g$), and the achieved homogeneity agrees with Halbach's formula.

Fig. 5.2.4, required overhang (read from figure, approx.) [protondriver2_2002/03_ch05_technical_systems p. 67]:

| $d/g$ | unshimmed pole $\Delta B/B$ | shimmed pole $\Delta B/B$ |
|---|---|---|
| 0 | 0.08 | 0.17 |
| 0.2 | | 0.01 |
| 0.4 | 0.01 | $6\times10^{-4}$ |
| 0.8 | $10^{-3}$ | $2\times10^{-6}$ |
| 1.0 | | $10^{-7}$ |
| 1.2 | $10^{-4}$ | $7\times10^{-9}$ |
| 1.5 | $2\times10^{-5}$ | $10^{-10}$ |

Note (not in source, from the source page): fits give $\lambda_1 \approx 0.08$, $\lambda_2 \approx 5.5$ (unshimmed) and $\lambda_1 \approx 0.17$, $\lambda_2 \approx 14$ (shimmed). For $5\times10^{-4}$ a shimmed pole needs $d/g \approx 0.4$, an unshimmed one $d/g \approx 0.9$.

Other pole design measures:
- Proton Driver II: profiled pole edges and circular holes (12 mm) in the pole centre keep homogeneity at high excitation [protondriver2_2002/03_ch05_technical_systems p. 63, 65].
- J-PARC MR: pole contour from side shim to side slope gives a large GFR and avoids partial saturation in the pole [jparc_tdr/10_sec3.3_mr_components p. 524].
- Nagaitsev-Lebedev: pole-tip shimming, minimized pole width and peak field optimize homogeneity [nagaitsev_lebdev_rcs p. 26].
- Wei: shimmed pole tips in dipoles and quads compensate fringe fields; moderate main field to avoid saturation [wei_ring_design/01_p001-028 p. 5].
- Main Injector: pole tapered "to control saturation in the lamination while minimizing pole face size"; low-coercivity steel (< 1 Oe) for low remanent field; laminations punched in two steps (rough, then fine) to relieve stress; lamination orientation reversed every 75 mm to cancel left-right (quadrupole) die asymmetry; pole-tip gap of 295,000 laminations within $-15$ to $+43$ µm of nominal [main_injector_1994/04_ch3.1a_magnets p. 149; main_injector_1994/05_ch3.1b_magnets p. 179, 181]. "In a steel and copper magnet the field is set by the steel": moving the whole coil 0.75 mm horizontally or one conductor 5 mm vertically gives trivial field changes, so coil positioning is a mechanical tolerance only [main_injector_1994/04_ch3.1a_magnets p. 158]. Quadrupole octupole is tuned by milling the lamination back leg (0.25 mm on one half core gives about +5 units; octupole and gradient change roughly linearly) [main_injector_1994/05_ch3.1b_magnets p. 187-188, 196].
- Existing Booster: a sextupole term in the pole shape and end laminations shaped (90 per end) to give the required gradient length across the aperture and reduce chromaticity [booster_1973/01_p001-053 p. 11-12, 22; booster_rookie_book/01_p001-046 p. 20].

Computed field quality (read from figure, approx.):
- J-PARC RCS dipole, POISSON: within $\pm5\times10^{-4}$ to $x$ = 12 cm (peak about +4e-4 at 9 cm, $-5$e-4 at 12 cm, $-9.5$e-4 at 12.5 cm) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 430].
- Proton Driver II dipole, OPERA-2d transient at maximum excitation: +1.45e-4 at 37 mm, 0 at 58 mm, $-3.5$e-4 at 70 mm, $-6.6$e-4 at 76 mm (the GFR edge); minimum excitation monotonic to $-5.5$e-4 at 76 mm; slightly above $\pm5\times10^{-4}$ at the GFR edge [protondriver2_2002/03_ch05_technical_systems p. 68].
- J-PARC MR dipole: $\pm$0.05 % over $\pm$60 mm at 3 GeV, half-aperture only about 30 mm at 50 GeV (1.9 T) [jparc_tdr/10_sec3.3_mr_components p. 525]. Note (not in source): the useful width halves between 0.14 T and 1.9 T in this window-frame magnet.

### 4.3 Excitation and stored energy

Note (not in source): ideal-iron formulas used by the source pages for checks: dipole $B = \mu_0 N_{tot} I/g$ ($N_{tot}$ turns around the gap, both poles); quadrupole $G = 2\mu_0 N I/r^2$ ($N$ turns per pole). Checks against the sources:
- J-PARC RCS dipole: $4\pi\times10^{-7}\times72\times2565/0.210 = 1.105$ T at maximum current, matching 1.1 T [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 434, page note].
- J-PARC MR dipole: 90457 AT per pole for 1.9 T; ideal formula gives 2.14 T, so about 11 % of the ampere-turns go to the iron at 1.9 T [jparc_tdr/10_sec3.3_mr_components p. 527, page note].
- Proton Driver II dipole: $2\times24\times2585 = 124$ kA-turns vs $Bg/\mu_0 = 121$ kA-turns at 1.5 T [protondriver2_2002/03_ch05_technical_systems p. 65, page note].
- Booster: F $\mu_0\times24541/0.04166$ = 0.740 T vs measured 0.7259 T; D 0.630 vs 0.6152 T [booster_1973/01_p001-053 p. 43, page note].
- Main Injector dipole: $\mu_0\times8\times9375/0.0508$ = 1.855 T vs 1.72 T (92.7 %); at 7000 A 1.385 vs 1.368 T (98.7 %); MR B2 1.94 vs 1.89 T; Lambertson $\mu_0\times24\times1806/0.0508$ = 1.072 T, exactly the listed value [main_injector_1994/04_ch3.1a_magnets p. 142, 156; main_injector_1994/06_ch3.1c_magnets p. 212, 220, page notes].

Note (not in source): magnetic stored energy $W \approx \frac{B^2}{2\mu_0}\,g\,(w+g)\,L$, with $w$ the pole width and $L$ the length, against the source values:

| magnet | $B$ (T) | $g$ (m) | $w$ (m) | $L$ (m) | estimate (kJ) | source value (kJ) |
|---|---|---|---|---|---|---|
| Booster F | 0.726 | 0.0417 | 0.165 | 2.92 | 5.3 | 5.34 ($\frac12LI^2$) [booster_1973/01_p001-053 p. 43] |
| Proton Driver II B1 | 1.5 | 0.1016 | 0.380 | 5.72 | 250 | 241 to 253 from $\frac12LI^2$ with 18 or 18.9 mH; table prints 63 [protondriver2_2002/03_ch05_technical_systems p. 64, 76] |
| J-PARC RCS | 1.1 | 0.210 | 0.540 (between coils) | 2.77 | 210 | 207 from $\frac12\times63\,\mathrm{mH}\times2565^2$ [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 434] |
| Nagaitsev-Lebedev | 0.874 | 0.044 | about 0.10 (read from figure) | 2.13 | 4.1 | 5.47 [nagaitsev_lebdev_rcs p. 28] |

So, for a 1.4 T ring with a 100 mm gap and 380 mm pole: about 38 kJ per metre of dipole, about 5 MJ for 133 m (estimate).

Note (not in source): Main Injector 6 m dipole, $\frac12LI^2 = \frac12\times2.0\,\mathrm{mH}\times9375^2$ = 88 kJ at 1.72 T, 14.4 kJ/m (4 m: 57 kJ) [main_injector_1994/04_ch3.1a_magnets p. 142, page note]. The pole width is not printed; inverting the estimate gives $w + g \approx 0.24$ m, i.e. a pole about 0.19 m wide for the 50.8 mm gap. Scaled as $B^2$ to 1.4 T at the same geometry: about 9.5 kJ/m, about 1.3 MJ for 133 m. A 50 mm gap stores about a quarter of the energy per metre of the 100 mm Proton Driver II gap; the gap is the dominant lever on stored energy, resonant-network voltage and cost (Section 10). The MI dipole bus total is about 29 MJ at 9375 A ($\frac12\times0.67$ H $\times9375^2$) [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 278, page note].

### 4.4 Ends and end plates

- J-PARC MR R&D dipole: Rogowski end $z/d = 1 + \frac{2}{\pi}\exp(\pi x/2d)$ and constant-B end $z/d = \cosh(x/d)$ ($d$ half-gap); end-field effective length beyond the core 45.9 to 43.2 mm (Rogowski, 355 to 5000 A) and 56.6 to 51.7 mm (constant-B) for a 106 mm gap; Rogowski varies less with excitation; the production magnet uses a right-angle end because the Rogowski end moved 2.2 mm under magnetic force; effective length 5940 to 6012 mm for a 5.85 m magnet, radial variation 0.07 % [jparc_tdr/10_sec3.3_mr_components p. 525-528]. Side plates changed from carbon to stainless steel to reduce eddy currents [jparc_tdr/10_sec3.3_mr_components p. 528].
- J-PARC RCS: core edge shaped so that the field normal to the end plate is small; slits in the 30 mm SUS316 end plates (Section 8.5) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 431-432, 443-446]. Note (not in source, from the source page): $\rho\theta$ from the J-PARC transfer-matrix tuning gives a magnetic length about 3.04 m against the 2.77 m core, about 0.13 m of fringe field per end for a 210 mm gap.
- Booster: measured effective lengths 2.916 to 2.942 m vs 10 ft (3.048 m) physical and 2.8896 m in the 1970 model [booster_1973/01_p001-053 p. 15].
- Proton Driver II long dipole: coil overall 6325 mm, straight part 5720 mm [protondriver2_2002/03_ch05_technical_systems p. 65]. Coil-end overhang and spacing: see `vacuum_chambers_and_component_spacing.md`.
- Wei, fringe-field kick: $\Delta x'_{fr}/\Delta x'_0 \approx (\epsilon_\perp/L)\sqrt{(1+0.75\beta'^2)/8}$; SNS 0.5 m quad end gives about $5\times10^{-4}$ octupole-like kick at 240$\pi$ µm [wei_ring_design/01_p001-028 p. 21-22].
- J-PARC RCS: for large-aperture magnets, transfer matrix with edge kicks from tracking through 3D field maps, $M_{tot} = M_{drift,2}M_{kick,3}M_{mag}M_{kick,2}M_{mag}M_{kick,1}M_{drift,1}$; $K = 0.2997925\,g/p$ ($g$ in T/m, $p$ in GeV/c) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 446-449].
- Main Injector dipole ends [main_injector_1994/04_ch3.1a_magnets p. 159-164; main_injector_1994/05_ch3.1b_magnets p. 179]: end pack of 51 laminations trimmed to the end profile plus untrimmed laminations to 0.15 m, epoxy bonded. The first end design made the 6 m / 4 m strength ratio drift with current (body and end saturate differently), using too much trim-dipole range; the adopted end approximates a Rogowski profile in the central region (finalized January 1993). The transverse profile of the end packs is tailored so that the total sextupole never needs a sign change of the chromaticity sextupole supplies. End effective length vs current in Section 3.5. Coil-end connections form current loops (half the magnet current at the lead end, full current where non-lead ends of adjacent magnets meet) whose solenoidal field couples the planes; correction needs 1 % of the skew-quad strength. Adjacent magnets: centres 0.355 m apart at the non-lead ends (about 30 mm between magnet ends on the half-cell drawing); a dummy half core placed there changed the integral of a 6 m dipole by $-6.85\times10^{-4}$ T m out of 10.76 T m at 9500 A, about 0.6 units, "small and uniform".
- Main Injector quadrupoles: integrated strength = body term proportional to stacked lamination length + end term; each end adds 28 mm of effective length beyond the last lamination (84 in quad: 2.0574 m of laminations, 2.1136 m effective, 2.1336 m physical) [main_injector_1994/05_ch3.1b_magnets p. 188]. MI permanent magnets: flux clamp / end plate keeps the end field below 5 G at 2.5 cm past the magnet end [main_injector_1994/06_ch3.1c_magnets p. 231].
- Magnetic interference between close large-aperture magnets changes transfer functions and multipoles; minimum iron-to-iron distance usually equal to the pole-opening diameter [wei_ring_design/01_p001-028 p. 22]; also noted by Tang [tang_ring_design p. 8, 21].

### 4.5 Table of dipoles: geometry and field

All magnets in the references. "Length" is the magnetic (effective) length unless marked core or physical. Rows ordered by repetition rate.

| machine (status) | energy, circumference, rep. rate | number | $B_{max}$ / $B_{inj}$ (T) | length (m) | full gap (mm) | GFR and quality | $\rho$ (m) | cross section W x H (mm) | weight | origin |
|---|---|---|---|---|---|---|---|---|---|---|
| J-PARC RCS (built) | 0.4 to 3 GeV, 348.3 m, 25 Hz | 24 (+1 monitor) | 1.1 / 0.27 | core 2.77 (Ch. 10 table: 3.000); magnetic about 3.04 (my estimate) | 210 | 240 mm horizontal ($\pm$120), $\pm5\times10^{-4}$ | 12.578 printed; 11.5985 used in matrix section and consistent with the fields | 1530 x 1240, H-type | 38 t | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428-434, 448]; [jparc_tdr/12_ch10a_parameter_list p. 742] |
| Existing Fermilab Booster F / D (built 1970, combined function) | 0.2 GeV (1973; now 0.4, PIP-II 0.8) to 8 GeV, 474.2 m, 15 Hz (PIP-II 20 Hz) | 48 F + 48 D | 0.7259 / 0.6152 at 8 GeV (F / D); injection 0.0488 (Table A-1); extraction "6.7 kG" | effective 2.917 / 2.916; physical 10 ft (3.048) | 41.7 (F), 57.2 (D) at centre; wedge gap | horizontal 4.3 in (F), 3.0 in (D); gradient within about $\pm$1 % over about $\pm$1.7 in (read from figure) | 41.211 (F), 48.488 (D) at 8 GeV | 457 x 330 (18 x 13 in) | about 5 t | [booster_1973/01_p001-053 p. 7, 12, 15, 18, 22]; [booster_rookie_book/01_p001-046 p. 17, 20] |
| Proton Driver II long B1 (design) | 0.6 to 8 GeV, 474.2 m, 15 Hz | 20 | 1.5 / 0.2 (Eq. 5.2.3: 0.2057) | 5.646 (Table 5.3.1); 5.72 (Table 5.2.1, = coil straight part); coil overall 6.325 | 101.6 | 101.6 x 152.4 mm (V x H), $\pm5\times10^{-4}$; physical aperture 101.6 x 273.1 | 19.77 | 1270 x 830, H-type, pole 380 wide | core 37,000 kg (printed "37.000") | [protondriver2_2002/03_ch05_technical_systems p. 64-65, 76]; [protondriver2_2002/01_ch01-03_layout_optics p. 19] |
| Proton Driver II short B2 (design) | as above | 10 | 1.5 / 0.2 | 1.188 (Table 5.3.1); "about 1 m (1.06 m)" in R&D text | 101.6 | as B1 | 19.77 | as B1 | not given | [protondriver2_2002/03_ch05_technical_systems p. 74, 76] |
| Chou (lattice paper) | 2 to 8 GeV, 505.3 m, rate not given | 24 | 1.5 at 8 GeV | 5.2 | 75 | not given | 19.863 (page arithmetic) | not given | not given | [chou_rcs p. 2] |
| Eldred-Valishev (concept) | 1 to 11 GeV, 600 m, 15 Hz | 8 superperiods, dipoles about 1.8 m (read from figure) | about 1.13 / 0.16 (page arithmetic) | about 1.8 | not given; beam pipe 5 cm diameter in arcs, 7.6 cm in straights | not given | 35 | not given | not given | [eldred_valishev_rcs p. 16, 18, 19] |
| Nagaitsev-Lebedev (design) | 2 to 8 GeV, 553.2 m, 10 Hz | 100 | 0.87375 / 0.2184 printed (0.274 consistent with 2 GeV) | 2.13216 effective | 44 | 40 mm diameter, 0.02 % | 33.9 | about 440 x 340 yoke (read from figure) | not given | [nagaitsev_lebdev_rcs p. 5, 10, 27-28] |
| Padidar optimized lattice $x_b$ | about 1 to 8 GeV, 637.05 m, rate not given | 48 | about 1.32 (page arithmetic); constraint $\le$ 1.4 | 2.94; bound $\le$ 5 | not given | not given | $\ge$ 21.2 | not given | not given | [padidar_lattice_optimization p. 4, 7, 16] |
| Proton Driver I (study cited in PD2 and N-L) | 0.4 to 16 GeV, 711.3 m, 15 Hz | not given here | not given here | | GFR 127 x 228.6 mm (5 x 9 in) | | | | | [protondriver2_2002/03_ch05_technical_systems p. 62]; [nagaitsev_lebdev_rcs p. 26]; [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 10] |
| J-PARC MR BM1625 (built, slow) | 3 to 50 GeV, 1567.5 m, 3.64 s cycle | 96 | 1.9 / 0.143 | 5.85 (arc length), curved, sagitta 4.8 cm | 106 | 120 mm horizontal, $\le\pm5\times10^{-4}$ at injection | 89.381 | 1060 x 600 (text) / 500 (drawing), modified window frame | > 30 t (32.4 t in Ch. 10 table) | [jparc_tdr/10_sec3.3_mr_components p. 523-525]; [jparc_tdr/13_ch10b_parameter_list p. 771-772] |
| Main Injector IDA/IDB and IDC/IDD (built, slow) | 8.9 to 150 GeV/c, 3319.4 m, 1.47 to 4.0 s cycle | 216 + 128 | 1.72 / 0.10 | 6.096 / 4.064, curved (sagitta 16 / 7 mm) | 50.8 | $\pm$44 mm at $10^{-4}$ (injection) to $\pm$25 mm (1.72 T, sextupole subtracted) | 292.4 (page arithmetic) | 559 x 813 (22 x 32 in), H-type, split on midplane | 17 t / 12 t | [main_injector_1994/04_ch3.1a_magnets p. 139, 142, 149]; [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] |
| Main Ring B2 / B3 reused in MI lines (slow or DC) | 8 to 150 GeV lines | 55 (8 GeV line, 1994 plan) etc. | B2 1.89 (150 GeV), 0.20 (8 GeV line); B3 1.08 | 6.071 straight | 50.8 (B2), 76.2 (B3) | not given | | not given | 11.5 t / 13.5 t | [main_injector_1994/06_ch3.1c_magnets p. 212] |
| EPB dipole, MI 8 GeV line (DC) | 8 GeV | 4 | 0.92 | 3.048 | 38.1 | not given | | not given | 2.6 t | [main_injector_1994/06_ch3.1c_magnets p. 212-213] |
| MI 8 GeV line permanent magnets PDD / PGD (DC, Sr ferrite) | 8 GeV | 45 / 65 | 0.231 / 0.142 (+0.463 T/m) | 2.464 / 4.001 magnetic; physical + 0.127 m | 50.8 between pole tips | $\pm$25 mm at $10^{-3}$ | | PGD 241 x 191 (9.5 x 7.5 in) | PGD 0.9 t | [main_injector_1994/06_ch3.1c_magnets p. 228-236] |
| J-PARC 3NBT D16150 / D16100 / D16150C (DC transport) | 3 GeV DC | 7 / 1 / 1 | 1.11 / 1.38 / 1.74 DC | pole 1.5 / 1.0 / 1.5 | 160 | $\pm$100 / $\pm$120 / $\pm$100 mm, BL $<5\times10^{-4}$ ($10^{-3}$ for C) | | pole width 550 / 550 / 600 | 15.1 / 10.3 / 33.2 t | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 502] |

### 4.6 Table of dipoles: coil, electrical and losses

| magnet | peak current (A) | current range (A) | turns | conductor | $L$ | $R$ | peak stored energy | losses | peak terminal voltage | lamination | origin |
|---|---|---|---|---|---|---|---|---|---|---|---|
| J-PARC RCS | 2565 (Ch. 10: 2542 = 1588 DC + 954 AC) | 628 to 2565; DC 1597, AC 969 | 36 per pole, double pancake | Al stranded 30 x 30 mm, 12 mm cooling bore | 63.0 mH | 31.8 m$\Omega$ | about 207 kJ (my arithmetic) | DC 79.1 kW, AC Joule 14.6 kW, AC eddy 0.93 kW, total 94.6 kW | 9432 V (Ch. 10) | 0.5 mm silicon steel | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 433-434]; [jparc_tdr/12_ch10a_parameter_list p. 742] |
| Booster F / D | 1023 | 74 to 1023; $i = 548 - 475\cos 2\pi15t$ | 24 / 28 (12 / 14 turns per pancake, 4 pancakes, series-parallel) | Cu 0.460 in square, 0.250 in hole; peak current density 3148 A/in$^2$ | 10.2 mH at peak field | 13.6 / 15.9 m$\Omega$ | 5.34 kJ | DC 4.1 / 4.8 kW, AC 3.2 / 3.6 kW | max AC 455 V; DC 7.5 / 8.7 V | 0.025 in (0.635 mm) M-22, epoxy bonded, stacking factor 98.5 % | [booster_1973/01_p001-053 p. 21-25, 43] |
| Proton Driver II B1 | 5170 (PS table 5200) | about 650 to 5250 (read from figure); DC 3000, AC 2200 at 15 Hz + 280 at 30 Hz | 12 per pole as printed (3 conductors and top/bottom coils in parallel); drawing shows 72 conductors per coil block | Cu solid 20.2 x 15 mm, 10 mm hole | 18 mH (Table 5.3.1: 18.9) | 4.7 m$\Omega$ | 0.063 MJ printed; 241 kJ from $\frac12LI^2$ | coil 115 kW, core 16.3 kW | 4.85 kV | 0.35 mm M17 Si-Fe | [protondriver2_2002/03_ch05_technical_systems p. 64-65, 76-77] |
| Proton Driver II B2 | 5170 | as B1 | | | 3.4 mH | 0.9 m$\Omega$ | | | | | [protondriver2_2002/03_ch05_technical_systems p. 76] |
| Nagaitsev-Lebedev | 667 | offset sine, 10 Hz, 100 % duty | 24 per pole, 2 pancakes per pole | Cu 12.5 x 12.5 mm, 7 mm hole | 25 mH | 21 m$\Omega$ | 5.47 kJ | 4.3 kW rms | 390 V | 0.35 mm M17 | [nagaitsev_lebdev_rcs p. 28] |
| J-PARC MR BM1625 | 3015 (Ch. 10: 3121, BM1524) | 202 to 3015 | 30 per pole | Cu hollow; turn insulation 1 mm glass tape + polyimide | 104 mH (Ch. 10: 101 mH) | 45 m$\Omega$ | not given | dissipation 19.1 MW total for 96 magnets | string 25.2 / $-32.5$ kV (Ch. 10: 39.6 kV); magnet terminal kept below 3 kV by grounding | 0.65 mm 65A1600 | [jparc_tdr/10_sec3.3_mr_components p. 524-525, 532-536]; [jparc_tdr/13_ch10b_parameter_list p. 772] |
| Main Injector IDA/IDB (6 m) / IDC/IDD (4 m) | 9375 (rms 4987) | 500 (8.9 GeV) to 9375 | 4 per pole, two pancakes per coil, 8 internal joints per coil | Cu solid 25.4 x 101.6 mm (1 x 4 in), 12.7 mm hole; one water circuit per pancake | 2.0 / 1.3 mH | 0.8 / 0.6 m$\Omega$ | 88 / 57 kJ (my arithmetic) | peak 69.8 / 53.0 kW, rms 19.8 / 15.0 kW | about 1000 V to ground; 2000 V between turns (four-terminal design, one coil turn is the return bus) | 1.52 mm low-carbon steel, packing factor 0.986 | [main_injector_1994/04_ch3.1a_magnets p. 138, 142]; [main_injector_1994/05_ch3.1b_magnets p. 182] |
| MR B2 (in MI 150 GeV line) | 4900 | | 8 per pole | Cu 27.8 x 23.4 mm, 11.6 mm hole | 8.0 mH | 7.2 m$\Omega$ | | peak 172.9 kW | | | [main_injector_1994/06_ch3.1c_magnets p. 212] |

Water cooling where given: Main Injector dipole: thermal test at 18 kW (5000 A rms) gave 8.2 °C rise (8.8 calculated), at 66 kW (9500 A DC) 28.0 °C (31.7 calculated); stabilization takes about 20 minutes, so ramp on/off matters, not single cycles [main_injector_1994/04_ch3.1a_magnets p. 174-175]. Proton Driver II B1 10 bar, 1.7 l/s, 17 °C rise [protondriver2_2002/03_ch05_technical_systems p. 64]; Nagaitsev-Lebedev 0.5 MPa, 2.8 l/min, 22 °C [nagaitsev_lebdev_rcs p. 28]; Booster four water circuits in parallel [booster_1973/01_p001-053 p. 23].

Conflicts inside sources: J-PARC dipole core length 2770 mm [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 431, 434] vs 3000 mm [jparc_tdr/12_ch10a_parameter_list p. 742]; bending radius 12.578 m printed vs 11.5985 m consistent with the fields. Proton Driver II B1 length 5.72 vs 5.646 m; stored energy 0.063 MJ vs $\frac12LI^2$ = 241 kJ (63 kJ equals one of two parallel coils at half current); "12 turns/pole" vs 72-conductor coil blocks. Nagaitsev-Lebedev injection field 0.2184 T vs 0.274 T for 2 GeV.

## 5. Quadrupoles: gradient, bore, pole-tip field

### 5.1 Design rules from the sources

- Proton Driver II: four-fold symmetric, H and V quads identical; aperture radius set to contain the same rectangular GFR as the dipoles; on the common bus, turns and length chosen to match optics at low field; at high field the gradient/dipole ratio must stay constant, which limits the maximum gradient; at 0.84 T pole tip the pole edges reach about 1.5 T [protondriver2_2002/03_ch05_technical_systems p. 69-70]. Design limit quad gradient 10 T/m [protondriver2_2002/01_ch01-03_layout_optics p. 24].
- J-PARC RCS: four aperture types for seven families; quad field quality $\pm5\times10^{-4}$ (A, B, C) or $\pm1\times10^{-3}$ (D, 410 mm bore) over the useful aperture; inductance linear within 1 % [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428, 430-431].
- J-PARC MR: pole shape designed so that the pole, especially near the tip, does not saturate strongly; trim coil with about 5 % of main ampere-turns; useful half-aperture 66 mm at 3 GeV in a 65 mm bore radius [jparc_tdr/10_sec3.3_mr_components p. 528-530].
- Nagaitsev-Lebedev: small 25 mm pole-tip radius (thin chamber); eight injection/extraction quads with larger aperture (45 mm radius) and length, same integrated strength [nagaitsev_lebdev_rcs p. 4, 16, 29].
- Padidar: $|K_1| \le 1.2$ m$^{-2}$, "pole radius and pole field comparable to Main Injector magnets at 120 GeV" [padidar_lattice_optimization p. 4]; optimized lattice uses $|K| \le 0.82$ m$^{-2}$ [padidar_lattice_optimization p. 16]. Note (not in source): 35.6 and 24.3 T/m at 8 GeV.
- Eldred-Valishev: large-aperture quads must be longer to keep the same $\chi$ [eldred_valishev_rcs p. 18].
- Main Injector (slow): one lamination for all ring quads (2.134, 2.539, 2.945 m) on two buses, matched at one current; 16-turn-per-pole trim coil on the new quads for $\pm$1 % gradient adjustment (chosen over a parallel supply per quad because floating supplies far from ground are troublesome; the transformer coupling between main and trim coil is a power-supply challenge); magnetic centre may sit 0.25 mm off the geometric centre (measured 0.26 and 0.47 mm on two MR quads); one quad downstream of the injection Lambertson is rolled 90° for vertical aperture [main_injector_1994/05_ch3.1b_magnets p. 185-191, 197; main_injector_1994/09_ch3.6_instrumentation p. 347]. Low-current many-turn quads (3Q120/3Q60, 28 turns per pole, 340 to 378 A) are used where quads are individually powered, because supply and cable savings exceed the magnet cost [main_injector_1994/06_ch3.1c_magnets p. 214].

Note (not in source): for a pole-tip limit $B_{tip}$, the largest bore radius for gradient $G$ is $r = B_{tip}/G$. With $B_{tip}$ = 0.84 T: $r$ = 84 mm at 10 T/m, 56 mm at 15 T/m, 47 mm at 18 T/m. With $B_{tip}$ = 0.75 T (J-PARC 1 % linearity, large bore): $r$ = 75 mm at 10 T/m. At 8 GeV, $G = 29.65\,K_1$: $K_1$ = 0.3 gives 8.9 T/m, 0.6 gives 17.8 T/m.

### 5.2 Table of quadrupoles

| magnet | machine, rate | number | $G_{max}$ / $G_{inj}$ (T/m) | bore radius (mm) | pole-tip field at $G_{max}$ (T) | length (m) | GFR, quality | cross section (mm) | weight | origin |
|---|---|---|---|---|---|---|---|---|---|---|
| J-PARC RCS type A (QFN, QDN, QDX) | 0.4 to 3 GeV, 25 Hz | 33 | 4.63 / 1.15 (Ch. 10 per family at 3 GeV: QFN 4.08, QDN $-4.21$, QDX $-3.79$) | 145 | 0.67 (0.61 at 4.21) | core 0.700 | $\pm$124.5 mm (Ch. 10: 264 mm), $\pm5\times10^{-4}$ | 1400 x 1400 octagon | 8.5 t (QFN) | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428-430, 434]; [jparc_tdr/12_ch10a_parameter_list p. 743] |
| J-PARC RCS type B (QFM) | 25 Hz | 3 | 3.22 / 0.80 (Ch. 10: 2.93) | 165 | 0.53 | core 0.900 | $\pm$142.5 mm, $\pm5\times10^{-4}$ | | | same |
| J-PARC RCS type C (QFX) | 25 Hz | 12 | 4.46 / 1.11 (Ch. 10: 4.06) | 165 | 0.74 | core 0.500 | $\pm$142.5 mm, $\pm5\times10^{-4}$ | | | same |
| J-PARC RCS type D (QFL, QDL) | 25 Hz | 12 | 3.22 / 0.80 (Ch. 10: 2.89, $-2.92$) | 205 | 0.66 | core 0.900 | $\pm$190 mm (Ch. 10: 376 mm), $\pm1\times10^{-3}$ | 1460 x 1460 octagon | 10.5 t (QDL) | same |
| J-PARC RCS R&D quad | 25 Hz | 1 | 4.26 / 1.1 | 165 | 0.70 | core 0.45 | | | | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 445] |
| Proton Driver II QF / QD | 0.6 to 8 GeV, 15 Hz | 44 + 44 | 9.5626 at 8 GeV (limit 10) | 88 (inscribed) | 0.84 | steel 1.2 (Table 5.3.1: QF 1.261, QD 1.126) | GFR as dipole 101.6 x 152.4 mm; $\pm1\times10^{-3}$ | 698 x 698 octagon; lamination area 0.24 m$^2$ | core 2200 kg | [protondriver2_2002/03_ch05_technical_systems p. 70-71, 76]; [protondriver2_2002/01_ch01-03_layout_optics p. 19, 24] |
| Chou (lattice) | 2 to 8 GeV | 96 | 10.26 | not given | | 1.238 | | | | [chou_rcs p. 2] |
| Nagaitsev-Lebedev regular | 2 to 8 GeV, 10 Hz | 130 (p. 4) or 132 (p. 26) | 17.43 / 5.47 (Table II: 17.675 / $-17.634$) | 25 | 0.44 | 0.612 effective (Table II: 0.659) | 40 mm diameter, 0.03 % (2D) | octant to about 130 x 80 (read from figure) | | [nagaitsev_lebdev_rcs p. 4-5, 27, 29] |
| Nagaitsev-Lebedev large aperture (Q3-Q6, Q11-Q14) | 10 Hz | 8 | same integrated strength | 45 | | longer | | | | [nagaitsev_lebdev_rcs p. 4, 16, 23] |
| Padidar bound | | 216 | $K_1 \le 1.2$ m$^{-2}$ (35.6 at 8 GeV) | | "comparable to MI" | $\le$ 5 | | | | [padidar_lattice_optimization p. 4, 7] |
| J-PARC MR QM2103 (slow) | 3 to 50 GeV, 3.64 s | 216, 11 families | 18 / 1.35 | 65 | 1.17 | 0.86, 1.26, 1.46, 1.56, 1.66, 1.76, 1.86 | 132 mm horizontal, $\le\pm5\times10^{-4}$ at injection | 920 x 920 octagon | about 6 t (0.86 m) to 13 t (1.86 m) | [jparc_tdr/10_sec3.3_mr_components p. 523, 528-530] |
| Main Injector LAQ (slow) | 8 to 120 GeV, 1.5 s | for MI straights | 19.6 (plot normalization 20.47) | 51.12 | about 1.0 | 2.134 | about 33 to 35 mm radius at $\pm5\times10^{-4}$ (read from figure) | 660 octagon | 5800 kg | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 190-192] |
| Main Injector IQD / IQC / BQB (slow) | 8.9 to 150 GeV/c, 1.47 to 4.0 s | 48 / 32 / 128 | 19.6 at 3630 A (Table 1-1: 20 T/m at 150 GeV); about 1.2 at 8.9 GeV (my arithmetic: $19.6\times29.69/500.3$, about 215 A) | 41.74 | 0.82; saturation begins above 3000 A (about 0.68 T) | 2.945 / 2.539 / 2.134 (integrated 57.79 / 49.83 / 41.87 T m/m) | not printed; tracking multipoles at 25.4 mm: octupole 3.4 to 5.9 units, 12-pole about $-1.5$ to $-1.9$ | not printed (drawing without dimensions) | 5.85 / 5.05 / 4.08 t | [main_injector_1994/05_ch3.1b_magnets p. 187, 191]; [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 44-45]; [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 190] |
| MI beamline quads 3Q120 / 3Q60 / SQA (slow or DC) | MI transfer lines | 15 / 5 / 10 to 16 | 17.5 / 16.1 / 16.3 | not given / not given / 44.5 (3.5 in pole-tip diameter of the SQ series) | SQA about 0.73 (my arithmetic); others not computable | 3.048 / 1.524 / 0.421 steel | | 3Q120 iron 432 x 381 (17 x 15 in), overall length 3.35 m | 3.2 / 1.6 / 1.3 t | [main_injector_1994/06_ch3.1c_magnets p. 214, 217]; [main_injector_1994/02_sec2.4_beamlines_transfers p. 51] |
| J-PARC 3NBT Q2260 / Q2460 / Q3060 / Q26100MIC (DC) | 3 GeV DC | 29 / 2 / 19 / 6 | 8.0 / 6.5 / 6.5 / 8.0 | 110 / 120 / 150 / 130 | 0.88 / 0.78 / 0.98 / 1.04 | bore length 0.6 / 0.6 / 0.6 / 1.0 | $\pm$102 / 104 / 140 / 123 mm, GL $<2\times10^{-3}$ | | 7.1 / 7.1 / 12.0 / 10.5 t | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 503] |

Existing Booster: no separate quadrupoles; focusing is in the combined-function magnets, normalized gradient $(1/B_0)dB/dx$ = 2.20 m$^{-1}$ (F), $-2.76$ m$^{-1}$ (D) [booster_1973/01_p001-053 p. 11, 15]. Note (not in source): $G = kB_0$ = 1.60 T/m (F), 1.70 T/m (D) at 8 GeV.

### 5.3 Quadrupole coil and electrical data

| magnet | peak current (A) | turns per pole | conductor | $L$ | $R$ | losses | peak voltage | other | origin |
|---|---|---|---|---|---|---|---|---|---|
| J-PARC RCS QFN (type A) | 1068 (min 266, DC 667, AC 401) | 32 | Al stranded 20 x 20 mm, 6 mm bore | 43.9 mH (Ch. 10 type A: 48.4) | 42.8 m$\Omega$ | DC 23.0, AC Joule 4.15, eddy 0.18, total 27.3 kW | 3045 V (Ch. 10) | | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 433-434]; [jparc_tdr/12_ch10a_parameter_list p. 743] |
| J-PARC RCS QDL (type D) | 1528 (min 381, DC 955, AC 573) | 32 | Al stranded 20 x 20 mm | 41.1 mH (Ch. 10: 36.3) | 49.4 m$\Omega$ | DC 54.5, AC Joule 9.84, eddy 0.35, total 64.7 kW | 3270 V | | same |
| J-PARC RCS type B / C | QFM 992; QFX 1374 | 32 | | 48.0 / 26.7 mH | 49.1 / 36.4 m$\Omega$ | | 2809 / 2161 V | | [jparc_tdr/12_ch10a_parameter_list p. 743] |
| J-PARC RCS R&D quad | 1438 (min 360) | (32 by ideal formula) | | | | end plate eddy loss 2.03 kW without slits, 0.57 kW with | | | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 445-446] |
| Proton Driver II | 5170 | 6 (2 conductors in parallel); drawing "4 x 3 = 12 turns" per coil block | Cu 20 x 20 mm, 9 mm hole | 1.3 to 1.5 mH (QF 1.5, QD 1.3) | 2.2 m$\Omega$ | coil 31 kW, core 1 kW | 0.4 kV | water 10 bar, 0.32 l/s, 23 °C | [protondriver2_2002/03_ch05_technical_systems p. 71, 76] |
| Nagaitsev-Lebedev | 672 | 7, 1 coil per pole | Cu 10 x 10 mm, 5 mm hole | 1.15 mH | 12 m$\Omega$ | 2.0 kW rms; stored 260 J | 40 V | water 0.5 MPa, 1.9 l/min, 16 °C | [nagaitsev_lebdev_rcs p. 29] |
| J-PARC MR QM2103 | 1507 (36160 AT/pole); Ch. 10 QM2007 1486 | 24 | Cu hollow | 38.1 mH per m of length | 25.1 m$\Omega$ per m | family dissipation 0.30 to 2.32 MW | family string 0.58 to 5.44 kV | trim coil 5 % | [jparc_tdr/10_sec3.3_mr_components p. 530, 532-533]; [jparc_tdr/13_ch10b_parameter_list p. 772] |
| MI LAQ | 3630 peak, 2000 rms | 6 | Cu 14.35 x 25.4 mm, 6.35 mm hole | 1.5 mH | 7.3 m$\Omega$ | 96 kW peak, 29 kW rms | | 4 water circuits, 4 atm, 16 l/min, 27 °C | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 190] |
| MI IQD / IQC / BQB | 3630 peak, 2000 rms | 4 (+16-turn trim coil on IQD/IQC) | Cu 14.35 x 25.4 mm (0.565 x 1.0 in), 7.9 mm hole (BQB 6.35 mm) | 1.8 / 1.5 / 1.3 mH | 6.1 / 5.2 / 4.5 m$\Omega$ | peak 70 / 60 / 52 kW, rms 24.4 / 20.8 / 18 kW | quad bus peak 2500 V (0.15 H, 0.55 $\Omega$ per bus) | B-stage epoxy tape turn insulation, fiberglass ground wrap, vacuum impregnated in the magnet | [main_injector_1994/05_ch3.1b_magnets p. 185-187]; [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 278] |
| MI 3Q120 / 3Q60 | 378 / 340 | 28 | Cu 10.4 mm square, 5.8 mm hole | 60 / 30 mH | 161 / 82 m$\Omega$ | peak 23 / 9.5 kW | | individually powered | [main_injector_1994/06_ch3.1c_magnets p. 214] |

Note (not in source, from the source pages): ideal-pole formula $NI = Gr^2/(2\mu_0)$ gives 0.88 to 0.91 of the J-PARC RCS maximum gradients at the listed currents, 94 % for the MI quads, 29.5 kA vs 31.0 kA supplied for Proton Driver II, 21.5 T/m ideal vs 18 T/m for J-PARC MR (16 % of ampere-turns in the iron). J-PARC RCS family currents in the power-supply table (e.g. QFN 1265 A) differ from the magnet table (1068 A) [jparc_tdr/12_ch10a_parameter_list p. 743, 746]; the source does not explain this.

## 6. Sextupoles

| machine | number, families | strength | bore | length | coil, electrical | operation | origin |
|---|---|---|---|---|---|---|---|
| J-PARC RCS | 18: SDA 6, SFX 6, SDB 6 | $-0.9$ (probably misprint of $-10.9$), $-13.3$, $-10.2$ T/m$^2$ at 3 GeV; $-2.73$, $-3.31$, $-2.54$ at 0.4 GeV ($B''$ or $B''/2$ not stated) | 290 / 330 / 290 mm | core 0.400 m | 13 turns per pole | three families ramped with the main magnets [tang_ring_design p. 8] | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428]; [jparc_tdr/12_ch10a_parameter_list p. 744] |
| Nagaitsev-Lebedev | 98 in two families (F 50, D 48) in the text; 132 sextupole windings in Table VI | 200 T/m$^2$ peak, 0.2 m: 40 T/m = 4 kG/cm integrated; needed for zero chromaticity at 8 GeV: $\int S_F$ = 3.7 kG/cm, $\int S_D$ = $-6.8$ kG/cm; planned chromaticity $-10$ to $-20$ | 44 mm | 0.2 m effective | windings in the corrector package: 50 turns per pole, 3 mm$^2$ Cu, 10 A, 18 mH, 1.0 $\Omega$, 0.9 J, 50 W, 12 V, M17 0.35 mm yoke | offset sine, 10 Hz | [nagaitsev_lebdev_rcs p. 5-6, 30] |
| Proton Driver II | families with independent programmable supplies | not given | contains a 10.16 x 15.25 cm rectangle | | | "no difficulties anticipated" | [protondriver2_2002/03_ch05_technical_systems p. 70] |
| Chou | 24 HS + 24 VS | not given | | | | third-order resonance cancelled by phase arrangement | [chou_rcs p. 2] |
| Existing Booster (1973) | 12 air-core Main Ring type, 4 in each of three 6 m straights | max $\int B''dl$ = 9.15 kG/m (0.915 T/m) in text, 15 kG/m in Table E-1 | inner radius 7.0 cm | | 0.1 $\Omega$, 40 A, one DC supply | DC; added to cure losses before transition; all 12 change chromaticity by 1.4 at 200 MeV | [booster_1973/02_p054-097 p. 57-59] |
| Existing Booster (Rookie Book) | sextupoles in odd-numbered short straights (H chromaticity) and in longs L4, L10, L18 (V); harmonic sextupole pairs (normal + skew) for the 3rd-order resonance at 6.667 | | | | dedicated supplies | | [booster_rookie_book/02_p047-086 p. 49, 52-53]; [booster_rookie_book/01_p001-046 p. 16] |
| Main Injector ISA (slow) | 108, one at each arc quad, two loops (F, D) of 54 | 120 T/m$^2$ at 300 A, 55 T m/m$^2$ integrated ($B''$ or $B''/2$ not stated); measured 59.3 T m/m$^2$ at 293 A (0.202 T m/m$^2$/A); ramp programs peak 249 to 331 A | not six-fold symmetric: side (inclined) poles at 48.0 mm, top/bottom poles at 26.4 mm, matched to the elliptical beam pipe | 0.457 m steel, 0.533 m physical | 12 turns (side) / 2 turns (top, bottom) per pole, Cu 6.35 x 12.7 mm, 17 m$\Omega$, 2.8 mH (Table 3.1-10: 0.95 mH), 1.4 kW peak; split top/bottom to assemble around the installed beam pipe; supply 750 V, 350 A peak per loop | sized for natural chromaticity $-33.65/-32.87$ raised to an effective $-77$ (H, 150 GeV, dipole saturation) and $-55$ (V, near 20 GeV, beam-pipe eddy currents), target +10 through the ramp | [main_injector_1994/05_ch3.1b_magnets p. 200-208]; [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 288] |
| J-PARC MR (slow) | 72, 3 families of 24 | 230 T/m$^2$ at 9850 AT/pole | 136 mm | 0.7 m | 15 turns per pole, 657 A, 17.6 mH, 42.2 m$\Omega$; trim coil 5 %; 600 x 600 mm, about 2 t; family peak 860 to 920 V, 580 to 620 kW | | [jparc_tdr/10_sec3.3_mr_components p. 523, 530-533] |

General rules: at least two sextupole families in dispersive locations for H and V chromaticity, four for second-order chromaticity; chromatic sextupoles shrink dynamic aperture unless placed with proper phase advance or balanced by resonance-correction sextupoles; ISIS and PSR run without correction (space reserved), SNS four families, CSNS two fixed-field families mainly for low energy, ESS-2002 none [tang_ring_design p. 8]. Chromaticity control is necessary above transition and desirable below; SNS uses four chromatic families in high-dispersion regions and resonance-correction windings in zero-dispersion regions [wei_ring_design/01_p001-028 p. 22]. Sextupole field tolerance $10^{-3}$ [wei_ring_design/01_p001-028 p. 22]. Eddy currents in the chamber add a ramp-dependent sextupole (Section 8.6).

Main Injector sizing procedure (slow ring, but the procedure applies) [main_injector_1994/05_ch3.1b_magnets p. 200]: start from the natural chromaticity, add the sextupole contributions of the dipoles from steel saturation (at high field) and beam-pipe eddy currents (during the ramp), require the target chromaticity through the whole ramp, compute the integrated strength, divide by the available steel length, and check the current against the bus rms limit. In the MI these dipole contributions more than double the required correction ($-33.65$ natural vs $-77$ effective). The MI lattice was designed for low $\beta$ and dispersion in the arcs (58 m and 1.9 m maximum), which is why "very strong sextupoles are needed". The end sextupole of the dipoles is tailored so the total never requires a sign change of the sextupole supplies [main_injector_1994/04_ch3.1a_magnets p. 160]. Tracking showed no loss of dynamic aperture from the strong sextupole correction [main_injector_1994/05_ch3.1b_magnets p. 207].

## 7. Correctors and trim magnets

| machine | type, number | strength | aperture | length | coil, electrical | ramp capability | origin |
|---|---|---|---|---|---|---|---|
| Existing Booster (1973), package in each of 48 straights | H dipole, V dipole (inner 7.62 to 10.0 cm radius, outer 10.16 to 12.57 cm), quad (5.87 to 6.22 cm), skew quad (7.14 to 7.40 cm), all air core, nested on a 4.5 in pipe | dipoles 3000 G cm (0.003 T m = 1.4 mrad at 200 MeV, 1.4 cm over 10 m); quad $\int B'dl$ 220 G (0.022 T) long straights, 138 G short, tune shift 0.6 at injection; skew quad 24 G | see radii | quad effective about 25 cm (page arithmetic) | quad 259 turns, 14.1 $\Omega$, 1.01 A; skew 118 turns, 11.1 $\Omega$, 0.27 A; inner dipole 496 turns, 4.03 $\Omega$, 3.24 A; outer dipole 455 turns, 2.32 $\Omega$, 5.6 A | DC, air core to keep the option of pulsing | [booster_1973/02_p054-097 p. 54-59] |
| Existing Booster (PIP-II era) | horizontal correctors used for painting bumps | 9 kG cm available, slew 3.24 kG cm/ms; painting needs 6.3 kG cm and 4.5 kG cm/ms | | | | 1.4 to 5 times too slow for PIP-II painting | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58-59] |
| J-PARC RCS steering | CH 21 + CV 21 (330 mm gap), CH 6 + CV 6 (410 mm gap) | 0.045 T at 3 GeV, 0.01 T at 0.4 GeV | gap 330 / 410 mm | core 0.1 m | 107 turns per pole | ramped | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428-429]; [jparc_tdr/12_ch10a_parameter_list p. 744] |
| Nagaitsev-Lebedev | 66 V + 66 H dipole correctors (124 regular + 8 injection), with sextupole windings, on 6-pole laminated yokes (Booster corrector design with 6 instead of 12 poles) | V 0.047 T, H 0.054 T peak (0.0108 T m = 10.8 kG cm); regular need 11 kG cm (dipole field error < 0.3 %, quad alignment < 1 mm), ramp 1 kG cm/ms; injection correctors 30 kG cm, 30 kG cm/ms | 44 mm | 0.2 m | 90 turns per pole, 3 mm$^2$, 10 A, 30 mH, 1.2 $\Omega$, 1.5 J, 60 W, 20 V; indirect water cooling, coated laminations, epoxy impregnated | offset sine 10 Hz | [nagaitsev_lebdev_rcs p. 5, 26, 30] |
| Nagaitsev-Lebedev skew quads | 12 | 5 kG (0.5 T) integrated | | 0.2 m | | | [nagaitsev_lebdev_rcs p. 6] |
| Nagaitsev-Lebedev trim quads | F and D families (47 each) $\pm$1 % ($\int G dL$ 1.1 kG); 36 optics-correction trims $\pm$2 % (2.2 kG) | tune range $\pm$0.25 | | | trim coils on the main quads | | [nagaitsev_lebdev_rcs p. 5] |
| Proton Driver II | full set of correctors | dipole correctors at most 5 mrad | | | | | [protondriver2_2002/03_ch05_technical_systems p. 70-71]; [protondriver2_2002/01_ch01-03_layout_optics p. 24] |
| Main Injector trim dipoles IDH / IDV (slow) | 104 H (one at each F quad) + 104 V (each D quad), split top/bottom around the beam pipe | H 0.060 T m (0.197 T; 0.090 T m at 15 A in straights), V 0.030 T m (0.098 T); 120 / 180 µrad at 150 GeV/c, 2000 / 1300 µrad at 8.9 GeV; sized for an uncorrected rms orbit of about 6 mm | gap H 50.8 mm, V 127 mm | 0.305 m steel, 0.432 m physical | H: 400 turns of #10 wire, 12 A max, 3.26 $\Omega$, 0.89 H, 296 x 219 mm lamination, 146 kg, field quality 0.5 % at $\pm$38 mm | supply $\pm$12 A, $\pm$80 V, 1 kHz bandwidth, ramp limit 50 A/s | [main_injector_1994/05_ch3.1b_magnets p. 209-211]; [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 289-290]; [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 28] |
| Main Injector multipole correctors (reused MR) | 16 trim quads, 16 skew quads, 62 octupoles | trim quad 0.0255 T m/m/A, skew quad 0.0075, octupole 2.8 T m/m$^3$/A (octupole cooling-limited to 10 A rms, 14 A peak) | | 6 to 12 in steel; physical 2 to 3 in longer | trim quad 67 mH, 1.56 $\Omega$; octupole 31 mH, 1.29 $\Omega$ | | [main_injector_1994/05_ch3.1b_magnets p. 207-208] |
| J-PARC MR steering (slow) | 186 (93 H + 93 V; Ch. 10: 96 + 96) | 0.2 T, 0.04 T m, 28800 AT | gap 170 mm, BPM inside the gap | 0.2 m | 120 turns per pole, 240 A, 28.0 mH, 121.3 m$\Omega$; 730 mm wide | | [jparc_tdr/10_sec3.3_mr_components p. 523, 531-533] |

Rules: correctors preferably at peak $\beta$; several BPMs and correctors per betatron wavelength; dynamic correction during rapid acceleration; combined-function rings need separate correctors; multipole tolerance $10^{-2}$ for correctors [wei_ring_design/01_p001-028 p. 22]. RCS orbit correction must be fast with special magnets and supplies, usually 10 to 20 corrections per cycle [tang_ring_design p. 10]. Proton Driver II: good orbit control over the whole cycle is a key to low loss (ISIS experience), because small orbit changes perturb tunes through orbit length and sextupole feed-down [protondriver2_2002/03_ch05_technical_systems p. 70-71]. Booster: correctors correct DC errors (remanent, stray fields) and can be ramped for AC errors that grow with field [booster_rookie_book/02_p047-086 p. 48].

## 8. Laminations, core loss, conductors and eddy currents

### 8.1 Laminations and steel

| machine | rate | thickness | steel | notes | origin |
|---|---|---|---|---|---|
| Existing Booster | 15 Hz | 0.025 in (0.635 mm) | M-22 silicon steel, phosphate coated, epoxy bonded (NMA) | about 4400 laminations per 10 ft magnet; stacking factor 98.5 % (96 % required) | [booster_1973/01_p001-053 p. 21-23] |
| J-PARC RCS | 25 Hz | 0.5 mm | silicon steel | iron field < 1.6 T | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429, 431] |
| Proton Driver II | 15 Hz | 0.35 mm (0.014 in) | Si-Fe M17 (or M19), isotropic | higher resistivity and lower coercivity than low-carbon steel (less remanent field at injection); lower permeability at high field and lower saturation magnetization; thinner laminations hard to handle and reduce stacking factor | [protondriver2_2002/03_ch05_technical_systems p. 64, 67] |
| Nagaitsev-Lebedev | 10 Hz | 0.35 mm | M17 coated low-carbon steel | | [nagaitsev_lebdev_rcs p. 26, 28] |
| J-PARC MR | slow | 0.65 mm | 65A1600 (Si < 0.2 %), stacking factor 0.995 | ampere-turns for 1.9 T 3 % lower than with 50A800, 6 % power saving; sextupoles 50A470 | [jparc_tdr/10_sec3.3_mr_components p. 524, 527, 530] |
| Main Injector ring dipole | slow (seconds) | 1.52 mm (0.0598 in), split on midplane | low-carbon steel, coercivity < 1.0 Oe, permeability 176 to 181 G/Oe at 100 Oe | packing factor 0.9860 $\pm$ 0.0008 at 100 psi; inter-lamination coating against eddy currents; a thick coat weakened early end packs; Halbach eddy time constant about 0.05 s (Section 8.7). Not usable at 20 Hz | [main_injector_1994/04_ch3.1a_magnets p. 138, 159]; [main_injector_1994/05_ch3.1b_magnets p. 176, 182] |
| MI 8 GeV line permanent magnets | DC | solid bar stock, no laminations | 1008 low-carbon pole tips, A36 return, Sr ferrite | DC only | [main_injector_1994/06_ch3.1c_magnets p. 229] |
| Wei, general | up to 50 Hz | "thinner laminations, lower-loss iron" at higher rate | | SNS accumulator used solid cores (DC) | [wei_ring_design/01_p001-028 p. 20-21] |

Skin depth: in electrical steel about 1 mm at 15 Hz [protondriver2_2002/03_ch05_technical_systems p. 67]. In copper $\delta_s = \sqrt{2\rho_r/(\mu\omega)}$, about 9 mm at 50 Hz [wei_ring_design/01_p001-028 p. 21]; Note (from the source page): 13.1 mm at 25 Hz, 14.7 mm at 20 Hz, 16.9 mm at 15 Hz. Laminations block longitudinal eddy flow; while thinner than the skin depth the main effect is extra loss [protondriver2_2002/03_ch05_technical_systems p. 66-67].

### 8.2 Core loss data (M17 steel, Proton Driver II Fig. 5.2.6)

Measured on a small M17 core, core loss in W/lb (read from figure, approx., image poor) [protondriver2_2002/03_ch05_technical_systems p. 67, 69]:

| lamination, bias | peak B (T) | 10 Hz | 15 Hz | 20 Hz | 30 Hz | 60 Hz |
|---|---|---|---|---|---|---|
| 14 mil (0.35 mm), no bias | 0.8 | 0.1 | 0.12 | 0.15 | 0.2 | 0.7 |
| 14 mil, no bias | 1.5 | 0.3 | 0.4 | 0.5 | 0.7 | 2.7 |
| 25 mil (0.64 mm), no bias | 0.8 | 0.15 | 0.2 | 0.25 | 0.45 | 1.1 |
| 25 mil, no bias | 1.5 | 0.7 | 0.95 | 1.15 | 1.7 | 4.3 |
| 14 mil, DC bias $B/2$ | 0.8 | 0.05 | 0.06 | 0.07 | 0.09 | 0.21 |
| 14 mil, DC bias $B/2$ | 1.5 | 0.15 | 0.2 | 0.22 | 0.33 | 0.78 |
| 25 mil, DC bias $B/2$ | 0.8 | 0.13 | 0.16 | 0.18 | 0.22 | 0.37 |
| 25 mil, DC bias $B/2$ | 1.5 | 0.37 | 0.48 | 0.72 | 0.84 | 1.38 |

Text: manufacturer data are for sinusoidal 50 or 60 Hz; a biased 15 Hz cycle gives asymmetric hysteresis loops; for 0.014 in laminations with 50 % DC bias of the 1.5 T maximum, losses are about 0.2 W/lb (0.44 W/kg) [protondriver2_2002/03_ch05_technical_systems p. 67]. Note (not in source): at 20 Hz, 1.5 T, 14 mil biased the reading is 0.22 W/lb (0.49 W/kg); a 37 t Proton Driver II core would lose about 18 kW, consistent in size with the 16.3 kW printed for 15 Hz.

### 8.3 Conductor eddy currents

Proton Driver II [protondriver2_2002/03_ch05_technical_systems p. 67-69]: if the total conductor current is fixed externally, induced currents sum to zero but the non-uniform distribution raises the effective resistance. For a rectangular conductor in a uniform field $B_0\sin\omega t$:

$$P = \frac{\omega^2B_0^2Aa^2}{16\rho}$$

$P$ power per unit length (W/m by dimension), $A$ conductor cross-section area, $a$ conductor width (the dimension perpendicular to the field, my reading), $\rho$ resistivity. Losses fall with smaller conductors or lower field; smaller conductors raise the number of turns and the terminal voltage ($L \propto N^2$), so groups of three conductors are connected in parallel and top and bottom coils in parallel; conductors are not transposed (end connections). Highest eddy losses are in the conductors nearest the pole edge, in the fringe field, which is mostly vertical, hence rectangular conductors; about 20 % of the coil cross section has high loss; good thermal contact between conductors prevents hot spots. Moving lossy conductors away from the high-field region was not explored. OPERA-2d eddy current density in a 12 x 6 conductor block at $t = 0.5$ ms ranges from $-2.3\times10^7$ to $+2.9\times10^7$ A/m$^2$ (Fig. 5.2.7, p. 70).

Note (not in source): at fixed geometry and field, $P \propto f^2$: going from 15 to 20 Hz multiplies conductor eddy loss by 1.78; from 25 Hz down to 20 Hz by 0.64.

Main Injector (slow): the cost optimization over construction plus five years of operation chose twice the conductor and half the turns of the Main Ring dipole: 4 turns per pole of 25.4 x 101.6 mm solid copper, 8 internal brazed joints per coil, two water circuits per magnet [main_injector_1994/04_ch3.1a_magnets p. 138; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 10]. Note (not in source): in the eddy-loss formula above, $Aa^2$ for this bar (2581 mm$^2$ x 25.4$^2$ mm$^2$ with the field across the 25.4 mm side) is about 24 times that of the 20.2 x 15 mm Proton Driver II conductor (303 mm$^2$ x 15$^2$ mm$^2$; gross cross sections, cooling holes ignored), so the MI conductor choice does not transfer to 20 Hz. The MI notes the cost of few turns: a four-terminal dipole (one coil turn as return bus, saving 3600 m of 2580 mm$^2$ bus) needs 2000 V insulation between turns [main_injector_1994/04_ch3.1a_magnets p. 138, 142].

J-PARC RCS, aluminium stranded vs hollow conductor (same current density and conductor cross section) [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 432-433]:

| loss (kW) | dipole stranded | dipole hollow | QDL stranded | QDL hollow | QFN stranded | QFN hollow |
|---|---|---|---|---|---|---|
| DC | 79.1 | 49.9 | 54.5 | 30.0 | 23.0 | 12.6 |
| AC Joule | 14.6 | 9.18 | 9.84 | 5.40 | 4.15 | 2.28 |
| AC eddy | 0.93 | 130.6 | 0.35 | 24.1 | 0.18 | 12.2 |
| total | 94.6 | 189.6 | 64.7 | 59.5 | 27.3 | 27.1 |

Dipole AC fraction 16.4 % (stranded) vs 73.7 % (hollow); hollow total twice the stranded, so stranded Al is chosen. For quads the totals are about equal but stranded conductor is preferred because lower AC loss gives a higher network Q and more stable field control [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 432]. Stranded conductor (GEMINI): many insulated thin wires around a cooling pipe compressed to a rectangle; eddy loss reduced by the square of the ratio of wire diameter to the outer size of an equivalent hollow conductor; aluminium cheaper and lighter than copper; insulation by the natural alumina film (about 25 Å) plus vacuum resin impregnation [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 432].

Other statements: stranded aluminium wire with stainless cooling pipe "good for tens of Hz" (CSNS photo: 12 turns, 2 rows of 6) [tang_ring_design p. 19-20]; stranded or braided conductors [tang_ring_design p. 19]; PD1 stranded cable made eddy currents negligible but costs about an order of magnitude more than conventional copper and reliable joints were not established, so Proton Driver II uses solid copper at lower efficiency [protondriver2_2002/03_ch05_technical_systems p. 62, 68]; stranded conductor remains interesting for RCS, R&D on joints suggested [protondriver2_2002/03_ch05_technical_systems p. 74]; the PD1 stranded conductor R&D was dropped for PD2 [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231]. Wei: J-PARC-type field and rate need water-cooled stranded conductor [wei_ring_design/01_p001-028 p. 20].

### 8.4 Insulation and radiation

- Booster: turn insulation mica-glass epoxy 0.014 in, 0.025 in epoxy-glass between layers, ground wrap three half-lapped 0.010 in glass tape; NMA epoxy for radiation resistance and vacuum [booster_1973/01_p001-053 p. 23-25].
- J-PARC MR: boron-free glass tape with polyimide resin (a few ten times more radiation resistant than epoxy), 1 mm per turn, 4 mm outside [jparc_tdr/10_sec3.3_mr_components p. 525].
- Tang: only special epoxy or polyimide; "no other organic insulation can be used" [tang_ring_design p. 19].
- Nagaitsev-Lebedev: coil epoxy limit 400 Mrad; first quad downstream of the injection absorber about 8 years [nagaitsev_lebdev_rcs p. 25].
- Main Injector dipole: lessons from Main Ring B2/B3 failures: full vacuum impregnation is far more reliable than B-stage epoxy tape; overheating and differential expansion from poor water flow damage epoxy; most failures were at conductor joints inside the coil. Scheme: per conductor 0.18 mm fiberglass half-lap, 0.38 mm G-10 both sides, fiberglass half-lap; ground wrap fiberglass plus G-10; vacuum-impregnated anhydride-cured epoxy without flexibilizer (survived 100 Mrad; a sample retained its properties at 1 Grad); no unsupported epoxy volume over 1.5 mm. Joints: induction brazed with ferrule, 100 % ultrasonic, helium leak and flow tested [main_injector_1994/04_ch3.1a_magnets p. 138, 169-174]. MI permanent magnets: $\Delta B/B < 1$ % for 1 Grad [main_injector_1994/06_ch3.1c_magnets p. 231].

### 8.5 End-plate eddy heating (J-PARC RCS)

The large gap gives a large leakage field at the magnet end; the field component normal to the end plate drives eddy currents that heat the edge, "a severe problem" [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429, 443-444]. 2D model: leakage field $\vec H_{ext} = \hat{\vec H}_{ext}e^{i\omega t}$; for an end plate of conductivity $\sigma$ and permeability $\mu$, $\partial^2v/\partial x^2 + \partial^2v/\partial y^2 = k\hat H_{ext}$, $k = i\omega\sigma\mu$, $\mathrm{rot}\,\vec v = \vec j_{eddy}$; temperature estimated from the Stefan-Boltzmann equation as an indicator.

| case | 2D eddy loss (kW) | 2D mean temperature (°C) | measured (°C) |
|---|---|---|---|
| prototype dipole, no slit (30 mm SUS316, 930 A amplitude at 33.3 Hz) | 2.68 | 177 | 113.4 |
| prototype dipole, five 10 mm slits, 100 mm pitch, 50 mm deep | 1.78 | 134 | 79.4 |
| quadrupole (R&D), no slit, one side | 2.026 | 172 | |
| quadrupole, with slits, one side | 0.570 | 52 | |

[jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 444-446]. Stress check of the slit plate: 10 kg/cm$^2$ on 30 mm SUS316, displacement 0.158 mm (ANSYS) [p. 445]. Tang: slots in end cores and support plates limit eddy heating [tang_ring_design p. 19].

### 8.6 Eddy currents in vacuum chambers (short statement)

Full treatment in `vacuum_chambers_and_component_spacing.md` and `instabilities_and_impedance.md`. Key numbers:
- Wei: chamber of wall $d_w$, resistivity $\rho_r$ in a dipole of gap $g$ gives $\partial^2B_y/\partial x^2 = (\mu_0/\rho_r)(d_w/g)\dot B$, linear in the ramp rate [wei_ring_design/01_p001-028 p. 21].
- Nagaitsev-Lebedev (Gaussian units): $\Delta B_y(0,y) = iB_{AC}(1 + \pi^2/12 + \frac{\pi^4}{240}y^2/a_w^2)\,a_wd_w/\delta_w^2$; heating $dP/dz = \pi\sigma_Rd_wa_w^3\omega_{ramp}^2B_{AC}^2/c^2$, about 10 W/m for 22 mm radius, 0.7 mm 316LN at 10 Hz; maximum $|\Delta B/B| = 8.5\times10^{-4}$ at 16 ms; quad current correction $4.3\times10^{-4}$; eddy sextupole changes chromaticity by +1.03 / $-0.85$ at 16 ms; higher ramp frequency or $B_{AC}$ would need forced-air cooling [nagaitsev_lebdev_rcs p. 6-7].
- Eldred-Valishev: $dP/d\Omega \propto \sigma_0 d\,a^2 f_{RCS}^2 B_{AC}^2$; figure of merit $\chi = \max\beta/\rho^2$ ($\chi \le 0.012$ m$^{-1}$ with Inconel 718 at 15 Hz); 15 Hz set by eddy heating of the Inconel pipe; with metalized ceramic pipe the ramp rate is limited only by RF voltage (30 Hz mentioned) [eldred_valishev_rcs p. 13, 16-17].
- J-PARC: a 0.1 mm Ti duct of 200 mm diameter at 25 Hz gives about $10^{-3}$ dipole-plus-sextupole error and at least 1 kW/m loss, so alumina ceramic ducts are used inside the magnets [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479].
- Proton Driver II: no conducting pipe inside the magnets; magnets inside an evacuated enclosure as in the Booster, Inconel liners where eddy heating exists [protondriver2_2002/03_ch05_technical_systems p. 62, 78].
- Main Injector (slow): beam-tube eddy currents double with ramp rate; heating negligible (tube in contact with the pole), distortion mainly sextupole [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 206]. MI handbook [main_injector_1994/04_ch3.1a_magnets p. 153, 157-158]: symmetry allows only dipole, sextupole and decapole; the dipole term (mainly side-wall currents) only needs more current; the sextupole (as from infinite parallel plates) "is significant but correctable"; decapole and higher too small to measure. Measured at three ramp rates and two alloys, agreeing with calculation within 10 %. Fig. 3.1-10 (15000 A/s, read from figure, approx.): eddy sextupole signal above the geometric line about $0.10\times10^{-4}$ V s for 316 and $0.065\times10^{-4}$ for 330 stainless (ratio about 0.65, from 330's higher resistivity), collapsing at the end of the ramp. 330 was not chosen (cost, availability, mating dissimilar stainless); the pipe is 16 gauge 316L. At transition the eddy sextupole dominates the dipole harmonics, and it sets the effective vertical chromaticity of $-55$ near 20 GeV (Section 6) [main_injector_1994/04_ch3.1a_magnets p. 149; main_injector_1994/05_ch3.1b_magnets p. 200]. Note (not in source): 15000 A/s is about 2.9 T/s at $1.95\times10^{-4}$ T/A. The sextupole is linear in $\dot B$, so at the 63 to 74 T/s of a 20 Hz ring the same pipe would give about 22 to 25 times the MI eddy sextupole, and the wall heating, quadratic in $\dot B$, about 460 to 630 times.

### 8.7 Eddy currents in the laminations (Halbach model, Main Injector)

The Main Injector handbook gives the only quantitative lamination eddy-current model in the references [main_injector_1994/04_ch3.1a_magnets p. 158-159]. Eddy currents in the core make the field distribution in the iron non-uniform, so different parts of the core follow different excitation histories; this changes the residual magnetization and the field uniformity at injection. The down ramp matters most, because its eddy currents set the final magnetic state; at high ramp rate or long decay time part of the core can be driven into the third quadrant of the B(H) curve, reversing the residual magnetization. Halbach's approximate midplane field of an H-magnet:

$$B(\varepsilon,t) = B(t) + \dot B\,\tau\,\frac{3\varepsilon^2 - 1}{6},\qquad \tau = \frac{t^2\,\sigma\,\mu_0\,\mu_r}{4},\qquad \Delta B_{max} = \frac{\dot B\,\tau}{3}$$

$\varepsilon = x/w$ the horizontal distance normalized to the backleg width $w$; $B(t)$ the average field (T); $\dot B$ the ramp rate (T/s); $\tau$ the eddy-current time constant (s); $t$ the lamination thickness (m); $\sigma$ the steel conductivity (S/m); $\mu_r$ the relative permeability. MI numbers: $\dot B$ = 1.8 T / 0.4 s = 4.5 T/s, $t$ = 1.5 mm, $\mu_r$ = 10000 give $\tau \approx$ 0.05 s and $\Delta B$ = 0.06 T (printed; $\dot B\tau/3$ = 0.075 T for $\tau$ = 0.05 s exactly; the conductivity is not printed, about $7\times10^6$ S/m is implied, source page note). For an H-magnet the effect is to first order a residual positive sextupole, relatively most important at injection; in the MI it is systematic (one bus) and corrected by current and sextupoles; Main Ring magnets ran at similar ramp rates without problem; fallback: slower end of the down ramp.

Note (not in source), scaling to 20 Hz. Two estimates of $\tau$ for other thicknesses: (A) with the MI steel parameters, $\tau = 0.0220\,t^2$ (t in mm, $\tau$ in s); (B) from the Proton Driver II statement that the skin depth in electrical steel is about 1 mm at 15 Hz [protondriver2_2002/03_ch05_technical_systems p. 67], using $\delta^2 = 2/(\omega\sigma\mu)$, $\tau = t^2/(2\omega\delta^2)$ = 0.0053 $t^2$. (B) is 4 times smaller than (A); the MI's $\mu_r$ = 10000 is probably a low-field value, but neither source says. $\Delta B = \dot B\tau/3$ at $\dot B$ = 73.5 T/s (1.4 T, 20 Hz pure sine):

| lamination | $\tau$ (A) | $\tau$ (B) | $\Delta B$ (A) | $\Delta B$ (B) | used in |
|---|---|---|---|---|---|
| 1.52 mm | 50 ms | 12 ms | (not meaningful: $\tau$ comparable to the 50 ms period) | 0.29 T | Main Injector (4.5 T/s) |
| 0.635 mm | 8.9 ms | 2.1 ms | 0.22 T | 0.052 T | existing Booster (15 Hz, 29.5 T/s) |
| 0.5 mm | 5.5 ms | 1.3 ms | 0.135 T | 0.033 T | J-PARC RCS (25 Hz) |
| 0.35 mm | 2.7 ms | 0.65 ms | 0.066 T | 0.016 T | Proton Driver II, Nagaitsev-Lebedev |

The quarter period at 20 Hz is 12.5 ms, so the quasi-static formula is only meaningful where $\tau$ is well below that, i.e. for 0.35 to 0.635 mm. For comparison the existing Booster (0.635 mm, 29.5 T/s) has $\Delta B$ of 0.02 to 0.09 T by the same formula and operates. Lamination eddy currents and core loss rise with $t^2\dot B^2$; the measured core-loss data are in Section 8.2. These numbers are indicative: Si-Fe steel has a higher resistivity than the MI low-carbon steel [protondriver2_2002/03_ch05_technical_systems p. 67], which lowers $\tau$, by a factor the references do not give.

## 9. Ramp waveform, peak dB/dt and magnet voltage; the 20 Hz arithmetic

### 9.1 Waveforms

- Single harmonic (Booster, J-PARC RCS, Nagaitsev-Lebedev, PIP-II Booster): $B(t) = B_{dc} - B_{ac}\cos2\pi ft$. Booster: $i = 548 - 475\cos(2\pi\,15t)$ A, 74 to 1023 A [booster_1973/01_p001-053 p. 43]. J-PARC: $I_m(t) = I_{dc} - I_{ac}\cos(2\pi\,25t)$, minimum at $t = 0$, maximum at 20 ms [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 435]. J-PARC ramp: acceleration 20 ms, decreasing field 20 ms [jparc_tdr/12_ch10a_parameter_list p. 738].
- Tang: $\dot B = 2\pi f_{rep}B_0\sin(2\pi f_{rep}t + \pi/4)$; maximum in the middle of acceleration (a quarter cycle), significantly larger than for a linear ramp [tang_ring_design p. 16].
- Dual harmonic (Proton Driver II): $B(t) = B_0 - B_1\cos(\omega t + \phi) + 0.125B_1\sin(2\omega t + 2\phi)$, $\omega/2\pi$ = 15 Hz, $B_0$ = 0.853 T, $B_1$ = 0.629 T for 8 GeV; the second harmonic lowers the maximum dB/dt on the up-ramp; since RF voltage is proportional to dB/dt, peak RF voltage and RF cost fall [protondriver2_2002/03_ch05_technical_systems p. 63, 65]. Fig. 5.2.2 (read from figure, approx.): $B$ from about 0.21 T at $t = 0$ to 1.5 T at about 38 ms; dB/dt flat-topped at about +44 T/s from about 10 to 22 ms; minimum about $-74$ T/s at about 52 ms on the down-ramp, which sets the maximum terminal voltage although no beam is accelerated then. Note (not in source, from the source page): exact evaluation gives $B_{min}$ = 0.2057 T, $B_{max}$ = 1.5003 T, rise 38.1 ms, fall 28.5 ms, +44.5 / $-74.1$ T/s; a pure sine with the same $B_1$ gives $\pm$59.3 T/s.
- Proton Driver II Ch. 4, momentum ramps [protondriver2_2002/02_ch04_beam_dynamics p. 52]: maximum $\dot p$ 361.4 GeV/c/s (pure sine), 329.9 ("minimum $\dot p$" phasing), 278.8 ("minimum RF power" phasing, 12.5 % second harmonic); accelerating voltage at $\dot p_{max}$ 0.93, 0.78, 0.99 MV; $\phi_s$ 38°, 42°, 26°; RF power 1.4, 1.3, 1.1 MW; the second harmonic adds about 4 to 5 ms of acceleration.
- Proton Driver II R&D: adding a choke and capacitor to a 15 Hz resonant supply to add a 12.5 % 30 Hz component gives 25 % lower maximum dB/dt and lower peak RF power [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231-232]. Wei: dual-harmonic ramping with slower up-ramp and faster down-ramp proposed for IPNS (1995) and FNAL PD (2000) [wei_ring_design/01_p001-028 p. 17]; Tang: "proposed but technically difficult and never built" [tang_ring_design p. 16]; Wei lists dual-frequency resonant supplies or fast-switching programmable supplies among RCS technology challenges [wei_ring_design/02_p026-050 p. 42]; high-frequency IGBT bridge rectifiers allow programmable ramps that reduce peak ramp rate [wei_ring_design/01_p001-028 p. 17].
- Eldred-Valishev: with 2.2 ms injection a second harmonic of the magnet ramp may be needed to flatten the field at injection; the Booster instead uses horizontal correctors to stabilize the injection orbit; flattening at extraction helps matching to MI buckets [eldred_valishev_rcs p. 17]. Nagaitsev-Lebedev start injection 1.05 ms before the field minimum; the $\pm$0.11 % field variation is corrected with dipole correctors [nagaitsev_lebdev_rcs p. 6].

### 9.2 Peak dB/dt of real and designed machines

| machine | rate (Hz) | $B_{min}$ to $B_{max}$ (T) | peak dB/dt (T/s) | origin |
|---|---|---|---|---|
| Existing Booster (0.4 to 8 GeV) | 15 | 0.074 to 0.70 | 29.5 | Note (from the source page) [booster_rookie_book/01_p001-046 p. 22] |
| Existing Booster at 20 Hz, 0.8 GeV injection | 20 | about 0.11 to 0.67 | about 35 | Note (not in source): $2\pi\cdot20\cdot(0.67-0.110)/2$ |
| Nagaitsev-Lebedev | 10 | 0.274 (2 GeV) to 0.874 | 18.8 | Note (not in source) |
| Eldred-Valishev | 15 | 0.16 to 1.13 | 46 | Note (not in source) using $B_{AC}$ = 0.49 T [eldred_valishev_rcs p. 16 page note] |
| Proton Driver II, dual harmonic | 15 | 0.206 to 1.50 | +44.5 up, $-74.1$ down | [protondriver2_2002/03_ch05_technical_systems p. 65] |
| Proton Driver II, if pure sine | 15 | same | 59.3 | page note |
| J-PARC RCS | 25 | 0.27 to 1.1 | 65.2 | Note (not in source): $2\pi\cdot25\cdot0.415$ |
| Wei, typical RCS limit | | | about 50 | [wei_ring_design/01_p001-028 p. 21] |
| Main Injector (slow, linear ramp) | cycle 1.47 to 4.0 s | 0.10 to 1.72 | about 3.1 (270 GeV/c/s; 280 GeV/c/s in a faster variant); 4.5 assumed in the Halbach estimate (1.8 T in 0.4 s) | Note (not in source): $3.3356\times270/292.4$; [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 21, 24]; [main_injector_1994/04_ch3.1a_magnets p. 159] |
| Tang, superconducting magnets | | | above 4 T/s not affordable | [tang_ring_design p. 19] |

### 9.3 The 20 Hz arithmetic for 0.8 to 8 GeV

Note (not in source), all of this subsection. Pure sine: $\dot B_{max} = 2\pi f B_{ac}$, $B_{ac} = B_{max}(1 - 1/6.075)/2$. Dual harmonic with a 12.5 % second harmonic in the Proton Driver II phasing ($\phi = 0$), scaled to the same $B_{min}$ and $B_{max}$:

| rate | $B_{max}$ (T) | $B_{min}$ (T) | pure sine peak dB/dt (T/s) | dual harmonic: up-ramp peak (T/s) | dual harmonic: down-ramp peak (T/s) | rise time pure / dual (ms) |
|---|---|---|---|---|---|---|
| 15 Hz | 1.2 | 0.198 | 47.2 | 34.4 | $-57.4$ | 33.3 / 38.1 |
| 15 Hz | 1.4 | 0.231 | 55.1 | 40.2 | $-66.9$ | 33.3 / 38.1 |
| 20 Hz | 1.2 | 0.198 | 63.0 | 45.9 | $-76.5$ | 25.0 / 28.6 |
| 20 Hz | 1.3 | 0.214 | 68.2 | 49.7 | $-82.9$ | 25.0 / 28.6 |
| 20 Hz | 1.4 | 0.231 | 73.5 | 53.6 | $-89.3$ | 25.0 / 28.6 |
| 25 Hz | 1.2 | 0.198 | 78.7 | 57.4 | $-95.6$ | 20.0 / 22.9 |
| 25 Hz | 1.4 | 0.231 | 91.9 | 66.9 | $-111.6$ | 20.0 / 22.9 |

For the same swing the dual-harmonic up-ramp peak is 0.729 of the pure-sine peak (27 % lower); for the same $B_1$ (as in the Proton Driver II comparison) it is 0.75 (25 % lower). At 20 Hz and 1.4 T a pure sine exceeds Wei's "about 50 T/s" by 47 %; a 1.2 T pure sine exceeds it by 26 %; the dual-harmonic up-ramp at 1.3 T is at 50 T/s, but its down-ramp is near 83 T/s. J-PARC RCS already runs 65 T/s at 25 Hz with 1.1 T.

Voltage per turn: $eV\sin\phi_s = C\,\dot p$ [protondriver2_2002/02_ch04_beam_dynamics p. 52]; equivalently $V_{RF}\sin\phi_s = 2\pi R\rho\dot B$ [tang_ring_design p. 6]. For 474.2 m and $p$ = 1.4633 to 8.8889 GeV/c: pure sine 553 kV at 15 Hz, 738 kV at 20 Hz; dual harmonic (same swing) 538 kV at 20 Hz. The voltage per turn depends on the momentum swing and the circumference, not on $B_{max}$. PIP-II quotes 738 kV/turn for the present Booster at 20 Hz [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73].

### 9.4 Magnet voltage

- Single magnet: $V_{peak} \approx \omega L I_{ac}$ for a single-harmonic ramp. Checks: Booster $2\pi\cdot15\cdot0.0102\cdot475$ = 457 V vs 455 V printed [booster_1973/01_p001-053 p. 43]; J-PARC $2\pi\cdot25\cdot0.063\cdot954$ = 9441 V vs 9432 V printed [jparc_tdr/12_ch10a_parameter_list p. 742, page note]; Proton Driver II $\omega LI_{15} + 2\omega LI_{30}$ = 3.9 + 1.0 = 4.9 kV vs 4.85 kV [protondriver2_2002/03_ch05_technical_systems p. 64, page note].
- Note (not in source): at fixed current swing, the magnet voltage scales with $f$: the Booster magnet at 20 Hz needs about 610 V peak, a J-PARC-type dipole at 20 Hz about 7.6 kV. For the dual-harmonic waveform the down-ramp sets the peak voltage [protondriver2_2002/03_ch05_technical_systems p. 65].
- Proton Driver II magnet current and voltage over one 15 Hz cycle (Fig. 5.3.1, read from figure, approx.): current about 700 A at 0°, 4000 A at 145°, peak about 5250 A at about 190°, minimum about 650 A at about 345°; voltage about $-6000$ V minimum at 100 to 115°, +6000 V maximum at 240 to 260°; rise 205°, fall 155° [protondriver2_2002/03_ch05_technical_systems p. 75].

## 10. Resonant power supplies

### 10.1 Principles

- Below about 10 Hz, bridge-rectifier supplies with local energy storage can be used (AGS Booster); at higher rates the reactive energy exchange is unacceptable for trapezoidal waveforms and resonant excitation (White circuit) with DC-biased AC is used. For each magnet family, converter, magnets, choke transformers and capacitor banks form a parallel or series network divided into cells; the cell size is limited by 10 kV maximum induction voltage; chokes and capacitors add cost and complexity [tang_ring_design p. 19-20]. Eldred-Valishev: resonant converters above 10 Hz [eldred_valishev_rcs p. 17].
- Wei: three power-system types: bridge rectifiers on the grid (AGS Booster), bridge rectifiers with generator-set storage (AGS), resonant systems with capacitor and choke storage (ISIS); RCS need tens of MW for magnets and RF; higher repetition rate means higher peak grid power, so most RCS use resonant systems; in a resonant system there is no flat bottom at injection, the RF must supply the voltage for the maximum slope, and field quality suffers from current-induced effects and saturation [wei_ring_design/01_p001-028 p. 17].
- J-PARC: a resonant supply reduces voltage and reactive power; a high Q reduces amplitude fluctuation and waveform distortion; Q is proportional to the reciprocal of the AC loss, so AC loss must be low [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 432].
- Resonance condition. Each cell (mesh) has magnet inductance $L_m$ (magnets in series in the mesh), a choke $L_{ch}$ that carries the DC around the capacitor, and a capacitor $C$ across the choke. Note (not in source, verified on every network in the sources): $f = 1/\left(2\pi\sqrt{(L_m\parallel L_{ch})\,C}\right)$ with $L_m\parallel L_{ch} = L_mL_{ch}/(L_m+L_{ch})$. Booster: $(20.4\parallel40)$ = 13.51 mH, 8341 µF, 14.99 Hz [booster_1973/01_p001-053 p. 37, 44]; J-PARC dipoles: 31.5 mH, 1287 µF, 25.0 Hz [jparc_tdr/12_ch10a_parameter_list p. 745].
- Frequency change: $C \propto 1/f^2$; Booster 15 to 20 Hz: 8.33 to 4.69 mF per girder ($= (15/20)^2$) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].
- Quality factor: Booster cell resonance Q = 40.6 (from $P/\Delta P$ = 66.7 ms / 1.64 ms) and 43.6 [booster_1973/01_p001-053 p. 47]; choke Q 40 [booster_1973/01_p001-053 p. 44]; PIP-II: Q about 40 at 15 Hz [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76].

### 10.2 Existing Fermilab Booster (single harmonic, 15 Hz; 20 Hz for PIP-II)

Configuration [booster_1973/01_p001-053 p. 37-42]: 48 resonant cells in series, each one F and one D magnet, a choke and a capacitor bank mounted on the magnet girder (choke under F, capacitor banks under D, ion pump between) [booster_rookie_book/01_p001-046 p. 15-16]; 48 cells keep the peak voltage to ground at 700 V (Table: 710 V), important because the coils are in vacuum with feedthroughs; each cell has a trimmer capacitor (taps 1/8, 1/8, 1/4, 1/2 of normal) to tune to 15 Hz [booster_rookie_book/01_p001-046 p. 23]; choke secondaries connected in parallel to equalize AC cell voltages; stray capacitance forms a transmission line, so 12-phase supplies (720 Hz ripple) and grounding one point through 5000 $\Omega$ suppress delay-line modes; four programmed SCR supplies in series with the ring, each for 12 cells, two in each utility yard on 13.8 kV; free-wheeling diodes discharge the magnet energy at turn-off; regulator input is a 15 Hz biased trapezoid (with a sine input the diodes distort the voltage near the current minimum); reference magnet in the gallery in series with the ring, $\dot B$ coil and transductor for regulation. Operating frequency studied at 30, 15 and 7.5 Hz; 15 Hz chosen for economy [booster_rookie_book/01_p001-046 p. 23]. The system can run on 3 of 4 supplies [booster_rookie_book/01_p001-046 p. 24].

Table D-II, resonant cell [booster_1973/01_p001-053 p. 44]:

| parameter | value |
|---|---|
| cells | 48 (1 F + 1 D, 1 choke, 1 capacitor bank each) |
| magnet inductance per cell | 20.4 mH |
| choke inductance per cell | 40 mH |
| capacitance per cell | 8341 µF |
| magnet DC / effective AC resistance per cell | 29.5 / 60.3 m$\Omega$ |
| choke DC / effective AC resistance per cell | 25 / 94 m$\Omega$ |
| choke Q | 40 |
| peak voltage per cell | 926 V |
| maximum voltage to ground | 710 V |
| magnet / choke / capacitor peak stored energy | 10.68 / 12.5 / 3.6 kJ |
| magnet / choke / capacitor AC loss | 6.8 / 2.75 / 1.0 kW |
| magnet / choke DC loss | 8.9 / 7.5 kW |

Table D-III, total [booster_1973/01_p001-053 p. 45]: magnet stored energy 512 kJ, choke 600 kJ, capacitor 173 kJ; AC losses 510 kW, DC losses 790 kW; 4 distributed supplies, peak 890 V and 1023 A; ring DC resistance 2.6 $\Omega$; supply filter 5 x 480 µF = 2400 µF and 1 mH. Supply voltage waveform: mean 359 V, amplitude 532 V, peak 891 V; current mean 548 A, amplitude 475 A [booster_1973/01_p001-053 p. 50].

20 Hz conversion for PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76-77; pip2_cdr/01_ch1-2.1_goals_linac p. 7]: four MR-style 720 Hz SCR supplies, regulation about 1 part in 4000, loss and line-voltage corrections by a VXI card; the system was designed for 10 GeV, so it has voltage and power margin at 8 GeV/15 Hz; 20 Hz test on a gradient magnet and choke: about 3.9 % more power for the same current range; capacitor per girder 8.33 to 4.69 mF; capacitor voltage up about 32 %; small rise of rms current in chokes, magnets and capacitors; girder drive voltage up about 9.2 V peak-to-peak; 20 Hz needs all four supplies (no spare). "Operation of the Booster gradient magnets at 20 Hz was verified."

### 10.3 J-PARC RCS (single harmonic, 25 Hz, eight networks)

Configuration [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 435-440]: 25 dipoles (24 + 1 monitor) and 60 quads in eight independent networks; parallel resonance (separate AC and DC supplies) for the dipoles, series resonance (one combined AC+DC supply inserted by halving one mesh) for each quad family, chosen after weighing peak power, circuit simplicity, current controllability, experience and power electronics. Magnets per mesh chosen to keep line-to-ground voltage at 1.8 to 6.3 kV. Choke inductance per mesh equal to the mesh magnet inductance (cost compromise between chokes and capacitors). Chokes: single-air-gap iron-clad type (low cost, simple, low saturation); distributed (one per mesh) for the dipole network, all-in-one for the quad networks; dipole choke primaries in parallel and secondaries in series give 1:2 step-up; the DC supply is inserted by splitting one secondary, earthed at its neutral; chokes built to outdoor specifications. IGBT supplies with PWM rectifiers, power factor about 1, total about 13 MVA. Prototype on the KEK-PS booster (20 Hz, period 0.0497021 s): current stability about $1\times10^{-4}$, long-term field stability $3\times10^{-4}$ ($B_{dc}$) and $2\times10^{-4}$ ($B_{ac}$) over about 32 days.

Dipole network and supplies [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 436; jparc_tdr/12_ch10a_parameter_list p. 745]:

| item | value |
|---|---|
| magnets | 24 + 1 monitor = 25, one per mesh, 25 meshes |
| magnet / choke inductance per mesh | 63 / 63 mH |
| resonant capacitor per mesh | 1287 µF |
| voltage per mesh | 9913 V |
| DC supply max voltage / current / power | 2661 V / 1667 A / 4436 kW |
| AC supply max voltage / current / average power | 5204 V / 1417 A / 2607 kW |

Quadrupole networks [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 436; jparc_tdr/12_ch10a_parameter_list p. 746] (QFN/QDN and QFL/QDL columns each describe two separate families with identical parameters):

| item | QFN / QDN | QFX | QDX | QFL / QDL | QFM |
|---|---|---|---|---|---|
| magnets | 12 | 12 | 9 | 6 | 3 |
| magnets per mesh / meshes | 2 / 6 | 2 / 6 | 3 / 3 | 2 / 3 | 1 / 3 |
| magnet inductance (mH) | 48.4 | 26.7 | 48.4 | 36.3 | 48 |
| choke per mesh (mH) | 96.8 | 56.8 | 145.2 | 72.6 | 48 |
| capacitor per mesh (µF) | 837 | 1472 | 558 | 1116 | 1689 |
| voltage per mesh (V) | 7222 | 4968 | 9757 | 7515 | 3226 |
| max / min current (A) | 1265 / 315 | 1579 / 394 | 1141 / 285 | 1757 / 439 | 1141 / 285 |
| DC / AC current (A) | 790 / 475 | 987 / 592 | 713 / 428 | 1098 / 659 | 713 / 428 |
| average power (kW) | 779 | 834 | 486 | 710 | 193 |

Note (not in source, from the source pages): every network resonates at 25.0 Hz with $(L_m\parallel L_{ch})C$. Dipole stored energy at peak: $25\times\frac12\times0.063\times2565^2 \approx 5.2$ MJ. Inductances in the network table differ from the magnet table (QFN 48.4 vs 43.9 mH, QDL 36.3 vs 41.1 mH); unexplained in the source.

### 10.4 Proton Driver II (dual harmonic, 15 Hz + 12.5 % of 30 Hz, one bus)

[protondriver2_2002/03_ch05_technical_systems p. 75-77]. Design similar to PD1. One series resonant network for all dipoles and quads, 22 cells:
- type a: 10 cells, each 1 long dipole + 1 short dipole + one QF/QD set, 25.1 mH;
- type b: 10 cells, each 1 long dipole + 2 quad sets, printed 27.9 mH (Note (not in source): 18.9 + 2 x 2.8 = 24.5 mH, which makes the 0.535 H total consistent; 27.9 is likely a misprint);
- type c: 2 cells, each 7 quad sets, 19.6 mH.

Each cell: $\frac12L_m$, then three parallel branches (main capacitor $C$; main choke $L_{ch}$; auxiliary series $C_1 + L_1$), then $\frac12L_m$; all cells in series; supplies at or near virtual ground points. Single-cell impedance (Fig. 5.3.3, read from figure, approx.): parallel-resonance peaks about 120 $\Omega$ at 10.6 Hz and 110 $\Omega$ at 29.5 Hz, minima about 0.04 $\Omega$ at 15 Hz and 0.4 $\Omega$ at 30 Hz.

Magnet loads (Table 5.3.1):

| magnet | length (m) | $L$ (mH) | $R$ (m$\Omega$) | number |
|---|---|---|---|---|
| dipole B1 | 5.646 | 18.9 | 4.7 | 20 |
| dipole B2 | 1.188 | 3.4 | 0.9 | 10 |
| QF | 1.261 | 1.5 | 2.2 | 44 |
| QD | 1.126 | 1.3 | 2.2 | 44 |

Main power supply (Table 5.3.2):

| parameter | value |
|---|---|
| magnet current peak / DC / AC 15 Hz / AC 30 Hz | 5200 / 3000 / 2200 / 280 A |
| total magnet inductance / DC resistance | 0.535 H / 0.297 $\Omega$ |
| magnet peak voltage to ground | 3050 V |
| magnet peak stored energy | 7200 kJ |
| resonant cells | 22 |
| per cell: main choke / aux. choke / main capacitor / aux. capacitor peak stored energy | 318 kJ / 72 kJ / 133 kJ / 107 J |
| supply peak voltage / current | $\pm$2000 V / 5200 A |
| number of supplies | 4 |

Note (not in source, from the source page): 280/2200 = 12.7 %; 3000/2200 = 1.36 = $B_0/B_1$; $\frac12\times0.535\times5200^2$ = 7230 kJ; resistive power about 3.4 MW for the ring. High-voltage R&D: dipole terminal voltage about 5 kV, in the resonant configuration about 3.3 kV to ground; insulation is a reliability issue; Fermilab has limited experience; ISIS (RAL) runs reliably at about 10 kV [protondriver2_2002/03_ch05_technical_systems p. 73].

### 10.5 Nagaitsev-Lebedev (single harmonic, 10 Hz)

All 100 dipoles and 132 quads in series on one 10 Hz resonant supply, to ease supply voltage [nagaitsev_lebdev_rcs p. 4, 26]. Per-magnet electrical data in Sections 4.6 and 5.3. Note (not in source): magnet stored energy 100 x 5.47 + 132 x 0.26 = 581 kJ; peak inductive voltages 390 V per dipole and 40 V per quad. The paper gives no network table.

### 10.6 Stored energy and voltage summary

| machine | rate | magnet peak stored energy (ring) | cells / meshes | max voltage to ground | origin |
|---|---|---|---|---|---|
| Existing Booster | 15 Hz | 512 kJ (choke 600, capacitor 173) | 48 | 700 to 710 V | [booster_1973/01_p001-053 p. 37, 44-45] |
| Nagaitsev-Lebedev | 10 Hz | about 581 kJ (my arithmetic) | not given | not given | [nagaitsev_lebdev_rcs p. 28-29] |
| J-PARC RCS dipoles | 25 Hz | about 5.2 MJ (my arithmetic) | 25 | 1.8 to 6.3 kV design range; 9913 V per mesh | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 436] |
| Proton Driver II | 15 + 30 Hz | 7200 kJ | 22 | 3050 V (about 3.3 kV in R&D text) | [protondriver2_2002/03_ch05_technical_systems p. 73, 77] |
| Tang, rule | | | | 10 kV induction voltage in coils and cables | [tang_ring_design p. 19-20] |
| Main Injector dipoles (slow, rectifier supplies) | 1.47 to 4.0 s | about 29 MJ (bus, my arithmetic $\frac12\times0.67\,\mathrm{H}\times9375^2$) | 12 supplies, 25 6-m-dipole equivalents between supplies | handbook: "about 1000 V" maximum to ground, 2000 V between turns; PD2 chapter: up to 500 V coil-to-ground nominal, partial-discharge extinction about 535 V on a spare, insulation tested 5 kV DC | [main_injector_1994/04_ch3.1a_magnets p. 142]; [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 277-278]; [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 205] |

## 11. Field quality, tolerances and regulation

| item | value | machine or rule | origin |
|---|---|---|---|
| dipole field quality in GFR | $\pm5\times10^{-4}$ | J-PARC RCS ($\pm$120 mm), Proton Driver II (101.6 x 152.4 mm), J-PARC MR at injection | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428]; [protondriver2_2002/03_ch05_technical_systems p. 64]; [jparc_tdr/10_sec3.3_mr_components p. 523] |
| quad field quality | $\pm5\times10^{-4}$ (J-PARC A, B, C), $\pm1\times10^{-3}$ (J-PARC D, Proton Driver II) | | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428]; [protondriver2_2002/03_ch05_technical_systems p. 71] |
| dipole homogeneity / quad nonlinearity | 0.02 % / 0.03 % over 40 mm | Nagaitsev-Lebedev | [nagaitsev_lebdev_rcs p. 28-29] |
| integrated dipole uniformity | $<2\times10^{-4}$, relaxed to $5\times10^{-4}$ | Proton Driver II error study | [protondriver2_2002/01_ch01-03_layout_optics p. 33] |
| flatness at $x_0$ = 3 in | $3\times10^{-4}$ dipoles, $3\times10^{-3}$ quads; dipole $|B^{(2)}/B| < 0.1$ m$^{-2}$ (0.3 units), $|B^{(4)}/B| < 214$ m$^{-4}$ (0.04 units); quad $|G^{(2)}/G| < 1$ m$^{-2}$ (3 units), $|G^{(3)}/G| < 41$ m$^{-3}$ (1 unit) | Proton Driver II | [protondriver2_2002/01_ch01-03_layout_optics p. 33] |
| alignment | quad $\sigma_X = \sigma_Y$ = 0.2 mm; dipole roll 0.2 mrad, relaxed to 0.5 mrad | Proton Driver II | [protondriver2_2002/01_ch01-03_layout_optics p. 32-33] |
| multipole tolerances | $10^{-4}$ lattice dipoles and quads; $10^{-3}$ transfer-line, chicane magnets, chromatic sextupoles; $10^{-2}$ correctors | Wei | [wei_ring_design/01_p001-028 p. 22] |
| allowed multipoles | $2m(2k+1)$ for a $2m$-pole: dipole sextupole, decapole; quad 12-pole, 20-pole | Wei | [wei_ring_design/01_p001-028 p. 21] |
| transfer-function spread | SNS solid-core dipoles 0.165 % as built, 0.010 % after shimming (tens of µm at pole base or back leg) | Wei | [wei_ring_design/01_p001-028 p. 21] |
| measured quad multipoles | J-PARC MR R&D quad $b_3 \approx 1\times10^{-3}$ constant with current (mechanical), others $< 2\times10^{-4}$ | | [jparc_tdr/10_sec3.3_mr_components p. 530] |
| dipole integrated-field uniformity | $1\times10^{-4}$ over the beam (beam sized for twice the expected emittances), deviations predominantly sextupole | Main Injector | [main_injector_1994/04_ch3.1a_magnets p. 146] |
| dipole strength spread | rms $10\times10^{-4}$ (with 0.030 T m trims gives 1 mm orbit); achieved $\sigma$ = 4.5 units on six R&D 6 m dipoles (flat-coil $\sigma$ about 5 units); acceptance 2 $\sigma$ inner / 3 $\sigma$ outer limit, about 15 units; systematic 4 m / 6 m ratio error $5\times10^{-4}$ tolerated; R&D 4 m dipoles came out 8 units strong (2 to 3 laminations too long) | Main Injector | [main_injector_1994/04_ch3.1a_magnets p. 150, 165, 169] |
| strength control in production | packing factor by constant stacking pressure (worst case $15\times10^{-4}$ packing variation gives $1\times10^{-4}$ strength); length to half a lamination ($1.25\times10^{-4}$ for 6 m); lamination "recipes" per half core averaging gap and permeability; sorting of strong/weak dipoles into pairs 360° (or 180° for two strong) apart in 90° cells | Main Injector | [main_injector_1994/04_ch3.1a_magnets p. 165] |
| dipole longitudinal body-field variation | up to $\pm20\times10^{-4}$ along the magnet (16 in periodicity from half-core welding), no significant impact | Main Injector | [main_injector_1994/04_ch3.1a_magnets p. 153, 156] |
| quad strength | random rms 12 units acceptable (tracking); MR quads $\sigma$ 24 units, narrowed by selecting the middle two-thirds and putting high and low halves on different buses; systematic long/short mismatch 10 units negligible, 25 tolerable | Main Injector | [main_injector_1994/05_ch3.1b_magnets p. 188, 191, 196-197] |
| quad octupole | wanted between +1 and +3 units (slow extraction and stability) | Main Injector | [main_injector_1994/05_ch3.1b_magnets p. 188] |
| alignment | 0.25 mm rms all magnets and BPMs, dipole roll 0.5 mrad: uncorrected rms orbit 5.0 mm H, 3.9 mm V (20 seeds), corrector need about 50 µrad | Main Injector tracking | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27-28] |
| sag | quarter-point supports reduce 6 m dipole sag from 2.8 mm to 0.5 mm; allowed 1.0 mm | Main Injector | [main_injector_1994/05_ch3.1b_magnets p. 182] |
| transfer-line permanent magnets | strength 0.1 % (dipoles), 0.2 % (gradient), 0.6 % (quads); field defect 10 units at 25.4 mm; temperature coefficient $\pm$0.01 %/°C after compensation | MI 8 GeV line | [main_injector_1994/06_ch3.1c_magnets p. 231-233, 245] |
| existing Booster gradient | within about $\pm$1 % of nominal over about $\pm$1.7 to 1.9 in (read from figure) | | [booster_1973/01_p001-053 p. 18] |
| tracking | $\Delta\nu < 0.01$ (Proton Driver II); better than $10^{-3}$ (Wei) | | Section 3 |
| current regulation | Booster: $\Delta I/I < 10^{-4}$ at maximum (RF capture in the MR), $2\times10^{-4}$ at minimum; PIP-II: regulation about 1/4000, needs $10^{-4}$ injection-field stability for longitudinal painting; J-PARC prototype $10^{-4}$; J-PARC MR (slow): ripple $< 10^{-6}$, tracking and stability $< \pm5\times10^{-5}$ | | [booster_1973/01_p001-053 p. 41]; [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76-77]; [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 440]; [jparc_tdr/10_sec3.3_mr_components p. 533] |

AC field measurement: rotating harmonic coils have been used at 15 Hz on Booster gradient magnets; for separated-function dipoles a short (0.5 to 1.0 m) coil on a rigid curved form, displaced $\pm$50 mm to map the GFR [protondriver2_2002/03_ch05_technical_systems p. 72]. Booster: no room for field measurement in the ring aperture, so a reference magnet in series in the gallery is measured [booster_1973/01_p001-053 p. 40]. Main Injector production measurement (DC excitation curves, every magnet): curved 7.32 m 16-turn flat coil for strength and field shape (bucked against a reference coil), NMR/Hall point scan (NMR only above about 1.0 T and in low-gradient regions), 6.6 m curved rotating coil for harmonics; two to three shifts per dipole; quadrupoles with a rotating Morgan coil and a stretched wire for magnetic centre [main_injector_1994/04_ch3.1a_magnets p. 166-168; main_injector_1994/05_ch3.1b_magnets p. 194-196].

Note (not in source, Proton Driver II): $1/\rho = 1.5\,\mathrm{T}/29.7\,\mathrm{T\,m}$ = 13 units; curvature terms in curved dipoles are small compared with the error fields unless dipoles are built extraordinarily well [protondriver2_2002/01_ch01-03_layout_optics p. 33].

## 12. Non-resonant supplies (slow-cycling rings)

For comparison with the resonant RCS systems:
- J-PARC MR (3.64 s trapezoid: 0.17 s injection flat, 1.9 s acceleration, 0.7 s flat top, 0.87 s deceleration): peak active power +105 / $-66$ MW, dissipation 29.7 MW at 50 GeV; line fluctuation handled by a flywheel generator and IGBT/IEGT supplies with no reactive power; dipole supply in 6 units of about 5 kV and 10 MW, midpoints grounded to keep magnet terminals below 3 kV; 1 MW IGBT prototype with 128 kHz chopper, ripple $10^{-5}$ to $10^{-6}$, tracking $2.5\times10^{-4}$ [jparc_tdr/10_sec3.3_mr_components p. 532-538].
- Main Injector: ramp rate limited by rectifier voltage (bend bus 12.0 kV ramp, $-10.8$ kV invert; quad buses 2.9 / $-2.6$ kV); a 1.0 s cycle (600 GeV/s) needs twice the bend voltage; doubling the ramp rate doubles the inductive voltage across each magnet [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 205, 207-208]. MI handbook details [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 277-290; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 21-24]:

| item | value |
|---|---|
| dipole bus | 344 dipoles in a folded loop, 0.67 H at low frequency, 0.265 $\Omega$ at 40 °C (Ch. 3.3) or 0.30 $\Omega$ (Ch. 2.2; Title I 0.32), 9375 A max, about 5000 A rms (cooling-water limit) |
| dipole supplies | 12 x 1000 V, 5000 A rms, 12-pulse, in series, two per service building, spaced at equal impedance (25 6-m-dipole equivalents apart) to minimize voltage to ground; about 12 kV peak (11,500 V ramp, $-10,700$ V invert) |
| quadrupole buses | F and D, each 0.15 H, 0.55 $\Omega$, 3630 A max, 2500 V peak from 3 x 850 V supplies, plus a transistor-regulated injection supply |
| sextupole loops | 2 x 54 magnets, 750 V, 350 A peak, 250 A rms per loop |
| ramp | 270 GeV/c/s (about 3.1 T/s), reached at 39 GeV after a 1200 GeV/c/s$^2$ parabola; above 40 GeV the 12 kV limit and above 100 GeV the 120 MVA feeder peak force a lower rate (225 GeV/s at 100 GeV, 120 GeV/s at 144 GeV) |
| cycles | 1.4667 s (120 GeV, antiproton production) to 4.0 s (150 GeV collider injection), multiples of the 15 Hz Booster period |
| magnet model | 6 m dipole: five-terminal network, coil bus about 2 mH, valid to 10 kHz; inductance vs current measured to include saturation in the supply voltage estimate |

Note (not in source): $V = L\,dI/dt + IR$; at 270 GeV/c/s, $dI/dt \approx$ 16.9 kA/s and $L\,dI/dt \approx$ 11.3 kV (source page note). For scale, a 20 Hz sine ramp of the same bus would need $\omega L I_{ac} = 2\pi\cdot20\cdot0.67\cdot4700 \approx$ 400 kV, which is why an RCS uses resonant networks with many cells (Section 10). The MI supplies do not apply to a 20 Hz ring; the useful pieces are the equal-impedance supply spacing to limit voltage to ground and the measured magnet impedance model.
- Tang: bridge rectifiers with local storage work below 10 Hz [tang_ring_design p. 19-20].

## Consequences for the Booster replacement

Requirement by requirement from `master_prompt.txt`. All numbers marked as arithmetic are Notes (not in source).

1. **Circumference 474.2 m.** With 24 or so dipoles and the required bend length (Section 2), dipoles take 124 m (1.5 T) to 155 m (1.2 T), i.e. 26 % to 33 % of the ring; at 1.4 T 133.1 m (28 %). Proton Driver II is the only reference design at exactly 474.2 m; its magnet inventory (20 x 5.646 m + 10 x 1.188 m dipoles at 1.5 T, 88 quads of 1.13 to 1.26 m) is the closest template [protondriver2_2002/03_ch05_technical_systems p. 76], but it needs about 8.9 m more dipole length to meet 1.4 T (arithmetic).
2. **Realistic conventional magnets, peak dipole below 1.4 T.**
   - 1.4 T is inside the range the references treat as feasible (Proton Driver II 1.5 T at 15 Hz; Wei's frontier 1.5 T up to 50 Hz), but above the "typical" 1.2 T [wei_ring_design/01_p001-028 p. 21] and the "about 1 T" linear-inductance rule [tang_ring_design p. 19]. A design at 1.4 T and 20 Hz has no direct precedent in the references; the closest are Proton Driver II (1.5 T, 15 Hz, 101.6 mm gap, 2 % tracking error at full field, active correction) and J-PARC (1.1 T, 25 Hz, 210 mm gap, inductance 0.6 % below linear at 1.1 T and 14 % at 1.4 T).
   - Static saturation evidence (Main Injector, slow ramp, low-carbon steel, 50.8 mm gap; Section 3.5): at 1.37 T the dipole is at 98.7 % of its ideal transfer function, saturation "begins at the pole edges", the sextupole is $-2.1$ units and the $10^{-4}$ good field (sextupole subtracted) is still $\pm$37 mm; at 1.72 T these become 92.7 %, $-10.8$ units and $\pm$25 mm [main_injector_1994/04_ch3.1a_magnets p. 146-156]. So 1.4 T in a 50 mm gap H-dipole sits at the knee: still usable with field quality near $5\times10^{-4}$ over $\pm$40 mm, but with a current-dependent sextupole and a few-per-mille loss of transfer function that a dipole-quadrupole tracking budget must absorb. Si-Fe RCS steel saturates earlier than the MI steel (Section 3.5), and at 20 Hz the dynamic effects come on top. A gap larger than 50 mm moves the knee lower in field for the same pole design (J-PARC 210 mm: inductance 3 % low at 1.2 T, Section 3.1).
   - Arithmetic: choosing 1.2 to 1.3 T instead of 1.4 T costs 10 to 22 m more dipole length (143 to 155 m vs 133 m). This is the main lever between field risk and free straight-section length.
   - Quadrupoles: keep pole-tip fields at or below about 0.84 T (Proton Driver II) or 0.75 T (J-PARC large bore, 1 % linearity); with gradients near 10 T/m that allows bore radii up to about 84 mm; Proton Driver II limit 10 T/m [protondriver2_2002/01_ch01-03_layout_optics p. 24]. The MI quad (41.74 mm pole radius) starts to saturate above about 16 T/m, a pole tip of about 0.68 T, and runs to 0.82 T at 19.6 T/m with about 1 to 2 % gradient loss [main_injector_1994/05_ch3.1b_magnets p. 187, 191-192; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 190]. Padidar's 35.6 T/m ($K_1$ = 1.2 m$^{-2}$) is not supported even by the slow-cycling MI quads (19.6 T/m at a 41.74 mm radius; 35.6 T/m at that radius would be a 1.49 T pole tip, my arithmetic).
   - Sextupoles: budget for the dipole saturation sextupole and the chamber eddy sextupole in the chromaticity correction; in the MI these more than doubled the required sextupole strength at a ramp of only 3 to 4.5 T/s [main_injector_1994/05_ch3.1b_magnets p. 200].
   - Plan for a tracking correction: independent trim quadrupoles or trim windings (Proton Driver II active system for 2 %; Nagaitsev-Lebedev $\pm$1 to $\pm$2.6 % trims), and a tune-error budget $\Delta\nu < 0.01$ with $|\xi|$ of 10 to 25.
3. **Stable Twiss.** Not set by magnets, but magnet errors feed it: tracking errors shift tunes by $\xi\,\Delta(G/B)/(G/B)$ (Section 3); a lattice with small natural chromaticity is less sensitive. Rectangular-bend edge focusing must be included if dipoles are curved with parallel ends [protondriver2_2002/01_ch01-03_layout_optics p. 24].
4. **Spacing between components.** Magnet-related lengths to count in drifts: coil-end overhang (Proton Driver II about 0.30 m per end, arithmetic from 6.325 vs 5.72 m coil), end fields (J-PARC about 0.13 m per end at 210 mm gap; J-PARC MR 44 to 57 mm beyond the core at 106 mm gap), end plates (J-PARC 30 mm). Main Injector (50.8 mm gap): dipole ends add 1.6 to 4.2 mm of effective length per end; two dipoles in a half-cell sit about 30 mm apart end to end with only 0.6 units of interference at 1.72 T; quadrupole ends add 28 mm per end beyond the laminations; physical vs steel lengths: sextupole 0.533 vs 0.457 m, trim dipole 0.432 vs 0.305 m, 3Q120 quad 3.35 vs 3.05 m, Lambertson 3.05 vs 2.80 m, C-magnet 3.73 vs 3.33 m, permanent magnets magnetic + 0.127 m [main_injector_1994/04_ch3.1a_magnets p. 139, 162-163; main_injector_1994/05_ch3.1b_magnets p. 188, 205, 209; main_injector_1994/06_ch3.1c_magnets p. 217, 220, 223, 229]. Spacing rules in `vacuum_chambers_and_component_spacing.md` (Proton Driver II 0.47 m quad-quad, 0.85 m quad-dipole; Padidar 0.2 m; Wei iron-to-iron at least the pole-opening diameter).
5. **0.8 to 8 GeV.** Field ratio 6.075 (Booster 13.8, J-PARC 4.0, Proton Driver II 7.3). At 1.4 T the injection field is 0.2305 T, well above remanent-field levels (MI low-coercivity dipole: about 10 G, i.e. 0.4 % of 0.23 T; the down ramp sets the remanent state, Section 8.7) [main_injector_1994/04_ch3.1a_magnets p. 158-159]; $\alpha = I_{ac}/I_{dc}$ = 0.717, which tightens the J-PARC tracking tolerances (Section 3.2).
6. **No transition crossing.** No direct magnet consequence; the lattices that avoid transition use more quadrupoles (Nagaitsev-Lebedev 130 to 132 quads, Chou 96, Proton Driver II 88, Padidar 216), so the quad table and the per-quad electrical data (Section 5.3) are the inputs for the cost and voltage of a quad-rich lattice.
7. **Ramp rate of at least 20 Hz.**
   - Peak dB/dt at 20 Hz (pure sine): 63 T/s (1.2 T) to 73.5 T/s (1.4 T); J-PARC runs 65 T/s at 25 Hz; Wei's typical limit is about 50 T/s. A 12.5 % second harmonic brings the up-ramp to 46 to 54 T/s, but raises the down-ramp to 77 to 89 T/s, which sets the magnet voltage. Dual-harmonic magnet supplies have not been built according to Tang [tang_ring_design p. 16]; Proton Driver II planned a test [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231-232].
   - Voltage per turn 738 kV (pure sine, 20 Hz), 538 kV with the second harmonic (arithmetic); independent of the field choice. See `rf_acceleration_and_ramp.md`.
   - Losses: conductor eddy loss scales as $f^2B^2$; at 20 Hz and 1.4 T a solid copper coil like Proton Driver II's would lose about 1.78 x (1.4/1.5)$^2$ = 1.55 times its 15 Hz eddy part (arithmetic); J-PARC's experience says stranded conductor is needed for large gaps at 25 Hz. Laminations 0.35 to 0.5 mm; the Halbach eddy time constant scales as $t^2$, and the MI's 1.52 mm laminations ($\tau \approx$ 50 ms) are unusable at 20 Hz, while 0.35 to 0.635 mm give about 0.7 to 9 ms (Section 8.7). The MI's solid 25.4 x 101.6 mm copper bars and 1.5 mm 316L beam pipe are slow-ramp choices and do not carry over (Sections 8.3, 8.6).
   - Resonant network: capacitance scales as $1/f^2$; capacitor voltage rises about 32 % from 15 to 20 Hz at fixed current (PIP-II). Keep cells small enough for the voltage to ground: Booster 700 V (coils in vacuum), Proton Driver II 3 kV, J-PARC up to 6.3 kV, Tang 10 kV maximum. Magnet peak voltage $\omega LI_{ac}$ grows by 4/3 from 15 to 20 Hz.
   - Stored energy for 133 m of 1.4 T dipole with a 100 mm gap and 380 mm pole: about 5 MJ (estimate, Section 4.3), comparable to Proton Driver II (7.2 MJ total) and J-PARC dipoles (5.2 MJ). With an MI-like 50.8 mm gap: about 1.3 MJ (estimate, Section 4.3).
   - Power system: the MI-type rectifier ramp (about 3 T/s, voltage-limited) is 20 to 25 times too slow; a 20 Hz ring needs resonant networks (Section 10). The MI design shows the value of placing supplies at equal-impedance points to limit voltage to ground (Section 12).
8. **Injection straight of at least 8 m.** No magnet constraint beyond the ring dipole field: the higher the dipole field, the shorter the bend length and the more room for straights. Lorentz stripping limits on injection-region magnets are in `injection_straight_and_h_minus_injection.md`.
9. **10 ft tunnel with aisle.** Magnet widths: Booster 457 mm, Nagaitsev-Lebedev about 440 mm, Proton Driver II dipole 1270 mm and quad 698 mm, J-PARC RCS 1400 to 1530 mm. A 1.4 T dipole with a 100 mm gap is about 1.3 m wide in the Proton Driver II design; a smaller gap (40 to 75 mm, Nagaitsev-Lebedev or Chou) gives a much narrower magnet. The MI dipole, 50.8 mm gap at 1.72 T, is 559 mm wide x 813 mm high (17 t for 6.1 m); MI quad 3Q120 iron 432 x 381 mm; MI horizontal trim dipole 296 x 219 mm; MI 8 GeV line permanent gradient dipole 241 x 191 mm [main_injector_1994/04_ch3.1a_magnets p. 139, 142; main_injector_1994/05_ch3.1b_magnets p. 210; main_injector_1994/06_ch3.1c_magnets p. 217, 236]. Chokes and capacitors: in the Booster they sit in the girder under the magnets; at J-PARC the chokes are outdoor equipment. See `booster_tunnel_and_footprint.md`.
10. **Minimize peak beta.** Smaller peak beta allows smaller gaps and bores, which reduces stored energy, voltage and eddy loss (Eldred-Valishev: magnet size scales with aperture squared to cubed; $\chi = \max\beta/\rho^2$ sets chamber eddy heating) [eldred_valishev_rcs p. 15-16]. Requirement 10 and requirement 2 pull in the same direction.

## Open points and gaps in the references

- **No measured data at 1.2 to 1.4 T and 20 Hz.** The references give a computed inductance curve to 1.4 T for one 210 mm gap dipole (J-PARC) and a computed tracking curve to 1.5 T for one 101.6 mm gap design at 15 Hz (Proton Driver II). There is no measured inductance, tracking or loss curve for a 1.4 T, 20 Hz dipole with a gap of 50 to 100 mm. The Main Injector gives measured static excitation and field-shape data through 1.4 T for a 50.8 mm gap, but in low-carbon steel with 1.52 mm laminations and a slow ramp; no source gives the equivalent for Si-Fe laminations of 0.35 to 0.5 mm.
- **Conflicting field statements.** Wei states J-PARC 3 GeV RCS dipoles at 1.4 T and 25 Hz [wei_ring_design/01_p001-028 p. 20]; the J-PARC TDR gives 1.1 T [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428; jparc_tdr/12_ch10a_parameter_list p. 742]. Eldred-Valishev attribute the 1.4 T limit to "ferrite dipole" saturation without further explanation [eldred_valishev_rcs p. 11]. Padidar's 1.4 T is justified by a comparison with the slow-cycling Main Injector [padidar_lattice_optimization p. 4], not by RCS data; the MI handbook confirms the MI dipole field at 120 GeV is about 1.37 T [main_injector_1994/04_ch3.1a_magnets p. 156]. Wei's 1.2 T and 50 T/s are stated as typical without derivation [wei_ring_design/01_p001-028 p. 21].
- **Inconsistencies inside sources** (listed with the tables): J-PARC dipole core 2.77 vs 3.0 m and radius 12.578 vs 11.5985 m; J-PARC quad gradients (4.63 vs 4.08 T/m) and inductances between chapters; Proton Driver II dipole length 5.72 vs 5.646 m, stored energy 0.063 MJ vs 241 kJ, turns per pole, cell type b inductance 27.9 vs 24.5 mH; Nagaitsev-Lebedev injection field and quad length/gradient between tables, 130 vs 132 quads; Booster sextupole 9.15 vs 15 kG/m. Main Injector: dipole bus resistance 0.265 $\Omega$ (Ch. 3.3) vs 0.30 $\Omega$ (Ch. 2.2); Halbach $\Delta B$ printed 0.06 T vs $\dot B\tau/3$ = 0.075 T; quad gradient 15.7 T/m at 2900 A (text) vs about 16.5 T/m from the IQC010 transfer-function plot; IQC/IQD effective and steel lengths not reproducible from the stated ratio and 28 mm end length; sextupole inductance 2.8 mH (Table 3.1-9) vs 0.95 mH (Table 3.1-10); sextupole ramp peak 331 A vs 300 A design; measured steel permeability and coercivity histograms partly outside the specification; the 4 turns per pole of the quad table vs 8 conductor cross sections per pole on the drawing [main_injector_1994/05_ch3.1b_magnets p. 178, 186-192, 201, 205, 208; main_injector_1994/04_ch3.1a_magnets p. 159; main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 278; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 21].
- **Not covered by any source:** a resonant network design at exactly 20 Hz for a new ring (only the conversion of the existing Booster); measured core loss of thin steel at 20 Hz with DC bias above 1.5 T; a built dual-harmonic magnet supply; quadrupole designs for an RCS between 10 and 18 T/m with measured tracking; magnet costs (the Proton Driver II cost appendix was not ingested); radiation lifetime of coil insulation for a 0.8 to 8 GeV ring beyond the Nagaitsev-Lebedev absorber numbers.
- **Sextupole strength convention** ($B''$ vs $B''/2$) is not stated by J-PARC, Nagaitsev-Lebedev or the Main Injector handbook.
- **Lamination eddy-current constants.** The only quantitative model (Halbach, MI) omits the steel conductivity and uses $\mu_r$ = 10000; the two estimates of $\tau$ in Section 8.7 differ by a factor 4. No source gives conductivity or incremental permeability of the Si-Fe steels used in RCS magnets.
- **Main Injector material that is not RCS material.** MI lamination thickness, conductor, beam pipe and power supplies are slow-ramp designs; they are on this page for saturation, field-quality, end-field and tolerance data only. The MI handbook does not discuss AC losses or resonant excitation.
- **Field-quality budgets for 20 Hz** (eddy-current sextupole in whatever chamber is chosen) depend on the chamber choice, see `vacuum_chambers_and_component_spacing.md`.
