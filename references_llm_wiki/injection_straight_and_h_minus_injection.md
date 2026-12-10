---
topic: injection_straight_and_h_minus_injection
scope: Injection at 0.8 GeV - the beam delivered by the PIP-II linac and its transfer line (BTL) matching to the ring, H- charge-exchange injection and painting (methods, painting magnets, waveforms), Lorentz and excited-H0 stripping field limits with the measured fit constants, stripping foil (thickness, heating, scattering emittance growth), losses and absorber, optics wanted at the foil, symmetric 4-bump chicane and other bump layouts element by element, and the injection straight of every design in the references.
sources: [pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/04_ch06-12_loss_injection_civil, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/13_ch10b_parameter_list, eldred_valishev_rcs, nagaitsev_lebdev_rcs, tang_ring_design, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, booster_1973/01_p001-053, booster_1973/03_p098-122, booster_rookie_book/01_p001-046, chou_rcs, padidar_lattice_optimization, bar_rf_booster_tunnel, carneiro_stripping, johnson_pip2_injection, syphers_eldred_rcs_design, eldred_shiltsev_sc]
updated: 2026-12-10
---

# Injection straight and H- injection at 0.8 GeV

## What this page covers

This page serves requirement 8 of `master_prompt.txt` ("at least one straight section for injection of at least 8 m") and requirement 14 ("$D_x' = 0$ at the centre of the injection section, a symmetric injection design with a 4-bump chicane whose fields obey the H- stripping limit; painting magnets with realistic parameters; matching of the PIP-II BTL to the ring beta functions; painting to a reasonable emittance"). It also gives the injection-related input to requirements 2, 4, 7, 9, 11, 12, 13 and 16. It gives:

- the beam the PIP-II linac delivers at 0.8 GeV and the end of the BTL (Section 1);
- the principle of H- charge-exchange injection and the functions that the injection straight must hold (Section 2);
- the Lorentz-stripping law for H- with the three measured fit-constant sets, evaluated at 0.8 GeV, the excited-H0 stripping limit, and the field limits on every magnet the H- or H0 beam passes (Section 3);
- the stripping foil: thickness, hits, heating model, temperature limits, scattering emittance growth, geometry, electrons (Section 4);
- transverse and longitudinal painting, the painting magnets and waveforms, injection timing on the ramp (Section 5);
- the optics wanted at the foil: beta, alpha, dispersion, the foil-matching criterion for the injected beam, BTL matching, phase advances to painting magnets and to collimators, optics perturbation by the bumps, apertures (Section 6);
- every injection layout in the sources, element by element with lengths and fields, including the final PIP-II 6.82 m L11 insert and a 2 GeV 17 m four-magnet chicane (Section 7);
- a comparison table of the injection straights of all designs (Section 8);
- injection losses, absorber/dump, shielding and instrumentation (Section 9);
- a length budget of what must fit in the straight and a sizing recipe for a symmetric 4-bump chicane (Section 10).

Neighbouring pages (material here is a short statement with the key numbers):

- `existing_booster_rf_injection_extraction.md`: the present Booster injection hardware in operation and its history in full (including the status of the PIP-II CFM, ORBUMP magnet and ORBUMP power supply hardware).
- `existing_booster_lattice_and_magnets.md`: the present FOFDOOD lattice and its long straights.
- `space_charge_apertures_and_beam_parameters.md`: painted emittance as a beam parameter, Laslett tune shift and tune spread at 0.8 GeV, bunching factor, aperture formulas. This page gives only the painted emittance numbers needed to size the foil, the painting magnets and the matching.
- `collimation_and_beam_loss.md`: the collimation systems that follow the injection point, loss limits per metre.
- `magnets_rapid_cycling.md`: pulsed and DC magnet technology (bump magnets, septa).
- `vacuum_chambers_and_component_spacing.md`: flanges, bellows, valves, ceramic chambers.
- `rf_acceleration_and_ramp.md`: RF capture, ramp shape and RF real estate that competes for straight space.
- `extraction_and_downstream_requirements.md`: extraction straights and kicker/septum hardware.
- `reference_lattices.md`, `lattice_design_principles.md`: the full lattices from which the injection straights below are taken.
- `booster_tunnel_and_footprint.md`: tunnel cross-section, which limits the transverse size of injection line, dump and shielding.

## Conventions and notation

- Energies are kinetic unless stated. H- rest energy 939.29 MeV, proton 938.27 MeV, electron 0.511 MeV. Magnetic rigidity $B\rho\,[\mathrm{T\,m}] = p\,[\mathrm{GeV}/c]/0.299792$.
- Fields in tesla (1 kG = 0.1 T). Integrated fields in T m (1 kG m = 0.1 T m; 1 kG cm = 0.001 T m). Source values in kG or G are converted; the original is kept where it helps to find it in the source.
- Emittances: normalized $\varepsilon_n = \beta\gamma\,\varepsilon$ unless stated, with the fraction (rms, 95 %, 99 %, 100 %) given. The sources write "π mm mrad" in different ways: PIP-II, Eldred-Valishev and Nagaitsev-Lebedev use normalized mm mrad without π; Proton Driver II writes "π mm-mrad" normalized; J-PARC writes un-normalized full emittances as "π mm mrad", where the number before π is the emittance in mm mrad (216 π mm mrad = 216 mm mrad un-normalized at 0.4 GeV; Note (not in source): about 220 mm mrad normalized, since $\beta\gamma = 1.017$ at 0.4 GeV).
- Twiss parameters: Courant-Snyder, $\alpha = -\beta'/2$ (MAD convention). $D_x$ is horizontal dispersion in m.
- Lengths of magnets: "magnetic length" is the effective field length; "flange-to-flange" (f-f) is the installed length including coil ends and flanges. "Free length" between two magnets is the space between their physical ends. The sources do not always say which length they print; this is stated where known.
- Coordinates: PIP-II uses $x$ positive inward and $y$ upward (right-handed) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59]. Other sources do not state a sign for $x$. Johnson gives absolute elevations in metres (site coordinates) for the vertical injection geometry [johnson_pip2_injection p. 10].
- Lorentz-stripping fits: the PIP-II CDR, Wei and Carneiro give the rest-frame lifetime $\tau_0 = (A/E)\exp(C/E)$. Carneiro writes $E$ in MV/cm and $A$ in s MV/cm; PIP-II writes $E$ in V/cm and $A$ in s V/cm; Wei writes the lab decay length directly in terms of $B$. Carneiro's Table 1 calls the second constant "$B$"; this page calls it $C$ to avoid confusion with the field [carneiro_stripping p. 9]. All three forms are converted to one another in Section 3.1.
- The Johnson deck (slides) is cited by slide number as "p. N". Values its source page marks "read from figure, approx." keep that marker here.
- "Fixed bump" or "chicane" = the closed-orbit bump that brings the circulating beam to the foil; "painting bump" = the bump that changes during injection. J-PARC calls these "shift" (SB, BMC) and "painting" (PB, BMP) bumps.
- Page numbers are PDF pages of the original documents as given in the source pages.

Kinematics used on this page (Note (not in source): computed from the rest energies above):

| Kinetic energy | Particle | $\gamma$ | $\beta$ | $\beta\gamma$ | $B\rho$ (T m) | Where used |
|---|---|---|---|---|---|---|
| 0.4 GeV | H- | 1.4259 | 0.7128 | 1.0164 | 3.185 | present Booster, J-PARC RCS |
| 0.6 GeV | H- | 1.6388 | 0.7922 | 1.2983 | 4.068 | Proton Driver II |
| 0.8 GeV | H- | 1.8517 | 0.8416 | 1.5585 | 4.883 | PIP-II, this project |
| 0.8 GeV | proton | 1.8526 | 0.8418 | 1.5596 | 4.881 | circulating beam at injection |
| 1.0 GeV | H- | 2.0646 | 0.8749 | 1.8063 | 5.659 | Eldred-Valishev RCS, linac upgrade |
| 2.0 GeV | H- | 3.1293 | 0.9476 | 2.9652 | 9.290 | Nagaitsev-Lebedev RCS |
| 8.0 GeV | proton | 9.526 | 0.9945 | 9.474 | 29.65 | extraction |

Note (not in source): at 0.8 GeV in a 474.2 m ring the revolution period is 1.879 µs (532.1 kHz); 0.55 ms is 292.6 turns. Each stripped electron has the H- velocity, kinetic energy $(\gamma-1)m_ec^2 = 0.435$ MeV, momentum 0.796 MeV/c, $B\rho = 2.66\times10^{-3}$ T m.

## Short answers for the designer

1. Injected beam: 0.8 GeV H-, 2 mA average after chopping (about 4 mA peak), 162.5 MHz bunches, 0.55 ms pulses (0.54 ms in one table) at 20 Hz, rms normalized transverse emittance ≤ 0.3 mm mrad, rms $\Delta p/p \approx 2.2\times10^{-4}$; 6.7×10¹² H- per pulse; 292 turns (0.55 ms), "about 300" [pip2_cdr/01_ch1-2.1_goals_linac p. 6, 7, 10] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 57].
2. Circulating beam after painting: 16 mm mrad normalized 95 % in both planes (simulated: 95 % within 17, almost 100 % within 23 mm mrad); 25 mm mrad normalized acceptance used for envelopes [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 58, 62].
3. Lorentz stripping law (rest-frame field $E = \beta\gamma c B$): mean lab decay length $\lambda = (2.47\times10^{-6}\ \mathrm{T\,m}/B)\exp[15.0\ \mathrm{T}/(\beta\gamma B)]$; the loss fraction in a magnet of length $L$ is $L/\lambda$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45] [wei_ring_design/01_p001-028 p. 14]. These are the Jason et al. 800 MeV constants; Carneiro also lists Keating et al. (800 MeV, $A = 3.073\times10^{-14}$ s MV/cm, $C = 44.14$ MV/cm) and Stinson et al. (50 MeV) [carneiro_stripping p. 9]; at 0.8 GeV and 0.35 T the three give 1.7, 2.3 and 2.3 ×10⁻⁷ /m (Note (not in source), Section 3.1). At 0.8 GeV: $3\times10^{-13}$ /m at 0.239 T, $2\times10^{-8}$ /m at 0.326 T, $1.6\times10^{-7}$ /m at 0.35 T, $6\times10^{-6}$ /m at 0.40 T, $1\times10^{-4}$ /m at 0.45 T, $9\times10^{-4}$ /m at 0.50 T (Section 3.2, Note (not in source)).
4. Field limits used by the sources at 0.8 GeV: transfer-line bends 0.239 T (loss $3\times10^{-13}$ /m); C-dipole (last line magnet) 0.326 T, must stay below 0.4 T; chicane dipoles the H- passes 0.3496 T; the present 400 MeV system scaled to 0.8 GeV would need 0.45 T in the centre dipole, called unacceptable [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45, 54, 56-57]. Rule derived on this page (Note (not in source)): for ≤ 1×10⁻⁶ loss in a 0.5-2 m magnet keep $B \le$ 0.36-0.38 T; for ≤ 1×10⁻⁷ keep $B \le$ 0.33-0.35 T (Section 3.2; Keating constants give limits about 0.004 T lower than Jason). The final PIP-II design states "Lorentz stripping in ORBUMP not an issue" but prints no ORBUMP field [johnson_pip2_injection p. 9]. At 2 GeV the Syphers-Eldred RCS limits the inflector and inner chicane dipoles (the magnets the H- crosses) to 0.17 T, "well below 1e-6 /m", while the outer chicane dipoles that only the circulating protons cross run at 0.34 T [syphers_eldred_rcs_design p. 34]; Note (not in source): 0.17 T at 2 GeV is the same rest-frame field as 0.323 T at 0.8 GeV.
5. Excited H0 from the foil are stripped in downstream fields. J-PARC keeps bump fields near 0.2 T at 0.4 GeV so that only $n \ge 6$ states (1.36 % of the H0) are stripped; the rest go to the dump [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144-145]. Note (not in source): the same rest-frame field occurs at 0.13 T at 0.8 GeV.
6. Foil: carbon, 600 µg/cm² in PIP-II (< 0.1 % H0, negligible H-; 400 µg/cm² would still work) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61]; at least 380 µg/cm² needed for 99 % stripping at 0.8 GeV, scaling as $\beta^2$ [eldred_valishev_rcs p. 24]. The present 0.4 GeV Booster uses 380 µg/cm² [eldred_shiltsev_sc p. 7].
7. Foil temperature for the PIP-II Booster case: 640 °C peak (PIP-II CDR), 830 K (Eldred-Valishev model) or about 628 K (Syphers-Eldred Fig. 14, 6.6×10¹²); "foil heating not an issue" in the final PIP-II design [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63] [eldred_valishev_rcs p. 22] [syphers_eldred_rcs_design p. 34] [johnson_pip2_injection p. 9]; carbon sublimates above about 1800 K; at 1950 K a foil loses 50 µg/cm² in about a year, at 2150 K in about a week [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63] [eldred_valishev_rcs p. 22-24]. The heating rate scales as $N/(\varepsilon_n\sqrt{\beta_x\beta_y}\,C)$ (Eq. 5.4 below).
8. Beta at the foil: present Booster long straight $\beta_x = 6.17$ m, $\beta_y = 20.03$ m, $\alpha_x = -0.095$, $\alpha_y = -0.028$, $D_x = 2.18$ m, $D'_x = 0$ (product 124 m²) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] (Johnson: $\beta_y = 20.3$, $\alpha_x = -0.09$, $\alpha_y = -0.022$ in one place, the CDR values in another [johnson_pip2_injection p. 11]). Foil scattering grows the rms normalized emittance per foil passage by $\Delta\varepsilon \approx \beta\gamma\,(\beta_{x,y}/2)(l/X_0)(13.6\,\mathrm{MeV}/\beta pc)^2[1+0.0038\ln(l/X_0)]$ [eldred_shiltsev_sc p. 7]; Note (not in source): at 0.8 GeV with 600 µg/cm² this is $1.28\times10^{-3}\,\beta$ mm mrad per passage ($\beta$ in m), 0.026 mm mrad at $\beta_y = 20$ m, so scattering wants small β while foil heating wants large β (Section 4.7). Proton Driver II chose $\beta_x \approx \beta_y \approx 10$ m as a compromise between foil heating (wants large β) and multiple-scattering emittance growth (wants small β) [protondriver2_2002/01_ch01-03_layout_optics p. 23]. Nagaitsev-Lebedev raised $\sqrt{\beta_x\beta_y}$ at the foil from 5.5 to 20.5 m to cut foil heating by more than 10 [nagaitsev_lebdev_rcs p. 3]. Eldred-Valishev used $\beta_x\beta_y = 320$ m² at 1 GeV [eldred_valishev_rcs p. 22].
9. Dispersion at the foil: zero in Proton Driver II, J-PARC, Nagaitsev-Lebedev, SNS, CSNS (dispersion-free straights); 2.18 m in the present Booster, where it shifts the linac spot by $D_x\,\Delta p/p = 1.5$ mm for the longitudinal-painting offset [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59-60]. The linac beam is matched with zero dispersion at the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]; the final PIP-II BTL optics also end with $D \approx 0$ at the foil while the ring has $D_x \approx 2.2$ m there, and the deck does not discuss the dispersion mismatch [johnson_pip2_injection p. 8, 12]. Requirement 14 asks for $D_x' = 0$ at the centre of the injection section; the present Booster has $D'_x = 0$ at the foil, and every dispersion-free straight has it trivially.
10. Phase advance: painting kickers on each side of the foil about 180° apart to limit kicker strength [protondriver2_2002/01_ch01-03_layout_optics p. 23-24]; J-PARC vertical painting magnets in the line at π upstream of the foil [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142]; at least $2\pi/3$ from the foil to the first arc, with two-stage scattering collimators in it [eldred_valishev_rcs p. 18, 25].
11. The present Booster long straight is 5.6804 m flange-to-flange. The PIP-II 800 MeV insert (4 chicane dipoles, foil changer, 0.5 m absorber) fills it completely [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, 56] and gives about 4 MGy/yr on the downstream magnet (replacement every 5-7 years); lengthening the straight by 0.86 m (to about 6.54 m) cut this to 0.12 MGy/yr [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179]. Items listed as also needing room (correction package 0.6 m, vacuum bypass and valve 0.45 m, pumps 0.2 m, painting dipole 0.2 m, diagnostics 0.25 m) add 1.7 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]. Note (not in source): 6.54 + 1.70 = 8.24 m. The final PIP-II design (2024) lengthens L11 by 1 m to 6.82 m flange-to-flange by shortening the adjacent combined-function magnets by about 0.75 m; it holds 4 ORBUMPs, 2 spools, the foil changer, the absorber, a BMA corrector package, a sector valve, a pump-out port and 600 l/s ion pumps, with the painting magnets moved outside the straight [johnson_pip2_injection p. 9-10, 13].
12. Free drift between quadrupoles that holds the chicane and foil in other designs: J-PARC RCS about 6.9 m (fixed bump over 5.8 m) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142] [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]; Nagaitsev-Lebedev 10.43 m [nagaitsev_lebdev_rcs p. 16]; SNS 12.5 m between doublet faces [wei_ring_design/01_p001-028 p. 15]; CSNS about 11 m between ring quads (read from figure, approx.) [tang_ring_design p. 13]; Eldred-Valishev minimum 6 m [eldred_valishev_rcs p. 18]. The whole injection region including painting bumps outside the quadrupoles spans about 18-23 m in J-PARC and about 20 m in Proton Driver II (Section 7).
13. Chicane magnets used: PIP-II 4 × 0.5585 m, 0.35 T, 40 mrad, 0.692 m flange-to-flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]; J-PARC 4 × 0.8 m (2 × 0.4 m), 0.22 T, 55 mrad at 0.4 GeV, gap 320 × 586 mm [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]; Nagaitsev-Lebedev 3 DC dipoles, outer 0.833 T, merging 0.20 T [nagaitsev_lebdev_rcs p. 16]; Syphers-Eldred (2 GeV) 4 magnets over a 17 m straight, inner pair 0.17 T with a 1 m gap holding the foil, outer pair 0.34 T, about 6 m between inner and outer magnets for painting magnets, H- line 58.2 cm from the circulating orbit at the straight entrance [syphers_eldred_rcs_design p. 34-35]. Final PIP-II: 4 ORBUMPs on one girder, powered by a 20 kA, 600 µs, 20 Hz switched-capacitor supply; fields and lengths not printed [johnson_pip2_injection p. 10, 26].
14. Closed-orbit offset at the foil: PIP-II CDR 45 mm (vertical), collapsing to about 28 mm during painting [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55]; final PIP-II 97 mm vertical ORBUMP bump plus 16 mm vertical painting, 113 mm in all, H- in the BTL 210 mm above the unbumped orbit [johnson_pip2_injection p. 8, 10]; Proton Driver II 27 mm horizontal (11.3 mm painting + 15.7 mm to leave the foil) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 97]; SNS 100 mm with 40 mm painting range [wei_ring_design/01_p001-028 p. 15]; J-PARC about 130 mm (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142].
15. Unstripped H- and H0 must be separated downstream of the foil (by a chicane dipole or a quadrupole) and sent to an absorber or a dump. PIP-II: absorber between the last chicane dipole and the next ring magnet, at least 0.5 m long at 800 MeV, about 200 W nominal (400 W in the shielding model) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56, 64] [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178].
16. Injection loss budget: PIP-II about 1.2 % (1 % miss the foil, 0.1 % not fully stripped, 0.1 % single scattering) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63]; Nagaitsev-Lebedev 4 %, dump and collimators designed for 10 % [nagaitsev_lebdev_rcs p. 17-18]; Proton Driver II design assumption 10 % at injection [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84].
17. Stripped electrons: two per H-, each 0.435 MeV at 0.8 GeV (Note (not in source)); about 18 W in PIP-II; they must be guided to a catcher [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]. J-PARC keeps the field near the foil below 0.012 T and puts the collector about 15 cm away [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 458].
18. Painting: PIP-II CDR paints horizontally with ring correctors outside the straight (6.1 mm) and vertically with the chicane (11 mm), along an ellipse, linac spot near a foil corner with foil edges 2.58σ away (1 % miss) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58-60]. The final PIP-II design uses anti-correlated painting (horizontal $\cos$, outside-in; vertical $1-\sin$, inside-out; linac beam fixed on the foil; about 0.55 ms) with 8 dedicated painting magnets outside the injection straight: horizontal ones in 4 short straights at $\beta_x \approx 32$-35 m (0.27-0.39 mrad), vertical ones in L10, L12 and the two ends of L11 at $\beta_y \approx 13$-20 m (0.19-0.78 mrad); one universal C-magnet, 70 mm gap, 0.0046 T m design (peak field about 0.018 T), ceramic beam pipe [johnson_pip2_injection p. 11, 16, 18-21]. Longitudinal: linac momentum offset $\Delta p/p = 7\times10^{-4}$, chopped window 55 % of the RF period, 7 synchrotron periods, bunching factor 2.5 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57].
19. Stability needed: linac energy better than $10^{-4}$ rms and ring field at injection about $10^{-4}$ pulse to pulse [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 51, 77]. Note (not in source): on a pure 20 Hz sine ramp from 4.881 to 29.65 T m, the field changes by $1.5\times10^{-3}$ between the centre and the ends of a 0.55 ms window centred on the minimum; this must be corrected (correctors, ramp flattening) or accepted in the painting.
20. Bumps perturb the optics: J-PARC edge focusing of rectangular bump magnets gives up to 0.05 vertical tune shift and +10 % vertical β [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 146]; Nagaitsev-Lebedev DC chicane gives a ±5 % vertical β wave, corrected with trims [nagaitsev_lebdev_rcs p. 16]; SNS budget ±0.004 (fixed chicane) and ±0.001 (painting bump) [wei_ring_design/01_p001-028 p. 25].
21. The highest activation in operating rings is at and just downstream of injection; quads and correctors just downstream of the foil need shielding and larger aperture [eldred_valishev_rcs p. 25]; the first quad downstream of the Nagaitsev-Lebedev dump has a coil lifetime of about 8 years [nagaitsev_lebdev_rcs p. 25].
22. Present Booster long-straight optics are set by the D magnets on both sides: $\beta_x \approx 6$ m, $\beta_y \approx 20$ m, $D_x$ 1.2-2.18 m depending on the source (Section 6.3).
23. The references contain no 0.8 GeV injection design with a straight longer than the 5.68 m Booster straight, except the lengthened PIP-II alternative (about 6.5 m) and the final PIP-II L11 (6.82 m) [johnson_pip2_injection p. 10]; all straights of 8 m or more are at other injection energies (0.4, 0.6, 1.0, 2.0 GeV). Syphers-Eldred state that "the length required for an appropriate H- injection straight (at least 1.4 GeV) cannot be accommodated by the Booster magnet layout or even the tunnel geometry" [syphers_eldred_rcs_design p. 9]; for 0.8 GeV the Booster tunnel hosts the PIP-II design.
24. Foil matching of the injected beam: choose linac Twiss at the foil with $\beta_L/\beta_B \ge (\epsilon_L/\epsilon_B)^{1/3}$ (unnormalized 95 % emittances; L = linac, B = ring painted beam), in practice $\beta_L = k\beta_B$, $\alpha_L = k\alpha_B$ with $k = (\epsilon_L/\epsilon_B)^{1/3}$ [johnson_pip2_injection p. 11]. PIP-II values: $k = 0.483$ (CDR, $\beta_{L} = 2.98$/9.67 m) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]; 0.525 in the specified values ($\beta_{L,x} = 3.24$ m, $\alpha_{L,x} = -0.0474$, $\beta_{L,y} = 10.7$ m, $\alpha_{L,y} = -0.0116$) and 0.486 in the plotted ones (3.0003 / 9.7401 m) [johnson_pip2_injection p. 11]; Nagaitsev-Lebedev 0.345 [nagaitsev_lebdev_rcs p. 19]. Linac dispersion and its derivative at the foil are zero [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60].
25. BTL matching: the last part of the PIP-II BTL has 8 quadrupoles that independently set the H and V Twiss at the foil and 6 dipole correctors that set the H and V position; the vertical dogleg (BVUP, BVDN) and a chute precede the injection insert; $\beta_x$ reaches about 55 m and $\beta_y$ about 18 m in the last 20 m and $D \approx 0$ throughout (read from figure, approx.) [johnson_pip2_injection p. 12, 14]. Note (not in source): to match the BTL to a new ring, only the four target values $(\beta_x, \alpha_x, \beta_y, \alpha_y)$ at the foil change (by the factor $k$ times the new ring Twiss), plus the dispersion target if the new ring has $D_x \ne 0$ at the foil; 8 quadrupoles leave margin for that.
26. Painting magnet sizing rule: put horizontal painting kickers at large $\beta_x$ and vertical ones at large $\beta_y$, outside the injection straight; this cut the PIP-II painting magnet from 0.0179 T m (450 A, 1.1 kV) to 0.0038 T m (112 A, 250 V) and, with a halved gap, 66 A / 120 V [johnson_pip2_injection p. 18-19]. Pulsed painting magnets need a non-metallic (ceramic) beam pipe: 1 mm Inconel gave ±10 % field errors across ±3 cm [johnson_pip2_injection p. 19].
27. Symmetric 4-bump sizing (Note (not in source), Section 10.2): an H- arriving parallel to the ring at twice the bump height (the final PIP-II geometry: 210 mm vs a 97-113 mm bump [johnson_pip2_injection p. 10]) crosses both upstream dipoles M1 and M2 at full field, so both need $B_2 \le$ about 0.35 T; with magnetic length $L_m$ the kick is $\theta = B_2 L_m/B\rho$ (40 mrad for 0.35 T × 0.5585 m at 0.8 GeV) and the bump height at the foil is $h \approx \theta d$ with $d$ the centre spacing of outer and inner dipole, so $d \ge h\,B\rho/(B_2 L_m)$: 2.5 m for $h = 100$ mm with PIP-II-size dipoles; the chicane alone then spans about 7 m.
28. Excited H0: the final PIP-II design states "excited states of H0 not an issue" [johnson_pip2_injection p. 9], while the J-PARC data scaled to 0.8 GeV suggest a 0.35 T dipole after the foil strips the $n \ge 5$ states (Section 3.4). The two have not been reconciled in the sources.
29. Waste beam: in the final PIP-II design H- missing the foil is the largest loss in L11, typically 1-2 % of 17 kW, i.e. 170-350 W into the in-ring absorber; large-angle foil scattering is next [johnson_pip2_injection p. 9].

## 1. The beam delivered by the PIP-II linac

### 1.1 Parameters

| Quantity | Value | Origin |
|---|---|---|
| Species, kinetic energy | H-, 800 MeV (one simulation run: 804.1 MeV) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10, 31] |
| Average current after chopping | 2 mA (averaged over a few µs) | [pip2_cdr/01_ch1-2.1_goals_linac p. 9, 10] |
| Peak current for Booster injection | about 4 mA (SC linac capable of up to 10 mA for a few µs) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10, 11] |
| Bunch frequency | 162.5 MHz (6.15 ns spacing) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10] |
| Pulse length | 0.55 ms (text); 0.54 ms (Table 1-1) | [pip2_cdr/01_ch1-2.1_goals_linac p. 6, 10] |
| Repetition rate, duty factor | 20 Hz, 1.1 % | [pip2_cdr/01_ch1-2.1_goals_linac p. 10] |
| Rms normalized transverse emittance at linac end | ≤ 0.3 mm mrad (simulated 0.25) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10, 40] |
| Rms normalized longitudinal emittance | ≤ 0.35 mm mrad = 1.1 keV ns (simulated 0.28) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10, 40] |
| Rms bunch length at linac end | 4 ps; lengthens in the transfer line | [pip2_cdr/01_ch1-2.1_goals_linac p. 10] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45, 57] |
| Rms momentum spread | $2.2\times10^{-4}$ | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49, 57] |
| Linac 95 % normalized emittance at the foil | about 1.5 mm mrad (p. 54); 1.8 mm mrad used as phase-space boundary (p. 60) | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, 60] |
| Linac emittance used for the final painting design | 0.3 π mm mrad normalized rms; 0.19236 unnormalized rms; 1.1541 unnormalized 95 % (= 6 × rms); a second statement "$\epsilon_i \simeq 6\times0.25\,\beta\gamma$" (about 1.5 unnormalized 95 %) | [johnson_pip2_injection p. 11] |
| Painted ring emittance (target) | 16 π mm mrad 95 % normalized = 10.259 π mm mrad unnormalized at 0.8 GeV, both planes | [johnson_pip2_injection p. 11] |
| Injected beam power (final design) | 17 kW (4.5 kW for the present 400 MeV, 15 Hz Booster) | [johnson_pip2_injection p. 8] |
| H- per pulse injected | 6.7×10¹² | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| Injected beam power | about 18 kW | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45, 63] |
| Turns injected | 292 (0.55 ms); "about 300" | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] [pip2_cdr/01_ch1-2.1_goals_linac p. 7] |

Note (not in source): 2 mA × 0.55 ms / e = 6.87×10¹², close to the printed 6.7×10¹²; 0.8 GeV × 6.7×10¹² × 1.602×10⁻¹⁹ J/eV × 20 Hz = 17.2 kW.

Maximum allowed rms normalized emittances along the linac (Table 2.2, ion-source current 2-5 mA) [pip2_cdr/01_ch1-2.1_goals_linac p. 10]:

| Location | Transverse (mm mrad) | Longitudinal (mm mrad) |
|---|---|---|
| Ion source | 0.14 | - |
| RFQ entrance | 0.18 | - |
| RFQ exit | 0.20 | 0.28 |
| MEBT exit | 0.23 | 0.31 |
| Exit of SC linac | 0.3 | 0.35 |

### 1.2 Time structure and chopping

- A bunch-by-bunch chopper in the MEBT removes linac bunches that would land at the RF bucket boundaries, and makes a three-bunch extraction gap. Injection is into a non-zero RF voltage (no adiabatic capture), because the bunching time would be long with the small slip factor [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Linac bunch frequency 162.5 MHz and Booster RF 44.705 MHz are not integer related, so injection is asynchronous: on average two linac bunches per bucket per turn, and the number of linac bunches per Booster bunch varies by ±0.34 % [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57].
- Booster RF harmonic 84 (44.705 MHz at 0.8 GeV); RF bucket length at injection 5.65 m, bucket half-height $\Delta p/p = 2.2\times10^{-3}$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]. The BAR study uses the same numbers: 292 turns, 0.56 ms, $h = 84$ at 44.705 MHz [bar_rf_booster_tunnel p. 11].

### 1.3 Energy stability

- Booster injection needs linac energy stability better than $10^{-4}$ rms because of longitudinal painting. Cavity-by-cavity feedback gives about $10^{-3}$; a beam-based correction on the last cryomodule, with energy measured by BPMs in the first transfer-line arc to about $10^{-5}$, closes the gap. The beam first goes to the dump for about 100 µs until the energy is stable, then is switched to the Booster in about 20 µs [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 51].
- Pulse-to-pulse stability of the Booster field at injection must be about $10^{-4}$, about 10 times better than now; options are direct regulation of the ramp or a dipole-corrector correction from a reference-magnet field measurement [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].

### 1.4 The transfer line and the injection geometry

- 32 identical 2.45 m dipoles at 0.2406 T, two achromatic FODO arcs, total horizontal bend about 210°. The dipole field is chosen for Lorentz loss below $10^{-8}$ /m even at 1 GeV: 0.277 T at 1 GeV (bending radius 20.431 m), which gives 0.239 T and $3\times10^{-13}$ /m at 0.8 GeV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45-46]. Chapter 1 states the arc bending radius is kept above 23 m to prevent stripping [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Loss goal in the line about 0.1 W/m, i.e. fractional loss $5\times10^{-6}$ /m for the pulsed beam ($5\times10^{-8}$ /m for a CW beam) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45].
- Residual-gas stripping: cross sections at 0.8 GeV about $10^{-19}$ cm² (H), $7\times10^{-19}$ cm² (O, N); a loss rate below $10^{-8}$ /m needs $10^{-8}$ Torr [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46].
- Booster injection is vertical, from above. A vertical dogleg of two 1.8 m dipoles at about 0.25 T raises the beam; a triplet matches to the Booster; the C-dipole (1.8 m, 0.326 T, -120 mrad) sits just over the upstream Booster gradient magnet, with the beam about 0.15 m above the top of its steel; at the C-dipole entrance the beam is 33.6 cm above the Booster orbit [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46, 49, 57]. The C-magnet vertical half-size is below 160 mm [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49].
- Fast correctors at the end of the transport line compensate the motion of the linac beam on the foil when the central chicane field changes for vertical painting (the H- passes through the central chicane dipoles) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]. The C-dipole or a line corrector must be ramped for this [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178].
- Syphers-Eldred summary of the BTL: about 300 m long, designed for 1 GeV, two achromatic arcs (one small, one large) and two straights, with a 25 kW dump [syphers_eldred_rcs_design p. 21].
- End of the BTL in the final design (Johnson, MAD-X plot of the last 28.2 m; positions read from figure, approx.): QB1 at 0.2 m and QB2 at 0.7 m ("End of line"), a chute from 0.9 to 10.8 m, QB3 at 11.4-12.1 m, QB4 at 12.5-12.9 m, vertical dogleg dipoles BVUP 13.1-15.0 m and BVDN 15.9-17.9 m, QB6 at 18.0-19.4 m, two ORBUMP boxes at 25.7-26.5 and 27.5-28.1 m, stripping foil at 28.2 m. $\beta_x$ about 13 m at the start, 32 m at 11.8 m, about 55 m flat from 12.5 to 18.1 m, then down to about 3.3 m at the foil; $\beta_y$ 5.7-7 m at the start, 18 m at 11.7 m, about 11 m from 12.5 to 18 m, 18.3 m at 19 m, about 10 m at the foil; dispersion about zero over the whole length; $\sigma_x = 2.97$ mm printed in the high-β region [johnson_pip2_injection p. 12]. The H- in the BTL runs at 221.641 m elevation, 97 mm above the foil (221.544 m) and 210 mm above the unbumped ring orbit (221.431 m) (Note (not in source): differences of the printed elevations) [johnson_pip2_injection p. 10]. In plan view the BTL arrives at a shallow angle from a side enclosure and merges at the injection insert next to the "Foil Changer", "Injection Absorber" and "CHUTE" [johnson_pip2_injection p. 12].
- Upgrade path: the linac enclosure allows 1.0 GeV [pip2_cdr/01_ch1-2.1_goals_linac p. 6]; two more HB650 cryomodules reach about 1.05 GeV in the existing tunnel, and a 400 ft tunnel extension 2 GeV or more [syphers_eldred_rcs_design p. 21, 23-24]; the CDR's long-term plan is a new RCS fed by a 1.5-2 GeV linac [pip2_cdr/01_ch1-2.1_goals_linac p. 8]. Tang recommends reserving the injection region for a higher injection energy from the start [tang_ring_design p. 4].

## 2. H- charge-exchange injection: principle and functions in the straight

- Charge-exchange (stripping) injection is not limited by Liouville's theorem, so several hundred turns can be overlapped in the same phase space with tolerable foil scattering [wei_ring_design/01_p001-028 p. 14] [tang_ring_design p. 13]. Multiturn proton injection (septum plus collapsing bump) fills only a few turns (the 1973 Booster filled 3-4 turns of a 9π mm mrad beam into 90π) [booster_1973/03_p098-122 p. 107].
- Functions that must be placed in or next to the injection straight, collected from all sources:
  1. a septum or merging magnet (or a C-dipole) that brings the H- line onto the ring axis;
  2. a fixed closed-orbit bump (chicane) that moves the circulating orbit onto the foil;
  3. painting bumps (horizontal, vertical, or angle sweeping in the line);
  4. the stripping foil with a foil changer and its mount;
  5. an electron catcher;
  6. separation of unstripped H- and H0 from the protons (a dipole, a quadrupole, or a second foil) and an absorber or a channel to an external dump;
  7. correctors, BPMs, profile monitors, loss monitors, vacuum valves and pumps.
- Injection can be in a dispersion-free straight (SNS, J-PARC RCS, CSNS, Proton Driver II, Nagaitsev-Lebedev) or in the middle of a lattice dipole in a highly dispersive arc (ISIS, ESS) [tang_ring_design p. 13] [wei_ring_design/01_p001-028 p. 14-15]. Dispersion-free injection gives independent transverse and longitudinal painting and more tolerance to linac energy deviations [wei_ring_design/01_p001-028 p. 15]. Dispersive injection needs no septum (the lattice dipole separates the beams) and helps momentum-halo collection [wei_ring_design/01_p001-028 p. 14].
- Examples of chicane plus painting arrangements: SNS and J-PARC RCS, chicane plus two sets of painting bumps; CSNS, a long drift with a DC chicane plus two sets of painting bumps [tang_ring_design p. 13].
- Foil lifetime proved less critical than feared at SNS; laser stripping is under development (demonstrated at SNS for 10 µs with 95 % efficiency) [tang_ring_design p. 13] [eldred_valishev_rcs p. 21].
- A well-prepared injected beam (halo collimation in the line, low energy jitter and spread) helps [tang_ring_design p. 14]; collimation before injection is especially important for accumulators [wei_ring_design/01_p001-028 p. 19].

## 3. Field limits: Lorentz stripping and excited-H0 stripping

### 3.1 The Lorentz-stripping law

In the H- rest frame a lab magnetic field $B$ appears as an electric field $E = \beta\gamma c B$, which detaches the outer electron. PIP-II gives the rest-frame lifetime (Eq. 2.8) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45]:

$$\tau_E(E) = \frac{A_\tau}{E}\,e^{B_\tau/E},\qquad A_\tau = 2.47\times10^{-8}\ \mathrm{s\,V/cm},\quad B_\tau = 44.94\times10^{6}\ \mathrm{V/cm}.$$

Wei (after Furman) gives the mean lab-frame decay length (Eq. 5) [wei_ring_design/01_p001-028 p. 14]:

$$\lambda_s = \frac{A_{s1}}{B}\exp\!\left(\frac{A_{s2}}{\beta\gamma B}\right),\qquad A_{s1} = (2.47\pm0.09)\times10^{-6}\ \mathrm{T\,m},\quad A_{s2} = 15.0\pm0.03\ \mathrm{T},$$

valid for $\beta\gamma B$ from 0.62 to 2.34 T; $\lambda_s$ must be much longer than the path length in the field [wei_ring_design/01_p001-028 p. 14].

Note (not in source): the two forms are the same law. With $E\,[\mathrm{V/cm}] = \beta\gamma c B/100$ and $\lambda = \beta\gamma c\,\tau_E$: $\lambda = 100 A_\tau/B = 2.47\times10^{-6}/B$ m, and $B_\tau/(c/100) = 44.94\times10^6\times100/2.998\times10^8 = 14.99$ T $= A_{s2}$. The fraction stripped in a magnet of length $L$ (with $L \ll \lambda$) is $L/\lambda$; the loss per metre is $1/\lambda$. At 0.8 GeV, $\beta\gamma B = 0.62$ T corresponds to $B = 0.40$ T, so fields below 0.4 T are outside the stated fit range; PIP-II uses the formula there anyway, and the J-PARC curves at 0.4 GeV (Section 3.3) agree with it.

Carneiro (Fermilab note, 2007) gives the same law in practical units and lists the three measured constant sets [carneiro_stripping p. 8-9]:

$$E\,[\mathrm{MV/cm}] = 3.197\;p\,[\mathrm{GeV}/c]\;B\,[\mathrm{T}],\qquad \tau_0 = \frac{A}{E}\exp\!\left(\frac{C}{E}\right),\qquad \tau = \gamma\tau_0,\quad \lambda = \beta c\gamma\tau_0,\quad \frac{1}{L} = \frac{1}{\beta c\tau},$$

with $p$ the H- momentum, $\tau_0$ the rest-frame lifetime (s), $\tau$ the lab lifetime, $\lambda$ the mean lab decay length (m), $1/L$ the fraction lost per metre.

| Measurement | H- energy | $E$ range measured (MV/cm) | $A$ ($10^{-14}$ s MV/cm) | $C$ (MV/cm) |
|---|---|---|---|---|
| Stinson et al. (1969) | 50 MeV | 1.87-2.14 | 7.96 | 42.56 |
| Jason et al. (1981) | 800 MeV | 1.87-7.02 | 2.47 | 44.94 |
| Keating et al. (1995) | 800 MeV | 1.87-7.02 | 3.073 | 44.14 |

Jason's constants are the ones in the PIP-II CDR and Wei ($A_\tau = 2.47\times10^{-8}$ s V/cm = $2.47\times10^{-14}$ s MV/cm; $B_\tau = 44.94$ MV/cm). At 8 GeV the Keating and Jason sets agree with each other and not with Stinson [carneiro_stripping p. 9]. Carneiro's only application is the 8 GeV HINS line: 480 G dipoles give $1.38\times10^{-10}$ /m [carneiro_stripping p. 11]; the source does not evaluate 0.8 GeV.

Note (not in source): $E = \beta\gamma cB$ with $\beta\gamma = p/(m_{H^-}c)$ gives $E = (2.998/0.9393)\,p\,B = 3.19\,p\,B$ MV/cm, the same law as above to 0.2 %. The lower end of the measured range, 1.87 MV/cm, is reached at 0.8 GeV ($p = 1.4639$ GeV/c) at $B = 1.87/(3.197\times1.4639) = 0.400$ T: all fields below 0.4 T at 0.8 GeV are extrapolations of the fits, as already noted for Wei's range. Comparison of the three fits at 0.8 GeV (loss per metre, Note (not in source), computed with Carneiro's formulas and $m_{H^-} = 939.294$ MeV):

| $B$ (T) | Jason | Keating | Stinson |
|---|---|---|---|
| 0.300 | 1.5×10⁻⁹ | 2.2×10⁻⁹ | 2.6×10⁻⁹ |
| 0.323 | 1.6×10⁻⁸ | 2.2×10⁻⁸ | 2.4×10⁻⁸ |
| 0.340 | 7.5×10⁻⁸ | 9.9×10⁻⁸ | 1.0×10⁻⁷ |
| 0.350 | 1.7×10⁻⁷ | 2.3×10⁻⁷ | 2.3×10⁻⁷ |
| 0.400 | 6.1×10⁻⁶ | 7.5×10⁻⁶ | 6.7×10⁻⁶ |
| 0.450 | 9.9×10⁻⁵ | 1.2×10⁻⁴ | 9.5×10⁻⁵ |
| 0.500 | 9.3×10⁻⁴ | 1.1×10⁻³ | 7.9×10⁻⁴ |

The three fits agree within a factor 1.5 at 0.8 GeV over 0.3-0.5 T; the uncertainty in the field limit from the choice of fit is about 0.004 T, much smaller than the factor-10-per-0.03 T steepness. The Carneiro source page's own arithmetic (Keating) gives $10^{-8}$ /m at 0.315 T, $10^{-6}$ /m at 0.370 T, $10^{-4}$ /m at 0.447 T, $10^{-2}$ /m at 0.564 T at 0.8 GeV [carneiro_stripping p. 9, as computed on the source page].

Other H- loss mechanisms from the same note, for completeness: black-body photodetachment, about $5\times10^{-9}$ /m at 0.8 GeV in a 300 K pipe (read from figure, approx.) [carneiro_stripping p. 6], negligible over the few tens of metres of H- path in the injection region; residual-gas stripping $1/L = \sum_m d_m\sigma_m$ with $d_m = 3.3\times10^{22}P_m$[Torr] m⁻³ at 20 °C and cross sections at 400-800 MeV of about $0.2\times10^{-18}$ cm² (H, He) and $1\times10^{-18}$ cm² (N, O), $3\times10^{-18}$ cm² (Ar), scaling as $1/\beta^2$ [carneiro_stripping p. 11-12]. Note (not in source): the PIP-II CDR's 0.8 GeV cross sections (about $10^{-19}$ cm² for H, $7\times10^{-19}$ cm² for O, N; Section 1.4) are of the same order.

### 3.2 Evaluation at 0.8 GeV

Note (not in source): $\beta\gamma = 1.5585$ for 0.8 GeV H-. Results of the formula above:

| $B$ (T) | rest-frame $E$ (MV/cm) | lab decay length $\lambda$ (m) | loss per metre | loss in a 0.5585 m magnet | loss in a 1.8 m magnet |
|---|---|---|---|---|---|
| 0.200 | 0.934 | 9.5×10¹⁵ | 1.1×10⁻¹⁶ | 5.9×10⁻¹⁷ | 1.9×10⁻¹⁶ |
| 0.239 | 1.117 | 3.1×10¹² | 3.2×10⁻¹³ | 1.8×10⁻¹³ | 5.8×10⁻¹³ |
| 0.250 | 1.168 | 5.1×10¹¹ | 2.0×10⁻¹² | 1.1×10⁻¹² | 3.6×10⁻¹² |
| 0.300 | 1.402 | 6.9×10⁸ | 1.5×10⁻⁹ | 8.1×10⁻¹⁰ | 2.6×10⁻⁹ |
| 0.326 | 1.523 | 4.9×10⁷ | 2.0×10⁻⁸ | 1.1×10⁻⁸ | 3.6×10⁻⁸ |
| 0.3496 | 1.633 | 6.3×10⁶ | 1.6×10⁻⁷ | 8.9×10⁻⁸ | 2.9×10⁻⁷ |
| 0.400 | 1.869 | 1.7×10⁵ | 5.8×10⁻⁶ | 3.3×10⁻⁶ | 1.1×10⁻⁵ |
| 0.450 | 2.102 | 1.1×10⁴ | 9.5×10⁻⁵ | 5.3×10⁻⁵ | 1.7×10⁻⁴ |
| 0.500 | 2.336 | 1.1×10³ | 9.0×10⁻⁴ | 5.0×10⁻⁴ | 1.6×10⁻³ |
| 0.550 | 2.570 | 1.8×10² | 5.7×10⁻³ | 3.2×10⁻³ | 1.0×10⁻² |
| 0.600 | 2.803 | 38 | 2.7×10⁻² | 1.5×10⁻² | 4.8×10⁻² |

These reproduce the source's own numbers: 1 GeV at 0.277 T gives $1.1\times10^{-8}$ /m and 0.8 GeV at 0.239 T gives $3.2\times10^{-13}$ /m (source: "below $10^{-8}$" and "$3\times10^{-13}$") [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45]. The PIP-II Figure 2.40 curve for 0.8 GeV reads $10^{-12}$ /m at about 0.245 T, $10^{-8}$ /m at about 0.315 T, about $10^{-5}$ /m at 0.4 T (read from figure, approx.) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46]. Nagaitsev-Lebedev's 0.20 T at 2 GeV with $8.7\times10^{-7}$ /m [nagaitsev_lebdev_rcs p. 16] is also reproduced (Note (not in source): formula gives $8.4\times10^{-7}$ /m).

Maximum field for a given fractional loss in one magnet of length $L$ (Note (not in source): inverted formula):

| H- energy | $L$ (m) | $10^{-8}$ | $10^{-7}$ | $10^{-6}$ | $10^{-5}$ | $10^{-4}$ |
|---|---|---|---|---|---|---|
| 0.8 GeV | 0.5 | 0.326 T | 0.352 T | 0.384 T | 0.421 T | 0.465 T |
| 0.8 GeV | 1.0 | 0.319 | 0.344 | 0.374 | 0.409 | 0.451 |
| 0.8 GeV | 2.0 | 0.312 | 0.336 | 0.364 | 0.398 | 0.437 |
| 0.8 GeV | 20 (a line) | 0.291 | 0.312 | 0.336 | 0.364 | 0.398 |
| 1.0 GeV | 0.5 | 0.283 | 0.306 | 0.333 | 0.365 | 0.404 |
| 1.0 GeV | 2.0 | 0.270 | 0.291 | 0.316 | 0.345 | 0.380 |
| 1.2 GeV | 0.5 | 0.250 | 0.271 | 0.295 | 0.324 | 0.359 |
| 1.2 GeV | 2.0 | 0.239 | 0.258 | 0.280 | 0.306 | 0.337 |

With the Keating constants the 0.8 GeV limits are 0.003-0.004 T lower (0.5 m: 0.322, 0.348, 0.380, 0.417, 0.461 T; 1 m: 0.315, 0.340, 0.370, 0.405, 0.447 T; 2 m: 0.308, 0.332, 0.360, 0.394, 0.433 T, for $10^{-8}$ to $10^{-4}$) (Note (not in source), computed as above).

Note (not in source): the loss rises by about a factor 10 for every 0.03-0.04 T at 0.8 GeV, so the limit is sharp. A design that keeps a later 1.0-1.2 GeV linac (Section 1.4) possible needs fields about 0.05-0.08 T lower.

### 3.3 Field limits used in the sources

| Machine, H- energy | Magnet the H- passes | Field, length | Loss criterion or result | Origin |
|---|---|---|---|---|
| PIP-II line, 0.8 GeV | transfer-line dipoles (32) | 0.2406 T, 2.45 m | radius chosen for $< 10^{-8}$ /m at 1 GeV; $3\times10^{-13}$ /m at 0.8 GeV | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45-46] |
| PIP-II line, 0.8 GeV | dogleg dipoles (2) | about 0.25 T, 1.8 m | - | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49] |
| PIP-II Booster, 0.8 GeV | C-dipole (last line magnet, over the upstream ring magnet) | 0.326 T, 1.8 m, 120 mrad | "must be minimized"; "below 4 kG is required" | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] |
| PIP-II Booster, 0.8 GeV | central chicane dipoles ORBUMP 2a/2b | 0.3496 T, 2 × 0.5585 m | Note (not in source): 1.8×10⁻⁷ total | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| Final PIP-II L11 insert, 0.8 GeV | ORBUMP 1-4 (4-bump, 97 mm) | not printed | "Lorentz stripping in ORBUMP not an issue" | [johnson_pip2_injection p. 9] |
| Final PIP-II, 0.8 GeV | painting magnets (outside the straight, protons only) | peak 0.018 T, 0.0046 T m design | H- does not pass them | [johnson_pip2_injection p. 18-19] |
| Syphers-Eldred RCS / AR, 2 GeV | H- inflector and inner chicane dipoles | 0.17 T | "well below 1e-6 /m" | [syphers_eldred_rcs_design p. 34] |
| Syphers-Eldred RCS / AR, 2 GeV | outer chicane dipoles (circulating protons only) | 0.34 T | not crossed by H- | [syphers_eldred_rcs_design p. 34] |
| HINS line, 8 GeV | refurbished Main Ring B2 dipoles | 0.048 T, 6.071 m | $1.38\times10^{-10}$ /m, negligible | [carneiro_stripping p. 11] |
| Present Booster scaled to 0.8 GeV | centre ORBUMP of the 400 MeV 3-bump | would need about 0.45 T | "unacceptable Lorentz stripping" | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54] |
| Present Booster, 0.4 GeV | centre ORBUMP | 1.4 kG m integrated, about 44 mrad | not an issue at 400 MeV | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54] |
| J-PARC RCS, 0.4 GeV | septa, quadrupoles, BMCs before the foil | maximum 0.55 T | loss < $10^{-6}$; < 1 W of the 133 kW | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 143-144] |
| J-PARC RCS, 0.4 GeV | injection septum | 0.55 T, 2 m (Table 3.2.2.3.1) | "limited by Lorentz stripping rate" | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 468] |
| Proton Driver II, 0.6 GeV | injection septum | 0.2135 T, 2 m | not discussed | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| Proton Driver II, 0.6 GeV | injection dipole | 0.2 T | - | [protondriver2_2002/01_ch01-03_layout_optics p. 19] |
| Nagaitsev-Lebedev, 2 GeV | merging chicane dipole B2 | 0.20 T | loss $1.3\times10^{-6}$ ($8.7\times10^{-7}$ /m) | [nagaitsev_lebdev_rcs p. 16] |
| SNS, 1 GeV | injection dipole | - | $1.3\times10^{-7}$, 0.3 W/m (uncontrolled-loss budget) | [wei_ring_design/02_p026-050 p. 29] |
| SNS HEBT, 1 GeV | whole 169 m line | - | $1.7\times10^{-6}$, 0.02 W/m | [wei_ring_design/02_p026-050 p. 29] |

J-PARC Fig. 2.2.3.1.3 (loss fraction vs $B$ for magnet lengths 0.5-3 m): at 0.6 GeV, $10^{-9}$ at about 0.345-0.36 T and $10^{-6}$ at about 0.425-0.45 T; at 0.4 GeV, $10^{-9}$ at about 0.445-0.455 T, $10^{-6}$ at about 0.55-0.565 T; longer magnets lose more at the same field (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144].

Note (not in source): a J-PARC-type septum of 0.43-0.55 T on the H- line would lose $10^{-4}$ to $10^{-2}$ at 0.8 GeV (table in 3.2), so the J-PARC septum fields do not transfer; at 0.8 GeV a septum the H- passes must stay near or below 0.35 T. The ring's own dipoles are weak at injection: for 1.4 T at 8 GeV the field at 0.8 GeV is $1.4\times4.881/29.65 = 0.23$ T, so an H- path through a ring dipole at injection field (as in dispersive injection) has negligible Lorentz loss. Fields seen off-axis in a quadrupole (J-PARC brings the H- through the corner of a quadrupole aperture) are $G\,r$ at the injection gradient and must be checked the same way.

Note (not in source): the Syphers-Eldred 0.17 T at 2 GeV ($\beta\gamma = 2.965$) is the same rest-frame field as $0.17\times2.965/1.5585 = 0.323$ T at 0.8 GeV, where the loss is $1.6$-$2.2\times10^{-8}$ /m (Jason to Keating); at 2 GeV itself the formulas give $0.9$-$1.2\times10^{-8}$ /m. Their 0.34 T outer dipoles would strip H- at about 5 % per metre at 2 GeV, which is why the H- path avoids them; at 0.8 GeV, 0.34 T is about $10^{-7}$ /m, so at 0.8 GeV a chicane in which all four dipoles run at the same 0.34-0.35 T (one power circuit, as Syphers-Eldred say is possible) is compatible with the H- crossing any of them [syphers_eldred_rcs_design p. 34].

Loss goals that turn these fractions into limits: PIP-II line goal 0.1 W/m, i.e. $5\times10^{-6}$ /m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45]; hands-on maintenance about 1 W/m uncontrolled [wei_ring_design/02_p026-050 p. 29]. Lorentz losses occur in one magnet, so the sources keep them orders of magnitude below these averages.

### 3.4 Excited H0 and the field near and after the foil

- A foil produces some H0 in excited states. A field after the foil strips the high-$n$ states; those protons then have wrong angles and are lost uncontrolled. J-PARC gives the fraction of H0 with principal quantum number $n \ge m$ [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144-145]:

$$\text{fraction}(n \ge m) = \sum_{n=m}^{\infty}\frac{1}{n^3}\Big/\sum_{n=1}^{\infty}\frac{1}{n^3}.$$

| $m$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| yield of H0 with $n \ge m$ | 1 | 0.1681 | 0.0641 | 0.0333 | 0.0203 | 0.0136 | 0.0097 |

- J-PARC (0.4 GeV, 290 µg/cm² foil): about 0.4 kW of H0 is produced; with bump fields about 0.2 T, states with $n \ge 6$ are stripped (0.0136 of the H0), about 6 W of uncontrolled loss; $n \le 5$ survive to the second foil and go to the dump [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144]. From the lifetime curves (Fig. 2.2.3.1.4): $n = 6$ states ionize at about 0.15-0.17 T at 0.4 GeV, $n = 4$ at about 0.4-0.7 T at 0.4 GeV (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 145].
- Note (not in source): the rest-frame field scales with $\beta\gamma B$; the same field at 0.8 GeV needs $B$ times $1.0164/1.5585 = 0.652$. So 0.2 T at 0.4 GeV corresponds to 0.13 T at 0.8 GeV, and the $n = 4$ range 0.4-0.7 T to about 0.26-0.46 T. A 0.35 T chicane dipole after the foil at 0.8 GeV (as ORBUMP 3 in PIP-II) would therefore strip $n \ge 5$ and part of $n = 4$, about 2-3 % of the H0. The PIP-II CDR does not discuss this. The final PIP-II design lists "excited states of H0 not an issue" without numbers [johnson_pip2_injection p. 9]. Note (not in source): with the PIP-II H0 yield below 0.1 % of 17 kW (under 17 W of H0), 2-3 % of it is below 0.5 W, which may be why; the source does not say.
- Syphers-Eldred (2 GeV) send unstripped H- and H0 through a thicker second foil into a diagnostic/dump line that leaves the straight between the inner and the downstream outer chicane magnet [syphers_eldred_rcs_design p. 34-35].
- Proton Driver II (0.6 GeV, 300 µg/cm²): stripping efficiency 99.2 %; H0 with $n \ge 5$ is 0.016 % of the beam; these are stripped before the dump and become halo; $n \le 4$ reach the neutral dump [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99].
- SNS: excited H0 at the foil, $1.3\times10^{-5}$ of the beam, 26 W, taken to a collimator [wei_ring_design/02_p026-050 p. 28].
- Nagaitsev-Lebedev do the opposite: the third chicane dipole B3 (0.833 T) strips on purpose any H- that missed the foil and the excited H0; most are captured, some are lost in the collimation just downstream; field-stripped particles have about 1 mrad rms angular spread [nagaitsev_lebdev_rcs p. 16, 19].
- The field at the foil must let excited H0 leave with negligible decay [wei_ring_design/01_p001-028 p. 14], and must be low enough to control the stripped electrons (Section 4.6).

## 4. The stripping foil

### 4.1 Thickness and stripping efficiency

| Source | Energy | Foil | Stripping result | Origin |
|---|---|---|---|---|
| PIP-II Booster | 0.8 GeV | 600 µg/cm² carbon; 400 would still work | < 0.1 % H0, negligible H- | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61] |
| Eldred-Valishev | 0.8 / 1.0 GeV | 600 µg/cm²; ≥ 380 needed at 0.8 GeV for 99 %; required thickness scales as $\beta^2$ | almost 200 µg/cm² margin at 1 GeV | [eldred_valishev_rcs p. 24] |
| Nagaitsev-Lebedev | 2 GeV | 600 µg/cm² (or 420 µg/cm² rolled by 45°, same stripping, better cooling) | about 0.5 % H0, negligible H- | [nagaitsev_lebdev_rcs p. 16, 21] |
| J-PARC RCS | 0.4 GeV | 1st foil 290 µg/cm² (99.7 %); 2nd and 3rd foils thicker, for the dump line | 99.7 % | [jparc_tdr/12_ch10a_parameter_list p. 749] |
| J-PARC RCS hardware | 0.4 GeV | 300-500 µg/cm² | - | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 450] |
| Proton Driver II | 0.6 GeV | 300 µg/cm² graphite, 1.6 cm × 3.0 cm corner foil | 99.2 % | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95, 99] |
| Present Booster | 0.4 GeV | "300 micro-gram" on the girder drawing | - | [booster_rookie_book/01_p001-046 p. 14] |
| Present Booster (2019 studies) | 0.4 GeV | carbon 380 µg/cm² ($X_0$ = 42.7 g/cm²) | - | [eldred_shiltsev_sc p. 7] |
| Wei review | - | typical 200-400 µg/cm² | - | [wei_ring_design/01_p001-028 p. 14] |

PIP-II cross sections at 800 MeV (carbon): $\sigma_{H^-\to H^0} = 67.6\times10^{-16}$ cm², $\sigma_{H^-\to H^+} = 1.2\times10^{-16}$ cm², $\sigma_{H^0\to H^+} = 26.4\times10^{-16}$ cm² [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61].

Note (not in source): with $\beta^2$ scaling, 380 µg/cm² at 0.8 GeV corresponds to 273 µg/cm² at 0.4 GeV, consistent with the J-PARC 290 µg/cm² at 99.7 %.

### 4.2 Foil hits by the circulating beam

| Source | Mean hits per injected particle | Peak hit density | Origin |
|---|---|---|---|
| PIP-II Booster | 6.1 secondary hits | 63 hits/particle/cm² (secondary, foil corner); primary 15.4 at the linac spot | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 62-63] |
| Eldred-Valishev RCS (1 GeV, 26×10¹²) | - | 98 hits/particle/cm² | [eldred_valishev_rcs p. 22] |
| Proton Driver II | 5.22 | - | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| Nagaitsev-Lebedev | about 50 secondary passages | 2.2 passages/mm²/particle at the corner (caption prints 22) | [nagaitsev_lebdev_rcs p. 21] |
| J-PARC (assumed for heating) | 10 | - | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 455] |
| Tang review | can exceed 10 | - | [tang_ring_design p. 13] |

Proton Driver II foil interaction results: energy loss per pass $1.6\times10^{-6}$; nuclear interaction rate $2.0\times10^{-5}$; particle loss from foil interactions $7.3\times10^{-5}$ [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99].

### 4.3 Foil heating model (Eldred-Valishev)

Heating rate [eldred_valishev_rcs p. 22]:

$$\frac{dT_H}{dt} = \rho_h\,N\,\Delta t^{-1}\,\frac{dE}{\rho\,dx}\,c_p^{-1}\qquad(5.1)$$

with $\rho_h$ the peak hit density (hits per particle per cm²), $N$ the ring intensity, $\Delta t$ the injection pulse duration, $dE/\rho dx$ the stopping power (eV cm²/µg; 2.1 at 0.8 GeV, 2.0 at 1 GeV), $c_p$ the specific heat of carbon, given as a polynomial in $T$ (Eq. 5.2; $T$ in K):

$$c_p(T) = 2.25374 + 3.81216\cdot10^{-5}T - 377.700\,T^{-1} - 1.81792\cdot10^{5}T^{-2} + 6.66549\cdot10^{7}T^{-3} - 6.01191\cdot10^{9}T^{-4}.$$

With fast phase-space equilibrium the hits grow quadratically in time [eldred_valishev_rcs p. 22]:

$$\rho_h(t) = g_0\,\Delta t\,\left(\epsilon_n\sqrt{\beta_x\beta_y}\right)^{-1}\frac{v}{C}\left(\frac{t}{\Delta t}\right)^2\qquad(5.3)$$

$$\frac{dT_H}{dt} = g_0\,N\,\frac{dE}{\rho dx}\,c_p^{-1}\left(\epsilon_n\sqrt{\beta_x\beta_y}\right)^{-1}\frac{v}{C}\left(\frac{t}{\Delta t}\right)^2\qquad(5.4)$$

$g_0 = 0.25$ is the geometric factor of the injection scheme, taken from the PIP-II simulation (anti-correlated painting); $v$ is the beam velocity, $C$ the circumference, $\epsilon_n$ the 95 % normalized emittance. Radiative cooling of both faces [eldred_valishev_rcs p. 23]:

$$\frac{dT_C}{dt} = 2e\,\sigma_{sb}\,c_p^{-1}\,(\rho\Delta x)^{-1}\,T^4\qquad(5.5)$$

with $e = 0.5$ the emissivity, $\sigma_{sb}$ the Stefan-Boltzmann constant, $\rho\Delta x$ the foil areal density. The net rate is $dT/dt = dT_H/dt - dT_C/dt$, integrated pulse by pulse [eldred_valishev_rcs p. 23].

Table 6 of the source [eldred_valishev_rcs p. 22]:

| Parameter | PIP-II Booster | RCS baseline |
|---|---|---|
| Injection energy | 0.8 GeV | 1.0 GeV |
| Ring circumference, repetition rate | 474 m, 20 Hz | 600 m, 15 Hz |
| Foil thickness | 600 µg/cm² | 600 µg/cm² |
| Stopping power | 2.1 eV cm²/µg | 2.0 eV cm²/µg |
| Injection current | 2 mA | 2 mA |
| Ring intensity | 6.6×10¹² | 26×10¹² |
| Pulse duration | 0.55 ms | 2.17 ms |
| 95 % normalized emittance | 16 mm mrad | 24 mm mrad |
| $\beta_x\beta_y$ at the foil | 124 m² | 320 m² |
| Circulating 95 % spot size | 210 mm² | 440 mm² |
| Peak hit density | 63 hits/particle/cm² | 98 hits/particle/cm² |
| Heating rate | 370 K/ms | 540 K/ms |
| Peak foil temperature | 830 K | 1640 K (1630 K elsewhere in the text) |

(Circumference and repetition rate from Table 1 of the same source [eldred_valishev_rcs p. 7].) If foil heating limits intensity, fill only part of the ring [eldred_valishev_rcs p. 24].

Note (not in source): from Eq. 5.4 the heating rate at fixed $N$, $\epsilon_n$ and $C$ scales as $(\beta_x\beta_y)^{-1/2}$. For the PIP-II intensity in a 474.2 m ring the present 124 m² gives 830 K, far below the 1800 K sublimation threshold, so a replacement ring at the same intensity does not need a large β at the foil for heating reasons; halving $\beta_x\beta_y$ raises the heating rate by $\sqrt2$.

### 4.4 Other temperature results and limits

- PIP-II CDR model: deposited power 33 mW total, peak power density about 2 W/cm² at the corner, black-body cooling with emissivity 0.5, peak 640 °C after a few pulses [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63].
- Syphers-Eldred Fig. 14 ("Foil temperature at inner corner", computed by the Eldred-Valishev method; read from figure, approx.): PIP-II Booster with 6.6×10¹² about 420 K rising stepwise to about 628 K (labelled) at 0.25 s; a 2 GeV RCS with a 5 mA linac (1.2 ms injection, 35×10¹²) peaks at about 1766 K (labelled) every 0.05 s and cools to about 680 K between injections; a 2 GeV accumulator ring with 120 Hz painting (six 0.5 ms injections per 20 Hz cycle) climbs to about 1795 K (labelled) at the last injection of each cycle [syphers_eldred_rcs_design p. 33-34]. The legend says "37e12 every 30Hz" for the two 2 GeV cases while text and caption say 35×10¹² and 20 Hz [syphers_eldred_rcs_design p. 34]. The same report: a nearly 3 ms injection with the 2 mA linac at 2 GeV needs a long straight, large β and high-power collimators to control foil temperature and scattering; remedies are a 5-10 mA linac or an accumulator ring [syphers_eldred_rcs_design p. 33]; low linac current lengthens injection, which causes foil overheating and the need for a flat field during injection [syphers_eldred_rcs_design p. 27].
- Final PIP-II design: "Foil heating not an issue" [johnson_pip2_injection p. 9].
- Three PIP-II Booster peak temperatures disagree: 640 °C = 913 K (CDR), 830 K (Eldred-Valishev Table 6), about 628 K (Syphers-Eldred Fig. 14). All are far below the 1800 K sublimation threshold.
- Nagaitsev-Lebedev (2 GeV, 2.6×10¹³, 10 Hz): peak about 1200 °C [nagaitsev_lebdev_rcs p. 21].
- Proton Driver II (0.6 GeV, 45 turns, 15 Hz): rise per injection below 200 K, steady state about 800 K, radiative cooling only [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99, 102].
- J-PARC (0.4 GeV, 25 Hz): 300-500 µg/cm² foils reach 1200-2000 K [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 450]. ANSYS (300 µg/cm², 819 eV per traversal, 10 hits): maximum 830-1181 K depending on emissivity (0.2 or 0.8) and foil material [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 455].
- Sublimation (Eldred-Valishev Eq. 5.7): $\frac{dh}{dt}\frac{1}{\rho} = -8.12\times10^{10}\,\frac{\exp(-83500/T)}{T^{1/2}}$ (units g K$^{1/2}$ cm⁻² s⁻¹ on the coefficient); above about 1800 K carbon sublimates; at 1950 K peak the foil loses 50 µg/cm² in about a year, at 2150 K in about a week [eldred_valishev_rcs p. 23-24].
- J-PARC Knudsen evaporation estimate: $W = 2.11\times10^{3}\,P_t\,A\,(M/T)^{1/2}$ kg/h ($P_t$ vapour pressure in Torr, $A$ area, $M$ molar mass, $T$ in K); 34 µg/h at 2000 K, so a 300 µg/cm² foil ruptures in about 6 h at that temperature [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 454].

### 4.5 Foil geometry, mounting and exchange

- Corner foil: the linac beam hits near a corner so that betatron and synchrotron motion take circulating particles away from the foil (as at SNS) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59]. Foil edges are placed 2.58 rms sizes from the linac beam centre so that 1 % misses: 1.95 mm horizontally and 3.51 mm vertically in PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]. Nagaitsev-Lebedev place the edges at 2.32σ (about 2 % miss); foil corner at $x_f = 9.25$ mm, $y_f = 3.38$ mm, injected H- at $x = 11.80$ mm, $y = 5.85$ mm relative to the reference orbit [nagaitsev_lebdev_rcs p. 16].
- Proton Driver II: corner foil with two edges supported and two free, 1.6 cm × 3.0 cm [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95, 99-101].
- J-PARC: foils mounted with carbon fibres; foil exchanger with about 15 foils [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 451-459].
- Present Booster: 8 foils on a changer [booster_rookie_book/01_p001-046 p. 12]. PIP-II foil changer: 0.3047 m flange-to-flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56].

### 4.6 Stripped electrons

- Each stripped electron has kinetic energy $(\gamma-1)m_ec^2$ with the ion's $\gamma$; the electron current is twice the H- current [wei_ring_design/01_p001-028 p. 14]. PIP-II: two 400 keV electrons per H-, about 18 W total, bent 180° by the downstream dipole field; an electron dump must keep them from heating the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]. Note (not in source): 0.435 MeV each at 0.8 GeV; 2 × 0.435 MeV × 2 mA = 1.74 kW during the pulse, 19 W average at 1.1 % duty.
- J-PARC (0.4 GeV): 218 keV, 660 µA average, 144 W. Electron $B\rho = 0.173$ T cm; the field near the foil is kept below 0.012 T (radius about 15 cm), with a collector about 15 cm from the injection point and the 486 π mm mrad clearance kept for the beam [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 457-458]. The optics section states the rule as an electron bending diameter of more than 100 mm (about 120 mm achieved, foil 350 mm from the end of BMC3) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 145]. (The J-PARC field/radius table prints field values a factor 10 off; see the source page.)
- Nagaitsev-Lebedev (2 GeV): two 1.1 MeV electrons per H-, about 90 W, reflected by the B3 field onto an electron dump [nagaitsev_lebdev_rcs p. 18].
- At SNS the foil bracket was damaged by stripped electrons [tang_ring_design p. 13].
- Note (not in source): at 0.8 GeV the electron $B\rho = 2.66\times10^{-3}$ T m, so a field of 0.018 T gives a 15 cm radius and 0.053 T a 5 cm radius.
- The final PIP-II layout drawings show no separate electron catcher; the foil changer sits between ORBUMP 2 and 3 above the beam [johnson_pip2_injection p. 10, 13]. The 1998 present-Booster girder had one after the foil changer [booster_rookie_book/01_p001-046 p. 11-14].

### 4.7 Foil scattering and emittance growth

Multiple Coulomb scattering in the foil adds to the rms normalized emittance at each passage (Eldred-Shiltsev Eq. 6) [eldred_shiltsev_sc p. 7]:

$$\Delta\varepsilon_{x,y} \approx \beta_p\gamma_p\,\frac{\beta_{x,y}}{2}\,\frac{l}{X_0}\left(\frac{13.6\ \mathrm{MeV}}{\beta_p\,pc}\right)^2\left[1+0.0038\ln\frac{l}{X_0}\right]$$

with $\beta_p\gamma_p$ and $p$ the relativistic factor and momentum of the circulating proton, $\beta_{x,y}$ the beta function at the foil, $l$ the foil areal density and $X_0 = 42.7$ g/cm² the radiation length of carbon. Present Booster (0.4 GeV, $p = 953$ MeV/c, 380 µg/cm²): 0.0032 π mm mrad per turn horizontally and 0.011 π mm mrad per turn vertically; the beam moves across and off the foil during the 14-turn injection, so the effective number of passes is $(N_{turns}+29)/2$; for 14 turns 0.07 (x) and 0.24 (y) π mm mrad. Linac H- rms normalized emittance $1\pm0.2$ π mm mrad grows to $1.2\pm0.2$ π mm mrad after injection (injection errors, optics mismatch, foil scattering), the foil part correlating with intensity [eldred_shiltsev_sc p. 7-8]. The source does not print the foil β; inverting Eq. 6 gives $\beta_x \approx 1.9$ m and $\beta_y \approx 6.4$ m (as computed on the source page), which differs from the 6 / 20 m of the long straight at the IPM [eldred_shiltsev_sc p. 6]; the source does not explain this.

Note (not in source), Eq. 6 at 0.8 GeV ($\beta_p\gamma_p = 1.5596$, $\beta_p pc = 1231.8$ MeV) with 600 µg/cm² ($l/X_0 = 1.405\times10^{-5}$, bracket 0.957): $\Delta\varepsilon = 1.28\times10^{-3}\,\beta$ mm mrad per passage ($\beta$ in m); with 380 µg/cm², $0.81\times10^{-3}\,\beta$. Check: the same arithmetic at 0.4 GeV and 380 µg/cm² gives $1.73\times10^{-3}\,\beta$, the source's coefficient. At the PIP-II foil: 0.0079 mm mrad per passage at $\beta_x = 6.17$ m, 0.026 at $\beta_y = 20.03$ m. With the PIP-II average of 6.1 foil hits per injected particle (Section 4.2) the mean growth is about 0.05 (x) and 0.16 (y) mm mrad rms normalized, small against the painted 16 mm mrad 95 % (about 2.7 mm mrad rms for a Gaussian, 16/6). At 10 m it would be 0.08 mm mrad, at 30 m 0.23 mm mrad. Scattering therefore sets an upper preference on β at the foil, heating (Section 4.3) a lower one; at PIP-II intensity neither binds strongly for β between about 5 and 30 m.

Single (large-angle) scattering is a loss, not an emittance growth: 0.1 % at PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63], about 0.7 % (420 W) in the Eldred-Valishev RCS [eldred_valishev_rcs p. 25]; in the final PIP-II design large-angle foil scattering is the second largest loss mechanism in L11 after H- missing the foil, and depends on the linac beam centroid on the foil [johnson_pip2_injection p. 9].

## 5. Painting and injection timing

### 5.1 Transverse painting methods

Tang Table 4, dispersion-free injection ("bump" = dynamic ring orbit bump, "sweeping" = injection-angle sweep in the line) [tang_ring_design p. 14]:

| Type | Advantage | Disadvantage |
|---|---|---|
| Correlated, bump-bump | paint over halo | singular density; coupling emittance growth; rectangular profile |
| Anti-correlated, bump-bump | immune to coupling; elliptical profile | halo growth; extra aperture |
| Correlated, bump-sweeping | paint over halo; saves injection space | foil support difficult; sensitive to operation errors |
| Anti-correlated, bump-sweeping | immune to coupling; elliptical profile; saves space | foil support difficult; sensitive to operation errors; rise time of sweeping magnet |

Painting goes from the inner to the outer part of the acceptance so that later beam paints over halo; correlated = inner to outer in both planes, anti-correlated = inner to outer in one plane and outer to inner in the other. SNS: correlated, bumps in both planes; J-PARC RCS: anti-correlated, horizontal bump plus vertical angle sweep; CSNS: anti-correlated, bumps in both planes [tang_ring_design p. 14]. Eldred-Valishev: anti-correlated painting minimizes peak foil heating for PIP-II and their RCS [eldred_valishev_rcs p. 22-23]. Final PIP-II: anti-correlated, bump-bump (closed-orbit bumps in both planes, linac beam fixed on the foil) [johnson_pip2_injection p. 11]. Eldred-Shiltsev list injection painting, which makes space-charge forces more uniform, as one path to lower losses in the Booster [eldred_shiltsev_sc p. 11].

### 5.2 The PIP-II scheme (0.8 GeV, 292 turns)

- Closed-orbit motion during painting is about 2σ of the final beam in each plane: vertical by the pulsed chicane, horizontal by regular Booster dipole correctors outside the straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55].
- x and y orbit displacements follow an ellipse with semi-axes 6.1 mm (H) and 11 mm (V); only 84 % of the ellipse quarter is used, so the actual displacements are 5.3 mm and 9.5 mm. After painting the beam is moved vertically to the central orbit [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59]. (Eldred-Valishev call the PIP-II scheme anti-correlated [eldred_valishev_rcs p. 22].)
- Horizontal bump: corrector strengths needed (kG cm): HS08 -1.867, HS09 0.72, HS11 0.192, HS12 0.72, HS13 -1.723; slew rate needed 4.5 kG cm/ms against 3.24 kG cm/ms available from present correctors [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58-59].
- Linac β and α at the foil are the Booster values times 0.483 so that the linac phase space is inscribed in the Booster acceptance; linac dispersion and its derivative are zero at the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60].
- Tunes must differ by more than 0.01 for uniform painting; the simulation used $Q_x = 6.8$, $Q_y = 6.81$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61].
- Result: 95 % of particles within 17 mm mrad and almost 100 % within 23 mm mrad (normalized) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 62]. Laslett tune shift and its requirement: `space_charge_apertures_and_beam_parameters.md`.
- The CDR scheme was later replaced by dedicated painting magnets outside the straight and a 97 mm ORBUMP bump; see Section 5.6.

### 5.3 Other schemes

- Proton Driver II (0.6 GeV, 45 turns, 90 µs): three 1 m horizontal kickers bump the orbit by 24.7 mm onto the foil; the kick is reduced to paint from the centre outward horizontally; kickers in the injection line sweep the vertical angle from maximum to zero; 3π mm mrad (95 %) painted to 40π mm mrad (100 %) normalized; horizontal bump at the foil 27 mm = 11.3 mm painting + 15.7 mm to move off the foil in 6 turns [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94-97]. Bump waveforms ($N$ = turn number) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 96]:
  $$B = B_0\left[0.5815 + 0.4185\left(1-\sqrt{\tfrac{2N}{45}-\left(\tfrac{N}{45}\right)^2}\right)\right],\ N<45;\qquad Y' = Y'_0\sqrt{2\,\tfrac{45-N}{45}-\left(\tfrac{45-N}{45}\right)^2},\ Y'_0 = 1.0395\ \mathrm{mrad}.$$
  After turn 45 the kick falls to 0 within 6 turns (Eq. 7.2; its printed denominator "10.31.85" is garbled).
- J-PARC RCS (0.4 GeV, 308 turns, 500 µs): 4 painting bumps sweep the horizontal closed orbit (square-root decay of currents, closed through two quadrupoles); 2 vertical painting magnets in the line at π upstream of the foil sweep the injection angle; correlated or anti-correlated by changing the vertical excitation [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141-142] [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 469-470]. Painting emittance 216 π mm mrad (144 for main-ring cycles), collimator 324, physical aperture 486 π mm mrad (all un-normalized) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 140].
- Nagaitsev-Lebedev (2 GeV, about 1000 turns): 4 fast correctors per plane (30 kG cm, 30 kG cm/ms) control position and angle at the foil [nagaitsev_lebdev_rcs p. 16]. Closed orbit at the foil [nagaitsev_lebdev_rcs p. 19]:
  $$A_x(t) = -A_{x0}\cos\phi(t),\quad A_y(t) = -A_{y0}\sin\phi(t),$$
  with $\phi$ swept from $\phi_0$ toward $\pi/2-\phi_0$ in the first half of injection and back in the second half ("double pass"), $A_{x0} = 11.1$ mm, $A_{y0} = 10.8$ mm, $\phi_0 = 79$ mrad, $T_{inj} = 4.3$ ms (their Table I gives 2.1 ms injection; not reconciled). Injected-beam angle correlated with position: $\theta_x = x/L_x$, $\theta_y = y/L_y$ with $L_x = -42$ m, $L_y = 46$ m. Linac β, α = ring values × 0.345. After painting the beam is parked at -7.61 mm and does not touch the foil again [nagaitsev_lebdev_rcs p. 16, 19].
- CSNS: four horizontal and four vertical painting bumps around a DC chicane, anti-correlated [tang_ring_design p. 13-14].
- SNS: correlated painting [tang_ring_design p. 14].

### 5.4 Longitudinal painting

| Source | Momentum offset of linac beam | Bucket half-height | Chopping window | Result | Origin |
|---|---|---|---|---|---|
| PIP-II Booster (0.8 GeV, 474.2 m, 20 Hz) | $7\times10^{-4}$ | $2.2\times10^{-3}$ | 55 % of RF period; injection over 7 synchrotron periods | bunching factor 2.5 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] |
| Nagaitsev-Lebedev (2 GeV, 553.2 m, 10 Hz) | $7\times10^{-4}$ | $5\times10^{-3}$ | 73 % of bucket (±7.3 ns) | bunching factor 2.2 | [nagaitsev_lebdev_rcs p. 22] |
| J-PARC RCS (0.4 GeV, 348.3 m, 25 Hz) | +0.4 % (500 ns chop) or +0.5 % (400 ns) | - | chopping factor 0.54 | bunching factor about 0.4 with 2nd harmonic $0.8V_{rf}\cos\phi_s$ for about 6 ms | [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 160-163] |
| Proton Driver II (0.6 GeV, 474.2 m, 15 Hz) | - | - | - | 0.1 eV s injected → 0.2 eV s circulating | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94] |

(PIP-II and Nagaitsev-Lebedev write the bunching factor as peak over average current; J-PARC as average over peak, so 2.5 and 0.4 express similar flatness.) SNS adds an energy-spreader cavity and an energy-corrector cavity in the transport line [wei_ring_design/01_p001-028 p. 16]. Details: `rf_acceleration_and_ramp.md`.

### 5.5 Injection on the magnet ramp

- J-PARC injects over about 500 µs straddling the field minimum [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 160].
- Nagaitsev-Lebedev start injection 1.05 ms before the minimum of the 10 Hz cycle; the ±0.11 % field variation is compensated by dipole correctors [nagaitsev_lebdev_rcs p. 6].
- Eldred-Valishev: a 2nd harmonic of the magnet ramp may be needed to flatten the field during their 2.2 ms injection; the Booster instead uses horizontal correctors to stabilize the injection orbit [eldred_valishev_rcs p. 17].
- Note (not in source): for a 20 Hz sine ramp from 4.881 to 29.65 T m, $B(t) = \bar B - \hat B\cos\omega t$ with $\hat B/B_{min} = (29.65-4.881)/(2\times4.881) = 2.537$; over ±0.275 ms around the minimum, $\Delta B/B = 2.537\,(\omega t)^2/2 = 1.5\times10^{-3}$ ($\omega t = 0.0346$), compared with the $2.2\times10^{-3}$ bucket half-height and the $10^{-4}$ stability asked for longitudinal painting. The same formula reproduces the Nagaitsev-Lebedev ±0.11 % (10 Hz, ±1.05 ms, 2 → 8 GeV).
- Syphers-Eldred: with magnets on a resonant circuit the bend field changes by 1-2 % during a nearly 3 ms injection [syphers_eldred_rcs_design p. 33]. The final PIP-II ORBUMP supply delivers a 600 µs pulse, which covers the 0.55 ms injection [johnson_pip2_injection p. 26].

### 5.6 Final PIP-II painting system (2024): method, waveforms, magnets

Johnson's 2024 review gives the painting system as finalized for the PIP-II Booster (0.8 GeV, 474.2 m, 20 Hz) [johnson_pip2_injection p. 11, 14, 16-21, 27].

Method:

- Anti-correlated phase-space painting (proposed by V. Lebedev). The linac beam is fixed in position and angle on the foil; the ring closed orbit moves. Horizontal phase space is painted from the outside in, vertical from the inside out, with sine and cosine functions [johnson_pip2_injection p. 11, 16].
- Target: 95 % normalized emittance 16 π mm mrad in both planes (10.259 π mm mrad unnormalized) [johnson_pip2_injection p. 11].
- Amplitudes at the foil: horizontal 6 mm, vertical 16 mm on top of the 97 mm ORBUMP bump [johnson_pip2_injection p. 8, 10, 18]. Start-of-painting phase space (p. 11 plot): linac beam offset 6.06 mm (x) and 10.98 mm (y) from the ring closed orbit, the linac ellipse touching the outer edge of the ring ellipse; ring ellipse half-widths about 8.0 mm / 1.3 mrad (x) and 14.3 mm / 0.72 mrad (y) (read from figure, approx.).
- Closed-orbit trajectory during painting (p. 16, read from figure, approx.): from (x, y) = (-6.1, 113) mm at start of injection through (-4, 104.7), (-2, 102.6) to (0, 102) mm at the end of injection, then a vertical step to (0, 97) mm to remove the beam from the foil. Note (not in source): the vertical span of this plot is 11 mm, against 16 mm quoted elsewhere in the deck; the deck does not reconcile them.

Waveforms (integrated field versus time, read from figure, approx.) [johnson_pip2_injection p. 16]:

| Time (ms) | 0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 | 0.55 |
|---|---|---|---|---|---|---|---|
| S10 horizontal, $\cos[\frac{\pi}{2}(1-2\varepsilon)\tau]$ (G m) | 18.3 | 17.6 | 15.5 | 12.2 | 7.7 | 2.7 | 0 |
| L10 vertical, $1-\sin[\frac{\pi}{2}(1-2\varepsilon)\tau]$ (G m) | 37.8 | 27.4 | 17.6 | 9.4 | 3.5 | 0.4 | 0 |

$\tau$ and $\varepsilon$ are not defined on the slide (presumably time normalized to the painting time and a small parameter). Note (not in source): 18.3 G m = 0.00183 T m and 37.8 G m = 0.00378 T m, close to the HPMS10 and VPML10 integrated fields in the table below.

Painting magnet locations and strengths (MAD-X optimization; one magnet per location) [johnson_pip2_injection p. 18]. Horizontal magnets in the short straights around L11:

| | HPMS09 | HPMS10 | HPMS11 | HPMS12 |
|---|---|---|---|---|
| $\beta_x$ (m) | 35 | 32.4 | 34 | 33.6 |
| $\beta_y$ (m) | 5.15 | 5.25 | 5.25 | 5.2 |
| $\sigma_x$ / $\sigma_y$ (mm) | 7.76 / 2.97 | 7.47 / 3.00 | 7.65 / 3.00 | 7.60 / 2.98 |
| 10 $\sigma_x$ / 10 $\sigma_y$ (mm) | 77.6 / 29.7 | 74.7 / 30.0 | 76.5 / 30.0 | 76.0 / 29.8 |
| Kick (mrad) | 0.268 | 0.389 | 0.385 | 0.275 |
| Integrated field (T m) | 0.00131 | 0.00189 | 0.00186 | 0.00134 |

Vertical magnets in the long straights:

| | VPML10 | VPMG11U | VPMG11D | VPML12 |
|---|---|---|---|---|
| $\beta_x$ (m) | 6.1 | 16.8 | 17.5 | 6 |
| $\beta_y$ (m) | 20 | 13.1 | 12.6 | 20 |
| $\sigma_x$ / $\sigma_y$ (mm) | 3.23 / 5.85 | 5.36 / 4.73 | 5.47 / 4.64 | 3.20 / 5.85 |
| 10 $\sigma_x$ / 10 $\sigma_y$ (mm) | 32.3 / 58.5 | 53.6 / 47.3 | 54.7 / 46.4 | 32.0 / 58.5 |
| Kick (mrad) | 0.781 | 0.191 | 0.226 | 0.778 |
| Integrated field (T m) | 0.0038 | 0.0009 | 0.0011 | 0.0038 |

Positions from the MAD-X plots (read from figure, approx.): horizontal magnets at $s \approx$ 178.6, 196.5, 216.3, 236.6 m, each at a $\beta_x$ maximum; vertical magnets at $s \approx$ 188.9 (L10 centre), 201.4 and 213.1 (the two ends of L11) and 227.2 m (L12 centre); L11 centre at $s \approx 207$ m. The horizontal painting bump spans $s \approx 178$-234 m (peaks about 9.5 mm at 198 and 217 m, 6 mm across L11); the vertical one $s \approx 188$-227 m (16 mm flat from 204 to 211 m) [johnson_pip2_injection p. 18].

Note (not in source): the sigmas in these tables correspond to an rms unnormalized emittance of $\sigma^2/\beta \approx 1.71$ mm mrad, i.e. 16/(6 × 1.5596), the painted 95 % emittance divided by 6 (as computed on the source page). The kicks are consistent with a simple bump rule: a vertical kick $\theta$ at $\beta_k$ gives an offset $\theta\sqrt{\beta_k\beta_f}\sin\Delta\phi$ at the foil; VPML10, $0.781\times\sqrt{20\times20.03} = 15.6$ mm, about the 16 mm vertical amplitude at $\Delta\phi \approx 90°$. HPMS10: $0.389\times\sqrt{32.4\times6.17} = 5.5$ mm, about the 6 mm horizontal amplitude.

Design reasoning and hardware [johnson_pip2_injection p. 17-21]:

- Space for the magnets in the present Booster is small: in the short straight PMG11U position about ±6 in (±152 mm) transversely and about 9.8 in (249 mm) longitudinally, next to the BMA corrector package; bellows and BPM bore 4.5 in (114 mm) [johnson_pip2_injection p. 17].
- Moving the magnets from the short to the long straights and choosing β maxima cut the largest integrated field from 0.0179 T m (450 A, 1.1 kV) to 0.0038 T m (112 A, 250 V); halving the gap brought it to 66 A, 120 V. Design integrated field for all magnets 0.0046 T m (about 20 % overhead) [johnson_pip2_injection p. 18-19].
- Eddy currents: a 1 mm Inconel pipe delays and shields the pulsed field (peak 0.0041 vs 0.0043 T m, a lag of about 0.02 ms) and gives ±10 % field non-uniformity across ±3 cm; without a metallic pipe the non-uniformity is below 1 % apart from a 3 % gradient from the parallel gap, compensated by a 3 % angular pole tilt. A rectangular ceramic beam tube was chosen [johnson_pip2_injection p. 19, 21].
- Universal C-magnet ("horizontal orientation", rotated for vertical use): ARNON5 laminated core, solid copper coil, copper septum plate on the open side; gap 70 mm, core height 170, depth along the beam 100, overall width 260 (units not printed, mm presumably). An earlier 138 mm gap version, 0.1016 m long, gave 0.018 T peak field and 0.0044 T m over ±0.3 m (effective length about 0.24 m) [johnson_pip2_injection p. 19-20].
- Spool piece for the short straight: 11.00 in (279 mm) long with a 7.26 in (184.4 mm) ceramic section [johnson_pip2_injection p. 20].
- Power supply validated with an arbitrary-waveform generator replicating the vertical waveform: 92 A peak, about ±360 V, tracking error about 2 % (2.73 A of 92 A on the trace) [johnson_pip2_injection p. 20].

Note (not in source): the painting magnets act only on the circulating protons (they are outside the injection straight), so the Lorentz-stripping limit does not apply to them; their field (0.018 T) is also far below it.

## 6. Optics at the foil and around the injection straight

### 6.1 Beta functions at the foil

| Design | $\beta_x$ (m) | $\alpha_x$ | $\beta_y$ (m) | $\alpha_y$ | $D_x$ (m) | Origin |
|---|---|---|---|---|---|---|
| Present Booster, PIP-II injection (Long 11) | 6.17 | -0.095 | 20.03 | -0.028 | 2.18 ($D'_x = 0$) | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |
| PIP-II linac beam at the foil | 2.98 | -0.046 | 9.67 | -0.014 | 0 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |
| Final PIP-II, ring at the foil (equations) | 6.17 | -0.09 | 20.3 | -0.022 | about 2.2 | [johnson_pip2_injection p. 8, 11] |
| Final PIP-II, ring at the foil (plot) | 6.17 | -0.095 | 20.03 | -0.028 | - | [johnson_pip2_injection p. 11] |
| Final PIP-II, linac specified at the foil | 3.24 | -0.0474 | 10.7 | -0.0116 | about 0 (BTL plot) | [johnson_pip2_injection p. 11, 12] |
| Final PIP-II, linac in the plot | 3.0003 | -0.046196 | 9.7401 | -0.013616 | - | [johnson_pip2_injection p. 11] |
| Syphers-Eldred 2 GeV AR, 17 m injection straight | $\beta_x\beta_y = 440$ m² (centre about 33 / 14 m, read from figure, approx.) | - | | | 0 | [syphers_eldred_rcs_design p. 39] |
| Syphers-Eldred 2 GeV RCS, 10-12 m insertion centre (not a foil design) | about 6.5 | - | about 13 | - | 0 | [syphers_eldred_rcs_design p. 36] (read from figure, approx.) |
| Proton Driver II | 9.890 | -3.243 | 12.534 | 3.833 | 0.0 (Table 7.1); -0.027 (text) | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94-95] |
| Nagaitsev-Lebedev | $\sqrt{\beta_x\beta_y} = 20.5$ | - | | | 0 | [nagaitsev_lebdev_rcs p. 3-4] |
| Eldred-Valishev RCS | $\beta_x\beta_y = 320$ m² (geometric mean 17.9 m) | - | | | 0 (straight) | [eldred_valishev_rcs p. 22] |
| J-PARC RCS | not printed; insertion betas reach 26-30 m | - | | | 0 | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119-121] |

Design reasoning in the sources:

- Proton Driver II: beam size at the foil large enough to avoid excessive foil temperature, but large β increases emittance growth from multiple Coulomb scattering; compromise $\beta_x \approx \beta_y \approx 10$ m [protondriver2_2002/01_ch01-03_layout_optics p. 23].
- Nagaitsev-Lebedev: the optics of seven half-cells near injection are modified (two doublets replace FODO quads) to raise $\sqrt{\beta_x\beta_y}$ from 5.5 to 20.5 m, lowering foil heating by more than an order of magnitude; local β peaks reach about 40 m [nagaitsev_lebdev_rcs p. 3-4].
- Eldred-Valishev: large β at injection reduces foil heating unless laser stripping is used [eldred_valishev_rcs p. 18].
- The linac beam is matched at the foil to the ring Twiss scaled by the emittance ratio (0.483 in PIP-II, 0.345 in Nagaitsev-Lebedev), with zero linac dispersion [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] [nagaitsev_lebdev_rcs p. 19]. See Section 6.8 for the criterion.
- Syphers-Eldred: their 10-12 m RCS insertion optics assume transfer from an accumulator ring or laser stripping; "for direct foil injection, beta functions and injection insertion length would be increased" [syphers_eldred_rcs_design p. 36]. Their AR uses $\beta_x\beta_y = 440$ m² in a 17 m straight at 2 GeV with 35×10¹² [syphers_eldred_rcs_design p. 39].
- Eldred-Shiltsev: foil emittance growth per pass is proportional to β at the foil (Section 4.7) [eldred_shiltsev_sc p. 7].

Note (not in source): beam half-size at the foil for 16 mm mrad (95 %, normalized) at 0.8 GeV, i.e. 10.27 mm mrad geometric: 8.0 mm at β = 6.17 m, 10.1 mm at 10 m, 14.3 mm at 20 m, 17.6 mm at 30 m; for the 25 mm mrad acceptance: 9.9, 12.7, 17.9, 21.9 mm.

### 6.2 Dispersion at the foil

- Dispersion-free injection: Proton Driver II ($D_x = 0$ in the straights) [protondriver2_2002/01_ch01-03_layout_optics p. 19], J-PARC (insertions have $\eta = 0$) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119], Nagaitsev-Lebedev [nagaitsev_lebdev_rcs p. 4], SNS and CSNS [wei_ring_design/01_p001-028 p. 15] [tang_ring_design p. 13]. Reasons: independent transverse and longitudinal painting, tolerance to linac energy errors [wei_ring_design/01_p001-028 p. 15]; RF cavities in the same straights need zero dispersion [protondriver2_2002/01_ch01-03_layout_optics p. 23].
- The present Booster injects at $D_x = 2.18$ m; the linac spot is shifted 1.5 mm outward for the longitudinal-painting offset $\Delta p/p = 7\times10^{-4}$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59-60]. The final PIP-II design keeps $D_x \approx 2.2$ m at the foil, with the BTL delivering $D \approx 0$; dispersion matching is not discussed [johnson_pip2_injection p. 8, 12]. Note (not in source): the resulting mismatch is $D_x\sigma_\delta = 2.18\ \mathrm{m}\times2.2\times10^{-4} = 0.48$ mm rms, compared with the linac rms size at the foil of $\sqrt{3.0\ \mathrm{m}\times0.192\ \mathrm{mm\,mrad}} = 0.76$ mm horizontally; it is small against the 8 mm painted half-size but not negligible against the injected spot. With $D_x = D'_x = 0$ at the foil the question does not arise.
- Requirement 14 asks for $D'_x = 0$ at the centre of the injection section. The present Booster long straight has $D'_x = 0$ with small $\alpha$ (-0.095, -0.028) at the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]. Note (not in source): in a straight whose optics are mirror-symmetric about its centre, $D'_x = 0$ and $\alpha_{x,y} = 0$ at the centre; a foil at that point makes the matched linac $\alpha_L = k\alpha_B = 0$ too. The small non-zero $\alpha$ of the Booster foil reflects that the foil is not exactly at the symmetry point.
- Dispersive injection (ISIS, ESS) injects in the middle of a lattice dipole in a high-dispersion arc, and allows momentum-halo collection 180° downstream [wei_ring_design/01_p001-028 p. 12, 14-15].

### 6.3 Present Booster long-straight optics (where the PIP-II numbers come from)

- 24 periods FOFDOOD of 19.76 m; 6 m long straight; $\beta_x$ about 6-6.8 m and $\beta_y$ about 20-21 m in the long straight; $\beta_x$ about 33 m in the short straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] [booster_rookie_book/01_p001-046 p. 15, 20].
- Dispersion in the long straight: about 1.2 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; 2.18 m at the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]; 1.841 m (1973 design) [booster_1973/01_p001-053 p. 14]; about 2.0 m (read from figure, approx.) [booster_rookie_book/01_p001-046 p. 20]. The sources disagree; 1.2 m is the outlier.
- Full lattice: `existing_booster_lattice_and_magnets.md`.

### 6.4 Quadrupoles around the foil and separation of beams

- Proton Driver II: the foil sits between the F and D quads of a doublet. A defocusing quad upstream of the foil separates injected and circulating beams at the injection Lambertson; a focusing quad behind the foil separates the H0 from the circulating beam at the entrance of the neutral-beam dump; the drifts of the adjacent cells hold the H- line and the H0 dump [protondriver2_2002/01_ch01-03_layout_optics p. 23-24]. A 2 m septum upstream of the foil gives 400 mm separation between H- and protons at the quadrupole upstream of the foil [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95].
- J-PARC: the incoming beam passes through the corner of the useful quadrupole aperture; septa beside the quadrupoles increase the separation; after retuning, the injection angle is adjusted by steering magnets in the line [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141] [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]. RCS vacuum ducts in the injection quads are elliptical 400 × 300 mm (264 mm round elsewhere) [jparc_tdr/13_ch10b_parameter_list p. 764].
- Nagaitsev-Lebedev: the injection quads have 45 mm aperture radius [nagaitsev_lebdev_rcs p. 23].

### 6.5 Phase advances

- Painting kickers: the phase advance between the first and last painting kickers (on each side of the foil) should be close to 180° to limit kicker strength [protondriver2_2002/01_ch01-03_layout_optics p. 23-24]. J-PARC vertical painting magnets are in the line at phase π upstream of the foil [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142]. 1973 Booster: much weaker bump magnets would work at 1/4 betatron wavelength from the inflector, but those straights were full of RF cavities [booster_1973/03_p098-122 p. 108].
- Foil to collimators: at least $2\pi/3$ phase advance between the foil and the first arc, with two-stage scattering collimators there; SNS lacks this, J-PARC puts its main collimators between injection and the first arc [eldred_valishev_rcs p. 18, 25]. J-PARC: injection in the first 1.5 cells of the injection insertion, transverse primary collimators just downstream, five secondaries downstream of them; longitudinal primary at the dispersion maximum of the arc upstream; efficiency 98-99 % [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 148-149]. Proton Driver II: collimators in the first 58 m of the arc after the injection straight, secondaries at phase advances near $k\pi\pm30^\circ$ from the primaries [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84-85]. Nagaitsev-Lebedev: collimators downstream of Q7, all within the injection-extraction straight [nagaitsev_lebdev_rcs p. 24]. Full treatment: `collimation_and_beam_loss.md`.

### 6.6 Optics perturbation by bumps and chicane

- J-PARC: bump magnets are rectangular, so the bumped orbit sees edge focusing: kicks up to 57 mrad (fixed) and 26 mrad (painting) at 0.4 GeV give up to 0.05 vertical and 0.001 horizontal tune shift and up to +10 % vertical β [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 145-146].
- Nagaitsev-Lebedev: DC chicane gives a ±5 % vertical β wave, correctable with trims [nagaitsev_lebdev_rcs p. 16].
- SNS tune-shift budget: fixed injection chicane ±0.004, injection painting bump ±0.001 [wei_ring_design/01_p001-028 p. 25].
- Proton Driver II: kickers cause negligible perturbation of β and dispersion [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95].
- Field quality: chicane magnets $10^{-3}$ multipole tolerance (lattice dipoles and quadrupoles $10^{-4}$) [wei_ring_design/01_p001-028 p. 22].
- Final PIP-II: lattice distortion by the ORBUMP dipoles negligible; small x-y orbit coupling only during injection, from the off-axis orbit through the combined-function magnets [johnson_pip2_injection p. 9]. Note (not in source): the vertical orbit plotted on p. 8 is non-zero from $s \approx 59$ to 79 m, beyond the 64-74 m of L11 (read from figure, approx.), and the painting bumps (6 mm H, 16 mm V) are closed by magnets in L10, L12 and the short straights, so the painted orbit necessarily passes off-axis through the lattice magnets between them. A replacement that paints with magnets outside the injection straight must check the same effect in its own quadrupoles and sextupoles (feed-down); the deck does not quantify it.
- Painting magnet field quality: pulsed magnets in metallic pipes show ±10 % non-uniformity (Section 5.6) [johnson_pip2_injection p. 19].

### 6.7 Apertures in the injection region

- J-PARC: the injection bump orbit must keep the full ring acceptance (486 π mm mrad) to avoid uncontrolled loss at the injection point [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141]. Beam-stay-clear half-width [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467]:
  $$\mathrm{BSC} = \sqrt{\beta\varepsilon} + \eta\,(dp/p) + \text{orbit stability} + \text{orbit adjustment width} + \text{COD},$$
  with $\varepsilon$ = 10π mm mrad for the injected beam, $dp/p$ = ±0.3 %, COD 3 mm.
- PIP-II Booster insert: D magnet pole tips ±28.6 mm on the central orbit; aperture "6 in" and "5 in" between the chicane magnets, +160 mm inside PM-2 where it is set by the injected trajectory (read from figure, approx.) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56].
- Nagaitsev-Lebedev: chamber radius 42 mm at the foil [nagaitsev_lebdev_rcs p. 17].
- Proton Driver II: full aperture 152.4 × 101.6 mm [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94].
- SNS injection-kicker chambers are ceramic with a 1 µm Cu + 0.1 µm TiN coating [wei_ring_design/02_p026-050 p. 32]; J-PARC injection bump magnets are out of vacuum [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141]. The final PIP-II painting magnets use a rectangular ceramic tube inside a spool [johnson_pip2_injection p. 20-21]. See `vacuum_chambers_and_component_spacing.md`.
- Syphers-Eldred (2 GeV): the incoming H- line clears the circulating orbit by 58.2 cm at the upstream end of the 17 m straight, "enough for the horizontal width of the quadrupole focusing triplet" [syphers_eldred_rcs_design p. 34]. Final PIP-II: the H- runs 210 mm above the unbumped ring orbit before the insert (Section 1.4) [johnson_pip2_injection p. 10].

### 6.8 Matching the injected beam at the foil and matching the BTL

Criterion (Johnson, after Ostiguy, PIP-II doc 7970) [johnson_pip2_injection p. 11, 14]: to minimize parasitic foil hits, the injected phase-space ellipse should have the same orientation and curvature as the circulating (painted) ellipse at the foil, with

$$\frac{\beta_L}{\beta_B} \ge \left(\frac{\epsilon_L}{\epsilon_B}\right)^{1/3},$$

using unnormalized 95 % emittances, $L$ = linac (injected) beam, $B$ = Booster (painted) beam. The smaller the ratio (within this bound), the fewer parasitic hits. The specified linac Twiss are

$$\beta_{L} = k\,\beta_B,\qquad \alpha_{L} = k\,\alpha_B,\qquad k = \left(\frac{\epsilon_L}{\epsilon_B}\right)^{1/3},$$

in each plane. The slide's cartoon shows three cases: a linac ellipse too flat (β too small), too tall (β too large) and "matched" (same aspect ratio) [johnson_pip2_injection p. 11].

| Source | $\epsilon_L$ (95 %, unnorm.) | $\epsilon_B$ (95 %, unnorm.) | $k$ used | $\beta_{L,x}$ / $\beta_{L,y}$ (m) |
|---|---|---|---|---|
| PIP-II CDR | - | - | 0.483 | 2.98 / 9.67 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |
| Johnson, specified values | about 1.49 (from $6\times0.25\,\beta\gamma$) | 10.259 | 0.525 | 3.24 / 10.7 [johnson_pip2_injection p. 11] |
| Johnson, plot | 1.1541 | 10.259 | 0.486 (printed 0.48627) | 3.0003 / 9.7401 [johnson_pip2_injection p. 11] |
| Nagaitsev-Lebedev (2 GeV) | - | - | 0.345 | - [nagaitsev_lebdev_rcs p. 19] |

Note (not in source): $(1.1541/10.259)^{1/3} = 0.483$, the CDR factor; $(1.49/10.259)^{1/3} = 0.525$. The deck does not reconcile its two sets (as noted on the source page).

BTL matching in the final PIP-II design [johnson_pip2_injection p. 12, 14]:

- The end of the BTL has been matched to the specified foil values; the end values in the MAD-X plot are about 3.3 m ($\beta_x$) and about 10 m ($\beta_y$) with dispersion about zero (read from figure, approx.).
- Eight quadrupoles at the end of the BTL independently adjust the H and V Twiss functions at the foil; six dipole correctors at the end of the BTL independently adjust the H and V beam position on the foil.
- Upstream of the injection insert the line has a vertical dogleg (BVUP, BVDN) that sets the 97 mm elevation difference between H- and foil level, a high-β region (β_x about 55 m) and a chute (layout in Section 1.4).
- The PIP-II CDR adds: fast correctors at the end of the line compensate the motion of the linac beam on the foil when a chicane dipole that the H- crosses changes field during painting [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]; in the final design the ORBUMP bump is fixed during injection and painting is done by magnets the H- does not cross, so this compensation is not needed (Note (not in source): inferred from p. 8-11 of the deck, which state that the linac beam stays fixed on the foil).

Note (not in source), what changes when the same BTL feeds a new ring: the linac emittance and the painted target fix $k$; the new ring's Twiss at the foil fix the four targets $\beta_{L,x}, \alpha_{L,x}, \beta_{L,y}, \alpha_{L,y}$, plus $D_x = D'_x = 0$ if the new ring's foil is dispersion-free (the BTL already delivers $D \approx 0$). With eight independent quadrupoles at the end of the line, targets of the same order as today (a few m to about 10 m) are within the demonstrated range. The geometric interface (elevation 221.641 m of the arriving H-, the vertical dogleg, the shallow horizontal approach from the side enclosure) stays fixed unless the line is rebuilt; a replacement ring that keeps the PIP-II injection point at L11 and vertical injection from above inherits it. The sources give no strengths for the BTL quadrupoles.

## 7. Injection layouts, element by element

### 7.1 PIP-II Booster, 0.8 GeV, Long 11 (5.6804 m flange-to-flange)

Vertical chicane of four pulsed dipoles (the 2006 three-bump design with the centre magnet split into ORBUMP 2a and 2b), foil after the central pair, absorber after the last dipole [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54-57]. Long 11 is at $s$ = 204.3 to 210.3 m of the ring [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58]. Table 2.15; accumulated length is measured from the flange of the upstream gradient magnet, at the end of each element [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]:

| # | Element | Accumulated (m) | Flange-flange or drift length (m) | Magnetic length (m) | Field (T) |
|---|---|---|---|---|---|
| 1 | Drift 1 | 0.07067 | 0.07067 | | |
| 2 | ORBUMP 1 | 0.7624 | 0.69171 | 0.5585 | 0.3496 |
| 3 | Drift 2 | 1.7724 | 1.01 | | |
| 4 | ORBUMP 2a | 2.4641 | 0.69171 | 0.5585 | 0.3496 |
| 5 | ORBUMP 2b | 3.1558 | 0.69171 | 0.5585 | 0.3496 |
| 6 | Drift 3 | 3.2570 | 0.1012 | | |
| 7 | Foil changer | 3.5617 | 0.3047 | | |
| 8 | Drift 4 | 4.1667 | 0.6050 | | |
| 9 | ORBUMP 3 | 4.8584 | 0.69171 | 0.5585 | 0.3496 |
| 10 | Drift 5 | 5.1584 | 0.3 | | |
| 11 | Absorber | 5.6584 | 0.5 (printed ".05") | | |
| 12 | Drift | 5.6804 | 0.02202 | | |

The absorber length is printed ".05" but the accumulated lengths and the text (minimum 0.5 m at 800 MeV) give 0.5 m. Note (not in source): each ORBUMP gives 0.3496 T × 0.5585 m = 0.1953 T m = 40.0 mrad at 0.8 GeV; flange-to-flange minus magnetic length leaves 0.133 m per magnet for coil ends and flanges.

Orbit and beams: closed orbit moved to 45 mm at the foil, collapsing by about 17 mm to about 28 mm during injection, back to zero after; about 68 mm in ORBUMP 2a/2b; H- arrives at the foil at 45 mm with -40 mrad vertical angle [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55]. (Painting is given elsewhere as 11 mm vertical, Section 5.2.) The vertical chicane also does the vertical painting; horizontal painting uses correctors in the short straights on both sides [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178].

Upstream of the straight: C-dipole 1.8 m, 0.326 T, -120 mrad, over the upstream gradient magnet (0.15 m above its steel), ending 0.505 m upstream of ORBUMP 2 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57].

Figure 2.49 (elevation, beam-line coordinate 6-14 m, read from figure, approx.): upstream gradient magnet ends at about 7.5 m; PM-1 about 7.7-8.3; PM-2a about 9.0-9.8; PM-2b about 9.8-10.5; foil changer about 10.6-10.9; PM-3 about 11.5-12.2; absorber about 12.6-13.1; downstream gradient magnet from about 13.2 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56].

Other equipment that must fit between the dipoles (not in Table 2.15): correction element package 0.6 m; vacuum bypass and valve 0.45 m; ion pumps 0.2 m; horizontal painting dipole about 0.2 m; diagnostics/instrumentation about 0.25 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56].

### 7.2 PIP-II alternative: lengthened straight, four-bump chicane

- Motivation: MARS model of the 7.1 layout with 400 W of waste beam (2 % H- miss + 0.2 % H0; absorber of a 5 × 5 × 30 cm tungsten core, 15 cm steel, on a concrete pedestal, with marble) gives about 4 MGy/yr at the downstream gradient magnet and about 100 mSv/hr residual; with 20-30 MGy insulation life the magnet would be replaced every 5-7 years [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179].
- Alternative: shorten the gradient magnets by about 30 % to lengthen the straight by about 0.86 m; vertical four-bump chicane with the foil between the two central dipoles at the bump peak; waste beam hits the absorber farther from the magnet aperture; room for shielding and for separate painting magnets in both planes. Coil dose 0.12 MGy/yr; residual dose 10-100 mSv/hr [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]. Note (not in source): 5.68 + 0.86 = 6.54 m.
- Figure 3.89 (elevation vs $s$, read from figure, approx.): upstream gradient magnet ends at about 6.6 m; chicane dipoles at about 7.0-7.6, 9.2-9.6, 9.7-10.1 and 11.8-12.2 m; four thin painting magnets at about 5.7, 8.5, 11.3 and 15.6 m (two outside the straight); absorber "L = 0.50 m" at about 12.5-12.8 m, with "0.237 m" and "0.3080 m" printed next to it; downstream gradient magnet starts at about 13.8 m (about 7.2 m clear in the drawing, more than 6.54 m; the figure is schematic). H- descends from about 106 mm to about 55 mm at the foil [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179].
- MARS model of the alternative: 30 cm tungsten absorber in 10 cm steel, 10 cm marble upstream of the gradient magnet [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179-180].
- The source does not say how the bending and focusing lost by shortening the gradient magnets would be restored.

### 7.2a Final PIP-II L11 insert (2024): 6.82 m, symmetric 4-bump vertical chicane

This is the design adopted for PIP-II (Johnson, October 2024) [johnson_pip2_injection p. 8-14, 25-27]. It is the only symmetric 4-bump H- chicane at 0.8 GeV in the references.

Key features as printed [johnson_pip2_injection p. 9]: injection L11 straight increased by 1 m; the CFMs next to L11 reduced by 3/4 m (an older version of the slide says "reduce GM length by ~0.75 m"); dedicated injection absorber in the ring; dedicated painting magnets outside the injection straight; foil heating not an issue; lattice distortion due to the ORBUMP dipoles negligible; small x-y coupling only during injection (off-axis orbit through the CFMs); excited H0 not an issue; Lorentz stripping in ORBUMP not an issue; largest loss mechanisms in L11 are H- missing the foil (1-2 % of 17 kW, 170-350 W, into the absorber) and large-angle foil scattering.

Element sequence of the straight (schematic plan, not to scale; along the beam) [johnson_pip2_injection p. 10, 13]:

| # | Element | Remark |
|---|---|---|
| - | GMF (≈ 2.9 m), corrector, GMDS (≈ 2.1 m, new short D magnet) | upstream lattice magnets on a new CFM girder; 600 l/s ion pump under the GMF-GMDS gap |
| 1 | gap ≈ 1 m | circled on the drawing; the BTL arrives here above the ring orbit |
| 2 | OB 1 (ORBUMP 1) | on the new injection girder |
| 3 | spool | ion pump ≈ 600 l/s |
| 4 | OB 2 | |
| 5 | foil (foil changer above) | ion pump 600 l/s |
| 6 | OB 3 | |
| 7 | spool | ion pump ≈ 600 l/s |
| 8 | OB 4 | |
| 9 | ABS (injection absorber) | on its own stand; the circulating orbit passes through an opening |
| 10 | BMA corrector package, sector vacuum valve, pump-out port | |
| - | GMDS, GMF | downstream lattice magnets on a new CFM girder |

"New SS length (f-f) 6.82 m" spans from the end of the upstream GMDS to after the BMA. The new injection girder carries OB 1 to OB 4; a 3-plate distribution stripline runs above the magnets [johnson_pip2_injection p. 10, 13, 25].

Positions from the envelope plot cartoon (read from figure, approx.; the boxes are drawn over the plot and only indicative): upstream gradient magnet ends at about 6.4 m, ORBUMP 1 at 6.6-7.2 m, ORBUMP 2 at 8.5-9.1 m, foil at 9.25 m, ORBUMP 3 at 9.6-10.2 m, ORBUMP 4 at 11.5-12.1 m, absorber at 12.25-12.8 m, corrector at 13.0-13.25 m, downstream gradient magnet from about 13.35 m. The closed orbit rises from about 9 at 6.8 m to a plateau of about 100 between 9.0 and 9.8 m and returns at about 12.2 m (units not printed, mm presumably) [johnson_pip2_injection p. 9].

Beams and elevations [johnson_pip2_injection p. 9-10]:

| Level | Elevation (m) | Offset |
|---|---|---|
| H- in the BTL (after the BTL dogleg) | 221.641 | 97 mm above the foil level |
| Injection elevation (foil, linac spot) | 221.544 | 113 mm above the unbumped orbit |
| Closed orbit at end of painting | 221.528 | 16 mm painting below the foil level |
| Unbumped proton closed orbit | 221.431 | ORBUMP bump 97 mm |

- The H- is bent down from 221.641 m to the foil level; unstripped H- is bent up into the absorber by the downstream inner dipole; H0 goes straight into the absorber; protons follow the bumped closed orbit back to the central orbit through an opening in the absorber [johnson_pip2_injection p. 9-10].
- ORBUMP magnet: box core with a single-turn conductor with cooling channels, revised half-core clamping, simplified manifold; injection girder Ansys analysis done (EN12427); ORBUMP power supply: 10-cell switched-capacitor supply, 20 kA, 600 µs pulse, 20 Hz, five two-cell cabinets 18 ft 4 in (5.59 m) wide, 7 ft high, 5 ft deep [johnson_pip2_injection p. 25-26]. Magnet lengths, gaps and fields are not printed.
- Shortened lattice magnets: a short "D" (BGDS) and a wide-gap D combined-function magnet were designed (2D and 3D OPERA models); random field errors of 50 and 100 units in the two new D magnets can be compensated with the Booster correctors [johnson_pip2_injection p. 23-24]. This answers, for the final design, how the lattice lost by shortening is handled (Section 7.2). Hardware status in `existing_booster_rf_injection_extraction.md`.

Note (not in source), ORBUMP strength estimate from the cartoon: with outer-to-inner magnet centre spacing about 1.9 m (6.9 to 8.8 m) the 97 mm bump needs a kick of about 97/1.9 = 51 mrad, and the H- (113 mm, from the paint level) about 59 mrad; for the CDR ORBUMP magnetic length 0.5585 m this is 0.45-0.52 T, above the 0.35 T limit of Section 3. Because the deck says Lorentz stripping in ORBUMP is not an issue, either the new ORBUMPs are longer than the CDR ones, or the spacing is larger than the cartoon suggests, or the H- does not cross a full-field ORBUMP; the deck gives no numbers to decide. A design agent cannot take ORBUMP fields from this source and must size its own chicane with Section 10.2.

Note (not in source): 6.82 m is 1.14 m longer than 5.68 m and 0.28 m longer than the CDR alternative's 6.54 m.

### 7.2b Syphers-Eldred 2 GeV four-magnet chicane, 17 m straight

Foil injection of 2 GeV H- into an RCS or an accumulator ring (570 m), with 35×10¹² per pulse [syphers_eldred_rcs_design p. 34-35]. Layout (Fig. 15, horizontal axis m, vertical scale ×10 exaggerated; positions read from figure, approx.):

| Element | s (m) | Remark |
|---|---|---|
| Outer chicane magnet 1 | 0.4-0.9 | 0.34 T, circulating beam only |
| H- inflector | about 1-6 | ≤ 0.17 T; H- descends from 58.2 cm off-orbit to the foil |
| (about 6 m between outer and inner magnets) | | room for painting magnets (not shown) |
| Inner chicane magnet 1 | 7.0-8.0 | ≤ 0.17 T (H- crosses it) |
| Stripping foil | about 8.5 | in the 1 m gap between the inner magnets; gap allows future multiple thin foils or laser stripping |
| Inner chicane magnet 2 | 9.0-10.0 | ≤ 0.17 T |
| Second (thicker) foil | about 12 | strips unstripped H- and H0 |
| Diagnostic / dump extraction line | about 12-16 | rising to about 45-50 cm off-orbit at 16 m |
| Outer chicane magnet 2 | 16.1-16.6 | 0.34 T |

The circulating orbit rises from 0 at about 1 m to about 12.5 cm between 7.5 and 9.5 m and returns at about 16 m; "approximate magnet clearance" brackets of ±40 cm at both ends. The outer magnets may share a circuit with the inner ones. The design resembles SNS and J-PARC; the straight is longer because of the higher energy but more compact than simple scaling because the magnets to clear are smaller [syphers_eldred_rcs_design p. 34-35]. The vertical unit (0.1 m) is identified on the source page from the 58.2 cm clearance.

Note (not in source): with $B\rho = 9.29$ T m at 2 GeV, a 1 m inner dipole at 0.17 T kicks 18.3 mrad, and a 0.5 m outer dipole at 0.34 T also 18.3 mrad; a 12.5 cm bump with 18.3 mrad needs about 6.8 m between outer and inner magnet centres, consistent with the 0.65 to 7.5 m spacing of the figure. At 0.8 GeV ($B\rho = 4.88$ T m) the same magnets at the same fields give 34.8 mrad, so the same bump needs about 3.6 m: the chicane scales roughly with $B\rho$ at fixed field.

### 7.3 Present Booster, 0.4 GeV, Long 1

- 2006 three-bump system: three pulsed ORBUMP dipoles displace the closed orbit by about 44 mm onto the foil for about 35 µs; no painting; centre dipole 1.4 kG m, about 44 mrad; ORBUMP spacing about 1.75 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. Fig. 2.47 numbers: offsets 0.021, 0.037 and 0.054 m; 0.085 m for the incoming line; 0.52 m dimension; 23.45 mrad [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. At 800 MeV this system would need about 0.45 T in the centre dipole and leaves no room for a dump [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54].
- Earlier girder (Rookie Book, 1998), in beam order: DC septum, wire scanner, ORBUMP 1, spool piece, valve, ORBUMP 2, foil changer (8 foils, 300 µg), electron catcher, BPM, ORBUMP 3, valve, ORBUMP 4, H- detector, BPM, correction elements, injection toroid; the injected beam is about 8 cm outside the orbit after the septum; the ORBUMPs are pulsed for about "50 ms" (as printed); 5-6 turns in practice [booster_rookie_book/01_p001-046 p. 11-14]. No lengths printed; it fits in the 6 m long straight.
- Full history: `existing_booster_rf_injection_extraction.md`.

### 7.4 Booster 1973, 0.2 GeV protons (multiturn proton injection, historical)

Injection point 2 ft downstream of the centre of a 6 m straight: pulsed septum magnet (3 kG, 8.3°) then a 0.7° electrostatic inflector with a 0.002 inch Ta septum; two pairs of bump magnets (18 inch long, 2.46 inch gap, 4.0 kG peak, 2.75 kG for 59 mrad, 20 kA, 47 µs) for a 1-1/8 inch bump; 3-4 turns of 9π into 90π mm mrad; $Q_x$ = 6.55 [booster_1973/03_p098-122 p. 106-108, 113]. Shown as the non-H- reference case.

### 7.5 Proton Driver II, 0.6 GeV, 474.2 m, 15 Hz (injection in the last two cells of a 75.44 m straight)

- Straight P20: 7 doublet cells of 10.777 m; QD 1.126 m and QF 1.262 m, 0.47 m apart; 0.2 m trims 0.19 m outside each quad; free drift 7.029 m (7.139 m between trims); zero dispersion [protondriver2_2002/01_ch01-03_layout_optics p. 14, 19, 25-26]. RF in about the first 5 cells, injection in about the last 2 cells before arc P30 (read from figure, approx.) [protondriver2_2002/01_ch01-03_layout_optics p. 16]. Cell details: `reference_lattices.md`.
- Element order (Fig. 7.3, plan view): QD, QF, kicker; QD, foil, QF (H- enters from below through the septum, "dY = 8 mm", "1 mrad"); kicker; H0 dump; kicker; QD, QF [protondriver2_2002/04_ch06-12_loss_injection_civil p. 97].
- Positions from Fig. 7.1 (path length 215-240 m; read from figure, approx.): kicker at 216-217 m, septum 221-222 m, QD about 227 m, foil about 227.5 m, QF about 228.5 m, kickers about 230 m and 235.5 m; $\beta_x$ 4.5-14.5 m and $\beta_y$ 7-18.5 m in this region [protondriver2_2002/04_ch06-12_loss_injection_civil p. 96].

Table 7.2, septum and kickers [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99]:

| Element | Field (G) | Current (A) | Inductance (µH) | Length (m) | Pole width (mm) | Gap (mm) | Turns | Septum (mm) |
|---|---|---|---|---|---|---|---|---|
| Septum | 2135 | 6720 | 2.538 | 2 | 40 | 40 | 1 | 15 |
| Kicker-1 | 108 | 37.98 | 126 | 1 | 152 | 102 | 8 | - |
| Kicker-2 | 92 | 22.48 | 126 | 1 | 152 | 102 | 8 | - |
| Kicker-3 | 212 | 74.40 | 126 | 1 | 152 | 102 | 8 | - |

Note (not in source): at 0.6 GeV ($B\rho = 4.07$ T m) the septum bends about 105 mrad and the kickers about 2.7, 2.3 and 5.2 mrad. Kicker-3 (212 G) exceeds the "maximum kicker field 0.19 kG" of the text [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95].

Table 7.1 (selected) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94]: injected 3π mm mrad (95 %) normalized, painted 40π (100 %); 0.1 → 0.2 eV s; 90 µs (45 turns); 3×10¹¹ per bunch, $h = 84$, 42.08 MHz, 1.996 µs; aperture 152.4 × 101.6 mm; tunes 11.415, 7.303; injected σx = 1.95 mm, σy = 2.20 mm; injected beam at 27.00 mm and 9.529 mrad at the foil; half-sizes after painting 17.45 mm (x), 19.64 mm (y).

### 7.6 J-PARC RCS, 0.4 GeV, 348.333 m, 25 Hz (injection in the first 1.5 cells of the injection insertion)

Layout with positions printed in the hardware figure (mm; some digits blurred) [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]:

| Element | Position (mm) | Remark |
|---|---|---|
| BT (end of injection line bend) | 71000 | |
| QDX | 71674 | ring quadrupole |
| PB1 | 72834 (blurred) | painting bump |
| SEPT1 | 73100 (blurred) | injection septum on the injection line |
| PB2 | 74100 | painting bump |
| SEPT2 | 75400 | on the injection line |
| QFL | 78174 | 0.68429 T/m printed |
| SB1 | 79613 | fixed bump, 0.0553 rad printed |
| SB2 | 81243 | fixed bump |
| Foil | 82113 | midway between SB2 and SB3 |
| SB3 | 82983 | fixed bump |
| SB4 | 84613 | fixed bump |
| QDL | 86032 | 0.71096 T/m printed |
| SEPT3 | 88100 | on the H-/H0 dump line |
| PB3 | 89250 | painting bump |
| PB4 | 90200 | painting bump |
| SEPT4 | 90400 | on the dump line |
| QFM | 93892 | quadrupole |

Note (not in source): SB1-SB4 centres 5.00 m apart; QFL to foil 3.939 m, foil to QDL 3.919 m; BT to QFM 22.9 m.

Optics-section figure (read from figure, approx.): BMP1 72.5-73.0, BMP2 73.7-74.2, SEPT1 74.7-75.2, QFK 77.8-78.7, BMC1 79.2-80.1, BMC2 81.0-81.8, BMC3 82.5-83.3, BMC4 84.2-85.1, QDK 85.6-86.5, SEPT2 88.0-88.5, BMP3 89.05-89.55, BMP4 90.2-90.7 m; free drift QFK-QDK about 6.9 m holds the four BMCs [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142-143].

Magnet tables [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470-471]:

| Magnet | Kick (mrad) | Length (m) | Field (T) | Gap height × width (mm) |
|---|---|---|---|---|
| SB1-SB4 (fixed bump) | 55 | 0.4 × 2 | ±0.22 | 320 × 586 |
| PB1 (painting) | 26 | 0.5 | 0.165 | 240 × 468 |
| PB2 | 19 | 0.5 | 0.120 | 240 × 468 |
| PB3 | 17 | 0.5 | 0.108 | 240 × 468 |
| PB4 | 18 | 0.5 | 0.115 | 240 × 468 |
| SEP1 | 216 | 1.6 | 0.43 | 220 × 300 |
| SEP2 | 232 | 0.8 | 0.4 | 220 × 300 |
| SEP3 | 133 | 1.0 | 0.42 | 220 × 300 |
| SEP4 | 395 | 1.0 | 1.26 | 220 × 300 |

Note (not in source): SEP2 at 0.4 T × 0.8 m gives about 100 mrad at 0.4 GeV, not 232 mrad; the printed row is inconsistent.

Hardware: fixed bumps powered in series, two-turn coils, 0.1 mm silicon-steel cores, 500 µs flat top and 50 µs fall; painting bumps individually powered with square-root decay [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 469-470]. Vertical painting magnets in the line: 2 × 0.3 m, 0.1 T, 4.5 mrad (printed values not mutually consistent), gap 120 × 200 mm [jparc_tdr/12_ch10a_parameter_list p. 748]. Bump magnet currents about 30 kA (J-PARC) and 18 kA (CSNS) [tang_ring_design p. 21].

Disagreements inside the J-PARC TDR: (a) the parameter list labels the 0.5 m (0.25 × 2), 0.2 T, 26 mrad, 290 × 486 mm magnets "shift bump" and the 0.8 m, 0.22 T, 55 mrad magnets "paint bump", the reverse of the hardware section [jparc_tdr/12_ch10a_parameter_list p. 747]; (b) injection septum given as 0.55 T × 2 m [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 468], as SM-1 0.453 T × 1.5 m [jparc_tdr/12_ch10a_parameter_list p. 748], and as SEP1-SEP4 above; (c) the tunnel-layout figure gives free lengths between magnet ends in the injection insertion of 6499, 999, 3949, 9199 (to QFL), 5299 (QFL-QDL), 6499 (QDL-QFM), 6071 mm, i.e. a longest free drift of 9.2 m upstream of QFL and QFL-QDL centres 6.259 m apart instead of 7.858 m [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605]; (d) foil "at the symmetry point between the central pair" vs "350 mm from the end of BMC3" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141, 145].

### 7.7 Nagaitsev-Lebedev RCS, 2 GeV, 553.2 m, 10 Hz

- Injection, extraction and collimation share one dispersion-free straight; injection optics over seven half-cells, with doublets Q3-Q4 and Q5-Q6 (about 1.5 m between centres) replacing FODO quads; quad centres (read from figure, approx.): Q132 3.5 m, Q3 11.1, Q4 12.6, foil 17.4, Q5 23.9, Q6 25.4, Q7 33.0, Q8 37.2, Q9 41.4, Q10 45.7 m (regular half cell 4.191 m) [nagaitsev_lebdev_rcs p. 4, 15].
- Horizontal 3-dipole DC chicane in the 10.43 m drift between Q4 and Q5; orbit displaced about 17.5 mm in the middle (merging) dipole; at the foil 6.24 mm with 16.4 mrad; B1 and B3 at 0.8333 T, B2 at 0.20 T; fields constant during acceleration [nagaitsev_lebdev_rcs p. 16].
- Fig. 11 (drift coordinates, read from figure, approx.): B3 at 5.75-5.92 m, foil about 6.2 m, B2 6.6-8.0 m, septum about 8.6 m, B1 8.65-8.85 m; H- enters at x about +17.5 cm [nagaitsev_lebdev_rcs p. 17].
- Injection dump right after the chicane, before Q5; collimators downstream of Q7 [nagaitsev_lebdev_rcs p. 24].
- Extraction is in the same straight [nagaitsev_lebdev_rcs p. 4].

### 7.8 CSNS RCS (Tang Fig. 7; positions read from figure, approx.)

Symmetric about the foil at $Z = 0$, horizontal plane [tang_ring_design p. 13]:

| Element | Z (m) |
|---|---|
| RQ (ring quad) | -6.2 to -5.5 |
| BV1 (vertical painting) | -5.1 to -4.8 |
| BH1 (horizontal painting) | -4.5 to -4.2 |
| ISEP1 (injection septum) | -3.0 to -1.8 |
| BV2 | -2.9 to -2.6 |
| BH2 | -2.3 to -2.0 |
| BC1 (DC chicane) | -1.6 to -1.2 |
| BC2 | -0.6 to -0.2 |
| Str-1 (primary stripper foil) | 0 |
| BC3 | 0.2 to 0.6 |
| Str-2 (second stripper) | about 0.9 |
| BC4 | 1.2 to 1.6 |
| BH3 | 2.0 to 2.3 |
| BV3 | 2.6 to 2.9 |
| ISEP2 (to beam dump) | 2.9 to 4.1 |
| BH4 | 4.2 to 4.5 |
| BV4 | 4.8 to 5.1 |
| RQ | 5.5 to 6.2 |

The DC chicane moves the closed orbit by about 50 mm; with maximum painting bumps the orbit reaches about 108 mm at the foil; about 11 m between ring quads [tang_ring_design p. 13]. CSNS: 1.6 GeV, 25 Hz [tang_ring_design p. 3]. Injection energy 0.08 GeV (phase I) per the source page.

### 7.9 SNS accumulator ring, 1.0 GeV, 248 m, 60 Hz (Wei Fig. 25)

A 12500 mm straight between the faces of the Q1 doublets (Q1-Q2 6850 mm) holds the chicane B1-B4 symmetric about the centre; foil at 2.5 kG at the downstream end of B2; horizontal kickers HK and vertical kickers VK outside the doublets on both sides; chicane bump 100 mm at the foil, painting range 40 mm [wei_ring_design/01_p001-028 p. 5, 15]. Note (not in source): 2.5 kG at the foil at 1 GeV gives the electrons ($B\rho = 3.1\times10^{-3}$ T m) a radius of about 1.2 cm.

### 7.10 ESS (dispersive injection)

Foil at the centre of a 5.1043 m low-field lattice dipole; H- enters at 7.5° to the proton orbit; H0 ($n < 5$) exits straight; four vertical painting bumps V1, V2 upstream and V3, V4 downstream [wei_ring_design/01_p001-028 p. 15].

### 7.11 Designs that give a straight but no injection layout

- Eldred-Valishev RCS (1 GeV, 600 m, 15 Hz): longest insertion 6.5 m; an insertion should be at least 6 m for an H- injection region or for four perpendicular-biased RF cavities; foil at the centre of a four-bump orbit, unstripped beam to a high-power dump, possibly via a thicker secondary foil [eldred_valishev_rcs p. 18-19, 25].
- Chou RCS (2-8 GeV, 505 m): straights of 4 doublet cells, 42.108 m; longest free drift 7.55 m [chou_rcs p. 2].
- Syphers-Eldred example RCS (2-8 GeV, 570 m, 20 Hz, 8 superperiods): injection insertion 10 m in the text, 12 m in Table V, about 10.3 m between triplet ends in the figure, plus 2 × 5.3 m straights per superperiod, about 20 m dispersion-free straight per superperiod; the insertion assumes transfer from an accumulator ring or laser stripping, and would be longer with larger β for direct foil injection [syphers_eldred_rcs_design p. 36-38]. Accumulator ring: 17 m injection straight [syphers_eldred_rcs_design p. 37, 39].
- Padidar DBA (637 m): dispersion-free "RF straight" of 2 × 3.69 = 7.4 m holds RF cavities, injection chicane, extraction septa and collimators; $\beta_x$ about 16-17 m at its centre [padidar_lattice_optimization p. 3, 8, 15].
- Proton Driver II straight-cell free drift 7.029 m; three 2.35 m Booster cavities need at least 7.05 m between quads [protondriver2_2002/01_ch01-03_layout_optics p. 24].

### 7.12 J-PARC main ring (proton kicker injection, not H-)

3 GeV protons are injected over two half cells around a QDT: two septa (SMI1 0.3 T, 1.0 m, 23.5 mrad; SMI2 1.7 T, 1.8 m, 239.85 mrad) and 5 kickers upstream, 2 kickers downstream, rise time < 250 ns; design emittance 81π mm mrad, ±0.67 %, duct 124 mm [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 255-258]. Included for completeness; it does not apply to H- injection.

## 8. Comparison of injection straights

| Design | $E_{inj}$ (GeV) | $C$ (m) | $f_{rep}$ (Hz) | Turns | Free length that holds chicane and foil | Whole injection region | Chicane / bump | $\beta$ at foil (m) | $D_x$ at foil (m) | Foil (µg/cm²) |
|---|---|---|---|---|---|---|---|---|---|---|
| Booster 1973 (protons) | 0.2 | 474.2 | 15 | 3-4 | 6 m straight | 6 m | 2 pairs of bump magnets | about 6 / 20 | 1.84 | - |
| Booster today, Long 1 | 0.4 | 474.2 | 15 | 5-6 in practice | 5.68 m f-f | 5.68 m | 3 ORBUMP (2006), 44 mm | about 6 / 20 | 1.2-2.2 | 300 |
| PIP-II Booster, Long 11 | 0.8 | 474.2 | 20 | 292 | 5.6804 m f-f | 5.68 m + C-dipole 1.8 m over the upstream magnet; H painting correctors in short straights | 4 dipoles 0.35 T, 40 mrad, vertical, 45 mm | 6.17 / 20.03 | 2.18 | 600 |
| PIP-II alternative | 0.8 | 474.2 | 20 | 292 | about 6.54 m | painting magnets inside and just outside | 4-bump, foil at peak | not given | not given | 600 |
| PIP-II final (2024), L11 | 0.8 | 474.2 | 20 | about 292 (0.55 ms) | 6.82 m f-f | 6.82 m; 8 painting magnets in S09-S12, L10, L12 and the ends of L11 (about $s$ = 178-237 m) | 4 ORBUMPs, symmetric, vertical, 97 mm + 16 mm painting; fields not printed | 6.17 / 20.3 (20.03) | about 2.2 | not printed |
| Syphers-Eldred AR / RCS | 2.0 | 570 | 20 | about 3 ms with 2 mA | 17 m uninterrupted straight | 17 m | 4 magnets, inner 0.17 T, outer 0.34 T, 12.5 cm bump | $\beta_x\beta_y = 440$ m² (AR) | 0 | not given |
| Proton Driver II | 0.6 | 474.2 | 15 | 45 | foil in the 0.47 m doublet gap; adjacent drifts 7.03 m | about 20 m (216-236 m) of a 75.44 m straight | 3 × 1 m kickers, 27 mm horizontal; 2 m septum | 9.89 / 12.53 | 0.0 (-0.027) | 300 |
| J-PARC RCS | 0.4 | 348.333 | 25 | 308 | about 6.9 m QFL-QDL (5.3 m in the tunnel-layout figure) | about 18-23 m (BT to QFM) | 4 fixed (0.8 m, 0.22 T, 55 mrad) + 4 painting (0.5 m) + 2 vertical in line; 4 septa | not printed | 0 | 290 |
| Nagaitsev-Lebedev RCS | 2.0 | 553.2 | 10 | about 1000 | 10.43 m Q4-Q5 | 7 half cells (about 30 m) | 3 DC dipoles (0.83/0.20/0.83 T), 17.5 mm | $\sqrt{\beta_x\beta_y} = 20.5$ | 0 | 600 |
| Eldred-Valishev RCS | 1.0 | 600 | 15 | Note: about 1000 (2.17 ms) | 6.5 m longest insertion; ≥ 6 m required | ≥ $2\pi/3$ to first arc for collimators | four-bump | $\beta_x\beta_y = 320$ m² | 0 | 600 |
| SNS AR | 1.0 | 248 | 60 | not given here | 12.5 m between doublet faces | 12.5 m + kickers outside doublets | 4 chicane dipoles, 100 mm | not given | 0 | 200-400 (typical) |
| CSNS RCS | 0.08 | not given | 25 | not given | about 11 m between ring quads (read from figure) | same | 4 DC chicane + 8 painting bumps, 2 septa | not given | 0 | not given |
| ESS (dispersive) | - | - | - | - | inside a 5.1043 m lattice dipole | dipole + 4 vertical bumps | none (lattice dipole) | - | high | - |
| Chou RCS | 2.0 | 505 | - | - | 7.55 m longest free drift | - | - | - | 0 | - |
| Padidar DBA | - | 637 | - | - | 7.4 m RF straight (shared with RF, extraction) | - | - | about 16-17 ($\beta_x$) | 0 | - |

Origins: Booster 1973 [booster_1973/03_p098-122 p. 106-108] [booster_1973/01_p001-053 p. 14]; Booster today [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53-54] [booster_rookie_book/01_p001-046 p. 13-14]; PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52-61]; PIP-II alternative [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]; Proton Driver II [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94-99] [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25]; J-PARC [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 140-145] [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470] [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605] [jparc_tdr/12_ch10a_parameter_list p. 749]; Nagaitsev-Lebedev [nagaitsev_lebdev_rcs p. 3-4, 15-17]; Eldred-Valishev [eldred_valishev_rcs p. 7, 18-19, 22]; SNS [wei_ring_design/01_p001-028 p. 5, 14-15]; CSNS [tang_ring_design p. 3, 13]; ESS [wei_ring_design/01_p001-028 p. 15]; Chou [chou_rcs p. 2]; Padidar [padidar_lattice_optimization p. 3, 8, 15]; PIP-II final [johnson_pip2_injection p. 8-11, 18]; Syphers-Eldred [syphers_eldred_rcs_design p. 33-35, 37, 39]. Note (not in source): Eldred-Valishev turns = 2.17 ms / (600 m / 0.875c) = 949.

Note (not in source): the Booster-size rings (474.2 m) at 0.4-0.8 GeV all use about 6 m for chicane plus foil, with painting magnets outside the straight; designs with painting magnets, separate absorber shielding and diagnostics inside the straight use 10-12.5 m between quadrupoles (Nagaitsev-Lebedev, SNS, CSNS).

## 9. Losses, absorber, dump, shielding and instrumentation

### 9.1 Loss budgets at injection

| Design | Miss foil | Not fully stripped (H0, H-) | Foil scattering | Other | Total / design value | Origin |
|---|---|---|---|---|---|---|
| PIP-II Booster (18 kW injected) | about 1 % | 0.1 % | 0.1 % single scattering | 20 W uncontrolled | about 1.2 %; absorber about 200 W | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63-64] |
| PIP-II MARS shielding case | 2 % | 0.2 % | - | - | 400 W | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178] |
| PIP-II final (17 kW injected) | typical 1-2 %, 170-350 W into the absorber | excited H0 "not an issue" | large-angle scattering, next largest | - | - | [johnson_pip2_injection p. 9] |
| Present Booster (0.4 GeV, 14 turns, for comparison) | - | - | foil scattering adds 0.07 / 0.24 π mm mrad rms (x / y) | notch clearing 1.4 % about 150 turns after injection; loss limit 525 W total = 13 % at injection energy | - | [eldred_shiltsev_sc p. 3-4, 7-8] |
| Eldred-Valishev RCS (1 GeV) | about 1 % | under 2 % miss or not fully stripped, about 1 kW | about 0.7 %, 420 W (SNS about 70 W) | - | - | [eldred_valishev_rcs p. 25] |
| Nagaitsev-Lebedev (85 kW) | about 2 % | 0.5 % | 0.15 % single scattering | about 1 % outside acceptance, lost on scrapers | about 4 %; dump 3 kW, collimators 1.5 kW; both designed for 10 % (8.5 kW) | [nagaitsev_lebdev_rcs p. 17-18] |
| J-PARC RCS (133 kW at 0.4 GeV) | - | H0 dump about 1 kW | - | excited H0 $n \ge 6$ about 6 W uncontrolled | collimators 4 kW | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 476] [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144] [jparc_tdr/12_ch10a_parameter_list p. 750] |
| SNS (2 MW) | $10^{-2}$, 20 kW to injection dump | partial ionization $10^{-2}$, 20 kW to injection dump | nuclear scattering $3.7\times10^{-5}$, 2.5 W/m over 30 m; energy straggling $3\times10^{-6}$, 6 W | excited H0 $1.3\times10^{-5}$, 26 W | - | [wei_ring_design/02_p026-050 p. 28-29] |
| Proton Driver II | - | - | $7.3\times10^{-5}$ loss from foil interactions | - | design assumption 10 % at injection, collected by collimators | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84, 99] |

### 9.2 Absorber and dump designs

- PIP-II: unstripped H- and H0 (mostly excited states) go to an absorber downstream of the last chicane dipole and upstream of the gradient magnet, at least 0.5 m long at 800 MeV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56]; shielding model and dose results in Section 7.2. Final design: "PIP-II requires a waste beam absorber (must be in the ring)"; the injection absorber stands on its own support after ORBUMP 4, with a detector strip, followed by the BMA corrector, a sector valve and a pump-out port; the circulating orbit passes through an opening in it [johnson_pip2_injection p. 8-10, 13].
- Syphers-Eldred (2 GeV): a thicker second foil after the downstream inner chicane magnet converts unstripped H- and H0 to protons, which leave on a diagnostic/dump line [syphers_eldred_rcs_design p. 34].
- Nagaitsev-Lebedev (2 GeV, 4 % of 85 kW): dump right after the chicane, before Q5; about 58 t; borated water; the first quad downstream has a coil lifetime of about 8 years [nagaitsev_lebdev_rcs p. 24-26].
- J-PARC RCS H0 dump: about 1 kW; iron block in the tunnel-wall concrete, 6 × 6 m block, iron at about 370 K [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 476-478]. Parameter list: steel r = 1200, z = 2500; concrete r = 3500, z = 5500 (units not printed, mm presumably); 82.7 t [jparc_tdr/12_ch10a_parameter_list p. 749]. H0 and H- reach the dump through second and third foils and the downstream septa [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]. Collimator shielding: 350 mm iron + 800 mm concrete [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 476].
- Proton Driver II: a neutral beam dump behind the foil takes the H0 [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95, 97].
- SNS: injection dump outside the ring for 20 + 20 kW [wei_ring_design/02_p026-050 p. 28].
- Eldred-Valishev: quads and bump correctors just downstream of the foil need shielding and larger aperture [eldred_valishev_rcs p. 25].

### 9.3 Instrumentation and vacuum in the injection region

- J-PARC: if the foil fails, a single mis-injected 500 ns linac pulse gives $2\times10^{-3}$ loss, so loss monitors must respond in under 500 ns; a current monitor on the H0 dump line measures foil performance; a CT with time constant above 500 µs measures injection efficiency; single-pass BPMs for painting [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 486-491]. Fast loss monitors at the injection area and the H0 dump area [jparc_tdr/13_ch10b_parameter_list p. 760].
- J-PARC component lengths in the ring: gate valve 505 mm, BPM 380 mm, ion pump 450 mm including bellows, standard bellows 200 mm, collimator unit 2300 mm; gate valves at every junction of the ring with the injection line, H0 dump line and extraction line, and to isolate the foil [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603-604].
- During multiturn injection the intensity rises by three orders of magnitude and the beam size by several tens of times; instruments need wide dynamic range and turn-by-turn capability [wei_ring_design/01_p001-028 p. 23].

## 10. What must fit in the injection straight: length budget

### 10.1 Items and lengths printed in the sources

0.8 GeV unless noted:

| Item | Length (m) | Notes | Origin |
|---|---|---|---|
| Chicane dipole, each (× 4) | 0.692 f-f (0.5585 magnetic) | 0.35 T, 40 mrad | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| Drifts between chicane elements | 0.022-1.01 (2.11 in total) | Table 2.15 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| Foil changer | 0.305 | | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| H0/H- absorber | ≥ 0.50 | plus shielding; must be far enough from the next magnet | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56] [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179] |
| Extra length that cut magnet dose about 30× | +0.86 | PIP-II alternative | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179] |
| Correction element package | 0.6 | | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| Vacuum bypass and valve | 0.45 | | same |
| Ion pumps | 0.2 | | same |
| Horizontal painting dipole | about 0.2 | | same |
| Diagnostics, instrumentation | about 0.25 | | same |
| C-dipole (outside the straight in PIP-II) | 1.8 | 0.326 T; over the upstream ring magnet | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] |
| Gate valve / BPM / ion pump with bellows / bellows (J-PARC) | 0.505 / 0.38 / 0.45 / 0.20 | | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603-604] |
| Painting bump (J-PARC, 0.4 GeV) | 0.5 each | 4, outside the quads | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470] |
| Painting kicker (Proton Driver II, 0.6 GeV) | 1.0 each | 3 | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| Injection septum (Proton Driver II, 0.6 GeV) | 2.0 | 0.2135 T | same |
| Final PIP-II L11 (whole straight) | 6.82 f-f | 4 ORBUMPs, 2 spools, foil changer, absorber, BMA corrector, sector valve, pump-out port, 600 l/s ion pumps; gap about 1 m at the upstream end | [johnson_pip2_injection p. 10, 13] |
| Painting magnet slot in a Booster short straight | about 0.25 (9.8 in) × ±0.15 m transverse | universal magnet 0.100 m deep core, 70 mm gap; spool 0.279 m with a 0.184 m ceramic section | [johnson_pip2_injection p. 17, 20] |
| 2 GeV four-magnet chicane with foil, second foil and dump line | 17 | about 6 m between outer and inner magnets for painting; 1 m between inner magnets | [syphers_eldred_rcs_design p. 34-35] |

Note (not in source), arithmetic on the PIP-II items: Table 2.15 sums to 5.68 m (4 × 0.692 + 2.109 drifts + 0.305 foil changer + 0.5 absorber). Adding the ancillary items listed on the same page (0.6 + 0.45 + 0.2 + 0.2 + 0.25 = 1.70 m) gives 7.38 m; adding also the 0.86 m that the dose study needed gives 8.24 m. This is consistent with the 8 m of requirement 8 for a PIP-II-type layout, with horizontal painting correctors and the H- merging dipole outside the straight. Layouts with painting bumps and septa inside the straight (J-PARC, CSNS, SNS) use 11-23 m. The final PIP-II design fits chicane, foil, absorber, corrector, valve, pump-out and pumps in 6.82 m by putting all painting magnets outside the straight [johnson_pip2_injection p. 9-10].

### 10.2 Sizing a symmetric 4-bump chicane and its painting magnets at 0.8 GeV

Note (not in source): the following recipe combines the field limits of Section 3, the PIP-II element lengths and the final PIP-II geometry. Every step is arithmetic on source numbers; the sources do not give it as a procedure.

1. Field limit for magnets the H- crosses: $B_H \le$ 0.33-0.35 T for $\le 10^{-7}$ loss per 0.5-1 m magnet at 0.8 GeV; 0.295-0.30 T at 1 m if a 1.0 GeV linac upgrade is to be kept (Section 3.2, Jason and Keating). The ring's own dipoles at injection (0.23 T for 1.4 T at 8 GeV) are harmless.
2. Kick per dipole: $\theta = B L_m/B\rho$ with $B\rho = 4.881$ T m (protons) or 4.883 T m (H-). For the PIP-II ORBUMP size ($L_m = 0.5585$ m) at 0.35 T: $\theta = 40.0$ mrad, as printed for PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]. For $L_m$ = 1.0 m at 0.34 T: 69.7 mrad.
3. Symmetric 4-bump: kicks $+\theta, -\theta, -\theta, +\theta$ on the circulating beam in M1 to M4; with $d$ the centre distance M1-M2 (= M3-M4), the flat-top bump height is $h \approx \theta d$. Check against the CDR: 40 mrad over 1.70 m from ORBUMP 1 to the centre of ORBUMP 2a gives 68 mm, the printed "about 68 mm in ORBUMP 2a/2b" [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56].
4. H- path: the H- has opposite charge, so the same fields bend it the other way. An H- arriving parallel to the ring at height $2h$ above the unbumped orbit is bent toward the ring by M1, travels down at angle $\theta$, and is bent parallel again by M2, reaching the foil at height $h$ in the flat part of the bump. This matches the final PIP-II elevations: H- 97 mm above the foil level, foil level 97 + 16 mm above the unbumped orbit, H- 210 mm above the unbumped orbit before the insert [johnson_pip2_injection p. 10]. In this geometry the H- crosses M1 and M2 at full field, so both must satisfy step 1, and M1 must have a vertical (or horizontal) good-field region from near the unbumped orbit to about $2h$ plus the beam size. After the foil, unstripped H- is bent away from the ring in M3 (into the absorber), H0 continues straight at height $h$ into the absorber, and the protons return to the unbumped orbit through M3 and M4, passing through an opening in the absorber (as in the PIP-II drawings [johnson_pip2_injection p. 9-10]).
5. Required spacing: $d \ge h\,B\rho/(B_H L_m)$. Examples:

| $h$ (mm) | $L_m$ = 0.5585 m, 0.35 T (θ = 40.0 mrad) | $L_m$ = 1.0 m, 0.34 T (θ = 69.7 mrad) |
|---|---|---|
| 50 | $d$ = 1.25 m | $d$ = 0.72 m (less than the magnet length plus flanges; take $d \ge L_{ff}$ + drift) |
| 100 | 2.50 m | 1.43 m |
| 120 | 3.00 m | 1.72 m |

6. Chicane length (upstream face of M1 to downstream face of M4): $2d + g + L_{ff}$, with $g$ the centre distance M2-M3 and $L_{ff}$ the flange-to-flange length. The foil sits midway between M2 and M3 (the symmetry point, where $D'_x = 0$ and $\alpha \approx 0$ if the straight's optics are mirror-symmetric). With PIP-II items, $g = L_{ff} + 0.305$ m (foil changer) + 2 × 0.10 m (drifts) = 0.692 + 0.505 = 1.20 m. For $h$ = 100 mm and PIP-II-size dipoles: $2\times2.50 + 1.20 + 0.69 = 6.89$ m; for $h$ = 120 mm, 7.89 m; with 1 m dipoles at 0.34 T ($L_{ff}$ about 1.13 m if the 0.133 m PIP-II allowance is kept, $g = 1.64$ m): $h$ = 100 mm gives $2\times1.43 + 1.64 + 1.13 = 5.63$ m.
7. Add downstream of M4 (or between M3 and M4, as in PIP-II where the absorber follows the last chicane dipole): drift 0.3 m and absorber ≥ 0.5 m, with distance to the next ring magnet for dose (+0.86 m cut the coil dose 30× in the CDR study); a corrector package 0.6 m, vacuum bypass and valve 0.45 m, pumps 0.2 m, diagnostics 0.25 m (Section 10.1). For $h$ = 100 mm with PIP-II-size dipoles: 6.89 + 0.8 + 0.6 + 0.45 + 0.2 + 0.25 = 9.19 m plus the dose margin; with 1 m dipoles at 0.34 T, 5.63 + 2.30 = 7.93 m. This is the origin of the conclusion that 8 m is a minimum rather than a comfortable length.
8. Bump height $h$: it must place the circulating beam on the foil with the painted beam clear of M1's H- channel and of the absorber edge. Values used: 45 mm (PIP-II CDR), 97 mm + 16 mm painting (PIP-II final), 27 mm (Proton Driver II), 50 mm DC + painting to 108 mm (CSNS), 100 mm (SNS), about 125 mm (Syphers-Eldred, 2 GeV) (Sections 7.1-7.9). Painted half-size at the foil (16 mm mrad, 95 %): 8 mm at β = 6.2 m, 14.3 mm at 20 m (Section 6.1).
9. Painting magnets outside the straight: for a closed-orbit amplitude $a$ at the foil from magnets about 90° away, $\theta_p \approx a/\sqrt{\beta_k\beta_f}$ and $\int B\,dl = \theta_p B\rho$. With $a$ = 16 mm, $\beta_k = \beta_f$ = 20 m: 0.80 mrad, 0.0039 T m (PIP-II VPML10: 0.781 mrad, 0.0038 T m); with $a$ = 6 mm, $\beta_k$ = 32.4 m, $\beta_f$ = 6.17 m: 0.42 mrad, 0.0021 T m (PIP-II HPMS10: 0.389 mrad, 0.00189 T m) [johnson_pip2_injection p. 18]. Placing them at the largest β of the matching plane minimizes the integrated field (Section 5.6). They act on the protons only and need ceramic chambers [johnson_pip2_injection p. 19].
10. Chicane power: PIP-II-type pulsed ORBUMPs (20 kA, 600 µs, 20 Hz supply) [johnson_pip2_injection p. 26], or DC chicane magnets as in Nagaitsev-Lebedev and CSNS [nagaitsev_lebdev_rcs p. 16] [tang_ring_design p. 13]. A DC chicane keeps the bump during the whole ramp, so its fields act at 8 GeV with a 6.1× smaller effect on the orbit (Bρ 29.65 vs 4.881 T m) but its edge focusing and β beat (Section 6.6) must be in the lattice model at all energies.

## Consequences for the Booster replacement

Requirement by requirement (`master_prompt.txt`, 16 requirements):

1. **Circumference 474.2 m.** Note (not in source): at 0.8 GeV the revolution period is 1.879 µs; the 0.55 ms PIP-II pulse is 292 turns; $h = 84$ gives 44.705 MHz, as in PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 57]. Foil heating per pulse scales as $v/C$ (Eq. 5.4), so the 474.2 m ring is no worse than the present Booster for the same intensity and emittance. The final PIP-II painting design occupies the ring from about $s$ = 178 to 237 m (S09 to S12) around L11 [johnson_pip2_injection p. 18]: in a 474.2 m ring the injection region with its painting bumps takes about 60 m, an eighth of the circumference.
2. **Peak dipole field < 1.4 T.** Note (not in source): the main-dipole field at injection is about 0.23 T for a 1.4 T design, harmless to H-. The binding field limits are on injection magnets that the H- passes: ≤ 0.35 T (loss ≤ about 10⁻⁷ per magnet) and never above 0.4 T at 0.8 GeV, with the three measured fits (Jason, Keating, Stinson) agreeing within 0.004 T (Section 3); about 0.05-0.08 T less if a 1.0-1.2 GeV linac upgrade is to be kept possible. Magnets just after the foil should be about 0.13 T or below if excited H0 with $n \le 5$ are to reach the absorber unstripped (scaled from J-PARC, Section 3.4); the final PIP-II design calls excited H0 "not an issue" [johnson_pip2_injection p. 9].
3. **Stable Twiss in MAD-X.** Model the chicane in the lattice (DC in Nagaitsev-Lebedev; pulsed in PIP-II). Check tune shift and β beat from bump edge focusing (J-PARC: up to 0.05 and 10 %; SNS budget ±0.004) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 146] [wei_ring_design/01_p001-028 p. 25]; the final PIP-II ORBUMP distortion is called negligible [johnson_pip2_injection p. 9]. Keep $|Q_x - Q_y| > 0.01$ for painting [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61]. Model the painting bumps as closed 4-kicker bumps in MAD-X, as Johnson did ("5mm Hor Injection insert" files) [johnson_pip2_injection p. 18].
4. **Minimum spacing.** Use flange-to-flange lengths, not magnetic lengths: PIP-II adds 0.133 m per 0.56 m chicane dipole; drifts of 0.022-0.10 m between elements occur in the PIP-II insert [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]. Reserve gate valves (0.5 m) to isolate the foil [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603]. The final PIP-II insert puts spools with 600 l/s pumps between ORBUMP 1-2 and 3-4, and the foil changer between ORBUMP 2 and 3 [johnson_pip2_injection p. 10, 13]. A painting magnet needs about 0.25 m of beam pipe plus a ceramic spool (0.279 m in the Booster short straight) [johnson_pip2_injection p. 17, 20].
5. **0.8 to 8 GeV.** The injected beam is fixed by Section 1. The design must allow: about 300-turn painting to 16 mm mrad (95 %) with ≥ 25 mm mrad acceptance; a linac momentum offset of $7\times10^{-4}$; field stability of $10^{-4}$ during injection. Note (not in source): on a 20 Hz sine ramp the field moves by $1.5\times10^{-3}$ across a 0.55 ms window, so plan corrector compensation or ramp flattening as in Nagaitsev-Lebedev and Eldred-Valishev [nagaitsev_lebdev_rcs p. 6] [eldred_valishev_rcs p. 17]; Syphers-Eldred quote 1-2 % over a 3 ms injection on a resonant circuit [syphers_eldred_rcs_design p. 33].
6. **No transition crossing.** Not affected directly. A ring below transition at 0.8 GeV has a larger $|\eta|$ than the present Booster (Proton Driver II: $\eta = -0.367$ at 0.6 GeV [protondriver2_2002/02_ch04_beam_dynamics p. 48]), which shortens the synchrotron period that longitudinal painting uses (PIP-II: 7 synchrotron periods during injection [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]).
7. **RF real estate for 20 Hz.** Injection competes with RF for straight space: Eldred-Valishev size one 6 m insertion as either an injection region or four perpendicular-biased cavities [eldred_valishev_rcs p. 18]. Put injection, and the collimators that must follow it within $2\pi/3$, in one straight, and RF elsewhere (Proton Driver II: injection in the last 2 of 7 cells of a straight whose first 5 cells hold RF [protondriver2_2002/01_ch01-03_layout_optics p. 16]). In the final PIP-II design the painting magnets also occupy L10, L12 and four short straights around the injection straight [johnson_pip2_injection p. 18], so those straights are not available for RF either.
8. **Injection straight ≥ 8 m.** The references support 8 m as a minimum, not a comfortable value: the PIP-II CDR chicane, foil and absorber fill 5.68 m; the dose study needed about 6.5 m; the final PIP-II design uses 6.82 m with painting magnets outside; the CDR ancillary items push the total to about 8.2 m (Section 10.1); the sizing recipe of Section 10.2 gives 7.9-9.2 m for a 100 mm symmetric 4-bump with the absorber and ancillaries. Content: a zero-dispersion drift of at least 8 m between quadrupoles holding a 4-dipole chicane (≤ 0.35 T for magnets the H- passes), the foil and changer (0.3 m), the absorber (≥ 0.5 m, plus distance and shielding before the next magnet), correctors, valves, pumps and diagnostics; painting magnets outside the straight at high β (or inside it); quadrupoles next to the foil with enlarged aperture; collimation within $2\pi/3$ downstream. Optics at the foil: $D_x = 0$ (or a known $D_x$ used for the longitudinal offset, as in the present Booster); $\beta_x\beta_y$ of order 100-150 m² is enough for foil temperature at PIP-II intensity (830 K at 124 m² [eldred_valishev_rcs p. 22]); β near 10 m limits scattering growth [protondriver2_2002/01_ch01-03_layout_optics p. 23], which is $1.28\times10^{-3}\,\beta$ mm mrad per foil passage at 0.8 GeV with 600 µg/cm² (Section 4.7). Requirement 14 allows relaxing the 8 m if the injection optics are validated; the PIP-II 6.82 m design is the reference precedent for that.
9. **10 ft tunnel with aisle.** In PIP-II the H- line arrives from above (C-dipole over the upstream ring magnet, beam 33.6 cm above the orbit in the CDR; 210 mm above the unbumped orbit in the final design) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46, 57] [johnson_pip2_injection p. 10], which takes no horizontal tunnel width; in plan the BTL arrives at a shallow angle from a side enclosure [johnson_pip2_injection p. 12]. The absorber needs shielding (tungsten core with steel and marble [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178]). The L11 photo shows components along the inner wall and the aisle along the outer wall [johnson_pip2_injection p. 5]. Note (not in source): the J-PARC-type H0 dump (6 × 6 m block in the tunnel wall) and the 58 t Nagaitsev-Lebedev dump do not fit a 10 ft tunnel; the PIP-II in-straight absorber does. The Syphers-Eldred horizontal layout needs 58 cm of clearance between H- line and ring at 2 GeV [syphers_eldred_rcs_design p. 34]; a vertical layout from above avoids taking that width out of the aisle. See `booster_tunnel_and_footprint.md`.
10. **Minimize peak beta.** Injection does not force a large β at PIP-II intensity (Section 4.3); a local β increase as in Nagaitsev-Lebedev (peaks about 40 m) was needed there for 2.6×10¹³ at 2 GeV [nagaitsev_lebdev_rcs p. 3-4]. Foil scattering favours small β at the foil (Section 4.7). Quadrupoles next to the foil need larger apertures for the bump (J-PARC 400 × 300 mm ducts, Nagaitsev-Lebedev 45 mm radius) [jparc_tdr/13_ch10b_parameter_list p. 764] [nagaitsev_lebdev_rcs p. 23]; keeping β moderate there keeps those magnets small. Painting magnets prefer the largest β in their plane (Section 5.6): with a lower peak β the painting kicks grow as $1/\sqrt{\beta_k}$ (Note (not in source): from 0.39 mrad at 32 m to 0.55 mrad at 16 m for the same 6 mm horizontal amplitude), still far within a 0.0046 T m magnet.
11. **Magnet designs with 2D cross-section and FEA.** The injection magnets that need cross-sections: 4 chicane dipoles (field ≤ 0.35 T, good-field region from the unbumped orbit to about $2h$ for the H- channel in M1, Section 10.2) and painting magnets. The only magnet design given is the PIP-II universal painting C-magnet: 70 mm gap, ARNON5 laminated core 170 mm high, 100 mm deep, 260 mm wide, solid copper coil, copper septum plate; OPERA 3D model of the 138 mm gap version: 0.0044-0.00477 T m, 0.018 T peak; field homogeneity < 1 % without a metallic pipe apart from a 3 % gradient compensated by a 3 % pole tilt; ±10 % with a 1 mm Inconel pipe; field lag about 0.02 ms [johnson_pip2_injection p. 19-20]. No ORBUMP cross-section or field is given (box core, single-turn conductor with cooling channels, 20 kA supply) [johnson_pip2_injection p. 25-26]. Field-quality tolerance of chicane magnets $10^{-3}$ (SNS) [wei_ring_design/01_p001-028 p. 22].
12. **2D birds-eye and 3D mockup.** Reference layout drawings: PIP-II L11 plan with vacuum layout and elevation view (Section 7.2a), CAD elevation of the injection girder (ORBUMPs ×4, girder, three 600 l/s pumps under it, foil changer above the centre, spools, stripline rack, absorber on its own stand, BMA, valve, pump-out) [johnson_pip2_injection p. 10, 13]; plan of the BTL end merging at the insert [johnson_pip2_injection p. 12]. The deck prints no dimensions on the CAD views. The ORBUMP power supply occupies five cabinets 5.59 m × 2.13 m × 1.52 m outside the tunnel [johnson_pip2_injection p. 26].
13. **8×10¹² at 0.8 GeV, emittance, tune spread, aperture.** Painted target 16 mm mrad 95 % normalized (PIP-II), simulated 17 (95 %) and 23 (about 100 %) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 62] [johnson_pip2_injection p. 11]; tune spread and aperture chain in `space_charge_apertures_and_beam_parameters.md`. Note (not in source): with the 2 mA linac, 8×10¹² needs $8\times10^{12}\times1.602\times10^{-19}/2\times10^{-3} = 0.64$ ms, about 341 turns of 1.879 µs; the 600 µs ORBUMP pulse of the PIP-II design would have to be lengthened. By Eq. 5.4 the heating rate at the end of injection scales with $N$ (8/6.6 = 1.21 times the PIP-II case) and lasts 1.17 times longer; no source computes the peak for 8×10¹², but with radiative cooling growing as $T^4$ the 830 K PIP-II peak leaves a wide margin to the 1800 K sublimation threshold. Foil scattering adds about 0.05/0.16 mm mrad rms at the present foil β (Section 4.7). Injection losses: 1-2 % missing the foil (170-350 W at 17 kW, about 200-400 W at 8×10¹² and 20 Hz) into the absorber [johnson_pip2_injection p. 9].
14. **$D_x' = 0$ at the injection centre, symmetric 4-bump chicane obeying the stripping limit, painting magnets, BTL matching, painted emittance.** This page provides: the stripping law and three fit sets (Section 3.1), field limits per magnet length at 0.8 GeV (Section 3.2: 0.33-0.35 T for $10^{-7}$, about 0.37 T for $10^{-6}$ per metre), the magnets the H- crosses in a symmetric 4-bump (M1 and M2 upstream of the foil at full field, Section 10.2), the chicane sizing recipe ($d \ge h B\rho/(B_H L_m)$, Section 10.2), the only 0.8 GeV symmetric 4-bump in the references (PIP-II L11, 97 mm bump, 6.82 m, Section 7.2a) and a 2 GeV one (Syphers-Eldred, 17 m, 0.17/0.34 T, Section 7.2b); $D_x' = 0$ at the foil exists in the present Booster ($D_x$ = 2.18 m) and in every dispersion-free straight (Section 6.2); painting: anti-correlated, 8 universal painting magnets at β maxima outside the straight, kicks 0.19-0.78 mrad, 0.0009-0.0038 T m, design 0.0046 T m, 70 mm gap, ceramic pipe, waveforms (Section 5.6); BTL matching: criterion $\beta_L = k\beta_B$, $\alpha_L = k\alpha_B$ with $k = (\epsilon_L/\epsilon_B)^{1/3} \approx 0.48$-0.53 (Section 6.8), 8 quadrupoles and 6 correctors at the end of the BTL, BTL optics end with $D \approx 0$ (Sections 1.4 and 6.8). For a dispersion-free replacement foil the BTL needs only new $\beta, \alpha$ targets; for a foil with $D_x \ne 0$ either the BTL matches dispersion (not done in PIP-II) or the mismatch of about 0.5 mm rms is accepted (Section 6.2). Painted emittance: 16 mm mrad 95 % normalized, both planes.
15. **Sextupoles.** Not addressed by the injection sources, except that painting bumps from magnets outside the straight pass off-axis through the lattice magnets (feed-down; the PIP-II design reports small x-y coupling during injection from the off-axis orbit in the CFMs [johnson_pip2_injection p. 9]). Note (not in source): sextupoles inside the painting-bump region see orbit offsets up to about 9.5 mm (horizontal) and 16 mm (vertical) in the PIP-II design [johnson_pip2_injection p. 18]; placing sextupoles outside the bump region or accepting a transient tune and coupling change during injection must be checked.
16. **Extraction kicker and septum.** Not part of this topic (see `extraction_and_downstream_requirements.md`). Constraint from injection: in the present Booster the notch kickers and one extraction kicker sit in L12, directly downstream of the injection straight L11 [johnson_pip2_injection p. 5, 8], and the final PIP-II vertical painting magnet VPML12 also sits in L12 [johnson_pip2_injection p. 18]; a replacement must not assign the same straight to extraction hardware and painting magnets without checking space. Syphers-Eldred put injection, extraction kickers and septa in dispersion-free straights between arcs [syphers_eldred_rcs_design p. 36].

## Open points and gaps in the references

- No reference gives a complete 0.8 GeV H- injection design for a straight of 8 m or more. The PIP-II designs are for 5.68 m, about 6.54 m and 6.82 m (final); the longer straights (J-PARC 0.4 GeV, Proton Driver II 0.6 GeV, Nagaitsev-Lebedev 2 GeV, Eldred-Valishev 1 GeV, SNS 1 GeV, Syphers-Eldred 2 GeV 17 m) are at other energies with other field limits.
- The final PIP-II 4-bump insert (Johnson) gives no ORBUMP magnetic length, gap, field or kick, and the element positions are only cartoon boxes on a plot; the deck states that Lorentz stripping in the ORBUMPs is not an issue without numbers. A cartoon-based estimate gives 0.45-0.52 T for CDR-length ORBUMPs, which would not be acceptable (Section 7.2a); the design agent must size its own chicane (Section 10.2).
- The PIP-II CDR alternative (four-bump, lengthened straight) has no element table, only a schematic figure whose clear length (about 7.2 m) does not match the stated +0.86 m. For the final design, the shortened gradient magnets are replaced by new short and wide-gap D magnets whose field errors are compensated by correctors [johnson_pip2_injection p. 23]; no strengths are given.
- Foil scattering: the formula is now available (Eldred-Shiltsev Eq. 6) but only evaluated at 0.4 GeV for the present Booster, and the foil β it implies (1.9 / 6.4 m) does not match the long-straight β of 6 / 20 m; the 0.8 GeV numbers on this page are arithmetic. No source evaluates scattering growth with painting.
- Twiss parameters at the foil are not printed for J-PARC, SNS or CSNS.
- Excited-H0 stripping limits are given only at 0.4 GeV (J-PARC); the 0.8 GeV values on this page are scaled. The PIP-II CDR does not discuss excited-H0 stripping in the 0.35 T dipole after its foil; the final PIP-II deck says it is not an issue without numbers.
- The Lorentz fits were measured for rest-frame fields 1.87-7.02 MV/cm (Jason, Keating) [carneiro_stripping p. 9], i.e. above 0.40 T at 0.8 GeV; the stated range of Wei's form ($\beta\gamma B$ = 0.62-2.34 T) starts at the same 0.40 T. All limits below 0.4 T at 0.8 GeV are extrapolations (the sources use them anyway). Carneiro evaluates the fits only at 8 GeV.
- Dispersion matching between the BTL ($D \approx 0$) and the present Booster foil ($D_x \approx 2.2$ m) is not discussed in any source; BTL quadrupole strengths are not given.
- The painting waveform parameters $\tau$ and $\varepsilon$ are not defined in the Johnson deck; the vertical painting amplitude is 16 mm in three places and 11 mm on the trajectory plot; two sets of linac Twiss at the foil (3.24/10.7 m and 3.0003/9.7401 m) are given without reconciliation [johnson_pip2_injection p. 11, 16].
- Disagreements: Booster long-straight dispersion 1.2 vs 1.84 vs about 2.0 vs 2.18 m; linac 95 % emittance 1.5 vs 1.8 mm mrad (CDR) vs 1.1541 or about 1.49 (Johnson); PIP-II absorber ".05" vs 0.5 m; linac pulse 0.54 vs 0.55 ms; PIP-II CDR bump 45 mm collapsing 17 mm vs 11 mm vertical painting, and final 97 mm + 16 mm; PIP-II absorber power 200 W vs 400 W (MARS case) vs 170-350 W (final); PIP-II Booster peak foil temperature 640 °C (913 K) vs 830 K vs about 628 K; present Booster foil 300 µg (Rookie Book) vs 380 µg/cm² (Eldred-Shiltsev); present Booster straights 5.68/0.88 m vs 6.0/1.2 m on the cell drawing [johnson_pip2_injection p. 5, 8]; Proton Driver II $D_x$ at the foil 0.0 vs -0.027 m and kicker field 0.19 kG vs 212 G; J-PARC shift/paint bump labels swapped between sections, three injection-septum specifications, two quadrupole spacings in the injection insertion, two foil position statements, SEP2 kick inconsistent; Nagaitsev-Lebedev $T_{inj}$ 4.3 vs 2.1 ms and foil passages 2.2 vs 22 per mm²; Eldred-Valishev 1640 vs 1630 K; Syphers-Eldred Fig. 14 legend (37×10¹², 30 Hz) vs text (35×10¹², 20 Hz), injection insertion 10 vs 12 m; Rookie Book ORBUMP pulse "50 ms".
- The transverse tunnel space needed by the injection line, the absorber shielding and an electron catcher in a 10 ft tunnel is not worked out in any source; the final PIP-II drawings show no separate electron catcher.
- Laser stripping is mentioned (SNS demonstration, 10 µs, 95 %) but no design is given [eldred_valishev_rcs p. 21] [tang_ring_design p. 13] [syphers_eldred_rcs_design p. 35]; the Syphers-Eldred 1 m gap between inner chicane magnets is reserved for it.
